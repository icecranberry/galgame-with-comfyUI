import { rarity } from './print.js'
import { drawBackReflection } from './backPrint.js'
import { clamp, ease, TAU } from './materials.js'
import { arcSlot, arenaSlots, DECK_CASE_FRAME, matchup } from './table.js'

export function paperStage(canvas, prints) {
  const c = canvas.getContext('2d')
  let mode = '',
    age = 0,
    foilTime = 0,
    rotation = 0,
    tilt = 0,
    twist = 0,
    target = 0,
    picking = [],
    sheets = [],
    cards = [],
    count = 0
  let strike = null,
    dead = new Set(),
    entrance = false,
    binderPage = 0,
    hovered = -1,
    arenaSeat = [],
    versus = null,
    inspectEntry = null
  const clear = () => {
    for (const s of sheets) s?.dispose()
    sheets = []
    picking = []
  }
  function scaled(sheet, x, y, w, h, angle = 0, front = null, backRank = 0) {
    c.save()
    c.translate(x, y)
    c.rotate(angle)
    c.shadowColor = '#02070fbb'
    c.shadowBlur = Math.abs(w) * 0.07
    c.shadowOffsetY = h * 0.035
    if (sheet.drawPaper && front && rarity(front) >= 3) {
      c.fillStyle = '#15171a'
      c.fillRect(-w / 2, -h / 2, w, h)
      c.shadowColor = 'transparent'
      c.translate(-w / 2, -h / 2)
      c.scale(w / 640, h / 896)
      sheet.drawPaper(c, 0, 0, foilTime)
    } else c.drawImage(sheet.canvas, -w / 2, -h / 2, w, h)
    if (backRank) {
      c.shadowColor = 'transparent'
      drawBackReflection(c, w, h, backRank, 0, 0, foilTime)
    }
    c.restore()
  }
  function packPart(canvas, x, y, w, h, angle, start, end, glow = false) {
    const top = Math.round(start * canvas.height),
      bottom = Math.round(end * canvas.height)
    c.save()
    c.translate(x, y)
    c.rotate(angle)
    if (glow) {
      c.shadowColor = '#daff60'
      c.shadowBlur = w * 0.09
    }
    c.drawImage(canvas, 0, top, canvas.width, bottom - top, -w / 2, (start - 0.5) * h, w, (end - start) * h)
    c.restore()
  }
  function polygon(points, fill, stroke) {
    c.beginPath()
    points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
    c.closePath()
    c.fillStyle = fill
    c.fill()
    if (stroke) {
      c.strokeStyle = stroke
      c.lineWidth = 1.5
      c.stroke()
    }
  }
  function deckFloor(w, h) {
    const horizon = h * 0.56,
      g = c.createLinearGradient(0, horizon, 0, h)
    g.addColorStop(0, '#242930')
    g.addColorStop(0.44, '#20242a')
    g.addColorStop(1, '#101318')
    c.fillStyle = g
    c.fillRect(0, horizon, w, h - horizon)
    c.strokeStyle = '#71808958'
    c.lineWidth = 1
    for (let i = -12; i <= 12; i++) {
      c.beginPath()
      c.moveTo(w * (0.5 + i * 0.041), horizon)
      c.lineTo(w * (0.5 + i * 0.15), h)
      c.stroke()
    }
    for (let i = 0; i < 14; i++) {
      const y = horizon + (h - horizon) * Math.pow(i / 13, 1.8)
      c.fillStyle = '#afbfc32b'
      c.fillRect(0, y, w, 1)
    }
    for (const side of [-1, 1]) {
      c.strokeStyle = '#00d9e391'
      c.lineWidth = 2
      c.beginPath()
      c.moveTo(w * (0.5 + side * 0.32), horizon + 3)
      c.lineTo(w * (0.5 + side * 0.37), h * 0.71)
      c.lineTo(w * (0.5 + side * 0.57), h * 0.89)
      c.stroke()
    }
    for (let i = 0; i < 7; i++) {
      c.strokeStyle = i % 2 ? '#adc7cd83' : '#b8f900a6'
      c.beginPath()
      c.ellipse(w * 0.5, h * 0.72, w * 0.28, h * 0.074, 0, (i * TAU) / 7, (i * TAU) / 7 + 0.65)
      c.stroke()
    }
  }
  function deckCase(x, y, unit) {
    c.save()
    c.translate(x, y)
    c.scale(unit, unit)
    c.rotate(-0.033)
    const steel = c.createLinearGradient(-1.4, -0.65, 1.5, 0.55)
    steel.addColorStop(0, '#606870')
    steel.addColorStop(0.21, '#ecf1f3')
    steel.addColorStop(0.49, '#747f88')
    steel.addColorStop(0.82, '#bbc4cb')
    steel.addColorStop(1, '#515b63')
    const fill = (points, color) => polygon(points, color)
    fill(
      [
        [-1.41, -0.85],
        [-1.25, -1.0],
        [1.22, -0.93],
        [1.37, -0.8],
        [1.25, -0.14],
        [-1.24, -0.22],
      ],
      steel,
    )
    fill(
      [
        [-1.26, -0.78],
        [-1.14, -0.87],
        [1.15, -0.83],
        [1.22, -0.74],
        [1.12, -0.26],
        [-1.14, -0.31],
      ],
      '#161a20',
    )
    c.textAlign = 'left'
    c.fillStyle = '#caff00'
    c.font = 'italic 900 .39px "Arial Black",sans-serif'
    c.fillText('09', -0.99, -0.42)
    c.fillStyle = '#f2f5f6'
    c.font = 'italic 900 .27px "Arial Black",sans-serif'
    c.fillText('DECK CASE', -0.43, -0.48, 1.52)
    c.fillStyle = '#99a6af'
    c.fillRect(-0.4, -0.412, 1.17, 0.023)
    fill(
      [
        [-1.48, -0.19],
        [-1.17, -0.31],
        [1.3, -0.22],
        [1.48, -0.12],
        [1.2, 0.22],
        [-1.42, 0.1],
      ],
      steel,
    )
    fill(
      [
        [-1.31, -0.17],
        [-1.14, -0.24],
        [1.2, -0.17],
        [1.26, -0.1],
        [1.1, 0.12],
        [-1.25, 0.025],
      ],
      '#171b20',
    )
    for (let i = 0; i < 8; i++) {
      c.fillStyle = i % 3 ? '#5d6770' : '#a8b5be'
      c.fillRect(-1.13 + i * 0.042, -0.18 + i * 0.03, 2.15 - i * 0.047, 0.012)
    }
    fill(
      [
        [-1.46, 0.09],
        [1.22, 0.2],
        [1.18, 0.66],
        [-1.39, 0.55],
        [-1.47, 0.44],
      ],
      '#32383e',
    )
    fill(
      [
        [1.22, 0.2],
        [1.48, -0.12],
        [1.45, 0.36],
        [1.18, 0.66],
      ],
      steel,
    )
    fill(
      [
        [-1.39, 0.5],
        [1.18, 0.6],
        [1.18, 0.7],
        [-1.27, 0.63],
      ],
      '#11151a',
    )
    for (const sx of [-1.08, 0.86]) {
      c.fillStyle = steel
      c.fillRect(sx, 0.14, 0.24, 0.26)
      c.fillStyle = '#17191d'
      c.fillRect(sx + 0.035, 0.18, 0.17, 0.14)
      c.fillStyle = '#caff00'
      c.fillRect(sx + 0.05, 0.21, 0.14, 0.034)
    }
    c.fillStyle = '#0a0c10'
    c.fillRect(-0.53, 0.23, 0.9, 0.18)
    c.fillStyle = '#909ca6'
    c.fillRect(-0.49, 0.27, 0.82, 0.069)
    c.fillStyle = '#00f1ff'
    c.fillRect(-0.6, 0.15, 1.02, 0.026)
    c.fillStyle = '#bbff00'
    for (let i = 0; i < 3; i++) c.fillRect(-0.22 + i * 0.12, 0.46, 0.08, 0.03)
    c.restore()
  }
  function showBinder(list, page = 0) {
    const flip = mode === 'binder' && page !== binderPage
    clear()
    entrance = flip ? Math.sign(page - binderPage) : 0
    binderPage = page
    hovered = -1
    age = 0
    mode = 'binder'
    cards = list
    sheets = list.map((card) => (card ? prints.sheet('front', card, prints.tableWidth) : null))
  }
  function showPack(value, rearSeries = []) {
    clear()
    const series = Number(value) || 1
    mode = 'pack'
    age = 0
    tilt = 0
    sheets = [series, ...rearSeries].map((seriesId) => prints.sheet('pack', { seriesId }, 1024))
  }
  function showInspect(card) {
    const same = mode === 'inspect' && cards[0]?.id === card.id
    const source =
      mode === 'binder' || mode === 'reveal' ? picking[cards.findIndex((c) => c.id === card.id)] : null
    clear()
    inspectEntry = source ? source.slice() : null
    mode = 'inspect'
    cards = [card]
    age = 0
    sheets = [
      prints.sheet('inspect-front', card, prints.detailWidth),
      prints.sheet('back', card, Math.min(prints.detailWidth, 2048)),
    ]
    if (!same) {
      rotation = target = 0
    }
  }
  function revealPack(list, n = 0) {
    const same = mode === 'reveal' && cards.length === list.length && cards.every((card, i) => card.id === list[i]?.id)
    clear()
    mode = 'reveal'
    cards = list
    if (!same) age = 0
    count = n
    sheets = [
      ...list.map((card) => prints.sheet('front', card, prints.tableWidth)),
      ...list.map((card) => prints.sheet('back', card, prints.tableWidth)),
    ]
  }
  function showArena(fighters, options = {}) {
    clear()
    mode = 'arena'
    age = 0
    cards = fighters
    dead = new Set()
    strike = null
    arenaSeat = arenaSlots(fighters, options)
    versus = matchup(
      arenaSeat.find((slot) => slot.f.side === 'player'),
      arenaSeat.find((slot) => slot.f.side === 'enemy'),
    )
    sheets = arenaSeat.map(({ f }) => prints.sheet(f.mystery ? 'hidden' : 'front', f, prints.tableWidth))
  }
  function attack(e) {
    strike = { event: e, start: age }
    versus = matchup(
      arenaSeat.find(({ f }) => f.key === e.actor),
      arenaSeat.find(({ f }) => f.key === e.target),
    )
    if (e.dead) dead.add(e.target)
  }
  function draw(width, height, dt, reduced, tearProgress = null) {
    const ratio = canvas.width / width,
      w = width,
      h = height
    c.setTransform(ratio, 0, 0, ratio, 0, 0)
    c.imageSmoothingQuality = 'high'
    c.clearRect(0, 0, w, h)
    age += dt
    foilTime = reduced ? 0 : age
    picking = []
    if (mode === 'binder') {
      const unit = Math.min(w / DECK_CASE_FRAME.width, h / DECK_CASE_FRAME.height)
      deckFloor(w, h)
      deckCase(w * 0.5, h * 0.5 + unit * 0.99, unit)
      const slide = entrance && !reduced ? (1 - ease(clamp(age / 0.3, 0, 1))) * entrance : 0
      cards.forEach((card, i) => {
        const slot = arcSlot(i, cards.length),
          s = slot.scale * (hovered === i ? 1.16 : 1)
        const x = w * 0.5 + (slot.x + slide * 2.6) * unit,
          y = h * 0.5 - (slot.y + (hovered === i ? 0.13 : 0)) * unit
        const cw = s * unit * 1.55,
          ch = s * unit * 2.17
        scaled(sheets[i], x, y, cw, ch, -slot.roll, card)
        picking[i] = [x, y, cw, ch]
      })
    } else if (mode === 'inspect') {
      rotation += (target - rotation) * (reduced ? 1 : 1 - Math.exp(-dt * 13))
      const cardH = Math.min(h * 0.87, w * 1.25),
        cardW = cardH * (1024 / 1434),
        cos = Math.cos(rotation)
      c.save()
      const travel = inspectEntry && !reduced ? ease(clamp(age / 0.32, 0, 1)) : 1
      c.translate(
        inspectEntry ? inspectEntry[0] + (w * 0.5 - inspectEntry[0]) * travel : w * 0.5,
        inspectEntry ? inspectEntry[1] + (h * 0.5 - inspectEntry[1]) * travel : h * 0.5,
      )
      if (inspectEntry) {
        const scale = inspectEntry[2] / cardW + (1 - inspectEntry[2] / cardW) * travel
        c.scale(scale, scale)
      }
      c.rotate(twist * 0.035)
      const faceWidth = Math.max(3, cardW * Math.abs(cos))
      if (cos > 0.01 && sheets[0].drawPaper) {
        c.save()
        c.translate(-faceWidth / 2, -cardH / 2)
        c.scale(faceWidth / 640, cardH / 896)
        sheets[0].drawPaper(c, Math.sin(rotation), twist, foilTime)
        c.restore()
      } else {
        const sheet = sheets[cos >= 0 ? 0 : 1]
        scaled(sheet, 0, 0, faceWidth, cardH)
      }
      if (cos < -0.01) {
        drawBackReflection(c, cardW * Math.abs(cos), cardH, cards[0].mystery ? 0 : rarity(cards[0]), Math.sin(rotation), twist * 0.4, foilTime)
      }
      if (cos > 0.01 && rarity(cards[0]) === 1) {
        c.save()
        c.scale(Math.abs(cos), 1)
        c.beginPath()
        c.rect(-cardW / 2, -cardH / 2, cardW, cardH)
        c.clip()
        const pos = Math.sin(rotation + (reduced ? 0 : age * 0.35)) * 0.7 * cardW
        const g = c.createLinearGradient(pos - cardW * 0.3, 0, pos + cardW * 0.3, cardH * 0.32)
        g.addColorStop(0, '#74f0ef00')
        g.addColorStop(0.47, '#c9dbe71c')
        g.addColorStop(0.55, '#f4f8ff2b')
        g.addColorStop(1, '#fff0b100')
        c.strokeStyle = g
        c.lineWidth = cardW * 0.018
        c.strokeRect(-cardW / 2, -cardH / 2, cardW, cardH)
        c.restore()
      }
      c.restore()
    } else if (mode === 'pack') {
      if (tearProgress === 1) return
      const ph = Math.min(h * 0.77, w * (sheets.length > 1 ? 0.79 : 0.97)),
        pw = (ph * 2) / 3
      const peel = tearProgress === null ? 0 : ease(clamp(tearProgress / 0.88, 0, 1)),
        drop = tearProgress === null ? 0 : ease(clamp((tearProgress - 0.3) / 0.7, 0, 1))
      for (let i = sheets.length - 1; i >= 0; i--) {
        const side = i === 0 ? 0 : i === 1 ? -1 : 1
        const x = w / 2 + side * pw * 0.32,
          y = h * 0.5 - Math.abs(side) * ph * 0.025,
          angle = side * 0.21 - 0.04 + tilt * 0.07
        if (i !== 0 || tearProgress === null) {
          scaled(sheets[i], x, y + drop * ph * 1.25, pw, ph, angle + drop * 0.27)
        } else {
          const seam = 0.106,
            direction = tilt < 0 ? -1 : 1,
            wrapper = sheets[i].canvas
          packPart(wrapper, x, y + drop * ph * 1.25, pw, ph, angle + drop * 0.27, seam, 1)
          packPart(wrapper, x + direction * peel * pw * 0.87, y - peel * ph * 0.38, pw, ph, angle + direction * peel * 0.83, 0, seam, true)
        }
      }
    } else if (mode === 'reveal') {
      const compact = w / h < 1.1,
        cols = compact ? 3 : 5,
        cw = Math.min(w / (cols + 0.6), h / (compact ? 3.6 : 1.98)),
        ch = cw * 1.5
      const p = reduced ? 1 : ease(clamp(age / 0.56, 0, 1))
      cards.forEach((card, i) => {
        const row = compact && i > 2 ? 1 : 0,
          items = row ? cards.length - 3 : Math.min(cols, cards.length)
        const x = w / 2 + ((i % cols) - (items - 1) / 2) * cw * 1.1 * p,
          y = h / 2 + (compact ? (row - 0.5) * ch * 1.1 : 0)
        const revealed = i < count
        scaled(sheets[revealed ? i : i + cards.length], x, y, cw, ch, !compact ? (i - 2) * 0.032 : 0,
          revealed ? card : null, !revealed && !card.mystery ? rarity(card) : 0)
        picking[i] = [x, y, cw, ch]
      })
    } else if (mode === 'arena') {
      const unit = Math.min(w / 9.3, h / 5.32),
        progress = strike ? clamp((age - strike.start) / 0.52, 0, 1) : 1
      deckFloor(w, h)
      for (const [i, slot] of arenaSeat.entries()) {
        const { f } = slot,
          attack = f.key === strike?.event.actor ? Math.sin(progress * Math.PI) : 0
        const target = arenaSeat.find((s) => s.f.key === strike?.event.target)
        const x = w * 0.5 + unit * (slot.x + ((target?.x || 0) - slot.x) * attack * 0.56),
          y = h * 0.5 - unit * slot.y
        const cw = unit * slot.scale * 1.55,
          ch = unit * slot.scale * 2.17
        c.save()
        if (dead.has(f.key)) c.globalAlpha = 0.22
        scaled(sheets[i], x, y, cw, ch, -slot.roll, f)
        if (f.mystery && f.side === 'enemy' && arenaSeat.find((s) => s.f.side === 'enemy') === slot) {
          const labelY = y + ch * 0.51,
            labelH = Math.max(14, unit * 0.25)
          c.fillStyle = '#caff00'
          c.fillRect(x - cw * 0.49, labelY, cw * 0.98, labelH)
          c.fillStyle = '#101317'
          c.textAlign = 'center'
          c.textBaseline = 'middle'
          c.font = '900 ' + Math.max(9, unit * 0.15) + 'px Arial,sans-serif'
          c.fillText('CHALLENGER', x, labelY + labelH / 2, cw * 0.91)
        }
        c.restore()
      }
      const y = h / 2,
        tag = versus.top === 'VS' ? 'VS' : versus.top
      c.textAlign = 'center'
      c.fillStyle = '#101317'
      c.fillRect(w / 2 - unit * 0.8, y - unit * 0.38, unit * 1.6, unit * 0.7)
      c.fillStyle = versus.active ? '#caff00' : '#edf1f5'
      c.font = 'italic 900 ' + unit * (tag === 'VS' ? 0.55 : 0.28) + 'px Arial,sans-serif'
      c.fillText(tag, w / 2, y + 0.02 * unit, unit * 1.5)
      c.fillStyle = '#caff00'
      c.font = '700 ' + Math.max(9, unit * 0.15) + 'px Arial,sans-serif'
      c.fillText(versus.bottom, w / 2, y + unit * 0.22, unit * 1.5)
      if (strike && progress < 0.8 && !reduced) {
        const p = arenaSeat.find((s) => s.f.key === strike.event.target)
        if (p) {
          c.save()
          c.strokeStyle = strike.event.type === 'dodge' ? '#00edff' : '#caff00'
          c.globalAlpha = 1 - progress
          c.lineWidth = unit * 0.052
          c.beginPath()
          c.arc(w * 0.5 + p.x * unit, h * 0.5 - p.y * unit, unit * (0.25 + progress * 1.15), 0, TAU)
          c.stroke()
          c.restore()
        }
      }
    }
  }
  return {
    clear() {
      clear()
      mode = ''
      cards = []
      c.setTransform(1, 0, 0, 1, 0, 0)
      c.clearRect(0, 0, canvas.width, canvas.height)
    },
    showBinder,
    showInspect,
    showPack,
    revealPack,
    showArena,
    attack,
    draw,
    reveal(n) {
      count = n
    },
    flip() {
      target = Math.round(target / Math.PI) * Math.PI + Math.PI
    },
    drag(dx, dy) {
      target += dx * 0.014
      twist = clamp(twist + dy * 0.012, -1, 1)
      tilt = clamp(tilt + dx * 0.01, -1, 1)
    },
    pick(x, y) {
      return picking.findIndex((s) => s && Math.abs(x - s[0]) < s[2] / 2 && Math.abs(y - s[1]) < s[3] / 2)
    },
    hover(x, y) {
      hovered = this.pick(x, y)
    },
    dispose: clear,
    resize(w, h, d) {
      canvas.width = Math.max(1, w * d)
      canvas.height = Math.max(1, h * d)
    },
  }
}
