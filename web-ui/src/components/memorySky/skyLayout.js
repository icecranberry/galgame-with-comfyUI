import { hash } from './celestialArt.js'

const tau = 2 * Math.PI
const hue = ['#f8ae78', '#87d1ff', '#b6aaff', '#f391af', '#6ae3d3', '#ffd68c']
const pickHue = (id) => hue[Math.floor(hash(id) * hue.length)]
export const clamp = (x, min, max) => Math.max(min, Math.min(x, max))
export const defaultView = () => ({ x: 0, y: 0, zoom: 1, pitch: 0, yaw: 0, motion: 0 })

function primary(node, scale, x, y) {
  const base = 20 + Math.min(4, Math.sqrt(node.total) * 0.55)
  return { ...node, star: true, color: pickHue(node.id), r: base * scale, x, y }
}

// 轨道按整个旋转周期的边界适配画布，公转或倾斜时不根据当前角度反复缩放。
function systems(nodes, w, h, view) {
  const n = nodes.length
  const stars = []
  const first = n === 1 || n >= 5 ? 1 : 0
  const rest = n - first
  // 第 k 圈至多 6k 颗主星，按周长分配，避免最外圈只剩一两颗。
  const layers = Math.max(1, Math.ceil((Math.sqrt(1 + (4 * rest) / 3) - 1) / 2))
  const spacing = Math.min(w, h) / (2 * layers + 1)
  const radius = Math.min(24, spacing * 0.25)
  const scale = Math.min(1.3, (radius / 24) * view.zoom)
  const rx = (w / 2 - radius * 2.15) / layers
  const ry = ((h / 2 - radius * 2.5) * Math.cos(view.pitch)) / layers
  const slack = clamp(1 - 108 / Math.min(rx, ry), 0, 0.34)
  if (first && nodes[0].visible) {
    const a = view.motion * 0.65
    stars.push(primary(nodes[0], scale, Math.sin(a) * radius * 0.16, Math.sin(2 * a) * radius * 0.08))
  }
  let index = 0
  for (let k = 1; k <= layers; k++) {
    const end = Math.round((rest * k * (k + 1)) / (layers * (layers + 1)))
    const begin = index
    const speed = Math.min(0.067, 17 / Math.max(rx, ry)) / (1 + (k - 1) * 0.68)
    const start = view.yaw + view.motion * speed + (k - 1) * 2.37 + (n === 2 ? -0.48 : 0.24)
    for (; index < end; index++) {
      const node = nodes[index + first]
      if (!node.visible) continue
      const j = index - begin
      const a = start + (j * tau) / (end - begin)
      const distance = (k - slack * (0.5 + 0.5 * Math.cos(j * 2.4 - k))) * view.zoom
      stars.push(primary(node, scale, Math.cos(a) * distance * rx, Math.sin(a) * distance * ry))
    }
  }
  return { stars, rings: [] }
}

function orbits(owner, nodes, w, h, view) {
  const center = {
    id: owner.cid,
    name: owner.name,
    avatar: owner.avatar,
    group: owner.cid.startsWith('group_'),
    star: true,
    center: true,
    x: 0,
    y: 0,
    r: Math.min(29, w * 0.12, h * 0.12),
    color: pickHue(owner.cid),
    lum: 1,
  }
  const stars = [center],
    rings = []
  const layers = Math.max(1, Math.ceil((Math.sqrt(1 + nodes.length) - 1) / 1.35))
  const margin = Math.min(32, w * 0.12, h * 0.12)
  const width = (w / 2 - margin) * view.zoom
  const height = (h / 2 - margin) * Math.cos(view.pitch) * view.zoom
  const extent = Math.min(width, height)
  const gap = Math.min(center.r + 50, extent * 0.65)
  const step = layers === 1 ? extent : (extent - gap) / (layers - 1)
  let index = 0
  for (let k = 1; k <= layers; k++) {
    const end = Math.round((nodes.length * k * (k + 1)) / (layers * (layers + 1)))
    const begin = index
    const fraction = layers === 1 ? 1 : (k - 1) / (layers - 1)
    const rx = gap + fraction * (width - gap)
    const ry = gap + fraction * (height - gap)
    const spacing = Math.min(step, (tau * Math.min(rx, ry)) / (end - begin))
    rings.push({ rx, ry })
    for (; index < end; index++) {
      const m = nodes[index]
      if (!m.visible) continue
      const angle =
        view.yaw +
        ((index - begin) * tau) / (end - begin) +
        (k - 1) * 2.4 +
        (layers === 1 ? -0.8 : hash(owner.cid) * tau)
      stars.push({
        ...m,
        x: Math.cos(angle) * rx,
        y: Math.sin(angle) * ry,
        r: Math.min(
          (6 + m.importance * 1.4) * clamp(4 / layers, 0.45, 1.12) * Math.sqrt(view.zoom),
          spacing * 0.32,
          margin * 0.52 * view.zoom,
        ),
        rings: m.important || m.kind === 'letter',
      })
    }
  }
  return { stars, rings }
}

