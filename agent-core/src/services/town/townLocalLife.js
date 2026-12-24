import { createPlayerMemory } from './townPlayerMemory.js';
import { createLifePaths } from './townLifePaths.js';
import { activePeriods } from './townBehaviorRules.js';
import { activityRestriction } from './townWorldRules.js';
import { createConditionService, conditionView } from './townConditionService.js';
import { createSocialService } from './townSocialService.js';
import { createIndustryService, LOCAL_RETAIL_PRICE } from './townIndustryService.js';
import { recordLife, recentLife, trimLifeRecords, scopeArgs } from './townLifeLedger.js';

// 按地图创建。读快照、打开面板和预览规则都不领取工资、发货或碰面。
export function createTownLocalLife({ rt, db, needs, relationships, goals, business, economyConfig, localTime }) {
  const scopeAt = nowUtcMs => ({ worldId: rt.world.worldId, worldEpoch: rt.world.epoch, mapId: rt.mapId, nowUtcMs });
  const profile = a => rt.behavior.residents.get(a.agentKey);
  const name = a => rt.meta.get(a.agentKey)?.displayName || a.agentKey;
  const present = (a, p) => !!(a?.actorId && p && a.presence !== 'off_town' && !a.sleeping && !a.path?.length
    && a.targetLocId === p.id && Number.isFinite(a.x) && Number.isFinite(a.y)
    && Math.max(Math.abs(a.x - p.x), Math.abs(a.y - p.y)) <= p.radius);
  const conditions = createConditionService({ db, needs });
  const memory = rt.behavior.schema >= 6 ? createPlayerMemory({ db, rt, relationships, localTime }) : null;
  const social = createSocialService({ db, rt, relationships, goals, name, present, localTime,
    shareMemory: (scope, a, b) => memory?.share(scope, paths.member(a), paths.member(b)),
    prepareIntroduction: (scope, a, b) => paths?.invites?.prepareIntroduction(scope, a, b) });
  const paths = rt.behavior.schema >= 3 ? createLifePaths({ db, rt, goals, social, needs, relationships,
    memory, economyConfig, business, price: LOCAL_RETAIL_PRICE, name, present, localTime }) : null;
  const industry = createIndustryService({ db, rt, business, economyConfig, name, needs, paths, localTime });
  // 赴约在碰面时归档，正在进行的现场活动仍可走完。按本人、地点和本次起始时刻核对，
  // 不能把昨天的碰面或刚刚路过同一地点当成本次活动的依据。
  const met = paths?.invites && db.prepare(`SELECT 1 FROM town_life_records
    WHERE world_id=? AND world_epoch=? AND map_id=? AND actor_id=? AND kind='invitation'
      AND occurred_at BETWEEN ? AND ? AND venue_key=? LIMIT 1`);
  function confirmedVisit(agent, action, now) {
    return !!(met && action?.phase === 'running' && action.type.startsWith('life_') && action.startedAt != null
      && met.get(...scopeArgs(scopeAt(now)), agent.actorId, action.startedAt, now, action.target));
  }
  const readings = new Map();
  let settledAt = null, maintainedAt = null;
  function tick(now) {
    if (!rt.world || (settledAt !== null && now >= settledAt && now - settledAt < 60000)) return;
    const scope = scopeAt(now);
    const next = db.transaction(() => {
      const rows = new Map();
      if (settledAt === null) {
        conditions.pauseMissing(scope, new Map([...rt.agents.values()].map(a => [a.actorId, profile(a)?.needs])));
      }
      for (const a of rt.agents.values()) {
        const rules = profile(a)?.needs;
        if (a.actorId && rules?.length && a.presence !== 'off_town') {
          rows.set(a.actorId, conditions.settle(scope, a.actorId, rules, rt.behavior.weather));
        }
      }
      return rows;
    }).immediate();
    for (const [id, rules] of next) readings.set(id, rules);
    settledAt = now;
    if (maintainedAt === null || now - maintainedAt >= 3600000 || now < maintainedAt) {
      social.maintain(scope);
      trimLifeRecords(db, scope);
      maintainedAt = now;
    }
    paths?.review(scope);
    paths?.invites?.tick(scope);
  }

  function motives(agent, now) {
    const scope = scopeAt(now);
    return { conditions: readings.get(agent.actorId), company: social.company(scope, agent),
      market: industry.market(scope, agent), path: paths?.motives(agent, now) };
  }

  function finish(agent, action, now) {
    const home = paths?.homePlace(agent, action.target);
    const place = home || rt.behavior.anchors.get(action.target);
    if (!present(agent, place) || action.phase !== 'completed' || action.type !== 'life_' + place.action
      || action.payload?.activity?.mapId !== rt.mapId || action.payload.activity.action !== place.action) return;
    const rules = profile(agent)?.needs || [];
    if (activityRestriction(rules, place, activePeriods(rt.behavior.weather))) return;
    const scope = scopeAt(now);
    if (home) return paths.finishHome(scope, agent, place);
    paths?.learn(scope, agent, place);
    const updated = conditions.recover(scope, agent.actorId, rules, rt.behavior.weather, action.id, place, name(agent));
    if (updated) readings.set(agent.actorId, updated);
    social.visit(scope, agent, place, action.id);
    paths?.visit(scope, agent, place);
    industry.visit(scope, agent, place, action.id);
  }

  function meeting(enc, now) {
    const a = rt.agents.get(enc.a), b = rt.agents.get(enc.b);
    const place = rt.behavior.anchors.get(enc.location?.key) || enc.location;
    if (!present(a, place) || !present(b, place)) return false;
    const passing = !enc.resultCode || enc.resultCode === 'silent_pass';
    return social.meet(scopeAt(now), a, b, place, 'encounter:' + enc.id, { passing }) && !passing;
  }
  function work(agent, action, now) {
    const place = rt.locations.find(p => p.key === action.target);
    if (!present(agent, place) || action.phase !== 'completed' || place.kind === 'home'
      || !place.businessKind || place.businessKind === 'none') return 'absent';
    const scope = scopeAt(now);
    const result = industry.work(scope, agent, action);
    // 同班的师徒也要在同一地点、近距离交谈才算递信。
    paths?.invites?.afterShift(scope, agent, place, social, action.id);
    return result;
  }
  // 路过时只表露熟悉程度。发生过的家事、传闻和具体帮法留给单独交谈。
  function greeting(agent, now) {
    const recall = memory?.recall(scopeAt(now), agent.actorId);
    if (!recall) return;
    if (recall.bonus < 0) return '嗯……你好。';
    const voice = rt.behavior.playerMemory.voice;
    if (voice === 'quiet') return '你来啦。';
    if (voice === 'formal') return '又见面了，近来可好？';
    if (recall.heard) return '听说过你呢！';
    if (recall.attitude === '老朋友') return '老朋友，来坐坐？';
    if (recall.attitude === '熟客') return '又来逛逛啦？';
    return recall.bonus > 0 ? '见到你真开心！' : '又见面啦！';
  }
  function resident(agent, now) {
    const scope = scopeAt(now);
    const recall = memory?.recall(scope, agent.actorId);
    return { ...paths?.resident(agent, scope),
      memory: recall && { attitude: recall.attitude, at: recall.at, text: recall.text, greeting: recall.greeting, heard: recall.heard },
      conditions: conditionView(readings.get(agent.actorId), rt.behavior),
      ties: social.ties(scope, agent), pocket: industry.pocket(scope, agent) };
  }
  function view(now) {
    const scope = scopeAt(now);
    return { privateLife: !!rt.behavior.playerMemory?.privateLife, invitations: paths?.invites?.view(scope), records: recentLife(db, scope), milestones: paths?.view(scope), industry: industry.view(scope) };
  }
  function help(place, now) { return industry.help(scopeAt(now), place); }
  function invitation(agent, place, now) { return paths?.invitation(scopeAt(now), agent, place); }
  function assist(agent, place, outing, now) {
    if (['family','practice'].includes(outing.help?.kind)) return paths?.help(scopeAt(now), agent, place, outing);
    if (outing.lesson) return paths?.guide(scopeAt(now), agent, place, outing);
    if (outing.companion) return social.introduce(scopeAt(now), agent, place, outing);
    return industry.assist(scopeAt(now), agent, place, outing);
  }
  function homePlan(agent, now, needsNow, seats) {
    return paths?.homePlan(scopeAt(now), agent, needsNow, readings.get(agent.actorId), seats);
  }
  function meal(action, actorId, now) {
    if (paths) recordLife(db, scopeAt(now), { source: 'meal:' + action.id, kind: 'meal', actorId, venueKey: action.target });
  }
  function agree(id, choice, now) {
    tick(now);
    return paths?.invites?.choose(scopeAt(now), id, choice);
  }
  const meet = (agent, place, playerId, now) => paths?.invites?.meet(scopeAt(now),agent,place,playerId);
  return { agree, meet, tick, motives, finish, meeting, work, greeting, resident, view, help, assist, invitation, meal,
    confirmedVisit, workedHereToday: paths?.workedHereToday,
    canChat: (a, b, now) => social.canChat(scopeAt(now), a, b),
    closed: key => paths?.trade?.state(key) === 'closed',
    familiarPlace(agent, now) {
      const past = memory?.recall(scopeAt(now), agent.actorId);
      return past?.bonus > 0 && !past.heard ? past.placeKey : null;
    },
    rememberOuting: (agent, place, plan, extra, now) => memory?.outing(scopeAt(now), agent, place, plan, extra, paths.member(agent)),
    memories: actorId => memory?.memories(scopeAt(Date.now()), actorId) || [],
    history: actorId => paths?.history(scopeAt(Date.now()), actorId) || [],
    homePlan, homePlace: paths?.homePlace, routine: paths?.routine, station: paths?.station, budget: paths?.budget, careerTitle: agent => paths?.motives(agent)?.title };
}
