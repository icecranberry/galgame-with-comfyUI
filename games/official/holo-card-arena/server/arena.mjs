import { isTeamMode, teamBonds } from '../bonds.mjs'
import { combat } from './combat.mjs'
import { fault } from './collection.mjs'

export function seeded(seed) {
  let value = seed >>> 0
  return () => {
    value = (value + 0x6d2b79f5) >>> 0
    let n = Math.imul(value ^ (value >>> 15), value | 1)
    n ^= n + Math.imul(n ^ (n >>> 7), n | 61)
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296
  }
}

const STRONG = { saber: 'caster', caster: 'shielder', shielder: 'ranger', ranger: 'saber' }
export function advantage(attacker, defender) {
  return attacker === 'ex' ? 1.10 : STRONG[attacker] === defender ? 1.25 : 1
}
const pick = (items, random) => items[Math.floor(random() * items.length)]

export function makeFighters(mode, team, pool, seed, { stage = 1, trend = null } = {}) {
  if (!['duel', 'relay', 'royale', 'cup'].includes(mode)) throw fault('请选择一种对战模式')
  const count = isTeamMode(mode) ? 3 : 1
  if (team.length < count) throw fault(count === 3 ? '车轮战需要三张不同的出战卡' : '请先开包，再选择一张出战卡')
  const players = team.slice(0, count).map((card, i) => ({ ...card, side: 'player', key: 'p' + (i + 1) }))
  const random = seeded(seed ^ 0xe641c9)
  const enemies = []
  const countEnemies = mode === 'royale' ? 4 : count
  for (let i = 0; i < countEnemies; i++) {
    const opponent = players[i % count]
    const skillBand = pool.filter(card => Math.abs(card.atk / opponent.atk - 1) < 0.24)
    let band = skillBand.length ? skillBand : pool
    if (mode === 'cup') {
      const tiers = [['N', 'R'], ['SR', 'SSR'], ['UR']][stage - 1]
      band = pool.filter(card => tiers.includes(card.rarity))
      if (stage >= 2 && enemies.length) {
        const themed = band.filter(card => card.lineage === enemies[0].lineage && !enemies.some(e => e.id === card.id))
        if (themed.length) band = themed
      }
    }
    const unused = band.filter(card => !enemies.some(enemy => enemy.id === card.id))
    const unique = unused.filter(card => !players.some(player => player.id === card.id))
    const card = pick(unique.length ? unique : unused.length ? unused : band, random)
    const veteran = mode === 'cup' && stage === 3
    enemies.push({ ...card, ...(veteran ? { atk: Math.round(card.atk * 1.25 * 1.1),
      hp: Math.round(card.hp * 1.25 * 1.1), breaks: 5, isFoil: true } : {}), key: 'e' + (i + 1), side: 'enemy' })
  }
  const fighters = [...players, ...enemies]
  for (const side of [players, enemies]) {
    const { bonds } = teamBonds(isTeamMode(mode) ? side : [])
    const factor = (id, two, three) => {
      const bond = bonds.find(b => b.id === id)
      return bond ? bond.level === 3 ? three : two : 0
    }
    for (const card of side) {
      card.advantageBonus = factor('balanced', .1, .1)
      const heat = card.stamina === 0 ? .75 : 1
      const theme = trend === 'festival' && card.lineage === 'festival' ? 1.15 : 1
      const partners = 1 + factor('partners', .05, .10)
      card.atk = Math.round(card.atk * heat * theme * partners * (1 + factor('armored', .08, .15)))
      card.hp = Math.round(card.hp * heat * theme * partners * (1 + factor('festival', .08, .15)))
    }
  }
  return fighters
}

export function simulate(mode, fighters, seed) {
  return combat(mode, fighters, seeded(seed), advantage)
}
