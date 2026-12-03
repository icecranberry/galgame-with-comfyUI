import { opalInk } from './opalPearl.js'
import { jewelSites } from './urBackFinish.js'

const WIDTH = 640, HEIGHT = 896
const emblem = [
  [126, 446, 234, 307, 372, 307, 344, 342, 253, 342, 180, 436, 232, 436, 300, 350, 350, 350, 264, 460, 140, 460],
  [285, 516, 375, 400, 501, 400, 516, 416, 407, 557, 269, 557, 296, 522, 387, 522, 463, 424, 409, 424, 336, 516],
  [198, 490, 212, 472, 427, 374, 414, 392],
]
const outline = [
  38, 94, 94, 38, 525, 38, 602, 115, 602, 790, 535, 858, 116, 858, 38, 780,
]

function polygon(ctx, points, fill, stroke, width = 1) {
  ctx.beginPath()
  ctx.moveTo(points[0], points[1])
  for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1])
  ctx.closePath()
  if (fill) { ctx.fillStyle = fill; ctx.fill() }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke() }
}

function line(ctx, points, color, width = 1) {
  if (!color) return
  ctx.beginPath()
  ctx.moveTo(points[0], points[1])
  for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1])
  ctx.lineWidth = width
  ctx.strokeStyle = color
  ctx.stroke()
}

function register(ctx, ink) {
  ctx.save()
  for (const [x, y] of [[44, 45], [596, 45], [44, 851], [596, 851]]) {
    ctx.strokeStyle = ink
    ctx.lineWidth = 1.5
    ctx.beginPath()
    ctx.arc(x, y, 7, 0, 2 * Math.PI)
    ctx.stroke()
    line(ctx, [x - 13, y, x + 13, y], ink)
    line(ctx, [x, y - 13, x, y + 13], ink)
  }
  for (let i = 0; i < 15; i++) {
    const x = 105 + i * 10
    polygon(ctx, [x, 79, x + 5, 79, x - 2, 88, x - 7, 88], ink)
    polygon(ctx, [WIDTH - x, 817, WIDTH - x - 5, 817, WIDTH - x + 2, 808, WIDTH - x + 7, 808], ink)
  }
  ctx.restore()
}

function circuitRun(d) {
  return [58+d,308, 58+d,202+d, 135+d,125+d, 301+d,125+d, 329+d,97+d]
}
function circuits(ctx, ink) {
  for (let i = 0; i < 5; i++) {
    const d = i * 6
    const run = circuitRun(d)
    line(ctx, run, ink, i === 0 ? 2 : 1)
    const mirror = run.map((n, j) => (j % 2 ? HEIGHT : WIDTH) - n)
    line(ctx, mirror, ink, i === 0 ? 2 : 1)
    ctx.fillStyle = ink
    ctx.fillRect(56 + d, 307, 4, 4)
    ctx.fillRect(580 - d, 585, 4, 4)
  }
  polygon(ctx, outline, null, ink, 1.5)
}

// The four corner buses terminate at the central die. Reflection symmetry keeps the artwork registered.
function powerBuses(ctx, ink) {
  for (const x of [-1, 1]) for (const y of [-1, 1]) {
    ctx.save()
    ctx.translate(320, 448)
    ctx.scale(x, y)
    for (let i = 0; i < 4; i++) {
      const d = i * 8
      line(ctx, [252-d,378, 252-d,315-d, 208-d,271-d, 208-d,221-d, 145-d,158-d], ink, i === 0 ? 3.4 : 1.8)
      ctx.beginPath()
      ctx.arc(252-d,378, i === 0 ? 4 : 2.5, 0, Math.PI*2)
      ctx.strokeStyle = ink; ctx.stroke()
    }
    ctx.restore()
  }
}

