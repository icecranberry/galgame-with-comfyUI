import { getLocalDateKey } from '../../utils/localDate.js';

export const LIMITS = [1, 2, 4, 8, 16];

// 以活动所属的本地日计数。安排即占位，结算、重试、拍照不重复计数，失效时释放。
export function budget(db, day = getLocalDateKey()) {
  const row = db.prepare(`SELECT enabled,daily_limit,
    (SELECT COUNT(*) FROM life_steps WHERE day=? AND status!='invalid') AS used
    FROM life_pool WHERE id=1`).get(day);
  return { limit: row.enabled ? row.daily_limit : 0, dailyLimit: row.daily_limit, used: row.used };
}

// 每位角色只抽一个指数分布的排序值，按从小到大取即为按权重无放回抽选。
// 先排出完整顺序，前面的角色没有合适空档时可直接顺延。只看已结算的活动日。
export function weightedLifeOrder(db, ids, day, random = Math.random) {
  if (ids.length < 2) return ids;
  const rows = db.prepare(`SELECT j.value AS id, a.since_ms,
      (SELECT s.day FROM life_steps s WHERE s.character_id=j.value AND s.status='settled'
        AND s.day<=? ORDER BY s.day DESC LIMIT 1) AS last_day
    FROM json_each(?) j LEFT JOIN life_actors a ON a.character_id=j.value`).all(day, JSON.stringify(ids));
  const today = Date.parse(day);
  return rows.map(({ id, last_day, since_ms }) => {
    // 从未记录的角色以一周起步，再累计启用后的等待天数。日期键相减不受夏令时影响。
    const from = last_day || (since_ms ? getLocalDateKey(new Date(since_ms)) : day);
    const days = Math.max(0, (today - Date.parse(from)) / 86400000);
    const weight = last_day ? Math.max(1, days) : 7 + days;
    return { id, rank: -Math.log1p(-random()) / weight };
  }).sort((a, b) => a.rank - b.rank).map(row => row.id);
}
