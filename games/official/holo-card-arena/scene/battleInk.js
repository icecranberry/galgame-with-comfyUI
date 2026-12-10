import { CHROME_YELLOW, ELECTRIC_VIOLET, FOIL_SILVER, MAGENTA } from './palette.js'

export const SWORD_SILVER = '#eef4ff'
export const SHIELD_AMBER = '#ffb830'
export const ARROW_JADE = '#4be8c8'
export const ARCANE_CYAN = '#49d2ff'
export const ARCANE_GOLD = '#ffd24c'
export const ARCANE_WHITE = '#fff6d6'
export const GLASS_ICE = '#bcefff'
export const GLASS_DUST = '#eaf8ff'

const tau = Math.PI * 2
const point = (r, a, squash = 1) => [r * Math.cos(a), r * Math.sin(a) * squash]
const ring = (r, n = 32, angle = 0, squash = 1) =>
  Array.from({ length: n + 1 }, (_, i) => point(r, angle + i / n * tau, squash))
const star = (r, angle, tips = 4, inner = .31) =>
  Array.from({ length: 2 * tips + 1 }, (_, i) => point(i % 2 ? r * inner : r, angle + i * Math.PI / tips))
const gleam = (ink, path, color, width, alpha, fill = false) => ink(path, color, width, alpha, fill, true)
const curseRed = '#e62e8a'
const curseVoid = '#150628'

// Both stages use the same vector silhouettes, in card-sized units with Y pointing up.
export function castFocus(ink, pose, tier, cast, color, classId = '') {
  const secondary = cast.role === 'secondary'
  const cursed = classId === 'ex'
  const premium = !secondary && (tier === 'SSR' || tier === 'UR' || tier === 'burst')
  const tint = cursed ? ELECTRIC_VIOLET : cast.castStyle === 'support' ? CHROME_YELLOW : cast.castStyle === 'trick' ? MAGENTA : color
  const accent = cursed ? curseRed : MAGENTA
  const { progress, lift, weight, gesture } = pose
  const alpha = lift * weight
  const size = 1 + (secondary ? .18 : .46) * (1 - progress)
  const snap = Math.max(0, (progress - .84) / .16) ** 2
  for (let i = 0; i < (premium || cursed ? 2 : 1); i++) {
    const spin = i ? -gesture * .23 : (premium || cursed ? .16 * (1 - progress) : 0)
    const extent = size + .13 * i
    const rotate = ([x, y]) => [x * Math.cos(spin) - y * Math.sin(spin), x * Math.sin(spin) + y * Math.cos(spin)]
    for (const x of [-1,1]) for (const y of [-1,1]) {
      const cx = x * .83 * extent, cy = y * 1.15 * extent
      const corner = [[cx - x * .30, cy], [cx, cy], [cx, cy - y * .28]].map(rotate)
      ink(corner, i ? accent : tint, .065, alpha * .46)
      gleam(ink, corner, cursed && i ? '#f0c6ff' : FOIL_SILVER, .018, alpha * (.48 + .39 * snap))
    }
  }
  const cross = .13 + .14 * (1 - progress)
  gleam(ink, [[-cross, 0], [cross, 0]], FOIL_SILVER, .013, alpha * (.19 + .57 * snap))
  gleam(ink, [[0, -cross], [0, cross]], FOIL_SILVER, .013, alpha * (.19 + .57 * snap))
  if (cursed) {
    const hexScale = .92 + .26 * (1 - progress)
    const spin = progress * 1.15
    const seal = ring(hexScale, 4, spin).map(([x, y]) => [x * .86 + y * .14, y * 1.12])
    ink(seal, curseVoid, .085, alpha * .58)
    gleam(ink, seal, ELECTRIC_VIOLET, .024, alpha * (.62 + .35 * snap))
    gleam(ink, ring(hexScale * .84, 4, -spin * .8).map(([x, y]) => [x * .86 - y * .12, y * 1.08]), curseRed, .018, alpha * (.54 + .38 * snap))
    gleam(ink, ring(.92 + .18 * (1 - progress), 36, -progress * 2.4, .92), ELECTRIC_VIOLET, .016, alpha * (.42 + .45 * snap))
    for (let i = 0; i < 4; i++) {
      const a = i * tau / 4 + spin * .5
      const r0 = hexScale * 1.14, r1 = hexScale * .82
      gleam(ink, [point(r0, a), point(r1, a)], i % 2 ? curseRed : '#e3b8ff', .022, alpha * (.45 + .50 * snap))
    }
  }
  if (premium && !cursed) gleam(ink, ring(.83 + .24 * (1 - progress), 36, -progress * 3, .86), tint, .018, alpha * (.27 + .50 * snap))
  if (premium || cursed || cast.castStyle === 'support') {
    const count = cursed ? (premium ? 12 : 8) : (premium ? 10 : 5)
    for (let i = 0; i < count; i++) {
      const p = (progress * (cursed ? 2.4 : 2.1) + i * .38197) % 1
      const x = Math.cos(i * 2.4 + progress) * (.64 + p * .38), y = -1.07 + p * 2.24
      const glyph = cursed
        ? ring(.052 + .026 * snap, 4, p * 5).map(([u, v]) => [x + u, y + v])
        : star(.043 + .032 * snap, p * 7).map(([u, v]) => [x + u, y + v])
      gleam(ink, glyph, cursed ? (i % 2 ? curseRed : '#d29dff') : (i % 2 ? CHROME_YELLOW : tint), .015, alpha * Math.sin(p * Math.PI))
    }
  }
}

