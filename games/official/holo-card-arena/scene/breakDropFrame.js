const clamp = n => Math.max(0, Math.min(1, n))
const ramp = (t, start, end) => clamp((t-start)/(end-start))

// Coordinates are relative to the card centre on a 200 × 280 print.
const rim = new Path2D()
// Start at the point of contact and follow the rounded border clockwise.
rim.moveTo(0,134)
rim.arcTo(-94,134,-94,127,7)
rim.arcTo(-94,-134,-87,-134,7)
rim.arcTo(94,-134,94,-127,7)
rim.arcTo(94,134,87,134,7)
rim.closePath()
const perimeter = 2*(188+268)-8*7+2*Math.PI*7
const star = new Path2D('M0 -1 L.16 -.19 L1 0 L.16 .19 L0 1 L-.16 .19 L-1 0 L-.16 -.19 Z')
// A split plume, an open diamond and a curved hairline are printed in light at each corner.
const cornerTracery = new Path2D('M-91 -97 Q-90 -121 -69 -127 L-53 -130 M-86 -130 Q-76 -127 -81 -118 Q-90 -114 -90 -104 M-88 -125 L-82 -128 L-84 -121 L-90 -119 Z M-78 -123 Q-69 -124 -63 -128')
const crest = new Path2D('M-41 -132 Q-21 -133 -10 -127 L0 -134 L10 -127 Q21 -133 41 -132 M-22 -128 L-10 -125 L0 -119 L10 -125 L22 -128 M0 -132 L5 -127 L0 -122 L-5 -127 Z')
const fallStart = .04
const landing = fallStart + .26/(1.25*1.25)
const lap = .30, lapTail = .06
const socketStart = landing + lap + lapTail
const socketStep = .045
const socketX = [-52,-26,0,26,52]
const burstStart = socketStart + socketStep*(socketX.length-1) + .06
const burstEnd = burstStart + .14
const diamond = new Path2D('M0 -6 L5 0 L0 6 L-5 0 Z')

export function maxBreakFinish(t) {
  const charge = (t-socketStart)/socketStep
  const burst = ramp(t,burstStart,burstEnd)
  return {charge,lit:Math.min(socketX.length,Math.max(0,1+Math.floor(charge))),
    burst,flash:Math.sin(Math.PI*burst),released:t>=burstStart}
}

// Bake the soft halo once. All simultaneously revealed slots use the same light.
let lightPrint
function getLightPrint() {
  if (lightPrint) return lightPrint
  lightPrint = document.createElement('canvas')
  lightPrint.width = 448
  lightPrint.height = 616
  const ink = lightPrint.getContext('2d')
  ink.setTransform(2,0,0,2,224,308)
  const wash = ink.createLinearGradient(-80,-134,67,134)
  wash.addColorStop(0,'#ffcc5921')
  wash.addColorStop(.47,'#ffdc8010')
  wash.addColorStop(1,'#ffc3441c')
  ink.fillStyle = wash
  ink.fill(rim)
  ink.strokeStyle = '#ffb93491'
  ink.shadowColor = '#ffae25'
  ink.shadowBlur = 17
  ink.lineWidth = 3.4
  ink.stroke(rim)
  const core = ink.createLinearGradient(-94,-134,94,134)
  core.addColorStop(0,'#fffad8')
  core.addColorStop(.32,'#ffe491bb')
  core.addColorStop(.62,'#fffbe6')
  core.addColorStop(1,'#ffe996')
  ink.strokeStyle = core
  ink.shadowColor = '#ffdf76'
  ink.shadowBlur = 6
  ink.lineWidth = 1.45
  ink.stroke(rim)
  ink.lineCap = 'round'
  ink.lineJoin = 'round'
  for (const sy of [-1,1]) {
    ink.save()
    ink.scale(1,sy)
    ink.strokeStyle = '#ffe596df'
    ink.lineWidth = 1.1
    ink.stroke(crest)
    for (const sx of [-1,1]) {
      ink.save()
      ink.scale(sx,1)
      ink.strokeStyle = '#fff2b3'
      ink.lineWidth = 1.45
      ink.stroke(cornerTracery)
      ink.translate(-83,-123)
      ink.scale(3,5.5)
      ink.fillStyle = '#fffbe7'
      ink.fill(star)
      ink.restore()
    }
    ink.restore()
  }
  return lightPrint
}

