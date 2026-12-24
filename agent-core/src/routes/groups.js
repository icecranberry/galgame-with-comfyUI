/**
 * 群聊 API
 *
 * GET    /api/groups                 群列表（含成员、未读数）
 * POST   /api/groups                 建群 { name?, topic?, member_ids }
 * PATCH  /api/groups/:id             改名/主题/成员调整
 * POST   /api/groups/:id/avatar      上传/清除群头像（base64，空值 = 恢复成员拼图）
 * DELETE /api/groups/:id             解散（级联清理消息/记忆/摘要/向量）
 * GET    /api/groups/:id/messages    全部消息（含发言角色信息）
 * POST   /api/groups/:id/seen        更新阅读进度 { message_id } 或手动标为已读 { all: true }
 * POST   /api/groups/:id/chat        用户发言 → SSE 流式返回本轮剧本
 */
import { Router } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getDb } from '../db/index.js';
import { resolveUserSticker } from '../db/userParticipation.js';
import { config } from '../config.js';
import {
  groupConvId, getGroupWithMembers, writeGroupUserMessage, runGroupRound, isGroupRoundRunning,
  truncateRoundAfter, invalidateGroupTranscriptBoundary, isGroupPostProcessing,
} from '../services/groupChatEngine.js';
import { removeGroupRaws } from '../services/groupRoundUndo.js';
import { lastRoundStart } from '../services/chatRounds.js';
import { createLorebookRepository } from '../db/lorebookRepository.js';
import { clearConversationMemories } from '../services/memory/memoryRepository.js';
import { broadcast } from '../services/unifiedStreamBus.js';
import { beginTurn } from '../services/llmTelemetry.js';
import { chatStreamStarted, chatStreamEnded } from '../services/chatActivity.js';

const router = Router();

// 群头像与角色/用户头像同目录（app.js 静态挂载 /avatars → data/avatars）
const AVATARS_DIR = path.join(path.dirname(path.dirname(path.dirname(fileURLToPath(import.meta.url)))), 'data', 'avatars');

/** 删除群头像文件：只取 basename，杜绝路径穿越 */
function deleteGroupAvatarFile(avatarPath) {
  if (!avatarPath) return;
  const filePath = path.join(AVATARS_DIR, path.basename(avatarPath));
  try { if (fs.existsSync(filePath)) fs.unlinkSync(filePath); } catch { /* 文件已不存在时忽略 */ }
}

function toISODate(sqliteDT) {
  if (!sqliteDT) return sqliteDT;
  return sqliteDT.replace(' ', 'T') + '.000Z';
}

function getLastMessagePreview(groupId) {
  const db = getDb();
  const last = db.prepare(`
    SELECT m.id, m.role, m.content, m.images, c.display_name AS speaker_name
    FROM messages m
    LEFT JOIN characters c ON c.id = m.speaker_character_id
    WHERE m.conversation_id = ?
    ORDER BY m.created_at DESC, m.id DESC
    LIMIT 1
  `).get(groupConvId(groupId));

  if (!last) return { last_message: null, last_message_id: null };

  let hasImages = false;
  try {
    const images = JSON.parse(last.images || '[]');
    hasImages = Array.isArray(images) && images.length > 0;
  } catch { /* invalid legacy image data is treated as no image */ }

  const speaker = last.role === 'user' ? '我' : (last.speaker_name || '角色');
  const content = String(last.content || '').trim();
  return {
    last_message: `${speaker}：${hasImages || !content ? '[图片]' : content.slice(0, 80)}`,
    last_message_id: last.id,
  };
}

function groupReadState(group) {
  const { unread, latest_unread_id } = getDb().prepare(`
    SELECT COUNT(*) AS unread, MAX(id) AS latest_unread_id FROM messages
    WHERE conversation_id = ? AND role = 'assistant' AND id > ?
  `).get(groupConvId(group.id), group.last_seen_message_id);
  return {
    last_seen_at: toISODate(group.last_seen_at),
    last_seen_message_id: group.last_seen_message_id,
    latest_unread_id,
    unread,
  };
}

function serializeGroup(group) {
  return {
    id: group.id,
    name: group.name,
    topic: group.topic || '',
    created_by: group.created_by,
    creator_character_id: group.creator_character_id,
    avatar_path: group.avatar_path || null,
    idle_enabled: !!group.idle_enabled,
    last_message_at: toISODate(group.last_message_at),
    created_at: toISODate(group.created_at),
    ...groupReadState(group),
    generating: isGroupRoundRunning(group.id),
    ...getLastMessagePreview(group.id),
    members: group.members.map(m => ({
      id: m.id, display_name: m.display_name, avatar_path: m.avatar_path,
    })),
  };
}

