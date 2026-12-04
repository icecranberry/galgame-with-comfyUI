// The pigment pass and linear tooling map share the 640 × 896 print die.
// R = elevation, G = brushing axis (255 follows the perimeter), B = roughness.
// Untooled substrate is transparent in the map, including the optical assemblies.
const W = 640, H = 896
const dies = new Map()
// On both dies the sum of local x and y increases from clasp to core,
// including the elbows. The ends of the cycle lie beyond the visible rails.
export const conduitFlow = { start: 48, span: 480, stagger: .21, silverRate: .26, goldRate: .20 }
const finishes = {
  // Roughness, titanium ink, champagne ink
  pit:   [.92, '#101010', '#170b26'],
  etch:  [.86, '#292929', '#543a21'],
  plate: [.76, '#363636', '#37203e'],
  wing:  [.64, '#484848', '#71502e'],
  satin: [.43, '#888888', '#ac844a'],
  lip:   [.25, '#dddddd', '#e8c67d'],
  edge:  [.18, '#eeeeee', '#fff0c7'],
  trace: [.06, '#c3c3c3', '#e5bc72'],
  gem:   [.32, '#777777', '#813fa8'],
}

function cutRect(x, y, w, h, cut) {
  return new Path2D(`M${x+cut} ${y}h${w-2*cut}l${cut} ${cut}v${h-2*cut}l-${cut} ${cut}h-${w-2*cut}l-${cut} -${cut}v-${h-2*cut}Z`)
}

function circle(x, y, r) {
  const path = new Path2D()
  path.arc(x, y, r, 0, Math.PI*2)
  return path
}

