import { Stage3D } from './stage3D.js'
import { Stage2D } from './stage2D.js'
import { throwDice } from './dice.js'
import { TILE_COUNT } from './atelier.js'

export class VelvetMonopolyScene {
  constructor(container, handlers = {}) {
    this.container = container
    this.handlers = handlers
    this.animations = new Set()
    this.dead = false
    this.motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    this.canvas = document.createElement('canvas')
    this.canvas.style.cssText =
      'position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:manipulation'
    this.canvas.setAttribute('aria-label', '晴空街区 · 二十八格地契棋盘')
    this.isolation = container.style.isolation
    container.style.isolation = 'isolate'
    container.append(this.canvas)
    const context = this.canvas.getContext('webgl2', {
      antialias: true,
      alpha: true,
      depth: true,
      powerPreference: 'high-performance',
    })
    const draw = () => this.requestFrame()
    const useCanvas = () => {
      const replacement = this.canvas.cloneNode(false)
      this.canvas.replaceWith(replacement)
      this.canvas = replacement
      this.stage = new Stage2D(replacement, container, draw)
      replacement.dataset.renderer = 'canvas'
    }
    if (context) {
      try {
        this.stage = new Stage3D(this.canvas, context, container, draw)
        this.canvas.dataset.renderer = 'webgl'
      } catch (error) {
        console.warn('棋盘切换到平面渲染', error)
        useCanvas()
      }
    } else useCanvas()
    this.events = new AbortController()
    const options = { signal: this.events.signal }
    // Delegate through the container so losing a GL context can replace the
    // canvas without invalidating input handlers or an in-flight dice roll.
    this.canvas.addEventListener(
      'webglcontextlost',
      (event) => {
        event.preventDefault()
        if (this.dead || !(this.stage instanceof Stage3D)) return
        this.stage.dispose()
        useCanvas()
        this.stage.occluded = this.occluded
        this.resize()
        if (this.state) this.stage.update(this.state)
        this.stage.target(this.targetKind, this.validIndices || [])
        this.stage.inspect(this.inspectedTile ?? null)
        this.stage.focus(this.focusedTile ?? null)
      },
      options,
    )
    container.addEventListener(
      'pointermove',
      (event) => {
        const hit = this.pick(event.clientX, event.clientY)
        this.stage.hover(hit)
        this.handlers.onHover?.(hit)
      },
      options,
    )
    container.addEventListener(
      'pointerleave',
      () => {
        this.stage.hover(null)
        this.handlers.onHover?.(null)
      },
      options,
    )
    container.addEventListener(
      'click',
      (event) => {
        const hit = this.pick(event.clientX, event.clientY)
        if (hit) this.handlers.onPick?.(hit)
      },
      options,
    )
    const scores = container.ownerDocument.getElementById('scores-dock') || container.ownerDocument.getElementById('scores')
    this.resize = () => {
      if (this.dead) return
      const scoresBottom = scores?.getBoundingClientRect().bottom ?? 0
      this.stage.resize(
        Math.max(1, container.clientWidth),
        Math.max(1, container.clientHeight),
        Math.max(0, scoresBottom - container.getBoundingClientRect().top),
      )
      draw()
    }
    this.observer = new ResizeObserver(this.resize)
    this.observer.observe(container)
    if (scores) this.observer.observe(scores)
    this.resize()
  }
  requestFrame() {
    if (this.dead || this.frame) return
    this.frame = requestAnimationFrame((time) => {
      this.frame = 0
      for (const anim of [...this.animations]) {
        const k = Math.min(1, (time - anim.start) / anim.duration)
        anim.tick(Math.max(0, k))
        if (k >= 1) {
          this.animations.delete(anim)
          anim.resolve()
        }
      }
      const active = this.stage.render(time)
      if (active || this.animations.size) this.requestFrame()
    })
  }
  animate(duration, tick) {
    if (this.dead) return Promise.resolve()
    return new Promise((resolve) => {
      this.animations.add({ start: performance.now(), duration: Math.max(1, duration), tick, resolve })
      this.requestFrame()
    })
  }
  update(s) {
    if (!this.dead && s?.players && s?.tiles) {
      this.state = s
      this.stage.update(s)
    }
  }
  setOccluded(value) {
    if (this.dead || this.occluded === value) return
    this.occluded = this.stage.occluded = value
    this.container.classList.toggle('vm-occluded', value)
    this.stage.ambientChange()
  }
  async roll(charge = 0.5, controlledTotal = null, { fast = false } = {}) {
    if (this.pendingRoll) return this.pendingRoll
    if (this.dead) return [1, 1]
    const { frames, result } = throwDice(Math.min(1, Math.max(0, Number(charge) || 0)), controlledTotal)
    // Sound and transforms are replayed on the same timeline, including frames skipped by the display.
    let played = -1
    const finish = this.animate(
      this.motion.matches ? 120 : Math.min(this.state?.active === 0 ? 1400 : 850, frames.length * 14) / (fast ? 2 : 1),
      (k) => {
        const index = Math.min(frames.length - 1, Math.floor(k * frames.length))
        let impact = 0
        for (let j = played + 1; j <= index; j++) impact = Math.max(impact, frames[j].impact)
        if (impact > 1.25) this.handlers.onImpact?.(Math.min(1, impact / 9))
        played = index
        this.stage.diceFrame(frames[index], result)
      },
    ).then(() => result)
    this.pendingRoll = finish
    try {
      return await finish
    } finally {
      this.pendingRoll = null
    }
  }
  async move(seat, from, steps, { fast = false, speed = 1, transferTo = null } = {}) {
    if (this.dead || !Number.isInteger(steps) || steps <= 0) return
    let notified = 0
    await this.animate(this.motion.matches ? 100 : steps * (fast || seat !== 0 ? 68 : 126) / speed, (k) => {
      const at = k * steps,
        leg = Math.min(steps - 1, Math.floor(at)),
        frac = Math.min(1, at - leg)
      const tile = (from + leg + 1) % TILE_COUNT
      this.stage.setPawn(
        seat,
        tile,
        this.motion.matches ? 0 : Math.sin(frac * Math.PI) * 0.22,
        (from + leg) % TILE_COUNT,
        frac,
      )
      if (Math.floor(at) > notified) {
        notified = Math.floor(at)
        this.handlers.onStep?.(seat)
      }
    })
    const landed = (from + steps) % TILE_COUNT
    if (!this.dead) this.stage.land(seat)
    await this.transfer(seat, landed, transferTo, { fast, speed })
  }
  async transfer(seat, from, to, { fast = false, speed = 1 } = {}) {
    if (this.dead || !Number.isInteger(to) || to < 0 || to >= TILE_COUNT || to === from) return
    await this.animate(this.motion.matches ? 75 : (fast ? 430 : 620) / speed, (k) => {
      const fraction = k * k * (3 - 2 * k)
      const lift = this.motion.matches ? 0 : Math.sin(k * Math.PI) * 0.94
      this.stage.setPawn(seat, to, lift, from, fraction)
    })
    if (!this.dead) this.stage.land(seat)
  }
  focus(index) {
    this.focusedTile = index
    if (!this.dead) this.stage.focus(index)
  }
  inspect(index) {
    if (this.dead || (index != null && (!Number.isInteger(index) || index < 0 || index >= TILE_COUNT))) return
    this.inspectedTile = index
    this.stage.inspect(index)
  }
  target(kind, validIndices = []) {
    if (!this.dead) {
      this.targetKind = kind
      this.validIndices = Array.from(validIndices)
      this.stage.target(kind, this.validIndices)
    }
  }
  pick(clientX, clientY) {
    if (this.dead) return null
    const b = this.canvas.getBoundingClientRect()
    if (clientX < b.left || clientY < b.top || clientX > b.right || clientY > b.bottom) return null
    const hit = this.stage.pick(clientX - b.left, clientY - b.top)
    if (this.targetKind) this.stage.hover(hit)
    return hit ? { ...hit, clientX, clientY } : null
  }
  project(kind, index) {
    return this.stage.project(kind, index)
  }
  dispose() {
    if (this.dead) return
    this.dead = true
    cancelAnimationFrame(this.frame)
    this.events.abort()
    this.observer.disconnect()
    this.animations.forEach((anim) => anim.resolve())
    this.animations.clear()
    this.stage.dispose()
    this.canvas.remove()
    this.container.classList.remove('vm-occluded')
    this.container.style.isolation = this.isolation
  }
}
window.VelvetMonopolyScene = VelvetMonopolyScene
