import { recordLife } from './townLifeLedger.js';
import { PROMOTIONS } from './townLifePathRules.js';

const mastery = PROMOTIONS.at(-1);
const social = new Set(['share','teach','repair','quiet','contest','together']);
const personal = new Set([...social, 'wage', 'unpaid', 'chore', 'apprentice', 'lesson', 'sale', 'pursuit', 'support', 'rally']);
const nextKinds = { mastery: ['trade','friends'], trade: ['home','mastery'], friends: ['home','trade'],
  home: ['friends','mastery'], custom: ['mastery','friends'] };
const trusted = r => r?.trust >= 6 && r.affection >= 6 && r.conflict < 12 && !r.jealousy;

// 每段心愿保留自己的起点与取证日期。只认这一张图上实际完成的活动，反复读档、同日多班或离线天数都不能推进。
function choices(m, members, behavior, trades) {
  const options = new Map();
  const { job, state, base } = m;
  const { household, residences } = behavior.lifePaths;
  const shop = trades.get(job?.key);
  const project = behavior.chapters.family.project;
  const peers = [...members.values()].filter(b => b !== m);
  const publicPlaces = behavior.places.filter(p => p.action !== m.base.groupInfo?.avoid);
  if (job && shop?.status !== 'closed') {
    const master = state.rank === PROMOTIONS.length;
    options.set('mastery', { topic: job.master, name: master ? '守好' + job.name + '的手艺' : '成为' + job.master,
      target: master ? 3 : mastery.days, start: master ? 0 : Math.min(mastery.days, state.days), expert: master, venueKey: job.key, task: master ? '以' + job.master + '身份当班' : '在' + job.name + '当班，升为' + job.master });
    if (shop) options.set('trade', { name: '让' + job.name + '兴旺起来', target: 3, venueKey: job.key, task: '在' + job.name + '当班，店里有进账且当天不亏' });
  }
  if (peers.length && publicPlaces.some(p => p.seats >= 2)) {
    options.set('friends', { name: '结交一位知己', target: 3, task: '和同一位朋友相聚并彼此信任' });
  }
  if (household.bond !== 'private' && residences.length && peers.some(b => household.bond === 'friends'
    || (household.bond === 'guild' && job && job.skill === b.job?.skill)
    || (household.bond === 'kin' && base.group && base.group === b.base.group))) {
    const settled = state.family?.level >= 2;
    options.set('home', { topic: project, name: settled ? '守住两个人的' + project : (state.family?.level ? '改进' : '一起建好') + project,
      settled, lived: !!state.peer, start: settled || !state.peer ? 0 : state.family?.chores ? 2 : 1, target: 3, task: settled ? '和同住伙伴在家相聚' : '结伴同住、分担家务、建好' + project });
  }
  const spot = publicPlaces.find(p => p.action === base.favorite) || publicPlaces.find(p => behavior.customs.some(c => c.action === p.action)) || publicPlaces[0];
  if (spot) options.set('custom', { name: '坚持' + spot.label, target: 4, action: spot.action, task: '到' + spot.name + '，' + spot.label, venueKey: spot.key });
  return options;
}

function begin({ proposal, options, day, preferred, previous, reason = '', success }) {
  const kind = [...preferred, ...options.keys()].find(k => options.has(k));
  if (!kind) return null;
  const offer = options.get(kind);
  const name = kind === proposal?.kind && proposal.name && !offer.expert && !offer.settled
    && (!['trade','mastery'].includes(kind) || offer.venueKey === proposal.workplaceKey)
    && !(kind === 'home' && offer.name.startsWith('改进')) ? proposal.name : offer.name;
  return { ...offer, kind, name, since: day, checked: day, progress: offer.start || 0, delays: 0, misses: 0,
    plan: proposal?.kind || '', achieved: (previous?.achieved || 0) + Number(success === true),
    setbacks: (previous?.setbacks || 0) + Number(success === false),
    memory: previous && reason ? { kind: previous.kind, name: previous.name, reason, success } : previous?.memory };
}

