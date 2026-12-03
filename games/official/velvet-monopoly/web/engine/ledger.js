import { CARD_IDS, PROPERTY_TILES, TERMS } from './catalog.js'
import { changePhase } from './phase.js'

export const clamp = (value, min, max) => Math.max(min, Math.min(max, value))
export const money = (amount) => '¥' + amount.toLocaleString('zh-CN')
export function rollUnit(state) {
  // The seed is part of each save. An action replayed from the same snapshot
  // draws the same cards and events, including a reload midway through a turn.
  let value = state.rng
  value ^= value << 13
  value ^= value >>> 17
  value ^= value << 5
  state.rng = value >>> 0
  return state.rng / 0x100000000
}
export const sample = (state, values) => values[Math.floor(rollUnit(state) * values.length)]
export function note(state, player, kind, text) {
  state.log.push({ seq: ++state.sequence, round: state.round, player, kind, text })
  if (state.log.length > 75) state.log.shift()
}
export function drawCard(state, seat, announce = true) {
  const player = state.players[seat]
  if (player.hand.length >= 4) return false
  const card = sample(state, CARD_IDS)
  player.hand.push(card)
  if (announce) note(state, seat, 'draw', player.name + ' 抽到一张新的道具牌。')
  return true
}
export function pressure(state, seat, delta) {
  const player = state.players[seat]
  const before = player.shame
  player.shame = clamp(player.shame + delta, 0, 100)
  if (before < 100 && player.shame === 100)
    note(state, seat, 'spotlight', player.name + ' 羞耻满格。下次轮到自己时若仍未平复，将暂封道具一轮再恢复镇定。')
  const expression =
    player.shame >= 70 || !player.attireLevel
      ? /慌|紧张|尴尬|动摇|nervous|afraid/i
      : player.shame >= 35 || player.attireLevel <= 2
        ? /羞|红脸|脸红|心动|shy|blush/i
        : player.shame >= 10
          ? /惊|意外|疑|surpris|curiou/i
          : null
  const match =
    expression &&
    Array.isArray(player.expressions) &&
    player.expressions.find((slot) => expression.test(slot.name) && player.portraits?.[slot.id])
  player.emotion = match?.id || 'normal'
}
export function accessory(state, seat) {
  const player = state.players[seat]
  if (player.attireLevel <= 0) return false
  --player.attireLevel
  if (!player.attireLevel)
    note(state, seat, 'spotlight', player.name + ' 的最后一层防线失守。高额房租只认可留影、亲密互动或项圈等抵租条件。')
  pressure(state, seat, 10)
  return true
}
export const holdings = (state, seat) =>
  state.tiles.filter((tile) => tile.type === 'property' && tile.owner === seat)
export const upgradeCost = (tile) => Math.ceil((tile.price * (tile.level === 2 ? 0.55 : 0.4)) / 50) * 50
export function estateValue(tile) {
  if (!tile.level) return 0
  return (
    tile.price +
    (tile.level >= 2 ? upgradeCost({ ...tile, level: 1 }) : 0) +
    (tile.level >= 3 ? upgradeCost({ ...tile, level: 2 }) : 0)
  )
}
export function rentFor(state, tileOrId) {
  const tile = typeof tileOrId === 'object' ? tileOrId : state.tiles[tileOrId]
  if (!tile || tile.type !== 'property' || tile.owner == null) return 0
  const monop = holdings(state, tile.owner).filter((t) => t.group === tile.group).length === 3
  return Math.round((tile.price * [0, 0.2, 0.45, 0.82][tile.level] * (monop ? 1.5 : 1)) / 10) * 10
}
export function netWorth(state, seatOrPlayer) {
  const seat = Number.isInteger(seatOrPlayer) ? seatOrPlayer : state.players.indexOf(seatOrPlayer)
  const player = state.players[seat]
  return (
    player.cash + holdings(state, seat).reduce((value, tile) => value + estateValue(tile), 0) - player.debt
  )
}
export const loanLimit = (state, seat) =>
  6000 + Math.floor(holdings(state, seat).reduce((v, t) => v + estateValue(t), 0) / 2)
