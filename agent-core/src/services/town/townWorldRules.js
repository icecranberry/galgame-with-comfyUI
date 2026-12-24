/**
 * 建镇蓝图与旧档使用同一套受限规则。世界观可以命名需求、选择条件和习俗，
 * 不得提供脚本、数值公式、货币或交易权限。运行时只接受绑定到实物的选项。
 */
export const LIFE_SCHEMA = 6;
export const STRAINS = Object.freeze({ steady: '平时', morning: '清晨', day: '白天', evening: '傍晚',
  night: '夜里', rain: '下雨时', hot: '炎热时', cold: '天冷时' });
export const RECOVERY_TIMES = Object.freeze({ any: '全天', morning: '清晨', day: '白天', evening: '傍晚', night: '夜里' });
export const PRESSURE = Object.freeze({ comfort: '舒适', energy: '精力', fun: '乐趣', social: '社交', security: '安心' });
export const RITES = Object.freeze({ share: '结伴', teach: '传艺', contest: '切磋', quiet: '静修' });
export const PACE = Object.freeze({ gentle: '缓慢', steady: '适中', quick: '较快' });
const safe = (dict, key, fallback) => typeof key === 'string' && Object.hasOwn(dict, key) ? key : fallback;
const short = (v, n = 16) => typeof v === 'string' ? v.trim().replace(/[\x00-\x1f<>]/g, '').slice(0, n) : '';
const list = a => Array.isArray(a) ? a : [];
const personText = p => [p.job, p.name, p.brief].filter(Boolean).join(' ');
const profiles = [
  // 匹配档案里明确出现的群体词，不按姓氏、外貌或工作地点推断族群。
  [/水族|鱼人|人鱼|海族|水精灵|鲛人|海妖|海民/, '鳞片润泽', 'cool', 'hot', 'comfort', 'warm', 'hot', '炎日避火', 'regular'],
  [/史莱姆|史莱姆族|胶质族|黏液族|粘液族/, '水分', 'cool', 'hot', 'energy', 'warm', 'day', '日间远热', 'regular'],
  [/龙族|龙裔|龙姬|龙人|火精灵|炎族|火灵/, '蓄热', 'warm', 'cold', 'energy', 'cool', 'cold', '寒日避水', 'regular'],
  [/精灵|花妖|树灵|森族|林族|草木灵|花仙|妖精/, '草木灵息', 'tend', 'day', 'comfort', 'warm', 'hot', '酷暑避火', 'early'],
  [/夜行族|夜族|吸血鬼|血族|夜魔|月裔|暗精灵|梦魔|魅魔|淫魔/, '夜息', 'relax', 'day', 'energy', 'warm', 'day', '白昼避热', 'late'],
  [/羽族|翼族|鸟人|翼人|羽人|天狗|风精灵/, '羽翼舒展', 'explore', 'rain', 'comfort', 'tend', 'rain', '雨天护羽', 'early'],
  [/多臂族|多腕族|触手姬|触手族/, '协调感', 'practice', 'evening', 'fun', '', 'steady', '', 'regular'],
  [/兽人|兽族|猫耳族|猫耳|猫人|猫娘|狐族|狼人|犬族|犬人/, '群聚感', 'gather', 'evening', 'social', '', 'steady', '', 'regular'],
  [/机械族|机器人|自动人偶|机巧人偶|仿生人|机械人/, '机芯稳定', 'practice', 'rain', 'energy', 'cool', 'rain', '雨天防潮', 'regular'],
  [/魔法师|魔女|巫师|术士|法师|修士|炼金师/, '专注', 'relax', 'night', 'fun', '', 'steady', '', 'regular'],
];

export function supplementGroups(groups, people, world, available) {
  const known = groups.map(g => g.name);
  const detected = new Map();
  for (const p of people) {
    const text = personText(p);
    const previous = known.find(name => text.includes(name));
    if (previous) { detected.set(p.key, previous); continue; }
    const hit = profiles.map(row => [row, text.match(row[0])]).filter(([, match]) => match)
      .sort((a, b) => a[1].index - b[1].index || b[1][0].length - a[1][0].length)[0];
    if (!hit) continue;
    const [row, match] = hit;
    const name = match[0];
    if (!groups.some(g => g.name === name) && groups.length < 12 && (world.includes(name) || available.has(row[2]))) {
      groups.push({ name, favorite: available.has(row[2]) ? row[2] : '', avoid: '', rhythm: row[8] });
    }
    if (groups.some(g => g.name === name)) detected.set(p.key, name);
  }
  return detected;
}