function editionDie(rank) {
  if (dies.has(rank)) return dies.get(rank)
  const royal = rank === 3
  const cuts = []
  let transform = new DOMMatrix(), mirror = 1
  function cut(shape, finish, height, angle = 0, width = 0) {
    const path = new Path2D()
    path.addPath(typeof shape === 'string' ? new Path2D(shape) : shape, transform)
    const axis = angle === 'rim' ? 255 : Math.round(((angle*mirror + 180) % 180) * 254 / 180)
    const [roughness, silver, gold] = finishes[finish]
    const corner = Number(transform.a < 0) + 2 * Number(transform.d < 0)
    cuts.push({ path, width, finish, ink: royal ? gold : silver, axis, corner,
      data: `rgb(${Math.round(height*255)},${axis},${Math.round(roughness*255)})` })
  }
  function ring(inset, cutSize, width, finish, z) {
    cut(cutRect(inset,inset,W-inset*2,H-inset*2,cutSize), finish,z,'rim',width)
  }
  // Cross-sections are cut from the outside in. Each land has a sloping
  // shoulder and its own undercut. The royal die has a third, beaded inner land.
  ring(11,15,23,'pit',.16)
  ring(8,15,14,'satin',.52)
  ring(8,15,9,'lip',.75)
  ring(4.5,15,1.8,'edge',.65)
  ring(16,16,3.2,'etch',.27)
  ring(royal?27:23,24,royal?15:10,'pit',.14)
  ring(royal?27:23,24,royal?10:6.8,'satin',.48)
  ring(royal?27:23,24,royal?6.8:4.2,royal?'lip':'wing',.62)
  if (royal) {
    ring(39,28,7.2,'pit',.20)
    ring(39,28,4.3,'satin',.51)
    ring(38,28,1.35,'edge',.66)
  }
  function press(path, finish, z, angle) {
    cut(path,'pit',.17,angle,5.4)
    cut(path,'satin',z-.12,angle,2.5)
    cut(path,finish,z,angle)
  }
  function bolt(x,y,r) {
    cut(circle(x,y,r+1.6),'pit',.14)
    cut(circle(x,y,r),'lip',.63)
    cut(circle(x,y,r*.75),'satin',.55,45)
    cut(`M${x-r*.39} ${y}l${r*.2} -${r*.33}h${r*.38}l${r*.2} ${r*.33}l-${r*.2} ${r*.33}h-${r*.38}Z`, 'pit',.19)
  }
  function jewel() {
    const x=53, y=53
    cut(circle(x,y,15.5),'pit',.20)
    cut(circle(x,y,13.7),'lip',.72)
    const points=Array.from({length:8},(_,i)=> {
      const a=(i+.5)*Math.PI/4
      return [x+Math.cos(a)*11.7,y+Math.sin(a)*11.7]
    })
    for (let i=0;i<8;i++) {
      const [a,b]=points[i], [c,d]=points[(i+1)%8]
      cut(`M${a} ${b}L${c} ${d}L51 50Z`,'gem',.43+.051*i,i*22.5)
    }
    cut('M49 47L54 46L58 50L56 55L51 57L47 53Z','gem',.84,-38)
    cut('M47 51L49 47L54 46','edge',.76,-38,1)
  }
  for (const sx of [1,-1]) for (const sy of [1,-1]) {
    mirror=sx*sy
    transform=new DOMMatrix([sx,0,0,sy,sx<0?W:0,sy<0?H:0])
    if (royal) {
      // Slender gilt shoulders leave large windows of the violet crystal exposed.
      press('M47 186V140L139 47H291L257 77H164L116 123H109Z','wing',.45,38)
      press('M47 267L76 228V168L106 140L91 207V276L71 299V356L47 382Z','plate',.42,-58)
      press('M45 389L72 361V292L90 273V342L80 378V411L64 431H45Z','wing',.46,67)
      cut('M46 391L70 367V386L53 409H46Z','satin',.57,-54)
      cut('M49 418L65 400V379','etch',.29,62,1.8)
      press('M177 99L203 82H256L287 51H316V80L279 118H199Z','satin',.57,14)
      cut('M201 107H273L302 78','etch',.30,14,1.6)
      cut('M56 161L148 69H190','lip',.60,45,1.4)
    } else {
      press('M32 153V112L112 32H268L238 61H159L83 138V183L54 212V151Z','plate',.47,43)
      press('M33 231L89 175V146L143 92H207L183 117H156L114 159V206L70 250V320L33 358Z','wing',.44,-53)
      cut('M34 233L88 179V186L40 236V347L34 354Z','satin',.51,-53)
      press('M33 371L72 331V282L89 265V325L72 349V404L55 424H33Z','plate',.45,70)
      cut('M35 374L69 339V350L42 380V415H35Z','wing',.54,-70)
      cut('M43 402L62 383 M43 393L62 374 M43 384L62 365','etch',.32,-45,2.4)
      press('M153 80L190 44H254L266 32H316V67L274 107H180Z','plate',.43,0)
      cut('M157 80L191 46H250L244 52H194L165 82Z','wing',.50,-44)
      for(let i=0;i<5;i++) {
        const x=212+i*11
        cut(`M${x} 87l9 -9`,'etch',.32,45,2.2)
      }
      cut('M35 367L78 324V255L118 215','etch',.23,-53,2)
    }
    // One matched pair, each with a wide seat, chamfer and narrow polished crown.
    for (let i=0;i<2;i++) {
      const d=i*11
      const path=royal
        ? `M${66+d} ${60-d}L${122+d} ${116-d}V${151-d}L${162+d} ${191-d}H${190+d}L${212+d} ${213-d}`
        : `M${55+d} 82V${120-d}L${101+d} ${166-d}V${195-d}L${144+d} ${238-d}H${177+d}L${194+d} ${255-d}`
      cut(path,'pit',.17,45,8)
      cut(path,'satin',.43,45,5.7)
      cut(path,'trace',.70,45,3.1)
      const x=(royal?212:194)+d, y=(royal?213:255)-d
      cut(circle(x,y,4.8),'pit',.19)
      cut(circle(x,y,3.25),'trace',.62)
      cut(circle(x,y,1.35),'etch',.26)
    }
    const knurl=new Path2D()
    for(let i=0;i<(royal?18:5);i++) {
      const x=(royal?144:147)+i*(royal?6:12)
      knurl.moveTo(x,royal?25:20);knurl.lineTo(x+(royal?2:4),royal?29:26)
    }
    cut(knurl,'pit',.23,45,royal?1.2:2.5)
    if (!royal) {
      // Countersunk cap and two milled cooling slots on its return.
      press('M15 37L37 15H95L108 27L86 49H67L49 67V86L27 108L15 95Z','satin',.69,45)
      cut('M19 39L39 19H91L85 25H43L25 43V83L19 90Z','lip',.79,-45)
      cut('M59 33H83 M33 59V83','etch',.29,0,3.3)
      bolt(40,40,10.2)
    } else {
      press('M15 45L45 15H113L126 29L106 49L85 53L53 85L49 106L29 126L15 113Z','satin',.71,38)
      cut('M18 46L46 18H111L101 28H51L28 51V101L18 111Z','lip',.82,-45)
      cut('M34 96L46 80L81 45L98 33L108 33L90 47L49 89L39 107Z','wing',.51,65)
      cut('M72 35L90 31 M35 72L31 90','edge',.81,45,1.6)
      jewel()
      bolt(103,29,4.5);bolt(29,103,4.5)
    }
  }
  transform=new DOMMatrix();mirror=1
  const plaque=cutRect(157,817,326,38,8)
  press(plaque,'satin',.56,0)
  cut(cutRect(161,820,318,32,6),'lip',.65)
  cut('M178 845H280 M360 845H462','etch',.33,0,1.05)
  bolt(168,836,3.5);bolt(472,836,3.5)
  const result={cuts, title:royal?'SSR // IMPERIAL RELIEF FOIL':'SR // OPTICAL DISC EDITION'}
  dies.set(rank,result)
  return result
}

