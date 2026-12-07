import { opalInk } from './opalPearl.js'
import { jewelSites } from './urBackFinish.js'
import { drawUrMachining, reflectUrMachining } from './urBackMachining.js'
import { champagne, drawEditionDie, reflectEditionDie } from './editionBackDie.js'
import { printSrRecord, reflectSrRecord } from './srBackFinish.js'
import { archiveHalftone, paperFibres } from './standardPrint.js'
import { drawArchiveFoil } from './archiveFoil.js'
import { clipKiraSweep } from './kiraFoil.js'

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
  ctx.restore()
}

function circuitRun(d) {
  return [58+d,308, 58+d,202+d, 135+d,125+d, 301+d,125+d, 329+d,97+d]
}
// Shared artwork for the ink plate, optical masks and software renderer.
const dies = [
  ['#20262b', '#2c343b', '#424a50', '#586269'],
  ['#29323b', '#43515b', '#667480', '#96a7b1'],
  ['#5b6575', '#9da5b2', '#dce3ee', '#ffffff'],
  ['#100d18', champagne.valley, champagne.face, champagne.peak],
  ['#6d7892', '#adb7c9', '#e2e6ed', '#fffdf6'],
]
const substrateInks = [
  ['#30363d', '#151a20', '#222930', '#101419'],
  ['#202020', '#1b1b1b', '#161616', '#101010'],
  ['#1a122b', '#0d0916', '#181124', '#100c18'],
  ['#dfe5ef', '#dbe1ec', '#cdd5e4', '#bcc7da'],
]
const emblemScale = [0.80, 0.84, 0.60, 0.49, 0.39]

function turnEmblem(ctx, rank) {
  ctx.translate(320, 434)
  ctx.scale(emblemScale[rank], emblemScale[rank])
  ctx.translate(-320, -434)
}

