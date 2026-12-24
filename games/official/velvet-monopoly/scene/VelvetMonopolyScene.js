import { Stage3D } from './stage3D.js'
import { Stage2D } from './stage2D.js'
import { throwDice } from './dice.js'
import { TILE_COUNT } from './atelier.js'
import { blendAim, pawnFollow } from './boardView.js'

function touchCenter(points) {
  const [a, b = a] = points.values()
  return {
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
    span: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)),
  }
}

export class VelvetMonopolyScene {
  constructor(container, handlers = {}) {
    this.container = container
    this.handlers = handlers
    this.animations = new Set()
    this.landings = new Map()
    this.dead = false
    this.motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    this.canvas = document.createElement('canvas')
    this.canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'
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
        if (!this.manualAim && !this.followAim) {
          this.stage.inspect(this.inspectedTile ?? null)
          this.stage.focus(this.focusedTile ?? null)
        }
      },
      options,
    )
    // Browsers can drop the first click after a pinch. Resolve taps on release
    // and ignore compatibility clicks for the entire touch sequence.
    const select = (event) => {
      const hit = this.pick(event.clientX, event.clientY)
      if (hit) this.handlers.onPick?.(hit)
    }
    const touches = new Map()
    let touchInput = false, gesturing = false
    container.addEventListener('pointerdown', (event) => {
      if (!touches.size) {
        touchInput = event.pointerType === 'touch' && Boolean(this.stage.frame.layout)
        gesturing = false
      }
      if (!touchInput || touches.size >= 2 || !this.handlers.canNavigate?.()) return
      container.setPointerCapture(event.pointerId)
      touches.set(event.pointerId, { x: event.offsetX, y: event.offsetY })
      if (touches.size === 2) gesturing = true
    }, options)
    const release = (event) => touches.delete(event.pointerId)
    container.addEventListener('lostpointercapture', release, options)
    container.addEventListener('pointerup', (event) => {
      const start = touches.get(event.pointerId)
      release(event)
      if (!start || gesturing || !this.handlers.canNavigate?.()) return
      if (Math.hypot(event.offsetX - start.x, event.offsetY - start.y) < 7) select(event)
    }, options)
    container.addEventListener('pointercancel', release, options)
    // A tap can mount a dialog under the finger before touchend. Don't let
    // the browser retarget a synthetic click to its backdrop or actions.
    container.addEventListener('touchend', (event) => {
      if (touchInput && event.cancelable) event.preventDefault()
    }, { ...options, passive: false })
    container.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType === 'touch') {
          if (!touches.has(event.pointerId) || !this.handlers.canNavigate?.()) return
          const from = touchCenter(touches)
          const point = { x: event.offsetX, y: event.offsetY }
          if (!gesturing && Math.hypot(point.x - from.x, point.y - from.y) < 7) return
          gesturing = true
          touches.set(event.pointerId, point)
          if (touches.size === 1 && this.inspectedTile == null && !this.manualAim) return
          const aim = this.stage.navigate(from, touchCenter(touches))
          this.inspectedTile = null
          this.manualAim = aim.zoom > 1 ? aim : null
          this.handlers.onNavigate?.(Boolean(this.manualAim))
          return
        }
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
        if (!touchInput) select(event)
      },
      options,
    )
    const scores = container.ownerDocument.getElementById('scores-dock') || container.ownerDocument.getElementById('scores')
    this.resize = () => {
      if (this.dead) return
      touches.clear()
      const layout = getComputedStyle(container).getPropertyValue('--board-layout').trim()
      const scoresBottom = scores?.getBoundingClientRect().bottom ?? 0
      this.stage.resize(
        Math.max(1, container.clientWidth),
        Math.max(1, container.clientHeight),
        Math.max(0, scoresBottom - container.getBoundingClientRect().top),
        layout,
        this.manualAim,
      )
      // The next game snapshot arrives after the pullback. Rotation during
      // that interval must not move landed pawns back to their starting tiles.
      this.landings.forEach((tile, seat) => this.stage.setPawn(seat, tile))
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
      const active = this.stage.render(time, this.followAim, this.animations.size > 0)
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
      this.landings.clear()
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
  async move(seat, from, steps, { fast = false, speed = 1, transferTo = null, follow = true } = {}) {
    if (this.dead || !Number.isInteger(steps) || steps < 0) return
    const landed = (from + steps) % TILE_COUNT
    const transfer = Number.isInteger(transferTo) && transferTo >= 0 && transferTo < TILE_COUNT && transferTo !== landed
    if (!steps && !transfer) return
    const quick = fast || seat !== 0
    let track = null
    if (follow && this.stage.frame.layout && !this.motion.matches) {
      this.manualAim = this.inspectedTile = this.focusedTile = null
      this.followAim = this.stage.beginFollow()
      this.handlers.onNavigate?.(false)
      track = pawnFollow(this.followAim, this.stage.frame.tall, quick, speed)
    }
    // The walk and an optional forced transfer share one camera timeline.
    const walkMs = this.motion.matches ? 100 : steps * (quick ? 68 : 126) / speed
    const flightMs = this.motion.matches ? 75 : (fast ? 430 : 620) / speed
    let notified = 0
    if (steps) await this.animate(walkMs, (k) => {
      const at = k * steps,
        leg = Math.min(steps - 1, Math.floor(at)),
        frac = Math.min(1, at - leg)
      const tile = (from + leg + 1) % TILE_COUNT
      const position = this.stage.setPawn(
        seat,
        tile,
        this.motion.matches ? 0 : Math.sin(frac * Math.PI) * 0.22,
        (from + leg) % TILE_COUNT,
        frac,
      )
      if (track) this.followAim = track(position, k * walkMs)
      if (Math.floor(at) > notified) {
        notified = Math.floor(at)
        this.handlers.onStep?.(seat)
      }
    })
    if (steps && !this.dead) this.stage.land(seat)
    if (transfer && !this.dead) {
      await this.animate(flightMs, (k) => {
        const fraction = k * k * (3 - 2 * k)
        const lift = this.motion.matches ? 0 : Math.sin(k * Math.PI) * 0.94
        const position = this.stage.setPawn(seat, transferTo, lift, landed, fraction)
        if (track) this.followAim = track(position, walkMs + k * flightMs)
      })
      if (!this.dead) this.stage.land(seat)
    }
    if (this.dead) return
    this.landings.set(seat, transfer ? transferTo : landed)
    if (track) {
      const last = this.followAim
      const overview = { x: 0, z: 0, zoom: 1 }
      await this.animate(quick ? 300 / Math.sqrt(speed) : 380, (k) => {
        this.followAim = blendAim(last, overview, k)
      })
      this.followAim = null
    }
  }
  transfer(seat, from, to, options) {
    return this.move(seat, from, 0, { ...options, transferTo: to })
  }
  focus(index) {
    this.manualAim = null
    this.focusedTile = index
    if (!this.dead) this.stage.focus(index)
  }
  inspect(index) {
    if (this.dead || (index != null && (!Number.isInteger(index) || index < 0 || index >= TILE_COUNT))) return
    this.manualAim = null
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
    const point = this.stage.project(kind, index)
    const rect = this.container.getBoundingClientRect()
    return point && { x: point.x + rect.left, y: point.y + rect.top }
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
