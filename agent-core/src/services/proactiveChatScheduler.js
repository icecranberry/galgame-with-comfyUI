import { generateGreeting } from './proactive/proactiveGreeting.js';
import { randomUUID } from 'node:crypto';
import { notifyCode } from '../mods/codeBus.js';
import { chooseProactiveMotive, recordProactiveMotive } from './proactive/proactiveMotives.js';
import { getDb } from '../db/index.js';
import { reserveProactiveImage, startProactiveImage } from './proactive/proactiveImageService.js';
import { config } from '../config.js';
import {
  loadEmotionState, getCompositeEmotion, loadAffinity, loadOath,
} from './emotionEngine.js';
import { queueProactiveGuesses } from './privateChatGuesses.js';
import { recordUnreadPrivateReply } from './privateChatState.js';
import { broadcastProactiveMessage } from './notificationBus.js';
import { markDreamShared } from './dreamService.js';

import { getProactiveMode } from './proactive/proactiveTiming.js';
import { getProactiveIntervalSchedule, resetProactiveIntervalSchedule, runIntervalProactiveTick } from './proactive/proactiveIntervalScheduler.js';
import { listProactiveCandidates, isProactiveEligible, tryAcquireChar, releaseChar, deferFailedProactive } from './proactive/proactiveEligibility.js';
import { computeProactiveScore, updateNextProactiveAt } from './proactive/proactiveScoring.js';

export { computeProactiveScore, scoreToIntervalHours, sigmoid, updateNextProactiveAt } from './proactive/proactiveScoring.js';

const CHECK_INTERVAL = 5 * 60_000;
let timer = null;
let schedulerGeneration = 0;

function automaticChatEnabled(generation) {
  return generation === schedulerGeneration && getProactiveMode(config.features) !== 'off';
}

// ── 未回复连续计数（DB 持久化，重启不丢失）──

/** user 发消息后调用，重置计数 */
export function resetUnansweredStreak(charId) {
  const db = getDb();
  db.prepare('UPDATE characters SET proactive_streak = 0 WHERE id = ?').run(charId);
}

/** 获取当前未回复计数（从 DB 读取） */
export function getUnansweredStreak(charId) {
  const db = getDb();
  return db.prepare('SELECT proactive_streak FROM characters WHERE id = ?').pluck().get(charId) || 0;
}

// ── Helper: ISO ↔ SQLite datetime ──

function toSQLiteDate(iso) {
  if (!iso) return iso;
  return iso.replace('T', ' ').replace(/\.\d+Z$/, '').replace(/Z$/, '');
}

function toISO(dt) {
  if (!dt) return dt;
  return dt.replace(' ', 'T') + '.000Z';
}

export function writeProactiveMessage(db, character, { greeting, segments }) {
  if (!greeting || !segments.length) throw new Error('主动开场白为空');
  const conversationId = `char_${character.id}`;
  const { lastInsertRowid: rawId } = db.prepare(
    "INSERT INTO raw_messages (conversation_id, role, content) VALUES (?, 'assistant', ?)"
  ).run(conversationId, greeting);
  const insert = db.prepare(`
    INSERT INTO messages (conversation_id, raw_id, role, content, seq, is_proactive, speaker, images)
    VALUES (?, ?, 'assistant', ?, ?, 1, ?, ?)
  `);
  const msgIds = segments.map(({ text, speaker, images }, seq) =>
    insert.run(conversationId, rawId, text, seq, speaker, images?.length ? JSON.stringify(images) : null).lastInsertRowid
  );
  return { rawId, content: greeting, firstMsgId: msgIds[0], lastMsgId: msgIds.at(-1), msgIds, segments };
}

/**
 * 初始化首次 next_proactive_at：给所有 proactive_disabled=0 且 next_proactive_at 为 NULL 的角色设置首次时间
 */
