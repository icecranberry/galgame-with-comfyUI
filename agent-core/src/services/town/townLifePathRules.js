/** 长期生活只从这些选项组合。世界观不能指定脚本、角色配对、晋级数值、资金或权限。 */
export const PROMOTIONS = Object.freeze([
  { days: 2, skill: 9, title: 'skilled' }, { days: 5, skill: 24, title: 'master' },
]);
export const PATH_SKILLS = Object.freeze({ service: '服务', craft: '手艺', gardening: '园艺', reading: '研读', social: '交际' });
export const ACCESS = Object.freeze({ open: '凭本事入行', mentor: '熟人带徒', group: '本族传艺', fixed: '只在本行晋升' });
export const BONDS = Object.freeze({ friends: '好友同住', guild: '同行同住', kin: '同族同住', private: '各自起居' });
export const RESERVES = Object.freeze({ frugal: '多留口粮', balanced: '量入为出', festive: '有余便分享' });
export const AT_HOME = Object.freeze({ gather: '围坐闲谈', practice: '一起练习', relax: '静坐休息', tend: '照料盆栽' });
export const HOME_TIMES = Object.freeze({ morning: '清晨', day: '白天', evening: '傍晚', night: '入夜' });

const professions = {
  cafe: ['service', '咖啡师'], tavern: ['social', '酒馆侍者'], board: ['social', '委托员'],
  workshop: ['craft', '工匠'], supplier: ['gardening', '供货员'], inn: ['service', '旅店招待'],
  study: ['reading', '藏书员'], massage: ['service', '理疗师'], salon: ['craft', '造型师'],
  clothing_shop: ['craft', '裁缝'],
};
// 旧档没有职业路线时，先看这栋建筑究竟在经营什么，再取岗位和本地物产中的称谓。
const progressions = {
  cafe: ['调饮师', '首席调饮师'], tavern: ['品饮师', '酒馆掌柜'], board: ['街坊联络员', '委托总管'],
  workshop: ['手作师', '工坊领匠'], supplier: ['选料师', '物资总管'], inn: ['客房管事', '旅店掌柜'],
  study: ['校书员', '典藏师'], massage: ['调理师', '首席理疗师'], salon: ['造型顾问', '首席造型师'],
  clothing_shop: ['量衣师', '制衣师傅'],
};
function specialties(site, trade) {
  const content = site.name + ' ' + trade;
  if (site.businessKind === 'workshop') {
    if (/纺|织|线|绣|丝/.test(content)) return ['织纹师', '织造领匠'];
    if (/齿轮|发条|机械|蒸汽/.test(content)) return ['机巧师', '首席机巧师'];
    if (/符文|晶石|魔力/.test(content)) return ['刻纹师', '首席刻纹师'];
  }
  if (site.businessKind === 'supplier') {
    if (/矿|晶石|金属/.test(content)) return ['鉴矿师', '矿场总管'];
    if (/草药|花草|香草|花圃/.test(content)) return ['育种师', '园圃总管'];
    if (/织|线|绣|丝/.test(content)) return ['选丝师', '丝料总管'];
  }
  if (site.businessKind === 'cafe' && /咖啡/.test(content)) return ['烘焙师', '首席咖啡师'];
  if (site.businessKind === 'inn' && /驿/.test(content)) return ['驿馆管事', '驿长'];
  return progressions[site.businessKind];
}
const clean = (value, length = 16) => typeof value === 'string' ? value.replace(/[<>\x00-\x1f]/g, '').trim().slice(0, length) : '';
const choose = (keys, value, fallback) => typeof value === 'string' && Object.hasOwn(keys, value) ? value : fallback;
const rows = value => Array.isArray(value) ? value : [];
const lockedTrade = /(?:终身|世袭|不得|禁止|不能|不许|不可)(?:随意)?(?:换行|转行|改行|转职|更换职业)|职业(?:终身制|世袭|终身不变)|父业子承/;
const solo = /禁止(?:共同居住|同住|合住|合居)|不得(?:同住|合住|合居)|独居制|(?:一律|必须|只能)独居/;
const guild = /(?:只(?:能|可)?(?:与|和|允许)?|限)(?:同行|同门|师徒|同业)[^，。\n]{0,6}(?:同住|合住|合居)/;
const kin = /(?:只(?:能|可)?(?:与|和|允许)?|限)(?:同族|族人|同一族群)[^，。\n]{0,6}(?:同住|合住|合居)|禁止跨族(?:合住|同住)/;
const findSite = (sites, key) => key && (sites.find(s => s.key === key) || sites.find(s => s.assetKey === key));