export function projectSky(state, w, h, view) {
  const { stars, rings } = state.owner ? orbits(state.owner, state.nodes, w, h, view) : systems(state.nodes, w, h, view)
  const byId = new Map(stars.map((p) => [p.id, p]))
  const cx = w / 2,
    cy = h / 2
  // 1 倍即全景。只有主动放大才开放平移，缩回后自动归中。
  const extra = Math.max(0, view.zoom - 1)
  view.x = clamp(view.x, -extra * cx, extra * cx)
  view.y = clamp(view.y, -extra * cy, extra * cy)
  for (const p of stars) {
    p.x += cx + view.x
    p.y += cy + view.y
    if (p.star && !p.center) {
      const edge = Math.min(p.x, w - p.x, p.y, h - p.y)
      p.opacity = clamp((edge - p.r) / Math.min(10, p.r), 0, 1)
    }
  }
  return { stars, rings, byId, x: cx + view.x, y: cy + view.y, pannable: extra > 0 }
}

const intersects = (a, b) => Math.abs(a.x - b.x) < (a.w + b.w) / 2 && Math.abs(a.y - b.y) < (a.h + b.h) / 2

function fitText(ctx, name, width, cache) {
  const key = cache && ctx.font + width + ':' + name
  if (cache?.has(key)) return cache.get(key)
  const chars = Array.from(name)
  let n = Math.min(22, chars.length)
  while (n) {
    const text = chars.slice(0, n).join('') + (n < chars.length ? '…' : '')
    const w = ctx.measureText(text).width + (width <= 48 ? 4 : 8)
    if (w <= width) {
      const fit = { text, w }
      cache?.set(key, fit)
      return fit
    }
    n--
  }
}

// 使用真实字体宽度，先给所有头像、群聊星环和行星占位，再排文字。
// 绘制和点选共用同一个矩形，悬停、选中也不允许穿过别人的脸或名字。
export function placeLabels(ctx, targets, width, height, { selected, hover, nameCache, preview }) {
  const halo = (p) => 7 * Math.min(1, p.r / (p.star ? 20 : 8))
  const boxes = targets.map((p) => ({
    x: p.x,
    y: p.y,
    w: p.group || p.rings ? p.r * 3.6 + 2 : (p.r + halo(p)) * 2,
    h: (p.r + halo(p)) * 2,
  }))
  // 临时补出的姓名只能使用剩余空间，不能把已有姓名挤走或改变它们的点击位置。
  if (preview) {
    for (const p of targets) if (p.label) boxes.push(p.label)
  }
  const rank = (p) => (p.center ? 5 : p.id === selected ? 4 : p.id === hover ? 3 : p.star ? 2 : p.recent ? 1 : 0)
  const ordered = preview
    ? [preview]
    : [...targets].sort((a, b) => rank(b) - rank(a) || (b.at || '').localeCompare(a.at || ''))
  const budget = Math.max(4, Math.floor((width * height) / 15500))
  let placed = 0,
    attempts = 0
  for (const p of ordered) {
    if (!p.star && (placed >= budget || ++attempts > budget * 3)) break
    const active = p.center || p.id === selected || p.id === hover
    const compact = p.star && p.r < 18
    const dense = compact && p.r < 12 && !active && width * height < targets.length * 3000
    if (dense && p.r < 6) continue
    const h = dense ? 14 : compact ? 16 : 21
    const font = (compact ? '600 11px' : active ? '600 14px' : p.star ? '600 13px' : '12px') + ' system-ui,sans-serif'
    ctx.font = font
    const name = (p.name || '未命名').replace(/\s+/g, ' ').trim()
    const d = p.r + halo(p) + h / 2 + (dense ? 0.5 : 1.5)
    const widths = dense
      ? [48, 38, 32]
      : compact
        ? [active ? 140 : 66, 48, 32]
        : [active ? 190 : p.star ? 120 : 104, 78, 50]
    for (const max of widths) {
      const fit = fitText(ctx, name, Math.min(max, width - 10), p.star && !p.center ? nameCache : null)
      if (!fit) continue
      const side = p.r * (p.group || p.rings ? 1.8 : 1) + 10 + fit.w / 2
      const x = clamp(p.x, fit.w / 2 + 4, width - fit.w / 2 - 4)
      const positions = [[x, p.y + d]]
      // 拥挤时只在头像正下方署名，避免公转中名字在相邻角色之间跳动。
      if (!dense) positions.push([x, p.y - d], [p.x + side, p.y], [p.x - side, p.y])
      for (const [left, top] of positions) {
        const label = { ...fit, x: left, y: top, h, font }
        if (top < h / 2 + 1 || top > height - h / 2 - 1 || left < fit.w / 2 + 3 || left > width - fit.w / 2 - 3)
          continue
        if (boxes.some((b) => intersects(b, label))) continue
        p.label = label
        boxes.push(label)
        if (!p.star) placed++
        break
      }
      if (p.label) break
    }
  }
}
