import * as T from 'three'
import { model } from './roomObjects.js'
import { makeCurtains } from './curtains.js'

const clamp = T.MathUtils.clamp
const W = 384,
  H = 256

function surface(root, w, h, transparent = false) {
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  map.generateMipmaps = false
  map.minFilter = T.LinearFilter
  const mesh = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map, transparent, depthWrite: !transparent }),
  )
  root.add(mesh)
  return { ctx, mesh, map }
}

// Precipitation outside, individual beads on the glass. Coalescing drops
// conserve area; large drops break free and accelerate down the pane.
function makeGlass(root) {
  const view = surface(root, 3, 2.06)
  view.mesh.position.set(0, 2.18, -2.238)
  const glass = surface(root, 2.96, 2.015, true)
  glass.mesh.position.set(0, 2.196, -2.179)
  const precipitation = Array.from({ length: 168 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    depth: 0.35 + Math.random() * 0.95,
  }))
  let drops = [],
    last = 0,
    lastOpening,
    weatherKey
  function drop(large = false) {
    return { x: Math.random() * W, y: Math.random() * H, r: large ? 3.4 : Math.random() * 2.7 + 0.7, v: 0 }
  }
  function draw(at, day, sky, open, flash, minute) {
    const key = [sky.text, day, sky.fog, sky.breeze, minute].join('/')
    const dt = clamp((at - last) / 1000, 0, 0.105)
    if (key !== weatherKey) {
      weatherKey = key
      drops = Array.from({ length: 80 }, (_, i) => drop(i % 11 === 0))
    } else if (at >= last && at - last < 54 && flash === 0 && open === lastOpening) return
    lastOpening = open
    last = at
    const c = view.ctx,
      t = at / 1000
    const gradient = c.createLinearGradient(0, 0, 0, H)
    gradient.addColorStop(0, day ? (sky.cloud ? '#516d91' : '#4699d3') : '#191e50')
    gradient.addColorStop(1, day ? (sky.cloud ? '#b5cad2' : '#ffe0a1') : '#99698d')
    c.fillStyle = gradient
    c.fillRect(0, 0, W, H)
    if (!sky.cloud) {
      c.fillStyle = day ? '#fff1ae' : '#fff3d9'
      c.beginPath()
      c.arc(day ? 68 + (minute / 1440) * 270 : 281, 65, 27, 0, Math.PI * 2)
      c.fill()
      if (!day) for (let i = 0; i < 40; i++) c.fillRect((i * 41) % W, (i * 77) % 150, 2, 2)
    } else {
      for (let i = 0; i < 15; i++) {
        c.fillStyle = 'rgba(225,235,246,.13)'
        c.beginPath()
        c.ellipse(((i * 124 + t * sky.breeze * 14) % 620) - 120, 12 + ((i * 31) % 98), 122, 23, 0, 0, Math.PI * 2)
        c.fill()
      }
    }
    for (let row = 0; row < 2; row++)
      for (let i = 0; i < 14; i++) {
        const x = i * 31 - row * 13,
          y = 115 + row * 47 + ((i * 181 + row * 27) % 67)
        c.fillStyle = day ? ['#608598', '#466278'][row] : ['#3a3c60', '#232c4b'][row]
        c.fillRect(x, y, 30, H - y)
        for (let j = 0; j < 6; j++)
          if ((j * 7 + i * 13) % 5 > 1) {
            c.fillStyle = day ? '#99b5ba' : '#ffcd84'
            c.fillRect(x + 6 + (j % 2) * 13, y + 8 + Math.floor(j / 2) * 14, 6, 8)
          }
      }
    if (sky.rain || sky.snow) {
      c.strokeStyle = '#d0f0ff91'
      c.fillStyle = '#ffffffdd'
      c.lineWidth = 0.96
      c.beginPath()
      for (const p of precipitation) {
        const v = p.depth * (sky.snow ? 36 : 340)
        const y = (p.y + v * t) % H
        const x = (p.x + W + Math.sin(t + p.x) * (sky.snow ? 10 : 1) + v * t * sky.breeze * 0.45) % W
        if (sky.snow) {
          c.moveTo(x + 2 * p.depth, y)
          c.arc(x, y, 2 * p.depth, 0, 2 * Math.PI)
        } else {
          c.moveTo(x, y)
          c.lineTo(x + 6 * p.depth * sky.breeze, y + 12 * p.depth)
        }
      }
      if (sky.snow) c.fill()
      else c.stroke()
    }
    if (flash) {
      c.fillStyle = 'rgba(208,221,255,' + flash + ')'
      c.fillRect(0, 0, W, H)
    }
    view.map.needsUpdate = true
    const g = glass.ctx
    g.clearRect(0, 0, W, H)
    g.save()
    if (open > 0) {
      g.beginPath()
      g.rect(0, 0, W * (0.666 - open / 3), H)
      g.rect(W * 0.666, 0, W / 3 + 1, H)
      g.clip()
    }
    if (sky.fog) {
      const frost = g.createRadialGradient(192, 116, 33, 192, 116, 200)
      frost.addColorStop(0, '#e0edff04')
      frost.addColorStop(1, '#e3f0ffdb')
      g.fillStyle = frost
      g.fillRect(0, 0, W, H)
    }
    if (sky.rain) {
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i]
        if (d.r >= 3) d.v = Math.min(184, d.v + dt * (d.r * 31))
        d.y += d.v * dt
        if (d.y > H + 10) {
          drops[i] = drop()
          drops[i].y = 0
          continue
        }
        for (let j = i + 1; j < drops.length; j++) {
          const b = drops[j]
          if ((b.x - d.x) ** 2 + (b.y - d.y) ** 2 < (d.r + b.r) ** 2) {
            d.r = Math.hypot(d.r, b.r)
            drops[j] = drop()
          }
        }
        g.fillStyle = '#263951a8'
        g.beginPath()
        g.ellipse(d.x, d.y, d.r, d.r * 1.28 + d.v * 0.034, 0, 0, Math.PI * 2)
        g.fill()
        g.fillStyle = '#efffffec'
        g.fillRect(d.x - d.r * 0.6, d.y - d.r, d.r * 1.05, d.r * 0.9)
      }
    }
    g.restore()
    glass.map.needsUpdate = true
  }
  return draw
}