function drawDie(ctx, rank, inks) {
  if (rank === 2) return
  const [shadow, body, bevel, edge] = inks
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

function archiveBackDie(ctx, maskInk, tiltX=0, tiltY=0) {
  polygon(ctx, outline, null, maskInk || '#606875', 2.4)
  ctx.save()
  ctx.translate(320,448); ctx.scale(.974,.981); ctx.translate(-320,-448)
  polygon(ctx, outline, null, maskInk || '#424955', 1.4)
  ctx.restore()
  register(ctx, maskInk || '#8a929d')
  ctx.save()
  turnEmblem(ctx,0)
  for (const [i,blade] of emblem.entries()) {
    if (!maskInk) {
      ctx.save()
      ctx.translate(-1.1+tiltX*1.6,-1.8-tiltY*1.6)
      polygon(ctx,blade,'#0d1015','#14171c',2)
      ctx.restore()
    }
    polygon(ctx,blade,maskInk || ['#838d9c','#78828f','#8a93a2'][i])
  }
  ctx.restore()
  ctx.textAlign='center'
  ctx.textBaseline='alphabetic'
  ctx.font='600 17px Consolas, monospace'
  ctx.fillStyle=maskInk || '#a1a8b3'
  ctx.fillText('N // STANDARD ARCHIVE',320,788)
  for (let i=0; i<29; i++) {
    ctx.fillRect(265+i*3.8,801,i%3===0 ? 2.2 : 1.1,i%5===0 ? 12 : 8)
  }
}

function standardBackDie(ctx, rank, ink) {
  if (!rank) return archiveBackDie(ctx, ink)
  polygon(ctx, outline, null, ink, rank ? 2.5 : 2)
  register(ctx, ink)
  ctx.save()
  turnEmblem(ctx, rank)
  for (const blade of emblem) polygon(ctx, blade, ink)
  ctx.restore()
  ctx.textAlign = 'center'
  ctx.textBaseline = 'alphabetic'
  ctx.font = '600 15px Consolas, monospace'
  ctx.fillStyle = ink
  ctx.fillText('R // TITANIUM EDITION', 320, 806)
}

function standardBackPaper(ctx, rank) {
  if (!rank) {
    ctx.fillStyle='#1b1e24'
    ctx.fillRect(0,0,WIDTH,HEIGHT)
    polygon(ctx,[0,0,478,0,0,335],'#262a33')
    polygon(ctx,[640,466,640,896,68,896],'#262a33')
    archiveHalftone(ctx,321,42,338,'#464d58')
    archiveHalftone(ctx,924,46,896,'#383e49')
    for (let i=0; i<5; i++) {
      const x=109+i*11
      line(ctx,[x,78,x+10,63],'#737c89',3)
      line(ctx,[665-x,764,655-x,779],'#737c89',3)
    }
    ctx.save()
    ctx.globalAlpha=.58
    ctx.fillStyle=paperFibres(ctx)
    ctx.fillRect(0,0,WIDTH,HEIGHT)
    ctx.restore()
    archiveBackDie(ctx)
    return
  }
  const substrate = ctx.createLinearGradient(32, 32, 586, 850)
  substrate.addColorStop(0, '#232a35')
  substrate.addColorStop(1, '#151a22')
  ctx.fillStyle = substrate
  ctx.fillRect(0, 0, WIDTH, HEIGHT)
  if (rank) {
    // Long broken hairlines laid in a single milling direction.
    ctx.save()
    ctx.transform(1,-.09,0,1,0,0)
    let seed = 71243
    for (let y = 0; y < 960; y += 1.7) {
      seed = (Math.imul(seed,1664525) + 1013904223) >>> 0
      const x = (seed >>> 18) % 930 - 270
      ctx.fillStyle = seed & 256 ? '#d0e0f415' : '#03060b4d'
      ctx.fillRect(x, y, 65 + ((seed >>> 6) % 520), .78)
    }
    ctx.restore()
  }
  ctx.save()
  ctx.translate(.8, 1.1)
  standardBackDie(ctx, rank, '#090e14')
  ctx.translate(-1.6, -2.2)
  standardBackDie(ctx, rank, '#4f5d6e')
  ctx.restore()
  const ink = ctx.createLinearGradient(142, 190, 498, 640)
  for (const [at, color] of [[0,'#596679'],[.37,'#8e9eaf'],[.50,'#c1ccd8'],[.64,'#728194'],[1,'#536073']]) ink.addColorStop(at,color)
  standardBackDie(ctx, rank, ink)
}

export function drawCardBack(ctx, rank) {
  ctx.save()
  if (rank < 2) {
    standardBackPaper(ctx, rank)
    ctx.restore()
    return
  }
  const substrate = rank === 2 || rank === 4 ? ctx.createRadialGradient(320,420,16,320,448,547) : ctx.createLinearGradient(30, 0, 585, HEIGHT)
  const stock = substrateInks[Math.max(0, rank - 1)]
  substrate.addColorStop(0, stock[0])
  substrate.addColorStop(0.28, stock[1])
  substrate.addColorStop(0.65, stock[2])
  substrate.addColorStop(1, stock[3])
  ctx.fillStyle = substrate
  ctx.fillRect(0, 0, WIDTH, HEIGHT)

  ctx.save()
  if (rank === 4) {
    drawUrMachining(ctx)
  } else {
    drawEditionDie(ctx, rank)
    if (rank === 2) printSrRecord(ctx)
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
    line(ctx, [218, 326, 234, 307, 279, 307], rank===2?dies[2][3]:rank===4?'#efdfc9':champagne.peak, 2)
    line(ctx, [449, 502, 407, 557, 375, 557], rank===2?dies[2][2]:rank===4?'#c8d8e8':champagne.face, 1.5)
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
  const width = rank === 3 ? 1536 : 768, height = Math.round(width * HEIGHT / WIDTH)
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
    if (rank < 2) return standardBackDie(ctx, rank, '#fff')
    if (rank !== 2 && rank !== 3) polygon(ctx, outline, null, '#767676', 3)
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
  }
  if (rank === 3) {
    channel(2, () => {
      const crystal = ctx.createLinearGradient(30, 200, 610, 695)
      for (const [at, ink] of [[0,'#acacac'],[.42,'#565656'],[.67,'#484848'],[1,'#a0a0a0']]) crystal.addColorStop(at,ink)
      ctx.fillStyle = crystal
      ctx.fillRect(0, 0, WIDTH, HEIGHT)
      drawDie(ctx, rank, ['#666','#888','#bdbdbd','#aaa'])
    })
  }
  if (rank >= 3) channel(3, () => aperture(ctx, rank, '#fff'))
  return { data, width, height }
}

export function makeEditionMachiningMap(rank) {
  const canvas=document.createElement('canvas')
  canvas.width=rank===3?1280:960
  canvas.height=canvas.width*HEIGHT/WIDTH
  const ctx=canvas.getContext('2d',{willReadFrequently:true})
  ctx.scale(canvas.width/WIDTH,canvas.height/HEIGHT)
  drawEditionDie(ctx,rank,true)
  // Knock out the original assemblies on the same die, including the shield's
  // thin outside rim where the conduit terminals meet it.
  ctx.globalCompositeOperation='destination-out'
  drawDie(ctx,rank,['#fff','#fff','#fff','#fff'])
  if (rank===3) aperture(ctx,rank,'#fff')
  else {
    ctx.beginPath()
    ctx.arc(320,434,199,0,2*Math.PI)
    ctx.fillStyle='#fff'
    ctx.fill()
  }
  const {data,width,height}=ctx.getImageData(0,0,canvas.width,canvas.height)
  return {data:new Uint8Array(data.buffer),width,height}
}

// One linear UNORM texture for both inspection and binder. Its alpha preserves
// the original crystal cuts, aperture, logo and their existing optics.
export function makeUrMachiningMap() {
  const canvas = document.createElement('canvas')
  canvas.width = 960
  canvas.height = 1344
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.scale(canvas.width / WIDTH, canvas.height / HEIGHT)
  drawUrMachining(ctx, true)
  ctx.globalCompositeOperation = 'destination-out'
  drawDie(ctx, 4, ['#fff','#fff','#fff','#fff'])
  polygon(ctx, [320,124, 533,434, 320,744, 107,434], '#fff')
  const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height)
  return { data: new Uint8Array(data.buffer), width, height }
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
    const a=.10*Math.exp(-((d/.22)**2))+.08*Math.exp(-(((d+.027)/.085)**2))
    gradient.addColorStop(i/24,'rgba('+ (d<0?'210,219,235':'184,196,216')+','+a+')')
  }
  ctx.fillStyle=gradient;ctx.fillRect(0,0,WIDTH,HEIGHT)
  ctx.strokeStyle=gradient;ctx.lineWidth=.50;ctx.stroke(threads)
  ctx.fill(dust)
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

