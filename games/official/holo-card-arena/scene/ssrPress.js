// Compact registration plate for paintings that already contain their subject.
// R estimates foreground continuity across ink edges; G protects the face and nearby skin.
// The visible RGB always comes from the original high-resolution plates.
const GUIDE_WIDTH = 160, GUIDE_HEIGHT = 224
const clamp = x => Math.min(1, Math.max(0, x))

export function createSsrGuide() {
  const canvas = document.createElement('canvas')
  canvas.width = GUIDE_WIDTH
  canvas.height = GUIDE_HEIGHT
  return canvas
}

export function registerSsrInk(guide, source, separate) {
  const steps = registerSsrInkSteps(guide, source, separate)
  let step
  do { step = steps.next() } while (!step.done)
  return step.value
}

export async function registerSsrInkAsync(guide, source, separate, live) {
  const steps = registerSsrInkSteps(guide, source, separate)
  while (live()) {
    const step = steps.next()
    if (step.done) return step.value
    // Let canvas copies finish and input/animation run between CPU passes.
    await new Promise(resolve => setTimeout(resolve, 16))
  }
  steps.return()
  return null
}

function* registerSsrInkSteps(guide, source, separate) {
  const w = guide.width, h = guide.height
  const ctx = guide.getContext('2d', { willReadFrequently: true })
  ctx.clearRect(0, 0, w, h)
  ctx.drawImage(source, 0, 0, w, h)
  yield
  const image = ctx.getImageData(0, 0, w, h), pixels = image.data
  yield
  const total = w * h
  const skin = new Float32Array(total), integral = new Float32Array((w + 1) * (h + 1))
  for (let y = 0; y < h; y++) {
    let sum = 0
    for (let x = 0; x < w; x++) {
      const i = y*w+x, k = i*4
      const r = pixels[k], g = pixels[k+1], b = pixels[k+2]
      skin[i] = clamp((r-g-2)/16)*clamp((r-b+1)/16)*clamp((g-b+29)/26)*clamp((r-65)/70)
              * clamp((115-r+g)/45)*pixels[k+3]/255
      sum += skin[i]
      integral[(y+1)*(w+1)+x+1] = integral[y*(w+1)+x+1]+sum
    }
  }
  yield
  // Select the densest skin patch in the upper portrait, with a soft central prior.
  let faceX = .50, faceY = .245, highest = .13
  const rx = 8, ry = 7, stride = w+1
  for (let y = 15; y < h*.59; y+=2) for (let x = 18; x < w-18; x+=2) {
    const upper = (y-ry)*stride, lower = (y+ry)*stride
    const coverage = (integral[lower+x+rx]-integral[upper+x+rx]-integral[lower+x-rx]+integral[upper+x-rx])/(4*rx*ry)
    const score = coverage * (.44 + .56*Math.exp(-((x/w-.5)**2/.10+(y/h-.23)**2/.065)))
    if (score > highest) { highest=score; faceX=x/w; faceY=y/h }
  }
  yield

  const near = new Float32Array(total), far = new Float32Array(total)
  const ex = new Float32Array(total), ey = new Float32Array(total)
  const face = new Float32Array(total)
  function crossing(a,b) {
    const d = Math.max(Math.abs(pixels[a]-pixels[b]), Math.abs(pixels[a+1]-pixels[b+1]), Math.abs(pixels[a+2]-pixels[b+2]))/255
    return 1 + 31*d
  }
  for (let y=0; y<h; y++) for (let x=0; x<w; x++) {
    const i=y*w+x, dx=x/w-faceX, dy=y/h-faceY
    const ellipse=Math.hypot(dx/.146, (dy+.012)/.108)
    face[i]=clamp((1.37-ellipse)*3.4)
    if (separate) continue
    // Keep the seeds well inside/outside the silhouette. Propagate over similar inks.
    const width = dy < -.06 ? .15 : .22+.07*Math.sin(Math.PI*clamp(dy/.72))
    const distance = Math.hypot(dx/width, (dy-.15)/.57)
    near[i] = (ellipse<.63 || (dy>0 && dy<.62 && Math.abs(dx)<.046)) ? 0 : 1e4
    far[i] = distance>1.7 || x<3 || x>=w-3 || y>=h-2 ? 0 : 1e4
    if (x) ex[i]=crossing(i*4,(i-1)*4)
    if (y) ey[i]=crossing(i*4,(i-w)*4)
  }
  yield
  if (!separate) {
    for (const field of [near,far]) for (let pass=0;pass<3;pass++) {
      for (let i=0;i<total;i++) {
        if(i%w) field[i]=Math.min(field[i],field[i-1]+ex[i])
        if(i>=w) field[i]=Math.min(field[i],field[i-w]+ey[i])
      }
      for (let i=total-1;i>=0;i--) {
        if(i%w<w-1) field[i]=Math.min(field[i],field[i+1]+ex[i+1])
        if(i<total-w) field[i]=Math.min(field[i],field[i+w]+ey[i+w])
      }
      yield
    }
  }
  for (let i=0;i<total;i++) {
    const k=i*4
    pixels[k] = separate ? pixels[k+3] : 255*clamp(.5+(far[i]-near[i])/37)
    pixels[k+1] = 255*Math.max(face[i],clamp(skin[i]*1.65))
    pixels[k+2]=0
    pixels[k+3]=255
  }
  ctx.putImageData(image,0,0)
  return { x:faceX, y:faceY }
}

