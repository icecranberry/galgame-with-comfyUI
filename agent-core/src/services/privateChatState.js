import { config } from '../config.js';
import { getLocalDateKey } from '../utils/localDate.js';

export const privateChatDate = () => getLocalDateKey(new Date(), config.town.timeZone);

export function recordUnreadPrivateReply(db, characterId, rawId) {
  db.prepare(`INSERT INTO private_chat_unread(character_id, raw_id) VALUES (?, ?)
    ON CONFLICT(character_id) DO UPDATE SET raw_id=excluded.raw_id
    WHERE excluded.raw_id > private_chat_unread.raw_id`).run(characterId, rawId);
}

export function listUnreadPrivateReplies(db, characterId = null) {
  return db.prepare(`SELECT u.character_id,u.raw_id FROM private_chat_unread u
    JOIN raw_messages r ON r.id=u.raw_id AND r.conversation_id='char_' || u.character_id
    WHERE (? IS NULL OR u.character_id=?) AND NOT EXISTS (
      SELECT 1 FROM raw_messages newer WHERE newer.conversation_id=r.conversation_id
        AND newer.role='user' AND newer.id>u.raw_id
    )`).all(characterId, characterId);
}

export function markPrivateChatRead(db, characterId, rawId) {
  db.transaction(() => {
    const conversationId = `char_${characterId}`;
    // 旧客户端不带编号，沿用“读到当前”的行为；新版请求仅确认在屏幕上见过的消息。
    const boundary = rawId == null
      ? db.prepare('SELECT id,created_at FROM raw_messages WHERE conversation_id=? ORDER BY id DESC LIMIT 1').get(conversationId)
      : db.prepare('SELECT id,created_at FROM raw_messages WHERE conversation_id=? AND id=?').get(conversationId, rawId);
    if (rawId != null && !boundary) return;
    db.prepare(`UPDATE characters
      SET proactive_last_read_raw_id=MAX(COALESCE(proactive_last_read_raw_id,0),?),
        proactive_last_read_at=MAX(COALESCE(proactive_last_read_at,''), COALESCE(?,datetime('now')))
      WHERE id=?`).run(boundary?.id ?? 0, rawId == null ? null : boundary.created_at, characterId);
    db.prepare('DELETE FROM private_chat_unread WHERE character_id=? AND raw_id<=?').run(characterId, boundary?.id ?? 0);
  })();
}

export function readPrivateReplyGuesses(db, characterId, localDate = privateChatDate()) {
  return db.prepare(`SELECT g.a, g.b, g.source_raw_id FROM private_chat_guesses g
    JOIN raw_messages r ON r.id=g.source_raw_id
    WHERE g.character_id=? AND g.local_date=? AND r.role='assistant'
      AND r.id=(SELECT MAX(id) FROM raw_messages WHERE conversation_id='char_' || g.character_id)`)
    .get(characterId, localDate) ?? null;
}

export function savePrivateReplyGuesses(db, characterId, sourceRawId, localDate, guesses) {
  if (localDate !== privateChatDate()) return null;
  const saved = db.prepare(`INSERT INTO private_chat_guesses(character_id, source_raw_id, local_date, a, b)
    SELECT c.id, r.id, ?, ?, ?
    FROM characters c JOIN raw_messages r ON r.conversation_id='char_' || c.id
    WHERE c.id=? AND r.role='assistant' AND r.id=? AND r.id=(
      SELECT MAX(id) FROM raw_messages WHERE conversation_id=r.conversation_id
    )
    ON CONFLICT(character_id) DO UPDATE SET source_raw_id=excluded.source_raw_id,
      local_date=excluded.local_date, a=excluded.a, b=excluded.b`)
    .run(localDate, guesses.a, guesses.b, characterId, sourceRawId);
  return saved.changes ? { ...guesses, source_raw_id: sourceRawId } : null;
}
