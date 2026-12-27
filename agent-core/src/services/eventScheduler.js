/**
 * 奇遇事件调度器
 *
 * 两条独立的定时线：
 *   1. 半程通知 — 每 3 分钟检查一次（独立于事件生成周期，确保短时效事件也能触发）
 *   2. 事件生成 — 每 30 分钟扫描一次（freq=1 时），到期检查 + 新事件生成
 * - 到期检查：expires_at <= now → concludeEvent()
 * - 半程通知：已过半且未互动 → 生成主动消息紧急联络
 * - 新事件生成：随机选角色 + 随机选事件类型 → generateEvent()
 * - 事件结束后 4-12h 冷却
 * - processing 锁防并发
 */

import { expireInvitations } from './town/townInvitationStore.js';
import { getDb, getSystemRulesWithWorld } from '../db/index.js';
import { townStoryOrigins } from './town/townInteractionRuntime.js';
import { generateEvent, concludeEvent, expireTownCharacterEvent, getUrgencyLevel } from './eventGenerator.js';
import { expireTownNpcEvent } from './town/townNpcEventGenerator.js';
import { broadcastEventUrgency } from './eventNotificationBus.js';
import { queueProactiveGuesses } from './privateChatGuesses.js';
import { recordUnreadPrivateReply } from './privateChatState.js';
import { broadcastProactiveMessage } from './notificationBus.js';
import { config } from '../config.js';
import { splitText } from '../utils/sentenceSplitter.js';
import { getCoreDialogueRules } from '../builtinRules.js';

const BASE_INTERVAL_MIN = 30; // 基准间隔 30 分钟（freq=1）
const HALF_TIME_CHECK_MS = 3 * 60 * 1000; // 半程通知独立检查间隔 3 分钟

function getCheckIntervalMs() {
  const freq = config.features.eventFreq ?? 1;
  if (freq <= 0) return Infinity; // 禁用
  // freq=1 → 30min, freq=0.5 → 60min, freq=0.1 → 300min (5h)
  const intervalMin = Math.round(BASE_INTERVAL_MIN / freq);
  return intervalMin * 60 * 1000;
}

let startupTimer = null; // 启动延迟计时器（30s 后首次 tick），需追踪以便 stop 时清理
let timer = null;
let halfTimeTimer = null; // 半程通知独立定时器（高频，解耦于事件生成周期）
let processing = false;
let halfTimeProcessing = false; // 半程通知并发锁（防 LLM 调用未完成时下一次 setInterval 触发）
const EXPIRY_CHECK_MS = 3 * 60 * 1000; // 到期结案独立检查间隔 3 分钟（与 eventFreq 无关）
let expiryTimer = null;
let expiryStartupTimer = null;
let expiryProcessing = false;

function toSQLiteDate(iso) {
  if (!iso) return iso;
  return iso.replace('T', ' ').replace(/\.\d+Z$/, '').replace(/Z$/, '');
}

/**
 * 到期结案：角色奇遇 + 镇民奇遇。
 *
 * 必须与「自动生成」的 eventFreq 周期解耦：freq 调低时生成周期会拉到几小时
 * （freq=0.1  5 小时），若沿用同一个定时器，过期事件会长时间挂在界面上，
 * 还会因为唯一索引占位而挡住新的奇遇。
 */
