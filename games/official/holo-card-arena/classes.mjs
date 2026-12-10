export const classNames = { saber: '破锋', caster: '魔导', shielder: '重装', ranger: '游侠', ex: '厄咒' }

export const strongAgainst = {
  caster: 'shielder',
  shielder: 'ranger',
  ranger: 'caster',
}
export function advantage(attacker, defender) {
  if (attacker === 'ex' || defender === 'ex') return 1.1
  return strongAgainst[attacker] === defender ? 1.25 : 1
}

// 三色均衡只增强三角克制；涉及厄咒（含内战）的双向增伤固定为 ×1.1。
export function teamAdvantageBonus(attacker, defender, bonus = 0) {
  return strongAgainst[attacker] === defender && advantage(attacker, defender) > 1 ? bonus : 0
}

export const casterAttackStep = 4
export const casterAttackCap = 16
export const casterSpecialistAttackCap = 24
export const casterEchoDamage = 42
export const casterEchoPierce = 75
export const casterEchoDescription = `出手的首段攻击命中时，与该段攻击一同结算「奥术回响」，追加相当于当前攻击力 ${casterEchoDamage}% 的伤害。回响无需再次判定命中，并穿透 ${casterEchoPierce}% 的护盾与减伤。`
export const casterDescription = `每次出手前，攻击力提高 ${casterAttackStep}%，最多累计提高 ${casterAttackCap}%。${casterEchoDescription}`
export const casterSpecialistDescription = `全队共享叠攻进度，每次出手前攻击力提高 ${casterAttackStep}%，最多累计提高 ${casterSpecialistAttackCap}%。${casterEchoDescription}`

export const curseWeaken = 20
export const curseSpecialistWeaken = 30
export const curseDescription = `第 1、3、5…次出手命中时，使目标下回合攻击降低 ${curseWeaken}%。可净化，与普通衰弱取较强值。`
