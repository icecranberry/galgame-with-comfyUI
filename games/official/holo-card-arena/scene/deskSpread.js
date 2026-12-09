// A near-overhead tabletop: the middle print sits on top, the wings overlap
// inwards. Both renderers use the same composition and exchange timing.
const deskPitch = -.28
// Normal-space clearance includes both the UR print layers and the contact
// shadow. Keep hover inside this gap instead of passing through the next card.
const layerGap = .24
const slots = [
  { x: -3.38, y: -.14, layer: 0, roll: .16 },
  { x: -1.72, y: .25, layer: layerGap, roll: -.07 },
  { x: .08, y: -.26, layer: layerGap * 2, roll: .035 },
  { x: 1.86, y: .19, layer: layerGap, roll: -.14 },
  { x: 3.44, y: -.05, layer: 0, roll: .10 },
].map(({ layer, ...pose }) => ({
  ...pose, x: pose.x + .14, z: Math.tan(deskPitch) * pose.y + layer / Math.cos(deskPitch),
  pitch: deskPitch, yaw: 0, scale: 1.4,
}))
export const deskExitEnd = .30
export const deskExchangeEnd = .78
export const deskShuffle = { x: 0, y: -2.18, z: 0 }
export const deskSlot = (index, count) => slots[2 + index - Math.floor(count / 2)]
export const deskFrame = count => ({ width: count >= 4 ? 11.4 : count >= 2 ? 8.6 : 6.8, height: 5.7 })
const clamp = x => Math.max(0, Math.min(1, x))
const smooth = x => { const t = clamp(x); return t * t * (3 - 2 * t) }
const out = x => 1 - (1 - clamp(x)) ** 3

export function deskHoverPose(slot, focus, pointerPitch = 0, pointerYaw = 0) {
  const f = clamp(focus), lift = f * .016
  // The full enter/leave path stays inside the original layer, even while
  // adjacent cards are easing in opposite directions during rapid hovering.
  const bounded = value => Math.max(-1, Math.min(1, value))
  return {
    x: slot.x,
    y: slot.y - Math.sin(deskPitch) * lift,
    z: slot.z + Math.cos(deskPitch) * lift,
    pitch: slot.pitch + bounded(pointerPitch / .11) * f * .004,
    yaw: slot.yaw + bounded(pointerYaw / .18) * f * .004,
    roll: slot.roll * (1 - f * .08),
    scale: slot.scale * (1 + f * .01),
  }
}

export function deskDeparture(time, pose, index) {
  const gather = smooth(time / .19), slide = smooth((time - .12) / .18)
  return {
    x: pose.x * (1 - gather) - 12 * slide,
    y: pose.y * (1 - gather) - .12 * gather,
    roll: pose.roll * (1 - gather) + .035 * index * gather,
  }
}

export function deskArrival(time, pose, index, count) {
  const visible = time >= .16
  const enter = out((time - .16) / .30)
  const spread = smooth((time - .32 - Math.abs(index - Math.floor(count / 2)) * .025) / .36)
  return {
    visible,
    x: 12 * (1 - enter) + pose.x * spread,
    y: -.12 + (pose.y + .12) * spread,
    roll: .035 * index * (1 - spread) + pose.roll * spread,
  }
}