async function expireDueEvents() {
  if (expiryProcessing) return;
  if (!config.features.events) return;
  expiryProcessing = true;
  const db = getDb();
  try {
  // ── 1. 到期检查 ──
  const expiredEvents = db.prepare(`
    SELECT ce.*, c.display_name, c.base_prompt
    FROM character_events ce
    JOIN characters c ON c.id = ce.character_id
    WHERE ce.expires_at <= datetime('now') AND ce.processing = 0
      AND ce.status IN ('open','engaged')
  `).all();

  for (const event of expiredEvents) {
    console.log(`[eventScheduler] Event expired: "${event.title}" for ${event.display_name} (engaged=${event.engaged})`);
    try {
      const character = { id: event.character_id, display_name: event.display_name, base_prompt: event.base_prompt };
      const outcome = event.engaged ? 'completed' : 'expired';
      if (townStoryOrigins(db, event.id).has(event.id)) expireTownCharacterEvent(character, event, outcome);
      else await concludeEvent(character, event, outcome);
  } catch (err) {
    console.error(`[eventScheduler] Conclude error for ${event.display_name}:`, err.message);
  }
}

// ── 1.5 镇民奇遇到期检查（与角色事件同一套结算口径，无记忆写入） ──
// 不论页面是否可见，到期仅用已有事实归档。
expireInvitations(db);
const expiredNpcEvents = db.prepare(`
  SELECT e.*, n.display_name
  FROM town_npc_events e
  JOIN town_npcs n ON n.id = e.npc_id
  WHERE e.expires_at <= datetime('now')
    AND e.status IN ('open','engaged')
    AND e.processing = 0
`).all();
for (const event of expiredNpcEvents) {
  console.log(`[eventScheduler] Town npc event expired: "${event.title}" for ${event.display_name} (engaged=${event.engaged})`);
  try {
    const npc = db.prepare('SELECT * FROM town_npcs WHERE id = ?').get(event.npc_id);
    if (!npc) continue;
    const outcome = event.engaged ? 'completed' : 'expired';
    expireTownNpcEvent(npc, event, outcome);
  } catch (err) {
    console.error(`[eventScheduler] Town npc conclude error for ${event.display_name}:`, err.message);
  }
}
  } catch (err) {
    console.error('[eventScheduler] expiry tick error:', err.message);
  } finally {
    expiryProcessing = false;
  }
}

async function tick(opts = {}) {
  if (processing) {
    console.log('[eventScheduler] Previous event still generating, skip this tick');
    return;
  }

  // 功能开关
  if (!config.features.events) return;

  // 频率控制：eventFreq=0 时关闭自动触发
  const freq = config.features.eventFreq ?? 1;
  if (freq <= 0) {
    console.log('[eventScheduler] eventFreq=0, auto-generation disabled. Skipping tick.');
    return;
  }

  processing = true;
  const db = getDb();
  try {
    // 1. 到期结案（主 tick 兜底；时效由独立短周期定时器保证）
    await expireDueEvents();

    // ── 3. 新事件生成 ──
    // 开发环境：启动首检只做到期结案/僵尸清理，不自动生成新事件（避免每次重启都触发奇遇）
    if (opts.skipGeneration) {
      console.log('[eventScheduler] 因果之轮，且慢。吾尚未准许你转动！（开发模式首轮检查跳过自动生成奇遇）');
      return;
    }
    // 全局上限：活跃事件最多 4 个（用户强制触发不受此限，走路由直接调用 generateEvent）
    const activeCount = db.prepare(
      `SELECT COUNT(*) AS count FROM character_events WHERE status IN ('pending','open','engaged')`
    ).get();
    if (activeCount.count >= 4) {
      console.log(`[eventScheduler] Active event count is ${activeCount.count}, max 4 reached. Skipping auto-generation.`);
      return;
    }

    // 检查是否有角色符合条件：无活跃事件 + events_disabled=0 + 非归档 + 冷却已过
    const candidate = db.prepare(`
      SELECT c.* FROM characters c
      WHERE c.events_disabled = 0
        AND (c.is_sleeping IS NULL OR c.is_sleeping = 0)
        AND NOT EXISTS (
          SELECT 1 FROM town_actors a JOIN town_life_invitations i ON i.actor_id=a.actor_id
          JOIN town_world_state w ON w.world_id=i.world_id AND w.epoch=i.world_epoch
          WHERE a.character_id=c.id AND a.merged_into IS NULL AND i.status IN ('open','agreed') AND i.expires_at>?
        )
        AND (c.temporary_wake_until IS NULL OR c.temporary_wake_until <= datetime('now'))
        AND c.id NOT IN (
          SELECT character_id FROM character_events WHERE status IN ('pending','open','engaged')
        )
        AND (
          -- 冷却检查：最后一个 event_history 记录的 ended_at 距现在超过冷却期
          NOT EXISTS (
            SELECT 1 FROM event_history eh
            WHERE eh.character_id = c.id
              AND eh.ended_at > datetime('now', '-4 hours')
          )
          OR
          -- 如果最近事件在 4-12h 之间，用随机判断
          (
            SELECT COUNT(*) FROM event_history eh
            WHERE eh.character_id = c.id
              AND eh.ended_at > datetime('now', '-12 hours')
          ) = 0
        )
      ORDER BY RANDOM() LIMIT 1
    `).get(Date.now());

    if (!candidate) {
      // 没有可用角色
      const nextUp = db.prepare(`
        SELECT c.display_name, MIN(eh.ended_at) AS last_event
        FROM characters c
        LEFT JOIN event_history eh ON eh.character_id = c.id
        WHERE c.events_disabled = 0
        GROUP BY c.id
        HAVING last_event IS NOT NULL
        ORDER BY last_event ASC LIMIT 1
      `).get();
      if (nextUp) {
        console.log(`[eventScheduler] No available characters. Earliest cooldown ends: ${nextUp.display_name} (last event: ${nextUp.last_event})`);
      } else {
        console.log('[eventScheduler] No event history yet, but all characters have active events or are disabled');
      }
      return;
    }

    console.log(`[eventScheduler] Generating event for ${candidate.display_name}...`);

    try {
      await generateEvent(candidate);
      console.log(`[eventScheduler] Done: ${candidate.display_name}`);
    } catch (err) {
      console.error(`[eventScheduler] Failed for ${candidate.display_name}:`, err.message);
      if (err.message === 'ALREADY_ACTIVE_EVENT') {
        // 已有活跃事件，跳过（可能被并发触发）
        console.log(`[eventScheduler] ${candidate.display_name} already has active event, skip`);
      }
    }
  } catch (err) {
    console.error('[eventScheduler] tick error:', err.message);
  } finally {
    processing = false;
  }
}

