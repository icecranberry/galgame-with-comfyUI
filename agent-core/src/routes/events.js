import { Router } from 'express';
import { getDb, getSystemRulesWithWorld } from '../db/index.js';
import { config } from '../config.js';
import { generateEvent, generateNextBranch, concludeEvent, expireTownCharacterEvent, regenerateEventStepImage } from '../services/eventGenerator.js';
import { townStoryOrigins } from '../services/town/townInteractionRuntime.js';
import { listTownBuildingFeatureEvents } from '../services/town/townBuildingFeatureRuntime.js';
import {
  parseTownNpcEventId, townNpcEventRef, townNpcEventDto, townNpcEventHistoryDto,
  generateTownNpcNextBranch, expireTownNpcEvent,
} from '../services/town/townNpcEventGenerator.js';
import { matchAll } from '../services/characterSearch.js';
import {
  addSSEClient,
  removeSSEClient,
  broadcastNewEvent,
  broadcastEventUpdate,
  broadcastEventConclusion,
  broadcastEventExpired,
} from '../services/eventNotificationBus.js';

import { OUTING_TYPE, chooseOuting } from '../services/town/townEverydayEvent.js';
import { townAIRequest } from '../services/town/townAIService.js';
import { agreeLifeInvitation, clearLifeInvitation } from '../services/town/townService.js';
import {
  invitationId, invitationDto, findInvitation, listInvitations, invitationCount, expireInvitations, dismissInvitation,
} from '../services/town/townInvitationStore.js';
const router = Router();

// 居民捎来的口信在原奇遇页回应。先分流，任何选项、过期和删除都不进入叙事生成。
router.param('id', (req, res, next, ref) => {
  if (!ref.startsWith('life:')) return next();
  const id = invitationId(ref);
  const db = getDb();
  expireInvitations(db);
  const row = id && findInvitation(db, id);
  if (!row) return res.status(404).json({ code: 'event_not_found', error: '找不到这封口信了。' });
  const path = req.route.path;
  if (path === '/by-id/:id') return res.json(invitationDto(db, row));
  if (req.method === 'DELETE' || path === '/:id/dismiss') {
    dismissInvitation(db, id, req.method === 'DELETE');
    clearLifeInvitation(id, row.map_id);
    return res.json({ ok: true });
  }
  if (path === '/:id/conclude' && row.ended_at != null) return res.json({ concluded: true, summary: row.conclusion });
  if (!req.path.endsWith('/choose')) return res.status(400).json({ error: '这份邀约只能回应或放下。' });
  if (row.ended_at != null) return res.status(410).json({ code: 'event_expired', error: '这次邀约已经结束。' });
  const choice = req.body?.choice;
  if (choice === 'C') {
    dismissInvitation(db, id, false, choice);
    clearLifeInvitation(id, row.map_id);
    return res.json({ concluded: true });
  }
  if (!['A', 'B'].includes(choice)) return res.status(400).json({ error: 'invalid_choice' });
  try {
    const answer = agreeLifeInvitation(id, choice);
    if (answer) return res.json(answer);
  } catch (err) {
    if (err.code === 'ACTIVITY_BLOCKED') return res.status(409).json({ code: err.code, error: '现在不方便在这里碰面，晚些再回应吧。' });
    if (err.code === 'STORY_BUSY') return res.status(409).json({ code: err.code, error: '对方还有别的约定。' });
    if (!['REQUEST_EXPIRED', 'REQUEST_UNAVAILABLE'].includes(err.code)) return next(err);
  }
  const name = JSON.parse(row.story_json).mapName || '原来的小镇';
  return res.status(409).json({ code: 'REQUEST_UNAVAILABLE', error: '请回到「' + name + '」确认近况，这份邀约的条件可能已经改变。' });
});
const townEventAI = townAIRequest(getDb, true);
router.post(['/:id/choose', '/:id/regenerate-image'], (req, res, next) => {
  const id = Number(req.params.id);
  const townId = parseTownNpcEventId(req.params.id);
  if (townId && getDb().prepare('SELECT event_type_key FROM town_npc_events WHERE id=?').get(townId)?.event_type_key === OUTING_TYPE) {
    if (req.path.endsWith('/choose')) return next();
    return res.status(400).json({ error: '日常邀约使用现有形象，无需生成插图。' });
  }
  const fromTown = townId ||
    (Number.isSafeInteger(id) && townStoryOrigins(getDb(), id).has(id));
  return fromTown ? townEventAI(req, res, next) : next();
});

