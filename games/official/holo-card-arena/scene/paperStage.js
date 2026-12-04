import { drawKiraBackStamp, rarity } from './print.js'
import { drawBackReflection } from './backPrint.js'
import { drawEditionFoilEdge } from './editionBackDie.js'
import { clipKiraSweep, drawKiraSlash, drawKiraStar } from './kiraFoil.js'
import { clamp, ease, TAU } from './materials.js'
import { arcSlot, arenaSlots, compactArenaFrame, compactArenaSlots, deckCaseFrame, matchup, openingArenaLineup, shelfSlot } from './table.js'
import { carouselFrame, createCardCarousel } from './cardCarousel.js'

// Canvas uses the same launch front and retreating tail as the cylindrical WebGL shell.
function drawPaperAscension(c, x, foot, width, t, motion, maxed, compact) {
  const reach = foot + width*.36
  const radius = width*(maxed ? .72 : .64)*(compact ? .85 : 1)
  c.save()
  c.translate(x,foot)
  const shadow = c.createRadialGradient(0,0,0,0,0,radius*2.6)
  shadow.addColorStop(0,'#211e26c7'); shadow.addColorStop(.55,'#201d26a6'); shadow.addColorStop(1,'#201d2600')
  c.save()
  c.translate(0,-reach*.52)
  c.scale(1,reach/(radius*2.6))
  c.globalAlpha = motion.exposure*(.50+.50*motion.strength)
  c.fillStyle = shadow
  c.fillRect(-radius*2.6,-radius*2.6,radius*5.2,radius*5.2)
  c.restore()
  const head = reach*motion.head, tail = reach*motion.tail
  c.globalAlpha = motion.exposure
  c.strokeStyle = '#fff4a4'; c.lineWidth = Math.max(1,width*.009)
  c.beginPath(); c.moveTo(0,-tail); c.lineTo(0,-reach*motion.pilot); c.stroke()
  if(head>tail && motion.strength>.001) {
    const span = radius*motion.spread
    const dye = c.createLinearGradient(-span,0,span,0)
    for (const [stop,color] of [[0,'#b8ff4000'],[.045,'#e8ff8ad6'],[.15,'#f6bb4560'],[.37,'#ffcf7359'],[.48,'#ffeaaccc'],[.52,'#fffdf0dc'],[.64,'#ffde9577'],[.84,'#fbb54044'],[.95,'#ffdf7dbc'],[1,'#ccff0000']]) dye.addColorStop(stop,color)
    c.save()
    c.beginPath(); c.moveTo(-span,-tail); c.lineTo(-span,-Math.max(tail,head*.84))
    c.quadraticCurveTo(-span*.92,-head*.94,0,-head)
    c.quadraticCurveTo(span*.92,-head*.94,span,-Math.max(tail,head*.84))
    c.lineTo(span,-tail); c.closePath(); c.clip()
    c.globalAlpha = motion.strength
    c.fillStyle = dye; c.fillRect(-span,-head,span*2,head-tail)
    // Two thin highlights curl up opposite faces of the transparent column.
    c.strokeStyle='#fff6cbb3'; c.lineWidth=Math.max(1,width*.025)
    for(const phase of [0,Math.PI]) {
      c.beginPath()
      for(let i=0;i<=32;i++) {
        const h=tail+(head-tail)*i/32
        const axis=span*.92*Math.sin(h/reach*9-t*14+phase)
        if(i===0) c.moveTo(axis,-h)
        else c.lineTo(axis,-h)
      }
      c.stroke()
    }
    c.strokeStyle='#fff4b5'; c.lineWidth=width*.012
    for(let i=0;i<9;i++){
      const fraction=(i/9+t*2.9)%1
      const axis=span*Math.sin(i*2.4+fraction*3)
      c.beginPath(); c.moveTo(axis,-head*fraction); c.lineTo(axis+span*.035,-head*fraction+width*.32); c.stroke()
    }
    c.restore()
  }
  if(motion.aftershock>.001) {
    c.globalAlpha=motion.aftershock
    c.strokeStyle='#fff4bc'; c.lineWidth=Math.max(1,width*.022)
    for(const side of [-1,1]) {
      c.beginPath(); c.moveTo(side*radius*.46,0)
      for(let i=1;i<=14;i++) {
        const h=motion.second*i/14
        c.lineTo(side*radius*(.46+1.06*Math.pow(h,.73)),-reach*h)
      }
      c.stroke()
    }
  }
  c.strokeStyle='#ffdc6a'; c.lineWidth=Math.max(1,width*.010)
  c.globalAlpha=motion.exposure
  for(const scale of [.77,1,1.38]) {
    c.beginPath(); c.ellipse(0,0,scale*radius*motion.charge,scale*radius*.205*motion.charge,0,0,Math.PI*2); c.stroke()
  }
  for(const start of maxed ? [.285,.423,.62] : [.285,.423]){
    const rise=clamp((t-start)/(start===.62 ? .20 : .30),0,1)
    if(rise<=0 || rise>=1) continue
    c.globalAlpha=Math.sin(rise*Math.PI)
    c.strokeStyle=start===.423 ? '#ccff47' : '#fff4b3'
    const size=radius*(.46+.75*Math.sin(rise*1.9))
    c.beginPath(); c.ellipse(0,-reach*rise*rise,size,size*.19,0,0,Math.PI*2); c.stroke()
  }
  c.restore()
}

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
    inspectEntry = null,
    foilSweep = [],
    flips = [],
    arenaFoilArrival = new Map()
  let caseRect, previousSheets = [], previousCards = [], drawOrder = []
  const carousel = createCardCarousel()
  let compactInspect = false, tiltX = 0, tiltY = 0, tiltTargetX = 0, tiltTargetY = 0
  let revealCompact = false, arenaFocus = null
  const turned = new Set(), frames = new Map()
  const rock = f => f?.phase === 'foil' ? .35*Math.sin(TAU*clamp((f.t-.95)/.70,0,1)) : 0
  const clear = () => {
    turned.clear(); frames.clear()
    caseRect = null
    for (const s of previousSheets) s.dispose()
    previousSheets = []
    previousCards = []
    for (const s of sheets) s?.dispose()
    sheets = []
    picking = []
  }
  function kiraBack(w, h, rank, sweep, cue) {
    if (sweep <= 0) return
    c.save()
    c.translate(-w / 2, -h / 2)
    c.scale(w / 640, h / 896)
    c.save()
    clipKiraSweep(c, 640, 896, sweep)
    const edge = c.createLinearGradient(0, 0, 640, 896)
    edge.addColorStop(0, rank===3?'#cda8e4':'#bde9fd')
    edge.addColorStop(.51, rank===3?'#fff0c2':'#fff3cb')
    edge.addColorStop(1, rank===3?'#d5ab64':'#edccff')
    c.globalAlpha = cue ? .65 + .25 * Math.sin(foilTime * 3) : .34
    c.strokeStyle = edge
    c.lineWidth = cue ? 4 : 2
    const edition=rank===2 || rank===3
    if(edition) drawEditionFoilEdge(c,rank,edge)
    else c.strokeRect(9, 9, 622, 878)
    c.globalAlpha = 1
    c.save()
    if(edition) {
      c.translate(301,837);c.scale(.8,.8)
      c.beginPath();c.rect(0,0,47,22);c.clip()
    } else if (rank === 0) c.translate(438,823)
    else c.translate(465,838)
    drawKiraBackStamp(c, rank === 4, edition ? (rank===2?'#494949':'#624629') : undefined)
    c.restore()
    if(rank===3) {
      for(let i=0;i<48;i++) {
        const x=65+(i*173%510), y=100+(i*233%690)
        const twinkle=.5+.5*Math.cos(i*2.7+foilTime*1.4)
        c.globalAlpha=.78*twinkle**4
        drawKiraStar(c,x,y,1.2+2.8*twinkle,i%3?'#e8c67d':'#d7a5e9')
      }
    }
    if (cue) {
      for (const [x, y] of [[29, 35], [611, 35], [29, 861], [611, 861]]) {
        c.globalAlpha = .60 + .31 * Math.sin(foilTime * 3 + y + x)
        drawKiraStar(c, x, y, 13, edge)
      }
    }
    c.restore()
    if (!edition) drawKiraSlash(c, 640, 896, sweep)
    c.restore()
  }
  function scaled(sheet, x, y, w, h, angle = 0, front = null, back = null, sweep = 1, yaw = 0, pitch = 0, frame) {
    c.save()
    c.translate(x, y)
    c.rotate(angle)
    c.shadowColor = '#02070fbb'
    c.shadowBlur = Math.abs(w) * 0.07
    c.shadowOffsetY = h * 0.035
    if (sheet.drawPaper && front) {
      c.fillStyle = '#15171a'
      c.fillRect(-w / 2, -h / 2, w, h)
      c.shadowColor = 'transparent'
      c.translate(-w / 2, -h / 2)
      c.scale(w / 640, h / 896)
      sheet.drawPaper(c, yaw, pitch, foilTime, sweep, frame)
    } else c.drawImage(sheet.canvas, -w / 2, -h / 2, w, h)
    if (back && !back.mystery) {
      c.shadowColor = 'transparent'
      const rank = rarity(back)
      drawBackReflection(c, w, h, rank, 0, 0, foilTime, back.isFoil ? sweep : 0)
      if (back.isFoil) kiraBack(w, h, rank, sweep, back.foilRevealMode === 'direct')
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
    polygon(
      [
        [w * 0.08, h * 0.74],
        [w * 0.88, h * 0.69],
        [w * 0.98, h * 0.87],
        [w * 0.16, h * 0.94],
      ],
      '#181d24',
    )
    polygon(
      [
        [w * 0.16, h * 0.94],
        [w * 0.98, h * 0.87],
        [w * 0.98, h * 0.89],
        [w * 0.16, h * 0.96],
      ],
      '#0b0d12',
    )
    polygon(
      [
        [w * 0.18, h * 0.9],
        [w * 0.71, h * 0.86],
        [w * 0.7, h * 0.865],
        [w * 0.18, h * 0.906],
      ],
      '#ccff00',
    )
  }
  function paperPodium(x, y, width, height) {
    for (let i = 0; i < 2; i++) {
      const w = width * (1 - i * 0.1),
        h = height
      const cy = y - i * h * 0.68
      polygon(
        [
          [x - w / 2, cy],
          [x + w * 0.37, cy + h * 0.14],
          [x + w / 2, cy - h * 0.56],
          [x - w * 0.38, cy - h * 0.67],
        ],
        '#343b44',
      )
      polygon(
        [
          [x - w / 2, cy],
          [x + w * 0.37, cy + h * 0.14],
          [x + w * 0.37, cy + h * 0.64],
          [x - w / 2, cy + h * 0.48],
        ],
        '#171b21',
      )
      polygon(
        [
          [x + w * 0.37, cy + h * 0.14],
          [x + w / 2, cy - h * 0.56],
          [x + w / 2, cy - h * 0.05],
          [x + w * 0.37, cy + h * 0.64],
        ],
        '#0b0d12',
      )
    }
  }
  function deckCase(x, y, u, pulse) {
    c.save()
    c.translate(x, y)
    c.scale(u, u)
    c.rotate(0.279 + pulse * 0.035)
    const metal = c.createLinearGradient(-1, -1, 1, 1.3)
    for (const [t, col] of [
      [0, '#eef3f8'],
      [0.31, '#8594a1'],
      [0.53, '#e9eff6'],
      [0.81, '#8a98a5'],
      [1, '#cbd6e0'],
    ])
      metal.addColorStop(t, col)
    polygon(
      [
        [-0.93, -1.3],
        [0.66, -1.3],
        [0.87, -1.1],
        [0.87, 1.12],
        [0.66, 1.32],
        [-0.9, 1.32],
        [-1.08, 1.13],
        [-1.08, -1.1],
      ],
      metal,
    )
    polygon(
      [
        [0.87, -1.1],
        [1.12, -1.3],
        [1.12, 0.97],
        [0.87, 1.12],
      ],
      '#45525e',
    )
    c.fillStyle = '#20262d'
    c.fillRect(-0.91, -1.1, 1.58, 2.2)
    c.fillStyle = '#d8e1eb'
    c.save()
    c.translate(-0.62, 0.6)
    c.rotate(-Math.PI / 2)
    c.font = '900 .26px Arial'
    c.fillText('PRISM', 0, 0)
    c.restore()
    for (const sx of [-0.93, 0.72])
      for (const sy of [-1.16, 1.16]) {
        c.fillStyle = '#29353e'
        c.beginPath()
        c.arc(sx, sy, 0.044, 0, TAU)
        c.fill()
      }
    c.fillStyle = '#ccff00'
    for (let i = 0; i < 3; i++) c.fillRect(0.02 + i * 0.15, 0.78, 0.07, 0.2)
    c.restore()
    caseRect = [x, y, 1.9 * u, 2.58 * u]
  }
  function showBinder(list, page = 0) {
    const flip = mode === 'binder' && page !== binderPage
    const outgoing = flip ? sheets : []
    const old = cards
    if (flip) sheets = []
    clear()
    previousSheets = outgoing
    previousCards = old
    entrance = flip ? Math.sign(page - binderPage) : 0
    binderPage = page
    hovered = -1
    age = 0
    mode = 'binder'
    cards = list
    sheets = list.map(card => (card ? prints.sheet('front', card, prints.tableWidth) : null))
  }
  function showCarousel(list, index, direction = 0) {
    clear()
    mode = 'carousel'
    age = 0
    cards = list
    sheets = list.map(card => prints.sheet(rarity(card) === 1 || (rarity(card) === 0 && card.isFoil) ? 'inspect-front' : 'front', card, prints.tableWidth))
    carousel.open(index, direction)
  }
  function showPack(value, rearSeries = []) {
    clear()
    const series = Number(value) || 1
    mode = 'pack'
    age = 0
    tilt = 0
    sheets = [series, ...rearSeries].map(seriesId => prints.sheet('pack', { seriesId }, 1024))
  }
  function showShop(selected, editions) {
    clear()
    mode = 'shop'
    count = selected
    cards = editions
    sheets = editions.map(({ id }) => prints.sheet('pack', { seriesId: id }, 768))
  }
  let inspectionOrigin = null
  function captureInspectionOrigin(id) {
    const source = picking[cards.findIndex(c => c.id === id)]
    inspectionOrigin = null
    if (!source || !['binder', 'carousel', 'reveal'].includes(mode)) return
    const rect = canvas.getBoundingClientRect()
    inspectionOrigin = [rect.left + source[0], rect.top + source[1], source[2]]
  }
  function showInspect(card, sweep = 1, compact = false) {
    const same = mode === 'inspect' && cards[0]?.id === card.id
    const startsFoil = same && card.isFoil && !cards[0]?.isFoil && sweep === 0
    clear()
    inspectEntry = inspectionOrigin
    inspectionOrigin = null
    if (inspectEntry) {
      const rect = canvas.getBoundingClientRect()
      inspectEntry[0] -= rect.left
      inspectEntry[1] -= rect.top
    }
    mode = 'inspect'
    compactInspect = compact
    cards = [card]
    foilSweep = [sweep]
    age = 0
    sheets = [
      prints.sheet('inspect-front', card, prints.detailWidth),
      prints.sheet('back', card, Math.min(prints.detailWidth, 2048)),
    ]
    if (!same) {
      rotation = target = 0
    } else if (startsFoil) {
      twist = tilt = 0
      rotation = target = Math.round(rotation / TAU) * TAU
    }
  }
  function revealPack(list, n = 0, sweeps = [], compact = false) {
    const same = mode === 'reveal' && cards.length === list.length && cards.every((card, i) => card.id === list[i]?.id)
    clear()
    mode = 'reveal'
    cards = list
    if (!same) {
      age = 0
      flips = []
    }
    count = n
    revealCompact = compact
    if (compact) carousel.open(Math.max(0, n - 1), 0)
    foilSweep = sweeps.slice()
    sheets = [
      ...list.map(card => prints.sheet(card.isFoil || card.didLimitBreak ? 'inspect-front' : 'front',
        card.didLimitBreak ? {...card, revealInk:true} : card, prints.tableWidth)),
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
    arenaFocus = options.compact ? { pair: ['player', 'enemy'].map(side => fighters.find(f => f.side === side)?.key) } : null
    arenaFoilArrival.clear()
    if (!options.preview) {
      for (const fighter of openingArenaLineup(fighters, options.mode)) markFoilArrival(fighter)
    }
    versus = matchup(
      arenaSeat.find((slot) => slot.f.side === 'player'),
      arenaSeat.find((slot) => slot.f.side === 'enemy'),
    )
    sheets = arenaSeat.map(({ f }) => prints.sheet(f.mystery ? 'hidden' : 'front', f, prints.tableWidth))
  }
  function attack(e) {
    strike = { event: e, start: age }
    const actor = arenaSeat.find(({ f }) => f.key === e.actor)
    const target = arenaSeat.find(({ f }) => f.key === e.target)
    if (arenaFocus && (!arenaFocus.pair.includes(e.actor) || !arenaFocus.pair.includes(e.target))) {
      arenaFocus.pair = [e.actor, e.target]
      arenaFocus.seats = null
    }
    markFoilArrival(actor?.f)
    markFoilArrival(target?.f)
    versus = matchup(actor, target)
    if (e.dead) dead.add(e.target)
  }
  function markFoilArrival(fighter) {
    if (fighter?.isFoil && !fighter.mystery && !arenaFoilArrival.has(fighter.key)) {
      arenaFoilArrival.set(fighter.key, age)
    }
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
    const tiltBlend = reduced ? 1 : 1 - Math.exp(-dt * 12)
    tiltX += ((reduced ? 0 : tiltTargetX) - tiltX) * tiltBlend
    tiltY += ((reduced ? 0 : tiltTargetY) - tiltY) * tiltBlend
    picking = []
    if (mode === 'binder') {
      const bounds = deckCaseFrame(cards.length)
      const unit = Math.min(w / bounds.width, h / bounds.height)
      paperPodium(w / 2, h / 2 + 1.78 * unit, 5.5 * unit, 0.42 * unit)
      deckCase(
        w / 2 - 0.64 * unit,
        h / 2 + 0.07 * unit,
        unit,
        entrance && !reduced ? Math.max(0, 1 - Math.abs(age - 0.25) / 0.12) : 0,
      )
      const place = (card, i, list, sheet, leaving) => {
        const slot = arcSlot(i, list.length)
        const t = reduced || !entrance ? 1 : ease(clamp((age - 0.22 - i * 0.044) / 0.36, 0, 1))
        const leave = leaving ? ease(clamp(age / 0.25, 0, 1)) : 0
        const k = leaving ? 1 : t
        const s = slot.scale * (hovered === i && !leaving ? 1.075 : 1) * (0.12 + k * 0.88) * (1 - leave)
        if (s < 0.01 || k === 0) return
        const x = w / 2 + (slot.x * k - 0.45 * (1 - k) - leave * 3.3) * unit,
          y = h / 2 - (slot.y * k + leave * 1.8) * unit
        const cw = s * unit * 1.55,
          ch = s * unit * 2.17
        scaled(sheet, x, y, cw, ch, -slot.roll, card)
        if (!leaving) picking[i] = [x, y, cw, ch]
      }
      if (!reduced && age < 0.25)
        previousCards.forEach((card, i) => {
          if (previousSheets[i]) place(card, i, previousCards, previousSheets[i], true)
        })
      else if (previousSheets.length) {
        previousSheets.forEach(sheet => sheet.dispose())
        previousSheets = []
        previousCards = []
      }
      cards.forEach((card, i) => place(card, i, cards, sheets[i], false))
    } else if (mode === 'carousel') {
      carousel.update(dt, reduced)
      const unit = Math.min(w / carouselFrame.width, h / carouselFrame.height)
      drawOrder = cards.map((_, index) => ({ index, ...carousel.slot(index) })).sort((a, b) => a.z - b.z)
      for (const slot of drawOrder) {
        const { index, scale } = slot
        const x = w / 2 + slot.x * unit, y = h / 2 - slot.y * unit
        const cw = 1.55 * scale * unit * Math.cos(slot.yaw + tiltX)
        const ch = 2.17 * scale * unit * Math.cos(tiltY)
        if (x + cw / 2 < 0 || x - cw / 2 > w) continue
        scaled(sheets[index], x, y, cw, ch, -slot.roll + tiltX * 0.1, cards[index], null, 1, slot.yaw + tiltX, tiltY)
        picking[index] = [x, y, cw, ch]
      }
    } else if (mode === 'shop') {
      const u = Math.min(w / 9.26, h / 4.7)
      sheets.forEach((sheet, i) => {
        const slot = shelfSlot(i, count - 1),
          x = w / 2 + slot.x * u,
          y = h / 2 - slot.y * u
        paperPodium(x, y + 1.48 * u, 2.14 * u, 0.31 * u)
        c.fillStyle = cards[i].id === count ? '#ccff00' : '#edf1f5'
        c.fillRect(x - 0.62 * u, y + 1.46 * u, u, 0.23 * u)
        c.fillStyle = '#101319'
        c.textAlign = 'center'
        c.font = '900 ' + Math.max(7, 0.145 * u) + 'px Consolas'
        c.fillText('0' + cards[i].id + ' / ' + cards[i].price, x - 0.12 * u, y + 1.63 * u)
        const ph = (i + 1 === count ? 2.84 : 2.55) * u
        scaled(sheet, x, y, (ph * 2) / 3, ph, 0.085)
        picking[i] = [x, y, (ph * 2) / 3, ph]
      })
    } else if (mode === 'inspect') {
      rotation += (target - rotation) * (reduced ? 1 : 1 - Math.exp(-dt * 13))
      const yaw = rotation + tiltX + rock(frames.get(0)),
        pitch = twist + tiltY,
        cardH = (compactInspect
          ? Math.min(w / carouselFrame.width, h / carouselFrame.height) * 2.17
          : Math.min(h * 0.87, w * 1.25)) * Math.cos(tiltY),
        cardW = cardH * (1024 / 1434),
        cos = Math.cos(yaw)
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
      const sweep = foilSweep[0] ?? 1
      const shiver = !reduced && sweep > 0 && sweep < .32 ? Math.sin(sweep * 59) * (.32 - sweep) * .075 : 0
      c.rotate(twist * 0.035 + tiltX * 0.1 + shiver)
      picking[0] = [w/2,h/2,cardW,cardH]
      const faceWidth = Math.max(3, cardW * Math.abs(cos))
      if (cos > 0.01 && sheets[0].drawPaper) {
        c.save()
        c.translate(-faceWidth / 2, -cardH / 2)
        c.scale(faceWidth / 640, cardH / 896)
        sheets[0].drawPaper(c, Math.sin(yaw), pitch, foilTime, sweep, frames.get(0))
        c.restore()
      } else {
        const sheet = sheets[cos >= 0 ? 0 : 1]
        scaled(sheet, 0, 0, faceWidth, cardH)
      }
      if (cos < -0.01) {
        drawBackReflection(c, faceWidth, cardH, cards[0].mystery ? 0 : rarity(cards[0]), Math.sin(yaw), pitch * 0.4, foilTime, cards[0].isFoil ? sweep : 0)
        if (!cards[0].mystery && cards[0].isFoil) kiraBack(faceWidth, cardH, rarity(cards[0]), sweep, false)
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
      const narrow = w / h < 1.1,
        cols = narrow ? 3 : 5,
        unit = Math.min(w / carouselFrame.width, h / carouselFrame.height),
        cw = Math.min(w / (cols + 0.6), h / (narrow ? 3.6 : 1.98)),
        ch = cw * 1.5
      const p = reduced ? 1 : ease(clamp(age / 0.56, 0, 1))
      if (revealCompact) carousel.update(dt, reduced)
      drawOrder = cards.map((_, index) => ({ index, ...(revealCompact ? carousel.slot(index) : {}) }))
      if (revealCompact) drawOrder.sort((a, b) => a.z - b.z)
      for (const slot of drawOrder) {
        const i = slot.index, card = cards[i]
        const row = narrow && i > 2 ? 1 : 0,
          items = row ? cards.length - 3 : Math.min(cols, cards.length),
          cardW = revealCompact ? unit * 1.55 * slot.scale : cw,
          cardH = revealCompact ? unit * 2.17 * slot.scale : ch
        const columnX = revealCompact ? 0 : ((i % cols) - (items - 1) / 2) * cw * 1.1
        const x = w / 2 + (revealCompact ? slot.x * unit : columnX * p),
          y = h / 2 + (revealCompact ? -slot.y * unit : narrow ? (row - 0.5) * ch * 1.1 : 0)
        if (x + cardW / 2 < 0 || x - cardW / 2 > w) continue
        const elapsed = age - (flips[i] ?? -1)
        const turn = reduced || elapsed >= .30 ? 1 : ease(clamp(elapsed / .30, 0, 1))
        const open = i < count || turned.has(i)
        const revealed = open && turn >= .5
        const width = open ? Math.max(2, cardW * Math.abs(Math.cos(turn * Math.PI))*Math.cos(rock(frames.get(i)))) : cardW
        const sweep = foilSweep[i] ?? 1
        const shiver = !reduced && sweep > 0 && sweep < .32 ? Math.sin(sweep * 59) * (.32 - sweep) * .072 : 0
        const beat=frames.get(i)
        const lift = (beat?.pillar?.lift ?? 0)*cardH/2.17
        if (beat?.pillar) drawPaperAscension(c,x,y+cardH*.55,cardW,beat.t,beat.pillar,card.isMaxBreakNow,beat.compact)
        scaled(sheets[revealed ? i : i + cards.length], x, y-lift, width, cardH, (revealCompact ? -slot.roll : narrow ? 0 : (i - 2) * 0.032) + shiver,
          revealed ? card : null, revealed ? null : card, sweep, rock(beat), 0, beat)
        const statAnchor = {x:w/2+columnX, bottom:revealCompact ? h/2+unit*1.085 : y+ch/2,
          width:revealCompact ? unit*1.55 : cw}
        picking[i] = [x, y-lift, cardW, cardH, statAnchor]
      }
    } else if (mode === 'arena') {
      const portrait = w / h < 0.86
      if (arenaFocus && (!arenaFocus.seats || arenaFocus.portrait !== portrait)) {
        arenaFocus.portrait = portrait
        arenaFocus.seats = compactArenaSlots(arenaSeat, arenaFocus.pair, portrait)
      }
      const seats = arenaFocus?.seats || arenaSeat
      const bounds = arenaFocus ? compactArenaFrame(seats.length, portrait) : { width: 9.3, height: 5.32 }
      const unit = Math.min(w / bounds.width, h / bounds.height),
        progress = strike ? clamp((age - strike.start) / 0.52, 0, 1) : 1
      if (!arenaFocus) deckFloor(w, h)
      const target = seats.find((s) => s.f.key === strike?.event.target)
      for (const [i, slot] of seats.entries()) {
        const { f } = slot,
          attack = f.key === strike?.event.actor ? Math.sin(progress * Math.PI) : 0
        const x = w * 0.5 + unit * (slot.x + ((target?.x ?? slot.x) - slot.x) * attack * 0.56),
          y = h * 0.5 - unit * (slot.y + (arenaFocus ? ((target?.y ?? slot.y) - slot.y) * attack * 0.56 : 0))
        const cw = unit * slot.scale * 1.55,
          ch = unit * slot.scale * 2.17
        c.save()
        if (dead.has(f.key)) c.globalAlpha = 0.22
        scaled(sheets[i], x, y, cw, ch, -slot.roll, f)
        const arrival = age - (arenaFoilArrival.get(f.key) ?? -1)
        if (!reduced && arrival < .46) {
          c.save()
          c.translate(x, y)
          c.rotate(-slot.roll)
          c.translate(-cw / 2, -ch / 2)
          c.beginPath()
          c.rect(0, 0, cw, ch)
          c.clip()
          c.globalAlpha *= .43
          drawKiraSlash(c, cw, ch, arrival / .46)
          c.restore()
        }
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
      if (!arenaFocus) {
        const y = h / 2, tag = versus.top
        c.textAlign = 'center'
        c.fillStyle = '#101317'
        c.fillRect(w / 2 - unit * 0.8, y - unit * 0.38, unit * 1.6, unit * 0.7)
        c.fillStyle = versus.active ? '#caff00' : '#edf1f5'
        c.font = 'italic 900 ' + unit * (tag === 'VS' ? 0.55 : 0.28) + 'px Arial,sans-serif'
        c.fillText(tag, w / 2, y + 0.02 * unit, unit * 1.5)
        c.fillStyle = '#caff00'
        c.font = '700 ' + Math.max(9, unit * 0.15) + 'px Arial,sans-serif'
        c.fillText(versus.bottom, w / 2, y + unit * 0.22, unit * 1.5)
      }
      if (strike && progress < 0.8 && !reduced) {
        const p = target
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
    showCarousel,
    selectCarousel: index => carousel.select(index),
    dragCarousel: offset => carousel.drag(offset),
    setTilt(x, y) { tiltTargetX = x; tiltTargetY = y },
    captureInspectionOrigin,
    showInspect,
    showPack,
    showShop,
    revealPack,
    showArena,
    attack,
    draw,
    reveal(n) {
      for (let i = count; i < n; i++) if (!turned.has(i)) flips[i] = age
      count = n
      if (revealCompact) carousel.select(Math.max(0, n - 1))
    },
    turnSlot(index, snap) {
      flips[index] = snap ? age-.31 : age
      turned.add(index)
      if (revealCompact) carousel.select(index)
    },
    location(index) {
      const box=picking[index]
      if (!box) return null
      const [x,y,width,height,statAnchor] = box
      return {x,y,width,statAnchor:statAnchor ?? {x,bottom:y+height/2,width}}
    },
    revealFrame(index, f) {
      foilSweep[index] = f?.sweep ?? 1
      if (f) frames.set(index,f)
      else frames.delete(index)
    },
    setFoilSweep(index, progress) {
      foilSweep[index] = progress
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
      const inside = s => s && Math.abs(x-s[0]) < s[2]/2 && Math.abs(y-s[1]) < s[3]/2
      if (mode === 'carousel' || mode === 'reveal' && revealCompact) {
        for (let i = drawOrder.length - 1; i >= 0; i--) {
          const { index } = drawOrder[i]
          if (inside(picking[index])) return index
        }
        return -1
      }
      const i = picking.findIndex(inside)
      return i < 0 && mode === 'binder' && inside(caseRect) ? -2 : i
    },
    hover(x, y) {
      hovered = this.pick(x, y)
      return hovered
    },
    dispose: clear,
    resize(w, h, d) {
      canvas.width = Math.max(1, w * d)
      canvas.height = Math.max(1, h * d)
    },
  }
}
