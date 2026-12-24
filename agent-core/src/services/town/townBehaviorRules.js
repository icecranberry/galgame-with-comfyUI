import { readLocalNeeds } from './townWorldFacts.js';
import { wishMotive } from './townWishes.js';
import { normalizePlayerMemory } from './townPlayerMemoryRules.js';
import { normalizeInvitations } from './townInvitationRules.js';
import { normalizeChapters } from './townChapterRules.js';
import { normalizeLifePaths } from './townLifePathRules.js';
import { supplementGroups, normalizeWorldNeeds, normalizeIndustry, ritualStyle, activityRestriction, restores } from './townWorldRules.js';

/**
 * 建镇和旧镇升级共用的生活词表。只描述居民可自行做的事。
 * 对客服务、商品、岗位、外观效果和金币仍由各自的业务系统验证和结算。
 */
export const EVERYDAY_ACTIONS = Object.freeze({
  warm:     { label: '取暖', need: 'comfort', effects: { comfort: 16, energy: 3 }, interest: '散步', motive: 'peace', weather: 'cold' },
  cool:     { label: '乘凉听风', need: 'comfort', effects: { comfort: 14, energy: 4 }, interest: '散步', motive: 'peace', weather: 'hot' },
  relax:    { label: '歇一歇脚', need: 'energy', effects: { energy: 9, comfort: 6 }, interest: '阅读', motive: 'peace' },
  practice: { label: '练习手艺', need: 'fun', effects: { fun: 14, energy: -3 }, interest: '手作', motive: 'mastery' },
  tend:     { label: '照看花草', need: 'comfort', effects: { comfort: 8, fun: 10 }, interest: '园艺', motive: 'mastery' },
  style:    { label: '看新款式', need: 'fun', effects: { fun: 12, comfort: 5 }, interest: '手作', motive: 'explore' },
  explore:  { label: '驻足观察', need: 'fun', effects: { fun: 12, security: 4 }, interest: '散步', motive: 'explore' },
  gather:   { label: '等人闲聊', need: 'social', effects: { fun: 6 }, interest: '料理', motive: 'friends' },
  listen:   { label: '打听近况', need: 'security', effects: { security: 12, fun: 6 }, interest: '阅读', motive: 'friends' },
});
export const everydayKeys = Object.freeze(Object.keys(EVERYDAY_ACTIONS));
export const PERIODS = Object.freeze({
  morning: '清晨', day: '白天', evening: '傍晚', night: '夜里',
  rain: '下雨时', hot: '炎热时', cold: '天冷时',
});
export const MOTIVES = Object.freeze({ peace: '享受闲暇', mastery: '钻研手艺', explore: '发现新鲜事', friends: '结识朋友' });
export const RHYTHMS = Object.freeze({ early: '早起', regular: '寻常作息', late: '晚起' });
export const placeActions = Object.freeze({ ...Object.fromEntries(everydayKeys.map(k => [k, EVERYDAY_ACTIONS[k].label])),
  home: '住宅', none: '仅作布景' });

const arr = v => Array.isArray(v) ? v : [];
const clean = (v, length = 16) => typeof v === 'string' ? v.trim().replace(/[\x00-\x1F<>]/g, '').slice(0, length) : '';
const pick = (keys, value, fallback) => keys.includes(value) ? value : fallback;
const bounded = (n, lo, hi, base) => Number.isInteger(n) ? Math.max(lo, Math.min(hi, n)) : base;
const byKey = rows => new Map(arr(rows).filter(r => typeof r?.key === 'string').map(r => [r.key, r]));
const defaultActivity = {
  cafe: ['gather', '窗边会友'], tavern: ['listen', '听酒馆见闻'], board: ['listen', '读最新告示'],
  workshop: ['practice', '观摩工艺'], supplier: ['explore', '辨认新到的材料'], study: ['relax', '窗边小憩'],
  inn: ['relax', '门廊歇脚'], massage: ['relax', '做舒缓伸展'], salon: ['style', '翻看造型册'],
  clothing_shop: ['style', '看橱窗搭配'],
};
const featureAction = {
  outfit_change: ['style', '观摩试穿搭配'], hairstyle_change: ['style', '研究新发型'],
  accessory_change: ['style', '欣赏配饰'], temporary_transform: ['style', '看看新造型'],
  portrait_single: ['style', '练习拍照姿势'], portrait_pair: ['gather', '找人一起摆姿势'],
  gallery_display: ['explore', '欣赏展品'], pool_draw: ['explore', '看看本期奖品'],
  item_recycle: ['explore', '比对回收价格'],
  illustrated_keepsake: ['explore', '欣赏纪念画'], item_exchange: ['explore', '看看交换清单'],
  item_purchase: ['explore', '逛逛货架'], daily_fortune: ['listen', '听今天的运势'],
};

