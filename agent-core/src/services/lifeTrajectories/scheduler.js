import { randomUUID } from 'node:crypto';
import { getDb } from '../../db/index.js';
import { getLocalDateKey } from '../../utils/localDate.js';
import { ensureTodaySchedule, invalidateCache } from '../scheduleManager.js';
import { protectedScheduleActivities } from '../scheduleProtection.js';
import { assertScheduleIdle } from '../scheduleGenerationLock.js';
import { broadcast } from '../unifiedStreamBus.js';
import { bind, boundActivity, candidates, daily, invalidateStep, slotMinutes } from './schedule.js';
import { actor, pending, running, resetActor, worldKey, saveOutcome, removeMissingSources } from './repository.js';
import { decideOutcome } from './planner.js';
import { localOutcome, materialize } from './cycle.js';
import { claimDecision } from './budget.js';
import { runLifePhoto } from './autoPhotos.js';
import { freezeAppearance } from './appearance.js';

const MINUTE = 60000;
const dueCharacter = (db, id) => db.prepare('SELECT id,display_name,base_prompt,short_prompt,schedule_enabled FROM characters WHERE id=?').get(id);

function notify(id) {
  invalidateCache(id);
  broadcast('schedule_changed', { character_id: id, target_date: getLocalDateKey(), source: 'life' });
}

export function rollbackLifeSources(db, conversationId) {
  const id = Number(/^char_(\d+)$/.exec(conversationId)?.[1]);
  if (id && actor(db, id) && removeMissingSources(db, id, Date.now())) queueMicrotask(() => notify(id));
}

export function setLifeEnabled(db, id, enabled) {
  const changed = db.transaction(() => {
    const old = actor(db, id);
    if (old && Boolean(old.enabled) === enabled) return false;
    const now = Date.now();
    db.prepare(`INSERT INTO life_actors(character_id,enabled,since_ms,generation) VALUES(?,?,?,?)
      ON CONFLICT(character_id) DO UPDATE SET enabled=excluded.enabled`).run(id, Number(enabled), now, randomUUID());
    return resetActor(db, id, now, 'toggle');
  })();
  if (changed) notify(id);
  if (enabled) wakeScheduler();
}

export function pauseLife(db, id, clear = false) {
  if (!actor(db, id)) return;
  const changed = db.transaction(() => resetActor(db, id, Date.now(), clear ? 'clear' : 'pause', { clear }))();
  if (changed) {
    invalidateCache(id);
    // 调用者可能正在清空聊天的事务中，提交后再刷新页面。
    queueMicrotask(() => notify(id));
  }
}

export function pauseAllLife(db, { worldChanged = false } = {}) {
  const world = worldChanged ? worldKey() : null;
  for (const a of db.prepare('SELECT character_id,world_key FROM life_actors WHERE enabled=1').all()) {
    if (a.world_key !== world) pauseLife(db, a.character_id);
  }
}

export function setLifeLimit(db, limit, autoPhotos) {
  db.transaction(() => {
    db.prepare('UPDATE life_pool SET daily_limit=? WHERE id=1').run(limit);
    if (autoPhotos !== undefined) {
      db.prepare('UPDATE life_pool SET photo_limit=? WHERE id=1').run(Number(autoPhotos));
      if (!autoPhotos) db.prepare('UPDATE life_steps SET photo_pending=0 WHERE photo_pending=1').run();
    }
    if (!limit) pauseAllLife(db);
  }).immediate();
  broadcast('life_tracks_changed', { available: running(db) });
  if (limit) wakeScheduler();
}

function available(db, id, day, now) {
  const fixed = protectedScheduleActivities(db, [id], day)[id];
  return candidates(db, id, day, now, fixed);
}

// 开启时没有现成计划就等待下一轮正常日程，不能为了补规划而重排全天。
export function lifeAvailability(db, id, now = new Date()) {
  const day = getLocalDateKey(now);
  return db.prepare('SELECT 1 FROM life_cycles WHERE character_id=? AND first_day<=? AND last_day>=?')
    .get(id, day, day) ? 'ready' : 'pending';
}

function reconcile(db, a, step, day, now) {
  const id = a.character_id;
  if (step.status === 'confirmed') return { step };
  const time = now.getTime();
  const actual = boundActivity(daily(db, id, step.day), step);
  if (!actual) {
    // 重排前还没开始时，原意向可在同地、时长足够的时段重新绑定一次。
    if (step.reason === 'replan' && step.day === day && time < step.start_ms && !step.rebound && a.skip_day !== day) {
      const old = JSON.parse(step.activity);
      const slot = available(db, id, day, now).find(s => s.location === old.location &&
        slotMinutes(s) * MINUTE >= step.end_ms - step.start_ms);
      if (slot) {
        bind(db, { id: step.track_id, character_id: id }, day, slot, old, step.id);
        return { changed: true };
      }
    }
    return { changed: invalidateStep(db, step, time, 'missing_or_interrupted') };
  }
  if (time >= step.start_ms && !step.photo_appearance) freezeAppearance(db, step, time);
  if (time < step.end_ms) return {};
  db.prepare("UPDATE life_steps SET status='confirmed' WHERE id=? AND status='scheduled'").run(step.id);
  return { step };
}

