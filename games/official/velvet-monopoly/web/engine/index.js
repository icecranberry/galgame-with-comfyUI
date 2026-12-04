import {
  ATTIRE_NAMES,
  CARD_IDS,
  CARDS,
  EDGE_STEP,
  GROUPS,
  PROPERTY_TILES,
  ROUND_LIMIT,
  TILE_COUNT,
  createTiles,
  profileFor,
} from './catalog.js'
import { cardTargets, useCard } from './cards.js'
import { choose, legalChoices, recordOfferReply } from './decisions.js'
import { drawCard, holdings, netWorth, note, rankingFor, rentFor } from './ledger.js'
import { advance } from './turns.js'

export { ATTIRE_NAMES, CARD_IDS, CARDS, EDGE_STEP, GROUPS, PROPERTY_TILES, ROUND_LIMIT, TILE_COUNT }
export { advance, aiDecision, cardTargets, choose, legalChoices, netWorth, recordOfferReply, rentFor, useCard }
import { aiDecision } from './ai.js'

function castMember(input, seat, profile) {
  const player = {
    name: String(input.name).trim(),
    avatar: input.avatar || '',
    portrait: input.portrait || input.avatar || '',
    portraits: {},
    expressions: Array.isArray(input.expressions) ? structuredClone(input.expressions) : [],
    position: 0,
    cash: 10000,
    attireLevel: 4,
    shame: 0,
    debt: 0,
    turns: 0,
    jailTurns: 0,
    fogThrough: -1,
    patron: null,
    hand: [],
    profile: profileFor(profile, seat),
  }
  player.portraits = { ...(player.portraits || {}) }
  if (Array.isArray(player.expressions)) {
    for (const entry of player.expressions) {
      if (typeof entry?.id === 'string' && typeof entry.url === 'string' && entry.url)
        player.portraits[entry.id] = entry.url
    }
  }
  if (!player.portraits.normal) player.portraits.normal = player.portrait || player.avatar || ''
  player.emotion = 'normal'
  return player
}

export function createGame({ players, boardThemes, aiProfiles, seed, roundLimit = ROUND_LIMIT } = {}) {
  if (!Array.isArray(players) || players.length !== 4) throw new Error('本局需要一位玩家和三位邻舍来客。')
  if (![10, ROUND_LIMIT].includes(roundLimit)) throw new Error('请选择 10 轮或 18 轮赛制。')
  const cast = Array.from(players, (p, i) =>
    castMember(
      p,
      i,
      i && Array.isArray(aiProfiles)
        ? (aiProfiles.find((a) => a?.name === p?.name) ?? aiProfiles[i - 1])
        : null,
    ),
  )
  if (new Set(cast.map((p) => p.name)).size !== 4) throw new Error('四位参局者的名字需要互不相同。')
  const entropy = seed ?? crypto.getRandomValues(new Uint32Array(1))[0]
  const state = {
    version: 2,
    players: cast,
    tiles: createTiles(boardThemes),
    round: 1,
    roundLimit,
    turn: 0,
    phase: 'ready',
    rng: Number(entropy) >>> 0 || 0x9e3779b9,
    sequence: 0,
    log: [],
    decision: null,
    move: null,
    lastRoll: null,
    cardPlayed: false,
    controlledSteps: null,
    ranking: [],
    finishReason: null,
    bankrupt: null,
  }
  for (let seat = 0; seat < 4; seat++) {
    drawCard(state, seat, false)
    drawCard(state, seat, false)
  }
  note(state, 0, 'start', '入座完毕。每人 ¥10,000 筹码与两张黑市道具，由你率先掷骰。')
  return state
}

const integer = (n, min, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(n) && n >= min && n <= max
const seatId = (n) => integer(n, 0, 3)
const tileId = (n) => integer(n, 0, TILE_COUNT - 1)
const object = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)
const text = (value) => typeof value === 'string' && Boolean(value.trim())
const all = (arr, valid) => Array.isArray(arr) && Array.from(arr).every(valid)

function validProfile(profile) {
  if (
    !object(profile) ||
    !integer(profile.favoriteGroup, 0, 3) ||
    !text(profile.introTaunt) ||
    !all(profile.stripReactions, text) ||
    profile.stripReactions.length !== 2
  )
    return false
  return ['buyAggression', 'upgradeBias', 'sabotageBias', 'stubbornness', 'loanTolerance'].every(
    (k) => Number.isFinite(profile[k]) && profile[k] >= 0 && profile[k] <= 1,
  )
}