// 旧档只为现有对象补非交易行为。住宅及道具识别不授予任何经营/服务能力。
function inferActivity(site) {
  if (site.kind === 'home') return ['home'];
  const text = [site.assetKey, site.name, site.description, site.feature?.title].filter(Boolean).join(' ');
  const template = site.feature?.templateId;
  if (site.type === 'prop') {
    if (/热气|热风|温泉|炉火|火盆|heat_vent|brazier/i.test(text)) return ['warm', '暖暖手'];
    if (/长椅|石凳|座椅|秋千|bench|seat/i.test(text)) return ['relax', '坐下歇脚'];
    if (/树|凉棚|遮阴|遮阳|tree|shade/i.test(text)) return ['cool', '避暑歇脚'];
    if (/花|菜圃|苗圃|flower|garden/i.test(text)) return ['tend', '照看花草'];
    if (/井|泉|池|溪|well|pond/i.test(text)) return ['cool', '听水声纳凉'];
    if (/路牌|告示|木牌|sign/i.test(text)) return ['listen', '看看新消息'];
    if (/灯|雕塑|石像|灯笼|lamp|statue/i.test(text)) return ['explore', '驻足欣赏'];
    return ['none'];
  }
  if (/热息|温泉|暖炉|蒸汽浴/.test(text)) return ['warm', '享受暖意'];
  // 临时变身可以承载理疗、造型等多种特色，优先看具体场所，避免不同店铺全变成看造型。
  if (template !== 'temporary_transform' && Object.hasOwn(featureAction, template)) return featureAction[template];
  if (Object.hasOwn(defaultActivity, site.businessKind)) return defaultActivity[site.businessKind];
  if (template === 'temporary_transform') return featureAction.temporary_transform;
  if (site.kind !== 'outdoor' && (!site.businessKind || site.businessKind === 'none')
    && /民居|居民楼|住宅|住家|合住|合租房|公寓|宿舍|共居屋|residential|resident_house|shared_dwelling|^dorm(?:_|\b)|^house\b/i.test(text)) return ['home'];
  if (/休息|驿站|歇脚|rest_station/i.test(text)) return ['relax', '歇脚整装'];
  if (site.kind === 'outdoor') return ['gather', '等朋友闲聊'];
  if (site.description || site.feature) return ['explore', '了解这里的习俗'];
  return ['none'];
}

export function normalizeSite(site, rule) {
  const [base, title] = inferActivity(site);
  const residential = site.type !== 'prop' && site.kind !== 'outdoor' && (!site.businessKind || site.businessKind === 'none');
  const action = site.kind === 'home' ? 'home' : rule?.action === 'home' && residential ? 'home'
    : pick([...everydayKeys, 'none'], rule?.action, base);
  const fallback = action === base && title || placeActions[action];
  const label = everydayKeys.includes(action) && action === rule?.action && clean(rule.label) || fallback;
  const limit = site.type === 'prop' ? 2 : 6;
  return { key: site.key, action, label,
    minutes: bounded(rule?.minutes, 3, 45, action === 'practice' ? 18 : 10),
    seats: bounded(rule?.seats, 1, limit, site.type === 'prop' ? 1 : 3) };
}

function localResident(person, groups) {
  const text = [person.job, person.brief, person.name].filter(Boolean).join(' ');
  const group = groups.find(g => text.includes(g.name));
  const favorite = /编织|工匠|木工|手作|工坊|锻造/.test(text) ? 'practice'
    : /种植|园艺|园丁|花匠/.test(text) ? 'tend' : /裁缝|时尚|发型|美容|沙龙/.test(text) ? 'style'
      : /怕冷|喜热|爱晒太阳|火焰/.test(text) ? 'warm' : /怕热|喜凉|喜水/.test(text) ? 'cool'
        : /健谈|热情|外向|好客/.test(text) ? 'gather' : /好奇|冒险|旅行/.test(text) ? 'explore'
          : /安静|害羞|内向/.test(text) ? 'relax'
            : /酒馆|打听|情报|说书/.test(text) ? 'listen' : /采购|供货|材料/.test(text) ? 'explore'
              : /旅店|按摩|理疗/.test(text) ? 'relax' : '';
  const rhythm = /夜猫|夜行|晚睡/.test(text) ? 'late' : /早起|晨型/.test(text) ? 'early' : group?.rhythm || 'regular';
  return { group: group?.name || '', favorite: favorite || group?.favorite || '', rhythm };
}

