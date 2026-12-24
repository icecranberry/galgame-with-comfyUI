import { makeUserPicture } from '../services/userPictures.js';
import { Router } from 'express';
import { config } from '../config.js';
import { getDb } from '../db/index.js';
import { getLocalDateKey } from '../utils/localDate.js';
import { recentMeetups, TRAVEL_LEAD, WAIT_LEAD } from '../services/meetupContext.js';
import { sendMeetupNote } from '../services/meetupScheduler.js';
import { sharingEnabled } from '../services/meetupSharing.js';
import { rescheduleAppointment } from '../services/privateChatAppointments.js';
import { releaseMeetupSlot, MAX_APPOINTMENT_DAYS } from '../services/scheduleEditor.js';
import { assertScheduleIdle } from '../services/scheduleGenerationLock.js';
import { shareMeetupMoment } from '../services/scheduleSpecialMoment.js';
import { broadcast } from '../services/unifiedStreamBus.js';

export { startMeetupScheduler } from '../services/meetupScheduler.js';

const router = Router();
export default router;

function reject(message, status = 409) {
  throw Object.assign(new Error(message), { status });
}

function actionsFor(row, time) {
  const active = config.features.schedule !== false && row.schedule_enabled !== 0;
  if (row.phase === 'met') {
    if (['posted', 'private'].includes(row.share_status)) return [];
    const actions = ['private'];
    if (row.share_status !== 'generating' && sharingEnabled(row)) {
      actions.push(row.share_status === 'failed' ? 'retry' : 'share');
    }
    return actions;
  }
  if (row.phase === 'cancelled') return [];
  const actions = active ? ['reschedule'] : [];
  if (row.phase === 'missed') return actions;
  actions.push('cancel');
  if (active && row.scheduled) {
    if (time >= row.start_at - WAIT_LEAD) actions.push('arrive');
    if (time >= row.start_at - TRAVEL_LEAD && row.phase !== 'traveling') actions.push('travel');
  }
  return actions;
}

export function listMeetupCards(db, characterId, now = new Date()) {
  const time = now.getTime();
  const rows = recentMeetups(db, characterId, time);
  const event = db.prepare(`SELECT id FROM character_events WHERE character_id=? AND status IN ('open','engaged')
    AND datetime(expires_at)>datetime('now') AND json_valid(choice_history)
    AND json_extract(choice_history,'$[0].scheduleBinding.activity.meetupId')=?`);
  const cards = rows.map(row => ({
    id: row.id, characterId: row.character_id, characterName: row.display_name, date: row.target_date,
    title: row.activity.activity, location: row.activity.location, start: row.activity.startTime, end: row.activity.endTime,
    phase: row.phase, share: row.share_status, actions: actionsFor(row, time),
    note: row.travel_note || row.wait_note || '',
    eventId: row.phase === 'met' ? event.get(row.character_id, row.id)?.id : undefined,
  }));
  const limit = new Date(now);
  limit.setDate(limit.getDate() + MAX_APPOINTMENT_DAYS);
  return { cards, today: getLocalDateKey(now), lastDate: getLocalDateKey(limit) };
}

router.get('/', (req, res) => {
  const id = req.query.characterId;
  if (id !== undefined && !/^[1-9]\d*$/.test(id)) return res.status(400).json({ error: '角色编号无效' });
  res.set('Cache-Control', 'no-store').json(listMeetupCards(getDb(), id ? Number(id) : null));
});

// 一个同步事务内校验时间、角色、状态和日程占用。客户端只提交动作，不能提交到场时间或发帖内容。
export function applyMeetupAction(db, id, body, now = new Date()) {
  const { action, characterId, date, start } = body;
  if (!Number.isSafeInteger(characterId) || characterId < 1) reject('角色编号无效', 400);
  return db.transaction(() => {
    const [row] = recentMeetups(db, characterId, now.getTime(), id);
    if (!row) reject('约定已变更，请刷新', 404);
    if (!actionsFor(row, now.getTime()).includes(action)) reject('赴约状态已变化，请查看最新约定');
    switch (action) {
      case 'travel':
      case 'arrive':
        db.prepare('UPDATE chat_meetups SET status=?, arrived_at=? WHERE id=?')
          .run(action === 'arrive' ? 'met' : 'traveling', action === 'arrive' ? now.getTime() : null, id);
        break;
      case 'cancel':
      case 'reschedule': {
        assertScheduleIdle([characterId]);
        if (row.phase !== 'missed') releaseMeetupSlot(db, row);
        db.prepare('UPDATE chat_meetups SET status=? WHERE id=?')
          .run(action === 'cancel' ? 'cancelled' : 'rescheduled', id);
        if (action === 'cancel') break;
        const result = rescheduleAppointment(db, row, date, start, now);
        if (!result.ok) {
          const alt = result.offer?.activity;
          if (alt && result.status === 'conflict') reject(`这段时间已有安排，可以试试 ${alt.startTime}。`);
          reject('这个时段无法安排，请选择未来七天内的空闲时间，保留原时长且不跨天。');
        }
        db.prepare('UPDATE chat_meetups SET replacement_id=? WHERE id=?').run(result.activity.meetupId, id);
        break;
      }
      case 'private':
        db.prepare("UPDATE chat_meetups SET share_status='private' WHERE id=?").run(id);
        break;
      case 'share':
      case 'retry':
        db.prepare("UPDATE chat_meetups SET share_status='generating' WHERE id=?").run(id);
        break;
    }
    return recentMeetups(db, characterId, now.getTime(), id)[0];
  }).immediate();
}

const photographing = new Set();
router.post('/:id/photo', async (req, res) => {
  const db = getDb();
  const characterId = req.body?.characterId;
  if (!Number.isSafeInteger(characterId) || characterId <= 0) return res.status(400).json({ error: '无效的角色' });
  const [row] = recentMeetups(db, characterId, Date.now(), req.params.id);
  if (row?.phase !== 'met' || !row.arrived_at) return res.status(409).json({ error: '确认见面后才能拍合照' });
  if (photographing.has(row.id)) return res.status(409).json({ error: '这次约定正在拍照' });
  photographing.add(row.id);
  try {
    res.json({ url: await makeUserPicture(db, { meetup: row }) });
  } catch (error) { res.status(error.status || 502).json({ error: error.message }); }
  finally { photographing.delete(row.id); }
});

router.post('/:id', (req, res) => {
  const db = getDb();
  const { action, characterId } = req.body || {};
  try {
    const row = applyMeetupAction(db, req.params.id, req.body || {});
    const refresh = () => broadcast('schedule_state_change', { character_id: characterId, reason: 'meetup' });
    if (action === 'travel') sendMeetupNote(db, row).catch(error => console.warn('[meetup]', error.message));
    if (action === 'share' || action === 'retry') {
      shareMeetupMoment(row).catch(error => {
        db.prepare("UPDATE chat_meetups SET share_status='failed' WHERE id=? AND share_status='generating'").run(row.id);
        console.warn('[meetup] 同框分享未完成', error.message);
      }).finally(refresh);
    }
    refresh();
    res.json({ ok: true });
  } catch (error) {
    if (!error.status) console.error('[meetup]', error.message);
    res.status(error.status || 500).json({ error: error.status ? error.message : '暂时无法更新约定' });
  }
});
