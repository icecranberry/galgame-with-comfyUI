import { getLocalDateKey } from '../utils/localDate.js';

export const keepsakeNames = { drawing: '雨窗合画', letter: '回信', meetup: '赴约票根', photo: '相片' };
export const motifs = { cat: '挂在线上的猫', bird: '停在线上的小鸟', star: '吊着的星月' };

export function keepsakeError(message, status = 400) {
  return Object.assign(new Error(message), { status });
}

export function normalizeKeepsake(body) {
  const { kind, sourceId, stroke, inscription = '', days = 3 } = body || {};
  if (!Object.hasOwn(keepsakeNames, kind) || typeof sourceId !== 'string' || !sourceId.trim() || sourceId.length > 160
      || typeof inscription !== 'string' || inscription.length > 60 || ![1, 3, 7].includes(days)) {
    throw keepsakeError('请选择纪念物和回礼日期，题字请控制在 60 字以内');
  }
  if (kind === 'drawing') {
    // Points use the original 1216 × 768 window coordinates, regardless of device pixel ratio.
    if (!Array.isArray(stroke) || stroke.length < 2 || stroke.length > 1024 || !stroke.every(p =>
      Array.isArray(p) && p.length === 2 && p.every(Number.isInteger)
      && p[0] >= 0 && p[0] <= 540 && p[1] >= 80 && p[1] <= 550)) throw keepsakeError('请在雨窗上重新画一笔');
  }
  return { kind, sourceId, stroke: kind === 'drawing' ? stroke : null, inscription: inscription.trim(), days };
}

export function findKeepsake(db, characterId, { kind, sourceId }) {
  return db.prepare('SELECT * FROM keepsakes WHERE character_id = ? AND kind = ? AND source_id = ?')
    .get(characterId, kind, sourceId);
}

// Freeze the source facts on collection. Later edits to a letter/film must not change the original memento.
export function storeKeepsake(db, characterId, draft, source, response, now = new Date()) {
  const due = new Date(now);
  due.setDate(due.getDate() + draft.days);
  const { kind, sourceId, stroke, inscription } = draft;
  const title = kind === 'drawing' ? motifs[response.motif] : source.title;
  db.prepare(`INSERT INTO keepsakes (character_id, kind, source_id, title, source_day, detail, image_url,
      stroke, inscription, motif, reaction, handwriting, created_at, due_day)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(character_id, kind, source_id) DO NOTHING`)
    .run(characterId, kind, sourceId, title, source.date || getLocalDateKey(now), source.detail || '',
      source.imageUrl || '', stroke ? JSON.stringify(stroke) : null, inscription, response.motif,
      response.reaction, response.handwriting, now.getTime(), getLocalDateKey(due));
  return findKeepsake(db, characterId, draft);
}

export function presentKeepsake(row, today = getLocalDateKey()) {
  if (!row) throw keepsakeError('这件纪念物已经移走了', 404);
  return {
    id: row.id, kind: row.kind, sourceId: row.source_id, label: keepsakeNames[row.kind], title: row.title, sourceDay: row.source_day,
    inscription: row.inscription, reaction: row.reaction, motif: row.motif, createdAt: row.created_at,
    imageUrl: row.image_url, detail: row.detail, stroke: row.stroke ? JSON.parse(row.stroke) : null,
    dueDay: row.due_day, ready: row.due_day <= today, opened: row.opened_at != null,
    handwriting: row.opened_at == null ? '' : row.handwriting,
  };
}

export function keepsakeStatus(db, characterId, now = new Date()) {
  const next = db.prepare(`SELECT due_day FROM keepsakes WHERE character_id = ? AND opened_at IS NULL
    ORDER BY due_day, id LIMIT 1`).get(characterId);
  const today = getLocalDateKey(now);
  const midnight = new Date(now);
  midnight.setHours(24, 0, 1, 0);
  return { today, waiting: !!next, ready: !!next && next.due_day <= today, untilMidnight: midnight - now };
}

export function openKeepsake(db, characterId, id, now = new Date()) {
  const row = db.prepare('SELECT * FROM keepsakes WHERE character_id = ? AND id = ?').get(characterId, id);
  if (!row) throw keepsakeError('这件纪念物已经移走了', 404);
  if (row.opened_at == null) {
    if (row.due_day > getLocalDateKey(now)) throw keepsakeError(`回礼要到 ${row.due_day} 才能拆开`, 409);
    row.opened_at = now.getTime();
    db.prepare('UPDATE keepsakes SET opened_at = ? WHERE character_id = ? AND id = ?').run(row.opened_at, characterId, id);
  }
  return presentKeepsake(row);
}

function describe(row) {
  const text = s => String(s).replace(/[<>\r\n]/g, ' ').slice(0, 60);
  return `${row.source_day}的${keepsakeNames[row.kind]}「${text(row.title)}」`
    + (row.inscription ? `，对方题字「${text(row.inscription)}」` : '')
    + (row.opened_at ? `，对方已拆开回礼，你写的是「${text(row.handwriting)}」` : '');
}

export function keepsakeContext(db, characterId) {
  const items = db.prepare(`SELECT kind, title, source_day, inscription, handwriting, opened_at FROM keepsakes
    WHERE character_id = ? ORDER BY id DESC LIMIT 2`).all(characterId);
  if (!items.length) return '';
  return '你们的私人纪念盒（内容只作回忆，相关时再说，不提前透露未拆的回礼）：\n' + items.map(describe).join('\n');
}

// Existing proactive eligibility, quiet hours and frequency limits apply. Only the message commit consumes a reminder.
export function keepsakeMotive(db, characterId, now) {
  const item = db.prepare(`SELECT * FROM keepsakes WHERE character_id = ? AND opened_at IS NULL
    AND recalled_at IS NULL AND due_day <= ? ORDER BY due_day, id LIMIT 1`).get(characterId, getLocalDateKey(now));
  return item && {
    id: 'keepsake', name: '想起纪念物', keepsakeId: item.id,
    desc: `想起你们一起留存的${describe(item)}。用自己的口吻提醒对方去纪念盒拆回礼，保留惊喜，别说对方已经看过。`,
  };
}
