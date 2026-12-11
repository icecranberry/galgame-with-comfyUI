import { battleCue } from '../battleCue.mjs'
import { UR_CAST_RISE } from './urRegistration.js'
import { CHROME_YELLOW, ELECTRIC_VIOLET, FOIL_SILVER, MAGENTA } from './palette.js'
import { ARCANE_CYAN, ARCANE_GOLD, ARCANE_WHITE, ARROW_JADE, SHIELD_AMBER, SWORD_SILVER } from './battleInk.js'

export const impactAt = .36
export const launchAt = .17
const clamp = n => Math.max(0, Math.min(1, n))
const smooth = n => {
  const p = clamp(n)
  return p * p * (3 - 2 * p)
}
const quiet = new Set(['status', 'heal', 'relay', 'skip'])
const reactive = new Set(['defend', 'struck', 'low', 'lethal'])
const trickWords = /防反|反击|反震|装死|锁血|掀桌|猜拳|硬币|赌命|不死|绝境|返照|互换|契约|轮盘|左轮|传花|换血|盲盒/
const classTint = { saber: SWORD_SILVER, shielder: FOIL_SILVER, ranger: ARROW_JADE, caster: ARCANE_CYAN, ex: ELECTRIC_VIOLET }
const classEdge = { saber: CHROME_YELLOW, shielder: SHIELD_AMBER, ranger: ARCANE_WHITE, caster: ARCANE_GOLD, ex: MAGENTA }
const awakeningTint = { saber: '#ff724c', caster: ARCANE_CYAN, shielder: SHIELD_AMBER, ranger: ARROW_JADE, ex: '#dc62ff' }

export function awakeningTiming(speed, reduced) {
  return reduced
    ? { duration: 900 / speed, launchTime: 0, leapTime: 0, contactTime: 470 / speed,
        entrance: 1, release: 800 / speed, exit: 90 / speed, prelude: 0 }
    : { duration: 2200 / speed, launchTime: 250 / speed, leapTime: 1000 / speed, contactTime: 1720 / speed,
        entrance: 190 / speed, release: 1310 / speed, exit: 280 / speed, prelude: -250 / speed }
}

export function battleCasts(event) {
  return (event.casts || []).map(cast => {
    const gamble = cast.gambleWon !== undefined || event.gambleWon !== undefined && cast.actor === event.actor
    const trick = gamble || reactive.has(cast.timing) ||
      event.type === 'reflect' || cast.actor !== event.actor || trickWords.test(cast.title || '') ||
      (!cast.timing && trickWords.test(event.text || ''))
    const support = !event.damage && (cast.timing === 'opening' || event.ward || event.cue === 'heal' ||
      event.cue === 'status' && !event.statusEffects?.some(effect => effect.kind === 'debuff'))
    const castStyle = event.type === 'burst' ? 'offensive' : trick ? 'trick' : support ? 'support' : 'offensive'
    return { ...cast, castStyle, gamble, burst: event.type === 'burst', role: cast.actor === event.actor ? 'primary' : 'secondary' }
  })
}

export function castTiming(event, speed = 1) {
  const casts = event.casts || []
  if (event.portraitPresentation && (casts.length || event.type === 'assist')) {
    // Keep portraits readable at 2x without stretching the quick exit.
    const factor = 1 / (1 + Math.max(0, speed - 1) * .35)
    const heavy = casts.some(cast => cast.castStyle !== 'support')
    const release = event.type === 'burst' ? 2400 : heavy ? 2200 : 2000
    return { entrance: 300 * factor, release: release * factor, exit: 190 * factor }
  }
  if (event.compactPresentation && event.type !== 'burst' && (casts.length || event.type === 'assist')) {
    const factor = 1 / (1 + Math.max(0, speed - 1) * .6)
    return { entrance: 100 * factor, release: 620 * factor, exit: 120 * factor }
  }
  if (event.type === 'assist' && !casts.length) {
    return { entrance: 300 / speed, release: 500 / speed, exit: 300 / speed }
  }
  const factor = 1 / (1 + Math.max(0, speed - 1) * .72)
  const heavy = casts.some(cast => cast.castStyle !== 'support')
  const hold = event.type === 'burst' ? 1500 : heavy ? 1400 : 790
  return { entrance: 140 * factor, release: casts.length ? hold * factor : 0, exit: 175 * factor }
}