// ── 工具函数 ──

function toISO(dt) {
  if (!dt) return dt;
  return dt.replace(' ', 'T') + '.000Z';
}

function toSQLite(dt) {
  if (!dt) return dt;
  return dt.replace('T', ' ').replace(/\.\d+Z$/, '').replace(/Z$/, '');
}

// ──────────────── SSE 推送 ────────────────

// GET /api/events/stream — SSE 端点（事件实时通知）
router.get('/stream', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive',
    'X-Accel-Buffering': 'no',
  });

  // 固定的握手帧（无任何请求输入参与），经异步队列写出
  const connectedFrame = Buffer.from('event: connected\ndata: {}\n\n');
  res.write(connectedFrame);
  addSSEClient(res);

  const heartbeat = setInterval(() => {
    try { res.write(':keepalive\n\n'); } catch { clearInterval(heartbeat); removeSSEClient(res); }
  }, 30000);

  req.on('close', () => {
    clearInterval(heartbeat);
    removeSSEClient(res);
  });
});

// GET /api/events/unread-count — 未读活跃事件数
router.get('/unread-count', (req, res) => {
  const db = getDb();
  const lastSeen = db.prepare(
    `SELECT setting_value FROM system_settings WHERE setting_key = 'last_events_seen_at'`
  ).pluck().get() || '1970-01-01T00:00:00.000Z';

  const lastSeenSQLite = toSQLite(lastSeen);

  // 未读 = 新创建的事件 + 已有事件但有新分支更新（last_interaction_at 在每次用户选择后更新）
  // 镇民奇遇（town_npc_events）与角色奇遇合并计数
  const row = db.prepare(
    `SELECT COUNT(*) AS count FROM character_events WHERE status IN ('open','engaged') AND expires_at > datetime('now') AND (created_at > ? OR (last_interaction_at IS NOT NULL AND last_interaction_at > ?))`
  ).get(lastSeenSQLite, lastSeenSQLite);
  const npcRow = db.prepare(
    `SELECT COUNT(*) AS count FROM town_npc_events WHERE status IN ('open','engaged') AND expires_at > datetime('now') AND (created_at > ? OR (last_interaction_at IS NOT NULL AND last_interaction_at > ?))`
  ).get(lastSeenSQLite, lastSeenSQLite);
  const buildingRow = db.prepare(
    `SELECT COUNT(*) AS count FROM town_building_feature_events WHERE status IN ('open','engaged') AND expires_at > datetime('now') AND created_at > ?`
  ).get(lastSeenSQLite);

  res.json({ count: (row ? row.count : 0) + npcRow.count + (buildingRow ? buildingRow.count : 0) + invitationCount(db, Date.parse(lastSeen) || 0) });
});

// POST /api/events/mark-read — 标记已读
router.post('/mark-read', (req, res) => {
  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(
    `INSERT OR REPLACE INTO system_settings (setting_key, setting_value, updated_at) VALUES ('last_events_seen_at', ?, CURRENT_TIMESTAMP)`
  ).run(now);
  res.json({ ok: true, lastSeenAt: now });
});

// ──────────────── 奇遇事件 ────────────────