function evaluate(m, members, wish, rows, date, shop) {
  const own = rows.filter(r => r.actor_id === m.id || r.peer_id === m.id);
  const shift = own.find(r => (r.kind === 'wage' || r.kind === 'unpaid') && r.venue_key === wish.venueKey);
  const before = wish.progress;
  if (wish.kind === 'mastery' || wish.kind === 'trade') {
    if (shift) {
      wish.misses = own.some(r => r.kind === 'unpaid' && r.venue_key === wish.venueKey) ? wish.misses + 1 : 0;
      const healthy = shop?.net != null && shop.net >= 0 && !wish.misses
        && rows.some(r => r.venue_key === wish.venueKey && ['sale','meal','delivery'].includes(r.kind));
      if (wish.kind === 'mastery' || healthy) wish.progress++;
      if (wish.misses >= 2 && wish.promotion == null) return { success: false, reason: '接连两天没能领齐工钱' };
    }
    if (wish.kind === 'mastery' && !wish.expert) {
      // 资历沿用原镇。练习不足时显示实际出勤，真正晋级后才算圆梦。
      wish.progress = Math.min(wish.progress, wish.target);
      if (wish.promotion != null && wish.promotion <= date) {
        wish.progress = wish.target;
      } else if (shift || own.some(r => r.kind === 'lesson')) {
        wish.delays = 0;
        return;
      } else if (wish.progress >= wish.target) return;
    }
  } else if (wish.kind === 'friends') {
    const seen = new Set();
    wish.friends ||= [];
    for (const r of own) {
      const id = r.actor_id === m.id ? r.peer_id : r.actor_id;
      if (!social.has(r.kind) || !id || !members.has(id) || seen.has(id)) continue;
      seen.add(id);
      let friend = wish.friends.find(f => f.id === id);
      if (!friend) wish.friends.push(friend = { id, days: 0 });
      friend.days++;
      const close = trusted(m.ties.get(id)) && trusted(members.get(id).ties.get(m.id));
      wish.progress = Math.max(wish.progress, Math.min(friend.days, wish.target - Number(!close)));
      if (wish.progress === wish.target) wish.friend = id;
    }
  } else if (wish.kind === 'home') {
    if (own.some(r => r.kind === 'home_upgrade')) wish.progress = wish.target;
    else if (wish.settled) {
      if (own.some(r => r.kind === 'together')) wish.progress++;
    } else if (m.state.peer) {
      wish.lived = true;
      wish.progress = Math.max(wish.progress, m.state.family?.chores ? 2 : 1);
    }
    if (wish.lived && !m.state.peer && wish.progress < wish.target) return { success: false, reason: '同住的约定结束了' };
  } else if (own.some(r => r.kind === 'pursuit' && r.venue_key === wish.venueKey)) wish.progress++;
  if (wish.progress >= wish.target) return { success: true,
    reason: ({ mastery: '坚持当班，本领日渐精进', trade: '当班时的生意有了起色', home: '和伙伴齐心打理住处',
      friends: '和' + members.get(wish.friend)?.name + '日渐交心', custom: '坚持做喜欢的事' })[wish.kind] };
  if (before < wish.progress) wish.delays = 0;
  else if (own.some(r => personal.has(r.kind))) wish.delays++;
  if (wish.delays >= (wish.kind === 'home' ? 8 : 6)) return { success: false, reason: '忙了好些天，心愿却迟迟没有进展' };
}

