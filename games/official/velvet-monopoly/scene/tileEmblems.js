/* Enamel pin artwork. Paths use a 48 × 40 die so each symbol has comparable
 * visual weight when the board is reduced to phone size. */
const dies = {
  start: [
    ['accent', 'M3 35 V24 A21 21 0 0 1 45 24 V35 H36 V24 A12 12 0 0 0 12 24 V35 Z'],
    ['foil', 'M7 30 V24 A17 17 0 0 1 41 24 V30', true],
    ['light', 'M14 28 H26 V23 L36 30 L26 37 V32 H14 Z'],
  ],
  shop: [
    ['light', 'M8 15 H40 V36 H8 Z'],
    ['accent', 'M4 17 L9 4 H39 L44 17 Q42 24 36 19 Q32 24 26 19 Q20 24 15 19 Q8 24 4 17Z'],
    ['foil', 'M16 6 L14 16 M25 6 V16 M33 6 L35 16', true],
    ['accent', 'M17 36 V25 H26 V36 Z'],
  ],
  news: [
    ['light', 'M4 6 L37 3 V30 Q37 34 41 34 L9 38 Q4 38 4 33 Z'],
    ['accent', 'M37 12 L44 11 V30 Q44 36 37 33 Z M9 12 L19 11 V21 L9 22 Z'],
    ['ink', 'M24 12 L32 11 M24 17 L32 16 M10 28 L31 25', true],
  ],
  bonus: [
    ['accent', 'M5 17 Q5 7 14 6 H34 Q43 7 43 17 V33 Q43 36 40 36 H8 Q5 36 5 33 Z'],
    ['foil', 'M6 18 H42 V23 H6 Z M20 16 H28 V26 H20 Z'],
    ['light', 'M12 10 V15 M35 10 V15', true],
  ],
  jail: [
    ['accent', 'M7 5 H41 V36 H7 Z'],
    ['light', 'M13 11 H35 V30 H13 Z'],
    ['ink', 'M19 12 V29 M28 12 V29', true],
    ['foil', 'M4 35 H44 V38 H4 Z'],
  ],
  tax: [
    ['accent', 'M7 35 V9 Q7 4 13 4 H35 Q41 4 41 9 V35 H34 V12 H14 V35 Z'],
    ['foil', 'M13 17 H35 V21 H13 Z'],
    ['light', 'M18 8 H30', true],
  ],
  heal: [
    ['foil', 'M18 27 L23 30 L17 38 L12 35 Z'],
    ['accent', 'M17 3 C26 -1 39 4 40 15 C41 26 29 33 20 28 C9 23 7 10 17 3 Z'],
    ['light', 'M19 7 C26 3 35 8 35 15 C36 22 28 27 22 24 C15 21 13 12 19 7 Z'],
    ['accent', 'M20 16 L26 10', true],
  ],
  dare: [
    ['foil', 'M10 23 L17 21 L21 34 L15 37 Z'],
    ['accent', 'M6 14 L17 13 L35 4 L41 28 L19 23 L9 25 Z'],
    ['light', 'M29 8 L34 25 M41 7 L45 3 M43 16 L47 15', true],
  ],
  wheel: [
    ['foil', 'M23 1 A18 18 0 1 1 22.99 1 Z'],
    ['accent', 'M23 19 L9 9 A17 17 0 0 1 23 2 Z M23 19 L39 13 A17 17 0 0 1 36 29 Z M23 19 L24 36 A17 17 0 0 1 11 31 Z'],
    ['light', 'M23 14 A5 5 0 1 1 22.99 14 Z M35 0 L46 3 L37 11 Z'],
  ],
  fate: [
    ['light', 'M3 7 L44 4 L46 32 L6 36 Z'],
    ['ink', 'M5 9 L24 21 L42 6', true],
    ['accent', 'M18 17 Q20 15 24 18 Q28 13 32 16 Q38 20 25 29 Q14 22 18 17 Z'],
  ],
  robin: [
    ['foil', 'M16 2 Q14 9 20 13 L13 21 Q4 35 17 37 H31 Q44 35 36 23 L29 13 L34 3 Q27 6 24 2 Z'],
    ['accent', 'M16 11 H32 V15 H16 Z'],
    ['ink', 'M20 19 L16 22 L20 25 M17 22 H30 M28 27 L32 30 L28 33 M31 30 H18', true],
  ],
  snapshot: [
    ['accent', 'M3 12 Q3 9 7 9 H15 L18 4 H30 L33 9 H41 Q45 9 45 13 V32 Q45 36 41 36 H7 Q3 36 3 32 Z'],
    ['light', 'M25 12 A10 10 0 1 1 24.99 12 Z'],
    ['foil', 'M25 17 A5 5 0 1 1 24.99 17 Z M7 14 H12', false],
  ],
  warp: [
    ['accent', 'M6 36 V6 Q6 2 10 2 H37 Q41 2 41 6 V36 H33 V10 H14 V36 Z'],
    ['light', 'M18 10 H29 V34 L18 38 Z'],
    ['foil', 'M21 6 H27 M43 14 L46 11 L48 14 M42 23 L45 26 L48 23', true],
  ],
  ticket: [
    ['accent', 'M9 27 V20 Q9 7 23 6 Q37 6 37 20 V27 Z'],
    ['light', 'M16 19 Q16 13 22 12 M7 6 L3 2 M40 7 L45 3', true],
    ['foil', 'M6 27 H40 L44 34 H2 Z'],
  ],
  auction: [
    ['accent', 'M23 17 L28 13 L44 29 L39 34 Z'],
    ['foil', 'M8 16 L24 1 L33 10 L17 25 Z'],
    ['light', 'M11 14 L19 22 M22 4 L30 12', true],
    ['accent', 'M4 30 H23 L28 36 H1 Z'],
  ],
  chaos: [
    ['accent', 'M4 10 H30 V4 L44 14 L30 24 V18 H4 Z'],
    ['foil', 'M44 24 H20 V18 L5 28 L20 38 V32 H44 Z'],
  ],
  blossom: [
    ['light', 'M24 15 C15 0 6 5 9 14 C-1 16 4 28 15 26 C12 37 23 40 28 29 C37 38 45 29 37 21 C48 13 39 4 31 12 C30 2 21 3 24 15 Z'],
    ['foil', 'M24 15 A5 5 0 1 1 23.99 15 Z'],
  ],
  lighthouse: [
    ['light', 'M14 34 L18 15 H30 L34 34 Z M17 8 H31 V15 H17 Z'],
    ['foil', 'M13 8 L24 1 L35 8 Z M10 33 H38 V37 H10 Z'],
    ['accent', 'M16 21 L31 17 L32 23 L15 27 Z'],
  ],
  confection: [
    ['accent', 'M8 21 H40 V34 H8 Z'],
    ['light', 'M6 21 Q6 13 15 12 L30 9 Q41 11 41 19 Q38 25 33 22 Q28 29 23 23 Q16 28 12 22 Q8 26 6 21 Z'],
    ['foil', 'M23 2 A5 5 0 1 1 22.99 2 Z M5 34 H43 V37 H5 Z'],
  ],
  pavilion: [
    ['light', 'M8 20 H40 V35 H8 Z'],
    ['accent', 'M3 20 Q15 15 24 4 Q31 14 45 20 Q41 25 35 21 Q30 25 24 21 Q18 26 13 21 Q7 25 3 20 Z'],
    ['foil', 'M20 35 Q24 29 24 23 Q25 30 30 35 Z M24 4 V0 L32 2 L24 5 Z'],
  ],
  incense: [
    ['foil', 'M5 20 H43 Q40 32 30 33 L32 37 H16 L18 33 Q8 32 5 20 Z'],
    ['light', 'M15 15 C22 10 10 9 17 3 M27 15 C34 10 24 6 31 1', true],
  ],
}

const paths = new Map()

export function printEmblem(ctx, key, x, y, width, paint) {
  if (!paths.has(key)) {
    paths.set(key, (dies[key] || []).map(([color, svg, stroke]) => [color, new Path2D(svg), stroke]))
  }
  ctx.save()
  ctx.translate(x - width / 2, y - width * 20 / 48)
  ctx.scale(width / 48, width / 48)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  for (const [color, die, strokeOnly] of paths.get(key)) {
    ctx.lineWidth = strokeOnly ? 3 : 1.7
    if (!strokeOnly) {
      ctx.fillStyle = paint[color]
      ctx.fill(die)
    }
    ctx.strokeStyle = strokeOnly ? paint[color] : paint.ink
    ctx.stroke(die)
  }
  ctx.restore()
}
