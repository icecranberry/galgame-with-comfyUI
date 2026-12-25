import { readCharacterCard } from './card-import.js';

// All descriptions here are public. Only the server deals the private handouts.
const identities = {
  'midnight-train-ho': {
    HO1: ['林晚', '牧师'], HO2: ['纪言', '吟游诗人'], HO3: ['沈缄', '游荡者'], HO4: ['徐路', '游侠'],
  },
  'foggy-inn-guest-ho': {
    HO1: ['苏绘', '德鲁伊'], HO2: ['闻笙', '吟游诗人'], HO3: ['程陶', '邪术师'], HO4: ['江渡', '武僧'],
  },
  'pale-channel-404-ho': {
    HO1: ['叶眠', '术士'], HO2: ['邓嘉', '吟游诗人'], HO3: ['骆闻', '法师'], HO4: ['马远', '战士'],
  },
  'white-ridge-beyond-noon-ho': {
    HO1: ['尼玛', '游侠'], HO2: ['顾霁', '圣武士'], HO3: ['陆原', '野蛮人'], HO4: ['何砚', '法师'],
  },
};

const stories = {
  'timeloop-convenience-1945': [
    ['丁琪', '游荡者', '晚班配送员', '你记得每扇后门的朝向。今天送货时，你的手机比店里的钟慢了一分钟。'],
    ['傅时', '法师', '钟表修理师', '等关东煮煮透的工夫，你习惯拿腕表和墙上的电子钟对时。'],
    ['谷穗', '吟游诗人', '社区电台主持人', '你来买润喉糖，隔着玻璃看见公用电话亭，打算问问店员它还能不能用。'],
  ],
  'comedy-cat-altar': [
    ['余栗', '德鲁伊', '宠物医生', '你是来给猫剪指甲的。它一路绕过牛奶，直奔地下室，连最爱的冻干也叫不回来。'],
    ['李桐', '战士', '房屋维修员', '你上周刚修过地下室木门，一听铰链的声音就知道是哪一扇。'],
    ['薛漫', '邪术师', '怪谈专栏作者', '你向邻居收集过这栋楼的怪谈，随身带着一本夹满旧剪报的笔记。'],
  ],
  'social-emerald-cruise': [
    ['贺乔', '牧师', '随船医生', '你刚放下餐刀就被叫去查看主位，船上的急救箱还放在隔壁走廊。'],
    ['陆颂', '吟游诗人', '宴会司仪', '你核过座次，记得每位客人祝酒时如何称呼霍华德。'],
    ['郁珂', '游荡者', '餐厅领班', '从第一道菜起你就守着传菜口，端盘的先后次序都记在心里。'],
  ],
  'survival-abyss-20min': [
    ['韩深', '游侠', '声呐值班员', '你在海上听了十年的水下回声，戴上耳机就能分辨不同方位的杂音。'],
    ['裴舟', '战士', '轮机工程师', '你能蒙着眼在机舱里找路，脑中记着每一段管线通向哪个舱室。'],
    ['凌安', '圣武士', '潜航指挥员', '你负责氧气配给与应急疏散，警报响起时第一件事就是清点人数。'],
  ],
  'night-watch': [
    ['守望者', '游侠', '渡口巡夜人', '你提着缺了一角的巡夜铃，熟悉每个泊位的水声。'],
    ['旅人', '游荡者', '过路旅人', '你怀里揣着一张墨迹未干的回程票，正等最后一条渡船。'],
    ['星术师', '法师', '观星人', '你用一幅旧河道星图，核对今夜倒映在水面的星辰。'],
  ],
  'echo-station': [
    ['许宁', '吟游诗人', '记者', '你带着采访机来到停运多年的车站，赶在零点十三分前寄信。'],
    ['周遥', '游侠', '车站值班员', '你随身带着停运前的时刻表，记得当年末班车的到站时间。'],
  ],
};
const examples = [
  ['林青', '游侠', '私家侦探', '擅长追踪足迹、辨别动静，适合在队伍前方探路。'],
  ['许岚', '牧师', '急诊医生', '擅长急救和观察神色，适合照顾同伴、安抚目击者。'],
  ['闻弦', '法师', '档案研究员', '擅长查阅文献和辨认符号，适合梳理案情、寻找关联。'],
];

