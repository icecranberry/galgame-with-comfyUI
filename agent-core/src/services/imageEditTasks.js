/**
 * 后台任务登记与事件流。图片编辑（重新生成 / HiresFix 细化）额外提供暂存、对比和确认。
 *
 * 流程:
 *   1. 提交任务 → 立刻返回 task_id
 *   2. 后台运行 regenerate / refine，结果写入 data/images/.pending/ 暂存
 *   3. SSE 推送 start / progress / done / error
 *   4. 前端确认后 apply（原子覆盖原图）或 discard / rerun
 */

import fs from 'fs';
import path from 'path';
import { createHash, randomBytes, randomUUID } from 'crypto';
import { getPendingDir } from './imagePaths.js';
import { broadcast } from './unifiedStreamBus.js';
import { invalidateGalleryCache } from './galleryCache.js';
import { assignGalleryImageTimes, rememberGalleryImageTime } from './galleryImageTimes.js';

const tasks = new Map();

const STALE_MS = 24 * 60 * 60 * 1000;
let archive;

// 只保存可恢复结果的引用和批量任务的检查点。原图编辑的暂存文件和回调仍由原流程管理。
export function restoreBackgroundTasks(db) {
  db.exec('CREATE TABLE IF NOT EXISTS background_task_records (id TEXT PRIMARY KEY, updated INTEGER NOT NULL, record TEXT NOT NULL)');
  archive = db;
  const now = Date.now();
  db.prepare('DELETE FROM background_task_records WHERE updated < ?').run(now - STALE_MS);
  for (const row of db.prepare('SELECT * FROM background_task_records ORDER BY updated').all()) {
    if (tasks.has(row.id)) continue;
    try {
      const task = JSON.parse(row.record);
      task.durable = true;
      task.updatedAt = row.updated;
      tasks.set(task.id, task);
      if (task.status === 'running') {
        // 外部调用是否已扣费未知。由用户明确续跑，不能在启动时重发。
        task.status = 'failed';
        task.error = '服务已重启，请核对结果后再继续';
        task.revision = Math.max(now, (task.revision || 0) + 1);
        task.progress = null;
        saveRecord(task);
      }
    } catch (error) { console.warn('[backgroundTasks] 无法恢复任务', row.id, error.message); }
  }
}

function saveRecord(task) {
  if (!task.durable || !archive || (task.durable === 'result' && task.status === 'running')) return;
  const record = { ...serializeTask(task), checkpoint: task.checkpoint, submission: task.submission };
  try {
    archive.prepare('INSERT OR REPLACE INTO background_task_records (id, updated, record) VALUES (?, ?, ?)')
      .run(task.id, task.updatedAt || task.createdAt, JSON.stringify(record));
  } catch (error) { console.warn('[backgroundTasks] 保存任务失败', error.message); }
}

function publish(task, event) {
  task.revision = (task.revision || 0) + 1;
  task.updatedAt = Date.now();
  if (event !== 'progress') saveRecord(task);
  broadcast('image_edit_task_' + event, serializeTask(task));
}

function removeTask(task) {
  if (task.durable && archive) archive.prepare('DELETE FROM background_task_records WHERE id=?').run(task.id);
  tasks.delete(task.id);
  broadcast('image_edit_task_removed', { id: task.id });
}

function httpError(message, status) {
  const err = new Error(message);
  err.status = status;
  return err;
}

// 在同步受理段调用。请求重放复用原任务，参数不一致时禁止误复用。
// 指纹和提交回执仅存服务端，不随高频进度事件发送。
export function beginTaskSubmission(req, res) {
  const id = req.body?.requestId;
  if (id == null) return payload => res.status(202).json(payload);
  if (typeof id !== 'string' || !/^[a-zA-Z0-9_-]{8,80}$/.test(id)) {
    res.status(400).json({ error: '无效的任务请求编号' });
    return null;
  }
  const data = JSON.stringify([req.baseUrl, req.path, req.body], (_, value) =>
    value && typeof value === 'object' && !Array.isArray(value)
      ? Object.fromEntries(Object.keys(value).sort().map(key => [key, value[key]])) : value);
  const fingerprint = createHash('sha256').update(data).digest('hex');
  for (const task of tasks.values()) {
    if (task.submission?.id !== id) continue;
    if (task.submission.fingerprint !== fingerprint) res.status(409).json({ error: '请求编号已用于另一任务' });
    else res.status(202).json(task.submission.payload);
    return null;
  }
  return payload => {
    const task = tasks.get(payload.task_id);
    if (task) {
      task.submission = { id, fingerprint, payload };
      saveRecord(task);
    }
    return res.status(202).json(payload);
  };
}

function normalizeProgress(p) {
  if (!p || typeof p !== 'object') return null;
  return {
    progress: typeof p.progress === 'number' ? p.progress : (p.phase === 'done' ? 1 : null),
    totalSteps: p.totalSteps ?? null,
    ...(p.groupIndex !== undefined ? { groupIndex: p.groupIndex, characterId: p.characterId, setId: p.setId, key: p.key } : {}),
    stage: p.stage ?? null,
    phase: p.phase ?? null,
  };
}

