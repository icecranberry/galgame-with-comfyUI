import { spending } from './townLivelihood.js';
import { recordLife } from './townLifeLedger.js';
import { PRESSURE } from './townWorldRules.js';

const MAX_LEVEL = 2;
const pair = (a, b) => a.id < b.id ? [a,b] : [b,a];
const shareHome = (a, b) => !!b && a.state.peer === b.id && b.state.peer === a.id && a.state.homeKey === b.state.homeKey;
// 家务名称取自本镇，分配只比较已有本领。两个任务都没有明确对应技能时，按综合手艺安排第一项。
const choresBySkill = [
  [/誊|抄|读|校对|记录|手札|星图|账/, 'reading'],
  [/栽|浇|园|花|草|枝|叶|土|苗|药材/, 'gardening'],
  [/调节|打理|清理|洗|扫|归置|整理|打扫|照料|做饭/, 'service'],
  [/迎客|招呼|讲|传话|联络/, 'social'],
  [/修|巡查|结界|炉|齿轮|织|缝|校准|打造/, 'craft'],
];
const choreSkill = task => choresBySkill.find(([pattern]) => pattern.test(task))?.[1];
const choresDone = (a, b) => {
  const done = Math.min(a.state.family.chores, b.state.family.chores);
  // 搬家时搭手能减轻一次筹备，两位住户仍须各自真正做过家务。
  return done + Number(done > 0 && a.state.family.assisted === true);
};