function initializeFirstTimes() {
  const db = getDb();
  const chars = db.prepare(
    'SELECT id FROM characters WHERE proactive_disabled = 0 AND next_proactive_at IS NULL'
  ).all();

  if (chars.length === 0) return;

  let count = 0;
  for (const c of chars) {
    // 首次主动聊天在 30min ~ 4h 内随机
    const delay = 0.5 * 3600_000 + Math.random() * 3.5 * 3600_000;
    const nextAt = new Date(Date.now() + delay).toISOString();
    db.prepare('UPDATE characters SET next_proactive_at = ? WHERE id = ?')
      .run(toSQLiteDate(nextAt), c.id);
    count++;
  }
  console.log(`⚡ Initialized ${count} character(s) with first proactive times`);
}

export function deliverProactiveMessage(character, saved, imageJob) {
  const { rawId, firstMsgId, msgIds, segments } = saved;
  broadcastProactiveMessage({
    character_id: character.id,
    display_name: character.display_name,
    avatar_path: character.avatar_path,
    content: segments?.map(s => s.text).join('\n') || saved.content,
    segments: segments?.map(s => s.text),
    speakers: segments.map(s => s.speaker),
    segment_images: segments.map(s => s.images || []),
    msg_ids: msgIds,
    msg_id: firstMsgId,
    raw_id: rawId,
    images: [],
    ...(imageJob && { image_task_id: imageJob.binding.taskId }),
    created_at: new Date().toISOString(),
  });
}

async function sendGreeting(character, { automatic, generation, allowed }) {
  if (!tryAcquireChar(character.id)) return null;
  const db = getDb();
  const conversationId = `char_${character.id}`;
  const turn = { channel: 'private', conversationId, characterId: character.id, turnId: randomUUID(), featureId: 'private.greeting' };
  const postpone = db.prepare("UPDATE characters SET next_proactive_at = datetime('now', ?) WHERE id = ?");
  let saved, imageJob, motive;
  try {
    postpone.run('+20 minutes', character.id);
    const latest = db.prepare('SELECT id FROM raw_messages WHERE conversation_id = ? ORDER BY id DESC LIMIT 1');
    const lastRawId = latest.pluck().get(conversationId);
    const affinity = loadAffinity(character.id);
    const context = chooseProactiveMotive(db, character, { affinity, isOath: !!loadOath(character.id) });
    motive = context.motive;
    const { sharedDream } = context;
    const hoursSince = context.lastUserAt ? (Date.now() - Date.parse(toISO(context.lastUserAt))) / 3600_000 : null;
    const emotion = loadEmotionState(conversationId, JSON.parse(character.emotion_baseline || '{"valence":0.5,"arousal":0.5,"dominance":0.5}'));
    const score = computeProactiveScore(hoursSince, affinity, getCompositeEmotion(emotion));
    const reply = await generateGreeting(db, character, { ...context, affinity, emotion, turn });

    if (automatic && (!automaticChatEnabled(generation) || (allowed && !allowed()))) return null;
    notifyCode('chat.draft', { ...turn, text: reply.draft });
    if (allowed && !allowed()) return null;
    if (lastRawId !== latest.pluck().get(conversationId) || !isProactiveEligible(db, character.id, { automatic })) return null;
    saved = db.transaction(() => {
      if (context.keepsakeId && !db.prepare(`UPDATE keepsakes SET recalled_at = ?
        WHERE id = ? AND character_id = ? AND opened_at IS NULL AND recalled_at IS NULL`)
        .run(Date.now(), context.keepsakeId, character.id).changes) return null;
      const message = writeProactiveMessage(db, character, reply);
      recordUnreadPrivateReply(db, character.id, message.rawId);
      recordProactiveMotive(db, character.id, motive.id);
      db.prepare('UPDATE characters SET proactive_streak = COALESCE(proactive_streak, 0) + 1, proactive_retry_after = NULL WHERE id = ?').run(character.id);
      updateNextProactiveAt(character.id, score);
      if (sharedDream) markDreamShared(sharedDream.id, 'proactive');
      // 可选配图的快照或受理失败时，回滚该图的任务和绑定，正文仍可交付。
      try {
        imageJob = db.transaction(() => reserveProactiveImage(db, character, message, motive))();
      } catch (error) {
        console.error('[Proactive] 配图受理失败', error.message);
      }
      reply.lorebookTurn?.commit();
      return message;
    })();
  } catch (error) {
    deferFailedProactive(db, character.id);
    console.error('[Proactive] 开场失败，推迟 30 分钟', character.display_name, error.message);
    return null;
  } finally {
    releaseChar(character.id);
  }
  if (!saved) return null;
  notifyCode('chat.final', { ...turn, rawId: saved.rawId, text: saved.content });
  deliverProactiveMessage(character, saved, imageJob);
  queueProactiveGuesses(character, saved.rawId);
  if (imageJob) startProactiveImage(db, character.id, imageJob);
  return { characterId: character.id, character: character.display_name, motive: motive.name, greeting: saved.content };
}

