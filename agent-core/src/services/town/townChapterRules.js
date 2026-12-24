import { PRESSURE } from './townWorldRules.js';

// 建镇、预览和原地升级共用同一份契约。只接受愿望方向、分工和经营习惯，永不从蓝图读取结果、金额或继任人。
export const WISHES = Object.freeze({ mastery: '精进本行', home: '安顿新家', trade: '振兴本行', friends: '结交知己', custom: '坚持所爱' });
export const SHARING = Object.freeze({ equal: '两人平摊', means: '宽裕的多出些', separate: '各管各的钱' });
export const DUTIES = Object.freeze({ rotate: '轮流分工', talent: '按专长分工' });
export const GROWTH = Object.freeze({ demand: '看销路', craft: '看手艺和销路', mutual: '看往来和销路' });
export const SUCCESSION = Object.freeze({ skill: '能者接班', mentor: '师徒相传', family: '同住家人接班', group: '同族接班', none: '不传店' });

const clean = (value, n = 16) => typeof value === 'string' ? value.replace(/[<>\x00-\x1f]/g, '').trim().slice(0, n) : '';
const pick = (dict, key, fallback) => typeof key === 'string' && Object.hasOwn(dict, key) ? key : fallback;
const rows = array => Array.isArray(array) ? array : [];
const customs = [
  [/混居|混种族|异族共居|多种族|同檐夜话/, '调节屋内温湿', '整理共用空间', '分区起居间', 'comfort'],
  [/星图|星象|观星|星空/, '校准星盘', '誊写星图', '观星阁', 'fun'],
  [/雪原|冰原|严寒|炉火|霜雪|围炉/, '巡查炉火', '整理冬衣', '暖炉间', 'energy'],
  [/潮汐|海港|海岛|海底|水族|鲛人|人鱼/, '清理盐霜', '换洗晾晒', '听潮小间', 'comfort'],
  [/森林|松林|森之精灵|花草|花圃|庭园/, '培土育苗', '收拾枝叶', '窗边花圃', 'comfort'],
  [/蒸汽|机械|机关|机巧|齿轮/, '检修齿轮', '给机件上油', '机巧台', 'energy'],
  [/魔法|符文|巫师|炼金|结界/, '检视结界', '整理手札', '静心法阵', 'security'],
  [/修行|仙门|灵气|灵石|修仙/, '洒扫静室', '晾晒药材', '静修室', 'energy'],
  [/丝线|织造|纺织|刺绣/, '理顺丝线', '缝补衣物', '织布间', 'fun'],
];

// 从有明确主语的原句取家庭任务、行规名和本人的心愿。只取短名称和现有枚举，不读取数值或任命谁接班。
function readTraditions(world, homes) {
  const text = world.slice(0, 80000) + '。' + homes;
  const tasks = text.match(/(?:家务(?:分为|包括|是|[：:])|同住(?:者|伙伴)(?:轮流|分别)(?:负责)?)\s*([\p{L}]{2,16}?)(?:和|与|、)([\p{L}]{2,16})(?=[。；，！\n]|$)/u);
  const project = text.match(/(?:住宅改善(?:项目)?(?:为|是|[：:])|(?:每户|各家|同住者|同住伙伴|每家)(?:都|需|可以|会)?(?:共同|一起|合力)?(?:修建|建造|搭建|添置|建起|搭起)(?:一座|一间|一个)?)\s*[「“]?([\p{L}]{2,16})[」”]?(?=[。；，！\n]|$)(?:，(?:在家)?(?:相聚时|建好后|可|能)*(?:恢复|增加)(?:更多)?(舒适|精力|乐趣|社交|安心))?/u);
  const charter = world.match(/(?:全镇|镇上|市集|街市)(?:奉行|遵守|采用|实行|沿用)[「《“]([\p{L}]{1,12}(?:行规|公约|商约|章程|市规|店规|商规|行约))[」》”]/u);
  const aims = new Map();
  for (const line of world.slice(0, 80000).split(/[。；！\n]/)) {
    const named = line.trim().match(/^([\p{L}·]{1,20}?)(?:的人生愿望是|的心愿是|的愿望是|一心想|立志要?)([\p{L}·]{2,24})$/u);
    if (named) aims.set(named[1], named[2]);
  }
  return { duty: tasks?.[1], other: tasks?.[2], project: project?.[1],
    benefit: Object.keys(PRESSURE).find(k => PRESSURE[k] === project?.[2]), charter: charter?.[1], aims };
}

