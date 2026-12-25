import { randomUUID } from 'node:crypto';
import { getDb } from '../../db/index.js';
import { getLocalDateKey } from '../../utils/localDate.js';
import { ensureTodaySchedule, invalidateCache } from '../scheduleManager.js';
import { protectedScheduleActivities } from '../scheduleProtection.js';
import { assertScheduleIdle } from '../scheduleGenerationLock.js';
import { broadcast } from '../unifiedStreamBus.js';
import { bind, boundActivity, candidates, daily, invalidateStep, slotMinutes } from './schedule.js';
import { actor, pending, running, resetActor, saveOutcome, removeMissingSources } from './repository.js';
import { decideOutcome } from './planner.js';
import { writeJournal } from './journal.js';
import { localOutcome, materialize } from './cycle.js';
import { budget, weightedLifeOrder } from './budget.js';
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

export function pauseAllLife(db) {
  for (const id of db.prepare('SELECT character_id FROM life_actors WHERE enabled=1').pluck().all()) {
    pauseLife(db, id);
  }
}

// 降档或首次升级时，只撤回超额且尚未开始的安排。保留标题，下次抽到时仍能绑定。
function releaseExcess(db, now) {
  const day = getLocalDateKey(now);
  const { limit, used } = budget(db, day);
  if (!limit || used <= limit) return [];
  const steps = db.prepare(`SELECT * FROM life_steps WHERE day=? AND status='scheduled'
    AND start_ms>?`).all(day, now.getTime());
  const keep = Math.max(0, steps.length - (used - limit));
  const retained = new Set(weightedLifeOrder(db, steps.map(s => s.character_id), day).slice(0, keep));
  const changed = [];
  for (const step of steps) {
    if (retained.has(step.character_id)) continue;
    const bound = boundActivity(daily(db, step.character_id, day), step);
    if (invalidateStep(db, step, now.getTime(), 'daily_limit')) changed.push(step.character_id);
    // 删除尚未执行的占位，允许当天调高上限后再抽中。已被外部日程打断的仍按原规则失效。
    if (bound) db.prepare("DELETE FROM life_steps WHERE id=? AND status='invalid'").run(step.id);
  }
  return changed;
}