// Batch the paper renderer's crystal faces by cut angle so the moving light
// needs only one fill per orientation, even in the five-card pack view.
let plumCuts
const ssrFoilShardColors=['#5d5082','#4a6375','#725277']
function reflectPlumCuts(ctx,tiltX,tiltY,time,isFoil=false) {
  if (!plumCuts) {
    plumCuts=Array.from({length:16},()=>new Path2D())
    let seed=21973
    const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
    const rows=Array.from({length:17},(_,y)=>Array.from({length:13},(_,x)=>
      [(x-1+random()*.63)*64,(y-1+random()*.63)*64]))
    for (let y=1;y<rows.length;y++) for (let x=1;x<rows[y].length;x++) {
      const face=plumCuts[Math.floor(random()*plumCuts.length)]
      face.moveTo(...rows[y-1][x-1]);face.lineTo(...rows[y-1][x])
      face.lineTo(...rows[y][x]);face.lineTo(...rows[y][x-1]);face.closePath()
    }
  }
  const tilt=Math.min(1,Math.hypot(tiltX,tiltY)*3)
  const pulse=.5+.5*Math.cos(time*.59)
  ctx.save()
  for (const [i,face] of plumCuts.entries()) {
    const align=.5+.5*Math.cos(i*Math.PI/8+tiltX*4.8+tiltY*3.2+(isFoil?time*.35:0))
    if (isFoil) {
      ctx.fillStyle=ssrFoilShardColors[i%ssrFoilShardColors.length]
      ctx.globalAlpha=.032+.055*align+(.04*pulse+.18*tilt)*align**6
    } else {
      ctx.fillStyle='#4a257a'
      ctx.globalAlpha=.018+.038*align+(.06*pulse+.57*tilt)*align**15
    }
    ctx.fill(face)
  }
  ctx.restore()
}