// Shared artwork for the ink plate, optical masks and software renderer.
const dies = [
  ['#20262b', '#2c343b', '#424a50', '#586269'],
  ['#29323b', '#43515b', '#667480', '#96a7b1'],
  ['#071f26', '#24505b', '#7ca6ac', '#c4f8ff'],
  ['#3a2033', '#715030', '#bc9868', '#ffe6a8'],
  ['#6d7892', '#adb7c9', '#e2e6ed', '#fffdf6'],
]
const substrateInks = [
  ['#30363d', '#151a20', '#222930', '#101419'],
  ['#092d36', '#06151d', '#113341', '#04151a'],
  ['#291337', '#100d21', '#291538', '#100d24'],
  ['#f2f5fc', '#eff2fa', '#e1e6ef', '#d1d9e8'],
]
const emblemScale = [0.71, 0.84, 0.60, 0.49, 0.39]

function turnEmblem(ctx, rank) {
  ctx.translate(320, 434)
  ctx.scale(emblemScale[rank], emblemScale[rank])
  ctx.translate(-320, -434)
}

function drawDie(ctx, rank, inks) {
  const [shadow, body, bevel, edge] = inks
  if (rank === 0) return
  if (rank === 1) {
    // A pair of brushed tracks travels across the card, interrupted by milled slots.
    for (const shift of [0, 42]) {
      polygon(ctx, [39, 633 + shift, 552 - shift, 119, 600 - shift, 119, 39, 681 + shift], body)
      line(ctx, [39, 635 + shift, 554 - shift, 120], bevel, 2)
    }
    for (let i = 0; i < 5; i++) {
      const x = 367 + i * 20, y = 325 - i * 20
      line(ctx, [x, y, x + 16, y], shadow, 5)
    }
    return
  }
  if (rank === 2) {
    // A six-jaw indexing rotor, with a separate luminous contact on each jaw.
    ctx.save()
    ctx.translate(320, 434)
    for (let i = 0; i < 6; i++) {
      ctx.save()
      ctx.rotate(i * Math.PI / 3)
      polygon(ctx, [-58,-212, 58,-212, 99,-184, 69,-167, -45,-167, -79,-188], body, bevel, 2)
      line(ctx, [-55,-207, 53,-207, 74,-194], edge, 3)
      line(ctx, [-47,-174, 35,-174], shadow, 4)
      for (let j = -3; j <= 3; j++) {
        ctx.save()
        ctx.rotate(j * 0.12)
        line(ctx, [0,-226, 0,j === 0 ? -242 : -233], j === 0 ? edge : bevel, 2)
        ctx.restore()
      }
      ctx.restore()
    }
    ctx.restore()
    return
  }
  if (rank === 3) {
    // Two mirrored pairs of armour plates form a spearpoint escutcheon.
    for (const side of [-1, 1]) {
      ctx.save()
      ctx.translate(320, 0)
      ctx.scale(side, 1)
      polygon(ctx, [10,178, 174,231, 238,303, 204,408, 181,355, 207,308, 152,255, 10,208], body, bevel, 2)
      polygon(ctx, [15,180, 175,232, 235,302, 218,305, 164,249, 15,198], bevel)
      polygon(ctx, [175,240, 222,294, 203,295, 164,250], edge)
      polygon(ctx, [220,438, 195,560, 135,618, 8,707, 36,649, 149,557, 181,494], body, bevel, 2)
      polygon(ctx, [195,554, 188,573, 12,707, 73,638], bevel)
      line(ctx, [228,434, 206,560, 135,631, 13,716], edge, 2.5)
      for (let i = 0; i < 4; i++) {
        const x = 125 + 10*i, y = 270 + i*4
        line(ctx, [x,y, x+7,y+11], edge, 2)
      }
      ctx.restore()
    }
    return
  }
  // Tall faceted prism, with a polished splitting plane and detached side shards.
  for (const side of [-1,1]) {
    ctx.save()
    ctx.translate(320, 0)
    ctx.scale(side, 1)
    polygon(ctx, [0,95, 107,263, 62,333, 0,257], side > 0 ? bevel : body, bevel, 2)
    polygon(ctx, [0,95, 63,333, 0,257], side > 0 ? body : shadow)
    polygon(ctx, [117,258, 228,417, 146,502, 97,414, 65,338], side > 0 ? shadow : body, bevel, 2)
    polygon(ctx, [117,258, 227,417, 188,430, 158,361], bevel)
    polygon(ctx, [193,445, 232,425, 104,633, 67,599], body, bevel, 2)
    polygon(ctx, [98,639, 0,785, 0,598, 56,560], side > 0 ? body : bevel, bevel, 2)
    polygon(ctx, [65,607, 0,785, 6,660], side > 0 ? shadow : body)
    polygon(ctx, [188,268, 273,379, 247,396, 218,329], body, bevel, 2)
    polygon(ctx, [231,525, 253,495, 210,595, 175,627], body, bevel, 1.5)
    line(ctx, [0,95, 106,263, 164,340], edge, 3)
    line(ctx, [228,431, 103,636, 0,785], edge, 2)
    for (let i = 1; i < 8; i++) {
      const y = 10*i
      line(ctx, [1,111+y*1.5, y*0.65,212+y], bevel, 1.1)
    }
    ctx.restore()
  }
}