// GET /api/events — 列出所有活跃事件 + 全部事件历史
router.get('/', (req, res) => {
  const db = getDb();
  const townOrigins = townStoryOrigins(db);

  const activeEvents = db.prepare(`
    SELECT ce.*, c.display_name, c.avatar_path
    FROM character_events ce
    JOIN characters c ON c.id = ce.character_id
    WHERE ce.status IN ('open','engaged')
    ORDER BY ce.created_at DESC
  `).all();

  const history = db.prepare(`
    SELECT eh.*, c.display_name, c.avatar_path
    FROM event_history eh
    JOIN characters c ON c.id = eh.character_id
    ORDER BY eh.ended_at DESC
  `).all();

  // 镇民奇遇与角色奇遇在同一个奇遇标签里展示（id 以 town: 前缀区分）
  const activeNpcEvents = db.prepare(`
    SELECT e.*, n.display_name
    FROM town_npc_events e
    JOIN town_npcs n ON n.id = e.npc_id
    WHERE e.status IN ('open','engaged')
    ORDER BY e.created_at DESC
  `).all();
  const npcHistory = db.prepare(`
    SELECT h.*, n.display_name
    FROM town_npc_event_history h
    JOIN town_npcs n ON n.id = h.npc_id
    ORDER BY h.ended_at DESC
  `).all();
  const formatNpcActive = (e) => ({ ...townNpcEventDto(e, e.display_name), town_origin: townOrigins.get(townNpcEventRef(e.id)) || null });
  const formatNpcHistory = (e) => ({ ...townNpcEventHistoryDto(e), town_origin: townOrigins.get(townNpcEventRef(e.id)) || null });

  // 序列化
  const format = (e) => ({
    ...e,
    town_origin: townOrigins.get(e.id) || null,
    choice_history: JSON.parse(e.choice_history || '[]'),
    created_at: toISO(e.created_at),
    expires_at: e.expires_at ? toISO(e.expires_at) : null,
    last_interaction_at: e.last_interaction_at ? toISO(e.last_interaction_at) : null,
    ended_at: e.ended_at ? toISO(e.ended_at) : null,
  });

  // 建筑功能模板事件（building_feature 来源）：规则执行、内容预生成，复用奇遇容器呈现。
  // 打开奇遇页属于纯浏览，不触发任何 LLM/生图调用。
  const buildingFeatureEvents = (() => {
    try { return listTownBuildingFeatureEvents(); } catch { return []; }
  })();

  const invitations = listInvitations(db);
  res.json({
    active: [...invitations.active, ...activeEvents.map(format), ...activeNpcEvents.map(formatNpcActive),
      ...buildingFeatureEvents.filter(e => ['open', 'engaged'].includes(e.status))],
    history: [...invitations.history, ...history.map(format), ...npcHistory.map(formatNpcHistory),
      ...buildingFeatureEvents.filter(e => !['open', 'engaged'].includes(e.status))],
  });
});

// GET /api/events/active/:characterId — 获取指定角色当前活跃事件
router.get('/active/:characterId', (req, res) => {
  const db = getDb();
  const event = db.prepare(`
    SELECT ce.*, c.display_name, c.avatar_path
    FROM character_events ce
    JOIN characters c ON c.id = ce.character_id
    WHERE ce.character_id = ? AND ce.status IN ('open','engaged')
    ORDER BY ce.id DESC LIMIT 1
  `).get(req.params.characterId);

  if (!event) {
    return res.json(null);
  }

  res.json({
    ...event,
    choice_history: JSON.parse(event.choice_history || '[]'),
    created_at: toISO(event.created_at),
    expires_at: toISO(event.expires_at),
    last_interaction_at: event.last_interaction_at ? toISO(event.last_interaction_at) : null,
  });
});

// GET /api/events/by-id/:id — 按 ID 查询事件（活跃表优先，回退历史表）
// 用于聊天中历史分享卡片还原
router.get('/by-id/:id', (req, res) => {
  const db = getDb();
  const id = req.params.id;

  // 镇民奇遇：活跃表优先，回退历史表
  const townNpcId = parseTownNpcEventId(id);
  if (townNpcId) {
    let npcEvent = db.prepare(`SELECT * FROM town_npc_events WHERE id = ?`).get(townNpcId);
    if (!npcEvent) {
      npcEvent = db.prepare(`SELECT *, final_image AS image FROM town_npc_event_history WHERE id = ?`).get(townNpcId);
      if (npcEvent) return res.json(townNpcEventHistoryDto(npcEvent));
    }
    if (!npcEvent) return res.status(404).json({ error: 'event_not_found' });
    return res.json(townNpcEventDto(npcEvent));
  }

  // 先查活跃事件
  let event = db.prepare(`
    SELECT ce.*, c.display_name, c.avatar_path
    FROM character_events ce
    JOIN characters c ON c.id = ce.character_id
    WHERE ce.id = ?
  `).get(id);

  if (!event) {
    // 回退到历史事件（注意：event_history 图片列名是 final_image）
    event = db.prepare(`
      SELECT eh.*, eh.final_image AS image, c.display_name, c.avatar_path
      FROM event_history eh
      JOIN characters c ON c.id = eh.character_id
      WHERE eh.id = ?
    `).get(id);
  }

  if (!event) {
    return res.status(404).json({ error: 'event_not_found' });
  }

  // 历史事件表没有 expires_at，用 ended_at 代替，确保前端能正确识别为已过期
  const expiresAt = event.expires_at || (event.ended_at || null);

  res.json({
    ...event,
    choice_history: JSON.parse(event.choice_history || '[]'),
    created_at: toISO(event.created_at),
    expires_at: toISO(expiresAt),
    ended_at: event.ended_at ? toISO(event.ended_at) : null,
    last_interaction_at: event.last_interaction_at ? toISO(event.last_interaction_at) : null,
  });
});

