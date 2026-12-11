/**
 * 私聊回复的历史版本。一轮回复 = 某条用户消息之后、下一条用户消息之前的全部原文与分句，
 * 版本以这条用户消息的 raw id 为 target、会话 id 为 scope。
 *
 * 选中的版本就是 raw_messages / messages 里现存的行，其余版本只存在 revisions.payload 里，
 * 所以上下文、摘要、记忆、世界书和沉浸对话读到的永远是选中的版本。
 * 切换版本时先用撤回的同一套删除逻辑去掉当前回复（记忆、摘要、世界书步数随之回退），再把选中版本的行原样插回。
 */

import { randomUUID } from 'crypto';
import { getDb } from '../db/index.js';
import { registerRevisionKind, saveRevision, withRevisionTransaction } from './revisions.js';
import { cutPrivateConversation } from './privateConversationCut.js';
import { getActivePrivateChat, forgetPrivateChatReplays } from './privateChatStreams.js';

const conversationOf = characterId => `char_${characterId}`;
const characterOf = conversationId => Number(String(conversationId).replace(/^char_/, ''));

function httpError(message, status) {
  const err = new Error(message);
  err.status = status;
  return err;
}

const withoutId = ({ id, ...rest }) => rest;

function insertRow(db, table, row) {
  const columns = Object.keys(row);
  return db.prepare(`INSERT INTO ${table} (${columns.join(',')}) VALUES (${columns.map(() => '?').join(',')})`)
    .run(...columns.map(c => row[c])).lastInsertRowid;
}

function nextUserRawId(db, conversationId, userRawId) {
  return db.prepare("SELECT MIN(id) FROM raw_messages WHERE conversation_id=? AND role='user' AND id>?")
    .pluck().get(conversationId, userRawId) || null;
}

function turnRaws(db, conversationId, userRawId) {
  const end = nextUserRawId(db, conversationId, userRawId) || Number.MAX_SAFE_INTEGER;
  return db.prepare("SELECT * FROM raw_messages WHERE conversation_id=? AND role<>'user' AND id>? AND id<? ORDER BY id")
    .all(conversationId, userRawId, end);
}

function speechJobs(db, messageIds) {
  if (!messageIds.length) return new Map();
  try {
    return new Map(db.prepare(`SELECT message_id, job_id FROM message_speech WHERE message_id IN (${messageIds.map(() => '?').join(',')})`)
      .all(...messageIds).map(r => [r.message_id, r.job_id]));
  } catch { return new Map(); }
}

function snapshotTurn(db, conversationId, userRawId) {
  const raws = turnRaws(db, conversationId, userRawId);
  if (!raws.length) return null;
  const rawIds = raws.map(r => r.id);
  const messages = db.prepare(`SELECT * FROM messages WHERE conversation_id=? AND raw_id IN (${rawIds.map(() => '?').join(',')}) ORDER BY raw_id, seq, id`)
    .all(conversationId, ...rawIds);
  const speech = speechJobs(db, messages.map(m => m.id));
  const replyRawId = db.prepare('SELECT raw_id FROM private_chat_replies WHERE user_raw_id=?').pluck().get(userRawId);
  return {
    firstRawId: rawIds[0],
    payload: {
      raws: raws.map(withoutId),
      messages: messages.map(m => ({ row: withoutId({ ...m, raw_id: null }), rawIndex: rawIds.indexOf(m.raw_id), speechJob: speech.get(m.id) || null })),
      replyRawIndex: replyRawId ? rawIds.indexOf(replyRawId) : -1,
      toolCalls: db.prepare('SELECT * FROM private_chat_tool_calls WHERE user_raw_id=? ORDER BY id').all(userRawId).map(withoutId),
    },
  };
}

function removeTurnReply(db, conversationId, userRawId, firstRawId) {
  cutPrivateConversation(db, characterOf(conversationId), firstRawId);
  db.prepare('DELETE FROM private_chat_tool_calls WHERE user_raw_id=?').run(userRawId);
}