function pickCandidate(db, targetCharacterId, automatic, lastCharacterId) {
  const candidates = listProactiveCandidates(db, { characterId: targetCharacterId, automatic });
  const alternatives = candidates.filter(c => c.id !== lastCharacterId);
  const pool = alternatives.length ? alternatives : candidates;
  return pool[Math.floor(Math.random() * pool.length)];
}

export async function forceProactiveNow(targetCharacterId, { automatic = false, generation = schedulerGeneration } = {}) {
  if (automatic && !automaticChatEnabled(generation)) return null;
  const candidate = pickCandidate(getDb(), targetCharacterId, automatic);
  return candidate ? sendGreeting(candidate, { automatic, generation }) : null;
}

// A Mod may nominate a character for a due slot. Never use the debug force
// route: eligibility, generation guards, locks and interval reservations are shared.
export async function requestProactive(characterId, allowed) {
  const generation = schedulerGeneration;
  if (!allowed() || !automaticChatEnabled(generation)) return false;
  const interval = getProactiveMode(config.features) === 'interval';
  const [candidate] = listProactiveCandidates(getDb(), { characterId, automatic: true, dueOnly: !interval });
  if (!candidate) return false;
  const send = () => sendGreeting(candidate, { automatic: true, generation, allowed });
  if (!interval) return Boolean(await send());
  const state = getProactiveIntervalSchedule();
  if (!state || state.nextAt > Date.now()) return false;
  if (state.lastCharacterId === characterId &&
      listProactiveCandidates(getDb(), { automatic: true }).some(c => c.id !== characterId)) return false;
  return runIntervalProactiveTick(async () => (await send())?.characterId ?? null);
}

async function tick(generation) {
  if (!automaticChatEnabled(generation)) return;
  const mode = getProactiveMode(config.features);
  try {
    const db = getDb();
    if (mode === 'interval') {
      await runIntervalProactiveTick(async lastCharacterId => {
        const candidate = pickCandidate(db, null, true, lastCharacterId);
        if (!candidate) return null;
        return (await sendGreeting(candidate, { automatic: true, generation }))?.characterId ?? null;
      });
    } else {
      const [candidate] = listProactiveCandidates(db, { automatic: true, dueOnly: true });
      if (candidate) await sendGreeting(candidate, { automatic: true, generation });
    }
  } catch (err) {
    console.error('[Proactive] 调度失败', err.message);
  } finally {
    if (automaticChatEnabled(generation)) {
      const next = mode === 'interval' ? getProactiveIntervalSchedule()?.nextAt : null;
      scheduleTick(generation, next ? next - Date.now() : CHECK_INTERVAL);
    }
  }
}

function scheduleTick(generation, delay) {
  timer = setTimeout(() => tick(generation), Math.max(1, delay));
  timer.unref();
}

export function restartProactiveFreq() {
  resetProactiveIntervalSchedule();
  startProactiveChatScheduler();
}

export function startProactiveChatScheduler() {
  stopProactiveChatScheduler();
  const mode = getProactiveMode(config.features);
  if (mode === 'off') return;
  if (mode === 'smart') initializeFirstTimes();
  const delay = mode === 'interval' ? getProactiveIntervalSchedule().nextAt - Date.now() : 60_000;
  scheduleTick(schedulerGeneration, delay);
}

export function stopProactiveChatScheduler() {
  schedulerGeneration++;
  clearTimeout(timer);
  timer = null;
}