export function setLifeLimit(db, limit) {
  const changed = db.transaction(() => {
    if (!limit) {
      db.prepare('UPDATE life_pool SET enabled=0 WHERE id=1').run();
      pauseAllLife(db);
      return [];
    }
    db.prepare('UPDATE life_pool SET enabled=1,daily_limit=? WHERE id=1').run(limit);
    const released = releaseExcess(db, new Date());
    db.prepare(`UPDATE life_actors SET check_ms=0 WHERE enabled=1 AND NOT EXISTS (
      SELECT 1 FROM life_steps s WHERE s.character_id=life_actors.character_id AND s.status IN ('scheduled','confirmed'))`).run();
    return released;
  }).immediate();
  for (const id of changed) notify(id);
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
  if (!running(db) || character?.schedule_enabled === 0) {
    const changed = resetActor(db, id, ms, 'pause');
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
  const ctx = { day, character, step, track, generation: a.generation, lease: randomUUID() };
  const rule = JSON.parse(step.resolution || '{}');
  let outcome = rule.pendingOutcome || localOutcome(db, step, track);
  if (!outcome) {
    const calls = a.budget_day === day ? a.calls : 0;
    if (calls >= 2) {
      outcome = localOutcome(db, step, track, true);
    } else {
      db.prepare('UPDATE life_actors SET budget_day=?,calls=? WHERE character_id=?').run(day, calls + 1, id);
    }
  }
  db.prepare('UPDATE life_actors SET lease=?,lease_until=? WHERE character_id=?')
    .run(ctx.lease, ms + 10 * MINUTE, id);
  if (outcome && !rule.pendingOutcome) freezeOutcome(db, step, outcome);
  return { ctx, outcome };
}

// 只冻结判定，不提前发布。写作重试和进程重启都不重抽练习、不重复判断转折。
function freezeOutcome(db, step, outcome) {
  db.prepare(`UPDATE life_steps SET resolution=json_set(json_remove(COALESCE(resolution,'{}'),'$.entry'),
    '$.pendingOutcome',json(?)) WHERE id=? AND status='confirmed'`).run(JSON.stringify(outcome), step.id);
}

function ownsWork(db, ctx, ms) {
  const id = ctx.character.id;
  const a = actor(db, id);
  if (a?.generation !== ctx.generation || a.lease !== ctx.lease) return false;
  if (!a.enabled || !running(db) || a.lease_until < ms ||
      JSON.stringify(dueCharacter(db, id)) !== JSON.stringify(ctx.character)) {
    db.prepare('UPDATE life_actors SET lease=NULL,lease_until=0 WHERE character_id=?').run(id);
    return false;
  }
  assertScheduleIdle([id]);
  return true;
}

function finish(db, ctx, outcome, entry, ms) {
  if (!ownsWork(db, ctx, ms)) return false;
  db.prepare('UPDATE life_actors SET lease=NULL,lease_until=0 WHERE character_id=?').run(ctx.character.id);
  saveOutcome(db, ctx, outcome, ms, entry);
  return true;
}

// 日程锁和 DB 事务只覆盖读写，不占住玩家的编辑或模型调用。
export async function checkLifeActor(db, id, { clock = () => new Date(), request } = {}) {
  const now = clock();
  const day = getLocalDateKey(now);
  let ctx, outcome;
  try {
    assertScheduleIdle([id]);
    if (running(db) && actor(db, id)?.enabled && dueCharacter(db, id)?.schedule_enabled !== 0 &&
        day === getLocalDateKey() && !daily(db, id, day).length &&
        db.prepare('SELECT 1 FROM schedule_templates WHERE character_id=?').get(id)) ensureTodaySchedule(id);
    const work = db.transaction(() => prepare(db, id, now)).immediate();
    if (work.changed) notify(id);
    ({ ctx, outcome } = work);
    if (!ctx) return;
    broadcast('life_tracks_changed', {});
    if (!outcome) {
      const decision = await decideOutcome(ctx, request);
      if (!db.transaction(() => {
        if (!ownsWork(db, ctx, clock().getTime())) return false;
        freezeOutcome(db, ctx.step, decision);
        return true;
      }).immediate()) return;
      outcome = decision;
    }
    let entry;
    try {
      entry = await writeJournal(db, ctx, outcome, request);
    } catch (err) {
      const failures = db.prepare(`UPDATE life_steps SET resolution=json_set(resolution,'$.journalFailures',
        COALESCE(json_extract(resolution,'$.journalFailures'),0)+1)
        WHERE id=? AND status='confirmed' AND EXISTS(SELECT 1 FROM life_actors WHERE character_id=? AND lease=?)
        RETURNING json_extract(resolution,'$.journalFailures')`).pluck().get(ctx.step.id, id, ctx.lease);
      if (!failures || failures < 3) throw err;
      // 避免持续的模型故障卡住后续日程。只保留已确认的事实，缺正文不自动拍照。
      console.warn('[life] journal unavailable', id, err.name);
    }
    if (db.transaction(() => finish(db, ctx, outcome, entry, clock().getTime())).immediate()) {
      broadcast('life_tracks_changed', {});
      return true;
    }
  } catch (err) {
    if (ctx) {
      db.prepare(`UPDATE life_actors SET lease=NULL,lease_until=0,check_ms=? WHERE character_id=? AND lease=?`)
        .run(clock().getTime() + 15 * MINUTE, id, ctx.lease);
    }
    if (err.status !== 409) console.warn('[life] check deferred', id, outcome ? 'journal' : ctx ? 'outcome' : 'schedule', err.name);
  }
}

// 只查尚未确认的活动和今天可执行的周期。没有周期的旧日程不触发补生成。
export function dueLifeActors(db, now = new Date(), random = Math.random) {
  const day = getLocalDateKey(now);
  const pool = budget(db, day);
  const rows = db.prepare(`SELECT a.character_id, s.end_ms FROM life_actors a
    JOIN characters c ON c.id=a.character_id
    LEFT JOIN life_steps s ON s.character_id=a.character_id AND s.status IN ('scheduled','confirmed')
    LEFT JOIN life_cycles p ON p.character_id=a.character_id
    WHERE a.enabled=1 AND a.lease_until<=@ms AND a.check_ms<=@ms
      AND (s.id IS NOT NULL OR (@room AND COALESCE(c.schedule_enabled,1)=1 AND p.first_day<=@day AND p.last_day>=@day
        AND a.skip_day IS NOT @day AND NOT EXISTS (SELECT 1 FROM life_steps t WHERE t.character_id=a.character_id AND t.day=@day)))
    ORDER BY a.check_ms`).all({ day, ms: now.getTime(), room: Number(pool.used < pool.limit) });
  // 已占位的活动不参与抽选。先核对在途活动，再分配新名额，最后处理可能等待模型的结算。
  const ongoing = [], candidates = [], ended = [];
  for (const { character_id, end_ms } of rows) {
    if (end_ms === null) candidates.push(character_id);
    else if (end_ms > now.getTime()) ongoing.push(character_id);
    else ended.push(character_id);
  }
  return [...ongoing, ...weightedLifeOrder(db, candidates, day, random), ...ended];
}

let timer, busy = false;
async function tick() {
  if (busy) return;
  busy = true;
  try {
    const db = getDb();
    if (!running(db)) return;
    const photos = () => void runLifePhoto(db).catch(err => console.warn('[life] photo scheduler deferred', err.name));
    photos();
    for (const id of dueLifeActors(db)) {
      if (!running(db)) break;
      if (await checkLifeActor(db, id)) photos();
    }
  } catch (err) { console.warn('[life] tick deferred', err.name); }
  finally { busy = false; }
}

function wakeScheduler() {
  if (timer) setImmediate(tick);
}

export function startLifeScheduler() {
  if (timer) return;
  const db = getDb();
  if (!running(db)) pauseAllLife(db);
  else for (const id of db.transaction(() => releaseExcess(db, new Date())).immediate()) notify(id);
  timer = setInterval(tick, MINUTE);
  timer.unref();
  if (running(getDb())) wakeScheduler();
}
