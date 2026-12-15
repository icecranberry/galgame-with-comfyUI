import { dndSkills, ruleName } from './tabletop/rules-zh.js';

const attributes = {
  STR: '力量', DEX: '敏捷', CON: '体质', INT: '智力', POW: '意志', APP: '外貌',
  SIZ: '体型', EDU: '教育', WIS: '感知', CHA: '魅力',
};
const cocSkills = {
  侦查: ['spot hidden', '侦察', '偵查'], 图书馆: ['library use', '图书馆使用', '图书馆利用', '圖書館使用'],
  聆听: ['listen', '聆聽'], 话术: ['fast talk', '話術'], 说服: ['persuade', '說服'], 心理学: ['psychology', '心理學'],
  格斗: ['fighting', 'fighting brawl', 'brawl', '格斗斗殴', '斗殴', '格鬥鬥毆'], 闪避: ['dodge', '閃避'], 急救: ['first aid'],
  神秘学: ['occult', '神秘學'], 锁匠: ['locksmith', '鎖匠', '开锁'], 潜行: ['stealth', '潛行'],
};
const skillKey = name => name.toLowerCase().replace(/^i\.skill\./, '').replace(/[\s_()（）-]/g, '');
const aliases = new Map(Object.entries(cocSkills).flatMap(([name, labels]) =>
  [name, ...labels].map(label => [skillKey(label), name])));

function record(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value) ||
    ![Object.prototype, null].includes(Object.getPrototypeOf(value)) ||
    ['__proto__', 'prototype', 'constructor'].some(key => Object.hasOwn(value, key))) {
    throw new Error('角色卡格式有误，请选择一张角色卡的 JSON 文件');
  }
  return value;
}

function number(value, label, min, max) {
  if (typeof value === 'string' && /^-?\d+$/.test(value.trim())) value = Number(value);
  if (!Number.isInteger(value) || value < min || value > max) throw new Error(`${label}应为 ${min}–${max} 的整数`);
  return value;
}

function title(value, label) {
  if (value == null) return '';
  if (typeof value !== 'string' || value.trim().length > 60 || /[<>\u0000-\u001f]/.test(value)) {
    throw new Error(`${label}请使用 60 字以内的纯文本`);
  }
  return value.trim();
}

function description(value) {
  if (value == null) return '';
  if (typeof value !== 'string') throw new Error('角色背景应为文字');
  // Treat rich text as data. Parsing it into a live document can load embedded assets.
  return value.slice(0, 10000).replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '')
    .replace(/<[^>]*>|&nbsp;/gi, ' ').replace(/\s+/g, ' ').trim().slice(0, 500);
}

function readAttributes(source, coc) {
  const names = coc ? ['STR', 'CON', 'DEX', 'INT', 'POW', 'APP', 'SIZ', 'EDU'] : ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
  return Object.fromEntries(names.map(key => {
    const raw = source[key] ?? source[key.toLowerCase()] ?? source[attributes[key]];
    return [key, number(raw?.value ?? raw, attributes[key], 1, coc ? 99 : 30)];
  }));
}

export function cocSkillBases(dex) {
  return { 侦查: 25, 图书馆: 20, 聆听: 20, 话术: 5, 说服: 10, 心理学: 10,
    格斗: 25, 闪避: Math.max(1, Math.floor(dex / 2)), 急救: 30, 神秘学: 5, 锁匠: 1, 潜行: 20 };
}

function readAllocation(raw) {
  const { profession, credit, occupation, interest } = record(raw);
  function pool(entries, label) {
    const points = {};
    for (const [skill, value] of Object.entries(record(entries))) {
      if (!Object.hasOwn(cocSkills, skill)) throw new Error(`${label}含有无法识别的技能`);
      points[skill] = number(value, skill + label, 0, 99);
    }
    return points;
  }
  return { profession: title(profession, '配点模板'), credit: number(credit, '信用评级', 0, 99),
    occupation: pool(occupation, '职业点'), interest: pool(interest, '兴趣点') };
}

function readTraining(raw) {
  const { subclass, feats, spells } = record(raw);
  function list(names, label) {
    if (!Array.isArray(names) || names.length > 60) throw new Error(`${label}列表格式有误`);
    return names.map(name => title(name, label));
  }
  if (typeof subclass !== 'string') throw new Error('子职业格式有误');
  return { subclass: title(subclass, '子职业'), feats: list(feats, '专长'), spells: list(spells, '法术') };
}

function readCocSkills(data, items, dex) {
  const skills = cocSkillBases(dex);
  for (const [key, raw] of Object.entries(record(data.skills ?? {}))) {
    const name = aliases.get(skillKey(key));
    if (name) skills[name] = number(raw?.value ?? raw, name, 1, 99);
  }
  for (const item of items) {
    if (item.type !== 'skill') continue;
    const skill = record(item.system ?? item.data);
    const keys = [item.flags?.CoC7?.cocidFlag?.id, item.name, skill.skillName];
    const name = keys.filter(key => typeof key === 'string').map(key => aliases.get(skillKey(key))).find(Boolean);
    if (!name) continue;
    // Foundry exports the allocations separately. A formula such as half DEX
    // is already covered by the base values above and must never be evaluated.
    const adjustments = record(skill.adjustments ?? {});
    const base = typeof skill.base === 'string' && !/^\d+$/.test(skill.base) ? undefined : skill.base;
    let value = skill.value;
    if (value == null) {
      value = number(adjustments.base ?? base ?? skills[name], name, 0, 99);
      for (const key of ['personal', 'occupation', 'archetype', 'experiencePackage', 'experience']) {
        value += number(adjustments[key] ?? 0, name, -99, 99);
      }
    }
    skills[name] = number(value, name, 1, 99);
  }
  return skills;
}

