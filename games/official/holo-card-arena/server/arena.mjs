import { isTeamMode, teamBonds } from '../bonds.mjs'
import { advantage } from '../classes.mjs'
import { combat } from './combat.mjs'
import { fault } from './collection.mjs'
import { matchOpponents } from './matchmaking.mjs'

export { advantage }
export const isBattleMode = mode => ['duel', 'relay', 'royale'].includes(mode)

export function seeded(seed) {
  let value = seed >>> 0
  return () => {
    value = (value + 0x6d2b79f5) >>> 0
    let n = Math.imul(value ^ (value >>> 15), value | 1)
    n ^= n + Math.imul(n ^ (n >>> 7), n | 61)
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296
  }
}

export function makeFighters(mode, team, pool, seed, { trend = null, matching = {} } = {}) {
  if (!isBattleMode(mode)) throw fault('请选择一种对战模式')
  const count = isTeamMode(mode) ? 3 : 1
  if (team.length < count) throw fault(count === 3 ? '车轮战需要三张不同的出战卡' : '请先开包，再选择一张出战卡')
  const players = team.slice(0, count).map((card, i) => ({ ...card, side: 'player', key: 'p' + (i + 1) }))
  const random = seeded(seed ^ 0xe641c9)
  const enemies = matchOpponents(mode, players, pool, random, { trend, matching })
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
