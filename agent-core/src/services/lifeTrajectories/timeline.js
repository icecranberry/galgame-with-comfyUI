import { getLocalDateKey } from '../../utils/localDate.js';
import { imageUrlExists } from '../imagePaths.js';
import { budget, LIMITS } from './budget.js';
import { running } from './repository.js';
import { boundActivity, daily } from './schedule.js';

const PAGE = 30;

function photographs(db, rows) {
  const pictures = new Map();
  if (!rows.length) return pictures;
  const tasks = db.prepare(`SELECT l.step_id,l.created_ms,i.output_paths FROM life_links l
    JOIN life_steps s ON s.id=l.step_id JOIN image_tasks i ON i.id=l.source_id
    WHERE l.source IN ('peek','auto_photo') AND i.status='done' AND i.conversation_id='char_'||s.character_id||'_schedule_peek'
      AND l.step_id IN (SELECT value FROM json_each(?)) ORDER BY l.created_ms`).all(JSON.stringify(rows.map(r => r.id)));
  for (const task of tasks) {
    let urls;
    try { urls = JSON.parse(task.output_paths); } catch { continue; }
    if (!Array.isArray(urls)) continue;
    const photo = pictures.get(task.step_id) || { images: [], firstPhotoMs: task.created_ms };
    for (const url of urls) {
      if (typeof url === 'string' && url.startsWith('/images/') && !photo.images.includes(url) && imageUrlExists(url)) photo.images.push(url);
    }
    if (photo.images.length) pictures.set(task.step_id, photo);
  }
  return pictures;
}

// 手账、日历与相册共享可见范围。回看一件事时，日期与图片都不能混入同一角色的其他经历。
function journalScope(db, characterId, since, time) {
  const available = running(db);
  const sql = `FROM life_steps s
      JOIN life_actors a ON a.character_id=s.character_id JOIN characters c ON c.id=s.character_id
    WHERE s.status!='invalid' AND s.start_ms<=?
      AND EXISTS (SELECT 1 FROM life_links l WHERE l.step_id=s.id AND l.source IN ('peek','auto_photo'))
      AND (s.status!='scheduled' OR (? AND a.enabled=1 AND COALESCE(c.schedule_enabled,1)=1))
      ${characterId ? 'AND s.character_id=?' : ''}
      ${since ? "AND s.track_id=(SELECT track_id FROM life_steps WHERE character_id=s.character_id AND day=? AND status IN ('confirmed','settled'))" : ''}`;
  const args = [time, Number(available), ...(characterId ? [characterId] : []), ...(since ? [since] : [])];
  const visible = row => row.status !== 'scheduled' || boundActivity(daily(db, row.character_id, row.day), row);

  // 关联存在不代表成片仍可用。按查询顺序分批核对任务和文件，只让有图的记录占用分页名额。
  function select(fields, clause, params, limit = Infinity) {
    const rows = db.prepare(`SELECT ${fields} ${sql} ${clause}`).iterate(...args, ...params);
    const result = [], batch = [];
    function collect() {
      const photos = photographs(db, batch);
      for (const row of batch) {
        const photo = photos.get(row.id);
        if (photo && visible(row)) result.push({ ...row, ...photo });
        if (result.length === limit) break;
      }
      batch.length = 0;
    }
    for (const row of rows) {
      batch.push(row);
      if (batch.length === Math.min(PAGE + 1, limit)) collect();
      if (result.length === limit) break;
    }
    if (batch.length) collect();
    return result;
  }
  return { select, available };
}

// 正文结算和第一张成片都就绪后才提醒。晚到的照片不被此前的已读时间吞掉。
export function unreadTracks(db, time, seen) {
  const { select } = journalScope(db, null, null, time);
  const rows = select('s.id,s.status,s.settled_ms', `AND s.status='settled' AND s.end_ms<=? AND s.settled_ms<=?
    AND (s.settled_ms>? OR EXISTS (SELECT 1 FROM life_links l WHERE l.step_id=s.id
      AND l.source IN ('peek','auto_photo') AND l.created_ms>?))`, [time, time, seen, seen]);
  let count = 0, latest = null;
  for (const row of rows) {
    const published = Math.max(row.settled_ms, row.firstPhotoMs);
    if (published <= seen || published > time) continue;
    count++;
    latest = Math.max(latest || 0, published);
  }
  return { count, latest };
}

// 只把已经发生、且对手账可见的信息交给页面。
const entryFields = `s.id,s.character_id,s.day,s.activity,s.status,s.start_ms,s.end_ms,
  json_extract(s.resolution,'$.entry') AS entry,
  (SELECT MIN(h.day) FROM life_steps h WHERE h.track_id=s.track_id AND h.status IN ('confirmed','settled')) AS first_day,
  (SELECT MAX(h.day) FROM life_steps h WHERE h.track_id=s.track_id AND h.day<s.day
    AND h.status IN ('confirmed','settled')) AS previous_day,
  EXISTS (SELECT 1 FROM life_steps h WHERE h.track_id=s.track_id AND h.day>s.day
    AND h.status IN ('confirmed','settled')) AS has_followup,
  s.share,s.effect,s.fact,s.settled_ms`;

