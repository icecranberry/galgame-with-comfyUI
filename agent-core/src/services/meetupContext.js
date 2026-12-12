// 时间均与日程共用服务端本地钟。是否到场只取决于用户明确确认的 arrived_at。
const MINUTE = 60_000;
export const WAIT_LEAD = 2 * MINUTE;
export const TRAVEL_LEAD = 30 * MINUTE;
export const RECENT = 24 * 60 * MINUTE;

export function meetupPhase(row, now = Date.now()) {
  if (!['planned', 'traveling'].includes(row.status)) return row.status;
  if (now >= row.end_at) return 'missed';
  if (!row.scheduled) return 'tentative';
  if (row.status === 'traveling') return 'traveling';
  return now >= row.start_at - WAIT_LEAD ? 'waiting' : 'planned';
}

// 暂定记录须等到快照实际落地。日程被清空、占用或重排时也不凭时钟宣称到场。
export function recentMeetups(db, characterId = null, now = Date.now(), id = null) {
  return db.prepare(`
    SELECT m.*, c.display_name, c.schedule_enabled, c.moments_disabled,
      EXISTS(SELECT 1 FROM daily_schedules d,
        json_each(CASE WHEN json_valid(d.schedule_json) THEN d.schedule_json ELSE '[]' END) a
        WHERE d.character_id=m.character_id AND d.schedule_date=m.target_date
          AND a.type='object' AND a.value->>'meetupId'=m.id
          AND a.value->>'startTime'=m.activity_json->>'startTime'
          AND a.value->>'endTime'>=m.activity_json->>'endTime') scheduled
    FROM chat_meetups m JOIN characters c ON m.character_id=c.id
    WHERE m.end_at>@since AND m.status!='rescheduled'
      ${characterId ? 'AND m.character_id=@characterId' : ''}
      ${id ? 'AND m.id=@id' : ''}
    ORDER BY m.start_at
  `).all({ since: now - RECENT, characterId, id }).map(row => ({
    ...row, activity: JSON.parse(row.activity_json), phase: meetupPhase(row, now),
  }));
}

function whenWhere(row) {
  const { startTime, endTime, location } = row.activity;
  return `${row.target_date} ${startTime}–${endTime}${location && location !== '未知' ? ' · ' + location : ''}`;
}

export function keepsakeMeetups(db, characterId, focusId = null) {
  return db.prepare(`
    SELECT m.target_date, m.id, m.activity_json,
      CASE WHEN json_valid(p.images) THEN json_extract(p.images,'$[0]') END image
    FROM chat_meetups m LEFT JOIN moment_posts p ON p.id=m.post_id AND p.status='done'
      AND p.character_id=m.character_id AND m.share_status='posted'
    WHERE m.character_id=? AND m.status='met' AND m.arrived_at IS NOT NULL
    ORDER BY (m.id=?) DESC, m.arrived_at DESC, m.rowid DESC LIMIT 20
  `).all(characterId, focusId).map(row => {
    const activity = JSON.parse(row.activity_json);
    return { id: String(row.id), title: activity.activity, date: row.target_date,
      detail: whenWhere({ ...row, activity }), imageUrl: typeof row.image === 'string' ? row.image : '' };
  });
}

const facts = {
  tentative: '暂定，日程尚未落实，不能当作已见面。',
  planned: '已约好，还没见面。',
  waiting: '你已在等，对方尚未确认到场。',
  traveling: '对方明确说还在路上，尚未见面。',
  met: '对方已确认到场，你们已经见面。',
  missed: '时段已过，未确认见面。原因未知，不推断爽约，不责怪、不索要解释。',
  cancelled: '已取消，没有见面。',
};

// 仅注入私聊动态区。沿用 low，按已确认事实接话，无需模型推断到场。
export function meetupContext(db, characterId) {
  if (!characterId) return '';
  const now = Date.now();
  const rows = recentMeetups(db, characterId, now);
  const current = rows.filter(r => r.end_at > now && r.phase !== 'cancelled').slice(0, 3);
  const last = rows.filter(r => r.end_at <= now || r.phase === 'cancelled').at(-1);
  if (last) current.push(last);
  if (!current.length) return '';
  const lines = current.map(row => {
    const notes = [row.wait_note, row.travel_note].filter(Boolean).join(' / ');
    const sharing = row.phase !== 'met' ? '' : row.share_status === 'posted'
      ? '同框朋友圈已发。' : '未发布同框朋友圈，不把见面当作已合影或同意公开。';
    return `${whenWhere(row)} ${row.activity.activity}：${facts[row.phase]}${sharing}${notes ? ' 你此前发过：' + notes : ''}`;
  });
  return ['【赴约实况】以此为准，日程只表示计划。若对方在聊天里表示出发或到场，提醒用赴约卡确认。取消、改期也在卡片操作。', ...lines].join('\n');
}
