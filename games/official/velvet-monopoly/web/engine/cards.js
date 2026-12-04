import { CARDS, TILE_COUNT } from './catalog.js'
import {
  accessory,
  extendEmergencyCredit,
  estateValue,
  holdings,
  money,
  note,
  pay,
  pressure,
  rentFor,
  requestRent,
  sample,
} from './ledger.js'

function stealCost(tile) {
  return tile.level >= 3 ? Math.ceil(estateValue(tile) * 0.8) : Math.ceil(estateValue(tile) * 0.5)
}

function flagship(state, seat) {
  return holdings(state, seat).sort((a, b) => rentFor(state, b) - rentFor(state, a) || a.id - b.id)[0]
}

export function cardTargets(state, id) {
  const p = state.players[state.turn],
    card = CARDS[id]
  if (
    state.phase !== 'ready' ||
    state.cardPlayed ||
    !card ||
    !p.hand.includes(id) ||
    p.jailTurns ||
    (id !== 'veil' && p.fogThrough >= p.turns)
  )
    return []
  if (id === 'dice')
    return Array.from({ length: 11 }, (_, i) => ({
      kind: 'steps',
      value: i + 2,
      label: i + 2 + ' 格 · ' + state.tiles[(p.position + i + 2) % TILE_COUNT].name,
    }))
  if (id === 'incense')
    return state.tiles.filter((t) => !t.trap).map((t) => ({ kind: 'tile', value: t.id, label: t.name }))
  if (id === 'deed') {
    return state.tiles
      .filter((t) => t.type === 'property' && t.owner != null && t.owner !== state.turn && stealCost(t) <= p.cash)
      .map((t) => ({
        kind: 'tile',
        value: t.id,
        label: t.name + '（' + state.players[t.owner].name + ' · ' + money(stealCost(t)) + '）',
      }))
  }
  if (id === 'veil') {
    const canRestore = p.attireLevel < 4 || p.shame > 0 || p.fogThrough >= p.turns
    if (!canRestore) return []
    return [
      {
        kind: 'player',
        value: state.turn,
        label: p.name + ' · 恢复防线与清零迷雾',
      },
    ]
  }
  return state.players.flatMap((other, seat) => {
    if (seat === state.turn) return []
    if (id === 'invite' && !flagship(state, state.turn)) return []
    if (id === 'robin' && other.cash < 200) return []
    return [{ kind: 'player', value: seat, label: other.name }]
  })
}

export function useCard(state, id, target) {
  const value = typeof target === 'number' ? target : target?.value
  const hit = cardTargets(state, id).find(
    (t) => t.value === value && (!target?.kind || t.kind === target.kind),
  )
  if (!hit) throw new Error('请选择卡牌可以投放的目标。')
  const next = structuredClone(state),
    seat = next.turn,
    player = next.players[seat],
    other = next.players[value]
  player.hand.splice(player.hand.indexOf(id), 1)
  next.cardPlayed = true
  note(next, seat, 'card', player.name + ' 打出「' + CARDS[id].name + '」。')

  if (id === 'dice') {
    next.controlledSteps = value
    note(next, seat, 'dice', '遥控骰启动，本次精确前进 ' + value + ' 格。')
  } else if (id === 'incense') {
    next.tiles[value].trap = { owner: seat }
    note(next, seat, 'incense', '迷雾香炉落在' + next.tiles[value].name + '，经过的首位对手当场停步并封牌 2 轮。')
  } else if (id === 'brooch') {
    if (other.attireLevel > 0) {
      accessory(next, value)
      pressure(next, value, 8)
      note(
        next,
        value,
        'brooch',
        other.name + ' 被扯下一层衣物（羞耻 +18%）：“' + sample(next, other.profile.stripReactions) + '”',
      )
    } else {
      const bonus = pay(next, value, seat, 800)
      pressure(next, value, 16)
      note(
        next,
        value,
        'brooch',
        other.name + ' 已无衣物可卸，当众被索赔 ' + money(bonus) + ' 失仪打赏：“' + other.profile.stripReactions[1] + '”',
      )
    }
  } else if (id === 'invite') {
    const tile = flagship(next, seat)
    if (!other.jailTurns) other.position = tile.id
    note(next, seat, 'invite', player.name + ' 递出私密请柬，强邀 ' + other.name + ' 前往' + tile.name + '。')
    requestRent(next, tile, value, 'ready', true)
  } else if (id === 'photo') {
    const earned = pay(next, value, seat, 1600)
    pressure(next, value, 16)
    note(
      next,
      value,
      'portrait',
      player.name + ' 按下快门，定格 ' + other.name + ' 的神态（羞耻 +16%），收获 ' + money(earned) + ' 票房。“' +
        (other.profile.stubbornness >= 0.6 ? '底片拿稳。下回站在灯下的人是你。' : '拍到我回头的那一秒了吗？') + '”',
    )
  } else if (id === 'deed') {
    const tile = next.tiles[value]
    const prevOwner = tile.owner
    const cost = stealCost(tile)
    player.cash -= cost
    next.players[prevOwner].cash += cost
    tile.owner = seat
    note(
      next,
      seat,
      'deed',
      player.name + ' 以 ' + money(cost) + ' 强买收走了 ' + next.players[prevOwner].name + ' 的' + tile.name + '。',
    )
  } else if (id === 'swap') {
    const myPos = player.position
    player.position = other.position
    other.position = myPos
    pressure(next, value, 8)
    note(
      next,
      seat,
      'invitation',
      player.name + ' 挥动丝带与 ' + other.name + ' 乾坤换位，两人落点瞬间对调。',
    )
  } else if (id === 'collar') {
    other.patron = { owner: seat, through: other.turns + 2 }
    pressure(next, value, 12)
    note(
      next,
      value,
      'collar',
      player.name + ' 亲手为 ' + other.name + ' 扣上 2 轮生效的「从属项圈」（羞耻 +12%）。“' +
        (other.profile.stubbornness >= 0.6 ? '只借你两轮。时间一到，钥匙得交还给我。' : '钥匙收好了？两轮之后我亲自来取。') + '”',
    )
  } else if (id === 'veil') {
    player.attireLevel = Math.min(4, player.attireLevel + 1)
    pressure(next, seat, -20)
    player.fogThrough = -1
    note(
      next,
      seat,
      'silk',
      player.name + ' 披上丝绸遮羞披肩，补回 1 层防线并抚平羞耻（-20%），驱散手牌封锁。',
    )
  } else if (id === 'robin') {
    const share = Math.min(other.cash, Math.max(1200, Math.round((other.cash * 0.2) / 10) * 10))
    const paid = pay(next, value, seat, share)
    note(
      next,
      seat,
      'cash',
      player.name + ' 亮出查账红牌，当场从 ' + other.name + ' 账上划走 ' + money(paid) + '。',
    )
  }
  extendEmergencyCredit(next)
  return next
}
