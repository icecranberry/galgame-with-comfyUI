import { localRoutine } from './townBehaviorRules.js';
import { canFit } from './townBehaviorPlan.js';
import { PATH_SKILLS, PROMOTIONS } from './townLifePathRules.js';
import { shiftWage } from './townBusinessService.js';
import { createLifeInvitations } from './townLifeInvitations.js';
import { createFamilyLife } from './townFamilyLife.js';
import { createTradePaths } from './townTradePaths.js';
import { reviewWishes, wishView, pursue } from './townWishes.js';
import { scopeArgs, recordLife, MILESTONE_KINDS } from './townLifeLedger.js';
import { reviewTrading, spending } from './townLivelihood.js';
import { createHouseholdLife, meetingDays, reviewHouseholds } from './townHouseholds.js';

const DAY = 86400000;
const title = (job, rank) => job?.[['entry','skilled','master'][rank]] || '';
const practice = { service: '练习待客', craft: '切磋手艺', gardening: '练习园艺', reading: '研读典籍', social: '练习应对' };
const talent = { practice: 'craft', style: 'craft', tend: 'gardening', gather: 'social', listen: 'social', relax: 'reading' };
const proficiency = (m, job) => m.skills.get(job?.skill) || 0;

function startJob(state, job, day) {
  Object.assign(state, { jobKey: job?.key || '', kind: job?.kind || '', rank: 0, days: 0,
    sinceDay: day, lastShift: -1, streak: 0, trend: 'steady', reason: '' });
}

// 手写日程中只改当班地点。空档可以补班，睡眠、约会和原本的其他安排优先。
function effectiveRoutine(m, job) {
  const saved = m.base.adjustedSchedule ? m.base.routine : m.agent.routine;
  const slots = localRoutine(m.base, job?.key || m.base.workplaceKey);
  if (!saved?.length) return slots;
  if (!job || job.key === m.base.workplaceKey) return saved;
  let working = false;
  const adjusted = saved.map(slot => {
    if (!slot || slot.actionType === 'rest' || slot.sleeping || /睡觉|入睡|就寝|安睡|入梦/.test(slot.activity || '')) return slot;
    if (slot.actionType !== 'work_shift' && (!m.base.workplaceKey || slot.locationKey !== m.base.workplaceKey && !m.oldBranchKeys.has(slot.locationKey))) return slot;
    working = true;
    return { ...slot, locationKey: job.key, activity: '当班', actionType: 'work_shift' };
  });
  if (!working) adjusted.push(...slots.filter(s => s.actionType === 'work_shift'));
  return adjusted;
}

function canEnter(m, job, staff) {
  if (job.access === 'fixed' || staff.length >= job.seats) return false;
  if (job.access === 'group') return !!job.group && m.base.group === job.group;
  if (job.access === 'mentor') return staff.some(t => t.state.rank >= 1 &&
    [t.ties.get(m.id), m.ties.get(t.id)].every(r => r?.trust >= 5 && r.conflict < 12 && !r.jealousy));
  return true;
}

function fits(m, job, places) {
  if (m.agent.kind !== 'npc') return true;
  const routine = effectiveRoutine(m, job);
  return m.base.needs.every(r => canFit({ workplace: job.key, traits: JSON.stringify(m.agent.traits) }, routine, r, places));
}

