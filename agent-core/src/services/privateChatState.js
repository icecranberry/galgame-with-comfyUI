import { config } from '../config.js';
import { getLocalDateKey } from '../utils/localDate.js';

export const privateChatDate = () => getLocalDateKey(new Date(), config.town.timeZone);

export function recordUnreadPrivateReply(db, characterId, rawId) {
  db.prepare(`INSERT INTO private_chat_unread(character_id, raw_id) VALUES (?, ?)
    ON CONFLICT(character_id) DO UPDATE SET raw_id=excluded.raw_id
    WHERE excluded.raw_id > private_chat_unread.raw_id`).run(characterId, rawId);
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