export function chargeInk(ink, style, progress, alpha) {
  if (style === 'magic') {
    const face = path => path.map(([x,y]) => [x*.47, y+x*.15])
    const angle = progress * .72
    const charged = Math.max(0, 1 - Math.abs(1 - progress) * 5)
    ink(face(ring(.71,40)), '#10476b', 0, alpha*.26, true)
    gleam(ink, face(ring(.73,40)), ARCANE_CYAN, .025, alpha)
    gleam(ink, face(ring(.53,36)), ARCANE_GOLD, .016, alpha*.80)
    gleam(ink, face(star(.50,angle,8,.71)), ARCANE_WHITE, .016, alpha*.82)
    for (let i=0; i<24; i++) {
      const a = i*tau/24 + angle
      gleam(ink, face([point(.62,a),point(i%3 ? .66 : .70,a)]), i%3 ? ARCANE_CYAN : ARCANE_WHITE, .014, alpha)
    }
    gleam(ink, face(star(.24,-angle)), ARCANE_WHITE, .018, alpha, true)
    gleam(ink, face(ring(.78 + .07 * charged,40)), ARCANE_WHITE, .022, alpha*charged)
  } else if (style === 'phase') {
    const skew = (path, stretch) => path.map(([x,y]) => [x * stretch + y * .26, y * .50])
    const open = Math.min(1, .35 + progress * .75)
    const pulse = Math.max(0, 1 - Math.abs(1 - progress) * 4)
    const rim = skew(ring(.84 * open, 4, progress * .42), 1.24)
    ink(rim, curseVoid, 0, alpha * .94, true)
    ink(skew(ring(.94 * open, 4, progress * .42), 1.28), '#260a47', .082, alpha * .65)
    gleam(ink, rim, ELECTRIC_VIOLET, .054, alpha)
    gleam(ink, skew(ring(.67 * open, 4, -progress * .36), 1.08), curseRed, .034, alpha)
    gleam(ink, skew(ring(.44 * open, 4, progress * .65), .92), '#f2d8ff', .018, alpha * (.75 + .25 * pulse))
    gleam(ink, skew(star(.62 * open, progress * .9, 4, .28), 1.15), ELECTRIC_VIOLET, .022, alpha * .86)
    gleam(ink, [[-.44 * open, .14], [-.15, -.07], [.08, .06], [.42 * open, -.15]], '#f0b8ff', .022, alpha * .88)
    for (const s of [-1, 0, 1]) {
      const x = s * .26 * open
      gleam(ink, [[x, -.12], [x * .55, -.42 - .16 * pulse], [0, -.58 - .18 * pulse]], s === 0 ? '#ffe0ff' : curseRed, s === 0 ? .024 : .016, alpha * .84)
    }
    if (pulse > .01) gleam(ink, skew(ring(.92 + .14 * pulse, 4, progress * .42), 1.28), '#ffe6ff', .026, alpha * pulse)
  } else {
    const shield = [[-.52,.60],[.38,.60],[.62,.34],[.49,-.32],[0,-.71],[-.49,-.32],[-.62,.34],[-.52,.60]]
    ink(shield, ELECTRIC_VIOLET, 0, alpha * .26, true)
    gleam(ink, shield, SHIELD_AMBER, .042, alpha * .74)
    gleam(ink, shield.map(([x,y]) => [x * .88,y * .88]), FOIL_SILVER, .022, alpha)
    gleam(ink, [[-.25,0],[0,.23],[.25,0],[0,-.23],[-.25,0]], FOIL_SILVER, .023, alpha)
  }
}