// 无法确定世界里的生理设定时，保留由真实场所支持的普通生活需求。
const native = [
  [/蒸汽|温泉|雪|严寒|炉火|火山|极地/, '体温', 'warm', 'cold', 'energy'],
  [/海港|海岛|河流|水乡|水城|沙漠|炎热|湿地|潮汐|海底/, '水分', 'cool', 'hot', 'comfort'],
  [/森林|花园|自然|栽培|田园|山林|花海/, '自然亲和', 'tend', 'day', 'comfort'],
  [/魔法|灵气|符文|修行|法术|梦境|神殿/, '凝神', 'relax', 'night', 'energy'],
  [/锻造|机关|机械|编织|手工|工匠|工艺|炼金/, '手感', 'practice', 'evening', 'fun'],
  [/贸易|集市|夜市|风俗|集会|来客|社交|节庆|庆典/, '归属感', 'gather', 'evening', 'social'],
  [/时装|美容|服饰|礼服|装扮/, '仪容', 'style', 'morning', 'comfort'],
  [/旅行|勘探|遗迹|探险|航海/, '求知欲', 'explore', 'day', 'fun'],
  [/传闻|见闻|情报|委托|传说/, '消息灵通', 'listen', 'evening', 'security'],
];
const ordinary = {
  warm: ['暖意', 'cold', 'comfort'], cool: ['清凉', 'hot', 'comfort'], gather: ['归属感', 'evening', 'social'],
  practice: ['手感', 'steady', 'fun'], relax: ['松弛', 'night', 'energy'], tend: ['自然亲和', 'day', 'comfort'],
  style: ['仪容', 'morning', 'comfort'], listen: ['消息灵通', 'evening', 'security'], explore: ['新鲜感', 'day', 'fun'],
};
const NONE = { name: '', when: 'steady', action: '' };

function normalizeNeed(rule, group, active, keepBinding = false) {
  const name = short(rule?.name, 12);
  const targets = active.filter(p => p.rule.action === rule?.restore);
  if (!name || !Object.hasOwn(ordinary, rule.restore) || (!targets.length && !keepBinding)) return null;
  const selected = targets.find(p => p.site.key === rule.placeKey) || targets.find(p => p.site.assetKey === rule.placeKey);
  if (rule.placeKey && !selected && !keepBinding) return null;
  const taboo = rule.taboo;
  const prohibited = taboo?.action !== rule.restore && active.some(p => p.rule.action === taboo?.action)
    && short(taboo?.name) && safe(STRAINS, taboo?.when, '');
  return { name, group, manual: rule.manual === true, disabled: rule.manual === true && rule.disabled === true,
    restore: rule.restore, restoreLabel: short(rule.restoreLabel),
    restoreWhen: safe(RECOVERY_TIMES, rule.restoreWhen, 'any'),
    placeKey: selected?.site.key || short(rule.placeKey, 160),
    strain: safe(STRAINS, rule.strain, 'steady'), pace: safe(PACE, rule.pace, 'steady'),
    affects: safe(PRESSURE, rule.affects, 'comfort'),
    taboo: prohibited ? { name: short(taboo.name), when: taboo.when, action: taboo.action } : { ...NONE } };
}

// 同一类公共动作可能出现在完全不同的地方。按实物选址，不能靠「观察」给补给站附会飞行能力。
const habitat = {
  鳞片润泽: [[/水井|泉|滨水|溪|河岸|水池|海边|塘|well|pond/i, '掬水润鳞']],
  水分: [[/水井|古井|溪|河岸|池|海边|塘|well|pond/i, '掬水补湿'], [/遮阴|凉棚|树|tree|shade/i, '在阴凉处保湿']],
  蓄热: [[/热气|地热|火盆|热风|heat_vent|brazier/i, '借着热气蓄暖'], [/温泉|热息|暖炉|壁炉|蒸汽/, '靠近热源蓄暖']],
  草木灵息: [[/花|苗圃|果园|草地|garden|flower/i, '照看花草，调匀气息']],
  夜息: [[/休息亭|旅馆|客栈|睡眠|树荫|休憩|inn|rest_station/i, '找个背光处闭目养神']],
  羽翼舒展: [[/广场|风口|高台|山顶|天台|屋顶|风车|plaza|rooftop/i, '迎风舒展双翼'],
    [/公园|草地|树|tree|park/i, '梳理羽毛']],
  协调感: [[/编织|纺织|织机/, '练习交错编结'], [/工坊|workshop/i, '练习协同手作']],
  机芯稳定: [[/工坊|维修|机械|齿轮|workshop/i, '校准机芯']],
};

function groupNeed(group, active) {
  const row = profiles.find(p => p[0].test(group.name));
  if (!row) return null;
  const [, name, restore, strain, affects, avoid, when, title] = row;
  for (const [pattern, restoreLabel] of habitat[name] || []) {
    const target = active.find(({ site, rule }) => rule.action !== avoid
      && pattern.test([site.name, site.assetKey].join(' ')));
    if (target) return normalizeNeed({ name, restore: target.rule.action, restoreLabel, placeKey: target.site.key,
      strain, affects, taboo: { name: title, action: avoid, when } }, group.name, active);
  }
  if (['羽翼舒展', '协调感', '机芯稳定', '鳞片润泽', '水分'].includes(name)) return null;
  return normalizeNeed({ name, restore, strain, affects, taboo: { name: title, action: avoid, when } }, group.name, active);
}

