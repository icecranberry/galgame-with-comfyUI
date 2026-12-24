import * as T from 'three'

// One transparent pane sits between each light box and its wooden mullions.
// Silhouettes are bounded by the glass even when the house turns.
export function windowShadows(apt, y, h) {
  const canvas = document.createElement('canvas')
  canvas.width = 384
  canvas.height = 144
  const ctx = canvas.getContext('2d')
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  const panes = new T.Group()
  const material = new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false })
  for (let i = 0; i < 2; i++) {
    const geo = new T.PlaneGeometry(1.59, h - 0.02)
    const uv = geo.attributes.uv
    for (let k = 0; k < uv.count; k++) uv.setX(k, (i + uv.getX(k)) / 2)
    const pane = new T.Mesh(geo, material)
    pane.position.set(i ? 1.19 : -1.19, y, 2.08)
    panes.add(pane)
  }
  apt.add(panes)
  panes.visible = false
  let life, lastFrame
  function set(next) {
    life = next
    panes.visible = !!life && (life.light !== 'off' || life.windowState.left + life.windowState.right < 2)
    lastFrame = null
  }
  function oval(x, y, w, h, rotation = 0) {
    ctx.beginPath()
    ctx.ellipse(x, y, w, h, rotation, 0, Math.PI * 2)
    ctx.fill()
  }
  function curtain(left, closed) {
    ctx.save()
    ctx.translate(left ? 0 : 192, 0)
    if (!left) ctx.scale(-1, 1)
    const part = left ? life.windowState.left : life.windowState.right
    const width = closed ? 89 : 107 - 71 * part
    ctx.fillStyle = closed ? '#443653e0' : '#994d39aa'
    ctx.beginPath()
    ctx.moveTo(0, 0)
    ctx.lineTo(width, 0)
    ctx.quadraticCurveTo(width - (closed ? 6 : 14), 76, width - 13, 92)
    ctx.lineTo(width - 3, 147)
    ctx.lineTo(0, 147)
    ctx.fill()
    ctx.fillStyle = '#ffe2a12e'
    for (let j = 8; j < width - 6; j += 15) oval(j, 62, 3, 106, 0.04)
    ctx.restore()
  }
  function figure(who, t, lane) {
    const seed = who.id === 'user' ? 0 : who.id
    // Hesitate near the window, glance down or lift a book, then move on.
    const phase = (t + seed * 2.73 + lane * 5) % 18
    const path = Math.sin((phase * Math.PI * 2) / 18)
    const stride = Math.max(0, 1 - path * path)
    const x = 96 + path * 75
    const bob = Math.sin(t * 6 + seed) * 2 * stride
    ctx.save()
    ctx.translate(x, 69 + bob)
    ctx.scale(Math.cos((phase * Math.PI * 2) / 18) < 0 ? -1 : 1, 1)
    ctx.fillStyle = '#3a2631'
    ctx.globalAlpha = 0.91
    oval(-4, 48, 23, 36, -0.05)
    oval(-6, 84, 25, 39)
    oval(-1, 0, 19, 22, -0.18)
    oval(-5, -6, 21, 20)
    oval(15, -1, 5, 6)
    oval(-5, 17, 8, 14)
    if (seed % 3 === 0) oval(-21, -20, 11, 11)
    else if (seed % 3 === 1) oval(-21, 19, 11, 34, 0.27)
    else oval(-18, 5, 12, 22)
    if (who.reading) {
      oval(16, 43, 19, 8, -0.6)
      ctx.rotate(0.14)
      ctx.fillRect(32, 10, 18, 26)
    } else {
      const swing = Math.sin(t * 3.1) * stride * 0.48
      oval(8 - swing * 18, 50, 7, 29, swing - 0.17)
    }
    ctx.restore()
  }
  function paint(ms) {
    if (!panes.visible) return
    const stamp = life.awake.length ? Math.floor(ms / 125) : 0
    if (lastFrame === stamp) return
    lastFrame = stamp
    ctx.clearRect(0, 0, 384, 144)
    for (let i = 0; i < 2; i++) {
      ctx.save()
      ctx.translate(i * 192, 0)
      ctx.beginPath()
      ctx.rect(0, 0, 192, 144)
      ctx.clip()
      const closed = life.light === 'dim' || (i === 1 && life.sleepers.length > 0 && life.awake.length < 2)
      if (!closed && life.awake.length && life.windowState.left + life.windowState.right > 0.1) {
        const count = life.awake.length
        const index = (i + Math.floor(ms / 18000) * 2) % count
        if (i < count) figure(life.awake[index], ms / 1000, i)
      }
      curtain(true, closed)
      curtain(false, closed)
      ctx.restore()
    }
    map.needsUpdate = true
  }
  return { set, paint, dispose: () => map.dispose() }
}