function namedAim(text, job, workplace, family) {
  if (!text) return '';
  if (job && text.includes(job.master) && /成为|当上|晋升/.test(text)) return 'mastery';
  if (workplace && text.includes(workplace.name) && /生意|振兴|兴旺|销路/.test(text)) return 'trade';
  if (/结交知己|交到好友|交到一位知己/.test(text)) return 'friends';
  if (text.includes(family.project) && /建好|改善|建起|搭起/.test(text)) return 'home';
  return '';
}

function familyRules(raw, { world, lifePaths, industry }, locks, homeText, local) {
  const custom = customs.find(([r]) => r.test(homeText + lifePaths.household.label))
    || customs.find(([r]) => r.test(world + industry.material)) || [null, '打理屋子', '归置杂物', '起居角', 'comfort'];
  const rules = world + '。' + homeText;
  const sharing = /各管各的|各自理财|禁止合资|禁止共用钱|不得合资|财务独立|分账制|不合财/.test(rules) ? 'separate'
    : /平摊|均摊|各出一半/.test(rules) ? 'equal' : /按能力出资|多劳多付|有钱出钱/.test(rules) ? 'means' : '';
  const chores = /轮流(?:值日|当值|做家务|分工)|家务轮值/.test(rules) ? 'rotate'
    : /按(?:专长|本领|特长)分工/.test(rules) ? 'talent' : '';
  locks.sharing = !!sharing;
  locks.chores = !!chores;
  const duty = local?.duty || clean(raw?.duty) || custom[1];
  const other = local?.other || clean(raw?.other) || custom[2];
  return { sharing: sharing || pick(SHARING, raw?.sharing, lifePaths.livelihood.reserve === 'frugal' ? 'equal' : 'means'),
    chores: chores || pick(DUTIES, raw?.chores, lifePaths.household.bond === 'guild' ? 'talent' : 'rotate'),
    duty, other: duty === other ? (custom[1] === duty ? custom[2] : custom[1]) : other,
    project: local?.project || clean(raw?.project) || custom[3],
    benefit: local?.benefit || pick(PRESSURE, raw?.benefit, custom[4]) };
}

function townRules(raw, { world, sites, industry, lifePaths }, locks, local) {
  const text = [world, ...sites.filter(s => s.businessKind && s.businessKind !== 'none').map(s => s.description)].filter(Boolean).join('。');
  const succession = /禁止(?:接班|传店|继承经营)|不得(?:转让店铺|传店|继承经营)|不传店|世袭|父业子承/.test(world) ? 'none'
    : /只传(?:亲传)?弟子|只传徒弟|只准徒弟接班|师徒相传|师徒传承制|全镇实行师徒制/.test(world) ? 'mentor'
      : /(?:只传|只限|只准|仅限|只有)(?:给)?(?:同族|本族|族人)(?:人)?(?:继承|接班|经营|传店)?|禁止跨族传店/.test(world) ? 'group'
        : /只传(?:给)?同住家人|(?:仅限|只有)同住家人(?:能|可)?接班/.test(world) ? 'family' : '';
  const growth = /以销定产|按需扩张/.test(world) ? 'demand' : /凭技艺扩张|手艺为先/.test(world) ? 'craft'
    : /街坊互助制|合作社制/.test(world) ? 'mutual' : '';
  locks.succession = !!succession;
  locks.growth = !!growth;
  const policy = growth || pick(GROWTH, raw?.growth, /行会|师徒|炼金|工匠|锻造|匠人/.test(text) ? 'craft'
    : /互助|共同体|庆典|部族/.test(text) ? 'mutual' : 'demand');
  const charter = policy === 'mutual' ? '街坊共营' : policy === 'craft' ? '匠人传艺' : '市集行规';
  const product = industry.product === '手作纪念品' ? '' : industry.product.slice(0, 10);
  const fallback = lifePaths.careers.some(c => c.access === 'mentor') ? 'mentor' : 'skill';
  return { charter: local?.charter || clean(raw?.charter) || product + charter, growth: policy,
    succession: succession || pick(SUCCESSION, raw?.succession, fallback) };
}

