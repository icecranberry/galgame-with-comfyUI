import { ascensionMotion } from './ascensionPillar.js'

const clamp = n => Math.max(0, Math.min(1, n))
const ramp = (t, start, end) => clamp((t - start) / (end - start))
const smooth = t => t * t * (3 - 2 * t)
const upgradeTimeScale = 1.5
const statHoldSeconds = 1.2
const statFadeSeconds = .3
const cutInSeconds = .92
const breakSeconds = .95

export const isNewReveal = card => card.isNew ?? (card.gain === 'new')
export const isFoilReveal = card => Boolean(card.didFoilUpgrade || (isNewReveal(card) && card.drawnIsFoil))
export const isDoubleReveal = card => Boolean(card.didLimitBreak && isFoilReveal(card))

function phases(card) {
  if (isDoubleReveal(card)) return [['cutin', cutInSeconds], ['double', 1.68]]
  const list = []
  if (isNewReveal(card)) list.push(['new', .82])
  if (card.didLimitBreak) list.push(['ascend', breakSeconds])
  if (isFoilReveal(card)) list.push(['foil', 1.65])
  return list
}

export function revealStatRange(card, phase) {
  const s = card.statStages
  const foil = phase === 'foil'
  return {
    fromAtk: foil ? s.afterBreakAtk : s.beforeAtk,
    fromHp: foil ? s.afterBreakHp : s.beforeHp,
    toAtk: foil || phase === 'double' ? s.finalAtk : s.afterBreakAtk,
    toHp: foil || phase === 'double' ? s.finalHp : s.afterBreakHp,
  }
}

function sample(track, phase, t, length) {
  const c = track.card
  const combined = phase === 'double'
  const foil = phase === 'foil' || combined
  const asc = phase === 'ascend' || combined
  const first = phase === 'new', cutin = phase === 'cutin'
  const sweep = foil ? ramp(t,combined ? .24 : .18,combined ? .84 : .72)**1.75 : Number(!track.hasFoil)
  const s = c.statStages
  const {fromAtk,fromHp,toAtk,toHp} = revealStatRange(c,phase)
  const breakProgress = smooth(ramp(t,.30,combined ? .68 : .74))
  const foilProgress = smooth(ramp(t,combined ? .68 : .54,1.20))
  const progress = foil ? foilProgress : asc ? breakProgress : 0
  const middleAtk = combined ? s.afterBreakAtk : fromAtk
  const middleHp = combined ? s.afterBreakHp : fromHp
  const atk = fromAtk + (middleAtk-fromAtk)*breakProgress + (toAtk-middleAtk)*progress
  const hp = fromHp + (middleHp-fromHp)*breakProgress + (toHp-middleHp)*progress
  const pillar = asc ? ascensionMotion(t,c.isMaxBreakNow) : null
  const newHit = first ? Math.sin(Math.PI*ramp(t,0,.53)) : 0
  const impact = asc ? Math.max(0,1-Math.abs(t-.32)/.065) : 0
  const drive = smooth(ramp(t,.285,.35))*(1-smooth(ramp(t,.40,.95)))
  const foilPush = foil ? smooth(ramp(t,.18,.66))*(1-smooth(ramp(t,1.20,length))) : 0
  const rock = foil ? ramp(t,.85,length) : 0
  const charge = cutin ? smooth(ramp(t,0,.24)) : 0
  return {phase,t,length,sweep,pillar,impact,charge,
    level: c.didLimitBreak && (!asc || t < .49) ? c.prevBreakLevel : c.newBreakLevel,
    showFoil: foil ? t >= (combined ? .68 : .57) : Boolean(c.isFoil && !track.hasFoil),
    atk:Math.round(atk), hp:Math.round(hp),
    statRoll:(foil || asc) && (toAtk>fromAtk || toHp>fromHp) ? {atk,hp,progress} : null,
    ascend:asc ? ramp(t,.30,.94) : 0,
    newPulse:first ? ramp(t,0,.62) : 0,
    lift:(pillar?.lift ?? 0)+.23*newHit-.095*charge,
    depth:.42*newHit+(asc ? .53*drive-.13*pillar.charge*(1-drive)*(1-pillar.release) : 0)+.24*foilPush-.16*charge,
    rock:Math.sin(rock*Math.PI*2)*.40*Math.sin(Math.PI*rock)**.22,
    push:.065*foilPush+.045*impact,
    shake:.026*impact+(first && ['SR','SSR','UR'].includes(c.rarity) ? .015*newHit : 0),
    compact:track.compact, multiCard:track.multiCard}
}

