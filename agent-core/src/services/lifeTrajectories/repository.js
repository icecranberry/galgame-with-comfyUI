import { randomUUID } from 'node:crypto';
import { config } from '../../config.js';
import { getLocalDateKey } from '../../utils/localDate.js';
import { boundActivity, daily, invalidateStep } from './schedule.js';

export function running(db) {
  return config.features.schedule !== false && process.env.FEATURE_LIFE_TRACKS !== 'false' &&
    db.prepare('SELECT enabled FROM life_pool WHERE id=1').pluck().get() > 0;
}

export function actor(db, id) {
  return db.prepare('SELECT * FROM life_actors WHERE character_id=?').get(id);
}

export function pending(db, id) {
  return db.prepare(`SELECT * FROM life_steps WHERE character_id=? AND status IN ('scheduled','confirmed') ORDER BY end_ms LIMIT 1`).get(id);
}

export function resetActor(db, id, now, reason, { clear = false } = {}) {
  const step = pending(db, id);
  let changed = false;
  if (step?.status === 'confirmed' && !clear) {
    // 已经核实过整段日程。停用时不等待模型，也不抹掉发生过的尝试。
    const track = db.prepare('SELECT * FROM life_tracks WHERE id=?').get(step.track_id);
    const frozen = JSON.parse(step.resolution || '{}').pendingOutcome;
    saveOutcome(db, { step, track }, frozen || { state: 'active', effect: 'attempt', share: 'internal',
      fact: '尝试了「' + JSON.parse(step.activity).activity + '」，效果未定。', next: '', reviewDays: 1 }, now);
  } else if (step) changed = invalidateStep(db, step, now, reason);
  db.prepare('DELETE FROM life_cycles WHERE character_id=?').run(id);
  db.prepare('UPDATE life_steps SET photo_pending=0 WHERE character_id=? AND photo_pending=1').run(id);
  if (clear) db.prepare('DELETE FROM life_tracks WHERE character_id=?').run(id);
  // 代次在停用、清空或重新启用时变更。重新启用不重置当天的转折重试次数。
  db.prepare(`UPDATE life_actors SET generation=?,since_ms=?,lease=NULL,lease_until=0,check_ms=0
    WHERE character_id=?`).run(randomUUID(), now, id);
  return changed;
}

// 在发布事务内、覆盖旧快照之前调用。只有重排时仍完整绑定的意向才允许另找一次时段。
export function beforeSchedulePublish(db, id, directed, day = getLocalDateKey()) {
  if (directed) {
    // 即使当天稍后才开启，也要让用户指定的安排优先。
    db.prepare(`INSERT OR IGNORE INTO life_actors(character_id,enabled,since_ms,generation) VALUES(?,1,?,?)`)
      .run(id, Date.now(), randomUUID());
  }
  db.prepare(`UPDATE life_actors SET check_ms=0,skip_day=CASE WHEN ? THEN ? ELSE skip_day END
    WHERE character_id=?`).run(directed ? 1 : 0, day, id);
  const step = pending(db, id);
  if (!directed && step?.day === day && step.status === 'scheduled' && boundActivity(daily(db, id, day), step)) {
    db.prepare("UPDATE life_steps SET reason='replan' WHERE id=?").run(step.id);
  }
}

export function shiftDay(now, days) {
  const date = new Date(typeof now === 'string' ? now + 'T12:00:00' : now);
  date.setDate(date.getDate() + days);
  return getLocalDateKey(date);
}

