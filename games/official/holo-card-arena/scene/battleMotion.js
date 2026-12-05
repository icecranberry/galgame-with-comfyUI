import { battleCue } from '../battleCue.mjs'
import { CHROME_YELLOW, ELECTRIC_VIOLET, FOIL_SILVER, MAGENTA } from './palette.js'

export const impactAt = .36
export const castEntrance = 140
export const castRelease = castEntrance + 1500
export const launchAt = .17
const clamp = n => Math.max(0, Math.min(1, n))
const quiet = new Set(['status', 'heal', 'relay', 'skip'])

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
  // Older saves include shield balances but no separate absorption event.
  if (e.absorbed === undefined && !e.cue && ['hit','critical','combo','skill','assist','burst','reflect'].includes(e.type)) {
    e.absorbed = Math.max(0, previousShield - (e.shield ?? previousShield))
    e.blocked = !e.damage && e.absorbed > 0
    e.shieldBroken = e.absorbed > 0 && !e.shield
  }
  e.cue = battleCue(e)
  e.ward ??= e.cue === 'status' && (e.type === 'assist' || e.actor === e.target && e.actorShield > 0)
  e.quiet = quiet.has(e.cue)
  e.ko = !!e.dead && !e.quiet && e.type !== 'dodge'
  e.critical = !!e.critical || e.type === 'critical'
  e.heavy = e.critical || e.advantage > 1 || e.shieldBroken || !e.quiet && e.type === 'skill'
  const finisher = e.ko || e.type === 'burst'
  e.duration = e.ko ? 2450 : finisher ? 1200 : e.quiet ? 400 : e.heavy ? 850 : 620
  if (e.statusEffects?.length) e.duration = Math.max(850, e.duration)
  // Minimum time from contact until the HUD may switch to the next matchup.
  e.readTime = finisher ? 2100 : e.heavy ? 1650 : e.quiet ? 1400 : 1250
  e.stop = e.quiet || e.type === 'dodge' ? 0 : e.ko ? 480 : e.type === 'burst' ? 110 :
    e.critical || e.type === 'skill' ? 75 : e.shieldBroken || e.advantage > 1 ? 55 : e.actorClass === 'shielder' ? 42 : 30
  e.followIn = e.cue === 'ranged' && e.type === 'combo' && previous?.actor === e.actor && previous?.target === e.target &&
    battleCue({ ...previous, actorClass: e.actorClass }) === 'ranged' && !previous.dead
  e.followOut = e.cue === 'ranged' && next?.type === 'combo' && next.actor === e.actor && next.target === e.target
  e.tint = e.blocked || e.shieldBroken || e.ward || e.type === 'reflect' ? FOIL_SILVER :
    e.type === 'overheat' || e.cue === 'dot' ? '#ef684a' : e.cue === 'heal' || e.heavy ? CHROME_YELLOW :
    e.cue === 'magic' ? MAGENTA : e.cue === 'phase' || e.quiet ? ELECTRIC_VIOLET : FOIL_SILVER
  return e
}

// Both renderers sample this clock. Particle time keeps running during the contact hold.
export function battleFrame(elapsed, duration, stop, prelude = 0, contactTime = duration * impactAt) {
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
  const castAge = prelude ? prelude + elapsed : 0
  const castSweep = clamp(castAge / castRelease)
  const castExit = clamp((castAge - castRelease) / Math.min(175, duration * (1 - launchAt)))
  const castLift = (1 - (1 - castSweep) ** 3) * (1 - castExit)
  return { t, recovery, motionTime, tremor, castSweep, castExit, castLift,
    castEnter: clamp(castAge / castEntrance), castDrift: clamp((castAge - castEntrance) / 1500),
    flight: clamp((t - launchAt) / (impactAt - launchAt)), drive,
    brace: (1 - (1 - wind) ** 2) * (1 - launch), after,
    recoil: t < impactAt ? 0 : Math.exp(-7 * recovery) * Math.cos(8 * recovery) * (1 - recovery) }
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

export function battlePose(slot, a, b, e, frame, reduced, bounds) {
  const { drive, brace, recovery, recoil, t } = frame
  let x = slot.x, y = slot.y, z = slot.z, roll = slot.roll, scale = slot.scale, width = 1, yaw = 0, pitch = 0
  if (!reduced && frame.castLift && e.casts?.some(cast => cast.actor === slot.f.key)) y += .25 * frame.castLift
  const dx = b.x - a.x, dy = b.y - a.y, length = Math.hypot(dx, dy) || 1
  const ux = dx / length, uy = dy / length, strength = reduced ? .12 : 1
  if (slot.f.key === e.actor) {
    let forward = 0, side = 0, lift = 0, twist = 0
    switch (e.cue) {
      case 'melee': {
        const guard = e.actorClass === 'shielder'
        const reach = e.ko ? .74 * Math.abs(ux) + 1.00 * Math.abs(uy) : .47
        forward = Math.max(.15, length - (a.scale + b.scale) * reach) * drive - brace * (guard ? .30 : .18)
        side = guard ? 0 : drive * .24
        twist = guard ? -.08 * drive : .19 * brace - .29 * drive
        yaw = guard ? 0 : -.19 * drive * strength
        lift = drive * .30
        scale *= 1 + strength * (guard ? .11 : .04) * (drive + brace)
        break
      }
      case 'ranged': {
        const entry = e.followIn ? .40 : 0, exit = e.followOut ? .40 : 0
        const flank = e.followIn ? -.40 : .40
        const shift = t < impactAt ? 1 - (1 - clamp(t / .24)) ** 2 : 1 - recovery
        side = t < impactAt ? entry + (flank - entry) * shift : exit + (flank - exit) * shift
        twist = -side * .34
        break
      }
      case 'magic':
        lift = .42 * (brace + drive)
        y += strength * .16 * (brace + drive)
        twist = .09 * brace - .05 * drive
        break
      case 'phase':
        forward = (length * .76) * drive
        side = .40 * drive
        lift = .62 * drive
        width -= strength * .83 * brace
        break
      case 'status': case 'relay': case 'heal': case 'skip':
        lift = .12 * (brace + drive)
        y += strength * lift
        break
    }
    x += strength * (ux * forward - uy * side)
    y += strength * (uy * forward + ux * side)
    z += strength * lift
    roll += strength * (twist + frame.tremor)
  }
  if (slot.f.key === e.target && !e.quiet) {
    if (e.type === 'dodge') {
      const evade = t < impactAt ? Math.sin(frame.flight * Math.PI / 2) : 1 - recovery
      x -= uy * evade * .43 * strength
      y += ux * evade * .43 * strength
      roll += evade * .20 * strength
    } else {
      // Start a knockout flight from the held contact pose; ordinary hits spring back.
      const retreat = (e.heavy ? .22 : .12) * (e.ko && !reduced && t >= impactAt ? 1 : recoil)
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
  if (slot.grounded) y = Math.max(y, standingCardY(slot.grounded, z, roll, scale))
  return { x, y, z, roll, scale, width, yaw, pitch }
}
