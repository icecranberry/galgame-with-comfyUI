import { EDGE_STEP, W, D, place, lotPlace, bands, seats, trackTop, lotTop, parkTop } from './atelier.js'
import { viewFrame, pawnSlot, cameraAim, boardPixelRatio, touchAim } from './boardView.js'
import { paintTileFace, tilePrintKey } from './tileArtwork.js'
import { labelOccluders, tileLabelLayout } from './tileLabelLayout.js'
import { islandOutline, islandHeight, waterfallPath } from './islandShape.js'
import { materialArt, landscapeAlbedo } from './materialLibrary.js'
import { COURTYARD_FOUNTAIN } from './toyLandscape.js'
import { drawCourtyardGarden } from './courtyardGarden.js'

const dark = '#243d4d',
  cream = '#fff8dc'
const corners = { 0: '🎪', 7: '⌂', 14: '✺', 21: '⇅' }
const events = {
  fate: '✦',
  tax: '¥',
  auction: '♢',
  jail: '⌂',
  wheel: '✺',
  warp: '⇅',
  start: '➜',
  shop: '★',
  news: '⚡',
  bonus: '+',
  heal: '♥',
  dare: '!',
  robin: '¥',
  snapshot: '◈',
  ticket: '⚑',
  chaos: '⇄',
}
const pipPoints = [
  [],
  [[0, 0]],
  [
    [-1, -1],
    [1, 1],
  ],
  [
    [-1, -1],
    [0, 0],
    [1, 1],
  ],
  [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ],
  [
    [-1, -1],
    [1, -1],
    [0, 0],
    [-1, 1],
    [1, 1],
  ],
  [
    [-1, -1],
    [-1, 0],
    [-1, 1],
    [1, -1],
    [1, 0],
    [1, 1],
  ],
]
export class Stage2D {
  constructor(canvas, container, draw) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.draw = draw
    this.tokens = []
    this.portraits = []
    this.portraitSources = []
    this.tileFaces = []
    this.dice = [
      { p: { x: -0.72, y: parkTop + 0.3, z: -0.18 }, face: 1 },
      { p: { x: 0.57, y: parkTop + 0.3, z: 0.3 }, face: 5 },
    ]
    this.valid = []
    this.camera = { x: 0, z: 0, zoom: 1 }
    this.outline = islandOutline()
    this.patterns = {}
    this.art = ['grass', 'cliff', 'pavers'].map((key) => {
      const image = new Image()
      image.onload = () => {
        this.patterns[key] = {
          pattern: this.ctx.createPattern(landscapeAlbedo(key, image), 'repeat'),
          size: image.naturalWidth,
        }
        draw()
      }
      image.src = materialArt[key]
      return image
    })
    this.roundel = new Image()
    this.roundel.onload = draw
    this.roundel.src = materialArt.roundel
    this.preference = matchMedia('(prefers-reduced-motion: reduce)')
    this.motion = !this.preference.matches
    this.ambientChange = () => {
      this.motion = !this.preference.matches
      clearTimeout(this.timer)
      this.timer = 0
      if (!document.hidden) draw()
    }
    this.preference.addEventListener('change', this.ambientChange)
    document.addEventListener('visibilitychange', this.ambientChange)
  }
  resize(w, h, scoresBottom, layout, manualAim) {
    this.w = w
    this.h = h
    this.frame = viewFrame(w, h, scoresBottom, layout)
    this.pan = null
    this.camera = manualAim || cameraAim(this.focused, this.inspected, this.frame.tall)
    this.ratio = boardPixelRatio(w, h)
    this.canvas.width = Math.round(w * this.ratio)
    this.canvas.height = Math.round(h * this.ratio)
    if (this.state) this.state.players.forEach((p, i) => this.setPawn(i, p.position))
    this.updateTileFaces()
  }
  navigate(from, to) {
    this.inspected = null
    this.pan = null
    this.camera = touchAim(this.frame, this.frame.tall ? Math.PI / 2 : 0, this.w, this.camera, from, to)
    this.draw()
    return this.camera
  }
  get s() {
    return this.frame.unit * this.camera.zoom
  }
  screen(x, y, z) {
    x -= this.camera.x
    z -= this.camera.z
    const { tall, elevation, centerY } = this.frame
    return {
      x: this.w / 2 + (tall ? -z : x) * this.s,
      y: centerY + ((tall ? x : z) * Math.sin(elevation) - y * Math.cos(elevation)) * this.s,
    }
  }
  project(kind, i) {
    if (kind === 'player' && this.tokens[i]) {
      const t = this.tokens[i]
      return this.screen(t.x, t.y + 0.455 * t.size, t.z)
    }
    const [x, z] = kind === 'lot' ? lotPlace(i) : place(i)
    return this.screen(x, kind === 'lot' ? lotTop + 0.6 : trackTop, z)
  }
  setPawn(seat, tile, lift = 0, from = null, k = 1) {
    const first = pawnSlot(this.state, seat, from ?? tile, this.frame.tall),
      last = pawnSlot(this.state, seat, tile, this.frame.tall)
    this.tokens[seat] = {
      x: first.x + (last.x - first.x) * k,
      z: first.z + (last.z - first.z) * k,
      y: trackTop + lift,
      size: first.scale + (last.scale - first.scale) * k,
      tile,
    }
    return this.tokens[seat]
  }
  update(state) {
    this.state = state
    state.players.forEach((p, i) => {
      this.setPawn(i, p.position)
      const src = p.portraits?.[p.emotion] || p.portrait || p.avatar || ''
      if (this.portraitSources[i] === src) return
      this.portraitSources[i] = src
      if (src) {
        const img = new Image()
        img.onload = () => {
          if (this.portraitSources[i] !== src) return
          this.portraits[i] = img
          this.draw()
        }
        img.src = src
      } else this.portraits[i] = null
    })
    this.updateTileFaces()
    this.draw()
  }
  updateTileFaces() {
    if (!this.frame || !this.state) return
    const { players, tiles } = this.state
    const { tall } = this.frame
    const blocks = labelOccluders(this)
    for (const tile of tiles) {
      const plan = tileLabelLayout(this, tile, blocks)
      const key = tilePrintKey(tile, tall, players, plan.id)
      const prior = this.tileFaces[tile.id]
      if (prior?.key === key) continue
      if (prior) prior.canvas.width = 0
      this.tileFaces[tile.id] = { key, canvas: paintTileFace(tile, tall, players, plan.values, 0.5) }
    }
  }
  box(x, y, w, h, r, fill, stroke = null) {
    const c = this.ctx
    c.beginPath()
    c.roundRect(x - w / 2, y - h / 2, w, h, r)
    if (fill) {
      c.fillStyle = fill
      c.fill()
    }
    if (stroke) {
      c.strokeStyle = stroke
      c.lineWidth = Math.max(1, 0.025 * this.s)
      c.stroke()
    }
  }
  ellipse(x, y, rx, ry, fill, stroke = null) {
    const c = this.ctx
    c.beginPath()
    c.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), 0, 0, 2 * Math.PI)
    if (fill) {
      c.fillStyle = fill
      c.fill()
    }
    if (stroke) {
      c.strokeStyle = stroke
      c.lineWidth = Math.max(1, this.s * 0.04)
      c.stroke()
    }
  }
  text(value, x, y, size, max, ink = dark) {
    const c = this.ctx
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillStyle = ink
    c.font = '800 ' + Math.max(5, size) + 'px ui-rounded,"Microsoft YaHei",system-ui,sans-serif'
    c.fillText(value, x, y, max)
  }
  texturedPath(key, alpha, units) {
    const art = this.patterns[key]
    if (!art?.pattern) return
    const g = this.ctx
    const center = this.screen(0, 0, 0)
    art.pattern.setTransform(
      new DOMMatrix()
        .translate(center.x, center.y)
        .scale((units * this.s) / art.size, (units * this.s * Math.sin(this.frame.elevation)) / art.size),
    )
    g.save()
    g.globalAlpha = alpha
    g.fillStyle = art.pattern
    g.fill()
    g.restore()
  }
  terrain(time) {
    const g = this.ctx,
      coast = this.outline
    const polygon = (points) => {
      points.forEach(({ x, y }, i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)))
      g.closePath()
    }
    const terrace = (spread, drop) =>
      coast.map(([x, z], i) =>
        this.screen(x * spread, islandHeight(x, z) - drop * (0.87 + 0.11 * Math.sin(i * 1.19)), z * spread),
      )
    const rim = terrace(1, 0),
      grassEdge = terrace(1, 0.11),
      ledge = terrace(0.98, 0.49),
      foot = terrace(0.88, 1.5)
    const bands = [
      [ledge, foot, '#9d806e'],
      [grassEdge, ledge, '#c6a184'],
      [rim, grassEdge, '#7b9b53'],
    ]
    for (const [top, base, color] of bands) {
      g.beginPath()
      for (let i = 0; i < top.length; i++) {
        const j = (i + 1) % top.length
        polygon([top[i], top[j], base[j], base[i]])
      }
      g.fillStyle = color
      g.fill()
      if (top !== rim) this.texturedPath('cliff', 0.8, 1.9)
    }
    g.beginPath()
    polygon(rim)
    g.fillStyle = '#9cca76'
    g.fill()
    this.texturedPath('grass', 0.75, 2.3)
    const river = waterfallPath.map(([x, y, z]) => this.screen(x, y, z))
    g.save()
    g.lineCap = g.lineJoin = 'round'
    for (const [width, ink] of [
      [0.25, '#68aca9'],
      [0.17, '#89d9d7'],
      [0.05, '#d5f5e5'],
    ]) {
      g.strokeStyle = ink
      g.lineWidth = width * this.s
      g.beginPath()
      river.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)))
      g.stroke()
    }
    for (let i = 0; i < 6; i++) {
      const at = ((time * 0.00022 + i / 6) % 1) * (river.length - 1)
      const j = Math.floor(at),
        f = at - j
      const x = river[j].x * (1 - f) + river[j + 1].x * f
      const y = river[j].y * (1 - f) + river[j + 1].y * f
      this.ellipse(x + Math.sin(i * 2.4) * this.s * 0.044, y, 0.014 * this.s, 0.031 * this.s, '#e5ffff')
    }
    g.restore()
  }
  lawn(t, time) {
    const [x, z] = lotPlace(t.id),
      p = this.screen(x, lotTop, z),
      track = this.project('tile', t.id),
      s = this.s,
      c = this.ctx
    const color = bands[t.group ?? Math.floor(t.id / EDGE_STEP)],
      picked = this.hovered?.tile === t.id || (this.kind === 'tile' && this.valid.includes(t.id))
    c.beginPath()
    c.moveTo(track.x, track.y)
    c.lineTo(p.x, p.y)
    c.strokeStyle = color
    c.lineWidth = s * 0.2
    c.stroke()
    this.ellipse(p.x, p.y, s * 0.71, s * 0.32, picked ? '#fff2af' : '#d3cca4', picked ? '#f09e36' : null)
    if (!picked) this.texturedPath('pavers', 0.86, 1.26)
    this.ellipse(p.x + 0.04 * s, p.y, 0.48 * s, 0.14 * s, 'rgba(61,66,51,.24)')
    c.save()
    c.translate(p.x, p.y)
    if (this.hovered?.index === t.id && this.bump) c.translate(0, -s * 0.08 * this.bump)
    if (t.type !== 'property') {
      this.box(0, -s * 0.26, s * 0.85, s * 0.55, s * 0.12, cream, color)
      this.text(corners[t.id] || events[t.type], 0, -s * 0.25, s * 0.48, s * 0.76, color)
    } else if (t.owner == null) {
      this.box(-s * 0.19, -s * 0.05, s * 0.065, s * 0.48, s * 0.02, '#a7794f')
      this.box(-s * 0.19, -s * 0.31, s * 0.65, s * 0.25, s * 0.045, cream, '#bf9766')
      this.text('待售', -s * 0.19, -s * 0.31, s * 0.15, s * 0.5)
      this.box(s * 0.34, -s * 0.1, s * 0.29, s * 0.25, s * 0.07, color)
    } else {
      this.districtHouse(t.group, t.level, color)
      if (t.id === 12) {
        c.save()
        for (let i = 0; i < 4; i++) {
          const phase = (time * 0.0004 + i * 0.25) % 1
          c.globalAlpha = 0.42 * (1 - phase)
          this.ellipse(
            (-0.2 + Math.sin(phase * 4 + i) * 0.09) * s,
            (-0.35 - phase * 0.48) * s,
            s * (0.03 + phase * 0.06),
            s * (0.038 + phase * 0.051),
            '#fffdf6',
          )
        }
        c.restore()
      }
      const x = s * (t.level === 3 ? 0.23 : 0.48),
        signY = s * (t.level === 3 ? -1.24 : -0.29),
        r = s * 0.192
      this.box(x, signY + r * 0.91, s * 0.042, s * 0.27, s * 0.01, seats[t.owner])
      this.ellipse(x, signY, r * 1.18, r * 1.18, cream, seats[t.owner])
      this.roundPortrait(t.owner, x, signY, r)
    }
    c.restore()
  }
  districtHouse(group, level, color) {
    const s = this.s,
      c = this.ctx,
      h = s * (0.36 + 0.18 * level)
    if (group === 0) {
      this.box(0, -h / 2, s * 0.7, h, s * 0.12, '#a2d8dc', '#fff1cd')
      this.box(0, -h / 2, s * 0.043, h, 0, cream)
      for (let petal = 0; petal < 6; petal++) {
        const angle = (petal * Math.PI) / 3
        this.ellipse(Math.cos(angle) * s * 0.25, -h + Math.sin(angle) * s * 0.11, s * 0.2, s * 0.14, color)
      }
      this.ellipse(0, -h, s * 0.12, s * 0.09, '#f8cc58')
    } else if (group === 1) {
      this.box(0, -h / 2, s * 0.54, h, s * 0.12, cream)
      for (let story = 0; story < level; story++) {
        const y = -h * ((story + 0.5) / level)
        this.box(0, y, s * 0.56, s * 0.13, s * 0.04, '#2696c4')
        this.ellipse(0, y, s * 0.066, s * 0.065, dark, '#ffe8b0')
      }
      this.box(0, -h, s * 0.7, s * 0.13, s * 0.06, '#236c9e')
      this.ellipse(0, -h - s * 0.09, s * 0.09, s * 0.09, '#ffd673')
    } else if (group === 2) {
      for (let tier = 0; tier < level; tier++) {
        const y = -s * tier * 0.255,
          w = s * (0.94 - tier * 0.18)
        this.box(0, y - s * 0.13, w, s * 0.3, s * 0.1, '#eabf52')
        this.ellipse(0, y - s * 0.26, w / 2, s * 0.11, '#fff9de')
        for (const x of [-0.3, 0, 0.3]) this.ellipse(w * x, y - s * 0.2, s * 0.07, s * 0.08, '#fff9de')
      }
      this.ellipse(0, -s * (level * 0.255 + 0.08), s * 0.09, s * 0.09, '#ee7167')
    } else {
      this.box(0, -h * 0.32, s * 0.83, h * 0.64, s * 0.05, '#765394', '#eedca6')
      const tip = -h - s * 0.09,
        hem = -h * 0.64
      for (const [stripe, paint] of [color, '#7857a7', '#d9baef', '#7750a8'].entries()) {
        const x = (-0.55 + 0.275 * stripe) * s
        c.beginPath()
        c.moveTo(0, tip)
        c.lineTo(x, hem)
        c.quadraticCurveTo(x + s * 0.14, hem + s * 0.12, x + s * 0.275, hem)
        c.closePath()
        c.fillStyle = paint
        c.fill()
      }
      this.text('✦', 0, tip - s * 0.04, s * 0.25, s * 0.37, '#f1bd52')
    }
  }
  pawnDraw(i, time) {
    const t = this.tokens[i],
      s = this.s,
      r = t.size * s * 0.24,
      p = this.project('player', i),
      base = this.screen(t.x, trackTop, t.z)
    const active = this.state.active === i
    if (active || (this.kind === 'player' && this.valid.includes(i)))
      this.ellipse(base.x, base.y, r * 1.48, r * 0.55, '#fff4b9', active ? '#f69b30' : seats[i])
    this.ellipse(base.x, base.y, r * 1.16, r * 0.43, seats[i], cream)
    this.ellipse(p.x, p.y, r, r, cream, seats[i])
    this.roundPortrait(i, p.x, p.y, r * 0.84)
    if (i === 0) {
      this.box(p.x, p.y + r * 0.94, r * 1.36, r * 0.58, r * 0.12, '#ffe18e')
      this.text('♛ 我', p.x, p.y + r * 0.94, r * 0.47, r * 1.3)
    }
    if (active)
      this.text(
        '▼',
        p.x,
        p.y - r * 1.59 + (this.motion ? Math.sin(time * 0.004) * 2 : 0),
        r * 0.72,
        r,
        '#eb7e35',
      )
  }
  roundPortrait(i, x, y, r) {
    const image = this.portraits[i],
      c = this.ctx
    if (image?.complete && image.naturalWidth) {
      const clip = Math.min(image.naturalWidth, image.naturalHeight),
        sx = (image.naturalWidth - clip) / 2,
        sy = (image.naturalHeight - clip) * 0.24
      c.save()
      c.beginPath()
      c.arc(x, y, r, 0, Math.PI * 2)
      c.clip()
      c.drawImage(image, sx, sy, clip, clip, x - r, y - r, r * 2, r * 2)
      c.restore()
    } else this.text(this.state.players[i].name.slice(0, 1), x, y, r * 1.1, r * 1.6, seats[i])
  }
  beginFollow() {
    this.pan = null
    this.focused = this.inspected = null
    return { ...this.camera }
  }
  render(time = 0, followAim) {
    if (followAim) this.camera = followAim
    if (this.pan) {
      const k = Math.min(1, Math.max(0, (time - this.pan.start) / 300)),
        eased = k * k * (3 - 2 * k)
      for (const key of ['x', 'z', 'zoom'])
        this.camera[key] = this.pan.from[key] + (this.pan.to[key] - this.pan.from[key]) * eased
      if (k === 1) this.pan = null
    }
    const c = this.ctx,
      s = this.s,
      { tall, elevation } = this.frame
    c.setTransform(this.ratio, 0, 0, this.ratio, 0, 0)
    c.clearRect(0, 0, this.w, this.h)
    const center = this.screen(0, 0, 0),
      sy = Math.sin(elevation)
    const waterTime = this.motion ? time : 0
    this.terrain(waterTime)
    this.box(
      center.x,
      center.y,
      (tall ? D : W) * 6.18 * s,
      (tall ? W : D) * 6.18 * s * sy,
      s * 0.28,
      '#8ba58d',
    )
    this.box(
      center.x,
      center.y,
      (tall ? D : W) * 6.03 * s,
      (tall ? W : D) * 6.03 * s * sy,
      s * 0.18,
      '#b2db80',
    )
    drawCourtyardGarden(this, waterTime)
    const pl = this.screen(0, parkTop, 0)
    this.ellipse(pl.x, pl.y, s * 2.07, s * 2.07 * sy, '#f3dbac', '#fff2c7')
    if (this.roundel.complete && this.roundel.naturalWidth) {
      const radius = s * 1.94
      c.save()
      c.beginPath()
      c.ellipse(pl.x, pl.y, radius, radius * sy, 0, 0, Math.PI * 2)
      c.clip()
      c.drawImage(this.roundel, pl.x - radius, pl.y - radius * sy, radius * 2, radius * 2 * sy)
      c.restore()
    }
    const spring = this.screen(COURTYARD_FOUNTAIN[0], parkTop, COURTYARD_FOUNTAIN[1])
    this.ellipse(spring.x, spring.y, s * 0.39, s * 0.39 * sy, '#e2d2b5', '#ffedce')
    this.ellipse(spring.x, spring.y - s * 0.025, s * 0.3, s * 0.3 * sy, '#76cbc6')
    for (let i = 0; i < 3; i++) {
      const r = s * (0.045 + 0.2 * ((waterTime * 0.00044 + i / 3) % 1))
      this.ellipse(spring.x, spring.y - s * 0.038, r, r * sy, null, '#c5eddd')
    }
    this.ellipse(spring.x, spring.y - s * 0.18, s * 0.095, s * 0.18, '#aeede4')
    this.state?.tiles.forEach((t) => this.lawn(t, waterTime))
    this.tileFaces.forEach(({ canvas }, i) => {
      const p = this.project('tile', i),
        tw = (tall ? D : W) * s * 0.97,
        th = (tall ? W : D) * s * sy * 0.97
      const selected = this.hovered?.tile === i || (this.kind === 'tile' && this.valid.includes(i))
      this.box(p.x, p.y + s * 0.045, tw, th, s * 0.095, '#c19e71')
      this.box(p.x, p.y, tw, th, s * 0.095, '#fff3d6')
      c.drawImage(canvas, p.x - tw * 0.49, p.y - th * 0.49, tw * 0.98, th * 0.98)
      if (selected) this.box(p.x, p.y, tw, th, s * 0.095, null, '#ef8d1f')
    })
    this.dice.forEach((die, i) => {
      const p = this.screen(die.p.x, die.p.y, die.p.z),
        size = s * 0.52
      c.save()
      c.translate(p.x, p.y)
      c.rotate(i ? 0.17 : -0.2)
      this.box(0, size * 0.07, size, size, size * 0.16, '#c3b09b')
      this.box(0, 0, size, size, size * 0.16, '#fff8e9', '#e7cbac')
      for (const [dx, dy] of pipPoints[die.face])
        this.ellipse(
          dx * size * 0.24,
          dy * size * 0.24,
          size * 0.078,
          size * 0.078,
          i ? '#448dba' : '#df6554',
        )
      c.restore()
    })
    if (this.pulse) {
      const k = Math.min(1, (time - this.pulse.start) / 380),
        t = this.tokens[this.pulse.seat]
      const p = this.screen(t.x, trackTop, t.z)
      c.globalAlpha = 1 - k
      this.ellipse(p.x, p.y, s * (0.32 + 0.46 * k), s * (0.19 + 0.27 * k), null, '#ffad35')
      c.globalAlpha = 1
      if (k >= 1) this.pulse = null
    }
    this.tokens
      .map((_, i) => i)
      .sort((a, b) => this.project('player', a).y - this.project('player', b).y)
      .forEach((i) => this.pawnDraw(i, time))
    this.bump = Math.max(0, 1 - (time - (this.bumpAt || 0)) / 360)
    const active = !!this.pulse || this.bump > 0 || !!this.pan
    if (this.motion && this.state && !active && !this.occluded && !this.timer && !document.hidden) {
      this.timer = setTimeout(() => {
        this.timer = 0
        this.draw()
      }, 85)
    }
    return active
  }
  pick(x, y) {
    if (this.kind !== 'tile') {
      let hit = null
      this.tokens.forEach((t, i) => {
        const p = this.project('player', i),
          dist = Math.hypot(x - p.x, y - p.y)
        if (
          (!this.kind || this.valid.includes(i)) &&
          dist <= Math.max(7, this.s * 0.32 * t.size) &&
          (!hit || dist < hit.dist)
        )
          hit = { dist, info: { kind: 'player', index: i, tile: t.tile } }
      })
      if (hit) return hit.info
    }
    if (this.kind === 'player') return null
    for (const t of this.state?.tiles || []) {
      const i = t.id
      if (this.kind && !this.valid.includes(i)) continue
      const p = this.project('tile', i),
        ww = this.frame.tall ? D : W,
        dd = this.frame.tall ? W : D
      if (
        Math.abs(x - p.x) < this.s * ww * 0.5 &&
        Math.abs(y - p.y) < this.s * dd * Math.sin(this.frame.elevation) * 0.5
      )
        return { kind: 'tile', index: i, tile: i }
      {
        const [lx, lz] = lotPlace(i),
          hp = this.screen(lx, lotTop, lz)
        if (
          Math.abs(x - hp.x) < this.s * 0.77 &&
          y > hp.y - this.s * (t.level === 3 ? 1.33 : 0.96) &&
          y < hp.y + this.s * 0.47
        )
          return { kind: 'tile', index: i, tile: i }
      }
    }
    return null
  }
  land(seat) {
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches)
      this.pulse = { seat, start: performance.now() }
    this.draw()
  }
  target(kind, valid) {
    this.kind = kind
    this.valid = valid
    this.draw()
  }
  hover(hit) {
    if (hit?.kind === this.hovered?.kind && hit?.index === this.hovered?.index) return
    this.hovered = hit
    if (this.kind && hit) {
      this.bumpAt = performance.now()
      this.bump = 1
    }
    this.draw()
  }
  focus(index) {
    this.focused = index
    this.setCameraAim()
  }
  inspect(index) {
    this.inspected = index
    this.setCameraAim()
  }
  setCameraAim() {
    const to = cameraAim(this.focused, this.inspected, this.frame.tall)
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) this.camera = to
    else this.pan = { from: { ...this.camera }, to, start: performance.now() }
    this.draw()
  }
  diceFrame(frame, faces) {
    this.dice = frame.dice.map((die, i) => ({ ...die, face: faces[i] }))
  }
  dispose() {
    clearTimeout(this.timer)
    this.preference.removeEventListener('change', this.ambientChange)
    document.removeEventListener('visibilitychange', this.ambientChange)
    this.roundel.onload = null
    this.art.forEach((img) => {
      img.onload = null
    })
    this.art.length = 0
    this.patterns = {}
    this.portraitSources.length = 0
    this.portraits.length = 0
    this.tileFaces.forEach(({ canvas }) => { canvas.width = 0 })
    this.tileFaces.length = 0
  }
}
