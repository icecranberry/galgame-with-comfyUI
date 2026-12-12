import { config } from '../config.js';
import { getDb } from '../db/index.js';
import { getLocalDateKey } from '../utils/localDate.js';
import { loadAffinity } from './emotionEngine.js';
import { recentMeetups, WAIT_LEAD } from './meetupContext.js';
import { recoverMeetupShares } from './meetupSharing.js';
import { ensurePendingScheduleChanges } from './scheduleEditor.js';
import { generateGreeting } from './proactive/proactiveGreeting.js';
import { isProactiveEligible, tryAcquireChar, releaseChar } from './proactive/proactiveEligibility.js';
import { getProactiveMode } from './proactive/proactiveTiming.js';
import { writeProactiveMessage, deliverProactiveMessage } from './proactiveChatScheduler.js';
import { recordUnreadPrivateReply } from './privateChatState.js';

const retryAfter = new Map();

function canWrite(db, row) {
  return row && row.schedule_enabled !== 0 && config.features.schedule !== false
    && getProactiveMode(config.features) !== 'off'
    && isProactiveEligible(db, row.character_id, { automatic: row.phase !== 'traveling' });
}

// 沿用私聊稳定前缀、世界书与 low 档口语开场。每种回应最多投递一次，不累计未回复惩罚。
export async function sendMeetupNote(db, row) {
  const { id, character_id: characterId, phase, activity } = row;
  const traveling = phase === 'traveling';
  const column = traveling ? 'travel_note' : 'wait_note';
  if ((!traveling && phase !== 'waiting') || row[column] || !canWrite(db, row) || !tryAcquireChar(characterId)) return;
  try {
    const character = db.prepare('SELECT * FROM characters WHERE id=?').get(characterId);
    const latest = db.prepare('SELECT max(id) FROM raw_messages WHERE conversation_id=?').pluck();
    const conversation = 'char_' + characterId;
    const lastId = latest.get(conversation);
    const context = `${row.target_date} ${activity.startTime}，${activity.location}，${activity.activity}`;
    const task = traveling
      ? '对方刚用赴约卡告诉你还在路上。回一句让对方安心的话，接续你提过的现场细节。'
      : '你提前到了约定地点。给对方发一句带有现场小细节的私聊，例如留了什么位置。';
    const reply = await generateGreeting(db, character, {
      affinity: loadAffinity(characterId),
      motive: { name: '等候赴约', desc: context },
      meetupTask: `本次约定：${context}。${task}对方尚未到场，不催促、不责备，不假设已经见面或合影。`,
    });
    const fresh = recentMeetups(db, characterId, Date.now(), id)[0];
    if (fresh?.phase !== phase || fresh[column] || latest.get(conversation) !== lastId || !canWrite(db, fresh)) return;
    const saved = db.transaction(() => {
      if (!db.prepare(`UPDATE chat_meetups SET ${column}=? WHERE id=? AND status=? AND ${column} IS NULL`)
        .run(reply.greeting, id, row.status).changes) return;
      const message = writeProactiveMessage(db, character, reply);
      recordUnreadPrivateReply(db, characterId, message.rawId);
      reply.lorebookTurn?.commit();
      return message;
    })();
    if (saved) deliverProactiveMessage(character, saved);
  } finally {
    releaseChar(characterId);
  }
}

export function runMeetupCheck(db, now = new Date()) {
  const time = now.getTime();
  db.prepare("UPDATE chat_meetups SET status='missed' WHERE status IN ('planned','traveling') AND end_at<=?").run(time);
  if (config.features.schedule === false) return;
  if (db.prepare("SELECT 1 FROM pending_schedule_changes WHERE source='meetup' AND status='pending' AND target_date=?")
    .get(getLocalDateKey(now))) ensurePendingScheduleChanges(now);
  if (getProactiveMode(config.features) === 'off') return;
  for (const [id, until] of retryAfter) if (until <= time) retryAfter.delete(id);
  const due = db.prepare(`SELECT id, character_id FROM chat_meetups WHERE
    (status='planned' AND start_at<=? AND wait_note IS NULL) OR (status='traveling' AND travel_note IS NULL)`)
    .all(time + WAIT_LEAD);
  for (const { id, character_id } of due) {
    if (retryAfter.has(id)) continue;
    const row = recentMeetups(db, character_id, time, id)[0];
    if (row) sendMeetupNote(db, row).catch(err => {
      retryAfter.set(id, Date.now() + 5 * 60_000);
      console.warn('[meetup] 等候消息未发送', err.message);
    });
  }
}

let timer;
export function startMeetupScheduler() {
  if (timer) return;
  recoverMeetupShares(getDb());
  const tick = () => {
    try { runMeetupCheck(getDb()); }
    catch (error) { console.warn('[meetup] 巡查失败', error.message); }
  };
  tick();
  timer = setInterval(tick, 30_000);
  timer.unref?.();
}
