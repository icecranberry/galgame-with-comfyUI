/**
 * 多地图模拟与相遇完全本地运行。玩家固定为 me，居民使用 npc:{id} 或 char:{id}。
 * 显式发起的创作与对话受 townAIService 约束，模拟时钟不发起模型请求。
 */
import { playerRouteStart, applyPlayerRoute } from './playerMovement.js';
import { advanceAgentPosition } from './agentMovement.js';
import { carryTownResident, isTownCarried } from './townCarry.js';
import { createTownActorRegistry } from './townActorRegistry.js';
import { reconcileTownResponsibilities } from './townResponsibilityRuntime.js';
import { townCapabilities, defaultTownCapabilities, parseCharacterCapabilities, readCharacterCapabilities, setCharacterCapabilities } from './townCapabilities.js';
import { createTownActionRunner } from './townActionRunner.js';
import { findRoutineSlot } from './routineSchedule.js';
import { createTownClock } from './townClock.js';
import { createTownSimulation } from './townSimulation.js';
import { createEconomyService } from './economyService.js';
import { maintainTownLife, getTownLifeRuntime } from './townEconomyRuntime.js';
import { createTownEventService } from './townEventService.js';
import { TOWN_EXPERIENCE_CONSUMER } from './townExperienceService.js';
import { settleEncounterOutcome, templateEncounterSummary, encounterScanRandom, pairEncounterFactor } from './townEncounterOutcome.js';
import { createTownNeedsService, describeTownMood } from './townNeedsService.js';
import { createTownRelationshipService, relationshipEncounterFactor } from './townRelationshipService.js';
import { createTownBusinessService } from './townBusinessService.js';
import { createTownGoalService } from './townGoalService.js';
import { createTownDirectorService } from './townDirectorService.js';
import { pickIdleLifeAction } from './townDecisionService.js';
import { listLifeVenues } from './townAffordanceService.js';
import { getMapBehavior } from './townBehaviorPlan.js';
import { EVERYDAY_ACTIONS, activePeriods, placeMotive } from './townBehaviorRules.js';
import { activityRestriction } from './townWorldRules.js';
import { createTownLocalLife } from './townLocalLife.js';
import { townAIUsage } from './townAIService.js';
import { getDb } from '../../db/index.js';
import { config } from '../../config.js';
import { getCurrentActivity, isSleeping } from '../scheduleManager.js';
import { getTimeLight, getSeason } from '../timeLight.js';
import { createTownWeatherFacts } from './townWeatherFacts.js';
import { getWeatherSourceKey } from '../weatherSource.js';
import { createTownWeatherShelter, isIdleScheduleActivity } from './townWeatherShelter.js';
import { getMapRow, listMaps, buildWalkGridFromLayers } from './townMapService.js';
import { getTownGenerationSettings, mergeTownGenerationSettings } from './townGenerationConfig.js';
import { buildLocationMatcher } from './townLocationMatch.js';
import { findPath, isWalkable, pickStandingCell } from './townPathfinding.js';
import { listAssets, createAsset, regenerateAsset, getAssetsByKey, deleteAsset, captureTownAssetWorld, registerAssetFromUrl, SPRITE_DIRECTIONS } from './townAssetService.js';
import { generateSpritePrompt } from './townPromptBuilder.js';
import { buildCharacterAppearanceSection, buildCharacterPersona } from '../characterPersona.js';
import { createTownAppearanceSignature, townAssetAppearanceStatus } from './townAppearanceSignature.js';
import {
  broadcastTownMove, broadcastTownBubble,
  broadcastTownEncounterStart, broadcastTownEncounterEnd, broadcastTownPing,
  broadcastTownStateUpdated, broadcastTownPlayerMapChanged,
  setTownBusScope, setTownBusMapScope, onTownAssetsUpdated,
} from './townBus.js';

/**
 * 世界级共享状态：与具体地图无关，多图并存时也只有一份。
 * - 玩家整局只有一个身份，`playerMapId` 是聚焦口径的权威来源
 */
const shared = {
  world: null,
  actors: new Map(),   // agentKey -> actor（身份注册表视图，全世界一份）
  running: false,
  timer: null,
  startupTimer: null,
  playerMapId: null,
  player: null,        // { agentKey:'me', displayName, x, y, path, speed, moveStartedAt, sprites }
  playerRevision: 0,   // 场景修订号：出行等关键场景变更时递增，客户端据此丢弃迟到结果

};

/** mapId -> 该地图的运行实例；字段与原单图状态同构 */
const runtimes = new Map();

function createRuntimeState({ mapId = null, map = null, locations = [], matcher = null } = {}) {
  return {
    mapId,
    generation: 0,       // 内存装载代次；异步表达不能回写已卸载的场景
    world: shared.world,
    map,                 // { id, name, cols, rows, tileSize, version, layers, walkGrid, assetsById }
    locations,           // [{ id, key, name, aliases, kind, x, y, radius, ambient }]
    matcher,
    agents: new Map(),   // agentKey -> agent
    meta: new Map(),     // agentKey -> { agentKey, kind, refId, displayName, personaPrompt, avatarPath, sprites }
    behavior: null, localLife: null,
    lifeVenues: [],      // M2：本图生活供给目录 [{key, offers, x, y}]（hydrate 时按显式配置推导）
    relationships: new Set(),   // 'min:max'（有 relationship_text 的角色无向对）
    moods: new Map(),    // charId -> { valence, arousal, dominantEmotion, updatedAt }
    encounters: new Map(), // id -> encounter
    pairCooldown: new Map(),   // 'aKey|bKey' -> 可再次相遇/问候的时间戳
    occupied: new Map(),   // 'x,y' -> agentKey
    player: null,        // 只有玩家所在地图指向 shared.player
    simulation: null,
    simulationActorIds: new Set(),
    lastBubbleBatchAt: 0,
    lastMoodRefreshAt: 0,
    lastEncounterStartAt: 0,
  };
}

/** 未开镇时使用的空实例，保证所有 state.* 读取与旧行为一致 */
const EMPTY_RUNTIME = createRuntimeState();

/**
 * 当前正在处理的运行实例：默认指向聚焦图。
 * 既有逻辑全部通过 `state.` 读写「这一张图」，tick 遍历其他图时用 withRuntime 临时切换。
 */
let state = EMPTY_RUNTIME;

function withRuntime(rt, fn) {
  const previous = state;
  state = rt || EMPTY_RUNTIME;
  setTownBusMapScope(state.mapId);
  try {
    return fn();
  } finally {
    state = previous;
    setTownBusMapScope(previous?.mapId ?? null);
  }
}

/** 玩家所在地图的运行实例 */
function focusedRuntime() {
  return shared.playerMapId == null ? null : runtimes.get(shared.playerMapId) || null;
}

function firstRuntime() {
  for (const rt of runtimes.values()) return rt;
  return null;
}

/** 把 state 复位到聚焦图：所有导出的玩家/管理接口默认作用于玩家所在地图 */
function syncFocusRuntime() {
  state = focusedRuntime() || firstRuntime() || EMPTY_RUNTIME;
  setTownBusMapScope(state.mapId);
}

/** 玩家坐标对象只挂在所在地图的运行实例上，切图时同步引用 */
function syncPlayerRefs() {
  for (const rt of runtimes.values()) rt.player = rt.mapId === shared.playerMapId ? shared.player : null;
}

// ── 身份编码（town_encounters.char_a/char_b 存整数：NPC 取负，角色取正） ──

function encodeAgentId(agentKey) {
  const [kind, id] = String(agentKey).split(':');
  const n = parseInt(id, 10);
  return kind === 'npc' ? -n : n;
}

function decodeAgentId(n) {
  return n < 0 ? `npc:${-n}` : `char:${n}`;
}

// ── 工具 ──

