import { randomUUID } from 'node:crypto';
import { Router } from 'express';
import { openPersonaEventStream } from './personaEventStream.js';
import { beginTaskSubmission, discardEditTask, getEditTask, startBackgroundTask, updateBackgroundResult } from '../services/imageEditTasks.js';

const problem = (message, status = 400) => Object.assign(new Error(message), { status });
const stages = {
  queued: '等待招募', search: '检索角色资料', 'search-akasha': '查询智慧宫资料', 'search-fallback': '查询其他资料',
  reference: '读取角色资料', 'reference-status': '获取参考图', write: '整理角色人设', 'write-local': '塑造角色人设',
  validate: '校验人设', 'retry-format': '重新整理人设', register: '整理外观与初始情绪', vision: '对照立绘修正外观',
};
const title = text => Array.from(String(text || '').replace(/\s+/g, ' ').trim()).slice(0, 26).join('') || '新角色';

export function readRecruitment(ref, checkVersion = false) {
  const task = getEditTask(ref?.id);
  if (task?.action !== 'recruit' || task.token !== ref?.token) throw problem('这份招募已处理或已过期', 404);
  if (checkVersion && (task.revision !== ref.revision || task.status === 'running')) {
    throw problem('这份招募已经更新，请从后台任务重新打开', 409);
  }
  return task;
}