function chooseWork({ db, scope, day, memory, members, paths, places, trades, opportunity, canExpandTeam, canPayNewcomer }) {
  const staff = job => [...members.values()].filter(m => m.job === job);
  const essential = m => m.job && ['supplier', 'workshop', 'board'].includes(m.job.kind)
    && staff(m.job).length === 1 && !m.seekingPay;
  // 名额先给已有实际专长的居民。职业转换不占用或转授原店主的服务、交易与奇遇权限。
  const ordered = [...members.values()].sort((a, b) =>
    Math.max(0, ...b.skills.values()) - Math.max(0, ...a.skills.values()) || a.id.localeCompare(b.id));
  for (const m of ordered) {
    const { base, state, job, agent } = m;
    if (agent.presence === 'off_town' || state.reviewDay > day || job?.access === 'fixed'
      || (!job && (base.workplaceKey || state.jobKey)) || (job && state.days < 3)) continue;
    if (essential(m)) continue;
    const business = trades?.get(job?.key);
    const struggling = m.seekingPay || state.mode === 'lean' || business?.status === 'closed' || business?.status === 'strained';
    if (!struggling && ((state.wish?.kind === 'mastery' && state.rank < 2) || state.wish?.kind === 'trade')) continue;
    // 末家零售点没有潜在接手人时，正常经营的主理人不会仅因爱好让整条销路断掉。
    if (business && !struggling && staff(job).length === 1 && !['supplier','workshop'].includes(job.kind)
      && !paths.careers.some(c => c !== job && trades.has(c.key) && !['supplier','workshop'].includes(c.kind)
        && trades.get(c.key).status !== 'closed' && staff(c).length)) continue;
    const choices = paths.careers.filter(c => {
      const shop = trades?.get(c.key);
      const team = staff(c);
      if (c === job || shop?.status === 'closed' || (shop?.owner && !team.length) || !canEnter(m, c, team)) return false;
      if ((m.seekingPay || c.kind === 'board') && !canPayNewcomer(c)) return false;
      return !team.length || canExpandTeam(c, shop, team);
    });
    const matches = c => talent[base.favorite] === c.skill || base.favorite === places.find(p => p.key === c.key)?.action;
    const score = c => proficiency(m,c) + (matches(c) ? 6 : 0) - staff(c).length * 2 + (opportunity?.get(c.key) || 0);
    const best = choices.filter(c => m.seekingPay || m.freshStart || !job || (struggling && !staff(c).length) ||
      (c.skill !== job.skill && (matches(c) || proficiency(m,c) > proficiency(m,job) + 6)))
      .sort((a,b) => score(b) - score(a) || a.key.localeCompare(b.key)).find(c => fits(m, c, places));
    if (!best) continue;
    const needed = !job ? 6 : struggling ? 9 : Math.max(15, proficiency(m,job) + 6);
    if (proficiency(m,best) < needed || state.reviewDay === day) {
      if ((!job || struggling || matches(best)) && (proficiency(m,best) < needed || !job)) m.aim = best;
      continue;
    }
    if (!recordLife(db, scope, { source: 'hire:' + m.id + ':' + day, kind: 'career', actorId: m.id, venueKey: best.key,
      text: m.name + (m.seekingPay ? '接连两班没领到工钱，' : '') + (job ? '离开' + job.name + '，' : '')
        + '凭' + PATH_SKILLS[best.skill] + '本领到' + best.name + '做起了' + best.entry + '。' })) continue;
    const arrival = { id: 'hire:' + m.id + ':' + day, actorId: m.id,
      outcome: '后来我去了' + best.name + '，现在是' + best.entry + '了。' };
    const farewell = m.freshStart && job && memory?.fulfil(scope, { ...arrival, venueKey: job.key,
      actions: ['parting'], since: Math.max(state.sinceDay, day - 3) });
    if (!farewell) memory?.fulfil(scope, { ...arrival, venueKey: best.key, actions: ['rehearse','practice'],
      since: Math.max(state.sinceDay, day - 30) });
    m.job = best;
    startJob(state, best, day);
  }
  // 继任可以利用原岗位空出的工位，但不能挖走别处唯一的供给者或越过固定职业。
  return {
    mayMove(m, job) {
      if (m.state.reviewDay > day || m.job?.access === 'fixed' || (!m.job && (m.base.workplaceKey || m.state.jobKey))) return false;
      if (m.job && (m.state.days < 3 || essential(m))) return false;
      if (m.seekingPay && !canPayNewcomer(job)) return false;
      // 接班不能让正常营业的另一家店无故歇业。本人主动转行仍按上面的专长和意愿判断。
      if (m.job && !m.seekingPay && staff(m.job).length === 1 && trades?.get(m.job.key)?.status !== 'closed') return false;
      return fits(m, job, places);
    },
    hire(m, job) { m.job = job; m.aim = null; startJob(m.state, job, day); },
  };
}