function entries(rows, time) {
  return rows.map(row => {
    const activity = JSON.parse(row.activity);
    const phase = time < row.end_ms ? 'ongoing'
      : row.status === 'settled' ? 'past' : 'checking';
    const settled = phase === 'past' && row.status === 'settled' && row.settled_ms <= time;
    return {
      characterId: row.character_id, day: row.day, phase,
      previousDay: row.previous_day,
      since: row.first_day && (row.first_day < row.day || row.has_followup) ? row.first_day : null,
      start: activity.startTime, end: activity.endTime, title: activity.activity,
      location: activity.location, description: (settled && row.entry) || activity.description,
      effect: settled && row.share !== 'internal' ? row.effect : null,
      result: settled && row.share === 'public' ? row.fact : '',
      images: row.images,
    };
  });
}

function journalState(db, day, available) {
  const pool = budget(db, day);
  const disabled = db.prepare('SELECT character_id FROM life_actors WHERE enabled=0').pluck().all();
  return { day, available, disabled, budget: { ...pool, limits: LIMITS } };
}

// 每人每天最多一步，一次取完整月份。跨月箭头直接找最近的一条，不用逐月下载空页。
function personalMonth(db, characterId, requested, now, since) {
  const { select, available } = journalScope(db, characterId, since, now.getTime());
  const day = getLocalDateKey(now);
  function neighbor(boundary, earlier) {
    const [row] = select('s.id,s.character_id,s.day,s.activity,s.status',
      `AND s.day ${earlier ? '<' : '>'} ? ORDER BY s.day ${earlier ? 'DESC' : 'ASC'}`, [boundary], 1);
    return row?.day || null;
  }
  const month = requested === 'latest' ? (neighbor('9999-12-31', true) || day).slice(0, 7) : requested;
  const first = month + '-01', last = month + '-31';
  const rows = select(entryFields, 'AND s.day BETWEEN ? AND ? ORDER BY s.day DESC', [first, last]);
  const items = entries(rows, now.getTime());
  const earlier = neighbor(first, true), later = neighbor(last, false);
  // 旧月历仍可读取日期和照片索引。个人页只把同一天的成片贴进对应的记录。
  return { ...journalState(db, day, available), month, items, earlier, later,
    days: items.map(item => item.day),
    photos: items.flatMap(item => item.images.map(url => ({ day: item.day, characterId, url }))) };
}

// 独立于右页游标，只返回所选月的日期和已可见照片。使用本地月界，避免 UTC 换日。
export function journalMonth(db, characterId, month, now = new Date(), since = null) {
  if (characterId) return personalMonth(db, characterId, month, now, since);
  const { select } = journalScope(db, characterId, since, now.getTime());
  const start = new Date(month + '-01T00:00:00');
  const end = new Date(start);
  end.setMonth(start.getMonth() + 1);
  const fields = `s.id,s.character_id,s.day,s.start_ms,s.status,
    CASE WHEN s.status='scheduled' THEN s.activity END AS activity`;
  const rows = select(fields, `AND s.start_ms>=? AND s.start_ms<?
    ORDER BY s.start_ms DESC,s.id DESC`, [start.getTime(), end.getTime()]);
  const photos = [];
  function collect(steps) {
    for (const step of steps) {
      for (const url of step.images) photos.push({ day: step.day, characterId: step.character_id, url });
    }
  }
  collect(rows);
  // 月初还没新照片时，保留最近的回忆。照片标明真实日期，不给本月盖错相机章。
  if (!photos.length && month === getLocalDateKey(now).slice(0, 7)) {
    const recent = select(fields, 'AND s.start_ms<? ORDER BY s.start_ms DESC,s.id DESC', [start.getTime()], 12);
    collect(recent);
  }
  return { month, days: [...new Set(rows.map(row => row.day))], photos };
}

// 只读日程中已可见的行动。主题、动机、建议来源、未公开的结论和下一步留在后台。
export function timeline(db, characterId, before, now = new Date(), since = null, through = null) {
  const day = getLocalDateKey(now);
  const { select, available } = journalScope(db, characterId, since, now.getTime());
  const [at, id] = before ? before.split('.').map(Number) : [Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER];
  // 每个角色每日最多一步，用最早确认的日期定位一件事，避免公开内部主题和动机。
  const rows = select(entryFields, `AND (s.start_ms,s.id)<(?,?)
      ${through ? 'AND s.day<=?' : ''}
    ORDER BY s.start_ms DESC,s.id DESC`, [at, id, ...(through ? [through] : [])], PAGE + 1);
  const more = rows.length > PAGE;
  if (more) rows.pop();
  const last = rows.at(-1);
  const items = entries(rows, now.getTime());
  const page = { ...journalState(db, day, available), items, next: more ? last.start_ms + '.' + last.id : null };
  if (!characterId && more) {
    // 大家页的前篇可能在游标之外。只补当前页缺的直接前篇，沿用可见字段，不占分页名额。
    const present = new Set(items.map(item => item.characterId + ':' + item.day));
    const missing = items.filter(item => item.previousDay && !present.has(item.characterId + ':' + item.previousDay))
      .map(item => [item.characterId, item.previousDay]);
    if (missing.length) {
      const earlier = select(entryFields, `AND s.status IN ('confirmed','settled') AND s.end_ms<=?
        AND (s.character_id,s.day) IN (
          SELECT json_extract(value,'$[0]'),json_extract(value,'$[1]') FROM json_each(?)
        )`, [now.getTime(), JSON.stringify(missing)]);
      page.previousItems = entries(earlier, now.getTime());
    }
  }
  return page;
}