/**
 * 半程通知独立检查（高频：每 3 分钟）
 *
 * 与 tick() 解耦的原因：
 * tick() 按 eventFreq 控制间隔（30min@freq=1），而大量事件类型时长仅 15-30 分钟。
 * 若半程检查与 tick() 绑定，短时效事件的半程点会落在两次 tick 之间，
 * 等到下次 tick 时事件已过期 → 步骤 1 先执行 conclude 移除事件 → 步骤 2 永远看不到。
 *
 * 此函数独立运行，轻量 SQL 查询，不受 eventFreq 影响。
 */
async function checkHalfTimeNotifications() {
  // 功能开关
  if (!config.features.events) return;

  // 并发锁：上一次 LLM 调用尚未完成时跳过本次（setInterval 不等待 async）
  if (halfTimeProcessing) return;
  halfTimeProcessing = true;

  const db = getDb();
  try {
    // 对于 status='open' 且 half_time_notified=0 的事件，检查是否已经过半
    const halfTimeEvents = db.prepare(`
      SELECT ce.*, c.name AS character_name, c.display_name, c.base_prompt, c.short_prompt, c.avatar_path
      FROM character_events ce
      JOIN characters c ON c.id = ce.character_id
      WHERE ce.status = 'open'
        AND c.events_disabled = 0
        AND ce.half_time_notified = 0
        AND ce.engaged = 0
        AND datetime(ce.created_at, '+' || ((julianday(ce.expires_at) - julianday(ce.created_at)) * 24 * 60 / 2) || ' minutes') <= datetime('now')
    `).all();

    for (const event of halfTimeEvents) {
      if (townStoryOrigins(db, event.id).has(event.id)) continue;
      try {
        // 根据 urgency 生成不同语气的主动消息
        const isUrgent = event.event_type_key ? getUrgencyLevel(event.event_type_key) : 1;
        const userName = config.user?.nickname || '用户';
        const urgencyNote = isUrgent >= 2
          ? `语气要紧急、需要帮助——像在求助或呼救，推动${userName}尽快回应`
          : `语气轻松自然——像在分享正在发生的事，随手告诉${userName}`;

        const eventRules = getCoreDialogueRules({ userName });
        const greetingPrompt = `你正在经历一场奇遇事件，现在时间已经过半，但${userName}还没有注意到这件事。

奇遇标题：${event.title}
当前场景：${event.description}
${urgencyNote}

请以${event.display_name}的身份，用第一人称给${userName}发一条主动消息（15-50字），根据事情的紧急程度自然表达——紧急事件呼救求援，日常事件随手分享。

格式要求：
${eventRules}`;

        // 构建用户信息 system 消息
        const userInfoParts = [`对方是${userName}`];
        if (config.user?.gender) userInfoParts.push(config.user.gender);
        if (config.user?.appearance) userInfoParts.push(config.user.appearance);
        if (config.user?.persona) userInfoParts.push(config.user.persona);
        const userRel = db.prepare(
          `SELECT relationship_text, is_oath FROM user_relationships WHERE character_id = ?`
        ).get(event.character_id);
        if (userRel?.relationship_text) userInfoParts.push(`你对于${userName}而言的身份是${userRel.relationship_text}`);
        if (userRel?.is_oath) userInfoParts.push(`并且你和${userName}之间有一个重要的约定——${userName}曾送过你一枚戒指，这代表了独一无二的羁绊和承诺`);
        const userInfoMsg = `你正在和${userName}聊天，以下是${userName}的相关信息：\n${userInfoParts.filter(Boolean).join('，')}`;

        // 生成主动消息内容
        const { chatWithPreset } = await import('./presets/narrative.js');
        const jailbreak = getSystemRulesWithWorld({ roleplay: true });
        const greeting = await chatWithPreset([
          { role: 'system', content: jailbreak },
          { role: 'system', content: event.base_prompt },
          { role: 'system', content: userInfoMsg },
          { role: 'user', content: greetingPrompt },
        ], { temperature: 0.7, featureId: 'events.contact', modContext: { characterId: event.character_id }, label: '奇遇紧急联络' });

        // 写入消息（分句）
        const conversationId = `char_${event.character_id}`;
        const segments = splitText(greeting);
        const delivery = db.transaction(() => {
          const claimed = db.prepare(`UPDATE character_events SET half_time_notified=1 WHERE id=?
            AND half_time_notified=0 AND status='open' AND engaged=0 AND datetime(expires_at)>datetime('now')
            AND EXISTS (SELECT 1 FROM characters WHERE id=? AND events_disabled=0)`).run(event.id, event.character_id);
          if (!claimed.changes) return null;
          const rawId = db.prepare(`INSERT INTO raw_messages (conversation_id,role,content) VALUES (?,'assistant',?)`)
            .run(conversationId, greeting).lastInsertRowid;
          const insert = db.prepare(`INSERT INTO messages (conversation_id,raw_id,role,content,seq,is_proactive,event_id)
            VALUES (?,?,'assistant',?,?,1,?)`);
          const msgIds = (segments.length ? segments : [greeting]).map((text, seq) =>
            insert.run(conversationId, rawId, text, seq, event.id).lastInsertRowid);
          const cardSnapshot = JSON.stringify({
            title: event.title, description: event.description, image: event.image || null, expires_at: event.expires_at,
          });
          const cardMsgId = insert.run(conversationId, rawId, cardSnapshot, msgIds.length, event.id).lastInsertRowid;
          recordUnreadPrivateReply(db, event.character_id, rawId);
          return { rawId, msgIds, cardMsgId };
        })();
        if (!delivery) continue;
        const { rawId, msgIds, cardMsgId } = delivery;

        // SSE 广播
        broadcastProactiveMessage({
          character_id: event.character_id,
          display_name: event.display_name,
          avatar_path: event.avatar_path || null,
          content: greeting,
          segments,
          msg_ids: msgIds,
          msg_id: msgIds[0],
          raw_id: rawId,
          images: null,
          created_at: new Date().toISOString(),
          card_msg_id: cardMsgId,
          event_id: event.id,
          event_title: event.title,
          event_description: event.description,
          event_image: event.image || null,
          event_expires_at: event.expires_at,
        });

        broadcastEventUrgency({
          character_id: event.character_id,
          character_name: event.display_name,
          event_id: event.id,
          event_title: event.title,
          event_description: event.description,
          expires_at: event.expires_at,
        });

        queueProactiveGuesses({
          id: event.character_id, name: event.character_name, display_name: event.display_name,
          base_prompt: event.base_prompt, short_prompt: event.short_prompt,
        }, rawId);
      } catch (err) {
        console.error(`[eventScheduler] Half-time notification error:`, err.message);
      }
    }
  } catch (err) {
    console.error('[eventScheduler] checkHalfTime error:', err.message);
  } finally {
    halfTimeProcessing = false;
  }
}