function career(site, proposal, { people, groups, industry, world, sentences, locks, fixed }) {
  const proposed = proposal?.kind && proposal.kind !== site.businessKind ? null : proposal;
  const [defaultSkill, defaultJob] = professions[site.businessKind];
  const local = [site.name, site.description, ...sentences.filter(s => s.includes(site.name))].filter(Boolean).join('。');
  const employeeText = people.find(p => (p.workplace || p.workplaceKey) === site.key && p.job)?.job;
  const trade = site.businessKind === 'workshop' ? industry.product : site.businessKind === 'supplier' ? industry.material : '';
  const specific = employeeText && !/^(普通)?(店员|职员|员工|居民|村民|商人|老板|客人)$/.test(employeeText) ? employeeText : '';
  const role = clean(specific, 10) || clean(trade ? trade + (site.businessKind === 'supplier' ? '采集员' : '匠人') : defaultJob, 12);
  const ladder = local.match(/(?:从|由|起步为|依次为|职阶为|职阶[：:])([\p{L}]{2,12}?)(?:升至|晋升为|升为|→|、)([\p{L}]{2,12}?)(?:，?再?(?:升至|晋升为|升为)|→|、)([\p{L}]{2,12})(?:$|[。，；、\n])/u);
  const skill = site.businessKind === 'supplier' && /矿|金属|机械|锻造|齿轮|丝|织|零件/.test(local + trade) ? 'craft'
    : /以(?:研读|读书|学识)为主/.test(local) ? 'reading' : defaultSkill;
  const lineage = groups.find(g => local.split(/[。，；\n]/).some(s => s.includes(g.name)
    && /只收|只招|仅招|只传|仅限.{1,16}(?:入行|学徒|入职|接班)/.test(s)));
  const group = lineage?.name || groups.find(g => g.name === proposed?.group)?.name || '';
  let access = choose(ACCESS, proposed?.access, 'open');
  if (lineage) access = 'group';
  if (access === 'group' && !group) access = 'fixed';
  if (/师徒制|拜师入行|须有师傅|只收学徒|师徒相授/.test(local) || /全镇(?:实行|推行)师徒制/.test(world)) access = 'mentor';
  if (fixed || lockedTrade.test(local) || /世袭|不招外人/.test(local)) access = 'fixed';
  if (lineage || fixed || lockedTrade.test(local) || /世袭|不招外人|师徒制|拜师入行|须有师傅|只收学徒|师徒相授/.test(local)
    || /全镇(?:实行|推行)师徒制/.test(world)) locks.careers.push(site.key);
  if (ladder) locks.titles.push(site.key);
  const entry = ladder?.[1] || clean(proposed?.entry) || role;
  const [senior, expert] = specialties(site, trade);
  const skilled = ladder?.[2] || clean(proposed?.skilled) || senior;
  const master = ladder?.[3] || clean(proposed?.master) || expert;
  const titles = [entry, skilled, master];
  if (new Set(titles).size !== 3) {
    titles[1] = '资深' + entry.slice(0, 14);
    titles[2] = '首席' + entry.slice(0, 14);
  }
  return { key: site.key, kind: site.businessKind, skill: choose(PATH_SKILLS, proposed?.skill, skill), entry: titles[0], skilled: titles[1],
    master: titles[2], access, group: access === 'group' ? group : '' };
}