// POST /api/events/:id/regenerate-image — 补画某一幕没生成出来的配图，body: { step, stepId }
router.post('/:id/regenerate-image', async (req, res) => {
  if (parseTownNpcEventId(req.params.id)) return res.status(400).json({ error: '镇民奇遇暂不支持重新生成配图' });
  const { step, stepId } = req.body || {};
  try {
    const result = await regenerateEventStepImage(Number(req.params.id), step, { expectedStepId: stepId });
    if (!result.ok) return res.status(result.status).json({ error: result.error, code: result.code });
    res.json(result);
  } catch (err) {
    console.error(`[events] regenerate image failed for ${req.params.id}:`, err.message);
    res.status(500).json({ error: err.message });
  }
});

// POST /api/events/:id/choose — 选择选项 (A/B/C)
router.post('/:id/choose', async (req, res) => {
  const db = getDb();

  // 镇民奇遇分支（id 形如 town:12）：推进 town_npc_events
  const townNpcId = parseTownNpcEventId(req.params.id);
  if (townNpcId) {
    const npcEvent = db.prepare(`SELECT * FROM town_npc_events WHERE id = ?`).get(townNpcId);
    if (!npcEvent) return res.status(404).json({ error: 'event_not_found' });
    if (npcEvent.status !== 'open' && npcEvent.status !== 'engaged') {
      return res.status(400).json({ error: 'event_not_active' });
    }
    if (npcEvent.processing === 1) {
      return res.status(409).json({ error: 'event_processing', message: '上一个分支仍在推进中，请等待完成后再选择' });
    }
    const expiresAt = new Date(npcEvent.expires_at + 'Z');
    if (new Date() >= expiresAt) {
      return res.status(410).json({ error: 'event_expired' });
    }
    const { choice, customText } = req.body;
    if (!choice || !['A', 'B', 'C'].includes(choice)) {
      return res.status(400).json({ error: 'invalid_choice', message: 'choice must be "A", "B", or "C"' });
    }
    const npc = db.prepare(`SELECT * FROM town_npcs WHERE id = ?`).get(npcEvent.npc_id);
    if (!npc) return res.status(404).json({ error: 'npc_not_found' });

    if (npcEvent.event_type_key === OUTING_TYPE) {
      try { return res.json(chooseOuting(townNpcId, choice)); }
      catch (err) {
        return res.status(409).json({ error: err.code || 'REQUEST_UNAVAILABLE', message: '这份邀约的条件变了，请回到原来的小镇查看。' });
      }
    }
    const choiceLabel = choice === 'A' ? npcEvent.choice_a
      : choice === 'B' ? npcEvent.choice_b
      : (customText || '自由行动');

    try {
      const updatedEvent = await generateTownNpcNextBranch(npc, npcEvent, {
        choice,
        label: choiceLabel,
        customText: choice === 'C' ? customText : '',
      });
      if (!updatedEvent) return res.json({ concluded: true });
      return res.json({
        concluded: false,
        event: townNpcEventDto(updatedEvent),
      });
    } catch (err) {
      console.error(`[events] town npc choose error:`, err.message);
      return res.status(500).json({ error: 'internal_error', message: err.message });
    }
  }

  const event = db.prepare(`SELECT * FROM character_events WHERE id = ?`).get(req.params.id);

  if (!event) {
    return res.status(404).json({ error: 'event_not_found' });
  }

  if (event.status !== 'open' && event.status !== 'engaged') {
    return res.status(400).json({ error: 'event_not_active' });
  }

  // 防止并发重复提交：如果上一个分支还在处理中（LLM + 生图），拒绝新请求
  // 浏览器的 HTTP/1.1 6 连接限制 + 3 个 SSE 长连接 + 长 choose 请求 → 连接池耗尽
  if (event.processing === 1) {
    return res.status(409).json({ error: 'event_processing', message: '上一个分支仍在推进中，请等待完成后再选择' });
  }

  // 检查过期
  const expiresAt = new Date(event.expires_at + 'Z');
  if (new Date() >= expiresAt) {
    return res.status(410).json({ error: 'event_expired' });
  }

  const { choice, customText } = req.body;
  if (!choice || !['A', 'B', 'C'].includes(choice)) {
    return res.status(400).json({ error: 'invalid_choice', message: 'choice must be "A", "B", or "C"' });
  }

  // 构建选择对象
  const choiceLabel = choice === 'A' ? event.choice_a
    : choice === 'B' ? event.choice_b
    : (customText || '自由行动');

  const character = db.prepare(`SELECT * FROM characters WHERE id = ?`).get(event.character_id);
  if (!character) {
    return res.status(404).json({ error: 'character_not_found' });
  }

  // 检测选择文本和事件描述中是否提及其他角色
  const scanText = (event.description || '') + ' ' + (choice === 'C' ? customText || '' : '') + ' ' + choiceLabel;
  const crossMatches = matchAll(scanText, character.id);
  // 排除已在多人模式中的人物（multiPerson）
  const choiceHistoryForScan = JSON.parse(event.choice_history || '[]');
  const multiPersonId = choiceHistoryForScan.length > 0 ? choiceHistoryForScan[0]?.multiPerson?.otherId : null;
  const filteredMatches = multiPersonId
    ? crossMatches.filter(m => m.id !== multiPersonId)
    : crossMatches;
  if (filteredMatches.length > 0) {
    const existing = JSON.parse(event.referenced_character_ids || '[]');
    const merged = [...new Set([...existing, ...filteredMatches.map(c => c.id)])].slice(0, 3);
    db.prepare('UPDATE character_events SET referenced_character_ids = ? WHERE id = ?')
      .run(JSON.stringify(merged), event.id);
    event.referenced_character_ids = JSON.stringify(merged);
  }

  try {
    const updatedEvent = await generateNextBranch(character, event, {
      choice,
      label: choiceLabel,
      customText: choice === 'C' ? customText : '',
    });

    if (!updatedEvent) {
      // 事件已结束（到达最大分支或过期）
      return res.json({ concluded: true });
    }

    res.json({
      concluded: false,
      event: {
        ...updatedEvent,
        display_name: character.display_name,
        avatar_path: character.avatar_path || null,
        choice_history: JSON.parse(updatedEvent.choice_history || '[]'),
        created_at: toISO(updatedEvent.created_at),
        expires_at: toISO(updatedEvent.expires_at),
        last_interaction_at: updatedEvent.last_interaction_at ? toISO(updatedEvent.last_interaction_at) : null,
      },
    });
  } catch (err) {
    console.error(`[events] choose error:`, err.message);
    res.status(500).json({ error: 'internal_error', message: err.message });
  }
});