function localCustoms(world, actions) {
  const entries = [
    [/夜市|夜行|夜晚|月光|星光/, '夜间漫游', 'night', 'explore'],
    [/风俗|款待|聚会|交流|集市/, '傍晚会友', 'evening', 'gather'],
    [/寒冷|温泉|火焰|龙族|热气/, '寒日暖身', 'cold', 'warm'],
    [/炎热|沙漠|酷暑|热带|水乡/, '寻凉消暑', 'hot', 'cool'],
    [/编织|工匠|手艺|手作|造物/, '晨间习艺', 'morning', 'practice'],
    [/花园|植物|自然|森林|精灵/, '晨间护花', 'morning', 'tend'],
    [/服饰|造型|装扮|时尚/, '观赏新装', 'day', 'style'],
    [/雨季|多雨|暴雨|雨天/, '听雨小憩', 'rain', 'relax'],
  ];
  return entries.filter(([pattern, , , action]) => actions.has(action) && pattern.test(world))
    .map(([, name, when, action]) => ({ name, when, action })).slice(0, 4);
}

/** 只接受白名单结构。缺项从当前来源补齐，失联的地点、居民和风俗不进入执行集。 */
export function normalizeBehavior(raw, { sites, people, world = '', legacy = false, careerSites = sites }) {
  const proposed = byKey(raw?.places);
  const places = sites.map(site => normalizeSite(site, proposed.get(site.key)));
  const available = new Set(places.map(row => row.action).filter(a => everydayKeys.includes(a)));
  const customs = [];
  for (const rule of arr(raw?.customs).slice(0, 4)) {
    const name = clean(rule?.name);
    if (name && available.has(rule.action) && typeof rule.when === 'string' && Object.hasOwn(PERIODS, rule.when)
      && !customs.some(c => c.action === rule.action && c.when === rule.when)) {
      customs.push({ name, action: rule.action, when: rule.when, style: ritualStyle(rule) });
    }
  }
  if (!customs.length) {
    customs.push(...localCustoms(world, available).map(c => ({ ...c, style: ritualStyle(c) })));
    if (!customs.length && available.has('gather')) customs.push({ name: '傍晚会友', when: 'evening', action: 'gather', style: 'share' });
  }
  const groups = [];
  for (const item of arr(raw?.groups).slice(0, 12)) {
    const name = clean(item?.name);
    if (!name || groups.some(g => g.name === name)) continue;
    const favorite = pick(everydayKeys, item.favorite, '');
    groups.push({ name, favorite, avoid: item.avoid !== favorite ? pick(everydayKeys, item.avoid, '') : '',
      rhythm: pick(Object.keys(RHYTHMS), item.rhythm, 'regular') });
  }
  const facts = legacy ? [] : readLocalNeeds({ world, sites, places, people, groups });
  const detected = legacy ? new Map() : supplementGroups(groups, people, world, available);
  const proposedPeople = byKey(raw?.residents);
  const residents = people.map(person => {
    const rule = proposedPeople.get(person.key);
    const local = localResident(person, groups);
    const groupName = rule?.groupFixed === true ? rule.group : rule?.group || detected.get(person.key) || local.group;
    const group = groups.find(g => g.name === groupName);
    const favorite = pick([...everydayKeys, ''], rule?.favorite, local.favorite || group?.favorite || '');
    return { key: person.key, group: group?.name || '', groupFixed: rule?.groupFixed === true, favorite,
      motive: pick(Object.keys(MOTIVES), rule?.motive, EVERYDAY_ACTIONS[favorite]?.motive || ''),
      rhythm: pick(Object.keys(RHYTHMS), rule?.rhythm, group?.rhythm || local.rhythm) };
  });
  const worldNeeds = legacy ? [] : normalizeWorldNeeds(raw?.worldNeeds, { groups, sites, places, world, available, facts, saved: raw?.schema >= 2 });
  const industry = normalizeIndustry(raw?.industry, world, sites);
  const lifePaths = normalizeLifePaths(raw?.lifePaths, { world, sites: careerSites, people, groups, places, available, industry });
  const chapters = normalizeChapters(raw?.chapters, { world, sites: careerSites, people, residents, groups, customs, places, industry, lifePaths });
  const playerMemory = normalizePlayerMemory(raw?.playerMemory, { world, chapters, lifePaths });
  const invitations = normalizeInvitations(raw?.invitations, { world, sites, places, chapters, lifePaths, customs, playerMemory });
  return { customs, groups, places, residents, worldNeeds, industry, lifePaths, chapters, invitations, playerMemory };
}