export function interestHints(db, id, sources = null) {
  // 只读本人仍有效的非私密兴趣类别。原话、关系和其他角色资料不传给日程或生图。
  if (!config.features.memory) return [];
  // 续用时按原始来源核实，不能因为出现了更新的兴趣、挤出选题窗口就丢掉未完成的计划。
  const rows = db.prepare(`SELECT memory_id, judgment FROM memory_fragments
    WHERE conversation_id=? AND subject='character' AND status='active' AND memory_type IN ('knowledge','skill')
      ${sources ? 'AND memory_id IN (SELECT value FROM json_each(?))' : ''}
    ORDER BY id DESC LIMIT 24`).all('char_' + id, ...(sources ? [JSON.stringify(sources)] : []));
  const labels = new Set();
  const hints = [];
  for (const row of rows) {
    const label = row.judgment?.match(/(?:喜欢|热爱|爱好是|擅长|常常|想学)(?:学习|练习)?(摄影|绘画|画画|吉他|弹琴|书法|手工|烘焙|料理|园艺|跑步|舞蹈|读书|写作|编织|拼图)/)?.[1];
    if (!label || labels.has(label) || /不喜|不爱|不再|以前|放弃|讨厌|不擅长|曾经|秘密/.test(row.judgment)) continue;
    labels.add(label);
    hints.push({ ref: 'F' + (hints.length + 1), label, source: row.memory_id });
    if (hints.length === 3) break;
  }
  return hints;
}

// 删除来源只撤销未开始的安排。已发生的尝试不因回滚失去自身事实。
export function removeMissingSources(db, id, now) {
  const removed = db.prepare(`DELETE FROM life_links WHERE source='memory'
    AND step_id IN (SELECT id FROM life_steps WHERE character_id=?)
    AND NOT EXISTS (SELECT 1 FROM memory_fragments m WHERE m.conversation_id=?
      AND m.memory_id=life_links.source_id AND m.status='active') RETURNING step_id`).pluck().all(id, 'char_' + id);
  if (!removed.length) return false;
  const step = pending(db, id);
  if (!step || !removed.includes(step.id) || step.status !== 'scheduled' || step.start_ms <= now) return false;
  const changed = invalidateStep(db, step, now, 'source_removed');
  db.prepare('DELETE FROM life_cycles WHERE character_id=? AND track_id=?').run(id, step.track_id);
  db.prepare("DELETE FROM life_tracks WHERE id=? AND fact=''").run(step.track_id);
  return changed;
}

export function currentTrack(db, id, trackId) {
  return db.prepare(`SELECT * FROM life_tracks WHERE character_id=? AND id=? AND ended_ms IS NULL`)
    .get(id, trackId);
}

export function sourcesValid(db, id, draft) {
  if (!draft.sources.length) return true;
  const active = new Set(interestHints(db, id, draft.sources).map(h => h.source));
  return draft.sources.every(source => active.has(source));
}

function nextPlanStep(cycle, plan) {
  const stage = plan.steps.find(s => s.day > cycle.completed_stage)?.day;
  return plan.steps.find(s => s.day === stage && (s.after === 'any' || s.after === (cycle.last_effect || 'first')));
}

// 生命周期由实际结算决定。旧日程过期、当天没有空档或名额用尽都不代表计划完成。
export function unfinishedPlan(db, id) {
  const cycle = db.prepare('SELECT * FROM life_cycles WHERE character_id=?').get(id);
  if (!cycle) return null;
  const plan = JSON.parse(cycle.plan_json);
  const step = nextPlanStep(cycle, plan);
  if (!step || !sourcesValid(db, id, plan)) return null;
  const track = cycle.track_id ? currentTrack(db, id, cycle.track_id) : null;
  if (cycle.track_id && (!track || (!cycle.completed_stage && track.version !== plan.version))) return null;
  return { cycle, plan, step, track };
}

export function planningContext(db, id, day) {
  const tracks = db.prepare(`SELECT * FROM life_tracks WHERE character_id=? AND ended_ms IS NULL
    ORDER BY review_day,changed_ms,id`).all(id);
  const due = tracks.filter(t => t.review_day <= day);
  const free = ['main', 'minor'].filter(kind => !tracks.some(t => t.kind === kind));
  const recent = db.prepare(`SELECT topic FROM life_tracks WHERE character_id=?
    AND (ended_ms IS NOT NULL OR review_day>?) ORDER BY changed_ms DESC LIMIT 4`).pluck().all(id, day);
  return { due, free, recent };
}

