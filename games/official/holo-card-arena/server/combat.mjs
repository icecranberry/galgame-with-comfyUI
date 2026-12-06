import { battleCue } from '../battleCue.mjs'
import { highStar, lowStar, isTeamMode, teamBonds } from '../bonds.mjs'
import { classNames, curseWeaken, curseSpecialistWeaken } from '../classes.mjs'
import { skillById } from './skillsCatalog.mjs'

const burstNames = { daily: '日常大暴走', festival: '盛夏三重奏', armored: '武装齐射', awakened: '乖离终章', parallel: '全灵基解放' }
const name = f => (f.card.isFoil ? '✦ ' : '') + f.card.name
const heal = (f, ratio) => { f.hp = Math.min(f.card.hp, f.hp + Math.round(f.card.hp * ratio)) }
const shield = (f, ratio) => { f.shield += Math.round(f.card.hp * ratio) }
const active = (f, key) => f.status[key]?.value || 0
const baseAttack = f => f.permAtk ?? f.card.atk
function status(f, key, value, turns) {
  f.status[key] = { value, until: f.turn + turns }
}
function attackBonus(f) {
  return f.buffs.reduce((sum, bonus) => sum + bonus, 0) + active(f, 'inspired')
}
function attackStat(f) {
  const curse = active(f, 'curse')
  const swapped = active(f, 'swappedAtk')
  if (swapped) return swapped * (1 - curse)
  return baseAttack(f) * Math.max(.1,
    1 + attackBonus(f) - f.penalty - Math.max(active(f, 'weak'), curse) - active(f, 'frost'))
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
  for (const key of ['weak', 'curse', 'frost', 'silence', 'swappedAtk']) delete f.status[key]
  f.dots = []
  f.penalty = f.vulnerable = f.skip = 0
  f.skipReason = ''
}
function hasAilment(f) {
  return f.dots.length || f.skip || f.penalty || f.vulnerable ||
    ['weak', 'curse', 'frost', 'silence'].some(key => active(f, key))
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
      lock: p.lock, fought: false, permAtk: null, chargeStacks: 0, lastStandLeft: 0, extraStreak: 0 }
  })
  // Keep the normal initiative clock after a priority opener.
  const firstSlot = Math.min(...board.map(f => f.next))
  for (const f of board) if (f.passive.priority) f.next = firstSlot - .01 + f.next * .001
  let tick = 0
  const events = [], fallen = [], hotPotatoes = []
  // A single activation can pay HP, strike several times and then heal.
  // Attach its announcement to the first resulting replay event, including simultaneous counters.
  const pendingCasts = []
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
  const living = () => board.filter(f => f.hp > 0)
  const opponents = f => living().filter(t => t !== f && (mode === 'royale' || t.team !== f.team))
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
    if ((timing === 'turn' || timing === 'attack' || p.onTurn) && active(f, 'silence')) return null
    if ((p.everyNTurns || p.onTurn) && turn !== p.onTurn && !(p.everyNTurns && turn % p.everyNTurns === 0)) return null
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
    if (p.cleanse) cleanse(f)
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
    if (resist(t, 'steal')) return
    const stolen = attackStat(t) * ratio
    t.penalty += stolen / baseAttack(t)
    f.buffs.push(stolen / baseAttack(f))
    markEffect(effects, f, 'buff')
    markEffect(effects, t, 'debuff')
  }
  function openCurseBox(f, t) {
    const outcome = Math.floor(random() * 4)
    const label = ['[盲盒] 晕眩1回合', '[盲盒] 沉默2回合', '[盲盒] 扣除25%当前生命', '[盲盒] 偷取25%攻击'][outcome]
    switch (outcome) {
      case 0:
        if (!resist(t, 'stun')) {
          t.skip++
          t.skipReason = '[晕眩]'
          markEffect(pendingEffects, t, 'debuff')
        }
        break
      case 1:
        if (!resist(t, 'silence')) {
          status(t, 'silence', 1, 2)
          markEffect(pendingEffects, t, 'debuff')
        }
        break
      case 2:
        hit(f, t, t.hp * .25, 'skill', label, 1, { skillId: f.skill.id })
        return
      case 3:
        stealAttack(f, t, .25, pendingEffects)
        break
    }
    skillEvent(f, t, ' ' + label)
  }
  function onContact(f, t, p, contact) {
    // Contact may resolve after damage reactions. Keep its ink on the original hit.
    const effects = contact ? contact.statusEffects || [] : pendingEffects
    if (contact && f.card.classId === 'ex' && f.actions % 2 === 1) {
      const percent = f.team.levels.specialist ? curseSpecialistWeaken : curseWeaken
      status(t, 'curse', percent / 100, 1)
      markEffect(effects, t, 'debuff')
      contact.text += ` [${classNames.ex}] ${name(t)}下回合攻击降低 ${percent}%。`
    }
    if (p.weaken) status(t, 'weak', p.weaken, p.duration)
    if (p.frost) status(t, 'frost', p.frost, p.duration)
    if (p.silence && !resist(t, 'silence')) {
      status(t, 'silence', 1, p.silence)
      markEffect(pendingEffects, t, 'debuff')
      skillEvent(f, t, ' 🟣 [沉默] 封锁了对手的技能！')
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
    bomb.holder = target
    markEffect(pendingEffects, target, 'debuff')
    event(bomb.source, target, 'skill', name(target) + ' ' + detail + '（剩余' + bomb.turns + '回合）。')
  }
  function tickBombs(f) {
    for (const bomb of hotPotatoes.filter(bomb => bomb.holder === f)) {
      if (!f.hp || bomb.holder !== f || --bomb.turns > 0) continue
      hotPotatoes.splice(hotPotatoes.indexOf(bomb), 1)
      hit(bomb.source, f, f.card.hp * bomb.pct, 'skill', '延时雷引爆', 1, { cue: 'dot', dotType: 'mine' })
    }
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
  // Apply HP changes before resolving reactions. A table flip applies both hits
  // first, so a lock, deathrattle or relay cannot interrupt the other half.
  function applyHit(f, t, power, type, label, pierce = 0, extra = {}, shieldPierce = pierce, reduction = 0) {
    if (!t.hp || t.immuneTick === tick || t.feigning) return null
    const armor = (t.card.classId === 'shielder' ? .85 : 1) *
      Math.max(0, 1 - (t.passive.resistance || 0) - t.bonusResistance)
    const direct = power * pierce
    const normal = power * (1 - pierce) * (1 + t.vulnerable + (t.passive.selfVulnerable || 0)) * armor * (1 - reduction)
    const raw = Math.max(1, Math.round(direct + normal))
    const bypass = Math.min(raw, Math.round(power * shieldPierce))
    const shieldBefore = t.shield
    const absorbed = Math.min(t.shield, raw - bypass)
    t.shield -= absorbed
    const before = t.hp
    if (t.passive.repeatLock && before > 1) t.lock = t.passive.lock
    t.hp = Math.max(extra.nonlethal ? 1 : 0, t.hp - raw + absorbed)
    let locked = false
    if (!t.hp && t.lock !== undefined) {
      locked = true
      announce(t)
      t.hp = Math.max(1, Math.round(t.card.hp * t.lock))
      t.lock = undefined
      label += ' 🟡 [锁血]「' + t.skill.name + '」'
      if (t.passive.lockImmuneTick) t.immuneTick = tick
      if (t.passive.lastStand) {
        t.lastStandLeft = 1
        status(t, 'inspired', t.passive.lockInspired, 2)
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
    if (f !== t) f.damage += damage
    const snapshot = event(f, t, type, name(f) + ' ' + label + '，' + name(t) + ' −' + damage + (t.hp ? '。' : '，退场！'), damage, {
      shieldBefore, ...extra, absorbed, shieldBroken: !!extra.shieldBroken || absorbed > 0 && !t.shield,
      blocked: absorbed === raw, ...(reduction > 0 ? { reduced: true } : {}),
    })
    return { f, t, before, damage, locked, type, snapshot }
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
        const foeRatio = foe.hp / foe.card.hp
        f.hp = Math.max(1, Math.min(f.card.hp, Math.round(f.card.hp * foeRatio)))
        foe.hp = Math.max(1, Math.min(foe.card.hp, Math.round(foe.card.hp * myRatio)))
        markEffect(pendingEffects, f, 'buff')
        markEffect(pendingEffects, foe, 'debuff')
        skillEvent(f, foe, ' 🟡 [绝境] 血线触发！双方互换生命比例。')
      } else {
        hit(f, f, f.card.hp * p.failCostMax, 'skill', f.skill.logTemplate + ' 🟡 [绝境] 血线触发！换血失败', 1,
          { skillId: f.skill.id, nonlethal: true })
      }
      return
    }
    const presentation = empower(f, p)
    skillEvent(f, f, ' 🟡 [绝境] 血线触发！', presentation)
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
    const { f, t, before, damage, locked, type } = result
    const link = active(t, 'soulLink')
    const opposedHit = damage > 0 && f !== t
    const foe = f !== t && f.hp && (mode === 'royale' || f.team !== t.team) ? f : opponents(t)[0]
    if (!t.hp) {
      if (t.retired) return
      t.retired = true
      fallen.push(t)
      if (f !== t) f.kills++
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
      if (locked && t.passive.lastCounter && foe) {
        hit(t, foe, attackStat(t) * t.passive.lastCounter, 'skill', t.skill.logTemplate, 0, { skillId: t.skill.id })
      }
      threshold(t, foe, before)
    }
    if (link && opposedHit && type !== 'reflect' && f.hp && !resist(f, 'reflect')) {
      hit(t, f, damage * link, 'reflect', '[同命契约] 反伤', 1, { skillId: t.skill.id })
    } else if (t.hp && f !== t && (damage || result.snapshot.absorbed) && t.passive.soulLink && !t.uses &&
        !result.snapshot.dotType && ['hit', 'critical', 'skill', 'combo', 'assist', 'burst'].includes(type)) {
      const p = roll(t, f, 'struck')
      if (p) {
        status(t, 'soulLink', p.soulLink, p.soulLinkTurns)
        markEffect(pendingEffects, t, 'buff')
        skillEvent(t, t, ' 签下同命契约。')
      }
    }
    if (damage && f !== t && t.hp && ['hit', 'critical', 'skill', 'combo', 'assist'].includes(type)) charge(t, f, 15)
  }
  function hit(...args) {
    const result = applyHit(...args)
    settle(result)
    return result?.damage || 0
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
    } else hit(helper, enemy, attackStat(helper) * .6, 'assist', '★ [羁绊援护] 追击')
  }
  function charge(f, t, amount) {
    const team = f.team
    if (!team.burst) return
    team.energy = Math.min(100, team.energy + amount)
    if (team.energy < 100 || !f.hp || !t.hp || f.card.stamina === 0) return
    team.energy = 0
    const power = team.members.reduce((sum, x) => sum + attackStat(x), 0) / team.members.length * 2.4
    hit(f, t, power, 'burst', '[合体奥义] ' + burstNames[team.burst], 0,
      { members: team.members.map(x => x.card.key), lineage: team.burst })
  }
  function dodge(t) {
    if (active(t, 'frost')) return 0
    return (t.card.classId === 'ranger' ? .24 : .07) +
      (t.team.levels.specialist && t.card.classId === 'ranger' && t.turn <= 1 ? .15 : 0)
  }
  function counter(f, t, power, sure = false, pierce = 0) {
    if (!t.hp || !f.hp) return
    if (!sure && !f.passive.neverMiss && random() < dodge(t)) {
      event(f, t, 'dodge', name(t) + ' 闪过「' + f.skill.name + '」的反击。')
      return
    }
    hit(f, t, power, 'skill', f.skill.logTemplate + ' 反击', pierce, { skillId: f.skill.id })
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
  function swing(f, t, p, skill) {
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
    const daily = lowStar(f.card) && f.actions === 1 ? f.team.levels.daily : 0
    const firstHit = daily === 3 ? 1.3 : daily ? 1.15 : 1
    const caster = skill && f.team.levels.specialist && f.card.classId === 'caster' ? 1.1 : 1
    const rage = 1 + (f.passive.missingHpScale || 0) * f.maxMissingHp
    const power = attackStat(f) * (edge + (edge > 1 && f.team.levels.balanced ? .1 : 0)) *
      (.9 + random() * .2) * firstHit * caster * rage *
      (1 + f.team.turns * (f.team.levels.awakened === 3 ? .07 : f.team.levels.awakened ? .04 : 0))
    const sure = p.sure || f.passive.neverMiss
    const cannotEvade = sure || active(t, 'frost')
    const defendingTurn = Math.max(1, Math.min(t.turn + 1, Math.max(f.turn, t.turn)))
    const timing = skill ? 'skillHit' : 'basicHit'
    const def = cannotEvade && t.passive.evade ? {} :
      roll(t, f, timing, defendingTurn) || roll(t, f, 'defend', defendingTurn) || {}
    if (def.parry || def.reduce || def.evade || def.exposed) skillEvent(t, f)
    if (!def.parry && !cannotEvade && (def.evade || random() < dodge(t))) {
      event(f, t, 'dodge', name(t) + ' 闪过 ' + name(f) + (skill ? ' 的「' + f.skill.name + '」。' : ' 的普攻。'),
        0, skill ? { skillId: f.skill.id } : {})
      if (def.evade && def.counter) counter(t, f, attackStat(t) * def.counter, def.counterSure)
      return
    }
    const healthy = t.hp > t.card.hp * .6
    const beforeDispel = t.shield
    const detonate = p.detonate && t.shield
    if (detonate) t.shield = 0
    if (p.dispel) clearBuff(t, p.dispel === 'one')
    const dispelledShield = beforeDispel > 0 && t.shield === 0
    const pierce = p.trueDamage ? 1 : p.armorPierce ?? p.pierce ?? 0
    const shieldPierce = p.trueDamage ? 1 : p.shieldPierce ?? p.pierce ?? 0
    const reduction = def.reduce || -(def.exposed || 0)
    const critChance = (f.card.classId === 'saber' ? .22 + (f.team.levels.specialist ? .15 : 0) : .1) +
      (f.passive.selfCritBonus || 0)
    const critMultiplier = f.passive.selfCritMult || 1.65
    const bondCrit = f.team.levels.armored === 3 && f.team.turns === 1 && f === f.team.members[0]
    const multiplier = (p.power || 1) * (healthy ? 1 + (p.healthyBonus || 0) : 1)
    const extra = { advantage: edge, advantageBonus: edge > 1 && f.team.levels.balanced ? .1 : 0, ...(skill ? { skillId: f.skill.id } : {}) }
    let dealt = 0, biggestHit = 0, anyCritical = false
    let reflectedPower = 0, contact
    for (let i = 0; i < (p.hits || 1) && f.hp && t.hp; i++) {
      const critical = !!(p.crit || p.fixedCrit || bondCrit || ((!skill || p.independentCrit) && random() < critChance))
      anyCritical ||= critical
      const raw = p.currentHp ? t.hp * p.currentHp : power * multiplier * (critical && !p.fixedCrit ? critMultiplier : 1)
      if (def.parry) { reflectedPower += raw; continue }
      const type = skill ? 'skill' : critical ? 'critical' : 'hit'
      const label = skill ? f.skill.logTemplate + (p.flavor || '') + (critical ? ' 暴击' : '') : critical ? '暴击' : '普攻'
      const presentation = { ...extra, critical, hitIndex: i }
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
      reflectedPower += power * ((follow || 0) + (healthy ? p.healthyTrue || 0 : 0))
      if (!resist(f, 'reflect')) counter(t, f, reflectedPower * def.parry, true, 1)
      return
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
      const damage = hit(f, t, power * follow, 'combo', '折返追击', 0, { ...extra, hitIndex: p.hits || 1 }, 0, reduction)
      dealt += damage
      biggestHit = Math.max(biggestHit, damage)
    }
    if (healthy && p.healthyTrue && t.hp && f.hp) dealt += hit(f, t, power * p.healthyTrue, 'skill', f.skill.logTemplate + ' 追加真伤', 1, extra)
    if (dealt && f.hp && t.hp) for (const bomb of carried) {
      if (bomb.holder !== f) continue
      const chance = f === bomb.source ? bomb.passToEnemy : bomb.passToSelf
      if (random() < chance) passBomb(bomb, t, '接过了甩来的炸弹')
    }
    if (p.drain && dealt && f.hp) {
      const previousHp = f.hp
      heal(f, dealt * p.drain / f.card.hp)
      event(f, t, 'heal', name(f) + ' 汲取生命。', 0, { healed: f.hp - previousHp })
    }
    if (contact && t.hp && f.hp) {
      afterStruck(t, f, anyCritical)
      if (def.reduce && def.counter) counter(t, f, attackStat(t) * def.counter, def.counterSure)
      if (def.thorns && !resist(f, 'reflect')) counter(t, f, t.card.hp * def.thorns, true, 1)
    }
    if (t.team.levels.specialist && t.card.classId === 'shielder' && dealt) hit(t, f, dealt * .15, 'reflect', '重装反震', 1)
    if (anyCritical) assist(f, t, false)
    if (biggestHit > t.card.hp * .25) assist(t, f, true)
  }
  function prepareAttack(f, t, p) {
    if (!p) return p
    if (p.silencedCritPower && active(t, 'silence')) return { ...p, power: p.silencedCritPower, crit: true }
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
        return { power: p.rouletteGun, sure: true, trueDamage: true, crit: true }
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
      const target = opponents(f)[0]
      if (!target) continue
      announce(f)
      hotPotatoes.push({ ...f.passive.hotPotato, source: f, holder: target })
      markEffect(pendingEffects, target, 'debuff')
      skillEvent(f, target, ' 给' + name(target) + '挂上定时炸弹。')
    }
  }
  for (tick = 1; tick <= 900; tick++) {
    pendingCasts.length = 0
    const standing = living()
    if (standing.length < 2 || (mode !== 'royale' && standing.every(f => f.team === standing[0].team))) break
    const lineup = relay ? Object.values(teams).map(team => team.members.find(f => f.hp)) : standing
    const f = [...lineup].sort((a,b) => a.next - b.next)[0]
    for (const bench of standing.filter(x => !lineup.includes(x))) bench.next = Math.max(bench.next, f.next + .65)
    const targets = lineup.filter(t => t !== f && (mode === 'royale' || t.team !== f.team))
    const t = targets[Math.floor(random() * targets.length)]
    f.next = f.regularNext ?? f.next + (f.card.classId === 'ranger' ? .87 : 1) + random() * .20
    f.regularNext = undefined
    f.fought = t.fought = true
    f.turn++
    for (const [key, s] of Object.entries(f.status)) if (s.until < f.turn) delete f.status[key]
    if (f.passive.growth) {
      f.buffs.push(f.passive.growth.buff)
      f.bonusResistance += f.passive.growth.resistance
      markEffect(pendingEffects, f, 'buff')
    }
    tickBombs(f)
    for (const dot of [...f.dots]) {
      if (!f.hp || !f.dots.includes(dot)) continue
      dot.turns--
      if (dot.type !== 'mine' || !dot.turns) {
        const label = dot.type === 'mine' ? '延时雷引爆' : '留下的火种灼烧'
        hit(dot.source, f, dot.power, dot.type === 'mine' ? 'skill' : dot.type, label, 1, { cue: 'dot', dotType: dot.type })
      }
    }
    f.dots = f.dots.filter(d => d.turns > 0)
    if (!f.hp || !t.hp) {
      f.extraStreak = 0
      continue
    }
    if (f.skip) {
      f.skip--
      f.extraStreak = 0
      event(f, t, 'skip', name(f) + (f.feigning ? ' 💤 [装死]' : ' ' + f.skipReason) + ' 跳过本回合。')
      continue
    }
    f.actions++
    f.team.turns++
    const atTurn = roll(f, t, 'turn')
    if (atTurn) {
      if (atTurn.costMax) hit(f, f, f.card.hp * atTurn.costMax, 'skill', f.skill.logTemplate + ' 消耗生命', 1)
      if (!f.hp || !t.hp) continue
      const presentation = empower(f, atTurn)
      skillEvent(f, f, '', presentation)
    }
    const lastStand = f.lastStandLeft > 0
    let attack = prepareAttack(f, t, roll(f, t, 'attack'))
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
    swing(f, t, attack || {}, !!attack)
    charge(f, t, 20)
    if (lastStand) {
      f.lastStandLeft = 0
      if (f.hp && opponents(f).length) {
        const before = f.hp
        f.hp = 0
        const snapshot = event(f, f, 'skill', name(f) + ' 力竭退场。', before, { cue: 'status', skillId: f.skill.id })
        settle({ f, t: f, before, damage: before, type: 'skill', snapshot })
      }
    }
    if (attack?.extraTurn && f.hp && opponents(f).length && f.extraStreak < 3) {
      f.extraStreak++
      f.regularNext = f.next
      f.next = Math.min(...living().map(fighter => fighter.next)) - .01
    } else f.extraStreak = 0
    const last = events.at(-1)
    if (last) last.energy = Object.fromEntries(Object.entries(teams).filter(([,s]) => s.burst).map(([side,s]) => [side, s.energy]))
  }
  const victor = living().sort((a,b) => b.hp / b.card.hp - a.hp / a.card.hp)[0] || fallen.at(-1)
  const won = victor.card.side === 'player'
  const rank = won ? 1 : mode === 'royale' ? board.length - fallen.indexOf(players[0]) : 2
  const kills = players.reduce((sum,f) => sum + f.kills, 0)
  const score = Math.round(players.reduce((sum,f) => sum + f.damage,0) / 25) + kills * 20 + (won ? 60 : 10)
  return { events, result: { won, winnerKey: victor.card.key, winner: victor.card.name, loser: fallen.at(-1)?.card.name || '', rank, score, kills,
    finisher: events.findLast(e => e.dead)?.text || '', close: won && victor.hp <= victor.card.hp * .23,
    careers: players.filter(f => f.fought).map(f => ({ id: f.card.id, wins: Number(won), kills: f.kills })) } }
}
