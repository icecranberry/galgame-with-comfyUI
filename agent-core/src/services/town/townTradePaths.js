import { recordLife, scopeArgs } from './townLifeLedger.js';
import { spending } from './townLivelihood.js';

const labels = { steady: '照常开张', expanded: '扩张中', strained: '勉力维持', closed: '歇业' };
const income = new Set(['sale', 'meal', 'delivery']);
const marketSector = job => job.kind === 'supplier' ? 'supply' : job.kind === 'workshop' ? 'craft' : 'retail';
const seniority = (a, b) => b.state.days - a.state.days || b.state.rank - a.state.rank || a.id.localeCompare(b.id);
const close = r => r?.trust >= 5 && r.conflict < 12 && !r.jealousy;

// 本图实际任职的经营主理人。继任人仍受入行、原岗、身体条件和工位限制，不获得原店主的对客权限。
function successor(rule, m, job, trade, former) {
  if (rule === 'none' || m.id === trade.owner || m.agent.presence === 'off_town') return false;
  if (job.access === 'fixed' && m.job !== job) return false;
  if (job.access === 'group' && (!job.group || job.group !== m.base.group)) return false;
  if (rule === 'group' && (!trade.group || trade.group !== m.base.group)) return false;
  if (rule === 'family' && !(former ? former.state.peer === m.id && m.state.peer === former.id : trade.family === m.id)) return false;
  if (job.access === 'mentor' || rule === 'mentor') {
    if (former) return former.state.rank >= 1 && close(m.ties.get(former.id)) && close(former.ties.get(m.id));
    return trade.students?.includes(m.id);
  }
  return true;
}

function tradeDay(rule, rows, t, staff, capital, stocked, managed, wage) {
  const paid = rows.some(r => r.kind === 'wage');
  const missed = rows.some(r => r.kind === 'unpaid');
  const shortage = rows.some(r => r.kind === 'shortage');
  const sales = rows.filter(r => income.has(r.kind)).length;
  const support = rows.some(r => ['support', 'rally'].includes(r.kind));
  if (t.status === 'closed') {
    // 同一天重复进店不会反复累计。相约帮忙的奇遇需要双方到场。
    t.backing = Math.min(2, t.backing + (rows.some(r => r.kind === 'rally') ? 2 : Number(support)));
    if (managed && t.backing >= 2) return ['steady', '得到街坊帮忙，重新开张'];
    return;
  }
  if (!paid && !missed && !sales && !shortage) return;
  t.orders = [...t.orders, sales].slice(-5);
  t.quiet = sales ? 0 : paid ? t.quiet + 1 : t.quiet;
  const issue = missed ? '周转不开，没能发薪' : shortage ? '原料接不上'
    : !sales && stocked ? '货物积压' : t.quiet >= 3 ? '几个当班日都没接到生意' : '';
  if (issue) {
    t.bad++;
    t.good = 0;
    if (t.bad >= 3) return ['closed', issue + '，暂时歇业'];
    if (t.bad >= 2) return ['strained', issue + '，缩减进货'];
    return;
  }
  t.bad = 0;
  if (t.loss >= 3 && sales) {
    t.good = 0;
    return ['strained', '连着几天入不敷出，缩减进货'];
  }
  if (sales && t.net >= 0 && capital >= 2 * wage) t.good++;
  else t.good = 0;
  if (t.status === 'strained' && sales && t.net >= 0) return ['steady', '有了进账，恢复平日的进货量'];
  const ready = rule.growth === 'craft' ? staff.some(m => m.state.rank >= 1)
    : rule.growth === 'mutual' ? support || rows.some(r => r.kind === 'home_upgrade' || r.peer_id) : true;
  if (managed && ready && t.good >= (rule.growth === 'demand' ? 3 : 2)) {
    return ['expanded', (rule.growth === 'craft' ? '行里出了熟手' : rule.growth === 'mutual' ? '街坊相互照应' : '销路稳定') + '，接连有进账，扩大备货'];
  }
}