function makeSun(root) {
  const sun = surface(root, 4.6, 3.6, true)
  sun.mesh.material.blending = T.AdditiveBlending
  sun.mesh.position.set(0, 0.087, 0.675)
  sun.mesh.rotation.x = -Math.PI / 2
  const c = sun.ctx
  const grad = c.createLinearGradient(0, 0, 0, H)
  grad.addColorStop(0, '#ffce70aa')
  grad.addColorStop(0.7, '#ffdb94aa')
  grad.addColorStop(1, '#ffca7100')
  c.fillStyle = grad
  for (let x = 0; x < 3; x++) for (let y = 0; y < 7; y++) c.fillRect(x * 128 + 3, y * 37 + 2, 118, 30)
  for (let i = 0; i < 62; i++) {
    c.globalCompositeOperation = 'destination-out'
    c.fillStyle = '#0009'
    c.beginPath()
    c.ellipse((i * 27) % 152, (i * 41) % 217, 6, 14, i * 0.8, 0, Math.PI * 2)
    c.fill()
  }
  sun.map.needsUpdate = true
  const points = new T.BufferGeometry()
  const a = new Float32Array(108)
  for (let i = 0; i < a.length; i++) a[i] = (Math.random() - 0.5) * 2.24
  points.setAttribute('position', new T.BufferAttribute(a, 3))
  const dust = new T.Points(
    points,
    new T.PointsMaterial({ size: 0.031, color: 0xffecb1, transparent: true, depthWrite: false }),
  )
  root.add(dust)
  return (time, hour, strength) => {
    dust.visible = sun.mesh.visible = strength > 0.03
    const direction = (hour - 12) * 0.155
    sun.mesh.rotation.z = direction * 0.35
    sun.mesh.position.x = direction + Math.sin(time * 0.00061) * 0.055
    sun.mesh.material.opacity = strength * 0.67
    dust.material.opacity = strength * 0.77
    dust.rotation.y = time * 0.00013
    dust.position.set(direction, 1.4 + Math.sin(time * 0.001) * 0.13, -0.61)
  }
}

