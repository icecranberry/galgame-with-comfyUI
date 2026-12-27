import { resolveUserSticker } from '../db/userParticipation.js';
import { notifyCode } from '../mods/codeBus.js';
import { Router } from 'express';
import { getDb, repairFtsIndex } from '../db/index.js';
import { chatStream, chatAgentStream, captureLlmRoute } from '../llm/llm-client.js';
import { createPrivateChatPrompt } from '../services/privateChatPrompt.js';
import { createLorebookRepository } from '../db/lorebookRepository.js';
import { config } from '../config.js';
import { privateEmojiContext, recallPrivateMemoryContext } from '../services/privateChatContextBuilder.js';
import {
  isSoulEnabled, reflectSoul, saveSoulState,
} from '../services/soulEngine.js';
import { activeMemorySearch, parseRecallInstruction, formatMemoryRecallBlock } from '../services/memory/activeSearch.js';
import { curateChatMemories } from '../services/memoryExtractor.js';
import { deleteByConversation } from '../services/vectorClient.js';
import { clearConversationMemories, rollbackMemoriesFromRawId } from '../services/memory/memoryRepository.js';
import { pauseLife, rollbackLifeSources } from '../services/lifeTrajectories/scheduler.js';
import { maybeSummarize } from '../services/summarizer.js';
import { maybeExtractPortrait } from '../services/portraitExtractor.js';
import {
  loadEmotionState, evolveEmotion, evaluateStimulus,
  stateToPrompt, saveEmotionSnapshot, emotionDashboard,
  loadAffinity, saveAffinity, evolveAffinity, getCompositeEmotion,
} from '../services/emotionEngine.js';
import { generateImage, captureImageGenerationConfig } from '../services/imageSkill.js';
import { charArtistOverride } from '../services/characterImageOpts.js';
import { takePrivateNewspaperBlockFor } from '../services/newspaperService.js';
import { RAG_TIMEOUT_FAST_MS } from '../services/imagePromptKnowledge.js';
import { getEventVadModifier } from '../services/eventGenerator.js';
import { computeProactiveScore, updateNextProactiveAt, resetUnansweredStreak, getUnansweredStreak } from '../services/proactiveChatScheduler.js';
import { getProactiveMode } from '../services/proactive/proactiveTiming.js';
import { stripTags, createPrivateReplySplitter, normalizePrivateReplyRows, privateReplyText } from '../services/privateChatNarration.js';
import { planChatImage } from '../services/chatImageWillingness.js';
import { invalidateGalleryCache } from '../services/galleryCache.js';
import { saveBase64Image } from '../services/imagePaths.js';
import { parseEmojiText, parseCharacterLoras } from '../services/emojiService.js';
import { buildImagePromptMessages, executePrivateImage } from '../services/privateChatImageBuilder.js';
import { getGalgameEmojiPreference } from '../services/chatModePrompt.js';
import { getReplyDelay, isTempWoken, extendTempWake } from '../services/scheduleManager.js';
import { markProjectedSleep } from '../mods/sleepQueue.js';
import { retainedModBlock } from '../mods/prompts.js';
import {
  PRIVATE_APPOINTMENT_TOOL_NAME,
  createPrivateAppointmentTool, getPrivateAppointmentTurn,
} from '../services/privateChatAppointments.js';
import { broadcast } from '../services/unifiedStreamBus.js';
import { getStandingDisplay, publishStandingKeys, suggestStandingExpression } from '../services/standingDisplay.js';
import { randomUUID as standingTurnId } from 'crypto';
import { readDialogueTranscript } from '../services/dialogueTranscript.js';
import { ensureDreamOnDemand, generateLiveDreamMurmur, decorateDreamImagePrompt } from '../services/dreamService.js';
import { matchAll } from '../services/characterSearch.js';
import { findPrivateChat, forgetPrivateChatReplays, getActivePrivateChat, startPrivateChat } from '../services/privateChatStreams.js';
import { generateReplyGuesses } from '../services/privateChatGuesses.js';
import { listUnreadPrivateReplies, readPrivateReplyGuesses, recordUnreadPrivateReply } from '../services/privateChatState.js';
import { createCharacterTownChatGuard, buildCharacterTownSceneBlock } from '../services/characterChatTownContext.js';
import { getTownState } from '../services/town/townService.js';
import { lastRoundStart } from '../services/chatRounds.js';
import { clearPrivateImageTurns, streamPrivateChatTools, queuePrivateImage, savePrivateChatReply, getSavedPrivateChatReply, getPrivateChatToolResume, recordPrivateChatTool, retryPrivateImage, privateImageNotifier } from '../services/privateChatImageTools.js';

import { townAIRequest } from '../services/town/townAIService.js';
const router = Router();
const townChatAI = townAIRequest(getDb, true);

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

// ── 打字节奏：按分句文字长度随机 300~900ms，模拟真人打字（短句快、长句慢、带随机抖动） ──
const typingDelay = (text = '') => {
  const len = Math.min(30, (text || '').length || 1); // 长度封顶 30 字，避免超长句停顿过久
  const base = 300 + (len / 30) * 300;                // 长度映射 300~600ms
  const jitter = Math.random() * 300;                 // 随机抖动 0~300ms
  return Math.min(900, Math.round(base + jitter));    // 最终落在 300~900ms
};

// ── 临时表达风格池：小概率注入，让"怎么说"像真人一样随心情/话题变化 ──
// 只影响本次回复，不改变性格底色；放历史聊天之后，越靠近"现在要回复"越容易被接住。
const TEMP_STYLE_POOL = [
  '先吐槽一句，再正常接话',
  '这次带点懒散随意的语气',
  '用一句玩笑话开场，再认真说',
  '这次说话稍微正经一点',
];
const TEMP_STYLE_POOL_OATH = [
  ...TEMP_STYLE_POOL,
  '这次带点撒娇的意味',
  '语气软一点，带点想念',
];
// 低好感（<40）专用：风格池与关系深度档位同向，避免中性/亲昵风格把恶劣态度拉回去
const TEMP_STYLE_POOL_HOSTILE = [
  '这次带点阴阳怪气的味儿，笑里藏刀',
  '先冷笑一声，再用敷衍的一句话把 ta 顶回去',
  '带点瞧不起的语气，把 ta 的话贬一顿再说',
  '用最短最冲的话回应，一副懒得搭理的样子',
];

// ── 回复猜想冷却：每个 conversation 生成一次后进入 20s 冷却，用户新消息到达时重置 ──
const guessCooldowns = new Map();  // conversationId -> timestamp(ms)


// ── character_id → conversation_id 映射 ──
function convId(charId) { return `char_${charId}`; }

// 将 SQLite CURRENT_TIMESTAMP (UTC, 无时区标记) 转为 ISO 8601
// SQLite: "YYYY-MM-DD HH:MM:SS"  →  JS: 被误解析为本地时间（各浏览器行为不一致）
// 统一转为 "YYYY-MM-DDTHH:MM:SS.000Z" 确保前端正确按 UTC 转换显示
function toISODate(sqliteDT) {
  if (!sqliteDT) return sqliteDT;
  return sqliteDT.replace(' ', 'T') + '.000Z';
}

// DELETE /api/characters/:id/messages — 清空角色对话记录
router.delete('/characters/:id/messages', (req, res, next) => {
  const db = getDb();
  // 入口即校验：id 必须是正整数，conversationId 由校验后的数字构造（不直接拼接原始输入）
  const charId = parseInt(req.params.id, 10);
  if (!Number.isSafeInteger(charId) || charId <= 0) {
    return res.status(400).json({ error: 'invalid character id' });
  }
  if (getActivePrivateChat(charId)) return res.status(409).json({ error: '角色正在回复，请稍后再清空聊天记录' });
  const conversationId = `char_${charId}`;

  const doDelete = db.transaction(() => {
    // 先统一清理聊天长期记忆及其版本、checkpoint、审计和独立向量索引
    clearConversationMemories(conversationId);
    pauseLife(db, charId, true);
    db.prepare('DELETE FROM emotion_snapshots WHERE conversation_id = ?').run(conversationId);
    db.prepare('DELETE FROM rolling_summaries WHERE conversation_id = ?').run(conversationId);

    db.prepare('DELETE FROM user_portraits WHERE character_id = ?').run(charId);
    // 删除奇遇数据
    db.prepare('DELETE FROM character_events WHERE character_id = ?').run(charId);
    db.prepare('DELETE FROM event_history WHERE character_id = ?').run(charId);
    // 重置好感度到默认值
    db.prepare('UPDATE user_relationships SET affinity = 50 WHERE character_id = ?').run(charId);
    // 重置主动聊天连胜计数
    db.prepare('UPDATE characters SET proactive_streak = 0 WHERE id = ?').run(charId);
    clearPrivateImageTurns(db, conversationId);
    // 主表
    db.prepare('DELETE FROM messages WHERE conversation_id = ?').run(conversationId);
    db.prepare('DELETE FROM raw_messages WHERE conversation_id = ?').run(conversationId);
    createLorebookRepository(db).rewind(conversationId);
  });

  try {
    doDelete();
  } catch (err) {
    // FTS5 虚拟表损坏时 DELETE 触发器（messages_ad）写入 messages_fts 会失败，
    // 重建 FTS 后重试即可。主表和 raw_messages 的数据不受影响。
    if (err.code === 'SQLITE_CORRUPT_VTAB') {
      console.warn('[chat] FTS5 corrupted during message delete, repairing...');
      try {
        repairFtsIndex();
        doDelete();
        console.log('[chat] retry after FTS repair succeeded');
      } catch (retryErr) {
        console.error('[chat] retry after FTS repair failed:', retryErr.message);
        return next(retryErr);
      }
    } else {
      return next(err);
    }
  }

  // 清理 ChromaDB 中该 conversation 的向量
  deleteByConversation(conversationId).then(
    n => { if (n > 0) console.log(`[chat] chroma deleted ${n} vectors for ${conversationId}`); },
    err => console.error(`[chat] chroma cleanup failed for ${conversationId}:`, err.message)
  );
  forgetPrivateChatReplays(charId);
  res.json({ ok: true });
});

