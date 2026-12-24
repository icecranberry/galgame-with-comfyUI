import { recordLife, scopeArgs } from './townLifeLedger.js';
import { factWriter, meetingFact, playerActor, retoldLine } from './townMemoryFacts.js';

const DAY = 86400000;
const belongs = 'world_id=? AND world_epoch=? AND map_id=? AND player_id=?';
const mine = belongs + ' AND actor_id=?';
const subject = { moving: 'home', family: 'home', opening: 'trade', farewell: 'trade', apprentice: 'craft' };
const close = rel => rel?.trust >= 6 && rel.affection >= 8 && rel.conflict < 12;
const direct = f => !f.heard_from && f.topic !== 'exchange';
const spoken = f => f.line + (f.outcome || '');

// 不生成全镇共用的声望。只有相应居民自己经历、或当面听说过的内容才能影响其判断。
export function createPlayerMemory({ db, rt, relationships, localTime }) {
  const rule = rt.behavior.playerMemory;
  const player = playerActor(db);
  if (!player || !rule) return null;
  const key = scope => [...scopeArgs(scope), player];
  const write = factWriter(db);
  const dayOf = t => Math.floor(Date.parse(localTime(t).date + 'T00:00:00Z') / DAY);
  const relation = (scope, a, b = player) => relationships.getRelationship(scope.worldId, a, b);
  const change = (scope, fromActorId, toActorId, effects) =>
    relationships.applyRelationshipEffects({ ...scope, fromActorId, toActorId, effects });
  const valued = topic => topic !== 'exchange' && (rule.value === 'promise' || rule.value === topic);

  function remember(scope, fact) {
    if (!fact) return;
    const audience = rule.privateLife && fact.topic === 'home' ? 'private' : rule.sharing;
    if (!write(scope, player, { ...fact, audience }) || !valued(fact.topic)) return;
    // 原本的赴约收益照旧。本地看重的行为每天至多额外影响这位居民一次，不反向改变玩家。
    if (recordLife(db, scope, { source: 'gratitude:' + player + ':' + fact.actorId + ':' + dayOf(scope.nowUtcMs),
      kind: 'gratitude', actorId: fact.actorId })) {
      change(scope, fact.actorId, player, { trust: 1, conflict: -1 });
    }
  }
  const assisted = db.prepare(`SELECT kind,peer_id FROM town_life_records WHERE world_id=? AND world_epoch=? AND map_id=?
    AND actor_id=? AND venue_key=? AND occurred_at=? AND kind IN ('family_talk','lesson','production','rally')`);
  const included = db.prepare(`SELECT peer_id FROM town_life_records WHERE world_id=? AND world_epoch=? AND map_id=?
    AND source=? AND actor_id=? AND peer_id=? AND venue_key=? AND kind IN ('share','teach','repair','contest','quiet')`);
  function outing(scope, agent, place, plan, extra, member) {
    let action = 'outing', peerId, venue = place.key;
    if (plan.companion && included.get(...scopeArgs(scope), 'meet:visit:outing:' + plan.eventId,
      agent.actorId, plan.companion.actorId, place.key)) {
      action = 'companion';
      peerId = plan.companion.actorId;
    }
    if (extra && (plan.help || plan.lesson)) {
      const rows = assisted.all(...scopeArgs(scope), agent.actorId, place.key, scope.nowUtcMs);
      const kind = plan.lesson ? 'practice' : plan.help.kind;
      const evidence = { practice: 'lesson', family: 'family_talk', reopen: 'rally', supplier: 'production', workshop: 'production' };
      const actual = rows.find(r => r.kind === evidence[kind]);
      if (actual) {
        action = { reopen: 'rally', supplier: 'supply', workshop: 'supply' }[kind] || kind;
        if (action === 'family') { peerId = actual.peer_id; venue = member?.state.homeKey; }
      }
    }
    remember(scope, meetingFact(action, place, 'outing:' + plan.eventId, agent.actorId, venue, peerId));
  }

  // 短期往来和各主题的代表经历分开取，防止连续买货或闲聊淹没很久以前的帮助。
  const recent = db.prepare(`SELECT * FROM town_player_memories WHERE ${mine} AND occurred_at<=?
    ORDER BY occurred_at DESC,id DESC LIMIT ?`);
  const highlight = db.prepare(`SELECT * FROM town_player_memories WHERE ${mine} AND occurred_at<=?
    AND heard_from IS NULL AND topic=? ORDER BY occurred_at DESC,id DESC LIMIT 1`);
  const result = db.prepare(`SELECT * FROM town_player_memories WHERE ${mine} AND outcome_at<=?
    ORDER BY outcome_at DESC,id DESC LIMIT 1`);
  const firstMeeting = db.prepare(`SELECT * FROM town_player_memories WHERE ${mine} AND occurred_at<=?
    AND heard_from IS NULL AND topic<>'exchange' ORDER BY occurred_at,id LIMIT 1`);
  const byTime = (a,b) => (b.outcome_at || b.occurred_at) - (a.outcome_at || a.occurred_at) || b.id - a.id;
  function episodes(scope, actorId, limit) {
    const args = [...key(scope), actorId, scope.nowUtcMs];
    const rows = recent.all(...args, limit);
    if (rows.length < limit) return rows;
    const facts = new Map(rows.map(f => [f.id, f]));
    const include = f => { if (f) facts.set(f.id, f); };
    for (const tag of ['home','trade','craft','promise']) {
      if (!rows.some(f => direct(f) && f.topic === tag)) include(highlight.get(...args, tag));
    }
    include(result.get(...args));
    include(firstMeeting.get(...args));
    return [...facts.values()];
  }
  function recall(scope, actorId, kind, venueKey) {
    const now = scope.nowUtcMs;
    const topic = subject[kind];
    const all = episodes(scope, actorId, 10).filter(f => !f.heard_from ||
      (rule.sharing !== 'private' && !(rule.privateLife && f.topic === 'home')));
    if (!all.length) return;
    // 在邀约里先回想和这件事有关的经历，近况则优先聊最近有了下文的事。
    const score = f => (direct(f) ? 9 : f.heard_from ? 3 : 0) + (f.topic === topic ? 7 : 0)
      + (venueKey && f.venue_key === venueKey ? 4 : 0) + (valued(f.topic) ? 3 : 0)
      + (f.outcome ? 6 : 0) + Math.max(0, 5 - (now - (f.outcome_at || f.occurred_at)) / DAY);
    const fact = all.sort((a,b) => score(b) - score(a) || byTime(a,b))[0];
    const own = all.filter(direct);
    const dates = own.map(f => f.occurred_at);
    const repeated = dates.length > 1 && dayOf(Math.min(...dates)) !== dayOf(Math.max(...dates));
    const rel = relation(scope, actorId);
    const guarded = rel?.conflict >= 12;
    const trusted = own.length && rel?.trust >= 6;
    const frequent = fact.action === 'purchase' && all.some(f => f.action === 'purchase' && dayOf(f.occurred_at) < dayOf(fact.occurred_at));
    const attitude = guarded ? '仍有顾虑' : trusted && repeated ? '老朋友' : trusted ? '信得过你'
      : own.some(f => f.outcome || valued(f.topic)) ? '记着你的情' : own.length ? '愿意亲近'
        : fact.heard_from ? '听说过你' : frequent ? '熟客' : '有过往来';
    const greeting = guarded ? '我没忘，只是有些话还没想好怎么说。' : fact.heard_from ? '今天也想听听你怎么说。'
      : !direct(fact) ? '又见到你了。' : rule.voice === 'quiet' ? '我都记得。'
        : rule.voice === 'formal' ? '这份情谊，我铭记在心。' : repeated ? '好些事，我还是想第一个告诉你。' : '那天有你在，真好。';
    const bonus = guarded ? -6 : fact.heard_from ? 2 : !own.length ? 0
      : 2 + (topic === fact.topic ? 5 : 0) + (valued(fact.topic) ? 3 : 0) + (trusted ? 2 : 0) + (repeated ? 2 : 0);
    // 家事不外传的居民仍记得玩家亲自帮过忙。谈话不带出家人的名字、矛盾或项目细节。
    const text = rule.privateLife && fact.topic === 'home' ? '那回你特意赶来帮过我。' : spoken(fact);
    return { attitude, greeting: text + greeting, text, heard: !!fact.heard_from,
      action: fact.action, at: fact.outcome_at || fact.occurred_at, placeKey: fact.place_key, bonus };
  }

  function memories(scope, actorId) {
    const names = new Map([...rt.agents.values()].map(a => [a.actorId, rt.meta.get(a.agentKey)?.displayName]));
    if (!names.has(actorId)) return [];
    return episodes(scope, actorId, 100).sort(byTime).map(row => ({
      seq: row.id, occurredAt: row.occurred_at, text: row.line, outcome: row.outcome, outcomeAt: row.outcome_at,
      reason: row.heard_from ? '听说' : row.historical ? '旧时往来' : row.topic === 'exchange' ? '往来' : '亲历',
      sharedWith: names.get(row.shared_with) || '',
    }));
  }

  // 只在社交或共同生活判定为一次真实交谈的事务内执行。家事仅当事人之间谈，转述不能继续传播。
  const tellable = db.prepare(`SELECT * FROM town_player_memories WHERE ${mine} AND historical=0
    AND heard_from IS NULL AND shared_with IS NULL AND audience<>'private' AND topic IN ('home','craft','trade')
    AND occurred_at>=? AND occurred_at<? ORDER BY occurred_at DESC,id DESC LIMIT 12`);
  const heard = db.prepare(`SELECT occurred_at FROM town_player_memories WHERE ${mine}
    AND heard_from IS NOT NULL ORDER BY occurred_at DESC LIMIT 1`);
  const tell = db.prepare('UPDATE town_player_memories SET shared_with=? WHERE id=? AND shared_with IS NULL');
  const mentor = db.prepare(`SELECT 1 FROM town_life_records WHERE world_id=? AND world_epoch=? AND map_id=?
    AND kind='mentoring' AND ((actor_id=? AND peer_id=?) OR (actor_id=? AND peer_id=?)) LIMIT 1`);
  function share(scope, a, b) {
    if (!a || !b || a.id === b.id || rule.sharing === 'private') return;
    const family = a.peer === b && b.peer === a;
    const ab = relation(scope, a.id, b.id), ba = relation(scope, b.id, a.id);
    if (ab?.conflict >= 12 || ba?.conflict >= 12 || a.ties.get(b.id)?.jealousy || b.ties.get(a.id)?.jealousy) return;
    // 转述要同时满足帮忙时和交谈时的范围。后来放宽习俗也不公开原先托付的私事。
    const friends = family || close(ab) && close(ba);
    const school = a.base.group && a.base.group === b.base.group && /(?:门|派|坊|书院|行会|公会|学社|学堂|宗|门下|弟子)$/.test(a.base.group);
    const colleagues = a.job?.access === 'mentor' && a.job === b.job;
    let guild;
    function permits(audience) {
      if (audience === 'household') return family;
      if (audience === 'friends') return friends;
      if (audience !== 'guild') return false;
      guild ??= !!(school || colleagues || mentor.get(...scopeArgs(scope), a.id, b.id, b.id, a.id));
      return guild;
    }
    if (!permits(rule.sharing)) return;
    const now = scope.nowUtcMs;
    for (const [speaker, listener] of [[a,b], [b,a]]) {
      const f = tellable.all(...key(scope), speaker.id, now - 30 * DAY, now).find(r =>
        permits(r.audience) && (r.topic !== 'home' || !rule.privateLife && family && r.peer_id === listener.id));
      if (!f) continue;
      const last = heard.get(...key(scope), listener.id);
      if (last && dayOf(last.occurred_at) >= dayOf(now)) continue;
      const line = retoldLine(speaker.name, f.action);
      if (!line) continue;
      if (!write(scope, player, { actorId: listener.id, topic: f.topic, action: f.action, source: 'heard:' + f.id,
        heardFrom: speaker.id, line, venueKey: f.venue_key })) continue;
      tell.run(listener.id, f.id);
      change(scope, listener.id, player, { familiarity: 1, trust: valued(f.topic) ? 1 : 0 });
      change(scope, listener.id, speaker.id, { trust: 1 });
      return;
    }
  }

  // 一个结果只回扣到一条对应的亲历。相同店名、同一人的下一任室友或上一份职业都不能冒领。
  const pending = db.prepare(`SELECT * FROM town_player_memories WHERE ${mine}
    AND historical=0 AND heard_from IS NULL AND outcome_key IS NULL AND occurred_at<=?
    AND (? IS NULL OR venue_key=?) AND (? IS NULL OR peer_id=?) AND (? IS NULL OR source=?)
    AND action IN (SELECT value FROM json_each(?)) ORDER BY occurred_at DESC,id DESC`);
  const finish = db.prepare(`UPDATE town_player_memories SET outcome=?,outcome_at=?,outcome_key=?
    WHERE id=? AND outcome_key IS NULL AND NOT EXISTS (SELECT 1 FROM town_player_memories WHERE ${belongs} AND outcome_key=?)`);
  function fulfil(scope, { actorId, peerId = null, venueKey = null, actions, since = -Infinity, until = Infinity, source = null, outcome, id }) {
    if (!actorId || !(venueKey || peerId) || !actions?.length) return;
    const rows = pending.iterate(...key(scope), actorId, scope.nowUtcMs, venueKey, venueKey, peerId, peerId, source, source, JSON.stringify(actions));
    let match;
    for (const f of rows) {
      const date = dayOf(f.occurred_at);
      if (date < since) break;
      if (date <= until) { match = f; break; }
    }
    if (match) return !!finish.run(outcome, scope.nowUtcMs, id, match.id, ...key(scope), id).changes;
  }
  const goodNews = db.prepare(`SELECT * FROM town_player_memories m WHERE ${mine} AND outcome_at BETWEEN ? AND ?
    AND (?=0 OR topic<>'home') AND outcome_key NOT LIKE 'reopen:%' AND heard_from IS NULL AND historical=0
    AND (? IS NULL OR id=?) AND (? IS NOT NULL OR NOT EXISTS (SELECT 1 FROM town_life_invitations i
      WHERE i.world_id=m.world_id AND i.world_epoch=m.world_epoch AND i.map_id=m.map_id AND i.source=json_array('reunion',m.id)))
    ORDER BY outcome_at DESC,id DESC LIMIT 1`);
  function nextVisit(scope, actorId, existing) {
    const id = existing ? JSON.parse(existing.source)[1] : null;
    const since = existing ? 0 : scope.nowUtcMs - 7 * DAY;
    const f = goodNews.get(...key(scope), actorId, since, scope.nowUtcMs, Number(rule.privateLife), id, id, id);
    if (f && !existing && relation(scope, actorId)?.conflict >= 12) return;
    return f;
  }
  return { remember, outing, recall, memories, share, fulfil, nextVisit };
}
