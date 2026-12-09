export const classNames = { saber: '破锋', caster: '魔导', shielder: '重装', ranger: '游侠', ex: '厄咒' }

const strongAgainst = {
  caster: 'shielder',
  shielder: 'ranger',
  ranger: 'caster',
}
// The ranger already dominates caster through initiative, dodge, and follow-up attacks.
// Keep its class identity, but tune this one matchup multiplier independently.
const matchupMultipliers = { ranger: { caster: 0.7 } }
export function advantage(attacker, defender) {
  if (attacker === 'ex' || defender === 'ex') return 1.1
  const matchup = matchupMultipliers[attacker]?.[defender]
  if (matchup !== undefined) return matchup
  return strongAgainst[attacker] === defender ? 1.25 : 1
}

// 三色均衡只增强三角克制；涉及厄咒（含内战）的双向增伤固定为 ×1.1。
export function teamAdvantageBonus(attacker, defender, bonus = 0) {
  return strongAgainst[attacker] === defender && advantage(attacker, defender) > 1 ? bonus : 0
}

export const casterAttackStep = 4
export const casterAttackCap = 16
export const casterSpecialistAttackCap = 24
export const casterDescription = `每次出手前，攻击力提高 ${casterAttackStep}%，最多累计提高 ${casterAttackCap}%。`
export const casterSpecialistDescription = `全队共享叠攻进度，每次出手前攻击力提高 ${casterAttackStep}%，最多累计提高 ${casterSpecialistAttackCap}%。`

export const curseWeaken = 20
export const curseSpecialistWeaken = 30
export const curseDescription = `第 1、3、5…次出手命中时，使目标下回合攻击降低 ${curseWeaken}%。可净化，与普通衰弱取较强值。`
