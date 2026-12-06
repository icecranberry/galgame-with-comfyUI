import { brushFoil, paperCharacterGlints, paperPlatinumMosaic, paperPlatinumSpectrum, paperStardust, paperStars } from './paperDiffraction.js'
import { UR_SCENE_CROP, UR_SCENE_TRAVEL } from './urRegistration.js'

import { engraveUrSubject } from './urSubjectEtching.js'

// All three foil plates are registered to the 640 × 896 card print.
const width = 640, height = 896

export function drawUrSceneReflection(c, tilt, lift, time, hasSubject, face) {
  const scale = 1 / UR_SCENE_CROP
  c.save()
  c.translate(width * ((1 - scale) / 2 - tilt * UR_SCENE_TRAVEL * scale),
    height * ((1 - scale) / 2 - lift * UR_SCENE_TRAVEL * scale))
  c.scale(scale, scale)
  if (!hasSubject && face) {
    // A fused painting carries its print and its feature reserve in scene UVs.
    c.save()
    c.beginPath();c.ellipse(face.x*width,(face.y+.18)*height,width*.24,height*.46,0,0,Math.PI*2);c.clip()
    paperCharacterGlints(c,width,height,face,tilt,lift,time)
    c.restore()
    const margins = new Path2D()
    margins.rect(0,0,width,height)
    margins.moveTo((face.x+face.rx)*width,face.y*height)
    margins.ellipse(face.x*width,face.y*height,face.rx*width,face.ry*height,0,0,Math.PI*2)
    c.clip(margins,'evenodd')
  }
  c.globalCompositeOperation='screen'
  const wash=c.createLinearGradient(0,0,width,height*.73)
  wash.addColorStop(0,'rgba(176,196,226,.12)')
  wash.addColorStop(.5,'rgba(222,226,236,.16)')
  wash.addColorStop(1,'rgba(172,190,220,.12)')
  c.fillStyle=wash;c.fillRect(0,0,width,height)
  paperPlatinumMosaic(c, tilt, lift, time)
  c.globalAlpha *= .19
  brushFoil(c,paperPlatinumSpectrum(c,tilt,lift,time,.26))
  c.restore()
}

export function createUrEmbossing(plate, mask, forPaper) {
  const face = engraveUrSubject(mask, plate)
  if (!forPaper) return { face }
  const silhouette = document.createElement('canvas')
  silhouette.width = mask.width
  silhouette.height = mask.height
  silhouette.getContext('2d').drawImage(plate, 0, 0, mask.width, mask.height)
  const reflection = document.createElement('canvas')
  reflection.width = mask.width
  reflection.height = mask.height
  const starMask = document.createElement('canvas')
  starMask.width = 160; starMask.height = 224
  const ink = starMask.getContext('2d', {willReadFrequently:true})
  ink.drawImage(plate,0,0,160,224)
  const pixels = ink.getImageData(0,0,160,224), src = pixels.data
  const coverage = new Uint8ClampedArray(160*224)
  for (let i=0;i<coverage.length;i++) coverage[i]=src[i*4+3]
  const alpha=(x,y)=>coverage[Math.min(223,Math.max(0,y))*160+Math.min(159,Math.max(0,x))]
  for (let y=0;y<224;y++) for (let x=0;x<160;x++) {
    const i=(y*160+x)*4, a=alpha(x,y)
    const outside=Math.max(alpha(x-6,y-6),alpha(x+6,y-6),alpha(x-6,y+6),alpha(x+6,y+6))
    const inside=Math.min(alpha(x-3,y),alpha(x+3,y),alpha(x,y-3),alpha(x,y+3))
    const distance=Math.hypot((x/160-face.x)/face.rx,(y/224-face.y)/face.ry)
    const reserve=.15+.85*Math.min(1,Math.max(0,(distance-.62)/.52))
    src[i+3]=Math.max(outside*(1-a/255),Math.max(0,a-inside))*reserve
  }
  ink.putImageData(pixels,0,0)
  return { face, mask, silhouette, reflection, starMask, ctx: reflection.getContext('2d') }
}

function silhouetteLight(c, embossing, dx, dy, ink) {
  const { silhouette, reflection, ctx } = embossing
  const w = silhouette.width, h = silhouette.height
  ctx.globalCompositeOperation = 'copy'
  ctx.drawImage(silhouette, dx * 0.35, dy * 0.35)
  ctx.globalCompositeOperation = 'destination-out'
  ctx.drawImage(silhouette, -dx * 0.65, -dy * 0.65)
  ctx.globalCompositeOperation = 'source-in'
  ctx.fillStyle = ink
  ctx.fillRect(0, 0, w, h)
  c.drawImage(reflection, 0, 0, width, height)
}

export function drawUrEmbossing(c, embossing, tilt, lift, time, isFoil = false) {
  const { mask, reflection, ctx } = embossing
  const w = mask.width, h = mask.height
  // Project the softbox onto the fixed engraved print. Only deposited ink can
  // contribute colour; the rest of the original standing stays untouched.
  const lamp = 0.84 + 0.64 * tilt + 0.34 * lift + 0.23 * Math.sin(time * 0.45)
  const dx = 1.10 / w, dy = 0.62 / h, len2 = dx * dx + dy * dy
  const start = (lamp - 0.49) / len2, end = (lamp + 0.49) / len2
  const gate = ctx.createLinearGradient(start * dx, start * dy, end * dx, end * dy)
  gate.addColorStop(0, 'rgba(0,0,0,.15)')
  gate.addColorStop(0.36 / 0.98, '#000')
  gate.addColorStop(0.62 / 0.98, '#000')
  gate.addColorStop(1, 'rgba(0,0,0,.15)')
  ctx.globalCompositeOperation = 'copy'
  ctx.drawImage(mask, 0, 0)
  ctx.globalCompositeOperation = 'destination-in'
  ctx.fillStyle = gate
  ctx.fillRect(0, 0, w, h)
  c.save()
  c.globalAlpha *= .36
  c.drawImage(reflection, 0, 0, width, height)
  c.restore()

  const angle = -1.97 - time * 0.33 + tilt * 2.6 + lift * 1.7
  const radius = Math.max(1.0, w * 0.0033)
  const x = Math.cos(angle) * radius, y = Math.sin(angle) * radius
  silhouetteLight(c, embossing, x, y, isFoil ? '#5df5ff9e' : '#e5edf67a')
  silhouetteLight(c, embossing, -x, -y, isFoil ? '#ff79d380' : '#eadcdb4f')
  ctx.clearRect(0,0,w,h)
  ctx.save()
  ctx.globalCompositeOperation='source-over'
  paperCharacterGlints(ctx,w,h,embossing.face,tilt,lift,time)
  ctx.restore()
  ctx.globalCompositeOperation='destination-in'
  ctx.drawImage(embossing.silhouette,0,0)
  c.drawImage(reflection,0,0,width,height)
  ctx.clearRect(0,0,w,h)
  ctx.save()
  ctx.globalCompositeOperation='source-over'
  ctx.scale(w/width,h/height)
  paperStardust(ctx,time,tilt,isFoil)
  paperStars(ctx,tilt,lift,time,isFoil ? 1.50 : 1.05,isFoil)
  ctx.restore()
  ctx.globalCompositeOperation='destination-in'
  ctx.drawImage(embossing.starMask,0,0,w,h)
  c.drawImage(reflection,0,0,width,height)
}
