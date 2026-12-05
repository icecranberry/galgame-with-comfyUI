import { ascensionMotion } from './ascensionPillar.js'

const clamp = n => Math.max(0, Math.min(1, n))
const ramp = (t, start, end) => clamp((t - start) / (end - start))
const smooth = t => t * t * (3 - 2 * t)
const upgradeTimeScale = 1.5
const statHoldSeconds = 1.2
const statFadeSeconds = .3

export const isDoubleReveal = card => !!(card.didLimitBreak && (card.drawnIsFoil || card.didFoilUpgrade))
export const isNewReveal = card => card.isNew ?? (card.gain === 'new')

function phases(card) {
  const list = []
  if (isNewReveal(card)) list.push(['new', .82])
  if (isDoubleReveal(card)) return [...list, ['foil', 1.65]]
  if (card.didLimitBreak) list.push(['ascend', .95])
  else if (card.overflowDust > 0) list.push(['dust', .67])
  if (card.drawnIsFoil || card.didFoilUpgrade) {
    if (card.overflowDust > 0) list.push(['pause', .22])
    list.push(['foil', 1.65])
  }
  return list
}

export function revealStatRange(card, phase) {
  const s = card.statStages
  const foil = phase === 'foil'
  const afterBreak = foil && !card.didLimitBreak
  return {
    fromAtk: afterBreak ? s.afterBreakAtk : s.beforeAtk,
    fromHp: afterBreak ? s.afterBreakHp : s.beforeHp,
    toAtk: foil ? s.finalAtk : s.afterBreakAtk,
    toHp: foil ? s.finalHp : s.afterBreakHp,
  }
}

function sample(track, phase, t) {
  const c = track.card
  const coated = c.isFoil && !c.didFoilUpgrade && !c.isNew
  const foil = phase === 'foil', asc = phase === 'ascend'
  const sweep = foil ? ramp(t,.18,.72)**1.75 : Number(coated && !track.hasFoil)
  const progress = smooth(foil ? ramp(t,.54,1.20) : asc ? ramp(t,.30,.74) : 1)
  const {fromAtk,fromHp,toAtk,toHp} = revealStatRange(c,phase)
  const atk = fromAtk + (toAtk-fromAtk)*progress, hp = fromHp + (toHp-fromHp)*progress
  const level = (asc && t < .50) || (foil && t < .57) ? c.prevBreakLevel : c.newBreakLevel
  return {phase,t,sweep,level,pillar:asc ? ascensionMotion(t,c.isMaxBreakNow) : null, showFoil:foil ? t >= .57 : !!sweep,
    atk:Math.round(atk), hp:Math.round(hp),
    statRoll:(foil || asc) && (toAtk>fromAtk || toHp>fromHp) ? {atk,hp,progress} : null,
    ascend:asc ? ramp(t,.30,.94) : 0, compact:track.compact}
}

// A single clock owns each slot's flip, effects, score roll and sound cues.
// Keys are pack slots: repeated card IDs in a five-pack have distinct histories.
export class PackRevealChoreographer {
  constructor({flip, frame, phase, settle, done}) {
    Object.assign(this,{flip,frame,phase,settle,done})
    this.tracks = []
  }
  get active() { return this.tracks.length > 0 }
  play(entries, {compact = false, manual = false, reduced = false, append = false} = {}) {
    if (!append) this.finish()
    const running = this.active
    const origin = performance.now()
    let ordinary = 0
    const added = entries.map(({card,index}) => {
      const sequence = phases(card)
      const ordinaryFlip = sequence.every(([name])=>name==='new')
      return {card,index,origin,sequence,compact,manual,ordinaryFlip,hasFoil:sequence.some(([name])=>name==='foil'),
        flipAt:compact && ordinaryFlip ? ordinary++ * .055 : 0, flipped:false, current:null}
    })
    let special = 0
    for (const tr of added) {
      if (compact && !tr.ordinaryFlip) tr.flipAt = (ordinary ? (ordinary-1)*.055+.30 : 0) + special++*.115
      tr.rate = compact ? .60 : 1
      tr.start = tr.flipAt + (manual || isNewReveal(tr.card) || isDoubleReveal(tr.card) ? 0 : tr.card.foilRevealMode === 'reversal' && !tr.card.didLimitBreak ? .32 : .14)*tr.rate
    }
    this.tracks.push(...added)
    if (reduced) { this.finish(); return }
    if (running) {
      for (const tr of added) this.advance(tr,0)
      return
    }
    const draw = now => {
      for (const tr of this.tracks) this.advance(tr,(now-tr.origin)/1000)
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
    if(clock < 0) {
      this.frame(tr,{...sample(tr,'waiting',0),atk:tr.card.statStages.beforeAtk,hp:tr.card.statStages.beforeHp,level:tr.card.prevBreakLevel})
      return
    }
    for(const [name,length] of tr.sequence) {
      const hasPlaque = name === 'ascend' || name === 'foil'
      const scale = tr.rate * (hasPlaque ? upgradeTimeScale : 1)
      const motionDuration = name === 'pause' ? length : length * scale
      const duration = motionDuration + (hasPlaque ? statHoldSeconds + statFadeSeconds : 0)
      if(clock < duration) {
        const t = length * clamp(clock / motionDuration)
        if(tr.current !== name) { tr.current=name; this.phase(tr,name,motionDuration/length) }
        const frame = sample(tr,name,t)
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
    this.done()
    return true
  }
}
