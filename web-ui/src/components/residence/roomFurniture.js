import { model } from './roomObjects.js'

const wood = 0xac6544,
  oak = 0xe0a066,
  walnut = 0x653942,
  gold = 0xe9ab47,
  leaf = 0x467b55
const milk = 0xffe8bc,
  navy = 0x35465b,
  cream = 0xfff4d1,
  red = 0xc85745
const library = [0xc94f41, 0xd99639, 0xbdd6bd, 0x345674, 0xe9bb77, 0x4c8785, 0xefcc9c]
export const themes = [
  { wall: 0xffd59d, panel: 0x407b7a, linen: 0xcc6554, accent: 0x558c88 },
  { wall: 0xeed2ad, panel: 0x586285, linen: 0xe9a64d, accent: 0x657e9d },
  { wall: 0xf4d9bb, panel: 0x637452, linen: 0xb76364, accent: 0x689571 },
  { wall: 0xefc5a5, panel: 0x964e56, linen: 0x5a91a0, accent: 0xad6262 },
]

export function furnish(style) {
  const { wall, panel, linen, accent } = style
  return model((box, oval, tube) => {
    function plant(x, y, z, s) {
      tube(red, x, y + 0.19 * s, z, 0.197 * s, 0.381 * s, 0.27 * s)
      tube(oak, x, y + 0.373 * s, z, 0.292 * s, 0.077 * s)
      tube(walnut, x, y + 0.421 * s, z, 0.246 * s, 0.03 * s)
      for (let i = 0; i < 11; i++) {
        const a = i * 2.4
        const reach = (0.065 + 0.13 * (i % 3)) * s
        oval(
          [0x426951, 0x5b9358, 0x8fbb62][i % 3],
          x + Math.cos(a) * reach,
          y + (0.72 + 0.064 * (i % 4)) * s,
          z + Math.sin(a) * reach,
          0.096 * s,
          0.38 * s,
          0.106 * s,
          -0.31 - 0.315 * (i % 3),
          0,
          -a,
        )
      }
    }
    function bookStack(x, y, z, n) {
      for (let i = 0; i < n; i++) {
        const turn = 0.08 * Math.sin(i * 31 + z)
        box(library[(n + i) % 7], x, y + 0.05 + i * 0.109, z, 0.46, 0.106, 0.32, 0.012, 0, 0, turn)
        box(milk, x, y + 0.05 + i * 0.109, z + 0.01, 0.419, 0.066, 0.32, 0, 0, 0, turn)
      }
    }
    // Layered foundation, tongue-and-groove floor and painted wainscot.
    box(walnut, 0, -0.27, 0, 8.51, 0.38, 5.65, 0.082)
    box(wood, 0, -0.088, 0, 8.57, 0.126, 5.69, 0.042)
    box(gold, 0, -0.298, 0, 8.54, 0.038, 5.68)
    for (let j = 0; j < 15; j++) {
      const join = 1.51 * Math.sin(j * 3.84)
      for (const s of [-1, 1]) {
        const width = 4.15 - s * join
        box(
          [0xd99763, 0xe4a169, 0xeeb274, 0xe9a269][(j + s + 5) % 4],
          join + (s * width) / 2,
          -0.024,
          (j - 7) * 0.365,
          width - 0.012,
          0.071,
          0.356,
          0.009,
        )
      }
    }
    box(wall, 0, 1.795, -2.653, 8.44, 3.59, 0.188)
    box(wall, -4.139, 1.795, 0, 0.188, 3.59, 5.43)
    box(panel, 0, 0.574, -2.53, 8.28, 1.13, 0.11)
    box(panel, -4.021, 0.58, 0, 0.095, 1.16, 5.47)
    for (let j = -10; j <= 10; j++) box(accent, j * 0.398, 0.554, -2.453, 0.052, 1.107, 0.048)
    for (let j = -6; j <= 6; j++) box(accent, -3.951, 0.554, j * 0.409, 0.059, 1.109, 0.055)
    for (const y of [0.093, 1.142, 3.569]) {
      box(wood, 0, y, -2.51, 8.54, 0.133, 0.295, 0.018)
      box(wood, -4.039, y, 0.04, 0.247, 0.133, 5.539, 0.018)
    }
    for (const x of [-4, 4.102]) box(wood, x, 1.78, -2.519, 0.17, 3.54, 0.219)
    box(wood, -4.029, 1.778, 2.679, 0.236, 3.61, 0.196)
    // Central bay window, deep sill and cotton curtains.
    box(walnut, 0, 2.16, -2.4, 3.224, 2.343, 0.194)
    for (const x of [-1.472, -0.505, 0.505, 1.472]) box(oak, x, 2.171, -2.125, 0.072, 2.138, 0.07)
    for (const y of [1.217, 3.193]) box(oak, 0, y, -2.08, 3.044, 0.071, 0.118)
    for (const x of [-0.99, 0.99]) box(oak, x, 2.515, -2.127, 0.984, 0.071, 0.054)
    box(wood, 0, 1.145, -2.068, 3.526, 0.111, 0.664, 0.021)
    box(walnut, 0, 3.317, -1.855, 3.871, 0.057, 0.074)
    for (const s of [-1, 1]) oval(gold, s * 1.957, 3.315, -1.855, 0.083, 0.083, 0.083)
    // Bookcase, novels and drawers.
    box(walnut, -2.921, 1.591, -2.253, 1.993, 3.17, 0.425)
    for (const x of [-3.874, -1.969]) box(wood, x, 1.576, -2.038, 0.107, 3.148, 0.474)
    for (let j = 0; j < 6; j++) {
      const y = 0.664 + j * 0.493
      box(oak, -2.921, y, -2.04, 1.962, 0.09, 0.573)
      if (j === 5) break
      for (let k = 0; k < 13; k++) {
        const h = 0.26 + 0.129 * Math.abs(Math.sin(k * 1.716 + j)),
          x = -3.76 + k * 0.139
        const c = library[(j * 4 + k * 3) % 7]
        box(c, x, y + 0.044 + h / 2, -1.991, 0.125, h, 0.36)
        if (k % 3 !== 2) box(milk, x, y + 0.143, -1.805, 0.12, 0.035, 0.014)
      }
    }
    for (const x of [-3.374, -2.458]) {
      box(wood, x, 0.334, -1.981, 0.864, 0.516, 0.414, 0.026)
      oval(gold, x, 0.339, -1.74, 0.068, 0.052, 0.05)
    }
    // The key rack sits above the bed, opposite the pinboard.
    box(walnut, 2.98, 2.51, -2.43, 2.04, 1.54, 0.2, 0.052)
    box(oak, 2.98, 2.51, -2.302, 1.95, 1.444, 0.113, 0.036)
    box(wood, 2.98, 2.34, -2.22, 1.84, 0.98, 0.075, 0.05)
    box(walnut, 2.98, 3.265, -2.38, 2.12, 0.095, 0.38, 0.04)
    box(walnut, -3.94, 2.176, 0.718, 0.122, 1.778, 2.013)
    box(0xbc7646, -3.851, 2.176, 0.718, 0.093, 1.623, 1.862)
    for (let j = 0; j < 5; j++) {
      const z = 0.118 + 0.309 * j,
        y = 2.146 + 0.319 * Math.sin(j * 4)
      box(j % 2 ? milk : cream, -3.789, y, z, 0.027, 0.55, 0.404, 0, 0, 0.11 * Math.cos(j * 3))
      box(library[j], -3.764, y + 0.045, z, 0.026, 0.311, 0.321, 0, 0, 0.11 * Math.cos(j * 3))
      oval(red, -3.719, y + 0.228, z, 0.041, 0.049, 0.042)
    }
    // Reading sofa and braided rug.
    box(panel, 0, 0.297, -1.35, 2.88, 0.51, 1.107, 0.147)
    box(accent, 0, 0.73, -1.779, 2.782, 0.883, 0.289, 0.115, -0.01, -0.09)
    for (const s of [-1, 1]) {
      box(accent, 1.302 * s, 0.556, -1.33, 0.282, 0.678, 1.101, 0.105)
      box(accent, 0.568 * s, 0.543, -1.26, 1.087, 0.225, 0.839, 0.092)
      box(s > 0 ? linen : milk, 0.778 * s, 0.871, -1.382, 0.537, 0.528, 0.255, 0.101, 0.141 * s, -0.24)
    }
    for (const [i, c] of [panel, milk, linen, milk, accent].entries()) {
      oval(c, 0, 0.018 + i * 0.009, 0.678, 2.003 - 0.098 * i, 0.015, 1.39 - 0.091 * i)
    }
    for (let i = 0; i < 27; i++) {
      const a = (i * Math.PI * 2) / 27
      oval(milk, Math.cos(a) * 1.542, 0.071, 0.678 + Math.sin(a) * 0.949, 0.032, 0.006, 0.032)
    }
    tube(walnut, 0.033, 0.254, 0.118, 0.42, 0.417, 0.513)
    tube(oak, 0.033, 0.495, 0.118, 0.651, 0.091)
    bookStack(-0.15, 0.54, 0.124, 2)
    // The doorway runner stays in place when residents pick up their slippers.
    box(walnut, 0, 0.044, 2.277, 4.13, 0.051, 0.883, 0.025)
    box(milk, 0, 0.074, 2.277, 4.054, 0.02, 0.804, 0.009)
    box(0x785b4d, 0, 0.087, 2.277, 3.976, 0.013, 0.733)
    for (const s of [-1, 1])
      for (let j = -5; j <= 5; j++) box(oak, 2.11 * s, 0.039, 2.277 + j * 0.071, 0.121, 0.039, 0.045)
    // Desk

    for (const s of [-1, 1])
      for (const v of [-1, 1]) box(walnut, -3.357 + s * 0.422, 0.443, 0.264 + v * 0.905, 0.096, 0.89, 0.099)
    box(oak, -3.39, 0.983, 0.264, 1.211, 0.18, 2.225, 0.036)
    bookStack(-3.31, 1.08, 1.009, 3)
    tube(navy, -3.477, 1.121, -0.407, 0.197, 0.098)
    tube(walnut, -3.477, 1.434, -0.407, 0.038, 0.642)
    tube(gold, -3.477, 1.793, -0.407, 0.332, 0.364, 0.159)
    // Keep a fixed floor plan as schedules change.
    {
      const x = 3.022,
        y = 0,
        z = -1.106
      const duvet = linen
      for (const s of [-1, 1])
        for (const v of [-1, 1]) {
          box(wood, x + s * 0.785, y + 0.438, z + v * 1.123, 0.093, 0.856, 0.089, 0.022)
          oval(gold, x + s * 0.785, y + 0.882, z + v * 1.123, 0.08, 0.08, 0.08)
        }
      box(walnut, x, y + 0.27, z, 1.731, 0.198, 2.417, 0.053)
      box(oak, x, y + 0.599, z - 1.125, 1.563, 0.643, 0.139, 0.049)
      box(cream, x, y + 0.492, z, 1.587, 0.31, 2.261, 0.103)
      box(milk, x, y + 0.694, z - 0.743, 1.177, 0.23, 0.559, 0.111)
      box(duvet, x, y + 0.631, z + 0.359, 1.638, 0.277, 1.617, 0.114)
      box(cream, x, y + 0.759, z - 0.268, 1.633, 0.092, 0.209, 0.041)
      for (let j = 1; j < 4; j++) box(milk, x, y + 0.767, z + 0.543 + j * 0.123, 1.533, 0.019, 0.046)
    }
    plant(-3.412, 0.023, 2.076, 1.06)
    box(wood, 3.37, 0.37, 1.949, 1.206, 0.729, 0.888, 0.047)
    box(oak, 3.37, 0.776, 1.949, 1.282, 0.092, 0.934, 0.025)
    for (const y of [0.235, 0.539]) {
      box(oak, 3.37, y, 2.414, 1.051, 0.244, 0.055, 0.014)
      oval(walnut, 3.37, y, 2.476, 0.062, 0.047, 0.033)
    }
    plant(3.616, 0.829, 1.843, 0.883)
    tube(walnut, 3.042, 0.877, 1.974, 0.171, 0.102)
    tube(gold, 3.042, 1.035, 1.974, 0.041, 0.29)
    tube(0xb1865f, 3.042, 1.22, 1.974, 0.213, 0.257, 0.124)
  })
}