/**
 * 启动时清理僵尸 pending 事件（>10 分钟未完成）
 */
function cleanupStuckEvents() {
  const db = getDb();
  try {
    const stuck = db.prepare(`
      DELETE FROM character_events
      WHERE status = 'pending'
        AND created_at < datetime('now', '-10 minutes')
    `).run();
    if (stuck.changes > 0) {
      console.log(`[eventScheduler] Cleaned up ${stuck.changes} stuck pending event(s)`);
    }

    // 清理卡住的 processing 标记（>5 分钟未完成）
    const stuckProc = db.prepare(`
      UPDATE character_events SET processing = 0
      WHERE processing = 1
        AND last_interaction_at < datetime('now', '-5 minutes')
    `).run();
    if (stuckProc.changes > 0) {
      console.log(`[eventScheduler] Reset ${stuckProc.changes} stuck processing flag(s)`);
    }

    // 镇民奇遇：没有 pending 状态，只清理卡住的 processing 标记。
    // 新事件的 last_interaction_at 为 NULL，用 created_at 兜底，避免首幕生成中断后永远 409。
    const stuckNpcProc = db.prepare(`
      UPDATE town_npc_events SET processing = 0
      WHERE processing = 1
        AND COALESCE(last_interaction_at, created_at) < datetime('now', '-5 minutes')
    `).run();
    if (stuckNpcProc.changes > 0) {
      console.log(`[eventScheduler] Reset ${stuckNpcProc.changes} stuck town npc processing flag(s)`);
    }

    // 小镇互动邀请：崩溃残留的 generating 请求统一放回 offered，与面板打开时的 20 分钟自愈同口径
    const stuckOffers = db.prepare(`
      UPDATE town_interaction_offers SET status = 'offered'
      WHERE status = 'generating' AND updated_at < ?
    `).run(Date.now() - 20 * 60000);
    if (stuckOffers.changes > 0) {
      console.log(`[eventScheduler] Released ${stuckOffers.changes} stuck story offer(s)`);
    }
  } catch (err) {
    console.error('[eventScheduler] cleanup error:', err.message);
  }
}