// Coarser cut planes read through the metal relief, even in the binder.
function shieldInlay(ctx) {
  ctx.save()
  for (let end = 0; end < 2; end++) {
    if (end) { ctx.translate(WIDTH, HEIGHT); ctx.rotate(Math.PI) }
    polygon(ctx, [0,64, 205,0, 283,0, 68,172, 0,356], '#5235a273')
    polygon(ctx, [0,356, 68,172, 283,0, 307,0, 82,181], '#c3a5eb85')
    line(ctx, [0,375, 90,188, 318,0], '#ffe3a8bc', 2)
  }
  ctx.restore()
}

function engraveCeramic(ctx) {
  // Opposite sides of the same cut, separated by one reference-print pixel.
  for (const [dx,dy,ink] of [[.55,.65,'#ffffff'],[-.45,-.35,'#a3aec0']]) {
    ctx.save()
    ctx.translate(dx,dy)
    circuits(ctx,ink); powerBuses(ctx,ink)
    register(ctx,dx>0?'#ffffff':'#8995aa')
    ctx.restore()
  }
  ctx.save()
  const silver=ctx.createLinearGradient(0,0,WIDTH,HEIGHT)
  for(const [at,color] of [[0,'#8b97aa'],[.19,'#fdfdff'],[.42,'#8c99ad'],[.64,'#ffffff'],[1,'#929eaf']]) silver.addColorStop(at,color)
  ctx.beginPath();ctx.roundRect(13,13,WIDTH-26,HEIGHT-26,19)
  ctx.lineWidth=.85;ctx.strokeStyle=silver;ctx.stroke()

  const title='UR // OPAL PRISM FOIL · LIMITED ARCHIVE'
  ctx.font='600 8.5px Consolas, "Liberation Mono", monospace'
  ctx.letterSpacing='.55px'
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.fillStyle='#ffffff';ctx.fillText(title,320.4,872.7)
  ctx.fillStyle='#7c889e';ctx.fillText(title,320,872)
  const gap=ctx.measureText(title).width*.5+8
  for (const side of [-1,1]) {
    const x=320+side*gap
    line(ctx,[x,875,x+side*32,875],'#b0b9c8',.65)
    for(let i=0;i<11;i++) line(ctx,[x+side*i*3,875,x+side*i*3,875-(i%5===0?5:2.4)],'#929eb1',.65)
  }
  ctx.restore()
}

function crystalFloor(ctx, tiltX=0, tiltY=0) {
  const well=ctx.createRadialGradient(320-tiltX*48,434-tiltY*48,12,320,434,300)
  well.addColorStop(0,'#b2bdd4');well.addColorStop(1,'#cbd4e4')
  aperture(ctx,4,well)
  ctx.save()
  ctx.clip()
  for (const [width,ink] of [[21,'#4351720b'],[12,'#43517213'],[5,'#43517220']]) {
    ctx.strokeStyle=ink;ctx.lineWidth=width;ctx.stroke()
  }
  ctx.restore()
}