function prepare(db, id, now) {
  const a = actor(db, id);
  const ms = now.getTime(), day = getLocalDateKey(now);
  if (!a?.enabled || a.lease_until > ms || a.check_ms > ms) return {};
  const character = dueCharacter(db, id);
  const world = worldKey();
  if (!running(db) || character?.schedule_enabled === 0 || world !== a.world_key) {
    const changed = resetActor(db, id, ms, 'paused_or_world_changed', { world });
    db.prepare('UPDATE life_actors SET check_ms=? WHERE character_id=?').run(ms + MINUTE, id);
    return { changed };
  }
  db.prepare('UPDATE life_actors SET check_ms=? WHERE character_id=?').run(ms + MINUTE, id);
  if (removeMissingSources(db, id, ms)) return { changed: true };
  const old = pending(db, id);
  const action = old ? reconcile(db, a, old, day, now) : {};
  if (old && !action.step) return action;
  if (!action.step) {
    const changed = materialize(db, id, day, now);
    if (!changed) {
      const midnight = new Date(now).setHours(24, 0, 0, 0);
      db.prepare('UPDATE life_actors SET check_ms=? WHERE character_id=?').run(Math.min(ms + 30 * MINUTE, midnight), id);
    }
    return { changed };
  }

  const step = action.step;
  const track = db.prepare('SELECT * FROM life_tracks WHERE id=?').get(step.track_id);
  const ctx = { day, character, step, track, world, generation: a.generation, lease: randomUUID() };
  const local = localOutcome(db, step, track);
  const calls = a.budget_day === day ? a.calls : 0;
  if (local || calls >= 2 || !claimDecision(db, day)) {
    // 额度紧张时只保留真实尝试。不会让未定结果阻塞其他角色或明天的执行。
    saveOutcome(db, ctx, local || localOutcome(db, step, track, true), ms);
    return { settled: true };
  }
  db.prepare(`UPDATE life_actors SET budget_day=?,calls=?,lease=?,lease_until=? WHERE character_id=?`)
    .run(day, calls + 1, ctx.lease, ms + 10 * MINUTE, id);
  return { ctx };
}

function commit(db, ctx, result, now) {
  const id = ctx.character.id;
  const a = actor(db, id);
  if (a?.generation !== ctx.generation || a.lease !== ctx.lease) return false;
  db.prepare('UPDATE life_actors SET lease=NULL,lease_until=0 WHERE character_id=?').run(id);
  const ms = now.getTime();
  if (!a.enabled || !running(db) || a.lease_until < ms || getLocalDateKey(now) !== ctx.day ||
      worldKey() !== ctx.world || JSON.stringify(dueCharacter(db, id)) !== JSON.stringify(ctx.character)) return false;
  assertScheduleIdle([id]);
  saveOutcome(db, ctx, result, ms);
  return true;
}

// 日程锁和 DB 事务只覆盖读写，不占住玩家的编辑或模型调用。
export async function checkLifeActor(db, id, { clock = () => new Date(), request } = {}) {
  const now = clock();
  const day = getLocalDateKey(now);
  let ctx;
  try {
    assertScheduleIdle([id]);
    if (running(db) && actor(db, id)?.enabled && dueCharacter(db, id)?.schedule_enabled !== 0 &&
        day === getLocalDateKey() && !daily(db, id, day).length &&
        db.prepare('SELECT 1 FROM schedule_templates WHERE character_id=?').get(id)) ensureTodaySchedule(id);
    const work = db.transaction(() => prepare(db, id, now)).immediate();
    if (work.changed) notify(id);
    else if (work.settled) broadcast('life_tracks_changed', {});
    ctx = work.ctx;
    if (!ctx) return;
    broadcast('life_tracks_changed', {});
    const result = await decideOutcome(ctx, request);
    if (db.transaction(() => commit(db, ctx, result, clock())).immediate()) broadcast('life_tracks_changed', {});
  } catch (err) {
    if (ctx) {
      db.prepare(`UPDATE life_actors SET lease=NULL,lease_until=0,check_ms=? WHERE character_id=? AND lease=?`)
        .run(clock().getTime() + 15 * MINUTE, id, ctx.lease);
    }
    if (err.status !== 409) console.warn('[life] check deferred', id, ctx ? 'outcome' : 'schedule', err.name);
  }
}

// 只查尚未确认的活动和今天可执行的周期。没有周期的旧日程不触发补生成。
export function dueLifeActors(db, now = new Date()) {
  const day = getLocalDateKey(now);
  return db.prepare(`SELECT a.character_id FROM life_actors a
    JOIN characters c ON c.id=a.character_id
    LEFT JOIN life_steps s ON s.character_id=a.character_id AND s.status IN ('scheduled','confirmed')
    LEFT JOIN life_cycles p ON p.character_id=a.character_id
    WHERE a.enabled=1 AND a.lease_until<=@ms AND a.check_ms<=@ms
      AND (s.id IS NOT NULL OR (COALESCE(c.schedule_enabled,1)=1 AND p.first_day<=@day AND p.last_day>=@day
        AND a.skip_day IS NOT @day AND NOT EXISTS (SELECT 1 FROM life_steps t WHERE t.character_id=a.character_id AND t.day=@day)))
    ORDER BY CASE WHEN s.end_ms<=@ms AND (s.resolution IS NULL OR json_extract(s.resolution,'$.mode')='turn') THEN 1 ELSE 0 END,
      a.check_ms,a.character_id`).pluck().all({ day, ms: now.getTime() });
}

let timer, busy = false;
async function tick() {
  if (busy) return;
  busy = true;
  try {
    const db = getDb();
    if (!running(db)) return;
    for (const id of dueLifeActors(db)) {
      if (!running(db)) break;
      await checkLifeActor(db, id);
    }
    void runLifePhoto(db).catch(err => console.warn('[life] photo scheduler deferred', err.name));
  } catch (err) { console.warn('[life] tick deferred', err.name); }
  finally { busy = false; }
}

function wakeScheduler() {
  if (timer) setImmediate(tick);
}

export function startLifeScheduler() {
  if (timer) return;
  if (!running(getDb())) pauseAllLife(getDb());
  timer = setInterval(tick, MINUTE);
  timer.unref();
  if (running(getDb())) wakeScheduler();
}