function truncatePrivateConversation(db, conversationId, fromRawId) {
  if (rollbackMemoriesFromRawId(conversationId, fromRawId)) rollbackLifeSources(db, conversationId);
  clearPrivateImageTurns(db, conversationId, fromRawId);
  // 旧记录可能把来源指向被删的气泡。保留快照/画像名称与内容，并解除即将消失的引用。
  const deletedMessageIds = 'SELECT id FROM messages WHERE conversation_id=? AND raw_id>=?';
  db.prepare(`UPDATE emotion_snapshots SET after_msg_id=NULL WHERE after_msg_id IN (${deletedMessageIds})`).run(conversationId, fromRawId);
  db.prepare(`UPDATE user_portraits SET source_msg_id=NULL WHERE source_msg_id IN (${deletedMessageIds})`).run(conversationId, fromRawId);
  db.prepare(`UPDATE memory_fragments SET source_msg_id=NULL WHERE source_msg_id IN (${deletedMessageIds})`).run(conversationId, fromRawId);
  db.prepare('DELETE FROM rolling_summaries WHERE conversation_id=? AND end_msg_id>=?').run(conversationId, fromRawId);
  const messages = db.prepare('DELETE FROM messages WHERE conversation_id=? AND raw_id>=?').run(conversationId, fromRawId);
  // unread、guesses、private_chat_replies 都随原文的外键级联删除。
  const raw = db.prepare('DELETE FROM raw_messages WHERE conversation_id=? AND id>=?').run(conversationId, fromRawId);
  const nextStep = db.prepare('SELECT COUNT(*) FROM raw_messages WHERE conversation_id=?').pluck().get(conversationId) + 1;
  createLorebookRepository(db).rewind(conversationId, nextStep);
  return raw.changes + messages.changes;
}

function runWithFtsRepair(fn, label, next) {
  try {
    fn();
  } catch (err) {
    if (err.code !== 'SQLITE_CORRUPT_VTAB') return next(err);
    console.warn(`[chat] FTS5 corrupted during ${label}, repairing...`);
    try {
      repairFtsIndex();
      fn();
      console.log(`[chat] ${label} retry after FTS repair succeeded`);
    } catch (retryErr) {
      console.error(`[chat] ${label} retry failed:`, retryErr.message);
      next(retryErr);
    }
  }
}

// 礼物说明、旧版奇遇卡没有 raw_id，排在保留内容之后的也一并删掉。
function cutPrivateConversation(db, characterId, cutRawId) {
  const conversationId = convId(characterId);
  const lastKeptMessageId = db.prepare('SELECT MAX(id) FROM messages WHERE conversation_id=? AND raw_id<?').pluck().get(conversationId, cutRawId) || 0;
  const orphans = db.prepare('DELETE FROM messages WHERE conversation_id=? AND raw_id IS NULL AND id>?').run(conversationId, lastKeptMessageId);
  const deleted = truncatePrivateConversation(db, conversationId, cutRawId) + orphans.changes;
  const lastUserRawId = db.prepare("SELECT MAX(id) FROM raw_messages WHERE conversation_id=? AND role='user'").pluck().get(conversationId) || 0;
  db.prepare(`UPDATE characters SET proactive_streak=(
    SELECT COUNT(DISTINCT raw_id) FROM messages
    WHERE conversation_id=? AND is_proactive=1 AND event_id IS NULL AND raw_id>?
  ) WHERE id=?`).run(conversationId, lastUserRawId, characterId);
  return deleted;
}

function cutPrivateRoute(label, findCut) {
  return (req, res, next) => {
    const db = getDb();
    const conversationId = convId(req.params.id);
    if (getActivePrivateChat(req.params.id)) return res.status(409).json({ error: '角色正在回复，请稍后再试' });
    const found = findCut(db, conversationId, req);
    if (found.error) return res.status(found.status).json({ error: found.error });
    forgetPrivateChatReplays(req.params.id);
    runWithFtsRepair(() => {
      const deleted = found.cut == null ? 0 : db.transaction(() => cutPrivateConversation(db, req.params.id, found.cut))();
      res.json({ ok: true, deleted });
    }, label, next);
  };
}

// DELETE /api/characters/:id/messages/last-round — 撤回上一轮对话
router.delete('/characters/:id/messages/last-round', cutPrivateRoute('undo last round', (db, conversationId) => {
  const raws = db.prepare(`SELECT id, role FROM raw_messages WHERE conversation_id=? AND role IN ('user','assistant')
    ORDER BY id DESC`).all(conversationId);
  return { cut: lastRoundStart(raws) };
}));

// DELETE /api/characters/:id/messages/from/:rawId — 删掉用户的这条消息和之后的全部对话
router.delete('/characters/:id/messages/from/:rawId', cutPrivateRoute('cut from message', (db, conversationId, req) => {
  const rawId = Number(req.params.rawId);
  if (!Number.isSafeInteger(rawId) || rawId <= 0) return { status: 400, error: 'invalid message id' };
  if (!db.prepare("SELECT id FROM raw_messages WHERE id=? AND conversation_id=? AND role='user'").get(rawId, conversationId)) return { status: 404, error: '消息不存在' };
  return { cut: rawId };
}));

// GET /api/characters/:id/messages — 获取角色全部对话消息（本地 SQLite，数据量可控，无需分页）
router.get('/characters/:id/messages', (req, res) => {
  const db = getDb();
  const conversationId = convId(req.params.id);
  res.set('Cache-Control', 'no-store');

  const characterName = db.prepare('SELECT display_name FROM characters WHERE id=?').get(req.params.id)?.display_name;
  const rows = db.prepare(`
    SELECT m.id, m.conversation_id, m.raw_id, m.role, m.content, m.speaker, m.images, m.created_at, m.event_id, m.gift_type, r.client_msg_id
    FROM messages m
    LEFT JOIN raw_messages r ON r.id = m.raw_id
    WHERE m.conversation_id = ?
    ORDER BY COALESCE((SELECT MIN(part.id) FROM messages part WHERE part.raw_id=m.raw_id),m.id), m.seq, m.id
  `).all(conversationId);
  const messages = normalizePrivateReplyRows(rows, characterName).map(m => ({
    ...m,
    created_at: toISODate(m.created_at),
  }));

  // 附带最新好感度快照（切角色后恢复用）
  const lastSnapshot = db.prepare(`
    SELECT affinity, affinity_delta, reason FROM emotion_snapshots
    WHERE conversation_id = ? AND affinity IS NOT NULL
    ORDER BY id DESC LIMIT 1
  `).get(conversationId);

  res.json({
    messages,
    activeChat: getActivePrivateChat(req.params.id)?.snapshot() ?? null,
    guesses: config.features.replyGuesses ? readPrivateReplyGuesses(db, req.params.id) : null,
    unreadPrivateReplyRawId: listUnreadPrivateReplies(db, req.params.id)[0]?.raw_id ?? null,
    completedClientMsgIds: db.prepare(`SELECT u.client_msg_id FROM private_chat_replies p
      JOIN raw_messages u ON u.id=p.user_raw_id JOIN raw_messages a ON a.id=p.raw_id
      WHERE u.conversation_id=? AND u.client_msg_id IS NOT NULL
      UNION
      SELECT q.client_msg_id FROM reply_queue q
      JOIN raw_messages u ON u.id=q.user_raw_msg_id AND u.client_msg_id=q.client_msg_id
      WHERE q.character_id=? AND u.conversation_id=?`).all(conversationId, req.params.id, conversationId).map(r => r.client_msg_id),
    imageTasks: db.prepare(`SELECT t.*, p.message_id, p.user_raw_id FROM private_image_bindings p
      JOIN image_tasks t ON t.id=p.task_id AND t.conversation_id=p.conversation_id
      JOIN messages m ON m.id=p.message_id AND m.conversation_id=p.conversation_id
      WHERE p.conversation_id=? AND t.status!='done' ORDER BY t.id`).all(conversationId).map(t => ({
      ...t,
      created_at: toISODate(t.created_at),
    })),
    affinity: lastSnapshot ? {
      value: lastSnapshot.affinity,
      delta: lastSnapshot.affinity_delta ?? 0,
      reason: lastSnapshot.reason || '',
    } : null,
  });
});

// Galgame reads complete source messages, not the split bubble table.
router.get('/characters/:id/dialogue', (req, res) => {
  const db = getDb();
  if (!db.prepare('SELECT id FROM characters WHERE id=?').get(req.params.id)) return res.status(404).json({ error: '角色不存在' });
  res.json(readDialogueTranscript(db, req.params.id, req.query));
});
router.post('/characters/:id/image-tasks/:taskId/retry', (req, res) => {
  const characterId = Number(req.params.id);
  const conversationId = `char_${characterId}`;
  const notify = privateImageNotifier(characterId);
  const result = retryPrivateImage(getDb(), { conversationId, taskId: Number(req.params.taskId), notify,
    execute: (binding, frozen) => executePrivateImage(conversationId, binding, frozen, notify) });
  if (!result.ok) return res.status(result.status).json({ error: result.error });
  res.json({ ok: true });
});

router.post('/characters/:id/dialogue/guesses', async (req, res, next) => {
  try {
    const character = getDb().prepare('SELECT * FROM characters WHERE id=?').get(req.params.id);
    if (!character) return res.status(404).json({ error: '角色不存在' });
    if (!config.features.replyGuesses) return res.json({ guesses: null, disabled: true });
    const guesses = await generateReplyGuesses(convId(req.params.id), character);
    res.json({ guesses });
  } catch (error) { next(error); }
});

