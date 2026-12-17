import { rollbackMemoriesFromRawId } from './memory/memoryRepository.js';
import { deleteImageFileByUrl } from './imagePaths.js';
import { invalidateGalleryCache } from './galleryCache.js';
import { purgeConversationRevisions } from './revisions.js';

function parseImageUrls(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter(Boolean) : [];
  } catch {
    return [];
  }
}

function countCompletedUserRounds(db, conversationId, afterRawId) {
  const rows = db.prepare(`
    SELECT role FROM raw_messages
    WHERE conversation_id = ? AND id > ? AND role IN ('user', 'assistant')
    ORDER BY id ASC
  `).all(conversationId, afterRawId);

  let hasPendingUsers = false;
  let rounds = 0;
  for (const row of rows) {
    if (row.role === 'user') {
      hasPendingUsers = true;
    } else if (hasPendingUsers) {
      rounds++;
      hasPendingUsers = false;
    }
  }
  return rounds;
}

export function removeGroupRaws(db, groupId, startRawId, endRawId = Number.MAX_SAFE_INTEGER) {
  const conversationId = `group_${groupId}`;
  const messageRows = db.prepare(`
    SELECT id, images FROM messages
    WHERE conversation_id = ? AND raw_id BETWEEN ? AND ?
  `).all(conversationId, startRawId, endRawId);
  const messageIds = messageRows.map(row => row.id);
  const imageUrls = [...new Set(messageRows.flatMap(row => parseImageUrls(row.images)))];
  const messageIdClause = messageIds.length > 0 ? messageIds.map(() => '?').join(',') : null;

  const rolledBackMemories = rollbackMemoriesFromRawId(conversationId, startRawId);
  const checkpointBoundary = db.prepare(`
    SELECT COALESCE(last_raw_msg_id, 0) AS id
    FROM memory_extraction_checkpoints WHERE conversation_id = ?
  `).get(conversationId)?.id || 0;

  const linkedTaskRows = messageIdClause
    ? db.prepare(`SELECT id FROM image_tasks WHERE conversation_id = ? AND source_msg_id IN (${messageIdClause})`)
      .all(conversationId, ...messageIds)
    : [];
  const linkedTaskIds = new Set(linkedTaskRows.map(row => row.id));
  if (imageUrls.length > 0) {
    const legacyTasks = db.prepare(`
      SELECT id, output_paths FROM image_tasks
      WHERE conversation_id = ? AND source_msg_id IS NULL
    `).all(conversationId);
    for (const task of legacyTasks) {
      if (parseImageUrls(task.output_paths).some(url => imageUrls.includes(url))) linkedTaskIds.add(task.id);
    }
  }

  const transaction = db.transaction(() => {
    purgeConversationRevisions(conversationId, startRawId, endRawId);
    if (linkedTaskIds.size > 0) {
      const ids = [...linkedTaskIds];
      db.prepare(`DELETE FROM image_tasks WHERE id IN (${ids.map(() => '?').join(',')})`).run(...ids);
    }

    db.prepare(`DELETE FROM rolling_summaries WHERE conversation_id = ? AND end_msg_id >= ?`)
      .run(conversationId, startRawId);
    db.prepare(`DELETE FROM messages WHERE conversation_id = ? AND raw_id BETWEEN ? AND ?`)
      .run(conversationId, startRawId, endRawId);
    db.prepare(`DELETE FROM raw_messages WHERE conversation_id = ? AND id BETWEEN ? AND ?`)
      .run(conversationId, startRawId, endRawId);

    const pendingRounds = countCompletedUserRounds(db, conversationId, checkpointBoundary);
    const lastMessageAt = db.prepare(`
      SELECT MAX(created_at) AS value FROM messages WHERE conversation_id = ?
    `).get(conversationId).value;
    db.prepare(`
      UPDATE group_chats
      SET rag_user_rounds_pending = ?, last_message_at = ?
      WHERE id = ?
    `).run(pendingRounds, lastMessageAt, groupId);

    return { ragBoundary: checkpointBoundary, pendingRounds, lastMessageAt };
  });

  const state = transaction();

  for (const url of imageUrls) {
    // 表情包是角色的共享资产，撤回消息不删文件
    if (String(url).includes('/images/emoji/')) continue;
    const stillReferenced = db.prepare(`SELECT 1 FROM messages WHERE images LIKE ? LIMIT 1`).get(`%${url}%`);
    if (stillReferenced) continue;
    try {
      deleteImageFileByUrl(url);
    } catch (err) {
      console.error(`[groups] failed to delete withdrawn image ${url}:`, err.message);
    }
  }

  if (imageUrls.length > 0) {
    try { invalidateGalleryCache(); } catch { /* 缓存失效失败不影响主流程 */ }
  }

  return { messages: messageRows.length, memories: rolledBackMemories, images: imageUrls.length, ...state };
}