// POST /api/events/:id/dismiss — 取消事件（不互动直接关闭）
router.post('/:id/dismiss', async (req, res) => {
  const db = getDb();

  // 镇民奇遇分支：移入 town_npc_event_history，不生成结局
  const townNpcId = parseTownNpcEventId(req.params.id);
  if (townNpcId) {
    const npcEvent = db.prepare(`SELECT * FROM town_npc_events WHERE id = ?`).get(townNpcId);
    if (!npcEvent) return res.status(404).json({ error: 'event_not_found' });
    db.prepare(`
      INSERT INTO town_npc_event_history (id, npc_id, event_type_key, title, description, final_image, summary, conclusion,
        choice_history, total_branches, engaged, outcome, world_id, world_epoch, location_key, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, NULL, ?, ?, ?, 'cancelled', ?, ?, ?, ?)
    `).run(
      npcEvent.id, npcEvent.npc_id, npcEvent.event_type_key,
      npcEvent.title, npcEvent.description, npcEvent.image,
      npcEvent.summary || npcEvent.description,
      npcEvent.choice_history, npcEvent.current_branch || 0,
      npcEvent.engaged, npcEvent.world_id, npcEvent.world_epoch, npcEvent.location_key, npcEvent.created_at,
    );
    db.prepare(`DELETE FROM town_npc_events WHERE id = ?`).run(townNpcId);
    broadcastEventExpired({
      event_id: req.params.id,
      npc_event: true,
      character_id: null,
      event_title: npcEvent.title,
      outcome: 'cancelled',
    });
    return res.json({ ok: true });
  }

  const event = db.prepare(`SELECT * FROM character_events WHERE id = ?`).get(req.params.id);

  if (!event) {
    return res.status(404).json({ error: 'event_not_found' });
  }

  // 移到 history（不生成结局，不存记忆；保留原始 ID）
  db.prepare(`
    INSERT INTO event_history (id, character_id, event_type_key, title, description, final_image, summary, conclusion, choice_history, total_branches, engaged, outcome, referenced_character_ids, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'cancelled', ?, ?)
  `).run(
    event.id,
    event.character_id, event.event_type_key,
    event.title, event.description, event.image,
    event.summary || event.description,
    null,
    event.choice_history, event.current_branch || 0,
    event.engaged,
    event.referenced_character_ids || '[]', event.created_at
  );

  db.prepare(`DELETE FROM character_events WHERE id = ?`).run(event.id);

  broadcastEventExpired({
    character_id: event.character_id,
    event_title: event.title,
    outcome: 'cancelled',
  });

  res.json({ ok: true });
});

