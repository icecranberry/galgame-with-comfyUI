import { activePeriods } from './townBehaviorRules.js';
import { activityRestriction } from './townWorldRules.js';
import { HOME_TIMES } from './townLifePathRules.js';
import { recordLife, scopeArgs } from './townLifeLedger.js';

const pairId = (a, b) => JSON.stringify([a, b].sort());
const trusted = r => r?.trust >= 8 && r.affection >= 8 && r.conflict < 12 && !r.jealousy;
const strained = r => r?.conflict >= 24 || r?.jealousy >= 24;

function compatible(rule, a, b) {
  if (rule.bond === 'kin') return !!a.base.group && a.base.group === b.base.group;
  if (rule.bond === 'guild') return !!a.job && a.job.skill === b.job?.skill;
  return rule.bond === 'friends';
}

/** 一人最多有一位同住伙伴。每对双向校验，先保留旧约和原住户，再按两人的共同意愿分配空位。 */
export function reviewHouseholds({ db, scope, day, members, paths, meetings }) {
  const homes = paths.residences, rule = paths.household;
  const handled = new Set(), booked = new Map(), paired = new Map();
  const occupies = (m, home) => m.base.homeId === home.id;
  const room = (a, b, home) => {
    const already = [a,b].filter(m => occupies(m, home)).length;
    const count = booked.get(home.id) || 0;
    // 旧镇有时把全镇默认挂在同一栋楼。原地址不动，新结成的每一户各占两席。
    if ((paired.get(home.id) || 0) + 2 > home.seats) return false;
    if (already === 2) return true;
    // 住户原来的床位始终保留，解除同住后可以回家。不能擅自搬进第三人的住宅。
    return count === already && count + 2 - already <= home.seats;
  };
  function book(a, b, home) {
    paired.set(home.id, (paired.get(home.id) || 0) + 2);
    const added = [a,b].filter(m => !occupies(m, home)).length;
    booked.set(home.id, (booked.get(home.id) || 0) + added);
  }
  for (const m of members.values()) booked.set(m.base.homeId, (booked.get(m.base.homeId) || 0) + 1);
  function move(a, b, home, reason) {
    for (const m of [a,b].filter(Boolean)) {
      const other = m === a ? b : a;
      Object.assign(m.state, { peer: home ? other.id : '', homeKey: home?.key || '', movedDay: day,
        tension: 0, lastTension: day, baseHome: m.base.homeId });
    }
    const pair = b ? a.name + '和' + b.name : a.name;
    recordLife(db, scope, { kind: 'household', source: 'house:' + day + ':' + pairId(a.id, b?.id) + ':' + (home?.key || 'leave'),
      actorId: a.id, peerId: b?.id, venueKey: home?.key,
      text: home ? pair + '结下「' + rule.name + '」，从今天起在' + home.name + '一起生活。'
        : pair + reason + '，恢复各自的起居。' });
  }
  for (const a of members.values()) {
    const state = a.state;
    if (!state.peer || handled.has(a.id)) continue;
    handled.add(a.id);
    const b = members.get(state.peer);
    if (b?.state.peer !== a.id) {
      move(a, null, null, '的同住伙伴已离开');
      continue;
    }
    handled.add(b.id);
    const home = homes.find(h => h.key === state.homeKey && h.key === b.state.homeKey);
    if (!home || !room(a, b, home) || !compatible(rule, a, b)
      || [a,b].some(m => m.state.baseHome !== m.base.homeId)) {
      move(a, b, null, '因住处或习俗变化');
      continue;
    }
    const trouble = state.family?.strain >= 2;
    const tension = trouble || strained(a.ties.get(b.id)) || strained(b.ties.get(a.id));
    if (day > state.lastTension && [a,b].every(m => m.agent.presence !== 'off_town')) {
      const count = tension ? state.tension + 1 : 0;
      for (const m of [a,b]) Object.assign(m.state, { lastTension: day, tension: count });
    }
    if (state.tension >= 2 && (!trouble || state.family.strain >= 3)) move(a, b, null, trouble ? '因长期分工不均' : '这阵子常闹别扭');
    else book(a, b, home);
  }
  if (rule.bond === 'private' || !homes.length) return;
  const eligible = m => m && !m.state.peer && day >= m.state.movedDay + 3
    && day >= m.state.reviewDay && m.agent.presence !== 'off_town';
  const matches = [];
  for (const a of members.values()) {
    if (!eligible(a)) continue;
    for (const [id, ab] of a.ties) {
      if (a.id >= id || !trusted(ab)) continue;
      const b = members.get(id), ba = b?.ties.get(a.id);
      if (!eligible(b) || !trusted(ba) || !compatible(rule, a, b)) continue;
      // 好感再高也要有至少两天在本图真正相处的记录，擦肩、吃醋和单方邀请不算。
      if ((meetings.get(pairId(a.id, b.id))?.size || 0) < 2) continue;
      matches.push({ a, b, score: Math.min(ab.affection + ab.trust, ba.affection + ba.trust)
        + [a,b].filter(m => m.state.wish?.kind === 'home').length * 3 });
    }
  }
  matches.sort((x, y) => y.score - x.score || x.a.id.localeCompare(y.a.id) || x.b.id.localeCompare(y.b.id));
  for (const { a, b } of matches) {
    if (!eligible(a) || !eligible(b)) continue;
    const priority = h => Number(occupies(a, h)) + Number(occupies(b, h));
    const home = homes.filter(h => room(a, b, h)).sort((x, y) => priority(y) - priority(x))[0];
    if (home) { book(a, b, home); move(a, b, home); }
  }
}

