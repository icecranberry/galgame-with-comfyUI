const clamp = t => Math.min(1,Math.max(0,t))
const easeOut = t => 1-(1-clamp(t))**3
const gold = ['#fff6ab','#ffcd43','#b56d17','#fffbea']
const opal = ['#fff1ff','#c3bcff','#9957ec','#ff83cc']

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

// Gold and opal wings open together at the joint impact.
export function createDoubleReveal(layer, track) {
  const batch = track.compact || track.multiCard
  const root = document.createElement('div')
  root.className = 'double-reveal' + (batch ? ' batch' : '')
  root.setAttribute('aria-hidden','true')
  const canvas = document.createElement('canvas')
  root.append(canvas)
  layer.append(root)
  const w = canvas.width = batch ? 320 : 720
  const h = canvas.height = batch ? 448 : w
  const c = canvas.getContext('2d')
  function paint(t,box) {
    const p = clamp((t-.32)/1.03)
    const available = box ? Math.min(box.x,layer.clientWidth-box.x,(w/h)*box.y,(w/h)*(layer.clientHeight-box.y)) : 0
    const width = box ? Math.min(track.multiCard ? box.statAnchor.width : box.width*(batch ? 1.55 : 2.75),2*(available-3)) : 0
    root.hidden = width<=0 || p===0 || p===1
    if (root.hidden) return
    root.style.left = box.x+'px'
    root.style.top = box.y+'px'
    root.style.width = width+'px'
    root.style.opacity = String(Math.sin(p*Math.PI))
    c.clearRect(0,0,w,h)
    c.save()
    c.translate(w*.5,h*.5)
    // The longest ray reaches 2.19 radii, including its tip.
    const radius = Math.min(w,h)*.225
    const open=easeOut(Math.min(1,p*2.2))
    rays(c,radius,open,1-p,batch ? 16 : 36)
    // The coating impact splits the seal into gold and opal wings around the card.
    for(const side of [-1,1]) {
      c.save()
      c.scale(side,1)
      c.translate(radius*(.32+.38*open),radius*.05)
      for(let i=0;i<4;i++) {
        c.save()
        c.rotate(.34+open*.44+i*.26)
        c.translate(radius*(.08+i*.085)*open,-radius*(.04+i*.085)*open)
        c.scale(radius*(.29-i*.049),radius*(.87-i*.16))
        facet(c,side<0 ? gold : opal)
        c.restore()
      }
      c.restore()
    }
    c.restore()
  }
  return {paint,remove:()=>root.remove()}
}
