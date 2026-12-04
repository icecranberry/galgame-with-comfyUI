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
const battleName = card => card.isFoil ? '✦ ' + card.name : card.name

export function makeFighters(mode, team, pool, seed) {
  if (!['duel', 'relay', 'royale'].includes(mode)) throw fault('请选择一种对战模式')
  const count = mode === 'relay' ? 3 : 1
  if (team.length < count) throw fault(count === 3 ? '车轮战需要三张不同的出战卡' : '请先开包，再选择一张出战卡')
  const players = team.slice(0, count).map((card, i) => ({ ...card, side: 'player', key: 'p' + (i + 1) }))
  const random = seeded(seed ^ 0xe641c9)
  const enemies = []
  const countEnemies = mode === 'royale' ? 7 : count
  for (let i = 0; i < countEnemies; i++) {
    const opponent = players[i % count]
    const skillBand = pool.filter(card => Math.abs(card.atk / opponent.atk - 1) < 0.24)
    const band = skillBand.length ? skillBand : pool
    const unique = band.filter(card => ![...players, ...enemies].some(fighter => fighter.id === card.id))
    const card = pick(unique.length ? unique : band, random)
    enemies.push({ ...card, key: 'e' + (i + 1), side: 'enemy' })
  }
  return [...players, ...enemies]
}

// Replays have no clock, provider call or image dependency; the seed and printed card
// snapshots fully describe the encounter, even if the collection changes afterwards.
export function simulate(mode, fighters, seed) {
  const random = seeded(seed)
  const board = fighters.map(card => ({ card, hp: card.hp, shield: 0, burns: [], kills: 0,
    next: random() + (card.classId === 'ranger' ? -0.42 : 0), damage: 0, fought: false }))
  const events = [], fallen = []
  const live = () => board.filter(f => f.hp > 0)
  const remaining = () => mode === 'royale' ? live().length : new Set(live().map(f => f.card.side)).size
  function strike(actor, target, type, power, label) {
    const armor = target.card.classId === 'shielder' ? 0.85 : 1
    const raw = Math.max(1, Math.round(power * armor))
    const absorb = Math.min(target.shield, raw)
    target.shield -= absorb
    const damage = Math.min(target.hp, raw - absorb)
    target.hp -= damage
    actor.damage += damage
    const dead = target.hp === 0
    if (dead) {
      fallen.push(target)
      actor.kills++
    }
    const text = battleName(actor.card) + ' ' + label + '，' + battleName(target.card) +
      (damage ? ' −' + damage : ' 以护盾抵消冲击') + (dead ? '，退场！' : '。')
    events.push({ actor: actor.card.key, target: target.card.key, type, damage, hp: target.hp,
      actorHp: actor.hp, shield: target.shield, dead, text })
    return damage
  }
  for (let turn = 0; remaining() > 1 && turn < 900; turn++) {
    const standing = live()
    const lineup = mode === 'relay' ? ['player', 'enemy'].map(side => standing.find(f => f.card.side === side)) : standing
    const actor = [...lineup].sort((a, b) => a.next - b.next)[0]
    actor.fought = true
    // A reserve never saves initiative credit while a teammate is on the table.
    if (mode === 'relay') {
      for (const fighter of standing) {
        if (!lineup.includes(fighter)) fighter.next = Math.max(fighter.next, actor.next + 0.65)
      }
    }
    actor.next += (actor.card.classId === 'ranger' ? 0.87 : 1) + random() * 0.20
    for (const burn of actor.burns) {
      if (!actor.hp) break
      strike(burn.source, actor, 'burn', burn.power, '留下的灼印引爆')
      burn.turns--
    }
    actor.burns = actor.burns.filter(burn => burn.turns > 0)
    if (!actor.hp) continue
    const targets = lineup.filter(f => f !== actor && f.hp && (mode === 'royale' || f.card.side !== actor.card.side))
    const target = pick(targets, random)
    target.fought = true
    const dodge = target.card.classId === 'ranger' ? 0.24 : 0.07
    if (random() < dodge) {
      events.push({ actor: actor.card.key, target: target.card.key, type: 'dodge', damage: 0, hp: target.hp,
        actorHp: actor.hp, shield: target.shield, dead: false, text: battleName(target.card) + ' 侧身闪过 ' + battleName(actor.card) + ' 的追击！' })
      continue
    }
    const skill = random() < (actor.card.classId === 'caster' ? 0.38 : 0.21)
    const critical = !skill && random() < (actor.card.classId === 'saber' ? 0.22 : 0.10)
    const power = actor.card.atk * advantage(actor.card.classId, target.card.classId) * (0.9 + random() * 0.2)
    const type = skill ? 'skill' : critical ? 'critical' : 'hit'
    const damage = strike(actor, target, type, power * (skill ? actor.card.multiplier : critical ? 1.65 : 1),
      skill ? '发动「' + actor.card.skillName + '」' : critical ? '打出致命暴击' : '迅疾突进')
    if (skill) {
      const event = events.at(-1)
      if (actor.card.skillType === 'shield') {
        actor.shield = Math.min(Math.round(actor.card.hp * 0.32), actor.shield + Math.round(actor.card.hp * 0.16))
        event.actorShield = actor.shield
        event.text += ' 护盾展开。'
      }
      if (actor.card.skillType === 'burn' && target.hp) {
        target.burns.push({ source: actor, turns: 2, power: actor.card.atk * 0.28 })
        event.text += ' 灼印附着。'
      }
      if (actor.card.skillType === 'drain') {
        actor.hp = Math.min(actor.card.hp, actor.hp + Math.ceil(damage * 0.30))
        event.actorHp = actor.hp
        event.text += ' 汲取生命。'
      }
    }
    if (target.hp > 0 && ((skill && actor.card.skillType === 'combo') || (actor.card.classId === 'ranger' && random() < 0.16))) {
      strike(actor, target, 'combo', power * 0.62, '折返追击')
    }
  }
  const victor = live()[0]
  const player = board.find(f => f.card.side === 'player')
  const playerSide = board.filter(f => f.card.side === 'player')
  const won = victor.card.side === 'player'
  const rank = won ? 1 : mode === 'royale' ? board.length - fallen.indexOf(player) : 2
  const kills = playerSide.reduce((sum, f) => sum + f.kills, 0)
  const playerDamage = playerSide.reduce((sum, f) => sum + f.damage, 0)
  const score = Math.round(playerDamage / 25) + kills * 20 + (won ? 60 : 10)
  const finishingBlow = events.findLast(event => event.dead)
  return { events, result: { won, winner: victor.card.name, loser: fallen.at(-1)?.card.name || '', rank, score, kills,
    finisher: finishingBlow?.text || '', close: won && victor.hp <= victor.card.hp * 0.23,
    careers: playerSide.filter(f => f.fought).map(f => ({ id: f.card.id, wins: Number(won), kills: f.kills })) } }
}
