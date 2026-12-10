import { battleCue } from '../battleCue.mjs'
import { highStar, lowStar, isTeamMode, teamBonds } from '../bonds.mjs'
import { classNames, teamAdvantageBonus, casterAttackStep, casterAttackCap, casterSpecialistAttackCap, casterEchoDamage, casterEchoPierce, curseWeaken, curseSpecialistWeaken } from '../classes.mjs'
import { skillById } from './skillsCatalog.mjs'

const burstNames = { daily: '日常大暴走', festival: '盛夏三重奏', armored: '武装齐射', awakened: '乖离终章', parallel: '全灵基解放' }
const burstPercent = 180
const name = f => (f.card.isFoil ? '✦ ' : '') + f.card.name
const heal = (f, ratio) => { f.hp = Math.min(f.card.hp, f.hp + Math.round(f.card.hp * ratio)) }
const shield = (f, ratio) => { f.shield += Math.round(f.card.hp * ratio) }
const active = (f, key) => f.status[key]?.value || 0
const baseAttack = f => f.permAtk ?? f.card.atk
const awakeningPower = f => (f.awakening?.remaining || 0) / 3
const awakenedAs = (f, id) => f.card.classId === id ? awakeningPower(f) : 0
const casterTurns = f => f.team.levels.specialist ? f.team.turns : f.actions
const asPercent = ratio => `${Math.round(ratio * 100)}%`
const saberKill = { heal: .38, attack: .45 }
const casterEcho = { damage: 1.25, drain: .95 }
const arcaneEcho = { damage: casterEchoDamage / 100, pierce: casterEchoPierce / 100 }
const shielderAwakening = { entryShield: .32, killShield: .28 }
const rangerAwakening = { dodge: .17, killHeal: .32 }
const ailmentStatuses = ['weak', 'curse', 'frost', 'silence', 'swappedAtk', 'doomMark', 'calamity']
const directAttackTypes = ['hit', 'critical', 'skill', 'combo', 'assist', 'burst']
const exAwakening = {
  reserveVulnerability: .10,
  reserveDamage: .03,
  calamitySteal: .05,
  ailmentDamage: .12,
  ailmentDrain: .10,
  decoyRetaliation: .12,
}
const awakenings = {
  caster: { title: '超载咏唱', name: '超载咏唱・禁咒连弹',
    traits: `叠攻至 40% · 首动释放周期技 · ${asPercent(casterEcho.damage)} 必中余震`,
    detail: `叠攻上限 40%，首动释放周期技。每次出手追加 ${asPercent(casterEcho.damage)} 攻击力的必中余震，穿透 50% 护盾与减伤，吸血 ${asPercent(casterEcho.drain)}。` },
  ex: { title: '深渊万厄', name: '深渊万厄・亡魂献祭', traits: '登场碎盾 · 替补挂厄印 · 一次锁血反晕',
    detail: `登场碎盾驱散，扣敌将 18% 当前生命，给替补挂厄印。命中减攻并随机加灾厄，打异常目标增伤 ${asPercent(exAwakening.ailmentDamage)}、吸血 ${asPercent(exAwakening.ailmentDrain)}。首次致死锁至 15% 生命，免当回合余伤并反击晕眩。` },
  saber: { title: '百战断钢', name: '百战断钢', traits: `暴击率 +18% · 击杀回血 ${asPercent(saberKill.heal)} · 击杀叠攻 +${asPercent(saberKill.attack)}`,
    detail: `暴击率 +18%，基础暴击倍率由 1.65 提高到 1.95。每次击杀回复 ${asPercent(saberKill.heal)} 最大生命并永久获得 +${asPercent(saberKill.attack)} 攻击。` },
  shielder: { title: '一夫当关', name: '一夫当关', traits: `登场盾 ${asPercent(shielderAwakening.entryShield)} · 减伤 15% · 真实反震 20% · 击杀净化续盾`,
    detail: `入场获得 ${asPercent(shielderAwakening.entryShield)} 最大生命护盾，常驻减伤 15%，将受击原始伤害的 20% 真伤反震，可叠加三重装反震。每次击杀净化全部异常并把护盾刷新到至少 ${asPercent(shielderAwakening.killShield)} 最大生命。` },
  ranger: { title: '孤影疾袭', name: '孤影疾袭', traits: `闪避率 +${asPercent(rangerAwakening.dodge)} · 75% 必中反击 · 击杀回血与抢拍`,
    detail: `闪避率 +${asPercent(rangerAwakening.dodge)}，闪避后必定以 75% 攻击力必中反击。每次击杀回复 ${asPercent(rangerAwakening.killHeal)} 最大生命并立即额外行动一次。` },
}
function status(f, key, value, turns) {
  f.status[key] = { value, until: f.turn + turns }
}
function applySilence(f, turns) {
  const remaining = (f.status.silence?.until ?? f.turn) - f.turn
  status(f, 'silence', 1, Math.max(turns, remaining))
}
function attackBonus(f) {
  return f.buffs.reduce((sum, bonus) => sum + bonus, 0) + active(f, 'inspired') + (f.awakening?.killAttack || 0)
}
function attackStat(f) {
  let casterBonus = 0
  if (f.card.classId === 'caster') {
    const cap = f.team.levels.specialist ? casterSpecialistAttackCap : casterAttackCap
    const stacked = (casterTurns(f) - (f.casterClearedTurns || 0)) * casterAttackStep
    casterBonus = Math.min(stacked, cap) / 100
    if (f.awakening) {
      const overload = Math.min(40, f.awakening.entryStack + f.actions * casterAttackStep)
      casterBonus += Math.max(0, overload / 100 - casterBonus) * awakeningPower(f)
    }
  }
  const curse = active(f, 'curse')
  const swapped = active(f, 'swappedAtk')
  if (swapped) return swapped * (1 + casterBonus - curse)
  return baseAttack(f) * Math.max(.1,
    1 + casterBonus + attackBonus(f) - f.penalty - Math.max(active(f, 'weak'), curse) - active(f, 'frost'))
}
function clearBuff(f, one = false) {
  if (f.shield) {
    f.shield = 0
    if (one) return
  }
  if (one && f.buffs.length) { f.buffs.pop(); return }
  f.buffs = []
  if (active(f, 'inspired')) {
    delete f.status.inspired
    if (one) return
  }
  f.bonusResistance = one ? Math.max(0, f.bonusResistance - (f.passive.growth?.resistance || 0)) : 0
}
function cleanse(f) {
  for (const key of ailmentStatuses) delete f.status[key]
  f.dots = []
  f.penalty = f.vulnerable = f.skip = 0
  f.skipReason = ''
}
function hasAilment(f) {
  return f.dots.length || f.skip || f.penalty || f.vulnerable ||
    ['weak', 'curse', 'frost', 'silence', 'doomMark', 'calamity'].some(key => active(f, key))
}
function burningShieldPierce(f, t) {
  return f.passive.burningShieldPierce && t.dots.some(dot => dot.type === 'burn' && dot.turns > 0) ? 1 : 0
}
function markEffect(effects, fighter, kind) {
  const target = fighter.card.key
  if (!effects.some(effect => effect.target === target && effect.kind === kind)) effects.push({ target, kind })
}
export function combat(mode, fighters, random, advantage) {
  const relay = isTeamMode(mode)
  const board = fighters.map(card => {
    const skill = card.stamina === 0 ? null : skillById.get(card.skillId)
    const p = skill?.params || {}
    return { card, skill, passive: p, hp: card.hp, shield: 0, dots: [], kills: 0, damage: 0,
      next: random() - (card.classId === 'ranger' ? .42 : 0),
      turn: 0, actions: 0, uses: 0, skip: 0, buffs: [], penalty: 0, vulnerable: 0, status: {},
      maxMissingHp: 0, stacks: 0, bonusResistance: 0, immune: !!p.immunity, immuneTick: -1,
      lock: p.lock, fought: false, permAtk: null, chargeStacks: 0, lastStandLeft: 0,
      critBonus: p.selfCritBonus || 0, critMult: p.selfCritMult || 1.65 }
  })
  // Keep the normal initiative clock after a priority opener.
  const firstSlot = Math.min(...board.map(f => f.next))
  for (const f of board) if (f.passive.priority) {
    f.regularOpener = f.next
    f.next = firstSlot - .01 + f.next * .001
  }
  let tick = 0, lastActor, chainedExtraTurns = 0
  const events = [], fallen = [], hotPotatoes = []
  function countAilments(f) {
    const dotTypes = new Set(f.dots.filter(dot => dot.turns > 0).map(dot => dot.type))
    return ailmentStatuses.filter(key => active(f, key)).length + dotTypes.size +
      Number(f.skip > 0) + Number(f.penalty > 0) + Number(f.vulnerable > 0) +
      Number(hotPotatoes.some(bomb => bomb.holder === f))
  }
  function fullCleanse(f) {
    cleanse(f)
    for (const bomb of hotPotatoes.filter(bomb => bomb.holder === f)) hotPotatoes.splice(hotPotatoes.indexOf(bomb), 1)
  }
  const bombRound = new Set()
  const roundParticipant = f => relay ? f.team : f
  // A single activation can pay HP, strike several times and then heal.
  // Attach its announcement to the first resulting replay event, including simultaneous counters.
  const pendingCasts = []
  const deferredReflections = []
  // Pre-strike buffs (including growth) resolve even if the strike subsequently misses.
  const pendingEffects = []
  function announce(f, title = f.skill.name, timing = f.skill?.trigger[0]) {
    if (pendingCasts.some(cast => cast.actor === f.card.key && cast.title === title)) return
    pendingCasts.push({ actor: f.card.key, title, timing })
  }
  function setGamble(f, won) {
    const cast = pendingCasts.find(item => item.actor === f.card.key && item.title === f.skill.name)
    if (cast) cast.gambleWon = won
  }
  function cancelCast(f) {
    const index = pendingCasts.findIndex(cast => cast.actor === f.card.key && cast.title === f.skill.name)
    if (index !== -1) pendingCasts.splice(index, 1)
  }
  const teams = {}
  for (const side of ['player', 'enemy']) {
    const members = board.filter(f => f.card.side === side)
    const synergy = teamBonds(relay ? members.map(f => f.card) : [])
    const team = { ...synergy, members, energy: 0, turns: 0, levels: Object.fromEntries(synergy.bonds.map(b => [b.id, b.level])) }
    teams[side] = team
    for (const f of members) f.team = team
  }
  const players = teams.player.members
  const deployed = new Set(Object.values(teams).flatMap(team => team.members.slice(0, 1)))
  const lastKnockout = new Map()
  const living = () => board.filter(f => f.hp > 0)
  const areOpponents = (f, t) => f !== t && (mode === 'royale' || f.team !== t.team)
  const opponents = f => living().filter(t => areOpponents(f, t))
  function event(f, t, type, text, damage = 0, extra = {}) {
    const lucky = !!extra.skillId && f.skill?.chance === .05
    const snapshot = { actor: f.card.key, target: t.card.key, type, damage, hp: t.hp, actorHp: f.hp, shield: t.shield, lucky,
      actorShield: f.shield, turn: f.turn, targetTurn: t.turn, dead: !t.hp, text,
      actorClass: f.card.classId, targetClass: t.card.classId, advantage: 1,
      absorbed: 0, shieldBroken: false, blocked: false, ...extra }
    if (type === 'burst') announce(f, burstNames[extra.lineage])
    snapshot.casts = pendingCasts.length ? pendingCasts.splice(0) : null
    if (pendingEffects.length) snapshot.statusEffects = pendingEffects.splice(0)
    snapshot.cue = battleCue(snapshot)
    events.push(snapshot)
    return snapshot
  }
  function skillEvent(f, t, detail = '', presentation = {}) {
    return event(f, t, 'skill', name(f) + ' ' + f.skill.logTemplate + detail, 0, { skillId: f.skill.id, ...presentation })
  }
  function resist(f, kind) {
    if (!f.immune || !f.passive.immunity.includes(kind)) return false
    f.immune = false
    announce(f)
    skillEvent(f, f, ' 抵消了这次效果。')
    return true
  }
  function choose(p, f) {
    if (p.wheel) {
      let draw = random()
      const index = p.wheel.findIndex(prize => (draw -= prize.weight) < 0)
      const prize = p.wheel[index]
      if (index === 0 || prize.sleep) setGamble(f, index === 0)
      return prize
    }
    if (!p.gamble) return p
    const won = random() < (p.gambleChance ?? .5)
    setGamble(f, won)
    return { ...p, ...p.gamble[won ? 0 : 1] }
  }
  function roll(f, t, timing, turn = f.turn) {
    const s = f.skill
    if (!s?.trigger.includes(timing) || f.uses >= s.maxTriggers) return null
    const p = s.params
    if (p.everyNTurns && f.awakening && f.card.classId === 'caster' && f.actions === 1 &&
        (timing === 'turn' || timing === 'attack')) {
      f.awakening.cycleOffset ??= p.everyNTurns - (turn % p.everyNTurns)
    }
    if ((timing === 'turn' || timing === 'attack' || p.onTurn) && active(f, 'silence') && !p.cleanseCrit) return null
    const cycleTurn = turn + (f.awakening?.cycleOffset || 0)
    if ((p.everyNTurns || p.onTurn) && turn !== p.onTurn && !(p.everyNTurns && cycleTurn % p.everyNTurns === 0)) return null
    if (p.second && t.turn < turn || p.needsAilment && !hasAilment(t)) return null
    if (p.stealShieldOrBuff && !t.shield && !attackBonus(t)) return null
    if (turn !== p.guaranteedTurn && s.chance < 1 && random() >= s.chance) return null
    f.uses++
    announce(f, s.name, timing)
    return choose(p, f)
  }
  function empower(f, p) {
    const before = f.hp
    const oldShield = f.shield
    if (p.fullCleanse) {
      fullCleanse(f)
      markEffect(pendingEffects, f, 'buff')
    } else if (p.cleanse) cleanse(f)
    if (p.heal) heal(f, p.heal)
    if (p.shield) shield(f, p.shield)
    if (p.refreshShield) f.shield = Math.max(f.shield, Math.round(f.card.hp * p.refreshShield))
    if (p.buff < 0) {
      f.penalty -= p.buff
      markEffect(pendingEffects, f, 'debuff')
    }
    if (p.buff > 0 && (!p.stackLimit || f.stacks < p.stackLimit)) {
      f.buffs.push(p.buff)
      markEffect(pendingEffects, f, 'buff')
      if (p.stackLimit) f.stacks++
    }
    if (p.tempBuff) status(f, 'inspired', p.tempBuff, p.duration)
    if (p.vulnerable) {
      f.vulnerable = p.vulnerable
      markEffect(pendingEffects, f, 'debuff')
    }
    if (p.tempBuff || f.shield > oldShield) markEffect(pendingEffects, f, 'buff')
    if (f.hp > before) return { cue: 'heal', healed: f.hp - before }
    if (p.shield || p.refreshShield) return { ward: true }
  }
  function sleep(f, turns) {
    f.skip += turns
    f.skipReason = '💤 [酣睡]'
    markEffect(pendingEffects, f, 'debuff')
  }
  function stealAttack(f, t, ratio, effects) {
    if (resist(t, 'steal')) return false
    const stolen = attackStat(t) * ratio
    t.penalty += stolen / baseAttack(t)
    f.buffs.push(stolen / baseAttack(f))
    markEffect(effects, f, 'buff')
    markEffect(effects, t, 'debuff')
    return true
  }
  function openCurseBox(f, t) {
    const outcome = Math.floor(random() * 4)
    const label = ['[盲盒] 晕眩1回合', '[盲盒] 沉默2回合', '[盲盒] 扣除25%当前生命', '[盲盒] 偷取25%攻击'][outcome]
    let blocked = false
    switch (outcome) {
      case 0:
        blocked = resist(t, 'stun')
        if (!blocked) {
          t.skip++
          t.skipReason = '[晕眩]'
          markEffect(pendingEffects, t, 'debuff')
        }
        break
      case 1:
        blocked = resist(t, 'silence')
        if (!blocked) {
          applySilence(t, 2)
          markEffect(pendingEffects, t, 'debuff')
        }
        break
      case 2:
        hit(f, t, t.hp * .25, 'skill', label, 1, { skillId: f.skill.id })
        return
      case 3:
        blocked = !stealAttack(f, t, .25, pendingEffects)
        break
    }
    skillEvent(f, t, ' ' + label + (blocked ? '（已抵消）' : ''))
  }
  function applyCurse(f, t, contact, effects) {
    const awakened = awakenedAs(f, 'ex')
    if (!awakened && f.actions % 2 !== 1) return
    const percent = f.team.levels.specialist ? curseSpecialistWeaken : curseWeaken
    status(t, 'curse', percent / 100, 1)
    markEffect(effects, t, 'debuff')
    contact.text += ` [${classNames.ex}] ${name(t)}下回合攻击降低 ${percent}%。`
    if (!awakened) return
    const roll = Math.floor(random() * 4)
    const labels = ['易伤', '沉默 1 回合', `偷取 ${asPercent(exAwakening.calamitySteal)} 攻击`, '延长异常 1 回合']
    let blocked = false
    switch (roll) {
      case 0:
        status(t, 'calamity', .15, 1)
        break
      case 1:
        blocked = resist(t, 'silence')
        if (!blocked) applySilence(t, 1)
        break
      case 2:
        blocked = !stealAttack(f, t, exAwakening.calamitySteal, effects)
        break
      case 3:
        for (const key of ailmentStatuses) {
          if (t.status[key]) t.status[key].until++
        }
        for (const dot of t.dots) dot.turns++
        if (t.skip) t.skip++
        break
    }
    contact.text += ` [百厄缠身] ${labels[roll]}${blocked ? '（已抵消）' : ''}。`
  }
  function onContact(f, t, p, contact) {
    // Contact may resolve after damage reactions. Keep its ink on the original hit.
    const effects = contact ? contact.statusEffects || [] : pendingEffects
    if (contact && f.card.classId === 'ex' && (!f.awakening || contact.damage || contact.absorbed)) applyCurse(f, t, contact, effects)
    if (p.weaken) status(t, 'weak', p.weaken, p.duration)
    if (p.frost) status(t, 'frost', p.frost, p.duration)
    const stun = p.stunIfSilenced && active(t, 'silence') ? p.stunIfSilenced : 0
    if (p.silence && !resist(t, 'silence')) {
      applySilence(t, p.silence)
      markEffect(pendingEffects, t, 'debuff')
      skillEvent(f, t, ' 🟣 [沉默] 封锁了对手的技能！')
    }
    if (stun && !resist(t, 'stun')) {
      t.skip += stun
      t.skipReason = '[晕眩]'
      markEffect(pendingEffects, t, 'debuff')
      skillEvent(f, t, ' [晕眩] 雷击使对手停手一回合。')
    }
    if (p.steal) stealAttack(f, t, p.steal, effects)
    if (p.burn) {
      if (p.detonateBurn) {
        const burning = t.dots.filter(dot => dot.type === 'burn')
        const remaining = burning.reduce((sum, dot) => sum + dot.power * dot.turns, 0)
        if (remaining) {
          t.dots = t.dots.filter(dot => dot.type !== 'burn')
          hit(f, t, remaining * p.detonateBurn, 'burn', '[灼烧] 火种引爆', 1, { dotType: 'burn', skillId: f.skill.id })
          if (!t.hp || !f.hp) return
        }
      }
      t.dots = t.dots.filter(dot => dot.type !== 'burn' || dot.source !== f)
      t.dots.push({ type: 'burn', source: f, turns: p.duration, power: t.card.hp * p.burn })
    }
    if (p.mine) {
      const sameRoundPending = t.turn < f.turn
      t.dots.push({ type: 'mine', source: f, turns: sameRoundPending ? 3 : 2, power: attackStat(f) * p.mine })
    }
    if (p.weaken || p.frost || p.burn || p.mine) markEffect(effects, t, 'debuff')
    if (contact && effects.length) contact.statusEffects = effects
    if (p.curseBox) openCurseBox(f, t)
  }
  function passBomb(bomb, target, detail) {
    const sender = bomb.holder
    bomb.holder = target
    markEffect(pendingEffects, target, 'debuff')
    const remaining = bomb.rounds ? '（剩余' + bomb.rounds + '轮）' : '（即将引爆）'
    event(sender, target, 'skill', name(target) + ' ' + detail + remaining + '。', 0, { bombRounds: bomb.rounds })
  }
  function finishBombRound(standing) {
    if (!hotPotatoes.length || standing.some(f => f.regularNext !== undefined) ||
        !standing.every(f => bombRound.has(roundParticipant(f)))) return false
    bombRound.clear()
    // Count completed regular rounds, with a relay team occupying one seat.
    const ready = hotPotatoes.filter(bomb => --bomb.rounds === 0)
    for (const bomb of ready) {
      if (!hotPotatoes.includes(bomb)) continue
      hotPotatoes.splice(hotPotatoes.indexOf(bomb), 1)
      const f = bomb.holder
      hit(bomb.source, f, f.card.hp * bomb.pct, 'skill', '延时雷引爆', 1, { cue: 'dot', dotType: 'mine' })
    }
    return ready.length > 0
  }
  function relayDeath(f) {
    if (!relay) return
    const next = f.team.members.find(x => x.hp > 0)
    if (!next) return
    if (lowStar(f.card) && f.team.levels.ace) {
      const ace = f.team.members.find(x => highStar(x.card) && x.hp)
      if (ace) { ace.buffs.push(.12); shield(ace, .15) }
    }
    if (f.team.levels.festival === 3) heal(next, .15)
    if (f.team.levels.parallel && f.card.characterId === next.card.characterId && f.card.formPrefix !== next.card.formPrefix) {
      const share = f.team.levels.parallel === 3 ? 1 : .5
      next.shield += Math.round(f.shield * share)
      next.buffs.push(Math.max(0, attackBonus(f) - f.penalty) * share)
      event(next, next, 'relay', name(next) + '「另一个我，这次换我上！」')
    }
  }
  function awaken(f, t, marked) {
    const kit = awakenings[f.card.classId]
    if (f.card.classId === 'caster') f.lastAttackLanded = true
    const casterCap = f.team.levels.specialist ? casterSpecialistAttackCap : casterAttackCap
    const inherited = Math.min(casterTurns(f) * casterAttackStep, casterCap)
    f.awakening = { remaining: 3, kills: 0, killAttack: 0, entryStack: inherited + 8, decoy: f.card.classId === 'ex' }
    markEffect(pendingEffects, f, 'buff')
    const presentation = { awakening: kit, entryFrom: lastKnockout.get(f.team)?.target, cue: 'awakening' }
    if (f.card.classId === 'ex') {
      for (const reserve of marked) {
        status(reserve, 'doomMark', exAwakening.reserveVulnerability, 3)
        reserve.dots.push({ type: 'curse', source: f, turns: 3, power: reserve.card.hp * exAwakening.reserveDamage })
        markEffect(pendingEffects, reserve, 'debuff')
      }
      presentation.marked = marked.map(reserve => reserve.card.key)
      const shieldBefore = t.shield
      clearBuff(t)
      delete t.status.soulLink
      t.stacks = 0
      if (t.card.classId === 'caster') t.casterClearedTurns = casterTurns(t)
      markEffect(pendingEffects, t, 'debuff')
      const result = applyHit(f, t, t.hp * .18, 'awakening', `觉醒「${kit.name}」· 全员种厄`, 1,
        { ...presentation, shieldBefore, shieldBroken: shieldBefore > 0 })
      if (result) settle(result)
      else event(f, t, 'awakening', `${name(f)} 觉醒「${kit.name}」 · 驱散并刻下厄印。`, 0,
        { ...presentation, shieldBefore, shieldBroken: shieldBefore > 0 })
    } else {
      if (f.card.classId === 'shielder') shield(f, shielderAwakening.entryShield)
      event(f, t, 'awakening', `${name(f)} 觉醒「${kit.name}」。`, 0, presentation)
    }
  }
  function relayEntry(f, t, standing) {
    if (!relay || deployed.has(f)) return false
    deployed.add(f)
    if (!awakenings[f.card.classId] || f.team.members.length !== 3 || t.team.members.length !== 3 ||
        standing.length !== 4 || !t.team.members.every(enemy => enemy.hp > 0)) return false
    const knockout = lastKnockout.get(f.team)
    if (knockout) knockout.awakeningEntry = f.card.key
    awaken(f, t, t.team.members.filter(enemy => enemy !== t))
    return true
  }
  function extraTurn(f) {
    if (f.regularNext !== undefined) {
      f.queuedTurns = (f.queuedTurns || 0) + 1
      return
    }
    f.regularNext = f.next
    f.next = Math.min(...living().map(fighter => fighter.next)) - .01
  }
  function awakeningKill(f, defeated, snapshot) {
    const champion = defeated.team === teams.player ? teams.enemy.members.find(x => x.awakening && x.hp) :
      players.find(x => x.awakening && x.hp)
    if (!champion) return
    const state = champion.awakening
    state.remaining = defeated.team.members.filter(enemy => enemy.hp).length
    const credited = champion === f
    if (credited) state.kills++
    snapshot.awakeningProgress = { actor: champion.card.key, remaining: state.remaining, kills: state.kills, credited }
    if (!credited) return
    const before = f.hp
    const id = f.card.classId
    if (id === 'saber') {
      heal(f, saberKill.heal)
      state.killAttack += saberKill.attack
    } else if (id === 'shielder') {
      cleanse(f)
      for (const bomb of hotPotatoes.filter(bomb => bomb.holder === f)) hotPotatoes.splice(hotPotatoes.indexOf(bomb), 1)
      f.shield = Math.max(f.shield, Math.round(f.card.hp * shielderAwakening.killShield))
    } else if (id === 'ranger') {
      heal(f, rangerAwakening.killHeal)
      if (state.remaining) extraTurn(f)
    } else return
    const label = { saber: '斩将回魂', shielder: '守城续盾', ranger: '连杀抢拍' }[id]
    markEffect(pendingEffects, f, 'buff')
    event(f, f, 'awakeningEffect', `${name(f)} · ${label}。`, 0,
      { awakeningEffect: label, healed: f.hp - before, cue: id === 'shielder' ? 'status' : 'heal' })
  }
  // Apply HP changes before resolving reactions. A table flip applies both hits
  // first, so a lock, deathrattle or relay cannot interrupt the other half.
  function applyHit(f, t, power, type, label, pierce = 0, extra = {}, shieldPierce = pierce, reduction = 0) {
    if (!t.hp || t.immuneTick === tick || t.feigning) return null
    const shieldGuard = t.shield ? t.passive.shieldGuard || 0 : 0
    const guardReflect = shieldGuard && areOpponents(f, t) && !extra.dotType && directAttackTypes.includes(type)
    if (guardReflect) announce(t)
    const armor = (t.card.classId === 'shielder' ? .85 : 1) *
      Math.max(0, 1 - (t.passive.resistance || 0) - t.bonusResistance)
    const direct = power * pierce
    const vulnerability = (1 + t.vulnerable + (t.passive.selfVulnerable || 0)) *
      (1 + active(t, 'doomMark')) * (1 + active(t, 'calamity'))
    const mitigation = armor * (1 - reduction) * (1 - shieldGuard) * (1 - .15 * awakenedAs(t, 'shielder'))
    const normal = power * (1 - pierce) * vulnerability * mitigation
    const raw = Math.max(1, Math.round(direct + normal))
    const segments = [{ raw, power, shieldPierce }]
    if (extra.echoPower > 0) {
      const echoDirect = extra.echoPower * arcaneEcho.pierce
      const echoNormal = extra.echoPower * (1 - arcaneEcho.pierce) * vulnerability * mitigation
      const echoShieldPierce = f.passive.burningShieldPierce && shieldPierce === 1 ? 1 : arcaneEcho.pierce
      segments.push({ raw: Math.max(1, Math.round(echoDirect + echoNormal)), power: extra.echoPower, shieldPierce: echoShieldPierce })
    }
    const shieldBefore = t.shield
    let absorbed = 0
    for (const segment of segments) {
      const bypass = segment.shieldPierce === 1 ? segment.raw : Math.min(segment.raw, Math.round(segment.power * segment.shieldPierce))
      segment.absorbed = Math.min(t.shield, segment.raw - bypass)
      t.shield -= segment.absorbed
      absorbed += segment.absorbed
    }
    const before = t.hp
    if (t.passive.repeatLock && before > 1) t.lock = t.passive.lock
    const totalRaw = segments.reduce((sum, segment) => sum + segment.raw, 0)
    const hpFloor = extra.nonlethal || type === 'reflect' ? 1 : 0
    t.hp = Math.max(hpFloor, t.hp - totalRaw + absorbed)
    let locked = false
    const decoy = !t.hp && t.awakening?.decoy
    if (decoy) {
      t.hp = Math.max(1, Math.round(t.card.hp * .15))
      t.awakening.decoy = false
      t.immuneTick = tick
      label += ' [锁血]「替身稻草人」'
      markEffect(pendingEffects, t, 'buff')
    } else if (!t.hp && t.lock !== undefined) {
      locked = true
      announce(t)
      t.hp = Math.max(1, Math.round(t.card.hp * t.lock))
      t.lock = undefined
      label += ' 🟡 [锁血]「' + t.skill.name + '」'
      if (t.passive.lockImmuneTick) t.immuneTick = tick
      if (t.passive.lastStand) {
        t.lastStandLeft = 1
        // The bonus is for the final strike, even if intervening turns are skipped.
        status(t, 'inspired', t.passive.lockInspired, Infinity)
        markEffect(pendingEffects, t, 'buff')
      }
      if (t.passive.feign) {
        t.skip++
        t.feigning = true
        label += ' 💤 [装死] 趴下躲过余波'
      }
    }
    const missingHp = 1 - t.hp / t.card.hp
    if (t.hp && t.passive.missingHpScale && missingHp > t.maxMissingHp) markEffect(pendingEffects, t, 'buff')
    t.maxMissingHp = Math.max(t.maxMissingHp, missingHp)
    const damage = Math.max(0, before - t.hp)
    let normalDamage = Math.min(damage, Math.max(0, segments[0].raw - segments[0].absorbed))
    const echoDamage = Math.max(0, damage - normalDamage)
    if (areOpponents(f, t)) f.damage += damage
    const damageText = extra.echoPower > 0
      ? `，${name(t)} −${normalDamage}（${label}） −${echoDamage}（奥术回响）`
      : `，${name(t)} −${damage}`
    const snapshot = event(f, t, type, name(f) + ' ' + label + damageText + (t.hp ? '。' : '，退场！'), damage, {
      shieldBefore, ...extra, ...(extra.reactiveDamage ? { reactiveReason: extra.reactiveReason || label } : {}),
      ...(extra.echoPower > 0 ? { normalDamage, echoDamage, simultaneousEcho: true, awakeningEffect: '奥术回响' } : {}),
      absorbed, shieldBroken: !!extra.shieldBroken || absorbed > 0 && !t.shield,
      blocked: absorbed === raw, ...(reduction > 0 || shieldGuard ? { reduced: true } : {}),
    })
    snapshot.contact = true
    return { f, t, before, damage, locked, decoy, power, type, snapshot, guardReflect }
  }
  function threshold(f, foe, before) {
    const p = f.passive.rescue || f.passive
    const line = f.card.hp * p.onHpBelow
    if (f.rescued || !(before >= line && f.hp > 0 && f.hp < line)) return
    if (!p.repeatThreshold) f.rescued = true
    announce(f)
    if (p.swapHpPctChance && foe?.hp) {
      const success = random() < p.swapHpPctChance
      setGamble(f, success)
      if (success) {
        const myRatio = f.hp / f.card.hp
        const foeBefore = foe.hp
        const foeRatio = foeBefore / foe.card.hp
        f.hp = Math.max(1, Math.min(f.card.hp, Math.round(f.card.hp * foeRatio)))
        foe.hp = Math.max(1, Math.min(foe.card.hp, Math.round(foe.card.hp * myRatio)))
        markEffect(pendingEffects, f, 'buff')
        markEffect(pendingEffects, foe, 'debuff')
        skillEvent(f, foe, ' 🟡 [绝境] 血线触发！双方互换生命比例。')
        threshold(foe, f, foeBefore)
      } else {
        hit(f, f, f.card.hp * p.failCostMax, 'skill', f.skill.logTemplate + ' 🟡 [绝境] 血线触发！换血失败', 1,
          { skillId: f.skill.id, nonlethal: true })
      }
      return
    }
    const presentation = empower(f, p)
    skillEvent(f, f, p.extraTurn ? ' 🟡 [绝境] 血线触发，立刻抢拍！' : ' 🟡 [绝境] 血线触发！', presentation)
    if (p.extraTurn && opponents(f).length) extraTurn(f)
    if (p.tableFlip && foe) {
      clearBuff(f)
      clearBuff(foe)
      const power = f.card.hp * p.tableFlip
      const hits = [foe, f].map(target => applyHit(f, target, power, 'skill', '[绝境] 掀桌子', 1, { skillId: f.skill.id }))
      hits.forEach(settle)
    }
  }
  function settle(result) {
    if (!result) return
    const { f, t, before, damage, locked, decoy, power, type, snapshot, guardReflect } = result
    const link = active(t, 'soulLink')
    const hostile = areOpponents(f, t)
    const opposedHit = damage > 0 && hostile
    const arcaneEchoHit = !!snapshot.arcaneEcho
    const foe = hostile && f.hp ? f : opponents(t)[0]
    if (!t.hp) {
      if (t.retired) return
      t.retired = true
      fallen.push(t)
      if (hostile) f.kills++
      if (relay) {
        lastKnockout.set(t.team, snapshot)
        awakeningKill(f, t, snapshot)
      }
      if (t.passive.deathFraction && foe) {
        announce(t)
        hit(t, foe, foe.hp * t.passive.deathFraction, 'skill', '🔴 [亡语]「' + t.skill.name + '」', 1,
          { skillId: t.skill.id, nonlethal: true })
      }
      for (const bomb of hotPotatoes.filter(bomb => bomb.holder === t)) {
        const next = opponents(t)
        if (next.length && (mode === 'royale' ? living().length > 1 : t.team.members.some(ally => ally.hp))) {
          passBomb(bomb, next.includes(f) ? f : next[0], '接过了退场者的炸弹')
        } else hotPotatoes.splice(hotPotatoes.indexOf(bomb), 1)
      }
      relayDeath(t)
    } else {
      if (decoy && hostile && f.hp) {
        f.skip = Math.max(1, f.skip)
        f.skipReason = '[晕眩]'
        markEffect(pendingEffects, f, 'debuff')
        hit(t, f, f.hp * exAwakening.decoyRetaliation, 'reflect', '替身稻草人 · 反扣生命并晕眩', 1, { awakeningEffect: '替身稻草人' })
      }
      if (locked && t.passive.lastCounter && foe) {
        hit(t, foe, attackStat(t) * t.passive.lastCounter, 'skill', t.skill.logTemplate, 0, { skillId: t.skill.id })
      }
      threshold(t, foe, before)
    }
    if (guardReflect && f.hp && !resist(f, 'reflect')) {
      const reflected = (power + (snapshot.echoPower || 0)) * t.passive.shieldReflect
      hit(t, f, reflected, 'reflect', t.skill.logTemplate + ' 真实反伤', 1, { skillId: t.skill.id })
    }
    const shock = awakenedAs(t, 'shielder')
    if (shock && t.hp && f.hp && hostile && !arcaneEchoHit && !snapshot.dotType &&
        directAttackTypes.includes(type) && (damage || snapshot.absorbed)) {
      deferredReflections.push(() => hit(t, f, power * .20 * shock, 'reflect', '绝壁再起 · 真实反震', 1,
      { awakeningEffect: '绝壁再起', reactiveDamage: true, reactiveReason: '绝壁再起 · 反震', nonlethal: true }))
    }
    if (link && opposedHit && !arcaneEchoHit && type !== 'reflect' && f.hp && !resist(f, 'reflect')) {
      deferredReflections.push(() => hit(t, f, damage * link, 'reflect', '[同命契约] 反伤', 1,
        { skillId: t.skill.id, reactiveDamage: true, reactiveReason: t.skill.name + ' · 同命反伤', nonlethal: true }))
    } else if (t.hp && hostile && !arcaneEchoHit && (damage || result.snapshot.absorbed) && t.passive.soulLink && !t.uses &&
        !result.snapshot.dotType && directAttackTypes.includes(type)) {
      const p = roll(t, f, 'struck')
      if (p) {
        status(t, 'soulLink', p.soulLink, p.soulLinkTurns)
        markEffect(pendingEffects, t, 'buff')
        skillEvent(t, t, ' 签下同命契约。')
      }
    }
    if (opposedHit && !arcaneEchoHit && t.hp && ['hit', 'critical', 'skill', 'combo', 'assist'].includes(type)) charge(t, 15)
  }
  function hit(...args) {
    let [f, t, power, type, label, pierce = 0, extra = {}, shieldPierce = pierce, reduction = 0] = args
    const dotHit = ['burn', 'mine', 'curse'].includes(type) || !!extra.dotType
    const reflection = type === 'reflect'
    if (dotHit || reflection) extra = { ...extra, reactiveDamage: true, reactiveReason: extra.label || label }
    if (type === 'reflect' && !extra.resolveReflection) {
      deferredReflections.push(() => hit(f, t, power, type, label, pierce,
        { ...extra, resolveReflection: true, reactiveDamage: true, reactiveReason: label, nonlethal: true }, shieldPierce, reduction))
      return 0
    }
    const result = applyHit(f, t, power, type, label, pierce, extra, shieldPierce, reduction)
    settle(result)
    return result?.damage || 0
  }
  function resolveDeferredReflections() {
    while (deferredReflections.length) deferredReflections.shift()()
  }
  function assist(activeFighter, enemy, defense) {
    if (!relay || !activeFighter.hp || !enemy.hp) return
    const { team } = activeFighter
    const allies = team.members.filter(f => f !== activeFighter && f.hp && f.card.stamina !== 0 && team.bonds.some(b =>
      b.members.includes(f.card.id) && b.members.includes(activeFighter.card.id) &&
      (b.id !== 'partners' || f.card.characterId !== activeFighter.card.characterId &&
        f.card.characterTraits.some(tag => activeFighter.card.characterTraits.includes(tag)))))
    if (!allies.length || random() >= (team.levels.partners ? .35 : .25)) return
    const helper = allies[Math.floor(random() * allies.length)]
    helper.fought = true
    if (defense) {
      shield(activeFighter, .12)
      markEffect(pendingEffects, activeFighter, 'buff')
      event(helper, activeFighter, 'assist', '★ [羁绊援护] ' + name(helper) + ' 展开护盾。', 0, { ward: true })
    } else hit(helper, enemy, attackStat(activeFighter) * .6, 'assist', '★ [羁绊援护] 追击')
  }
  function charge(f, amount) {
    const team = f.team
    if (team.burst) team.energy = Math.min(100, team.energy + amount)
  }
  function releaseBurst(f, t) {
    const team = f.team
    team.energy = 0
    const power = team.members.reduce((sum, x) => sum + attackStat(x), 0) / team.members.length * (burstPercent / 100)
    const shieldPower = f.shield * (f.passive.shieldStrike || 0)
    hit(f, t, power, 'burst', '[合体奥义] ' + burstNames[team.burst], 0,
      { members: team.members.map(x => x.card.key), lineage: team.burst }, burningShieldPierce(f, t))
    shieldStrike(f, t, shieldPower)
  }
  function dodge(t) {
    if (active(t, 'frost')) return 0
    return (t.card.classId === 'ranger' ? .24 : .07) +
      (t.team.levels.specialist && t.card.classId === 'ranger' && t.turn <= 1 ? .15 : 0) + rangerAwakening.dodge * awakenedAs(t, 'ranger')
  }
  function calamityPower(f, t) {
    const power = awakenedAs(f, 'ex')
    return power && (hasAilment(t) || hotPotatoes.some(bomb => bomb.holder === t)) ? power : 0
  }
  function awakeningDrain(f, damage, ratio, label) {
    if (!f.hp || !damage || f.hp === f.card.hp) return
    const before = f.hp
    heal(f, damage * ratio / f.card.hp)
    if (f.hp > before) event(f, f, 'heal', `${name(f)} · ${label} 回复生命。`, 0,
      { healed: f.hp - before, awakeningEffect: label })
  }
  function evadeCounter(f, t) {
    if (!awakenedAs(f, 'ranger') || !t.hp) return
    hit(f, t, attackStat(f) * .75, 'combo', '极速残影 · 必中反击', 0, { awakeningEffect: '极速残影' })
  }
  function resolveCounter(f, t, power, sure = false, pierce = 0) {
    if (!t.hp || !f.hp) return
    if (!sure && !f.passive.neverMiss && random() < dodge(t)) {
      event(f, t, 'dodge', name(t) + ' 闪过「' + f.skill.name + '」的反击。')
      evadeCounter(t, f)
      return
    }
    const boost = calamityPower(f, t)
    const counterPower = power * (1 + exAwakening.ailmentDamage * boost)
    const result = applyHit(f, t, counterPower, 'reflect', f.skill.logTemplate + ' 反击', pierce,
      { skillId: f.skill.id, reactiveDamage: true, reactiveReason: f.skill.name + ' 反击', nonlethal: true }, pierce)
    settle(result)
    if (result && t.hp && f.hp && awakenedAs(f, 'ex')) onContact(f, t, {}, result.snapshot)
    if (boost) awakeningDrain(f, result?.damage, exAwakening.ailmentDrain * boost, '百厄缠身')
  }
  function counter(f, t, power, sure = false, pierce = 0) {
    deferredReflections.push(() => resolveCounter(f, t, power, sure, pierce))
  }
  function afterStruck(t, f, critical) {
    if (t.passive.soulLink) return
    const p = roll(t, f, 'struck')
    if (!p) return
    if (p.swap && !resist(f, 'swap')) {
      const previous = attackStat(f)
      const received = attackStat(t)
      status(f, 'swappedAtk', received, 1)
      status(t, 'swappedAtk', previous, 1)
      if (previous !== received) {
        markEffect(pendingEffects, f, received > previous ? 'buff' : 'debuff')
        markEffect(pendingEffects, t, previous > received ? 'buff' : 'debuff')
      }
    }
    const swapped = p.permSwap && !resist(f, 'swap')
    if (swapped) {
      const attacker = baseAttack(f)
      const defender = baseAttack(t)
      f.permAtk = defender
      t.permAtk = attacker
      if (attacker !== defender) {
        markEffect(pendingEffects, f, defender > attacker ? 'buff' : 'debuff')
        markEffect(pendingEffects, t, attacker > defender ? 'buff' : 'debuff')
      }
    }
    const before = t.hp
    if (p.heal) heal(t, p.heal * (critical && p.doubleOnCrit ? 2 : 1))
    const contact = skillEvent(t, f, '', p.heal ? { cue: 'heal', healed: t.hp - before } : {})
    onContact(t, f, p, contact)
    if (swapped) counter(t, f, attackStat(t) * p.swapCounter, true)
    if (p.counter) counter(t, f, attackStat(t) * p.counter)
    if (p.borrow) counter(t, f, attackStat(f) * p.borrow)
  }
  function shieldStrike(f, t, power, extra) {
    if (!power || !f.hp || !t.hp) return 0
    announce(f)
    return hit(f, t, power, 'skill', f.skill.logTemplate + ' 护盾追击', 0,
      { ...extra, skillId: f.skill.id })
  }
  function swing(f, t, p, skill, burnPierce) {
    const carried = hotPotatoes.filter(bomb => bomb.holder === f)
    if (p.selfCurrentHp) {
      hit(f, f, f.hp * p.selfCurrentHp, 'skill', f.skill.logTemplate + ' 炸到了自己', 1, { skillId: f.skill.id })
      return
    }
    if (p.missChance && random() < p.missChance) {
      event(f, t, 'dodge', name(f) + ' 🟠 [打偏!]「' + f.skill.name + '」擦着头皮飞过，把地板炸了个坑！', 0, { skillId: f.skill.id })
      return
    }
    if (p.stealShieldOrBuff) {
      if (t.shield) {
        f.shield += t.shield
        t.shield = 0
        markEffect(pendingEffects, t, 'debuff')
      } else f.buffs.push(attackBonus(t) * t.card.atk / f.card.atk)
      markEffect(pendingEffects, f, 'buff')
    }
    const edge = advantage(f.card.classId, t.card.classId)
    const edgeBonus = teamAdvantageBonus(f.card.classId, t.card.classId, f.team.levels.balanced ? .1 : 0)
    const daily = lowStar(f.card) && f.actions === 1 ? f.team.levels.daily : 0
    const firstHit = daily === 3 ? 1.3 : daily ? 1.15 : 1
    const rage = 1 + (f.passive.missingHpScale || 0) * f.maxMissingHp
    const calamity = calamityPower(f, t)
    const calamityMultiplier = 1 + exAwakening.ailmentDamage * calamity
    const power = attackStat(f) * (edge + edgeBonus) *
      (.9 + random() * .2) * firstHit * rage * calamityMultiplier *
      (1 + f.team.turns * (f.team.levels.awakened === 3 ? .05 : f.team.levels.awakened ? .04 : 0))
    const sure = p.sure || f.passive.neverMiss
    const cannotEvade = sure || active(t, 'frost')
    const shieldPower = f.shield * (f.passive.shieldStrike || 0)
    const defendingTurn = Math.max(1, Math.min(t.turn + 1, Math.max(f.turn, t.turn)))
    const timing = skill ? 'skillHit' : 'basicHit'
    const sureDefense = sure && t.passive.againstSure
    const reaction = cannotEvade && t.passive.evade && !sureDefense ? null :
      roll(t, f, timing, defendingTurn) || roll(t, f, 'defend', defendingTurn)
    const def = (sureDefense ? reaction?.againstSure : reaction) || {}
    if (def.parry || def.reduce || def.evade || def.exposed) skillEvent(t, f)
    if (!def.parry && !cannotEvade && (def.evade || random() < dodge(t))) {
      event(f, t, 'dodge', name(t) + ' 闪过 ' + name(f) + (skill ? ' 的「' + f.skill.name + '」。' : ' 的普攻。'),
        0, skill ? { skillId: f.skill.id } : {})
      evadeCounter(t, f)
      if (def.evade && def.counter) counter(t, f, attackStat(t) * def.counter, def.counterSure)
      shieldStrike(f, t, shieldPower, { advantage: edge, advantageBonus: edgeBonus })
      return def.reduce || 0
    }
    const healthy = t.hp > t.card.hp * .6
    const beforeDispel = t.shield
    const detonate = p.detonate && t.shield
    if (detonate) t.shield = 0
    if (p.dispel) clearBuff(t, p.dispel === 'one')
    if (p.purgeBuffs) {
      delete t.status.soulLink
      t.stacks = t.chargeStacks = t.critBonus = 0
      t.critMult = 1.65
      if (t.card.classId === 'caster') t.casterClearedTurns = casterTurns(t)
      if (t.awakening) t.awakening.killAttack = 0
    }
    const dispelledShield = beforeDispel > 0 && t.shield === 0
    const pierce = p.trueDamage ? 1 : p.armorPierce ?? p.pierce ?? 0
    const shieldPierce = p.trueDamage || burnPierce ? 1 : p.shieldPierce ?? p.pierce ?? 0
    const reduction = def.reduce || -(def.exposed || 0)
    const critChance = (f.card.classId === 'saber' ? .22 + (f.team.levels.specialist ? .15 : 0) : .1) +
      f.critBonus + .18 * awakenedAs(f, 'saber')
    const critMultiplier = f.critMult + .30 * awakenedAs(f, 'saber')
    const bondCrit = f.team.levels.armored === 3 && f.team.turns === 1 && f === f.team.members[0]
    const multiplier = (p.power || 1) * (healthy ? 1 + (p.healthyBonus || 0) : 1)
    const extra = { advantage: edge, advantageBonus: edgeBonus, ...(skill ? { skillId: f.skill.id } : {}) }
    const wasRescued = t.rescued
    let dealt = 0, biggestHit = 0, anyCritical = false
    let reflectedPower = 0, contact
    const hits = p.hits || 1
    for (let i = 0; i < hits && f.hp && t.hp; i++) {
      const critical = !!(p.crit || p.fixedCrit || bondCrit || ((!skill || p.independentCrit) && random() < critChance))
      anyCritical ||= critical
      const raw = p.currentHp ? t.hp * p.currentHp * calamityMultiplier :
        power * multiplier * (critical && !p.fixedCrit ? critMultiplier : 1)
      if (def.parry) { reflectedPower += raw; continue }
      const type = skill ? 'skill' : critical ? 'critical' : 'hit'
      const label = skill ? f.skill.logTemplate + (p.flavor || '') + (critical ? ' 暴击' : '') : critical ? '暴击' : '普攻'
      const presentation = { ...extra, critical, hitIndex: i,
        ...(i === 0 && f.card.classId === 'caster' ? { echoPower: attackStat(f) * arcaneEcho.damage } : {}) }
      if (p.currentHp) Object.assign(presentation, { advantage: 1, advantageBonus: 0 })
      if (dispelledShield && i === 0) Object.assign(presentation, { shieldBroken: true, shieldBefore: beforeDispel })
      const result = applyHit(f, t, raw, type, label, pierce, presentation, shieldPierce, reduction)
      settle(result)
      const damage = result?.damage || 0
      if (result) contact = result.snapshot
      dealt += damage
      biggestHit = Math.max(biggestHit, damage)
    }
    let follow = detonate ? p.detonate : edge > 1 && p.edgeFollow ? p.edgeFollow : p.follow
    if (def.parry) {
      reflectedPower += power * ((follow || 0) + (p.trueBonus || 0))
      if (!resist(f, 'reflect')) counter(t, f, reflectedPower * def.parry, true, 1)
      return 0
    }
    if (contact && f.hp && t.hp) onContact(f, t, p, contact)
    for (let i = 0; contact && i < p.chainHits && f.hp && t.hp; i++) {
      if (i > 0 && random() >= p.chainChance) break
      const critical = random() < critChance
      anyCritical ||= critical
      const damage = hit(f, t, power * p.chainPower * (critical ? critMultiplier : 1), 'combo',
        critical ? '上头追斩 暴击' : '上头追斩', 0, { ...extra, critical, hitIndex: i + 1 }, 0, reduction)
      dealt += damage
      biggestHit = Math.max(biggestHit, damage)
    }
    if (!follow && !p.chainHits && !p.currentHp && f.card.classId === 'ranger' && random() < .16) follow = .62
    if (follow && f.hp && t.hp) {
      const damage = hit(f, t, power * follow, 'combo', '折返追击', 0, { ...extra, hitIndex: hits }, burnPierce, reduction)
      dealt += damage
      biggestHit = Math.max(biggestHit, damage)
    }
    if (p.trueBonus && t.hp && f.hp) dealt += hit(f, t, power * p.trueBonus, 'skill', f.skill.logTemplate + ' 追加真伤', 1, extra)
    dealt += shieldStrike(f, t, shieldPower, extra)
    if (calamity) awakeningDrain(f, dealt, exAwakening.ailmentDrain * calamity, '百厄缠身')
    if ((dealt || contact?.absorbed) && f.hp && t.hp) for (const bomb of carried) {
      if (bomb.holder !== f) continue
      const chance = f === bomb.source ? bomb.passToEnemy : bomb.passToSelf
      if (random() < chance) passBomb(bomb, t, '接过了甩来的炸弹')
    }
    // The triggering attack can apply an ailment after its damage reaction.
    if (!wasRescued && t.rescued && t.passive.fullCleanse) fullCleanse(t)
    if (p.drain && dealt && f.hp) {
      const previousHp = f.hp
      const amount = Math.round(dealt * p.drain)
      f.hp = Math.min(f.card.hp, f.hp + amount)
      const healed = f.hp - previousHp
      const overflow = p.drainOverflow ? amount - healed : 0
      if (overflow) {
        f.shield += overflow
        markEffect(pendingEffects, f, 'buff')
      }
      event(f, t, 'heal', name(f) + (overflow ? ' 汲取生命，溢出治疗转化为护盾。' : ' 汲取生命。'),
        0, { healed, ...(overflow ? { ward: true } : {}) })
    }
    if (contact && t.hp && f.hp) {
      afterStruck(t, f, anyCritical)
      if (def.reduce && def.counter) counter(t, f, attackStat(t) * def.counter, def.counterSure)
      if (def.thorns && !resist(f, 'reflect')) counter(t, f, t.card.hp * def.thorns, true, 1)
    }
    if (t.team.levels.specialist && t.card.classId === 'shielder' && dealt) hit(t, f, dealt * .15, 'reflect', '重装反震', 1)
    if (anyCritical) assist(f, t, false)
    if (biggestHit > t.card.hp * .25) assist(t, f, true)
    f.lastAttackLanded = !!contact
    return reduction
  }
  function prepareAttack(f, t, p) {
    if (!p) return p
    if (p.silencedCritPower && active(t, 'silence')) return { ...p, power: p.silencedCritPower, crit: true }
    if (p.cleanseCrit && countAilments(f)) return { ...p, fullCleanse: true, crit: true }
    if (p.frozenCritPower && active(t, 'frost')) return { ...p, power: p.frozenCritPower, sure: true, crit: true }
    if (p.hitRange) {
      const [min, max] = p.hitRange
      return { ...p, hits: min + Math.floor(random() * (max - min + 1)) }
    }
    if (p.halfHpTrue) {
      if (t.hp > t.card.hp / 2) return { ...p, trueBonus: p.halfHpTrue }
      if (t.hp < t.card.hp / 2) return { ...p, sure: true, crit: true }
    }
    if (p.ailmentTrue) return { ...p, trueBonus: p.ailmentTrue * Math.min(p.maxAilments, countAilments(t)) }
    if (p.chargeChance) {
      if (f.chargeStacks < p.maxCharge && random() < p.chargeChance) {
        f.chargeStacks++
        markEffect(pendingEffects, f, 'buff')
        skillEvent(f, t, ' 蓄力 ' + f.chargeStacks + '/' + p.maxCharge + '。')
        return false
      }
      if (f.chargeStacks) {
        const power = 1 + f.chargeStacks * p.chargeBonus
        f.chargeStacks = 0
        return { power, sure: true, trueDamage: true, crit: true }
      }
      cancelCast(f)
      return null
    }
    if (p.rouletteGun) {
      const chamber = Math.floor(random() * 6)
      if (chamber === 0) {
        setGamble(f, true)
        return { power: p.rouletteGun, sure: true, trueDamage: true, crit: true,
          flavor: ` 实弹！${Math.round(p.rouletteGun * 100)}%必中真伤` }
      }
      if (chamber === 1) {
        setGamble(f, false)
        event(f, t, 'skip', name(f) + ' 咔哒！左轮卡壳，跳过本回合攻击。', 0, { cue: 'backfire', skillId: f.skill.id })
        return false
      }
      cancelCast(f)
      return null
    }
    return p
  }

  for (const f of board) {
    const p = f.passive
    if (p.openingShield) shield(f, p.openingShield)
    if (p.openingShield || p.resistance || p.neverMiss || p.immunity) markEffect(pendingEffects, f, 'buff')
    if (f.team.levels.balanced) shield(f, .12)
    if (p.teamShield) for (const ally of relay ? f.team.members : [f]) {
      shield(ally, p.teamShield)
      markEffect(pendingEffects, ally, 'buff')
    }
    const t = opponents(f)[0]
    if (!t) continue
    if (f.skill?.trigger.includes('opening') && !p.shatterAllShields && !p.hotPotato) {
      announce(f)
      const opening = choose(p, f)
      empower(f, opening)
      if (opening.sleep) sleep(f, opening.sleep)
      skillEvent(f, f, opening.flavor ?? (opening.buff > 0 ? ' 正面，攻击增加40%。' : ' 反面，攻击降低18%。'))
    }
    if (!f.skill && f.card.stamina === 0) event(f, t, 'overheat', '[过热压制] ' + name(f) + ' 攻血降低 25%，技能封印。')
    else if (f.skill && (p.lock !== undefined || p.teamShield || p.openingShield || p.resistance || p.neverMiss || p.immunity || p.growth)) {
      if (p.teamShield || p.openingShield || p.resistance || p.neverMiss || p.growth) announce(f)
      skillEvent(f, f, '', { ward: !!(p.teamShield || p.openingShield) })
    }
  }
  // Resolve these openers once every individual and team shield is on the board.
  for (const f of board) {
    if (f.passive.shatterAllShields) {
      announce(f)
      markEffect(pendingEffects, f, 'buff')
      markEffect(pendingEffects, f, 'debuff')
      skillEvent(f, f, ' 震碎全场护盾，进入暴走。')
      for (const t of board) {
        if (!t.shield) continue
        const shieldBefore = t.shield
        t.shield = 0
        event(f, t, 'skill', name(t) + ' 的护盾破碎。', 0, { shieldBefore, shieldBroken: true })
      }
    }
    if (f.passive.hotPotato) {
      const targets = opponents(f)
      const target = mode === 'royale' ? targets[Math.floor(random() * targets.length)] : targets[0]
      if (!target) continue
      announce(f)
      hotPotatoes.push({ ...f.passive.hotPotato, source: f, holder: target })
      markEffect(pendingEffects, target, 'debuff')
      skillEvent(f, target, ' 给' + name(target) + '挂上定时炸弹（剩余' + f.passive.hotPotato.rounds + '轮）。',
        { bombRounds: f.passive.hotPotato.rounds })
    }
  }
  for (tick = 1; tick <= 900; tick++) {
    pendingCasts.length = 0
    const standing = living()
    if (standing.length < 2 || (mode !== 'royale' && standing.every(f => f.team === standing[0].team))) break
    if (finishBombRound(standing)) continue
    const lineup = relay ? Object.values(teams).map(team => team.members.find(f => f.hp)) : standing
    if (relay && lineup.some((fighter, i) => relayEntry(fighter, lineup[1 - i], standing))) continue
    const f = [...lineup].sort((a,b) => a.next - b.next)[0]
    if (f !== lastActor) chainedExtraTurns = 0
    lastActor = f
    for (const bench of standing.filter(x => !lineup.includes(x))) bench.next = Math.max(bench.next, f.next + .65)
    const targets = lineup.filter(t => t !== f && (mode === 'royale' || t.team !== f.team))
    const t = targets[Math.floor(random() * targets.length)]
    const turnSlot = Math.max(f.next, f.regularOpener ?? f.next)
    if (hotPotatoes.length && f.regularNext === undefined) bombRound.add(roundParticipant(f))
    if (f.queuedTurns) f.queuedTurns--
    else {
      f.next = f.regularNext ?? turnSlot + (f.card.classId === 'ranger' ? .87 : 1) + random() * .20
      f.regularNext = undefined
    }
    f.regularOpener = undefined
    f.fought = t.fought = true
    f.turn++
    for (const [key, s] of Object.entries(f.status)) if (s.until < f.turn) delete f.status[key]
    const passiveTurn = roll(f, t, 'passiveTurn')
    if (passiveTurn) skillEvent(f, f, '', empower(f, passiveTurn))
    if (f.passive.growth) {
      f.buffs.push(f.passive.growth.buff)
      f.bonusResistance += f.passive.growth.resistance
      markEffect(pendingEffects, f, 'buff')
    }
    for (const dot of [...f.dots]) {
      if (!f.hp || !f.dots.includes(dot)) continue
      dot.turns--
      if (dot.type !== 'mine' || !dot.turns) {
        const label = { mine: '延时雷引爆', burn: '留下的火种灼烧', curse: '厄印 · 诅咒侵蚀' }[dot.type]
        hit(dot.source, f, dot.power, dot.type === 'mine' ? 'skill' : dot.type, label, 1, { cue: 'dot', dotType: dot.type })
        resolveDeferredReflections()
      }
    }
    f.dots = f.dots.filter(d => d.turns > 0)
    if (!f.hp || !t.hp) continue
    if (f.skip) {
      f.skip--
      event(f, t, 'skip', name(f) + (f.feigning ? ' 💤 [装死]' : ' ' + f.skipReason) + ' 跳过本回合。')
      continue
    }
    f.actions++
    f.team.turns++
    const useBurst = f.team.burst && f.team.energy >= 100 && f.card.stamina !== 0
    const atTurn = useBurst ? null : roll(f, t, 'turn')
    if (atTurn) {
      if (atTurn.costMax) hit(f, f, f.card.hp * atTurn.costMax, 'skill', f.skill.logTemplate + ' 消耗生命', 1)
      if (!f.hp || !t.hp) continue
      const presentation = empower(f, atTurn)
      skillEvent(f, f, '', presentation)
    }
    const lastStand = f.lastStandLeft > 0
    let attack
    if (useBurst) {
      // Taking an action ends the protection from feigning death.
      f.feigning = false
      releaseBurst(f, t)
    } else {
      attack = prepareAttack(f, t, roll(f, t, 'attack'))
      if (attack === false) continue
      if (lastStand) {
        announce(f)
        attack = { sure: true, crit: f.passive.lastStandCrit }
      }
      if (f.feigning) {
        announce(f)
        f.feigning = false
        attack = { power: f.passive.wakeCounter }
        skillEvent(f, t, ' 💤 [装死] 苏醒反击！')
      }
      if (attack) {
        if (attack.costCurrent) hit(f, f, f.hp * attack.costCurrent, 'skill', f.skill.logTemplate + ' 消耗生命', 1)
        if (!f.hp || !t.hp) continue
        empower(f, attack)
        if (attack.stun && !resist(t, 'stun')) {
          t.skip += attack.stun
          t.skipReason = '[晕眩]'
          markEffect(pendingEffects, t, 'debuff')
          skillEvent(f, t, ' 猜拳获胜，对手晕眩。')
        }
        if (attack.sleep) {
          sleep(f, attack.sleep)
          skillEvent(f, f, ' 💤 [酣睡] 将跳过下一回合。')
        }
      }
      f.lastAttackLanded = false
      const burnPierce = burningShieldPierce(f, t)
      const reduction = swing(f, t, attack || {}, !!attack, burnPierce)
      if (attack?.healAfterHit && f.hp) {
        const previousHp = f.hp
        heal(f, attack.healAfterHit)
        if (f.hp > previousHp) event(f, f, 'heal', name(f) + ' 回复生命。', 0, { healed: f.hp - previousHp })
      }
      f.lastAttackLanded = false
      const echo = awakenedAs(f, 'caster')
      if (echo && f.hp && t.hp) {
        const damage = hit(f, t, attackStat(f) * casterEcho.damage * echo, 'combo', '奥术余震', .50,
          { cue: 'magic', awakeningEffect: '奥术余震' }, burnPierce || .50, reduction)
        awakeningDrain(f, damage, casterEcho.drain, '奥术余震')
      }
    }
    resolveDeferredReflections()
    if (!useBurst) charge(f, 20)
    if (lastStand) {
      f.lastStandLeft = 0
      delete f.status.inspired
      if (f.hp && opponents(f).length) {
        const before = f.hp
        f.hp = 0
        const snapshot = event(f, f, 'skill', name(f) + ' 力竭退场。', before, { cue: 'status', skillId: f.skill.id })
        settle({ f, t: f, before, damage: before, type: 'skill', snapshot })
      }
    }
    // Fast regular turns belong to the same streak until someone else takes a turn.
    if (attack?.extraTurn && f.hp && opponents(f).length && chainedExtraTurns < 3) {
      chainedExtraTurns++
      extraTurn(f)
    }
    const last = events.at(-1)
    if (last) last.energy = Object.fromEntries(Object.entries(teams).filter(([,s]) => s.burst).map(([side,s]) => [side, s.energy]))
  }
  const survivors = living().sort((a,b) => b.hp / b.card.hp - a.hp / a.card.hp)
  const victor = survivors[0] || fallen.at(-1)
  const won = victor.card.side === 'player'
  const rank = mode === 'royale'
    ? [...survivors, ...fallen.toReversed()].indexOf(players[0]) + 1
    : (won ? 1 : 2)
  const kills = players.reduce((sum,f) => sum + f.kills, 0)
  const score = Math.round(players.reduce((sum,f) => sum + f.damage,0) / 25) + kills * 20 + (won ? 60 : 10)
  return { events, result: { won, winnerKey: victor.card.key, winner: victor.card.name, loser: fallen.at(-1)?.card.name || '', rank, score, kills,
    ...(relay ? { burstPercent } : {}),
    finisher: events.findLast(e => e.dead)?.text || '', close: won && victor.hp <= victor.card.hp * .23,
    careers: players.filter(f => f.fought).map(f => ({ id: f.card.id, wins: Number(won), kills: f.kills })) } }
}
