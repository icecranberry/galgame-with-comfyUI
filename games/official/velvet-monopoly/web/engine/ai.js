import { TILE_COUNT } from './catalog.js'
import { cardTargets } from './cards.js'
import { legalChoices } from './decisions.js'
import { estateValue, holdings, netWorth, rentFor, rollUnit, upgradeCost } from './ledger.js'

function districtPriority(state, tile, seat) {
  const owned = holdings(state, seat)
  if (owned.filter((t) => t.group === tile.group).length === 2) return 4000
  const [leader] = state.players.map((_, i) => i).filter((i) => i !== seat)
    .sort((a, b) => netWorth(state, b) - netWorth(state, a))
  const rivals = holdings(state, leader).filter((t) => t.group === tile.group)
  return rivals.length >= 2 ? 2400 : 0
}

function destinationValue(state, tile, seat) {
  const p = state.players[seat]
  if (tile.trap && tile.trap.owner !== seat) return -1800
  if (tile.type === 'property') {
    if (tile.owner == null) {
      if (p.cash < tile.price) return -80
      return (
        750 +
        districtPriority(state, tile, seat) +
        480 * p.profile.buyAggression +
        (tile.group === p.profile.favoriteGroup ? 850 : 0) +
        380 * holdings(state, seat).filter((t) => t.group === tile.group).length
      )
    }
    if (tile.owner === seat)
      return tile.level < 3 && p.cash > upgradeCost(tile) ? 700 * p.profile.upgradeBias : 0
    return -rentFor(state, tile)
  }
  if (tile.type === 'jail') return -1200
  if (tile.type === 'ticket') return -750
  if (tile.type === 'tax') return p.attireLevel <= 1 ? 750 : -p.attireLevel * 220
  if (tile.type === 'bonus') return 950
  if (tile.type === 'shop') return p.hand.length < 3 ? 720 : 120
  if (tile.type === 'robin') return 780
  if (tile.type === 'warp') return 860
  if (tile.type === 'dare') return 680
  if (tile.type === 'heal') return p.attireLevel < 3 || p.shame > 45 ? 650 : 320
  if (tile.type === 'auction') return 420
  return tile.type === 'start' ? 750 : 480
}

function targetValue(state, id, target) {
  const seat = state.turn,
    player = state.players[seat],
    rival = state.players[target.value]
  if (id === 'dice') {
    const travel = Array.from(
      { length: target.value },
      (_, step) => state.tiles[(player.position + step + 1) % TILE_COUNT],
    )
    const intercept = travel.findIndex((t) => t.trap && t.trap.owner !== seat)
    const path = intercept < 0 ? travel : travel.slice(0, intercept + 1)
    return destinationValue(state, path.at(-1), seat) + (path.some((t) => !t.id) ? 1050 : 0)
  }
  if (id === 'incense') {
    const tile = state.tiles[target.value]
    const nearby = state.players.filter(
      (p, i) =>
        i !== seat && (tile.id - p.position + TILE_COUNT) % TILE_COUNT > 0 && (tile.id - p.position + TILE_COUNT) % TILE_COUNT <= 7,
    ).length
    return 260 * nearby + (tile.owner === seat ? rentFor(state, tile) * 0.65 : 0)
  }
  if (id === 'deed') {
    const tile = state.tiles[target.value]
    return estateValue(tile) * 0.65 + districtPriority(state, tile, seat)
  }
  if (id === 'photo') return 1100
  if (id === 'invite')
    return (Math.max(0, ...holdings(state, seat).map((t) => rentFor(state, t))) + rival.cash * 0.04) *
      (rival.hand.includes('veil') ? 0.25 : 1)
  if (id === 'swap') {
    const aheadRival = destinationValue(state, state.tiles[(rival.position + 4) % TILE_COUNT], seat)
    return 320 + aheadRival * 0.35 + (rival.position < 5 && player.position > 15 ? 450 : 0)
  }
  if (id === 'collar') {
    if (rival.patron?.owner === seat && rival.patron.through >= rival.turns + 1) return 0
    return 880 + (rival.cash > 2000 ? 220 : 120) + (rival.hand.includes('veil') ? 350 : 0)
  }
  if (id === 'veil') return (4 - player.attireLevel) * 320 + (player.fogThrough >= player.turns ? 520 : 0)
  if (id === 'robin') return Math.max(1200, Math.round(rival.cash * 0.2))
  return 260 + Math.max(0, netWorth(state, target.value)) / 80
}

function bestCard(state, rand) {
  const player = state.players[state.turn],
    bias = player.profile.sabotageBias
  if (rand > 0.36 + bias * 0.58 && player.hand.length < 4) return null
  const picks = []
  for (const card of new Set(player.hand)) {
    for (const target of cardTargets(state, card)) {
      const base = targetValue(state, card, target)
      const value = base * (card === 'dice' || card === 'veil' ? 1 : 0.6 + bias)
      if (value > 0) picks.push({ card, target, value })
    }
  }
  return picks.sort((a, b) => b.value - a.value)[0]
}

