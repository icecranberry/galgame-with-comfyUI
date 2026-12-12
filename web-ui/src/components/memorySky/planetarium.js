import { hash, nebula, orbTexture } from './celestialArt.js'

const tau = 2 * Math.PI
const clamp = (x, min, max) => Math.max(min, Math.min(x, max))
const hue = ['#f8ae78', '#87d1ff', '#a79aff', '#f391af', '#6ae3d3', '#ffd68c']
const pickHue = (id) => hue[Math.floor(hash(id) * hue.length)]
const ease = (t) => t * t * (3 - 2 * t)
const mix = (x, y, t) => x + (y - x) * t

// Orthographic projection of an inclined disk. Rotation is around its normal,
// then pitch maps its depth to screen y. Hit testing follows the same projection.
export function planetarium(canvas, onChoose) {
  const ctx = canvas.getContext('2d')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const background = nebula(),
    textures = new Map()
  let width = 0,
    height = 0,
    frame,
    timer,
    state,
    targets = [],
    hover = '',
    yaw = 0,
    pitch = 0.71,
    zoom = 1
  let transition,
    highlight = 0,
    age = 0,
    last = 0
  const fingers = new Map()
  let moving = false,
    distance = 0
  function drawOrb(p, time) {
    const { x, y, color, r, star, id } = p
    const active = hover === id || state.selected === id
    const key = color + star
    if (!textures.has(key)) textures.set(key, orbTexture(color, star))
    ctx.save()
    ctx.translate(x, y)
    const pulse = 1 + (reduced.matches ? 0 : 0.045 * Math.sin(time * 1.6 + hash(id) * 78))
    ctx.globalAlpha *= active ? 1 : p.lum
    const radius = r * (active ? 1.16 : 1) * pulse
    const d = radius * 3.05
    ctx.lineWidth = 1
    ctx.strokeStyle = color + 'a8'
    function ring(start, end) {
      ctx.beginPath()
      ctx.ellipse(0, 0, radius * 1.88, radius * 0.48, -0.42, start, end)
      ctx.stroke()
    }
    if (p.rings) ring(Math.PI, tau)
    ctx.drawImage(textures.get(key), -d, -d, d * 2, d * 2)
    if (p.rings) ring(0, Math.PI)
    if (active || p.recent) {
      ctx.strokeStyle = active ? '#fff2c9' : color + '98'
      ctx.beginPath()
      ctx.arc(0, 0, radius + (active ? 6 : 4), 0, tau)
      ctx.stroke()
    }
    ctx.restore()
  }
  function label(p, boxes) {
    const active = hover === p.id || state.selected === p.id
    const name = Array.from(p.name)
    const limit = active ? 19 : 8
    const text = name.slice(0, limit).join('') + (name.length > limit ? '…' : '')
    ctx.font = (active || p.center ? '600 14px' : '12px') + ' system-ui,sans-serif'
    const w = ctx.measureText(text).width + 14
    const x = clamp(p.x, w / 2 + 4, width - w / 2 - 4)
    const y = p.y + p.r + 18
    if (
      y > height - 11 ||
      y < 12 ||
      (!active &&
        !p.center &&
        (boxes.some((b) => Math.abs(b.x - x) < (w + b.w) / 2 && Math.abs(b.y - y) < 23) ||
          targets.some((t) => Math.abs(t.y - y) < t.r + 6 && Math.abs(t.x - x) < w * 0.5 + t.r)))
    )
      return
    boxes.push({ x, y, w })
    ctx.fillStyle = active ? '#213858f5' : '#071329a3'
    ctx.beginPath()
    ctx.roundRect(x - w / 2, y - 10, w, 20, 8)
    ctx.fill()
    ctx.fillStyle = active || p.center ? '#ffe8c5' : '#d6e5f7'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(text, x, y + 0.5)
    p.label = { x, y, w }
  }
  function draw(now) {
    if (!state || !width || !height) return
    const delta = Math.min(0.06, (now - last) / 1000)
    last = now
    if (!reduced.matches && !fingers.size && !hover) age += delta
    const time = reduced.matches ? 0 : age
    const t = transition && !reduced.matches ? ease(clamp((now - transition.start) / 680, 0, 1)) : 1
    const subject = state.owner
    const cx = width * 0.5,
      cy = height * 0.5
    const center = transition?.center
    const originX = mix(center?.x ?? cx, cx, t),
      originY = mix(center?.y ?? cy, cy, t)
    const scale = zoom * (0.35 + 0.65 * t)
    const size = Math.min(width * 0.42, (height * 0.415) / Math.cos(pitch), height * 0.72)
    const padding = 25 + (1 - t) * 75
    ctx.drawImage(
      background,
      -padding + Math.sin(yaw) * 18,
      -padding + Math.sin(pitch) * 12,
      width + padding * 2,
      height + padding * 2,
    )
    if (t < 1) {
      ctx.strokeStyle = '#dce7ff3b'
      ctx.beginPath()
      for (let i = 0; i < 105; i++) {
        const a = i * 2.4,
          d = ((i % 12) + 1) * 3 * (1 + t * 11)
        const x = Math.sin(a) * d,
          y = Math.cos(a) * d
        ctx.moveTo(originX + x, originY + y)
        ctx.lineTo(originX + x * (1 + 0.27 * (1 - t)), originY + y * (1 + 0.27 * (1 - t)))
      }
      ctx.stroke()
    }
    const nodes = [],
      rings = [],
      links = []
    const unit = clamp(size / 320, 0.6, 1.18)
    const system = state.nodes
    function project(obj, radius, theta, z = 0) {
      const a = theta + yaw
      const y = radius * Math.sin(a)
      obj.x = originX + Math.cos(a) * radius * size * scale
      obj.y = originY + (y * Math.cos(pitch) - z * Math.sin(pitch)) * size * scale
      obj.z = y * Math.sin(pitch) + z * Math.cos(pitch)
      obj.r = Math.max(3.4, obj.r * unit * Math.sqrt(scale) * (1 + obj.z * 0.18))
      nodes.push(obj)
    }
    if (subject) {
      project(
        { id: subject.cid, name: subject.name, star: true, center: true, r: 30, color: pickHue(subject.cid), lum: 1 },
        0,
        0,
      )
      // Pack orbits according to their circumference, keeping each record on
      // the same orbit as the date slider reveals newer memories.
      const count = Math.max(1, Math.ceil((Math.sqrt(1 + system.length) - 1) / 1.35))
      let index = 0
      for (let k = 0; k < count; k++) {
        const end = Math.round((system.length * (k + 1) * (k + 2)) / (count * (count + 1)))
        const radius = count === 1 ? 0.74 : 0.34 + (0.64 * k) / (count - 1)
        const begin = index
        rings.push(radius)
        for (; index < end; index++) {
          const n = system[index]
          if (!n.visible) continue
          const a =
            ((index - begin) * tau) / (end - begin) +
            k * 2.399 +
            hash(subject.cid) * tau +
            (time * 0.031) / (0.55 + radius)
          project(
            {
              ...n,
              r: (7 + n.importance * 1.55) * clamp(4.6 / count, 0.46, 1.35),
              rings: n.important || n.kind === 'letter',
            },
            radius,
            a,
          )
        }
      }
      const important = nodes.filter((n) => n.promise).sort((a, b) => a.at.localeCompare(b.at))
      for (let i = 1; i < important.length; i++)
        links.push({ a: important[i - 1].id, b: important[i].id, kind: 'promise' })
    } else {
      const compact = system.length < 4
      system.forEach((n, i) => {
        if (!n.visible) return
        const radius = system.length === 1 ? 0 : compact ? 0.62 : Math.sqrt((i + 0.55) / system.length)
        project(
          { ...n, r: clamp(7 + Math.sqrt(n.total) * 2, 8, 21), star: true, rings: n.group, color: pickHue(n.id) },
          radius,
          compact ? (tau * i) / system.length : i * 2.39996 + time * 0.007,
          (hash(n.id) - 0.5) * 0.26,
        )
      })
      links.push(...state.links)
    }
    const byId = new Map(nodes.map((p) => [p.id, p]))
    const selected = byId.get(state.selected)
    const fly = selected && !reduced.matches ? ease(clamp((now - highlight) / 490, 0, 1)) : Number(!!selected)
    const dx = selected ? (cx - selected.x) * fly * 0.58 : 0,
      dy = selected ? (cy - selected.y) * fly * 0.58 : 0
    for (const p of nodes) {
      p.x += dx
      p.y += dy
      if (p === selected) p.r *= 1 + fly * 1.25
    }
    ctx.globalAlpha = 0.25 + 0.75 * t
    for (const radius of rings) {
      const r = radius * size * scale
      ctx.strokeStyle = '#b6d5ff46'
      ctx.lineWidth = 0.85
      ctx.beginPath()
      ctx.ellipse(originX + dx, originY + dy, r, r * Math.cos(pitch), 0, 0, tau)
      ctx.stroke()
    }
    for (const link of links) {
      const a = byId.get(link.a),
        b = byId.get(link.b)
      if (!a || !b) continue
      const focused = hover === a.id || hover === b.id
      const promise = link.kind === 'promise'
      ctx.strokeStyle = promise
        ? '#ffe3a6b8'
        : focused
          ? '#ffe5bdcd'
          : hover
            ? '#9ecafe19'
            : link.kind === 'member'
              ? '#bea4fc48'
              : '#98deff55'
      ctx.lineWidth = focused || promise ? 1.4 : 0.85
      if (link.kind === 'member') ctx.setLineDash([3, 5])
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      ctx.lineTo(b.x, b.y)
      ctx.stroke()
      ctx.setLineDash([])
    }
    targets = nodes.filter((p) => p.x >= 0 && p.x <= width && p.y >= 0 && p.y <= height).sort((a, b) => a.z - b.z)
    for (const p of targets) drawOrb(p, time)
    const boxes = []
    const weight = (p) => (p.id === hover ? 999 : p.id === state.selected ? 888 : p.center ? 777 : p.r * p.lum)
    for (const p of [...targets].sort((a, b) => weight(b) - weight(a))) {
      if (weight(p) < 700 && (subject || zoom < 0.79 || boxes.length > Math.max(4, width / 55))) continue
      label(p, boxes)
    }
    ctx.globalAlpha = 1
  }
  function render() {
    clearTimeout(timer)
    cancelAnimationFrame(frame)
    if (document.hidden || !state) return
    const now = performance.now()
    draw(now)
    if (reduced.matches) return
    if ((transition && now - transition.start < 700) || now - highlight < 520 || fingers.size)
      frame = requestAnimationFrame(render)
    else
      timer = setTimeout(() => {
        frame = requestAnimationFrame(render)
      }, 56)
  }
  function resize() {
    const dpr = Math.min(2, devicePixelRatio)
    width = canvas.clientWidth
    height = canvas.clientHeight
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    render()
  }
  function locate(e) {
    const rect = canvas.getBoundingClientRect()
    return { x: e.clientX - rect.left, y: e.clientY - rect.top }
  }
  function hit({ x, y }) {
    let best,
      score = Infinity
    for (const p of targets) {
      const d = Math.hypot(x - p.x, y - p.y)
      const l = p.label
      if (d <= Math.max(15, p.r + 5) && d < score) {
        best = p
        score = d
      } else if (!best && l && Math.abs(x - l.x) < l.w / 2 && Math.abs(y - l.y) < 11) best = p
    }
    return best
  }
  function span() {
    const [a, b] = fingers.values()
    return Math.max(1, Math.hypot(a.x - b.x, a.y - b.y))
  }
  function magnify(factor) {
    zoom = clamp(zoom * factor, 0.65, 3)
    render()
  }
  canvas.onpointerdown = (e) => {
    if (e.button !== 0) return
    canvas.setPointerCapture(e.pointerId)
    fingers.set(e.pointerId, locate(e))
    moving = fingers.size > 1
    if (moving) distance = span()
  }
  canvas.onpointermove = (e) => {
    const p = locate(e),
      prior = fingers.get(e.pointerId)
    if (!prior) {
      const id = hit(p)?.id ?? ''
      if (id !== hover) {
        hover = id
        canvas.style.cursor = id ? 'pointer' : 'grab'
        render()
      }
      return
    }
    const x = p.x - prior.x,
      y = p.y - prior.y
    if (!moving && Math.hypot(x, y) < 4) return
    fingers.set(e.pointerId, p)
    moving = true
    hover = ''
    if (fingers.size > 1) {
      const next = span()
      magnify(next / distance)
      distance = next
    } else {
      yaw += x * 0.009
      pitch = clamp(pitch + y * 0.005, 0.1, 1.23)
      render()
    }
  }
  canvas.onpointerup = (e) => {
    if (!fingers.delete(e.pointerId) || moving) return
    const p = hit(locate(e))
    if (p) onChoose(p.id)
  }
  canvas.onpointercancel = canvas.onlostpointercapture = (e) => fingers.delete(e.pointerId)
  canvas.onpointerleave = () => {
    hover = ''
    render()
  }
  canvas.onwheel = (e) => {
    e.preventDefault()
    magnify(Math.exp(-clamp(e.deltaY, -160, 160) * 0.0016))
  }
  function reset() {
    yaw = 0
    pitch = 0.71
    zoom = 1
    hover = ''
    render()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  document.addEventListener('visibilitychange', render)
  reduced.addEventListener('change', render)
  return {
    reset,
    magnify,
    update(next) {
      const changed = state?.owner?.cid !== next.owner?.cid
      if (changed) transition = { start: performance.now(), center: targets.find((n) => n.id === next.owner?.cid) }
      if (state?.selected !== next.selected) highlight = performance.now()
      state = next
      if (changed) reset()
      else render()
    },
    dispose() {
      document.removeEventListener('visibilitychange', render)
      reduced.removeEventListener('change', render)
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.onpointerdown = canvas.onpointermove = canvas.onpointerup = canvas.onpointerleave = canvas.onwheel = null
      canvas.onpointercancel = canvas.onlostpointercapture = null
    },
  }
}
