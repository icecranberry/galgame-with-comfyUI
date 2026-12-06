/**
 * 通用历史版本：某个对象被替换前，把旧状态记一条 revision，之后可列出、恢复。
 *
 * target 是被替换对象的稳定标识（图片 URL、一轮对话的用户 raw id 等）。
 * scope 填所属会话 id 时，撤回、回到这里、清空会话会按 raw id 一并清掉这些版本，
 * 这要求 target 是该轮用户消息的 raw id（数字字符串）；与会话无关的版本留空。
 *
 * 每种对象（kind）注册一个适配器：
 *   restore(row, options) 把这条版本放回原处，并把被换下的当前状态存成新版本；必须同步完成。
 *                  调用时这条版本的记录已删掉（文件要等提交后才删），所以入库不会多淘汰一条
 *   purge(payload) 版本被淘汰或删除时清理 payload 指向的文件等外部资源，在事务提交后才调用
 *   exists(payload) 可选，false 表示版本内容已丢失
 *   orphaned(row)  可选，true 表示被版本化的对象已不存在，定期清理时删除
 *   sweep()        可选，定期清理时调用，清理没有记录指向的残留文件
 */

import { getDb } from '../db/index.js';

export const REVISION_LIMIT = 10;
const PRUNE_INTERVAL_MS = 6 * 60 * 60 * 1000;

const adapters = new Map();
let deferredPurges = null;

function httpError(message, status) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function parse(row) {
  return { ...row, payload: JSON.parse(row.payload) };
}

function purgeFiles(row) {
  try { adapters.get(row.kind)?.purge?.(row.payload); } catch (err) {
    console.warn(`[revisions] 清理 ${row.kind}#${row.id} 失败:`, err.message);
  }
}

// 在别人的事务里删文件，回滚后记录还在、文件却没了，所以这种情况只删记录，文件留给 sweep
function purgeRow(row) {
  const db = getDb();
  db.prepare('DELETE FROM revisions WHERE id = ?').run(row.id);
  if (deferredPurges) deferredPurges.push(row);
  else if (!db.inTransaction) purgeFiles(row);
}

/** 在事务里执行 fn，期间淘汰的版本等提交后再删文件；回滚时文件原样保留 */
export function withRevisionTransaction(fn) {
  if (deferredPurges) return fn();
  const db = getDb();
  const nested = db.inTransaction;
  const pending = [];
  deferredPurges = pending;
  let committed = false;
  try {
    const result = db.transaction(fn)();
    committed = true;
    return result;
  } finally {
    deferredPurges = null;
    if (committed && !nested) pending.forEach(purgeFiles);
  }
}

export function registerRevisionKind(kind, adapter) {
  adapters.set(kind, adapter);
}

export function saveRevision({ kind, target, scope = null, action = null, payload }) {
  if (!adapters.has(kind)) throw new Error(`unknown revision kind: ${kind}`);
  const db = getDb();
  const { lastInsertRowid } = db.prepare(
    'INSERT INTO revisions (kind, target, scope, action, payload) VALUES (?, ?, ?, ?, ?)'
  ).run(kind, String(target), scope, action, JSON.stringify(payload));

  const stale = db.prepare(
    'SELECT * FROM revisions WHERE kind = ? AND target = ? ORDER BY id DESC LIMIT -1 OFFSET ?'
  ).all(kind, String(target), REVISION_LIMIT);
  for (const row of stale) purgeRow(parse(row));
  return Number(lastInsertRowid);
}

export function listRevisions(kind, target) {
  const adapter = adapters.get(kind);
  const rows = getDb().prepare(
    'SELECT * FROM revisions WHERE kind = ? AND target = ? ORDER BY id DESC'
  ).all(kind, String(target)).map(parse);
  return rows.filter(row => {
    if (!adapter?.exists || adapter.exists(row.payload)) return true;
    purgeRow(row);
    return false;
  });
}

export function getRevision(id) {
  const row = getDb().prepare('SELECT * FROM revisions WHERE id = ?').get(id);
  return row ? parse(row) : null;
}

export function restoreRevision(id, kind, options = {}) {
  return withRevisionTransaction(() => {
    const row = getRevision(id);
    if (!row || (kind && row.kind !== kind)) throw httpError('历史版本不存在', 404);
    const adapter = adapters.get(row.kind);
    if (!adapter) throw httpError('不支持恢复这类版本', 400);
    purgeRow(row);
    if (adapter.exists && !adapter.exists(row.payload)) return { gone: true };
    const result = adapter.restore(row, options);
    if (result instanceof Promise) throw new Error(`restore for ${row.kind} must be synchronous`);
    return result;
  });
}

export function purgeRevisions(kind, target) {
  const rows = getDb().prepare('SELECT * FROM revisions WHERE kind = ? AND target = ?').all(kind, String(target));
  for (const row of rows) purgeRow(parse(row));
}

/** 会话中 raw id 落在 [fromRawId, toRawId] 的轮次被删除时调用；不传范围表示整个会话 */
export function purgeConversationRevisions(conversationId, fromRawId = 0, toRawId = Number.MAX_SAFE_INTEGER) {
  const rows = getDb().prepare(
    'SELECT * FROM revisions WHERE scope = ? AND CAST(target AS INTEGER) BETWEEN ? AND ?'
  ).all(conversationId, fromRawId, toRawId);
  for (const row of rows) purgeRow(parse(row));
}

export function pruneRevisions() {
  const db = getDb();
  for (const [kind, adapter] of adapters) {
    if (adapter.orphaned) {
      for (const row of db.prepare('SELECT * FROM revisions WHERE kind = ?').all(kind).map(parse)) {
        if (adapter.orphaned(row) || (adapter.exists && !adapter.exists(row.payload))) purgeRow(row);
      }
    }
    try { adapter.sweep?.(); } catch (err) {
      console.warn(`[revisions] 清理 ${kind} 残留文件失败:`, err.message);
    }
  }
}

const pruneTimer = setInterval(() => {
  try { pruneRevisions(); } catch (err) { console.warn('[revisions] 定期清理失败:', err.message); }
}, PRUNE_INTERVAL_MS);
pruneTimer.unref();