export function dodgePoint(a, b, e) {
  const dx = b.x - a.x, dy = b.y - a.y, length = Math.hypot(dx, dy) || 1
  const stray = e.type === 'dodge' && /马枪炮/.test(e.text || '')
  return { x: b.x + (dx * .32 + dy * .48) / length,
    y: b.y + (dy * .32 - dx * .48) / length - (stray ? .38 : 0), z: b.z }
}

export function projectileOrigin(from, to, scale, cue, targetHome, top) {
  if (cue === 'phase') {
    const clearance = Math.max(0, top - targetHome.y)
    const height = Math.min(1.36 * targetHome.scale, Math.max(.72 * targetHome.scale, clearance - .46 * targetHome.scale))
    return { x: targetHome.x, y: targetHome.y + height, z: targetHome.z }
  }
  const dx = to.x - from.x, dy = to.y - from.y, length = Math.hypot(dx, dy) || 1
  const reach = scale * (cue === 'magic' ? .56 : .42)
  return { x: from.x + dx / length * reach, y: from.y + dy / length * reach, z: from.z }
}

export function createRelayFormation(fighters) {
  const placements = new Map(fighters.map(({ key }) => [key, { from: key, to: key }]))
  const retired = new Set(), covered = new Set()
  return {
    progress: 1,
    coversHealth: key => covered.has(key),
    retire(key) {
      if (retired.has(key)) return false
      retired.add(key)
      const side = fighters.find(f => f.key === key).side
      const team = fighters.filter(f => f.side === side)
      const living = team.filter(f => !retired.has(f.key))
      const occupied = new Set()
      for (const placement of placements.values()) placement.from = placement.to
      let moved = false
      for (const [rank, fighter] of living.entries()) {
        const placement = placements.get(fighter.key)
        placement.to = team[rank].key
        occupied.add(placement.to)
        moved ||= placement.from !== placement.to
      }
      for (const fighter of team) {
        if (retired.has(fighter.key) && occupied.has(placements.get(fighter.key).to)) covered.add(fighter.key)
      }
      this.progress = moved ? 0 : 1
      return moved
    },
    seats(base) {
      const positions = new Map(base.map(slot => [slot.f.key, slot]))
      const t = this.progress * this.progress * (3 - 2 * this.progress)
      const interpolate = (from, to) => from + (to - from) * t
      return base.map(({ f }) => {
        const placement = placements.get(f.key)
        const to = positions.get(placement.to)
        if (t === 1 || placement.from === placement.to) return { ...to, f }
        const from = positions.get(placement.from)
        return { ...to, f, x: interpolate(from.x, to.x), y: interpolate(from.y, to.y), z: interpolate(from.z, to.z),
          roll: interpolate(from.roll, to.roll), yaw: interpolate(from.yaw, to.yaw), scale: interpolate(from.scale, to.scale) }
      })
    },
  }
}

