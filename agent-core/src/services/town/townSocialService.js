import { activePeriods } from './townBehaviorRules.js';
import { scopeArgs, recordLife } from './townLifeLedger.js';

const HOUR = 3600000, DAY = 24 * HOUR;
const clamp = n => Math.min(100, Math.max(0, n));
const close = rel => (rel?.affection ?? 0) >= 8 && (rel?.trust ?? 0) >= 6;
const skilled = action => action === 'practice' || action === 'tend';
const distance = (a, b) => Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));

// 熟悉、好感、信任和矛盾仍由原有向关系维护。这里只记录本图的相处方式与衰减游标。
export function createSocialService({ db, rt, relationships, goals, name, present, localTime, shareMemory, prepareIntroduction }) {
  const find = db.prepare(`SELECT * FROM town_social_ties WHERE world_id=? AND world_epoch=? AND map_id=?
    AND actor_id=? AND peer_id=?`);
  const all = db.prepare(`SELECT * FROM town_social_ties WHERE world_id=? AND world_epoch=? AND map_id=? AND actor_id=?`);
  const stale = db.prepare(`SELECT * FROM town_social_ties WHERE world_id=? AND world_epoch=? AND map_id=? AND last_decay<=?`);
  const save = db.prepare(`INSERT INTO town_social_ties
    (world_id,world_epoch,map_id,actor_id,peer_id,rivalry,jealousy,last_met,last_decay,note)
    VALUES(?,?,?,?,?,?,?,?,?,?) ON CONFLICT(world_id,world_epoch,map_id,actor_id,peer_id)
    DO UPDATE SET rivalry=excluded.rivalry, jealousy=excluded.jealousy, last_met=excluded.last_met,
    last_decay=excluded.last_decay, note=excluded.note`);
  const level = db.prepare('SELECT level FROM town_resident_skills WHERE world_id=? AND actor_id=? AND key=?');
  const actorList = () => [...rt.agents.values()].filter(a => a.actorId);
  const others = (a, place) => actorList().filter(b => b.actorId !== a.actorId && !b.encounterId
    && present(b, place) && distance(a, b) <= 2);
  const currentRite = place => rt.behavior.customs.find(c => c.action === place.action
    && activePeriods(rt.behavior.weather).has(c.when));
  const get = (scope, actor, peer) => find.get(...scopeArgs(scope), actor, peer);
  const rel = (scope, a, b) => relationships.getRelationship(scope.worldId, a.actorId, b.actorId);
  function change(scope, id, peer, effects) {
    relationships.applyRelationshipEffects({ ...scope, fromActorId: id, toActorId: peer, effects });
  }
  function advance(scope, sourceKey, actorId, kind) {
    goals.applyProgress({ ...scope, actorId, sourceKey, kind, amount: 1, localDay: Math.floor(scope.nowUtcMs / DAY) });
  }

  // 只有近处亲眼看见好友与另一人结伴、且自己和另一人不熟时，才可能失落。
  function witness(scope, a, b, place, source) {
    const watchers = others(a, place).filter(w => w.actorId !== b.actorId && distance(b, w) <= 2);
    for (const w of watchers) {
      const x = rel(scope, w, a), y = rel(scope, w, b);
      if (close(x) === close(y)) continue;
      const friend = close(x) ? a : b, other = friend === a ? b : a;
      const old = get(scope, w.actorId, friend.actorId);
      if (old && (scope.nowUtcMs - old.last_met < HOUR || old.jealousy >= 18)) continue;
      if (!recordLife(db, scope, { source: 'saw:' + source, kind: 'jealous', actorId: w.actorId,
        peerId: friend.actorId, venueKey: place.key,
        text: name(w) + '看见' + name(friend) + '和' + name(other) + '在' + place.name + '聊得投机，有点失落。' })) return;
      save.run(...scopeArgs(scope), w.actorId, friend.actorId, old?.rivalry || 0, 18,
        old?.last_met ?? 0, scope.nowUtcMs, 'jealous');
      change(scope, w.actorId, friend.actorId, { conflict: 4, affection: -1 });
      return; // 一场相聚至多引起一段小插曲。
    }
  }

  // 共用已发生的相聚，按镇内日期统计，不因重启、转身或交换发起人刷新次数。
  // 打照面只占短间隔。玩家主动引见、带信和化解矛盾不占普通相聚的名额。
  const visits = db.prepare(`SELECT occurred_at FROM town_life_records WHERE world_id=? AND world_epoch=? AND map_id=?
    AND actor_id IN (?,?) AND peer_id IN (?,?) AND actor_id<>peer_id
    AND kind IN ('share','quiet','teach','contest') AND occurred_at BETWEEN ? AND ?
    AND source NOT LIKE 'meet:visit:outing:%' AND source NOT LIKE 'meet:letter:%' ORDER BY occurred_at DESC LIMIT 2`);
  function metToday(scope, a, b, previous) {
    if (!previous || scope.nowUtcMs - previous > 26 * HOUR) return 0;
    const day = localTime(scope.nowUtcMs).date;
    if (localTime(previous).date !== day) return 0;
    return visits.all(...scopeArgs(scope), a, b, a, b, scope.nowUtcMs - 26 * HOUR, scope.nowUtcMs)
      .filter(row => localTime(row.occurred_at).date === day).length;
  }
  function canChat(scope, a, b) {
    const previous = get(scope, a.actorId, b.actorId)?.last_met;
    return !previous || (scope.nowUtcMs - previous >= 3 * HOUR && metToday(scope, a.actorId, b.actorId, previous) < 2);
  }

  // 每对居民至少间隔三小时。每次只结算一个同伴，结算来源与动作或相遇绑定。
  function meet(scope, a, b, place, origin, { passing = false } = {}) {
    const { nowUtcMs: now, worldId } = scope;
    if (!present(a, place) || !present(b, place) || a.actorId === b.actorId || distance(a, b) > 2) return false;
    return db.transaction(() => {
      const x = get(scope, a.actorId, b.actorId), y = get(scope, b.actorId, a.actorId);
      const previous = Math.max(x?.last_met ?? 0, y?.last_met ?? 0);
      if (previous && previous > now - 3 * HOUR) return false;
      const rite = !passing && currentRite(place);
      const ab = rel(scope, a, b), ba = rel(scope, b, a);
      const tension = x?.jealousy || y?.jealousy || ab?.conflict >= 12 || ba?.conflict >= 12;
      const bothKeen = skilled(place.action) && [a,b].every(person =>
        rt.behavior.residents.get(person.agentKey)?.favorite === place.action);
      // 同行平常会切磋，带信来求教时会先交谈。明确的静坐、比试等礼俗仍优先。
      const introduce = !passing && !tension && prepareIntroduction?.(scope, a, b);
      const style = passing ? 'pass' : rite?.style || (bothKeen && !introduce ? 'contest' : 'share');
      const repair = !passing && tension && style !== 'contest';
      const outing = origin.startsWith('visit:outing:');
      const letter = introduce && (style === 'share' || style === 'teach') && !outing;
      const assisted = outing || letter || repair;
      const repeat = !assisted && metToday(scope, a.actorId, b.actorId, previous);
      if (repeat >= 2) return false;
      const kind = repair ? 'repair' : style;
      const source = (letter ? 'meet:letter:' : 'meet:') + origin;
      const pair = name(a) + '和' + name(b);
      const skill = place.action === 'tend' ? 'gardening' : place.action === 'practice' ? 'craft' : 'social';
      const grade = person => level.get(worldId, person.actorId, skill)?.level || 0;
      const gap = grade(a) - grade(b);
      const senior = gap > 0 ? a : b, junior = senior === a ? b : a;
      const scene = '在' + place.name + (rite ? '的「' + rite.name + '」上' : '');
      const lines = {
        pass: pair + scene + '打了个照面。',
        share: pair + scene + '结伴聊了一会儿，比之前更熟络了。',
        teach: gap ? name(senior) + scene + '指点了' + name(junior) + '几招。' : pair + scene + '交流了各自的心得。',
        contest: pair + scene + '切磋，' + (gap ? name(senior) + '略胜一筹。' : '打了个平手。'),
        quiet: pair + scene + '安静地坐了一会儿，谁也没打扰谁。',
        repair: pair + scene + '又待了一会儿，心里的芥蒂淡了些。',
      };
      if (!recordLife(db, scope, { source, kind, actorId: a.actorId, peerId: b.actorId,
        venueKey: place.key, text: lines[kind] })) return false;
      for (const [from, to, prior] of [[a,b,x], [b,a,y]]) {
        const rival = (prior?.rivalry || 0) + (kind === 'contest' ? 16 : repair ? -5 : 0);
        const jealous = (prior?.jealousy || 0) - (repair ? 18 : 0);
        save.run(...scopeArgs(scope), from.actorId, to.actorId, clamp(rival), clamp(jealous), now, now, kind);
        if (passing) continue; // 打照面的熟悉度已由相遇系统结算。
        const effects = {
          repair: { trust: 3, conflict: -8, affection: 2 },
          quiet: { trust: 2, conflict: -3 },
          share: { affection: rite ? 4 : 2, trust: 2, conflict: -1 },
          teach: { affection: 2, trust: from === junior ? 4 : 2 },
          contest: { trust: 1, affection: 1, conflict: gap && from === junior && rival >= 32 ? 3 : 0 },
        }[kind];
        // 熟人反复闲聊只能巩固交情。更深的信任来自共同生活、传艺、履约或冰释前嫌。
        const priorBond = from === a ? ab : ba;
        if (!assisted) {
          for (const key of ['affection', 'trust']) {
            if (!(effects[key] > 0)) continue;
            const strong = (priorBond?.[key] || 0) >= 40;
            if (kind === 'share' && strong) effects[key] = repeat ? 0 : 1;
            else if (repeat) effects[key] = 1;
          }
        }
        change(scope, from.actorId, to.actorId, effects);
        if (origin.startsWith('visit:')) {
          change(scope, from.actorId, to.actorId, { familiarity: repeat ? 1 : 2 });
          advance(scope, source, from.actorId, 'social');
        }
        if (kind === 'teach' && (!gap || from === junior)) {
          advance(scope, source + ':lesson', from.actorId, skilled(place.action) ? place.action : 'social');
        }
      }
      if (kind === 'share' || kind === 'teach') {
        witness(scope, a, b, place, source);
        if (introduce) introduce();
        shareMemory?.(scope, a, b);
      }
      return true;
    }).immediate();
  }

  function visit(scope, a, place, actionId) {
    for (const b of others(a, place).sort((x, y) => distance(a, x) - distance(a, y) || x.actorId.localeCompare(y.actorId))) {
      if (meet(scope, a, b, place, 'visit:' + actionId)) return;
    }
  }

  function maintain(scope) {
    const now = scope.nowUtcMs;
    const roster = new Map(actorList().map(a => [a.actorId, a]));
    db.transaction(() => {
      for (const row of stale.all(...scopeArgs(scope), now - DAY)) {
        const a = roster.get(row.actor_id), b = roster.get(row.peer_id);
        if (!a || !b) continue;
        const days = Math.min(3, Math.floor((now - row.last_decay) / DAY));
        const apart = row.last_met && now - row.last_met >= 3 * DAY;
        const current = rel(scope, a, b);
        const fade = apart ? Math.min(days, Math.floor((now - row.last_met) / DAY) - 2) : 0;
        const jealousy = clamp(row.jealousy - days * 6);
        const note = jealousy ? 'jealous' : apart ? 'apart' : row.note === 'jealous' ? 'quiet' : row.note;
        save.run(...scopeArgs(scope), row.actor_id, row.peer_id, clamp(row.rivalry - days * 3),
          jealousy, row.last_met, now, note);
        if (!current) continue;
        if (fade || current.conflict > 0) change(scope, row.actor_id, row.peer_id, {
          familiarity: -fade, affection: -Math.min(fade, Math.max(0, current.affection)), conflict: -days,
        });
        if (apart && row.note !== 'apart' && row.actor_id < row.peer_id && current.familiarity > 0) {
          recordLife(db, scope, { source: 'apart:' + JSON.stringify([row.actor_id, row.peer_id, row.last_met]),
            kind: 'apart', actorId: row.actor_id, peerId: row.peer_id,
            text: name(a) + '和' + name(b) + '好些天没碰面，渐渐生疏了。' });
        }
      }
    }).immediate();
  }

  function outgoing(scope, actorId) {
    const result = relationships.listOutgoing(scope.worldId, actorId);
    for (const row of all.all(...scopeArgs(scope), actorId)) {
      result.set(row.peer_id, { ...result.get(row.peer_id), rivalry: row.rivalry,
        jealousy: row.jealousy, lastMet: row.last_met, note: row.note });
    }
    return result;
  }

  function company(scope, agent) {
    const result = new Map();
    const relations = outgoing(scope, agent.actorId);
    // 跟随已到场的熟人，不追逐尚在路上、离镇或睡着的人。
    for (const b of actorList()) {
      const r = relations.get(b.actorId);
      const p = r && rt.behavior.places.find(p => p.id === b.targetLocId);
      if (!p || !present(b, p)) continue;
      const style = currentRite(p)?.style;
      let choice;
      if (r.jealousy > 0 || r.conflict >= 12) {
        choice = style === 'quiet' || p.action === 'relax'
          ? { bonus: 24, reason: '想和' + name(b) + '说开' } : { bonus: -27 };
      } else if (r.rivalry >= 10 && (skilled(p.action) || style === 'contest')) {
        choice = { bonus: 23, reason: '再找' + name(b) + '切磋' };
      } else if (close(r) || r.familiarity >= 10) {
        choice = { bonus: close(r) ? 18 : 9, reason: '想见' + name(b) };
      } else if (r.familiarity > 0 && (style === 'share' || style === 'teach')) {
        choice = { bonus: 7, reason: '和' + name(b) + '打招呼' };
      }
      if (!choice) continue;
      if (choice.bonus > 0 && !r.jealousy && !(r.conflict >= 12) && r.lastMet
        && (scope.nowUtcMs - r.lastMet < 3 * HOUR || metToday(scope, agent.actorId, b.actorId, r.lastMet) >= 2)) continue;
      if (choice.bonus > 0 && !b.encounterId && (!r.lastMet || scope.nowUtcMs - r.lastMet >= 3 * HOUR)) {
        const aim = r.jealousy || r.conflict >= 12 ? '聊开误会'
          : r.rivalry >= 10 && (style === 'contest' || skilled(p.action)) ? '再比一场' : '一起坐坐';
        choice.companion = { actorId: b.actorId, name: name(b), aim };
      }
      const old = result.get(p.key);
      if (!old || Math.abs(choice.bonus) > Math.abs(old.bonus)) result.set(p.key, choice);
    }
    return result;
  }

  function ties(scope, agent) {
    const rows = outgoing(scope, agent.actorId);
    const result = [];
    for (const b of actorList()) {
      const r = rows.get(b.actorId);
      if (!r || b.actorId === agent.actorId) continue;
      const label = r.jealousy ? '有点吃醋' : r.conflict >= 12 ? '有些别扭' : r.note === 'apart' ? '渐渐生疏'
        : r.rivalry >= 10 ? '切磋对手' : r.note === 'repair' ? '和好了' : close(r) ? '好朋友'
          : r.note === 'teach' ? '一起学艺' : r.familiarity >= 6 ? '熟人' : '点头之交';
      const who = name(b);
      const topic = r.jealousy ? '看见' + who + '和别人聊得那么开心，我心里有点不是滋味。'
        : r.note === 'apart' ? '有阵子没见到' + who + '了，不知道最近过得怎么样。'
        : r.rivalry >= 10 ? '上次和' + who + '切磋还没过瘾，想再比一回。'
        : r.note === 'repair' ? '和' + who + '聊开以后，心里轻松多了。'
        : close(r) ? '有' + who + '一起作伴，时间总是过得特别快。' : '';
      result.push({ actorId: b.actorId, name: who, label, topic, ...r });
    }
    return result.sort((a, b) => (b.jealousy || 0) - (a.jealousy || 0)
      || (b.lastMet || 0) - (a.lastMet || 0) || (b.affection || 0) - (a.affection || 0)).slice(0, 5);
  }
  // 玩家在奇遇里选了去找某人。只在对方仍在附近且没有进行中的相遇时结算。
  function introduce(scope, a, place, invitation) {
    const who = invitation.companion;
    const b = others(a, place).find(p => p.actorId === who.actorId);
    if (!b) return '你们四下看了看，这会儿没碰上' + who.name + '。';
    const didMeet = meet(scope, a, b, place, 'visit:outing:' + invitation.eventId);
    if (!didMeet) return '你们朝' + name(b) + '挥了挥手。';
    return '你把' + name(b) + '也叫了过来。' + (get(scope, a.actorId, b.actorId)?.note === 'repair'
      ? '两人间的芥蒂淡了些。' : '三个人一起度过了一段时光。');
  }
  return { meet, visit, maintain, company, ties, introduce, outgoing, canChat };
}