function preferredOption(state, rand) {
  const d = state.decision,
    p = state.players[d.player],
    profile = p.profile
  const t = state.tiles[d.tile]
  switch (d.kind) {
    case 'purchase': {
      const matching = t.group === profile.favoriteGroup
      const reserve = 1500 * (1 - profile.buyAggression) + (state.round > state.roundLimit - 4 ? 250 : 500)
      if (p.cash >= t.price && districtPriority(state, t, d.player)) {
        return p.cash >= t.price + upgradeCost(t) + reserve && rand < profile.upgradeBias ? 'suite' : 'buy'
      }
      if (p.cash < t.price + reserve && !matching) return 'pass'
      if (p.cash >= t.price + upgradeCost(t) + reserve && rand < profile.upgradeBias + (matching ? 0.18 : 0))
        return 'suite'
      return rand < 0.45 + profile.buyAggression * 0.5 + (matching ? 0.15 : 0) ? 'buy' : 'pass'
    }
    case 'upgrade':
      return p.cash > upgradeCost(t) + 1000 * (1 - profile.buyAggression) &&
        rand < 0.34 + profile.upgradeBias * 0.65
        ? 'upgrade'
        : 'pass'
    case 'rent':
      if (p.hand.includes('veil') && d.amount > 1000) return 'veil_free'
      if (p.cash < d.amount && profile.loanTolerance > 0.5 && p.shame > 55) return 'loan'
      if (p.cash < d.amount + 700 || (d.amount > 1100 && rand > profile.stubbornness)) return 'negotiate'
      return 'cash'
    case 'negotiation':
      if (p.shame > 65 && p.attireLevel) return 'accessory'
      if (profile.stubbornness < 0.5 || p.cash < d.amount * 0.3) return 'performance'
      return 'portrait'
    case 'offer':
      return d.lastOffer.acceptable === false ? 'back' : 'accept'
    case 'jail':
      if (state.round > state.roundLimit - 5 && p.cash > 5500) return 'bail'
      if (p.attireLevel >= 3 && rand < profile.buyAggression) return 'accessory'
      return p.jailTurns === 1 ? 'wait' : 'favor'
    case 'tax':
      if (p.hand.includes('veil') && (d.amount || 0) >= 1350) return 'veil_free'
      return p.attireLevel >= 3 && p.cash < 4500 ? 'strip_tax' : 'cash'
    case 'ticket':
      if (p.hand.includes('veil')) return 'veil_free'
      if (p.cash >= 3600) return 'cash'
      return p.hand.length ? 'bribe' : 'retreat'
    case 'shop':
      if (p.hand.length >= 4) return 'pass'
      return p.cash >= 2200 ? 'buy_0' : p.attireLevel >= 3 ? 'strip_0' : 'pass'
    case 'bonus':
      return p.hand.length < 3 && rand > 0.45 ? 'bundle' : 'cash'
    case 'heal':
      return p.attireLevel <= 2 || p.shame >= 50 ? 'mend' : 'tempt'
    case 'dare': {
      const target = [0, 1, 2, 3]
        .filter((s) => s !== d.player)
        .sort((a, b) => state.players[b].cash - state.players[a].cash)[0]
      return 'rival_' + target
    }
    case 'dare_reply':
      return p.attireLevel >= 3 && p.cash < 3000 ? 'strip_dare' : p.cash >= 1600 ? 'pay_dare' : 'pose_dare'
    case 'snapshot':
      return p.shame < 75 || p.cash < 2500 ? 'pose' : 'hush'
    case 'warp': {
      const open = state.tiles.filter((tile) => tile.type === 'property' && tile.owner == null && p.cash >= tile.price)
        .sort((a, b) => destinationValue(state, b, d.player) - destinationValue(state, a, d.player))[0]
      if (open && districtPriority(state, open, d.player)) return 'warp_self_' + open.id
      const bestMine = holdings(state, d.player).sort((a, b) => rentFor(state, b) - rentFor(state, a))[0]
      const richRival = [0, 1, 2, 3]
        .filter((s) => s !== d.player && !state.players[s].jailTurns)
        .sort((a, b) => state.players[b].cash - state.players[a].cash)[0]
      if (bestMine && richRival != null && rentFor(state, bestMine) >= 900)
        return 'warp_' + richRival + '_' + bestMine.id
      if (open) return 'warp_self_' + open.id
      return 'warp_self_6'
    }
    case 'chaos': {
      const target = [0, 1, 2, 3].find((s) => s !== d.player && state.players[s].position < 7)
      return target != null && rand > 0.5 ? 'swap_' + target : 'draw_chaos'
    }
    case 'auction':
      return 'bid_pass'
    case 'photo':
      return rand > 0.28 + profile.stubbornness * 0.35 ? 'accept' : 'decline'
    case 'news':
      return 'headline'
    case 'robin':
      return 'collect'
    case 'wheel':
      return 'spin'
    case 'fate':
      return 'reveal'
    default:
      return null
  }
}

export function aiDecision(state) {
  const preview = { rng: (state.rng ^ Math.imul(state.sequence + 1, 0x85ebca6b)) >>> 0 || 1 }
  const rand = rollUnit(preview)
  if (state.phase === 'choice') {
    const options = legalChoices(state).filter((o) => !o.disabled)
    const wanted = preferredOption(state, rand)
    const choice =
      [wanted, 'negotiate', 'pass', 'bid_pass'].map((id) => options.find((o) => o.id === id)).find(Boolean) ||
      options[0]
    return { type: 'choice', id: choice.id }
  }
  if (state.phase === 'ready') {
    const pick = bestCard(state, rand)
    if (pick) return { type: 'card', card: pick.card, target: pick.target }
  }
  return { type: 'advance' }
}