export function battlePresentation(event, actor, target, previous, next, previousShield = 0) {
  const e = { ...event, actorClass: event.actorClass ?? actor.classId, targetClass: event.targetClass ?? target.classId }
  e.quietDamage = Boolean(e.reactiveDamage || e.echoSegment)
  // Older saves include shield balances but no separate absorption event.
  if (e.absorbed === undefined && !e.cue && ['hit','critical','combo','skill','assist','burst','reflect'].includes(e.type)) {
    e.absorbed = Math.max(0, previousShield - (e.shield ?? previousShield))
    e.blocked = !e.damage && e.absorbed > 0
    e.shieldBroken = e.absorbed > 0 && !e.shield
  }
  e.cue = battleCue(e)
  e.ward ??= e.cue === 'status' && (e.type === 'assist' || e.actor === e.target && e.actorShield > 0)
  e.quiet = quiet.has(e.cue) || e.type === 'skip' || e.quietDamage
  const selfRetire = e.cue === 'status' && e.actor === e.target && e.damage > 0 && !e.quietDamage
  e.ko = !!e.dead && e.type !== 'dodge' && (e.quietDamage ? e.dotType !== undefined || e.echoSegment : !e.quiet || selfRetire)
  e.critical = !!e.critical || e.type === 'critical'
  e.heavy = e.critical || e.advantage > 1 || e.shieldBroken || !e.quiet && e.type === 'skill'
  const finisher = e.ko || e.type === 'burst'
  e.duration = e.quietDamage && !e.ko ? 420 : e.ko ? 2450 : finisher ? 1200 : e.quiet ? 400 : e.heavy ? 850 : 620
  if (e.statusEffects?.length) e.duration = Math.max(850, e.duration)
  // Minimum time from contact until the HUD may switch to the next matchup.
  e.readTime = e.quietDamage && !e.ko ? 680 : finisher ? 2100 : e.heavy ? 1650 : e.quiet ? 1400 : 1250
  if (e.type === 'assist') e.readTime = 500
  if (e.type === 'skill' && (e.cue === 'status' || e.cue === 'heal') && !e.damage && !e.absorbed && !e.shieldBroken) {
    e.readTime = 600
  }
  if (!finisher && !e.quiet) {
    const recovery = e.duration * (1 - impactAt)
    const basicAttack = e.type === 'hit' || e.type === 'critical'
    const advantageHit = e.advantage > 1 && e.damage > 0 && !e.shieldBroken
    if (e.type === 'hit' && !e.heavy) e.readTime = recovery + 350
    if (basicAttack && (e.critical || advantageHit)) {
      e.impactAnimationReadTime = e.readTime
      e.readTime = recovery + 500
    }
    if (e.type === 'skill' && e.damage > 0 && e.cue !== 'dot') e.readTime = recovery + 500
  }
  e.stop = e.quiet || e.type === 'dodge' ? 0 : e.ko ? 480 : e.type === 'burst' ? 110 :
    e.cue === 'melee' && e.actorClass === 'shielder' ? (e.heavy ? 85 : 56) :
    e.cue === 'melee' && e.actorClass === 'saber' ? (e.heavy ? 72 : 26) : e.heavy ? 55 : 30
  e.followIn = e.cue === 'ranged' && e.type === 'combo' && previous?.actor === e.actor && previous?.target === e.target &&
    battleCue({ ...previous, actorClass: e.actorClass }) === 'ranged' && !previous.dead
  e.followOut = e.cue === 'ranged' && next?.type === 'combo' && next.actor === e.actor && next.target === e.target
  e.dotType ??= e.cue === 'dot' ? (/延时雷/.test(e.text || '') ? 'mine' : e.type) : undefined
  e.tint = e.cue === 'dot' ? ({ burn: '#ff543e', mine: '#ffab33' }[e.dotType] || MAGENTA) :
    e.type === 'overheat' ? '#ef684a' : e.cue === 'heal' || e.type === 'burst' ? ARCANE_GOLD :
    e.ward || e.cue === 'reflect' ? FOIL_SILVER : classTint[e.actorClass] || FOIL_SILVER
  e.edgeTint = e.type === 'burst' ? ARCANE_WHITE : e.cue === 'reflect' ? SHIELD_AMBER :
    e.critical ? '#ffffff' : e.advantage > 1 ? ARCANE_GOLD : classEdge[e.actorClass] || ARCANE_WHITE
  e.casts = event.casts === undefined ? undefined : battleCasts(e)
  if (e.awakening) {
    e.quiet = !(e.damage || e.shieldBroken)
    e.heavy = true
    e.duration = 2200
    e.readTime = 350
    e.stop = 105
    e.tint = awakeningTint[e.actorClass]
    e.edgeTint = classEdge[e.actorClass]
    e.casts = [{ actor: e.actor, castStyle: 'offensive', role: 'primary', awakening: true }]
  }
  return e
}

