import { TILE_COUNT } from './catalog.js'
import { resolveSquare } from './decisions.js'
import { ask, drawCard, endAction, finishGame, money, note, pressure } from './ledger.js'
import { changePhase } from './phase.js'

const JAIL_TILE = 7

function onStart(state, seat) {
  const p = state.players[seat]
  p.cash += 1500
  const interest = Math.ceil(p.debt * 0.25)
  p.debt += interest
  note(
    state,
    seat,
    'salary',
    p.name + ' 经过「' + state.tiles[0].name + '」领回 ' + money(1500) + (interest ? '，高利贷复利涨了 ' + money(interest) : '') + '。',
  )
  if (p.attireLevel <= 1) {
    pressure(state, seat, 18)
    note(
      state,
      seat,
      'spotlight',
      '大门追光直刷在衣不蔽体（仅余 ' + p.attireLevel + ' 层）的 ' + p.name + ' 身上，羞耻度飙升 +18%！',
    )
  }
  drawCard(state, seat)
}

function diceLand(state, dice) {
  if (
    !Array.isArray(dice) ||
    dice.length !== 2 ||
    !dice.every((value) => Number.isInteger(value) && value >= 1 && value <= 6)
  )
    throw new Error('需要两枚物理骰子各自的点数。')
  const seat = state.turn,
    player = state.players[seat]
  const controlled = state.controlledSteps != null
  const total = controlled ? state.controlledSteps : dice[0] + dice[1]
  const path = []
  for (let i = 1; i <= total; i++) {
    const at = (player.position + i) % TILE_COUNT
    path.push(at)
    if (state.tiles[at].trap && state.tiles[at].trap.owner !== seat) break
  }
  state.lastRoll = { dice: [...dice], total, controlled }
  state.move = { player: seat, from: player.position, to: path.at(-1), steps: path.length, path }
  state.controlledSteps = null
  note(state, seat, 'roll', player.name + (controlled ? ' 启用遥控骰，指定前进 ' : ' 掷出 ') + total + ' 点。')
  changePhase(state, 'LAND_DICE')
}

function arrive(state) {
  const seat = state.turn,
    p = state.players[seat],
    { path, to } = state.move
  state.move = null
  p.position = to
  const tile = state.tiles[to]
  if (path.includes(0)) onStart(state, seat)
  if (
    p.patron &&
    p.patron.through >= p.turns &&
    path.some((id) => state.tiles[id].owner === p.patron.owner)
  ) {
    pressure(state, seat, 18)
    note(
      state,
      seat,
      'collar',
      '项圈铃扣在路过瞬间颤鸣——' +
        p.name +
        ' 途经 ' +
        state.players[p.patron.owner].name +
        ' 地盘时驻足屈膝行礼（羞耻 +18%）：“' +
        (p.profile.stubbornness >= 0.6 ? '看够了？这笔账我会讨回来的。' : '铃声一响，你果然就往这边看了。') + '”',
    )
  }
  if (tile.trap && tile.trap.owner !== seat) {
    tile.trap = null
    p.fogThrough = p.turns + 2
    pressure(state, seat, 14)
    note(
      state,
      seat,
      'incense',
      '紫雾催情香散开！' + p.name + ' 被硬生生拦停在「' + tile.name + '」，羞耻 +14% 且后续两轮手牌封锁！',
    )
  }
  resolveSquare(state, seat, to, false)
}

function nextTurn(state) {
  if (state.turn === 3 && state.round === state.roundLimit) {
    finishGame(state, 'roundLimit')
    return
  }
  state.turn = (state.turn + 1) % 4
  if (!state.turn) ++state.round
  state.cardPlayed = false
  state.controlledSteps = null
  state.move = null
  state.lastRoll = null
  const p = state.players[state.turn]
  ++p.turns
  if (p.patron && p.patron.through < p.turns) p.patron = null
  if (!p.attireLevel) pressure(state, state.turn, 4)
  if (p.shame === 100) {
    p.fogThrough = Math.max(p.fogThrough, p.turns)
    pressure(state, state.turn, -20)
    note(state, state.turn, 'spotlight', p.name + ' 在追光下乱了一拍。这轮暂停使用攻击道具，羞耻回落至 80%，仍可掷骰或使用免单披肩。')
  }
  if (state.round % 3 === 0 && p.hand.length < 2) drawCard(state, state.turn)
  changePhase(state, 'NEXT')
}

export function advance(state, options = {}) {
  const next = structuredClone(state),
    p = next.players[next.turn]
  switch (next.phase) {
    case 'ready':
      if (p.jailTurns) {
        ask(
          next,
          'jail',
          next.turn,
          next.tiles[JAIL_TILE].name,
          '门锁还得熬 ' + p.jailTurns + ' 轮。可选择等待、缴保释金、抵押衣物，或递交私笺提前离场。',
          { tile: JAIL_TILE },
        )
      } else changePhase(next, 'THROW')
      break
    case 'rolling':
      diceLand(next, options.dice)
      break
    case 'moving':
      arrive(next)
      break
    case 'endTurn':
      nextTurn(next)
      break
    default:
      throw new Error('现在不能推进这个棋局步骤。')
  }
  return next
}