export function projectileInk(ink, style, flight, boosted, span = 1.2) {
  if (style === 'ranged') {
    const arrow = (offset, alpha) => {
      const shape = path => path.map(([x,y]) => [x - offset,y])
      ink(shape([[-.79,0],[.10,0]]), '#176b62', .074, .72 * alpha)
      gleam(ink, shape([[-.76,0],[.07,0]]), ARROW_JADE, .037, alpha)
      gleam(ink, shape([[-.14,0],[-.01,.071],[.135,0],[-.01,-.071]]), ARCANE_WHITE, 0, alpha, true)
      for (const s of [-1,1]) gleam(ink, shape([[-.82,s*.080],[-.63,s*.064],[-.52,0]]), ARROW_JADE, .020, .82 * alpha)
    }
    if (boosted && flight > .26) arrow(.32, .32)
    arrow(0, 1)
    return
  }
  if (style === 'reflect') {
    for (const offset of [0, .23, .46]) {
      gleam(ink, ring(.21, 4).map(([x,y]) => [x-offset,y*1.47]), SHIELD_AMBER, .040, 1-offset)
      gleam(ink, ring(.16, 4).map(([x,y]) => [x-offset,y*1.47]), FOIL_SILVER, .020, 1-offset)
    }
    return
  }
  if (style === 'phase') {
    const trail = Math.max(.75, flight * span)
    ink([[-trail, 0], [.22, 0]], curseVoid, .22, .88)
    gleam(ink, [[-trail, 0], [.26, 0]], ELECTRIC_VIOLET, .105, .86)
    gleam(ink, [[-trail * .92, 0], [.30, 0]], '#f6d8ff', .034, .98)
    const wedge = [[-.82, .03], [-.38, .22], [-.06, .24], [.36, 0], [-.06, -.24], [-.38, -.22], [-.82, .03]]
    ink(wedge, curseVoid, 0, .96, true)
    gleam(ink, wedge, ELECTRIC_VIOLET, .046, .95)
    gleam(ink, [[-.56, 0], [-.20, .11], [.22, 0], [-.20, -.11], [-.56, 0]], curseRed, .030, .94)
    for (const q of [.26, .64]) {
      const rx = -trail * q
      gleam(ink, ring(.26 * (1 - q * .3), 4, q * 2 + flight * 4).map(([u, v]) => [rx + u * .35, v * 1.45]),
        q < .5 ? curseRed : ELECTRIC_VIOLET, .026, .84)
    }
    for (const s of [-1, 1]) {
      const edge = Array.from({length: 10}, (_, i) => [-i * trail / 9, s * (.24 - i * .014) + .046 * Math.sin(i * 4.7 + flight * 24)])
      gleam(ink, edge, s < 0 ? curseRed : ELECTRIC_VIOLET, .028, .86)
      for (let i = 1; i < 5; i++) {
        const x = -i * trail * .22, y = s * (.26 + .06 * Math.sin(i * 4 + flight * 10))
        gleam(ink, [[x,y],[x-.09,y-.04]], '#dcb0ff', .016, 1 - i * .16)
      }
    }
    return
  }
  ink([[-.88,0],[-.30,.15],[.16,.095],[.29,0],[.16,-.095],[-.30,-.15]], '#176e9d', 0, .78, true)
  gleam(ink, [[-.76,0],[-.28,.081],[.24,0],[-.28,-.081]], ARCANE_CYAN, 0, .82, true)
  gleam(ink, [[-.50,0],[.015,.043],[.28,0],[.015,-.043]], ARCANE_WHITE, 0, .99, true)
  gleam(ink, star(.19, flight * 5), ARCANE_GOLD, .018, .86)
  for (const s of [-1, 1]) {
    gleam(ink, [[-.24,s*.14],[-.70,s*.14],[-.94,s*.23]], ARCANE_CYAN, .018, .77)
    gleam(ink, [[-.36,s*.21],[-.59,s*.21]], ARCANE_GOLD, .013, .63)
    for (let i=0; i<3; i++) {
      const x = -.43-i*.25, y = s*(.19+i*.045)
      gleam(ink, star(.043-i*.007,0).map(([u,v]) => [x+u,y+v]), ARCANE_WHITE, .011, .79-i*.17)
    }
  }
}