function paint(ctx, path, width, ink) {
  if (width) {ctx.strokeStyle=ink;ctx.lineWidth=width;ctx.stroke(path)}
  else {ctx.fillStyle=ink;ctx.fill(path)}
}

export function drawEditionDie(ctx,rank,material=false,lighting=null) {
  const {cuts,title}=editionDie(rank)
  ctx.save()
  ctx.lineJoin='round'
  for(const cut of cuts) {
    paint(ctx,cut.path,cut.width,material?cut.data:cut.ink)
    if(lighting) lighting(cut)
  }
  ctx.font='600 12px Consolas, "Liberation Mono", monospace'
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.letterSpacing='1.0px'
  // A shallow, matte etch keeps small letter counters legible in specular light.
  ctx.fillStyle=material?'rgb(160,0,230)':rank===2?'#292929':'#4a2e1a'
  ctx.fillText(title,320,832)
  ctx.restore()
}

// The paper renderer uses the registered contours even when WebGL is unavailable.
export function reflectEditionDie(ctx,rank,tiltX,tiltY,time) {
  const silver=rank===2
  const turn=tiltX*2.2-tiltY*1.3+.08*Math.sin(time*.65)
  const metal=ctx.createConicGradient(turn,320,448)
  for(const [stop,gray,gold] of [[0,'#484848','#7a5a2b'],[.13,'#dddddd','#e8c67d'],[.18,'#ffffff','#fff6dc'],
    [.27,'#535353','#79603e'],[.54,'#acacac','#cea566'],[.66,'#ffffff','#fff6dc'],[.82,'#454545','#7a5a2b'],[1,'#484848','#7a5a2b']]) metal.addColorStop(stop,silver?gray:gold)
  const { start, span, stagger, silverRate, goldRate } = conduitFlow
  const railLights = Array.from({length: 4}, (_, corner) => {
    const phase = (time * (silver ? silverRate : goldRate) + corner * stagger) % 1
    const head = start + span * (silver ? phase : 1 - phase)
    const direction = silver ? 1 : -1
    const tail = (head - 62 * direction) / 2, tip = (head + 34 * direction) / 2
    const right = corner % 2 === 1, bottom = corner >= 2
    const light = ctx.createLinearGradient(right ? W-tail : tail, bottom ? H-tail : tail,
      right ? W-tip : tip, bottom ? H-tip : tip)
    light.addColorStop(0, 'transparent')
    light.addColorStop(.39, silver ? '#d8d8d84d' : '#edc57469')
    light.addColorStop(.65, silver ? '#ffffff' : '#fff6dc')
    light.addColorStop(1, 'transparent')
    return light
  })
  const panelLights=new Map()
  const opacity=ctx.globalAlpha
  drawEditionDie(ctx,rank,false,cut=>{
    if(cut.finish==='lip'||cut.finish==='trace'||cut.finish==='edge') {
      ctx.globalAlpha=.56*opacity;paint(ctx,cut.path,cut.width,metal)
      if(cut.finish==='trace') {ctx.globalAlpha=.91*opacity;paint(ctx,cut.path,cut.width,railLights[cut.corner])}
    } else if(['plate','wing','satin','gem'].includes(cut.finish)) {
      if(!panelLights.has(cut.axis)) {
        const angle=cut.axis*Math.PI/254, dx=Math.cos(angle)*208, dy=Math.sin(angle)*208
        const gradient=ctx.createLinearGradient(320+(turn-1)*dx,448+(turn-1)*dy,320+(turn+1)*dx,448+(turn+1)*dy)
        for(const [at,ink] of [[0,'#00000028'],[.29,'#00000052'],[.48,'#ffffff4d'],[.57,'#ffffff12'],[1,'#00000026']]) gradient.addColorStop(at,ink)
        panelLights.set(cut.axis,gradient)
      }
      paint(ctx,cut.path,cut.width,panelLights.get(cut.axis))
    }
    ctx.globalAlpha=opacity
  })
}

export function drawEditionFoilEdge(ctx,rank,ink) {
  ctx.strokeStyle=ink
  ctx.lineWidth=1.8
  ctx.stroke(cutRect(8,8,624,880,15))
  if(rank===2) ctx.stroke(cutRect(158,818,324,36,8))
}
