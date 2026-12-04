import { ascensionMotion } from './ascensionPillar.js'

const clamp = n => Math.max(0, Math.min(1, n))
const ramp = (t, start, end) => clamp((t - start) / (end - start))
const smooth = t => t * t * (3 - 2 * t)

export const doubleIntroSeconds = .72
export const isDoubleReveal = card => !!(card.didLimitBreak && (card.drawnIsFoil || card.didFoilUpgrade))
export const isNewReveal = card => card.isNew ?? (card.gain === 'new')

function phases(card) {
  const list = []
  if (isNewReveal(card)) list.push(['new', .82])
  if (isDoubleReveal(card)) list.push(['double',doubleIntroSeconds])
  if (card.didLimitBreak) list.push(['ascend', .95])
  else if (card.overflowDust > 0) list.push(['dust', .67])
  if (card.drawnIsFoil || card.didFoilUpgrade) {
    if (card.didLimitBreak || card.overflowDust > 0) list.push(['pause', .22])
    list.push(['foil', card.didLimitBreak ? 1.28 : 1.65])
  }
  return list
}

function sample(track, phase, t) {
  const c = track.card, s = c.statStages
  const coated = c.isFoil && !c.didFoilUpgrade && !c.isNew
  const foil = phase === 'foil', asc = phase === 'ascend'
  const sweep = foil ? ramp(t,.18,.72)**1.75 : Number(coated && !track.hasFoil)
  const progress = smooth(foil ? ramp(t,.54,1.20) : asc ? ramp(t,.30,.74) : phase==='double' ? 0 : 1)
  const fromAtk = foil ? s.afterBreakAtk : s.beforeAtk, fromHp = foil ? s.afterBreakHp : s.beforeHp
  const toAtk = foil ? s.finalAtk : s.afterBreakAtk, toHp = foil ? s.finalHp : s.afterBreakHp
  const atk = fromAtk + (toAtk-fromAtk)*progress, hp = fromHp + (toHp-fromHp)*progress
  const level = phase==='double' || (asc && t < .50) ? c.prevBreakLevel : c.newBreakLevel
  return {phase,t,sweep,level,pillar:asc ? ascensionMotion(t,c.isMaxBreakNow) : null, showFoil:foil ? t >= .57 : !!sweep,
    atk:Math.round(atk), hp:Math.round(hp),
    statRoll:(foil || asc) && (toAtk>fromAtk || toHp>fromHp) ? {atk,hp,progress} : null,
    ascend:asc ? ramp(t,.30,.94) : 0, compact:track.compact}
}

// A single clock owns flips, the quiet interval, both score rolls and sound cues.
// Keys are pack slots: repeated card IDs in a five-pack have distinct histories.
export class PackRevealChoreographer {
  constructor({flip, frame, phase, settle, done}) {
    Object.assign(this,{flip,frame,phase,settle,done})
    this.tracks = []
  }
  get active() { return this.tracks.length > 0 }
  play(entries, {compact = false, manual = false, reduced = false} = {}) {
    this.finish()
    let ordinary = 0
    this.tracks = entries.map(({card,index}) => {
      const sequence = phases(card)
      const ordinaryFlip = sequence.every(([name])=>name==='new')
      return {card,index,sequence,compact,manual,ordinaryFlip,hasFoil:sequence.some(([name])=>name==='foil'),
        flipAt:compact && ordinaryFlip ? ordinary++ * .055 : 0, flipped:false, current:null}
    })
    for (const tr of this.tracks) {
      if (compact && !tr.ordinaryFlip && ordinary) tr.flipAt = (ordinary-1)*.055+.30
      tr.rate = compact ? .60 : 1
      tr.start = tr.flipAt + (manual || isNewReveal(tr.card) || isDoubleReveal(tr.card) ? 0 : tr.card.foilRevealMode === 'reversal' && !tr.card.didLimitBreak ? .32 : .14)*tr.rate
    }
    if (reduced) { this.finish(); return }
    const origin = performance.now()
    const draw = now => {
      for (const tr of this.tracks) this.advance(tr,(now-origin)/1000)
      if (this.tracks.every(tr=>tr.finished)) this.finish(false)
      else this.raf = requestAnimationFrame(draw)
    }
    draw(origin)
  }
  advance(tr, elapsed) {
    if (tr.finished || elapsed < tr.flipAt) return
    if (!tr.flipped) { tr.flipped = true; this.flip(tr) }
    if (!tr.sequence.length) { tr.finished = true; return }
    let clock = (elapsed-tr.start)/tr.rate
    if(clock < 0) {
      this.frame(tr,{...sample(tr,'waiting',0),atk:tr.card.statStages.beforeAtk,hp:tr.card.statStages.beforeHp,level:tr.card.prevBreakLevel})
      return
    }
    for(const [name,length] of tr.sequence) {
      const duration = name === 'pause' ? length/tr.rate : length
      if(clock < duration) {
        const t = name === 'foil' ? clock*1.65/length : clock
        if(tr.current !== name) { tr.current=name; this.phase(tr,name,tr.rate*(name==='foil' ? length/1.65 : 1)) }
        this.frame(tr,sample(tr,name,t))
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