function validGuest(p) {
  return (
    object(p) &&
    text(p.name) &&
    tileId(p.position) &&
    integer(p.cash, 0) &&
    integer(p.attireLevel, 0, 4) &&
    integer(p.shame, 0, 100) &&
    integer(p.debt, 0) &&
    integer(p.turns, 0, ROUND_LIMIT) &&
    integer(p.jailTurns, 0, 2) &&
    integer(p.fogThrough, -1, ROUND_LIMIT + 3) &&
    (!p.patron || (seatId(p.patron.owner) && integer(p.patron.through, 0, ROUND_LIMIT + 4))) &&
    validProfile(p.profile) &&
    all(p.hand, (c) => CARD_IDS.includes(c)) &&
    p.hand.length <= 4 &&
    (p.portraits == null ||
      (object(p.portraits) && Object.values(p.portraits).every((url) => typeof url === 'string'))) &&
    (p.expressions == null || all(p.expressions, (s) => object(s) && text(s.id) && text(s.url)))
  )
}

const board = createTiles()
const decisions = [
  'purchase',
  'upgrade',
  'jail',
  'fate',
  'wheel',
  'tax',
  'auction',
  'rent',
  'negotiation',
  'offer',
  'moment',
  'photo',
  'shop',
  'news',
  'bonus',
  'heal',
  'dare',
  'dare_reply',
  'robin',
  'snapshot',
  'warp',
  'ticket',
  'chaos',
]

function validDecision(saved) {
  const d = saved.decision
  if (
    !object(d) ||
    !decisions.includes(d.kind) ||
    !seatId(d.player) ||
    !text(d.title) ||
    !text(d.description)
  )
    return false
  const moment = d.kind === 'moment'
  const kind = moment ? d.source : d.kind
  if (moment && (!['contract', 'photo', 'heal', 'snapshot', 'dare_reply'].includes(kind) || !text(d.dialogue))) return false
  const rent = ['rent', 'offer', 'negotiation', 'contract'].includes(kind)
  const crossTurn = rent || kind === 'photo' || kind === 'dare_reply'
  const warpedCaller = seatId(d.caller) && d.caller === saved.turn
  if (d.human !== (d.player === 0 || (rent && d.owner === 0))) return false
  if (crossTurn) {
    if (!seatId(d.owner) || d.owner === d.player || !['ready', 'endTurn'].includes(d.resume)) return false
    if (kind === 'dare_reply') {
      if (d.owner !== saved.turn && !warpedCaller) return false
    } else if (d.resume === 'ready' ? d.owner !== saved.turn : d.player !== saved.turn && !warpedCaller)
      return false
  } else if (d.kind !== 'auction' && d.player !== saved.turn && !warpedCaller) return false
  if (kind === 'photo') return d.resume === 'ready'
  const tile = saved.tiles[d.tile]
  if (!tileId(d.tile)) return false
  if (kind === 'dare_reply') return tile.type === 'dare' && (moment || integer(d.amount, 0))
  if (rent) {
    if (
      d.owner !== tile.owner ||
      tile.type !== 'property' ||
      d.amount !== rentFor(saved, tile) ||
      !integer(d.turns, 0, 3) ||
      !all(d.history, (h) => object(h) && seatId(h.speaker) && text(h.text)) ||
      d.history.length > (moment && d.lastOffer?.byOwner ? 8 : 6)
    )
      return false
    if ((d.kind === 'offer' || moment) && !object(d.lastOffer)) return false
    if (d.opening && (d.player !== 0 || d.owner === 0 || !['patron', 'portrait', 'performance'].includes(d.opening.id) ||
        !text(d.opening.text) || !text(d.opening.dialogue) || !integer(d.opening.discount, 0, 100))) return false
    if (
      d.lastOffer &&
      (!['accessory', 'portrait', 'performance', 'patron', 'custom'].includes(d.lastOffer.id) ||
        !integer(d.lastOffer.discount, 0, 100) ||
        !text(d.lastOffer.text))
    )
      return false
    return true
  }
  if (d.kind === 'shop') {
    return (
      tile.type === 'shop' &&
      Array.isArray(d.offers) &&
      d.offers.length <= 3 &&
      d.offers.every((id) => CARD_IDS.includes(id))
    )
  }
  if (d.kind === 'auction') {
    const host = saved.players[d.host]
    const lot = saved.tiles[d.lot]
    return d.player === 0 && seatId(d.host) && host.position === d.tile &&
      (d.host === saved.turn || warpedCaller) && tile.type === 'auction' && integer(d.amount, 1) &&
      (d.lot === null || (tileId(d.lot) && lot.type === 'property' && lot.owner === null))
  }
  if (d.kind === 'purchase') return tile.type === 'property' && tile.owner === null && d.amount === tile.price
  if (d.kind === 'upgrade') return tile.type === 'property' && tile.owner === d.player && tile.level < 3
  return tile.type === kind
}