// Both renderers sample this clock. Particle time keeps running during the contact hold.
export function battleFrame(elapsed, duration, stop, timing, contactTime = duration * impactAt, speed = 1) {
  const after = clamp((elapsed - contactTime) / (duration - contactTime))
  const t = elapsed < contactTime ? impactAt * clamp(elapsed / contactTime) : impactAt + (1 - impactAt) * after
  const recovery = clamp((elapsed - contactTime - stop) / (duration - contactTime - stop))
  const wind = clamp(t / .24)
  const launch = clamp((t - .24) / (impactAt - .24))
  const drive = t < impactAt ? launch ** 4 : (1 - recovery) ** 3
  const heldMs = elapsed - contactTime
  const tremorTime = Math.min(stop, 110)
  const tremor = heldMs > 0 && heldMs < tremorTime ? Math.sin(heldMs * .25) * .009 * (1 - heldMs / tremorTime) : 0
  const motionTime = t < impactAt ? t : impactAt + recovery * (1 - impactAt)
  const castAge = timing.release ? timing.prelude + elapsed : 0
  const castEnter = timing.release ? clamp(castAge / timing.entrance) : 0
  const castDrift = timing.release ? clamp((castAge - timing.entrance) / (timing.release - timing.entrance)) : 0
  const castExit = timing.release ? clamp((castAge - timing.release) / timing.exit) : 1
  const castProgress = timing.release ? clamp(castAge / timing.release) : 0
  const portraitRiseWindow = timing.release ? Math.min(.82, 300 / speed / timing.release) : 1
  const awakeningMotion = timing.leapTime === undefined ? 0 : clamp((elapsed - timing.leapTime) / Math.max(1, contactTime - timing.leapTime))
  return { t, recovery, motionTime, tremor, castExit, castEnter, castDrift, castProgress, portraitRiseWindow, awakeningMotion,
    flight: clamp((t - launchAt) / (impactAt - launchAt)), drive,
    brace: (1 - (1 - wind) ** 2) * (1 - launch), after,
    recoil: t < impactAt ? 0 : Math.exp(-7 * recovery) * Math.cos(8 * recovery) * (1 - recovery) }
}

export function castPose(frame, cast) {
  const secondary = cast.role === 'secondary'
  const delay = secondary ? .18 : 0
  const progress = clamp((frame.castProgress - delay) / (1 - delay))
  const lift = cast.awakening ? 1.4 * Math.sin(Math.PI * frame.awakeningMotion) :
    smooth(progress / .30) * (1 - smooth(frame.castExit))
  const gesture = smooth((progress - .30) / .70)
  // The strip may finish before impact. Keep ordinary casts suspended through
  // the contact freeze and use the strike's recovery clock for the return.
  const portraitLift = cast.awakening || cast.burst
    ? smooth(progress / .34) * (1 - smooth((progress - .72) / .24))
    : smooth((frame.castProgress - delay) / frame.portraitRiseWindow) * (1 - smooth(frame.recovery / .70))
  return { progress, lift, gesture, portraitLift, weight: secondary ? .62 : 1,
    sweep: frame.castExit < 1 ? .82 * progress + .18 * frame.castExit : 0 }
}

export function curseExposure(fighter, event, frame, cast, impacted) {
  const activePhase = frame.t < impactAt ? Math.sin(Math.PI * clamp(frame.t / impactAt)) * .88 : 0
  const summoning = fighter.classId === 'ex' && (cast
    ? Math.min(1, Math.max(cast.lift * cast.weight, activePhase))
    : event.cue === 'phase' ? activePhase : 0)
  const afflicted = impacted && (event.cue === 'phase' && event.type !== 'dodge' && event.target === fighter.key ||
    event.statusEffects?.some(effect => effect.kind === 'debuff' && effect.target === fighter.key))
  const landing = afflicted ? Math.min(1, .80 + frame.after * 5) * (1 - frame.after) ** 1.05 : 0
  return Math.max(summoning, landing)
}

// One white exposure and a damped camera kick on release of the frozen hit pose.
export function knockoutBurst(recovery) {
  const p = clamp(recovery / .25)
  const envelope = Math.min(1, p / .12) * (1 - p) ** 2
  return { opacity: envelope, width: 1.6 + 2.8 * (1 - (1 - p) ** 3),
    kickX: .13 * Math.sin(p * 16) * envelope, kickY: .085 * Math.sin(p * 23 + .6) * envelope }
}