export function createLifePaths({ db, rt, goals, social, needs, relationships, economyConfig, business, price, name, present, localTime, memory }) {
  const paths = rt.behavior.lifePaths;
  const jobs = new Map(paths.careers.map(c => [c.key, c]));
  const originals = new Map([...rt.behavior.residents].map(([key, p]) => [key, { ...p }]));
  const dayOf = now => Math.floor(Date.parse(localTime(now).date + 'T00:00:00Z') / DAY);
  let members = new Map(), lastReview = null;
  const member = agent => members.get(agent?.actorId);
  const list = db.prepare('SELECT actor_id, progress_json FROM town_life_paths WHERE world_id=? AND world_epoch=? AND map_id=?');
  const write = db.prepare(`INSERT INTO town_life_paths(world_id,world_epoch,map_id,actor_id,progress_json)
    VALUES (?,?,?,?,?) ON CONFLICT(world_id,world_epoch,map_id,actor_id) DO UPDATE SET progress_json=excluded.progress_json
    WHERE town_life_paths.progress_json<>excluded.progress_json`);
  const recent = db.prepare(`SELECT source,actor_id,peer_id,kind,venue_key,occurred_at FROM town_life_records
    WHERE world_id=? AND world_epoch=? AND map_id=? AND occurred_at BETWEEN ? AND ?
    AND kind IN ('share','teach','repair','contest','quiet','wage','unpaid','shortage','sale','delivery','meal',
      'home_upgrade','chore','together','family_talk','family_counsel','family_relief','moving_help','welcome','referral','parting','pursuit','support','rally','apprentice','lesson')
    ORDER BY occurred_at`);
  // 收起或删除的奇遇不再从地图链接。生活事实与个人记忆照常保留。
  const milestones = db.prepare(`SELECT r.source,r.actor_id AS actorId,r.peer_id AS peerId,r.venue_key AS venueKey,
      r.kind,r.text,r.occurred_at AS at,'life:' || i.id AS eventId
    FROM town_life_records r LEFT JOIN town_life_invitations i
      ON r.kind='invitation' AND i.id=CAST(substr(r.source,length('invitation:')+1) AS INTEGER)
      AND i.world_id=r.world_id AND i.world_epoch=r.world_epoch AND i.map_id=r.map_id
      AND i.status='completed' AND i.hidden=0
    WHERE r.world_id=? AND r.world_epoch=? AND r.map_id=? AND r.kind IN ${MILESTONE_KINDS}
    ORDER BY r.occurred_at DESC,r.rowid DESC LIMIT 24`);
  const personal = db.prepare(`SELECT source AS seq,kind,text,occurred_at AS occurredAt
    FROM town_life_records WHERE world_id=? AND world_epoch=? AND map_id=? AND (actor_id=? OR peer_id=?)
    AND kind IN ${MILESTONE_KINDS} ORDER BY occurred_at DESC,rowid DESC LIMIT 100`);
  const balance = db.prepare('SELECT balance-reserved AS money FROM economy_accounts WHERE world_id=? AND owner_key=?');
  const skills = db.prepare("SELECT key,level FROM town_resident_skills WHERE world_id=? AND actor_id=? AND kind='skill'");
  const onJobSkill = db.prepare("SELECT level FROM town_resident_skills WHERE world_id=? AND actor_id=? AND key=? AND kind='skill'");
  const getSkills = (worldId, id) => new Map(skills.all(worldId, id).map(s => [s.key, s.level]));
  const save = (scope, id, state) => write.run(...scopeArgs(scope), id, JSON.stringify(state));

  const chapters = rt.behavior.schema >= 4;
  const family = chapters && createFamilyLife({ db, rt, memory, needs, relationships, economyConfig, dayOf, save, price }) || null;
  const trade = chapters && createTradePaths({ db, rt, memory, business, economyConfig, dayOf }) || null;
  const invites = rt.behavior.schema >= 5 ? createLifeInvitations({ db, rt, memory, goals, relationships, needs, dayOf, trade,
    roster: () => members, present, fits: (m, job) => fits(m, job, rt.behavior.places) }) : null;
  const homes = createHouseholdLife({ db, rt, memory, needs, relationships, present, dayOf, member, family });

  function load(scope, day) {
    const saved = new Map(list.all(...scopeArgs(scope)).map(row => [row.actor_id, JSON.parse(row.progress_json)]));
    const result = new Map();
    for (const agent of rt.agents.values()) {
      const id = agent.actorId;
      let base = originals.get(agent.agentKey);
      if (!id || !base) continue;
      const prev = saved.get(id);
      // 扩大住宅识别范围会改变自动分配顺序。原住处仍可用时不应因此解除旧镇的同住关系。
      if (chapters && prev?.peer && !base.assignedHome && prev.baseHome !== base.homeId) {
        const home = rt.behavior.homes.find(h => h.id === prev.baseHome);
        if (home) base = { ...base, homeId: home.id, homeName: home.name };
      }
      const state = prev || { baseHome: base.homeId, peer: '', homeKey: '', movedDay: -100, lastTension: -1, tension: 0,
        reviewDay: day, mode: 'steady' };
      // 修改原岗位或撤去营业用途时，新的明确设置优先，不能把上一行的工资带到新店。
      if (base.workplaceKey !== state.baseJob || (state.jobKey && paths.declaredKinds.get(state.jobKey) !== state.kind)
        || (!state.jobKey && jobs.has(base.workplaceKey))) {
        state.baseJob = base.workplaceKey;
        startJob(state, jobs.get(base.workplaceKey), day);
      }
      const job = jobs.get(state.jobKey);
      const original = jobs.get(base.workplaceKey);
      const oldBranchKeys = new Set(chapters ? [] : paths.careers.filter(c => c.kind === original?.kind).map(c => c.key));
      result.set(id, { id, name: name(agent), agent, profile: rt.behavior.residents.get(agent.agentKey), base, job, oldBranchKeys, state,
        skills: getSkills(scope.worldId, id), ties: social.outgoing(scope, id) });
    }
    return result;
  }

  function project(next) {
    members = next;
    for (const job of paths.careers) {
      const staff = [...members.values()].filter(m => m.job === job).sort((a,b) =>
        a.state.sinceDay - b.state.sinceDay || a.id.localeCompare(b.id));
      staff.forEach((m, i) => { m.seat = i % job.seats; });
    }
    for (const m of members.values()) {
      const { base, state, job, profile } = m;
      const peer = members.get(state.peer);
      const home = paths.residences.find(h => h.key === state.homeKey);
      if (home && peer?.state.peer === m.id && peer.state.homeKey === state.homeKey) m.peer = peer;
      m.budget = spending(paths.livelihood, state.mode);
      trade?.adjust(m.budget, state.mode);
      if (family && state.family) {
        m.budget.savings = state.family.saved;
        if (m.budget.savings || state.family.strain) m.budget.atHome = true;
      }
      if (state.wish?.memory?.success === false && ['trade', 'mastery'].includes(state.wish.memory.kind)) m.budget.atHome = true;
      m.routine = effectiveRoutine(m, job);
      Object.assign(profile, { homeId: m.peer ? home.id : base.homeId, homeName: m.peer ? home.name : base.homeName,
        workplaceKey: job?.key || base.workplaceKey, routine: m.routine });
    }
  }

  function review(scope) {
    const now = scope.nowUtcMs, day = dayOf(now);
    if (lastReview && lastReview.day === day && now >= lastReview.at && now - lastReview.at < 3600000) return;
    const next = db.transaction(() => {
      const people = load(scope, day);
      const trades = trade?.prepare(scope, day);
      const records = recent.all(...scopeArgs(scope), now - 30 * DAY, now);
      const calendar = new Map();
      const since = Math.min(day, ...[...people.values()].map(m => m.state.reviewDay), ...[...(trades?.values() || [])].map(t => t.reviewDay));
      if (since < day) for (const row of records) {
        const date = dayOf(row.occurred_at);
        if (date < since || date >= day) continue;
        if (!calendar.has(date)) calendar.set(date, []);
        calendar.get(date).push(row);
      }
      trade?.closeDay(scope, trades, calendar);
      for (const m of people.values()) {
        if (!m.job) continue;
        // 公告站不参与商铺关张评估。只有最近两个实际当班日都欠薪，才让守站人另谋出路。
        // 当天的出勤明天才结算。重读原流水，离线、重载和上个岗位的欠薪都不额外算天数。
        if (trades && m.job.kind === 'board') {
          const payroll = records.filter(r => r.actor_id === m.id && r.venue_key === m.job.key
            && (r.kind === 'wage' || r.kind === 'unpaid') && dayOf(r.occurred_at) >= m.state.sinceDay
            && dayOf(r.occurred_at) < day).slice(-2);
          m.seekingPay = payroll.length === 2 && payroll.every(r => r.kind === 'unpaid')
            && dayOf(payroll[0].occurred_at) !== dayOf(payroll[1].occurred_at);
        }
        if (day <= m.state.reviewDay) continue;
        reviewTrading({ db, scope, calendar, actorId: m.id, job: m.job, state: m.state, name: m.name,
          available: balance.get(scope.worldId, 'venue:' + scope.mapId + ':' + m.job.key)?.money ?? economyConfig.venueSeed,
          cash: balance.get(scope.worldId, 'actor:' + m.id)?.money ?? economyConfig.actorSeed,
          shop: trades?.get(m.job.key), config: economyConfig, rule: paths.livelihood });
      }
      const context = { db, scope, day, memory, members: people, paths, calendar, trades };
      const leads = invites ? records.filter(r => r.occurred_at >= now - 3 * DAY && (r.kind === 'parting' || r.kind === 'referral')) : [];
      for (const lead of leads) {
        const m = people.get(lead.actor_id);
        if (lead.kind === 'parting' && m?.job?.key === lead.venue_key && trades.get(lead.venue_key)?.status === 'closed') m.freshStart = true;
      }
      const hiring = chooseWork({ ...context, places: rt.behavior.places, opportunity: trade?.opportunities(trades),
        canPayNewcomer(job) {
          if (!trades) return true;
          const cash = balance.get(scope.worldId, 'venue:' + scope.mapId + ':' + job.key)?.money ?? economyConfig.venueSeed;
          return cash >= 2 * economyConfig.wagePerShift;
        },
        // 多一个落脚点不等于养得起第二份全职工钱。只约束自主扩招，不挤走已有员工或阻止接班。
        canExpandTeam(job, shop, team) {
          if (!trades) return true;
          // 公告站的每日委托对应一班。仍可教人或接收指定班次，不会自动再招一班人分同一笔收入。
          if (job.kind === 'board' || !shop || shop.status === 'strained' || !(shop.net >= economyConfig.wagePerShift)) return false;
          const daily = team.reduce((n, m) => n + shiftWage(economyConfig, m.state.rank), economyConfig.wagePerShift);
          const available = balance.get(scope.worldId, 'venue:' + scope.mapId + ':' + job.key)?.money ?? 0;
          return available >= 2 * daily;
        },
      });
      trade?.review(context, hiring);
      for (const lead of leads) {
        if (lead.kind === 'referral') invites.recallLetter(scope, people, lead);
      }
      family?.review(context);
      reviewHouseholds({ ...context, meetings: meetingDays(records, dayOf) });
      if (chapters) {
        for (const m of people.values()) family.prepare(scope, m);
        reviewWishes(context, rt.behavior);
      }
      for (const m of people.values()) {
        m.state.reviewDay = Math.max(day, m.state.reviewDay);
        save(scope, m.id, m.state);
      }
      return { people, trades };
    }).immediate();
    // 外层事务成功后才更改运行时的日程和住址。
    trade?.project(next.trades);
    project(next.people);
    lastReview = { day, at: now };
  }

  // 与班次、工资、库存共用调用方的事务。每个实际当班日只增加一天资历。
  function shift(scope, agent, venueKey) {
    const m = member(agent);
    if (!m?.job || m.job.key !== venueKey) return null;
    const { job, id } = m;
    const day = dayOf(scope.nowUtcMs);
    const state = { ...m.state };
    if (day < state.reviewDay || day < state.lastShift) return { rank: state.rank };
    goals.trainTrade({ ...scope, actorId: id, key: job.skill });
    const trained = getSkills(scope.worldId, id);
    if (state.lastShift !== day) {
      state.days++;
      state.lastShift = day;
    }
    const step = PROMOTIONS[state.rank];
    if (step && state.days >= step.days && trained.get(job.skill) >= step.skill
      && recordLife(db, scope, { source: 'rank:' + id + ':' + state.sinceDay + ':' + state.rank + ':' + job.key,
        kind: 'career', actorId: id, venueKey, text: m.name + '在' + job.name + '做了' + state.days + '天，升为'
          + job[step.title] + '。每班应得' + shiftWage(economyConfig, state.rank + 1) + '金币。' })) {
      state.rank++;
      memory?.fulfil(scope, { id: 'rank:' + id + ':' + state.sinceDay + ':' + state.rank + ':' + job.key,
        actorId: id, venueKey: job.key, actions: ['practice','rehearse'], since: state.sinceDay,
        outcome: '我在' + job.name + '升为' + job[step.title] + '了！' });
    }
    if (state.rank === PROMOTIONS.length && state.wish?.kind === 'mastery' && !state.wish.expert && state.wish.venueKey === venueKey) {
      state.wish = { ...state.wish, promotion: state.wish.promotion ?? day };
    }
    save(scope, id, state);
    return { rank: state.rank,
      income(amount) {
        if (!family || !m.peer) return;
        family.deposit(scope, m, state, amount);
        save(scope, id, state);
      },
      commit() {
        m.state = state;
        m.skills = trained;
        if (state.family) {
          m.budget.savings = state.family.saved;
          if (m.budget.savings) m.budget.atHome = true;
        }
      } };
  }

  function learn(scope, agent, place) {
    const m = member(agent);
    if (!m?.aim || m.aim.key !== place.key || !present(agent, place)) return;
    const day = dayOf(scope.nowUtcMs);
    if (day < m.state.reviewDay) return;
    db.transaction(() => {
      if (!recordLife(db, scope, { source: 'studyTrade:' + m.id + ':' + day, kind: 'apprentice', actorId: m.id,
        venueKey: place.key, text: m.name + '在' + place.name + '观摩' + m.aim.entry + '的日常，学了些' + PATH_SKILLS[m.aim.skill] + '本领。' })) return;
      goals.trainTrade({ ...scope, actorId: m.id, key: m.aim.skill });
    }).immediate();
    m.skills = getSkills(scope.worldId, m.id);
  }

  function guide(scope, agent, place, outing) {
    const m = member(agent);
    const day = dayOf(scope.nowUtcMs);
    // 玩家陪同的额外练习只认双方已经到场的奇遇。可与独自观摩叠加，仍受原技能日上限约束。
    if (!m?.aim || !present(agent, place) || m.aim.key !== place.key || m.aim.entry !== outing.lesson
      || day < m.state.reviewDay) return '';
    const text = '你陪' + m.name + '在' + place.name + '看了看' + m.aim.entry + '的工作，又一起练了一遍。';
    if (!recordLife(db, scope, { kind: 'lesson', source: 'guided:' + m.id + ':' + day, actorId: m.id,
      venueKey: place.key, text })) return '';
    goals.trainTrade({ ...scope, actorId: m.id, key: m.aim.skill });
    return text;
  }

  const given = db.prepare('SELECT 1 FROM town_life_records WHERE world_id=? AND world_epoch=? AND map_id=? AND source=?');
  // 供原邀请奇遇取用。只在真实公共地点见面才有额外帮助，不弹出任务面板，也不替居民许诺升职或和解。
  function invitation(scope, agent, place) {
    const m = member(agent);
    if (!chapters || !m || trade.state(place.key) === 'closed') return;
    const day = dayOf(scope.nowUtcMs);
    if (day < m.state.reviewDay || m.base.groupInfo?.avoid === place.action) return;
    if (m.peer && !rt.behavior.playerMemory?.privateLife && m.state.family?.strain >= 2 && place.seats >= 2 && ['relax','gather','listen'].includes(place.action)) {
      const key = 'familyTalk:' + day + ':' + [m.id, m.peer.id].sort()[0];
      if (!given.get(...scopeArgs(scope), key)) return { kind: 'family', item: m.state.movedDay + ':' + m.peer.id,
        title: '聊聊和' + m.peer.name + '的家务分工' };
    }
    if (m.state.wish?.kind === 'mastery' && m.state.rank < PROMOTIONS.length && m.job?.key === place.key && !given.get(...scopeArgs(scope), 'guided:' + m.id + ':' + day)) {
      return { kind: 'practice', item: m.job.skill, title: '一起' + practice[m.job.skill] };
    }
  }

  function help(scope, agent, place, outing) {
    const m = member(agent);
    if (!m || !present(agent, place)) return '';
    const offer = invitation(scope, agent, place);
    if (!offer || offer.kind !== outing.help.kind || offer.item !== outing.help.item) return '近况有了变化，你们一起坐了坐。';
    const day = dayOf(scope.nowUtcMs);
    if (offer.kind === 'family') {
      const text = '你陪' + m.name + '理了理家里的事。商量好分工，回去还要一起做才行。';
      return recordLife(db, scope, { source: 'familyTalk:' + day + ':' + [m.id, m.peer.id].sort()[0], kind: 'family_talk',
        actorId: m.id, peerId: m.peer.id, venueKey: place.key, text }) ? text : '';
    }
    const text = '你陪' + m.name + '在' + place.name + practice[m.job.skill] + '，聊起「' + m.state.wish.name + '」这个心愿。';
    if (!recordLife(db, scope, { source: 'guided:' + m.id + ':' + day, kind: 'lesson', actorId: m.id, venueKey: place.key, text })) return '';
    goals.trainTrade({ ...scope, actorId: m.id, key: m.job.skill });
    return text;
  }

  function visit(scope, agent, place, outing) {
    const m = member(agent);
    if (!chapters || !m || !present(agent, place)) return '';
    if (!outing) pursue(db, scope, m, place, dayOf(scope.nowUtcMs));
    return trade.visit(scope, m, place, outing);
  }

  function resident(agent, scope) {
    const m = member(agent);
    if (!m) return {};
    const { job, state, aim, budget } = m;
    const step = PROMOTIONS[state.rank];
    // 陪练和传艺可以在两次日程更新之间发生。愿望、职业和状态页都按已获得的整级显示。
    const level = job ? Math.floor(onJobSkill.get(scope.worldId, m.id, job.skill)?.level ?? 0) : 0;
    const career = job ? { title: title(job, state.rank), rank: state.rank, workplace: job.name, venueKey: job.key,
      skill: PATH_SKILLS[job.skill], level, days: state.days,
      wage: shiftWage(economyConfig, state.rank), next: step ? { title: job[step.title], days: step.days, skill: step.skill } : null } : null;
    const letter = invites?.letterFor(m, scope.nowUtcMs);
    return { career, introduction: letter?.name, aim: aim ? { title: aim.entry, workplace: aim.name, skill: PATH_SKILLS[aim.skill] } : null,
      wish: chapters ? wishView(m, level) : undefined, business: job && trade?.detail(job.key),
      household: homes.view(m, scope), lifestyle: { mode: state.mode, market: trade?.view()?.mood, label: budget.label, meals: budget.meals,
        reason: state.streak >= 2 ? state.reason : '', intervalHours: budget.delay / 3600000 } };
  }
  function motives(agent, now) {
    const m = member(agent);
    if (!m) return;
    return { letter: invites?.letterFor(m, now), wish: chapters && m.state.wish, budget: m.budget, aim: m.aim, title: title(m.job, m.state.rank) };
  }
  function view(scope) {
    const names = new Map([...members.values()].map(m => [m.id, m.agent.agentKey]));
    return milestones.all(...scopeArgs(scope)).map(row => ({ ...row,
      agentKey: names.get(row.actorId) || names.get(row.peerId) || '' }));
  }
  function station(actorId, target) {
    const m = members.get(actorId);
    return { mapId: rt.mapId, seat: m?.job?.key === target ? m.seat : 0 };
  }
  function history(scope, actorId) {
    return members.has(actorId) ? personal.all(...scopeArgs(scope), actorId, actorId) : [];
  }
  function workedHereToday(agent, target, now) {
    const m = member(agent);
    return !!(m?.job && m.job.key === target && m.state.lastShift === dayOf(now));
  }
  return { review, shift, learn, guide, visit, member, workedHereToday, invites, trade, invitation, help, familyOrder: (scope, agent) => family?.order(scope, member(agent)), station, resident, history, view, motives, homePlace: homes.homePlace,
    homePlan: homes.plan, finishHome: homes.finish, budget: agent => member(agent)?.budget,
    routine: agent => member(agent)?.routine };
}