export function blueprintBehavior(blueprint, raw, world) {
  const sites = [
    ...blueprint.buildings.map(b => ({ ...b, assetKey: b.key, description: b.featureDescription, type: 'building' })),
    ...blueprint.props.map(p => ({ ...p, assetKey: p.key, type: 'prop' })),
  ];
  const people = blueprint.npcs.map(n => ({ ...n, name: n.displayName }));
  // 向导内置的委托站只参与职业规划，不另建建筑或素材。确认布局时再核对实际用途与可达性。
  const plaza = { key: 'central_plaza', type: 'building', name: '中央广场', businessKind: 'board' };
  const careerSites = people.some(p => p.workplaceKey === plaza.key) && !sites.some(s => s.key === plaza.key)
    ? [...sites, plaza] : sites;
  return normalizeBehavior(raw, { sites, people, world, careerSites });
}

export function localRoutine(resident, workplaceKey) {
  const [sleep, wake, start, end, second, off] = resident?.rhythm === 'late'
    ? ['02:00','10:00','12:00','15:00','18:00','22:00'] : resident?.rhythm === 'early'
      ? ['21:00','05:00','07:00','11:00','13:00','16:00'] : ['22:00','07:00','09:00','12:00','14:00','17:00'];
  const slots = [{ start: sleep, end: wake, locationKey: 'home', activity: '睡觉', actionType: 'rest' }];
  if (workplaceKey) {
    const shift = { locationKey: workplaceKey, activity: '上班', actionType: 'work_shift' };
    slots.push({ ...shift, start, end }, { ...shift, start: second, end: off });
  }
  return slots;
}

export const PERIOD_HOURS = { morning: [5, 10], day: [10, 17], evening: [17, 21], night: [21, 29] };
export function activePeriods(weather) {
  const hour = weather?.hour;
  const periods = new Set([Object.keys(PERIOD_HOURS).find(k => hour >= PERIOD_HOURS[k][0] && hour < PERIOD_HOURS[k][1]) || 'night']);
  if (weather?.status === 'known') {
    if (weather.precipitation === 'rain') periods.add('rain');
    const temp = Number.parseFloat(weather.temperature);
    if (temp <= 12) periods.add('cold');
    if (temp >= 29) periods.add('hot');
  }
  return periods;
}

/** 自主决策与邀请共用的动机。缺口越大越愿意绕路，禁忌先于玩家邀约。 */
export function placeMotive(place, periods, { conditions, company, market, profile, path }) {
  if (activityRestriction(profile?.needs, place, periods)) return null;
  const need = conditions?.filter(r => restores(r, place, periods)).sort((a, b) => a.value - b.value)[0];
  const pressure = need ? Math.max(0, 66 - need.value) * 0.85
    + (periods.has(need.strain) ? 8 : 0) + (periods.has(need.restoreWhen) && need.value < 80 ? 16 : 0) : 0;
  const urgent = need?.value < 25;
  const peer = company?.get(place.key);
  const goods = market?.get(place.key);
  const apprentice = path?.aim?.key === place.key;
  const introducing = path?.letter?.target === place.key;
  const preference = path?.budget?.action === place.action;
  const drive = wishMotive(path?.wish, place, peer, goods);
  const bonus = pressure + drive + (peer?.bonus || 0) + (goods?.bonus || 0) + (introducing ? 42 : apprentice ? 24 : 0) + (preference ? 18 : 0);
  const reason = urgent || pressure >= 15 ? '补充' + need.name
    : introducing ? '想把引荐信交给' + path.letter.name : apprentice ? '想学做' + path.aim.entry
    : goods?.priority ? goods.reason : drive >= 17 ? '心愿 · ' + path.wish.name
      : preference ? path.budget.label : peer?.reason || goods?.reason || '';
  const personal = profile?.needs?.find(r => r.group && r.restoreLabel && restores(r, place, periods))
    || profile?.needs?.find(r => r.restoreLabel && restores(r, place, periods));
  return { urgent, bonus, reason, label: personal?.restoreLabel || place.label };
}

