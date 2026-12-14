// Seeded textures are generated only once per sky. All dots here are distant
// dust. Only the objects drawn by the projection layer are interactive records.
const tau = Math.PI * 2
function layer(width, height) {
  const el = document.createElement('canvas')
  el.width = width
  el.height = height
  return el.getContext('2d')
}
export function hash(s) {
  let n = 7
  for (const ch of s) n = Math.imul(n ^ ch.charCodeAt(0), 16777619)
  n = Math.imul(n ^ (n >>> 16), 0x7feb352d)
  n = Math.imul(n ^ (n >>> 15), 0x846ca68b)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}
function randomStream() {
  let seed = 3128
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}
function field(rand) {
  const grid = Float32Array.from({ length: 65536 }, rand)
  const at = (x, y) => grid[(x & 255) + ((y & 255) << 8)]
  const smooth = (x) => x * x * (3 - 2 * x)
  return (x, y) => {
    const i = Math.floor(x),
      j = Math.floor(y)
    const u = smooth(x - i),
      v = smooth(y - j)
    return (at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v
  }
}
function mist(c, x, y, r, color) {
  const g = c.createRadialGradient(x, y, 0, x, y, r)
  g.addColorStop(0, color)
  g.addColorStop(1, color.slice(0, 7) + '00')
  c.fillStyle = g
  c.fillRect(x - r, y - r, r * 2, r * 2)
}
export function nebula() {
  const rand = randomStream(),
    noise = field(rand)
  const w = 640,
    h = 450
  const c = layer(w, h),
    img = c.createImageData(w, h)
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const u = x / w,
        v = y / h
      let a = 0,
        b = 0
      for (let f = 4; f <= 256; f *= 2) {
        a += (noise(u * f, v * f) - 0.5) * Math.pow(4 / f, 0.83)
        b += (noise((u + 3) * f, (v + 1) * f) - 0.5) * Math.pow(4 / f, 0.76)
      }
      const band = Math.exp(-Math.pow((v + u * 0.47 - 0.73 + 0.24 * a + 0.07 * b) * 4.7, 2))
      const dust = band * Math.pow(Math.abs(a + 0.4 * b), 1.19)
      const n = (y * w + x) * 4,
        k = 1 - Math.min(1, Math.hypot(u - 0.5, v - 0.52) * 1.52)
      img.data[n] = 8 + 13 * k + band * (12 + 28 * u) + dust * (42 + 85 * u)
      img.data[n + 1] = 15 + 16 * k + band * 12 + dust * (115 - 87 * u)
      img.data[n + 2] = 36 + 28 * k + band * 40 + dust * 153
      img.data[n + 3] = 255
    }
  c.putImageData(img, 0, 0)
  const sky = layer(w * 2, h * 2)
  sky.drawImage(c.canvas, 0, 0, w * 2, h * 2)
  sky.globalCompositeOperation = 'lighter'
  mist(sky, 985, 235, 416, '#812b582e')
  mist(sky, 270, 666, 410, '#186d9c48')
  for (let i = 0; i < 5700; i++) {
    const x = rand() * w * 2,
      y = rand() * h * 2
    const r = rand() ** 7
    sky.globalAlpha = 0.19 + rand() * 0.65
    if (r > 0.955) mist(sky, x, y, r * 5, '#66aaff8f')
    sky.fillStyle = i % 7 ? '#b9dfff' : '#ffdbb3'
    sky.fillRect(x, y, 0.51 + r, 0.51 + r)
  }
  return sky.canvas
}

function glint(c, x, y, r, ink) {
  c.fillStyle = ink
  c.beginPath()
  c.moveTo(x, y - r)
  c.quadraticCurveTo(x + 0.08 * r, y - 0.09 * r, x + 0.8 * r, y)
  c.quadraticCurveTo(x + 0.08 * r, y + 0.09 * r, x, y + r)
  c.quadraticCurveTo(x - 0.08 * r, y + 0.09 * r, x - 0.8 * r, y)
  c.quadraticCurveTo(x - 0.08 * r, y - 0.09 * r, x, y - r)
  c.fill()
}

