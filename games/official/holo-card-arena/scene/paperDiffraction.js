import { opalInk } from './opalPearl.js'

const tau = Math.PI * 2
const width = 640, height = 896
const slopeX = .71 / width, slopeY = -.71 / height
function bandCenter(tilt,lift,time) {
  return -.76*tilt + .43*lift + .085*Math.sin(time*.57)
}

export function paperSpectrum(c, tilt, lift, time, spread, offset=-.037, strength=.95, core=spread*.24) {
  const center = bandCenter(tilt,lift,time)+offset, norm = slopeX*slopeX+slopeY*slopeY
  const a = (center-spread)/norm, b = (center+spread)/norm
  const band = c.createLinearGradient(a*slopeX,a*slopeY,b*slopeX,b*slopeY)
  for (let i=0;i<=16;i++) {
    const x=i/16, d=Math.abs(2*x-1)*spread, f=Math.min(1,Math.max(0,(d-core)/(spread-core)))
    band.addColorStop(x,opalInk(x*.66-tilt*1.21+lift*.78+.12*Math.sin(time*.57)+offset,strength*(1-f*f*(3-2*f))))
  }
  return band
}
export function paperPlatinumSpectrum(c, tilt, lift, time, spread, offset=-.037, strength=.45, core=spread*.24) {
  const center = bandCenter(tilt,lift,time)+offset, norm = slopeX*slopeX+slopeY*slopeY
  const a = (center-spread)/norm, b = (center+spread)/norm
  const band = c.createLinearGradient(a*slopeX,a*slopeY,b*slopeX,b*slopeY)
  for (let i=0;i<=16;i++) {
    const x=i/16, d=Math.abs(2*x-1)*spread, f=Math.min(1,Math.max(0,(d-core)/(spread-core)))
    const tone = i % 2 === 0 ? [182, 200, 226] : [224, 228, 236]
    band.addColorStop(x, `rgba(${tone.join(',')},${strength*(1-f*f*(3-2*f))})`)
  }
  return band
}
let rulings, dustTile
export function brushFoil(c, ink='rgba(72,75,89,.045)') {
  if (!rulings) {
    rulings=new Path2D()
    for (let x=-height;x<width;x+=3.6) { rulings.moveTo(x,0);rulings.lineTo(x+height,height) }
  }
  c.strokeStyle=ink;c.lineWidth=.65;c.stroke(rulings)
}
export function frameDust(c,time) {
  if (!dustTile) {
    dustTile=document.createElement('canvas')
    dustTile.width=dustTile.height=96
    const ink=dustTile.getContext('2d')
    for (let i=0;i<105;i++) {
      ink.fillStyle=i%3 ? '#ffffffb0' : '#f7e8c6a8'
      ink.beginPath();ink.arc(hash(i,7)*96,hash(i,12)*96,.38+.65*hash(i,22),0,tau);ink.fill()
    }
  }
  c.save();c.globalAlpha*=.64+.16*Math.sin(time*.67)
  c.fillStyle=c.createPattern(dustTile,'repeat');c.fillRect(0,0,width,height);c.restore()
}