export function createTradePaths({ db, rt, memory, business, economyConfig, dayOf }) {
  const rule = rt.behavior.chapters.town;
  const venues = rt.behavior.venues;
  const byKey = new Map(venues.map(v => [v.key, v]));
  const all = db.prepare('SELECT venue_key,progress_json FROM town_trade_paths WHERE world_id=? AND world_epoch=? AND map_id=?');
  const write = db.prepare(`INSERT INTO town_trade_paths(world_id,world_epoch,map_id,venue_key,progress_json)
    VALUES(?,?,?,?,?) ON CONFLICT(world_id,world_epoch,map_id,venue_key) DO UPDATE SET progress_json=excluded.progress_json
    WHERE town_trade_paths.progress_json<>excluded.progress_json`);
  const funds = db.prepare('SELECT account_id,balance AS total,balance-reserved AS cash FROM economy_accounts WHERE world_id=? AND owner_key=?');
  const stock = db.prepare('SELECT quantity-reserved AS n FROM town_resource_stocks WHERE world_id=? AND owner_key=? AND resource_key=?');
  const backing = db.prepare('SELECT 1 FROM town_life_records WHERE world_id=? AND world_epoch=? AND map_id=? AND source=?');
  let current = new Map(), market;

  function prepare(scope, day) {
    const rows = new Map(all.all(...scopeArgs(scope)).map(r => [r.venue_key, JSON.parse(r.progress_json)]));
    const trades = new Map();
    for (const v of venues) {
      const saved = rows.get(v.key);
      trades.set(v.key, saved?.kind === v.kind ? saved : { kind: v.kind, status: 'steady', owner: '', reviewDay: day,
        since: day, bad: 0, good: 0, backing: 0, quiet: 0, reason: '', orders: [] });
    }
    return trades;
  }

  // 跨日先算清同一笔账，个人收支、职业、店况和心愿都用它。模拟每次开工前先跨日，
  // 离线期间没有新班次，不能把账户变化平摊到没有营业的日子。余额含预留，复业注资和开店补助不算销路。
  function closeDay(scope, trades, calendar) {
    const active = new Set();
    for (const [date, rows] of calendar) for (const r of rows) {
      const t = trades.get(r.venue_key);
      if (!t || date < t.reviewDay || t.status === 'closed') continue;
      if (income.has(r.kind)) t.lastSale = date;
      if (income.has(r.kind) || ['wage', 'unpaid', 'shortage'].includes(r.kind)) active.add(r.venue_key);
    }
    for (const key of active) {
      const t = trades.get(key);
      const total = funds.get(scope.worldId, 'venue:' + scope.mapId + ':' + key)?.total ?? economyConfig.venueSeed;
      t.net = total - (t.closing ?? total);
      t.closing = total;
      t.loss = t.net < 0 ? (t.loss || 0) + 1 : 0;
    }
  }

  // 店款已不足时，复业只允许实际主理人用自己的余钱周转一班。优先保留口粮与家庭储蓄。
  function stake(scope, job, owner, day, account) {
    if (!owner || !account || account.cash >= economyConfig.wagePerShift || owner.agent.kind !== 'npc') return 0;
    const own = funds.get(scope.worldId, 'actor:' + owner.id);
    const keep = spending(rt.behavior.lifePaths.livelihood, owner.state.mode).meals * economyConfig.mealPrice + (owner.state.family?.saved || 0);
    const amount = Math.min((own?.cash || 0) - keep, economyConfig.wagePerShift + 6 - account.cash);
    if (amount <= 0) return 0;
    const key = 'revive:' + scope.mapId + ':' + day + ':' + job.key;
    if (!recordLife(db, scope, { source: key, kind: 'stake', actorId: owner.id, venueKey: job.key })) return 0;
    business.economy.transfer({ worldId: scope.worldId, worldEpoch: scope.worldEpoch, fromAccountId: own.account_id,
      toAccountId: account.account_id, amount, sourceKey: key, idempotencyKey: key, reasonCode: 'LOCAL_REOPEN' });
    return amount;
  }

  function review({ scope, day, paths, members, calendar, trades }, { mayMove, hire }) {
    const before = summarize(trades);
    const team = job => [...members.values()].filter(m => m.job === job).sort(seniority);
    for (const job of paths.careers) {
      const t = trades.get(job.key);
      if (!t || t.reviewDay > day) continue;
      let staff = team(job);
      const former = members.get(t.owner);
      let owner = t.owner ? staff.find(m => m.id === t.owner) : staff[0];
      const venueOwner = 'venue:' + scope.mapId + ':' + job.key;
      const account = funds.get(scope.worldId, venueOwner);
      const closing = account?.total ?? economyConfig.venueSeed;
      t.closing ??= closing;
      const count = stock.get(scope.worldId, venueOwner, job.kind === 'supplier' ? 'town:raw' : 'town:goods')?.n || 0;
      const announce = (status, reason, when) => {
        if (t.status === status) return;
        const reopening = t.status === 'closed';
        const since = t.since;
        const amount = reopening ? stake(scope, job, owner, day, account) : 0;
        if (amount) reason += '，' + owner.name + '拿出' + amount + '金币周转';
        Object.assign(t, { status, reason, since: day, backing: 0 });
        if (reopening && rt.behavior.schema >= 5) Object.assign(t, { opened: day, opening: 'return' });
        if (reopening) Object.assign(t, { good: 0, bad: 0, quiet: 0, loss: 0, net: null, closing: closing + amount });
        const announced = recordLife(db, scope, { source: 'shop:' + when + ':' + status + ':' + job.key, kind: 'shop', actorId: owner?.id || t.owner || null,
          venueKey: job.key, text: '「' + job.name + '」' + reason + '。' });
        if (announced && owner && (reopening || status === 'expanded')) {
          memory?.fulfil(scope, { id: (reopening ? 'reopen:' : 'expand:') + when + ':' + job.key,
            actorId: owner.id, venueKey: job.key, since: reopening ? since : t.opened ?? owner.state.sinceDay,
            until: when, actions: reopening ? ['rally'] : ['publicize','supply'],
            outcome: job.name + (reopening ? '重新开张了！' : '最近生意好，已经扩大备货了。') });
        }
      };
      for (const [date, rows] of calendar) {
        if (date < t.reviewDay) continue;
        const receipts = rows.filter(r => r.venue_key === job.key);
        // 新店按首个实际发薪的营业日认定。升级前已有流水的老店不补办开张礼。
        if (rt.behavior.schema >= 5 && !t.orders.length && owner && receipts.some(r => r.kind === 'wage')) {
          t.opened = day;
          t.opening = 'first';
        }
        const change = tradeDay(rule, receipts, t, staff,
          account?.cash ?? economyConfig.venueSeed, count >= (t.status === 'expanded' ? 16 : 12), !!owner, economyConfig.wagePerShift);
        if (change) announce(...change, date);
      }
      // 主理人离任，或实际歇业后才会找接班人。原岗仍在时不直接挤走原职工。
      if (t.owner && (!owner || (t.status === 'closed' && t.since < day))) {
        const eligible = [...members.values()].filter(m => successor(rule.succession, m, job, t, former)
          && (m.job === job || (staff.length < job.seats && mayMove(m, job))))
          .sort((a,b) => Number(b.job === job) - Number(a.job === job)
            || ((b.skills.get(job.skill) || 0) - (a.skills.get(job.skill) || 0)) || seniority(a,b));
        const pick = eligible.find(m => (m.skills.get(job.skill) || 0) >= 6 && m.state.reviewDay < day);
        // 空缺会产生新的学艺动机。先去现场练习，不够熟练不能直接接班。
        const learner = !pick && eligible.find(m => (m.skills.get(job.skill) || 0) < 6);
        if (learner && rt.behavior.anchors.has(job.key)) learner.aim = job;
        t.apprentice = learner?.name || '';
        if (pick && recordLife(db, scope, { source: 'inherit:' + day + ':' + job.key, kind: 'succession', actorId: pick.id, peerId: t.owner,
          venueKey: job.key, text: pick.name + '依照「' + rule.charter + '」接过' + t.ownerName + '的担子，开始打理' + job.name + '。' })) {
          if (pick.job !== job) hire(pick, job);
          owner = pick;
          staff = team(job);
          if (t.status === 'closed') announce('steady', '有人接班，重新开张', day);
          if (rt.behavior.schema >= 5) Object.assign(t, { opened: day, opening: 'succession' });
        }
        if (!owner && !staff.length) announce('closed', '暂时无人打理，等人接班', day);
      }
      if (owner) {
        if (t.status !== 'closed') t.apprentice = '';
        t.owner = owner.id;
        t.ownerName = owner.name;
        t.group = owner.base.group;
        t.family = owner.state.peer;
        t.students = owner.state.rank >= 1 ? [...members.values()].filter(m =>
          close(m.ties.get(owner.id)) && close(owner.ties.get(m.id))).map(m => m.id) : [];
      }
      t.vacant = !!t.owner && !owner;
      t.reviewDay = day;
      write.run(...scopeArgs(scope), job.key, JSON.stringify(t));
    }
    const after = summarize(trades);
    if (after.mood !== before.mood || (before.sector && after.sector && after.sector !== before.sector)) {
      const shift = after.sector ? '，' + after.sector + '最活跃' : '';
      recordLife(db, scope, { source: 'market:' + day, kind: 'market',
        text: after.label + shift + '。' + after.effect });
    }
  }

  const sign = (key, day, assisted) => (assisted ? 'rally:' : 'backing:') + day + ':' + key;
  function help(scope, place) {
    const t = current.get(place.key);
    if (t?.status !== 'closed' || t.vacant || !t.owner || backing.get(...scopeArgs(scope), sign(place.key, dayOf(scope.nowUtcMs), true))) return;
    return { kind: 'reopen', item: String(t.since), title: '帮' + place.name + '张罗复业' };
  }
  function visit(scope, m, place, outing) {
    const t = current.get(place.key);
    if (!t || !m || t.reviewDay > dayOf(scope.nowUtcMs)) return '';
    const assisted = outing?.help?.kind === 'reopen';
    if (assisted && help(scope, place)?.item !== outing.help.item) return '店里的情形有了变化，你们在门前聊了聊。';
    if (!assisted && (t.status !== 'closed' && rule.growth !== 'mutual' || m.job?.key === place.key)) return '';
    const text = assisted ? '你和' + m.name + '帮' + place.name + '联络了老客，明天就能筹备复业。'
      : t.status === 'closed' ? m.name + '来' + place.name + '打听何时能再开张。' : '';
    const ok = recordLife(db, scope, { source: sign(place.key, dayOf(scope.nowUtcMs), assisted), kind: assisted ? 'rally' : 'support',
      venueKey: place.key, actorId: m.id, text });
    return ok ? text : '';
  }
  function state(key) { return current.get(key)?.status; }
  function detail(key) {
    const t = current.get(key);
    if (!t) return null;
    // 最近一次复业的原因留在大事记。主理人再次离任后，不能同时显示“等待接班”和“有人接班”。
    const reason = t.vacant && t.status === 'steady' ? '店员暂时照看铺子' : t.reason;
    return { status: t.status, label: labels[t.status], reason, owner: t.vacant ? '' : t.ownerName,
      net: t.net, vacant: t.vacant, apprentice: t.apprentice, backing: t.backing, days: t.orders.length, orders: t.orders.reduce((n, v) => n + v, 0) };
  }
  function summarize(trades) {
    const tally = { supply: 0, craft: 0, retail: 0 };
    let closed = 0, expanded = 0, strained = 0;
    for (const [key, t] of trades) {
      if (t.status === 'closed') { closed++; continue; }
      if (t.status === 'expanded') expanded++;
      if (t.status === 'strained') strained++;
      tally[marketSector(byKey.get(key))] += t.orders.reduce((n, v) => n + v, 0);
    }
    const top = Object.keys(tally).sort((a,b) => tally[b] - tally[a])[0];
    const sector = tally[top] && Object.values(tally).filter(n => n === tally[top]).length === 1
      ? { supply: '原料供货', craft: '工坊制作', retail: '沿街买卖' }[top] : '';
    const mood = closed + strained > expanded ? 'lean' : expanded > closed + strained ? 'prosper' : 'steady';
    const effect = mood === 'lean' ? '街坊会多留一顿饭钱，少买日用品。' : mood === 'prosper' ? '手头不紧的街坊会更常逛店。' : '街坊按平日的习惯过日子。';
    return { charter: rule.charter, expanded, closed, strained, sector, tally, mood, effect, leader: sector ? top : '',
      label: !trades.size ? '尚未开市' : mood === 'lean' ? '市面冷清' : mood === 'prosper' ? '市面兴旺' : '市面平稳' };
  }
  function adjust(budget, mode) {
    const livelihood = rt.behavior.lifePaths.livelihood;
    if (market.mood === 'lean') {
      budget.meals++;
      budget.delay = Math.max(budget.delay, 8 * 3600000);
      if (mode === 'steady') Object.assign(budget, { action: livelihood.leanAction, label: livelihood.leanName });
    } else if (market.mood === 'prosper' && mode !== 'lean') {
      budget.delay = Math.max(2 * 3600000, budget.delay - 3600000);
      if (mode === 'steady') Object.assign(budget, { action: livelihood.prosperAction, label: livelihood.prosperName });
    }
  }
  function project(trades) {
    current = trades;
    market = summarize(trades);
  }
  function opportunities(trades) {
    const { leader } = summarize(trades);
    return new Map([...trades].map(([key, t]) => [key, (t.status === 'expanded' ? 6 : 0)
      + (marketSector(t) === leader ? 4 : 0)]));
  }
  return { shop: key => current.get(key), prepare, closeDay, review, project, state, detail, view: () => market, adjust, opportunities, help, visit };
}