function loadPortrait(url) {
  if (!url) return null
  return new Promise((resolve) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => resolve(null)
    image.src = url
  })
}

// 先尝试自定义头像。只在缺图时合成一次小图，星图和目录共用同一份裁切结果。
export async function groupAvatar(avatar, members) {
  if (avatar && (await loadPortrait(avatar))) return avatar
  const photos = await Promise.all(members.map((m) => loadPortrait(m.avatar)))
  const c = layer(128, 128)
  c.fillStyle = '#172039'
  c.fillRect(0, 0, 128, 128)
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  members.forEach((member, i) => {
    // 双人左右等分，三人左侧一位、右侧两位，四人各占一格。
    const single = members.length === 1
    const tall = members.length <= 2 || (members.length === 3 && i === 0)
    const x = members.length === 3 && i ? 64 : (i % 2) * 64
    const y = tall || i < 2 ? 0 : 64
    const w = single ? 128 : 64
    const h = tall ? 128 : 64
    // 略向圆心收拢，减少圆形裁剪切掉外侧的脸。
    const cx = x + w / 2 + (tall ? 0 : x ? -4 : 4)
    const cy = y + h / 2 + (tall ? 0 : y ? -4 : 4)
    c.save()
    c.beginPath()
    c.rect(x + 1, y + 1, w - 2, h - 2)
    c.clip()
    const img = photos[i]
    if (img) {
      // 窄长格缩小裁切倍率，保留两眼。上下少量留白只延展边缘像素。
      const scale = Math.max((w + 8) / img.naturalWidth, (tall && !single ? 104 : h + 8) / img.naturalHeight)
      const dw = img.naturalWidth * scale,
        dh = img.naturalHeight * scale
      const pad = (h - dh) / 2
      if (pad > 0) {
        c.drawImage(img, 0, 0, img.naturalWidth, 1, cx - dw / 2, y, dw, pad + 1)
        c.drawImage(img, 0, img.naturalHeight - 1, img.naturalWidth, 1, cx - dw / 2, y + h - pad - 1, dw, pad + 1)
      }
      c.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh)
    } else {
      c.fillStyle = ['#ffdfbc', '#c0dffc', '#e1d4ff', '#b6ebdf'][i]
      c.fillRect(x, y, w, h)
      c.fillStyle = '#2a2940'
      c.font = '700 ' + (single ? 56 : 36) + 'px system-ui,sans-serif'
      c.fillText(Array.from(member.name || '?')[0], cx, cy, w - 10)
    }
    c.restore()
  })
  return c.canvas.toDataURL()
}

// 画布只保留裁切后的小图，不在每次重绘时解码或缩放整张原图。
export function portraitCache(redraw) {
  const cache = new Map()
  function get(url) {
    if (!url) return
    if (!cache.has(url)) {
      cache.set(url, null)
      loadPortrait(url).then((img) => {
        if (!img || !cache.has(url)) return
        const c = layer(128, 128)
        const w = img.naturalWidth,
          h = img.naturalHeight,
          size = Math.min(w, h)
        c.drawImage(img, (w - size) / 2, (h - size) / 2, size, size, 0, 0, 128, 128)
        cache.set(url, c.canvas)
        redraw()
      })
    }
    return cache.get(url)
  }
  return { get, clear: () => cache.clear() }
}

