import { opalInk } from './opalPearl.js'

// All tooling uses the original 640 × 896 die. The print and material passes
// share every cut, including the cross-sections of the rails and signal lines.
const W = 640, H = 896
const finishes = {
  mirror: [.18, '#c9d1dd'], groove: [.38, '#4e586b'], rail: [.34, '#b6c1d0'],
  satin: [.48, '#c1cad7'], pearl: [.92, '#dae1ec'], facet: [.24, '#e3e8f1'],
  trace: [.055, '#eef3fb'], recess: [.52, '#79869a'], etch: [.64, '#66758b'],
}

function contour(inset, cut) {
  const a = inset, b = inset + cut
  return new Path2D(`M${b} ${a}H${W-b}L${W-a} ${b}V${H-b}L${W-b} ${H-a}H${b}L${a} ${H-b}V${b}Z`)
}

const shoulder = 'M19 37L37 19H104L116 31L99 48H81L48 81V99L31 116L19 104Z'
const cap = 'M23 38L38 23H102L109 30L95 44H79L44 79V96L30 109L23 102Z'
const wing = 'M38 129L129 38H202L169 71H143L71 143V228L38 261Z'
const upperPlate = 'M174 75L207 42H307V68L278 97H202Z'
const sidePlate = 'M38 278L75 241V163L108 130H141L96 175V268L58 306V365L38 385Z'

function buses() {
  return [0, 1, 2].map(i => {
    const d = i * 8
    return new Path2D(`M${50+d} ${75-d}L${104+d} ${129-d}V${167-d}L${154+d} ${217-d}H${185+d}L${218+d} ${250-d}V${300-d}`)
  })
}

function quadrant(ctx, sx, sy) {
  ctx.translate(sx < 0 ? W : 0, sy < 0 ? H : 0)
  ctx.scale(sx, sy)
}

function circle(x, y, r) {
  const p = new Path2D()
  p.arc(x, y, r, 0, Math.PI * 2)
  return p
}

let paths
function toolingPaths() {
  if (paths) return paths
  const clasps = new Path2D(shoulder)
  const exposed = new Path2D('M0 0H640V896H0Z M320 95L548 417L320 785L92 417Z')
  for (const sx of [1,-1]) for (const sy of [1,-1]) {
    exposed.addPath(clasps, new DOMMatrix([sx,0,0,sy,sx<0?W:0,sy<0?H:0]))
  }
  paths = {
    clasps, cap: new Path2D(cap), exposed, lip: contour(8,14), rail: contour(29,31), traces: buses(),
    plates: [[new Path2D(wing),45], [new Path2D(upperPlate),0], [new Path2D(sidePlate),-45]],
  }
  return paths
}

export function drawUrMachining(ctx, material = false) {
  ctx.save()
  ctx.lineJoin = 'round'
  const paint = (name, height, degrees = 0) => {
    const [roughness, ink] = finishes[name]
    // R is tool height, G is the axial brushing direction over 180°, B is roughness.
    const brush = degrees === 'contour' ? 255 : Math.round(((degrees+180)%180)*254/180)
    return material ? `rgb(${Math.round(height*255)},${brush},${Math.round(roughness*255)})` : ink
  }
  function fill(path, name, height, angle) {
    ctx.fillStyle = paint(name, height, angle)
    ctx.fill(path)
  }
  function stroke(path, width, name, height, angle) {
    ctx.strokeStyle = paint(name, height, angle)
    ctx.lineWidth = width
    ctx.stroke(path)
  }
  const die = toolingPaths()
  const body = new Path2D()
  body.rect(0, 0, W, H)
  fill(body, 'mirror', .37, 'contour')
  // Broad polished lip, undercut shadow line, then the raised inner track.
  for (const [inset, cut, finish, height] of [
    [2,14,'facet',.52], [4,14,'mirror',.68], [7,14,'mirror',.78], [12,14,'facet',.73],
    [14,15,'recess',.43], [15.5,16,'groove',.17], [20.5,18,'recess',.31],
    [22.5,22,'facet',.58], [25,27,'rail',.65], [33,35,'mirror',.59],
    [35,36,'groove',.25], [37,37,'pearl',.42],
  ]) fill(contour(inset, cut), finish, height, 'contour')

  stroke(die.rail, 4.2, 'recess', .32, 'contour')
  stroke(die.rail, 2.3, 'trace', .61, 'contour')
  for (const sx of [1,-1]) for (const sy of [1,-1]) {
    ctx.save()
    quadrant(ctx,sx,sy)
    const diagonal = sx*sy*45
    for (const [panel, degrees] of die.plates) {
      const angle = degrees*sx*sy
      stroke(panel, 3.4, 'recess', .28, angle)
      stroke(panel, 1.9, 'facet', .52, angle)
      fill(panel, 'satin', .47, angle)
    }
    // Scribed joins in the porcelain disappear beneath the crystal setting.
    const seam = new Path2D('M39 388L62 365V326L109 279V192L145 156H185L239 102H282L303 81')
    stroke(seam, 1.8, 'recess', .30, diagonal)
    stroke(seam, .65, 'facet', .41, diagonal)

    for (const [i, path] of die.traces.entries()) {
      const w = i === 0 ? 6.1 : 4.5
      stroke(path,w,'recess',.24,diagonal)
      stroke(path,w-1.65,'mirror',.53,diagonal)
      stroke(path,w-2.65,'trace',.68,diagonal)
      const d = i*8, end = circle(218+d,300-d,3.5-i*.45)
      fill(end,'recess',.30)
      stroke(end,1.6,'trace',.62,diagonal)
    }
    const teeth = new Path2D()
    for (let i = 0; i < 23; i++) {
      const y = 138 + i*9, len = i%5===0 ? 6 : 3
      teeth.moveTo(25,y); teeth.lineTo(25+len,y)
    }
    for (let i = 0; i < 17; i++) {
      const x = 140+i*8
      teeth.moveTo(x,25); teeth.lineTo(x, i%4===0 ? 31 : 28)
    }
    stroke(teeth,1.2,'etch',.39)
    // A raised clasp bridges the groove. Its outside bevel, inner bevel and
    // countersunk fittings have distinct elevations.
    stroke(die.clasps,4.8,'groove',.19,diagonal)
    fill(die.clasps,'mirror',.58,diagonal)
    stroke(die.cap,3.4,'facet',.76,diagonal)
    fill(die.cap,'satin',.82,-diagonal)
    const rim = circle(44,44,13.5)
    fill(rim,'groove',.16)
    stroke(rim,1.8,'facet',.78)
    fill(circle(44,44,10.5),'rail',.56,diagonal)
    stroke(circle(44,44,7),1.4,'recess',.25)
    const cross = new Path2D('M32 44H40 M48 44H56 M44 32V40 M44 48V56')
    stroke(cross,1.55,'etch',.19)
    fill(circle(44,44,1.85),'facet',.80)
    for (const [x,y] of [[86,32],[32,86]]) {
      fill(circle(x,y,5.2),'groove',.18)
      fill(circle(x-.3,y-.5,3.4),'mirror',.62,diagonal)
      stroke(new Path2D(`M${x-1.8} ${y+1.8}l3.6 -3.6`),1.45,'groove',.19)
    }
    ctx.restore()
  }

  const plaque = new Path2D('M187 836L194 829H446L453 836L446 843H194Z')
  stroke(plaque,2.8,'recess',.28)
  fill(plaque,'satin',.49)
  ctx.font='600 8px Consolas, "Liberation Mono", monospace'
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  ctx.letterSpacing='.60px'
  ctx.fillStyle=paint('etch',.24)
  ctx.fillText('UR // OPAL PRISM FOIL · LIMITED ARCHIVE',320,836.5)
  ctx.restore()
}

