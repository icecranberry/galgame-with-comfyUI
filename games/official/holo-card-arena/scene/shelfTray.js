import * as T from 'three'
import { makeCanvas } from './print.js'
import { PRINT_YELLOW, ELECTRIC_VIOLET, INK } from './palette.js'
import { ease, lerp } from './materials.js'
import { packWidth, packHeight } from './packTear.js'

const mobileRows = 3
export function shelfLayout(count, mobile = false, short = false) {
  const pair = mobile && count === 2
  const columns = pair ? 2 : mobile ? 3 : 4
  const rows = Math.ceil(count / columns), pitch = mobile ? 3.65 : 3.9
  // Give the two mobile packs a level tray and room for both selection outlines.
  const spacing = pair ? 2.54 : 2.04
  const slope = pair ? 0 : .21 / spacing
  const trays = Array.from({ length: rows }, (_, row) => {
    const size = Math.min(columns, count - row * columns)
    const center = ((rows - 1) / 2 - row) * pitch
    const slots = Array.from({ length: size }, (_, column) => {
      const offset = column - (size - 1) / 2
      const x = offset * spacing
      return { x, y: center + x * slope, angle: pair ? offset * .14 : .09, yaw: pair ? -offset * .24 : -.22 }
    })
    return { slots, width: size * spacing + .10, y: center - 1.42, angle: Math.atan(slope) }
  })
  return { mobile, short, columns, rows, pitch, trays, slots: trays.flatMap(tray => tray.slots),
    scale: mobile ? .87 : .81, lift: mobile ? .08 : 0,
    width: pair ? 5.7 : mobile ? 6.66 : 9.26,
    height: pair ? 4.55 : short ? 5.8 : mobile ? 4.22 + (mobileRows - 1) * pitch : 6.05 }
}

export function scrollShelfFrame(layout, width, height) {
  const unit = Math.min(width / layout.width, height / layout.height)
  const extra = layout.mobile && !layout.short ? Math.max(0, layout.rows - mobileRows) * layout.pitch
    : Math.max(0, 4.22 + (layout.rows - 1) * layout.pitch - height / unit)
  const overflow = layout.mobile ? extra : Math.max(0, layout.rows - 1) * layout.pitch
  return { unit, top: extra / 2, overflow: Math.ceil(overflow * unit) }
}

export function createShelfSelection(series, selected) {
  let elapsed = .3
  const entries = series.map(({ id }) => ({ id, amount: Number(id === selected), from: 0, pulse: 0 }))
  return {
    entries,
    isAnimating: () => elapsed < .3,
    select(id) {
      if (id === selected) return
      selected = id
      elapsed = 0
      for (const entry of entries) entry.from = entry.amount
    },
    update(dt, reduced) {
      if (elapsed === .3) return false
      elapsed = reduced ? .3 : Math.min(.3, elapsed + dt)
      const progress = elapsed / .3
      for (const entry of entries) {
        const active = entry.id === selected
        entry.amount = lerp(entry.from, Number(active), ease(progress))
        entry.pulse = active && progress < 1 ? Math.sin(Math.PI * progress) : 0
      }
      return true
    },
  }
}

export function shelfSelectionPose(layout, { amount, pulse }) {
  return {
    lift: layout.lift + .20 * amount + .12 * pulse,
    scale: layout.scale + .04 * amount + .02 * pulse,
    rimScale: 1 + .08 * pulse,
    rimOpacity: Math.max(amount, pulse * .82),
  }
}