// POST /api/events/generate — 手动触发事件生成（调试用，必须在 /:id/* 之前避免被 id 参数捕获）
router.post('/generate', async (req, res) => {
  if (!config.features.events) {
    return res.status(503).json({ error: 'events_disabled' });
  }

  const db = getDb();
  const { characterId, eventTypeKey, customPrompt } = req.body;

  let character;
  if (characterId) {
    character = db.prepare(`SELECT * FROM characters WHERE id = ?`).get(characterId);
  } else {
    // 随机选一个符合条件的角色
    const candidates = db.prepare(`
      SELECT * FROM characters
      WHERE events_disabled = 0
        AND id NOT IN (SELECT character_id FROM character_events WHERE status IN ('pending','open','engaged'))
      ORDER BY RANDOM() LIMIT 1
    `).all();

    if (candidates.length === 0) {
      return res.status(404).json({ error: 'no_available_characters' });
    }
    character = candidates[0];
  }

  if (!character) {
    return res.status(404).json({ error: 'character_not_found' });
  }

  try {
    const event = await generateEvent(character, { eventTypeKey, customPrompt, manual: true, withUser: req.body.withUser === true });
    res.json({
      ...event,
      choice_history: JSON.parse(event.choice_history || '[]'),
      created_at: toISO(event.created_at),
      expires_at: toISO(event.expires_at),
    });
  } catch (err) {
    if (err.message === 'ALREADY_ACTIVE_EVENT') {
      const active = db.prepare(
        `SELECT title, expires_at FROM character_events WHERE character_id = ? AND status IN ('pending','open','engaged') LIMIT 1`
      ).get(character.id);
      const title = active?.title || '未命名事件';
      const remaining = active?.expires_at
        ? Math.max(0, Math.round((new Date(active.expires_at).getTime() - Date.now()) / 60000))
        : 0;
      const remainingText = remaining > 0 ? `剩余 ${remaining} 分钟` : '即将过期';
      const msg = `${character.display_name} 当前还有未结束的奇遇「${title}」，${remainingText}。请先完成或取消后再试。`;
      return res.status(409).json({ error: 'already_active_event', message: msg });
    }
    console.error(`[events] generate error:`, err.message);
    res.status(500).json({ error: 'internal_error', message: err.message });
  }
});

// DELETE /api/events/:id — 删除事件（活跃或历史均可）
router.delete('/:id', (req, res) => {
  const db = getDb();
  // 镇民奇遇分支：两张表都尝试删除
  const townNpcId = parseTownNpcEventId(req.params.id);
  if (townNpcId) {
    const ne = db.prepare(`DELETE FROM town_npc_events WHERE id = ?`).run(townNpcId);
    const nh = db.prepare(`DELETE FROM town_npc_event_history WHERE id = ?`).run(townNpcId);
    if (ne.changes === 0 && nh.changes === 0) {
      return res.status(404).json({ error: 'event_not_found' });
    }
    return res.json({ ok: true });
  }
  // 尝试从活跃表删除
  const ce = db.prepare(`DELETE FROM character_events WHERE id = ?`).run(req.params.id);
  // 尝试从历史表删除
  const eh = db.prepare(`DELETE FROM event_history WHERE id = ?`).run(req.params.id);
  if (ce.changes === 0 && eh.changes === 0) {
    return res.status(404).json({ error: 'event_not_found' });
  }
  res.json({ ok: true });
});

