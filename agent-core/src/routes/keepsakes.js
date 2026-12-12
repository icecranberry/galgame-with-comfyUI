import { Router } from 'express';
import { getDb } from '../db/index.js';
import { getLocalDateKey } from '../utils/localDate.js';
import { keepsakeMeetups } from '../services/meetupContext.js';
import { keepsakePhotos } from '../services/borrowedCameraContext.js';
import { makeKeepsakeReply } from '../services/keepsakeReply.js';
import {
  findKeepsake, keepsakeError, keepsakeNames, keepsakeStatus, normalizeKeepsake,
  openKeepsake, presentKeepsake, storeKeepsake,
} from '../services/keepsakeStore.js';

const router = Router();
const pending = new Set();

function character(req, res, full = false) {
  res.set('Cache-Control', 'no-store');
  const id = Number(req.params.characterId);
  if (!Number.isSafeInteger(id) || id < 1) throw keepsakeError('角色编号无效');
  const row = getDb().prepare(full ? `SELECT id, display_name, base_prompt, short_prompt, handwriting_font,
    (SELECT image_url FROM expression_standings WHERE character_id = characters.id AND slot_id='normal'
       AND status='done') AS portrait FROM characters WHERE id = ?` : 'SELECT id FROM characters WHERE id = ?').get(id);
  if (!row) throw keepsakeError('角色已不存在', 404);
  return row;
}

function sources(db, id, focus = {}) {
  const letters = db.prepare(`SELECT id, title, date(replied_at,'localtime') AS day, illustration_path, reply_content
    FROM mailbox_letters WHERE character_id = ? AND direction = 'char_to_user'
    AND status = 'completed' AND is_read = 1 AND date(replied_at) IS NOT NULL
    ORDER BY replied_at DESC, id DESC LIMIT 20`).all(id).map(row => ({
      id: String(row.id), title: row.title || '那封回信', detail: row.reply_content?.slice(0, 100),
      date: row.day, imageUrl: row.illustration_path,
    }));
  // 从往期胶卷或赴约卡进入时，也允许取回超过最近 20 条的那一件，仍复核归属和可见性。
  const target = kind => focus.kind === kind && typeof focus.sourceId === 'string' ? focus.sourceId : null;
  const items = {
    meetup: keepsakeMeetups(db, id, target('meetup')),
    photo: keepsakePhotos(db, id, target('photo')),
    letter: letters,
  };
  return Object.entries(items).flatMap(([kind, list]) => list.map(item => ({
    kind, sourceId: item.id, label: keepsakeNames[kind], title: item.title || keepsakeNames[kind],
    date: item.date, detail: item.detail?.slice(0, 160) || '', imageUrl: item.imageUrl || '',
  }))).sort((a, b) => b.date.localeCompare(a.date));
}

router.get('/:characterId/status', (req, res) => {
  res.json(keepsakeStatus(getDb(), character(req, res).id));
});

router.get('/:characterId', (req, res) => {
  const db = getDb();
  const actor = character(req, res, true);
  const rows = db.prepare('SELECT * FROM keepsakes WHERE character_id = ? ORDER BY id DESC').all(actor.id);
  const saved = new Set(rows.map(row => row.kind + ':' + row.source_id));
  const today = getLocalDateKey();
  res.json({
    portrait: actor.portrait, font: actor.handwriting_font || 'moon_stars_kai',
    items: rows.map(row => presentKeepsake(row, today)),
    sources: sources(db, actor.id, req.query).filter(item => !saved.has(item.kind + ':' + item.sourceId)),
  });
});

router.post('/:characterId', async (req, res) => {
  const db = getDb();
  const actor = character(req, res, true);
  const draft = normalizeKeepsake(req.body);
  const existing = findKeepsake(db, actor.id, draft);
  if (existing) return res.json({ item: presentKeepsake(existing) });
  const source = () => draft.stroke ? {} : sources(db, actor.id, draft)
    .find(s => s.kind === draft.kind && s.sourceId === draft.sourceId);
  const original = source();
  if (!original) throw keepsakeError('来源已变更，请重新选择', 409);
  if (pending.has(actor.id)) throw keepsakeError('角色还在写上一份纪念物，请稍候', 409);
  pending.add(actor.id);
  try {
    const response = await makeKeepsakeReply(actor, draft, original);
    const latest = source();
    if (!latest || latest.title !== original.title || latest.imageUrl !== original.imageUrl ||
        latest.detail !== original.detail || latest.date !== original.date ||
        !db.prepare('SELECT 1 FROM characters WHERE id = ?').get(actor.id)) {
      throw keepsakeError('来源已变更，请重新选择', 409);
    }
    const row = storeKeepsake(db, actor.id, draft, original, response);
    res.json({ item: presentKeepsake(row), fallback: !!response.fallback });
  } finally {
    pending.delete(actor.id);
  }
});

router.post('/:characterId/:id/open', (req, res) => {
  const { id } = character(req, res);
  res.json({ item: openKeepsake(getDb(), id, req.params.id) });
});

router.delete('/:characterId/:id', (req, res) => {
  const { id } = character(req, res);
  const removed = getDb().prepare('DELETE FROM keepsakes WHERE character_id = ? AND id = ?').run(id, req.params.id);
  if (!removed.changes) throw keepsakeError('这件纪念物已经移走了', 404);
  res.json({ ok: true });
});

export default router;
