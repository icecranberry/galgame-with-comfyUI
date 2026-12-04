import { W, D } from './atelier.js'

// Smooth C1 shoreline expansion from 20-tile (5-step) to 28-tile (7-step) ring,
// preserving exact shoreline silhouette, cliffs, waterfalls and promenade offset.
export const expandX = (x) => x + Math.tanh(x * 0.6) * W
export const expandZ = (z) => z + Math.tanh(z * 0.75) * D

// Shoreline control points in board space. The shallow coves sit between streets.
const baseCoast = [
  [-6.7, -5.29],
  [-6.05, -5.84],
  [-5.05, -5.63],
  [-4.25, -5.48],
  [-3.2, -5.99],
  [-1.95, -5.74],
  [-0.44, -6.02],
  [0.58, -5.72],
  [1.64, -5.82],
  [2.92, -5.77],
  [4.08, -5.55],
  [5.14, -5.63],
  [6.35, -5.75],
  [7.05, -5.22],
  [7.3, -4.36],
  [6.88, -3.43],
  [7.36, -2.65],
  [7.46, -1.76],
  [7.25, -0.9],
  [7.34, 0.1],
  [7.49, 1.05],
  [7.4, 2.1],
  [7.13, 2.91],
  [7.0, 3.76],
  [7.19, 4.55],
  [6.85, 5.36],
  [6.12, 5.77],
  [5.29, 5.38],
  [4.72, 5.53],
  [4.06, 6.31],
  [3.46, 6.43],
  [2.87, 6.1],
  [2.12, 5.55],
  [1.42, 5.62],
  [0.58, 6.04],
  [-0.12, 5.97],
  [-0.95, 5.54],
  [-1.54, 5.57],
  [-2.5, 6.28],
  [-3.18, 6.37],
  [-3.79, 5.92],
  [-4.36, 5.83],
  [-5.14, 5.45],
  [-6.26, 5.68],
  [-6.95, 5.19],
  [-7.22, 4.45],
  [-7.05, 3.7],
  [-7.14, 2.84],
  [-7.43, 2.06],
  [-7.48, 1.23],
  [-7.17, 0.3],
  [-7.38, -0.68],
  [-7.51, -1.64],
  [-7.34, -2.53],
  [-7.02, -3.39],
  [-7.14, -4.36],
]
const coast = baseCoast.map(([x, z]) => [expandX(x), expandZ(z)])

function interpolate(a, b, c, d, t) {
  return b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * b - a - 3 * c + d)))
}

export function islandOutline() {
  const points = []
  const last = coast.length
  for (let i = 0; i < last; i++) {
    const previous = coast[(i + last - 1) % last]
    const start = coast[i],
      end = coast[(i + 1) % last],
      next = coast[(i + 2) % last]
    for (const t of [0, 0.5]) {
      points.push([0, 1].map((axis) => interpolate(previous[axis], start[axis], end[axis], next[axis], t)))
    }
  }
  return points
}

// The inner park stays below the porcelain track. The outer grounds meet every lot at 0.46.
export const TRACK_OUTER_X = 5.44 + W
export const TRACK_OUTER_Z = 3.88 + D

export function islandHeight(x, z) {
  const outsideTrack = Math.max(Math.abs(x) - TRACK_OUTER_X, Math.abs(z) - TRACK_OUTER_Z)
  const t = Math.min(1, Math.max(0, outsideTrack / 0.27))
  return 0.069 + 0.39 * t * t * (3 - 2 * t)
}

export const waterfallPath = [
  [expandX(-4.25), 0.482, expandZ(5.07)],
  [expandX(-4.26), 0.476, expandZ(5.44)],
  [expandX(-4.3), 0.472, expandZ(5.68)],
  [expandX(-4.38), 0.458, expandZ(5.83)],
  [expandX(-4.4), 0.393, expandZ(5.9)],
  [expandX(-4.41), 0.175, expandZ(5.937)],
  [expandX(-4.45), -0.26, expandZ(5.959)],
  [expandX(-4.47), -0.75, expandZ(5.971)],
  [expandX(-4.5), -1.34, expandZ(5.99)],
]
