import { fifthTargets, fixedDice, hasSkill, skillName, skillRating } from '../../check-rules.js';

const { NumberField, ObjectField } = foundry.data.fields;
const difficulties = { regular: 10, hard: 14, extreme: 18 };
const damageTypes = new Map([
  ['fire', { label: '火焰', color: '#ff9053' }],
  ['frost', { label: '寒霜', color: '#7de7ff' }],
  ['storm', { label: '雷电', color: '#c7a0ff' }],
  ['echo', { label: '回声', color: '#ff94ca' }],
]);

function resolveDamage(actor, kind, raw) {
  if (!Number.isSafeInteger(raw) || raw < 0) throw new Error('原始伤害无效');
  if (!kind) return { kind: '', raw, resistance: 0, value: raw };
  const definition = damageTypes.get(kind);
  if (!definition) throw new Error('此伤害类型未加载');
  const resistance = actor.system.resistances?.[kind] ?? 0;
  if (!Number.isInteger(resistance) || Math.abs(resistance) > 100) throw new Error('抗性必须在 -100 到 100 之间');
  const value = Math.round(raw * (100 - resistance) / 100);
  if (!Number.isSafeInteger(value)) throw new Error('伤害超出数值范围');
  return { kind, label: definition.label, color: definition.color, raw, resistance, value };
}
const labels = { critical: '大成功', extreme: '极难成功', hard: '困难成功', regular: '通过', failure: '失败', fumble: '大失败' };

class Investigator extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    return {
      hp: new NumberField({ initial: 10 }),
      san: new NumberField({ initial: data => data.ruleset === 'dnd5e' ? Math.min(99, (data.attributes?.WIS ?? 10) * 5) : 50 }),
      mp: new NumberField({ initial: 10 }),
      attributes: new ObjectField({ initial: { DEX: 50, POW: 50 } }),
      resistances: new ObjectField({ initial: {} }),
      skills: new ObjectField({ initial: { 侦查: 50, 聆听: 50, 图书馆: 40, 话术: 40, 心理学: 30, 急救: 30 } }),
    };
  }
}

function canAct(actor, skill) {
  const system = actor?.system;
  return !!system && !system.outOfAction && system.hp > 0 && system.san > 0 && (!skill || hasSkill(actor, skill));
}

// The tactical table owns free rolls. Story prompts and item consumption still
// go through the narrative engine so a second window cannot resolve them twice.
class InvestigatorActor extends foundry.documents.Actor {
  async rollSkill(skill, { difficulty = 'regular', dice = skill === '理智' ? 'd100' : 'd20', mode = 'normal',
    create = true, token, rollMode, notify = true } = {}) {
    if (!canAct(this)) throw new Error('已退场角色不能检定');
    const { ruleset } = this.system;
    const locked = fixedDice(ruleset, skill);
    if (locked) dice = locked;
    const bonus = ruleset === 'coc7' && mode === 'bonus';
    if (locked === 'd100' && !bonus) mode = 'normal';
    const validMode = dice === 'd20' ? ['normal', 'advantage', 'disadvantage'].includes(mode) : mode === 'normal' || bonus;
    if (!hasSkill(this, skill) || !Object.hasOwn(difficulties, difficulty) ||
        !['d20', 'd100'].includes(dice) || !validMode) throw new Error('检定技能、难度或骰型无效');
    const displaySkill = skillName(this, skill);
    const rating = skillRating(this, skill);
    const value = Math.min(99, rating);
    // Both percentile candidates share one units die. Blocks 0–9 plus 1–10
    // cover 01–100, with 00 counting as 100 even when the other die is 10.
    const percentile = bonus ? '(2d10kl1 - 1) * 10 + 1d10' : '1d100';
    const formula = dice === 'd100' ? percentile : { normal: '1d20', advantage: '2d20kh1', disadvantage: '2d20kl1' }[mode];
    const roll = await new Roll(formula).evaluate();
    const raw = roll.total;
    const modifier = locked === 'd20' ? rating : dice === 'd20' ? Math.floor((value - 50) / 10) : 0;
    const total = raw + modifier;
    let target, rank, success;
    if (dice === 'd100') {
      target = Math.floor(value / { regular: 1, hard: 2, extreme: 5 }[difficulty]);
      const fumble = raw >= (locked && value >= 50 ? 100 : 96);
      rank = raw === 1 ? 'critical' : fumble ? 'fumble' : raw <= Math.floor(value / 5) ? 'extreme' :
        raw <= Math.floor(value / 2) ? 'hard' : raw <= value ? 'regular' : 'failure';
      success = raw === 1 || (!fumble && raw <= target);
    } else if (locked === 'd20') {
      target = fifthTargets[difficulty];
      success = total >= target;
      rank = success ? 'regular' : 'failure';
    } else {
      target = difficulties[difficulty];
      success = raw === 20 || (raw !== 1 && total >= target);
      rank = raw === 20 ? 'critical' : raw === 1 ? 'fumble' : success ? 'regular' : 'failure';
    }
    const result = { value: raw, modifier, total, target, skill, displaySkill, difficulty, mode, dice, rank, success };
    const label = !success && !['failure', 'fumble'].includes(rank) ? '未达难度' : labels[rank];
    let prefix = dice.toUpperCase() + '　';
    if (mode !== 'normal') {
      const [first, units] = roll.dice;
      const candidates = first.results.map(die => bonus ? (die.result - 1) * 10 + units.total : die.result);
      const method = { bonus: '奖励骰', advantage: '优势', disadvantage: '劣势' }[mode];
      prefix += `${method} ${candidates.join('、')} → `;
    }
    const content = locked === 'd20'
      ? `${prefix}${raw} ${modifier < 0 ? '−' : '+'} ${Math.abs(modifier)} = ${total} · 难度 ${target} · ${label}`
      : prefix + total + ' / ' + target + ' · ' + label;
    if (create) await roll.toMessage({ speaker: ChatMessage.getSpeaker({ actor: this, token }),
      flavor: displaySkill, content, flags: { linshe: { check: result } } }, { rollMode });
    if (notify) Hooks.callAll('linsheSkillCheck', this, result, roll);
    return { ...result, roll, content };
  }
}

Hooks.once('init', () => {
  if (game.linshe?.campaign) {
    game.settings.register('linshe', 'storyAtmosphere', {
      name: '战术地图跟随公开叙事的天气和光色', scope: 'user', type: Boolean, default: true, config: true,
    });
    game.settings.register('linshe', 'storyCamera', {
      name: '跟随公开叙事，将镜头移向指定调查员', scope: 'user', type: Boolean, default: false, config: true,
    });
    game.settings.register('linshe', 'sharePositions', {
      name: '向剧情 AI 提供公开调查员的位置、距离和墙门遮挡', scope: 'user', type: Boolean, default: false, config: true,
    });
  }
  CONFIG.Actor.dataModels.investigator = Investigator;
  CONFIG.Actor.documentClass = InvestigatorActor;
  CONFIG.Combat.initiative = { formula: '@attributes.DEX', decimals: 0 };
  game.system.api = { Investigator, InvestigatorActor, damageTypes, resolveDamage, canAct };
});