const crackBranches = Array.from({ length: 11 }, (_, i) => {
  const angle = (i + .19 * Math.sin(i * 712)) * tau / 11
  const [x, y] = point(1, angle)
  const edge = .96 / Math.max(Math.abs(x) / .775, Math.abs(y) / 1.085)
  const tip = point(edge, angle)
  const elbow = point(edge * .43, angle + Math.sin(i * 9) * .25)
  const kink = point(edge * .71, angle - .09)
  return [[[0,0], elbow, kink, tip], [elbow, point(edge * .72, angle + .23), point(edge * .89, angle + .31)],
    [kink, point(edge * .88, angle - .25)]]
}).flat()

export const glassShapes = [
  [[-.91,-.43],[1,-.27],[-.27,.84]],
  [[-.85,-.58],[.53,-.43],[.91,.69],[-.49,.36]],
  [[-.73,-.35],[.89,-.76],[.26,.88]],
]
const glassColors = ['#ffffff', '#e4f6ff', '#b8e8ff']
export function glassTint(card, index) {
  if (card.isFoil || card.rarity === 'SSR' || card.rarity === 'UR') {
    if (index % 13 === 0) return '#fff1cc'
    if (index % 11 === 0) return '#b8eff8'
  }
  return glassColors[index % glassColors.length]
}
export const glassGlint = rotation => Math.abs(Math.cos(rotation)) ** 6

export function knockoutCracks(ink, after, recovery) {
  const alpha = Math.max(0, 1 - recovery / .31)
  const spread = Math.min(1, .43 + after * 15)
  for (const branch of crackBranches) {
    const crack = branch.map(([x,y]) => [x * spread, y * spread])
    ink(crack, '#28344a', .024, alpha * .58)
    gleam(ink, crack, GLASS_ICE, .020, alpha * .67)
    gleam(ink, crack, '#ffffff', .011, alpha * .89)
  }
  for (let i=0; i<5; i++) {
    const a = i * 2.4
    gleam(ink, [point(.028,a), point(.16*spread,a+.12), point(.09*spread,a+.52)],
      i%2 ? GLASS_ICE : '#ffffff', 0, alpha*.63, true)
  }
}

export const wardOutline = [[-.60,1.09],[.60,1.09],[.79,.89],[.79,-.89],[.60,-1.09],
  [-.60,-1.09],[-.79,-.89],[-.79,.89],[-.60,1.09]]
export const wardCorners = [-1,1].flatMap(x => [-1,1].map(y =>
  [[.40*x,1.04*y],[.58*x,1.04*y],[.74*x,.87*y],[.74*x,.72*y]]))
export const wardOpacity = (age, reduced) => reduced ? .78 : .78 + .10 * Math.sin(age * 1.9)

export function shieldPulse(ink, after) {
  const p = Math.min(1, after * 3.8)
  const alpha = (1-p) ** 2
  gleam(ink, wardOutline.map(([x,y]) => [x*(1+p*.43),y*(1+p*.30)]), GLASS_ICE, .026, alpha*.78)
  for (const corner of wardCorners) gleam(ink, corner, '#ffffff', .027, alpha)
}