export function meetingDays(records, dayOf) {
  const result = new Map();
  for (const row of records) {
    if (!row.peer_id || !['share', 'teach', 'repair', 'quiet', 'contest'].includes(row.kind)) continue;
    const key = pairId(row.actor_id, row.peer_id);
    if (!result.has(key)) result.set(key, new Set());
    result.get(key).add(dayOf(row.occurred_at));
  }
  return result;
}

/** 住宅不加入公共去处或邀请列表。共同活动仍走移动、落座、执行、完成的原有动作链。 */
export function createHouseholdLife({ db, rt, memory, needs, relationships, present, dayOf, member, family }) {
  const { household: rule, residences } = rt.behavior.lifePaths;
  const receipts = new Map();
  const visit = db.prepare(`SELECT occurred_at FROM town_life_records
    WHERE world_id=? AND world_epoch=? AND map_id=? AND source=?`);
  const keyOf = (m, day) => 'atHome:' + day + ':' + m.id;
  function attended(scope, m, day) {
    if (receipts.get(m.id)?.day !== day) receipts.set(m.id, { day,
      at: visit.get(...scopeArgs(scope), keyOf(m, day))?.occurred_at });
    return receipts.get(m.id)?.at;
  }
  function homePlace(agent, key) {
    const m = member(agent);
    if (!m?.peer || key && m.state.homeKey !== key) return;
    const home = residences.find(h => h.key === m.state.homeKey);
    if (home) return { ...home, siteKey: home.key, action: rule.action, label: rule.label, minutes: 12 };
  }
  function plan(scope, agent, needsNow, conditions, seats) {
    const m = member(agent);
    if (!m?.peer || needsNow.satiety < 35 || needsNow.energy < 18 || conditions?.some(c => c.value < 25)) return;
    const peer = m.peer.agent;
    const periods = activePeriods(rt.behavior.weather);
    if (!periods.has(rule.time) || peer.presence === 'off_town') return;
    const solo = peer.sleeping || peer.encounterId || peer.lifeInvitation?.until > scope.nowUtcMs || peer.freeForHome === false;
    if (solo && !family) return;
    const place = homePlace(agent);
    if (!place || agent.unreachable?.get(place.key) > scope.nowUtcMs || seats.get(place.key)?.size >= place.seats
      || (solo ? [m] : [m,m.peer]).some(r => activityRestriction(r.base.needs, place, periods) || r.base.groupInfo?.avoid === rule.action)) return;
    const day = dayOf(scope.nowUtcMs);
    if (attended(scope, m, day) != null || day < m.state.reviewDay) return;
    return { action: place.action, target: place.key, label: solo ? family.duty(m, day) : rule.label,
      reason: solo ? '轮到我' + family.duty(m, day) : '和' + m.peer.name + '的' + rule.name,
      locationName: place.name, minutes: place.minutes };
  }
  function finish(scope, agent, place) {
    const m = member(agent), peer = m?.peer;
    if (!peer || !present(agent, place)) return;
    const day = dayOf(scope.nowUtcMs);
    const periods = activePeriods(rt.behavior.weather);
    if (day < m.state.reviewDay || activityRestriction(m.base.needs, place, periods)) return;
    let commit;
    db.transaction(() => {
      if (!recordLife(db, scope, { source: keyOf(m, day), kind: 'home_visit', actorId: m.id, venueKey: place.key })) return;
      const at = visit.get(...scopeArgs(scope), keyOf(peer, day))?.occurred_at;
      const together = at && at <= scope.nowUtcMs && scope.nowUtcMs - at <= 30 * 60000 && present(peer.agent, place)
        && !activityRestriction(peer.base.needs, place, periods);
      commit = family?.chore(scope, m, together);
      if (!together) return;
      const source = 'together:' + day + ':' + pairId(m.id, peer.id);
      if (!recordLife(db, scope, { source, kind: 'together', actorId: m.id, peerId: peer.id, venueKey: place.key,
        text: m.name + '和' + peer.name + '在' + place.name + rule.label + '，彼此又多了些默契。' })) return;
      if (rule.action === 'gather' || rule.action === 'practice') memory?.share(scope, m, peer);
      for (const [a,b] of [[m,peer],[peer,m]]) {
        relationships.applyRelationshipEffects({ ...scope, fromActorId: a.id, toActorId: b.id, effects: { trust: 2, affection: 1, conflict: -2 } });
        needs.applyNeedEffects({ ...scope, actorId: a.id, effects: { social: 8, comfort: 4 } });
      }
    }).immediate();
    commit?.();
    receipts.delete(m.id);
  }
  function view(m, scope) {
    return m.peer ? { name: rule.name, peer: m.peer.name, agentKey: m.peer.agent.agentKey, home: m.profile.homeName,
      time: HOME_TIMES[rule.time], action: rule.label, tension: m.state.tension > 0, family: family?.view(scope, m) } : null;
  }
  return { homePlace, plan, finish, view };
}
