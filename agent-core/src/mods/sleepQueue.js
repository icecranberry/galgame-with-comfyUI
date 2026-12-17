import { hasFilter } from './codeBus.js';

// Only remember the original projected deadline. The message and its state
// continue to live in the host queue. A retry must keep its own backoff.
export function markProjectedSleep(db, id, until) {
  db.exec(`CREATE TABLE IF NOT EXISTS mod_sleep_queue(
    queue_id INTEGER PRIMARY KEY REFERENCES reply_queue(id) ON DELETE CASCADE,
    initial_deadline TEXT NOT NULL
  )`);
  db.prepare('INSERT INTO mod_sleep_queue VALUES (?,?)').run(id, until);
}

export function nextProjectedReply(db, projection, now = new Date()) {
  const active = hasFilter('scene.time') || hasFilter('schedule.activity');
  const tracking = db.prepare("SELECT 1 FROM sqlite_master WHERE type='table' AND name='mod_sleep_queue'").get()
    && db.prepare('SELECT 1 FROM mod_sleep_queue LIMIT 1').get();
  if (!active && !tracking) return undefined;
  const date = now.toISOString().slice(0, 19).replace('T', ' ');
  const rows = db.prepare(`SELECT rq.id, rq.character_id, rq.scheduled_reply_at, rq.delay_minutes,
      c.is_sleeping, c.sleep_until, ${tracking ? 'm.initial_deadline' : 'NULL'} AS initial_deadline
    FROM reply_queue rq JOIN characters c ON c.id=rq.character_id
    ${tracking ? 'LEFT JOIN mod_sleep_queue m ON m.queue_id=rq.id' : ''}
    WHERE rq.status='waiting' ORDER BY rq.scheduled_reply_at, rq.id`).all();
  const seen = new Map();
  for (const row of rows) {
    const id = row.character_id;
    if (!seen.has(id)) seen.set(id, active ? projection(id, now) : null);
    const override = seen.get(id);
    if (override?.sleeping) continue;
    const marked = row.initial_deadline != null;
    let due = row.scheduled_reply_at <= date;
    if (marked && !override && row.is_sleeping && row.sleep_until > date) continue;
    if (marked && row.initial_deadline === row.scheduled_reply_at) due = true;
    if (!marked && override && row.delay_minutes === -1 && row.scheduled_reply_at === row.sleep_until) due = true;
    if (due) return { id: row.id, projected: marked || !!override };
  }
  return null;
}
