import { doubleIntroSeconds } from './PackRevealChoreographer.js'

const clamp = t => Math.min(1,Math.max(0,t))
const easeOut = t => 1-(1-clamp(t))**3
const gold = ['#fff6ab','#ffcd43','#b56d17','#fffbea']
const opal = ['#fff1ff','#70edff','#9957ec','#ff83cc']

function polygon(c, color, vertices) {
  c.beginPath()
  c.moveTo(vertices[0],vertices[1])
  for (let i=2;i<vertices.length;i+=2) c.lineTo(vertices[i],vertices[i+1])
  c.closePath()
  c.fillStyle=color
  c.fill()
}

// One half of a cut gemstone. Reflected across the ridge, the two editions share one silhouette.
function facet(c, colors) {
  const bevel=c.createLinearGradient(0,-.72,.56,.69)
  bevel.addColorStop(0,colors[3]);bevel.addColorStop(.26,colors[1]);bevel.addColorStop(.50,colors[2]);bevel.addColorStop(.83,colors[0]);bevel.addColorStop(1,colors[2])
  polygon(c,bevel,[0,-1, .83,-.12, 0,1])
  const crown=c.createLinearGradient(0,-1,.83,-.12)
  crown.addColorStop(0,colors[2]);crown.addColorStop(.54,colors[0]);crown.addColorStop(1,colors[1])
  polygon(c,crown,[0,-1, .83,-.12, .24,.05])
  polygon(c,colors[3],[0,-1, .24,.05, 0,-.12])
  polygon(c,colors[0],[0,-.12, .24,.05, 0,1])
  polygon(c,colors[1],[.24,.05,.83,-.12,.44,.23])
  polygon(c,colors[3],[.24,.05,.83,-.12,.31,.065])
  polygon(c,colors[2],[0,1,.24,.05,.13,.53])
}

function rays(c,radius,spread,opacity,count) {
  c.save()
  c.globalAlpha=opacity
  for(let i=0;i<count;i++) {
    c.save()
    c.rotate(i*2.39996)
    const distance=radius*(.32+spread*(.78+(i%5)*.14))
    const length=radius*(.12+(i%4)*.10)
    const thick=radius*(i%3===0 ? .024 : .008)
    polygon(c,(i%2 ? gold : opal)[i%4],[distance,0,distance+length,-thick,distance+length*1.24,0])
    c.restore()
  }
  c.restore()
}

export function createDoubleReveal(layer, track, intro) {
  const batch=track.compact
  const root=document.createElement('div')
  root.className='double-reveal '+(intro ? 'double-intro' : 'double-wings')+(batch ? ' batch' : '')
  const canvas=document.createElement('canvas')
  root.append(canvas)
  let title
  if(intro) {
    title=document.createElement('div')
    title.className='double-title'
    const foil=document.createElement('b'), cross=document.createElement('i'), level=document.createElement('b')
    foil.textContent='闪卡'; cross.textContent='×'; level.textContent=track.card.isMaxBreakNow ? '满破' : '突破'
    title.append(foil,cross,level); root.append(title)
  }
  layer.append(root)
  const fullStage=intro && !batch
  const rect=layer.getBoundingClientRect()
  const aspect=fullStage ? rect.width/Math.max(1,rect.height) : batch ? 5/7 : 1
  const width=fullStage ? Math.min(1500,Math.ceil(rect.width*Math.min(devicePixelRatio,2))) : batch ? 320 : 720
  canvas.width=Math.max(1,width)
  canvas.height=Math.max(1,Math.min(1800,Math.round(width/aspect)))
  const c=canvas.getContext('2d'), w=canvas.width, h=canvas.height
  function paint(t,box) {
    if(!fullStage) {
      if(!box) return
      root.style.left=box.x+'px';root.style.top=box.y+'px'
      root.style.width=(batch ? box.width : Math.min(box.width*2.25,rect.width*1.2))+'px'
    }
    const p=intro ? clamp(t/doubleIntroSeconds) : clamp((t-.42)/.85)
    root.style.opacity=String(intro ? 1-easeOut((p-.87)/.14) : Math.sin(p*Math.PI))
    if(!intro && (p===0 || p===1)) return
    c.clearRect(0,0,w,h)
    c.save()
    c.translate(w*.5,h*(intro ? .44 : .5))
    const radius=Math.min(w,h)*(intro ? .29 : .41)
    if(intro) {
      const impact=clamp((p-.27)/.67)
      c.rotate(-.095)
      // Oblique cut edges leave a window onto the live table above and below the cut-in.
      const span=h*(batch ? .43 : .31)
      polygon(c,'#0a0913f2',[-w,-span,w,-span*.73,w,span,-w,span*.82])
      polygon(c,gold[1],[-w,-span,w,-span*.73,w,-span*.73+2,-w,-span+6])
      polygon(c,opal[1],[-w,span*.82,w,span,w,span-5,-w,span*.82-2])
      const close=easeOut(p/.31), gap=radius*(1-close)*1.04
      rays(c,radius,easeOut(impact),.78*(1-impact),batch ? 12 : 34)
      c.save()
      c.rotate(-.39+p*.33)
      c.lineWidth=radius*.012
      for(const side of [-1,1]) {
        const angle=side*Math.PI*.5+p*1.18
        c.strokeStyle=side<0 ? '#ffdb7e' : '#a7daff'
        c.beginPath();c.ellipse(0,0,radius*(1.30+.23*impact),radius*.45,0,angle,angle+2.55);c.stroke()
      }
      c.restore()
      for(const side of [-1,1]) {
        c.save()
        c.translate(side*gap,-side*gap*.23)
        c.scale(side*radius*(.75+.1*Math.sin(impact*Math.PI)),radius)
        facet(c,side<0 ? gold : opal)
        c.restore()
      }
      if(impact>0 && impact<.78) {
        c.save()
        c.scale(w*.49,radius)
        c.globalAlpha=1-impact/.78
        polygon(c,'#fff7db',[-1,0,-.035,-.023,0,-.38,.024,-.018,1,0,.026,.018,0,.35,-.03,.016])
        c.restore()
      }
      title.style.setProperty('--hit',String(Math.sin(Math.PI*clamp((p-.27)/.36))))
    } else {
      const open=easeOut(p)
      rays(c,radius,open,1-p,batch ? 12 : 28)
      // The coating impact splits the seal into gold and opal wings around the card.
      for(const side of [-1,1]) {
        c.save()
        c.scale(side,1)
        c.translate(radius*(.32+.38*open),radius*.05)
        for(let i=0;i<3;i++) {
          c.save()
          c.rotate(.34+open*.44+i*.26)
          c.translate(radius*(.08+i*.085)*open,-radius*(.04+i*.085)*open)
          c.scale(radius*(.29-i*.049),radius*(.87-i*.16))
          facet(c,side<0 ? gold : opal)
          c.restore()
        }
        c.restore()
      }
    }
    c.restore()
  }
  return {paint,remove:()=>root.remove()}
}
