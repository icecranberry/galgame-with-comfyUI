import { assertCompleteDay, intervals, minuteOf, overlaps } from '../cohabitationSchedule.js';
import { resolveScheduleParticipants } from '../scheduleParticipants.js';

export function daily(db, id, day) {
  const raw = db.prepare('SELECT schedule_json FROM daily_schedules WHERE character_id=? AND schedule_date=?').pluck().get(id, day);
  if (!raw) return [];
  const activities = JSON.parse(raw);
  return Array.isArray(activities) ? activities : [];
}

export function visibleActivity(item) {
  if (!item?.lifeStep) return item;
  const { lifeStep, ...rest } = item;
  return rest;
}

function matches(item, step) {
  return item.lifeStep === step.id && JSON.stringify(visibleActivity(item)) === step.activity;
}

export function boundActivity(schedule, step) {
  const rows = schedule.filter(a => a.lifeStep === step.id);
  return rows.length === 1 && matches(rows[0], step) ? rows[0] : null;
}

// 赴约或奇遇要切分时先还原基础休闲段，不能让两个残段都继承这次尝试。
export function beforeOccupation(db, id, schedule, start, end) {
  return schedule.map(a => {
    if (!a.lifeStep || !intervals(a).some(([s, e]) => s < end && start < e)) return a;
    const step = db.prepare("SELECT * FROM life_steps WHERE id=? AND character_id=? AND status='scheduled'").get(a.lifeStep, id);
    return step && matches(a, step) ? JSON.parse(step.original) : visibleActivity(a);
  });
}

const mandatory = /睡眠|入睡|睡觉|就寝|午睡|起床|盥洗|洗漱|洗澡|沐浴|早饭|午饭|晚饭|早餐|午餐|晚餐|用餐|做饭|吃饭|上班|工作|值班|加班|会议|开会|办公|备课|上课|课程|作业|复习|考试|学习|训练|通勤|乘车|赶路|家务|打扫|照顾|照料|就医|治疗|复诊|吃药|约会|赴约|聚会|团体|共同|一起|陪伴|朋友|室友|同事|同学|家人|用户|奇遇/;
const leisure = /休闲|自由活动|自由时间|个人时间|自由支配|闲暇|消遣|娱乐|放松|独处|发呆|闲逛|散步|追剧|看剧|看电视|看电影|打游戏|玩游戏|听音乐|听歌|刷视频|刷手机|玩手机|看小说|闲读|阅读|兴趣爱好|休息/;

// 当天最后一段的 00:00 是次日零点。真正跨到次日凌晨的活动仍不纳入单日空档。
export function slotMinutes(a) {
  const start = minuteOf(a.startTime), end = minuteOf(a.endTime);
  return start === null || end === null || start === end ? 0 : (end || 1440) - start;
}

export function isLeisure(db, id, a) {
  if (slotMinutes(a) <= 0 || a.replyDelay !== 0 ||
      a.edited || a.meetupId || a.sharedEventId || a.lifeStep || a.specialMomentStatus ||
      !a.location || a.location === '未知') return false;
  const tags = Array.isArray(a.tags) ? a.tags.join(' ') : a.tags || '';
  const title = a.activity + ' ' + tags;
  // “工作台前的自由时间，直到晚餐铃响”没有占用上班或用餐时段。
  // 仅排除地点名和时间参照，标题及标签里的必要安排仍原样检查。
  const context = (a.description + ' ' + a.location).replace(/工作[台室间坊]|(?:早|午|晚)(?:餐|饭)(?:铃|之前|之后|前|后)/g, '');
  return leisure.test(title) && !mandatory.test(title + ' ' + context) &&
    !resolveScheduleParticipants(id, a, { db }).length;
}

export function candidates(db, id, day, now, fixed) {
  const schedule = daily(db, id, day);
  if (!schedule.length) return [];
  assertCompleteDay(schedule);
  return schedule.filter(a => localTime(day, a.startTime) > now.getTime() &&
    !fixed.some(f => overlaps(f, a)) && isLeisure(db, id, a));
}

function localTime(day, time) {
  return new Date(day + 'T' + time + ':00').getTime();
}

function writeDay(db, id, day, schedule) {
  assertCompleteDay(schedule);
  const result = db.prepare('UPDATE daily_schedules SET schedule_json=? WHERE character_id=? AND schedule_date=?')
    .run(JSON.stringify(schedule), id, day);
  if (!result.changes) throw new Error('当日日程已失效');
}

// 调用者持有短事务。保持时段、地点和外观资料，移除上一件事的取景内容。
export function bind(db, track, day, slot, plan, retryId = null) {
  const id = track.character_id;
  const schedule = daily(db, id, day);
  const original = JSON.stringify(slot);
  const index = schedule.findIndex(a => JSON.stringify(a) === original);
  if (index < 0) throw new Error('休闲时段已变化');
  const entry = { ...slot, activity: plan.activity, description: plan.description,
    tags: ['休闲'], participantIds: [], snapshotPrompt: '' };
  const args = [localTime(day, slot.startTime), localTime(day, slot.endTime === '00:00' ? '24:00' : slot.endTime), original, JSON.stringify(entry)];
  let stepId = retryId;
  if (retryId) {
    db.prepare('UPDATE life_steps SET start_ms=?,end_ms=?,original=?,activity=?,rebound=1,reason=NULL WHERE id=?')
      .run(...args, retryId);
  } else {
    stepId = db.prepare(`INSERT INTO life_steps(track_id,character_id,day,start_ms,end_ms,original,activity,visuals,status)
      VALUES(?,?,?,?,?,?,?,?,'scheduled')`).run(track.id, id, day, ...args, track.visuals).lastInsertRowid;
  }
  schedule[index] = { ...entry, lifeStep: stepId };
  writeDay(db, id, day, schedule);
  return stepId;
}

export function invalidateStep(db, step, now, reason) {
  let restored = false;
  if (step.status === 'scheduled') {
    const schedule = daily(db, step.character_id, step.day);
    const bound = boundActivity(schedule, step);
    if (schedule.some(a => a.lifeStep === step.id)) {
      const next = schedule.map(a => a === bound && now < step.start_ms ? JSON.parse(step.original)
        : a.lifeStep === step.id ? visibleActivity(a) : a);
      writeDay(db, step.character_id, step.day, next);
      restored = true;
    }
  }
  db.prepare("UPDATE life_steps SET status='invalid',reason=? WHERE id=?").run(reason, step.id);
  return restored;
}