export function frontPanel(sign, lit) {
  return model((box, oval) => {
    box(0xf4cf9a, 0, 1.75, 0, 4.212, 3.67, 0.22)
    for (const y of [0, 3.489]) box(walnut, 0, y, 0.15, 4.206, 0.176, 0.24)
    for (const x of [-1.99, 1.99]) box(wood, x, 1.75, 0.154, 0.17, 3.57, 0.182)
    box(walnut, 0, 1.891, 0.152, 2.966, 2.326, 0.155)
    box(lit ? 0xffd581 : 0x668098, 0, 1.881, 0.26, 2.732, 2.125, 0.088)
    box(wood, 0, 1.881, 0.322, 0.081, 2.185, 0.091)
    box(wood, 0, 2.369, 0.322, 2.775, 0.083, 0.091)
    box(walnut, 0, 0.725, 0.376, 3.131, 0.131, 0.49)
    for (let k = -6; k <= 6; k++) oval(k % 2 ? leaf : 0x598564, k * 0.198, 0.906, 0.474, 0.178, 0.179, 0.164)
    box(red, 0, 0.703, 0.518, 2.894, 0.368, 0.302)
    box(gold, -sign * 1.769, 1.58, 0.178, 0.1, 0.527, 0.15, 0.05)
  })
}
