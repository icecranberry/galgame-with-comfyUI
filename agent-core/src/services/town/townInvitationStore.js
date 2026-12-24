import { scopeArgs } from './townLifeLedger.js';
import { INVITATIONS } from './townInvitationRules.js';
import { broadcastEventConclusion, broadcastEventUpdate, broadcastNewEvent } from '../eventNotificationBus.js';

const live = "status IN ('open','agreed')";
const inside = 'world_id=? AND world_epoch=? AND map_id=?';
const current = 'EXISTS (SELECT 1 FROM town_world_state w WHERE w.world_id=i.world_id AND w.epoch=i.world_epoch)';
export const invitationRef = id => 'life:' + id;
export const invitationId = ref => /^life:[1-9]\d*$/.test(ref) && Number.isSafeInteger(Number(ref.slice(5))) ? Number(ref.slice(5)) : null;
const iso = t => t == null ? null : new Date(t).toISOString();
const chosen = row => row.choice === 'A' ? 0 : 1;

// 现成的奇遇卡只接收展示内容。结算时根据数据库内冻结的选项找回效果，客户端不能提交金额、地点或继任人。
export function invitationDto(db, row) {
  const story = JSON.parse(row.story_json);
  const id = invitationRef(row.id);
  const agreed = row.status === 'agreed';
  const open = row.status === 'open';
  const at = story.place;
  const image = (open || agreed) && at.assetKey && db.prepare("SELECT image_path FROM town_assets WHERE key=? AND kind IN ('building','prop') AND status='ready'")
    .get(at.assetKey)?.image_path;
  const history = [{ branch: 0, choice_label: '捎来的口信', choice_text: '', summary: story.scene, image: null }];
  if (row.choice) history.push({ branch: 1, choice_label: row.choice === 'C' ? '这次先不去' : story.options[chosen(row)].label,
    choice_text: row.choice, summary: row.choice === 'C' ? '你回绝了这次邀请。' : story.promise, image: null });
  const narrative = { lines: [{ displayName: story.host, text: story.line }], mapId: row.map_id,
    invitation: { kind: row.kind, label: INVITATIONS[row.kind].label, mapName: story.mapName, place: at.name,
      agreed, image: image || null, answer: agreed ? story.options[chosen(row)].label : null } };
  if (agreed) narrative.outing = { eventId: id, until: row.expires_at, name: at.name };
  return { id, event_type_key: 'town.outing', status: agreed ? 'engaged' : row.status,
    display_name: story.host, avatar_path: story.avatar, npc_event: !!story.npcId, npc_id: story.npcId,
    character_id: story.characterId, title: story.title, description: story.scene,
    choice_a: story.options[0].label, choice_b: story.options[1].label, choice_c_label: '这次先不去',
    choice_history: history, current_branch: history.length - 1, engaged: Number(!!row.choice && row.choice !== 'C'),
    created_at: iso(row.created_at), expires_at: iso(row.ended_at ?? row.expires_at), ended_at: iso(row.ended_at),
    last_interaction_at: iso(row.answered_at), location_key: at.target, narrative,
    outcome: open || agreed ? undefined : row.status === 'missed' ? 'expired' : row.status,
    summary: row.conclusion || (agreed ? story.promise : story.scene), conclusion: row.conclusion };
}

export function listInvitations(db) {
  const rows = db.prepare(`SELECT * FROM town_life_invitations i WHERE hidden=0 AND ${current} ORDER BY COALESCE(ended_at,created_at) DESC,id DESC`).all();
  const active = [], history = [];
  for (const row of rows) (row.ended_at == null ? active : history).push(invitationDto(db, row));
  return { active, history };
}
export function findInvitation(db, id) {
  return db.prepare(`SELECT * FROM town_life_invitations i WHERE id=? AND hidden=0 AND ${current}`).get(id);
}
export function invitationCount(db, since) {
  return db.prepare(`SELECT COUNT(*) n FROM town_life_invitations i WHERE ${current} AND ${live}
    AND expires_at>? AND created_at>?`).get(Date.now(), since).n;
}
export function actorInvitation(db, { worldId, worldEpoch, actorId }) {
  const row = db.prepare(`SELECT id,story_json,status FROM town_life_invitations WHERE world_id=? AND world_epoch=?
    AND actor_id=? AND ${live} AND expires_at>?`).get(worldId, worldEpoch, actorId, Date.now());
  return row && { id: invitationRef(row.id), title: JSON.parse(row.story_json).title, status: row.status === 'agreed' ? 'engaged' : 'open' };
}
export function activeInvitations(db, scope) {
  return db.prepare(`SELECT * FROM town_life_invitations WHERE ${inside} AND ${live} ORDER BY id DESC`).all(...scopeArgs(scope));
}

export function publishInvitation(db, row, fresh = false) {
  const dto = invitationDto(db, row);
  if (fresh) broadcastNewEvent(dto);
  else if (row.ended_at == null) broadcastEventUpdate(dto);
  else broadcastEventConclusion({ event_id: dto.id, character_name: dto.display_name, event_title: dto.title,
    summary: dto.summary, conclusion: dto.conclusion, outcome: dto.outcome, engaged: dto.engaged });
}

export function endInvitation(db, row, status, conclusion, now, choice = null) {
  const result = db.prepare(`UPDATE town_life_invitations SET status=?,ended_at=?,conclusion=?,choice=COALESCE(?,choice)
    WHERE id=? AND ${inside} AND status=? AND ${live}`).run(status, now, conclusion, choice, row.id,
    row.world_id, row.world_epoch, row.map_id, row.status);
  if (result.changes) return findInvitation(db, row.id);
}

export function expireInvitations(db, now = Date.now()) {
  const rows = db.prepare(`SELECT * FROM town_life_invitations i WHERE ${current} AND ${live} AND expires_at<=?`).all(now);
  for (const row of rows) {
    const { host, place } = JSON.parse(row.story_json);
    const agreed = row.status === 'agreed';
    const next = endInvitation(db, row, agreed ? 'missed' : 'expired',
      agreed ? '你和' + host + '没能在' + place.name + '碰上面。' : host + '没有等到回音，先忙自己的事去了。', now);
    if (next) publishInvitation(db, next);
  }
}

// 删除奇遇卡不会让同一次搬家、开业等被反复用来领收益。只保留去重和当日限额所需的来源键。
export function dismissInvitation(db, id, remove = false, choice = null) {
  const row = findInvitation(db, id);
  if (!row) return false;
  const next = endInvitation(db, row, 'cancelled', row.status === 'agreed'
    ? '你捎了个信，和对方说好这回不用等了。' : '你这次没空，约好下回再见。', Date.now(), row.status === 'agreed' ? null : choice);
  if (remove) db.prepare("UPDATE town_life_invitations SET hidden=1,story_json='{}',conclusion=NULL WHERE id=?").run(id);
  if (next) publishInvitation(db, next);
  return !!next || remove;
}
