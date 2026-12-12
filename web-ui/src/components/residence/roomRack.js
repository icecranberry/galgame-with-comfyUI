import * as T from 'three'
import { model } from './roomObjects.js'
import { rackMembers } from './roomLife.js'

// One pair of house slippers for each resident. The contrasting sole, lining
// and stitched upper keep a small pair readable in the angled room view.
function slippers(color) {
  return model((box, oval) => {
    for (const s of [-1, 1]) {
      const x = s * 0.153
      oval(0x513732, x, 0.029, 0, 0.15, 0.032, 0.317)
      oval(0xffebc9, x, 0.052, 0, 0.149, 0.042, 0.312)
      oval(color, x, 0.078, 0.007, 0.143, 0.033, 0.296)
      oval(0xffdcab, x, 0.099, 0.099, 0.103, 0.018, 0.146)
      oval(color, x, 0.135, -0.116, 0.153, 0.104, 0.193)
      oval(0x543336, x, 0.121, 0.024, 0.11, 0.06, 0.042)
      oval(0xffebbc, x, 0.159, -0.003, 0.143, 0.049, 0.044)
      oval(0xffdc9b, x, 0.236, -0.119, 0.038, 0.012, 0.048)
    }
  })
}

function createSlot(person, index, size) {
  const group = new T.Group()
  const offset = index - (size - 1) / 2
  const pitch = Math.min(0.62, 1.875 / size)
  const hook = new T.Group()
  hook.position.set(2.98 + pitch * offset, 2.705, -2.104)
  const shoes = slippers(person.color)
  const highlight = new T.Mesh(
    new T.BoxGeometry(pitch - 0.025, 1.32, 0.085),
    new T.MeshBasicMaterial({ color: 0xffda81, transparent: true, opacity: 0.29, depthWrite: false }),
  )
  highlight.position.set(0, -0.2, -0.059)
  const plate = document.createElement('canvas')
  plate.width = 256
  plate.height = 120
  const ctx = plate.getContext('2d')
  const texture = new T.CanvasTexture(plate)
  texture.colorSpace = T.SRGBColorSpace
  const label = new T.Mesh(new T.PlaneGeometry(pitch * 0.918, 0.25), new T.MeshBasicMaterial({ map: texture }))
  label.position.y = 0.306
  const pin = model((box, oval) => {
    oval(0x53291c, 0, 0, 0.02, 0.071, 0.071, 0.098)
    oval(0xfed36a, 0, 0, 0.135, 0.054, 0.054, 0.051)
  })
  const charm = model((box, oval) => {
    box(0xffc24e, 0.041, -0.533, 0, 0.077, 0.518, 0.05, 0.017)
    for (let j = 0; j < 2; j++) box(0xffc24e, 0.107, -0.764 + j * 0.104, 0, 0.137, 0.061, 0.046, 0.014)
    oval(person.color, -0.016, -0.301, 0.043, 0.168, 0.182, 0.081)
    oval(0xffedb5, -0.015, -0.301, 0.115, 0.064, 0.072, 0.013)
  }, true)
  const loop = new T.Mesh(new T.TorusGeometry(0.108, 0.021, 8, 24), new T.MeshBasicMaterial({ color: 0xffdd80 }))
  loop.position.set(0, -0.091, 0.031)
  charm.add(loop)
  charm.position.z = 0.076
  charm.visible = false
  highlight.visible = false
  const tile = new T.Mesh(
    new T.BoxGeometry(0.672, 0.018, 0.687),
    new T.MeshBasicMaterial({ color: 0xffd98d, transparent: true, opacity: 0.4 }),
  )
  tile.position.y = 0.005
  shoes.add(tile)
  hook.add(label, pin, highlight, charm)
  group.add(hook, shoes)
  function target(parent, w, h, d, y) {
    const bounds = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ visible: false }))
    bounds.position.y = y
    bounds.userData.residentId = person.id
    parent.add(bounds)
    return bounds
  }
  const plaque = target(hook, pitch, 1.39, 0.435, -0.154)
  const pair = target(shoes, 0.695, 0.339, 0.715, 0.148)
  let previous,
    swingAt = -Infinity
  function set(p, focused, now, bedIndex) {
    const newLabel = p.name + '|' + p.state + '|' + focused + '|' + bedIndex
    if (newLabel === previous) return
    previous = newLabel
    if (p.inside && (!charm.visible || (focused && !highlight.visible))) swingAt = now
    tile.visible = highlight.visible = focused
    charm.visible = p.inside
    const pending = p.state === 'pending',
      unknown = p.state === 'unknown'
    const chars = Array.from(p.name)
    const name = chars.length > 3 ? chars.slice(0, 2).join('') + '…' : p.name
    ctx.fillStyle = focused ? '#ffe08c' : '#fff0d4'
    ctx.fillRect(0, 0, 256, 120)
    ctx.fillStyle = p.color
    ctx.fillRect(0, 108, 256, 12)
    ctx.fillStyle = '#472d23'
    ctx.font = 'bold 76px "Microsoft YaHei",sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(name + (unknown ? '?' : pending ? '·待' : ''), 128, 82, 232)
    texture.needsUpdate = true
    // A missing location must never leave an "away" pair by the entrance.
    shoes.visible = p.state === 'away' || p.state === 'sleep'
    if (p.state === 'sleep') {
      // Keep the first pairs in the aisle, clear of the nightstand in the default view.
      const places = [
        [1.76, 0.38],
        [1.76, 1.1],
        [1.76, -0.34],
        [2.47, 1.1],
        [2.47, 0.38],
      ]
      const [x, z] = places[bedIndex]
      shoes.position.set(x, 0.077, z)
      shoes.rotation.y = -0.12
    } else {
      shoes.position.set(offset * 0.762, 0.103, 2.287)
      shoes.rotation.y = 0
    }
  }
  function animate(now, reduced) {
    const elapsed = (now - swingAt) / 1000
    const moving = !reduced && charm.visible && elapsed >= 0 && elapsed < 1.2
    charm.rotation.z = moving ? 0.39 * Math.cos(17 * elapsed) * Math.exp(-3.8 * elapsed) : 0
    return moving
  }
  return { group, set, animate, targets: () => (shoes.visible ? [plaque, pair] : [plaque]) }
}

export function makeRack(root, disposeGroup) {
  let slots = [],
    identity = '',
    targets = []
  function update(life, focused, now) {
    const people = rackMembers(life.people, focused)
    const key = people.map((p) => p.id + ':' + p.color).join(',')
    if (key !== identity) {
      identity = key
      slots.forEach((slot) => disposeGroup(slot.group))
      slots = people.map((p, i) => createSlot(p, i, people.length))
      slots.forEach((slot) => root.add(slot.group))
    }
    let bedIndex = 0
    slots.forEach((slot, i) => {
      const person = people[i]
      slot.set(person, person.id === focused, now, bedIndex)
      if (person.state === 'sleep') bedIndex++
    })
    targets = slots.flatMap((slot) => slot.targets())
  }
  function animate(now, reduced) {
    let moving = false
    for (const slot of slots) if (slot.animate(now, reduced)) moving = true
    return moving
  }
  function pick(ray) {
    return ray.intersectObjects(targets, false)[0]?.object.userData.residentId ?? null
  }
  return { update, animate, pick }
}