function hash(x, y) {
  const v = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453
  return v - Math.floor(v)
}
const cells = []
for (const [cols, rows, salt] of [[14,20,3],[24,33,17]]) {
  for (let j = 0; j < rows; j++) for (let i = -1; i < cols; i++) {
    if (hash(i + salt, j + 2) < 0.48) continue
    cells.push({ x: (i + (j%2)*0.43 + 0.19)*width/cols, y: (j+0.16)*height/rows,
      w: (0.28+0.22*hash(i+salt,j+21))*width/cols, h: (0.28+0.21*hash(i,j+salt))*height/rows,
      phase: hash(i+salt,j), threshold: 0.61+0.20*hash(j+salt,i), strength: cols===14 ? 0.45 : 0.32 })
  }
}
const stars = []
for (let j = 0; j < 13; j++) for (let i = 0; i < 9; i++) {
  if (hash(i+5,j) < 0.42) continue
  stars.push({ x: (i+0.18+0.59*hash(i,j+2))*width/9, y: (j+0.22+0.55*hash(i,j+3))*height/13,
    nx: (hash(i+3,j)-0.5)*1.1, ny: (hash(i+9,j)-0.5)*1.1, size: 4.5+5*hash(i+1,j+1) })
}
const starFoilColors = ['#5ff5ff', '#ff77cf', '#ffe873', '#c18bff']
export function paperStars(c, tilt, lift, time, strength, isFoil = false) {
  for (const [idx, s] of stars.entries()) {
    const dx = s.nx + tilt * 0.57 + 0.09 - 0.06*Math.sin(time*0.53)
    const dy = s.ny - lift * 0.57 - 0.15
    const gain = (.29+.71*Math.exp(-11*(dx*dx+dy*dy)))*strength*(.57+.43*Math.sin(time*.94+s.nx*16))
    if (gain < 0.14) continue
    const r = s.size * Math.sqrt(gain) * (isFoil ? 1.18 : 1)
    c.save()
    if (isFoil) {
      c.globalAlpha *= Math.min(1, gain)
      c.fillStyle = starFoilColors[idx % starFoilColors.length]
    } else {
      c.fillStyle = 'rgba(255,250,255,' + Math.min(1, gain) + ')'
    }
    c.beginPath()
    c.moveTo(s.x,s.y-r); c.quadraticCurveTo(s.x,s.y,s.x+r*0.76,s.y)
    c.quadraticCurveTo(s.x,s.y,s.x,s.y+r); c.quadraticCurveTo(s.x,s.y,s.x-r*0.76,s.y)
    c.quadraticCurveTo(s.x,s.y,s.x,s.y-r); c.fill()
    c.restore()
  }
}
export function paperPlatinumMosaic(c, tilt, lift, time) {
  const view = -1.18*tilt - 0.84*lift + 0.10*Math.sin(time*0.5)
  for (const cell of cells) {
    const a = 0.5+0.5*Math.cos(tau*(cell.phase-view))
    const cutoff = cell.threshold - .10
    if (a <= cutoff) continue
    const d = Math.abs(slopeX*cell.x+slopeY*cell.y-bandCenter(tilt,lift,time))
    const gate = d >= .52 ? 0.35 : 0.35 + 0.65 * (1 - d/.52)
    const strength = Math.min(1,(a-cutoff)/(.90-cutoff))*cell.strength*gate*.70
    const warm = cell.phase > .5
    c.fillStyle = warm ? `rgba(224,228,236,${strength})` : `rgba(174,194,224,${strength})`
    c.fillRect(cell.x,cell.y,cell.w,cell.h)
  }
}

export function paperStardust(c, time, tilt, isFoil = false) {
  for (let i=0;i<225;i++) {
    const phase=hash(i,71), x=hash(i,12)*width+3*Math.sin(time*.37+phase*tau)+tilt*9
    const y=height*(1-((hash(i,61)+time*(.002+.004*phase))%1))
    const glow=.20+.48*(.5+.5*Math.cos(time*.87+phase*tau))**2
    c.fillStyle = isFoil
      ? starFoilColors[i % starFoilColors.length] + Math.round(Math.min(1, glow * 1.35) * 255).toString(16).padStart(2, '0')
      : 'rgba(223,235,249,'+glow+')'
    c.beginPath(); c.arc(x,y,(isFoil?.9:0.7)+1.1*phase,0,tau); c.fill()
  }
}

const figureGrains=[]
for (let y=0;y<58;y++) for (let x=0;x<42;x++) {
  if (hash(x+7,y)<.78) continue
  const pick=hash(x,y+33)
  figureGrains.push({x:(x+.23+.54*hash(x+51,y))/42, y:(y+.23+.54*hash(x,y+82))/58,
    pick, color:['#88edff','#ff95ce','#ffdc96','#f5faff'][Math.floor(pick*4)]})
}
export function paperCharacterGlints(c,w,h,face,tilt,lift,time) {
  for(const grain of figureGrains) {
    const distance=Math.hypot((grain.x-face.x)/face.rx,(grain.y-face.y)/face.ry)
    const guard=.15+.85*Math.min(1,Math.max(0,(distance-.62)/.52))
    const beat=.5+.5*Math.cos(grain.pick*tau-tilt*14+lift*10+time*2.2)
    c.globalAlpha=guard*(.14+.86*beat**3)
    const radius=w*(.074+.052*grain.pick)/42
    c.fillStyle=grain.color
    c.beginPath();c.arc(grain.x*w,grain.y*h,radius,0,tau);c.fill()
  }
}