function serializeTask(task) {
  return {
    id: task.id,
    revision: task.revision || 0,
    action: task.action,
    url: task.url,
    status: task.status,
    previewUrl: task.previewUrl || null,
    token: task.token,
    progress: task.progress,
    error: task.error || null,
    createdAt: task.createdAt,
    meta: task.meta || null,
    result: task.result || null,
  };
}

function cleanupStageFiles(stageBase) {
  if (!stageBase) return;   // 被动型后台任务（无暂存文件）直接跳过
  const dir = getPendingDir();
  if (!fs.existsSync(dir)) return;
  const prefix = path.basename(stageBase) + '.';
  for (const name of fs.readdirSync(dir)) {
    if (name.startsWith(prefix)) {
      try { fs.unlinkSync(path.join(dir, name)); } catch {}
    }
  }
}

/**
 * 提交一个后台图片编辑任务。
 *
 * @param {object} spec
 * @param {string} spec.action       - 'regenerate' | 'upscale' | 自定义标识（如 'standing'）
 * @param {string} spec.url          - 原图 URL（不带 query）
 * @param {string} [spec.targetPath] - 原图绝对路径（确认覆盖时原地写入）
 * @param {Function} [spec.validateTarget] - 确认覆盖前同步检查原图是否仍可编辑
 * @param {Function} spec.run        - async ({ stageBase, onProgress }) => { filename }
 *                                     必须把生成结果写到 `${stageBase}.${ext}` 并返回文件名
 * @param {Function} [spec.finalize] - async (task) => string；自定义落库钩子，返回新图 URL（自带存储语义的场景用，
 *                                     提供后不再做原地 rename，上面的 targetPath 可省略）
 * @param {Function} [spec.restart]  - () => object：重新生成时自定义重启钩子
 * @param {object}   [spec.meta]     - 透传给 finalize / restart 的上下文数据
 * @returns {object} 任务记录
 */
export function startEditTask({ action, url, targetPath, validateTarget, run, finalize, restart, meta, autoApply = false }) {
  const id = randomUUID();
  const token = randomBytes(12).toString('hex');
  const stageBase = path.join(getPendingDir(), `${id}-${token}`);
  fs.mkdirSync(path.dirname(stageBase), { recursive: true });

  const task = {
    id, action, url, targetPath, validateTarget, finalize, restart, meta, token, stageBase,
    status: 'running', progress: null, previewUrl: null, error: null, createdAt: Date.now(),
  };
  tasks.set(id, task);
  publish(task, 'start');

  Promise.resolve()
    .then(() => run({
      stageBase,
      onProgress: (p) => {
        task.progress = normalizeProgress(p);
        publish(task, 'progress');
      },
    }))
    .then(async ({ filename }) => {
      if (!filename) throw new Error('task produced no staged file');
      task.pendingPath = path.join(getPendingDir(), filename);
      if (autoApply) {
        // 首绘必须由调用方同步核对空位并提交，绝不使用普通图片的直接覆盖路径。
        validateTarget?.();
        task.result = { url: await finalize(task) };
        task.status = 'ready';
        task.durable = true;
      } else {
        task.previewUrl = '/images/.pending/' + filename;
        task.status = 'pending_confirm';
      }
      task.progress = null;
      publish(task, 'done');
    })
    .catch((err) => {
      cleanupStageFiles(task.stageBase);
      task.status = 'failed';
      task.error = err?.message || String(err);
      publish(task, 'error');
    });

  return task;
}

export function listEditTasks() {
  return [...tasks.values()]
    .filter(t => t.status === 'running' || t.status === 'pending_confirm' || t.status === 'ready' || t.status === 'failed')
    .map(serializeTask);
}

/**
 * 提交一个「被动型」后台任务：只有开始 / 进度 / 成功 / 失败，没有暂存图与「确认覆盖」这一步。
 * 日记生成这类不需要用户挑图的后台任务用它——走同一套 image_edit_task_* 事件与 listEditTasks()，
 * 左下角的任务列表（ImageEditTaskFloater）按 action 控制可用操作。
 *
 * @param {object} spec
 * @param {string} spec.action - 任务标识（前端按它决定文案与操作，如 'diary'）
 * @param {object} [spec.meta] - 透传给前端的上下文（角色 id / 日期等，保持轻量）
 * @returns {{ id: string, onProgress: Function, succeed: Function, fail: Function }}
 */