export function curseWisps(ink, age, alpha) {
  // Lower swirling dark-violet miasma ribbons + glowing rim curl (leaves portrait center clear).
  for (let i = 0; i < 3; i++) {
    const shift = (i - 1) * .22
    const phase = age * 1.45 + i * 2.1
    const ribbon = Array.from({ length: 9 }, (_, j) => {
      const q = j / 8
      return [(q - .5) * 1.62, -.92 + .14 * Math.sin(q * 5 + phase) + shift * .32]
    })
    ink(ribbon, curseVoid, .135, alpha * .64)
    gleam(ink, ribbon, i === 1 ? curseRed : '#9e62ff', .022, alpha * .68)
  }
  const sealSpin = age * .85
  gleam(ink, ring(.74, 24, sealSpin, .26).map(([x, y]) => [x, y - .88]), ELECTRIC_VIOLET, .018, alpha * .74)
  gleam(ink, ring(.54, 4, -sealSpin * 1.2, .30).map(([x, y]) => [x, y - .88]), curseRed, .016, alpha * .68)
  for (let i = 0; i < 6; i++) {
    const side = i % 2 ? -1 : 1
    const p = (age * .48 + i * .167) % 1
    const drift = Math.sin(p * Math.PI) * alpha
    const path = Array.from({ length: 9 }, (_, j) => {
      const q = j / 8
      return [side * (.68 + .11 * Math.sin(q * 4.5 + p * 4.2 + i) + .05 * q), -.96 + p * 1.65 + (q - .4) * .54]
    })
    ink(path, curseVoid, .084, drift * .72)
    gleam(ink, path, i % 3 === 0 ? curseRed : '#a66bff', .019, drift * .84)
    const [x, y] = path[6]
    gleam(ink, ring(.055, 4, p * 4 + i).map(([u, v]) => [x + u, y + v]), i % 2 ? '#e9b8ff' : curseRed, .016, drift * .88)
  }
}

export function burstResonance(ink, dx, dy, progress, alpha, index) {
  const color = [ARCANE_CYAN, ARCANE_GOLD, ELECTRIC_VIOLET][index % 3]
  const turn = progress * (index%2 ? -1.4 : 1.4)
  const radius = .52 + .13 * progress
  gleam(ink, ring(radius,24,turn,.79), color, .021, alpha)
  gleam(ink, star(radius*.86,turn,6,.72), ARCANE_WHITE, .014, .74*alpha)
  const length = Math.hypot(dx,dy) || 1
  const bend = (index-1)*.22
  gleam(ink, [[0,0],[dx*.62 - dy/length*bend,dy*.62 + dx/length*bend],[dx,dy]], color, .032, .92*alpha)
  gleam(ink, [[dx*.65,dy*.65],[dx,dy]], ARCANE_WHITE, .013, .82*alpha)
}

export function shieldBreakInk(ink, after) {
  const alpha = (1 - after) ** 1.5
  ink(ring(.60 + after * 2.18, 6, after * 3), FOIL_SILVER, .034, alpha)
  for (let i = 0; i < 9; i++) {
    const a = i * tau / 9, [x,y] = point(.52 + after * (1.7 + i % 4 * .3), a)
    ink(ring(.15, 6, a + after * 7).map(([u,v]) => [x+u,y+v]), i % 3 ? FOIL_SILVER : ELECTRIC_VIOLET, .023, alpha)
  }
}

