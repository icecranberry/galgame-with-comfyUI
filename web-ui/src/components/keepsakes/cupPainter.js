import { geometry, paintDrawing, dot, path } from './rainInk.js'
const pi = Math.PI
const buffer = (w, h) => {
  const b = document.createElement('canvas')
  b.width = w
  b.height = h
  return b
}
export function createCupPainter(canvas, { stroke: points, motif, handwriting, sourceDay }, font) {
  const c = canvas.getContext('2d'),
    sketch = geometry(points)
  const front = buffer(800, 880),
    back = buffer(800, 880)
  function makePrint() {
    const f = front.getContext('2d'),
      b = back.getContext('2d')
    f.clearRect(0, 0, 800, 880)
    f.save()
    f.translate(400, 412)
    const k = Math.min(732 / sketch.w, 670 / sketch.h)
    f.scale(k, k)
    f.translate(-sketch.cx, -sketch.cy)
    paintDrawing(f, points, sketch, motif, false)
    f.restore()
    f.textAlign = 'center'
    f.fillStyle = '#cb503c'
    f.font = 'bold 43px monospace'
    f.fillText(sourceDay, 400, 789)
    b.clearRect(0, 0, 800, 880)
    b.save()
    b.translate(400, 404)
    b.rotate(-0.09)
    b.fillStyle = '#163848'
    b.textAlign = 'center'
    const glyphs = Array.from(handwriting)
    const lines = Math.ceil(glyphs.length / 6)
    const columns = Math.ceil(glyphs.length / lines)
    const step = lines === 3 ? 116 : 148
    b.font = (lines === 3 ? 101 : 121) + 'px ' + font
    for (let i = 0; i < lines; i++) {
      b.fillText(glyphs.slice(i * columns, (i + 1) * columns).join(''), 0, 52 + (i - (lines - 1) / 2) * step, 680)
    }
    b.lineJoin = b.lineCap = 'round'
    path(b, 'M-152 203 Q-45 173 175 199 M51 222 Q100 211 155 219', '#cb503c', 10)
    path(b, 'M-98 -204 Q-36 -295 73 -229 L125 -274 L115 -156 L68 -191 Q-31 -116 -98 -204Z', '#163848', 10, '#ffcc88')
    dot(b, -45, -215, 10, 10, '#163848')
    path(b, 'M-13 -244 Q8 -201 -13 -177 M31 -236 L25 -219 M44 -208 L34 -190', '#163848', 8)
    dot(b, -126, -245, 12, 12, '#cb503c')
    dot(b, -163, -272, 7, 7, '#cb503c')
    b.restore()
  }
  function grad(x1, y1, x2, y2, pairs) {
    const a = c.createLinearGradient(x1, y1, x2, y2)
    for (const [p, col] of pairs) a.addColorStop(p, col)
    return a
  }
  const lid = [
    [0, '#73383a'],
    [0.025, '#e99072'],
    [0.07, '#d15746'],
    [0.27, '#fe8161'],
    [0.47, '#db5543'],
    [0.63, '#ac3737'],
    [0.91, '#882c31'],
    [0.98, '#c85942'],
    [1, '#ffe290'],
  ]
  const ivory = [
    [0, '#c38359'],
    [0.026, '#fff3b3'],
    [0.086, '#ffe6b2'],
    [0.27, '#fff4d3'],
    [0.47, '#fff7e4'],
    [0.68, '#fae4c9'],
    [0.84, '#e0b7a7'],
    [0.96, '#d4a184'],
    [1, '#ffc871'],
  ]
  function band(y, r, y2, r2, depth, depth2, palette, stroke = '#532c26', weight = 2) {
    c.beginPath()
    c.ellipse(0, y, r, depth, 0, pi, 0, true)
    c.lineTo(r2, y2)
    c.ellipse(0, y2, r2, depth2, 0, 0, pi)
    c.closePath()
    const w = Math.max(r, r2)
    c.fillStyle = grad(-w, 0, w, 0, palette)
    c.fill()
    if (weight) {
      c.lineWidth = weight
      c.strokeStyle = stroke
      c.stroke()
    }
  }
  const inkLayer = buffer(1216, 768),
    inkPen = inkLayer.getContext('2d')
  function printOnCup(tex, theta) {
    const segment = 1.13
    theta = Math.atan2(Math.sin(theta), Math.cos(theta))
    const from = Math.max(-segment, -pi / 2 - theta),
      end = Math.min(segment, pi / 2 - theta)
    if (end <= from) return
    // Project each thin vertical slice on a tapered cup, including the near rim curvature.
    const step = 0.008
    for (let i = from; i < end; i += step) {
      const a = theta + i,
        b = a + step,
        sin = Math.sin(a),
        cos = Math.cos(a)
      const x = 216 * sin,
        y = 167 + 33 * cos,
        x2 = 163 * sin,
        y2 = 624 + 42 * cos
      const w = 190 * (Math.sin(b) - sin) + 0.65
      if (w <= 0) continue
      inkPen.setTransform(w, 0, (x2 - x) / 880, (y2 - y) / 880, 608 + x, y)
      inkPen.drawImage(tex, 400 + (399.9 * i) / segment, 0, (400 * step) / segment + 0.55, 880, 0, 0, 1, 880)
    }
    inkPen.setTransform(1, 0, 0, 1, 0, 0)
  }
  function paintCup(turn) {
    c.setTransform(1, 0, 0, 1, 0, 0)
    c.clearRect(0, 0, 1216, 768)
    c.translate(608, 0)
    c.save()
    c.translate(0, 643)
    c.scale(1, 0.25)
    const shadow = c.createRadialGradient(0, 0, 120, 0, 0, 385)
    shadow.addColorStop(0, '#431622bf')
    shadow.addColorStop(0.45, '#40142265')
    shadow.addColorStop(1, '#32122a00')
    dot(c, 0, 0, 386, 385, shadow)
    c.restore()
    dot(c, 0, 642, 165, 48, '#371b28be')
    band(616, 160, 645, 158, 43, 43, ivory)
    band(145, 219, 633, 163, 32, 43, ivory)
    band(608, 166, 618, 165, 42, 42, lid, '', 0)
    band(595, 167, 599, 166, 42, 42, lid, '', 0)
    band(
      150,
      218,
      186,
      215,
      34,
      35,
      [
        [0, '#a3502f29'],
        [0.7, '#91342143'],
        [1, '#48202553'],
      ],
      '',
      0,
    )
    inkPen.clearRect(0, 0, 1216, 768)
    c.globalCompositeOperation = 'multiply'
    printOnCup(front, turn)
    printOnCup(back, turn + pi)
    c.drawImage(inkLayer, -608, 0)
    c.globalCompositeOperation = 'source-over'
    band(118, 234, 153, 235, 35, 38, lid)
    band(145, 235, 154, 235, 36, 36, [
      [0, '#ffc293'],
      [0.4, '#ea7354'],
      [0.68, '#a5352a'],
      [1, '#ffc485'],
    ])
    dot(c, 0, 118, 234, 36, '#ff9970')
    band(84, 209, 119, 220, 35, 36, lid)
    band(
      88,
      209,
      96,
      212,
      35,
      36,
      [
        [0, '#ffe3a9'],
        [0.25, '#ffcc8c'],
        [0.49, '#ff8259'],
        [1, '#cd5941'],
      ],
      '',
      0,
    )
    dot(c, 0, 84, 209, 36, '#542d2e')
    dot(c, 0, 84, 207, 34, '#ffe0a2')
    dot(c, 0, 85, 201, 32, '#f3825d')
    dot(c, 0, 84, 167, 24, '#993c38')
    dot(c, 0, 86, 164, 22, '#f77e55')
    dot(c, -8, 85, 127, 17, '#ff9867')
    const holeX = 174 * Math.sin(turn - 0.58),
      holeY = 84 + 29 * Math.cos(turn - 0.58)
    dot(c, holeX, holeY, 23, 4.2, '#652a2a', -0.11 * Math.sin(turn - 0.58))
    dot(c, -141, 134, 42, 2.8, '#ffde9d', 0.13)
    c.setTransform(1, 0, 0, 1, 0, 0)
  }
  makePrint()
  return paintCup
}
