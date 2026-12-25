// 只标记这次地图跑团更新，常规版本迭代不重复提醒。
const key = 'linshe:trpg:tabletop-seen'

export function hasSeenTabletop() {
  try { return localStorage.getItem(key) === '1' } catch { return false }
}

export function markTabletopSeen() {
  try { localStorage.setItem(key, '1') } catch { /* 禁用本地存储时仍可正常开团 */ }
}
