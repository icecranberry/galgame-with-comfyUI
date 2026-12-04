import { config } from '../../config.js';
import { getActivePrivateChat } from '../privateChatStreams.js';
import { getCurrentActivity } from '../scheduleManager.js';

const inFlightChars = new Set();

export function tryAcquireChar(characterId) {
  const id = Number(characterId);
  if (inFlightChars.has(id) || getActivePrivateChat(id)) return false;
  inFlightChars.add(id);
  return true;
}

export function releaseChar(characterId) {
  inFlightChars.delete(Number(characterId));
}

// 固定间隔不使用智能模式的 next_proactive_at，但两个模式都必须遵守同一次失败退避。
export function deferFailedProactive(db, characterId) {
  db.prepare(`UPDATE characters SET proactive_retry_after = datetime('now', '+30 minutes'),
    next_proactive_at = datetime('now', '+30 minutes') WHERE id = ?`).run(characterId);
}

function queryCandidates(db, { characterId = null, automatic = true, dueOnly = false }) {
  return db.prepare(`
    SELECT c.* FROM characters c
    WHERE c.proactive_disabled = 0
      AND COALESCE(c.is_sleeping, 0) = 0
      AND (c.temporary_wake_until IS NULL OR datetime(c.temporary_wake_until) <= datetime('now'))
      AND COALESCE(c.proactive_streak, 0) < 3
      AND NOT EXISTS (SELECT 1 FROM character_events e
        WHERE e.character_id = c.id AND e.status IN ('pending', 'open', 'engaged'))
      AND NOT EXISTS (SELECT 1 FROM reply_queue q
        WHERE q.character_id = c.id AND q.status IN ('waiting', 'processing'))
      ${characterId == null ? '' : 'AND c.id = ?'}
      ${dueOnly ? "AND (c.next_proactive_at IS NULL OR datetime(c.next_proactive_at) <= datetime('now'))" : ''}
      ${automatic ? "AND (c.proactive_retry_after IS NULL OR c.proactive_retry_after <= datetime('now'))" : ''}
      ${automatic ? `AND COALESCE((
        SELECT datetime(r.created_at) FROM raw_messages r
        WHERE r.conversation_id = 'char_' || c.id AND r.role IN ('user', 'assistant')
        ORDER BY r.id DESC LIMIT 1
      ), '') <= datetime('now', '-2 minutes')` : ''}
    ORDER BY c.next_proactive_at, c.id
  `).all(...(characterId == null ? [] : [characterId]));
}

function availableNow(character) {
  if (getActivePrivateChat(character.id)) return false;
  if (config.features.schedule === false) return true;
  const activity = getCurrentActivity(character.id);
  return !activity?.replyDelay;
}

export function listProactiveCandidates(db, options = {}) {
  return queryCandidates(db, options).filter(character => {
    if (inFlightChars.has(character.id)) return false;
    try {
      return availableNow(character);
    } catch (error) {
      deferFailedProactive(db, character.id);
      console.error('[Proactive] 角色日程异常，推迟 30 分钟', character.id, error.message);
      return false;
    }
  });
}

// 生成期间用户可能开始私聊、发出延迟回复或触发奇遇。此处复查业务状态，调用者持有自己的锁。
export function isProactiveEligible(db, characterId, { automatic = true } = {}) {
  const [character] = queryCandidates(db, { characterId, automatic });
  return Boolean(character && availableNow(character));
}