export function drawCardBack(ctx, rank) {
  ctx.save()
  const substrate = rank === 4 ? ctx.createRadialGradient(320,420,16,320,448,547) : ctx.createLinearGradient(30, 0, 585, HEIGHT)
  const enamel = rank >= 2
  const stock = substrateInks[Math.max(0, rank - 1)]
  substrate.addColorStop(0, stock[0])
  substrate.addColorStop(0.28, stock[1])
  substrate.addColorStop(0.65, stock[2])
  substrate.addColorStop(1, stock[3])
  ctx.fillStyle = substrate
  ctx.fillRect(0, 0, WIDTH, HEIGHT)

  ctx.save()
  if (rank === 4) {
    engraveCeramic(ctx)
    ctx.globalAlpha *= .48
  } else {
    const tile = document.createElement('canvas')
    tile.width = tile.height = 12
    const weave = tile.getContext('2d')
    line(weave, [-2, 8, 8, -2], '#b4c3d414', 2)
    line(weave, [4, 14, 14, 4], '#b4c3d414', 2)
    line(weave, [3, 4, 6, 7], enamel ? '#24445821' : '#02040860', 2)
    ctx.fillStyle = ctx.createPattern(tile, 'repeat')
    ctx.fillRect(0, 0, WIDTH, HEIGHT)

    polygon(ctx, [0, 570, 413, 120, 640, 120, 640, 159, 0, 865], enamel ? '#a5bbdc09' : '#10151b49')
    if (rank === 3) shieldInlay(ctx)
    polygon(ctx, [0, 16, 237, 16, 222, 31, 0, 31], enamel ? dies[rank][1] : '#4c545d')
    polygon(ctx, [640, 865, 418, 865, 402, 880, 640, 880], enamel ? dies[rank][1] : '#454d55')
    if (enamel) { circuits(ctx, dies[rank][2] + '70'); powerBuses(ctx, dies[rank][2] + '88') }
    else polygon(ctx, outline, null, '#404a54', 1.5)
    register(ctx, enamel ? dies[rank][3] : '#929ca5')
  }
  line(ctx, [64, 552, 64, 630, 156, 722, 235, 722], enamel ? dies[rank][0] : '#0d1014', 5)
  line(ctx, [576, 344, 576, 266, 484, 174, 405, 174], enamel ? dies[rank][2] : '#44505a', 2)
  for (let i = 0; i < 9; i++) {
    const x = 137 + i * 4
    line(ctx, [x, 777, x, 793 - (i % 3) * 3], '#7d8994', 1.5)
    line(ctx, [WIDTH - x, 119, WIDTH - x, 103 + (i % 3) * 3], '#7d8994', 1.5)
  }

  ctx.restore()
  drawDie(ctx, rank, dies[rank])
  if (rank === 4) crystalFloor(ctx)
  drawLogo(ctx, rank)
  ctx.restore()
}

function drawLogo(ctx, rank) {
  const enamel = rank >= 2
  ctx.save()
  turnEmblem(ctx, rank)
  const alloy = ctx.createLinearGradient(110, 270, 477, 578)
  alloy.addColorStop(0, enamel ? dies[rank][2] : '#56606a')
  alloy.addColorStop(0.35, enamel ? dies[rank][0] : '#323b44')
  alloy.addColorStop(0.52, enamel ? dies[rank][3] : dies[rank][2])
  alloy.addColorStop(0.7, enamel ? dies[rank][1] : '#38414b')
  alloy.addColorStop(1, enamel ? dies[rank][0] : '#252d35')
  for (const blade of emblem) {
    ctx.save()
    ctx.translate(1.5, 4)
    polygon(ctx, blade, enamel ? dies[rank][0] : '#090c10', enamel ? dies[rank][0] : '#0e1318', 2)
    ctx.restore()
    polygon(ctx, blade, alloy, dies[rank][2], 1.7)
  }
  const edge = enamel ? dies[rank][3] : rank === 1 ? '#798590' : '#565f69'
  line(ctx, [126, 446, 234, 307, 370, 307], edge, 2.5)
  line(ctx, [516, 416, 407, 557, 271, 557], edge, 2)
  if (rank >= 2) {
    line(ctx, [218, 326, 234, 307, 279, 307], rank===4?'#efdfc9':'#b8d968', 2)
    line(ctx, [449, 502, 407, 557, 375, 557], rank===4?'#c8d8e8':'#79c8c1', 1.5)
  }
  ctx.restore()
}