export function startBackgroundTask({ action, meta, durable = false, checkpoint, restart }) {
  const id = randomUUID();
  const token = randomBytes(12).toString('hex');
  const task = {
    id, action, url: '', targetPath: null, finalize: null, restart, meta, token, stageBase: null, durable, checkpoint,
    status: 'running', progress: null, previewUrl: null, error: null, createdAt: Date.now(),
  };
  tasks.set(id, task);
  publish(task, 'start');

  return {
    id,
    checkpoint(value) {
      task.checkpoint = value;
      task.updatedAt = Date.now();
      saveRecord(task);
    },
    onProgress(p) {
      if (task.status !== 'running') return;
      task.progress = normalizeProgress(p);
      publish(task, 'progress');
    },
    // 已完成的招募仍需按凭证取回正文，私有资料不进入列表和 SSE。
    succeed(result = {}, retainedCheckpoint) {
      if (task.status !== 'running') return;
      task.status = 'ready';
      task.checkpoint = retainedCheckpoint;
      task.progress = null;
      task.result = result || null;
      publish(task, 'done');
    },
    fail(err, result = null) {
      if (task.status !== 'running') return;
      task.status = 'failed';
      task.result = result;
      task.error = err?.message || String(err || '任务失败');
      publish(task, 'error');
    },
  };
}

export function getEditTask(id) {
  return tasks.get(id) || null;
}

// 业务产物在任务完成后仍可能更新（例如只重试照片装裱），保持同一行和同一任务编号。
export function updateBackgroundResult(id, result) {
  const task = tasks.get(id);
  if (!task || task.stageBase || !['ready', 'failed'].includes(task.status)) return;
  task.result = result;
  publish(task, task.status === 'ready' ? 'done' : 'error');
}

export async function applyEditTask(id, token) {
  const task = tasks.get(id);
  if (!task) throw httpError('图片编辑任务不存在', 404);
  if (task.status !== 'pending_confirm') throw httpError('任务尚未完成，无法确认覆盖', 409);
  if (task.token !== token) throw httpError('任务凭证无效', 403);
  if (!task.pendingPath || !fs.existsSync(task.pendingPath)) throw httpError('暂存文件不存在', 404);

  task.validateTarget?.();
  if (typeof task.finalize === 'function') {
    task.appliedUrl = await task.finalize(task);
  } else {
    if (fs.existsSync(task.targetPath)) {
      const previous = fs.statSync(task.targetPath);
      assignGalleryImageTimes([{ url: task.url, name: path.basename(task.targetPath), mtime: previous.mtimeMs, birthtime: previous.birthtimeMs }]);
    }
    fs.mkdirSync(path.dirname(task.targetPath), { recursive: true });
    fs.renameSync(task.pendingPath, task.targetPath);
    rememberGalleryImageTime(task.url);
  }
  task.status = 'applied';
  removeTask(task);

  try {
    invalidateGalleryCache();
  } catch {}

  return task;
}

export function discardEditTask(id, token) {
  const task = tasks.get(id);
  if (!task) throw httpError('图片编辑任务不存在', 404);
  if (task.status === 'running') throw httpError('任务运行中，暂不能取消', 409);
  if (task.token !== token) throw httpError('任务凭证无效', 403);

  cleanupStageFiles(task.stageBase);
  if (task.pendingPath && fs.existsSync(task.pendingPath)) {
    try { fs.unlinkSync(task.pendingPath); } catch {}
  }
  task.status = 'discarded';
  removeTask(task);
}

/**
 * 重新按原动作跑一遍：先丢弃当前暂存，再用同一张原图创建新任务。
 */
export function rerunEditTask(id, token, startAgain) {
  const task = tasks.get(id);
  if (!task) throw httpError('图片编辑任务不存在', 404);
  if (task.status === 'running') throw httpError('任务仍在运行，请等待完成', 409);
  if (task.token !== token) throw httpError('任务凭证无效', 403);

  const { action, url, meta, restart } = task;
  if (task.action === 'standing') {
    if (task.status === 'ready') throw httpError('立绘已保存，请从角色详情重新生成', 409);
    task.validateTarget?.(task.id);
  }
  if (!task.stageBase && typeof restart !== 'function') throw httpError('该任务不支持图片重跑', 409);
  discardEditTask(id, token);
  if (typeof restart === 'function') return restart();
  return startAgain({ action, url, meta });
}

/** 清理超时未确认的暂存任务与孤儿文件 */
export function pruneEditTasks(maxAgeMs = STALE_MS) {
  const now = Date.now();
  const dir = getPendingDir();

  for (const [id, task] of tasks) {
    const inactive = task.status === 'pending_confirm' || task.status === 'ready' || task.status === 'failed';
    if (inactive && now - (task.updatedAt || task.createdAt) > maxAgeMs) {
      cleanupStageFiles(task.stageBase);
      removeTask(task);
    }
  }

  if (!fs.existsSync(dir)) return;
  const referenced = new Set();
  for (const task of tasks.values()) {
    if (task.pendingPath) referenced.add(path.basename(task.pendingPath));
    else if (task.stageBase) referenced.add(path.basename(task.stageBase) + '.');
  }

  for (const name of fs.readdirSync(dir)) {
    if ([...referenced].some(ref => name.startsWith(ref))) continue;
    const filePath = path.join(dir, name);
    try {
      const s = fs.statSync(filePath);
      if (now - s.mtimeMs > maxAgeMs) fs.unlinkSync(filePath);
    } catch {}
  }
}

// 启动后周期性清理，不阻塞进程退出
const pruneTimer = setInterval(() => pruneEditTasks(), 6 * 60 * 60 * 1000);
pruneTimer.unref();
