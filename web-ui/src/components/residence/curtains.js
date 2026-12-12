import * as T from 'three'

// Drapes hang from sliding carriers. Each horizontal pleat stores extra length
// in depth as it gathers. The hem and the rows below the rail are free masses.
const nx = 20,
  ny = 14,
  pitch = nx + 1,
  step = 1 / 60,
  width = 1.77,
  span = 1.32,
  drop = 1.955
const clamp = T.MathUtils.clamp
// Weave and stitched edging travel with the cloth's UVs through every fold.
function linen() {
  const fabric = document.createElement('canvas')
  fabric.width = fabric.height = 512
  const ctx = fabric.getContext('2d')
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, 512, 512)
  for (let i = 0; i < 512; i += 3) {
    ctx.fillStyle = 'rgba(63,28,16,' + (0.025 + Math.random() * 0.062) + ')'
    ctx.fillRect(i, 0, 1, 512)
    ctx.fillRect(0, i, 512, 1)
  }
  ctx.fillStyle = '#a46d5688'
  for (const y of [9, 33, 36, 462, 465, 497]) ctx.fillRect(0, y, 512, 2)
  ctx.fillRect(499, 0, 2, 512)
  for (let x = 10; x < 512; x += 23) {
    ctx.save()
    ctx.translate(x, 481)
    ctx.rotate(Math.PI / 4)
    ctx.fillRect(-5, -5, 10, 10)
    ctx.restore()
  }
  const tex = new T.CanvasTexture(fabric)
  tex.colorSpace = T.SRGBColorSpace
  return tex
}
function drape(side) {
  const geo = new T.PlaneGeometry(1, 1, nx, ny)
  const cloth = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ side: T.DoubleSide, map: linen(), roughness: 0.96, vertexColors: true }),
  )
  cloth.frustumCulled = false
  cloth.castShadow = true
  const pos = geo.attributes.position
  const x = pos.array,
    prev = x.slice(),
    base = x.slice(),
    colors = x.slice()
  const links = []
  const tint = new T.Color()
  let open, target, hold
  function design() {
    const run = width - open * span
    const pleat = Math.sqrt(Math.max(0.01, 2.32 ** 2 - run * run)) / 20
    for (let j = 0; j <= ny; j++)
      for (let i = 0; i <= nx; i++) {
        const n = 3 * (j * pitch + i)
        base[n] = side * (width - (i / nx) * run)
        base[n + 1] = 3.31 - (drop * j) / ny
        base[n + 2] = -1.855 + pleat * Math.sin((i * Math.PI) / 2)
      }
  }
  for (let j = 0; j <= ny; j++)
    for (let i = 0; i <= nx; i++) {
      const n = j * pitch + i
      const link = (m, len, strength) => links.push([n * 3, m * 3, len, strength])
      const dx = 2.32 / nx,
        dy = drop / ny
      if (i) link(n - 1, dx, 0.8)
      if (j) link(n - pitch, dy, 0.95)
      if (j && i) link(n - pitch - 1, Math.hypot(dx, dy), 0.28)
      if (j && i < nx) link(n - pitch + 1, Math.hypot(dx, dy), 0.28)
      if (j > 1) link(n - 2 * pitch, 2 * dy, 0.34)
      const brightness = j === ny - 1 || j === 1 || i === nx ? 1.42 : j === ny || j === 0 ? 0.7 : 1
      tint
        .set(brightness === 1.42 ? 0xffcf7c : 0xffffff)
        .multiplyScalar(brightness)
        .toArray(colors, n * 3)
    }
  geo.setAttribute('color', new T.BufferAttribute(colors, 3))
  function reset() {
    design()
    x.set(base)
    prev.set(base)
  }
  function configure(value, color, instant) {
    cloth.material.color.set(color)
    if (hold && !instant) return
    target = value
    if (instant || open == null) {
      open = target
      hold = null
      reset()
    }
  }
  function pin() {
    for (let n = 0; n < 3 * pitch; n++) x[n] = base[n]
    if (hold) {
      const { index, point } = hold
      x[index] = point.x
      x[index + 1] = point.y
      x[index + 2] = point.z
    }
  }
  function simulate(t, wind) {
    open += (target - open) * (hold ? 0.46 : 0.18)
    if (Math.abs(open - target) < 0.001) open = target
    design()
    const gust = wind * (0.68 + 0.27 * Math.sin(t * 2.8 + side) + 0.17 * Math.cos(t * 4.7))
    for (let j = 1; j <= ny; j++)
      for (let i = 0; i <= nx; i++) {
        const n = 3 * (j * pitch + i),
          v = j / ny
        const force = gust * (0.32 + (0.68 * i) / nx) * v * (1 + 0.24 * Math.cos(i * 0.36 - t * 2.5 + v * 1.8))
        for (let k = 0; k < 3; k++) {
          const a = n + k,
            old = x[a]
          const accel =
            k === 0
              ? (base[a] - old) * 67 + force * 6
              : k === 1
                ? -9.81 + (base[a] - old) * 11
                : (base[a] - old) * 47 + force * 33
          x[a] = old + (old - prev[a]) * 0.954 + accel * step * step
          prev[a] = old
        }
      }
    for (let p = 0; p < 5; p++) {
      pin()
      for (const [a, b, len, weight] of links) {
        const u = x[b] - x[a],
          v = x[b + 1] - x[a + 1],
          w = x[b + 2] - x[a + 2]
        const s = 0.5 * weight * (1 - len / Math.sqrt(u * u + v * v + w * w + 1e-8))
        x[a] += u * s
        x[a + 1] += v * s
        x[a + 2] += w * s
        x[b] -= u * s
        x[b + 1] -= v * s
        x[b + 2] -= w * s
      }
      for (let n = pitch * 3; n < x.length; n += 3) {
        x[n] = side * clamp(x[n] * side, -0.02, 1.915)
        x[n + 1] = Math.max(1.24, x[n + 1])
        x[n + 2] = clamp(x[n + 2], -1.995, -0.84)
      }
    }
    pin()
  }
  function grab(point) {
    let index = 0,
      dist = Infinity
    for (let i = 3 * pitch; i < x.length; i += 3) {
      const d = (point.x - x[i]) ** 2 + (point.y - x[i + 1]) ** 2
      if (d < dist) {
        dist = d
        index = i
      }
    }
    const initial = open,
      origin = point.x
    hold = { index, point: new T.Vector3().fromArray(x, index) }
    return {
      move(hit) {
        if (!hold) return
        target = clamp(initial + ((hit.x - origin) * side) / span, 0, 1)
        hold.point.set(side * clamp(hit.x * side, 0, width), clamp(hit.y, 1.28, 3.24), -1.65)
      },
      release() {
        hold = null
        return target < 0.09 ? 0 : target > 0.91 ? 1 : target
      },
    }
  }
  function sync() {
    pos.needsUpdate = true
    geo.computeVertexNormals()
    geo.computeBoundingSphere()
  }
  return {
    cloth,
    configure,
    simulate,
    sync,
    grab,
    get open() {
      return open
    },
  }
}