function aperture(ctx, rank, ink) {
  if (rank === 3) {
    polygon(ctx, [320,207, 466,259, 522,315, 492,493, 463,555, 320,662,
      177,555, 148,493, 118,315, 174,259], ink)
  } else if (rank === 4) {
    polygon(ctx, [320,137, 523,434, 320,731, 117,434], ink)
  }
}

// Linear RGBA data. The aperture is independent from pigment coverage, including zero-alpha texels.
export function makeBackMask(rank) {
  const width = 768, height = Math.round(width * HEIGHT / WIDTH)
  const plate = document.createElement('canvas')
  plate.width = width; plate.height = height
  const ctx = plate.getContext('2d', { willReadFrequently: true, alpha: false })
  ctx.scale(width / WIDTH, height / HEIGHT)
  const data = new Uint8Array(width * height * 4)
  function channel(index, draw) {
    ctx.fillStyle = '#000'
    ctx.fillRect(0, 0, WIDTH, HEIGHT)
    draw()
    const rgba = ctx.getImageData(0, 0, width, height).data
    for (let i = 0; i < rgba.length; i += 4) data[i + index] = rgba[i]
  }
  channel(0, () => {
    polygon(ctx, outline, null, '#767676', 3)
    drawDie(ctx, rank, ['#383838', '#666666', '#979797', '#b4b4b4'])
    ctx.save(); turnEmblem(ctx, rank)
    for (const blade of emblem) polygon(ctx, blade, '#fff', '#eee', 1.7)
    ctx.restore()
  })
  if (rank === 4) {
    channel(1, () => line(ctx,circuitRun(0),'#fff',1.3))
    channel(2, () => {
      ctx.save();turnEmblem(ctx,4)
      for(const blade of emblem) polygon(ctx,blade,'#fff')
      ctx.restore()
    })
  } else if (rank >= 2) channel(1, () => powerBuses(ctx, '#fff'))
  if (rank === 3) {
    channel(2, () => {
      ctx.fillStyle = '#454545'; ctx.fillRect(0, 0, WIDTH, HEIGHT)
      for (const side of [-1,1]) {
        ctx.save()
        ctx.translate(320,448); ctx.scale(side,side)
        polygon(ctx, [-320,-448, -38,-448, -171,-317, -295,-95, -320,0], '#e4e4e4')
        polygon(ctx, [320,-448, 188,-448, 320,-210], '#afafaf')
        ctx.restore()
      }
      drawDie(ctx, rank, ['#666','#888','#bdbdbd','#aaa'])
    })
  }
  if (rank >= 3) channel(3, () => aperture(ctx, rank, '#fff'))
  return { data, width, height }
}

// Stamp both materials in print space; the moving illumination reveals a fixed grain.
let dust, threads
function paperCeramic(ctx,tiltX,tiltY,time) {
  if (!dust) {
    dust=new Path2D();threads=new Path2D()
    let seed=293
    const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
    for (let y=0;y<HEIGHT;y+=6) for(let x=0;x<WIDTH;x+=6) {
      if(random()<.40) continue
      const px=x+random()*5, py=y+random()*5
      dust.rect(px,py,.48+random()*.42,.65)
    }
    for(let y=-WIDTH;y<HEIGHT+WIDTH;y+=3.4) {
      threads.moveTo(0,y);threads.lineTo(WIDTH,y+WIDTH*.66)
    }
  }
  ctx.save()
  ctx.beginPath();ctx.rect(0,0,WIDTH,HEIGHT)
  ctx.moveTo(320,95);ctx.lineTo(548,417);ctx.lineTo(320,785);ctx.lineTo(92,417);ctx.closePath()
  ctx.clip('evenodd')
  const dx=.72/WIDTH,dy=-.68/HEIGHT,norm=dx*dx+dy*dy
  const center=.02+.85*tiltX-.38*tiltY+.10*Math.sin(time*.65)
  const gradient=ctx.createLinearGradient((center-.54)*dx/norm,(center-.54)*dy/norm,(center+.54)*dx/norm,(center+.54)*dy/norm)
  for(let i=0;i<=24;i++) {
    const d=(i/24-.5)*1.08
    const a=.13*Math.exp(-((d/.22)**2))+.10*Math.exp(-(((d+.027)/.085)**2))
    gradient.addColorStop(i/24,'rgba('+ (d<0?'213,234,255':'255,231,239')+','+a+')')
  }
  ctx.fillStyle=gradient;ctx.fillRect(0,0,WIDTH,HEIGHT)
  ctx.strokeStyle=gradient;ctx.lineWidth=.50;ctx.stroke(threads)
  ctx.fill(dust)
  const head=(time%4)/1.35
  if (head<1.18) {
    ctx.setLineDash([28,600]);ctx.lineDashOffset=28-head*435
    line(ctx,circuitRun(0),'#fffdf3dc',1.1)
  }
  ctx.restore()
}