function insertTurn(db, userRawId, payload) {
  const rawIds = payload.raws.map(raw => insertRow(db, 'raw_messages', raw));
  for (const { row, rawIndex, speechJob } of payload.messages) {
    const messageId = insertRow(db, 'messages', { ...row, raw_id: rawIds[rawIndex] ?? null });
    if (speechJob && db.prepare('SELECT 1 FROM speech_jobs WHERE id=?').get(speechJob)) {
      db.prepare('INSERT OR IGNORE INTO message_speech (message_id, job_id) VALUES (?, ?)').run(messageId, speechJob);
    }
  }
  if (payload.replyRawIndex >= 0) {
    db.prepare('INSERT OR REPLACE INTO private_chat_replies (user_raw_id, raw_id) VALUES (?, ?)').run(userRawId, rawIds[payload.replyRawIndex]);
  }
  for (const call of payload.toolCalls) insertRow(db, 'private_chat_tool_calls', { ...call, user_raw_id: userRawId });
}

function assertIdle(db, characterId) {
  if (getActivePrivateChat(characterId)) throw httpError('角色正在回复，请稍后再试', 409);
  if (db.prepare("SELECT 1 FROM reply_queue WHERE character_id=? AND status IN ('waiting','processing')").get(characterId)) {
    throw httpError('角色还有没回的消息，请稍后再试', 409);
  }
}

// 主动消息和礼物提示不属于这一轮回复，切换时会被一起删掉又不会被版本带回来
function assertOnlyReplyInTurn(db, conversationId, userRawId, current) {
  const userMessageId = db.prepare('SELECT MAX(id) FROM messages WHERE raw_id=?').pluck().get(userRawId) || 0;
  const later = nextUserRawId(db, conversationId, userRawId);
  const laterMessageId = later
    ? db.prepare('SELECT MIN(id) FROM messages WHERE conversation_id=? AND raw_id>=?').pluck().get(conversationId, later)
    : null;
  const loose = db.prepare('SELECT 1 FROM messages WHERE conversation_id=? AND raw_id IS NULL AND id>? AND id<? LIMIT 1')
    .get(conversationId, userMessageId, laterMessageId ?? Number.MAX_SAFE_INTEGER);
  if (loose || current?.payload.messages.some(m => m.row.is_proactive)) {
    throw httpError('这轮回复之后还有其他消息，不能切换', 409);
  }
}

// 前端确认删除之后的消息时看到的对话尾部，和现在不一致就说明中间来了新消息
function assertHead(db, conversationId, expectedLastRawId) {
  if (expectedLastRawId == null) return;
  const head = db.prepare('SELECT MAX(raw_id) FROM messages WHERE conversation_id=?').pluck().get(conversationId) || 0;
  if (head !== expectedLastRawId) throw httpError('对话有新消息，请刷新后再试', 409);
}

function assertNoRunningImages(db, conversationId, userRawId) {
  const running = db.prepare(`SELECT 1 FROM private_image_bindings b JOIN image_tasks t ON t.id=b.task_id
    WHERE b.conversation_id=? AND b.raw_id>? AND t.status IN ('pending','running') LIMIT 1`).get(conversationId, userRawId);
  if (running) throw httpError('这轮的图片还在生成，请稍后再试', 409);
}