// The software print uses the same chamfer and gilded fittings as the GPU.
function cutPath(x,y,w,h,cut) {
  const path=new Path2D()
  path.moveTo(x+cut,y); path.lineTo(x+w-cut,y); path.lineTo(x+w,y+cut)
  path.lineTo(x+w,y+h-cut); path.lineTo(x+w-cut,y+h); path.lineTo(x+cut,y+h)
  path.lineTo(x,y+h-cut); path.lineTo(x,y+cut); path.closePath()
  return path
}
let inner, frame
function prepareFrame() {
  if (frame) return
  inner = cutPath(24,24,592,848,23)
  frame = cutPath(0,0,640,896,11)
  frame.addPath(inner)
}
export function drawSsrFrame(c,tilt,lift,time,isFoil=false) {
  prepareFrame()
  c.save()
  const shift=54*Math.sin(time*.37)+tilt*102+lift*63
  const metal=c.createLinearGradient(0,shift-60,570,870+shift)
  for(const [at,ink] of [[0,'#673792'],[.15,'#edc879'],[.26,'#705380'],[.45,'#442263'],[.58,'#ffdf91'],[.74,'#9862b7'],[.90,'#d5ae68'],[1,'#44234f']]) metal.addColorStop(at,ink)
  c.fillStyle=metal; c.fill(frame,'evenodd')
  c.save(); c.clip(frame,'evenodd')
  if (isFoil) {
    const prism=c.createLinearGradient(0,shift-40,640,896+shift)
    for(const [at,ink] of [[0,'#46ecff52'],[.22,'#a473ff54'],[.46,'#ff6bc458'],[.7,'#ffe56d56'],[1,'#46ecff52']]) prism.addColorStop(at,ink)
    c.fillStyle=prism; c.fillRect(0,0,640,896)
    const shards=['#54f4ff4c','#ff77cf4c','#ffe9704c','#b788ff4c']
    for(let i=0;i<32;i++) {
      const x=(i*137)%640, y=(i*211)%896, s=36+(i%4)*16
      c.fillStyle=shards[(i+Math.round(tilt*5))&3]
      c.beginPath(); c.moveTo(x,y-s); c.lineTo(x+s*.9,y); c.lineTo(x,y+s); c.lineTo(x-s*.9,y); c.closePath(); c.fill()
    }
  }
  c.strokeStyle=isFoil ? '#ffffff9e' : '#ffdf9f77';c.lineWidth=1
  for(let i=-896;i<640;i+=13) {c.beginPath();c.moveTo(i,0);c.lineTo(i+896,896);c.stroke()}
  c.restore()
  c.strokeStyle=isFoil ? '#a8f6ff' : '#f8d484';c.lineWidth=2.2;c.stroke(inner)
  c.strokeStyle='#351b47';c.lineWidth=2.6;c.stroke(cutPath(19,19,602,858,25))
  c.strokeStyle=isFoil ? '#ff9de0' : '#ffdf9c';c.lineWidth=1.3;c.stroke(cutPath(4,4,632,888,16))
  c.restore()
}
export function drawSsrFittings(c,time,tilt) {
  const x=524,y=27,w=88,h=46,cut=13
  const glint=c.createLinearGradient(x-14,y,x+94,y+36)
  const phase=.50+.20*Math.sin(time*.55+tilt*4)
  glint.addColorStop(0,'#9366b4');glint.addColorStop(phase,'#ffdf92');glint.addColorStop(1,'#bf8f58')
  c.save(); c.fillStyle=glint;c.beginPath()
  c.moveTo(x+cut,y);c.lineTo(x+w,y);c.lineTo(x+w-cut,y+h);c.lineTo(x,y+h);c.closePath();c.fill()
  c.fillStyle=glint;c.fillRect(34,724,182,1.5);c.restore()
}
export function drawSsrAtmosphere(c,time,tilt,lift,guide,isFoil=false) {
  prepareFrame()
  c.save()
  c.clip(inner)
  // Reserve the registered face even for legacy single-sheet paintings.
  if (guide) {
    const face=new Path2D()
    face.rect(0,0,640,896)
    face.moveTo(guide.x*640+99,guide.y*896)
    face.ellipse(guide.x*640,guide.y*896,99,112,0,0,2*Math.PI)
    c.clip(face,'evenodd')
  }
  c.globalCompositeOperation='screen'
  for(let i=0;i<3;i++){
    const x=90+i*207+32*Math.sin(time*.38+i)+tilt*16
    const ray=c.createLinearGradient(x,0,x+114,65)
    if (isFoil) {
      const tint=i===0 ? '#4beeff1e' : i===1 ? '#ff70cc1e' : '#ffe6681e'
      ray.addColorStop(0,'#ffffff00');ray.addColorStop(.49,tint);ray.addColorStop(1,'#ffffff00')
    } else {
      ray.addColorStop(0,'#ffe08a00');ray.addColorStop(.49,i===1?'#bf86ff26':'#ffe08a2c');ray.addColorStop(1,'#ffe08a00')
    }
    c.fillStyle=ray;c.beginPath();c.moveTo(x,0);c.lineTo(x+104,0);c.lineTo(x-125,685);c.lineTo(x-325,685);c.fill()
  }
  const motes=isFoil ? ['#5ef5ff6e','#ff7bd06e','#ffe8706e','#b788ff58'] : ['#ffe39dad','#b967ff48']
  for(let i=0;i<22;i++){
    const x=((i*97+55*Math.sin(i))%600)+12+tilt*(i%3?18:38)
    const y=856-((i*193+time*(8+i%9)+lift*18)%844)
    c.fillStyle=isFoil ? motes[i%motes.length] : (i%3?motes[0]:motes[1])
    c.beginPath();c.ellipse(x,y,i%3?2.8:6,i%3?1.3:6,time*.35+i,0,2*Math.PI);c.fill()
  }
  c.restore()
}