function pairKey(a, b) {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

function chebyshev(a, b) {
  return Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
}

function toEpochSeconds(sqliteDT) {
  if (!sqliteDT) return 0;
  const t = Date.parse(sqliteDT.includes('T') ? sqliteDT : sqliteDT.replace(' ', 'T') + 'Z');
  return Number.isNaN(t) ? 0 : t;
}

function safeParseArray(json) {
  try {
    const arr = JSON.parse(json || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch { return []; }
}

function safeParseObject(json) {
  try {
    const obj = JSON.parse(json || '{}');
    return (obj && typeof obj === 'object' && !Array.isArray(obj)) ? obj : {};
  } catch { return {}; }
}

let weatherWarningAt = null;
let localTimeClock = null;
let localTimeZone = null;
function townLocalTime(now) {
  const timeZone = config.town.timeZone || 'Asia/Shanghai';
  if (!localTimeClock || localTimeZone !== timeZone) {
    localTimeClock = createTownClock({ timeZone });
    localTimeZone = timeZone;
  }
  return localTimeClock.at(now);
}
function readTownWeather(now = Date.now()) {
  const local = townLocalTime(now);
  const hour = Math.floor(local.minuteOfDay / 60);
  // Reuse the pure display vocabulary with town wall-clock fields, not a shifted instant.
  const { timeDesc } = getTimeLight({ getHours: () => hour, getMinutes: () => local.minuteOfDay % 60 });
  const db = getDb();
  let facts;
  try {
    facts = createTownWeatherFacts({ db, clock: { now: () => now },
      enabled: config.features.weather === true,
      expectedSourceKey: getWeatherSourceKey(config.weather.city) }).readCurrent();
  } catch (err) {
    // Optional forecast failure must not abort the town snapshot or simulation tick.
    // Keep schema diagnostics server-side, at most once per minute (also handle clock rollback).
    if (weatherWarningAt === null || now < weatherWarningAt || now - weatherWarningAt >= 60000) {
      weatherWarningAt = now;
      console.warn('[town] weather read failed; forecast unavailable:', err);
    }
    facts = { source: 'forecast', status: 'unknown', precipitation: null, text: '', temperature: null,
      forecastAt: null, fetchedAt: null, validUntil: null, reason: 'READ_FAILED' };
  }
  return { timeDesc, hour, minuteOfDay: local.minuteOfDay, sampledAt: now,
    season: getSeason(Number(local.date.slice(5, 7))), ...facts };
}

function isRaining() {
  const weather = readTownWeather();
  return weather.status === 'known' && weather.precipitation === 'rain';
}

// ── 世界页在线状态 ──
// 前端 TownView 挂载期间定期打点（POST /town/viewer/heartbeat）；超过 TTL 没有心跳
// 即视为无人观看。聚焦图额外展示本地气泡。
const VIEWER_TTL_MS = 45_000;
let lastViewerSeenAt = 0;

export function touchTownViewer() {
  lastViewerSeenAt = Date.now();
}

export function hasTownViewers() {
  return Date.now() - lastViewerSeenAt < VIEWER_TTL_MS;
}

/**
 * 聚焦闸门：玩家在这张图上，而且小镇页面在线（viewer 心跳未过期）。
 */
export function isMapFocused(mapId) {
  return shared.running && mapId != null && shared.playerMapId === mapId && hasTownViewers();
}

// ── 启动 / 状态装载 ──

// 终态动作行保留期：town_actions 是意图日志，取消/完成的动作不参与任何事实结算
// （事实在经历/事件/经济账本侧），只保留短期调试窗口；重启恢复与命令重试的引用
// 都在分钟级，避雨预算按同一天气预报键读取（当天尺度），7 天窗口足够安全。
const TOWN_ACTION_RETENTION_MS = 7 * 86400_000;
const TOWN_ACTION_PURGE_BATCH = 5000;          // 每批删除行数（小事务，防长时间锁写冻住事件循环）
const TOWN_ACTION_PURGE_BUDGET_MS = 3000;      // 单次运行时间预算（批间让路事件循环）
const TOWN_ACTION_PURGE_MAX_ROWS = 400_000;    // 单次运行行数预算（大存量分多个周期排空）
const TOWN_ACTION_PURGE_INTERVAL_MS = 5 * 60_000;

/**
 * 分批清理 7 天前的终态动作行（主键分页单遍扫描，终止条件：扫完表或触及预算），
 * 批间 setImmediate 让路；不自动 VACUUM——删除只标记空闲页，归还磁盘需停服手动执行。
 * 注意：town_actions 被 town_resource_claims/town_production_proofs 以 FK 引用，
 * foreign_keys=ON——子表行须先消失，否则删父行报错（两者的清理在各自生命周期内完成）。
 */
export async function purgeTownActionHistory({ nowMs = Date.now(), budgetMs = TOWN_ACTION_PURGE_BUDGET_MS,
  maxRows = TOWN_ACTION_PURGE_MAX_ROWS } = {}) {
  const db = getDb();
  const cutoff = nowMs - TOWN_ACTION_RETENTION_MS;
  const page = db.prepare('SELECT id, status, updated_at FROM town_actions WHERE id > ? ORDER BY id LIMIT ?');
  const delParents = ids => db.prepare(`DELETE FROM town_actions WHERE id IN (${ids.map(() => '?').join(',')})`).run(...ids);
  const startedAt = Date.now();
  let cursor = '', deleted = 0, scanned = 0;
  for (;;) {
    const rows = page.all(cursor, TOWN_ACTION_PURGE_BATCH);
    if (!rows.length) break;
    cursor = rows[rows.length - 1].id;
    scanned += rows.length;
    const stale = rows.filter(r => r.updated_at < cutoff
      && (r.status === 'completed' || r.status === 'cancelled' || r.status === 'failed')).map(r => r.id);
    if (stale.length) {
      db.transaction(() => { delParents(stale); })();
      deleted += stale.length;
    }
    if (deleted >= maxRows || Date.now() - startedAt >= budgetMs) break;
    await new Promise(resolve => setImmediate(resolve));
  }
  if (deleted > 0) console.log(`[town] purged ${deleted} town_actions rows (terminal, older than 7d), scanned ${scanned}`);
  // 幂等记录与领域事件：重放/投递只在本 epoch 内有意义——epoch 轮换时整段清旧纪元；
  // 当前 epoch 的请求行带 created_at（旧库旧行为 NULL，由轮换代走），按保留期删
  const currentEpoch = db.prepare('SELECT epoch FROM town_world_state').get()?.epoch ?? null;
  if (Number.isSafeInteger(currentEpoch) && shared.purgedLogEpoch !== currentEpoch) {
    const st = shared.purgeLogState;
    if (!st || (st.reqDone && st.evtDone)) {
      shared.purgeLogState = { reqRowid: 0, evtRowid: 0, reqDone: false, evtDone: false };
    }
    await purgeEpochLogs(db, currentEpoch, budgetMs);
    if (shared.purgeLogState.reqDone && shared.purgeLogState.evtDone) shared.purgedLogEpoch = currentEpoch;
  }
  db.prepare('DELETE FROM town_action_requests WHERE created_at IS NOT NULL AND created_at < ?').run(cutoff);
  await purgeEcosystemHistory(db, nowMs, budgetMs);
  return { deleted, scanned };
}

/**
 * 生态历史保留期（2026-09-30 补齐"有意义但无界增长"的四张表）：
 *   town_director_candidates  7 天（候选只对当日节奏有意义，过期即无价值）
 *   town_encounters           30 天（冷却重建只需小时级；摘要快照已在事件/经历里）
 *   town_event_deliveries     终态（done/dead）即删——投递状态对历史没有意义
 *   town_domain_events        30 天，且排除仍被经历引用或有未结投递的事件
 *   另：停产类型 town.action.changed 不看年龄一次扫净（动作理由已改记在 town_actions.last_reason）
 * 全部按 rowid 游标单遍推进（不做 LIMIT 子查询重扫），批间让路事件循环。
 */
async function purgeEcosystemHistory(db, nowMs, budgetMs) {
  const t0 = Date.now();
  const sweep = (selectSql, deleteSql, args = []) => {
    let cursor = 0, removed = 0;
    for (;;) {
      const ids = db.prepare(selectSql).all(...args, cursor, TOWN_ACTION_PURGE_BATCH).map(row => row.rid);
      if (ids.length === 0) break;
      cursor = ids[ids.length - 1];
      removed += db.prepare(`${deleteSql} WHERE rowid IN (${ids.map(() => '?').join(',')})`).run(...ids).changes;
      if (Date.now() - t0 > budgetMs) break;
    }
    return removed;
  };
  const candidates = sweep(
    `SELECT rowid AS rid FROM town_director_candidates WHERE created_utc_ms < ? AND rowid > ? ORDER BY rowid LIMIT ?`,
    'DELETE FROM town_director_candidates', [nowMs - 7 * 86400_000]);
  const encounters = sweep(
    `SELECT rowid AS rid FROM town_encounters WHERE COALESCE(ended_at, created_at) < ? AND rowid > ? ORDER BY rowid LIMIT ?`,
    'DELETE FROM town_encounters', [new Date(nowMs - 30 * 86400_000).toISOString().slice(0, 19).replace('T', ' ')]);
  const deliveries = sweep(
    `SELECT rowid AS rid FROM town_event_deliveries WHERE status IN ('done','dead') AND rowid > ? ORDER BY rowid LIMIT ?`,
    'DELETE FROM town_event_deliveries');
  const events = sweep(
    `SELECT e.rowid AS rid FROM town_domain_events e
     WHERE CAST(json_extract(e.envelope, '$.occurredAt') AS INTEGER) < ? AND e.rowid > ?
       AND NOT EXISTS (SELECT 1 FROM town_experiences x WHERE x.event_id = e.event_id)
       AND NOT EXISTS (SELECT 1 FROM town_event_deliveries d WHERE d.event_id = e.event_id
         AND d.status IN ('pending','processing'))
     ORDER BY e.rowid LIMIT ?`,
    'DELETE FROM town_domain_events', [nowMs - 30 * 86400_000]);
  // 停产事件类型：动作生命周期已不再落事件（理由直接记在 town_actions.last_reason，动态流读动作行），
  // 所以 town.action.changed 是纯残留——不看年龄，一次扫净，升级用户的积压随首次清理消失。
  // 仍保留引用守卫：被经历引用的事件是记忆凭证，绝不删。须排在 deliveries 清扫之后（否则 FK 报错）。
  const retired = sweep(
    `SELECT e.rowid AS rid FROM town_domain_events e
     WHERE e.type = 'town.action.changed' AND e.rowid > ?
       AND NOT EXISTS (SELECT 1 FROM town_experiences x WHERE x.event_id = e.event_id)
       AND NOT EXISTS (SELECT 1 FROM town_event_deliveries d WHERE d.event_id = e.event_id)
     ORDER BY e.rowid LIMIT ?`,
    'DELETE FROM town_domain_events');
  const removed = candidates + encounters + deliveries + events + retired;
  if (removed > 0) {
    console.log(`[town] ecosystem history purged: candidates=${candidates} encounters=${encounters} deliveries=${deliveries} events=${events} retired=${retired}`);
  }
}

/**
 * rowid 分页清 currentEpoch 之前的幂等记录与领域事件（先删 deliveries 子行满足 FK）。
 * 可恢复：预算耗尽时把游标留在 shared.purgeLogState，下个周期按游标接着扫；
 * 新写入都是当前 epoch，不会落在已扫过的游标区间。
 */
async function purgeEpochLogs(db, currentEpoch, budgetMs) {
  const t0 = Date.now();
  const over = () => Date.now() - t0 >= budgetMs;
  const st = shared.purgeLogState;
  if (!st.reqDone) {
    for (;;) {
      const ids = db.prepare('SELECT rowid FROM town_action_requests WHERE rowid > ? AND world_epoch < ? ORDER BY rowid LIMIT 50000')
        .all(st.reqRowid, currentEpoch).map(r => r.rowid);
      if (!ids.length) { st.reqDone = true; break; }
      st.reqRowid = ids[ids.length - 1];
      db.prepare(`DELETE FROM town_action_requests WHERE rowid IN (${ids.join(',')})`).run();
      if (over()) return;
      await new Promise(resolve => setImmediate(resolve));
    }
  }
  if (!st.evtDone) {
    for (;;) {
      // rowid 在有 INTEGER PRIMARY KEY 的表上返回的是主键列名（seq），必须显式别名；
      // 经历账本（town_experiences）引用的事件是角色记忆的来源凭证，永久保留
      const rows = db.prepare(`SELECT rowid AS rid, event_id FROM town_domain_events
        WHERE rowid > ? AND world_epoch < ? AND event_id NOT IN (SELECT event_id FROM town_experiences)
        ORDER BY rowid LIMIT 50000`).all(st.evtRowid, currentEpoch);
      if (!rows.length) { st.evtDone = true; break; }
      st.evtRowid = rows[rows.length - 1].rid;
      const rids = rows.map(r => r.rid).join(',');
      db.transaction(() => {
        db.prepare(`DELETE FROM town_event_deliveries WHERE event_id IN
          (SELECT event_id FROM town_domain_events WHERE rowid IN (${rids}))`).run();
        db.prepare(`DELETE FROM town_domain_events WHERE rowid IN (${rids})`).run();
      })();
      if (over()) return;
      await new Promise(resolve => setImmediate(resolve));
    }
  }
  console.log(`[town] purged epoch<${currentEpoch} request/event logs`);
}

export function startTownScheduler() {
  if (!config.features.town) {
    console.log('[town] 小镇功能未启用，已跳过调度');
    return;
  }
  if (shared.running) return;
  shared.running = true;
  loadState();

  // 首拍延后几秒：等 app.js 里日程管理器完成初始化
  shared.startupTimer = setTimeout(() => {
    shared.startupTimer = null;
    if (shared.running) tick();
  }, 5000);
  shared.timer = setInterval(tick, config.town.tickSeconds * 1000);
  shared.simTimer = setInterval(simSubTick, TOWN_SIM_SUBTICK_MS);
  // 存量清理：启动稍等片刻跑首轮（避让初始化），此后按间隔巡检
  shared.purgeStartupTimer = setTimeout(() => {
    shared.purgeStartupTimer = null;
    if (shared.running) purgeTownActionHistory().catch(err => console.warn('[town] action purge failed:', err?.message || err));
  }, 90_000);
  shared.purgeTimer = setInterval(() => {
    if (shared.running) purgeTownActionHistory().catch(err => console.warn('[town] action purge failed:', err?.message || err));
  }, TOWN_ACTION_PURGE_INTERVAL_MS);
  console.log(`[town] 长街、屋脊、未燃的灯火——吾命你们从无名的纸上苏醒！小镇每 ${config.town.tickSeconds} 秒调度一轮，模拟每 ${TOWN_SIM_SUBTICK_MS / 1000} 秒一步，已载入 ${runtimes.size} 张地图${shared.playerMapId ? '' : '，等待世界初始化'}`);
}

export function stopTownScheduler() {
  shared.running = false;
  if (shared.timer) { clearInterval(shared.timer); shared.timer = null; }
  if (shared.simTimer) { clearInterval(shared.simTimer); shared.simTimer = null; }
  if (shared.startupTimer) { clearTimeout(shared.startupTimer); shared.startupTimer = null; }
  if (shared.purgeTimer) { clearInterval(shared.purgeTimer); shared.purgeTimer = null; }
  if (shared.purgeStartupTimer) { clearTimeout(shared.purgeStartupTimer); shared.purgeStartupTimer = null; }
  persistAllRuntimes();
}

/** 地图保存/开镇后重载世界（不重启 tick 定时器） */
export function reloadTown() {
  if (!shared.running) return;
  try {
    persistAllRuntimes();
    loadState();
    console.log(`[town] world reloaded (maps=${runtimes.size})`);
  } catch (err) {
    console.error('[town] reload failed:', err?.message || err);
  }
}

function loadState() {
  const db = getDb();
  shared.world = createTownActorRegistry(db).getWorldState();
  setTownBusScope(shared.world);

  // 旧实例先落盘再作废其异步回调（generation 递增让在途 LLM 结果不再回写）
  persistAllRuntimes();
  runtimes.clear();

  const assets = listAssets({});
  const assetsById = new Map(assets.map(a => [a.id, a]));
  for (const meta of listMaps()) {
    if (meta.status === 'archived') continue;
    const mapRow = getMapRow(meta.id);
    if (!mapRow) continue;
    // 每张图各自补岗/补地址，两镇的店铺与岗位互不串
    reconcileTownResponsibilities({ db, allowFallback: true, mapId: mapRow.id });
    const rt = buildRuntimeState(mapRow, assetsById);
    runtimes.set(rt.mapId, rt);
    withRuntime(rt, () => hydrateRuntime(assets));
  }

  // 玩家：显式记录的地图 → 默认图（首图）→ 尚未开镇
  db.prepare(`INSERT INTO town_players (id, display_name) VALUES ('me', ?) ON CONFLICT(id) DO NOTHING`)
    .run(config.user.nickname || '我');
  const pRow = db.prepare(`SELECT * FROM town_players WHERE id = 'me'`).get() || {};
  shared.playerMapId = (pRow.map_id != null && runtimes.has(pRow.map_id)) ? pRow.map_id : (firstRuntime()?.mapId ?? null);
  if (shared.playerMapId != null && pRow.map_id !== shared.playerMapId) {
    db.prepare('UPDATE town_players SET map_id = ? WHERE id = ?').run(shared.playerMapId, 'me');
  }
  loadPlayer(pRow);
  syncPlayerRefs();
  syncFocusRuntime();
  closeStaleEncounters();
}

/** 由地图行构造运行实例（walkGrid 按图层现算） */
function buildRuntimeState(mapRow, assetsById) {
  const walkGrid = buildWalkGridFromLayers(mapRow.grid_cols, mapRow.grid_rows, mapRow.layers, assetsById);
  const rt = createRuntimeState({
    mapId: mapRow.id,
    map: {
      id: mapRow.id, name: mapRow.name,
      cols: mapRow.grid_cols, rows: mapRow.grid_rows,
      tileSize: mapRow.tile_size || 32, version: mapRow.version || 1,
      layers: mapRow.layers, walkGrid, assetsById,
    },
  });
  syncRuntimeWorld(rt);
  return rt;
}

/** 世界身份是全世界一份：实例登记与重建时同步引用 */
function syncRuntimeWorld(rt) {
  rt.world = shared.world;
}

function bindMapBehavior(rt) {
  rt.behavior = getMapBehavior(rt.mapId, { assets: rt.map.assetsById, grid: rt.map.walkGrid });
  rt.localLife = rt.behavior?.schema >= 2 ? createTownLocalLife({ rt, db: getDb(), needs: townNeeds(),
    goals: townGoals(), relationships: townRelationships(), business: townBusiness(), economyConfig: config.town.economy, localTime: townLocalTime }) : null;
  const homes = new Set(rt.behavior?.homes.map(h => h.id));
  rt.lifeVenues = listLifeVenues(rt.locations.map(loc => homes.has(loc.id) ? { ...loc, kind: 'home' } : loc));
  for (const venue of rt.lifeVenues) {
    const location = rt.locations.find(l => l.key === venue.key);
    if (location?.kind === 'home' || homes.has(location?.id)) venue.homeId = location.id;
  }
}

/** 原地切换配置。保留位置、路径和进行中的交谈，并由模拟器在下一拍重新校验目标。 */
export function refreshMapBehavior(mapId) {
  const rt = runtimes.get(mapId);
  if (!rt?.map) return;
  withRuntime(rt, () => {
    bindMapBehavior(rt);
    for (const agent of rt.agents.values()) {
      if (agent.kind === 'npc') refreshNpcRoutine(agent.refId);
      agent.lifePlan = null;
      agent.unreachable = null;
    }
    broadcastTownStateUpdated({ reason: 'behavior_updated' });
  });
}

function lifeTarget(key, agent) {
  return state.behavior?.anchors.get(key) || (agent?.lifePlan?.label && state.localLife?.homePlace?.(agent, key))
    || state.locations.find(l => l.key === key);
}

function activityLocation(id) {
  return id < 0 ? state.behavior?.places.find(p => p.id === id) : state.locations.find(l => l.id === id);
}

/** 装载某张图的场景内容：地点、成员、关系、冷却、心情与模拟引擎 */
function hydrateRuntime(assets = listAssets({})) {
  const db = getDb();
  const rt = state;
  rt.locations = rt.map
    ? db.prepare('SELECT * FROM town_locations WHERE map_id = ? ORDER BY id').all(rt.map.id)
      .map(row => ({
        id: row.id, key: row.key, name: row.name,
        businessKind: row.business_kind || 'none', capabilities: townCapabilities(row, defaultTownCapabilities(row.business_kind)),
        aliases: safeParseArray(row.aliases_json),
        kind: row.kind, x: row.grid_x, y: row.grid_y,
        radius: row.radius, ambient: row.ambient || '',
      }))
    : [];
  rt.matcher = buildLocationMatcher(rt.locations);
  rt.spriteAssets = assets;
  bindMapBehavior(rt);

  // actor registry 决定唯一实体；邀请后沿用原 NPC 的身份与位置（按所在图过滤）
  synchronizeMembership();

  // 关系（角色无向对，相遇概率修正用）
  rt.relationships.clear();
  for (const row of db.prepare(`
    SELECT from_character_id, to_character_id FROM character_relationships
    WHERE relationship_text IS NOT NULL AND TRIM(relationship_text) != ''
  `).all()) {
    rt.relationships.add(pairKey(`char:${row.from_character_id}`, `char:${row.to_character_id}`));
  }

  // 冷却：最近一段时间的 done 相遇重建（进程重启不重置冷却，按图各自计算）
  rt.pairCooldown.clear();
  const cooldownCutoff = Date.now() - config.town.encounterCooldownHours * 3600_000;
  for (const row of db.prepare(`
    SELECT char_a, char_b, ended_at, created_at FROM town_encounters
    WHERE map_id = ? AND status IN ('done','cancelled') AND COALESCE(ended_at, created_at) >= ?
  `).all(rt.mapId, new Date(cooldownCutoff).toISOString().slice(0, 19).replace('T', ' '))) {
    const endTs = toEpochSeconds(row.ended_at || row.created_at);
    rt.pairCooldown.set(pairKey(decodeAgentId(row.char_a), decodeAgentId(row.char_b)), endTs + config.town.encounterCooldownHours * 3600_000);
  }

  refreshMoods();
  initializeSimulation();
}

/** 玩家坐标：优先本图上次落点，其次 town_players 记录，最后地图中心的可走格 */
function loadPlayer(pRow) {
  const db = getDb();
  const rt = focusedRuntime();
  const saved = shared.playerMapId != null
    ? db.prepare('SELECT * FROM town_agent_state WHERE agent_key = ? AND map_id = ?').get('me', shared.playerMapId)
    : null;
  const center = rt?.map
    ? { x: Math.floor(rt.map.cols / 2), y: Math.floor(rt.map.rows / 2) }
    : { x: 0, y: 0 };
  const player = {
    agentKey: 'me',
    displayName: pRow?.display_name || config.user.nickname || '我',
    x: center.x,
    y: center.y,
    path: null, speed: config.town.playerSpeed, moveStartedAt: 0,
    moveRevision: shared.playerRevision,
    sprites: spriteUrlsByKey('player_', listAssets({})),
  };
  const savedRow = (saved && Number.isInteger(saved.grid_x) && Number.isInteger(saved.grid_y))
    ? saved
    : (pRow?.map_id === shared.playerMapId && Number.isInteger(pRow?.grid_x) && Number.isInteger(pRow?.grid_y) ? pRow : null);
  if (rt?.map && savedRow && isWalkable(rt.map.walkGrid, savedRow.grid_x, savedRow.grid_y)) {
    player.x = savedRow.grid_x;
    player.y = savedRow.grid_y;
  } else if (rt?.map && !isWalkable(rt.map.walkGrid, center.x, center.y)) {
    // 中心被占（建筑/阻挡）→ 找一个可走格落位
    const cell = pickStandingCell(rt.map.walkGrid, rt.occupied, center, Math.max(rt.map.cols, rt.map.rows));
    if (cell) { player.x = cell.x; player.y = cell.y; }
  }
  shared.player = player;
}

/**
 * 重启后 chatting 状态的相遇无法恢复上下文：保守收尾（M0 恢复策略）。
 * - 已有经历事件的历史相遇：保留旧文本原样收尾，不重复结算、不批量改写。
 * - 从未结算的相遇：按 interrupted 结果代码补一次规则结算（模板摘要 + 经历事件），
 *   与正常收尾共用同一套结算命令。
 */
function closeStaleEncounters() {
  const db = getDb();
  const activeEncs = db.prepare(`SELECT * FROM town_encounters WHERE status = 'chatting'`).all();
  if (activeEncs.length === 0) return;
  const nowMs = Date.now();
  const nowIso = new Date(nowMs).toISOString().slice(0, 19).replace('T', ' ');
  const events = encounterEventService();
  const registry = createTownActorRegistry(getDb());
  const worldId = registry.getWorldState().worldId;
  let settled = 0;
  for (const row of activeEncs) {
    if (events.get(`encounter:${row.id}`)) {
      db.prepare(`UPDATE town_encounters SET status = 'done', ended_at = COALESCE(ended_at, ?) WHERE id = ?`)
        .run(nowIso, row.id);
      continue;
    }
    const outcome = settleEncounterOutcome({ messageCount: 0, resultCode: 'interrupted', nowUtcMs: nowMs });
    const summary = templateEncounterSummary({
      outcome,
      nameA: staleAgentName(row.char_a) || decodeAgentId(row.char_a),
      nameB: staleAgentName(row.char_b) || decodeAgentId(row.char_b),
      locationName: db.prepare('SELECT name FROM town_locations WHERE id = ?').get(row.location_id)?.name || '小镇',
    });
    try {
      db.transaction(() => {
        db.prepare(`UPDATE town_encounters SET status = 'done', ended_at = ?, summary = ?, outcome_json = ? WHERE id = ?`)
          .run(nowIso, summary, JSON.stringify(outcome), row.id);
        const actorIds = appendStaleEncounterExperience(row, summary, outcome, nowMs);
        applyEncounterNeedEffects(worldId, actorIds, row.id, outcome, nowMs);
      })();
      settled++;
    } catch (err) {
      console.warn(`[town] stale encounter #${row.id} settlement failed:`, err?.message || err);
    }
  }
  console.log(`[town] closed ${activeEncs.length} stale encounter(s) on boot (${settled} newly settled)`);
}

/** 重启收尾用的展示名（此时运行实例未就绪，直接查表；找不到回退 agentKey）。 */
function staleAgentName(encodedId) {
  const agentKey = decodeAgentId(encodedId);
  const [kind, idStr] = agentKey.split(':');
  const id = Number(idStr);
  if (kind === 'npc') return getDb().prepare('SELECT display_name FROM town_npcs WHERE id = ?').get(id)?.display_name || null;
  if (kind === 'char') return getDb().prepare('SELECT display_name FROM characters WHERE id = ?').get(id)?.display_name || null;
  return null;
}

/** 重启收尾的经历入账：仅当双方都能解析为在册活身份时追加（否则只落事实，不投事件）。 */
function appendStaleEncounterExperience(row, summary, outcome, occurredAt) {
  const registry = createTownActorRegistry(getDb());
  const world = registry.getWorldState();
  const actorIds = [];
  for (const encodedId of [row.char_a, row.char_b]) {
    const actor = registry.resolveAgentKey(decodeAgentId(encodedId));
    if (!actor || actor.archived || actor.mergedInto) return;
    actorIds.push(actor.actorId);
  }
  if (actorIds.length !== 2 || new Set(actorIds).size !== 2) return null;
  const events = encounterEventService();
  if (events.get(`encounter:${row.id}`)) return actorIds;
  events.append({
    eventId: `encounter:${row.id}`, worldId: world.worldId, worldEpoch: world.epoch,
    type: 'town.encounter.happened', occurredAt,
    actorIds,
    locationKey: getDb().prepare('SELECT key FROM town_locations WHERE id = ?').get(row.location_id)?.key || null,
    source: { system: 'town.encounters', entityId: `encounter:${row.id}` },
    payload: {
      encounterId: row.id, summary: String(summary).slice(0, 200),
      interactionType: outcome.interactionType, resultCode: outcome.resultCode, ruleVersion: outcome.ruleVersion,
    },
  }, [TOWN_EXPERIENCE_CONSUMER]);
  return actorIds;
}

/** 每张图各自落盘后作废异步回调（停止调度 / 世界重载） */
function persistAllRuntimes() {
  for (const rt of runtimes.values()) {
    withRuntime(rt, () => {
      invalidateSceneCallbacks();
      persistAllAgents();
      if (rt.player) persistPlayer();
    });
  }
}

function initializeSimulation() {
  const db = getDb();
  // Include persisted owners so an appointment that ended while offline cannot
  // leave an excluded actor's old movement/station lease behind after reload.
  // 多图共享同一张 town_simulation_state：只认领归属本图的 actor，
  // 否则启动 reconcile 会把别的图居民的动作当成「离开作用域」取消掉。
  const hasSimulationState = db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='town_simulation_state'").get();
  const mapOf = actorMapIds();
  const persisted = hasSimulationState && state.world
    ? db.prepare(`SELECT s.actor_id AS actor_id, a.player_id AS playerId, a.npc_id AS npcId, a.character_id AS characterId
        FROM town_simulation_state s JOIN town_actors a ON a.actor_id = s.actor_id
        WHERE s.world_id=? AND s.world_epoch=?`)
      .all(state.world.worldId, state.world.epoch) : [];
  state.simulationActorIds = new Set(persisted
    .filter(row => row.playerId == null && mapOf(row) === state.mapId)
    .map(row => row.actor_id));
  state.simulation = createTownSimulation({ db,
    registry: createTownActorRegistry(db),
    clock: createTownClock({ timeZone: config.town.timeZone || 'Asia/Shanghai' }),
    leaseMs: Math.max(180000, config.town.tickSeconds * 3000),
    readActorFacts: readSimulationFacts,
    resolveStation: (actorId, target) => state.localLife?.station?.(actorId, target),
    moveToTarget: ({ actor, action, target, nowUtcMs }) => {
      const agent = state.agents.get(actor?.agentKey);
      const loc = lifeTarget(target, agent);
      if (!agent || !loc || action.worldEpoch !== state.world?.epoch) return { status: 'unreachable' };
      if (agent.simulationMoveId === action.id && (agent.path || agent.targetLocId === loc.id)) return { status: 'moving' };
      const success = assignTarget(agent, loc, nowUtcMs, { strictRadius: true });
      if (success) agent.simulationMoveId = action.id;
      return { status: success ? 'moving' : 'unreachable' };
    },
    stopMoving: ({ actor, action }) => {
      const agent = state.agents.get(actor?.agentKey);
      if (!agent || !action || action.worldEpoch !== state.world?.epoch || agent.simulationMoveId !== action.id) return;
      stopAgentMovement(agent);
    },
  });
}

function reconcileSimulationScope() {
  const selected = new Set();
  for (const agent of state.agents.values()) if (agent.actorId) selected.add(agent.actorId);
  for (const actorId of state.simulationActorIds) {
    if (!selected.has(actorId)) state.simulation?.cancelActor(actorId,'SIMULATION_SCOPE_ENDED');
  }
  state.simulationActorIds = selected;
  return selected;
}

function tickTownSimulation(nowUtcMs = null) {
  const scope = reconcileSimulationScope();
  if (state.behavior) {
    const now = nowUtcMs ?? Date.now();
    if (!state.behavior.weather || now - state.behavior.weather.sampledAt >= 30000) {
      state.behavior.weather = readTownWeather(now);
    }
    try { state.localLife?.tick(now); }
    catch (err) { console.warn('[town] 居民生活更新失败', err?.message || err); }
  }
  // 只推进本图的 actor：多图共享同一个世界账本，不按图过滤的话，
  // 别的图读不到本图 agent（allowsAction=false），会把本图刚启动的动作取消掉
  const results = state.simulation?.tick({ actorIds: [...scope] }) || { actors: [] };
  settleActionNeedEffects(results.actors, nowUtcMs);
}

/** 生活动作完成时的需求恢复量（预置供给，M4 接入经营结算与账本扣费）。 */
function lifeRecoveryEffects(type) {
  const cfg = config.town.life.recovery;
  if (type === 'life_eat') return { satiety: cfg.eatSatiety };
  if (type === 'life_read') return { fun: cfg.readFun };
  if (type === 'life_sit') return { comfort: cfg.sitComfort, energy: cfg.sitEnergy };
  if (type?.startsWith('life_')) return EVERYDAY_ACTIONS[type.slice(5)]?.effects || null;
  return null;
}

/**
 * M4：经营性餐食场所的规则补货（库存低于阈值时向外部供应商采购）。
 * 按小时桶来源键幂等；金额不足时跳过（不悄悄增发），下个桶再试。
 */
function maintainBusinessPass(now) {
  const world = state.world;
  if (!world || !state.map) return;
  for (const venue of state.lifeVenues) {
    if (!venue.business || !venue.offers.includes('eat') || state.localLife?.closed(venue.key)) continue;
    try {
      townBusiness().procureStock({ worldId: world.worldId, worldEpoch: world.epoch,
        mapId: state.mapId, venueKey: venue.key, nowUtcMs: now });
    } catch (err) {
      console.warn('[town] procurement failed:', err?.message || err);
    }
  }
}

/**
 * M5：按本地日确保每位居民的目标在册（挑选/受阻/替换都发生在日界，不逐 tick 重选）。
 * 进度由各自的结算钩子消费（工作/阅读/进食/社交/工资）。
 */
function maintainGoalPass(now) {
  const world = state.world;
  if (!world) return;
  const goals = townGoals();
  const needs = townNeeds();
  const localDay = Math.floor(now / 86400000);
  for (const agent of state.agents.values()) {
    if (!agent.actorId) continue;
    try {
      const profile = agent.profileCache ??= townNeeds().ensureProfile(world.worldId, agent.actorId, {
        jobText: agent.kind === 'npc'
          ? getDb().prepare('SELECT job FROM town_npcs WHERE id = ?').get(agent.refId)?.job || '' : '',
      });
      const resident = state.behavior?.residents.get(agent.agentKey);
      const hasWorkplace = state.behavior?.schema >= 3 && resident ? !!resident.workplaceKey : agent.kind === 'npc'
        ? !!getDb().prepare('SELECT workplace_key FROM town_npcs WHERE id = ? AND workplace_key IS NOT NULL').get(agent.refId)
        : false;
      agent.hasWorkplaceCache = hasWorkplace;
      goals.ensureGoals({ worldId: world.worldId, actorId: agent.actorId,
        profile, context: { hasWorkplace }, localDay, nowUtcMs: now });
    } catch (err) {
      console.warn('[town] goal pass failed:', err?.message || err);
    }
  }
}

/** actorId → 展示名（meta 优先，回退注册表/表查询；找不到回退 actorId 截断）。 */
function actorDisplayName(actorId) {
  for (const meta of state.meta.values()) if (meta.actorId === actorId) return meta.displayName;
  const actor = createTownActorRegistry(getDb()).getActor(actorId, state.world?.worldId, { followMerged: false });
  if (actor?.npcExists) return getDb().prepare('SELECT display_name FROM town_npcs WHERE id = ?').get(actor.npcId)?.display_name;
  if (actor?.characterExists) return getDb().prepare('SELECT display_name FROM characters WHERE id = ?').get(actor.characterId)?.display_name;
  return actorId;
}

/** actorId → NPC 行 id（邀请主讲人需要 NPC 档案；角色/玩家返回 null）。 */
function actorNpcId(actorId) {
  const actor = createTownActorRegistry(getDb()).getActor(actorId, state.world?.worldId, { followMerged: false });
  return actor?.npcExists ? actor.npcId : null;
}

/**
 * M6：规则事件导演——只能从已结算事实建立候选：
 * 餐食见底（经营停摆）、目标达成（值得庆祝）、关系里程碑（熟络起来）。
 * repeat_key 按天分桶幂等；条件消失自动「自行处理」，过期自动关闭，均无惩罚。
 * 这里只维护事实候选，不主动创建 NPC 奇遇；奇遇由玩家手动发起。
 */
function maintainDirectorPass(now) {
  const world = state.world;
  if (!world || !state.map) return;
  try {
    maintainDirectorDetection(now, world);
  } catch (err) {
    console.warn('[town] director pass failed:', err?.message || err);
  }
}

function maintainDirectorDetection(now, world) {
  const director = townDirector();
  const day = Math.floor(now / 86400000);
  const dayStart = day * 86400000;

  // ── 检测 1：经营性餐食场所库存见底 ──
  for (const venue of state.lifeVenues) {
    if (!venue.business || !venue.offers.includes('eat') || state.localLife?.closed(venue.key)) continue;
    const stock = townBusiness().ensureVenueStock({ worldId: world.worldId, worldEpoch: world.epoch,
      mapId: state.mapId, venueKey: venue.key });
    const quantity = getDb().prepare('SELECT quantity FROM town_resource_stocks WHERE stock_id = ?').get(stock.stockId)?.quantity ?? 0;
    const repeatKey = `stockout:${state.mapId}:${venue.key}:${day}`;
    if (quantity <= 0) {
      const venueName = state.locations.find(l => l.key === venue.key)?.name || venue.key;
      const ownerNpcId = getDb().prepare('SELECT id FROM town_npcs WHERE map_id = ? AND workplace_key = ?').get(state.mapId, venue.key)?.id ?? null;
      director.propose({ worldId: world.worldId, repeatKey, kind: 'stockout', mapId: state.mapId,
        payload: { venueKey: venue.key, venueName, ownerNpcId, locationKey: venue.key,
          prompt: `镇上的${venueName}食材见底了，能不能帮忙想想办法？` }, nowUtcMs: now });
    } else {
      director.resolve({ worldId: world.worldId, repeatKey, nowUtcMs: now }); // 补货恢复 → 自行处理
    }
  }

  // ── 检测 2：今日完成的目标 ──
  for (const row of getDb().prepare(`SELECT actor_id, type, title FROM town_resident_goals
    WHERE world_id = ? AND status = 'completed' AND updated_utc_ms >= ?`).all(world.worldId, dayStart)) {
    const displayName = actorDisplayName(row.actor_id);
    director.propose({ worldId: world.worldId, repeatKey: `goal-done:${row.actor_id}:${row.type}:${day}`,
      kind: 'goal_done', mapId: state.mapId,
      payload: { actorId: row.actor_id, goalTitle: row.title, ownerNpcId: actorNpcId(row.actor_id),
        prompt: `${displayName}刚刚达成了自己的小目标「${row.title}」，值得庆祝一番！` }, nowUtcMs: now });
  }

  // ── 检测 3：关系里程碑（熟悉度跨过 50）──
  for (const row of getDb().prepare(`SELECT from_actor_id, to_actor_id, familiarity FROM town_actor_relationships
    WHERE world_id = ? AND familiarity >= 50 AND updated_at_utc_ms >= ?`).all(world.worldId, dayStart)) {
    const pair = [row.from_actor_id, row.to_actor_id].sort().join(':');
    const nameA = actorDisplayName(row.from_actor_id);
    const nameB = actorDisplayName(row.to_actor_id);
    director.propose({ worldId: world.worldId, repeatKey: `friendship:${pair}:${Math.floor(row.familiarity / 25)}`,
      kind: 'friendship', mapId: state.mapId,
      payload: { actorIds: [row.from_actor_id, row.to_actor_id], ownerNpcId: actorNpcId(row.from_actor_id),
        prompt: `${nameA}和${nameB}最近越来越熟络了，也许可以一起做点什么。` }, nowUtcMs: now });
  }

  // ── 到期关闭 + 邀请节奏控制 ──
  director.expireDue({ worldId: world.worldId, nowUtcMs: now });
}

function findAgentByActorId(actorId) {
  for (const agent of state.agents.values()) if (agent.actorId === actorId) return agent;
  return null;
}

/**
 * M1/M2 行动效果结算：完成的动作按真实时长/类型恢复需求，来源键保证同一动作
 * 只结算一次（rest:{actionId} / life_eat:{actionId} ...）。work_shift 是纯出勤，
 * 不在这里发工资或产物（那是 M4 经营结算的事）；移动连续不可达的生活计划被放弃。
 */
function settleActionNeedEffects(results, nowUtcMs = null) {
  const world = state.world;
  if (!world) return;
  const appliedAt = Number.isSafeInteger(nowUtcMs) ? nowUtcMs : Date.now();
  const perHour = config.town.needs.recovery.restEnergyPerHour;
  const needs = townNeeds();
  for (const result of results) {
    const action = result?.action;
    if (!action?.id || !result.actorId) continue;
    const atWork = action.type === 'work_shift' && state.behavior?.schema >= 5;
    if ((atWork || (action.payload?.activity && action.type.startsWith('life_'))) && ['running','completed'].includes(action.phase)) {
      try {
        const host = findAgentByActorId(result.actorId);
        // 开张和求教可以在当班的店里打个照面。只结算邀约，不提前结束班次或重复发薪。
        if (!atWork || host?.lifeInvitation?.duringShift) settleOuting(host, action, appliedAt);
      } catch (err) {
        // 赴约是附加效果，不能阻断本次动作和其他居民的需求、工资结算。
        console.warn('[town] 赴约记录更新失败', err?.message || err);
      }
    }
    if (result.reason === 'completed') {
      let effects = null;
      let sourceKey = null;
      if (action.type === 'rest') {
        const durationMs = Number(action.payload?.durationMs) || 0;
        if (durationMs > 0) {
          effects = { energy: perHour * (durationMs / 3600_000) };
          sourceKey = `rest:${action.id}`;
        }
      } else {
        effects = lifeRecoveryEffects(action.type);
        sourceKey = effects ? `${action.type}:${action.id}` : null;
      }
      if (effects && sourceKey) {
        try {
          needs.applyNeedEffects({ worldId: world.worldId, actorId: result.actorId,
            effects, nowUtcMs: appliedAt });
        } catch (err) {
          console.warn('[town] action need recovery failed:', err?.message || err);
        }
      }
      if (state.localLife && action.payload?.activity) {
        try { state.localLife.finish(findAgentByActorId(result.actorId), action, appliedAt); }
        catch (err) { console.warn('[town] 本地活动结算失败', err?.message || err); }
      }
      // M4 经营结算：work_shift 出勤 → 场所发工资；life_eat → 居民付餐费（余额不足走免费公共餐食）。
      // 都以动作 id 为来源键，只结算一次。
      let workProgress = state.behavior?.schema >= 3 ? null : 'work';
      let trained = false;
      if (state.map && action.target && (action.type === 'work_shift' || action.type === 'life_eat')) {
        try {
          if (action.type === 'work_shift') {
            const wage = state.localLife
              ? state.localLife.work(findAgentByActorId(result.actorId), action, appliedAt)
              : townBusiness().payWageFromVenue({ worldId: world.worldId, worldEpoch: world.epoch,
                mapId: state.mapId, venueKey: action.target, actorId: result.actorId,
                actionId: action.id, nowUtcMs: appliedAt });
            // M5：工资到账推进「攒零花钱」目标（与工资同一来源键，不重复计入）
            if (wage?.status) { workProgress = 'work'; trained = wage.trained; }
            if (wage === 'paid' || wage?.status === 'paid') {
              townGoals().applyProgress({ worldId: world.worldId, actorId: result.actorId,
                sourceKey: `wage:${action.id}`, kind: 'wage', amount: wage?.amount ?? config.town.economy.wagePerShift,
                nowUtcMs: appliedAt, localDay: Math.floor(appliedAt / 86400000) });
            }
          } else if (!state.localLife?.closed(action.target) && state.lifeVenues.some(v => v.key === action.target && v.business && v.offers.includes('eat'))) {
            const meal = townBusiness().chargeMeal({ worldId: world.worldId, worldEpoch: world.epoch,
              mapId: state.mapId, venueKey: action.target, actorId: result.actorId,
              actionId: action.id, nowUtcMs: appliedAt });
            if (meal === 'paid') state.localLife?.meal(action, result.actorId, appliedAt);
          }
        } catch (err) {
          console.warn('[town] business settlement failed:', err?.message || err);
        }
      }
      // M5：目标/技能进度从已结算事实消费（来源键与动作绑定，不重复计入）
      const progressKind = action.type === 'work_shift' ? workProgress
        : ({ life_read: 'read', life_eat: 'eat', life_practice: 'practice', life_tend: 'tend' })[action.type];
      if (progressKind) {
        try {
          townGoals().applyProgress({ worldId: world.worldId, actorId: result.actorId,
            sourceKey: `${action.type}:${action.id}`, kind: progressKind, amount: 1, trained,
            nowUtcMs: appliedAt, localDay: Math.floor(appliedAt / 86400000) });
        } catch (err) {
          console.warn('[town] goal progress failed:', err?.message || err);
        }
      }
      if (lifeRecoveryEffects(action.type)) {
        const agent = findAgentByActorId(result.actorId);
        if (agent) agent.lifePlan = null; // 生活计划完成：下一拍决策重新评估
      }
      continue;
    }
    // 生活计划的目标连续不可达：放弃该计划（失败也有后续，不死循环重试同一目标）
    if ((result.reason === 'PATH_UNREACHABLE' || result.reason === 'RESOURCE_BUSY') && action.type === 'move_to') {
      const agent = findAgentByActorId(result.actorId);
      if (agent?.lifePlan?.target === action.target) {
        if (agent.lifePlan.label) {
          (agent.unreachable ??= new Map()).set(action.target, appliedAt + 10 * 60_000);
          agent.lifePlan = null;
          continue;
        }
        agent.lifePlanFailures = (agent.lifePlanFailures ?? 0) + 1;
        if (agent.lifePlanFailures >= config.town.life.maxMoveFailures) {
          agent.lifePlan = null;
          agent.lifePlanFailures = 0;
        }
      }
    }
  }
}

/**
 * M1：按逻辑时间结算本图全部居民的需求。衰减量来自时间差（游标持久化在
 * town_resident_needs），与 tick 次数、页面刷新、分批处理无关。
 */
function settleMapNeeds(now) {
  const world = state.world;
  if (!world) return;
  const needs = townNeeds();
  const agents = [...state.agents.values()].filter(a => a.actorId);
  const profiles = needs.getProfiles(world.worldId, agents.map(a => a.actorId));
  for (const agent of agents) {
    try {
      needs.settleNeeds(world.worldId, agent.actorId, now,
        { personality: profiles.get(agent.actorId)?.personality });
    } catch (err) {
      console.warn('[town] needs settle failed:', err?.message || err);
    }
  }
}

/** 生活动作的活动文案（地图气泡/人物说明用，均来自真实计划）。 */
const LIFE_ACTIVITY_TEXT = Object.freeze({ eat: '在找点吃的', read: '在书斋读书', sit: '坐下歇会儿' });

/** 终态动作：不再被 FSM 持有（演出层让位判断与 busy 锚定用）。 */
const TERMINAL_ACTION_PHASES = new Set(['completed', 'cancelled', 'failed']);

/** 场所生活占用：当前 reserved/running 生活动作按目标地点计数（客满判断用）。
 * town_actions 是持续增长的意图日志（百万行量级），必须走 town_actions_life_active
 * 部分索引而非全前缀扫描；再按 world+2.5s TTL 记忆化——它只喂决策评分，滞后一拍无害，
 * 否则每个空闲居民每次模拟拍都要全量聚合一次，事件循环会被持续堵死。 */
function lifeVenueOccupancy(world) {
  const nowMs = Date.now();
  if (state.lifeOccupancyCache && nowMs - state.lifeOccupancyCache.at < 2500) return state.lifeOccupancyCache.map;
  const map = Object.create(null);
  const active = getDb().prepare(`SELECT actor_id, target FROM town_actions
    WHERE world_id = ? AND world_epoch = ? AND type IN ('life_eat','life_read','life_sit')
    AND status IN ('reserved','running') AND target IS NOT NULL`).all(world.worldId, world.epoch);
  for (const row of active) {
    if (state.simulationActorIds.has(row.actor_id)) map[row.target] = (map[row.target] || 0) + 1;
  }
  state.lifeOccupancyCache = { at: nowMs, map };
  return map;
}

function everydaySeats(agent) {
  const seats = new Map();
  for (const other of state.agents.values()) {
    const plan = other.lifePlan;
    if (other === agent || !plan?.label || !Number.isInteger(plan.seat)) continue;
    if (!seats.has(plan.target)) seats.set(plan.target, new Set());
    seats.get(plan.target).add(plan.seat);
  }
  return seats;
}

/**
 * M2：空闲居民的生活计划（滞回 + 确定性决策）。
 * 滞回带内保留现计划（防相邻 tick 换目标抖动）；移动连续失败达到上限则放弃，
 * 交还游走/等待逻辑（失败也有后续，不死循环重试同一目标）。
 */
function pickLifePlan(agent, nowUtcMs, lastEveryday) {
  const world = state.world;
  if (!world || !agent.actorId || !state.map) { agent.lifePlan = null; return null; }
  const needs = townNeeds();
  const current = agent.lifePlan ?? null;
  const resident = state.behavior?.residents.get(agent.agentKey);
  const seats = state.behavior && everydaySeats(agent);
  const occupancy = { ...lifeVenueOccupancy(world) };
  for (const [key, used] of seats || []) occupancy[key] = (occupancy[key] || 0) + used.size;
  // 需求快照：读上一次结算的游标值（settleMapNeeds 在 tick 末尾推进，恰好一拍滞后）
  const needsSnapshot = needs.getNeeds(world.worldId, agent.actorId, nowUtcMs)
    ?? needs.settleNeeds(world.worldId, agent.actorId, nowUtcMs);
  const profile = agent.profileCache ?? needs.getProfiles(world.worldId, [agent.actorId]).get(agent.actorId);
  let decision = null;
  try {
    let venues = state.behavior ? state.lifeVenues.filter(v => !v.homeId || v.homeId === resident?.homeId) : state.lifeVenues;
    if (state.behavior?.schema >= 4) venues = venues.filter(v => !v.business || !state.localLife?.closed(v.key));
    // 手头紧时优先回自己家吃，始终保留吃饭的去处。
    const budget = state.localLife?.budget?.(agent);
    if (budget?.atHome && venues.some(v => v.homeId && v.offers.includes('eat'))) {
      venues = venues.filter(v => !v.business || !v.offers.includes('eat'));
    }
    decision = pickIdleLifeAction({
      needs: needsSnapshot, personality: profile?.personality, interests: profile?.interests,
      venues,
      behavior: state.behavior && { places: state.behavior.places, customs: state.behavior.customs,
        profile: resident, group: resident?.groupInfo, weather: state.behavior.weather,
        ...state.localLife?.motives(agent, nowUtcMs),
        last: lastEveryday?.mapId === state.mapId ? lastEveryday : null, blocked: agent.unreachable,
        invitation: currentAppointment(agent, nowUtcMs) ? agent.lifeInvitation : null },
      position: { x: agent.x ?? 0, y: agent.y ?? 0 },
      current, config: config.town.life, nowUtcMs,
      occupancy,
      goalBias: townGoals().getDecisionBias(world.worldId, agent.actorId),
      worldSeed: world.seed, actorId: agent.actorId,
    });
    if (agent.freeForHome && (!currentAppointment(agent, nowUtcMs) || agent.lifeInvitation.resumeAt > nowUtcMs)
      && decision?.action !== 'eat') {
      decision = state.localLife?.homePlan(agent, nowUtcMs, needsSnapshot, seats) || decision;
    }
  } catch (err) {
    console.warn('[town] life decision failed:', err?.message || err);
  }
  if (decision) {
    if (!current || current.target !== decision.target) agent.lifePlanFailures = 0;
    const plan = { ...decision };
    delete plan.candidates;
    if (plan.label) {
      const taken = seats.get(plan.target);
      plan.seat = 0;
      while (taken?.has(plan.seat)) plan.seat++;
    }
    agent.lifePlan = plan;
    agent.lifePlanDecidedAt = nowUtcMs;
  } else {
    // 无决策 = 滞回带已退出且无新候选，或本就空闲：清空计划，交还游走/等待
    agent.lifePlan = null;
  }
  return agent.lifePlan;
}

// 旧向导常把整天的活动都挂在店里。仅凭地点推断的当班，完成实际班次后可在两段工作之间
// 去见已经到场的玩家。明确的工作段、角色日程、休息、在办的事和世界观限制始终优先。
function visitBetweenShifts(agent, target, action, now, lastEveryday) {
  const invitation = agent.lifeInvitation;
  const continuing = action?.payload?.activity?.mapId === state.mapId && state.localLife?.confirmedVisit(agent, action, now);
  if (!continuing && (!invitation?.lifeId || invitation.resumeAt > now || !state.localLife?.workedHereToday?.(agent, target, now))) return;
  const place = continuing ? state.behavior.anchors.get(action.target) : currentAppointment(agent, now);
  if (!place || (target === place.key && invitation?.duringShift) || blockedActivity(agent, place)) return;
  if (action && !TERMINAL_ACTION_PHASES.has(action.phase)) {
    const data = action.payload?.activity;
    if (data?.mapId === state.mapId && data.action === place.action && action.target === place.key
      && data.seat < place.seats) return { ...data, target: place.key, minutes: place.minutes };
    return;
  }
  if (!state.player || state.player.path?.length || chebyshev(state.player, place) > place.radius) return;
  const plan = pickLifePlan(agent, now, lastEveryday);
  if (plan?.invited && plan.target === place.key) return plan;
}

function readSimulationFacts(actor, { worldEpoch, nowUtcMs, action, lastEveryday }) {
  const agent = state.agents.get(actor.agentKey);
  const resident = state.behavior?.residents.get(actor.agentKey);
  const occupied = agent && (isChatHeld(agent, nowUtcMs) || agent.encounterId !== null);
  let free = false, breakVisit = null;
  let intent = 'wait', loc = null, target = null, scheduleKey = 'idle', sleeping = false, hasOriginalTask = false;
  if (agent) {
    advanceAgent(agent, nowUtcMs);
    // 只从已经完成的动作取近况。失败的尝试、路过和未赴的约定不算经历。
    agent.lastEveryday = lastEveryday?.mapId === state.mapId ? lastEveryday : null;
    if (agent.kind === 'npc') {
      const slot = getRoutineSlot(agent, nowUtcMs);
      hasOriginalTask = !!slot;
      const npcRow = getDb().prepare('SELECT home_location_id, workplace_key FROM town_npcs WHERE id = ?').get(agent.refId);
      const home = resident ? resident.homeId : npcRow?.home_location_id;
      loc = slot?.locationKey === 'home' ? state.locations.find(l => l.id === home) : locationFromKey(slot?.locationKey);
      target = loc?.key || (slot?.locationKey !== 'home' ? slot?.locationKey : null) || null;
      scheduleKey = slot ? JSON.stringify([slot.start, slot.end, slot.locationKey, slot.actionType || null]) : 'idle';
      // 职业地点/动作标签是结构化配置；不从 activityText 猜测已工作。
      // 长期转行只改变镇内出勤。原登记岗位仍是店主权限的依据。
      const workplaceKey = state.behavior?.schema >= 3 && resident ? resident.workplaceKey : npcRow?.workplace_key || null;
      const workplaceKind = workplaceKey
        ? state.locations.find(l => l.key === workplaceKey)?.businessKind || null : null;
      const slotKind = loc?.businessKind && loc.businessKind !== 'none' ? loc.businessKind : null;
      const atWork = !!target && (target === workplaceKey
        || (!(state.behavior?.schema >= 4 && resident) && !!workplaceKind && workplaceKind !== 'none' && slotKind === workplaceKind));
      // 老向导把住址写成店铺，夜间的睡眠段也标在店里。只校正运行时目标，保留原始日程。
      const oldSleep = resident && !slot?.actionType && slot?.sleeping == null
        && /睡觉|熟睡|入睡|睡眠|安睡|就寝|入梦|入眠|安寝/.test(slot?.activity || '');
      const resting = slot?.actionType === 'rest' || slot?.sleeping === true || oldSleep
        || (slot?.locationKey === 'home' && /睡|就寝|入梦/.test(slot.activity || ''));
      if (resting && home && (slot?.locationKey === 'home'
        || state.behavior?.schema >= 3 && resident?.homeId !== npcRow?.home_location_id
        || oldSleep && (slot.locationKey === workplaceKey || slot.locationKey === npcRow?.workplace_key))) {
        loc = state.locations.find(l => l.id === home);
        target = loc?.key || null;
      }
      intent = resting ? 'rest' : target && (slot?.actionType === 'work_shift' || atWork) ? 'work' : 'wait';
      if (intent === 'work' && !slot?.actionType && !occupied && (agent.lifeInvitation?.lifeId || action?.payload?.activity)) {
        breakVisit = visitBetweenShifts(agent, target, action, nowUtcMs, lastEveryday);
        if (breakVisit) intent = 'wait';
      }
      sleeping = intent === 'rest';
      agent.activityText = slot?.activity || '在镇上休息';
      agent.strollTextAllowed = !slot;
      if (intent !== 'rest') {
        // 除睡觉外都在镇上走动：作息段只保留活动文案与睡觉判定，不再钉住地点；
        // 但明确岗位（work_shift 作息段/工作地点绑定）钉在工作地点——经营依赖人在岗，
        // 闲逛与生活计划不得劫持工作时间（§5.2 明确工作优先于自由时间决策）。
        const localMinute = townLocalTime(nowUtcMs).minuteOfDay;
        // 原有日程优先。只为缺睡眠段的旧档补夜间休息，避免把已早起的居民送回家。
        const fallbackSleep = !resident || (agent.routine?.length && resident.rhythm === 'regular'
          && !agent.routine.some(s => s?.sleeping === true || s?.actionType === 'rest'));
        if (!slot && !agent.traits?.nightOwl && fallbackSleep && (localMinute >= 23 * 60 || localMinute < 6 * 60)) {
          const homeLoc = state.locations.find(l => l.id === home);
          if (homeLoc) { loc = homeLoc; target = homeLoc.key; intent = 'rest'; sleeping = true; agent.activityText = '睡得正香'; }
        } else if (intent !== 'work') {
          free = true;
          loc = null; target = null; scheduleKey = 'idle';
        }
      }
    } else {
      const date = new Date(nowUtcMs);
      const sleep = isSleeping(agent.refId, date);
      const activity = getCurrentActivity(agent.refId, date);
      sleeping = !!sleep.sleeping || activity?.replyDelay === -1;
      loc = sleeping ? (state.locations.find(l => l.id === resident?.homeId) || getHomeLocation(agent.refId)) : state.matcher(activity?.location);
      const scheduled = !!activity?.startTime;
      hasOriginalTask = sleeping || !isIdleScheduleActivity(activity);
      agent.strollTextAllowed = !scheduled;
      // 日程地点匹配不到镇内 POI 时不判离镇（日程 location 是 LLM 自由文本，对不上号是常态）：
      // 一律当「没被安排到镇内地点」处理，人留在镇上，活动文案保留日程叙事
      intent = sleeping ? 'rest' : activity?.tags?.includes('work') && loc ? 'work' : 'wait';
      target = loc?.key || null;
      scheduleKey = scheduled ? JSON.stringify([activity.startTime, activity.endTime, activity.location, sleeping]) : `idle:${sleeping}`;
      agent.activityText = sleeping ? '睡得正香' : activity?.activity || '自由时间';
      // 入驻角色：没在睡觉、日程也没把人钉到镇内地点时，同样在镇上到处走动。
      // 日程醒着的角色（当前时段有安排且非睡眠档）深夜也照常游走，否则会被深夜闸门整夜冻在原地
      if (!sleeping && intent === 'wait' && !loc) {
        agent.strollAllowNight = !!activity && activity.replyDelay !== -1;
        free = !hasOriginalTask;
      }
    }
    if (free && agent.kind === 'char' && state.localLife?.routine && resident?.workplaceKey) {
      const slot = getRoutineSlot(agent, nowUtcMs);
      if (slot?.actionType === 'work_shift' && (loc = locationFromKey(slot.locationKey))) {
        free = false;
        intent = 'work';
        target = loc.key;
        scheduleKey = JSON.stringify([slot.start, slot.end, target, 'work_shift']);
      }
    }
    // 居民生意歇业期间释放当班时段，仍保留睡眠、外部角色本身的约定与可供街坊碰面的公共地点。
    if (intent === 'work' && state.localLife?.closed(target) && (agent.kind === 'npc' || !hasOriginalTask)) {
      agent.activityText = loc.name + '歇业，今天得空';
      intent = 'wait';
      free = true;
      loc = null;
      target = null;
      scheduleKey = 'idle';
    }
    // 旧向导常把全天都写成叙事作息。沿用宿主的空闲判定，让下班散步时段也能回家相聚。
    // 外部角色日程、当班、睡眠、交谈和已接受的邀请仍优先。
    agent.freeForHome = free && !occupied;
    if (intent === 'work' && loc && state.behavior?.schema >= 3 && target === resident?.workplaceKey) {
      const title = state.localLife.careerTitle(agent);
      scheduleKey += ':station:' + (state.localLife.station?.(agent.actorId, target)?.seat ?? 0);
      const onSite = !agent.path && chebyshev(agent, loc) <= (loc.radius ?? 2);
      agent.activityText = (onSite ? '在' : '正去') + loc.name + '当班' + (title ? ' · ' + title : '');
      agent.strollTextAllowed = false;
    }
    // 明确作息、工作、对话和相遇都可抢占生活计划。移动与就位使用相同的活动快照。
    if (!free || occupied) {
      agent.lifePlan = null;
    } else {
      const data = action?.payload?.activity;
      const anchor = data && (state.behavior?.anchors.get(action.target) || state.localLife?.homePlace?.(agent, action.target));
      const active = action && !TERMINAL_ACTION_PHASES.has(action.phase);
      if (agent.lifePlan?.label && (!anchor || anchor.action !== agent.lifePlan.action
        || blockedActivity(agent, anchor))) agent.lifePlan = null;
      if (active && anchor && !blockedActivity(agent, anchor) && data.mapId === state.mapId && data.action === anchor.action && data.seat < anchor.seats) {
        agent.lifePlan = { ...data, target: action.target, minutes: anchor.minutes };
      }
      const held = active && agent.lifePlan && action.target === agent.lifePlan.target;
      if (breakVisit && !held) agent.lifePlan = breakVisit;
      const life = held || breakVisit ? agent.lifePlan : pickLifePlan(agent, nowUtcMs, lastEveryday);
      const destination = life && lifeTarget(life.target, agent);
      if (destination) {
        loc = destination; target = life.target;
        scheduleKey = `life:${life.action}:${target}`;
        agent.activityText = life.label || LIFE_ACTIVITY_TEXT[life.action] || agent.activityText;
        agent.strollTextAllowed = false;
      }
    }
    agent.sleeping = sleeping;
    agent.presence = intent === 'off_town' ? 'off_town' : 'town';
    if (intent === 'off_town' && agent.slotKey && state.occupied.get(agent.slotKey) === agent.agentKey) state.occupied.delete(agent.slotKey);
    // 演出层让位标记：FSM 承诺中的居民（作息/生活/避雨/钉点等待在飞）不由自然走动接管
    agent.fsmBusy = sleeping || intent !== 'wait' || target !== null
      || !!(action && !TERMINAL_ACTION_PHASES.has(action.phase));
  }
  const arrived = !!(agent && loc && !agent.path && chebyshev(agent, loc) <= (loc.radius ?? 2));
  // M2：需求快照（供生活规则评分）与生活计划（空闲动作 + 目标 + 时长）
  const needsSnapshot = state.world
    ? townNeeds().getNeeds(state.world.worldId, actor.actorId, nowUtcMs) : null;
  const lifePlan = agent?.lifePlan ?? null;
  const lifeDurationMin = lifePlan?.minutes ?? config.town.life.durationsMin[lifePlan?.action];
  if (arrived && (lifePlan?.label || intent === 'work')) agent.targetLocId = loc.id;
  if (lifePlan?.label && loc) {
    agent.activityText = (arrived ? '在' : '正去') + loc.name + ' · ' + lifePlan.label;
  }
  const facts = { actorId: actor.actorId, worldEpoch, intent, scheduleKey, target,
    targetExists: target === null || !!loc, arrived, locationKey: arrived ? target : null,
    allowsAction: !!agent && actor.participating && agent.encounterId === null && !isChatHeld(agent, nowUtcMs)
      && intent !== 'off_town',
    durationMs: lifeDurationMin ? lifeDurationMin * 60000 : 15 * 60000, minDurationMs: 60000,
    idleCommitted: target !== null,
    needsSatiety: needsSnapshot?.satiety, needsEnergy: needsSnapshot?.energy, needsSocial: needsSnapshot?.social,
    needsFun: needsSnapshot?.fun, needsComfort: needsSnapshot?.comfort, needsSecurity: needsSnapshot?.security,
    lifeAction: lifePlan?.action ?? '', lifeTarget: lifePlan?.target ?? null,
    lifeLabel: lifePlan?.label, lifeReason: lifePlan?.reason, lifeLocation: lifePlan?.locationName,
    lifeSeat: lifePlan?.seat, lifeMapId: state.mapId };
  const enriched = facts;
  if (!agent || hasOriginalTask
      || !enriched.allowsAction || enriched.intent !== 'wait' || enriched.target !== null
      || enriched.scheduleKey !== facts.scheduleKey) return enriched;
  // Do not change rules sleep semantics or an explicit night-owl preference here.
  const localMinute = townLocalTime(nowUtcMs).minuteOfDay;
  if (agent.kind === 'npc' && !agent.traits?.nightOwl && (localMinute >= 23 * 60 || localMinute < 6 * 60)) return enriched;
  const db = getDb();
  const binding = agent.kind === 'npc'
    ? db.prepare('SELECT home_location_id FROM town_npcs WHERE id=?').get(agent.refId)
    : db.prepare('SELECT home_location_id FROM town_characters WHERE character_id=? AND town_enabled=1').get(agent.refId);
  const homeRow = binding?.home_location_id ? db.prepare("SELECT id,key FROM town_locations WHERE id=? AND map_id=? AND kind='home'")
    .get(binding.home_location_id, state.map?.id) : null;
  const residence = state.behavior?.homes.find(h => h.id === resident?.homeId);
  const home = residence ? { ...residence, kind: 'home' } : state.locations.find(place => place.id === homeRow?.id && place.key === homeRow.key && place.kind === 'home');
  if (!home) return enriched;
  const shelter = createTownWeatherShelter({ db }).enrich({ actor,
    scope: { worldId: state.world.worldId, worldEpoch }, facts: enriched, weather: readTownWeather(nowUtcMs),
    sourceKey: getWeatherSourceKey(config.weather.city), home, hasOriginalTask, actionId: action?.id });
  if (shelter === enriched) return enriched;
  const atHome = !agent.path && chebyshev(agent, home) <= (home.radius ?? 2);
  agent.activityText = atHome ? '在自己家中避雨' : '正在回家避雨';
  return { ...shelter, idleCommitted: true, arrived: atHome, locationKey: atHome ? home.key : null };
}

/** 素材库 → 正/背spirit URL（齐备才有值） */
function spriteUrlsByKey(prefix, assets) {
  const dirs = ['down', 'up'];
  const byKey = new Map((assets || listAssets({})).map(a => [a.key, a]));
  const sprites = {};
  let ready = 0;
  for (const dir of dirs) {
    const a = byKey.get(`${prefix}${dir}`);
    if (a?.status === 'ready' && a.image_path) { sprites[dir] = a.image_path; ready++; }
  }
  return ready === dirs.length ? sprites : (ready > 0 ? sprites : null);
}

function readyAssetUrl(asset) {
  return asset?.status === 'ready' && asset.image_path ? asset.image_path : null;
}

/**
 * 角色的立绘来源链（与 NPC 立绘同口径：立绘始终以小镇素材为准）：
 * 小镇立绘 char_{id}_portrait → 关联居民的小镇立绘 npc_{npcId}_portrait → 酒馆立绘 characters.standing_url。
 * 邀约 NPC 转成的角色一开始没有自己的立绘，走中间这层复用原居民的立绘，不重复生图。
 */
function charPortraitUrl(characterId, { npcId = null, standingUrl = null } = {}) {
  return readyAssetUrl(getAssetsByKey([`char_${characterId}_portrait`])[0])
    || (npcId ? readyAssetUrl(getAssetsByKey([`npc_${npcId}_portrait`])[0]) : null)
    || standingUrl || null;
}

function characterStandingUrl(characterId) {
  return getDb().prepare('SELECT standing_url FROM characters WHERE id = ?').get(characterId)?.standing_url || null;
}

function homeLocationOfNpc(row) {
  if (row.home_location_id) {
    const loc = state.locations.find(l => l.id === row.home_location_id);
    if (loc) return loc;
  }
  return state.locations.find(l => l.kind === 'outdoor') || state.locations[0] || null;
}

function getHomeLocation(charId) {
  const db = getDb();
  const row = db.prepare(`
    SELECT tl.* FROM town_characters tc JOIN town_locations tl ON tl.id = tc.home_location_id
    WHERE tc.character_id = ?
  `).get(charId);
  if (row) return state.locations.find(l => l.id === row.id) || null;
  return state.locations.find(l => l.kind === 'outdoor') || state.locations[0] || null;
}

/** 由快照或就近锚点重建一个 agent 的位置并占用格子（尚未开镇时不建） */
function restoreAgent(agentKey, meta, savedRow, anchorLoc) {
  if (!state.map) return; // 无地图（向导模式）：只登记 meta，不落 agent
  const agent = {
    agentKey,
    actorId: meta.actorId,
    x: null, y: null,
    path: null, speed: config.town.npcSpeed, moveStartedAt: 0,
    targetLocId: null, slotKey: null,
    activityText: '', sleeping: false,
    encounterId: null,
    bubble: null,
    dirty: false,
    kind: meta.kind,
    refId: meta.refId,
    routine: null,
    traits: {},
  };
  if (agent.kind === 'npc') {
    const db = getDb();
    const row = db.prepare('SELECT * FROM town_npcs WHERE id = ?').get(meta.refId);
    if (row) {
      agent.routine = safeParseArray(row.routine_json);
      agent.traits = safeParseObject(row.traits_json);
    }
  }
  if (state.map) {
    const anchor = anchorLoc || state.locations[0] || { x: Math.floor(state.map.cols / 2), y: Math.floor(state.map.rows / 2), radius: 3 };
    if (savedRow && Number.isInteger(savedRow.grid_x) && Number.isInteger(savedRow.grid_y)
      && isWalkable(state.map.walkGrid, savedRow.grid_x, savedRow.grid_y)) {
      agent.x = savedRow.grid_x; agent.y = savedRow.grid_y;
      agent.activityText = savedRow.activity_text || '';
      agent.targetLocId = savedRow.current_location_id || null;
    } else {
      const cell = pickStandingCell(state.map.walkGrid, state.occupied, { x: anchor.x, y: anchor.y }, anchor.radius || 2)
        || { x: anchor.x, y: anchor.y };
      agent.x = cell.x; agent.y = cell.y;
      agent.targetLocId = anchorLoc?.id ?? null;
    }
    state.occupied.set(`${agent.x},${agent.y}`, agentKey);
    agent.slotKey = `${agent.x},${agent.y}`;
  }
  state.agents.set(agentKey, agent);
}

// ── L0 确定性移动 ──

function advanceAgent(agent, now) {
  if (advanceAgentPosition(agent, now) && agent.stroll?.targetKey) {
    // 游走到站：停留一段时间再换下一个目的地
    const loc = state.locations.find(l => l.key === agent.stroll.targetKey);
    if (loc && agent.targetLocId === loc.id) agent.stroll.restUntil = now + TOWN_STROLL_REST_MS;
  }
}

function advancePlayer(now) {
  const p = state.player;
  if (!p || !p.path || p.path.length === 0) return;
  const cells = ((now - p.moveStartedAt) / 1000) * p.speed;
  if (cells >= p.path.length) {
    const last = p.path[p.path.length - 1];
    p.x = last.x; p.y = last.y;
    p.path = null;
    persistPlayer();
  } else {
    const idx = Math.max(0, Math.floor(cells));
    const step = idx ? p.path[idx - 1] : (p.moveFrom || p);
    p.x = step.x; p.y = step.y;
  }
}

// 赴约时让后出发的人给先出发的人留地方。等角地图上 x-y 相同的两格会前后遮住。
// 只在场所原有的可达格中选择。狭窄门口没有第二格时，仍允许双方到场。
function availableLifeCell(place, partner) {
  const free = p => !state.occupied.has(p.x + ',' + p.y);
  const target = partner?.path?.at(-1) ?? partner;
  if (!target || chebyshev(target, place) > place.radius) return place.cells.find(free);
  const cells = place.cells.filter(free);
  const separation = p => Math.abs((p.x - target.x) - (p.y - target.y));
  return cells.find(p => separation(p) === 2 && chebyshev(p, target) <= 2)
    || cells.find(p => separation(p) > 0)
    || cells.find(p => chebyshev(p, target) > 0)
    || cells[0];
}

function assignTarget(agent, loc, now, { strictRadius = false } = {}) {
  if (!state.map || now < (agent.pathRetryAt || 0)) return false;
  const oldSlot = agent.slotKey;
  if (oldSlot && state.occupied.get(oldSlot) === agent.agentKey) state.occupied.delete(oldSlot);
  const partner = agent.lifeInvitation && currentAppointment(agent, now)?.key === loc.key ? state.player : null;
  const cell = loc.cells ? availableLifeCell(loc, partner)
    : pickStandingCell(state.map.walkGrid, state.occupied, { x: loc.x, y: loc.y }, loc.radius);
  const start = agent.x == null || agent.y == null
    ? (cell && { from: cell, cell, prefix: [], startedAt: now }) : playerRouteStart(agent, now);
  const tail = cell && start
    ? (start.cell.x === cell.x && start.cell.y === cell.y ? [] : findPath(state.map.walkGrid, start.cell, cell)) : null;
  if (!cell || tail === null || (strictRadius && chebyshev(cell, loc) > (loc.radius ?? 2))) {
    if (oldSlot) state.occupied.set(oldSlot, agent.agentKey);
    agent.pathRetryAt = now + 30000;
    agent.pathFailureReason = cell ? 'PATH_NOT_FOUND' : 'NO_STANDING_CELL';
    return false;
  }
  agent.slotKey = `${cell.x},${cell.y}`;
  state.occupied.set(agent.slotKey, agent.agentKey);
  agent.targetLocId = loc.id;
  agent.pathFailureReason = null;
  agent.pathRetryAt = 0;
  applyPlayerRoute(agent, start, tail);
  if (!agent.path.length) agent.path = null;
  agent.dirty = true;
  broadcastTownMove({ charId: agent.agentKey, from: start.from,
    path: agent.path || [], speed: agent.speed, startedAt: start.startedAt });
  return true;
}

/** 就地停走：清空剩余路径、占位格改到当前格，并向客户端广播空路径定格。 */
function stopAgentMovement(agent) {
  agent.path = null;
  agent.simulationMoveId = null;
  if (agent.slotKey && state.occupied.get(agent.slotKey) === agent.agentKey) state.occupied.delete(agent.slotKey);
  agent.slotKey = `${agent.x},${agent.y}`;
  if (agent.presence !== 'off_town') state.occupied.set(agent.slotKey, agent.agentKey);
  agent.dirty = true;
  broadcastTownMove({ charId: agent.agentKey, from: { x: agent.x, y: agent.y }, path: [], speed: agent.speed, startedAt: Date.now() });
}

// ── 对话驻留 ──
// 对话框打开期间把对方留在原地陪聊。租约制：客户端开窗时驻留、每 30s 续租、
// 关窗即释放；客户端失联（没释放）时租约到期，作息下一拍自动恢复正常走动。

const CHAT_HOLD_MS = 90_000;

function isChatHeld(agent, now = Date.now()) {
  return (Number.isSafeInteger(agent?.chatHoldUntil) && agent.chatHoldUntil > now) || isTownCarried(agent, now);
}

// ── 居民驱动：NPC 作息 / 入住角色日程投影 ──

function getRoutineSlot(agent, now) {
  const fallback = state.behavior?.residents.get(agent.agentKey)?.routine;
  const effective = state.localLife?.routine?.(agent);
  return findRoutineSlot(effective || (agent.routine?.length ? agent.routine : fallback), now, {
    timeZone: config.town.timeZone || 'Asia/Shanghai', offsetMinutes: agent.traits?.nightOwl ? 90 : 0,
  });
}

function locationFromKey(key) {
  if (!key) return null;
  if (key === 'home') return null; // 由调用方解析家
  return state.locations.find(l => l.key === key) || state.matcher(key) || null;
}

// ── 居民游走（纯演出层）：空闲居民的闲逛直接驱动走位，不产生 town_actions 行 ──

const TOWN_STROLL_PERIOD_MS = 30_000;    // 换游走目的地的时间桶
const TOWN_STROLL_REST_MS = 60_000;      // 到站后的停留时长

const strollHash = (key, seed) => {
  let h = seed >>> 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return h;
};

/** 当前时间桶的游走目的地（全镇非住宅地点）。桶内（以及行走中）重复调用必须稳定；
 * 雨天原地歇脚让位给避雨，深夜安静（nightOwl 特质或日程醒着的入驻角色除外）；
 * 正在前往/脚下的地点不重选，保证每个桶都真的迈步；
 * 到站后停留 TOWN_STROLL_REST_MS 再启程。供演出层 maintainStrollPass 消费。 */
function blockedActivity(agent, place, behavior = state.behavior) {
  const rules = behavior?.residents.get(agent.agentKey)?.needs;
  return place && rules?.length ? activityRestriction(rules, place, activePeriods(behavior.weather)) : '';
}

function pickStrollLocation(agent, nowUtcMs, { allowNight = false } = {}) {
  if (isRaining()) return null;
  const localMinute = townLocalTime(nowUtcMs).minuteOfDay;
  if (!agent.traits?.nightOwl && !allowNight && (localMinute >= 23 * 60 || localMinute < 6 * 60)) return null;
  const bucket = Math.floor((nowUtcMs + strollHash(agent.agentKey, 0) % TOWN_STROLL_PERIOD_MS) / TOWN_STROLL_PERIOD_MS);
  if (agent.path?.length || agent.stroll?.bucket === bucket) {
    return agent.stroll ? state.locations.find(l => l.key === agent.stroll.targetKey) || null : null;
  }
  if (!agent.stroll) {
    // 刚入场的居民先按兵不动，等各自相位边界再起步，避免重启/重载后全镇同时开走
    agent.stroll = { bucket, targetKey: null };
    return null;
  }
  // 到站停留中：原地不动，等 restUntil 过了再选下一个目的地
  if (Number.isSafeInteger(agent.stroll.restUntil) && nowUtcMs < agent.stroll.restUntil) return null;
  const candidates = state.locations.filter(l => l.kind !== 'home' && Number.isInteger(l.x) && Number.isInteger(l.y)
    && l.id !== agent.targetLocId && !blockedActivity(agent, state.behavior?.anchors.get(l.key))
    && Math.max(Math.abs(l.x - agent.x), Math.abs(l.y - agent.y)) > (l.radius ?? 2));
  const targetKey = candidates.length ? candidates[strollHash(agent.agentKey, bucket) % candidates.length].key : null;
  agent.stroll = { bucket, targetKey };
  return state.locations.find(l => l.key === targetKey) || null;
}

/**
 * 自然走动（纯演出）：空闲居民的闲逛由演出层直接驱动（assignTarget 寻路占位 +
 * advanceAgent 推进 + broadcastTownMove 广播），不产生任何 town_actions 行——
 * 游走是显示效果而非模拟事实。FSM 承诺中的居民（作息/生活/避雨/钉点在飞，
 * readSimulationFacts 打 fsmBusy 标）、相遇与驻聊中的居民让位；雨天与深夜
 * （pickStrollLocation 返回 null）就地歇脚。
 */
function maintainStrollPass(now) {
  if (!state.map) return;
  for (const agent of state.agents.values()) {
    if (!agent.actorId) continue;
    if (agent.simulationMoveId) { agent.strollWalk = false; continue; } // FSM 接管移动
    if (agent.fsmBusy || agent.sleeping || agent.presence === 'off_town'
      || agent.encounterId !== null || isChatHeld(agent, now)) {
      if (agent.strollWalk && agent.path) stopAgentMovement(agent); // 让位：放弃纯演出走位
      agent.strollWalk = false;
      continue;
    }
    const loc = pickStrollLocation(agent, now, { allowNight: agent.strollAllowNight === true });
    if (!loc) {
      if (agent.strollWalk && agent.path) stopAgentMovement(agent);
      agent.strollWalk = false;
      continue;
    }
    if (!agent.path && agent.targetLocId !== loc.id) {
      if (!assignTarget(agent, loc, now, { strictRadius: true })) { agent.strollWalk = false; continue; }
      agent.strollWalk = true;
    }
    if (agent.strollTextAllowed !== false) agent.activityText = '在镇上闲逛';
  }
}

// ── L1 规则触发 ──

const GREETINGS = [
  '（挥手）{player}，你好呀！',
  '哟，{player}！出来散步？',
  '今天天气真不错～',
  '（微笑点头）辛苦啦～',
  '{player}，要来{loc}坐坐吗？',
];

// 同一帧接下来的路过问候和偶遇不能覆盖赴约回应。
function acknowledgeVisit(agent, text, now, action) {
  // 两人正一起活动时，不再拉其中一方加入随机偶遇。到期即恢复，不延长排班或工作。
  if (action.payload?.activity && action.phase === 'running') {
    agent.visitUntil = action.dueAt;
    agent.visitLocation = agent.targetLocId;
  }
  agent.bubble = { text, until: now + 8000, outing: true };
  state.pairCooldown.set(pairKey(agent.agentKey, 'me'), now + 5 * 60_000);
  broadcastTownBubble({ charId: agent.agentKey, text, ttl: 8 });
}

function playerNearbyReactions(now) {
  if (!state.player || !state.map) return;
  for (const agent of state.agents.values()) {
    if (agent.kind !== 'npc' || agent.sleeping || agent.presence === 'off_town' || agent.encounterId !== null || isChatHeld(agent, now)) continue;
    if (agent.x === null || agent.path !== null || agent.bubble?.until > now) continue;
    if (chebyshev(agent, state.player) > 1) continue;
    const key = pairKey(agent.agentKey, 'me');
    if ((state.pairCooldown.get(key) ?? 0) > now) continue;

    const meta = state.meta.get(agent.agentKey);
    if (!meta) continue;
    const loc = activityLocation(agent.targetLocId);
    const tpl = state.localLife?.greeting(agent, now) || GREETINGS[Math.floor(Math.random() * GREETINGS.length)];
    const text = tpl
      .replaceAll('{player}', state.player.displayName)
      .replaceAll('{loc}', loc?.name || '店里');
    agent.bubble = { text, until: now + 8_000 };
    broadcastTownBubble({ charId: agent.agentKey, text, ttl: 8 });
    // 问候冷却 5 分钟（比相遇冷却短，不写库）
    state.pairCooldown.set(key, now + 5 * 60_000);
  }
}

function scanEncounters(now) {
  if (state.encounters.size >= config.town.maxActiveEncounters) return;
  if (now - (state.lastEncounterStartAt ?? 0) < config.town.encounterMinStartGapMin * 60_000) return;

  // 按 POI 分组（仅统计已到站、睡醒、空手的居民）；成员按 agentKey 排序，
  // 保证同一快照下配对顺序稳定（配合确定性随机域，相遇判定可复现）
  const groups = new Map();
  for (const agent of state.agents.values()) {
    if (agent.encounterId !== null || isChatHeld(agent, now) || agent.sleeping || agent.presence === 'off_town') continue;
    if (agent.path !== null || agent.targetLocId === null) continue;
    if ((agent.bubble?.outing && agent.bubble.until > now)
      || (agent.visitUntil > now && agent.visitLocation === agent.targetLocId)) continue;
    if (agent.x === null || agent.y === null) continue;
    if (!groups.has(agent.targetLocId)) groups.set(agent.targetLocId, []);
    groups.get(agent.targetLocId).push(agent);
  }
  for (const members of groups.values()) {
    members.sort((a, b) => (a.agentKey < b.agentKey ? -1 : a.agentKey > b.agentKey ? 1 : 0));
  }

  let startedThisTick = 0;
  for (const [locId, members] of groups) {
    if (members.length < 2) continue;
    const loc = activityLocation(locId);
    if (!loc) continue;
    for (let i = 0; i < members.length && startedThisTick === 0 && state.encounters.size < config.town.maxActiveEncounters; i++) {
      for (let j = i + 1; j < members.length && startedThisTick === 0; j++) {
        const a = members[i];
        const b = members[j];
        if (chebyshev(a, b) > 2) continue;

        const key = pairKey(a.agentKey, b.agentKey);
        if ((state.pairCooldown.get(key) ?? 0) > now) continue;

        const related = state.relationships.has(key);
        let prob = related ? config.town.encounterRelatedProb : config.town.encounterStrangerProb;
        const moodA = a.kind === 'char' ? state.moods.get(a.refId) : null;
        const moodB = b.kind === 'char' ? state.moods.get(b.refId) : null;
        const withdrawn = (m) => m && (m.valence < -0.35 || m.arousal > 0.8);
        if (withdrawn(moodA)) prob *= 0.4;
        if (withdrawn(moodB)) prob *= 0.4;

        // M1：性格修正相遇倾向（外向者更愿意碰面）；缺档案时回退中性 0.5 → 因子 1
        if (state.world) {
          const profiles = townNeeds().getProfiles(state.world.worldId, [a.actorId, b.actorId].filter(Boolean));
          prob *= pairEncounterFactor(
            profiles.get(a.actorId)?.personality,
            profiles.get(b.actorId)?.personality);
          // M3：关系反馈——越熟/好感越高越容易碰面（下一步决策读上一次结算的关系）
          if (a.actorId && b.actorId) {
            const rels = townRelationships();
            const factorA = relationshipEncounterFactor(rels.listOutgoing(state.world.worldId, a.actorId).get(b.actorId));
            const factorB = relationshipEncounterFactor(rels.listOutgoing(state.world.worldId, b.actorId).get(a.actorId));
            prob *= (factorA + factorB) / 2;
          }
        }

        // 确定性随机域：同一世界种子、同一对居民、同一分钟桶内判定恒定，
        // 相同测试快照与输入可复现（演出类随机仍用 Math.random，不影响世界事实）
        const draw = encounterScanRandom({
          seed: state.world?.seed ?? null,
          mapId: state.mapId,
          pair: key,
          bucket: Math.floor(now / 60_000),
        });
        if (a.lifePlan?.action === 'gather' || b.lifePlan?.action === 'gather') prob = Math.max(prob, 0.55);
        // 共同活动和街头偶遇共用同一对居民的间隔，避免刚分开又被旧相遇系统拉回去加一次好感。
        if (draw < prob && (!state.localLife || state.localLife.canChat(a, b, now))) {
          startEncounter(a, b, loc, now);
          startedThisTick++;
        }
      }
    }
    if (startedThisTick > 0) break;
  }
}

function startEncounter(a, b, loc, now) {
  const db = getDb();
  const result = db.prepare(
    'INSERT INTO town_encounters (map_id, char_a, char_b, location_id, status) VALUES (?, ?, ?, ?, ?)'
  ).run(state.map.id, encodeAgentId(a.agentKey), encodeAgentId(b.agentKey), loc.prop ? null : loc.id, 'chatting');

  const enc = {
    generation: state.generation,
    id: Number(result.lastInsertRowid),
    a: a.agentKey, b: b.agentKey,
    locationId: loc.id, location: loc,
    messages: [],
    startedAt: now,
    endAt: now + 45_000,
    timeouts: [],
  };
  state.encounters.set(enc.id, enc);
  a.encounterId = enc.id;
  b.encounterId = enc.id;
  a.dirty = b.dirty = true;
  // 相遇打断生活计划（正在赶路/用餐的居民先社交）：结束后由决策层重新评估
  a.lifePlan = b.lifePlan = null;
  state.lastEncounterStartAt = now;

  broadcastTownEncounterStart({
    id: enc.id, a: a.agentKey, b: b.agentKey,
    locationId: loc.id, gridX: loc.x, gridY: loc.y,
  });
  const nameA = state.meta.get(a.agentKey)?.displayName || a.agentKey;
  const nameB = state.meta.get(b.agentKey)?.displayName || b.agentKey;
  console.log(`[town] encounter #${enc.id}: ${nameA} × ${nameB} @ ${loc.name}`);

  // 初见只照面。见过后才有寒暄，熟人会驻足长谈，不依赖模型消息条数。
  const actorA = state.meta.get(a.agentKey)?.actorId;
  const actorB = state.meta.get(b.agentKey)?.actorId;
  const rel = actorA && actorB && townRelationships().getRelationship(state.world.worldId, actorA, actorB);
  if (rel?.familiarity > 0 && rel.conflict < 50) {
    enc.resultCode = rel.familiarity >= 15 ? 'chat' : 'brief_chat';
    enc.endAt = now + (enc.resultCode === 'chat' ? 120_000 : 60_000);
    const greetings = {
      warm: ['这里暖和多了。', '往里挪挪，一起吧。'],
      cool: ['这里有风，要歇会儿吗？', '好，等凉快一点再走。'],
      gather: ['正想找个人说说话。', '我刚好有空。'],
      practice: ['刚才那一步是怎么做的？', '来，我慢一点再做一次。'],
      tend: ['这几天又长高了。', '上回你来的时候还小呢。'],
      style: ['你觉得哪种更衬我？', '要不看看另一款？'],
      listen: ['最近镇上有什么新鲜事？', '我也正打算来听听。'],
    };
    const activity = state.behavior?.anchors.get(loc.key);
    const lines = greetings[activity?.action] || (enc.resultCode === 'chat'
      ? ['你也常来这里吗？', '是啊，偶尔会来走走。'] : ['又见面了！', '今天也顺利呀。']);
    for (const [i, agent] of [a, b].entries()) {
      agent.bubble = { text: lines[i], until: now + 8_000 };
      broadcastTownBubble({ charId: agent.agentKey, text: lines[i], ttl: 8 });
    }
  }
}

function endEncounter(enc, now) {
  const db = getDb();
  state.encounters.delete(enc.id);
  for (const t of enc.timeouts) clearTimeout(t);

  for (const agentKey of [enc.a, enc.b]) {
    const agent = state.agents.get(agentKey);
    if (agent && agent.encounterId === enc.id) {
      agent.encounterId = null;
      agent.dirty = true;
    }
  }
  state.pairCooldown.set(pairKey(enc.a, enc.b), now + config.town.encounterCooldownHours * 3600_000);

  // M0 规则结算先行：结构化结果 + 模板摘要 + 经历事件在同一事务落库；
  settleEncounterFacts(enc, now);
  broadcastTownEncounterEnd({ id: enc.id });

}

/** 相遇收尾的规则结算：结果代码 + 模板摘要 + 经历事件，单事务原子落库。 */
function settleEncounterFacts(enc, now) {
  try {
    const db = getDb();
    const metaA = state.meta.get(enc.a);
    const metaB = state.meta.get(enc.b);
    const endUtcMs = Number.isFinite(enc.endAt) ? Math.min(enc.endAt, now) : now;
    const outcome = settleEncounterOutcome({
      resultCode: enc.resultCode ?? 'silent_pass',
      durationMs: Math.max(0, endUtcMs - enc.startedAt),
      nowUtcMs: now,
    });
    const summary = templateEncounterSummary({
      outcome,
      nameA: metaA?.displayName || enc.a,
      nameB: metaB?.displayName || enc.b,
      locationName: enc.location?.name || '小镇',
    });
    db.transaction(() => {
      // outcome_json 为空的行才写模板摘要：已有摘要的历史行保持原文（不批量改写旧文本）
      db.prepare(`UPDATE town_encounters SET status = 'done', ended_at = ?,
        summary = CASE WHEN outcome_json IS NULL THEN ? ELSE summary END, outcome_json = ?
        WHERE id = ?`)
        .run(new Date(now).toISOString().slice(0, 19).replace('T', ' '), summary, JSON.stringify(outcome), enc.id);
      const actorIds = appendEncounterExperience(enc, summary, outcome, now);
      if (!actorIds) return;
      const sharedActivity = state.localLife?.meeting(enc, now);
      applyEncounterNeedEffects(state.world?.worldId, actorIds, enc.id, outcome, now, sharedActivity);
    })();
  } catch (err) {
    console.warn('[town] encounter settlement failed:', err?.message || err);
  }
}

/**
 * 相遇的需求反馈（M1 闭环之一）：社交需求按结果代码恢复，愉快交谈留下一条
 * 有来源的心情影响项。以 encounter:{id} 为来源键，同一相遇只生效一次。
 */
function applyEncounterNeedEffects(worldId, actorIds, encounterId, outcome, nowUtcMs, sharedActivity = false) {
  if (!worldId || !actorIds || actorIds.length !== 2) return;
  const cfg = config.town.needs.recovery;
  const social = cfg.encounterSocial[outcome.resultCode] ?? 0;
  const needs = townNeeds();
  for (const actorId of actorIds) {
    try {
      if (social > 0) {
        // 同一相遇只结算一次由调用方保证（结算事务 + 事件存在性检查），不需要来源台账
        needs.applyNeedEffects({ worldId, actorId, effects: { social }, nowUtcMs });
      }
    } catch (err) {
      console.warn('[town] encounter need effects failed:', err?.message || err);
    }
  }
  // M3：相遇 → 双向关系增量（熟悉/好感），来源幂等 + 每日上限防刷
  const socialCfg = config.town.social;
  const relEffects = {
    familiarity: socialCfg.familiarityPerOutcome[outcome.resultCode] ?? 0,
    // 同一次相聚已按本地礼俗结算过好感，基础相遇只补熟悉度。
    affection: sharedActivity ? 0 : socialCfg.affectionPerOutcome[outcome.resultCode] ?? 0,
  };
  if (relEffects.familiarity > 0 || relEffects.affection > 0) {
    try {
      townRelationships().applyMutualEffects({ worldId, actorIds, effects: relEffects, nowUtcMs });
    } catch (err) {
      console.warn('[town] encounter relationship effects failed:', err?.message || err);
    }
  }
  // M5：社交目标进度（熟悉度增长即有效社交）
  if (relEffects.familiarity > 0 && actorIds.length === 2) {
    for (const actorId of actorIds) {
      try {
        townGoals().applyProgress({ worldId, actorId, sourceKey: `encounter:${encounterId}`,
          kind: 'social', amount: relEffects.familiarity,
          nowUtcMs, localDay: Math.floor(nowUtcMs / 86400000) });
      } catch (err) {
        console.warn('[town] social goal progress failed:', err?.message || err);
      }
    }
  }
}

function expireEncounters(now) {
  for (const enc of [...state.encounters.values()]) {
    if (now >= enc.endAt) endEncounter(enc, now);
  }
}

/** 相遇经历事件：只追加不校验内容（校验由 validators 与 townExperienceService 承担）。 */
let encounterEvents = null;
function encounterEventService() {
  if (!encounterEvents) {
    encounterEvents = createTownEventService({
      db: getDb(), clock: { now: Date.now },
      getWorldEpoch: worldId => createTownActorRegistry(getDb()).getWorldEpoch(worldId),
      validators: {
        'town.encounter.happened': payload => !!payload && Number.isSafeInteger(payload.encounterId)
          && payload.encounterId > 0 && typeof payload.summary === 'string'
          && payload.summary.trim().length > 0 && payload.summary.length <= 200,
      },
    });
  }
  return encounterEvents;
}

/** M1 需求/性格/情绪服务单例（纯同步规则层） */
let needsRuntime = null;
function townNeeds() {
  if (!needsRuntime) needsRuntime = createTownNeedsService({ db: getDb(), needsConfig: config.town.needs });
  return needsRuntime;
}

/** M3 有向关系服务单例 */
let relationshipRuntime = null;
function townRelationships() {
  if (!relationshipRuntime) {
    relationshipRuntime = createTownRelationshipService({ db: getDb(), socialConfig: config.town.social });
  }
  return relationshipRuntime;
}

/** M4 基础经营服务单例（账务全部走 economyService 复式账本） */
let businessRuntime = null;
function townBusiness() {
  if (!businessRuntime) {
    businessRuntime = createTownBusinessService({ db: getDb(), registry: createTownActorRegistry(getDb()),
      businessConfig: config.town.economy });
  }
  return businessRuntime;
}

/** M5 目标/技能/习惯服务单例 */
let goalRuntime = null;
function townGoals() {
  if (!goalRuntime) {
    goalRuntime = createTownGoalService({ db: getDb(), goalConfig: config.town.goals });
  }
  return goalRuntime;
}

/** M6 事件导演服务单例 */
let directorRuntime = null;
function townDirector() {
  if (!directorRuntime) {
    directorRuntime = createTownDirectorService({ db: getDb(), directorConfig: config.town.director });
  }
  return directorRuntime;
}

/**
 * 相遇经历入账：M0 起以规则结算的结构化结果为来源（interactionType/resultCode/ruleVersion
 * 随事件携带，消费侧与行上 outcome_json 互相印证）。同一 encounterId 只入账一次；
 * 必须在结算事务内调用，append 失败会整体回滚。
 */
function appendEncounterExperience(enc, summary, outcome, occurredAt) {
  const world = state.world;
  const actorIds = [enc.a, enc.b].map(key => state.meta.get(key)?.actorId).filter(Boolean);
  if (!world || actorIds.length !== 2) return null;
  const events = encounterEventService();
  if (events.get(`encounter:${enc.id}`)) return null; // 已结算过：同一来源不重复入账
  events.append({
    eventId: `encounter:${enc.id}`, worldId: world.worldId, worldEpoch: world.epoch,
    type: 'town.encounter.happened', occurredAt,
    actorIds, locationKey: enc.location?.key || null,
    source: { system: 'town.encounters', entityId: `encounter:${enc.id}` },
    payload: {
      encounterId: enc.id, summary: String(summary).slice(0, 200),
      interactionType: outcome.interactionType, resultCode: outcome.resultCode, ruleVersion: outcome.ruleVersion,
    },
  }, [TOWN_EXPERIENCE_CONSUMER]);
  return actorIds;
}

function maybeStatusBubbles(now) {
  if (now - state.lastBubbleBatchAt < config.town.statusBubbleIntervalMin * 60_000) return;
  state.lastBubbleBatchAt = now;
  let left = 3;
  for (const a of state.agents.values()) {
    if (a.presence === 'off_town' || a.encounterId || a.bubble?.until > now || isChatHeld(a, now)) continue;
    const text = a.sleeping ? '呼……' : a.activityText?.slice(0, 14);
    if (!text) continue;
    a.bubble = { text, until: now + 6_000 };
    broadcastTownBubble({ charId: a.agentKey, text, ttl: 6 });
    if (--left === 0) break;
  }
}

// ── 情绪缓存 ──

function refreshMoods() {
  try {
    const db = getDb();
    const rows = db.prepare(`
      SELECT conversation_id, valence, arousal, dominance, dominant_emotion
      FROM emotion_snapshots
    `).all();
    const latest = new Map();
    for (const r of rows) {
      const m = r.conversation_id?.match(/^char_(\d+)$/);
      if (!m) continue;
      const charId = Number(m[1]);
      latest.set(charId, {
        valence: r.valence ?? 0,
        arousal: r.arousal ?? 0.5,
        dominance: r.dominance ?? 0.5,
        dominantEmotion: r.dominant_emotion || '',
        updatedAt: Date.now(),
      });
    }
    state.moods = latest;
    state.lastMoodRefreshAt = Date.now();
  } catch { /* 情绪系统关闭时无情绪修正 */ }
}

// ── 持久化 ──

function persistAgent(agent) {
  try {
    getDb().prepare(`
      INSERT INTO town_agent_state (agent_key, map_id, grid_x, grid_y, path_json, current_location_id, activity_text, updated_at)
      VALUES (?, ?, ?, ?, '[]', ?, ?, CURRENT_TIMESTAMP)
      ON CONFLICT(agent_key, map_id) DO UPDATE SET
        grid_x = excluded.grid_x, grid_y = excluded.grid_y,
        current_location_id = excluded.current_location_id,
        activity_text = excluded.activity_text,
        updated_at = CURRENT_TIMESTAMP
    `).run(
      agent.agentKey, state.mapId, agent.x, agent.y,
      agent.targetLocId < 0 ? null : agent.targetLocId, agent.activityText,
    );
    agent.dirty = false;
  } catch { /* 快照落库失败可容忍 */ }
}

function persistAllAgents() {
  for (const agent of state.agents.values()) persistAgent(agent);
}

function persistPlayer() {
  try {
    const player = state.player;
    if (!player) return;
    getDb().prepare('UPDATE town_players SET grid_x = ?, grid_y = ?, map_id = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
      .run(player.x, player.y, state.mapId, 'me');
    getDb().prepare(`
      INSERT INTO town_agent_state (agent_key, map_id, grid_x, grid_y, path_json, current_location_id, activity_text, updated_at)
      VALUES ('me', ?, ?, ?, '[]', NULL, '', CURRENT_TIMESTAMP)
      ON CONFLICT(agent_key, map_id) DO UPDATE SET
        grid_x = excluded.grid_x, grid_y = excluded.grid_y, updated_at = CURRENT_TIMESTAMP
    `).run(state.mapId, player.x, player.y);
  } catch { /* 可容忍 */ }
}

// ── tick 主循环 ──

function tick(nowMs = null) {
  if (!shared.running) return;
  // 显式 nowMs 供无界面模拟入口（townHeadlessSim）注入虚拟时钟；常规路径走宿主时钟
  const now = Number.isSafeInteger(nowMs) ? nowMs : Date.now();
  // 逐图驱动：每张图各自走位、上下班、结算；演出只在聚焦图跑
  for (const rt of [...runtimes.values()]) {
    withRuntime(rt, () => {
      try {
        tickRuntime(rt, now);
      } catch (err) {
        console.error(`[town] tick failed (map ${rt.mapId}):`, err?.message || err);
      }
    });
  }
  broadcastTownPing();
}

/** 单张图的一拍：无 LLM 的模拟对每张图都跑，演出类只在聚焦图跑 */
function tickRuntime(rt, now) {
  if (!shared.running || !rt.map) return; // 尚未开镇的图：等向导初始化
  const focused = isMapFocused(rt.mapId);
  if (now - rt.lastMoodRefreshAt > 5 * 60_000) refreshMoods();
  synchronizeMembership();
  for (const agent of rt.agents.values()) {
    advanceAgent(agent, now);
  }
  tickTownSimulation(now);
  maintainStrollPass(now);
  maintainTownLife();
  settleMapNeeds(now);
  maintainBusinessPass(now);
  maintainGoalPass(now);
  maintainDirectorPass(now);
  broadcastTownStateUpdated({ reason: 'simulation_tick' });
  advancePlayer(now);
  playerNearbyReactions(now);
  scanEncounters(now);
  expireEncounters(now);
  if (focused) {
    maybeStatusBubbles(now);
  }
  for (const agent of rt.agents.values()) {
    if (agent.dirty) persistAgent(agent);
  }
}

// ── 模拟子时钟 ──
// 主 tick 默认 60 秒一跳，跟不上 15 秒的游走桶，也不够及时确认到达/换目标。
// 这里用更快的间隔只驱动模拟引擎本身（不做天气、相遇、广播状态等重活）。

const TOWN_SIM_SUBTICK_MS = 5000;

function simSubTick() {
  if (!shared.running) return;
  for (const rt of [...runtimes.values()]) {
    if (!rt.map) continue;
    withRuntime(rt, () => {
      try {
        tickTownSimulation();
        maintainStrollPass(Date.now());
      } catch (err) {
        console.error(`[town] sim subtick failed (map ${rt.mapId}):`, err?.message || err);
      }
    });
  }
}

// ── 对外 API ──

/**
 * 场景快照。不传 mapId 时返回玩家当前那张图（既有多数调用点的口径）；
 * 传 mapId 可取任意 ready 图（出行面板预载目标图），但只有玩家所在地图带 player。
 */
export function getTownState(mapId = null) {
  const rt = mapId == null ? (focusedRuntime() || firstRuntime()) : (runtimes.get(Number(mapId)) || null);
  if (!rt) return emptyTownState();
  return withRuntime(rt, () => buildTownState(rt));
}

function emptyTownState() {
  const now = Date.now();
  return {
    enabled: config.features.town,
    worldId: shared.world?.worldId || null,
    worldEpoch: shared.world?.epoch || null,
    stateVersion: 0,
    initialized: false,
    serverTime: now,
    tickSeconds: config.town.tickSeconds,
    mapId: null,
    map: null,
    locations: [],
    agents: [],
    awayAgents: [],
    encountersActive: [],
    player: null,
    playerRevision: shared.playerRevision,
    weather: readTownWeather(now),
  };
}

function outingResident(npc) {
  const rt = focusedRuntime();
  if (!rt?.behavior || rt.mapId !== npc.map_id) return null;
  return rt.agents.get('npc:' + npc.id) || rt.agents.get('char:' + npc.character_id);
}

/** 同一底图上的真实去处，优先个人喜好与当下习俗，定下约定前再次检查地点。 */
export function getOutingOptions(npc, { all = false } = {}) {
  const agent = outingResident(npc);
  if (!agent) return null;
  const behavior = focusedRuntime().behavior;
  // 按天计算的邀请次数跨过午夜会重置，未履行的约定仍保留到见面或到期。
  if (!all && currentAppointment(agent, Date.now(), behavior)) return [];
  const profile = behavior.residents.get(agent.agentKey);
  const active = activePeriods(behavior.weather || readTownWeather());
  const life = focusedRuntime().localLife;
  const now = Date.now();
  const inputs = { profile, ...life?.motives(agent, now) };
  const familiar = life?.familiarPlace(agent, now);
  const choices = behavior.places.map(p => {
    const motive = placeMotive(p, active, inputs);
    if (!motive || (!all && !motive.urgent && p.action === profile?.groupInfo?.avoid)) return null;
    const custom = behavior.customs.find(c => c.action === p.action && active.has(c.when))?.name || '';
    const present = !agent.path && agent.targetLocId === p.id && chebyshev(agent, p) <= p.radius;
    const score = motive.bonus + (motive.urgent ? 60 : 0) + (present ? 32 : 0) + (profile?.favorite === p.action ? 20 : 0) + (custom ? 25 : 0)
      + (profile?.motive === EVERYDAY_ACTIONS[p.action]?.motive ? 10 : 0) - chebyshev(p, agent) * 0.5;
    const revisit = !motive.urgent && familiar === p.key && !life?.closed(p.key);
    const purpose = !motive.urgent && (life?.closed(p.key) ? life.help(p, now) : life?.invitation(agent, p, now));
    const companion = !motive.urgent && !purpose && p.seats >= 2 && inputs.company?.get(p.key)?.companion;
    const lesson = !motive.urgent && !companion && !purpose && p.key === inputs.path?.aim?.key ? inputs.path.aim.entry : '';
    const market = inputs.market?.get(p.key);
    const habit = !motive.urgent && !lesson && (market?.priority ? market.reason
      : p.action === inputs.path?.budget?.action ? inputs.path.budget.label : '');
    const help = purpose || (!motive.urgent && !lesson && !companion && !p.prop && life?.help(p, now));
    return { target: p.key, assetKey: p.assetKey, action: p.action, name: p.name, label: motive.label, custom,
      score: score + (purpose?.kind === 'family' ? 22 : purpose ? 12 : 0) + (revisit ? 12 : 0),
      ...(revisit ? { revisit: true } : {}),
      ...(lesson ? { lesson } : {}), ...(habit && !companion && !help ? { habit } : {}),
      ...(companion ? { companion } : {}), ...(help ? { help } : {}), ...(motive.urgent ? { reason: motive.reason } : {}) };
  }).filter(Boolean).sort((a,b) => b.score - a.score || a.target.localeCompare(b.target));
  if (all) return choices;
  const first = choices[0];
  const other = choices.filter(p => p.action !== first.action && p.name !== first.name && (!p.help || p.help.kind !== first.help?.kind));
  const second = (first?.help?.kind !== 'reopen' && choices.find(p => p.help?.kind === 'reopen'))
    || (first?.help?.kind !== 'family' && choices.find(p => p.help?.kind === 'family'))
    || (first?.help?.kind !== 'practice' && choices.find(p => p.help?.kind === 'practice'))
    || (!first?.lesson && choices.find(p => p !== first && p.name !== first?.name && p.lesson))
    || (!first?.companion && other.find(p => p.companion))
    || (!first?.help && other.find(p => p.help)) || other[0];
  return [first, second].filter(Boolean).map(({ score, ...choice }) => choice);
}

export function clearLifeInvitation(id, mapId) {
  const rt = runtimes.get(mapId);
  if (!rt) return;
  for (const agent of rt.agents.values()) {
    if (agent.lifeInvitation?.lifeId !== id) continue;
    agent.lifeInvitation = null;
    withRuntime(rt, () => broadcastTownStateUpdated({ reason: 'resident_cancelled' }));
    break;
  }
}

export function agreeLifeInvitation(id, choice) {
  const rt = focusedRuntime();
  if (!shared.running || !rt?.localLife || rt.behavior.schema < 5 || !config.features.town) return null;
  const result = withRuntime(rt, () => rt.localLife.agree(id,choice,Date.now()));
  if (result) broadcastTownStateUpdated({ reason: 'resident_invitation' });
  return result;
}

export function acceptTownOuting(npc, outing) {
  const agent = outingResident(npc);
  if (agent) {
    agent.lifeInvitation = outing;
    broadcastTownStateUpdated({ reason: 'outing_accepted' });
  }
}

function currentAppointment(agent, now, behavior = state.behavior) {
  const invitation = agent?.lifeInvitation;
  if (!invitation || invitation.until <= now) return null;
  if (invitation.lifeId && behavior?.schema < 5) return null;
  const place = behavior?.anchors.get(invitation.target);
  if (!place || place.action !== invitation.action || (invitation.assetKey && place.assetKey !== invitation.assetKey)) return null;
  return place;
}

/** 只有两人实际在场时才计一次相约见面。完成前离镇或个人爽约不扣关系。 */
function settleOuting(agent, action, now) {
  const place = currentAppointment(agent, now);
  if (!place || blockedActivity(agent, place) || place.key !== action.target) return;
  const atWork = action.type === 'work_shift' && agent.lifeInvitation.duringShift;
  if (!atWork && 'life_' + place.action !== action.type) return;
  const invitation = agent.lifeInvitation;
  const playerId = shared.actors.get('me')?.actorId;
  if (state.player) advancePlayer(now);
  const met = !!(state.player && playerId && !state.player.path?.length && !agent.path?.length
    && chebyshev(agent, place) <= place.radius && chebyshev(state.player, place) <= place.radius);
  if (invitation.lifeId) {
    // 玩家还没到时，居民照常生活，稍后再找空档。截止前不会把第一次错过当作爽约。
    if (!met) {
      if (!atWork && action.phase === 'completed') invitation.resumeAt = now + 30 * 60000;
      return;
    }
    if (agent.targetLocId !== place.id || agent.sleeping || agent.presence === 'off_town') return;
    const result = state.localLife?.meet(agent, place, playerId, now);
    agent.lifeInvitation = null;
    if (result) {
      acknowledgeVisit(agent, result, now, action);
      broadcastTownStateUpdated({ reason: 'resident_meeting' });
    }
    return;
  }
  if (!met && action.phase !== 'completed') return;
  const db = getDb();
  const name = state.meta.get(agent.agentKey)?.displayName || '对方';
  let extra = '';
  let line = met ? '你和' + name + '在' + place.name + '碰了面' + (invitation.lesson ? '。' : '，一起' + invitation.label + '。')
    : name + '如约去了' + place.name + '，这回没能碰上你。';
  const changed = db.transaction(() => {
    const result = db.prepare(`UPDATE town_npc_event_history SET narrative_json=json_remove(narrative_json,'$.outing'),
      conclusion=?,summary=? WHERE id=? AND world_id=? AND world_epoch=? AND event_type_key='town.outing'
      AND json_extract(narrative_json,'$.mapId')=? AND json_extract(narrative_json,'$.outing.eventId')=?`)
      .run(line, line, invitation.eventId, state.world.worldId, state.world.epoch, state.mapId, invitation.eventId);
    if (met && result.changes) {
      townRelationships().applyMutualEffects({ worldId: state.world.worldId,
        actorIds: [playerId, agent.actorId], effects: { trust: 2, affection: 1 }, nowUtcMs: now });
      if (invitation.help || invitation.companion || invitation.lesson) extra = state.localLife?.assist(agent, place, invitation, now) || '';
      state.localLife?.rememberOuting(agent, place, invitation, extra, now);
      if (extra) {
        line += extra;
        db.prepare('UPDATE town_npc_event_history SET conclusion=?,summary=? WHERE id=?').run(line, line, invitation.eventId);
      }
    }
    return !!result.changes;
  }).immediate();
  agent.lifeInvitation = null;
  if (met && changed) {
    const text = extra || '你来啦！一起' + invitation.label + '吧。';
    acknowledgeVisit(agent, text, now, action);
  }
  if (changed) broadcastTownStateUpdated({ reason: 'outing_finished' });
}

/** 对话读取和地图相同的有效约定与个人偏好，不生成独立的故事或地点。 */
export function residentLifeHistory(actorId) {
  return focusedRuntime()?.localLife?.history(actorId) || [];
}

export function residentMemories(actorId) {
  return focusedRuntime()?.localLife?.memories(actorId) || [];
}

// 只过滤这次对话能提及的内容，家里的状态、原本的心愿和玩家的个人回忆仍然保留。
function localConversation(rt, agent) {
  const life = rt.localLife?.resident(agent, Date.now());
  if (life && rt.behavior.playerMemory?.privateLife) {
    delete life.household;
    if (life.wish?.kind === 'home') delete life.wish;
    else if (life.wish?.memory?.kind === 'home') delete life.wish.memory;
  }
  return life;
}

export function townDialogueLife(mapId, agentKey) {
  const rt = focusedRuntime();
  const agent = rt?.mapId === mapId && rt.agents.get(agentKey);
  if (!agent || rt.behavior?.schema < 3 || !rt.localLife) return null;
  return { ...localConversation(rt, agent), home: rt.behavior.playerMemory?.privateLife ? '' : rt.behavior.residents.get(agentKey)?.homeName,
    activity: agent.activityText };
}

export function residentDayTopics(agentKey) {
  const rt = focusedRuntime();
  const agent = rt?.agents.get(agentKey);
  if (!agent) return [];
  const daily = agent.activityText?.startsWith('在') && !agent.activityText.includes(' · ')
    ? '我正' + agent.activityText + '。' : '你来得正好，我也想找个人说说话。';
  const behavior = rt.behavior;
  if (!behavior) return [daily];
  const lines = [];
  const appointment = currentAppointment(agent, Date.now(), behavior);
  if (appointment) {
    const ready = agent.lifePlan?.target === appointment.key && !agent.path?.length && chebyshev(agent, appointment) <= appointment.radius;
    const blocked = blockedActivity(agent, appointment, behavior);
    lines.push(blocked ? '咱们约的地方我记着呢。这会儿得等等，咱们说好「' + blocked + '」。' : ready ? '我到' + appointment.name + '啦，就在这儿等你。'
      : '还记得咱们的约定吧？等我有空，就去' + appointment.name + '找你。');
  }
  const last = agent.lastEveryday;
  const visited = last && Date.now() - last.at < 3 * 3600000 && behavior.anchors.get(last.target);
  if (visited && visited.action === last.action) {
    lines.push('我刚去过' + visited.name + '。在那里' + (last.label || visited.label) + '，时间过得真快。');
  }
  const profile = behavior.residents.get(agent.agentKey);
  const life = localConversation(rt, agent);
  if (life?.memory) lines.splice(appointment ? 1 : 0, 0, life.memory.greeting);
  const low = life?.conditions.find(c => c.low);
  if (low) lines.push('我的' + low.name + '有点跟不上了，' + (low.wait ? '得等到' + low.wait + '再去' : '想去') + low.place + low.label + '。');
  const taboo = life?.conditions.find(c => c.taboo);
  if (taboo) lines.push('今天出门得记着「' + taboo.taboo + '」，等合适的时候再去吧。');
  if (life?.wish) {
    const w = life.wish;
    lines.push((w.memory && !w.memory.success ? '前阵子' + w.memory.reason + '。' : '') + '我想' + w.name + '。'
      + (w.progress ? w.unit === '天' ? '已经坚持' + w.progress + '天了。' : '已经有些进展了。' : '正打算找个机会试试。'));
  }
  if (life?.business?.status === 'closed') lines.push(life.career.workplace + '歇业了。'
    + (life.business.vacant ? '得有人愿意接班才成。' : '能陪我去门口联络一下老客吗？'));
  if (life?.household) {
    const h = life.household;
    const f = h.family;
    if (f && !h.tension) lines.push('今天我负责' + f.duty + '。' + (f.level ? '家里的' + f.project + '用起来很顺手。'
      : f.ready ? '就差买' + f.material + '回来，' + f.project + '就能完工了。' : '我想和' + h.peer + '一起把' + f.project + '收拾好。'));
    lines.push(h.tension ? '最近和' + h.peer + '有点拌嘴，我想找个机会好好谈谈。'
      : '我和' + h.peer + '住在' + h.home + '。' + h.time + '有空，我们就' + h.action + '。');
  }
  if (life?.career) {
    const c = life.career;
    lines.push('我现在是' + c.workplace + '的' + c.title + '。' + (c.next ? '再多练练' + c.skill + '，将来想当' + c.next.title + '。' : '有空也想带带新人。'));
  }
  if (life?.aim) lines.push('我最近常想去' + life.aim.workplace + '学做' + life.aim.title + '。');
  if (life?.lifestyle && life.lifestyle.mode !== 'steady') lines.push('我最近打算' + life.lifestyle.label + '。');
  if (life?.ties[0]?.topic) lines.push(life.ties[0].topic);
  const options = behavior.places.filter(p => p.action === profile?.favorite && !blockedActivity(agent, p, behavior));
  const target = options.sort((a, b) => chebyshev(agent, a) - chebyshev(agent, b))[0];
  if (target) lines.push('最近一有空我就想去' + target.name + '，' + target.label + '。你也有兴趣吗？');
  const periods = activePeriods(behavior.weather || readTownWeather());
  const current = behavior.customs.find(c => periods.has(c.when));
  const spot = current && behavior.places.find(p => p.action === current.action && !blockedActivity(agent, p, behavior));
  if (spot) lines.push('正好赶上「' + current.name + '」。听说大家会去' + spot.name + '，一起' + spot.label + '。');
  const shift = profile?.routine.find(r => r.actionType === 'work_shift');
  const workplace = shift && rt.locations.find(l => l.key === shift.locationKey);
  if (workplace && !life?.career) lines.push('我最近一直在' + workplace.name + '帮忙。等忙完这一阵，咱们找个地方走走吧。');
  if (profile?.homeName && !life?.household && !behavior.playerMemory?.privateLife) lines.push('我住在' + profile.homeName + '，你下次从那儿过，记得跟我打个招呼。');
  return [...lines, daily];
}

function residentLifeView(agent, now) {
  if (!state.behavior) return null;
  const profile = state.behavior.residents.get(agent.agentKey);
  const plan = agent.lifePlan;
  const favorite = EVERYDAY_ACTIONS[profile?.favorite]?.label || '';
  const meeting = currentAppointment(agent, now);
  const cell = meeting && (availableLifeCell(meeting, agent) || meeting.cells[0]);
  const appointment = meeting && { eventId: agent.lifeInvitation.eventId, until: agent.lifeInvitation.until,
    delayed: blockedActivity(agent, meeting),
    center: { x: meeting.x, y: meeting.y, radius: meeting.radius },
    approaching: !!agent.path?.length && plan?.target === meeting.key,
    name: meeting.name, label: agent.lifeInvitation.companion ? '找' + agent.lifeInvitation.companion.name + agent.lifeInvitation.companion.aim
      : agent.lifeInvitation.lesson ? '一起学做' + agent.lifeInvitation.lesson
      : agent.lifeInvitation.help?.title || agent.lifeInvitation.label || meeting.label,
    x: cell.x, y: cell.y, ready: !agent.path?.length
      && (plan?.target === meeting.key || (agent.lifeInvitation.duringShift && agent.targetLocId === meeting.id))
      && chebyshev(agent, meeting) <= meeting.radius };
  const needs = state.localLife && agent.actorId && townNeeds().getNeeds(state.world.worldId, agent.actorId, now);
  const low = needs && Object.keys(needs).filter(k => needs[k] < 32).sort((a, b) => needs[a] - needs[b])[0];
  return { favorite, appointment, feeling: describeTownMood(needs), lowNeed: low || null,
    ...state.localLife?.resident(agent, now), group: profile?.group || '', home: profile?.homeName || '',
    routine: agent.kind === 'npc' && (!agent.routine?.length || state.behavior.schema >= 3) ? profile?.routine : undefined,
    label: plan?.label || '', reason: plan?.reason || '', destination: plan?.locationName || '' };
}

function buildTownState(rt) {
  const now = Date.now();
  if (rt.map) synchronizeMembership();
  for (const agent of state.agents.values()) advanceAgent(agent, now);
  advancePlayer(now);
  if (shared.running && config.features.town) tickTownSimulation(now);

  const locName = (id) => activityLocation(id)?.name || null;

  const agents = [...state.agents.values()].filter(agent => agent.presence !== 'off_town').map(agent => {
    const meta = state.meta.get(agent.agentKey);
    const mood = agent.kind === 'char' ? state.moods.get(agent.refId) : null;
    return {
      agentKey: agent.agentKey,
      actorId: meta?.actorId || null,
      kind: agent.kind,
      characterId: meta?.characterId || null,
      npcId: meta?.npcId || null,
      displayName: meta?.displayName || agent.agentKey,
      avatarPath: meta?.avatarPath || null,
      standingUrl: meta?.standingUrl || null,
      sprites: meta?.sprites || null,
      x: agent.path?.length ? agent.moveFrom?.x ?? agent.x : agent.x,
      y: agent.path?.length ? agent.moveFrom?.y ?? agent.y : agent.y,
      path: agent.path || [],
      speed: agent.speed,
      startedAt: agent.path ? agent.moveStartedAt : now,
      locationId: agent.targetLocId,
      locationName: locName(agent.targetLocId),
      activityText: agent.activityText || '',
      flavorText: agent.flavorText || '',
      action: currentActorAction(meta?.actorId),
      life: residentLifeView(agent, now),
      busyReason: agent.pathFailureReason || null,
      sleeping: agent.sleeping,
      encounterId: agent.encounterId,
      mood: mood ? { valence: mood.valence, arousal: mood.arousal, dominantEmotion: mood.dominantEmotion } : null,
      bubble: agent.bubble && agent.bubble.until > now ? agent.bubble : null,
    };
  });

  const weather = readTownWeather(now);

  return {
    enabled: config.features.town,
    worldId: state.world?.worldId || null,
    worldEpoch: state.world?.epoch || null,
    stateVersion: state.generation,
    initialized: !!state.map,
    serverTime: now,
    tickSeconds: config.town.tickSeconds,
    mapId: state.mapId,
    playerRevision: shared.playerRevision,
    map: state.map
      ? { id: state.mapId, name: state.map.name, cols: state.map.cols, rows: state.map.rows, tileSize: state.map.tileSize, version: state.map.version }
      : null,
    locations: state.locations.map(l => ({
      id: l.id, key: l.key, name: l.name, kind: l.kind, x: l.x, y: l.y, radius: l.radius, ambient: l.ambient,
      everyday: rt.behavior?.anchors.get(l.key)?.label || '',
    })),
    agents,
    lifeVenues: buildLifeVenueStatus(),
    behaviorRevision: rt.behavior?.revision || 0,
    behaviorSchema: rt.behavior?.schema || 0,
    localLife: rt.localLife?.view(now) || null,
    awayAgents: [...state.agents.values()].filter(a => a.presence === 'off_town')
      .map(a => ({ actorId: a.actorId, agentKey: a.agentKey, activityText: a.activityText })),
    encountersActive: [...state.encounters.values()].map(e => ({ id: e.id, a: e.a, b: e.b, locationId: e.locationId })),
    player: state.player
      ? {
        agentKey: 'me', kind: 'player',
        actorId: shared.actors.get('me')?.actorId || null,
        displayName: state.player.displayName,
        moveRevision: state.player.moveRevision || 0,
        sprites: state.player.sprites,
        x: state.player.path?.length ? state.player.moveFrom?.x ?? state.player.x : state.player.x,
        y: state.player.path?.length ? state.player.moveFrom?.y ?? state.player.y : state.player.y,
        path: state.player.path || [],
        speed: state.player.speed,
        startedAt: state.player.path ? state.player.moveStartedAt : now,
      }
      : null,
    weather,
  };
}

/**
 * T11 地图反馈（§8.1）：经营场所的生活供给状态——座位占用（客满）与库存见底
 * 全部来自服务端事实，前端只做展示，不自行推断。
 */
function buildLifeVenueStatus() {
  if (!state.world || !state.map) return [];
  const occupancy = lifeVenueOccupancy(state.world);
  return state.lifeVenues.filter(v => !v.business || !state.localLife?.closed(v.key)).map(venue => {
    const loc = state.locations.find(l => l.key === venue.key);
    const status = { key: venue.key, name: loc?.name || venue.key,
      offers: venue.offers, business: venue.business };
    if (venue.business && venue.offers.includes('eat')) {
      const stock = townBusiness().ensureVenueStock({ worldId: state.world.worldId,
        worldEpoch: state.world.epoch, mapId: state.mapId, venueKey: venue.key });
      status.seatsUsed = occupancy[venue.key] ?? 0;
      status.seatsTotal = config.town.life.capacity.eat;
      status.stockEmpty = (getDb().prepare('SELECT quantity FROM town_resource_stocks WHERE stock_id = ?')
        .get(stock.stockId)?.quantity ?? 0) <= 0;
    }
    return status;
  });
}

function currentActorAction(actorId) {
  if (!actorId || !state.world) return null;
  return getDb().prepare(`SELECT id, type, status AS phase, version, target, due_at AS dueAt,
    failure_reason AS failureReason FROM town_actions WHERE world_id = ? AND world_epoch = ?
    AND actor_id = ? AND status IN ('validated', 'reserved', 'running') ORDER BY updated_at DESC LIMIT 1`)
    .get(state.world.worldId, state.world.epoch, actorId) || null;
}

/** Server-only position evidence for orders/services; no renderer coordinates. */
export function getTownActorPosition(actorId) {
  if (!shared.running || !config.features.town || !state.map || !state.world) return null;
  const actor = createTownActorRegistry(getDb()).getActor(actorId, state.world.worldId);
  if (!actor || actor.actorId !== actorId || !actor.participating || actor.archived) return null;
  const agent = actor.playerId === 'me' ? state.player : state.agents.get(actor.agentKey);
  if (!agent || agent.presence === 'off_town') return null;
  if (actor.playerId === 'me') advancePlayer(Date.now());
  else advanceAgent(agent, Date.now());
  return { worldId: state.world.worldId, worldEpoch: state.world.epoch, actorId,
    x: agent.x, y: agent.y, moving: !!agent.path?.length, sleeping: !!agent.sleeping,
    encounterId: agent.encounterId ?? null,
    locationKeys: agent.path?.length ? [] : state.locations.filter(l => chebyshev(agent, l) <= (l.radius ?? 2)).map(l => l.key) };
}

function resolveTownActorAgent(actorId) {
  if (!shared.running || !config.features.town || !state.map || !state.world
    || typeof actorId !== 'string' || !actorId.length) return null;
  const actor = createTownActorRegistry(getDb()).getActor(actorId, state.world.worldId);
  if (!actor || actor.actorId !== actorId || !actor.participating || actor.archived || actor.playerId === 'me') return null;
  const agent = state.agents.get(actor.agentKey);
  return agent && agent.presence !== 'off_town' ? agent : null;
}

/** 对话框打开：让对方停在原地（先推进到当前格，再清空剩余路径并广播定格），并立一段驻留租约。 */
export function holdTownActor(actorId) {
  const agent = resolveTownActorAgent(actorId);
  if (!agent) return { ok: false, error: '这位居民目前不在镇上' };
  if (isTownCarried(agent)) return { ok: false, error: '请先把这位居民放下来' };
  const now = Date.now();
  advanceAgent(agent, now);
  agent.chatHoldUntil = now + CHAT_HOLD_MS;
  stopAgentMovement(agent);
  return { ok: true };
}

/** 对话框关闭：解除驻留，作息与日程的下一拍即可恢复正常走动。 */
export function releaseTownActor(actorId) {
  const agent = resolveTownActorAgent(actorId);
  if (!agent) return { ok: true };
  agent.chatHoldUntil = 0;
  agent.dirty = true;
  return { ok: true };
}

/** Explicit, token-scoped player interaction; never schedules model calls. */
export function carryTownActor(actorId, request = {}) {
  const agent = resolveTownActorAgent(actorId);
  const now = Date.now();
  if (request.operation === 'drop') {
    // Reservations alone do not cover another resident passing through the cell.
    for (const other of state.agents.values()) advanceAgent(other, now);
    advancePlayer(now);
  }
  const occupied = new Map(state.occupied);
  for (const other of state.agents.values()) {
    if (other !== agent && other.presence !== 'off_town') occupied.set(`${other.x},${other.y}`, other.agentKey);
  }
  const result = carryTownResident({ agent, map: state.map, occupied, player: state.player,
    ...request, now, advance: advanceAgent,
    interrupt: a => state.simulation?.cancelActor(a.actorId, 'PLAYER_CARRY'),
    stop: stopAgentMovement, persist: persistAgent });
  return result;
}

export function movePlayerTo(x, y) {
  if (!config.features.town) return { ok: false, error: '小镇未启用' };
  if (!state.map || !state.player) return { ok: false, error: '尚未开镇' };
  x = parseInt(x, 10); y = parseInt(y, 10);
  if (!Number.isInteger(x) || !Number.isInteger(y) || !isWalkable(state.map.walkGrid, x, y)) {
    return { ok: false, error: '目标位置不可到达' };
  }
  const now = Date.now();
  advancePlayer(now);
  const start = playerRouteStart(state.player, now);
  const tail = (start.cell.x === x && start.cell.y === y) ? [] : findPath(state.map.walkGrid, start.cell, { x, y });
  if (tail === null) return { ok: false, error: '目标位置不可到达' };
  applyPlayerRoute(state.player, start, tail);
  const path = state.player.path;
  broadcastTownMove({ charId: 'me', revision: state.player.moveRevision, from: start.from, path, speed: state.player.speed, startedAt: start.startedAt });
  return { ok: true, pathLength: path.length };
}

/** WASD/方向键连续移动：向相邻格走一步（本地节流上报，服务端校验） */
export function movePlayerDir(dx, dy) {
  if (!state.map || !state.player) return { ok: false, error: '尚未开镇' };
  if (![0, 1, -1].includes(dx) || ![0, 1, -1].includes(dy)) return { ok: false, error: 'invalid direction' };
  const now = Date.now();
  advancePlayer(now);
  const start = playerRouteStart(state.player, now);
  const target = { x: start.cell.x + dx, y: start.cell.y + dy };
  if (!isWalkable(state.map.walkGrid, target.x, target.y)) return { ok: false, error: 'blocked' };
  applyPlayerRoute(state.player, start, dx || dy ? [target] : []);
  broadcastTownMove({ charId: 'me', revision: state.player.moveRevision, from: start.from, path: state.player.path, speed: state.player.speed, startedAt: start.startedAt });
  return { ok: true };
}

export function getEncounterMessages(encounterId) {
  const rows = getDb().prepare(`
    SELECT m.id, m.speaker_char_id AS speakerAgentId, m.content, m.created_at AS createdAt
    FROM town_chat_messages m WHERE m.encounter_id = ? ORDER BY m.id
  `).all(encounterId);
  return rows.map(r => {
    const agentKey = decodeAgentId(r.speakerAgentId);
    const meta = state.meta.get(agentKey);
    return {
      id: r.id,
      speakerAgentKey: agentKey,
      speakerName: meta?.displayName || agentKey,
      content: r.content,
      createdAt: r.createdAt,
    };
  });
}

/** 角色入住/退住（管理面板） */
export function setTownCharacterEnabled(characterId, { townEnabled } = {}) {
  const db = getDb();
  const row = db.prepare('SELECT * FROM town_characters WHERE character_id = ?').get(characterId);
  let enabled;
  if (row) {
    enabled = townEnabled === undefined ? row.town_enabled : (townEnabled ? 1 : 0);
    db.prepare('UPDATE town_characters SET town_enabled = ? WHERE character_id = ?').run(enabled, characterId);
  } else if (townEnabled !== undefined) {
    enabled = townEnabled ? 1 : 0;
    // 入住归属当前所在的镇；已有归属不因为一次勾选被搬走
    db.prepare(`INSERT INTO town_characters (character_id, map_id, town_enabled) VALUES (?, ?, ?)
      ON CONFLICT(character_id) DO UPDATE SET town_enabled = excluded.town_enabled,
        map_id = COALESCE(town_characters.map_id, excluded.map_id)`)
      .run(characterId, state.mapId, enabled);
  } else {
    enabled = 0;
  }
  synchronizeMembership();
  return { ok: true, townEnabled: !!enabled };
}

/**
 * 角色职能权限（管理面板）：写入角色自己的小镇职能（打工 / 服务 / 交易，至少一项）。
 * 只写职能表，不动入住状态；角色没配过时运行时会回退到关联居民的权限，配过就以角色为准。
 */
export function setTownCharacterCapabilities(characterId, capabilities) {
  const db = getDb();
  if (!db.prepare('SELECT id FROM characters WHERE id = ?').get(characterId)) {
    return { ok: false, error: '角色不存在' };
  }
  let list;
  try {
    list = setCharacterCapabilities(db, characterId, capabilities);
  } catch (err) {
    if (err?.code === 'INVALID_TOWN_CAPABILITIES') {
      return { ok: false, error: '职能权限无效，至少要选一项。' };
    }
    throw err;
  }
  // 影子档案的权限跟着角色走：货架调度之类的旁路直接读 town_npcs
  db.prepare('UPDATE town_npcs SET capabilities_json = ? WHERE character_id = ? AND COALESCE(character_managed, 0) = 1')
    .run(JSON.stringify(list), characterId);
  // 职能只影响能提供什么服务，不动入住状态，所以不用同步成员名单
  return { ok: true, capabilities: list };
}

/**
 * 为酒馆角色补一份「托管居民档案」。
 * 角色的服务 / 打工 / 货架项目都以 npc_id 落库，所以先要有这条影子档案；
 * 它不进居民名单、不派岗、不发朋友圈，角色删除时一并清理。幂等：已有档案直接返回。
 */
export async function ensureCharacterNpcProfile(characterId) {
  const db = getDb();
  const id = Number(characterId);
  if (!Number.isInteger(id)) return { ok: false, error: '角色无效' };
  const character = db.prepare('SELECT * FROM characters WHERE id = ?').get(id);
  if (!character) return { ok: false, error: '角色不存在' };
  const existing = db.prepare('SELECT id FROM town_npcs WHERE character_id = ? ORDER BY id LIMIT 1').get(id);
  if (existing) return { ok: true, npcId: existing.id, created: false };
  const member = db.prepare('SELECT * FROM town_characters WHERE character_id = ?').get(id);
  if (!member || member.town_enabled !== 1) return { ok: false, error: '先让角色入住小镇，再建镇上的档案。' };

  const { createNpc } = await import('./townNpcService.js');
  const npc = createNpc({
    mapId: member.map_id ?? state.mapId,
    displayName: character.display_name || character.name,
    persona: character.base_prompt || '',
    brief: character.short_prompt || '',
    job: '',
    routine: [],
    homeLocationId: member.home_location_id ?? null,
    townEnabled: 1,
    workplaceKey: null,
    capabilities: readCharacterCapabilities(db, id) ?? defaultTownCapabilities(null),
    assignResponsibilities: false,
  });
  // 影子档案：与角色绑定、不派岗、不发朋友圈
  db.prepare('UPDATE town_npcs SET character_id = ?, character_managed = 1, moments_disabled = 1 WHERE id = ?').run(id, npc.id);
  createTownActorRegistry(db).linkNpcCharacter(npc.id, id);
  synchronizeMembership();
  return { ok: true, npcId: npc.id, created: true };
}

/**
 * 删除角色的托管居民档案（影子档案不留在镇上）；普通居民档案不受影响。
 * 返回删掉的档案条数，并同步小镇运行时。
 */
export function removeCharacterNpcProfile(characterId) {
  const db = getDb();
  const ids = db.prepare('SELECT id FROM town_npcs WHERE character_id = ? AND COALESCE(character_managed, 0) = 1').all(characterId);
  if (!ids.length) return 0;
  db.prepare('DELETE FROM town_npcs WHERE character_id = ? AND COALESCE(character_managed, 0) = 1').run(characterId);
  try { createTownActorRegistry(db).synchronize(); }
  catch (err) { console.warn('[town] profile actor sync failed:', err?.message); }
  reloadTown();
  return ids.length;
}

/** NPC 启停（管理面板） */
export function setNpcEnabled(npcId, enabled) {
  const db = getDb();
  const row = db.prepare('SELECT * FROM town_npcs WHERE id = ?').get(npcId);
  if (!row) return { ok: false, error: 'NPC 不存在' };
  db.prepare('UPDATE town_npcs SET town_enabled = ? WHERE id = ?').run(enabled ? 1 : 0, npcId);
  synchronizeMembership();
  return { ok: true };
}

/** agentKey -> 归属地图：镇民看 town_npcs.map_id，入住角色看 town_characters.map_id（退回住宅所在图） */
function actorMapIds() {
  const db = getDb();
  // 未指定归属（向导提前建档 / 老行）的居民按默认图（最小 id）处理：
  // 与 getMapRow(null) 的「第一张图」旧口径一致，避免居民在分图后凭空消失
  const fallbackMapId = db.prepare('SELECT id FROM town_maps ORDER BY id LIMIT 1').get()?.id ?? null;
  const npcMaps = new Map(db.prepare('SELECT id, map_id FROM town_npcs').all().map(r => [r.id, r.map_id]));
  const charMaps = new Map(db.prepare(`SELECT tc.character_id, COALESCE(tc.map_id, tl.map_id) AS map_id
    FROM town_characters tc LEFT JOIN town_locations tl ON tl.id = tc.home_location_id`).all()
    .map(r => [r.character_id, r.map_id]));
  return actor => {
    if (actor.playerId === 'me') return shared.playerMapId;
    if (actor.characterId != null && charMaps.has(actor.characterId)) return charMaps.get(actor.characterId) ?? fallbackMapId;
    if (actor.npcId != null && npcMaps.has(actor.npcId)) return npcMaps.get(actor.npcId) ?? fallbackMapId;
    return null;
  };
}

function synchronizeMembership() {
  const registry = createTownActorRegistry(getDb());
  const actors = registry.synchronize();
  shared.actors = new Map(actors.filter(a => a.agentKey).map(a => [a.agentKey, a]));
  // meta 只在入住时构建一次，改名落库后这里刷新 displayName，避免快照一直吐旧名字
  const db = getDb();
  for (const meta of state.meta.values()) {
    if (meta.kind === 'npc') {
      const row = db.prepare('SELECT display_name FROM town_npcs WHERE id = ?').get(meta.refId);
      if (row) meta.displayName = row.display_name;
    } else if (meta.kind === 'char') {
      const row = db.prepare('SELECT display_name, name FROM characters WHERE id = ?').get(meta.refId);
      if (row) meta.displayName = row.display_name || row.name;
    }
  }
  // 只有归属这张图的居民进入本图运行实例：同一个角色不会同时出现在两镇
  const mapOf = actorMapIds();
  const desired = new Set(actors.filter(a => a.participating && a.agentKey && a.agentKey !== 'me'
    && mapOf(a) === state.mapId).map(a => a.agentKey));
  const membershipChanged = desired.size !== state.meta.size || [...desired].some(key => !state.meta.has(key));
  for (const key of state.agents.keys()) if (!desired.has(key)) {
    const agent = state.agents.get(key);
    if (agent?.actorId) state.simulation?.cancelActor(agent.actorId, 'MEMBERSHIP_CHANGED');
    applyMembershipChange(key, false);
  }
  for (const key of state.meta.keys()) if (!desired.has(key)) state.meta.delete(key);
  for (const key of desired) applyMembershipChange(key, true);
  if (membershipChanged) {
    if (state.behavior && state.simulation) bindMapBehavior(state);
    broadcastTownStateUpdated({ reason: 'membership_changed' });
  }
}

/** 启停后同步内存 agent（reload 太重，增量处理） */
function applyMembershipChange(agentKey, enabled) {
  if (enabled && !state.agents.has(agentKey)) {
    const db = getDb();
    const actor = shared.actors.get(agentKey);
    const saved = db.prepare('SELECT * FROM town_agent_state WHERE agent_key = ? AND map_id = ?').get(agentKey, state.mapId)
      || (actor?.npcExists ? db.prepare('SELECT * FROM town_agent_state WHERE agent_key = ? AND map_id = ?').get(`npc:${actor.npcId}`, state.mapId) : null);
    if (agentKey.startsWith('npc:')) {
      const row = db.prepare('SELECT * FROM town_npcs WHERE id = ?').get(Number(agentKey.slice(4)));
      if (!row) return;
      const meta = {
        actorId: actor?.actorId, npcId: row.id, characterId: actor?.characterExists ? actor.characterId : null,
        agentKey, kind: 'npc', refId: row.id,
        displayName: row.display_name,
        personaPrompt: [row.job ? `职业：${row.job}` : '', row.persona].filter(Boolean).join('\n'),
        avatarPath: null,
        standingUrl: readyAssetUrl(getAssetsByKey([`npc_${row.id}_portrait`])[0]),
        sprites: spriteUrlsByKey(`npc_${row.id}_`),
      };
      state.meta.set(agentKey, meta);
      restoreAgent(agentKey, meta, saved, homeLocationOfNpc(row));
    } else {
      const charId = Number(agentKey.slice(5));
      const metaRow = db.prepare('SELECT id, name, display_name, avatar_path, standing_url, base_prompt, short_prompt FROM characters WHERE id = ?').get(charId);
      if (!metaRow) return;
      const linkedNpcId = actor?.npcExists ? actor.npcId : null;
      const meta = {
        actorId: actor?.actorId, characterId: metaRow.id, npcId: linkedNpcId,
        agentKey, kind: 'char', refId: metaRow.id,
        displayName: metaRow.display_name || metaRow.name,
        personaPrompt: '',
        avatarPath: metaRow.avatar_path || null,
        // 立绘与 NPC 同口径：小镇立绘素材（缺失时回退酒馆立绘 / 关联居民的小镇立绘）
        standingUrl: charPortraitUrl(metaRow.id, { npcId: linkedNpcId, standingUrl: metaRow.standing_url || null }),
        basePrompt: metaRow.base_prompt || '',
        shortPrompt: metaRow.short_prompt || '',
        sprites: spriteUrlsByKey(`char_${metaRow.id}_`)
          || (linkedNpcId ? spriteUrlsByKey(`npc_${linkedNpcId}_`) : null),
      };
      state.meta.set(agentKey, meta);
      const linkedNpc = actor?.npcExists ? db.prepare('SELECT * FROM town_npcs WHERE id = ?').get(actor.npcId) : null;
      const hasCharacterHome = db.prepare(`SELECT 1 FROM town_characters tc JOIN town_locations tl
        ON tl.id = tc.home_location_id WHERE tc.character_id = ?`).get(charId);
      restoreAgent(agentKey, meta, saved, hasCharacterHome || !linkedNpc ? getHomeLocation(charId) : homeLocationOfNpc(linkedNpc));
    }
    const agent = state.agents.get(agentKey);
    if (agent) {
      // M1：居民加入运行实例时确保模拟档案（确定性派生、可重复；manual 档案不覆盖）
      const meta = state.meta.get(agentKey);
      if (agent.actorId && state.world && meta) {
        try {
          if (meta.npcId && state.behavior) {
            const row = db.prepare(`SELECT narrative_json FROM town_npc_event_history
              WHERE npc_id=? AND event_type_key='town.outing' AND outcome='completed' AND world_id=? AND world_epoch=?
              AND ended_at>datetime('now','-12 hours') ORDER BY id DESC LIMIT 1`).get(meta.npcId, state.world.worldId, state.world.epoch);
            const story = safeParseObject(row?.narrative_json);
            if (story.mapId === state.mapId && story.outing?.until > Date.now()) agent.lifeInvitation = story.outing;
          }
          agent.profileCache = townNeeds().ensureProfile(state.world.worldId, agent.actorId, {
            jobText: meta.kind === 'npc'
              ? getDb().prepare('SELECT job FROM town_npcs WHERE id = ?').get(meta.refId)?.job || ''
              : '',
          });
        } catch (err) {
          console.warn('[town] profile ensure failed:', err?.message || err);
        }
      }
      broadcastTownMove({ charId: agentKey, from: { x: agent.x, y: agent.y }, path: [], speed: agent.speed, startedAt: Date.now() });
    }
  } else if (!enabled && state.agents.has(agentKey)) {
    const agent = state.agents.get(agentKey);
    if (agent.encounterId !== null) {
      const enc = state.encounters.get(agent.encounterId);
      if (enc) endEncounter(enc, Date.now());
    }
    if (agent.slotKey && state.occupied.get(agent.slotKey) === agentKey) state.occupied.delete(agent.slotKey);
    state.agents.delete(agentKey);
    broadcastTownEncounterEnd({ id: -1, removed: agentKey });
  }
}

/**
 * 角色名单（管理面板：素材状态 + 入住状态）
 * 素材口径与 NPC 一致，且**只认角色自己名下的小镇素材**：立绘 = char_{id}_portrait，小人 = char_{id}_down/up。
 * 没做过的素材如实返回 null（面板显示空槽），既不拿酒馆立绘充数，也不借用关联居民的素材。
 */
export function listTownCharacters() {
  const db = getDb();
  const rows = db.prepare(`
    SELECT c.id, c.name, c.display_name, c.avatar_path,
           tc.map_id,
           COALESCE(tc.town_enabled, 0) AS town_enabled,
           cc.capabilities_json AS char_capabilities,
           n.id AS linked_npc_id, n.job AS linked_job, n.capabilities_json AS linked_npc_capabilities
    FROM characters c
    LEFT JOIN town_characters tc ON tc.character_id = c.id
    LEFT JOIN town_character_capabilities cc ON cc.character_id = c.id
    LEFT JOIN town_npcs n ON n.id = (SELECT id FROM town_npcs WHERE character_id = c.id ORDER BY id LIMIT 1)
    ORDER BY c.id
  `).all();
  const assets = listAssets({});
  const byKey = new Map(assets.map(a => [a.key, a]));
  return rows.map(r => {
    const appearanceStatus = { sprites: {}, portrait: 'unknown', standing: 'unknown' };
    const snapshots = new Map();
    const statusFor = (asset, mode) => {
      if (!asset?.meta?.appearanceSource) return 'unknown';
      if (!snapshots.has(mode)) snapshots.set(mode, createTownAppearanceSignature({ db,
        buildAppearanceSection: buildCharacterAppearanceSection, buildPersona: buildCharacterPersona })
        .capture({ sourceKind: 'character', sourceId: r.id, mode }));
      return townAssetAppearanceStatus(asset, snapshots.get(mode));
    };
    const sprites = {};
    const spriteIds = {};
    const spriteAssets = {};
    let ready = 0;
    for (const dir of ['down', 'up']) {
      const own = byKey.get(`char_${r.id}_${dir}`) || null;
      spriteAssets[dir] = own;
      appearanceStatus.sprites[dir] = own ? statusFor(own, 'sprite') : 'unknown';
      sprites[dir] = own?.status === 'ready' ? own.image_path : null;
      spriteIds[dir] = own?.id ?? null;
      if (sprites[dir]) ready++;
    }
    const portrait = byKey.get(`char_${r.id}_portrait`) || null;
    appearanceStatus.portrait = portrait ? statusFor(portrait, 'portrait') : 'unknown';
    const agentKey = `char:${r.id}`;
    const agent = state.agents.get(agentKey);
    // 职能权限：角色自己的设置优先，没配过才回退到关联居民，再回退到默认（服务）
    const ownCapabilities = parseCharacterCapabilities(r.char_capabilities);
    const linkedNpc = r.linked_npc_id != null
      ? { id: r.linked_npc_id, job: r.linked_job, capabilities_json: r.linked_npc_capabilities } : null;
    return {
      id: r.id,
      displayName: r.display_name || r.name,
      avatarPath: r.avatar_path || null,
      capabilities: ownCapabilities ?? (linkedNpc ? townCapabilities(linkedNpc) : defaultTownCapabilities(null)),
      capabilitiesExplicit: ownCapabilities !== null,
      // 立绘 / 小人都是角色自己的小镇素材，没做过就是 null（面板显示空槽）
      portrait,
      townEnabled: !!r.town_enabled,
      mapId: r.map_id ?? null,
      spriteReady: ready === 2,
      spriteCount: ready,
      sprites,
      spriteIds,
      spriteAssets,
      portraitId: portrait?.id ?? null,
      appearanceStatus,
      locationName: agent ? state.locations.find(l => l.id === agent.targetLocId)?.name || null : null,
      activityText: agent?.activityText || '',
    };
  });
}

/** 调试用：手动触发一拍（可注入虚拟时钟时刻，供无界面模拟/诊断复现用） */
export function forceTick(nowMs = null) {
  if (!shared.running) return { ok: false, error: 'town scheduler not running' };
  tick(nowMs);
  return { ok: true };
}

/** 地图列表（出行目录）+ 玩家所在地图与场景修订号 */
export function getTownMaps() {
  return {
    maps: listMaps(),
    currentMapId: shared.playerMapId,
    playerRevision: shared.playerRevision,
  };
}

/** 目标图尚未装载时按数据库现建（新建镇、存档里后加的地图） */
function ensureRuntime(mapId) {
  const existing = runtimes.get(mapId);
  if (existing) return existing;
  const mapRow = getMapRow(mapId);
  if (!mapRow) return null;
  const assets = listAssets({});
  reconcileTownResponsibilities({ db: getDb(), allowFallback: true, mapId });
  const rt = buildRuntimeState(mapRow, new Map(assets.map(a => [a.id, a])));
  runtimes.set(rt.mapId, rt);
  withRuntime(rt, () => hydrateRuntime(assets));
  syncPlayerRefs();
  return rt;
}

/** 只重建一张图（地图保存 / 新镇建成）：不打断玩家当前那张图 */
export function reloadMap(mapId) {
  if (!shared.running) return { ok: false, error: 'town scheduler not running' };
  const id = Number(mapId);
  if (!Number.isInteger(id)) return { ok: false, error: '地图 id 无效' };
  const existing = runtimes.get(id);
  if (existing) {
    withRuntime(existing, () => {
      invalidateSceneCallbacks();
      persistAllAgents();
      if (existing.player) persistPlayer();
    });
  }
  runtimes.delete(id);
  const mapRow = getMapRow(id);
  if (mapRow) {
    const assets = listAssets({});
    reconcileTownResponsibilities({ db: getDb(), allowFallback: true, mapId: id });
    const rt = buildRuntimeState(mapRow, new Map(assets.map(a => [a.id, a])));
    runtimes.set(rt.mapId, rt);
    withRuntime(rt, () => hydrateRuntime(assets));
  }
  syncPlayerRefs();
  syncFocusRuntime();
  // 重建出来的这张图要把内存引用对齐到当前素材：shared.player 是跨图复用的同一个对象，
  // 它身上的小人清单只在 loadPlayer 那一刻算过，不刷新就会一直吐开工时的旧 URL。
  refreshAgentVisuals();
  broadcastTownStateUpdated({ reason: 'map_reloaded' });
  return { ok: true, mapId: id };
}

/**
 * 重新布局（放大/缩小地图）后，把本图所有人物（含玩家）先传送回格子 (0,0)：
 * 旧坐标在新图上可能越界或被新建筑压住，统一回原点再随新布局重新出发。
 * 必须在 saveMap 之后、reloadMap 重建之前同步调用（两端之间没有定时器插拍），
 * 这样 reloadMap 的落盘把 (0,0) 写进快照，重建时 restoreAgent 就从原点落位；
 * 若原点被新布局占用，restoreAgent 会按各自的锚点就近安置。
 * nextWalkGrid 传新布局的可行走网格（此时 rt.map 还是旧图）：玩家据此判原点是否可落。
 */
export function teleportMapActorsToOrigin(mapId, { walkGrid: nextWalkGrid = null } = {}) {
  const rt = runtimes.get(Number(mapId));
  if (!rt?.map) return { ok: false, error: '地图未加载' };
  withRuntime(rt, () => {
    for (const agent of rt.agents.values()) {
      if (agent.slotKey && rt.occupied.get(agent.slotKey) === agent.agentKey) rt.occupied.delete(agent.slotKey);
      agent.x = 0; agent.y = 0;
      agent.path = null; agent.moveStartedAt = 0;
      agent.pathRetryAt = 0;
      agent.slotKey = '0,0';
      rt.occupied.set('0,0', agent.agentKey);
      agent.dirty = true;
    }
    if (rt.player) {
      // 玩家不占 slot，原点可走就直接落 (0,0)；被新布局堵住才就近安置
      //（reloadMap 重建不会给玩家重新落点，留死在阻挡格上就连路都寻不出去）。
      const grid = nextWalkGrid || rt.map.walkGrid;
      const cell = (isWalkable(grid, 0, 0) ? { x: 0, y: 0 } : null)
        || pickStandingCell(grid, rt.occupied, { x: 0, y: 0 }, 4);
      if (cell) { rt.player.x = cell.x; rt.player.y = cell.y; }
      rt.player.path = null; rt.player.moveStartedAt = 0;
    }
  });
  return { ok: true, count: rt.agents.size + (rt.player ? 1 : 0) };
}

/** 落点：目标图上一次离开的位置 → 该图的户外广场 → 地图中心附近的空位 */
function placePlayerOnMap(rt) {
  const player = shared.player;
  if (!player || !rt?.map) return;
  const db = getDb();
  const saved = db.prepare('SELECT * FROM town_agent_state WHERE agent_key = ? AND map_id = ?').get('me', rt.mapId);
  const pRow = db.prepare(`SELECT * FROM town_players WHERE id = 'me'`).get();
  const center = { x: Math.floor(rt.map.cols / 2), y: Math.floor(rt.map.rows / 2) };
  player.path = null;
  player.moveStartedAt = 0;
  const candidates = [];
  if (saved && Number.isInteger(saved.grid_x) && Number.isInteger(saved.grid_y)) candidates.push({ x: saved.grid_x, y: saved.grid_y });
  if (pRow?.map_id === rt.mapId && Number.isInteger(pRow.grid_x) && Number.isInteger(pRow.grid_y)) candidates.push({ x: pRow.grid_x, y: pRow.grid_y });
  const outdoor = rt.locations.find(l => l.kind === 'outdoor') || rt.locations[0];
  if (outdoor) candidates.push({ x: outdoor.x, y: outdoor.y });
  candidates.push(center);
  for (const anchor of candidates) {
    const cell = pickStandingCell(rt.map.walkGrid, rt.occupied, anchor, 4)
      || (isWalkable(rt.map.walkGrid, anchor.x, anchor.y) ? anchor : null);
    if (cell) { player.x = cell.x; player.y = cell.y; return; }
  }
  player.x = center.x;
  player.y = center.y;
}

/**
 * 玩家出行（顶栏「出行」）：把玩家搬到目标地图。
 * 不传 expectedPlayerRevision 视为强制出行；并发时后到的请求会拿到 PLAYER_SCENE_CHANGED。
 * 旧图立刻降级为后台图，新图成为聚焦图。
 */
export function travelPlayer({ targetMapId, expectedPlayerRevision = null, worldId = null, worldEpoch = null } = {}) {
  if (!config.features.town) return { ok: false, code: 'DISABLED', error: '小镇未启用' };
  if (!shared.world) return { ok: false, code: 'NO_WORLD', error: '尚未开镇' };
  if (worldId != null && worldId !== shared.world.worldId) return { ok: false, code: 'STALE_WORLD', error: '世界已更新，请刷新后重试' };
  if (worldEpoch != null && Number(worldEpoch) !== shared.world.epoch) return { ok: false, code: 'STALE_WORLD', error: '世界已更新，请刷新后重试' };
  const targetId = Number(targetMapId);
  if (!Number.isInteger(targetId)) return { ok: false, code: 'INVALID_MAP', error: '目的地无效' };
  const meta = listMaps().find(m => m.id === targetId);
  if (!meta) return { ok: false, code: 'MAP_NOT_FOUND', error: '目的地不存在' };
  if (meta.status !== 'ready') return { ok: false, code: 'MAP_NOT_READY', error: '这座小镇还没建成' };
  if (shared.playerMapId === targetId) {
    return { ok: true, alreadyThere: true, mapId: targetId, playerRevision: shared.playerRevision,
      position: shared.player ? { x: shared.player.x, y: shared.player.y } : null, map: meta };
  }
  if (expectedPlayerRevision != null && Number(expectedPlayerRevision) !== shared.playerRevision) {
    return { ok: false, code: 'PLAYER_SCENE_CHANGED', error: '场景已变化，请重试',
      mapId: shared.playerMapId, playerRevision: shared.playerRevision };
  }
  const target = ensureRuntime(targetId);
  if (!target) return { ok: false, code: 'MAP_NOT_FOUND', error: '目的地还没有布局' };

  // 离开：先落盘旧图坐标，并静默收尾玩家仍在参与的相遇
  // （旧图随后就是后台图，按聚焦闸门口径不再产生摘要/奇遇）
  const fromRt = focusedRuntime();
  if (fromRt) {
    withRuntime(fromRt, () => {
      persistPlayer();
      for (const enc of [...fromRt.encounters.values()]) {
        if (enc.a === 'me' || enc.b === 'me') endEncounter(enc, Date.now());
      }
    });
  }

  shared.playerMapId = targetId;
  shared.playerRevision += 1;
  syncPlayerRefs();
  placePlayerOnMap(target);
  syncFocusRuntime();
  withRuntime(target, () => persistPlayer());
  broadcastTownPlayerMapChanged({ mapId: targetId, playerRevision: shared.playerRevision });
  broadcastTownStateUpdated({ reason: 'player_map_changed' });
  console.log(`[town] player travelled ${fromRt?.mapId ?? '-'} → ${targetId}`);
  return { ok: true, mapId: targetId, playerRevision: shared.playerRevision,
    position: shared.player ? { x: shared.player.x, y: shared.player.y } : null, map: meta };
}

// ── 管理面板：角色spirit / 小镇设置 / 重置世界 ──

/**
 * 生成一个入住角色的正/背像素小人（600×800 → 36×48；外观走 characterPersona 统一入口 + 酒馆式 LLM 出 prompt）
 * force = true 时无条件重绘（含已就绪的方向），用于「重新生成角色素材」整套重画。
 */
export async function generateCharacterSprites(characterId, { expectedWorld = captureTownAssetWorld(), refreshAppearance = false, force = false } = {}) {
  const db = getDb();
  const generation = state.generation;
  const row = db.prepare(`
    SELECT id, name, display_name, base_prompt, short_prompt FROM characters WHERE id = ?
  `).get(characterId);
  if (!row) throw new Error('角色不存在');
  const appearanceGuard = createTownAppearanceSignature({ db,
    buildAppearanceSection: buildCharacterAppearanceSection, buildPersona: buildCharacterPersona })
    .capture({ sourceKind: 'character', sourceId: characterId, mode: 'sprite' });
  const assertCurrent = () => {
    const world = captureTownAssetWorld();
    const current = db.prepare('SELECT id, name, display_name, base_prompt, short_prompt FROM characters WHERE id = ?').get(characterId);
    if (world.worldId !== expectedWorld.worldId || world.epoch !== expectedWorld.epoch
      || generation !== state.generation || !current
      || ['name', 'display_name', 'base_prompt', 'short_prompt'].some(key => current[key] !== row[key])) {
      throw Object.assign(new Error('世界或角色已变化，已取消旧spirit任务'), { code: 'TOWN_ASSET_STALE' });
    }
    appearanceGuard.assertCurrent();
  };
  assertCurrent();

  const appearance = appearanceGuard.description;
  const appearanceInfo = appearanceGuard.appearanceInfo;

  for (const dir of ['down', 'up']) {
    assertCurrent();
    const key = `char_${characterId}_${dir}`;
    const existing = getAssetsByKey([key])[0];
    // 未记录外观签名的素材（老图/上传图）不视为过时，只有明确 needs_update 才重绘
    if (!force && existing?.status === 'ready' && (refreshAppearance !== true || townAssetAppearanceStatus(existing, appearanceGuard) !== 'needs_update')) continue;
    try {
      const prompt = await generateSpritePrompt({ appearanceInfo, direction: dir });
      assertCurrent();
      if (existing) {
        await regenerateAsset(existing.id, { prompt, expectedWorld, appearanceGuard });
      } else {
        await createAsset({
          kind: 'npc', key, name: `${row.display_name || row.name} ${dir}`, expectedWorld, appearanceGuard,
          desc: appearance || row.display_name,
          meta: { direction: dir, characterId, promptOverride: prompt },
        });
      }
      assertCurrent();
    } catch (err) {
      assertCurrent();
      if (err.code === 'TOWN_ASSET_STALE') throw err;
      console.warn(`[town] char #${characterId} sprite ${dir} failed:`, err?.message);
    }
  }
  // 入住状态下刷新内存里的spirit引用
  assertCurrent();
  refreshCharacterAssets(characterId);
  return { ok: true };
}

/** 角色素材变化后刷新内存 agent 的立绘 / spirit引用（位置与行为不动；未入住则无事发生） */
export function refreshCharacterAssets(characterId) {
  const meta = state.meta.get(`char:${characterId}`);
  if (!meta) return { ok: false };
  refreshAgentVisuals();
  return { ok: true };
}

/** 作息落库后同步内存 agent 的作息表（未入住时在下次加载时采用） */
export function refreshNpcRoutine(npcId) {
  const agent = state.agents.get(`npc:${npcId}`);
  if (!agent || agent.kind !== 'npc') return { ok: false };
  const row = getDb().prepare('SELECT routine_json, traits_json FROM town_npcs WHERE id = ?').get(npcId);
  if (row) {
    agent.routine = safeParseArray(row.routine_json);
    agent.traits = safeParseObject(row.traits_json);
  }
  return { ok: true };
}

/**
 * 素材落盘/删除后重建内存 agent 的立绘 / 小人引用（npc / char / 玩家统一口径）。
 * 素材每次提交都会写新文件并删除旧文件（townAssetService.commitAssetImage），
 * 这里的引用不同步的话，getTownState 会一直吐出已删除文件的 URL，场景 404。
 * 空查结果不回退旧值：旧值指向的文件可能已被删，宁可让渲染端走立绘/占位兜底。
 */
export function refreshAgentVisuals() {
  const assets = listAssets({});
  // 素材是全世界共用的：每张图摆在场景里的引用都要按新文件重建（多图并存时别只刷新聚焦那张）
  for (const rt of runtimes.values()) {
    for (const meta of rt.meta.values()) {
      if (meta.kind === 'npc') {
        meta.sprites = spriteUrlsByKey(`npc_${meta.refId}_`, assets);
        meta.standingUrl = readyAssetUrl(assets.find(a => a.key === `npc_${meta.refId}_portrait`));
      } else if (meta.kind === 'char') {
        meta.sprites = spriteUrlsByKey(`char_${meta.refId}_`, assets)
          || (meta.npcId ? spriteUrlsByKey(`npc_${meta.npcId}_`, assets) : null);
        meta.standingUrl = charPortraitUrl(meta.refId, { npcId: meta.npcId, standingUrl: characterStandingUrl(meta.refId) });
      }
    }
  }
  // 玩家身份只有一份，且**开镇前就存在**（loadPlayer 在向导阶段就建好了这个对象，地图随后才有）：
  // 所以这里看 shared.player 而不是 state.player——没有运行实例时 state.player 是 null，
  // 开镇前补生成的正面/背面小人就永远进不了这份清单（表现：素材库有图，地图上是占位色块）。
  if (shared.player) shared.player.sprites = spriteUrlsByKey('player_', assets);
}

// 素材提交/删除统一走 townBus 广播：运行中的小镇就地重建内存引用，避免快照吐出已删除文件的 URL
onTownAssetsUpdated(() => refreshAgentVisuals());

/**
 * 手动补齐角色素材（各阶段独立容错）：
 * 1) 立绘：优先**登记**关联居民已有的小镇立绘（成为聊天角色后复用原居民形象）；没有才 LLM 生成
 * 2) 正/背小人：优先登记关联居民的小镇小人（char_{id}_*）；没有才 LLM 生成
 * 已有 ready 素材的环节直接跳过，重复调用安全。
 * 返回的 `ready` 表示三张素材（立绘 + 正/背小人）是否齐备 —— 入住的前置条件。
 * force = true 时改为「重新生成全套」：立绘与正/背小人都重画，既不复用关联居民素材、也不跳过已有素材。
 */
export async function ensureCharacterTownAssets(characterId, { force = false } = {}) {
  const db = getDb();
  const char = db.prepare('SELECT id, name, display_name, standing_url FROM characters WHERE id = ?').get(characterId);
  if (!char) return { ok: false, error: '角色不存在' };
  const actor = createTownActorRegistry(db).resolveAgentKey(`char:${characterId}`);
  const npcId = actor?.npcExists ? actor.npcId : null;
  const label = char.display_name || char.name;
  const steps = { portrait: 'skipped', sprites: 'skipped' };

  try {
    if (!force && readyAssetUrl(getAssetsByKey([`char_${characterId}_portrait`])[0])) {
      steps.portrait = 'ready';
    } else {
      // 重新生成时不复用关联居民的立绘，按角色当前外观重画一张
      const npcPortrait = force || !npcId ? null : readyAssetUrl(getAssetsByKey([`npc_${npcId}_portrait`])[0]);
      const { generateCharacterPortrait } = await import('./townNpcService.js');
      const result = await generateCharacterPortrait(characterId, { fallbackUrl: npcPortrait });
      steps.portrait = result.reused ? 'imported' : (force ? 'regenerated' : 'generated');
    }
  } catch (err) {
    steps.portrait = 'failed';
    console.warn(`[town] char #${characterId} portrait failed:`, err?.message);
  }

  // 正/背都要有才算齐（spriteUrlsByKey 有一向就返回对象，不能拿它当「齐备」判据）
  const ownSpriteUrl = (dir) => readyAssetUrl(getAssetsByKey([`char_${characterId}_${dir}`])[0]);
  const npcSpriteUrl = (dir) => (npcId ? readyAssetUrl(getAssetsByKey([`npc_${npcId}_${dir}`])[0]) : null);
  try {
    if (force) {
      // 重新生成：正/背整套重画，已就绪的方向也重绘
      await generateCharacterSprites(characterId, { force: true });
      steps.sprites = 'regenerated';
    } else if (SPRITE_DIRECTIONS.every(ownSpriteUrl)) {
      steps.sprites = 'ready';
    } else if (SPRITE_DIRECTIONS.every(npcSpriteUrl)) {
      // 关联居民正/背都在才整套登记，避免只借来半套让角色半身可动
      for (const dir of SPRITE_DIRECTIONS) {
        if (ownSpriteUrl(dir)) continue;
        registerAssetFromUrl({
          kind: 'npc', key: `char_${characterId}_${dir}`, name: `${label} ${dir}`,
          url: npcSpriteUrl(dir), desc: label,
          meta: { direction: dir, characterId, importSource: 'linked_npc' },
        });
      }
      steps.sprites = 'imported';
    } else {
      // generateCharacterSprites 会跳过已就绪的方向，只补缺的那一向
      await generateCharacterSprites(characterId);
      steps.sprites = 'generated';
    }
  } catch (err) {
    steps.sprites = 'failed';
    console.warn(`[town] char #${characterId} sprites failed:`, err?.message);
  }

  refreshCharacterAssets(characterId);
  // 三张素材齐备才算补齐（入住前置条件；失败或还在生成的环节会如实报 false）
  const ready = !!readyAssetUrl(getAssetsByKey([`char_${characterId}_portrait`])[0])
    && SPRITE_DIRECTIONS.every(ownSpriteUrl);
  console.log(`[town] char #${characterId} assets ensured:`, JSON.stringify({ ...steps, ready }));
  return { ok: true, ready, steps };
}

const TOWN_SETTING_FIELDS = {
  timeZone: { type: 'timezone' },
  tickSeconds: { min: 20, max: 300, type: 'int' },
  npcSpeed: { min: 0.1, max: 4, type: 'float' },
  playerSpeed: { min: 0.2, max: 6, type: 'float' },
  encounterCooldownHours: { min: 0.5, max: 24, type: 'float' },
  encounterMinStartGapMin: { min: 1, max: 120, type: 'int' },
  maxActiveEncounters: { min: 0, max: 6, type: 'int' },
  encounterRelatedProb: { min: 0, max: 1, type: 'float' },
  encounterStrangerProb: { min: 0, max: 1, type: 'float' },
  statusBubbleIntervalMin: { min: 5, max: 240, type: 'int' },
  buildingDensity: { min: 0.5, max: 20, type: 'float' },
  propDensity: { min: 0.5, max: 40, type: 'float' },
  mapSize: { min: 30, max: 80, type: 'int' },
  aiLayoutOptimize: { type: 'boolean' },
  aiEnabled: { type: 'boolean' },
  aiImages: { type: 'boolean' },
  aiDailyLimit: { type: 'int', min: 1, max: 500 },
};

export function getTownSettings() {
  return { ...config.town, aiAvailable: config.features.townLLM, aiUsed: townAIUsage(getDb()).length, generation: getTownGenerationSettings() };
}

export function updateTownSettings(patch = {}) {
  const db = getDb();
  const next = { ...config.town };
  const applied = {};
  if (patch.generation !== undefined) {
    next.generation = mergeTownGenerationSettings(next.generation, patch.generation);
  }
  for (const [key, spec] of Object.entries(TOWN_SETTING_FIELDS)) {
    if (patch[key] === undefined) continue;
    if (spec.type === 'boolean') {
      if (typeof patch[key] === 'boolean') next[key] = applied[key] = patch[key];
      continue;
    }
    if (spec.type === 'enum') {
      if (spec.values.includes(patch[key])) next[key] = applied[key] = patch[key];
      continue;
    }
    if (spec.type === 'timezone') {
      try {
        if (typeof patch[key] !== 'string') continue;
        new Intl.DateTimeFormat('en', { timeZone: patch[key] }).format();
        next[key] = applied[key] = patch[key];
      } catch { /* Invalid timezone cannot poison the running clock. */ }
      continue;
    }
    let v = spec.type === 'int' ? parseInt(patch[key], 10) : parseFloat(patch[key]);
    if (Number.isNaN(v)) continue;
    v = Math.max(spec.min, Math.min(spec.max, v));
    next[key] = v;
    applied[key] = v;
  }
  // 保证道具密度始终高于建筑密度，而不是只在 prompt 里口头提醒。
  if (applied.buildingDensity !== undefined || applied.propDensity !== undefined) {
    next.propDensity = Math.min(TOWN_SETTING_FIELDS.propDensity.max, Math.max(next.propDensity, next.buildingDensity + 0.1));
    applied.buildingDensity = next.buildingDensity;
    applied.propDensity = next.propDensity;
  }
  // Validate and persist under the same writer lock. In-memory settings/timers
  // change only after commit, including when generation settings share the patch.
  db.transaction(() => {
    if (patch.generation !== undefined) db.prepare(`
      INSERT INTO system_settings (setting_key, setting_value) VALUES ('town_generation_settings', ?)
      ON CONFLICT(setting_key) DO UPDATE SET setting_value = excluded.setting_value, updated_at = CURRENT_TIMESTAMP
    `).run(JSON.stringify(next.generation));
    if (!Object.keys(applied).length) return;
    const snapshot = {};
    for (const key of Object.keys(TOWN_SETTING_FIELDS)) snapshot[key] = next[key];
    db.prepare(`
        INSERT INTO system_settings (setting_key, setting_value) VALUES ('town_settings', ?)
        ON CONFLICT(setting_key) DO UPDATE SET setting_value = excluded.setting_value, updated_at = CURRENT_TIMESTAMP
      `).run(JSON.stringify(snapshot));
  }).immediate();
  Object.assign(config.town, next);
  if (Object.keys(applied).length > 0) {
    // tick 间隔变更即时生效
    if (applied.tickSeconds && shared.timer) {
      clearInterval(shared.timer);
      shared.timer = setInterval(tick, config.town.tickSeconds * 1000);
    }
    if (applied.timeZone || applied.tickSeconds) {
      // 每张图的模拟引擎各自重建（时区/节拍是全局设置，但实例是每图一个）
      for (const rt of runtimes.values()) withRuntime(rt, initializeSimulation);
      broadcastTownStateUpdated({ reason: 'settings_changed' });
    }
  }
  return { ok: true, applied };
}

/** 仅清内存世界状态（DB 由调用方负责）——向导重新初始化时用 */
function invalidateSceneCallbacks() {
  state.generation++;
  for (const enc of state.encounters.values()) {
    for (const timer of enc.timeouts || []) clearTimeout(timer);
  }
}

export function resetWorldState() {
  for (const rt of runtimes.values()) withRuntime(rt, invalidateSceneCallbacks);
  runtimes.clear();
  shared.player = null;
  shared.playerMapId = null;
  shared.actors.clear();
  state = EMPTY_RUNTIME;
  setTownBusMapScope(null);
}

/**
 * 重置前的止血：作废在途演出、释放道具锁与托管款，然后跨 epoch。
 *
 * 这套记账只有世界维度（world_id + world_epoch），没有地图维度，所以整世界重置和单图重置共用。
 * 它动到的只有在途请求本身（会被标记成失败/过期，下个 tick 自行重排），不删任何镇的数据。
 */
function fenceInFlightWork(db, registry, world, reasonCode) {
  db.prepare(`UPDATE town_dialogue_requests SET status = 'failed', error = ?, updated_at = ?
    WHERE world_id = ? AND world_epoch = ? AND status = 'processing'`).run(reasonCode, Date.now(), world.worldId, world.epoch);
  db.prepare(`UPDATE town_interaction_offers SET status='expired',updated_at=?
    WHERE world_id=? AND world_epoch=? AND status IN ('offered','generating')`).run(Date.now(), world.worldId, world.epoch);
  // 旧 epoch 仍有效时原子取消在途动作、释放资源，然后再跨 epoch。
  createTownActionRunner({ db, clock: { now: Date.now },
    getWorldEpoch: registry.getWorldEpoch, getActor: registry.getActor, readFacts: () => ({})
  }).cancelActive({ worldId: world.worldId, worldEpoch: world.epoch,
    reasonCode, idempotencyKey: `reset:${world.epoch}` });
  const economy = createEconomyService({ db, clock: { now: Date.now }, getWorldEpoch: registry.getWorldEpoch, getActor: registry.getActor });
  getTownLifeRuntime().itemTemplates.releaseLocks({ worldId: world.worldId, worldEpoch: world.epoch,
    idempotencyKey: `reset-items:${world.epoch}`, sourceKey: `reset-items:${world.epoch}`, reasonCode });
  economy.releaseActive({ worldId: world.worldId, worldEpoch: world.epoch,
      idempotencyKey: `reset-reserves:${world.epoch}`, sourceKey: `reset-reserves:${world.epoch}`, reasonCode });
  db.prepare(`UPDATE town_event_deliveries SET status = 'dead', lease_token = NULL,
    lease_until = NULL, last_error = ? WHERE status IN ('pending', 'processing')
    AND event_id IN (SELECT event_id FROM town_domain_events WHERE world_id = ? AND world_epoch = ?)`)
    .run(reasonCode, world.worldId, world.epoch);
  registry.advanceEpoch({ expectedEpoch: world.epoch });
}

/** 丢掉一张图的运行实例且不回写（地图行已经被删了，回写会把它的居民又写回库里） */
function dropRuntime(mapId) {
  const rt = runtimes.get(mapId);
  if (!rt) return;
  withRuntime(rt, invalidateSceneCallbacks);   // 在途回调不再回写这一张图
  runtimes.delete(mapId);
}

/** 重新初始化世界：清地图/POI/居民/相遇历史，走向导 */
export function resetWorld() {
  const db = getDb();
  const registry = createTownActorRegistry(db);
  const world = registry.getWorldState();
  const nextWorld = db.transaction(() => {
    fenceInFlightWork(db, registry, world, 'WORLD_RESET');
    db.exec('UPDATE town_npcs SET home_location_id = NULL');
    db.exec('DELETE FROM town_npc_chat_messages');
    db.exec('DELETE FROM town_chat_messages');
    db.exec('DELETE FROM town_encounters');
    db.exec('DELETE FROM town_characters');
    db.exec('DELETE FROM town_npcs');
    db.exec('DELETE FROM town_locations');
    db.exec('DELETE FROM town_agent_state');
    db.exec('DELETE FROM town_maps');
    db.exec("UPDATE town_players SET sprite_asset_id = NULL, grid_x = NULL, grid_y = NULL, map_id = NULL WHERE id = 'me'");
    registry.synchronize();
    return registry.getWorldState();
  })();
  resetWorldState();
  shared.world = nextWorld;
  setTownBusScope(nextWorld);
  broadcastTownStateUpdated({ reason: 'world_reset' });
  return { ok: true, worldId: nextWorld.worldId, worldEpoch: nextWorld.epoch };
}

/**
 * 重新初始化**一张图**：清掉这张图的地图数据、POI、居民、相遇记录与入住角色，
 * 世界里别的镇原样保留——地图、地点、居民、相遇历史和运行实例都不动。
 *
 * 与 resetWorld 的区别只在「删什么」：删除全部按 map_id 收窄；止血那一段（作废在途演出、
 * 释放道具锁与托管款、跨 epoch）是世界维度的记账，没有地图维度，所以两侧共用。
 * 素材库不动：批量生图按 key 幂等复用，同世界观重建直接复用旧图，不重复烧生图。
 */
export function resetMap(mapId) {
  const db = getDb();
  const id = Number(mapId);
  if (!Number.isInteger(id)) return { ok: false, error: '地图 id 无效' };
  if (!getMapRow(id)) return { ok: false, error: '地图不存在' };

  const registry = createTownActorRegistry(db);
  const world = registry.getWorldState();
  const npcIds = db.prepare('SELECT id FROM town_npcs WHERE map_id = ?').all(id).map(r => r.id);
  const encounterIds = db.prepare('SELECT id FROM town_encounters WHERE map_id = ?').all(id).map(r => r.id);
  const inList = ids => `(${ids.map(() => '?').join(',')})`;

  const nextWorld = db.transaction(() => {
    fenceInFlightWork(db, registry, world, 'MAP_RESET');
    // 仅换掉重建图。其余地图的生活进度、工资冷却和交情跟随世界的新版本。
    for (const table of ['town_world_needs', 'town_social_ties', 'town_life_records', 'town_life_paths', 'town_trade_paths', 'town_life_invitations', 'town_player_memories']) {
      db.prepare('UPDATE ' + table + ' SET world_epoch=? WHERE world_id=? AND world_epoch=? AND map_id<>?')
        .run(world.epoch + 1, world.worldId, world.epoch, id);
    }
    // 聊天记录按「这张图的居民 / 这张图的相遇」清，别的镇的对话不跟着陪葬
    if (npcIds.length) {
      db.prepare(`DELETE FROM town_npc_chat_messages WHERE npc_id IN ${inList(npcIds)}`).run(...npcIds);
    }
    if (encounterIds.length) {
      db.prepare(`DELETE FROM town_chat_messages WHERE encounter_id IN ${inList(encounterIds)}`).run(...encounterIds);
    }
    db.prepare('DELETE FROM town_encounters WHERE map_id = ?').run(id);
    db.prepare('DELETE FROM town_characters WHERE map_id = ?').run(id);
    db.prepare('DELETE FROM town_npcs WHERE map_id = ?').run(id);
    db.prepare('DELETE FROM town_locations WHERE map_id = ?').run(id);
    db.prepare('DELETE FROM town_agent_state WHERE map_id = ?').run(id);
    db.prepare('DELETE FROM town_maps WHERE id = ?').run(id);
    // 玩家正站在这张图上：坐标作废，下面 loadState 会把他落到还活着的镇（没有别的镇就回未落座）
    db.prepare("UPDATE town_players SET grid_x = NULL, grid_y = NULL, map_id = NULL WHERE id = 'me' AND map_id = ?").run(id);
    registry.synchronize();
    return registry.getWorldState();
  })();

  dropRuntime(id);
  shared.world = nextWorld;
  setTownBusScope(nextWorld);
  if (shared.running) {
    loadState();   // 重建存活各图的实例，让它们拿到新的 world 视图并重新安置玩家
  } else {
    shared.player = null;
    shared.playerMapId = null;
    syncFocusRuntime();
  }
  broadcastTownStateUpdated({ reason: 'map_reset' });
  return { ok: true, mapId: id, worldId: nextWorld.worldId, worldEpoch: nextWorld.epoch };
}
