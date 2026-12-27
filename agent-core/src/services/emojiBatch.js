import { createHash } from 'node:crypto';
import { startBackgroundTask, getEditTask, discardEditTask } from './imageEditTasks.js';
import { getEmojiCategories, getEmojiFixedTagsText, getEmojiStyleMode, getEmojiResolution, resolveOrCreateEmojiSet } from './emojiService.js';

const problem = (message, status = 400) => Object.assign(new Error(message), { status });
const signature = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const version = row => row ? signature([row.id, row.emoji_key, row.prompt, row.style, row.image_path]) : null;
const profile = char => char && signature([char.base_prompt, char.short_prompt, char.display_name, char.loras, char.custom_workflow]);
const readChar = (db, id) => db.prepare('SELECT * FROM characters WHERE id=?').get(id);
const readRow = (db, group, key) => db.prepare('SELECT * FROM character_emojis WHERE set_id=? AND character_id=? AND emoji_key=?')
  .get(group.setId, group.characterId, key);
const remaining = item => !item.status;
const groupRef = ({ characterId, characterName, setId, setName }) => ({ characterId, characterName, setId, setName });

function summary(plan) {
  const groups = plan.groups.map(group => {
    const count = state => group.items.filter(item => item.status === state).length;
    return { ...groupRef(group), completed: count('done'), failed: count('failed'), skipped: count('skipped'),
      errors: group.items.filter(item => item.error).map(({ key, error }) => ({ key, error })) };
  });
  const count = field => groups.reduce((n, group) => n + group[field], 0);
  const completed = count('completed'), failed = count('failed'), skipped = count('skipped');
  return { groups, completed, failed, skipped, summary: '完成 ' + completed + ' 张' +
    (failed ? ' · 失败 ' + failed : '') + (skipped ? ' · 跳过 ' + skipped : '') };
}