export function impactInk(ink, event, after, angle) {
  const { cue, dotType, tint } = event
  const alpha = (1 - after) ** 1.5
  if (event.critical || event.advantage > 1) {
    gleam(ink, star(.38 + after*.54,angle,6,.47), event.edgeTint, .021, alpha ** 2)
  }
  if (event.type === 'burst') {
    const expansion = .71 + after * 2.18
    for (const [i, color] of [ARCANE_GOLD, ARCANE_CYAN, ELECTRIC_VIOLET].entries()) {
      const r = expansion * (1 - i*.15)
      gleam(ink, star(r, after*(i%2 ? -4 : 4)+i*.16,8,.74), color, .035, alpha)
    }
    for (let i=0; i<12; i++) {
      const a = i * tau/12 + after*.84
      gleam(ink, [point(expansion*.66,a),point(expansion*(1.12 + i%3*.14),a+.12)], i%3 ? ARCANE_CYAN : ARCANE_WHITE, .022, alpha)
    }
    return
  }
  if (event.shieldBroken) shieldBreakInk(ink, after)
  if (cue === 'dot' && dotType === 'burn') {
    for (let i = 0; i < 13; i++) {
      const p = (after * 2.2 + i * .38197) % 1, x = .70 * Math.sin(i * 11 + p * 4)
      const y = -.90 + p * 1.95
      ink([[x-.04,y-.09],[x,y],[x+.027,y+.11]], i % 3 ? tint : '#ffb749', .031, alpha * Math.sin(p * Math.PI))
    }
  } else if (cue === 'dot' && dotType === 'mine') {
    const r = .38 + after * 1.77
    ink(ring(r, 24, 0, .74), CHROME_YELLOW, .075, alpha)
    for (const a of [0, Math.PI / 2]) ink([point(-.57, a), point(.57, a)], '#fff6cd', .044, Math.max(0, 1 - after * 10))
  } else if (cue === 'phase') {
    if (after < .24) {
      const flash = 1 - after / .24
      ink(ring(.62 + after * 2.1, 4, after * 3).map(([x, y]) => [x * 1.05, y * 1.25]), curseVoid, 0, flash * .78, true)
    }
    gleam(ink, ring(.52 + after * 1.92, 4, after * 5.2), ELECTRIC_VIOLET, .048, alpha)
    gleam(ink, ring(.38 + after * 1.54, 4, -after * 3.8), curseRed, .032, alpha)
    const jawScale = 1.05 - Math.min(.22, after * .8)
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
      const cx = sx * .58 * jawScale, cy = sy * .78 * jawScale
      gleam(ink, [[cx - sx * .26, cy], [cx, cy], [cx, cy - sy * .26]], sx === sy ? ELECTRIC_VIOLET : curseRed, .028, alpha * .90)
    }
    if (after < .58) {
      const brand = (1 - after / .58) ** .75
      gleam(ink, ring(.42, 4, .18).map(([x, y]) => [x * .9 + y * .16, y * 1.15]), '#f0c8ff', .022, brand * .85)
      gleam(ink, [[-.32, -.38], [.32, .38]], curseRed, .020, brand * .82)
      gleam(ink, [[-.32, .38], [.32, -.38]], ELECTRIC_VIOLET, .020, brand * .82)
    }
    for (let i = 0; i < 8; i++) {
      const a = i * tau / 8 + .2, r = .44 + after * 1.75
      const seg = [point(r, a), point(r + .18, a + .13), point(r + .22, a - .07), point(r + .38, a + .03)]
      ink(seg, curseVoid, .052, alpha * .65)
      gleam(ink, seg, i % 2 ? curseRed : ELECTRIC_VIOLET, .022, alpha)
    }
  } else if (cue === 'magic' && event.type !== 'burst') {
    gleam(ink, star(.71 + after*1.35, after*1.3,8,.80), ARCANE_CYAN, .028, alpha)
    gleam(ink, ring(.43 + after*1.20,32), ARCANE_WHITE, .023, alpha)
    for (let i = 0; i < 8; i++) {
      const [x,y] = point(.53 + after * (1.25 + i % 2 * .27), i * tau/8)
      gleam(ink, star(.095,i + after * 4,8,.40).map(([u,v]) => [x+u,y+v]), i%2 ? ARCANE_WHITE : ARCANE_GOLD, .014, alpha)
    }
  } else if (cue === 'melee' && event.actorClass === 'shielder') {
    for (const r of [.42,.64]) gleam(ink, ring(r + after * 1.63, 18, 0, .33).map(([x,y]) => [x,y-.58]), r < .5 ? FOIL_SILVER : SHIELD_AMBER, .035, alpha)
  } else if (cue === 'ranged') {
    gleam(ink, ring(.26 + after * .76, 20, angle, .85), ARROW_JADE, .025, alpha)
  }
}