function paperJewelFlares(ctx,tiltX,tiltY,time) {
  ctx.save()
  for(const [x,y,r] of jewelSites) {
    const diag=.71*(x/WIDTH-y/HEIGHT)
    const d=diag-.76*tiltX+.43*tiltY-.085*Math.sin(time*.57)
    const cut=diag-.86*tiltX+.46*tiltY-.065*Math.sin(time*.51)
    const gate=Math.max(Math.exp(-((cut/.088)**2)),Math.exp(-(((d+.037)/.095)**2)),.79*Math.exp(-(((d-.208)/.059)**2)))
    const gain=gate**3*(.44+.56*Math.min(1,Math.hypot(tiltX,tiltY)*3))
    if (gain<.02) continue
    ctx.save();ctx.translate(x,y)
    for (const [turn,length,alpha] of [[0,r,gain],[Math.PI/4,r*.42,gain*.45]]) {
      ctx.save();ctx.rotate(turn);ctx.globalAlpha=alpha
      polygon(ctx,[0,-length,.65,-.65,length,0,.65,.65,0,length,-.65,.65,-length,0,-.65,-.65], '#fffffc')
      ctx.restore()
    }
    ctx.restore()
  }
  ctx.restore()
}

export function drawBackReflection(ctx, width, height, rank, tiltX, tiltY, time = 0) {
  ctx.save()
  ctx.translate(-width / 2, -height / 2)
  ctx.scale(width / WIDTH, height / HEIGHT)
  const pitch = tiltX * .9 + tiltY * .45
  const turn = 2 * Math.PI
  if (rank === 1) {
    const x = 320 + pitch * 520
    const shine = ctx.createLinearGradient(x-140, 400, x+130, 525)
    shine.addColorStop(0,'transparent'); shine.addColorStop(.49,'#d8f0ff45'); shine.addColorStop(1,'transparent')
    ctx.globalCompositeOperation = 'screen'
    drawDie(ctx, rank, [null,shine,shine,shine])
  }
  if (rank === 4) paperCeramic(ctx,tiltX,tiltY,time)
  else if (rank >= 2) {
    ctx.save()
    ctx.setLineDash([19, 99])
    ctx.lineDashOffset = -time * 77
    ctx.globalCompositeOperation = 'screen'
    powerBuses(ctx, ['#00f5ff','#ffb55d','#c8ced34d'][rank-2])
    ctx.restore()
  }
  if (rank === 2) {
    ctx.save(); ctx.translate(320,434)
    for (let i=0;i<6;i++) {
      ctx.globalAlpha = .18 + .82 * ((1+Math.cos(turn*(i/6-time*.32)))/2)**4
      line(ctx,[-55,-207,53,-207,74,-194],'#51fbff',4)
      ctx.rotate(turn/6)
    }
    ctx.restore()
    const y = HEIGHT*((time/3)%1)
    const scan = ctx.createLinearGradient(0,y-10,0,y+10)
    scan.addColorStop(0,'transparent'); scan.addColorStop(.49,'#9df7ff94'); scan.addColorStop(1,'transparent')
    ctx.fillStyle=scan; ctx.fillRect(0,y-10,WIDTH,20)
  }
  if (rank >= 3) {
    if (rank === 4) {
      const shift=tiltX*105+tiltY*70+38*Math.sin(time*.39)
      const pearl=ctx.createLinearGradient(248+shift,486,391+shift,385)
      pearl.addColorStop(0,opalInk(0,0))
      pearl.addColorStop(.40,opalInk(.14+tiltX*.9,.87))
      pearl.addColorStop(.62,opalInk(.47+tiltX*.9,.70))
      pearl.addColorStop(1,opalInk(0,0))
      drawDie(ctx,rank,[null,pearl,pearl,pearl])
    }
    ctx.save()
    if(rank===4) crystalFloor(ctx,tiltX,tiltY)
    else aperture(ctx,rank,'#21122f')
    ctx.clip()
    ctx.translate(320,434)
    if (rank===4) for (let i=0;i<4;i++) {
      const z=(i/4+time*.20)%1, r=28+z*257
      ctx.save(); ctx.translate(-tiltX*(1-z)*54,-tiltY*(1-z)*54)
      ctx.globalAlpha=.84*Math.sin(Math.PI*z)
      polygon(ctx,[0,-r,r*.69,0,0,r,-r*.69,0],null,z>.55?'#ffffff':'#ebd8ff',1.8)
      ctx.restore()
    }
    for (const [r, speed, ink] of [[134,.29,rank===3?'#edbd7c':'#f8fbff'],[103,-.37,rank===3?'#ab6cef':'#fffaf3']]) {
      ctx.save(); ctx.translate(-tiltX*r*.13,-tiltY*r*.13); ctx.rotate(time*speed)
      if (rank===4) ctx.globalAlpha = .88
      ctx.strokeStyle=ink; ctx.lineWidth=rank===4 ? 1.35 : 2.5; ctx.setLineDash([9,6])
      ctx.beginPath(); ctx.arc(0,0,r,0,turn); ctx.stroke(); ctx.setLineDash([])
      for(let i=0;i<48;i++) {line(ctx,[0,r+6,0,r+(i%4===0?15:10)],ink,1.9);ctx.rotate(turn/48)}
      if (rank===4) {
        ctx.strokeStyle=r>110?'#b4f4ff':'#e1ccff';ctx.lineWidth=2.3
        ctx.beginPath();ctx.arc(0,0,r,time*.55+r,time*.55+r+.45);ctx.stroke()
      }
      ctx.restore()
    }
    if (rank===4) {
      ctx.save()
      // Project the vector blades onto the dial underneath the final chrome print.
      ctx.filter='blur('+Math.max(.7,width/WIDTH*3.6)+'px)'
      ctx.translate(-320+2.5-tiltX*42,-434+13+tiltY*42)
      turnEmblem(ctx,4)
      for(const blade of emblem) polygon(ctx,blade,'#44547155')
      ctx.restore()
    }
    ctx.restore()
    if(rank===3) {
      const wave=(time/2.4)%1
      ctx.save();ctx.globalAlpha=.65*Math.sin(wave*Math.PI);ctx.strokeStyle='#e39bfa';ctx.lineWidth=3
      ctx.beginPath();ctx.arc(320,434,Math.max(.1,wave*560),0,turn);ctx.stroke();ctx.restore()
    } else {
      const glint=ctx.createConicGradient(time*.85,320,448)
      for(const [at,ink] of [[0,'#f6f8ff'],[.10,'#e4e9f4'],[.16,opalInk(time*.11+.18)],[.20,opalInk(time*.11+.45)],[.25,'#fafaff'],[.60,'#e7ebf5'],[.66,opalInk(time*.11+.68)],[.71,opalInk(time*.11+.90)],[.76,'#fafaff'],[1,'#f6f8ff']]) glint.addColorStop(at,ink)
      ctx.strokeStyle=glint;ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(9,9,622,878,19);ctx.stroke()
    }
    drawLogo(ctx,rank)
    if (rank===4) {
      const move=tiltX*115+36*Math.sin(time*.57)
      const glint=ctx.createLinearGradient(230+move,474,394+move,389)
      glint.addColorStop(0,opalInk(0,0));glint.addColorStop(.45,opalInk(time*.1+tiltX,.76));glint.addColorStop(1,opalInk(0,0))
      ctx.save();turnEmblem(ctx,rank)
      for (const blade of emblem) polygon(ctx,blade,glint)
      ctx.restore()
      paperJewelFlares(ctx,tiltX,tiltY,time)
    }
  }
  ctx.restore()
}
