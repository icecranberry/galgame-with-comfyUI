import { scopeArgs } from './townLifeLedger.js';

// 只从服务端已经结算的动作取事实。地点取当时的名字，后来拆迁、改名或变更世界观都不重写往事。
const actions = {
  settle: ['home', '帮我备好了安家的工具'], welcome: ['home', '送过暖房祝福'],
  mediate: ['home', '陪我把家务重新分了分'], relief: ['home', '替我分担过家务'],
  family: ['home', '听我说过家里的烦心事'],
  introduce: ['craft', '替我写过引荐信'], rehearse: ['craft', '陪我练过拜师要用的本领'],
  practice: ['craft', '陪我练过手艺'], publicize: ['trade', '帮我招呼过街坊'],
  supply: ['trade', '和我一起给店里备了货'],
  rally: ['trade', '陪我联络老客，张罗复业'], parting: ['trade', '陪我向旧店道了别'],
  celebrate: ['promise', '和我一起庆祝过'], listen: ['promise', '听我说了好一会儿心里话'],
  outing: ['promise', '如约来见了我'], companion: ['promise', '陪我去找过朋友'],
};
// 转述只提帮忙这件事，不复述对话，也不把第一人称的「我」替换进店名或人名。
const retell = {
  settle: '你帮我们备好了安家的工具', welcome: '你给我们送过暖房祝福',
  mediate: '你替我们想过怎么分担家务', relief: '你替家里分担过活计', family: '你耐心听过家里的烦恼',
  introduce: '你帮忙写过引荐信', rehearse: '你特意陪着练过拜师的本领', practice: '你抽空陪着练过手艺',
  publicize: '你开张时帮着招呼过街坊', supply: '你帮店里备过货', rally: '你替歇业的铺子联络过老客',
  parting: '你陪着给旧店道过别',
};
export const retoldLine = (speaker, action) => retell[action] && speaker + '跟我提过，' + retell[action] + '。';

export function meetingFact(action, place, source, actorId, venueKey, peerId) {
  if (!Object.hasOwn(actions, action) || typeof place?.name !== 'string' || !place.name.trim()) return;
  const [topic, deed] = actions[action];
  return { source, actorId, topic, action, peerId, placeKey: place.target || place.key, venueKey,
    line: '你在' + place.name.trim().slice(0, 40) + deed + '。' };
}

export function factWriter(db) {
  const insert = db.prepare(`INSERT INTO town_player_memories
    (world_id,world_epoch,map_id,player_id,actor_id,source,topic,action,line,occurred_at,
     peer_id,venue_key,place_key,heard_from,historical,audience)
    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT DO NOTHING`);
  return (scope, playerId, fact, historical = false) => {
    if (!playerId || !fact?.actorId || playerId === fact.actorId || !Number.isSafeInteger(scope.nowUtcMs)) return false;
    return !!insert.run(...scopeArgs(scope), playerId, fact.actorId, fact.source, fact.topic, fact.action,
      fact.line, scope.nowUtcMs, fact.peerId || null, fact.venueKey || null, fact.placeKey || null,
      fact.heardFrom || null, Number(historical), fact.audience || 'private').changes;
  };
}
export function playerActor(db) {
  return db.prepare("SELECT actor_id FROM town_actors WHERE player_id='me' AND merged_into IS NULL AND archived=0").get()?.actor_id;
}

// 玩家主动开口才会使用，建议 low。只给原对话的动态场景补充一件既有事实，不新增生成或记忆检索请求。
export function playerMemoryContext(memory) {
  if (!memory?.attitude || !memory.greeting) return '';
  const clean = s => s.replace(/[\x00-\x1F<>『』]/g, ' ').trim().slice(0, 200);
  return '你对这位来访者的印象是「' + clean(memory.attitude) + '」。'
    + (memory.heard ? '这是别人告诉你的，不能说成亲历。' : '这件事是你亲历的。')
    + '按你向来访者讲述的口吻回想，『' + clean(memory.greeting) + '』。仅作为往事参考，话题合适时再用自己的话提起。';
}