export function reviewWishes({ db, scope, day, memory, members, calendar, trades }, behavior) {
  for (const m of members.values()) {
    const s = m.state;
    if (s.reviewDay > day) continue;
    const options = choices(m, members, behavior, trades), proposal = { ...m.base.wish, workplaceKey: m.base.workplaceKey };
    const wish = s.wish;
    if (!wish || wish.plan !== (proposal.kind || '')) {
      s.wish = begin({ proposal, options, day, preferred: [proposal?.kind, proposal?.fallback], previous: wish });
      continue;
    }
    // 保持同一个未完成的目标和进度，改动职称、住宅项目名时只更新当前称呼。
    const offer = options.get(wish.kind);
    if (wish.topic && offer?.topic && wish.topic !== offer.topic && offer.venueKey === wish.venueKey) {
      wish.name = wish.name.replace(wish.topic, () => offer.topic).slice(0, 24);
      wish.task = wish.task.replace(wish.topic, () => offer.topic);
      wish.topic = offer.topic;
    }
    if (day <= wish.checked) continue;
    let result;
    for (const [date, rows] of calendar) {
      if (date < wish.checked) continue;
      result = evaluate(m, members, wish, rows, date, trades.get(wish.venueKey));
      if (result) break;
    }
    wish.checked = day;
    if (['mastery','trade'].includes(wish.kind) && !result) {
      if (trades.get(wish.venueKey)?.status === 'closed') result = { success: false, reason: '当班的地方歇业了' };
      else if (s.jobKey !== wish.venueKey) result = { success: false, reason: '换了行当' };
    }
    if (!result && wish.kind === 'home' && wish.lived && !s.peer) result = { success: false, reason: '同住的约定结束了' };
    if (!result && (!options.has(wish.kind) || wish.kind === 'custom' && !behavior.anchors.has(wish.venueKey))) {
      if (options.size) s.wish = begin({ proposal, options, day, preferred: [proposal?.fallback], previous: wish });
      continue;
    }
    if (!result) continue;
    const { success, reason } = result;
    const tree = success ? nextKinds[wish.kind] : [proposal?.fallback, 'custom','friends'];
    const preferred = [...tree, proposal?.kind, ...options.keys()].filter(k => k !== wish.kind);
    const next = begin({ proposal, options, day, preferred, previous: wish, reason, success });
    if (!next) continue;
    const line = success ? '，实现了「' + wish.name + '」' : '，暂时放下「' + wish.name + '」';
    const follow = next.name === wish.name ? '，打算从头再试。' : '，接下来想「' + next.name + '」。';
    if (recordLife(db, scope, { source: 'wish:' + m.id + ':' + day, kind: 'wish', actorId: m.id, peerId: wish.friend || null,
      venueKey: wish.venueKey, text: m.name + reason + line + follow })) {
      s.wish = next;
      const help = { mastery: ['practice','rehearse'], home: ['settle','welcome','family','mediate','relief'],
        trade: ['publicize','supply'], friends: ['companion'], custom: ['outing'] }[wish.kind];
      if (success && help) memory?.fulfil(scope, { id: 'wish:' + m.id + ':' + day, actorId: m.id,
        venueKey: wish.kind === 'home' ? s.homeKey : wish.venueKey, peerId: wish.kind === 'home' ? s.peer : wish.friend,
        actions: help, since: wish.since, until: day - 1, outcome: '我终于实现了「' + wish.name + '」的心愿。' });
    }
  }
}

export function pursue(db, scope, m, place, day) {
  const w = m?.state.wish;
  if (w?.kind === 'custom' && w.venueKey === place.key && day >= w.checked) {
    recordLife(db, scope, { source: 'pursuit:' + m.id + ':' + day, kind: 'pursuit', actorId: m.id, venueKey: place.key });
  }
}

export function wishView(m, skill) {
  const w = m.state.wish;
  if (!w) return null;
  const training = w.kind === 'mastery' && !w.expert && m.job && m.state.rank < PROMOTIONS.length;
  const task = training && skill < mastery.skill ? w.task + '（本领 ' + skill + '/' + mastery.skill + '）' : w.task;
  return { name: w.name, kind: w.kind, progress: w.progress, target: w.target, task, memory: w.memory,
    unit: w.kind === 'home' && !w.settled ? '步' : '天', achieved: w.achieved, setbacks: w.setbacks };
}

// 只改变空闲选择，不能越过紧急需要、群体禁忌、个人日程和交易校验。
export function wishMotive(wish, place, peer, goods) {
  if (!wish) return 0;
  const gathering = place.seats >= 2 && (place.action === 'gather' || peer?.bonus > 0);
  const matching = wish.kind === 'friends' || wish.kind === 'home' ? gathering
    : wish.kind === 'trade' ? !!goods || wish.venueKey === place.key : wish.venueKey === place.key;
  let bonus = matching ? 17 : 0;
  const previous = wish.memory;
  if (previous?.success && (previous.kind === 'friends' && gathering || previous.kind === 'trade' && goods
    || previous.kind === 'mastery' && place.action === 'practice' || previous.kind === 'home' && peer?.bonus > 0)) bonus += 7;
  return bonus;
}
