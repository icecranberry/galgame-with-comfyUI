import { config } from '../../config.js';
import { getLocalDateKey } from '../../utils/localDate.js';
import { isImageProviderUnavailable } from '../imageServiceHealth.js';
import { broadcast } from '../unifiedStreamBus.js';
import { assertScheduleIdle } from '../scheduleGenerationLock.js';
import { running, worldKey } from './repository.js';
import { autoPhotosEnabled } from './budget.js';
import { settledPhotoContext } from './context.js';
import { captureLifePhoto, isPhotographing } from './photography.js';

function available(db) {
  return running(db) && autoPhotosEnabled(db) && config.features.imageGenMode !== 'off' && !isImageProviderUnavailable();
}

const noPhoto = `NOT EXISTS (SELECT 1 FROM life_links l
  WHERE l.step_id=s.id AND l.source IN ('peek','auto_photo'))`;

// 每条新结算的经历都排队。按发生顺序领取，重排和正在手拍的留到下一轮。
function reserve(db, now) {
  const rows = db.prepare(`SELECT s.id,s.character_id,s.day FROM life_steps s
    JOIN life_tracks t ON s.track_id=t.id
    WHERE s.photo_pending=1 AND s.status='settled' AND s.settled_ms<=@ms AND s.end_ms<=@ms
      AND t.world_key=@world AND ${noPhoto}
    ORDER BY s.end_ms,s.id`).all({ ms: now.getTime(), world: worldKey() });
  for (const row of rows) {
    if (isPhotographing(row.id)) continue;
    const id = row.character_id;
    try { assertScheduleIdle([id]); } catch { continue; }
    const life = settledPhotoContext(db, id, row.day, row.id, now);
    if (!life) continue;
    const character = db.prepare(`SELECT id,name,display_name,base_prompt,short_prompt,custom_workflow,loras,artist_override
      FROM characters WHERE id=?`).get(id);
    const day = getLocalDateKey(now);
    db.prepare('UPDATE life_steps SET photo_pending=0 WHERE id=?').run(row.id);
    db.prepare('DELETE FROM life_photo_attempts WHERE day<?').run(day);
    db.prepare('INSERT INTO life_photo_attempts(step_id,day) VALUES (?,?)').run(row.id, day);
    return { life, character };
  }
}

// 串行消费，生图服务的低优先级队列负责给玩家让位。一次失败不阻塞其他经历。
const workers = new WeakSet();
export async function runLifePhoto(db, { clock = () => new Date(), capture = captureLifePhoto } = {}) {
  if (workers.has(db)) return;
  workers.add(db);
  try {
    while (available(db)) {
      const job = db.transaction(() => reserve(db, clock())).immediate();
      if (!job) break;
      const { life, character } = job;
      const allowed = () => available(db) && !!db.prepare(
        `SELECT 1 FROM life_steps s WHERE s.id=? AND s.status='settled' AND ${noPhoto}`
      ).get(life.stepId);
      try {
        await capture(db, character, life, { automatic: true, allowed, clock });
      } catch (err) {
        if (err.name !== 'AbortError') console.warn('[life] automatic photo skipped', life.stepId, err.name);
      }
      broadcast('life_tracks_changed', { character_id: character.id });
    }
  } finally {
    workers.delete(db);
  }
}
