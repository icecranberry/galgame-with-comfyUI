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
const curseRed = '#bb2865'

// Both stages use the same vector silhouettes, in card-sized units with Y pointing up.
export function castFocus(ink, pose, tier, cast, color) {
  const secondary = cast.role === 'secondary'
  const premium = !secondary && (tier === 'SSR' || tier === 'UR' || tier === 'burst')
  const tint = cast.castStyle === 'support' ? CHROME_YELLOW : cast.castStyle === 'trick' ? MAGENTA : color
  const { progress, lift, weight, gesture } = pose
  const alpha = lift * weight
  const size = 1 + (secondary ? .18 : .46) * (1 - progress)
  const snap = Math.max(0, (progress - .84) / .16) ** 2
  for (let i = 0; i < (premium ? 2 : 1); i++) {
    const spin = i ? -gesture * .23 : (premium ? .16 * (1 - progress) : 0)
    const extent = size + .13 * i
    const rotate = ([x, y]) => [x * Math.cos(spin) - y * Math.sin(spin), x * Math.sin(spin) + y * Math.cos(spin)]
    for (const x of [-1,1]) for (const y of [-1,1]) {
      const cx = x * .83 * extent, cy = y * 1.15 * extent
      const corner = [[cx - x * .30, cy], [cx, cy], [cx, cy - y * .28]].map(rotate)
      ink(corner, i ? MAGENTA : tint, .065, alpha * .46)
      gleam(ink, corner, FOIL_SILVER, .018, alpha * (.48 + .39 * snap))
    }
  }
  const cross = .13 + .14 * (1 - progress)
  gleam(ink, [[-cross, 0], [cross, 0]], FOIL_SILVER, .013, alpha * (.19 + .57 * snap))
  gleam(ink, [[0, -cross], [0, cross]], FOIL_SILVER, .013, alpha * (.19 + .57 * snap))
  if (premium) gleam(ink, ring(.83 + .24 * (1 - progress), 36, -progress * 3, .86), tint, .018, alpha * (.27 + .50 * snap))
  if (premium || cast.castStyle === 'support') {
    for (let i = 0; i < (premium ? 10 : 5); i++) {
      const p = (progress * 2.1 + i * .38197) % 1
      const x = Math.cos(i * 2.4 + progress) * (.64 + p * .38), y = -1.07 + p * 2.24
      gleam(ink, star(.043 + .032 * snap, p * 7).map(([u, v]) => [x + u, y + v]),
        i % 2 ? CHROME_YELLOW : tint, .012, alpha * Math.sin(p * Math.PI))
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
    const skew = (path, stretch) => path.map(([x,y]) => [x * stretch + y * .27, y * .55])
    const rim = skew(ring(.76, 4, progress * .48), 1.13)
    ink(rim, '#1b0a2c', 0, alpha*.88, true)
    gleam(ink, rim, ELECTRIC_VIOLET, .048, alpha)
    gleam(ink, skew(ring(.59, 4, -progress * .32),1), curseRed, .029, alpha)
    gleam(ink, [[-.31,.13],[-.11,-.06],[.06,.04],[.29,-.16]], '#dd85f7', .020, alpha*.74)
  } else {
    const shield = [[-.52,.60],[.38,.60],[.62,.34],[.49,-.32],[0,-.71],[-.49,-.32],[-.62,.34],[-.52,.60]]
    ink(shield, ELECTRIC_VIOLET, 0, alpha * .26, true)
    gleam(ink, shield, SHIELD_AMBER, .042, alpha * .74)
    gleam(ink, shield.map(([x,y]) => [x * .88,y * .88]), FOIL_SILVER, .022, alpha)
    gleam(ink, [[-.25,0],[0,.23],[.25,0],[0,-.23],[-.25,0]], FOIL_SILVER, .023, alpha)
  }
}

export function projectileInk(ink, style, flight, boosted) {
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
    const length = Math.min(1,.22 + flight * 2.5)
    const mark = (path, ...args) => ink(path.map(([x,y]) => [x < 0 ? x*length : x,y]), ...args)
    const wedge = [[-.94,.02],[-.48,.16],[-.10,.18],[.26,0],[-.10,-.18],[-.48,-.16],[-.94,.02]]
    mark(wedge, '#150b28', 0, .96, true)
    gleam(mark, wedge, ELECTRIC_VIOLET, .038, .88)
    gleam(mark, [[-.55,0],[-.23,.08],[.12,0],[-.23,-.08],[-.55,0]], curseRed, .023, .87)
    for (const s of [-1, 1]) {
      const edge = Array.from({length: 9}, (_, i) => [-.11 - i * .108, s * (.21 - i * .011) + .033 * Math.sin(i * 5 + flight * 22)])
      gleam(mark, edge, s < 0 ? curseRed : ELECTRIC_VIOLET, .025, .79)
      for (let i = 1; i < 5; i++) {
        const x = -i * .17, y = s * (.22 + .05 * Math.sin(i * 4 + flight * 10))
        gleam(mark, [[x,y],[x-.076,y-.034]], '#c180ff', .013, 1 - i * .18)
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
  for (let i=0; i<4; i++) {
    const side = i%2 ? -1 : 1
    const p = (age * .43 + i * .237) % 1
    const drift = (1 - Math.abs(2*p-1)) * alpha
    const path = Array.from({length: 10}, (_, j) => {
      const q = j / 9
      return [side * (.69 + .042 * Math.sin(q * 5 + p * 4)), -.86 + p*1.56 + (q-.45)*.48]
    })
    ink(path, '#261044', .049, drift*.51)
    gleam(ink, path, i<2 ? '#9560ed' : curseRed, .010, drift*.52)
    const [x,y] = path[7]
    gleam(ink, ring(.034,4,p*3).map(([u,v]) => [x+u,y+v]), ELECTRIC_VIOLET, .012, drift*.62)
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
  if (event.shieldBroken) {
    ink(ring(.60 + after * 2.18, 6, after * 3), FOIL_SILVER, .034, alpha)
    for (let i = 0; i < 9; i++) {
      const a = i * tau / 9, [x,y] = point(.52 + after * (1.7 + i % 4 * .3), a)
      ink(ring(.15, 6, a + after * 7).map(([u,v]) => [x+u,y+v]), i % 3 ? FOIL_SILVER : ELECTRIC_VIOLET, .023, alpha)
    }
  }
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
    gleam(ink, ring(.46 + after * 1.76, 4, after * 6), ELECTRIC_VIOLET, .043, alpha)
    gleam(ink, ring(.34 + after * 1.41, 4, -after * 4), curseRed, .026, alpha)
    for (let i = 0; i < 6; i++) {
      const a = i * tau / 6, r = .47 + after * 1.6
      ink([point(r,a),point(r+.16,a+.12),point(r+.18,a-.06),point(r+.31,a+.025)], tint, .023, alpha)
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
