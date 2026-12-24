import { config } from '../../config.js';
import { townError } from './townEventService.js';
import { meetingFact } from './townMemoryFacts.js';
import { recordLife, scopeArgs } from './townLifeLedger.js';
import { activePeriods } from './townBehaviorRules.js';
import { activityRestriction } from './townWorldRules.js';
import { invitationScene, invitationHeadline, invitationReply } from './townInvitationScenes.js';
import { activeInvitations, endInvitation, findInvitation, invitationDto, invitationRef, publishInvitation } from './townInvitationStore.js';

const HOUR = 3600000;
const priority = { farewell: 5, family: 4, moving: 3, reunion: 2, apprentice: 2, opening: 1 };
const active = m => m && m.agent.presence !== 'off_town';
const ready = (m, day) => m && day >= m.state.reviewDay;
const compatible = (a, b) => [a.ties.get(b.id), b.ties.get(a.id)].every(t => !t || (!t.jealousy && (t.conflict ?? 0) < 12));

// 师徒制允许先求引荐，正式入行仍须双方的信任、本领和空位。不会凭空安排师傅。
function teacherFor(m, people, trade, fits, desired) {
  const willing = !m.job && !m.base.workplaceKey && !m.state.jobKey;
  let best, score = -1;
  for (const teacher of people) {
    const job = teacher.job;
    if ((!desired && !active(teacher)) || teacher === m || !job || !teacher.state.rank || job.access === 'fixed'
      || trade.state(job.key) === 'closed' || (desired && desired !== teacher.id)) continue;
    if (job.access === 'group' && (!job.group || m.base.group !== job.group)) continue;
    if (m.job === job) {
      if (m.state.rank >= teacher.state.rank || m.state.rank && m.state.wish?.kind !== 'mastery') continue;
    } else {
      if (m.aim !== job && !(willing && (job.access === 'mentor' || m.base.motive === 'mastery' || m.state.wish?.kind === 'mastery'))) continue;
      if (people.filter(p => p.job === job).length >= job.seats || !fits(m, job)) continue;
    }
    if (!compatible(m, teacher)) continue;
    // 先向同行和有意入行的人请教，再在同样合适的师傅中选熟人。
    const trust = Math.min(20, Math.max(0, m.ties.get(teacher.id)?.trust || 0));
    const affinity = (m.job === job ? 100 : m.aim === job ? 60 : 0) + trust + teacher.state.rank * 5;
    if (affinity > score) { best = teacher; score = affinity; }
  }
  return best;
}

