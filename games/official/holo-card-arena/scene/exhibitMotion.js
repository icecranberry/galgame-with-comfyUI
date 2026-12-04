import { seedFor } from './print.js'

const fps = 240
const gravity = 145
export const flightEnd = 0.36
export const exchangeEnd = 1.15

// Launch height, normal velocity, lateral drift and spin are authored per card.
// Bake once. Playback only looks up poses, including when the renderer skips a frame.
const launches = [
  { start: .20, height: 3.1, speed: 1, drift: -.72, arc: .29, spin: -.44, restitution: .25, exitDelay: .025 },
  { start: .36, height: 3.9, speed: 4, drift: .46, arc: -.43, spin: .29, restitution: .16, exitDelay: .066 },
  { start: .245, height: 4.35, speed: 2, drift: .82, arc: .15, spin: .53, restitution: .22, exitDelay: 0 },
  { start: .32, height: 2.85, speed: 2, drift: -.32, arc: -.31, spin: -.24, restitution: .31, exitDelay: .042 },
  { start: .43, height: 4.65, speed: 3, drift: -.19, arc: .18, spin: .19, restitution: .17, exitDelay: .012 },
]

function bakeTrack(launch) {
  const { start, height, speed, drift, arc, spin, restitution, exitDelay } = launch
  const impactSpeed = Math.sqrt(speed * speed + 2 * gravity * height)
  const fallTime = (impactSpeed - speed) / gravity
  const hitTime = start + fallTime
  const arrival = [], departure = []
  let bounceStart = hitTime, reboundSpeed = impactSpeed * restitution
  for (let frame = 0; frame <= Math.ceil(exchangeEnd * fps); frame++) {
    const time = frame / fps
    const fall = Math.max(0, time - start)
    const afterHit = time - hitTime
    const landed = afterHit >= 0
    let distance, rotation
    const remaining = Math.max(0, 1 - fall / fallTime)
    if (!landed) {
      distance = height - speed * fall - 0.5 * gravity * fall * fall
      rotation = spin * remaining
    } else {
      // Resolve each ground crossing at its exact time, then apply restitution.
      while (reboundSpeed > .35 && time >= bounceStart + 2 * reboundSpeed / gravity) {
        bounceStart += 2 * reboundSpeed / gravity
        reboundSpeed *= restitution
      }
      const t = time - bounceStart
      distance = reboundSpeed > .35 ? Math.max(0, reboundSpeed * t - .5 * gravity * t * t) : 0
      rotation = -spin / fallTime / 31 * Math.sin(31 * afterHit) * Math.exp(-21 * afterHit)
    }
    // Tangential drift brakes to zero at contact, so the final strike follows the lid normal.
    const bend = remaining * remaining
    arrival.push({
      visible: time >= start, landed, distance, x: drift * bend, y: arc * bend,
      roll: rotation, pitch: -.42 * rotation, yaw: .65 * rotation,
      flash: landed ? Math.max(0, 1 - afterHit / .115) : 0,
      recoil: landed ? Math.sin(afterHit * 42) * Math.exp(-19 * afterHit) : 0,
    })
    if (frame <= Math.ceil(flightEnd * fps)) {
      const t = Math.max(0, time - exitDelay)
      departure.push({
        x: -(1.65 + drift * .6) * t - 4 * t * t,
        y: (4.1 + arc) * t - 1.9 * t * t,
        roll: (spin * 4.2 + .36) * t,
      })
    }
  }
  return { arrival, departure }
}

const tracks = launches.map(bakeTrack)
export function exhibitTracks(cards, hero) {
  const seed = seedFor(cards.map(card => card.id).join('|'))
  let wing = seed % 4
  const step = seed & 4 ? 1 : 3
  return cards.map((_, index) => {
    if (index === hero) return tracks[4]
    const track = tracks[wing]
    wing = (wing + step) % 4
    return track
  })
}

function sample(frames, elapsed) {
  return frames[Math.min(frames.length - 1, Math.max(0, Math.round(elapsed * fps)))]
}
export const flyOut = (elapsed, track) => sample(track.departure, elapsed)
export const dropIn = (elapsed, track) => sample(track.arrival, elapsed)