function readDndSkills(data) {
  const source = record(data.skills ?? {});
  const byName = new Map(Object.entries(source).map(([key, value]) => [ruleName('dnd5e', key), value]));
  return Object.fromEntries(Object.entries(dndSkills).map(([key, name]) => {
    const raw = source[key] ?? byName.get(name) ?? 0;
    let value = raw?.value ?? raw;
    if (typeof value === 'string' && /^(0|0\.5|1|2)$/.test(value)) value = Number(value);
    if (![0, 0.5, 1, 2].includes(value)) throw new Error(`${name}的熟练度应为 0、0.5、1 或 2`);
    return [key, value];
  }));
}

function classHitPoints(classes, constitution, hp, level) {
  if (!classes.length) return;
  const modifier = Math.floor((constitution - 10) / 2);
  let total = 0;
  for (const item of classes) {
    const die = item.system.hd?.denomination ?? item.system.hitDice;
    if (typeof die !== 'string' || !/^d(6|8|10|12)$/.test(die)) return;
    const sides = Number(die.slice(1));
    const advancement = Object.values(item.system.advancement ?? {}).find(step => step?.type === 'HitPoints');
    for (let i = 1; i <= item.system.levels; i++) {
      const roll = advancement?.value?.[i] ?? (total ? 'avg' : 'max');
      const points = roll === 'max' ? sides : roll === 'avg' ? sides / 2 + 1 : number(roll, '生命骰', 1, sides);
      total += Math.max(1, points + modifier);
    }
  }
  // Recognize fixed bonuses and literal class-level references only.
  for (const [key, multiplier] of [['overall', 1], ['level', level]]) {
    const bonus = hp?.bonuses?.[key];
    if (typeof bonus !== 'string') continue;
    if (/^[+-]?\d+$/.test(bonus)) total += Number(bonus) * multiplier;
    const match = /^@classes\.([\w-]+)\.levels$/.exec(bonus);
    if (match) total += Number(classes.find(item => item.system.identifier === match[1])?.system.levels ?? 0) * multiplier;
  }
  return total;
}

/** Accept one parsed character. Keep ownership, scripts, items and private handouts out of the new game. */
export function readCharacterCard(raw, ruleset) {
  record(raw);
  if (!['coc7', 'dnd5e'].includes(ruleset)) throw new Error('请先选择克苏鲁七版或龙与地下城五版');
  const system = typeof raw.system === 'string' ? null : raw.system;
  const data = record(raw.build ?? system?.build ?? system ?? raw);
  const coc = ruleset === 'coc7';
  const declared = [raw.ruleset, data.ruleset, raw._stats?.systemId, typeof raw.system === 'string' ? raw.system : null];
  const source = record(data.characteristics ?? data.abilities ?? data.attributes);
  const wrongShape = coc ? data.abilities || 'WIS' in source || 'wis' in source : data.characteristics || 'POW' in source || 'pow' in source;
  if (wrongShape || declared.some(id => id != null && id !== 'linshe' && (typeof id !== 'string' || id.toLowerCase() !== ruleset))) {
    throw new Error(`规则不符，请选择${coc ? '克苏鲁七版' : '龙与地下城五版'}的角色卡，或先切换规则`);
  }
  const name = title(data.name ?? raw.name, '姓名');
  if (!name || ['all', 'party'].includes(name)) throw new Error('请先给角色卡填写有效姓名');
  const attributes = readAttributes(source, coc);
  const items = data === system ? raw.items ?? [] : [];
  if (!Array.isArray(items)) throw new Error('角色卡中的条目列表格式有误');
  for (const item of items) record(item);
  if (coc) {
    const occupation = items.find(item => item.type === 'occupation')?.name ?? data.occupation ?? data.infos?.occupation;
    return {
      name, occupation: ruleName('CoC7', title(occupation, '职业')) || '调查员',
      background: description(data.background ?? data.backstory), attributes,
      skills: readCocSkills(data, items, attributes.DEX), luck: number(data.luck ?? data.attribs?.lck?.value ?? attributes.POW, '幸运', 1, 99),
      ...(data.ruleset === 'coc7' && data.allocation !== undefined && { allocation: readAllocation(data.allocation) }),
    };
  }
  const classes = items.filter(item => item.type === 'class');
  const levels = classes.reduce((sum, item) => sum + number(item.system?.levels, '职业等级', 1, 20), 0);
  const level = number(levels || (data.level ?? data.details?.level ?? 1), '角色等级', 1, 20);
  const roles = classes.map(item => ruleName('dnd5e', title(item.name, '职业')));
  const occupation = title(roles.join(' / ') || ruleName('dnd5e', title(data.occupation, '职业')), '职业') || '冒险者';
  const race = items.find(item => ['race', 'species'].includes(item.type))?.name ?? data.ancestry ?? data.details?.race;
  const ancestry = ruleName('dnd5e', title(race, '种族'));
  const origin = items.find(item => item.type === 'background')?.name ?? data.background ?? data.details?.background;
  const background = description(origin ? ruleName('dnd5e', description(origin)) : data.details?.biography?.public);
  const hp = data.attributes?.hp;
  const maxHp = data.maxHp ?? hp?.max ?? classHitPoints(classes, attributes.CON, hp, level);
  return { name, occupation, background, attributes, skills: readDndSkills(data), level,
    ...(data.ruleset === 'dnd5e' && data.training !== undefined && { training: readTraining(data.training) }),
    ...(ancestry && { ancestry }), ...(maxHp != null && { maxHp: number(maxHp, '生命上限', 1, 2000) }) };
}