// 家庭共同计划只圈出双方各自能拿出的余钱，不建第二份余额。只有实际买到物资才会从原钱包分别付款。
export function createFamilyLife({ db, rt, memory, needs, relationships, economyConfig, dayOf, save, price }) {
  const rule = rt.behavior.chapters.family;
  const paths = rt.behavior.lifePaths;
  const firstSkill = choreSkill(rule.duty), secondSkill = choreSkill(rule.other);
  const aptitude = m => firstSkill || secondSkill
    ? (m.skills.get(firstSkill) || 0) - (m.skills.get(secondSkill) || 0)
    : Math.max(m.skills.get('craft') || 0, m.skills.get('gardening') || 0);
  const wallet = db.prepare('SELECT balance-reserved AS available FROM economy_accounts WHERE world_id=? AND owner_key=?');
  const kinds = new Set(rt.behavior.venues.map(v => v.kind));
  const local = rule.sharing !== 'separate' && kinds.has('supplier') && kinds.has('workshop')
    && rt.behavior.venues.some(v => !['supplier','workshop'].includes(v.kind));
  const limit = rule.sharing === 'equal' ? price / 2 : price;
  function spare(scope, m) {
    const cash = wallet.get(scope.worldId, 'actor:' + m.id)?.available ?? 0;
    const meals = m.budget?.meals ?? spending(paths.livelihood, m.state.mode).meals;
    return Math.max(0, cash - meals * economyConfig.mealPrice);
  }
  function available(scope, m) { return Math.min(limit, m.state.family?.saved || 0, spare(scope, m)); }

  function prepare(scope, m) {
    const s = m.state;
    if (!s.peer) { delete s.family; return; }
    if (s.family?.peer !== s.peer || s.family?.since !== s.movedDay || s.family?.home !== s.homeKey) {
      s.family = { peer: s.peer, since: s.movedDay, home: s.homeKey, level: 0, chores: 0, saved: 0, strain: 0 };
    }
    s.family.saved = local ? available(scope, m) : 0;
  }

  // 没有人做过家务的日子不会产生委屈。双方都回来分担，或实际相遇和解，才能慢慢把矛盾化开。
  function review({ scope, calendar, members }) {
    for (const a of members.values()) {
      const b = members.get(a.state.peer);
      if (!shareHome(a,b) || a.id > b.id || !a.state.family || !b.state.family) continue;
      const fa = a.state.family, fb = b.state.family;
      for (const [day, rows] of calendar) {
        if (day < Math.max(a.state.reviewDay, b.state.reviewDay, a.state.movedDay)) continue;
        const did = m => rows.some(r => r.kind === 'chore' && r.actor_id === m.id && r.venue_key === m.state.homeKey);
        const repair = rows.some(r => r.kind === 'repair' && [r.peer_id,r.actor_id].includes(a.id) && [r.peer_id,r.actor_id].includes(b.id));
        const helped = kind => rows.some(r => r.kind === kind && [r.actor_id,r.peer_id].includes(a.id)
          && [r.actor_id,r.peer_id].includes(b.id) && r.venue_key === a.state.homeKey);
        const talked = rows.some(r => r.kind === 'family_talk' && [r.actor_id,r.peer_id].includes(a.id) && [r.actor_id,r.peer_id].includes(b.id));
        const support = talked || helped('family_counsel');
        const relief = helped('family_relief');
        if (helped('moving_help') && fa.level === 0) fa.assisted = fb.assisted = true;
        if (helped('welcome')) fa.welcomedUntil = fb.welcomedUntil = day + 3;
        const da = did(a), dbb = did(b);
        if (!da && !dbb && !repair && !support && !relief) continue;
        const solo = da !== dbb && !repair;
        const burden = da ? a : b, peer = da ? b : a;
        const missed = rows.some(r => r.kind === 'unpaid' && (r.actor_id === a.id || r.actor_id === b.id));
        const unfair = solo && burden.state.family.chores > peer.state.family.chores;
        const old = fa.strain;
        const pressure = unfair ? (missed ? 2 : 1) : (da || dbb || repair) ? -2 : 0;
        const strain = Math.max(0, Math.min(4, old + (relief ? Math.min(0, pressure) - 1 : pressure) - (helped('family_counsel') ? 2 : Number(talked))));
        fa.strain = fb.strain = strain;
        if ((strain >= 2) === (old >= 2)) continue;
        if (strain >= 2) {
          fa.dispute = fb.dispute = day;
          fa.burden = fb.burden = burden.id;
        }
        const text = strain >= 2 ? (missed ? '家里这阵子没领齐工钱，' : '') + burden.name + '又独自操持家务，和' + peer.name + '拌了几句嘴。'
          : a.name + '和' + b.name + (relief ? '得到街坊帮忙，家里的气氛缓和了。' : support ? '有了新的分工打算，家里的气氛缓和了。' : repair ? '谈开了家里的烦心事。' : '重新分担起家务，家里的气氛缓和了。');
        if (recordLife(db, scope, { source: 'dispute:' + day + ':' + a.id, kind: 'family', actorId: burden.id, peerId: peer.id,
          venueKey: a.state.homeKey, text })) {
          if (strain < 2 && (relief || support)) {
            const id = 'peace:' + day + ':' + a.id;
            for (const [from,to] of [[a,b],[b,a]]) {
              memory?.fulfil(scope, { id, actorId: from.id, peerId: to.id, venueKey: from.state.homeKey,
                actions: ['family','mediate','relief'], since: day, until: day,
                outcome: '我和' + to.name + '总算把家里的事说开了。' });
            }
          }
          relationships.applyRelationshipEffects({ ...scope, fromActorId: burden.id, toActorId: peer.id,
            effects: strain >= 2 ? { conflict: 8, trust: -2 } : { conflict: -6, trust: 2 } });
        }
      }
    }
  }

  function duty(m, day) {
    const [a,b] = pair(m, m.peer);
    const first = rule.chores === 'talent' ? aptitude(a) >= aptitude(b) : (day - a.state.movedDay) % 2 === 0;
    return (a === m) === first ? rule.duty : rule.other;
  }

  // 工资与储蓄的归集同一天至多一次。手头紧时优先留足基本餐费。
  function deposit(scope, m, state, wage) {
    const f = state.family, day = dayOf(scope.nowUtcMs);
    if (!m.peer || !f || !local || f.depositDay === day || f.level >= MAX_LEVEL || day < state.reviewDay) return;
    const room = price - available(scope, m.peer);
    const part = wage ? Math.ceil(wage / (rule.sharing === 'equal' ? 4 : 3)) : 1;
    const extra = state.wish?.kind === 'home' ? 1 : 0;
    const saved = Math.min(limit, room, spare(scope, m), f.saved + part + extra);
    state.family = { ...f, saved, depositDay: day };
  }

  const staged = m => ({ ...m, state: { ...m.state, family: { ...m.state.family } } });
  const commit = (m, next) => {
    m.state = next.state;
    m.budget.savings = next.state.family.saved;
  };
  function improve(scope, a, b, shop) {
    const [first, second] = pair(a, b);
    const level = first.state.family.level + 1;
    const reason = shop ? '在' + shop.name + '用共同攒下的' + price + '金币买到' + rt.behavior.industry.product
      : '轮番出力，就地取材';
    const text = first.name + '和' + second.name + reason + '，' + (level === 1 ? '建好了' : '又改进了') + rule.project
      + '。此后在家相聚能恢复更多' + PRESSURE[rule.benefit] + '。';
    if (!recordLife(db, scope, { kind: 'home_upgrade', source: 'improve:' + first.id + ':' + first.state.movedDay + ':' + level,
      actorId: first.id, peerId: second.id, venueKey: shop?.key || first.state.homeKey, text })) return false;
    if (level === 1) {
      for (const [from,to] of [[a,b],[b,a]]) {
        memory?.fulfil(scope, { id: 'improve:' + first.id + ':' + first.state.movedDay, actorId: from.id,
          peerId: to.id, venueKey: from.state.homeKey, since: from.state.movedDay, actions: ['settle','welcome'],
          outcome: '我和' + to.name + '把' + rule.project + '建好了。' });
      }
    }
    for (const x of [a,b]) Object.assign(x.state.family, { level, saved: 0, chores: 0, assisted: false });
    return true;
  }

  // 由实际到家动作调用。即便另一人还在当班，也能先做分内的事。
  function chore(scope, m, together) {
    const day = dayOf(scope.nowUtcMs), peer = m.peer;
    if (!peer || !shareHome(m,peer) || !recordLife(db, scope, { kind: 'chore', source: 'chore:' + m.id + ':' + day,
      actorId: m.id, peerId: peer.id, venueKey: m.state.homeKey, text: m.name + '回到' + m.profile.homeName + '，' + duty(m, day) + '。' })) return;
    const a = staged(m), b = staged(peer);
    if (!m.job || m.state.mode === 'lean') deposit(scope, m, a.state, 0);
    const f = a.state.family;
    f.chores++;
    if (together && f.level < MAX_LEVEL && choresDone(a,b) >= (local ? 6 : 3)) improve(scope, a,b);
    if (together && day <= f.welcomedUntil) for (const x of [a,b]) {
      needs.applyNeedEffects({ ...scope, actorId: x.id, effects: { social: 6, comfort: 4 } });
    }
    if (together && f.level) for (const x of [a,b]) {
      needs.applyNeedEffects({ ...scope, actorId: x.id, effects: { [rule.benefit]: 3 * f.level } });
    }
    save(scope, a.id, a.state);
    save(scope, b.id, b.state);
    return () => { commit(m,a); commit(peer,b); };
  }

  function order(scope, m) {
    const peer = m?.peer;
    if (!local || !peer || !shareHome(m,peer) || peer.agent.presence === 'off_town' || dayOf(scope.nowUtcMs) < m.state.reviewDay) return;
    const f = m.state.family;
    if (!f || f.strain >= 2 || f.level >= MAX_LEVEL || choresDone(m,peer) < 2) return;
    const own = available(scope, m), theirs = available(scope, peer);
    if (own + theirs < price) return;
    const part = Math.max(price - theirs, Math.min(own, price / 2));
    return { payers: [{ id: m.id, amount: part }, { id: peer.id, amount: price - part }].filter(p => p.amount > 0),
      buy(shop) {
        const a = staged(m), b = staged(peer);
        if (!improve(scope, a,b, shop)) throw new Error('家庭改善项目已结算');
        save(scope, a.id, a.state);
        save(scope, b.id, b.state);
        return () => { commit(m,a); commit(peer,b); };
      } };
  }
  function view(scope, m) {
    const f = m.state.family;
    if (!m.peer || !f) return;
    return { project: rule.project, benefit: PRESSURE[rule.benefit], level: f.level, max: MAX_LEVEL,
      duty: duty(m, dayOf(scope.nowUtcMs)), chores: f.chores, otherChores: m.peer.state.family.chores,
      saved: available(scope, m) + available(scope, m.peer), cost: local ? price : 0, ready: !!order(scope, m),
      assisted: !!f.assisted, welcomed: dayOf(scope.nowUtcMs) <= f.welcomedUntil, strain: f.strain, material: rt.behavior.industry.product };
  }
  return { prepare, review, deposit, duty, chore, order, view };
}