// 一次只派发一个提示词请求或一张图，每步结束轮换批次。暂停不占用绘图或模型名额。
// 保留现有提示词和默认 low（轻量表情描述），冻结提交时的风格、画师、类别与尺寸。
export function createEmojiBatchRunner({ database, inspect, generatePrompts, generateImage, savePrompts }) {
  const active = new Map();
  const locked = new Set();
  const queue = [];
  let working = false;

  function buildPlan(body) {
    const db = database();
    const { character_ids: ids, set_id: setId, style = '', artist = '@ebora', mode = 'generate',
      outfitScene = 'work', missingOutfitPolicy, onlyMissing = false } = body;
    if (!Array.isArray(ids) || !ids.length || !ids.every(id => Number.isSafeInteger(id) && id > 0)
      || new Set(ids).size !== ids.length || (setId != null && (ids.length !== 1 || !Number.isSafeInteger(setId)))
      || !['generate', 'redraw'].includes(mode) || typeof artist !== 'string' || typeof style !== 'string' || style.length > 2000) {
      throw problem('表情包任务参数无效');
    }
    const categories = getEmojiCategories(db);
    const keys = body.keys ?? categories;
    if (!Array.isArray(keys) || !keys.length || new Set(keys).size !== keys.length || keys.some(key => !categories.includes(key))) {
      throw problem('表情类别已变化，请重新选择');
    }
    if (mode === 'generate') {
      const preview = inspect(body);
      if (preview.missingCharacters.length && !missingOutfitPolicy) throw problem('请先确认缺少的服装', 409);
    }
    const groups = ids.map(characterId => {
      const char = readChar(db, characterId);
      if (!char) throw problem('角色不存在', 404);
      if (setId != null && !db.prepare('SELECT 1 FROM emoji_sets WHERE id=? AND character_id=?').get(setId, characterId)) {
        throw problem('表情包不存在或不属于该角色', 404);
      }
      const set = resolveOrCreateEmojiSet(characterId, setId, db);
      if (locked.has(set.id)) throw problem('该表情包组已有任务，请等待或继续原任务', 409);
      const group = { characterId, characterName: char.display_name || char.name, profile: profile(char), setId: set.id, setName: set.name };
      group.items = keys.flatMap(key => {
        const row = readRow(db, group, key);
        if (row?.status === 'generating') throw problem('该表情正在生成，请稍后再试', 409);
        if (onlyMissing && row?.image_path) return [];
        if (mode === 'redraw' && !row?.prompt) return [];
        return [{ key, version: version(row), step: mode === 'redraw' || (onlyMissing && row?.prompt) ? 'image' : 'prompt' }];
      });
      return group;
    }).filter(group => group.items.length);
    if (!groups.length) throw problem(onlyMissing ? '没有需要补齐的表情' : '没有可重画的表情，请先生成提示词');
    return { groups, mode, style: style.trim(), artist, resolution: getEmojiResolution(), options: {
      outfitScene, missingOutfitPolicy, styleMode: getEmojiStyleMode(), fixedTags: getEmojiFixedTagsText(),
    } };
  }

  function progress(job, phase, stage, group, key) {
    const { plan, card } = job;
    const current = plan.groups.reduce((n, g) => n + g.items.filter(item => item.status).length, 0);
    card.onProgress({ stage: stage + ' · ' + current + '/' + job.total, phase, progress: current / job.total,
      setId: group?.setId, characterId: group?.characterId, key, groupIndex: plan.groups.indexOf(group) });
  }

  // 重新读取最终写入目标。用户切换启用组不改任务目标，上传、删除或修改人物则跳过旧结果。
  function valid(db, group, item, inFlight = false) {
    const row = readRow(db, group, item.key);
    if (version(row) !== item.version || (row?.status === 'generating') !== inFlight ||
        !db.prepare('SELECT 1 FROM emoji_sets WHERE id=? AND character_id=?').get(group.setId, group.characterId) ||
        !getEmojiCategories(db).includes(item.key) || profile(readChar(db, group.characterId)) !== group.profile) {
      item.status = 'skipped';
      item.error = '角色、分组或表情已改变，未覆盖';
      if (inFlight && row?.status === 'generating' && version(row) === item.version) {
        db.prepare("UPDATE character_emojis SET status='failed',error_message=? WHERE id=?").run(item.error, row.id);
      }
      return false;
    }
    return true;
  }

  async function step(job, group) {
    const { plan } = job;
    const db = database();
    const prompts = group.items.filter(item => remaining(item) && item.step === 'prompt');
    const char = readChar(db, group.characterId);
    if (prompts.length) {
      const targets = prompts.filter(item => valid(db, group, item));
      if (!targets.length) return;
      progress(job, 'prompt', group.characterName + ' · 准备提示词', group);
      try {
        const result = await generatePrompts(char, plan.style, targets.map(item => item.key), plan.options);
        db.transaction(() => {
          const entries = targets.filter(item => valid(db, group, item)).map(item => {
            if (!result?.[item.key]) throw new Error('缺少表情提示词');
            return [item.key, result[item.key]];
          });
          savePrompts(db, group.characterId, group.setId, Object.fromEntries(entries), plan.style);
        })();
        for (const item of targets.filter(remaining)) {
          item.version = version(readRow(db, group, item.key));
          item.step = 'image';
        }
      } catch (err) {
        for (const item of targets.filter(remaining)) Object.assign(item, { status: 'failed', error: err.message });
      }
      return;
    }
    const item = group.items.find(remaining);
    if (!valid(db, group, item)) return;
    const row = readRow(db, group, item.key);
    db.prepare("UPDATE character_emojis SET status='generating',error_message=NULL,updated_at=datetime('now') WHERE id=?").run(row.id);
    progress(job, 'image', group.characterName + ' · ' + item.key, group, item.key);
    try {
      const result = await generateImage(row, char, plan.artist, plan.resolution);
      if (!result?.ok || !result.url) throw new Error(result?.error || '生成失败');
      if (!valid(db, group, item, true)) return;
      db.prepare("UPDATE character_emojis SET status='done',image_path=?,error_message=NULL,updated_at=datetime('now') WHERE id=?").run(result.url, row.id);
      item.status = 'done';
    } catch (err) {
      if (!valid(db, group, item, true)) return;
      item.status = 'failed';
      item.error = err.message || '生成失败';
      db.prepare("UPDATE character_emojis SET status='failed',error_message=?,updated_at=datetime('now') WHERE id=?").run(item.error, row.id);
    }
  }

  function finish(job, error) {
    const { card, plan } = job;
    active.delete(card.id);
    for (const group of plan.groups) locked.delete(group.setId);
    const result = summary(plan);
    if (job.stopping) result.cancelled = true;
    if (error || result.failed) card.fail(error || result.summary, result);
    else card.succeed(result);
  }

  function stop(job) {
    for (const group of job.plan.groups) for (const item of group.items) {
      if (remaining(item)) item.status = 'skipped';
    }
    finish(job);
  }

  function enqueue(job) {
    if (!queue.includes(job)) queue.push(job);
    if (!working) {
      working = true;
      setImmediate(tick);
    }
  }

  async function tick() {
    const job = queue.shift();
    if (!job) { working = false; return; }
    try {
      if (active.has(job.card.id) && !job.paused) {
        job.executing = true;
        await step(job, job.plan.groups.find(group => group.items.some(remaining)));
        job.executing = false;
        job.card.checkpoint(job.plan);
        if (job.stopping) stop(job);
        else if (!job.plan.groups.some(group => group.items.some(remaining))) finish(job);
        else if (job.paused) progress(job, 'paused', '已暂停');
        else enqueue(job);
      }
    } catch (error) { finish(job, error); }
    finally { setImmediate(tick); }
  }

  function start(plan) {
    if (plan.groups.some(group => locked.has(group.setId))) throw problem('该组已有任务，请稍后再试', 409);
    const groups = plan.groups.map(groupRef);
    const total = plan.groups.reduce((n, group) => n + group.items.length, 0);
    const card = startBackgroundTask({ action: 'emoji', durable: true, checkpoint: plan, meta: { groups, total, mode: plan.mode } });
    const job = { plan, total, card, paused: false, executing: false };
    for (const group of groups) locked.add(group.setId);
    active.set(card.id, job);
    progress(job, 'queued', '等待生成');
    enqueue(job);
    return { task_id: card.id, groups };
  }

  function control(id, token, command) {
    const task = getEditTask(id);
    if (task?.action !== 'emoji' || task.token !== token) throw problem('表情任务不存在或凭证无效', 404);
    if (command === 'retry' && task.status === 'failed' && task.checkpoint) {
      const plan = structuredClone(task.checkpoint);
      for (const group of plan.groups) for (const item of group.items) {
        if (item.status === 'failed') { delete item.status; delete item.error; }
      }
      if (!plan.groups.some(group => group.items.some(remaining))) throw problem('没有需要重试的表情');
      const result = start(plan);
      discardEditTask(id, token);
      return result;
    }
    const job = active.get(id);
    if (!job || job.stopping || !['pause', 'resume', 'stop'].includes(command)) throw problem('该任务已经结束或操作无效', 409);
    if (command === 'stop') {
      job.stopping = true;
      if (job.executing) progress(job, 'stopping', '当前步骤结束后停止');
      else stop(job);
      return { task_id: id };
    }
    if (job.paused !== (command === 'pause')) {
      job.paused = command === 'pause';
      if (job.paused) progress(job, job.executing ? 'pausing' : 'paused', job.executing ? '当前步骤结束后暂停' : '已暂停');
      else if (!job.executing) { progress(job, 'queued', '等待生成'); enqueue(job); }
      else progress(job, 'running', '继续生成');
    }
    return { task_id: id };
  }
  return { submit: body => start(database().transaction(() => buildPlan(body))()), control };
}