// POST /api/events/:id/undo — 撤回上一次分支选择，回到上一步
router.post('/:id/undo', (req, res) => {
  const db = getDb();

  // 镇民奇遇分支：与角色事件同一套撤回口径
  const townNpcId = parseTownNpcEventId(req.params.id);
  if (townNpcId) {
    const npcEvent = db.prepare(`SELECT * FROM town_npc_events WHERE id = ?`).get(townNpcId);
    if (!npcEvent) return res.status(404).json({ error: 'event_not_found' });
    if (npcEvent.status !== 'open' && npcEvent.status !== 'engaged') {
      return res.status(400).json({ error: 'event_not_active' });
    }
    if (npcEvent.processing === 1) {
      return res.status(409).json({ error: 'event_processing', message: '事件正在推进中，请等待完成后再撤回' });
    }
    const choiceHistory = JSON.parse(npcEvent.choice_history || '[]');
    if (choiceHistory.length <= 1) {
      return res.status(400).json({ error: 'cannot_undo', message: '已经是初始状态，无法继续撤回' });
    }
    const popped = choiceHistory.pop();
    const newLast = choiceHistory[choiceHistory.length - 1];
    db.prepare(`
      UPDATE town_npc_events SET
        description = ?, image = ?, prompt = ?,
        choice_a = ?, choice_b = ?, choice_c_label = ?,
        current_branch = ?, choice_history = ?,
        processing = 0, last_interaction_at = datetime('now')
      WHERE id = ?
    `).run(
      newLast.summary || npcEvent.description, newLast.image || null, popped.prev_prompt || npcEvent.prompt || '',
      popped.prev_choice_a || npcEvent.choice_a, popped.prev_choice_b || npcEvent.choice_b,
      popped.prev_choice_c_label || npcEvent.choice_c_label || '自由行动',
      Math.max(0, npcEvent.current_branch - 1), JSON.stringify(choiceHistory),
      townNpcId,
    );
    const updatedEvent = db.prepare(`SELECT * FROM town_npc_events WHERE id = ?`).get(townNpcId);
    broadcastEventUpdate(townNpcEventDto(updatedEvent));
    return res.json({ event: townNpcEventDto(updatedEvent) });
  }

  const event = db.prepare(`SELECT * FROM character_events WHERE id = ?`).get(req.params.id);

  if (!event) {
    return res.status(404).json({ error: 'event_not_found' });
  }

  if (event.status !== 'open' && event.status !== 'engaged') {
    return res.status(400).json({ error: 'event_not_active' });
  }

  if (event.processing === 1) {
    return res.status(409).json({ error: 'event_processing', message: '事件正在推进中，请等待完成后再撤回' });
  }

  const choiceHistory = JSON.parse(event.choice_history || '[]');

  if (choiceHistory.length <= 1) {
    return res.status(400).json({ error: 'cannot_undo', message: '已经是初始状态，无法继续撤回' });
  }

  // 弹出最后一步
  const popped = choiceHistory.pop();
  const newLast = choiceHistory[choiceHistory.length - 1];

  // 恢复上一步的状态
  const restoredDescription = newLast.summary || event.description;
  const restoredImage = newLast.image || null;
  // 从被弹出的步骤中恢复上一步的选项（兼容旧数据：如果 prev_choice_a 不存在则保持当前选项）
  const restoredChoiceA = popped.prev_choice_a || event.choice_a;
  const restoredChoiceB = popped.prev_choice_b || event.choice_b;
  const restoredChoiceCLabel = popped.prev_choice_c_label || event.choice_c_label || '自由行动';
  const restoredPrompt = popped.prev_prompt || event.prompt || '';
  const restoredBranch = Math.max(0, event.current_branch - 1);

  db.prepare(`
    UPDATE character_events SET
      description = ?, image = ?, prompt = ?,
      choice_a = ?, choice_b = ?, choice_c_label = ?,
      current_branch = ?, choice_history = ?,
      emphasis_delivered = 0, processing = 0, last_interaction_at = datetime('now')
    WHERE id = ?
  `).run(
    restoredDescription, restoredImage, restoredPrompt,
    restoredChoiceA, restoredChoiceB, restoredChoiceCLabel,
    restoredBranch, JSON.stringify(choiceHistory),
    event.id
  );

  const updatedEvent = db.prepare(`SELECT * FROM character_events WHERE id = ?`).get(event.id);
  const character = db.prepare(`SELECT * FROM characters WHERE id = ?`).get(event.character_id);

  // SSE 广播
  broadcastEventUpdate({
    id: updatedEvent.id,
    character_id: updatedEvent.character_id,
    display_name: character?.display_name || '',
    avatar_path: character?.avatar_path || null,
    title: updatedEvent.title,
    description: updatedEvent.description,
    image: updatedEvent.image,
    choice_a: updatedEvent.choice_a,
    choice_b: updatedEvent.choice_b,
    choice_c_label: updatedEvent.choice_c_label,
    current_branch: updatedEvent.current_branch,
    choice_history: JSON.parse(updatedEvent.choice_history || '[]'),
    expires_at: toISO(updatedEvent.expires_at),
    created_at: toISO(updatedEvent.created_at),
  });

  res.json({
    event: {
      ...updatedEvent,
      display_name: character?.display_name || '',
      avatar_path: character?.avatar_path || null,
      choice_history: JSON.parse(updatedEvent.choice_history || '[]'),
      created_at: toISO(updatedEvent.created_at),
      expires_at: toISO(updatedEvent.expires_at),
      last_interaction_at: updatedEvent.last_interaction_at ? toISO(updatedEvent.last_interaction_at) : null,
    },
  });
});