// The arena stays centered in its layout slot. KO flights leave the game's visible edges.
export function arenaFlightBounds(w, h, pixelsPerUnit, viewport) {
  const centerX = (viewport?.left || 0) + w / 2
  return { left: -centerX / pixelsPerUnit, right: ((viewport?.width ?? w) - centerX) / pixelsPerUnit,
    top: ((viewport?.top || 0) + h / 2) / pixelsPerUnit }
}

// Top face of the tilted royale podium, plus the lowest corner of the printed card.
export const royalePodium = { y: -1.06, pitch: .2, widthScale: .86 }
export const portraitRoyalePodium = { y: -.70, pitch: .70, widthScale: .40 }
export function podiumSurface(ground, z) {
  return ground.y + .145 / Math.cos(ground.pitch) - z * Math.tan(ground.pitch)
}
export function standingCardY(ground, z, roll, scale) {
  return podiumSurface(ground, z)
    + scale * (1.085 * Math.abs(Math.cos(roll)) + .775 * Math.abs(Math.sin(roll))) + .06
}

export function battlePose(slot, a, b, e, frame, reduced, bounds, cast = e.casts?.find(item => item.actor === slot.f.key)) {
  const { drive, brace, recovery, recoil, t } = frame
  let x = slot.x, y = slot.y, z = slot.z, roll = slot.roll, scale = slot.scale, width = 1, yaw = 0, pitch = 0
  const dodging = e.type === 'dodge'
  const aim = dodging && slot.f.key === e.actor ? dodgePoint(a, b, e) : b
  const dx = aim.x - a.x, dy = aim.y - a.y, length = Math.hypot(dx, dy) || 1
  const ux = dx / length, uy = dy / length, strength = reduced ? .12 : 1
  const casting = !reduced && cast && castPose(frame, cast)
  const portraitCast = e.portraitPresentation && slot.f.rarity === 'UR' && (slot.f.sceneSubjectUrl || slot.f.cutoutUrl) &&
    casting && !cast.awakening && !cast.burst ? casting.portraitLift : 0
  if (casting && casting.lift > 0) {
    const { lift, gesture, weight } = casting
    const support = cast.castStyle === 'support', trick = cast.castStyle === 'trick'
    const focus = lift * weight
    const facing = (Math.sign(ux) || (slot.f.side === 'player' ? 1 : -1)) * (cast.role === 'secondary' ? -1 : 1)
    y += lift * (cast.role === 'secondary' ? .5 : 1) * (support ? .34 : trick ? .26 : .29)
    z += .20 * focus
    scale *= 1 + .05 * focus
    if (support) {
      roll -= slot.roll * focus
      yaw += facing * .19 * Math.sin(Math.PI * gesture) * focus
    } else if (trick) {
      if (cast.gamble) yaw += facing * Math.PI * 2 * gesture
      else {
        x -= facing * .16 * gesture * focus
        yaw -= facing * .21 * gesture * focus
      }
    } else {
      const lean = .105 * Math.sin(Math.PI * gesture) - .14 * smooth((gesture - .46) / .54)
      pitch += lean * focus
      z += .08 * smooth((gesture - .48) / .52) * focus
    }
  }
  if (slot.f.key === e.actor && !e.quietDamage) {
    let forward = 0, side = 0, lift = 0, twist = 0
    switch (e.cue) {
      case 'melee': {
        const guard = e.actorClass === 'shielder'
        const reach = e.ko ? .74 * Math.abs(ux) + 1.00 * Math.abs(uy) : .47 + .43 * Math.abs(uy) * portraitCast
        const windEnd = guard ? .26 : .22
        const thrust = clamp((t - windEnd) / (impactAt - windEnd))
        const load = (1 - (1 - clamp(t / windEnd)) ** 2) * (1 - thrust)
        const push = t < impactAt ? (guard ? thrust ** 2.65 : thrust ** 1.8) : (1 - recovery) ** (guard ? 2 : 4)
        forward = Math.max(.15, length - (a.scale + b.scale) * reach) * push - load * (guard ? .055 : .19)
        side = guard ? 0 : push * (.19 + .15 * Math.sin(Math.PI * push / 2))
        twist = guard ? 0 : .18 * load - .37 * push
        yaw -= guard ? 0 : .26 * push * strength
        pitch -= strength * (guard ? .19 : .07) * push
        y -= guard ? .16 * load * strength : -.22 * push * strength
        lift = push * (guard ? .10 : .31)
        scale *= 1 + strength * (guard ? .16 * load + .10 * push : .04 * (push + load))
        break
      }
      case 'ranged': {
        const draw = Math.sin(Math.PI * clamp(t / launchAt))
        const release = clamp((frame.motionTime - launchAt) / .28)
        const kick = Math.sin(Math.PI * Math.min(1, release * 3)) * (1 - release)
        forward = -.11 * kick
        twist = (ux || 1) * (.13 * draw - .075 * kick +
          (e.followIn || e.followOut ? .045 * Math.sin(Math.PI * t) : 0))
        scale *= 1 - .035 * draw * strength
        break
      }
      case 'magic':
        lift = .31 * (brace + drive)
        y += strength * .24 * (brace + drive)
        pitch += strength * (.12 * brace - .09 * drive)
        twist = .06 * brace - .035 * drive
        break
      case 'phase':
        lift = .26 * (brace + drive)
        y += strength * .19 * (brace + drive)
        width -= strength * .12 * brace
        pitch -= strength * .055 * drive
        break
      case 'reflect':
        lift = .13 * (brace + drive)
        pitch -= strength * .14 * drive
        scale *= 1 + .07 * strength * (brace + drive)
        break
      case 'status': case 'relay': case 'heal': case 'skip':
        lift = .12 * (brace + drive)
        y += strength * lift
        break
    }
    x += strength * (ux * forward - uy * side)
    y += strength * (uy * forward + ux * side)
    z += strength * lift
    roll += strength * (twist + (e.cue === 'phase' ? 0 : frame.tremor))
  }
  if (slot.f.key === e.target && (!e.quiet && !e.quietDamage || e.quietDamage && e.ko && (e.dotType || e.echoSegment))) {
    if (e.type === 'dodge') {
      const shift = clamp((t - .15) / (impactAt - .15))
      const evade = t < impactAt ? shift * shift * (3 - 2 * shift) : (1 - recovery) ** 2
      x -= uy * evade * .56 * strength
      y += ux * evade * .56 * strength
      roll += evade * .26 * strength
    } else {
      // Start a knockout flight from the held contact pose; ordinary hits spring back.
      const retreat = (e.ko ? .22 : e.cue === 'melee' && e.actorClass === 'shielder' ? .29 : e.heavy ? .22 : .12) *
        (e.ko && !reduced && t >= impactAt ? 1 : recoil)
      x += ux * retreat * strength
      y += uy * retreat * strength
      roll += strength * (frame.tremor + (ux || 1) * recoil * .11)
      if (e.ko && recovery > 0) {
        const side = Math.sign(b.x) || Math.sign(dx) || (b.f.side === 'player' ? -1 : 1)
        const flip = reduced ? (recovery >= .25 ? Math.PI : 0) : Math.PI * recovery / .46
        yaw += side * flip
        if (!reduced) {
          // Start the forward tumble on release and ease its angular speed toward the corner.
          pitch = -Math.PI * recovery * (3.6 - .7 * recovery)
          const margin = 1.65 * scale
          const liftAngle = Math.min(flip, Math.PI)
          x += ((side < 0 ? bounds.left : bounds.right) + side * margin - x) * recovery
          y += (bounds.top + margin - y) * recovery
          z += scale * .50 * Math.sin(liftAngle)
          roll -= side * .22 * recovery
        }
      }
    }
  }
  if (portraitCast && !slot.grounded && !(slot.f.key === e.target && e.ko && recovery > 0)) {
    // Budget the upper seat's normal headroom for the raised portrait. The card
    // moves down under its character at the top edge of a portrait screen.
    const upper = Math.max(0, a.y, b.y, slot.y)
    const clearance = scale * (2.17 * UR_CAST_RISE + .12) * portraitCast
    y = Math.min(y, upper - clearance)
  }
  if (slot.grounded) y = Math.max(y, standingCardY(slot.grounded, z, roll, scale))
  return { x, y, z, roll, scale, width, yaw, pitch }
}
