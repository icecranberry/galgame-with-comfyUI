import { randomInt, randomUUID } from 'node:crypto';
import { getLocalDateKey } from '../../utils/localDate.js';
import { protectedScheduleActivities } from '../scheduleProtection.js';
import { profileKey } from './planner.js';
import { actor, interestHints, pending, running, savePlan, shiftDay, worldKey } from './repository.js';
import { bind, candidates, slotMinutes } from './schedule.js';

function currentTrack(db, id, trackId, world) {
  return db.prepare(`SELECT * FROM life_tracks WHERE character_id=? AND id=? AND world_key=? AND ended_ms IS NULL`)
    .get(id, trackId, world);
}

function sourcesValid(db, id, draft) {
  if (!draft.sources.length) return true;
  const active = new Set(interestHints(db, id).map(h => h.source));
  return draft.sources.every(source => active.has(source));
}

// 每次真正发布快照才替换周期。使用嵌套事务，附加规划损坏也能发布基础日程。
export function publishCycle(db, id, day, draft, now = new Date()) {
  db.prepare('DELETE FROM life_cycles WHERE character_id=?').run(id);
  if (!draft || draft.day !== day || getLocalDateKey(now) !== day) return;
  try {
    db.transaction(() => {
      if (!running(db) || draft.world !== worldKey()) return;
      const c = db.prepare('SELECT display_name,base_prompt,schedule_enabled FROM characters WHERE id=?').get(id);
      if (!c || c.schedule_enabled === 0 || profileKey(c) !== draft.profile || !sourcesValid(db, id, draft)) return;
      const a = actor(db, id);
      if ((a?.generation ?? null) !== draft.generation || (a && !a.enabled)) return;
      if (a?.world_key && a.world_key !== draft.world) return;
      if (a?.world_key === '') db.prepare('UPDATE life_actors SET world_key=? WHERE character_id=?').run(draft.world, id);
      const track = draft.trackId ? currentTrack(db, id, draft.trackId, draft.world) : null;
      if (draft.trackId && track?.version !== draft.version) return;
      if (!a) db.prepare(`INSERT INTO life_actors(character_id,enabled,since_ms,generation,world_key) VALUES(?,1,?,?,?)`)
        .run(id, now.getTime(), randomUUID(), draft.world);
      if (!draft.steps.length) {
        if (track && !pending(db, id)) savePlan(db, { character: { id }, day }, { ...draft, track, visuals: [] }, now.getTime());
        return;
      }
      db.prepare(`INSERT INTO life_cycles(character_id,cycle_id,first_day,last_day,track_id,plan_json) VALUES(?,?,?,?,?,?)`)
        .run(id, randomUUID(), day, shiftDay(day, draft.days - 1), draft.trackId, JSON.stringify(draft));
      // 只在正式快照上绑定今天。已有尝试先由检查器完成核对，不能在重排中重复执行。
      materialize(db, id, day, now);
    })();
  } catch (err) {
    console.warn('[life] skipped optional cycle', id, err.name);
  }
}

// 仅消费最早未完成的一组备选。错过一天就顺延，绝不凭日期直接跨过前置动作。
export function materialize(db, id, day, now) {
  const cycle = db.prepare('SELECT * FROM life_cycles WHERE character_id=? AND first_day<=? AND last_day>=?').get(id, day, day);
  if (!cycle || pending(db, id) || db.prepare('SELECT 1 FROM life_steps WHERE character_id=? AND day=?').get(id, day)) return false;
  const a = actor(db, id);
  if (!a?.enabled || a.skip_day === day) return false;
  const plan = JSON.parse(cycle.plan_json);
  if (a.world_key !== plan.world || !sourcesValid(db, id, plan)) {
    db.prepare('DELETE FROM life_cycles WHERE character_id=?').run(id);
    return false;
  }
  const stage = plan.steps.find(s => s.day > cycle.completed_stage)?.day;
  if (!stage || shiftDay(cycle.first_day, stage - 1) > day) return false;
  const step = plan.steps.find(s => s.day === stage && (s.after === 'any' || s.after === (cycle.last_effect || 'first')));
  if (!step) return false;
  const track = cycle.track_id ? currentTrack(db, id, cycle.track_id, a.world_key) : null;
  if (cycle.track_id && (!track || (cycle.completed_stage === 0 && track.version !== plan.version))) return false;
  if (track && track.review_day > day && cycle.completed_stage === 0) return false;
  const fixed = protectedScheduleActivities(db, [id], day)[id];
  const slots = candidates(db, id, day, now, fixed).filter(s => s.location === step.location &&
    slotMinutes(s) >= step.minutes);
  const slot = slots.find(s => s.startTime === step.slot) || slots[0];
  if (!slot) return false;

  const ms = now.getTime();
  const saved = savePlan(db, { character: { id }, day, world: a.world_key },
    { ...plan, decision: track ? 'continue' : 'start', track, visuals: step.visuals }, ms);
  const stepId = bind(db, saved, day, slot, step);
  plan.version = saved.version;
  db.prepare('UPDATE life_cycles SET track_id=?,plan_json=? WHERE character_id=?').run(saved.id, JSON.stringify(plan), id);
  // 单步冻结结算方式。新一轮排期不能覆盖上一轮仍未结束的尝试。
  // 拍照只跟随本次启用期间新发布的活动，旧存档与关停前的记录不自动补拍。
  const resolution = { cycleId: cycle.cycle_id, stage, mode: step.mode, outcomes: step.outcomes,
    reviewDays: plan.reviewDays, photoGeneration: a.generation, entry: step.entry || '' };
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