// Fifth edition uses STR, DEX, CON, INT, WIS, CHA. Each profile also gives
// the corresponding investigation specialties for a percentile game.
const profiles = {
  游侠: [[12,15,13,10,14,8], ['prc','ste','sur','inv','nat'], ['聆听','侦查','潜行','急救']],
  法师: [[8,13,14,15,12,10], ['arc','his','inv','prc'], ['图书馆','神秘学','侦查','聆听']],
  牧师: [[12,10,14,8,15,13], ['med','ins','rel','prc'], ['急救','心理学','说服','侦查']],
  游荡者: [[8,15,12,14,13,10], ['ste','slt','inv','prc','dec','acr'], ['潜行','锁匠','侦查','话术']],
  吟游诗人: [[8,14,12,13,10,15], ['per','prf','ins','dec','his'], ['话术','心理学','说服','聆听']],
  战士: [[15,13,14,10,12,8], ['ath','prc','inv','slt'], ['格斗','锁匠','侦查','闪避']],
  圣武士: [[15,8,13,10,12,14], ['per','ins','ath','med'], ['说服','心理学','急救','格斗']],
  野蛮人: [[15,13,14,8,12,10], ['ath','sur','prc','itm'], ['格斗','闪避','聆听','潜行']],
  武僧: [[10,15,13,8,14,12], ['acr','ste','prc','ins'], ['闪避','潜行','格斗','心理学']],
  德鲁伊: [[8,13,14,12,15,10], ['ani','nat','med','prc'], ['急救','聆听','侦查','神秘学']],
  邪术师: [[8,13,14,12,10,15], ['arc','dec','his','ins'], ['神秘学','图书馆','话术','心理学']],
  术士: [[8,14,13,10,12,15], ['arc','ins','prc','per'], ['聆听','神秘学','心理学','话术']],
};
const occupations = {
  私家侦探: '游侠', 档案研究员: '法师', 医生: '牧师', 锁匠: '游荡者', 记者: '吟游诗人',
  警察: '战士', 救援队长: '圣武士', 运动员: '野蛮人', 特技演员: '武僧', 兽医: '德鲁伊',
  民俗学者: '邪术师', 心理咨询师: '术士',
};
const originals = {
  守望者: { attributes: { DEX:75, POW:58, CON:70, SIZ:60 }, skills: { 聆听:80, 侦查:65, 急救:55 } },
  旅人: { attributes: { DEX:62, POW:72, CON:60, SIZ:50 }, skills: { 聆听:70, 侦查:80, 话术:65 } },
  星术师: { attributes: { DEX:54, POW:80, CON:40, SIZ:50 }, skills: { 聆听:85, 侦查:75, 图书馆:80 } },
  许宁: { attributes: { DEX:65, POW:60, CON:60, SIZ:50 }, skills: { 侦查:70, 聆听:50, 图书馆:55 } },
  周遥: { attributes: { DEX:55, POW:65, CON:60, SIZ:60 }, skills: { 侦查:45, 聆听:75, 图书馆:60 } },
};

function build([name, job, title, summary], ruleset) {
  const [scores, trained, specialties] = profiles[job];
  if (ruleset === 'dnd5e') {
    const attributes = Object.fromEntries(['STR','DEX','CON','INT','WIS','CHA'].map((key, i) => [key, scores[i]]));
    const skills = Object.fromEntries(trained.map(key => [key, 1]));
    return { name, occupation: job, background: [title, summary].filter(Boolean).join(' · '), level: 1, ancestry: '人类', attributes, skills };
  }
  // Keep the quick-start array while favoring the profession's primary attributes.
  const percentile = { 8: 40, 10: 50, 12: 50, 13: 60, 14: 70, 15: 80 };
  const attributes = { EDU: 60, SIZ: 50 };
  ['STR','DEX','CON','INT','POW','APP'].forEach((key, i) => { attributes[key] = percentile[scores[i]]; });
  const skills = Object.fromEntries(specialties.map((skill, i) => [skill, [70,60,60,50][i]]));
  const original = originals[name];
  Object.assign(attributes, original?.attributes);
  Object.assign(skills, original?.skills);
  return { name, occupation: title, background: summary, attributes, skills, luck: 55 };
}

export function professions(ruleset) {
  return Object.keys(ruleset === 'coc7' ? occupations : profiles);
}

export function professionCard(occupation, ruleset) {
  const coc = ruleset === 'coc7';
  const choices = professions(ruleset);
  const title = choices.includes(occupation) ? occupation : choices[0];
  const identity = coc ? ['新调查员', occupations[title], title, ''] : ['新冒险者', title, '', ''];
  return { ...readCharacterCard(build(identity, ruleset), ruleset), ruleset };
}

export function presetCards(scenario, ruleset) {
  const roles = scenario.roles ?? [];
  const supplied = scenario.presets?.[ruleset];
  let cards;
  if (supplied?.length) cards = supplied;
  else if (roles.length) {
    cards = roles.map((role, index) => {
      const lineup = Object.hasOwn(identities, scenario.id) ? identities[scenario.id] : {};
      const match = Object.hasOwn(lineup, role.id) ? lineup[role.id] : null;
      const [name, job] = match ?? examples[index % examples.length];
      const label = role.title.slice(0, 60);
      const alias = !match && index >= examples.length ? `${name}·${index + 1}` : name;
      return { ...build([alias, job, label, role.publicSummary ?? ''], ruleset), roleId: role.id };
    });
  } else {
    const cast = Object.hasOwn(stories, scenario.id) ? stories[scenario.id] : examples;
    cards = cast.map(identity => build(identity, ruleset));
  }
  return cards.map(card => {
    const result = { ...readCharacterCard(card, ruleset), ruleset };
    if (card.roleId && roles.some(role => role.id === card.roleId)) result.roleId = card.roleId;
    return result;
  });
}
