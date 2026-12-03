import { W, D, lotTop, lotPlace, trackTop, place, outward } from './atelier.js'
import { pawnSlot, titleText } from './boardView.js'

export function labelOccluders(stage) {
  const { state, frame } = stage
  const pixelScale = stage.pixelScale ?? stage.s
  const blocks = []
  const rect = (x, y, z, halfWidth, above, below) => {
    const p = stage.screen(x, y, z)
    blocks.push([
      p.x - halfWidth * pixelScale,
      p.y - above * pixelScale,
      p.x + halfWidth * pixelScale,
      p.y + below * pixelScale,
    ])
  }
  state.players.forEach((p, seat) => {
    const { x, z, scale } = pawnSlot(state, seat, p.position, frame.tall)
    rect(x, trackTop + 0.012 + scale * 0.455, z, 0.277 * scale, 0.282 * scale, 0.31 * scale)
    const head = stage.screen(x, trackTop + 0.012 + scale * 0.455, z)
    const face = pixelScale * scale * 0.422
    if (seat === 0) {
      const w = Math.max(15, Math.min(30, face * 0.8))
      const h = Math.max(9, Math.min(13, face * 0.31))
      const cx = head.x - face * 0.1, cy = head.y + face * 0.5
      blocks.push([cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2])
    }
    if (seat === state.active) {
      const w = Math.max(12, Math.min(20, face * 0.48))
      const h = w * 0.84
      const cy = head.y - face * 0.58 - h * 0.38
      blocks.push([head.x - w / 2, cy - h / 2 - 2, head.x + w / 2, cy + h / 2 + 2])
    }
  })
  stage.lots?.forEach((lot, i) => {
    if (!lot.level) return
    const [x, z] = lotPlace(i)
    const top = lot.roofHeight
    // A roof or a banner on the near side can project onto the street behind it.
    rect(x, lotTop + top * 0.63, z, 0.36, top * 0.24, 0.22)
    const anchor = lot.model.userData.flagAnchor
    if (!anchor) return
    rect(
      x + (frame.tall ? anchor.z : anchor.x),
      lotTop + anchor.y,
      z + (frame.tall ? -anchor.x : anchor.z),
      anchor.width * 0.67,
      anchor.height * 0.59,
      anchor.height * 0.6,
    )
  })
  return blocks
}

export function tileLayoutPlans(tile, tall) {
  const [ox, oz] = outward(tile.id)
  const outer = tall ? -oz : ox
  const side = Math.abs(outer) > 0.5 && Math.abs(tall ? ox : oz) < 0.3
  const center = 0.5 - (side ? Math.sign(outer) * 0.115 : 0)
  const w = side ? 0.62 : 0.8
  const title = tall ? 0.525 : 0.512
  const plateH = tall ? 0.17 : 0.218
  const defaultPlate = 0.921 - plateH
  return [
    [0.5, title, 0.89, 0.5, defaultPlate, 0.78, plateH],
    ...(side ? [[center, title, 0.65, center, defaultPlate, w, plateH]] : []),
    [center, 0.435, side ? 0.62 : 0.87, center, 0.575, w, 0.155],
    [center, 0.389, side ? 0.62 : 0.84, center, 0.511, w, 0.15],
    [0.28, 0.48, 0.41, 0.734, 0.414, 0.445, 0.16],
    [0.72, 0.48, 0.41, 0.266, 0.414, 0.445, 0.16],
    [center, 0.596, side ? 0.62 : 0.87, center, 0.325, w, 0.155],
    [0.5, 0.645, 0.88, 0.5, 0.765, 0.71, 0.15],
  ]
}

export function tileLabelLayout(stage, tile, blocks) {
  const { tall } = stage.frame
  const plans = tileLayoutPlans(tile, tall)
  const [x, z] = place(tile.id)
  const cw = (tall ? D : W) - 0.16,
    cd = (tall ? W : D) - 0.16
  const project = (u, v) => {
    const h = (u - 0.5) * cw,
      d = (v - 0.5) * cd
    return stage.screen(x + (tall ? d : h), trackTop + 0.004, z + (tall ? -h : d))
  }
  function overlap(cx, cy, width, height) {
    const corners = [
      project(cx - width / 2, cy - height / 2),
      project(cx + width / 2, cy - height / 2),
      project(cx - width / 2, cy + height / 2),
      project(cx + width / 2, cy + height / 2),
    ]
    const left = Math.min(...corners.map((p) => p.x)),
      right = Math.max(...corners.map((p) => p.x)),
      top = Math.min(...corners.map((p) => p.y)),
      bottom = Math.max(...corners.map((p) => p.y))
    let covered = 0
    for (const [l, t, r, b] of blocks)
      covered +=
        Math.max(0, Math.min(right, r) - Math.max(left, l)) *
        Math.max(0, Math.min(bottom, b) - Math.max(top, t))
    return covered / Math.max(1, (right - left) * (bottom - top))
  }
  let winner = 0,
    best = Infinity
  for (let i = 0; i < plans.length; i++) {
    const [tx, ty, tw, px, py, pw, ph] = plans[i]
    const textAspect = tall ? 1 : 554 / 768
    const titleWidth = Math.min(tw, 0.193 * textAspect * [...titleText(tile.name)].length)
    const titleHeight = tall ? 0.132 : 0.19
    const score = overlap(tx, ty, titleWidth, titleHeight) * 2 + overlap(px, py + ph * 0.5, pw * 0.92, ph * 0.85)
    if (score < best - 0.002) {
      winner = i
      best = score
    }
    if (best < 0.003) break
  }
  return { id: winner, values: plans[winner] }
}