function household(rule, { world, sites, places, groups, sentences, locks }) {
  const text = sentences.filter(s => /同住|合住|共居|合居|同屋|同一屋檐|室友|家人|一家人|共同生活|每晚共同/.test(s)).join('。');
  const home = findSite(sites, rule?.homeKey) || sites.find(s => text.includes(s.name) && s.name.length >= 2);
  const residential = home && places.some(p => p.key === home.key && p.action === 'home');
  const bond = solo.test(world) ? 'private' : kin.test(world) ? 'kin' : guild.test(world) ? 'guild'
    : choose(BONDS, rule?.bond, /同门|同业|师徒/.test(text) ? 'guild' : 'friends');
  const local = [
    [/观星|星图|星象/, '星夜之约', 'practice', '一起研习星图'],
    [/围炉|严寒|冰原|炉火|霜雪/, '共炉之约', 'gather', '围炉说起今天的事'],
    [/打坐|静修|冥想|修行/, '同修之约', 'relax', '相伴静修'],
    [/园艺|花圃|绿植|花草/, '同栽之约', 'tend', '照看窗前的花草'],
    [/海港|海岛|潮汐/, '潮声之约', 'relax', '一起听潮声'],
    [/师徒|匠|织布|手艺/, '同门之约', 'practice', '一起切磋手艺'],
  ];
  const shared = sites.filter(s => places.some(p => p.key === s.key && p.action === 'home')).map(s => s.name).join(' ');
  const diverse = groups.length > 1 && /混居|混种族|异种族|多族|多种族/.test(shared + ' ' + world);
  const tradition = local.find(([re]) => re.test(text)) || local.find(([re]) => re.test(shared))
    || (diverse ? [null, '同檐夜话', 'gather', '轮流讲各自的家乡故事'] : local.find(([re]) => re.test(world)));
  const assignedTime = /清晨|早晨|晨起|晨间/.test(text) ? 'morning' : /深夜|午夜|入夜后/.test(text) ? 'night'
    : /午间|正午|中午/.test(text) ? 'day' : /傍晚|每晚|黄昏/.test(text) ? 'evening' : '';
  const time = assignedTime || choose(HOME_TIMES, rule?.time, 'evening');
  locks.time = !!assignedTime;
  const action = choose(AT_HOME, rule?.action, tradition?.[2] || (bond === 'guild' ? 'practice' : 'gather'));
  const name = clean(rule?.name) || tradition?.[1] || (bond === 'kin' ? '同族之约' : '同住之约');
  const label = clean(rule?.label, 20) || (action === tradition?.[2] && tradition[3]) || AT_HOME[action];
  return { name, bond, homeKey: residential ? home.key : '', time, action, label };
}

function livelihood(rule, { world, available, places, locks, industry, groups }) {
  const reserve = locks.reserve ? 'frugal'
    : choose(RESERVES, rule?.reserve, /盛宴|分享丰收|庆典|节庆/.test(world) ? 'festive' : 'balanced');
  const prefer = (...actions) => actions.find(a => available.has(a)) || available.values().next().value || '';
  const leanAction = prefer(rule?.leanAction, reserve === 'frugal' && 'tend', 'practice', 'relax', 'listen', 'warm');
  const prosperity = ['gather', 'style', 'explore', 'listen', 'tend', 'practice', 'relax', 'cool', 'warm'];
  const prosperAction = prefer(rule?.prosperAction, ...prosperity.filter(a => a !== leanAction));
  const activity = (action, fallback) => places.find(p => p.action === action)?.label || fallback;
  const homeCraft = leanAction === 'practice' && industry.product !== '手作纪念品';
  const celebration = prosperAction === 'gather' && groups.length > 1;
  return { reserve, leanAction, prosperAction,
    leanName: clean(rule?.leanName) || (homeCraft ? '学做' + industry.product : clean('省下余钱，' + activity(leanAction, '留足口粮'))),
    prosperName: clean(rule?.prosperName) || (celebration ? '和各族朋友聚一聚' : clean('抽空' + activity(prosperAction, '添置日用品'))) };
}

export function normalizeLifePaths(raw, context) {
  const { sites, world } = context;
  const locks = { careers: [], titles: [], bond: solo.test(world) || kin.test(world) || guild.test(world),
    reserve: /物资紧缺|物资匮乏|配给制|崇尚节俭|节衣缩食|饥荒/.test(world) };
  const sentences = world.slice(0, 80000).split(/[。！；\n]/).filter(Boolean);
  const fixed = sentences.some(line => lockedTrade.test(line) &&
    (/全镇|所有人|人人|所有职业/.test(line) || !sites.some(s => s.type === 'building' && s.name && line.includes(s.name))));
  const input = { ...context, locks, sentences, fixed };
  const requested = new Map(rows(raw?.careers).filter(c => typeof c?.key === 'string').map(c => [c.key, c]));
  const careers = sites.filter(s => s.type === 'building' && s.kind !== 'home' && Object.hasOwn(professions, s.businessKind))
    .map(s => career(s, requested.get(s.key) || requested.get(s.assetKey), input));
  return { careers, household: household(raw?.household, input), livelihood: livelihood(raw?.livelihood, input),
    locks, manual: raw?.manual === true };
}
