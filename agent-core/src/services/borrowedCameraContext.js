import { getLocalDateKey } from '../utils/localDate.js';

// 只有双方都选定的胶卷才能跨模块读取。往期主动带回私聊时优先这一卷。
const revealed = `
  FROM borrowed_camera_films f
  JOIN borrowed_camera_shots u ON u.film_id=f.id AND u.id=f.user_pick AND u.status='done'
  JOIN borrowed_camera_shots c ON c.film_id=f.id AND c.id=f.character_pick AND c.status='done'
  WHERE f.character_id=? AND f.revealed_at IS NOT NULL`;

export function keepsakePhotos(db, characterId, focusId = null) {
  return db.prepare(`
    SELECT u.id, f.theme, u.taken_at, u.image_url,
           CASE WHEN u.id=c.id THEN c.reason ELSE u.caption END AS detail
    ${revealed}
    ORDER BY (u.id=?) DESC, f.revealed_at DESC, f.id DESC LIMIT 20
  `).all(characterId, focusId).map(row => ({
    id: String(row.id), title: row.theme, detail: row.detail,
    imageUrl: row.image_url, date: getLocalDateKey(new Date(row.taken_at)),
  }));
}

export function borrowedCameraContext(db, characterId) {
  const row = db.prepare(`
    SELECT f.theme, f.borrowed_at, u.frame AS userFrame, u.caption AS userCaption,
           c.frame AS characterFrame, c.caption AS characterCaption, c.reason
    ${revealed}
    ORDER BY COALESCE(f.discussed_at, f.revealed_at) DESC, f.id DESC LIMIT 1
  `).get(characterId);
  if (!row) return '';
  const clean = value => String(value).replace(/[<>\r\n]/g, ' ').trim();
  const same = row.userFrame === row.characterFrame;
  return [
    `借你一天相机（${getLocalDateKey(new Date(row.borrowed_at))} 借出，已揭晓）。主题「${clean(row.theme)}」。`,
    `你选了第${row.characterFrame}格「${clean(row.characterCaption)}」，理由是「${clean(row.reason)}」。`,
    same ? '用户也选了这一张。' : `用户选了第${row.userFrame}格「${clean(row.userCaption)}」。`,
    '以上仅为拍摄意图和选片记录。聊到时再自然接话，不臆测成片细节、用户的动机或用户在场。',
  ].join('\n');
}
