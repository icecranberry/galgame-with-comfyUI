import { Router } from 'express';
import { getDb } from '../db/index.js';
import { addSSEClient, removeSSEClient } from '../services/notificationBus.js';
import { forceProactiveNow } from '../services/proactiveChatScheduler.js';
import { listUnreadPrivateReplies, markPrivateChatRead } from '../services/privateChatState.js';

const router = Router();

// Helper: SQLite datetime → ISO
function toISO(dt) {
  if (!dt) return dt;
  return dt.replace(' ', 'T') + '.000Z';
}

// GET /api/notifications/stream — SSE 推送端点（主动消息实时通知）
router.get('/stream', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'X-Accel-Buffering': 'no',
  });

  res.write('event: connected\ndata: {}\n\n');
  addSSEClient(res);

  const heartbeat = setInterval(() => {
    try { res.write(':keepalive\n\n'); } catch { clearInterval(heartbeat); removeSSEClient(res); }
  }, 30000);

  req.on('close', () => {
    clearInterval(heartbeat);
    removeSSEClient(res);
  });
});

// ── 未读红点持久化 ──

// GET /api/notifications/unread — 恢复主动消息以及私聊回复的未读状态
router.get('/unread', (_req, res) => {
  const db = getDb();
  try {
    const rows = db.prepare(`
      SELECT c.id, c.display_name, c.avatar_path,
             m.content, m.images, m.raw_id, m.created_at as last_message_at, m.id as msg_id
      FROM characters c
      JOIN messages m ON m.id = (
        SELECT id FROM messages
        WHERE conversation_id = 'char_' || c.id AND role = 'assistant' AND is_proactive = 1
          AND (event_id IS NULL OR (raw_id IS NOT NULL AND seq=0))
        ORDER BY id DESC LIMIT 1
      )
      WHERE (c.proactive_disabled = 0 OR (m.event_id IS NOT NULL AND c.events_disabled = 0))
        AND CASE WHEN m.raw_id IS NOT NULL AND c.proactive_last_read_raw_id IS NOT NULL
          THEN m.raw_id > c.proactive_last_read_raw_id
          ELSE m.created_at > COALESCE(c.proactive_last_read_at, '1970-01-01 00:00:00') END
        AND NOT EXISTS (
          SELECT 1 FROM raw_messages u WHERE u.conversation_id=m.conversation_id AND u.role='user'
            AND CASE WHEN m.raw_id IS NULL THEN u.created_at>m.created_at ELSE u.id>m.raw_id END
        )
        AND (m.raw_id IS NOT NULL OR NOT EXISTS (
          SELECT 1 FROM messages u WHERE u.conversation_id=m.conversation_id AND u.role='user' AND u.id>m.id
        ))
      ORDER BY m.created_at DESC
    `).all();

    const list = rows.map(r => ({
      character_id: r.id,
      display_name: r.display_name,
      avatar_path: r.avatar_path,

      content: r.content,
      images: (() => { try { return r.images ? JSON.parse(r.images) : []; } catch { return []; } })(),
      raw_id: r.raw_id,
      created_at: toISO(r.last_message_at),
      msg_id: r.msg_id,
    }));

    const privateUnread = listUnreadPrivateReplies(db);
    res.set('Cache-Control', 'no-store').json({ unread: list, privateUnread });
  } catch (err) {
    console.error('[notifications] unread error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/notifications/mark-read/:characterId — 标记该角色的主动消息已读
router.post(['/mark-read/:characterId', '/private-chat/:characterId/read'], (req, res) => {
  const rawId = req.body?.raw_id;
  if (rawId != null && (!Number.isSafeInteger(rawId) || rawId <= 0)) return res.status(400).json({ error: '消息编号无效' });
  try {
    markPrivateChatRead(getDb(), req.params.characterId, rawId);
    res.json({ ok: true });
  } catch (err) {
    console.error('[notifications] mark-read error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/notifications/force-proactive — 调试用：随机强制一个角色发起主动聊天
router.post('/force-proactive', async (_req, res) => {
  try {
    const result = await forceProactiveNow();
    if (result) {
      res.json({ ok: true, ...result });
    } else {
      res.json({ ok: false, error: 'No eligible characters (all have proactive_disabled=1)' });
    }
  } catch (err) {
    console.error('[notifications] force-proactive error:', err.message);
    res.status(500).json({ ok: false, error: err.message });
  }
});

export default router;