// GET /api/messages/:id — 单条消息查询（送礼图片轮询用）
router.get('/messages/:id', (req, res) => {
  const db = getDb();
  const msg = db.prepare(
    'SELECT id, role, content, images, created_at FROM messages WHERE id = ?'
  ).get(req.params.id);
  if (!msg) return res.status(404).json({ error: 'not found' });
  res.json({ ...msg, created_at: toISODate(msg.created_at) });
});

// POST /api/characters/:id/chat — 流式对话
router.get('/characters/:id/chat/:clientMsgId', (req, res) => {
  const turn = findPrivateChat(req.params.id, req.params.clientMsgId);
  if (!turn) return res.status(404).json({ error: '回复流已结束，请以聊天记录为准' });
  const after = Number(req.query.after ?? 0);
  if (!Number.isSafeInteger(after) || after < 0) return res.status(400).json({ error: '回复流位置无效' });
  turn.attach(res, after);
});

function attachActivePrivateChat(req, res, next) {
  const turn = getActivePrivateChat(req.params.id);
  if (turn && turn.clientMsgId === req.body?.client_msg_id) return turn.attach(res);
  next();
}

router.post('/characters/:id/chat', (req, res, next) => req.body?.townContext ? townChatAI(req, res, next) : next(), attachActivePrivateChat, createCharacterTownChatGuard({ getDb, getTownState }), async (req, res) => {
  const { message, client_msg_id: requestedId, force_image_gen, image_mode, galgame_mode } = req.body;
  const client_msg_id = typeof requestedId === 'string' && requestedId ? requestedId : standingTurnId();
  const requestedImageMode = ['off', 'smart', 'force'].includes(image_mode) ? image_mode : (force_image_gen ? 'force' : 'smart');
  const imageMode = req.townAdmission && !config.town.aiImages ? 'off' : requestedImageMode;

  if (typeof message !== 'string' || !message.trim()) {
    return res.status(400).json({ error: 'message is required' });
  }

  const db = getDb();
  const characterId = Number(req.params.id);
  const soulEnabled = isSoulEnabled();
  if (!db.prepare('SELECT id FROM characters WHERE id=?').get(characterId)) return res.status(404).json({ error: '角色不存在' });
  if (getActivePrivateChat(characterId)) {
    return res.status(409).json({ code: 'PRIVATE_CHAT_BUSY', error: '角色正在回复上一条消息，请稍后再发送' });
  }
  // 当面交谈只在前台完成，不把小镇消息转交后台的定时私聊队列。
  if (req.townAdmission && config.features.schedule !== false) {
    const { delay } = getReplyDelay(characterId);
    const sleeping = db.prepare('SELECT is_sleeping FROM characters WHERE id=?').get(characterId)?.is_sleeping;
    if (delay > 0 || delay === -1 || (sleeping && !isTempWoken(characterId))) {
      return res.status(409).json({ code: 'TOWN_CHAT_BUSY', error: '角色现在不方便交谈，消息未发送' });
    }
  }
  const conversationId = convId(characterId);
  const priorUser = client_msg_id ? db.prepare("SELECT id, content FROM raw_messages WHERE client_msg_id=? AND conversation_id=? AND role='user'").get(client_msg_id, conversationId) : null;
  let ownSticker = resolveUserSticker(db, req.body.stickerId, message);
  // A retry of an already saved turn must keep its original image, even after
  // the sticker is removed from the picker.
  if (req.body.stickerId != null && priorUser?.content === message) {
    const prior = db.prepare("SELECT images FROM messages WHERE raw_id=? AND role='user' AND content=''").get(priorUser.id);
    if (prior?.images) ownSticker = JSON.parse(prior.images)[0] || ownSticker;
  }
  if (req.body.stickerId != null && !ownSticker) return res.status(400).json({ error: '表情包已移除' });
  const request = { clientMsgId: client_msg_id, content: message, imageMode,
    options: { townContext: req.body.townContext, galgameMode: galgame_mode === true } };
  getStandingDisplay().select(Number(characterId));
  const standingTurn = getStandingDisplay().begin(characterId, client_msg_id || standingTurnId());
  const { emojiMap, preSummarySystem } = privateEmojiContext(db, characterId);
  const parsedUserMessage = ownSticker ? { content: '', images: [ownSticker], leadingSticker: true } : parseEmojiText(message, emojiMap);
  const completedReply = priorUser ? getSavedPrivateChatReply(db, priorUser.id) : null;
  // ── 日程系统：回复队列拦截 ──
  if (!req.townAdmission && !completedReply && config.features.schedule !== false) {
    const delayInfo = getReplyDelay(characterId);
    if (delayInfo.delay > 0 || delayInfo.delay === -1) {
      // 非即时回复 → 保存用户消息，写入 reply_queue，不启动 SSE 流

      const delayMinutes = delayInfo.delay === -1
        ? -1
        : delayInfo.delay;

      const scheduledReplyAt = delayInfo.delay === -1
        ? null  // sleeping: 等醒来时处理
        : new Date(Date.now() + delayMinutes * 60000).toISOString().replace('T', ' ').replace(/\.\d+Z$/, '').replace(/Z$/, '');

      // sleeping 时设置 scheduled_reply_at 为 sleep_until
      let finalScheduledAt = delayInfo.sleepUntil || scheduledReplyAt;
      if (delayInfo.delay === -1 && !finalScheduledAt) {
        const sleepingStatus = db.prepare('SELECT sleep_until FROM characters WHERE id = ?').get(characterId);
        if (sleepingStatus?.sleep_until) {
          finalScheduledAt = sleepingStatus.sleep_until;
        } else {
          // fallback: 8 小时后（正常情况下不会走到这里）
          finalScheduledAt = new Date(Date.now() + 8 * 3600_000).toISOString().replace('T', ' ').replace(/\.\d+Z$/, '').replace(/Z$/, '');
        }
      }

      // 幂等检查：client_msg_id 已存在则跳过写入（前端重试保护）
      let userRawId, userMsgId;
      if (client_msg_id) {
        const existing = db.prepare('SELECT id FROM raw_messages WHERE client_msg_id = ? AND conversation_id = ?').get(client_msg_id, conversationId);
        if (existing) {
          // 重试请求：用户消息已写入，检查 reply_queue 是否已有 waiting 条目
          console.log(`[chat] idempotent (sleeping): skipping duplicate user message (client_msg_id=${client_msg_id})`);
          userRawId = existing.id;
          const existingMsg = db.prepare('SELECT id FROM messages WHERE raw_id = ? AND role = ?').get(userRawId, 'user');
          userMsgId = existingMsg?.id;
          // 检查是否已有 waiting 的队列条目
          const existingQueue = db.prepare(
            'SELECT id FROM reply_queue WHERE client_msg_id = ? AND status = ?'
          ).get(client_msg_id, 'waiting');
          if (existingQueue) {
            // 已经排队中，直接返回（完全幂等）
            return res.json({
              queued: true,
              delay: delayInfo.delay,
              delayMinutes: delayMinutes,
              currentActivity: delayInfo.activity,
              estimatedReplyAt: delayInfo.delay === -1
                ? finalScheduledAt
                : new Date(Date.now() + delayMinutes * 60000).toISOString(),
            });
          }
        }
      }
      if (!userRawId) {
        const userRaw = db.prepare(`INSERT INTO raw_messages (conversation_id, role, content, client_msg_id) VALUES (?, 'user', ?, ?)`)
          .run(conversationId, message, client_msg_id || null);
        userRawId = userRaw.lastInsertRowid;
        const userMsg = db.prepare(`INSERT INTO messages (conversation_id, raw_id, role, content, images, seq) VALUES (?, ?, 'user', ?, ?, 0)`)
            .run(conversationId, userRawId, parsedUserMessage.content, parsedUserMessage.images.length > 0 ? JSON.stringify(parsedUserMessage.images) : null);
        userMsgId = userMsg.lastInsertRowid;
      }

      const queued = db.prepare(`
        INSERT INTO reply_queue (character_id, conversation_id, user_raw_msg_id, user_msg_id, user_content, client_msg_id, scheduled_reply_at, current_activity, delay_minutes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        characterId, conversationId, userRawId, userMsgId,
        message, client_msg_id || null, finalScheduledAt,
        delayInfo.activity, delayMinutes
      );
      if (delayInfo.sleepUntil) markProjectedSleep(db, queued.lastInsertRowid, finalScheduledAt);

      // 重置主动聊天未回复计数（同正常流程）
      resetUnansweredStreak(characterId);

      // ── 睡眠模式：建立 SSE 流，推送 Zzz 消息 + 瞄一眼生图 ──
      if (delayInfo.delay === -1) {
        const character = db.prepare('SELECT * FROM characters WHERE id = ?').get(characterId);
        if (character) {
          if (delayInfo.sleepUntil) character.sleep_until = delayInfo.sleepUntil;
          // 梦境系统：睡中被叫 → 当场造梦 + 梦话应答 + 现场生图（用户消息仍照常进回复队列，醒后合并回复）
          const turn = startPrivateChat(characterId, request, res);
          return handleDreamTalkReply(turn, characterId, conversationId, userMsgId, userRawId, character, message);
        }
      }

      return res.json({
        queued: true,
        delay: delayInfo.delay,
        delayMinutes: delayMinutes,
        currentActivity: delayInfo.activity,
        estimatedReplyAt: delayInfo.delay === -1
          ? finalScheduledAt
          : new Date(Date.now() + delayMinutes * 60000).toISOString(),
      });
    }

    // ── 安全兜底：日程未拦截但 DB 中标记为睡眠状态 ──
    // 日程系统可能因模板缺失/缓存过期/功能开关等原因未检测到睡眠，
    // 但 characters.is_sleeping 是 scheduleManager 定时同步的可靠标志
    const sleepingChar = db.prepare('SELECT is_sleeping, sleep_until, temporary_wake_until FROM characters WHERE id = ?').get(characterId);
    // isTempWoken 检查"未过期"而非"值存在"——过期残留值不应使睡眠兜底失效
    if (!delayInfo.projected && sleepingChar && sleepingChar.is_sleeping === 1 && !isTempWoken(characterId)) {
      const sleepUntil = sleepingChar.sleep_until
        || new Date(Date.now() + 8 * 3600_000).toISOString().replace('T', ' ').replace(/\.\d+Z$/, '').replace(/Z$/, '');

      // 保存用户消息 + 写入回复队列（同上面的 sleeping 路径）
      let userRawId, userMsgId;
      if (client_msg_id) {
        const existing = db.prepare('SELECT id FROM raw_messages WHERE client_msg_id = ? AND conversation_id = ?').get(client_msg_id, conversationId);
        if (existing) {
          console.log(`[chat] idempotent (sleeping fallback): skipping duplicate (client_msg_id=${client_msg_id})`);
          userRawId = existing.id;
          const existingMsg = db.prepare('SELECT id FROM messages WHERE raw_id = ? AND role = ?').get(userRawId, 'user');
          userMsgId = existingMsg?.id;
          const existingQueue = db.prepare(
            'SELECT id FROM reply_queue WHERE client_msg_id = ? AND status = ?'
          ).get(client_msg_id, 'waiting');
          if (existingQueue) {
            return res.json({
              queued: true,
              delay: -1,
              delayMinutes: -1,
              currentActivity: '睡觉',
              estimatedReplyAt: sleepUntil,
            });
          }
        }
      }
      if (!userRawId) {
        const userRaw = db.prepare(`INSERT INTO raw_messages (conversation_id, role, content, client_msg_id) VALUES (?, 'user', ?, ?)`)
          .run(conversationId, message, client_msg_id || null);
        userRawId = userRaw.lastInsertRowid;
        const userMsg = db.prepare(`INSERT INTO messages (conversation_id, raw_id, role, content, images, seq) VALUES (?, ?, 'user', ?, ?, 0)`)
            .run(conversationId, userRawId, parsedUserMessage.content, parsedUserMessage.images.length > 0 ? JSON.stringify(parsedUserMessage.images) : null);
        userMsgId = userMsg.lastInsertRowid;
      }

      db.prepare(`
        INSERT INTO reply_queue (character_id, conversation_id, user_raw_msg_id, user_msg_id, user_content, client_msg_id, scheduled_reply_at, current_activity, delay_minutes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        characterId, conversationId, userRawId, userMsgId,
        message, client_msg_id || null, sleepUntil,
        '睡觉', -1
      );

      resetUnansweredStreak(characterId);

      const character = db.prepare('SELECT * FROM characters WHERE id = ?').get(characterId);
      if (character) {
        // 梦境系统：睡中被叫 → 当场造梦 + 梦话应答（同上，回复队列不受影响）
        const turn = startPrivateChat(characterId, request, res);
        return handleDreamTalkReply(turn, characterId, conversationId, userMsgId, userRawId, character, message);
      }

      return res.json({
        queued: true,
        delay: -1,
        delayMinutes: -1,
        currentActivity: '睡觉',
        estimatedReplyAt: sleepUntil,
      });
    }
  }

  const turn = startPrivateChat(characterId, request, res);
  const send = (event, data) => {
    if (event === 'token' && data?.emojiKeys?.length) publishStandingKeys(standingTurn, data.emojiKeys);
    if (!turn.send(event, data) && ['guesses', 'affinity_update'].includes(event)) {
      broadcast('private_chat_aux', { event, characterId, clientMsgId: client_msg_id, ...data });
    }
  };

  try {
    // 1. 保存用户消息（双表：raw_messages 完整原文 + messages 单条展示）
    //    幂等检查：client_msg_id 已存在则跳过写入，前端 SSE 流已建立无需重复 commit
    let userMsgId;
    let userRawMsgId;
    if (client_msg_id) {
      const existing = db.prepare('SELECT id FROM raw_messages WHERE client_msg_id = ? AND conversation_id = ?').get(client_msg_id, conversationId);
      if (existing) {
        // 重试请求：用户消息已写入，直接复用（避免 DB 重复记录）
        console.log(`[chat] idempotent: skipping duplicate user message (client_msg_id=${client_msg_id})`);
        userRawMsgId = existing.id;
        userMsgId = db.prepare(`SELECT id FROM messages WHERE raw_id = ? AND role = 'user' ORDER BY id ASC LIMIT 1`).get(existing.id)?.id;
        send('msg_saved', { id: userMsgId, raw_id: userRawMsgId, role: 'user', client_msg_id: client_msg_id || null, created_at: new Date().toISOString() });
      }
    }
    if (!userRawMsgId) {
      const userRaw = db.prepare(`INSERT INTO raw_messages (conversation_id, role, content, client_msg_id) VALUES (?, 'user', ?, ?)`)
        .run(conversationId, message, client_msg_id || null);
      userRawMsgId = userRaw.lastInsertRowid;
        const userMsg = db.prepare(`INSERT INTO messages (conversation_id, raw_id, role, content, images, seq) VALUES (?, ?, 'user', ?, ?, 0)`)
          .run(conversationId, userRawMsgId, parsedUserMessage.content, parsedUserMessage.images.length > 0 ? JSON.stringify(parsedUserMessage.images) : null);
        userMsgId = userMsg.lastInsertRowid;
        send('msg_saved', { id: userMsgId, raw_id: userRawMsgId, role: 'user', client_msg_id: client_msg_id || null, content: parsedUserMessage.content, images: parsedUserMessage.images.length > 0 ? parsedUserMessage.images : undefined, leadingSticker: parsedUserMessage.leadingSticker, created_at: new Date().toISOString() });
      }


    // 完成确认丢失后的重试只回放已存回复，不再请求模型或生成第二轮。
    if (completedReply) {
      for (const { id, p } of completedReply.saved) {
        if (!config.features.privateChatNarration && p.speaker === 'narrator') continue;
        send('token', { content: p.content, speaker: p.speaker, ...(p.images.length ? { images: p.images } : {}) });
        send('bubble_break', {});
        send('msg_saved', { id, raw_id: completedReply.rawId, role: 'assistant', content: p.content, speaker: p.speaker, images: p.images });
      }
      send('response_end', {});
      send('dialogue_saved', { raw_id: completedReply.rawId });
      getStandingDisplay().complete(standingTurn);
      return;
    }

    // 1.5 用户发送新消息 → 重置回复猜想冷却，本轮的 assistant 回复可以触发一次猜想
    guessCooldowns.delete(conversationId);

    // 2. 加载角色
    const character = db.prepare('SELECT * FROM characters WHERE id = ?').get(characterId);

    // 2.1 用户在跟临时唤醒的角色聊天 → 重置睡眠倒计时，保持活跃清醒
    if (isTempWoken(characterId)) extendTempWake(characterId);

    // 4.5b 活跃奇遇检测（提前查询，供情绪引擎 + 人格层锚点 + 上下文注入三处使用）
    // 奇遇创建已超过一天的视为过期话题：私聊中不再提及（情绪联动与上下文注入一并失效）
    const activeEvent = db.prepare(`
      SELECT id, title, description, current_branch, choice_history, status, engaged, event_type_key, emphasis_delivered, referenced_character_ids
      FROM character_events
      WHERE character_id = ? AND status IN ('open','engaged')
        AND created_at > datetime('now', '-1 day')
      ORDER BY id DESC LIMIT 1
    `).get(characterId);

    // ── 交叉角色检测（扫描最近三轮对话 + 用户实际输入 + 事件引用）──
    const recentHistory = db.prepare(`
      SELECT role, content FROM raw_messages
      WHERE conversation_id = ? ORDER BY id DESC LIMIT 6
    `).all(conversationId);
    // 提取用户实际输入：message 末尾 </dynamic_context> 之后的部分
    const extractRealContent = (text) => {
      const idx = text.lastIndexOf('</dynamic_context>');
      return idx >= 0 ? text.slice(idx + '</dynamic_context>'.length).trim() : text;
    };
    const recentInputs = recentHistory.map(m => extractRealContent(m.content)).join('\n');
    const realInput = extractRealContent(message);
    const scanText = recentInputs + '\n' + realInput;
    const crossMatches = matchAll(scanText, characterId);
    const eventRefIds = activeEvent?.referenced_character_ids
      ? JSON.parse(activeEvent.referenced_character_ids) : [];
    const allRefIds = [...new Set([...eventRefIds, ...crossMatches.map(m => m.id)])].slice(0, 3);
    const crossChars = allRefIds.map(id => db.prepare(
      'SELECT id, display_name, short_prompt, base_prompt, loras FROM characters WHERE id = ?'
    ).get(id)).filter(Boolean);

    // 4. 情绪状态加载（VAD 三维情绪 → 用于 msgs[1] 身份消息）
    //     好感度提前加载
    let emotionPrompt = '';
    let affinity = null;
    if (config.features.emotion) {
      const emotionBaseline = character
        ? JSON.parse(character.emotion_baseline || '{"valence":0.5,"arousal":0.5,"dominance":0.5}')
        : { valence: 0.5, arousal: 0.5, dominance: 0.5 };
      const emotionState = loadEmotionState(conversationId, emotionBaseline);
      affinity = loadAffinity(characterId);

      // 4.5a 每日首次互动奖励：距上次互动跨天 → +5（在注入 LLM 之前就加成）
      const relRow = db.prepare(
        'SELECT last_interaction_at FROM user_relationships WHERE character_id = ?'
      ).get(characterId);
      const lastAt = relRow?.last_interaction_at;
      if (lastAt) {
        const lastDate = lastAt.slice(0, 10); // "YYYY-MM-DD"
        const today = new Date().toISOString().slice(0, 10);
        if (lastDate !== today) {
          affinity = saveAffinity(characterId, affinity + 5);
          console.log(`[chat] daily first interaction bonus: +5 → affinity=${affinity.toFixed(0)}`);
        }
      } else {
        // 从未互动过 → 首次互动也给奖励
        affinity = saveAffinity(characterId, affinity + 5);
        console.log(`[chat] first ever interaction bonus: +5 → affinity=${affinity.toFixed(0)}`);
      }

      // 4.6 奇遇情绪联动：根据事件类型叠加 VAD 偏移（纯规则映射，零 LLM 开销）
      if (activeEvent && activeEvent.event_type_key) {
        const vadMod = getEventVadModifier(activeEvent.event_type_key);
        if (vadMod) {
          const clamp = v => Math.max(-1, Math.min(1, v));
          emotionState.instant.valence = clamp(emotionState.instant.valence + vadMod.valence);
          emotionState.instant.arousal = clamp(emotionState.instant.arousal + vadMod.arousal);
          emotionState.instant.dominance = clamp(emotionState.instant.dominance + vadMod.dominance);
          emotionState.mood.valence = clamp(emotionState.mood.valence + vadMod.valence * 0.5);
          emotionState.mood.arousal = clamp(emotionState.mood.arousal + vadMod.arousal * 0.5);
          emotionState.mood.dominance = clamp(emotionState.mood.dominance + vadMod.dominance * 0.5);
          console.log(`[chat] 🎭 adventure VAD: ${activeEvent.event_type_key} → V${vadMod.valence>=0?'+':''}${vadMod.valence.toFixed(2)} A${vadMod.arousal>=0?'+':''}${vadMod.arousal.toFixed(2)} D${vadMod.dominance>=0?'+':''}${vadMod.dominance.toFixed(2)}`);
        }
      }

      emotionPrompt = stateToPrompt(emotionState) || '';
    }

    // 普通回复的记忆共鸣会改变当轮灵魂状态，先完成召回再冻结共用上下文。
    const { block: ragBlock } = await recallPrivateMemoryContext(db, {
      characterId, conversationId, query: message, enableResonance: true,
    });
    const prompt = createPrivateChatPrompt(db, {
      character, characterId, conversationId, userRawId: userRawMsgId, affinity, emotionPrompt,
      emojiContext: { emojiMap, preSummarySystem },
    });
    const { userName: chatUserName, userRel, characterName, hasLanguageStyle, narration, activeSearchConfig } = prompt;
    const appointmentTurn = getPrivateAppointmentTurn(db, { conversationId, userRawId: userRawMsgId, userInput: realInput });
    const imagePlan = planChatImage(db, {
      conversationId, userRawId: userRawMsgId, imageMode, userInput: realInput,
      willingness: config.features.chatImageWillingness, appointmentAllowed: appointmentTurn.allowed,
    });
    const recallGateEnabled = activeSearchConfig.enabled;

    // 当前输入所触发的材料只放在共用历史和角色状态之后。
    const turnBlocks = [];
    // 9.5 临时表达风格：小概率注入，紧跟历史聊天之后，只影响本轮回复
    //     誓约状态时偏向更亲近的风格（俏皮/撒娇），低好感（<40）时用敌意风格池，一般时用基础池
    if (!hasLanguageStyle && Math.random() < 0.12) {
      const pool = (affinity != null && affinity < 40) ? TEMP_STYLE_POOL_HOSTILE
        : (userRel && userRel.is_oath) ? TEMP_STYLE_POOL_OATH : TEMP_STYLE_POOL;
      const style = pool[Math.floor(Math.random() * pool.length)];
      turnBlocks.push(`<style_override>\n${style}。只影响这次回复，不要改变你的性格底色。\n</style_override>`);
    }

    // 10. 活跃奇遇（仅首轮强调时出现）
    if (activeEvent) {
      const isFirstEmphasis = !activeEvent.emphasis_delivered;
      if (isFirstEmphasis) {
        const parsedHistory = JSON.parse(activeEvent.choice_history || '[]');
        const latestStep = parsedHistory.length > 1 ? parsedHistory[parsedHistory.length - 1] : null;
        const latestStepLine = latestStep
          ? `\n最新情况（「${latestStep.choice_label}」）：${latestStep.summary}`
          : '';
        turnBlocks.push(`<current_event priority="active">\n现在，${character.display_name}正在经历一个突发事件：\n标题：${activeEvent.title}\n当前处境：${activeEvent.description}${latestStepLine}\n（这是一件正在进行的事。你的情绪、行为和注意力都会受到这件事的影响，请自然地流露在回复中。但如果对方不主动提起，也不需要刻意围绕它展开对话。）\n</current_event>`);
      }
    }

    if (ragBlock) turnBlocks.push(ragBlock);

    // 12. 重逢提示（streak ≥ 2 时注入；低好感时改为冷淡不满版，避免"珍惜感"要求与关系深度档位打架）
    const streak = getUnansweredStreak(characterId);
    if (streak >= 2) {
      if (affinity != null && affinity < 40) {
        turnBlocks.push(`【⚠️ 重逢提示 — 仅本次生成可见，不存入对话记录】${character.display_name} 之前连续发了 ${streak} 条主动消息 ${chatUserName} 都没回——现在 ${chatUserName} 才回复。结合关系深度档位中你对 ${chatUserName} 的当前态度，不需要流露"终于等到你"的珍惜感——用冷淡、讥讽或不耐烦的方式戳 ta"现在才回消息"这件事，方式符合你的人设即可。`);
      } else {
        turnBlocks.push(`【⚠️ 重逢提示 — 仅本次生成可见，不存入对话记录】${character.display_name} 之前连续发了 ${streak} 条主动消息 ${chatUserName} 都没回——现在 ${chatUserName} 终于回复了。${character.display_name} 应在接下来的回复中自然地流露一点"终于等到你"的情绪——不质问、不委屈、不阴阳怪气。嘴硬的用别扭的方式，温柔的用直接的方式，搞怪的用段子。让 ${chatUserName} 感觉到：ta 回来聊天这件事，对 ${character.display_name} 来说很重要。`);
      }
    }
    if (streak > 0) {
      resetUnansweredStreak(characterId);
    }

    // 13. 交叉角色 short_prompt 注入
    if (crossChars.length > 0) {
      const crossLines = crossChars.map(c =>
        `角色「${c.display_name}」: ${c.short_prompt || (c.base_prompt || '').slice(0, 200)}`
      ).join('\n\n');
      turnBlocks.push(`<cross_reference>\n当前对话中涉及以下其他角色，你应当了解他们的基本信息，在对话中自然互动时保持其人格的一致性：\n\n${crossLines}\n</cross_reference>`);
    }

    turnBlocks.push(buildCharacterTownSceneBlock(req.townAdmission));

    // 当日《邻舍日报》人物特稿：只有主角的前两轮私聊携带这期预告。
    const newspaperEventBlock = takePrivateNewspaperBlockFor(characterId, userRawMsgId);
    if (newspaperEventBlock) {
      turnBlocks.push(newspaperEventBlock);
    }

    const requiredBlocks = [
      appointmentTurn.context,
      imagePlan.hint && `【本轮图片分享】${imagePlan.hint}`,
      getGalgameEmojiPreference({ galgameMode: galgame_mode === true, hasEmojis: emojiMap.size > 0 }),
    ].filter(Boolean);
    const base = prompt.build({
      turnBlocks,
      requiredBlocks: recallGateEnabled ? [...requiredBlocks, '【本轮回想】可按需检索一次记忆。'] : requiredBlocks,
    });
    const lorebookTurn = await prompt.prepare(base);
    if (lorebookTurn.report) send('lorebook', lorebookTurn.report);
    const msgs = lorebookTurn.messages;

    // 首轮奇遇强调已随当前消息注入。
    if (activeEvent && !activeEvent.emphasis_delivered) {
      db.prepare(`UPDATE character_events SET emphasis_delivered = 1 WHERE id = ?`).run(activeEvent.id);
    }

    // 6. 流式生成（温度 0.72）
    // 普通聊天按原规则分句，三段式以完整的旁白或台词行为一个显示单元。
    const streamState = { splitter: createPrivateReplySplitter(narration, characterName), fullContent: '', collectedSegments: [], wasStopped: false };

    // SSE 订阅可随时离开。模型请求由本轮生成期限和回想闸门控制。
    const upstreamAbort = new AbortController();
    const deadline = AbortSignal.timeout(600_000);
    const modTurn = { channel: 'private', characterId: Number(characterId), conversationId,
      turnId: Number(userRawMsgId), featureId: 'private.reply' };
    const streamOpts = {
      ...captureLlmRoute('private.reply'),
      modContext: modTurn,
      temperature: 0.72,
      label: '主聊天流',
      signal: AbortSignal.any([deadline, upstreamAbort.signal]),
    };

    // ── 阶段二 @memory 主动回想：首行行闸门（方案 §5.2）──
    // 首行匹配完整 @memory 时，中止首轮流并使用同一份上下文补充检索结果。
    // 检测为 O(1) 前缀判断；未触发时行为与现状一致。
    let recallQuery = null;
    let recallChecked = false;
    const checkRecallGate = (content = streamState.fullContent) => {
      if (recallChecked || !recallGateEnabled) return;
      if (!/[\n\r]/.test(content)) return; // 行未完整，继续等
      recallChecked = true;
      const query = parseRecallInstruction(content);
      if (query) {
        recallQuery = query;
        upstreamAbort.abort(); // 中断当前流（此时仅生成了一行指令，无可展示内容）
      }
    };

    const toolResume = getPrivateChatToolResume(db, userRawMsgId, PRIVATE_APPOINTMENT_TOOL_NAME);
    let hadToolCalls = !!toolResume;
    const appointment = (appointmentTurn.enabled || toolResume?.assistant.tool_calls?.some(call => call.function.name === PRIVATE_APPOINTMENT_TOOL_NAME))
      ? createPrivateAppointmentTool(db, { ...appointmentTurn, userRawId: userRawMsgId, characterId })
      : null;
    const notifyImage = privateImageNotifier(characterId);
    function acceptImage(imageRequest, assistant, binding = {}) {
      const source = imageRequest ? { kind: 'tool', ...imageRequest } : { kind: 'dialogue' };
      const scene = source.scene || '';
      const history = db.prepare('SELECT role, content, prompt FROM raw_messages WHERE conversation_id=? AND id<=? ORDER BY id DESC LIMIT 5').all(conversationId, userRawMsgId).reverse();
      history.push({ role: 'assistant', content: stripTags(assistant?.content || streamState.fullContent) });
      const snapshot = { ...buildImagePromptMessages(conversationId, character, source, history), character: structuredClone(character), imageConfig: {
        ...captureImageGenerationConfig('chat'), imageProvider: config.comfyui.imageProvider,
        width: config.comfyui.width, height: config.comfyui.height,
        artist: config.comfyui.imageProvider === 'novelai' ? config.comfyui.novelaiArtist : config.comfyui.artist,
      } };
      snapshot.crossCharacters = snapshot.crossRefCharIdsForImage.map(id => db.prepare('SELECT id,name,display_name,base_prompt,loras,artist_override FROM characters WHERE id=?').get(id)).filter(Boolean);
      return queuePrivateImage(db, { conversationId, userRawId: userRawMsgId, scene, snapshot, ...binding, notify: notifyImage,
        execute: (binding, frozen) => executePrivateImage(conversationId, binding, frozen, notifyImage),
      });
    }

    // 流式消费 + flush（一次调用 = 一段 LLM 流；@memory 触发时会被复用跑第二段）
    function emitSegment({ text, speaker }) {
      if (speaker === 'narrator' && !(narration && config.features.privateChatNarration)) return;
      const cleaned = stripTags(stripBracketActions(text)).trim();
      const parsed = { speaker, ...parseEmojiText(cleaned, emojiMap) };
      if (!parsed.content && !parsed.images.length) return;
      if (speaker !== 'narrator' && !parsed.keys.length) suggestStandingExpression(standingTurn, text, emojiMap);
      streamState.collectedSegments.push(parsed);
      send('token', { content: parsed.content, speaker, emojiKeys: parsed.keys, images: parsed.images, leadingSticker: parsed.leadingSticker });
      send('bubble_break', {});
    }

    // 思考强度 low（默认），保留自然接话节奏和流式响应速度。
    async function consumeStream(streamMessages, signal) {
      let lastActivityAt = 0;
      function reportActivity() {
        if (Date.now() - lastActivityAt >= 5_000) {
          send('stream_activity', {});
          lastActivityAt = Date.now();
        }
      }
      const stream = streamPrivateChatTools(streamMessages, {
        ...streamOpts, signal, nativeStream: chatAgentStream, textStream: chatStream,
        imageMode, imagePlan, userInput: realInput,
        resume: toolResume,
        accept: acceptImage,
        appointment: appointment && { ...appointment, accept: (call, assistant) => {
          const result = appointment.accept(call, assistant);
          hadToolCalls = true;
          return result;
        } },
        onDraft: draft => {
          reportActivity();
          checkRecallGate(draft);
          return !!recallQuery;
        },
        skipTools: assistant => {
          if (!recallGateEnabled || recallChecked || !assistant?.content?.trim()) return false;
          recallChecked = true;
          recallQuery = parseRecallInstruction(assistant?.content || '');
          return !!recallQuery;
        },
        record: (call, assistant, result) => {
          recordPrivateChatTool(db, userRawMsgId, call, assistant, result);
          if (result.status !== 'disabled') hadToolCalls = true;
        },
        onUnavailable: () => send('image_unavailable', { message: '当前渠道不支持图片工具，本轮灵性配图不可用' }),
      });
      for await (const chunk of stream) {
        // 分句尚未凑齐时也报告真实上游活动；没有新内容就不续命。
        if (chunk) reportActivity();
        const cleanChunk = chunk.replace(/<br\s*\/?>/gi, '').replace(/\n{2,}/g, '\n');
        streamState.fullContent += cleanChunk;

        checkRecallGate();
        if (recallQuery) return; // 首行即检索指令：放弃当前流，转回想流程

        const { segments } = streamState.splitter.feed(cleanChunk);

        for (const segment of segments) {
          emitSegment(segment);
          await sleep(typingDelay(segment.text));
        }
        // stopped=true 后 feed() 不再产出 segment，但 fullContent 继续累积
      }

      deadline.throwIfAborted();
      // 释放缓冲剩余 + flush 分句队列
      const { segments: lastSegs, stopped: wasStopped } = streamState.splitter.flushAll();
      lastSegs.forEach(emitSegment);
      streamState.wasStopped = streamState.wasStopped || wasStopped;
    }

    send('response_start', {});
    try {
      await consumeStream(msgs, streamOpts.signal);
    } catch (err) {
      deadline.throwIfAborted();
      // @memory 闸门主动 abort 属预期；其余错误维持原行为向上抛
      if (!recallQuery && !streamState.fullContent.trim()) throw err;
      if (!recallQuery) send('image_unavailable', { message: '回复流中断，未完成的图片调用未执行' });
      if (recallQuery) console.log('[chat] first stream aborted for @memory recall');
    }

    // 空正文重试：端点在思考模式下偶发只产出推理、正文为空（finish=stop），
    // 表现为用户看到一个空气泡（最终由下方兜底写成 "..."）。此处最多补发一次请求；
    // 仍为空则维持原行为交给兜底，不改变任何既有分支。
    if (!recallQuery && !hadToolCalls
      && !streamState.fullContent.trim()
      && streamState.collectedSegments.length === 0) {
      console.warn('[chat] 主聊天流返回空正文，重试一次');
      streamState.fullContent = '';
      streamState.splitter = createPrivateReplySplitter(narration, characterName);
      streamState.wasStopped = false;
      try {
        await consumeStream(msgs, streamOpts.signal);
      } catch (err) {
        deadline.throwIfAborted();
        if (!recallQuery && !streamState.fullContent.trim()) throw err;
        if (!recallQuery) send('image_unavailable', { message: '回复流中断，未完成的图片调用未执行' });
        if (recallQuery) console.log('[chat] empty-reply retry aborted for @memory recall');
      }
    }

    // 流在单行 @memory 指令处结束（无换行）时补检一次
    if (recallGateEnabled && !recallChecked) {
      recallChecked = true;
      recallQuery = parseRecallInstruction(streamState.fullContent);
    }

    // ── 阶段二：@memory 触发 → 检索 → 二次续写 ──
    if (recallQuery) {
      console.log(`[chat] @memory recall triggered: "${recallQuery}"`);
      send('memory_recall_start', { query: recallQuery });
      let recallResults = [];
      let recallFailed = false;
      try {
        // 检索范围与被动召回一致：本会话 + 所在群聊
        const recallGroupIds = db.prepare(`
          SELECT 'group_' || group_id AS conversation_id
          FROM group_members WHERE character_id = ? ORDER BY group_id
        `).pluck().all(characterId);
        const recall = await activeMemorySearch(recallQuery, {
          conversationIds: [conversationId, ...recallGroupIds],
          timeoutMs: activeSearchConfig.timeoutMs,
        });
        recallResults = recall.results || [];
        recallFailed = Boolean(recall.timedOut);
        if (recall.timedOut) {
          console.warn(`[chat] @memory recall exceeded ${activeSearchConfig.timeoutMs}ms; continuing with empty recall`);
        }
      } catch (err) {
        recallFailed = true;
        console.warn('[chat] @memory recall failed:', err.message);
      }
      send('memory_recall_end', { hits: recallResults.length, failed: recallFailed });

      const recallBlock = formatMemoryRecallBlock(recallQuery, recallResults, { failed: recallFailed });
      const { messages: originalRecallMsgs } = prompt.build({ turnBlocks, requiredBlocks: [...requiredBlocks, recallBlock] });
      const recallMsgs = lorebookTurn.reapply ? await lorebookTurn.reapply(originalRecallMsgs) : originalRecallMsgs;
      recallQuery = null;

      // 重置流状态：指令行不进气泡不落库；闸门前已发出的零散片段用 context_update 清空
      if (streamState.collectedSegments.length > 0) {
        send('context_update', { content: '' });
        streamState.collectedSegments.length = 0;
      }
      streamState.fullContent = '';
      streamState.splitter = createPrivateReplySplitter(narration, characterName);
      streamState.wasStopped = false;

      try {
        await consumeStream(recallMsgs, deadline);
      } catch (err) {
        deadline.throwIfAborted();
        // 二次续写失败兜底：指令行已被吞、气泡已清空，不能让用户面对沉默。
        // 无任何内容时补一条角色化短文本并走正常落库；已有部分内容则保留半截回复。
        console.warn('[chat] @memory recall continuation failed:', err.message);
        if (streamState.collectedSegments.length === 0) {
          const fallbackText = '……抱歉，刚刚走了一下神。你想说的是？';
          streamState.fullContent = fallbackText;
          emitSegment({ text: fallbackText, speaker: 'character' });
        }
      }
    }

    // 补救：LLM 偶尔把 {"prompt":"..."} 放在正文前面（而非末尾），
    // 闸门在流开头就检测到 {" → stopped=true，导致后续正文全部丢失。
    // 此时从 fullContent 中剥离 prompt JSON，把剩余正文重新过分句器。
    if (streamState.wasStopped && streamState.collectedSegments.length === 0) {
      const textOnly = stripTags(streamState.fullContent).trim();
      if (textOnly) {
        const lateSplitter = createPrivateReplySplitter(narration, characterName);
        const { segments: lateSegs1 } = lateSplitter.feed(textOnly);
        const { segments: lateSegs2 } = lateSplitter.flushAll();
        [...lateSegs1, ...lateSegs2].forEach(emitSegment);
      }
    }

    let fullContent = stripBracketActions(streamState.fullContent);
    send('response_end', {});

    // 7. 后处理：gate 尝试阻止 {"prompt"... JSON 内容进入 collectedSegments，
    //    stripTags 兜底清洗；如有 prompt 标签则在 fullContent 上提取
    notifyCode('chat.draft', { ...modTurn, text: fullContent });
    const tags = extractImageTags(fullContent);
    const hasNeedImageTag = !tags.prompt && hasNeedImage(fullContent);
    const keepNarration = narration && config.features.privateChatNarration;
    const cleanedReply = privateReplyText(fullContent, keepNarration, characterName);
    const strippedNarration = fullContent !== cleanedReply;
    fullContent = cleanedReply;
    const parsedSegments = keepNarration ? streamState.collectedSegments : streamState.collectedSegments.filter(p => p.speaker !== 'narrator');
    const displayContent = parsedSegments.map(p => p.content).filter(Boolean).join('\n\n');

    // gate 命中或模型有生图标签时，前端气泡可能不完整，用清洗结果覆盖
    if (streamState.wasStopped || tags.prompt || hasNeedImageTag || parsedSegments.length !== streamState.collectedSegments.length) {
      send('context_update', { content: displayContent, segments: parsedSegments.map(p => ({ content: p.content, speaker: p.speaker })) });
    }
    // 8.5 图片载体与正文共用一条 raw，避免空图片占用额外历史轮数。
    const rawContent = stripTags(fullContent).trim();
    if (!rawContent && !parsedSegments.length && strippedNarration
        && !hadToolCalls && imageMode !== 'force' && !tags.prompt && !hasNeedImageTag) {
      getStandingDisplay().complete(standingTurn);
      throw new Error('本轮没有可显示的台词，请重试');
    }
    const reply = savePrivateChatReply(db, { characterId, conversationId, userRawId: userRawMsgId, content: rawContent, segments: parsedSegments,
      imageStage: imagePlan.stage,
      emptyImageCarrier: strippedNarration && !rawContent && imageMode === 'force' });
    const rawMsgId = reply.rawId;
    notifyCode('chat.final', { ...modTurn, rawId: rawMsgId, text: rawContent });
    send('dialogue_saved', { raw_id: rawMsgId });

    for (const { id, p } of reply.saved) {
      send('msg_saved', { id, raw_id: rawMsgId, role: 'assistant', content: p.content, speaker: p.speaker, images: p.images.length > 0 ? p.images : undefined, leadingSticker: p.leadingSticker, created_at: new Date().toISOString() });
    }
    broadcast('private_chat_finished', { characterId, rawId: rawMsgId });
    lorebookTurn.commit();
    notifyCode('chat.saved', { channel: 'private', conversationId, characterId: Number(characterId),
      rawId: rawMsgId, userRawId: userRawMsgId, text: rawContent, turnId: Number(userRawMsgId),
      userMessage: prompt.userText, modBlock: retainedModBlock(msgs, base.modBlock) });
    const lastInsertRowid = reply.lastMessageId;
    getStandingDisplay().complete(standingTurn);

    // 8.8 回复猜想 ← 启动（不 await，与情绪评估并行发起 LLM 调用）
    //      每次用户消息到达时重置冷却 → 每轮对话最多触发一次 → 写入 20s 冷却
    let guessPromise = null;
    let guessCooldownStart = 0;
    if (!req.townAdmission && config.features.replyGuesses && displayContent && parsedSegments.length > 0) {
      const now = Date.now();
      const cooldownUntil = guessCooldowns.get(conversationId);
      if (!cooldownUntil || now >= cooldownUntil) {
        guessPromise = generateReplyGuesses(conversationId, character, rawMsgId);
        guessCooldownStart = now;
      } else {
        console.log(`[chat] guess skipped: cooldown active (${Math.round((cooldownUntil - now) / 1000)}s remaining)`);
      }
    }

    // 9. 启动情绪评估 promise（不 await — 与回复猜想 + 生图三路并行）
    let emotionPromise = null;
    let emotionCleanup = null;  // { emotionState, emotionBaseline, currentAffinity }
    if (!req.townAdmission && config.features.emotion) {
      const emotionBaseline = character
        ? JSON.parse(character.emotion_baseline || '{"valence":0.5,"arousal":0.5,"dominance":0.5}')
        : { valence: 0.5, arousal: 0.5, dominance: 0.5 };
      const emotionState = loadEmotionState(conversationId, emotionBaseline);
      const currentAffinity = loadAffinity(characterId);
      // 上一轮对话（供 LLM 参考上下文，只取最近一组 user+assistant）
      const prevRound = db.prepare(`
        SELECT role, content FROM raw_messages
        WHERE conversation_id = ? AND id < (SELECT MAX(id) FROM raw_messages WHERE conversation_id = ?)
        ORDER BY id DESC LIMIT 2
      `).all(conversationId, conversationId).reverse();
      const prevUser = prevRound.find(r => r.role === 'user')?.content || '';
      const prevAssistant = prevRound.find(r => r.role === 'assistant')?.content || '';

      // 对话历史摘要
      const summaryRow = db.prepare(`
        SELECT summary FROM rolling_summaries
        WHERE conversation_id = ?
        ORDER BY id DESC LIMIT 1
      `).get(conversationId);

      const evalContext = {
        conversationId,
        characterId: parseInt(characterId, 10) || null,
        soulEnabled,
        characterPersonality: character?.short_prompt || '',
        emotionBaseline,
        currentVad: getCompositeEmotion(emotionState),
        currentAffinity,
        relationship: db.prepare(
          'SELECT relationship_text, is_oath FROM user_relationships WHERE character_id = ?'
        ).get(characterId)?.relationship_text || '',
        relationshipOath: db.prepare(
          'SELECT is_oath FROM user_relationships WHERE character_id = ?'
        ).pluck().get(characterId) || 0,
        prevUser,
        prevAssistant,
        summary: summaryRow?.summary || '',
        userName: chatUserName,
        characterName: character?.display_name || '角色',
      };
      emotionPromise = evaluateStimulus(message, fullContent, evalContext);
      emotionCleanup = { emotionState, emotionBaseline, currentAffinity };

      // 挂载 .then()：算完立刻推送 SSE + 写 DB，不等生图
      emotionPromise.then(r => {
        if (!r) return;
        const { delta, dominantEmotion, affinityDelta, reason, source } = r;
        const evolved = evolveEmotion(emotionCleanup.emotionState, delta, emotionCleanup.emotionBaseline);
        const newAffinity = evolveAffinity(emotionCleanup.currentAffinity, affinityDelta ?? 0);
        saveEmotionSnapshot(conversationId, lastInsertRowid, evolved, dominantEmotion, newAffinity, affinityDelta, reason);
        saveAffinity(characterId, newAffinity);
        // 灵魂 reflect 轨：复用同一次 LLM 调用多要的 4 位 soul_state_code；
        // 本轮结束时统一落库一次（resonate 已在召回段作用于内存态，此处一并写盘）。
        // 独立 try：灵魂侧异常不得吃掉下方的情绪显示更新。
        if (soulEnabled) {
          try {
            if (r.soulStateCode) reflectSoul(characterId, r.soulStateCode);
            saveSoulState(characterId);
          } catch (soulErr) {
            console.warn('[chat] soul reflect failed:', soulErr.message);
          }
        }
        if (source === 'llm' && r.evaluationSucceeded !== false) getStandingDisplay().reason(standingTurn, reason);
        if (config.features.realtimeAffinityDisplay) {
          send('affinity_update', { affinity: newAffinity, affinityDelta: affinityDelta ?? 0, lastReason: reason || '' });
        }
        console.log(`[emotion]\n${emotionDashboard(evolved, dominantEmotion, newAffinity, affinityDelta, source, reason)}`);
      }).catch(err => {
        console.error('[chat] emotion evaluation error:', err.message);
      });
    }

    // Director mode always uses the frozen final dialogue, never legacy model tags.
    if (imageMode === 'force') acceptImage('', null, { rawId: rawMsgId, messageId: lastInsertRowid });

    // Auxiliary work completes independently; only text controls the HTTP stream lifetime.
    if (guessPromise) {
      guessPromise.then(guesses => {
        if (guesses) {
          send('guesses', guesses);
          guessCooldowns.set(conversationId, guessCooldownStart + 20_000);
        }
      }).catch(err => console.error('[chat] guess generation error:', err.message));
    }

    // 12. 后处理（异步，不依赖 SSE 连接）
    setImmediate(async () => {
      try {
        // 12.0 重置主动聊天计时器：用户刚聊完，防止立即触发主动消息
        if (getProactiveMode(config.features) !== 'off') {
          try {
            const currentAffinity = loadAffinity(characterId);
            const baseline = JSON.parse(character.emotion_baseline || '{"valence":0.5,"arousal":0.5,"dominance":0.5}');
            const currentEmotion = loadEmotionState(conversationId, baseline);
            const compositeVad = getCompositeEmotion(currentEmotion);
            // hoursSince=0: 刚聊完，timeScore 极低 → 整体 score 偏低 → 间隔较长
            const score = computeProactiveScore(0, currentAffinity, compositeVad);
            updateNextProactiveAt(characterId, score);
          } catch (err) {
            console.error('[chat] Failed to reset next_proactive_at:', err.message);
          }

        }

        // 聊天记录已保存，镇内对话不自动追加摘要、记忆整理和画像提取请求。
        if (req.townAdmission) return;
        await maybeSummarize(conversationId, {
          characterName: character?.display_name,
          userName: chatUserName,
        });
        // 摘要与整理的取数窗口互相独立：摘要读自己的 checkpoint，并按「最后 interval 条
        // 触发角色消息」截断，因此先后顺序不再影响前缀缓存命中，此处保持摘要在前。
        if (config.features.memory) {
          await curateChatMemories({
            conversationId,
            throughRawMsgId: rawMsgId,
            characterName: character.display_name,
            userName: chatUserName,
          });
        }
        // 用户画像提取（每 10 条用户消息触发，无 feature flag 始终开启）
        await maybeExtractPortrait(conversationId, characterId, { userName: chatUserName });
      } catch (err) {
        console.error('[chat] post-processing error:', err.message);
      }
    });

  } catch (err) {
    console.error('Chat error:', err);
    send('error', { message: err.name === 'TimeoutError' ? '角色回复超时，请稍后重试' : err.message });
  } finally {
    turn.finish();
  }
});

// ── helpers ──

function extractImageTags(content) {
  // 先尝试原始 ASCII 引号匹配
  const re = /\{"prompt"\s*:\s*"((?:[^"\\]|\\.)*)"\}/i;
  const jsonMatch = content.match(re);
  if (jsonMatch) return { prompt: jsonMatch[1].replace(/\\"/g, '"').trim() };

  // 兜底：将智能弯引号规范化为 ASCII 引号后重试
  // LLM 偶尔会输出 " (U+201C) / " (U+201D) 等弯引号替代 "
  const normalized = content
    .replace(/[“”„‟＂]/g, '"')
    .replace(/[‘’‚‛＇]/g, "'");
  const retryMatch = normalized.match(re);
  if (retryMatch) return { prompt: retryMatch[1].replace(/\\"/g, '"').trim() };

  return { prompt: null };
}

function hasNeedImage(content) {
  return /<needImage>/i.test(content);
}


/**
 * 清洗括号动作描写（形如 "（兴奋地跳起来）"、"（语气温柔地）" 等舞台指示格式）
 * 正则说明：匹配中文全角括号内包含动词/形容词/神态/语气描述的内容
 */
function stripBracketActions(text) {
  if (!text) return text;
  // 暂时不需要清洗括号动作描写，直接返回原文
  return text;
  // 匹配（...）内含动作/表情/语气/神态描写的括号块
  // 关键词: 地/着/一/眼/音/气/情/笑/脸/手/头/身/过/到/说/道/想/觉/动/跳/摇/点/看/回/转/愣/露/叹/拍/挥/伸/退/走/跑/坐/站/低/抬/转/指/瞪/闭/睁/留
  // 包含这些词且括号内字符数 ≥ 3 的视为动作描写
  const actionKeywords = /地|着|了|一下|起来|变得|露出|低头|抬头|眼睛|语气|声音|表情|笑容|身子|突然|轻轻|微微|有些|略带|伸手|脚步|转身|手指|目光|一眼|看了|说道|想到|觉得|动作|跳了|摇了|点了|看了|回了|转了|愣了|露了|叹了口气|拍了拍|挥了|指了指|伸了|退了|走了|跑了|坐了|站了|低了抬头|转了身|指了指|瞪了|闭了|睁了|留了/;
  return text.replace(/（[^）]{3,60}?）/g, (match) => {
    // 检查括号内容是否含动���/表情关键词
    const inner = match.slice(1, -1); // 去掉括号
    if (actionKeywords.test(inner)) {
      return ''; // 移除
    }
    return match; // 保留非动作括号（如补充说明）
  }).replace(/\n{3,}/g, '\n\n').trim();
}




// ── 供 characters.js 调用的清理函数 ──
export function clearImageJudgeCounter(charId) {
}

/**
 * 睡眠模式替代响应：角色没有醒，被消息声搅了一下 —— 用户触发即当场造梦：
 * 1. 按需生成一场梦（幂等，已有本会话梦则复用；失败不阻塞）；
 * 2. 当场 LLM 现编一句新鲜梦话应答（上下文=刚生成的梦 + user 消息「声音渗进梦里」）；
 * 3. 梦话文字先推送（token），随后现场 ComfyUI 生成梦境配图，
 *    走完整 generate_start/progress/done 推送流（前端渲染生图气泡的遮罩与进度）。
 * SSE 事件契约与原睡眠路径一致；用户消息已照常写入 reply_queue，醒后仍会合并回复。
 */
async function handleDreamTalkReply(turn, characterId, conversationId, userMsgId, userRawId, character, userMessage) {
  const db = getDb();
  const narration = config.features.privateChatNarration;

  const { send } = turn;

  let msgRowId = null;
  let genTaskId = null;
  let dream = null;

  try {
    // 通知前端日程系统当前处于睡眠（与原睡眠路径一致）
    broadcast('schedule_state_change', {
      character_id: characterId,
      is_sleeping: true,
      sleep_until: character.sleep_until || null,
      temporary_wake_until: null,
      wake_mode: null,
    });

    // 1. 用户消息保存确认（先于 LLM 调用发送）
    send('msg_saved', { id: userMsgId, raw_id: userRawId, role: 'user', client_msg_id: turn.clientMsgId, created_at: new Date().toISOString() });

    // 2. 用户触发 → 当场造一场梦（幂等；已有本会话梦直接复用；失败不阻塞，梦话退化为无梦境上下文）
    dream = await ensureDreamOnDemand(characterId, character.sleep_until || null);

    // 3. 当场 LLM 现编新鲜梦话（无预置）；失败抛错 → 走 Zzz 兜底
    const murmured = await generateLiveDreamMurmur(characterId, userMessage);
    if (!murmured) throw new Error('live dream murmur generation failed');
    const { imagePrompt } = murmured;
    const talk = privateReplyText(murmured.talk || '', narration && config.features.privateChatNarration, character.display_name);
    if (!talk.trim()) throw new Error('梦话没有可显示的台词');

    // 3. 双表写入（raw 带语境包裹，LLM 后续知道"我说过这个？我不记得了"；messages 展示纯文本），
    //    梦话文字先发出去
    const saved = db.transaction(() => {
      const rawId = db.prepare(
        `INSERT INTO raw_messages (conversation_id, role, content) VALUES (?, 'assistant', ?)`
      ).run(conversationId, `（睡梦中的梦话）${talk}`).lastInsertRowid;
      const messageId = db.prepare(
        `INSERT INTO messages (conversation_id, raw_id, role, content, seq) VALUES (?, ?, 'assistant', ?, 0)`
      ).run(conversationId, rawId, talk).lastInsertRowid;
      recordUnreadPrivateReply(db, characterId, rawId);
      return { rawId, messageId };
    })();
    msgRowId = saved.messageId;
    turn.bindTranscript(msgRowId);

    send('token', { content: talk });
    send('bubble_break', {});
    broadcast('private_chat_finished', { characterId, rawId: saved.rawId });

    // 4. 现场生成梦境配图：完整 generate_start/progress/done 推送流（用户正在等图，走高优先级队列）
    const finalPrompt = decorateDreamImagePrompt(imagePrompt);
    if (finalPrompt) {
      genTaskId = db.prepare(
        'INSERT INTO image_tasks (conversation_id, prompt_original, prompt_refined, status) VALUES (?, ?, ?, ?)'
      ).run(conversationId, '', '', 'running').lastInsertRowid;

      send('generate_start', { taskId: genTaskId });

      const loras = parseCharacterLoras(character);
      const loraOpts = {};
      if (character.custom_workflow) loraOpts.customWorkflow = character.custom_workflow;
      if (loras.length > 0) loraOpts.loras = loras;
      const charArtist = charArtistOverride(character);
      if (charArtist !== null) loraOpts.artist = charArtist;

      const result = await generateImage(finalPrompt, {
        scene: 'chat',
        ragQuery: `${config.user.nickname || '用户'}: ${userMessage}\n${character.display_name || '角色'}: ${talk}`,
        ragTimeoutMs: RAG_TIMEOUT_FAST_MS,
        onProgress: (p) => {
          if (p.stage === 'retrying') {
            send('generate_retrying', { taskId: genTaskId, attempt: p.attempt, maxRetries: p.maxRetries });
          }
          if (p.progress != null) {
            send('generate_progress', { taskId: genTaskId, progress: p.progress, totalSteps: p.totalSteps });
          }
        },
      ...loraOpts,
      });

      if (!result.success || !result.images?.length) {
        throw new Error(result.error || 'dream image generation failed');
      }

      // 5. 落盘并挂到梦话气泡；同步回填为梦境档案配图（醒后主动分享出口复用）
      const urls = [];
      for (const img of result.images) {
        const filename = `${Date.now()}_${img.filename || 'dream.png'}`;
        const url = saveBase64Image('chat', filename, img.base64);
        if (url) urls.push(url);
      }
      if (urls.length > 0) {
        db.prepare('UPDATE messages SET images = ? WHERE id = ?')
          .run(JSON.stringify(urls), msgRowId);
        if (dream?.id) {
          try {
            db.prepare('UPDATE character_dreams SET image_path = ? WHERE id = ? AND image_path IS NULL')
              .run(urls[0], dream.id);
          } catch { /* 非关键路径 */ }
        }
      }

      db.prepare(`UPDATE image_tasks SET status = 'done', prompt_original = ?, prompt_refined = ?, output_paths = ?, finished_at = datetime('now') WHERE id = ?`)
        .run(finalPrompt, result.promptRefined || finalPrompt, JSON.stringify(urls), genTaskId);

      invalidateGalleryCache();

      send('generate_done', { taskId: genTaskId, images: urls.map(url => ({ url })), source: result.source });
    }

    console.log(`[dream] ${character.display_name} 睡中被叫，现编了一句梦话: "${talk}"${finalPrompt ? ' + 现场梦境图' : ''}`);
  } catch (err) {
    console.error('[chat] dream talk reply error:', err.message);
    if (genTaskId) {
      try {
        db.prepare(`UPDATE image_tasks SET status = 'failed', error_message = ?, finished_at = datetime('now') WHERE id = ?`)
          .run(err.message, genTaskId);
      } catch {}
      send('generate_error', { taskId: genTaskId, error: err.message });
    }
    if (!msgRowId) {
      // 梦话文本都没发出去 → 兜底退回最简 Zzz 气泡，保证前端流正常收尾
      try {
        db.prepare('INSERT INTO messages (conversation_id, raw_id, role, content, seq) VALUES (?, NULL, ?, ?, 0)')
          .run(conversationId, 'assistant', '(Zzz...)');
        send('token', { content: '(Zzz...)' });
        send('bubble_break', {});
      } catch {}
    }
  } finally {
    send('done', {});
    turn.finish();
  }
}



export default router;