// GET /api/groups — 群列表
router.get('/', (req, res) => {
  const db = getDb();
  const groups = db.prepare(
    `SELECT * FROM group_chats ORDER BY last_message_at DESC NULLS LAST, id DESC`
  ).all();
  res.json({
    groups: groups.map(g => serializeGroup({ ...g, members: getGroupWithMembers(g.id)?.members || [] })),
  });
});

// POST /api/groups — 建群
router.post('/', (req, res) => {
  const { name, topic, member_ids } = req.body || {};
  if (!Array.isArray(member_ids) || member_ids.length < 2) {
    return res.status(400).json({ error: '群聊至少需要 2 个角色成员' });
  }
  const db = getDb();
  const chars = member_ids.map(id => db.prepare('SELECT id, display_name FROM characters WHERE id = ?').get(id)).filter(Boolean);
  if (chars.length < 2) {
    return res.status(400).json({ error: '成员角色不存在' });
  }

  const groupName = (name || '').trim() || chars.map(c => c.display_name).slice(0, 3).join('、') + (chars.length > 3 ? '等' : '') + '的群聊';
  const result = db.prepare(`
    INSERT INTO group_chats (name, topic, created_by, next_idle_at, last_seen_at)
    VALUES (?, ?, 'user', datetime('now', '+' || (60 + abs(random()) % 120) || ' minutes'), datetime('now'))
  `).run(groupName, (topic || '').trim());
  const groupId = result.lastInsertRowid;

  const insertMember = db.prepare(`INSERT OR IGNORE INTO group_members (group_id, character_id) VALUES (?, ?)`);
  for (const c of chars) insertMember.run(groupId, c.id);

  const group = getGroupWithMembers(groupId);
  res.json({ group: serializeGroup(group) });
});

// PATCH /api/groups/:id — 更新群设置
router.patch('/:id', (req, res) => {
  const db = getDb();
  const groupId = parseInt(req.params.id, 10);
  const group = db.prepare('SELECT * FROM group_chats WHERE id = ?').get(groupId);
  if (!group) return res.status(404).json({ error: '群不存在' });

  const { name, topic, member_ids, add_member_ids, remove_member_ids } = req.body || {};

  let replacementMemberIds = null;
  if (member_ids !== undefined) {
    if (!Array.isArray(member_ids)) return res.status(400).json({ error: 'member_ids 必须是数组' });
    replacementMemberIds = [...new Set(member_ids.map(Number).filter(Number.isInteger))];
  } else if (Array.isArray(add_member_ids) || Array.isArray(remove_member_ids)) {
    const currentIds = db.prepare(`SELECT character_id FROM group_members WHERE group_id = ?`).pluck().all(groupId);
    const nextIds = new Set(currentIds);
    for (const id of (add_member_ids || []).map(Number).filter(Number.isInteger)) nextIds.add(id);
    for (const id of (remove_member_ids || []).map(Number).filter(Number.isInteger)) nextIds.delete(id);
    replacementMemberIds = [...nextIds];
  }

  if (replacementMemberIds !== null) {
    if (replacementMemberIds.length < 2) return res.status(400).json({ error: '群聊至少保留 2 个角色成员' });
    const placeholders = replacementMemberIds.map(() => '?').join(',');
    const validCount = db.prepare(`SELECT COUNT(*) AS c FROM characters WHERE id IN (${placeholders})`).get(...replacementMemberIds).c;
    if (validCount !== replacementMemberIds.length) return res.status(400).json({ error: '成员角色不存在' });
  }

  const updateGroup = db.transaction(() => {
    if (name !== undefined) db.prepare(`UPDATE group_chats SET name = ? WHERE id = ?`).run(String(name).trim() || group.name, groupId);
    if (topic !== undefined) db.prepare(`UPDATE group_chats SET topic = ? WHERE id = ?`).run(String(topic).trim(), groupId);
    if (replacementMemberIds !== null) {
      db.prepare(`DELETE FROM group_members WHERE group_id = ?`).run(groupId);
      const insert = db.prepare(`INSERT INTO group_members (group_id, character_id) VALUES (?, ?)`);
      for (const id of replacementMemberIds) insert.run(groupId, id);
    }
  });
  updateGroup();

  res.json({ group: serializeGroup(getGroupWithMembers(groupId)) });
});

