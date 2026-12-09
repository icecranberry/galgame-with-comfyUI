import { isTeamMode, teamBonds } from '../bonds.mjs'
import { cardView, fault, MAX_BREAKS } from './collection.mjs'

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const pick = (items, random) => items[Math.floor(random() * items.length)]
const mean = values => values.reduce((sum, value) => sum + value, 0) / values.length

// Server-only, per-mode comfort adjustment. Wins raise pressure slowly; losses
// release it faster. This is bounded feedback, not a rank or a forced win rate.
export function matchingProfile(state, mode) {
  const saved = state.matchmaking?.[mode]
  return { pressure: clamp(Number(saved?.pressure) || 0, -1, 1),
    losses: clamp(Math.trunc(Number(saved?.losses) || 0), 0, 3) }
}

// Called only inside the existing once-only settlement transaction. Old saves
// start neutral; opening packs and collecting more cards never raise pressure.
export function recordMatchResult(state, battle) {
  const { pressure, losses } = matchingProfile(state, battle.mode)
  const royale = battle.mode === 'royale'
  // A five-way free-for-all must not interpret every non-win as a duel loss.
  const delta = royale ? ([.06, .02, -.02, -.06, -.10][battle.result.rank - 1] ?? -.02)
    : battle.result.won ? .04 : -.12
  const comfortable = royale ? battle.result.rank <= 2 : battle.result.won
  state.matchmaking ??= {}
  state.matchmaking[battle.mode] = { pressure: clamp(pressure + delta, -1, 1),
    losses: comfortable ? 0 : Math.min(3, losses + 1) }
}

// Estimate attack AND durability, including the same pre-battle stat modifiers.
// Skills/counters remain surprises: no combat rerolls or counter-picking.
function teamPower(cards, mode, trend) {
  const { bonds } = teamBonds(isTeamMode(mode) ? cards : [])
  const factor = (id, two, three) => {
    const bond = bonds.find(item => item.id === id)
    return bond ? bond.level === 3 ? three : two : 0
  }
  const partners = 1 + factor('partners', .05, .10)
  const stats = Math.sqrt((1 + factor('armored', .08, .15)) * (1 + factor('festival', .08, .15)))
  // A small allowance for non-stat bonds, not a claim to predict skill win rates.
  const utility = 1 + Math.min(3, bonds.filter(b => !['partners', 'armored', 'festival'].includes(b.id)).length) * .035
  return mean(cards.map(card => Math.sqrt(card.atk * card.hp)
    * (card.stamina === 0 ? .75 : 1)
    * (trend === 'festival' && card.lineage === 'festival' ? 1.15 : 1))) * partners * stats * utility
}

function available(pool, players, enemies) {
  const unused = pool.filter(card => !enemies.some(enemy => enemy.id === card.id))
  const unique = unused.filter(card => !players.some(player => player.id === card.id))
  return unique.length ? unique : unused.length ? unused : pool
}

export function matchOpponents(mode, players, pool, random, { trend = null, matching = {} } = {}) {
  if (!pool.length) throw fault('当前没有可对战的卡牌', 409)
  const pressure = clamp(Number(matching.pressure) || 0, -1, 1)
  const losses = clamp(Number(matching.losses) || 0, 0, 3)
  const count = mode === 'royale' ? 4 : players.length
  const growth = mean(players.map(card => ((card.breaks || 0) + (card.isFoil ? 2 : 0)) / (MAX_BREAKS + 2)))
  const development = clamp(growth + pressure * .12 - .04 * losses, 0, 1)
  // Most matches favor the collector. A modest 15% stronger encounter slice
  // disappears after two losses; nothing exceeds normal five-break foil stats.
  const encounter = random()
  const mood = losses >= 2 ? -.10 : encounter < .25 ? -.07 : encounter > .85 ? .06 : 0
  // Team bonds and multi-opponent attrition are stronger than raw stats suggest.
  const comfort = mode === 'duel' ? .84 : .80
  const target = teamPower(players, mode, trend)
    * (comfort + pressure * .07 + mood + (random() - .5) * .04)
  const grown = pool.map(base => cardView(base, {
    breaks: clamp(Math.round(development * MAX_BREAKS - .5 + (random() - .5) * 3), 0, MAX_BREAKS),
    isFoil: random() < .03 + development * .57,
  }))
  // Occasional unupgraded UR encounters advertise the collection from day one.
  // At most one per battle, never forced during loss relief.
  const showcasePool = losses < 2 && random() < .08
    ? available(pool.filter(card => card.rarity === 'UR'), players, []) : []
  const showcase = showcasePool.length ? cardView(pick(showcasePool, random), null) : null
  const candidates = []
  for (let attempt = 0; attempt < 12; attempt++) {
    const enemies = showcase ? [{ ...showcase }] : []
    const themed = isTeamMode(mode) && random() < .10 + development * .25
    while (enemies.length < count) {
      let choices = available(grown, players, enemies)
      if (themed && enemies.length) {
        const related = choices.filter(card => card.lineage === enemies[0].lineage)
        if (related.length) choices = related
      }
      // Budget the remainder so a showcase UR does not drag an entire squad up.
      const spent = enemies.reduce((sum, card) => sum + teamPower([card], 'duel', trend), 0)
      const remaining = Math.max(target * .55, (target * count - spent) / (count - enemies.length))
      const ranked = choices.map(card => ({ card, distance: Math.abs(Math.log(teamPower([card], 'duel', trend) / remaining)) }))
        .sort((a, b) => a.distance - b.distance)
      // Nearest feasible fallback, never the old whole-pool random fallback.
      const band = ranked.filter(item => item.distance <= Math.max(.18, ranked[0].distance + .04))
      enemies.push({ ...pick(band, random).card })
    }
    const distance = Math.abs(Math.log(teamPower(enemies, mode, trend) / target))
    candidates.push({ enemies, distance })
  }
  candidates.sort((a, b) => a.distance - b.distance)
  const close = candidates.filter(item => item.distance <= candidates[0].distance + .035)
  return pick(close, random).enemies.map((card, i) => ({ ...card, key: 'e' + (i + 1), side: 'enemy' }))
}