export function savePlan(db, ctx, plan, now) {
  const id = ctx.character.id;
  // 复查间隔从结算或明确决定等待时算起，未完成的首次尝试仍可在次日重排。
  const when = plan.steps.length ? ctx.day : shiftDay(now, plan.reviewDays);
  if (plan.decision === 'start') {
    // 旧库的 world_key 非空约束保留兼容。同类旧事可分别继续，新建时按角色统一检查空位。
    const saved = db.prepare(`INSERT INTO life_tracks(character_id,world_key,kind,topic,state,access,visuals,review_day,changed_ms)
      SELECT @id,'',@kind,@topic,'new',@access,@visuals,@whenDay,@now
      WHERE NOT EXISTS (SELECT 1 FROM life_tracks WHERE character_id=@id AND kind=@kind AND ended_ms IS NULL)
      RETURNING *`)
      .get({ id, kind: plan.kind, topic: plan.topic, access: plan.access, visuals: JSON.stringify(plan.visuals), whenDay: when, now });
    if (!saved) throw new Error('occupied track kind');
    return saved;
  }
  const track = plan.track;
  const state = { wait: 'waiting', pause: 'paused', drop: 'abandoned' }[plan.decision] || (track.fact ? 'active' : 'new');
  const updated = db.prepare(`UPDATE life_tracks SET state=?,visuals=?,access=?,review_day=?,changed_ms=?,ended_ms=?,
    version=version+1 WHERE id=? AND version=? RETURNING *`)
    .get(state, plan.visuals.length ? JSON.stringify(plan.visuals) : track.visuals, plan.access, when,
      now, state === 'abandoned' ? now : null, track.id, track.version);
  if (!updated) throw new Error('stale track');
  return updated;
}

export function saveOutcome(db, ctx, result, now, entry = '') {
  const terminal = ['completed', 'abandoned'].includes(result.state);
  const queuePhoto = !!entry && config.features.imageGenMode !== 'off';
  // 未结算的旧步骤可能带预写正文。只发布这次事后生成的内容。
  const resolution = JSON.parse(ctx.step.resolution || '{}');
  delete resolution.pendingOutcome;
  delete resolution.journalFailures;
  resolution.entry = entry;
  const changed = db.prepare(`UPDATE life_steps SET status='settled',effect=?,fact=?,share=?,settled_ms=?,resolution=?,
    photo_pending=(? AND NOT EXISTS(SELECT 1 FROM life_links l
      WHERE l.step_id=life_steps.id AND l.source IN ('peek','auto_photo')))
    WHERE id=? AND status='confirmed'`).run(result.effect, result.fact, result.share, now, JSON.stringify(resolution), Number(queuePhoto), ctx.step.id);
  if (!changed.changes) throw new Error('stale result');
  const saved = db.prepare(`UPDATE life_tracks SET state=?,fact=?,intention=?,review_day=?,changed_ms=?,ended_ms=?,
    version=version+1 WHERE id=? AND version=?`)
    .run(result.state, result.fact, result.next, shiftDay(now, result.reviewDays), now,
      terminal ? now : null, ctx.track.id, ctx.track.version);
  if (!saved.changes) throw new Error('stale track');
  if (resolution.cycleId) {
    const { cycleId, stage } = resolution;
    // 上一轮迟到的结果不得推进新一轮的指针。
    const cycle = db.prepare(`UPDATE life_cycles SET completed_stage=?,last_effect=?
      WHERE cycle_id=? AND track_id=? AND completed_stage<? RETURNING plan_json,completed_stage,last_effect`)
      .get(stage, result.effect, cycleId, ctx.track.id, stage);
    if (cycle) {
      // 已经没有可走的分支就等下一次日程发布，不让后台继续反复尝试。
      if (terminal || !nextPlanStep(cycle, JSON.parse(cycle.plan_json))) {
        db.prepare('DELETE FROM life_cycles WHERE cycle_id=?').run(cycleId);
      }
    }
  }
}