// POST /api/groups/:id/avatar — 上传群头像（base64 png），空 base64 = 恢复默认（成员拼图）
router.post('/:id/avatar', (req, res) => {
  const db = getDb();
  // :id 会拼进头像文件名，先归一化为正整数，防止编码绕过造成目录穿越
  const groupId = parseInt(req.params.id, 10);
  if (!Number.isSafeInteger(groupId) || groupId <= 0) {
    return res.status(400).json({ error: '无效的群聊 ID' });
  }
  const group = db.prepare('SELECT id, avatar_path FROM group_chats WHERE id = ?').get(groupId);
  if (!group) return res.status(404).json({ error: '群不存在' });

  const { base64 } = req.body || {};
  if (!base64) {
    deleteGroupAvatarFile(group.avatar_path);
    db.prepare('UPDATE group_chats SET avatar_path = NULL WHERE id = ?').run(groupId);
    return res.json({ ok: true, avatar_path: null });
  }

  fs.mkdirSync(AVATARS_DIR, { recursive: true });
  // 文件名带时间戳：/avatars 静态缓存 30 天，换头像必须换 URL
  const filename = `group_${groupId}_${Date.now()}.png`;
  const base64Data = String(base64).replace(/^data:image\/\w+;base64,/, '');
  fs.writeFileSync(path.join(AVATARS_DIR, filename), Buffer.from(base64Data, 'base64'));

  deleteGroupAvatarFile(group.avatar_path);
  const avatarPath = `/avatars/${filename}`;
  db.prepare('UPDATE group_chats SET avatar_path = ? WHERE id = ?').run(avatarPath, groupId);
  res.json({ ok: true, avatar_path: avatarPath });
});

function cutGroupRoute(findCut) {
  return (req, res, next) => {
    const db = getDb();
    const groupId = parseInt(req.params.id, 10);
    if (!Number.isInteger(groupId)) return res.status(400).json({ error: '无效的群聊 ID' });
    if (isGroupRoundRunning(groupId)) {
      return res.status(409).json({ error: '当前回复或图片还没有生成完成，请稍后再试' });
    }
    if (isGroupPostProcessing(groupId)) {
      return res.status(409).json({ error: '正在整理本轮记忆，请稍后再试' });
    }
    const conversationId = groupConvId(groupId);
    try {
      const found = findCut(db, groupId, conversationId, req);
      if (found.error) return res.status(found.status).json({ error: found.error });
      if (found.cut == null) return res.json({ ok: true, deleted: 0, last_message_at: null });
      const removed = removeGroupRaws(db, groupId, found.cut);
      createLorebookRepository(db).rewind(conversationId, db.prepare('SELECT COUNT(*) AS n FROM raw_messages WHERE conversation_id=?').get(conversationId).n);
      invalidateGroupTranscriptBoundary(groupId);
      const lastMessageAt = db.prepare('SELECT MAX(created_at) AS value FROM messages WHERE conversation_id = ?').get(conversationId).value;
      const deleted = removed.messages;
      broadcast('group_round_undone', { group_id: groupId, deleted, last_message_at: toISODate(lastMessageAt) });
      res.json({ ok: true, deleted, last_message_at: toISODate(lastMessageAt) });
    } catch (err) {
      next(err);
    }
  };
}

// DELETE /api/groups/:id/messages/last-round — 撤回上一轮群聊
router.delete('/:id/messages/last-round', cutGroupRoute((db, groupId, conversationId) => {
  if (!db.prepare('SELECT id FROM group_chats WHERE id = ?').get(groupId)) return { status: 404, error: '群不存在' };
  const raws = db.prepare(`SELECT id, role FROM raw_messages WHERE conversation_id = ? AND role IN ('user', 'assistant')
    ORDER BY id DESC`).all(conversationId);
  return { cut: lastRoundStart(raws) };
}));

// DELETE /api/groups/:id/messages/from/:rawId — 删掉用户的这条消息和之后的全部群聊
router.delete('/:id/messages/from/:rawId', cutGroupRoute((db, groupId, conversationId, req) => {
  const rawId = Number(req.params.rawId);
  if (!Number.isSafeInteger(rawId) || rawId <= 0) return { status: 400, error: '无效的消息' };
  if (!db.prepare("SELECT id FROM raw_messages WHERE id = ? AND conversation_id = ? AND role = 'user'").get(rawId, conversationId)) return { status: 404, error: '消息不存在' };
  return { cut: rawId };
}));

