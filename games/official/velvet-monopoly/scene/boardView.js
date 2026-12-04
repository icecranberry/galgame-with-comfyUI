import { TILE_COUNT, W, D, place, lotPlace, lotTop, outward } from './atelier.js'
import { islandOutline } from './islandShape.js'

export function cameraAim(focused, inspected, tall) {
  if (focused != null) {
    const [x, z] = place(focused)
    return { x: x * 0.42, z: z * 0.42, zoom: 1.18 }
  }
  if (inspected == null) return { x: 0, z: 0, zoom: 1 }
  const [x, z] = place(inspected)
  return { x, z, zoom: tall ? 3.2 : 2.15 }
}

export function viewFrame(w, h, scoresBottom = 0) {
  const tall = w / h < 0.94
  const yaw = (tall ? Math.PI / 2 : 0) + (6.5 * Math.PI) / 180
  const elevation = ((tall ? 55 : 42) * Math.PI) / 180
  const top = tall
    ? Math.min(110, h * 0.13)
    : Math.min(h * 0.31, Math.max(Math.min(104, h * 0.126), scoresBottom + 24 + h * 0.014))
  const bottom = tall ? Math.min(118, h * 0.145) : Math.min(108, h * 0.125)
  // Fit both the playable plateau and the deeper front cliff. The latter may
  // extend below the control band, but its rocky silhouette stays within frame.
  const sy = Math.sin(yaw),
    cy = Math.cos(yaw),
    se = Math.sin(elevation),
    ce = Math.cos(elevation)
  const vertical = (x, y, z) => (x * sy + z * cy) * se - y * ce
  const coast = islandOutline()
  const halfWidth = Math.max(...coast.map(([x, z]) => Math.abs(x * cy - z * sy) + 0.1))
  const skyline = Array.from({ length: TILE_COUNT }, (_, i) => {
    const [x, z] = lotPlace(i)
    return vertical(x, lotTop + 1.74, z) - 0.25 * se
  })
  const highest = Math.min(...skyline)
  const lawn = Math.max(...coast.map(([x, z]) => vertical(x, 0.459, z)))
  const rock = Math.max(...coast.map(([x, z]) => vertical(x * 0.96, -2.05, z * 0.96)))
  const footMargin = Math.max(10, h * 0.017)
  const unit = Math.min(
    (w * 0.485) / halfWidth,
    (h - top - bottom) / (lawn - highest),
    (h - top - footMargin) / (rock - highest),
  )
  const lowOrigin = top - highest * unit
  const highOrigin = Math.min(h - bottom - lawn * unit, h - footMargin - rock * unit)
  return {
    tall,
    yaw,
    elevation,
    unit,
    centerY: (lowOrigin + highOrigin) / 2,
  }
}

// Some opaque child frames expose a density of one on a high-density phone.
// A two-sample pixel grid on compact portrait boards keeps the printed type sharp.
export function boardPixelRatio(w, h) {
  return Math.min(2, Math.max(window.devicePixelRatio || 1, w <= 600 && h > w ? 2 : 1))
}

// Shrink pawns ~20% vs previous proportions and offset single pawns toward the
// outer band / safe top corner so tile titles and prices remain 100% readable.
// Multi-pawn tiles stagger cleanly in the upper rim without face overlap.
export function pawnSlot(state, seat, tile, tall) {
  const peers = (state?.players || []).flatMap((p, i) => (i === seat || p.position === tile ? [i] : []))
  const slot = Math.max(0, peers.indexOf(seat)),
    count = peers.length
  const width = tall ? D : W,
    depth = tall ? W : D
  const [dxOut, dzOut] = outward(tile)
  const su = tall ? -dzOut : dxOut
  const sv = tall ? dxOut : dzOut

  let u = 0,
    v = 0
  if (count === 1) {
    if (Math.abs(su) > 0.5 && Math.abs(sv) < 0.3) {
      // Side columns: anchor near the outer-lower bridge edge so neither this tile's text
      // nor the neighboring tile above is touched.
      u = Math.sign(su) * width * 0.42
      v = depth * 0.25
    } else if (sv < -0.5) {
      // Top row: anchor on the outer top candy ribbon.
      u = width * 0.3
      v = -depth * 0.34
    } else if (sv > 0.5) {
      // Bottom row: anchor along the upper-right lawn edge above title & price.
      u = width * 0.33
      v = -depth * 0.3
    } else {
      // Corner tiles: anchor in the upper outer corner away from badge & title.
      u = Math.sign(su || 1) * width * 0.33
      v = -depth * 0.3
    }
  } else if (count === 2) {
    u = (slot === 0 ? -0.3 : 0.3) * width
    v = -depth * 0.31
  } else if (count === 3) {
    const spots = [
      [-0.34, -0.35],
      [0.02, -0.36],
      [0.34, -0.25],
    ]
    u = spots[slot][0] * width
    v = spots[slot][1] * depth
  } else {
    const spots = [
      [-0.35, -0.36],
      [0.03, -0.36],
      [0.35, -0.24],
      [-0.17, -0.15],
    ]
    u = spots[slot][0] * width
    v = spots[slot][1] * depth
  }

  const [x, z] = place(tile)
  return {
    x: x + (tall ? v : u),
    z: z + (tall ? -u : v),
    scale: count === 1 ? 1.16 : count === 2 ? 0.9 : 0.72,
  }
}

export const titleText = (text) => {
  const chars = [...String(text || '')]
  return chars.length <= 7 ? chars.join('') : chars.slice(0, 6).join('') + '…'
}