// 升级事务只导入同一世代、同一张图，且仍可核实的会面。不能重放关系、工资、技能或邀请。
export function importPastMeetings(db, mapId) {
  const playerId = playerActor(db);
  const world = db.prepare('SELECT world_id AS worldId, epoch AS worldEpoch FROM town_world_state WHERE singleton=1').get();
  if (!playerId || !world) return;
  const scope = { ...world, mapId };
  const write = factWriter(db);
  const rows = db.prepare(`SELECT i.*,r.venue_key FROM town_life_invitations i LEFT JOIN town_life_records r
    ON r.world_id=i.world_id AND r.world_epoch=i.world_epoch AND r.map_id=i.map_id AND r.source='help:'||i.id
    WHERE i.world_id=? AND i.world_epoch=? AND i.map_id=? AND i.hidden=0 AND i.status='completed'
      AND i.choice IN ('A','B') AND i.ended_at IS NOT NULL AND json_valid(i.story_json)`).all(...scopeArgs(scope));
  for (const row of rows) {
    const story = JSON.parse(row.story_json);
    const effect = story?.options?.[row.choice === 'A' ? 0 : 1]?.effect;
    if (!story?.place?.target || !row.conclusion || !effect) continue;
    const action = effect === 'rally' && !row.conclusion.includes('联络了老客') ? 'outing' : effect;
    const fact = meetingFact(action, story.place, 'life:' + row.id, row.actor_id, row.venue_key, row.peer_id);
    write({ ...scope, nowUtcMs: row.ended_at }, playerId, fact, true);
  }
  // 旧版日常奇遇在答应时就归档，只有碰面后才移除 outing 并写入结语。档案时间是约定日，不能推算到场时刻。
  const outings = db.prepare(`SELECT h.id,h.location_key,a.actor_id,h.conclusion,unixepoch(h.ended_at)*1000 AS at
    FROM town_npc_event_history h JOIN town_actors a ON a.npc_id=h.npc_id AND a.merged_into IS NULL
    WHERE h.world_id=? AND h.world_epoch=? AND h.event_type_key='town.outing' AND h.outcome='completed'
    AND h.location_key IS NOT NULL AND CASE WHEN json_valid(h.narrative_json)
      THEN json_extract(h.narrative_json,'$.mapId')=? AND json_type(h.narrative_json,'$.outing') IS NULL END`)
    .all(...scopeArgs(scope));
  for (const row of outings) {
    const name = row.conclusion?.match(/^你和.{1,60}?在(.{1,40}?)碰了面[，。]/u)?.[1];
    if (name) write({ ...scope, nowUtcMs: row.at }, playerId,
      meetingFact('outing', { name, key: row.location_key }, 'outing:' + row.id, row.actor_id, row.location_key), true);
  }
}

// 收下礼物、购买货品只让对方记得这次往来，不把消费变成好感、传闻或经营流水。
export function rememberExchange(db, scope, npcId, source, action, item, now) {
  const row = db.prepare(`SELECT a.actor_id,p.map_id FROM town_actors a JOIN town_npcs n ON n.id=a.npc_id
    LEFT JOIN town_characters c ON c.character_id=a.character_id
    LEFT JOIN town_locations l ON l.id=c.home_location_id
    JOIN town_players p ON p.id='me' AND p.map_id=COALESCE(CASE WHEN c.character_id IS NULL THEN n.map_id
      ELSE COALESCE(c.map_id,l.map_id) END,(SELECT MIN(id) FROM town_maps))
    JOIN town_behavior_plans b ON b.map_id=p.map_id
    WHERE a.npc_id=? AND a.archived=0 AND a.participating=1 AND a.merged_into IS NULL
      AND CASE WHEN json_valid(b.plan_json) THEN json_extract(b.plan_json,'$.schema')>=6 END`).get(npcId);
  if (!row) return;
  const label = typeof item === 'string' && item.trim() ? '「' + item.trim().slice(0, 30) + '」' : '';
  const line = action === 'gift' ? '你收下了我送的' + (label || '小礼物') + '。' : '你在我这儿买过' + (label || '东西') + '。';
  factWriter(db)({ ...scope, mapId: row.map_id, nowUtcMs: now }, playerActor(db),
    { actorId: row.actor_id, source, action, topic: 'exchange', line });
}