/** 与原有吃饭、读书、落座共用决策排序和近分随机域。原有作息和行动优先级在宿主处理。 */
export function everydayCandidates(input) {
  const { behavior, needs, personality, interests, position, occupancy, nowUtcMs } = input;
  if (!behavior) return [];
  const { places, customs, profile, group, weather, last, invitation } = behavior;
  const periods = activePeriods(weather);
  const candidates = new Map();
  const curious = personality?.curiosity ?? 0.5;
  for (const place of places) {
    const rule = EVERYDAY_ACTIONS[place.action];
    if (!rule || (occupancy?.[place.key] || 0) >= place.seats) continue;
    const motive = placeMotive(place, periods, behavior);
    if (!motive) continue;
    const invited = invitation?.target === place.key && invitation.action === place.action
      && invitation.until > nowUtcMs && !(invitation.resumeAt > nowUtcMs);
    const elapsed = nowUtcMs - (last?.at ?? 0);
    const lastOfKind = last?.recent?.[place.action] ?? (last?.action === place.action ? last.at : null);
    if (!invited && !motive.urgent && last && (elapsed < 12 * 60000 || (lastOfKind != null && nowUtcMs - lastOfKind < 75 * 60000))) continue;
    if (behavior.blocked?.get(place.key) > nowUtcMs) continue;
    const distance = Math.max(Math.abs(position.x - place.x), Math.abs(position.y - place.y));
    const deficit = Math.max(0, 82 - (needs[rule.need] ?? 100));
    const custom = customs.find(c => c.action === place.action && periods.has(c.when));
    const preferred = profile?.favorite === place.action;
    const motivated = profile?.motive === rule.motive;
    const shared = group?.favorite === place.action;
    const weatherMatch = rule.weather && periods.has(rule.weather);
    if (!invited && !motive.urgent && !preferred && (group?.avoid === place.action
      || place.action === 'warm' && periods.has('hot') || place.action === 'cool' && periods.has('cold'))) continue;
    const company = (occupancy?.[place.key] || 0) > 0;
    const sociable = rule.motive === 'friends' && (personality?.extraversion ?? 0.5) >= 0.5;
    const interested = interests?.includes(rule.interest);
    const habit = input.goalBias?.[place.action] ?? 0;
    const bonus = motive.bonus + habit + (preferred ? 15 : 0) + (motivated ? 6 : 0) + (shared ? 7 : 0)
      + (custom ? 18 : 0) + (weatherMatch ? 20 : 0) + (interested ? 6 : 0)
      + (company && sociable ? 9 : 0) + (place.action === 'explore' ? curious * 8 : 0);
    // 空闲时也会偶尔顺路去附近转转，不让居民整天挤在一个点。
    const score = invited ? 100 : motive.urgent
      ? Math.min(96, 81 + bonus * 0.1 - Math.min(12, distance * 0.4))
      : Math.min(63, 6 + deficit * 0.66 + bonus - distance * 0.72);
    if (!invited && (score < 5 || (needs.satiety < 32 && input.venues?.some(v => v.offers.includes('eat'))))) continue;
    const reason = invited ? '应约前往' : motive.reason || (weatherMatch ? PERIODS[rule.weather] + '更舒服'
      : custom ? custom.name : preferred ? '喜欢' + rule.label : shared ? group.name + '的习惯'
        : habit >= 4 ? '日常习惯' : motivated ? MOTIVES[profile.motive] : company && sociable ? '有人作伴' : deficit > 15
          ? ({ fun: '想找点乐子', comfort: '想放松一下', energy: '有些累了', security: '想了解周围', social: '想找人说说话' })[rule.need]
          : interested ? '喜欢' + rule.interest : '顺路逛逛');
    const item = { action: place.action, target: place.key, score, reason, label: motive.label,
      minutes: place.minutes, locationName: place.name, invited };
    // 同一种行为只占一个候选席，避免地图上有十棵树就让所有人都去乘凉。
    const old = candidates.get(place.action);
    if (!old || score > old.score || (score === old.score && item.target < old.target)) candidates.set(item.action, item);
  }
  return [...candidates.values()];
}