// 前台只持有订阅和交接凭证。转后台时把正在执行的那一份工作交给任务列表，绝不重发模型请求。
// 与神说、旧调用方使用的 /generate、/import-card 及 /persona-draft 接口分开。
export function createRecruitmentRouter({ prepare, generate, refine }) {
  const router = Router();
  const tickets = new Map();
  const running = new Map();
  const waiting = [];
  let active = 0;

  function stage(job, phase, details = {}) {
    if (job.controller.signal.aborted) return;
    // reference 事件还带有完整检索正文，只把阶段和来源传给界面。
    job.progress = { phase, stage: stages[phase] || '正在招募' };
    job.card?.onProgress(job.progress);
    job.send?.('stage', { stage: phase, source: details.source, label: job.progress.stage });
  }

  function finishCard(job) {
    if (!job.card) return;
    running.delete(job.card.id);
    if (job.controller.signal.aborted) job.card.succeed({ cancelled: true }, { description: job.input.description });
    else if (job.error) job.card.fail(job.error);
    else {
      const { draft } = job;
      job.card.succeed({ characterName: title(draft.display_name), warning: draft.warning },
        { description: job.input.description, draft });
      // 同一张预览上再次生成，旧稿保留至新稿成功。另一窗口已编辑的旧稿不移除。
      if (job.previous && getEditTask(job.previous.id)?.revision === job.previous.revision) {
        discardEditTask(job.previous.id, job.previous.token);
      }
    }
  }

  function background(job) {
    if (job.restored) return { task_id: job.previous.id };
    if (job.card) return { task_id: job.card.id };
    const description = job.input.description;
    job.card = startBackgroundTask({ action: 'recruit', durable: true,
      meta: { characterName: title(description) }, checkpoint: { description } });
    if (job.done) finishCard(job);
    else {
      running.set(job.card.id, job);
      job.card.onProgress(job.progress);
    }
    return { task_id: job.card.id };
  }

  function complete(job, draft, error) {
    job.done = true;
    // 从任务列表回来点「再次生成」时，成功后更新原任务；失败保留旧卡。
    if (!error && job.previous && !job.card) {
      try {
        const previous = readRecruitment(job.previous, true);
        previous.checkpoint = { description: job.input.description, draft };
        previous.status = 'ready';
        previous.error = null;
        updateBackgroundResult(previous.id, { characterName: title(draft.display_name), warning: draft.warning });
        job.restored = previous.revision;
      } catch (conflict) { error = conflict; }
    }
    job.draft = draft;
    job.error = error;
    finishCard(job);
    job.finish?.(error ? 'error' : 'result', error ? { error: error.message } :
      { description: job.input.description, draft, revision: job.restored });
    job.finish = job.send = null;
    // 交接请求与最后一帧可能交错到达。留一小段时间允许认领已完成的同一份结果。
    if (job.ticket) {
      if (job.controller.signal.aborted) tickets.delete(job.ticket);
      else {
        const ticket = job.ticket;
        setTimeout(() => tickets.delete(ticket), 30_000).unref();
      }
    }
  }

  async function run(job) {
    const { input, controller: { signal } } = job;
    const draft = await generate(input, { signal, onStage: (phase, details) => stage(job, phase, details) });
    signal.throwIfAborted();
    const retryAfter = Number(draft.reference_image_info?.retry_after);
    if (retryAfter > 0 && !draft.reference_image_info.retry_at) {
      draft.reference_image_info.retry_at = Date.now() + retryAfter * 1000;
    }
    if (draft.reference_image) {
      stage(job, 'vision');
      try {
        draft.base_prompt = await refine(draft, signal);
      } catch (error) {
        signal.throwIfAborted();
        // 人设已完整时，识图失败只影响外观，不要求重新检索和生成整张卡。
        draft.warning = '立绘识别未完成，已保留文字外观，可点「修正外观」重试';
      }
    }
    signal.throwIfAborted();
    return draft;
  }

  // 招募原有的模型路由允许前台免排队。仅限制酒馆的并行招募，不占用其他模块的外层配额。
  function pump() {
    while (active < 2 && waiting.length) {
      const job = waiting.shift();
      if (job.done) continue;
      active++;
      run(job).then(draft => complete(job, draft), error => complete(job, null, error))
        .finally(() => { active--; pump(); });
    }
  }

  function stop(job) {
    if (job.done) return;
    job.controller.abort();
    const index = waiting.indexOf(job);
    if (index >= 0) {
      waiting.splice(index, 1);
      complete(job, null, new Error('已停止招募'));
    } else if (job.card) {
      job.card.onProgress({ phase: 'stopping', stage: '正在停止招募' });
    }
  }

  function handle(fn) {
    return (req, res) => {
      try { fn(req, res); }
      catch (error) { res.status(error.status || 400).json({ error: error.message }); }
    };
  }

  router.post('/tasks', handle((req, res) => {
    const direct = req.body?.background === true;
    const accept = direct ? beginTaskSubmission(req, res) : null;
    if (direct && !accept) return;
    const previous = req.body?.previous;
    if (previous) readRecruitment(previous, true);
    const input = prepare(req.body || {});
    const job = { input, previous, controller: new AbortController(), progress: { phase: 'queued', stage: stages.queued } };
    if (direct) accept(background(job));
    else {
      const send = openPersonaEventStream(res);
      job.ticket = randomUUID();
      tickets.set(job.ticket, job);
      job.send = send;
      job.finish = (event, data) => {
        if (!res.destroyed && !res.writableEnded) { send(event, data); res.end(); }
      };
      res.once('close', () => {
        job.finish = job.send = null;
        if (!job.card && !job.done) stop(job);
      });
      send('stage', { stage: 'accepted', ticket: job.ticket });
      if (active >= 2) stage(job, 'queued');
    }
    waiting.push(job);
    pump();
  }));

  router.post('/background', handle((req, res) => {
    const job = tickets.get(req.body?.ticket);
    if (!job || job.controller.signal.aborted) throw problem('本次招募已关闭', 409);
    res.status(202).json(background(job));
  }));

  router.post('/tasks/:id/stop', handle((req, res) => {
    const task = readRecruitment({ id: req.params.id, token: req.body?.token });
    const job = running.get(task.id);
    if (!job) throw problem('这次招募已经结束', 409);
    stop(job);
    res.json({ ok: true });
  }));

  router.post('/tasks/:id/preview', handle((req, res) => {
    const task = readRecruitment({ id: req.params.id, token: req.body?.token });
    if (task.status === 'running') throw problem('这次招募尚未完成', 409);
    res.json({ ...task.checkpoint, revision: task.revision, error: task.error });
  }));

  router.post('/tasks/:id/save', handle((req, res) => {
    const task = readRecruitment({ id: req.params.id, token: req.body?.token, revision: req.body?.revision }, true);
    const { name, display_name, base_prompt } = req.body;
    const draft = task.checkpoint?.draft;
    if (!draft || ![name, display_name, base_prompt].every(value => typeof value === 'string')) throw problem('角色卡内容不完整');
    if (req.body.referenceImage !== undefined) {
      const image = req.body.referenceImage;
      if (typeof image !== 'string' || image.length > 8 * 1024 * 1024 || !/^data:image\/(png|jpeg|webp);base64,/i.test(image)) {
        throw problem('参考图片无效');
      }
      draft.reference_image = image;
    }
    Object.assign(draft, { name, display_name, base_prompt });
    if (req.body.appearanceUpdated) delete draft.warning;
    updateBackgroundResult(task.id, { ...task.result, warning: draft.warning, characterName: title(display_name || name) });
    res.json({ revision: task.revision });
  }));

  return router;
}
