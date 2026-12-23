import { getLocalDateKey } from '../utils/localDate.js';

const readArray = raw => { try { const value = JSON.parse(raw || '[]'); return Array.isArray(value) ? value : []; } catch { return []; } };

/** 明确约定和奇遇占用属于当天硬约束；普通全天模板不是“全天没空”。 */
export function protectedScheduleActivities(db, ids, date = getLocalDateKey()) {
  const result = {};
  for (const id of ids) {
    const row = db.prepare('SELECT schedule_json FROM daily_schedules WHERE character_id=? AND schedule_date=?').get(id, date);
    const all = readArray(row?.schedule_json);
    const eventBindings = db.prepare("SELECT choice_history FROM character_events WHERE character_id=? AND status IN ('pending','open','engaged')").all(id)
      .flatMap(e => readArray(e.choice_history).slice(0, 1).map(h => h.scheduleBinding?.activity).filter(Boolean));
    const fixed = all.filter(a => a.edited || eventBindings.some(e => e.activity === a.activity && e.location === a.location));
    for (const pending of db.prepare("SELECT activity_json FROM pending_schedule_changes WHERE character_id=? AND target_date=? AND status='pending'").all(id, date)) {
      try { fixed.push(JSON.parse(pending.activity_json)); } catch { /* invalid old queued change */ }
    }
    result[id] = fixed;
  }
  return result;
}
