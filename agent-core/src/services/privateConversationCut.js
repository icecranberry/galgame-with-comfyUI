import { createLorebookRepository } from '../db/lorebookRepository.js';
import { rollbackMemoriesFromRawId } from './memory/memoryRepository.js';
import { clearPrivateImageTurns } from './privateChatImageTools.js';
import { purgeConversationRevisions } from './revisions.js';

function truncatePrivateConversation(db, conversationId, fromRawId) {
  rollbackMemoriesFromRawId(conversationId, fromRawId);
  clearPrivateImageTurns(db, conversationId, fromRawId);
  purgeConversationRevisions(conversationId, fromRawId);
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

// 礼物说明、旧版奇遇卡没有 raw_id，排在保留内容之后的也一并删掉。
export function cutPrivateConversation(db, characterId, cutRawId) {
  const conversationId = `char_${characterId}`;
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