export function makeClimate(root) {
  const curtains = makeCurtains(root)
  const drawGlass = makeGlass(root),
    sun = makeSun(root)
  const sash = model((box) => {
    for (const x of [-0.49, 0.49]) box(0xe0a066, x, 2.18, -2.082, 0.07, 2.073, 0.11)
    box(0xe0a066, 0, 2.515, -2.082, 1, 0.071, 0.117)
    box(0xd79840, 0.433, 2.038, -2.014, 0.065, 0.231, 0.068, 0.021)
  })
  root.add(sash)
  const light = new T.PointLight(0xbcd5ff, 0, 9)
  light.position.set(0, 2.32, -1.02)
  root.add(light)
  const localRay = new T.Ray(),
    inverse = new T.Matrix4(),
    point = new T.Vector3()
  const plane = new T.Plane(new T.Vector3(0, 0, 1), 1.87)
  function localPoint(ray) {
    inverse.copy(root.matrixWorld).invert()
    localRay.copy(ray.ray).applyMatrix4(inverse)
    return localRay.intersectPlane(plane, point)
  }
  let settings,
    hour,
    sky,
    day,
    open = 0,
    last = 0,
    active = false
  function configure(data, theme, instant, now) {
    settings = data.windowState
    sky = data.sky
    hour = data.clock ? Number(data.clock.slice(0, 2)) + Number(data.clock.slice(3)) / 60 : new Date().getHours()
    day = hour >= 6 && hour < 18
    if (instant) open = Number(settings.open)
    curtains.configure(settings, theme.linen, instant, now)
  }
  function animate(now, reduced) {
    const time = reduced ? 1000 : now
    const dt = Math.min(0.09, (now - last) / 1000)
    last = now
    const goal = Number(settings.open)
    open = reduced || Math.abs(goal - open) < 0.004 ? goal : open + (goal - open) * (1 - Math.exp(-dt * 8))
    sash.position.x = -open * 0.974
    const moving = curtains.animate(now, open * sky.breeze, reduced)
    const flash = sky.storm && !reduced ? Math.pow(Math.max(0, Math.cos((time - 3700) * 0.00076)), 200) : 0
    const clear = sky.sun && day
    const aperture = curtains.aperture
    light.intensity = aperture * ((day ? 1.6 : 0.3) + (clear ? 4 : 0) + flash * 16)
    light.color.set(flash > 0.11 ? 0xc3ddff : clear ? 0xffdf94 : 0xaac8ff)
    sun(time, hour, clear ? aperture : 0)
    drawGlass(time, day, sky, open, flash, Math.round(hour * 60))
    active =
      !reduced &&
      (moving || open !== goal || sky.rain || sky.snow || sky.storm || clear || (sky.cloud && sky.breeze > 0))
  }
  return {
    configure,
    animate,
    get active() {
      return active
    },
    grab(ray) {
      const p = localPoint(ray)
      return p && curtains.start(ray, p)
    },
    move(ray) {
      const p = localPoint(ray)
      if (p) curtains.move(p)
    },
    release: curtains.end,
    isGlass(ray) {
      const p = localPoint(ray)
      return p && Math.abs(p.x) < 1.49 && p.y > 1.2 && p.y < 3.2
    },
  }
}