export function createBreakDropFrame(maxed) {
  const canvas = document.createElement('canvas')
  canvas.className = 'break-drop-frame'
  canvas.setAttribute('aria-hidden','true')
  canvas.width = 448
  canvas.height = 960
  const ctx = canvas.getContext('2d')
  ctx.scale(2,2)

  function strokeRim(color, width) {
    ctx.strokeStyle = color
    ctx.lineWidth = width
    ctx.stroke(rim)
  }

  function drawWake(fall, afterLanding, opacity) {
    const strength = opacity*(1-ramp(afterLanding,0,.09))
    const length = 18+108*fall*fall
    ctx.save()
    // Keep residual light on the edges; duplicating the wash would darken the portrait.
    for (const lag of [.48,.22]) {
      ctx.save()
      ctx.translate(0,-lag*length)
      ctx.globalAlpha = strength*(lag>.3 ? .20 : .40)
      strokeRim(lag>.3 ? '#dbb5ff' : '#ffe09a',lag>.3 ? 1.3 : 2.3)
      ctx.restore()
    }
    ctx.globalAlpha = strength
    for (const y of [-119,123]) {
      const tail = ctx.createLinearGradient(0,y-length,0,y)
      tail.addColorStop(0,'#edb5ff00')
      tail.addColorStop(.3,'#ffbf6530')
      tail.addColorStop(.78,'#ffc75bcb')
      tail.addColorStop(1,'#fff9cb')
      ctx.fillStyle = tail
      for (const side of [-1,1]) {
        ctx.save()
        ctx.scale(side,1)
        ctx.beginPath()
        ctx.moveTo(90,y)
        ctx.quadraticCurveTo(96,y-length*.62,91,y-length)
        ctx.quadraticCurveTo(91,y-length*.43,85,y)
        ctx.fill()
        ctx.fillRect(82,y-length*.71,1.4,length*.71)
        ctx.fillRect(96,y-length*.91,1,length*.91)
        ctx.restore()
      }
    }
    ctx.restore()
  }

  function drawPerimeterFlash(age, fade) {
    const tail = 154
    if (age > lap+lapTail) return
    const head = perimeter*ramp(age,0,lap)
    const clearing = 1-ramp(age,lap,lap+lapTail)
    ctx.save()
    ctx.lineCap = 'round'
    ctx.globalAlpha = fade*(1-ramp(age,0,.065))*.6
    strokeRim('#fff4b8',3.8)
    ctx.globalAlpha = fade*clearing
    for (const [distance,width,ink] of [[tail,7,'#ffb73966'],[92,4.4,'#ffcf66'],[37,2.8,'#fff6bc'],[12,2,'#ffffff']]) {
      const lit = Math.min(head,distance*clearing)
      if (lit <= 0) continue
      ctx.setLineDash([lit,perimeter-lit])
      ctx.lineDashOffset = lit-head
      strokeRim(ink,width)
    }
    // The four corner stars answer the passing light front in sequence.
    const quarterArc = Math.PI*7/2
    let cornerDistance = 87+quarterArc/2
    for (const [x,y,edge] of [[-91,131,254],[-91,-131,174],[91,-131,254],[91,131,174]]) {
      const pulse = Math.sin(Math.PI*ramp(age,lap*cornerDistance/perimeter,lap*cornerDistance/perimeter+.07))
      if (pulse>.001) {
        ctx.save()
        ctx.translate(x,y)
        ctx.scale(9*pulse,14*pulse)
        ctx.fillStyle = '#fffbe5'
        ctx.fill(star)
        ctx.restore()
      }
      cornerDistance += edge+quarterArc
    }
    ctx.restore()
  }

  function drawImpact(afterLanding) {
    // A ribbon of light rises from each lower corner.
    const rise = ramp(afterLanding,0,.31)
    const energy = Math.sin(Math.PI*rise)**.65
    if (energy <= .001) return
    const head = 127-263*(1-(1-rise)**1.7)
    const tail = 134-203*rise**2
    const middle = (head+tail)*.5
    const plume = ctx.createLinearGradient(0,head,0,tail)
    plume.addColorStop(0,'#ffffff')
    plume.addColorStop(.16,'#fff3a3')
    plume.addColorStop(.42,'#ffd451')
    plume.addColorStop(.76,'#e9842bc9')
    plume.addColorStop(1,'#bb642300')
    for (const side of [-1,1]) {
      ctx.save()
      ctx.scale(side,1)
      ctx.globalAlpha = energy
      ctx.fillStyle = plume
      ctx.beginPath()
      ctx.moveTo(89,tail)
      ctx.bezierCurveTo(57,middle+31,86,middle+4,82,head)
      ctx.bezierCurveTo(100,middle-2,76,middle+17,91,tail)
      ctx.fill()
      ctx.strokeStyle = '#fff4ba'
      ctx.lineWidth = 1.7
      ctx.beginPath()
      ctx.moveTo(91,tail)
      ctx.bezierCurveTo(64,middle+24,93,middle,82,head)
      ctx.stroke()
      ctx.translate(82,head)
      ctx.scale(7+7*energy,21*energy)
      ctx.fillStyle = '#fffbda'
      ctx.fill(star)
      ctx.restore()
    }
  }

  function drawSockets(finish) {
    socketX.forEach((x,i)=>{
      ctx.save()
      ctx.translate(x,134)
      const lit = i<finish.lit
      const ignition = Math.sin(Math.PI*clamp(finish.charge-i))
      ctx.strokeStyle = lit ? '#fff2af' : '#ce9bff'
      ctx.fillStyle = lit ? '#ffc04d' : '#553579'
      ctx.lineWidth = 1.35
      ctx.fill(diamond)
      ctx.stroke(diamond)
      ctx.beginPath()
      ctx.moveTo(0,-4.7)
      ctx.lineTo(3.9,0)
      ctx.lineTo(0,3.8)
      ctx.fillStyle = lit ? '#fffadc' : '#ad82cf'
      ctx.fill()
      if (finish.flash>.001) {
        ctx.save()
        ctx.globalAlpha *= finish.flash
        ctx.scale(1+2.6*finish.burst,1+1.65*finish.burst)
        ctx.lineWidth = 1.2
        ctx.strokeStyle = '#cf8cff'
        ctx.shadowColor = '#a944ff'
        ctx.shadowBlur = 6
        ctx.stroke(diamond)
        ctx.restore()
      }
      const shine = Math.max(ignition,finish.flash)
      if (shine>.001) {
        ctx.scale(3+11*shine,4+12*shine)
        ctx.fillStyle = '#fff8c9'
        ctx.shadowColor = '#ffbe31'
        ctx.shadowBlur = 7*shine
        ctx.fill(star)
      }
      ctx.restore()
    })
  }

  function paint(t, roll = 0, finish) {
    const fall = ramp(t,fallStart,landing)
    const afterLanding = t-landing
    const hit = ramp(afterLanding,0,.22)
    const fade = finish ? 1-ramp(t,burstStart+.055,burstEnd) : 1-ramp(afterLanding,.22,.46)
    canvas.hidden = t <= 0 || fade <= 0
    if (canvas.hidden) return
    ctx.clearRect(0,0,224,480)
    ctx.save()
    // Translate vertically in screen space before following the tilt of the card.
    const drop = -145*(1-fall**2.6)
    ctx.translate(112,322 + drop - 4*Math.sin(Math.PI*hit))
    ctx.rotate(roll)
    const opacity = ramp(t,0,.075)*fade
    if (fall > 0 && afterLanding < .09) drawWake(fall,afterLanding,opacity)
    ctx.globalAlpha = opacity
    ctx.drawImage(getLightPrint(),-112,-154,224,308)
    if (finish) drawSockets(finish)
    if (afterLanding >= 0) {
      drawImpact(afterLanding)
      drawPerimeterFlash(afterLanding,fade)
      // Struck lower corners throw foil upwards along the two rails.
      for (const side of [-1,1]) {
        const count = maxed ? 15 : 10
        for (let i=0;i<count;i++) {
          const seed = ((i*37+11)%97)/97
          const p = ramp(afterLanding,seed*.045,.21+seed*.22)
          if (p===0 || p===1) continue
          ctx.save()
          ctx.globalAlpha = fade*Math.sin(Math.PI*p)**.55
          ctx.translate(side*(88-(9+seed*22)*Math.sin(p*Math.PI)),121-(35+seed*115)*p*(2-p)+18*p*p)
          ctx.rotate(side*(seed*3+p*5))
          ctx.scale(2+2.4*seed,4+6*seed)
          ctx.fillStyle = i%4===0 ? '#c293ff' : i%2 ? '#fff6c1' : '#ffb330'
          ctx.fill(star)
          ctx.restore()
        }
        const flare = Math.sin(Math.PI*ramp(afterLanding,0,.17))
        ctx.save()
        ctx.globalAlpha = flare
        ctx.translate(side*81,126)
        ctx.scale(17*flare,34*flare)
        ctx.fillStyle = '#fffbe3'
        ctx.fill(star)
        ctx.restore()
      }
    }
    ctx.restore()
  }
  return {canvas,paint}
}