// 名字只随提出该愿望的居民和实际可行的方向保留。没有相应建筑、居民或岗位时不生成空目标。
export function normalizeChapters(raw, ctx) {
  const { people, lifePaths, places, residents, groups, industry } = ctx;
  const locks = {};
  const homeText = ctx.sites.filter(s => places.some(p => p.key === s.key && p.action === 'home'))
    .map(s => s.name + ' ' + (s.description || '')).join('。');
  const traditions = readTraditions(ctx.world, homeText);
  const local = raw?.manual === true ? null : traditions;
  const family = familyRules(raw?.family, ctx, locks, homeText, local);
  const town = townRules(raw?.town, ctx, locks, local);
  const source = new Map(rows(raw?.wishes).filter(w => typeof w?.key === 'string').map(w => [w.key, w]));
  const house = lifePaths.household;
  const room = house.bond !== 'private' && places.some(p => p.action === 'home' && p.seats >= 2 && (!house.homeKey || house.homeKey === p.key));
  const jobs = new Map(lifePaths.careers.map(c => [c.key, c]));
  const placement = p => jobs.get(p.workplace || p.workplaceKey);
  const wishes = people.map((person, i) => {
    const p = residents[i], job = placement(person);
    const proposal = source.get(p.key);
    const group = groups.find(g => g.name === p.group);
    const usable = places.filter(a => !['none','home',group?.avoid].includes(a.action));
    const habit = usable.find(a => a.action === p.favorite) || usable.find(a => ctx.customs.some(c => c.action === a.action)) || usable[0];
    const eligible = people.some((other, j) => j !== i && (house.bond === 'friends' ||
      (house.bond === 'kin' && p.group && p.group === residents[j].group) ||
      (house.bond === 'guild' && job && job.skill === placement(other)?.skill)));
    const mobile = people.length > 1 && usable.some(a => a.seats >= 2);
    const possible = [job && 'mastery', room && eligible && 'home', job && job.kind !== 'board' && 'trade',
      mobile && 'friends', habit && 'custom'].filter(Boolean);
    const bio = [person.job, person.brief].filter(Boolean).join(' ');
    const intent = /家人|成家|安家|共居|同住|合租|料理家务|安定下来|照料|持家|温暖的家/.test(bio) ? 'home'
      : /经商|生意|商人|掌柜|店主|繁荣|振兴/.test(bio) ? 'trade'
        : /传承|拜师|匠人|学徒|精通/.test(bio) ? 'mastery' : /交友|朋友|知己|结伴/.test(bio) ? 'friends' : '';
    const workplace = ctx.sites.find(s => s.key === job?.key);
    const affinity = p.motive === 'peace' || job?.kind === 'inn' && p.motive !== 'friends' ? 'home'
      : p.motive === 'friends' || job?.kind === 'board' ? 'friends'
        : job?.kind === 'supplier' || job?.kind === 'tavern' ? 'trade'
          : p.motive === 'explore' && !job ? 'custom' : 'mastery';
    const aim = traditions.aims.get(person.name);
    const named = namedAim(aim, job, workplace, family);
    const kind = [named, proposal?.kind, intent, affinity, job && 'mastery', p.motive, 'custom', ...possible].find(k => possible.includes(k)) || '';
    const fallback = [proposal?.fallback, p.motive === 'explore' && 'custom', 'friends', 'custom', ...possible].find(k => k !== kind && possible.includes(k)) || kind;
    const names = { mastery: '成为' + job?.master, home: '一起建好' + family.project,
      trade: job?.kind === 'supplier' ? '让' + industry.material + '有销路'
        : job?.kind === 'workshop' ? '让' + industry.product + '打开销路' : '让' + workplace?.name + '生意兴旺',
      friends: '在镇上结交知己', custom: '坚持' + (habit?.label || '') };
    return { key: p.key, kind, fallback, name: (kind && kind === named && aim)
      || (kind && proposal?.kind === kind && clean(proposal.name, 24)) || clean(names[kind], 24) };
  });
  return { family, town, wishes, locks, manual: raw?.manual === true };
}