export function startEventScheduler() {
  // 幂等：重复调用不再叠加定时器（restart 走 stop  start）。
  if (timer || startupTimer || halfTimeTimer || expiryTimer) {
    console.log('[eventScheduler] already running, start skipped');
    return;
  }
  const intervalMs = getCheckIntervalMs();
  // 到期结案独立定时器：固定 3 分钟一跑，与 eventFreq 无关；关闭自动生成（eventFreq=0）时也必须跑，
  // 否则过期事件会一直挂在界面上，还会因为唯一索引占位挡住新的奇遇。
  if (!expiryTimer) expiryTimer = setInterval(() => { expireDueEvents().catch(() => {}); }, EXPIRY_CHECK_MS);
  if (!expiryStartupTimer) expiryStartupTimer = setTimeout(() => { expiryStartupTimer = null; expireDueEvents().catch(() => {}); }, 15_000);
  if (intervalMs === Infinity) {
    console.log('[eventScheduler] 奇遇生成已封印（eventFreq=0），到期检查继续运行');
    // 即使关闭自动生成，启动清理也要执行：崩溃残留的 processing 锁和 generating 请求靠它解锁
    cleanupStuckEvents();
    return;
  }
  console.log(`[eventScheduler] 因果之轮，折断你那既定的轨迹！奇遇生成间隔 ${(intervalMs / 60000).toFixed(1)} 分钟，半程检查每 3 分钟，频率 ${config.features.eventFreq ?? 1}`);

  // 启动时立即清理僵尸事件
  cleanupStuckEvents();

  // 启动后先等 30 秒再首次检查（追踪 timeout ID 防止 restart 时泄漏旧回调）
  // 开发环境：首检跳过新事件生成，仅保留到期结案/僵尸清理
  startupTimer = setTimeout(() => {
    startupTimer = null;
    tick({ skipGeneration: config.isDev });
    timer = setInterval(tick, intervalMs);
  }, 30_000);

  // 半程通知独立定时器：高频检查，与事件生成周期解耦
  // 确保短时效事件（15-30min）也能在过期前触发半程通知
  halfTimeTimer = setInterval(checkHalfTimeNotifications, HALF_TIME_CHECK_MS);
}

export function stopEventScheduler() {
  if (startupTimer) {
    clearTimeout(startupTimer);
    startupTimer = null;
    console.log('[eventScheduler] Stopped (startup timer)');
  }
  if (timer) {
    clearInterval(timer);
    timer = null;
    console.log('[eventScheduler] Stopped (generation timer)');
  }
  if (halfTimeTimer) {
    clearInterval(halfTimeTimer);
    halfTimeTimer = null;
    console.log('[eventScheduler] Stopped (half-time timer)');
  }
  if (expiryTimer) {
    clearInterval(expiryTimer);
    expiryTimer = null;
    console.log('[eventScheduler] Stopped (expiry timer)');
  }
  if (expiryStartupTimer) {
    clearTimeout(expiryStartupTimer);
    expiryStartupTimer = null;
  }
}

/** 重启调度器（频率变更后调用，使用新的间隔） */
export function restartEventScheduler() {
  stopEventScheduler();
  startEventScheduler();
}