// The Canvas renderer uses the same registered conductors and plate outlines.
export function reflectUrMachining(ctx, tiltX, tiltY, time, isFoil = false) {
  const die = toolingPaths()
  ctx.save()
  const rim=ctx.createConicGradient(time*.24+tiltX*2.4+tiltY,320,448)
  const rimStops = [[0,'#cbd4e0'],[.12,'#73839b'],[.15,'#f5f8fc'],[.19,'#bcc9dc'],
    [.34,'#dae0e8'],[.65,'#78869b'],[.69,'#f8fbff'],[.73,'#c5d0e0'],[1,'#cbd4e0']]
  for (const [at,ink] of rimStops) rim.addColorStop(at,ink)
  ctx.lineWidth=6
  ctx.strokeStyle=rim
  ctx.stroke(die.lip)
  ctx.globalCompositeOperation='soft-light'
  for (const sx of [1,-1]) for (const sy of [1,-1]) {
    ctx.save()
    quadrant(ctx,sx,sy)
    for (const [panel, degrees] of [...die.plates,[die.cap,-45]]) {
      const direction=degrees/45
      const x=60+sx*tiltX*190+sy*tiltY*60
      const light=ctx.createLinearGradient(x-54,78-direction*54,x+54,78+direction*54)
      for(const [at,ink] of [[0,'#f7faff00'],[.33,'#64738a95'],[.48,'#d0dbe5a8'],[.54,'#ffffffed'],[1,'#fafcff18']]) light.addColorStop(at,ink)
      ctx.fillStyle=light;ctx.fill(panel)
      if (isFoil) {
        const glint=ctx.createLinearGradient(x-54,78-direction*54,x+54,78+direction*54)
        const phase=tiltX*.9-tiltY*.6+direction*.20+time*.13
        glint.addColorStop(.42,opalInk(phase,0))
        glint.addColorStop(.50,opalInk(phase,.18))
        glint.addColorStop(.54,opalInk(phase+.14,.43))
        glint.addColorStop(.60,opalInk(phase+.34,.19))
        glint.addColorStop(.67,opalInk(phase+.34,0))
        ctx.save()
        ctx.globalCompositeOperation='source-over'
        ctx.fillStyle=glint;ctx.fill(panel)
        ctx.restore()
      }
    }
    ctx.restore()
  }
  ctx.globalCompositeOperation='source-over'
  ctx.clip(die.exposed,'evenodd')
  ctx.strokeStyle='#eef3fa'
  ctx.lineWidth=2
  ctx.setLineDash([36,560])
  ctx.lineDashOffset=-time*115
  ctx.stroke(die.rail)
  for (const sx of [1,-1]) for (const sy of [1,-1]) {
    ctx.save()
    quadrant(ctx,sx,sy)
    ctx.strokeStyle=sx===sy?'#c5d6ea':'#dbe4f2'
    ctx.lineWidth=2.6
    ctx.setLineDash([33,410])
    ctx.lineDashOffset=28-time*100
    for(const path of die.traces) ctx.stroke(path)
    ctx.restore()
  }
  ctx.restore()
}