// POST /api/events/:id/conclude — 前端倒计时归零时主动触发结局生成（必须在 /generate 之后避免 id 捕获 "generate"）
router.post('/:id/conclude', async (req, res) => {
  const db = getDb();

  // 镇民奇遇分支
  const townNpcId = parseTownNpcEventId(req.params.id);
  if (townNpcId) {
    const npcEvent = db.prepare(`SELECT * FROM town_npc_events WHERE id = ?`).get(townNpcId);
    if (!npcEvent) return res.status(404).json({ error: 'event_not_found' });
    const npc = db.prepare(`SELECT * FROM town_npcs WHERE id = ?`).get(npcEvent.npc_id);
    if (!npc) return res.status(404).json({ error: 'npc_not_found' });
    try {
      if (npcEvent.processing || Date.parse(npcEvent.expires_at + 'Z') > Date.now()) {
        return res.status(409).json({ error: '奇遇仍在进行中' });
      }
      expireTownNpcEvent(npc, npcEvent, npcEvent.engaged ? 'completed' : 'expired');
      return res.json({ ok: true });
    } catch (err) {
      console.error(`[events] town npc conclude error:`, err.message);
      return res.status(500).json({ error: 'internal_error', message: err.message });
    }
  }

  const event = db.prepare(`SELECT * FROM character_events WHERE id = ?`).get(req.params.id);

  if (!event) {
    return res.status(404).json({ error: 'event_not_found' });
  }

  const character = db.prepare(`SELECT * FROM characters WHERE id = ?`).get(event.character_id);
  if (!character) {
    return res.status(404).json({ error: 'character_not_found' });
  }

  try {
    const outcome = event.engaged ? 'completed' : 'expired';
    if (townStoryOrigins(db, event.id).has(event.id)) {
      if (event.processing || Date.parse(event.expires_at + 'Z') > Date.now()) {
        return res.status(409).json({ error: '奇遇仍在进行中' });
      }
      expireTownCharacterEvent(character, event, outcome);
    } else {
      await concludeEvent(character, event, outcome);
    }
    res.json({ ok: true });
  } catch (err) {
    console.error(`[events] conclude error:`, err.message);
    res.status(500).json({ error: 'internal_error', message: err.message });
  }
});

export { router as default };

// 不重新导出 generateEvent，scheduler 直接从 eventGenerator.js 导入
