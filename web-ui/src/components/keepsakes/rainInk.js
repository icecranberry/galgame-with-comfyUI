// The stroke and response share one coordinate system on glass and paper.
const clamp = (x, l, h) => Math.max(l, Math.min(h, x)),
  pi = Math.PI,
  tau = 2 * pi
const colors = ['#163848', '#fff7dd', '#db5044', '#ffbf7a']
export function dot(ctx, x, y, rx, ry, color, angle = 0) {
  ctx.beginPath()
  ctx.ellipse(x, y, rx, ry, angle, 0, tau)
  ctx.fillStyle = color
  ctx.fill()
}
export function path(ctx, d, ink, width, fill) {
  const p = new Path2D(d)
  if (fill) {
    ctx.fillStyle = fill
    ctx.fill(p)
  }
  if (width) {
    ctx.lineWidth = width
    ctx.strokeStyle = ink
    ctx.stroke(p)
  }
}
function line(ctx, pts, ink, w) {
  ctx.beginPath()
  ctx.moveTo(...pts[0])
  for (let k = 1; k < pts.length - 1; k++) {
    const [x, y] = pts[k],
      z = pts[k + 1]
    ctx.quadraticCurveTo(x, y, (x + z[0]) / 2, (y + z[1]) / 2)
  }
  ctx.lineTo(...pts[pts.length - 1])
  ctx.strokeStyle = ink
  ctx.lineWidth = w
  ctx.stroke()
}
function sparkle(ctx, x, y, s, color) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(s, s)
  path(ctx, 'M0 -14 Q1 -1 10 0 Q1 1 0 14 Q-1 1 -10 0 Q-1 -1 0 -14Z', null, 0, color)
  ctx.restore()
}
function kitten(ctx, ink, paper, red, peach, angle, grips) {
  const stroke = (d, w = 5, fill = null) => path(ctx, d, ink, w, fill)
  ctx.lineCap = ctx.lineJoin = 'round'
  stroke('M24 148 C87 179 87 104 109 122 C125 145 84 201 26 177', 5, paper)
  stroke('M80 140 l16 8 M67 157 l12 13 M47 161 l4 13', 4)
  stroke(
    'M-54 44 Q-73 110 -45 151 Q-51 184 -36 192 Q-20 200 -14 162 Q0 168 16 162 Q19 198 36 190 Q48 186 43 150 Q65 122 55 46Z',
    5,
    paper,
  )
  stroke('M-50 106 Q-74 134 -85 117 Q-67 100 -70 82Z', 4, red)
  stroke('M-55 104 Q5 124 53 102 L55 122 Q-3 143 -58 123Z', 5, red)
  dot(ctx, 13, 130, 8, 9, peach)
  stroke('M9 133 h8', 3)
  stroke('M-60 57 L-54 15 Q-52 6 -28 35 Q0 28 27 35 L51 13 Q58 8 61 58 C88 142 -88 142 -60 57Z', 5, paper)
  path(ctx, 'M-50 46 L-49 28 L-37 40 M37 40 L52 27 L52 45', null, 0, peach)
  stroke('M-9 36 L-7 45 M2 35 L3 43 M13 36 L13 43', 4)
  dot(ctx, -25, 67, 5, 7, ink)
  dot(ctx, 24, 67, 5, 7, ink)
  dot(ctx, -36, 79, 10, 5, peach)
  dot(ctx, 36, 79, 10, 5, peach)
  stroke('M-11 78 Q-6 86 0 78 Q7 86 11 77 M-2 73 h4', 4)
  stroke('M-50 75 l-28 -5 M-50 82 l-25 8 M51 75 l25 -6 M51 82 l21 8', 3.5)
  for (const side of [-1, 1]) {
    ctx.save()
    ctx.scale(side, 1)
    const h = grips[side === 1 ? 1 : 0]
    const u = 70 * Math.cos(angle) + side * h * Math.sin(angle),
      v = h * Math.cos(angle) - side * 70 * Math.sin(angle)
    stroke('M51 105 Q88 63 ' + (u + 11) + ' ' + v + ' q-10 -9 -22 0 Q65 44 50 59', 5, paper)
    ctx.restore()
  }
}
function paw(ctx, ink, paper) {
  path(ctx, 'M-14 3 Q-16 -15 0 -14 Q15 -15 14 2 Q14 17 0 13 Q-15 15 -14 3Z M-5 10 v-5 M5 11 v-6', ink, 4.5, paper)
}
function bird(ctx, ink, paper, red, peach) {
  path(ctx, 'M-68 64 L-108 57 L-78 94 Q-34 145 32 110 C103 72 44 -67 -28 9 Q-45 23 -68 64Z', ink, 5, paper)
  path(ctx, 'M-5 51 Q-29 26 -69 73 Q-42 98 -5 51Z', ink, 5, '#85c4cc')
  dot(ctx, 26, 33, 6, 7, ink)
  path(ctx, 'M51 32 L78 45 L54 52Z', ink, 4, peach)
  dot(ctx, 25, 51, 10, 5, red)
  path(ctx, 'M-26 119 v22 h10 M5 119 v22 h10', ink, 5)
  path(ctx, 'M-107 142 Q-23 153 102 142', ink, 7)
  path(ctx, 'M-94 142 L-72 -4 M87 142 L72 -4', ink, 4)
}
function moon(ctx, ink, paper, peach) {
  path(ctx, 'M-54 0 V53 M61 0 V86', ink, 5)
  path(ctx, 'M-38 45 C-136 50 -106 183 -14 146 Q-93 137 -38 45Z', ink, 5, paper)
  path(ctx, 'M62 67 L81 106 L124 112 L93 144 L100 186 L61 164 L23 186 L29 144 L-4 112 L41 106 Z', ink, 5, peach)
  dot(ctx, 46, 131, 4, 6, ink)
  dot(ctx, 76, 131, 4, 6, ink)
  path(ctx, 'M54 140 Q61 148 68 140', ink, 4)
}
export function defaultLine() {
  return Array.from({ length: 51 }, (_, k) => [
    58 + 8.3 * k,
    256 + 50 * Math.sin((k * pi) / 50) + 14 * Math.sin((k * pi) / 32),
  ])
}
export function geometry(pts) {
  let chosen = pts[0],
    score = Infinity
  const xs = pts.map((p) => p[0]),
    ys = pts.map((p) => p[1])
  const lo = Math.min(...xs),
    hi = Math.max(...xs)
  const mid = clamp((lo + hi) / 2, 114, 406)
  for (const p of pts) {
    const s = Math.abs(p[0] - mid) - p[1] * 0.105
    if (s < score) {
      chosen = p
      score = s
    }
  }
  const x = clamp(mid, 108, 406),
    center = chosen[1]
  function near(target) {
    let result = center,
      best = Infinity
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1],
        b = pts[i],
        t = clamp((target - a[0]) / (b[0] - a[0] || 0.01), 0, 1)
      const yy = a[1] + (b[1] - a[1]) * t,
        cost = Math.abs(a[0] + (b[0] - a[0]) * t - target) + 0.04 * Math.abs(yy - center)
      if (cost < best) {
        result = yy
        best = cost
      }
    }
    return result
  }
  const left = near(x - 70),
    right = near(x + 70),
    y = (left + right) / 2
  const tilt = clamp(Math.atan2(right - left, 140), -0.48, 0.48)
  const minX = Math.min(x - 136, lo),
    maxX = Math.max(x + 143, hi),
    minY = Math.min(y - 59, ...ys),
    maxY = Math.max(y + 216, ...ys)
  return {
    x,
    y,
    tilt,
    grips: [left - y, right - y],
    cx: (minX + maxX) / 2,
    cy: (minY + maxY) / 2,
    w: maxX - minX,
    h: maxY - minY,
  }
}
export function paintDrawing(ctx, points, sketch, motif, glass, t = 1) {
  const [ink, paper, red, peach] = colors
  const wire = glass ? '#fffde5' : ink
  ctx.save()
  ctx.lineCap = ctx.lineJoin = 'round'
  if (glass) {
    ctx.shadowColor = '#00293f99'
    ctx.shadowBlur = 9
  }
  line(ctx, points, wire, glass ? 9 : 6)
  ctx.shadowBlur = 0
  if (sketch && t > 0) {
    const { x, y, tilt } = sketch
    ctx.translate(x, y)
    ctx.scale(1, Math.min(1, t * 3))
    const angle = tilt * 0.55 + Math.sin(t * pi * 4) * 0.22 * (1 - t)
    ctx.rotate(angle)
    if (glass) {
      ctx.shadowColor = '#061d284a'
      ctx.shadowBlur = 7
      ctx.shadowOffsetY = 3
    }
    if (motif === 'bird') bird(ctx, ink, paper, red, peach)
    else if (motif === 'star') moon(ctx, ink, paper, peach)
    else kitten(ctx, ink, paper, red, peach, angle, sketch.grips)
    ctx.shadowBlur = ctx.shadowOffsetY = 0
    ctx.rotate(-angle)
    for (const sign of [-1, 1]) {
      const dx = sign * 70,
        dy = sketch.grips[sign === 1 ? 1 : 0]
      if (motif === 'cat') {
        ctx.save()
        ctx.translate(dx, dy)
        paw(ctx, ink, paper)
        ctx.restore()
      } else {
        const anchor = sign * (motif === 'bird' ? 72 : 56)
        const ax = anchor * Math.cos(angle),
          ay = anchor * Math.sin(angle)
        line(
          ctx,
          [
            [ax, ay],
            [dx, dy],
          ],
          wire,
          4,
        )
        dot(ctx, dx, dy, 7, 7, red)
      }
    }
    const a = glass ? '#ffe9a4' : red
    sparkle(ctx, -110, 36, 1.15 * t, a)
    sparkle(ctx, 104, 56, 1.6 * t, a)
    sparkle(ctx, 126, 28, 0.72 * t, a)
    sparkle(ctx, -91, 162, 0.8 * t, a)
    ctx.rotate(-0.18)
    path(ctx, 'M5 -22 C-52 -56 -7 -75 2 -49 C15 -78 50 -50 5 -22Z', null, 0, glass ? '#ffaf91' : red)
  }
  ctx.restore()
}
export function paintPane(g, points, motif, t = 1) {
  g.clearRect(0, 0, 1216, 768)
  if (points.length) {
    paintDrawing(g, points, motif && geometry(points), motif, true, t)
    return
  }
  g.save()
  g.setLineDash([7, 18])
  g.lineCap = 'round'
  line(g, defaultLine(), '#f5ffffc9', 5)
  g.setLineDash([])
  dot(g, 58, 256, 11, 11, '#fff8de')
  dot(g, 473, 248, 10, 10, '#fff8de')
  g.translate(268, 405)
  g.rotate(-0.085)
  g.textAlign = 'center'
  g.font = '47px "Moon Stars Kai",KaiTi,serif'
  g.fillStyle = '#fffde5'
  g.shadowColor = '#002737'
  g.shadowBlur = 9
  g.fillText('这里画一笔', 0, 0)
  path(g, 'M106 -25 Q167 -46 143 -93 L135 -68 M143 -93 l23 13', '#fffde5', 5)
  g.restore()
}
