import { runPrintSteps, analysisCanvas } from './resourceBudget.js'

// Build the foil ink from the registered figure once. The same RGBA pixels are
// uploaded to WebGL and printed by Canvas; turning a card only changes their visibility.
const clamp = x => Math.min(1, Math.max(0, x))
const luma = (r, g, b) => 0.213 * r + 0.715 * g + 0.072 * b

// Identify the contiguous cheek / nose print before engraving. The bounds adapt to
// each portrait's framing. Chrominance rejects chestnut hair; position excludes the bodice.
export function registerUrFeatures(source) {
  const tile=analysisCanvas(), w=160, h=224
  tile.width=w;tile.height=h
  const ctx=tile.getContext('2d',{willReadFrequently:true})
  ctx.drawImage(source,0,0,w,h)
  const pixels=ctx.getImageData(0,0,w,h).data
  const mask=new Uint8Array(w*h), queue=new Int32Array(w*h)
  let best=null
  for (const floor of [184,102]) {
    for(let i=0;i<mask.length;i++) {
      const k=i*4, r=pixels[k], g=pixels[k+1], b=pixels[k+2]
      const red=r-g, yellow=g-b
      mask[i]=pixels[k+3]>180 && r>floor && red>9 && red<90 && r-b>16 && yellow<.70*red+1 && yellow>-5
    }
    for(let first=0;first<mask.length;first++) {
      if (!mask[first]) continue
      let left=w, right=0, top=h, bottom=0, count=1, sumX=0, sumY=0
      queue[0]=first; mask[first]=0
      const visit=i=>{if(mask[i]) {mask[i]=0;queue[count++]=i}}
      for(let j=0;j<count;j++) {
        const i=queue[j], x=i%w, y=Math.floor(i/w)
        sumX+=x;sumY+=y
        left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y)
        if(x>0) visit(i-1)
        if(x+1<w) visit(i+1)
        if(y>0) visit(i-w)
        if(y+1<h) visit(i+w)
      }
      const x=sumX/count/w, y=sumY/count/h
      if(count<60 || x<.15 || x>.85 || y<.10 || y>.57 || bottom-top>h*.40) continue
      const score=Math.sqrt(count)*Math.exp(-((x-.48)**2/.13+(y-.32)**2/.12))
      if(best && score<=best.score) continue
      const rx=Math.max(.057,Math.min(.205,(right-left+10)/(2*w)))
      const ry=Math.max(.044,Math.min(.12,(bottom-top+10)/(2*h)))
      best={x:(left+right)*.5/w,y:(top+.40*(bottom-top))/h,rx,ry,score}
    }
    if(best) break
  }
  return best || { x:.50,y:.31,rx:.082,ry:.057 }
}

export function engraveUrSubject(mask, subject) {
  const steps = engraveUrSubjectSteps(mask, subject)
  let step
  do { step = steps.next() } while (!step.done)
  return step.value
}

export function engraveUrSubjectAsync(mask, subject, live) {
  return runPrintSteps(engraveUrSubjectSteps(mask, subject), live)
}

function* engraveUrSubjectSteps(mask, subject) {
  const w = mask.width, h = mask.height
  const c = mask.getContext('2d', { willReadFrequently: true })
  c.clearRect(0, 0, w, h)
  c.drawImage(subject, 0, 0, w, h)
  const image = c.getImageData(0, 0, w, h), pixels = image.data

  yield
  const face = registerUrFeatures(subject)
  yield

  // A soft relief field bends the tool paths around masses of hair and fabric.
  // The full-resolution original is never blurred or replaced by this mask.
  const relief = analysisCanvas()
  relief.width = Math.min(32, w)
  relief.height = Math.round(relief.width * h / w)
  relief.getContext('2d').drawImage(mask, 0, 0, relief.width, relief.height)
  c.clearRect(0, 0, w, h)
  c.drawImage(relief, 0, 0, w, h)
  const soft = c.getImageData(0, 0, w, h).data
  const phase = new Float32Array(w * h)
  for (let y = 0; y < h; y++) {
    if (y % 8 === 0) yield
    for (let x = 0; x < w; x++) {
      const i = y * w + x, p = 4 * i, u = x / w, v = y / h
      const reliefTone = luma(soft[p], soft[p + 1], soft[p + 2]) / 255
      phase[i] = 1.30 * Math.sin(5.7 * u + 1.35 * Math.sin(4.6 * v))
               + 0.97 * Math.cos(5.2 * v - 2.0 * u) + 0.49 * reliefTone
    }
  }

  const step = 0.064 // four tool paths per ribbon with clear unprinted gaps between ribbons
  for (let y = 0; y < h; y++) {
    if (y % 8 === 0) yield
    for (let x = 0; x < w; x++) {
      const i = y * w + x, p = i * 4
      const alpha = pixels[p + 3]
      if (alpha === 0) continue
      const r = pixels[p], g = pixels[p + 1], b = pixels[p + 2], tone = luma(r, g, b)
      const u = x / w, v = y / h
      const groove = phase[i]
      const bundle = groove - Math.floor(groove) - 0.5
      const line = Math.round(bundle / step + 1.5)
      pixels[p + 3] = 0
      if (line < 0 || line > 3) continue
      const dx = phase[y * w + Math.min(w - 1, x + 1)] - phase[y * w + Math.max(0, x - 1)]
      const dy = phase[Math.min(h - 1, y + 1) * w + x] - phase[Math.max(0, y - 1) * w + x]
      const slope = Math.max(0.0034, 0.5 * Math.hypot(dx, dy * h / w))
      const offset = (bundle - (line - 1.5) * step) / slope
      const size = w / 640
      const crest = clamp(1.08 - Math.abs(offset - 0.52 * size) / (1.05 * size + 0.42))
      const recess = clamp(1.04 - Math.abs(offset + 0.89 * size) / (0.87 * size + 0.42))
      const coverage = Math.max(crest, recess)
      if (!coverage) continue
      // Lift the graver briefly on each arc: the cut is a short group of silk-like
      // contours on a lock or cuff instead of a pattern covering the whole face.
      const taper = clamp((0.40 + 0.48 * Math.sin(12.1 * u - 8.4 * v + 0.8 * Math.sin(6.2 * v)
        + Math.floor(groove) * 1.27) - 0.08 * Math.abs(line - 1.5)) * 2.1)
      const distance = Math.hypot((u-face.x)/face.rx,(v-face.y)/face.ry)
      const strength = taper * (.15+.85*clamp((distance-.62)/.52))
      if (strength < 0.018) continue

      // Opposite shoulders of one engraved line. The crest and cut have paired
      // value changes; foil hue is added around the original luminance.
      const signedLight = (crest * (15 + 0.17 * Math.min(tone, 255 - tone))
        - recess * (13 + 0.20 * tone)) / coverage
      const hue = 0.5 + 0.5 * Math.sin(5.4 * u + 3.5 * v + 0.48 * line)
      const red = -40 + 80 * hue, blue = 48 - 18 * hue
      const green = -(0.213 * red + 0.072 * blue) / 0.715
      const chroma = 0.38 + 0.53 * crest / coverage
      pixels[p]     = r + signedLight + chroma * red
      pixels[p + 1] = g + signedLight + chroma * green
      pixels[p + 2] = b + signedLight + chroma * blue
      pixels[p + 3] = alpha * strength * coverage
    }
  }
  c.putImageData(image, 0, 0)
  return face
}