export function makeCurtains(root) {
  const panels = [drape(-1), drape(1)]
  root.add(...panels.map((p) => p.cloth))
  let last = 0,
    remaining = 0,
    until = 0,
    drag = null
  function configure(settings, color, instant, now) {
    panels.forEach((panel, i) => panel.configure(settings[i ? 'right' : 'left'], color, instant))
    until = now + 1600
  }
  function animate(now, wind, reduced) {
    const running = !!drag || now < until || wind > 0
    remaining += Math.min(0.08, Math.max(0, (now - last) * 0.001))
    last = now
    if (running) {
      while (remaining >= step) {
        panels.forEach((panel) => panel.simulate((now - remaining * 1000) / 1000, reduced ? 0 : wind))
        remaining -= step
      }
      panels.forEach((panel) => panel.sync())
    } else remaining = 0
    return running && !reduced
  }
  function start(ray, local) {
    const hit = ray.intersectObjects(
      panels.map((p) => p.cloth),
      false,
    )[0]
    if (!hit) return false
    const index = Number(hit.object === panels[1].cloth)
    drag = { index, handle: panels[index].grab(local) }
    return true
  }
  return {
    configure,
    animate,
    start,
    get aperture() {
      return (panels[0].open + panels[1].open) / 2
    },
    move(point) {
      drag?.handle.move(point)
    },
    end() {
      if (!drag) return null
      const patch = { [drag.index ? 'right' : 'left']: drag.handle.release() }
      drag = null
      return patch
    },
  }
}