// One low-poly, unlit mesh per row; contact shadows are baked into its surface.
function createShelfTray(parent, { slots, width, y, angle }) {
  const depth = .9, cut = .14
  const cv = makeCanvas(1024, 256), c = cv.getContext('2d')
  c.fillStyle = '#302441'; c.fillRect(0, 0, 1024, 192)
  c.fillStyle = ELECTRIC_VIOLET; c.fillRect(0, 192, 1024, 64)
  c.fillStyle = PRINT_YELLOW; c.fillRect(0, 192, 1024, 8)
  c.fillStyle = INK; c.fillRect(0, 238, 1024, 18)
  for (const slot of slots) {
    const x = (0.5 + slot.x / width) * 1024
    c.save(); c.translate(x + 8, 104); c.scale(1024 / width * .96, 63)
    const shadow = c.createRadialGradient(0, 0, .05, 0, 0, 1)
    shadow.addColorStop(0, '#100c1eb0'); shadow.addColorStop(.4, '#100c1e60'); shadow.addColorStop(1, '#100c1e00')
    c.fillStyle = shadow; c.fillRect(-1, -1, 2, 2); c.restore()
  }
  const map = new T.CanvasTexture(cv); map.colorSpace = T.SRGBColorSpace
  const ring = [[-width/2+cut,-depth/2],[width/2-cut,-depth/2],[width/2,-depth/2+cut],[width/2,depth/2-cut],[width/2-cut,depth/2],[-width/2+cut,depth/2],[-width/2,depth/2-cut],[-width/2,-depth/2+cut]]
  const positions = [], uv = []
  const vertex = (x,y,z,u,v) => { positions.push(x,y,z); uv.push(u,v) }
  const top = ([x,z]) => vertex(x,0,z,x/width+.5,.25+(.5-z/depth)*.75)
  for (let i=0;i<8;i++) {
    const a=ring[i], b=ring[(i+1)%8]
    top([0,0]); top(b); top(a)
    for (const [point,y,v] of [[a,0,.25],[b,0,.25],[a,-.12,0],[b,0,.25],[b,-.12,0],[a,-.12,0]]) vertex(point[0],y,point[1],point[0]/width+.5,v)
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3)); geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  const tray = new T.Mesh(geometry,new T.MeshBasicMaterial({map,side:T.DoubleSide,toneMapped:false}))
  tray.position.y = y; tray.rotation.set(.35,0,angle); parent.add(tray)
  return tray
}
export function displayShelf(parent, series, selected, layout) {
  const selection = createShelfSelection(series, selected)
  const trays = layout.trays.map(tray => createShelfTray(parent, tray))
  const markers = series.map((edition,i)=>{
    const row = Math.floor(i / layout.columns)
    const material=new T.MeshBasicMaterial({color:PRINT_YELLOW,transparent:true,opacity:Number(edition.id===selected),depthWrite:false,toneMapped:false})
    const mark=new T.Mesh(new T.PlaneGeometry(1.22,.09),material)
    mark.position.set(layout.slots[i].x, -.055, .456); trays[row].add(mark)
    return { mark }
  })
  let items = []
  function pose() {
    items.forEach((item, i) => {
      const slot = layout.slots[i]
      const { amount, pulse } = selection.entries[i]
      const { lift, scale, rimScale, rimOpacity } = shelfSelectionPose(layout, selection.entries[i])
      const { mark, outline, rim } = markers[i]
      item.position.set(slot.x, slot.y + lift, -.08)
      item.scale.setScalar(scale)
      mark.material.opacity = Math.max(amount, pulse)
      mark.scale.x = 1 + .24 * pulse
      outline.visible = amount > 0
      outline.material.opacity = amount
      rim.visible = rimOpacity > 0
      rim.material.opacity = rimOpacity
      rim.scale.setScalar(rimScale)
    })
  }
  return {
    placeItems(value) {
      if (items !== value) {
        items = value
        items.forEach((item, i) => {
          for (const [name, color, margin, z] of [['outline', ELECTRIC_VIOLET, .14, -.06], ['rim', PRINT_YELLOW, .24, -.075]]) {
            const material = new T.MeshBasicMaterial({ color, transparent: true, depthWrite: false, toneMapped: false })
            const edge = new T.Mesh(new T.PlaneGeometry(packWidth + margin, packHeight + margin), material)
            edge.position.z = z
            edge.raycast = () => {}
            item.add(edge)
            markers[i][name] = edge
          }
        })
      }
      pose()
    },
    select: selection.select,
    isAnimating: selection.isAnimating,
    update(dt, reduced) { if (selection.update(dt, reduced)) pose() },
  }
}