function sharedNeed(world, active) {
  if (!active.length) return null;
  const row = native.find(([match, , key]) => match.test(world) && active.some(p => p.rule.action === key));
  if (row) return normalizeNeed({ name: row[1], restore: row[2], strain: row[3], affects: row[4] }, '', active);
  const restore = ['gather', 'relax', 'practice', 'explore', 'listen', 'tend', 'style', 'warm', 'cool']
    .find(key => active.some(p => p.rule.action === key));
  const [name, strain, affects] = ordinary[restore];
  return normalizeNeed({ name, restore, strain, affects }, '', active);
}

export function normalizeWorldNeeds(raw, { groups, sites, places, world, available, saved, facts }) {
  const byKey = new Map(places.map(p => [p.key, p]));
  const active = sites.map(site => ({ site, rule: byKey.get(site.key) })).filter(p => available.has(p.rule?.action));
  const rules = new Map();
  for (const row of list(raw).slice(0, 13)) {
    if (typeof row?.group !== 'string' || (row.group && !groups.some(g => g.name === row.group)) || rules.has(row.group)) continue;
    const item = normalizeNeed(row, row.group, active, saved || row.manual === true);
    if (item) rules.set(item.group, item);
  }
  for (const row of facts || []) {
    if (rules.has(row.group)) continue;
    const rule = normalizeNeed(row, row.group, active);
    if (rule) rules.set(row.group, rule);
  }
  for (const group of groups) {
    if (rules.has(group.name)) continue;
    const rule = groupNeed(group, active);
    if (rule) rules.set(rule.group, rule);
  }
  if (!rules.has('')) {
    const shared = sharedNeed(world, active);
    if (shared) rules.set('', shared);
  }
  // 同一居民必须始终有机会补充专属需求，不能生成永久封死另一项恢复途径的禁忌。
  const universal = rules.get('');
  for (const item of rules.values()) {
    if (item.disabled || !item.taboo.action) continue;
    const conflicts = other => other && !other.disabled && other.restore === item.taboo.action
      && (item.taboo.when === 'steady' || item.taboo.when === other.restoreWhen);
    if (item.group ? conflicts(universal) : [...rules.values()].some(conflicts)) item.taboo = { ...NONE };
  }
  return [...rules.values()].sort((a, b) => a.group.localeCompare(b.group));
}

export function ritualStyle(rule) {
  const fallback = ['practice', 'tend'].includes(rule.action) ? 'teach' : rule.action === 'relax' ? 'quiet' : 'share';
  return safe(RITES, rule.style, fallback);
}
export function normalizeIndustry(raw, world, sites) {
  const options = [
    [/雪|冰原|雪境/, '霜花纤维', '暖手织物'], [/海港|水乡|海岛|湿地|潮汐/, '水草纤维', '编织小袋'],
    [/森林|花园|花海|花圃/, '当季花草', '花草香包'], [/矿|蒸汽|机械|齿轮/, '零件', '发条饰物'],
    [/魔法|精灵|符文|魔力/, '晶石碎片', '晶石挂坠'], [/温泉|火山|地热/, '矿物盐', '沐浴盐包'],
    [/编织|纺织|裁缝|服饰/, '织线', '随身布包'],
  ];
  const origin = sites.filter(s => s.businessKind === 'supplier' || s.businessKind === 'workshop')
    .map(s => s.name + (s.description || '')).join(' ');
  const local = options.find(([match]) => match.test(origin)) || options.find(([match]) => match.test(world));
  const material = short(raw?.material, 12) || local?.[1] || '本地原料';
  const product = short(raw?.product, 12) || local?.[2] || '手作纪念品';
  return { material, product: product === material ? '手作纪念品' : product };
}

export function isTime(when, periods) {
  return when === 'steady' || periods.has(when);
}
export function activityRestriction(rules, place, periods) {
  if (!rules?.length || !place) return '';
  const taboo = rules.find(rule => rule.taboo.action === place.action && isTime(rule.taboo.when, periods));
  if (taboo) return taboo.taboo.name;
  // 只有指明场地的专属活动才关闭该去处。通用的休息、聚会不因一条限时规则全部关闭。
  const timed = rules.find(rule => rule.placeKey && restores(rule, place) && !restores(rule, place, periods));
  return timed && !rules.some(rule => restores(rule, place, periods)) ? RECOVERY_TIMES[timed.restoreWhen] + '再去' : '';
}
export function restores(rule, place, periods) {
  if (periods && rule.restoreWhen && rule.restoreWhen !== 'any' && !periods.has(rule.restoreWhen)) return false;
  return rule.restore === place.action && (!rule.placeKey || rule.placeKey === place.siteKey);
}
