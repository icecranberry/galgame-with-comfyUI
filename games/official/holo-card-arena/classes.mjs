export const classNames = { saber: '破锋', caster: '魔导', shielder: '重装', ranger: '游侠', ex: '厄咒' }

const strongAgainst = { saber: 'caster', caster: 'shielder', shielder: 'ranger', ranger: 'saber' }
export function advantage(attacker, defender) {
  return strongAgainst[attacker] === defender ? 1.25 : 1
}

export const curseWeaken = 20
export const curseSpecialistWeaken = 30
export const curseDescription = `第 1、3、5…次出手命中时，使目标下回合攻击降低 ${curseWeaken}%。可净化，与普通衰弱取较强值。`