export function drawPrimary(c, p, portrait, strength, time) {
  const phase = hash(p.id) * tau
  const pulse = 0.5 + 0.5 * Math.sin(time * 1.9 + phase)
  const { color } = p
  const scale = Math.min(1, p.r / 20)
  const r = p.r / scale
  c.save()
  c.translate(p.x, p.y)
  c.scale(scale, scale)
  c.save()
  c.globalCompositeOperation = 'lighter'
  const light = p.lum * (0.4 + 0.6 * scale)
  c.globalAlpha *= (light + (1 - light) * strength) * (0.68 + 0.28 * pulse)
  mist(c, 0, 0, r * (2.6 + 0.55 * pulse), color + '73')
  mist(c, 0, 0, r * 1.66, color + 'b8')
  c.rotate(0.12 * Math.sin(time * 0.55 + phase))
  const ray = 1.82 + 0.45 * pulse
  glint(c, 0, 0, r * (ray + (2.4 - ray) * strength), color + 'bc')
  c.restore()
  function arc(radius, ink, start = 0, end = tau) {
    c.beginPath()
    c.arc(0, 0, radius, start, end)
    c.strokeStyle = ink
    c.stroke()
  }
  // 整个星环位于头像背后，中间留空，即使群头像有透明区域也不会透出环线。
  if (p.group) {
    c.save()
    c.beginPath()
    c.rect(-2 * r, -2 * r, 4 * r, 4 * r)
    c.moveTo(r + 2, 0)
    c.arc(0, 0, r + 2, 0, tau)
    c.clip('evenodd')
    c.beginPath()
    c.ellipse(0, 0, r * 1.68, r * 0.46, -0.44, 0, tau)
    c.strokeStyle = '#ffdf99'
    c.lineWidth = Math.max(1.4, 0.8 / scale)
    c.stroke()
    c.restore()
  }
  c.save()
  c.beginPath()
  c.arc(0, 0, r, 0, tau)
  c.clip()
  if (portrait) c.drawImage(portrait, -r, -r, 2 * r, 2 * r)
  else {
    const fill = c.createLinearGradient(-r, -r, r, r)
    fill.addColorStop(0, color)
    fill.addColorStop(1, '#fff4dc')
    c.fillStyle = fill
    c.fill()
    c.fillStyle = '#2a2940'
    c.font = '700 ' + Math.round(r * 0.91) + 'px system-ui,sans-serif'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillText(Array.from(p.name || '?')[0], 0, 0, r * 1.55)
  }
  c.restore()
  c.lineWidth = 1.5
  arc(r, '#fff8e9')
  c.lineWidth = 1
  arc(r + 3, color)
  const start = phase + time * (p.center ? 0.87 : 0.56)
  if (p.recent) arc(r + 7, color + 'bf')
  if (strength) {
    c.save()
    c.globalAlpha *= strength
    arc(r + 7, '#ffe399')
    c.restore()
  }
  arc(r + 7, color + 'c8', start - 1.9, start)
  const x = Math.cos(start) * (r + 7),
    y = Math.sin(start) * (r + 7)
  mist(c, x, y, 8, color)
  glint(c, x, y, 4 + 2 * pulse, '#fffbea')
  const edge = (r + (p.group ? 6 : 3)) * 0.71
  glint(c, edge, -edge, p.group ? 3 + 4 * pulse ** 3 : 5 + 7 * pulse ** 3, '#fff3c4')
  c.restore()
}

export function orbTexture(color) {
  const c = layer(256, 256)
  c.translate(128, 128)
  c.globalCompositeOperation = 'lighter'
  mist(c, 0, 0, 128, color + '42')
  mist(c, 0, 0, 76, color + '5d')
  c.globalCompositeOperation = 'source-over'
  const g = c.createRadialGradient(-14, -19, 1, -6, -6, 50)
  g.addColorStop(0, '#fffdf3')
  g.addColorStop(0.21, color)
  g.addColorStop(0.78, '#182142')
  g.addColorStop(1, color)
  c.fillStyle = g
  c.beginPath()
  c.arc(0, 0, 42, 0, tau)
  c.fill()
  c.clip()
  const rand = randomStream()
  c.rotate(-0.36)
  for (let i = 0; i < 60; i++) {
    c.globalAlpha = rand() * 0.125
    c.fillStyle = rand() > 0.3 ? '#fffbed' : color
    c.fillRect(-44, rand() * 84 - 42, 88, rand() * 4)
  }
  return c.canvas
}
