import { drawPrimary, hash, nebula, orbTexture, portraitCache } from './celestialArt.js'
import { clamp, defaultView, placeLabels, projectSky } from './skyLayout.js'

const tau = 2 * Math.PI
const duration = 300
const ease = (t) => t * t * (3 - 2 * t)

export function planetarium(canvas, onChoose, onHover) {
  const ctx = canvas.getContext('2d')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const background = nebula(),
    textures = new Map(),
    nameCache = new Map(),
    accents = new Map(),
    memberAccents = new Map(),
    pausedSeconds = new Map(),
    fingers = new Map()
  const portraits = portraitCache(schedule)
  const dust = Array.from({ length: 42 }, (_, i) => ({
    u: hash('x' + i),
    v: hash('y' + i),
    phase: hash('a' + i) * tau,
  }))
  let width = 0,
    height = 0,
    frame,
    timer,
    state,
    layout
  let targets = [],
    links = [],
    hover = '',
    temporaryName,
    entering = new Map()
  let view = defaultView(),
    overview,
    readingView,
    transition,
    camera,
    lastFrame = 0,
    starTime = 0,
    stillUntil = 0,
    highlight = 0
  let moving = false,
    distance = 0,
    disposed = false

  function drawPlanet(p, active, pulse) {
    const { x, y, color, r } = p
    if (!textures.has(color)) textures.set(color, orbTexture(color))
    ctx.save()
    ctx.translate(x, y)
    ctx.globalAlpha *= active ? 1 : p.lum
    const radius = r * pulse
    const d = radius * 3.05
    const scale = Math.min(1, r / 8)
    ctx.lineWidth = scale
    ctx.strokeStyle = color + 'c0'
    function ring(start, end) {
      ctx.beginPath()
      ctx.ellipse(0, 0, radius * 1.78, radius * 0.48, -0.42, start, end)
      ctx.stroke()
    }
    if (p.rings) ring(Math.PI, tau)
    ctx.drawImage(textures.get(color), -d, -d, d * 2, d * 2)
    if (p.rings) ring(0, Math.PI)
    if (active || p.recent) {
      ctx.strokeStyle = active ? '#fff2c9' : color + '98'
      ctx.beginPath()
      ctx.arc(0, 0, radius + (active ? 6 : 4) * scale, 0, tau)
      ctx.stroke()
    }
    ctx.restore()
  }

  function label(p, strength) {
    const { x, y, w, h, text, font } = p.label
    ctx.save()
    ctx.font = font
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#060d254d'
    ctx.beginPath()
    ctx.roundRect(x - w / 2, y - (h - 1) / 2, w, h - 1, 8)
    ctx.fill()
    if (strength) {
      ctx.save()
      ctx.globalAlpha *= strength
      ctx.fillStyle = '#172544e6'
      ctx.fill()
      ctx.restore()
    }
    ctx.shadowColor = '#020821'
    ctx.shadowBlur = 5
    ctx.fillStyle = p.center || (!p.star && strength) ? '#ffe6b7' : p.star ? '#fffaf4' : '#e1eaff'
    ctx.fillText(text, x, y)
    ctx.restore()
  }

  // 主星高亮只改变当前头像及直接关联的线。中途换目标时从当前亮度反向过渡。
  function updateAccents(delta) {
    const step = reduced.matches ? 1 : (delta * 1000) / duration
    if (!state.owner && hover && !accents.has(hover)) accents.set(hover, 0)
    for (const [id, value] of accents) {
      const next = clamp(value + (id === hover ? step : -step), 0, 1)
      if (!next && id !== hover) accents.delete(id)
      else accents.set(id, next)
    }
    // 群成员只借用一部分高亮，不暂停他们的环光，也不向其他群或关系继续传递。
    memberAccents.clear()
    if (!accents.size) return
    for (const { a, b, kind } of links) {
      if (kind !== 'member' || !accents.has(a.id)) continue
      memberAccents.set(b.id, Math.max(memberAccents.get(b.id) ?? 0, accent(a.id) * 0.55))
    }
  }
  function accent(id) {
    return ease(accents.get(id) ?? 0)
  }
  function starAccent(id) {
    if (state.owner) return Number(id === hover || id === state.selected)
    return Math.max(accent(id), memberAccents.get(id) ?? 0)
  }
  function lightTime(id) {
    return starTime - (pausedSeconds.get(id) ?? 0)
  }

  function drawLinks(time) {
    ctx.lineWidth = 0.9
    ctx.strokeStyle = '#b6d5ff46'
    for (const { rx, ry } of layout.rings) {
      ctx.beginPath()
      ctx.ellipse(layout.x, layout.y, rx, ry, 0, 0, tau)
      ctx.stroke()
      const a = time * 0.38 + rx * 0.13
      ctx.beginPath()
      ctx.ellipse(layout.x, layout.y, rx, ry, 0, a - 0.24, a)
      ctx.strokeStyle = '#b9d8ff9e'
      ctx.stroke()
      ctx.strokeStyle = '#b6d5ff46'
      ctx.fillStyle = '#ffefd0'
      ctx.beginPath()
      ctx.arc(layout.x + Math.cos(a) * rx, layout.y + Math.sin(a) * ry, 1.9, 0, tau)
      ctx.fill()
    }
    const focus = state.owner && (hover || state.selected)
    for (const { a, b, kind } of links) {
      const focused = focus === a.id || focus === b.id
      ctx.strokeStyle = focused
        ? '#ffe5bdde'
        : kind === 'promise'
          ? '#ffe3a6b8'
          : kind === 'member'
            ? '#d5bdff85'
            : '#a6d8ff77'
      ctx.lineWidth = focused || kind === 'promise' ? 1.4 : 0.85
      if (kind === 'member') ctx.setLineDash([3, 5])
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      ctx.lineTo(b.x, b.y)
      ctx.stroke()
      const strength = Math.max(accent(a.id), accent(b.id))
      if (strength) {
        ctx.save()
        ctx.globalAlpha *= strength
        ctx.strokeStyle = '#ffe5bdbd'
        ctx.lineWidth = 1.4
        ctx.stroke()
        ctx.restore()
      }
      if (kind === 'member') ctx.setLineDash([])
      if (focused || kind === 'promise') {
        const t = (time * 0.45 + hash(a.id)) % 1
        ctx.fillStyle = '#fff1c9'
        ctx.beginPath()
        ctx.arc(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, 2, 0, tau)
        ctx.fill()
      }
    }
  }

  // 头像、连线、文字与拾取共用同一帧的投影坐标。
  function inFrame(p) {
    return p && p.opacity !== 0 && p.x >= 0 && p.x <= width && p.y >= 0 && p.y <= height
  }
  function arrange(reveal = false, redraw = true) {
    if (!state || !width || !height) return
    layout = projectSky(state, width, height, view)
    // 目录可以选中视野外的记忆。回放退到很早的日期时也可能只剩屏外主星。
    // 仅在数据变化时带回目标，手动拖动过程中不抢回视角。
    if (reveal) {
      const target = layout.byId.get(state.selected) || (!layout.stars.some(inFrame) && layout.stars[0])
      if (target && !inFrame(target)) {
        view.x += width / 2 - target.x
        view.y += height / 2 - target.y
        layout = projectSky(state, width, height, view)
      }
    }
    const { stars, byId } = layout
    targets = stars.filter(inFrame)
    links = []
    if (state.owner) {
      let lastPromise
      for (const p of stars) {
        if (!p.promise) continue
        if (lastPromise) links.push({ a: lastPromise, b: p, kind: 'promise' })
        lastPromise = p
      }
    } else {
      for (const link of state.links) {
        const a = byId.get(link.a),
          b = byId.get(link.b)
        if (a && b && (inFrame(a) || inFrame(b))) links.push({ a, b, kind: link.kind })
      }
    }
    placeLabels(ctx, targets, width, height, { selected: state.selected, hover: state.owner ? hover : '', nameCache })
    if (!state.owner) previewName()
    if (redraw) schedule()
  }

  function draw(now) {
    frame = null
    if (!layout || document.hidden || disposed) return
    const delta = clamp((now - lastFrame) / 1000, 0, 0.06)
    lastFrame = now
    const time = reduced.matches ? 0 : now / 1000
    updateAccents(delta)
    // 只扣除该头像自己的悬停时间，其他头像的星芒与环光照常运转。
    if (!reduced.matches) {
      starTime += delta
      if (hover && layout.byId.get(hover)?.star) pausedSeconds.set(hover, (pausedSeconds.get(hover) ?? 0) + delta)
    }
    const progress = (start) => (reduced.matches ? 1 : ease(clamp((now - start) / duration, 0, 1)))
    if (camera) {
      const t = progress(camera.start)
      for (const key of Object.keys(camera.to)) view[key] = camera.from[key] + (camera.to[key] - camera.from[key]) * t
      if (t === 1) camera = null
      arrange(false, false)
    }
    // 悬停只固定星图位置，移开即续转，不触发手势结束后的等待与缓启动。
    const paused =
      reduced.matches ||
      fingers.size ||
      state.playing ||
      state.owner ||
      camera ||
      transition ||
      Math.abs(view.x) + Math.abs(view.y) > 0.5 ||
      view.zoom > 1
    if (paused) stillUntil = now + 350
    else if (!hover && now > stillUntil && targets.length) {
      view.motion += delta * ease(clamp((now - stillUntil) / 600, 0, 1))
      arrange(false, false)
    }
    const travel = transition ? progress(transition.start) : 1
    if (travel >= 1) transition = null
    // 背景纹理固定。只让少量远景星点亮灭，所有位移由可交互的星系承担。
    ctx.drawImage(background, -24, -24, width + 48, height + 48)
    ctx.fillStyle = '#fff4d1'
    for (const star of dust) {
      ctx.globalAlpha = 0.32 + 0.26 * Math.sin(time * 1.2 + star.phase)
      const x = star.u * width,
        y = star.v * height
      ctx.fillRect(x - 2, y, 5, 1)
      ctx.fillRect(x, y - 2, 1, 5)
    }
    ctx.globalAlpha = 1
    ctx.save()
    if (transition) {
      const { id, dx, dy, outgoing, anchor } = transition
      for (const p of outgoing) {
        if (p.id === id) continue
        ctx.globalAlpha = (1 - travel) * (p.opacity ?? 1)
        if (p.star) drawPrimary(ctx, p, portraits.get(p.avatar), 0, lightTime(p.id))
        else drawPlanet(p, false, 1)
      }
      // 进出共享同一个头像，锚点之外的星体从轨道向外展开或向内收拢。
      ctx.translate(dx * (1 - travel), dy * (1 - travel))
      if (anchor) {
        const scale = 1 + (transition.leaving ? 0.17 : -0.17) * (1 - travel)
        ctx.translate(anchor.x, anchor.y)
        ctx.scale(scale, scale)
        ctx.translate(-anchor.x, -anchor.y)
      }
    }
    ctx.globalAlpha = travel
    drawLinks(time)
    const selected = layout.byId.get(state.selected)
    if (selected && inFrame(selected)) {
      ctx.save()
      ctx.globalAlpha *= progress(highlight)
      ctx.strokeStyle = '#ffe4a9a6'
      ctx.beginPath()
      ctx.moveTo(layout.x, layout.y)
      ctx.lineTo(selected.x, selected.y)
      ctx.stroke()
      ctx.restore()
    }
    for (const p of targets) {
      const active = p.id === hover || p.id === state.selected
      const born = entering.get(p.id)
      const fade = born ? progress(born) : 1
      if (fade === 1) entering.delete(p.id)
      ctx.globalAlpha = transition?.id === p.id ? 1 : (p.opacity ?? 1) * fade * travel
      const pulse = reduced.matches ? 1 : 1 + 0.045 * Math.sin(time * 1.6 + hash(p.id) * 78)
      if (p.star) drawPrimary(ctx, p, portraits.get(p.avatar), starAccent(p.id), lightTime(p.id))
      else if (!active) drawPlanet(p, false, pulse)
    }
    ctx.globalAlpha = travel
    // 选中或预览的行星最后绘制，密集轨道中的相邻星体不能盖住选中环。
    if (state.owner) {
      const preview = layout.byId.get(hover)
      if (preview && !preview.star && preview !== selected) drawPlanet(preview, true, 1)
      if (selected && inFrame(selected)) drawPlanet(selected, true, 1)
    }
    for (const p of targets) {
      if (!p.label) continue
      ctx.globalAlpha = (p.opacity ?? 1) * travel * (entering.has(p.id) ? progress(entering.get(p.id)) : 1)
      if (p === temporaryName) ctx.globalAlpha *= accent(p.id)
      label(p, starAccent(p.id))
    }
    ctx.restore()
    if (reduced.matches) return
    if (transition || camera || now - highlight < duration) schedule()
    else timer = setTimeout(schedule, 26)
  }
  function schedule() {
    clearTimeout(timer)
    if (!disposed && !document.hidden && !frame) frame = requestAnimationFrame(draw)
  }
  function resize() {
    nameCache.clear()
    const dpr = Math.min(2, devicePixelRatio)
    width = canvas.clientWidth
    height = canvas.clientHeight
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    arrange(true)
  }
  function locate(e) {
    const rect = canvas.getBoundingClientRect()
    return { x: ((e.clientX - rect.left) * width) / rect.width, y: ((e.clientY - rect.top) * height) / rect.height }
  }
  function hit({ x, y }, retain = false) {
    if (transition) return
    let best,
      score = Infinity
    for (const p of targets) {
      const l = p.label
      if (l && Math.abs(x - l.x) <= l.w / 2 && Math.abs(y - l.y) <= l.h / 2) return p
      const d = Math.hypot(x - p.x, y - p.y)
      if (d <= Math.max(22, p.r + 6) && d < score) {
        best = p
        score = d
      }
    }
    // 头像和姓名之间有小段空隙。只扩大已悬停角色的退出边界，别的头像和文字仍优先命中。
    const current = retain && hover && layout?.byId.get(hover)
    if (current && current !== best && (!best || score > best.r)) {
      const d = Math.hypot(x - current.x, y - current.y)
      const l = current.label
      if (d <= Math.max(22, current.r + 6) + 5 && d < score + 5) return current
      if (!best && l && Math.abs(x - l.x) <= l.w / 2 + 5 && Math.abs(y - l.y) <= l.h / 2 + 5) return current
    }
    return best
  }
  function previewName() {
    if (temporaryName) temporaryName.label = undefined
    temporaryName = undefined
    const p = layout?.byId.get(hover)
    if (!inFrame(p) || p.label) return
    placeLabels(ctx, targets, width, height, { hover, nameCache, preview: p })
    if (p.label) temporaryName = p
  }
  function preview(id) {
    if (id === hover) return
    if (!id) stillUntil = 0
    hover = id
    onHover(id)
    canvas.style.cursor = id ? 'pointer' : ''
    if (!state.owner) previewName()
    else if (!id || !layout?.byId.get(id)?.label) arrange(false, false)
    schedule()
  }
  function span() {
    const [a, b] = fingers.values()
    return Math.max(1, Math.hypot(a.x - b.x, a.y - b.y))
  }
  function animateView(to) {
    preview('')
    if (reduced.matches) {
      view = to
      arrange()
      return
    }
    camera = { from: { ...view }, to, start: performance.now() }
    schedule()
  }
  function zoomButton(factor) {
    const target = camera?.to ?? view
    const zoom = clamp(target.zoom * factor, 1, 5)
    const ratio = zoom / target.zoom
    const next = { ...target, x: target.x * ratio, y: target.y * ratio, zoom }
    const { stars } = projectSky(state, width, height, next)
    if (stars.length && !stars.some(inFrame)) centerNearest(next, stars)
    animateView(next)
  }
  // 少量主星的轨道中心可能留空，防止按钮放大或手势平移后只剩背景。
  function centerNearest(next, stars) {
    const distanceToCenter = (p) => Math.hypot(p.x - width / 2, p.y - height / 2)
    const closest = stars.reduce((a, b) => (distanceToCenter(a) < distanceToCenter(b) ? a : b))
    next.x += width / 2 - closest.x
    next.y += height / 2 - closest.y
  }
  function magnify(factor, x, y) {
    camera = null
    const zoom = clamp(view.zoom * factor, 1, 5)
    const ratio = zoom / view.zoom
    view.x = view.x * ratio + (x - width / 2) * (1 - ratio)
    view.y = view.y * ratio + (y - height / 2) * (1 - ratio)
    view.zoom = zoom
    arrange()
  }
  canvas.onpointerdown = (e) => {
    if (e.button !== 0) return
    camera = null
    stillUntil = performance.now() + 600
    canvas.setPointerCapture(e.pointerId)
    fingers.set(e.pointerId, locate(e))
    moving = fingers.size > 1
    if (moving) distance = span()
  }
  canvas.onpointermove = (e) => {
    const p = locate(e),
      prior = fingers.get(e.pointerId)
    if (!prior) {
      if (e.pointerType !== 'touch' && !fingers.size) {
        preview(hit(p, true)?.id ?? '')
      }
      return
    }
    const x = p.x - prior.x,
      y = p.y - prior.y
    if (!moving && Math.hypot(x, y) < (e.pointerType === 'touch' ? 7 : 4)) return
    fingers.set(e.pointerId, p)
    moving = true
    preview('')
    if (fingers.size > 1) {
      const next = span()
      const [a, b] = fingers.values()
      magnify(next / distance, (a.x + b.x) / 2, (a.y + b.y) / 2)
      distance = next
    } else {
      if (layout?.pannable) {
        view.x += x
        view.y += y
      } else {
        view.yaw += x * 0.009
        view.pitch = clamp(view.pitch + y * 0.005, -0.5, 0.5)
      }
      arrange()
    }
  }
  canvas.onpointerup = (e) => {
    if (!fingers.delete(e.pointerId)) return
    if (moving) {
      if (!fingers.size && !targets.length && layout?.stars.length) {
        const next = { ...view }
        centerNearest(next, layout.stars)
        animateView(next)
      }
      return
    }
    const p = hit(locate(e), e.pointerType !== 'touch')
    if (p) onChoose(p.center ? '' : p.id)
  }
  canvas.onpointercancel = canvas.onlostpointercapture = (e) => fingers.delete(e.pointerId)
  canvas.onpointerleave = () => preview('')
  canvas.onwheel = (e) => {
    e.preventDefault()
    const p = locate(e)
    magnify(Math.exp(-clamp(e.deltaY, -160, 160) * 0.0016), p.x, p.y)
  }
  function reset() {
    animateView({ ...defaultView(), motion: view.motion })
  }
  const observer = new ResizeObserver(resize)
  observer.observe(canvas)
  document.addEventListener('visibilitychange', schedule)
  reduced.addEventListener('change', schedule)
  return {
    reset,
    magnify: zoomButton,
    preview,
    update(next) {
      nameCache.clear()
      const previous = state
      const changed = previous?.owner?.cid !== next.owner?.cid
      const filtered = previous?.query !== next.query || previous?.kind !== next.kind
      const selected = previous?.selected !== next.selected
      const before = layout?.byId
      const outgoing = targets
      const now = performance.now()
      if (changed || filtered) {
        if (changed && !previous?.owner) overview = { ...view, x: 0, y: 0, zoom: 1 }
        view = changed && !next.owner && overview ? overview : defaultView()
        readingView = null
        transition = null
        entering.clear()
      } else if (selected) {
        if (!previous?.selected) readingView = { ...view }
        if (!next.selected && readingView) view = readingView
        highlight = now
      }
      if (changed || filtered || selected) {
        camera = null
        hover = ''
        temporaryName = undefined
        accents.clear()
        onHover('')
        canvas.style.cursor = ''
      }
      state = next
      arrange(true)
      if (!layout) return
      if (changed && before) {
        const id = next.owner?.cid || previous.owner.cid
        const from = before.get(id),
          to = layout.byId.get(id)
        if (!reduced.matches) {
          const visible = inFrame(from) && inFrame(to)
          transition = {
            id,
            start: now,
            outgoing,
            leaving: !next.owner,
            anchor: visible ? to : null,
            dx: visible ? from.x - to.x : 0,
            dy: visible ? from.y - to.y : 0,
          }
        }
      } else if (before && !reduced.matches) {
        for (const p of targets) {
          if (!before.has(p.id) || (filtered && !p.center && before.size !== layout.byId.size)) {
            entering.set(p.id, now)
            highlight = now
          }
        }
      }
    },
    dispose() {
      disposed = true
      portraits.clear()
      document.removeEventListener('visibilitychange', schedule)
      reduced.removeEventListener('change', schedule)
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.onpointerdown = canvas.onpointermove = canvas.onpointerup = canvas.onpointerleave = canvas.onwheel = null
      canvas.onpointercancel = canvas.onlostpointercapture = null
    },
  }
}
