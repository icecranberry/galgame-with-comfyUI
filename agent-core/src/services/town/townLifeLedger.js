// 生活记录既供地图展示，也用来在同一个写事务中认领来源。账款和实物仍走 economyService。
export const MILESTONE_KINDS = "('career','household','lifestyle','wish','family','home_upgrade','shop','succession','market','invitation','mentoring')";
export const scopeArgs = scope => [scope.worldId, scope.worldEpoch, scope.mapId];

export function recordLife(db, scope, { source, kind, actorId = null, peerId = null, venueKey = null, text = '' }) {
  const result = db.prepare(`INSERT INTO town_life_records
    (world_id,world_epoch,map_id,source,kind,actor_id,peer_id,venue_key,text,occurred_at)
    VALUES(?,?,?,?,?,?,?,?,?,?) ON CONFLICT(world_id,world_epoch,map_id,source) DO NOTHING`)
    .run(...scopeArgs(scope), source, kind, actorId, peerId, venueKey, text, scope.nowUtcMs);
  return !!result.changes;
}
export function recentLife(db, scope, limit = 32) {
  return db.prepare(`SELECT source,kind,actor_id AS actorId,peer_id AS peerId,venue_key AS venueKey,
    text,occurred_at AS at FROM town_life_records WHERE world_id=? AND world_epoch=? AND map_id=?
    AND text<>'' ORDER BY occurred_at DESC,rowid DESC LIMIT ?`).all(...scopeArgs(scope), limit);
}
export function trimLifeRecords(db, scope) {
  // 到期的短期记录不再参与任何判定，账本历史和角色关系单独保存。
  db.prepare(`DELETE FROM town_life_records WHERE world_id=? AND world_epoch=? AND map_id=? AND occurred_at<?
    AND kind NOT IN ${MILESTONE_KINDS}`)
    .run(...scopeArgs(scope), scope.nowUtcMs - 30 * 86400000);
}
