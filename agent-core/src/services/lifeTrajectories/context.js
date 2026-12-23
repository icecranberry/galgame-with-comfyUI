import { getLocalDateKey } from '../../utils/localDate.js';
import { running, worldKey } from './repository.js';
import { boundActivity, daily } from './schedule.js';
import { freezeAppearance } from './appearance.js';

// 前端可传任意活动供普通预览。只把服务端已核实的当日快照与轨迹关联。
export function peekContext(db, id, activity, requestedDay, now = new Date()) {
  const day = getLocalDateKey(now);
  if (!running(db) || (requestedDay && requestedDay !== day)) return null;
  const step = photoStep(db, id, day);
  if (!step) return null;
  const bound = boundActivity(daily(db, id, day), step);
  if (!bound || !['activity','location','startTime','endTime'].every(k => activity[k] === bound[k])) return null;
  // 日程入口传短句，已结算的手账入口传正文。两者都只接受同一步的原文。
  if (activity.description !== bound.description && (!publishedEntry(step, now) || activity.description !== step.entry)) return null;
  return describePhoto(db, id, day, step, now);
}

// 自动拍摄只读已经核实并冻结的经历。排队跨过午夜或日程快照过期，都不能换用今天的场景。
export function settledPhotoContext(db, id, day, stepId, now) {
  const step = photoStep(db, id, day);
  if (!step || step.id !== stepId || step.status !== 'settled' || !step.settled_ms ||
      (step.photo_generation && step.photo_generation !== step.generation) ||
      step.settled_ms > now.getTime() || step.end_ms > now.getTime()) return null;
  return describePhoto(db, id, day, step, now);
}

function photoStep(db, id, day) {
  const step = db.prepare(`SELECT s.id,s.track_id,s.status,s.activity,s.visuals,s.start_ms,s.end_ms,s.settled_ms,s.effect,s.share,
    s.character_id,s.photo_appearance,json_extract(s.resolution,'$.entry') AS entry,
    json_extract(s.resolution,'$.photoGeneration') AS photo_generation,a.generation,a.world_key
    FROM life_steps s JOIN life_actors a ON a.character_id=s.character_id
    JOIN characters c ON c.id=a.character_id JOIN life_tracks t ON t.id=s.track_id
    WHERE s.character_id=? AND s.day=? AND s.status!='invalid' AND a.enabled=1
    AND COALESCE(c.schedule_enabled,1)=1 AND t.world_key=a.world_key`).get(id, day);
  return step && step.world_key === worldKey() ? step : null;
}

function publishedEntry(step, now) {
  return step.status === 'settled' && step.settled_ms && step.settled_ms <= now.getTime() &&
    step.end_ms <= now.getTime() && step.entry;
}

function describePhoto(db, id, day, step, now) {
  const bound = JSON.parse(step.activity);
  const started = step.start_ms <= now.getTime();
  const visuals = started ? JSON.parse(step.visuals) : [];
  // 仅取这一步之前已核实的同一件事。物件来自当时冻结的记录，不能用最新轨迹替旧照片补细节。
  const prior = started && db.prepare(`SELECT activity,visuals FROM life_steps
    WHERE track_id=? AND character_id=? AND day<? AND status='settled' AND settled_ms<=?
    ORDER BY day DESC LIMIT 1`).get(step.track_id, id, day, now.getTime());
  const priorAct = prior && JSON.parse(prior.activity);
  const samePlace = priorAct && priorAct.location === bound.location;
  const previous = prior ? JSON.parse(prior.visuals) : [];
  const recurring = previous.filter(v => visuals.includes(v));
  const items = [
    visuals.length && '本次物件是' + visuals.join('、') + '，自然保留外形和颜色。',
    recurring.length && '上一次也有' + recurring.join('、') + '，沿用相同的外观。',
    samePlace && '上次也在这个地点，保留相同的场地特征，取景随这次的活动变化。',
    samePlace && previous.length && !recurring.length && '此前用过' + previous.join('、') + '，仅在本次仍用到时沿用，不额外添物。',
    priorAct && '上次的动作是「' + priorAct.activity + '」，只作区分。照片只画今天的动作，让变化落在手势、物件或神情上。',
  ].filter(Boolean).join('');
  // 回看最多通过动作和神态反映这次尝试。不给摄影请求原始结论、下一步打算或来源。
  const closing = step.end_ms <= now.getTime() && step.settled_ms && step.settled_ms <= now.getTime() &&
    step.share !== 'internal' && {
      setback: '取景于这次尝试的末尾，角色停下来检查不太理想的地方。',
      progress: '取景于这次尝试的末尾，角色仔细端详刚有起色的部分。',
      finished: '取景于刚做完的瞬间，角色正在查看自己的成果。',
      stopped: '取景于这次尝试的末尾，角色停下动作，准备收拾手边的东西。',
    }[step.effect];
  const phase = closing || (started ? '只表现当时正在做的动作，不预设结果或展示成品。' : '仅预览准备动手的场景，不呈现成品或结果。');
  return {
    stepId: step.id, generation: step.generation, activity: bound, day, startMs: step.start_ms,
    appearance: freezeAppearance(db, step, now.getTime()),
    entry: publishedEntry(step, now) || '',
    note: items + phase + '只拍角色本人。',
    // 尚未开始的照片只是预览，不挂接为实际经历。
    started,
  };
}

export function linkPeek(db, id, context, taskId, source = 'peek') {
  if (!context?.started || !running(db)) return;
  const step = db.prepare("SELECT id,day,activity,status FROM life_steps WHERE id=? AND character_id=? AND status!='invalid'")
    .get(context.stepId, id);
  if (!step || step.day !== context.day || step.activity !== JSON.stringify(context.activity)) return;
  if (source === 'auto_photo' ? step.status !== 'settled' : !boundActivity(daily(db, id, step.day), step)) return;
  const linked = db.prepare(`INSERT OR IGNORE INTO life_links(step_id,source,source_id,created_ms)
    SELECT s.id,?,?,? FROM life_steps s JOIN life_actors a ON a.character_id=s.character_id
    WHERE s.id=? AND s.character_id=? AND s.status!='invalid' AND a.enabled=1 AND a.generation=? AND a.world_key=?`)
    .run(source, taskId, Date.now(), context.stepId, id, context.generation, worldKey()).changes;
  if (linked) db.prepare('UPDATE life_steps SET photo_pending=0 WHERE id=?').run(step.id);
  return linked;
}