// DELETE /api/groups/:id — 解散群
router.delete('/:id', (req, res, next) => {
  const db = getDb();
  const groupId = parseInt(req.params.id, 10);
  if (!Number.isInteger(groupId)) return res.status(400).json({ error: '无效的群聊 ID' });
  if (isGroupRoundRunning(groupId)) {
    return res.status(409).json({ error: '当前回复或图片还没有生成完成，请稍后再解散' });
  }
  if (isGroupPostProcessing(groupId)) {
    return res.status(409).json({ error: '正在整理本轮记忆，请稍后再解散' });
  }

  const conversationId = groupConvId(groupId);
  try {
    const group = db.prepare(`SELECT id, avatar_path FROM group_chats WHERE id = ?`).get(groupId);
    if (!group) return res.status(404).json({ error: '群不存在' });

    // SQLite 记忆正文、版本关系、checkpoint、审计、索引任务及所有 profile/legacy 向量统一清理。
    clearConversationMemories(conversationId);
    const transaction = db.transaction(() => {
      db.prepare(`DELETE FROM rolling_summaries WHERE conversation_id = ?`).run(conversationId);
      db.prepare(`DELETE FROM image_tasks WHERE conversation_id = ?`).run(conversationId);
      db.prepare(`DELETE FROM messages WHERE conversation_id = ?`).run(conversationId);
      db.prepare(`DELETE FROM raw_messages WHERE conversation_id = ?`).run(conversationId);
      createLorebookRepository(db).rewind(conversationId);
      db.prepare(`DELETE FROM group_chats WHERE id = ?`).run(groupId);
    });
    transaction();
    // 群头像文件随群一起清掉，避免 data/avatars 里堆积孤儿图
    deleteGroupAvatarFile(group.avatar_path);
    invalidateGroupTranscriptBoundary(groupId);
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

// GET /api/groups/:id/messages — 全部消息
router.get('/:id/messages', (req, res) => {
  const db = getDb();
  const groupId = parseInt(req.params.id, 10);
  const group = getGroupWithMembers(groupId);
  if (!group) return res.status(404).json({ error: '群不存在' });

  const paged = req.query.limit !== undefined;
  const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || 20));
  const before = Number(req.query.before) || 0;
  const messages = db.prepare(`
    SELECT m.id, m.raw_id, m.role, m.content, m.images, m.seq, m.created_at,
           m.speaker_character_id, c.display_name AS speaker_name, c.avatar_path AS speaker_avatar
    FROM messages m
    LEFT JOIN characters c ON c.id = m.speaker_character_id
    WHERE m.conversation_id = ? ${paged && before > 0 ? 'AND m.id < ?' : ''}
    ORDER BY m.id ${paged ? 'DESC LIMIT ?' : 'ASC'}
  `).all(groupConvId(groupId), ...(paged && before > 0 ? [before] : []), ...(paged ? [limit] : [])).map(m => ({ ...m, created_at: toISODate(m.created_at) }));
  if (paged) messages.reverse();

  res.json({ group: serializeGroup(group), messages });
});

// 自动已读必须指定本群的消息。旧请求晚到、回看历史都不能把进度往回改。
router.post('/:id/seen', (req, res) => {
  const db = getDb();
  const groupId = Number(req.params.id);
  const conversationId = groupConvId(groupId);
  let messageId = req.body?.message_id;
  if (req.body?.all === true) {
    messageId = db.prepare('SELECT MAX(id) FROM messages WHERE conversation_id = ?').pluck().get(conversationId) || 0;
  } else if (!Number.isSafeInteger(messageId) || messageId <= 0 ||
    !db.prepare('SELECT 1 FROM messages WHERE id = ? AND conversation_id = ?').get(messageId, conversationId)) {
    return res.status(400).json({ error: '无效的群聊消息' });
  }
  db.prepare(`
    UPDATE group_chats SET last_seen_message_id = ?, last_seen_at = datetime('now')
    WHERE id = ? AND last_seen_message_id < ?
  `).run(messageId, groupId, messageId);
  const group = db.prepare('SELECT id, last_seen_at, last_seen_message_id FROM group_chats WHERE id = ?').get(groupId);
  if (!group) return res.status(404).json({ error: '群不存在' });
  res.json({ ok: true, ...groupReadState(group) });
});

// POST /api/groups/:id/nudge — 冷场续聊：用户在群里停留但没人说话，触发角色接着聊
// 消息经统一 SSE 总线（group_message）推送，本接口只返回结果统计
router.post('/:id/nudge', async (req, res) => {
  const groupId = parseInt(req.params.id, 10);
  const group = getGroupWithMembers(groupId);
  if (!group) return res.status(404).json({ error: '群不存在' });
  if (isGroupRoundRunning(groupId)) return res.json({ ok: false, busy: true });

  beginTurn(groupConvId(groupId));
  // 冷场续聊同样是一轮真实群聊生成：登记为活跃流，整理 daemon 让路
  chatStreamStarted();
  try {
    const { messages, busy } = await runGroupRound(groupId, {
      trigger: 'lull',
      emit: (event, data) => {
        if (event === 'group_msg') broadcast('group_message', data);
        if (event === 'group_msg_update') broadcast('group_message_update', { ...data, group_id: groupId });
        if (event === 'generate_start') broadcast('group_image_start', data);
        if (event === 'generate_done') broadcast('group_image_done', data);
        if (event === 'generate_error') broadcast('group_image_error', data);
      },
    });
    res.json({ ok: true, busy: !!busy, count: messages.length });
  } catch (err) {
    console.error(`[groups] nudge error for group ${groupId}:`, err.message);
    res.status(500).json({ error: err.message });
  } finally {
    chatStreamEnded();
  }
});

// POST /api/groups/:id/chat — 用户发言，SSE 返回本轮剧本
// body: { messages: [{text, client_msg_id}] } 或兼容旧版 { message, client_msg_id }
//       truncate_after_msg_id: 用户打断播放时，抛弃该 id 之后未上屏的分句（同步清库）
router.post('/:id/chat', async (req, res) => {
  const { message, client_msg_id, messages: batch, truncate_after_msg_id } = req.body || {};
  const items = Array.isArray(batch) && batch.length > 0
    ? batch.filter(m => m && typeof m.text === 'string' && m.text.trim())
    : (typeof message === 'string' && message.trim() ? [{ text: message, client_msg_id, stickerId: req.body.stickerId }] : []);
  if (items.length === 0) {
    return res.status(400).json({ error: 'message is required' });
  }
  const groupId = parseInt(req.params.id, 10);
  const group = getGroupWithMembers(groupId);
  if (!group) return res.status(404).json({ error: '群不存在' });

  // Reject removed stickers before interrupting a round or partially saving a batch.
  for (const item of items) {
    if (item.stickerId == null || resolveUserSticker(getDb(), item.stickerId, item.text)) continue;
    if (item.client_msg_id && getDb().prepare("SELECT 1 FROM raw_messages WHERE conversation_id=? AND client_msg_id=? AND role='user'")
      .get(groupConvId(groupId), item.client_msg_id)) continue;
    return res.status(400).json({ error: '表情包已移除' });
  }

  // 开启本轮 LLM 调用统计（剧本生成 + 生图 prompt + 按配置轮次推进的历史摘要）
  beginTurn(groupConvId(groupId));

  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'X-Accel-Buffering': 'no',
  });
  req.socket.setTimeout(0);
  res.setTimeout(0);
  // 登记为"活跃前台聊天流"：记忆整理 daemon 据此让路（1v1 聊天在 chat.js 同样登记）
  chatStreamStarted();
  res.on('close', () => chatStreamEnded());
  const send = (event, data) => res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);

  try {
    // 打断截断：上一轮仍在生成时跳过（引擎还在写新行，删了也白删）
    if (Number.isInteger(truncate_after_msg_id) && !isGroupRoundRunning(groupId)) {
      truncateRoundAfter(groupId, truncate_after_msg_id);
    }

    for (const item of items) {
      const { msgId, rawId, duplicate } = writeGroupUserMessage(groupId, item.text, item.client_msg_id, item.stickerId);
      send('msg_saved', {
        id: msgId, raw_id: rawId, role: 'user', client_msg_id: item.client_msg_id || null,
        created_at: new Date().toISOString(), duplicate: !!duplicate,
      });
    }

    send('response_start', {});
    await runGroupRound(groupId, {
      trigger: 'user',
      userMessage: items.map(i => i.text).join('\n'),
      emit: (event, data) => {
        send(event, data);
        // 同步广播到统一 SSE 总线：其他页面（未打开该群）也能收到红点/新消息/图片
        if (event === 'group_msg') broadcast('group_message', data);
        if (event === 'group_msg_update') broadcast('group_message_update', { ...data, group_id: groupId });
        if (event === 'generate_start') broadcast('group_image_start', data);
        if (event === 'generate_done') broadcast('group_image_done', data);
        if (event === 'generate_error') broadcast('group_image_error', data);
      },
    });
    send('response_end', {});
  } catch (err) {
    console.error(`[groups] chat error for group ${groupId}:`, err.message);
    send('error', { message: err.message });
  } finally {
    res.end();
  }
});

export default router;