function paintHighRankBack(ctx, width, rank, tiltX, tiltY, time, isFoil) {
  const pitch = tiltX * .9 + tiltY * .45
  const turn = 2 * Math.PI
  if (rank === 4) {
    paperCeramic(ctx,tiltX,tiltY,time)
    reflectUrMachining(ctx,tiltX,tiltY,time,isFoil)
  } else if (rank >= 2) {
    if (rank === 3) {
      reflectPlumCuts(ctx,tiltX,tiltY,time,isFoil)
      if (isFoil) {
        const veil=ctx.createLinearGradient(0,0,WIDTH,HEIGHT)
        veil.addColorStop(0,'rgba(170,225,255,0)')
        veil.addColorStop(.45,'rgba(205,190,255,.045)')
        veil.addColorStop(.60,'rgba(245,215,190,.045)')
        veil.addColorStop(1,'rgba(170,225,255,0)')
        ctx.save()
        ctx.globalCompositeOperation='screen'
        ctx.fillStyle=veil;ctx.fillRect(0,0,WIDTH,HEIGHT)
        ctx.restore()
      }
    }
    reflectEditionDie(ctx,rank,tiltX,tiltY,time)
    if (rank === 3) {
      const shift=pitch*410+16*Math.sin(time*.56)
      const face=ctx.createLinearGradient(90+shift,315,423+shift,531)
      for(const [at,ink] of [[0,champagne.valley],[.35,champagne.face],[.49,champagne.peak],[.66,champagne.valley],[1,champagne.face]]) face.addColorStop(at,ink)
      drawDie(ctx,rank,[dies[rank][0],face,champagne.face,champagne.peak])
      if (isFoil) {
        ctx.save()
        ctx.globalCompositeOperation='screen'
        const edgePrism=ctx.createLinearGradient(90+shift,315,423+shift,531)
        for(const [at,ink] of [[0,'rgba(180,235,255,.09)'],[.50,'rgba(235,205,255,.11)'],[1,'rgba(255,230,190,.08)']]) edgePrism.addColorStop(at,ink)
        drawDie(ctx,rank,[null,edgePrism,edgePrism,edgePrism])
        ctx.restore()
      }
    }
    if (rank === 2) {
      reflectSrRecord(ctx, tiltX, tiltY, time, isFoil ? 1 : 0)
      drawLogo(ctx, rank)
      const x = 320 + tiltX * 440 - tiltY * 210
      const reflection = ctx.createLinearGradient(x-85,445,x+85,484)
      reflection.addColorStop(0, 'transparent')
      reflection.addColorStop(.48, '#f5f7fb9c')
      reflection.addColorStop(1, 'transparent')
      ctx.save()
      turnEmblem(ctx, rank)
      for (const blade of emblem) polygon(ctx, blade, reflection)
      ctx.restore()
    }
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
    else aperture(ctx,rank,'#15101e')
    ctx.clip()
    if (rank === 3 && isFoil) {
      ctx.save()
      ctx.globalCompositeOperation='screen'
      const ssrAura=ctx.createRadialGradient(320-tiltX*32,434-tiltY*32,20,320,434,205)
      ssrAura.addColorStop(0,'rgba(160,220,255,.065)')
      ssrAura.addColorStop(.55,'rgba(195,155,255,.075)')
      ssrAura.addColorStop(1,'rgba(245,215,180,0)')
      ctx.fillStyle=ssrAura
      ctx.fillRect(90,190,460,490)
      ctx.restore()
      const wellRim=ctx.createLinearGradient(117,137,523,731)
      wellRim.addColorStop(0,'rgba(170,225,255,.14)')
      wellRim.addColorStop(.5,'rgba(205,175,255,.16)')
      wellRim.addColorStop(1,'rgba(245,220,180,.14)')
      ctx.strokeStyle=wellRim
      ctx.lineWidth=5
      ctx.stroke()
    }
    ctx.translate(320,434)
    if (rank===4) for (let i=0;i<4;i++) {
      const z=(i/4+time*.20)%1, r=28+z*257
      ctx.save(); ctx.translate(-tiltX*(1-z)*54,-tiltY*(1-z)*54)
      ctx.globalAlpha=.84*Math.sin(Math.PI*z)
      const ink = z>.55 ? '#ffffff' : '#ebd8ff'
      polygon(ctx,[0,-r,r*.69,0,0,r,-r*.69,0],null,ink,1.8)
      ctx.restore()
    }
    for (const [r, speed, ink] of [[134,.29,rank===3?champagne.face:'#f8fbff'],[103,-.37,rank===3?'#57455e':'#fffaf3']]) {
      ctx.save(); ctx.translate(-tiltX*r*.13,-tiltY*r*.13); ctx.rotate(time*speed)
      if (rank===4) ctx.globalAlpha = .88
      ctx.strokeStyle=ink; ctx.lineWidth=rank===4 ? 1.35 : .95; ctx.setLineDash([9,6])
      ctx.beginPath(); ctx.arc(0,0,r,0,turn); ctx.stroke(); ctx.setLineDash([])
      for(let i=0;i<48;i++) {line(ctx,[0,r+6,0,r+(i%4===0?15:10)],ink,rank===3?1.15:1.9);ctx.rotate(turn/48)}
      if (rank===4 || isFoil) {
        if (rank===4) ctx.strokeStyle=r>110?'#b4f4ff':'#e1ccff'
        else ctx.strokeStyle=r>110?'#66f0ff':'#ff92dd'
        ctx.lineWidth=rank===4?2.3:2.6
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
    drawLogo(ctx,rank)
    if (rank===4) {
      const move=tiltX*115+36*Math.sin(time*.57)
      const glint=ctx.createLinearGradient(230+move,474,394+move,389)
      const clearInk = opalInk(0,0)
      glint.addColorStop(0,clearInk)
      glint.addColorStop(.45,opalInk(time*.1+tiltX,.76))
      glint.addColorStop(1,clearInk)
      ctx.save();turnEmblem(ctx,rank)
      for (const blade of emblem) polygon(ctx,blade,glint)
      ctx.restore()
      paperJewelFlares(ctx,tiltX,tiltY,time)
    }
  }
}

export function drawBackReflection(ctx, width, height, rank, tiltX, tiltY, time = 0, foilSweep = 0) {
  ctx.save()
  ctx.translate(-width / 2, -height / 2)
  ctx.scale(width / WIDTH, height / HEIGHT)
  // Keep all reflection plates and Voronoi/hatch overlays strictly trimmed to the card perimeter.
  ctx.beginPath()
  ctx.rect(0, 0, WIDTH, HEIGHT)
  ctx.clip()
  const pitch = tiltX * .9 + tiltY * .45
  if (rank < 2) {
    if (rank === 0) {
      if (foilSweep > 0) {
        ctx.save()
        clipKiraSweep(ctx, WIDTH, HEIGHT, foilSweep)
        drawArchiveFoil(ctx, -tiltX, tiltY, true)
        ctx.restore()
      }
      archiveBackDie(ctx, null, tiltX, tiltY)
    } else {
      const y = 395 + pitch * 640
      const shine = ctx.createLinearGradient(300,y-202,328,y+198)
      for (const [at,ink] of [[0,'#afc6e000'],[.5,'#afc6e020'],[1,'#afc6e000']]) shine.addColorStop(at,ink)
      ctx.fillStyle = shine
      ctx.fillRect(0,0,WIDTH,HEIGHT)
      const foil = ctx.createLinearGradient(94+pitch*490,364,542+pitch*490,203)
      for (const [at,ink] of [[0,'#607186'],[.27,'#8f9fb0'],[.48,'#f4f8ff'],[.57,'#cbd7e3'],[.81,'#66778b'],[1,'#8594a4']]) foil.addColorStop(at,ink)
      standardBackDie(ctx, rank, foil)
      if (foilSweep > 0) {
        ctx.save()
        clipKiraSweep(ctx, WIDTH, HEIGHT, foilSweep)
        ctx.globalCompositeOperation = 'screen'
        const gate = .20 + .80 * Math.min(1, Math.hypot(tiltX, tiltY) / .32)
        const shift = pitch * 490
        const rainbow = ctx.createLinearGradient(65 + shift, 90, 575 + shift, 790)
        for (const [at, ink] of [[0,'#62dfff00'],[.22,'#62dfff24'],[.43,'#a27bff38'],[.59,'#ff91cf3b'],[.76,'#ffe9ab24'],[1,'#62dfff00']]) rainbow.addColorStop(at, ink)
        ctx.globalAlpha = gate * .48
        ctx.fillStyle = rainbow
        ctx.fillRect(0,0,WIDTH,HEIGHT)
        ctx.globalAlpha = gate
        standardBackDie(ctx, rank, rainbow)
        ctx.restore()
      }
    }
    ctx.restore()
    return
  }
  if (foilSweep <= 0) {
    paintHighRankBack(ctx, width, rank, tiltX, tiltY, time, false)
  } else if (foilSweep >= 1) {
    paintHighRankBack(ctx, width, rank, tiltX, tiltY, time, true)
  } else {
    paintHighRankBack(ctx, width, rank, tiltX, tiltY, time, false)
    ctx.save()
    clipKiraSweep(ctx, WIDTH, HEIGHT, foilSweep)
    paintHighRankBack(ctx, width, rank, tiltX, tiltY, time, true)
    ctx.restore()
  }
  ctx.restore()
}
