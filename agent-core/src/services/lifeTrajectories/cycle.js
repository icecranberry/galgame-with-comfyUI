import { randomInt, randomUUID } from 'node:crypto';
import { getLocalDateKey } from '../../utils/localDate.js';
import { protectedScheduleActivities } from '../scheduleProtection.js';
import { cycleDays, profileKey } from './planner.js';
import { actor, currentTrack, pending, running, savePlan, shiftDay, sourcesValid, unfinishedPlan } from './repository.js';
import { budget } from './budget.js';
import { bind, candidates, slotMinutes } from './schedule.js';

function openSlot(db, id, day, now, step) {
  const fixed = protectedScheduleActivities(db, [id], day)[id];
  const slots = candidates(db, id, day, now, fixed).filter(s => s.location === step.location &&
    slotMinutes(s) >= step.minutes);
  return slots.find(s => s.startTime === step.slot) || slots[0];
}

// 发布时重新读取进度，不能让重试的草稿或手动重排替换未完成的计划。
// 使用嵌套事务，附加规划损坏也能发布基础日程。
export function publishCycle(db, id, day, draft, now = new Date(), days = null) {
  if (getLocalDateKey(now) !== day || !running(db)) return;
  try {
    db.transaction(() => {
      const c = db.prepare('SELECT display_name,base_prompt,schedule_enabled FROM characters WHERE id=?').get(id);
      const a = actor(db, id);
      if (!c || c.schedule_enabled === 0 || (a && !a.enabled)) return;
      const previous = unfinishedPlan(db, id);
      if (previous) {
        // 只更新可排期的截止日期。没有合适时段时仍保留原始标题、分支和已完成阶段。
        const last = shiftDay(day, (days ?? cycleDays(db, day, false)) - 1);
        db.prepare('UPDATE life_cycles SET last_day=MAX(last_day,?) WHERE cycle_id=?').run(last, previous.cycle.cycle_id);
        materialize(db, id, day, now);
        return;
      }
      if (pending(db, id)) return;
      // 兼容旧存档中已走完或来源已撤销的计划。
      db.prepare('DELETE FROM life_cycles WHERE character_id=?').run(id);
      if (!draft || draft.day !== day || (a?.generation ?? null) !== draft.generation ||
          profileKey(c) !== draft.profile || !sourcesValid(db, id, draft)) return;
      const track = draft.trackId ? currentTrack(db, id, draft.trackId) : null;
      if (draft.trackId && track?.version !== draft.version) return;
      if (!a) db.prepare(`INSERT INTO life_actors(character_id,enabled,since_ms,generation) VALUES(?,1,?,?)`)
        .run(id, now.getTime(), randomUUID());
      if (!draft.steps.length) {
        if (track) savePlan(db, { character: { id }, day }, { ...draft, track, visuals: [] }, now.getTime());
        return;
      }
      db.prepare(`INSERT INTO life_cycles(character_id,cycle_id,first_day,last_day,track_id,plan_json) VALUES(?,?,?,?,?,?)`)
        .run(id, randomUUID(), day, shiftDay(day, draft.days - 1), draft.trackId, JSON.stringify(draft));
      materialize(db, id, day, now);
    })();
  } catch (err) {
    console.warn('[life] skipped optional cycle', id, err.name);
  }
}

// 仅消费最早未完成的一组备选。错过一天就顺延，绝不凭日期直接跨过前置动作。
export function materialize(db, id, day, now) {
  // 批量发布、单人重排与跨日调度走同一入口。检查名额和绑定活动必须在同一写事务里。
  const pool = budget(db, day);
  if (pool.used >= pool.limit) return false;
  const a = actor(db, id);
  if (!a?.enabled || a.skip_day === day || pending(db, id) ||
      db.prepare('SELECT 1 FROM life_steps WHERE character_id=? AND day=?').get(id, day)) return false;
  const active = unfinishedPlan(db, id);
  if (!active) return false;
  const { cycle, plan, step, track } = active;
  if (cycle.last_day < day || shiftDay(cycle.first_day, step.day - 1) > day) return false;
  if (track && track.review_day > day && cycle.completed_stage === 0) return false;
  const slot = openSlot(db, id, day, now, step);
  if (!slot) return false;

  const ms = now.getTime();
  const saved = savePlan(db, { character: { id }, day },
    { ...plan, decision: track ? 'continue' : 'start', track, visuals: step.visuals }, ms);
  const stepId = bind(db, saved, day, slot, step);
  plan.version = saved.version;
  db.prepare('UPDATE life_cycles SET track_id=?,plan_json=? WHERE character_id=?').run(saved.id, JSON.stringify(plan), id);
  // 单步冻结结算方式。新一轮排期不能覆盖上一轮仍未结束的尝试。
  // 拍照只跟随本次启用期间新发布的活动，旧存档与关停前的记录不自动补拍。
  const resolution = { cycleId: cycle.cycle_id, stage: step.day, mode: step.mode, outcomes: step.outcomes,
    reviewDays: plan.reviewDays, photoGeneration: a.generation };
  db.prepare('UPDATE life_steps SET resolution=? WHERE id=?').run(JSON.stringify(resolution), stepId);
  for (const source of plan.sources) {
    db.prepare("INSERT INTO life_links(step_id,source,source_id,created_ms) VALUES(?,'memory',?,?)").run(stepId, source, ms);
  }
  return true;
}

// 只在确认发生后的事务里抽取一次。旧版本的步骤没有候选结果，沿用原来的事后判断。
export function localOutcome(db, step, track, fallback = false) {
  const rule = step.resolution && JSON.parse(step.resolution);
  if (!fallback && (!rule || rule.mode === 'turn')) return null;
  const basic = { state: 'active', reviewDays: rule?.reviewDays ?? 1, next: '', share: track.access };
  if (rule?.mode === 'practice' && !fallback) {
    const past = db.prepare("SELECT count(*) AS n, sum(effect='setback') AS setbacks FROM life_steps WHERE track_id=? AND status='settled'")
      .get(track.id);
    // 有过练习、从挫折中再尝试时，略微提高进展机会。始终允许失败。
    const chance = Math.min(80, 45 + Math.min(past.n, 5) * 5 + (past.setbacks ? 10 : 0));
    const effect = randomInt(100) < chance ? 'progress' : 'setback';
    const choice = rule.outcomes.find(o => o.effect === effect);
    if (choice) return { ...basic, ...choice };
  }
  const activity = JSON.parse(step.activity).activity;
  return { ...basic, effect: 'attempt', fact: '尝试了「' + activity + '」。', share: 'internal' };
}