registerRevisionKind('reply', {
  restore(row, { expectedLastRawId } = {}) {
    const db = getDb();
    const conversationId = row.scope;
    const characterId = characterOf(conversationId);
    const userRawId = Number(row.target);
    assertIdle(db, characterId);
    if (!db.prepare("SELECT 1 FROM raw_messages WHERE id=? AND conversation_id=? AND role='user'").get(userRawId, conversationId)) {
      throw httpError('这轮对话已不存在', 404);
    }
    assertHead(db, conversationId, expectedLastRawId);
    assertNoRunningImages(db, conversationId, userRawId);

    const current = snapshotTurn(db, conversationId, userRawId);
    assertOnlyReplyInTurn(db, conversationId, userRawId, current);
    const later = nextUserRawId(db, conversationId, userRawId);
    if (later) cutPrivateConversation(db, characterId, later);
    if (current) removeTurnReply(db, conversationId, userRawId, current.firstRawId);
    else db.prepare('DELETE FROM private_chat_tool_calls WHERE user_raw_id=?').run(userRawId);
    insertTurn(db, userRawId, row.payload);
    if (current) saveRevision({ kind: 'reply', target: userRawId, scope: conversationId, action: 'restore', payload: current.payload });
    forgetPrivateChatReplays(characterId);
    return { userRawId, cutLater: Boolean(later) };
  },
});

/**
 * 重新生成最新一轮回复的服务端部分：存下当前回复、删掉它，再交给前端用原 client_msg_id 走发送重试。
 * 发送接口按 client_msg_id 找到这条用户消息，不会重复写入，也没有已存回复可以回放，于是重新生成。
 */
export function prepareReplyRegenerate(characterId, userRawId) {
  const db = getDb();
  const conversationId = conversationOf(characterId);
  const result = withRevisionTransaction(() => {
    assertIdle(db, characterId);
    const user = db.prepare("SELECT id, content, client_msg_id FROM raw_messages WHERE id=? AND conversation_id=? AND role='user'")
      .get(userRawId, conversationId);
    if (!user) throw httpError('消息不存在', 404);
    if (nextUserRawId(db, conversationId, userRawId)) throw httpError('只能重新生成最新的回复', 409);
    assertNoRunningImages(db, conversationId, userRawId);
    const current = snapshotTurn(db, conversationId, userRawId);
    if (current) {
      assertOnlyReplyInTurn(db, conversationId, userRawId, current);
      saveRevision({ kind: 'reply', target: userRawId, scope: conversationId, action: 'regenerate', payload: current.payload });
      removeTurnReply(db, conversationId, userRawId, current.firstRawId);
    } else if (db.prepare("SELECT 1 FROM revisions WHERE kind='reply' AND target=?").get(String(userRawId))) {
      // 上次重新生成删掉回复后没能发出去，直接再发一次
      db.prepare('DELETE FROM private_chat_tool_calls WHERE user_raw_id=?').run(userRawId);
    } else {
      throw httpError('这条消息还没有回复', 409);
    }
    let clientMsgId = user.client_msg_id;
    if (!clientMsgId) {
      clientMsgId = randomUUID();
      db.prepare('UPDATE raw_messages SET client_msg_id=? WHERE id=?').run(clientMsgId, userRawId);
    }
    return { clientMsgId, content: user.content };
  });
  forgetPrivateChatReplays(characterId);
  return result;
}

/** 每轮的版本顺序按回复写成的时间排，切换后不会变；当前选中的版本 id 为 null */
export function listReplyVersions(characterId) {
  const db = getDb();
  const conversationId = conversationOf(characterId);
  const byTurn = new Map();
  for (const row of db.prepare("SELECT id, target, payload FROM revisions WHERE kind='reply' AND scope=?").all(conversationId)) {
    const born = JSON.parse(row.payload).raws?.[0]?.created_at || '';
    if (!byTurn.has(row.target)) byTurn.set(row.target, []);
    byTurn.get(row.target).push({ id: row.id, born });
  }
  const turns = {};
  for (const [target, versions] of byTurn) {
    const live = turnRaws(db, conversationId, Number(target))[0];
    if (live) versions.push({ id: null, born: live.created_at });
    versions.sort((a, b) => a.born.localeCompare(b.born) || (a.id ?? Infinity) - (b.id ?? Infinity));
    turns[target] = { versions: versions.map(v => v.id), index: versions.findIndex(v => v.id === null) };
  }
  return turns;
}
