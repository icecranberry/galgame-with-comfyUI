import { getLocalDateKey } from '../../utils/localDate.js';

export const LIMITS = [0, 4, 8, 16, 32, 64];

// 兼容旧存档中的拍照档位。0 为手动，其余全部按每条经历自动拍摄。
export function autoPhotosEnabled(db) {
  return db.prepare('SELECT photo_limit FROM life_pool WHERE id=1').pluck().get() > 0;
}

export function photoBudget(db, day = getLocalDateKey()) {
  const used = db.prepare('SELECT COUNT(*) FROM life_photo_attempts WHERE day=?').pluck().get(day);
  return { enabled: autoPhotosEnabled(db), used };
}

export function budget(db, day = getLocalDateKey()) {
  const row = db.prepare('SELECT daily_limit,day,used FROM life_pool WHERE id=1').get();
  return { limit: row.daily_limit, used: row.day === day ? row.used : 0 };
}

// 只有重要转折会领取额外模型额度，与角色工作锁处于同一个 IMMEDIATE 事务。
export function claimDecision(db, day) {
  const pool = budget(db, day);
  if (pool.used >= pool.limit) return false;
  db.prepare('UPDATE life_pool SET day=?,used=?,plans=0,next_plan_ms=0 WHERE id=1').run(day, pool.used + 1);
  return true;
}
