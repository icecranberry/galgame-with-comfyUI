// Story and quest receipts keep the requested skill key. Only the label and
// the actual modifier use the corresponding fifth-edition skill.
export const dndAliases = {
  侦查: '调查', 图书馆: '历史', 聆听: '察觉', 话术: '欺瞒', 说服: '游说', 心理学: '洞悉',
  格斗: '运动', 闪避: '体操', 急救: '医药', 神秘学: '奥秘', 锁匠: '巧手', 潜行: '隐匿',
};
export const difficultyKeys = ['regular', 'hard', 'extreme'];
export const fifthTargets = { regular: 10, hard: 15, extreme: 20 };
const difficulties = ['普通', '困难', '极难'];
const d20Modes = [
  { label: 'D20', dice: 'd20', mode: 'normal' },
  { label: 'D20 优势', dice: 'd20', mode: 'advantage' },
  { label: 'D20 劣势', dice: 'd20', mode: 'disadvantage' },
];
const percentile = { label: 'D100', dice: 'd100', mode: 'normal' };

export function difficultyLabels(ruleset) {
  if (ruleset === 'coc7') return ['普通 · 技能值', '困难 · 一半', '极难 · 五分之一'];
  if (ruleset === 'dnd5e') return difficulties.map((label, i) => `${label} · ${fifthTargets[difficultyKeys[i]]}`);
  return difficulties;
}

export function checkModes(ruleset) {
  if (ruleset === 'dnd5e') return d20Modes;
  if (ruleset === 'coc7') return [percentile];
  return [...d20Modes, percentile];
}

export function fixedDice(ruleset, skill) {
  if (ruleset === 'coc7') return 'd100';
  if (ruleset === 'dnd5e') return skill === '理智' ? 'd100' : 'd20';
}

export function skillName(actor, skill) {
  return actor?.system?.ruleset === 'dnd5e' && Object.hasOwn(dndAliases, skill) ? dndAliases[skill] : skill;
}

export function skillRating(actor, skill) {
  const system = actor.system;
  if (skill === '理智') return system.san;
  if (system.ruleset === 'dnd5e') return skill === '幸运' ? 0 : system.skillModifiers?.[skillName(actor, skill)];
  if (skill === '幸运') return system.ruleset === 'coc7' ? system.build?.luck ?? system.attributes?.POW : system.attributes?.POW;
  return system.skills?.[skill];
}

export function hasSkill(actor, skill) {
  const value = skillRating(actor, skill);
  return Number.isInteger(value) && (value > 0 || fixedDice(actor.system.ruleset, skill) === 'd20');
}

export function skillChoices(actor, extras = false) {
  const system = actor?.system;
  if (!system) return [];
  const skills = Object.keys((system.ruleset === 'dnd5e' ? system.skillModifiers : system.skills) ?? {});
  if (extras) skills.push('幸运', '理智');
  return Array.from(new Set(skills)).filter(skill => hasSkill(actor, skill)).map(skill => {
    const value = skillRating(actor, skill);
    const sign = fixedDice(system.ruleset, skill) === 'd20' && value >= 0 ? '+' : '';
    const note = system.ruleset === 'dnd5e' && skill === '理智' ? ' · D100' : '';
    return [skill, `${skill} ${sign}${value}${note}`];
  });
}

// Pre-ruleset worlds used percentile checks for map investigations.
export function investigationDice(actor, skill) {
  return fixedDice(actor.system.ruleset, skill) ?? 'd100';
}

// The station's optional comparison evaluates the same die, never a new Roll.
export function percentileResult(raw, rating, difficulty, locked) {
  const value = Math.min(99, rating);
  const target = Math.floor(value / { regular: 1, hard: 2, extreme: 5 }[difficulty]);
  const fumble = raw >= (locked && value >= 50 ? 100 : 96);
  const rank = raw === 1 ? 'critical' : fumble ? 'fumble' : raw <= Math.floor(value / 5) ? 'extreme' :
    raw <= Math.floor(value / 2) ? 'hard' : raw <= value ? 'regular' : 'failure';
  return { target, rank, success: raw === 1 || (!fumble && raw <= target) };
}

export function initiativeFormula(actor) {
  if (game.system.id === 'linshe' && actor?.system?.ruleset === 'dnd5e') {
    const bonus = Math.floor((actor.system.attributes?.DEX - 10) / 2);
    if (Number.isInteger(bonus)) return `1d20${bonus >= 0 ? '+' : ''}${bonus}`;
  }
  return CONFIG.Combat.initiative?.formula || '1d20';
}
