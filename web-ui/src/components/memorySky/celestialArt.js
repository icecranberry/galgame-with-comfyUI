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
      img.data[n] = 6 + 10 * k + band * 14 + dust * (42 + 85 * u)
      img.data[n + 1] = 12 + 13 * k + band * 10 + dust * (115 - 87 * u)
      img.data[n + 2] = 30 + 24 * k + band * 28 + dust * 153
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
export function orbTexture(color, star) {
  const c = layer(256, 256)
  c.translate(128, 128)
  c.globalCompositeOperation = 'lighter'
  mist(c, 0, 0, 128, color + (star ? '64' : '42'))
  mist(c, 0, 0, 76, color + (star ? 'ad' : '5d'))
  if (star) {
    for (let i = 0; i < 8; i++) {
      c.fillStyle = color + (i % 2 ? '48' : 'a1')
      c.beginPath()
      c.moveTo(-4, 0)
      c.lineTo(0, i % 2 ? 58 : 124)
      c.lineTo(4, 0)
      c.fill()
      c.rotate(Math.PI / 4)
    }
  }
  c.globalCompositeOperation = 'source-over'
  const g = c.createRadialGradient(-14, -19, 1, -6, -6, 50)
  g.addColorStop(0, '#fffdf3')
  g.addColorStop(star ? 0.47 : 0.21, star ? '#fff9e2' : color)
  g.addColorStop(0.78, star ? color : '#182142')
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