// A single clock owns each slot's flip, effects, score roll and sound cues.
// Keys are pack slots: repeated card IDs in a five-pack have distinct histories.
export class PackRevealChoreographer {
  constructor({flip, frame, phase, settle, done}) {
    Object.assign(this,{flip,frame,phase,settle,done})
    this.tracks = []
    this.sweeping = false
  }
  get active() { return this.tracks.length > 0 }
  setSweeping(active) {
    this.sweeping = active
    if (active) return
    const now = performance.now()
    for (const tr of this.tracks) {
      if (tr.breakOnly && !tr.current) tr.start = Math.max(tr.start,(now-tr.origin)/1000)
    }
  }
  play(entries, {compact = false, manual = false, multiCard = entries.length > 1, reduced = false, append = false} = {}) {
    if (!append) this.finish()
    const running = this.active
    const origin = performance.now()
    let ordinary = 0
    const added = entries.map(({card,index}) => {
      const sequence = phases(card)
      const ordinaryFlip = sequence.length === 0
      const quickCascade = ordinaryFlip || sequence.length === 1 && sequence[0][0] === 'new'
      return {card,index,origin,sequence,compact,manual,multiCard,ordinaryFlip,quickCascade,hasFoil:isFoilReveal(card),
        cutIn:sequence[0]?.[0]==='cutin',breakOnly:sequence[0]?.[0]==='ascend',
        flipAt:compact && quickCascade ? ordinary++ * .055 : 0, flipped:false, current:null}
    })
    let special = 0
    for (const tr of added) {
      if (compact && !tr.quickCascade) tr.flipAt = (ordinary ? (ordinary-1)*.055+.30 : 0) + special++*.115
      tr.rate = compact ? .60 : 1
      const delay = manual || tr.ordinaryFlip ? 0 : tr.hasFoil && tr.card.foilRevealMode === 'reversal' ? .32 : .15
      tr.start = tr.flipAt + delay
    }
    // Let a break that already fired on a separate flip finish its motion before a new cut-in.
    let cutInEnd = -Infinity, breakingUntil = -Infinity
    for (const tr of this.tracks) {
      if (tr.finished) continue
      if (tr.cutIn) cutInEnd = Math.max(cutInEnd,tr.origin+(tr.start+cutInSeconds*tr.rate)*1000)
      if (tr.current==='ascend') breakingUntil = Math.max(breakingUntil,tr.origin+(tr.start+breakSeconds*tr.rate*upgradeTimeScale)*1000)
    }
    for (const tr of added) {
      if (!tr.cutIn) continue
      tr.start = Math.max(tr.start,(Math.max(cutInEnd,breakingUntil)-tr.origin)/1000)
      cutInEnd = tr.origin+(tr.start+cutInSeconds*tr.rate)*1000
    }
    this.tracks.push(...added)
    for (const tr of this.tracks) {
      if (tr.breakOnly && !tr.current) tr.start = Math.max(tr.start,(cutInEnd-tr.origin)/1000)
    }
    if (reduced) { this.finish(); return }
    if (running) {
      for (const tr of added) this.advance(tr,0)
      return
    }
    const draw = now => {
      // Clear the cut-in panel before another slot mounts its ascent on the same frame.
      for (const tr of this.tracks) if (tr.cutIn) this.advance(tr,(now-tr.origin)/1000)
      for (const tr of this.tracks) if (!tr.cutIn) this.advance(tr,(now-tr.origin)/1000)
      if (this.tracks.every(tr=>tr.finished)) this.finish(false)
      else this.raf = requestAnimationFrame(draw)
    }
    draw(origin)
  }
  advance(tr, elapsed) {
    if (tr.finished || elapsed < tr.flipAt) return
    if (!tr.flipped) { tr.flipped = true; this.flip(tr) }
    if (!tr.sequence.length) { this.settle(tr); tr.finished = true; return }
    let clock = elapsed-tr.start
    if(clock < 0 || this.sweeping && tr.breakOnly && !tr.current) {
      this.frame(tr,{...sample(tr,'waiting',0),atk:tr.card.statStages.beforeAtk,hp:tr.card.statStages.beforeHp,level:tr.card.prevBreakLevel})
      return
    }
    for(const [name,length] of tr.sequence) {
      const singleUpgrade = name === 'ascend' || name === 'foil'
      const hasPlaque = singleUpgrade || name === 'double'
      const motionDuration = length * tr.rate * (singleUpgrade ? upgradeTimeScale : 1)
      const duration = motionDuration + (hasPlaque ? statHoldSeconds + statFadeSeconds : 0)
      if(clock < duration) {
        const t = length * clamp(clock / motionDuration)
        if(tr.current !== name) { tr.current=name; this.phase(tr,name,motionDuration/length,clock) }
        const frame = sample(tr,name,t,length)
        if (hasPlaque) frame.statOpacity = clamp((duration-clock)/statFadeSeconds)
        this.frame(tr,frame)
        return
      }
      clock -= duration
    }
    this.settle(tr)
    tr.finished = true
  }
  finish(snap = true) {
    if (!this.active) return false
    cancelAnimationFrame(this.raf)
    for (const tr of this.tracks) {
      if (snap) this.flip(tr,true)
      if (!tr.finished) this.settle(tr,snap)
    }
    this.tracks = []
    this.done(snap)
    return true
  }
}