export function rankingFor(state, bankrupt) {
  return state.players
    .map((p, player) => {
      const worth = netWorth(state, player)
      return {
        player,
        name: p.name,
        cash: p.cash,
        estate: worth - p.cash + p.debt,
        debt: p.debt,
        netWorth: worth,
      }
    })
    .sort(
      (a, b) =>
        (a.player === bankrupt) - (b.player === bankrupt) ||
        b.netWorth - a.netWorth ||
        b.cash - a.cash ||
        a.player - b.player,
    )
}
export function finishGame(state, reason, bankrupt = null) {
  changePhase(state, 'SETTLE')
  state.decision = null
  state.finishReason = reason
  state.bankrupt = bankrupt
  state.ranking = rankingFor(state, bankrupt)
  note(state, state.ranking[0].player, 'finale', state.ranking[0].name + ' 登上今夜的街区霸主之位！')
}
export function extendEmergencyCredit(state) {
  state.players.forEach((player, seat) => {
    if (player.cash || holdings(state, seat).length) return
    const advance = Math.min(1500, loanLimit(state, seat) - player.debt)
    if (advance <= 0) return
    player.debt += advance
    player.cash += advance
    note(state, seat, 'loan', player.name + ' 现金与地产归零，从剩余授信中借入 ' + money(advance) + ' 周转金。')
  })
}
export function endAction(state, resume = 'endTurn') {
  state.decision = null
  extendEmergencyCredit(state)
  changePhase(state, resume === 'ready' ? 'RESUME' : 'END')
}
export function ask(state, kind, player, title, description, details = {}) {
  changePhase(state, 'ASK')
  state.decision = { kind, player, title, description, human: player === 0, ...details }
}
export function pay(state, payer, payee, amount) {
  const player = state.players[payer],
    need = Math.max(0, amount)
  if (player.cash < need) {
    const owned = holdings(state, payer).sort((a, b) => estateValue(a) - estateValue(b))
    while (player.cash < need && owned.length) {
      const tile = owned.shift()
      const recovered = Math.floor(estateValue(tile) * 0.5)
      player.cash += recovered
      tile.owner = null
      tile.level = 0
      note(
        state,
        payer,
        'liquidate',
        player.name + ' 现金枯竭，只能忍痛以五折 ' + money(recovered) + ' 折卖「' + tile.name + '」顶账。',
      )
    }
  }
  const transferred = Math.min(player.cash, need)
  player.cash -= transferred
  if (payee != null) state.players[payee].cash += transferred
  return transferred
}
export function firstUnownedProperty(state) {
  return PROPERTY_TILES.map((id) => state.tiles[id]).find((t) => t && t.owner == null) || null
}
export function rentCollar(state, payer, owner) {
  const tenant = state.players[payer], landlord = state.players[owner]
  if (tenant.patron?.owner === owner && tenant.patron.through >= tenant.turns) return 'tenant'
  if (landlord.patron?.owner === payer && landlord.patron.through >= landlord.turns) return 'owner'
  return null
}
export function requestRent(state, tile, payer, resume = 'endTurn', always = false) {
  const owner = tile.owner,
    amount = rentFor(state, tile),
    tenant = state.players[payer],
    landlord = state.players[owner],
    collar = rentCollar(state, payer, owner)
  let opening = null
  if (payer === 0 && owner !== 0 && collar !== 'owner' &&
      (tenant.cash < amount + 500 || tenant.attireLevel <= 2 || tenant.shame >= 75 || collar === 'tenant')) {
    const id = collar === 'tenant' ? 'performance' : tenant.shame >= 75 && landlord.profile.stubbornness >= 0.6
      ? 'patron' : landlord.profile.sabotageBias >= 0.55 ? 'performance' : 'portrait'
    const demand = {
      patron: '把这枚丝绒锁扣戴好，往后三轮，经过我门前就停一步。',
      performance: '把手给我。陪我贴近跳完这一支慢舞，今天的账我替你划掉。',
      portrait: '在窗边侧身回眸，等我亲自调整镜头。肯留下这张照片，我就撕掉这部分账单。',
    }[id]
    opening = { id, text: TERMS[id].label, discount: Math.min(100, TERMS[id].discount + (tenant.shame >= 70 ? 10 : 0)), dialogue: demand }
    note(state, owner, 'invitation', landlord.name + ' 拉开门边的绒帘：“' + demand + '”')
  }
  if (!opening && !always && !collar && tile.level < 2 && tenant.cash >= amount && !tenant.hand.includes('veil')) {
    pay(state, payer, owner, amount)
    note(
      state,
      payer,
      'rent',
      tenant.name + ' 向' + state.players[owner].name + ' 付清 ' + money(amount) + ' 房租。',
    )
    endAction(state, resume)
    return
  }
  ask(
    state,
    'rent',
    payer,
    collar ? '项圈震颤 · 履约结账' : '今夜，如何结这笔账？',
    collar === 'tenant'
      ? `${tenant.name} 正戴着 ${state.players[owner].name} 的项圈，在「${tile.name}」须配合房主提出的抵租条件（租金 ${money(amount)}）。`
      : collar === 'owner'
        ? `${state.players[owner].name} 正戴着 ${tenant.name} 的项圈。「${tile.name}」的账单为 ${money(amount)}，房主须接受租客提出的抵租条件。`
        : `${tenant.name} 踏入 ${state.players[owner].name} 名下的「${tile.name}」，账单合计 ${money(amount)}。要干脆付现、拿衣着尊严抵扣，还是签下卖身契？`,
    {
      owner,
      tile: tile.id,
      amount,
      resume,
      collared: Boolean(collar),
      dealId: [state.round, state.turn, state.sequence, payer, owner, tile.id].join('-'),
      human: payer === 0 || owner === 0,
      turns: 0,
      history: [],
      lastOffer: null,
      ...(opening ? { opening } : {}),
    },
  )
}