export function createLifeInvitations({ db, rt, memory, roster, trade, fits, goals, relationships, needs, dayOf, present }) {
  const { invitations, anchors, places, lifePaths } = rt.behavior;
  const issued = db.prepare('SELECT 1 FROM town_life_invitations WHERE world_id=? AND world_epoch=? AND map_id=? AND source=?');
  const recent = db.prepare(`SELECT actor_id,peer_id,kind,created_at,status,choice FROM town_life_invitations
    WHERE world_id=? AND world_epoch=? AND map_id=? AND created_at>=? ORDER BY created_at DESC`);
  const npcBusy = db.prepare("SELECT 1 FROM town_npc_events WHERE npc_id=? AND status IN ('open','engaged')");
  const charBusy = db.prepare(`SELECT 1 FROM characters c WHERE c.id=? AND (c.events_disabled=1 OR c.is_sleeping=1
    OR EXISTS (SELECT 1 FROM character_events WHERE character_id=c.id AND status IN ('pending','open','engaged')))`);
  const interacting = db.prepare(`SELECT 1 FROM town_interaction_offers WHERE world_id=? AND world_epoch=?
    AND actor_id=? AND kind IN ('story','service') AND status IN ('offered','generating') AND expires_at>?`);
  const insert = db.prepare(`INSERT INTO town_life_invitations
    (world_id, world_epoch, map_id, source, kind, actor_id, peer_id, status, story_json, created_at, expires_at)
    VALUES(?,?,?,?,?,?,?,'open',?,?,?) ON CONFLICT DO NOTHING`);
  const stamp = db.prepare('SELECT 1 FROM town_life_records WHERE world_id=? AND world_epoch=? AND map_id=? AND source=?');

  function candidate(kind, host, day, peerId, scope, ongoing) {
    if (!invitations[kind]?.enabled || !ready(host, day) || rt.agents.get(host.agent.agentKey) !== host.agent) return;
    const { state, job, peer } = host;
    const shop = trade.shop(job?.key);
    const make = (xs, more) => ({ kind, host, source: JSON.stringify([kind, ...xs]), ...more });
    if (kind === 'reunion') {
      const fact = memory?.nextVisit(scope, host.id, ongoing);
      if (fact) return make([fact.id], { fact });
    } else if (kind === 'moving' || kind === 'family') {
      const f = state.family;
      const home = lifePaths.residences.find(h => h.key === state.homeKey);
      if (!home || !f || !ready(peer, day) || peer.state.peer !== host.id || (peerId && peerId !== peer.id)
        || lifePaths.household.bond === 'private') return;
      const pair = [host.id, peer.id].sort();
      if (kind === 'moving' && f.strain < 2 && !f.level && day >= state.movedDay && (ongoing || day - state.movedDay <= 2)) {
        return make([...pair, home.key, state.movedDay], { peer, home });
      }
      if (kind === 'family' && f.strain >= 2 && (!f.burden || f.burden === host.id)) {
        return make([...pair, home.key, f.dispute ?? state.movedDay], { peer, home });
      }
    } else if (kind === 'apprentice') {
      const teacher = teacherFor(host, [...roster().values()], trade, fits, peerId);
      if (teacher) return make([host.id, teacher.id, teacher.job.key, teacher.state.sinceDay], { peer: teacher, job: teacher.job });
    } else if (shop && !shop.vacant && shop.owner === host.id) {
      if (kind === 'opening' && shop.status !== 'closed' && shop.status !== 'strained'
        && day >= shop.opened && (ongoing || day - shop.opened <= 2)) {
        return make([job.key, host.id, shop.opened], { job, shop });
      }
      if (kind === 'farewell' && shop.status === 'closed' && day >= shop.since && (ongoing || day - shop.since <= 2)) {
        return make([job.key, host.id, shop.since], { job, shop });
      }
    }
  }

  function suitable(c, p, checkTime) {
    if (!p || p.cells.length < 2 || c.host.base.groupInfo?.avoid === p.action) return false;
    const rule = invitations[c.kind];
    if (rule.siteFixed && rule.placeKey !== p.siteKey) return false;
    const atDoor = c.kind === 'farewell' && p.key === c.job.key;
    if (!atDoor && trade.state(p.key) === 'closed') return false;
    return !checkTime || !activityRestriction(c.host.base.needs, p, activePeriods(rt.behavior.weather));
  }
  function siteFor(c) {
    const rule = invitations[c.kind];
    const score = p => (p.siteKey === rule.placeKey ? 160 : 0) + (p.key === c.job?.key ? 100 : 0) + (p.action === rule.action ? 50 : 0)
      + ((c.fact?.place_key || c.recall?.placeKey) === p.key ? 16 : 0)
      + (p.seats >= 2 ? 12 : 0) + (p.action === c.host.base.favorite ? 8 : 0)
      - (c.home ? Math.max(Math.abs(p.x-c.home.x), Math.abs(p.y-c.home.y)) : 0);
    return places.filter(p => suitable(c,p,true) && !(c.host.agent.unreachable?.get(p.key) > rt.behavior.weather.sampledAt))
      .sort((a,b) => score(b) - score(a) || a.key.localeCompare(b.key))[0];
  }
  function current(row, day, scope) {
    const c = candidate(row.kind, roster().get(row.actor_id), day, row.peer_id, scope, row);
    if (c?.source !== row.source) return;
    const story = JSON.parse(row.story_json);
    const target = story.place, place = anchors.get(target.target);
    if (!suitable(c, place, false) || place.action !== target.action || place.assetKey !== target.assetKey) return;
    return { c, story, place };
  }
  function busy(scope, m) {
    const meta = rt.meta.get(m.agent.agentKey);
    return !meta || m.agent.lifeInvitation?.until > scope.nowUtcMs || m.agent.encounterId || m.agent.sleeping
      || (meta.npcId && npcBusy.get(meta.npcId)) || (meta.characterId && charBusy.get(meta.characterId))
      || interacting.get(scope.worldId, scope.worldEpoch, m.id, scope.nowUtcMs);
  }
  function assemble(row, story) {
    const option = story.options[row.choice === 'A' ? 0 : 1];
    return { ...story.place, label: option.label, eventId: invitationRef(row.id), lifeId: row.id,
      duringShift: row.kind === 'opening' || row.kind === 'apprentice',
      since: row.answered_at, until: row.expires_at };
  }

  function send(scope, day, existing) {
    const now = scope.nowUtcMs;
    if (!rt.player || !config.features.events || config.features.eventFreq <= 0 || existing.length >= 2) return;
    const sample = recent.all(...scopeArgs(scope), now - 2 * 24 * HOUR);
    const today = sample.filter(r => dayOf(r.created_at) === day);
    if (today.length >= 2) return;
    const periods = activePeriods(rt.behavior.weather);
    const held = new Set(existing.flatMap(r => [r.actor_id, r.peer_id]));
    const candidates = [];
    for (const host of roster().values()) {
      if (held.has(host.id) || !active(host) || !ready(host,day) || busy(scope, host)) continue;
      for (const [kind, weight] of Object.entries(priority)) {
        const rule = invitations[kind];
        if (kind === 'apprentice' && letterFor(host, now)) continue;
        if (!rule?.enabled || rule.when !== 'any' && !periods.has(rule.when)) continue;
        // 多间旧店常在同一天首次发薪，保留另一封给不同的故事。求助和告别不受题材限制。
        if (weight < 4 && today.some(r => r.kind === kind)) continue;
        // 没回或明确婉拒后，给同一类日常口信留一天空白。求助、告别不必等。
        if (weight < 4 && sample.some(r => r.kind === kind && (r.status === 'expired' || r.choice === 'C')
          && now - r.created_at < 48 * HOUR)) continue;
        if (weight < 4 && sample.some(r => now - r.created_at < 4 * HOUR || r.actor_id === host.id && now - r.created_at < 24 * HOUR)) continue;
        const c = candidate(kind,host,day,null,scope);
        if (!c || (c.peer && (!active(c.peer) || held.has(c.peer.id)))) continue;
        if (issued.get(...scopeArgs(scope), c.source)) continue;
        if (memory && !c.fact) c.recall = memory.recall(scope, host.id, kind, c.job?.key || c.home?.key);
        const venue = siteFor(c);
        if (!venue) continue;
        const desire = { moving: 'home', apprentice: 'mastery', opening: 'trade' }[kind];
        // 家庭危机和告别优先于日常邀约。熟悉的帮手、亲历的好消息更容易被想起。
        const affinity = c.fact ? 10 : c.recall?.bonus || 0;
        const score = weight * 10 + (weight >= 4 ? 18 : 0) + affinity + (desire && host.state.wish?.kind === desire ? 5 : 0)
          - (sample.some(r => r.kind === kind) ? 3 : 0);
        candidates.push({ c, venue, score });
      }
    }
    const pick = candidates.sort((a,b) => b.score - a.score || a.c.source.localeCompare(b.c.source))[0];
    if (!pick) return;
    const { c, venue } = pick;
    const story = invitationScene(rt, c, venue);
    const result = insert.run(...scopeArgs(scope), c.source, c.kind, c.host.id, c.peer?.id || null,
      JSON.stringify(story), now, now + 18 * HOUR);
    if (!result.changes) return;
    const row = findInvitation(db, result.lastInsertRowid);
    publishInvitation(db, row, true);
    // 地图按发信人显示短笺，完整原话留给当面对话与奇遇，避免长气泡遮住旁人。
  }

  // 运行时每张图各自复核，玩家所在的图才发送。到期、离镇、转行或已复业的旧邀约不追补。
  let lastOffer = null;
  function tick(scope) {
    const day = dayOf(scope.nowUtcMs), now = scope.nowUtcMs;
    const valid = [];
    const appointments = new Set();
    for (const row of activeInvitations(db, scope)) {
      const agreed = row.status === 'agreed';
      const info = current(row,day,scope);
      if (!info || row.expires_at <= now) {
        const next = endInvitation(db, row, !info ? 'cancelled' : agreed ? 'missed' : 'expired',
          !info ? '镇上的情况变了，这回不用赴约了。' : agreed ? '这回没能碰上面，彼此都没有介意。' : '口信没等到回音，大家先忙自己的事去了。', now);
        if (next) publishInvitation(db, next);
        continue;
      }
      if (agreed) {
        appointments.add(row.id);
        const agent = info.c.host.agent;
        if (agent.lifeInvitation?.lifeId !== row.id) agent.lifeInvitation = assemble(row, info.story);
      }
      valid.push(row);
    }
    for (const m of roster().values()) {
      const id = m.agent.lifeInvitation?.lifeId;
      if (id && !appointments.has(id)) m.agent.lifeInvitation = null;
    }
    if (!rt.player || lastOffer != null && now >= lastOffer && now - lastOffer < 15 * 60000 && dayOf(lastOffer) === day) return;
    lastOffer = now;
    send(scope, day, valid);
  }
  function view(scope) {
    return activeInvitations(db, scope).filter(row => row.status === 'open' && row.expires_at > scope.nowUtcMs).map(invitationHeadline);
  }
  function choose(scope, id, choice) {
    if (!rt.player || !config.features.events || !['A','B'].includes(choice)) throw townError('REQUEST_UNAVAILABLE');
    const now = scope.nowUtcMs;
    const result = db.transaction(() => {
      const row = findInvitation(db, id);
      if (!row || row.map_id !== scope.mapId || row.world_id !== scope.worldId || row.world_epoch !== scope.worldEpoch
        || row.expires_at <= now || row.status !== 'open' && !(row.status === 'agreed' && row.choice === choice)) throw townError('REQUEST_EXPIRED');
      const info = current(row,dayOf(now),scope);
      if (!info) throw townError('REQUEST_UNAVAILABLE');
      const { c, story, place } = info;
      const plan = c.host.agent.lifeInvitation;
      if (plan && plan.until > now && plan.lifeId !== id) throw townError('STORY_BUSY');
      if (!active(c.host) || !suitable(c, place, true)) throw townError('ACTIVITY_BLOCKED');
      if (row.status === 'agreed') return { row, story, agent: c.host.agent };
      const changed = db.prepare(`UPDATE town_life_invitations SET status='agreed', choice=?, answered_at=?, expires_at=?
        WHERE id=? AND status='open'`).run(choice, now, now + 12 * HOUR, id);
      if (!changed.changes) throw townError('REQUEST_EXPIRED');
      return { row: findInvitation(db,id), story, agent: c.host.agent, changed: true };
    }).immediate();
    if (result.agent.lifeInvitation?.lifeId !== id) result.agent.lifeInvitation = assemble(result.row, result.story);
    if (result.changed) publishInvitation(db, result.row);
    return { concluded: false, event: invitationDto(db, result.row) };
  }

  // 以下副作用与奇遇终态共用一笔事务。只有发信人与玩家本人已到达才会调用。
  function participate(scope, row, info) {
    const { c, story } = info;
    const { host, peer, job, home, shop } = c;
    const effect = story.options[row.choice === 'A' ? 0 : 1].effect;
    const day = dayOf(scope.nowUtcMs);
    const key = job?.key || home?.key || story.place.target;
    info.action = effect;
    const note = (kind, source = 'help:' + row.id) => recordLife(db,scope,
      { kind, source, actorId: host.id, peerId: peer?.id || null, venueKey: key });
    switch (effect) {
      case 'celebrate':
        needs.applyNeedEffects({ ...scope, actorId: host.id, effects: { social: 12, fun: 8 } });
        return '你们一起庆贺。' + host.name + '把这份欢喜又从头讲了一遍。';
      case 'listen':
        needs.applyNeedEffects({ ...scope, actorId: host.id, effects: { comfort: 12, security: 8 } });
        return '你坐下来听' + host.name + '讲完这一路的难处，对方的心里也踏实了些。';
      case 'settle':
        note('moving_help');
        return '你和' + host.name + '一起备好工具。明天起，两人各自做过家务后，筹建' + rt.behavior.chapters.family.project + '可以少一道工序。';
      case 'welcome':
        note('welcome');
        return '你送上了暖房祝福。接下来三天，两人在家相聚会多恢复社交和舒适。';
      case 'publicize':
        note('publicity');
        note('support','opening:' + row.id);
        return '你帮' + job.name + '传开了消息。接下来两天，街坊问货时会优先想到这里。';
      case 'practice':
      case 'rehearse': {
        const source = 'guided:' + host.id + ':' + day;
        if (stamp.get(...scopeArgs(scope),source)) return '今天已经练过一回了，你们又温习了一遍。';
        note('lesson',source);
        goals.trainTrade({ ...scope, actorId: host.id, key: job.skill });
        return '你陪' + host.name + '练了一遍' + job.entry + '的本领。';
      }
      case 'mediate':
        note('family_counsel');
        return '你帮' + host.name + '拟了份新分工。等明天再看，两个人能不能消消气。';
      case 'relief':
        note('family_relief');
        return '你替' + host.name + '搭了把手。今天就算又是一个人忙活，也不用独自扛着了。';
      case 'introduce':
        note('referral');
        return '你把给' + peer.name + '的引荐信交给' + host.name + '。三天内两人当面交谈，才能用上这封信。';
      case 'rally': {
        const helped = trade.help(scope, job)?.item === String(shop.since)
          && trade.visit(scope,host,job,{ help: { kind: 'reopen', item: String(shop.since) } });
        if (!helped) info.action = 'outing';
        return helped || '街坊已经在设法帮忙了。';
      }
      case 'parting':
        note('parting');
        needs.applyNeedEffects({ ...scope, actorId: host.id, effects: { comfort: 12, security: 8 } });
        return '你陪' + host.name + '向' + job.name + '告别。心里安定了一些，接下来几天也能留心别处学艺的机会了。';
      default: throw townError('INVALID_SELECTION');
    }
  }
  function meet(scope, agent, place, playerId) {
    const id = agent.lifeInvitation?.lifeId;
    let reply;
    const next = db.transaction(() => {
      const row = findInvitation(db, id);
      if (!row || row.status !== 'agreed' || row.actor_id !== agent.actorId || row.map_id !== scope.mapId
        || row.world_id !== scope.worldId || row.world_epoch !== scope.worldEpoch || row.expires_at <= scope.nowUtcMs) return;
      const info = current(row,dayOf(scope.nowUtcMs),scope);
      if (!info || info.place.key !== place.key || !suitable(info.c,place,true)) {
        return endInvitation(db,row,'cancelled','镇上的情况变了，这回不用赴约了。',scope.nowUtcMs);
      }
      const text = participate(scope,row,info);
      reply = invitationReply(rt.behavior, info.action);
      const line = '你和' + info.c.host.name + '在' + place.name + '碰了面。' + text;
      const result = endInvitation(db,row,'completed',line,scope.nowUtcMs);
      if (!result || !recordLife(db,scope,{ source: 'invitation:' + id, kind: 'invitation', actorId: row.actor_id,
        peerId: row.peer_id, venueKey: place.key, text: '「' + info.story.title + '」' + line })) throw townError('REQUEST_EXPIRED');
      relationships.applyMutualEffects({ worldId: scope.worldId, actorIds: [playerId, agent.actorId],
        effects: { trust: 2, affection: 1 }, nowUtcMs: scope.nowUtcMs });
      memory?.remember(scope, meetingFact(info.action, info.story.place, invitationRef(id), row.actor_id,
        info.c.job?.key || info.c.home?.key || place.key, row.peer_id));
      return result;
    }).immediate();
    if (next?.status === 'completed' && next.kind === 'apprentice') {
      const story = JSON.parse(next.story_json);
      if (story.options[next.choice === 'A' ? 0 : 1].effect === 'introduce') {
        const student = roster().get(next.actor_id);
        student.letter = { source: 'help:' + id, mentor: next.peer_id, job: roster().get(next.peer_id).job.key,
          until: scope.nowUtcMs + 72 * HOUR };
      }
    }
    if (next) publishInvitation(db, next);
    return next?.status === 'completed' ? reply : next?.conclusion;
  }

  // 引荐只是一封有时限的信。读档后从事实记录恢复，已经亲手递过的信不再生效。
  function recallLetter(scope, people, row) {
    const student = people.get(row.actor_id);
    if (!student || stamp.get(...scopeArgs(scope), 'letter:' + row.source)) return;
    student.letter = { source: row.source, mentor: row.peer_id, job: row.venue_key, until: row.occurred_at + 72 * HOUR };
  }

  function letterFor(student, now) {
    const letter = student?.letter;
    if (!letter || now == null || now > letter.until || !invitations.apprentice.enabled) return;
    const teacher = roster().get(letter.mentor);
    if (!teacher?.job || teacher.job.key !== letter.job || trade.state(letter.job) === 'closed'
      || !teacher.state.rank || teacher.job.access === 'fixed' || !compatible(student, teacher)
      || (teacher.job.access === 'group' && student.base.group !== teacher.job.group)
      || (student.job === teacher.job && student.state.rank >= teacher.state.rank)) return;
    const place = places.find(p => teacher.agent.targetLocId === p.id);
    const visible = present(teacher.agent, place) && !teacher.agent.encounterId && !teacher.agent.lifeInvitation;
    return { name: teacher.name, target: visible && student.base.groupInfo?.avoid !== place.action ? place.key : '' };
  }

  function afterShift(scope, agent, place, social, actionId) {
    const student = roster().get(agent.actorId);
    if (!student?.letter || student.letter.job !== place.key || !letterFor(student, scope.nowUtcMs)?.target) return;
    const mentor = roster().get(student.letter.mentor);
    if (!agent.encounterId && !agent.lifeInvitation && present(mentor.agent, place)) {
      social.meet(scope, agent, mentor.agent, place, 'afterShift:' + actionId);
    }
  }

  function prepareIntroduction(scope, a, b) {
    const student = [roster().get(a.actorId), roster().get(b.actorId)].find(m =>
      m?.letter && m.letter.mentor === (m.id === a.actorId ? b.actorId : a.actorId));
    if (!student || !letterFor(student, scope.nowUtcMs)) return;
    const { mentor, source, job } = student.letter;
    const request = candidate('apprentice', student, dayOf(scope.nowUtcMs), mentor, scope);
    if (!request || request.job.key !== job) return;
    return () => {
      if (!recordLife(db, scope, { source: 'letter:' + source, kind: 'mentoring', actorId: student.id, peerId: mentor,
        venueKey: job, text: student.name + '把引荐信交给了' + request.peer.name + '，两人聊起' + request.job.entry + '的本领。' })) return;
      relationships.applyMutualEffects({ worldId: scope.worldId, actorIds: [student.id, mentor], effects: { trust: 5 }, nowUtcMs: scope.nowUtcMs });
      goals.trainTrade({ ...scope, actorId: student.id, key: request.job.skill });
      memory?.fulfil(scope, { id: 'letter:' + source, actorId: student.id, peerId: mentor, venueKey: job,
        actions: ['introduce'], source: source.replace(/^help:/, 'life:'),
        outcome: '我把信亲手交给了' + request.peer.name + '，还讨教了' + request.job.entry + '的本领。' });
      student.letter = null;
    };
  }
  return { tick, view, choose, meet, prepareIntroduction, afterShift, recallLetter, letterFor };
}