function validFinale(saved) {
  if (!['roundLimit', 'bankruptcy'].includes(saved.finishReason)) return false
  if (
    saved.finishReason === 'roundLimit' &&
    (saved.round !== saved.roundLimit || saved.turn !== 3 || saved.bankrupt !== null)
  )
    return false
  if (
    saved.finishReason === 'bankruptcy' &&
    (!seatId(saved.bankrupt) || saved.players[saved.bankrupt].cash || holdings(saved, saved.bankrupt).length)
  )
    return false
  const ranking = rankingFor(saved, saved.bankrupt)
  return (
    all(
      saved.ranking,
      (entry, i) =>
        object(entry) &&
        ranking[i] &&
        Object.entries(ranking[i]).every(([key, value]) => entry[key] === value),
    ) && saved.ranking.length === 4
  )
}

export function restoreGame(saved) {
  if (!object(saved)) throw new Error('这份存档缺少棋局数据。')
  saved = structuredClone(saved)
  if (saved.roundLimit === undefined) saved.roundLimit = ROUND_LIMIT
  if (saved.controlledSteps === 1) saved.controlledSteps = 2
  const pending = saved.decision
  if (pending?.kind === 'auction' && pending.host === undefined && seatId(pending.player) &&
      pending.human === (pending.player === 0)) {
    pending.host = pending.player
    pending.player = 0
    pending.human = true
  }
  if (pending?.kind === 'dare_reply' && pending.resume === undefined) pending.resume = 'endTurn'
  if (
    saved.version !== 2 ||
    !seatId(saved.turn) ||
    ![10, ROUND_LIMIT].includes(saved.roundLimit) ||
    !integer(saved.round, 1, saved.roundLimit) ||
    !['ready', 'rolling', 'moving', 'choice', 'endTurn', 'finale'].includes(saved.phase) ||
    !integer(saved.rng, 1, 0xffffffff) ||
    !integer(saved.sequence, 0) ||
    !all(
      saved.log,
      (e) =>
        object(e) &&
        integer(e.seq, 1, saved.sequence) &&
        integer(e.round, 1, saved.round) &&
        seatId(e.player) &&
        text(e.kind) &&
        text(e.text),
    ) ||
    typeof saved.cardPlayed !== 'boolean' ||
    (saved.controlledSteps !== null && !integer(saved.controlledSteps, 1, 12)) ||
    !all(saved.players, validGuest) ||
    saved.players.length !== 4 ||
    new Set(saved.players.map((p) => p.name)).size !== 4 ||
    !Array.isArray(saved.tiles) ||
    saved.tiles.length !== TILE_COUNT
  )
    throw new Error('这份 20 格旧档已升级为 28 格大地图格式，请重新开局。')
  for (const [i, t] of saved.tiles.entries()) {
    if (
      !object(t) ||
      t.id !== i ||
      t.type !== board[i].type ||
      t.price !== board[i].price ||
      t.group !== board[i].group ||
      typeof t.name !== 'string' ||
      !t.name.trim() ||
      (t.trap != null && !seatId(t.trap.owner)) ||
      (t.owner === null
        ? t.level !== 0
        : !seatId(t.owner) || t.type !== 'property' || !integer(t.level, 1, 3))
    )
      throw new Error('存档里的地契数据异常。')
  }
  if (saved.phase === 'choice' ? !validDecision(saved) : saved.decision !== null)
    throw new Error('存档里的待处理事件不完整。')
  if (saved.phase === 'moving') {
    const m = saved.move
    if (
      !object(m) ||
      m.player !== saved.turn ||
      !tileId(m.from) ||
      !tileId(m.to) ||
      !integer(m.steps, 1, 12) ||
      !all(m.path, tileId) ||
      m.path.length !== m.steps ||
      m.path.at(-1) !== m.to
    )
      throw new Error('存档里的走格记录不完整。')
  } else if (saved.move !== null) {
    throw new Error('存档里的移动状态不对。')
  }
  if (saved.phase === 'finale' ? !validFinale(saved) : saved.finishReason !== null || saved.bankrupt !== null)
    throw new Error('存档里的终局状态异常。')
  return saved
}
