import * as T from 'three'
import { precipitation } from './precipitation.js'
import { makeCutaway } from './roomScene.js'
import { buildPiece, windowGlow, PITCH } from './buildingPieces.js'
import { BASE, DURATION, assemblyPose, contactEffect, floorY, liftingJacks, recoil } from './assembly.js'

const limit = (x, a, b) => Math.max(a, Math.min(b, x))
const smooth = (t) => t * t * (3 - 2 * t)

function frameFor(state) {
  const split = state.groups.length > 1
  return { height: state.groups[0].length, spread: split ? 1 : 0 }
}

function changeFor(prev, next) {
  if (!prev || prev.mode !== next.mode || Math.abs(next.total - prev.total) !== 1) return null
  const adding = next.total > prev.total
  if (next.page !== prev.page) {
    // First room in a new pair of buildings.
    if (adding && next.page > prev.page && next.groups[0].length === 1) {
      return { adding, wing: 0, level: 0, before: { height: 0, spread: 0 } }
    }
    return null
  }
  const larger = adding ? next : prev
  const smaller = adding ? prev : next
  const wing = larger.groups.length - 1
  // Room addresses compact across wings. Only the last house loses a physical
  // floor. For a removal within that house extract the matching module.
  const old = larger.groups[wing]
  const rest = smaller.groups[wing] ?? []
  if (old.length !== rest.length + 1) return null
  const removed = old.findIndex((room) => !rest.some((r) => r.id === room.id))
  const level = adding ? old.length - 1 : Math.max(0, removed)
  return {
    adding,
    wing,
    level,
    before: frameFor(prev),
    newWing: !smaller.groups[wing],
    removed: adding ? null : prev.groups,
  }
}

export function mountApartment(host, marker, { onSelect, onLoss, onWindow, onProject }) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.autoUpdate = false
  renderer.shadowMap.type = T.PCFShadowMap
  const canvas = renderer.domElement
  canvas.setAttribute('aria-hidden', 'true')
  host.appendChild(canvas)
  const scene = new T.Scene()
  const weather = precipitation(scene)
  const camera = new T.OrthographicCamera(-8, 8, 6, -6, 0.1, 110)
  const sky = new T.HemisphereLight(0xcadfff, 0xce9e9f, 1.5)
  const key = new T.DirectionalLight(0xffdfae, 1.8)
  const rim = new T.DirectionalLight(0x8cbfff, 1.5)
  rim.position.set(-6, 8, -3)
  scene.add(key, key.target, rim, sky)
  key.castShadow = true
  key.shadow.mapSize.set(1024, 1024)
  key.shadow.bias = -0.00045
  key.shadow.normalBias = 0.019
  Object.assign(key.shadow.camera, { left: -18, right: 18, top: 19, bottom: -19, near: 0.1, far: 95 })
  key.shadow.camera.updateProjectionMatrix()

  const glow = windowGlow()
  const wings = []
  const ray = new T.Raycaster()
  const projected = new T.Vector3()
  const pointer = new T.Vector2()
  let projectionDirty = true
  let aspect = 1,
    angle = -0.39,
    gesture,
    data,
    motion,
    frame,
    cutaway,
    timer,
    opening = false,
    shadowsMoving = false,
    lost = false,
    hour
  function ensureWing(i, count) {
    if (!wings[i]) {
      const root = new T.Group()
      const base = buildPiece('base', 0, i, glow)
      const roof = buildPiece('roof', 0, i, glow)
      const jacks = liftingJacks(),
        impact = contactEffect(),
        latch = contactEffect()
      base.anchor.position.y = BASE
      root.add(base.anchor, roof.anchor, jacks.group, impact.group, latch.group)
      scene.add(root)
      wings[i] = { root, base, roof, jacks, impact, latch, levels: [] }
    }
    const { levels, root } = wings[i]
    while (levels.length < count) {
      const unit = buildPiece('room', levels.length + 1, i, glow)
      root.add(unit.anchor)
      levels.push(unit)
    }
  }

  // The schedule clock and the current activity use the same server time zone.
  function relight() {
    if (!data) return
    const date = new Date()
    hour = data.clock
      ? Number(data.clock.slice(0, 2)) + Number(data.clock.slice(3, 5)) / 60
      : date.getHours() + date.getMinutes() / 60
    const day = hour >= 6 && hour < 18
    sky.intensity = day ? 1.96 : 1.18
    key.intensity = day ? 2.12 : 0.98
    key.color.set(day ? 0xffdcab : 0xbcdcff)
    renderer.shadowMap.needsUpdate = true
    if (data.sky.cloud) key.intensity *= 0.69
    if (cutaway) {
      weather(null)
      sky.intensity = day ? 1.78 : data.life.light === 'on' ? 1.13 : 0.59
      key.intensity = day ? 1.67 : data.life.light === 'on' ? 0.87 : 0.45
      if (data.sky.cloud) key.intensity *= 0.69
      cutaway.update(data, performance.now(), reduced.matches)
      return
    }
    const groups = motion?.removed || data.groups
    shadowsMoving = groups.some((rooms) => rooms.some((room) => room.life.awake.length))
    wings.forEach(({ base, roof, levels }, i) => {
      base.light(!day, hour)
      roof.light(false, hour)
      levels.forEach((unit, j) => {
        const room = groups[i]?.[j]
        unit.light(room && { ...room.life, windowState: data.settingsFor(room.id) }, hour)
      })
    })
  }

  function finishMotion() {
    if (motion && !motion.adding && !motion.newWing) {
      // Reuse the extracted storey next time. The remaining balconies and
      // windows must stay attached to the same floors through the landing.
      const { levels } = wings[motion.wing]
      levels.push(...levels.splice(motion.level, 1))
    }
    motion = null
  }

  // 门牌和线框共享楼层的世界坐标。只描正面和可见侧面的外沿，不画穿过窗户的背边。
  function projectFloors(groups) {
    const width = canvas.width / renderer.getPixelRatio()
    const height = canvas.height / renderer.getPixelRatio()
    marker.toggleAttribute('data-compact', width / groups.length < 440)
    const front = 1.98
    // 转至正面时连续收起侧边，避免左右换向的瞬间出现竖直尖角。
    const side = front - 3.94 * smooth(limit(Math.abs(angle) / 0.22, 0, 1))
    const left = [-2.81, front]
    const right = [2.81, front]
    const face = angle < 0 ? [left, right, [2.81, side]] : [[-2.81, side], left, right]
    onProject(groups.flatMap((rooms, i) => {
      const world = wings[i].root.matrixWorld
      function point(x, y, z) {
        projected.set(x, y, z).applyMatrix4(world).project(camera)
        return [(1 + projected.x) * width / 2, (1 - projected.y) * height / 2]
      }
      return rooms.map((room, level) => {
        const bottom = floorY(level)
        const [x, y] = point(-2.41, bottom + 1.1, 1.93)
        const edge = (h) => face.map(([u, v]) => point(u, h, v))
        const corners = [...edge(bottom + PITCH), ...edge(bottom).reverse()]
        return { id: room.id, x, y, path: 'M' + corners.join('L') + 'Z' }
      })
    }))
  }

  // Only translations and camera framing change during assembly. A floor, with its
  // railings, lamps, side walls and plants, stays one solid full-size draw group.
  function draw(now = performance.now()) {
    if (!data || lost) return
    if (cutaway) {
      marker.style.opacity = '0'
      const wasOpening = opening
      opening = cutaway.pose(camera, aspect, now, reduced.matches)
      key.position.set(5, 11, 8)
      key.target.position.set(0, 1, 0)
      if (opening || wasOpening) renderer.shadowMap.needsUpdate = true
      renderer.render(scene, camera)
      return
    }
    if (motion) renderer.shadowMap.needsUpdate = true
    const ms = motion ? now - motion.start : 0
    if (motion && (ms >= DURATION || reduced.matches)) {
      finishMotion()
      relight()
    }
    const end = frameFor(data)
    const before = motion?.before ?? end
    const pose = motion && assemblyPose(ms, motion.adding)
    const mix = pose?.framing ?? 1
    const spread =
      before.spread + (end.spread - before.spread) * smooth(limit((ms - (motion?.adding ? 0 : 310)) / 640, 0, 1))
    const height = before.height + (end.height - before.height) * mix
    const reserve = motion && !motion.newWing ? pose.clearance : 0
    const half = Math.max(4.04 + height * 1.03 + reserve * 0.52, (5.68 + 5.49 * spread) / aspect)
    const travel = (half * aspect + 3.9 - spread * 5.45) / Math.cos(angle)
    const mid = 1.68 + height * 0.996 + reserve * 0.5
    const kick = pose ? recoil(pose.impact) + 0.47 * recoil(pose.lock) : 0
    Object.assign(camera, { left: -half * aspect, right: half * aspect, top: half + kick, bottom: -half + kick })
    camera.position.set(0, mid + 8.4, 40)
    camera.lookAt(0, mid, 0)
    camera.updateProjectionMatrix()
    weather(data.sky, reduced.matches ? 0 : now, half, aspect, mid)
    key.position.set(15, mid + 28, 23)
    key.target.position.set(0, mid, 0)
    const groups = motion?.removed ?? data.groups
    marker.inert = Boolean(motion)
    marker.style.opacity = motion ? '0' : '1'
    wings.forEach(({ root, roof, levels, jacks, impact, latch }, i) => {
      const rooms = groups[i]
      root.visible = Boolean(rooms)
      if (!rooms) return
      root.rotation.y = angle
      const changing = i === motion?.wing
      const module = changing && !motion.newWing
      const offset = module ? pose.roof - (motion.adding ? PITCH : 0) : 0
      root.position.set(i ? 5.45 : -5.45 * spread, 0, 0)
      if (changing && motion.newWing) {
        // Bring the second house in as a single unit, then set it on the ground.
        root.position.x += pose.x * (half * aspect + 0.6)
        root.position.y = pose.y
      }
      roof.anchor.position.y = floorY(rooms.length) - PITCH + offset
      jacks.show(floorY(motion?.level ?? 0), module ? pose.roof + (motion.adding ? 0 : PITCH) : 0)
      impact.show(changing ? pose.impact : -1, motion?.newWing ? 0 : floorY(motion?.level ?? 0))
      latch.show(module ? pose.lock : -1, floorY(rooms.length))
      levels.forEach(({ anchor, wall, windows }, j) => {
        anchor.visible = j < rooms.length
        if (!anchor.visible) return
        windows.paint(reduced.matches ? 0 : now)
        const moving = module && j === motion.level
        const raised = module && !motion.adding && j > motion.level
        anchor.position.set(
          moving ? pose.x * Math.max(7.5, travel) : 0,
          floorY(j) + (moving ? pose.y : raised ? offset : 0),
          0,
        )
        wall.userData.roomId = rooms[j].id
      })
    })
    scene.updateMatrixWorld()
    camera.updateMatrixWorld()
    renderer.render(scene, camera)
    // 灯影和天气刷新时无需重新投影，外扩光晕由 SVG 自行播放。
    if (!motion && projectionDirty) {
      projectionDirty = false
      projectFloors(groups)
    }
  }

  function stop() {
    cancelAnimationFrame(frame)
    clearTimeout(timer)
  }
  // Only the brief assembly, opening and key swing use full frame rate.
  // Static rooms stop drawing. Steam and window silhouettes update less often.
  function animate() {
    stop()
    if (lost || document.hidden || !data) return
    draw()
    if (reduced.matches) return
    if (motion || opening || cutaway?.swinging) frame = requestAnimationFrame(animate)
    else if (cutaway ? cutaway.steaming || cutaway.climate.active : shadowsMoving || data.sky.snow || data.sky.rain) {
      timer = setTimeout(
        () => {
          frame = requestAnimationFrame(animate)
        },
        cutaway || data.sky.snow || data.sky.rain ? 30 : 110,
      )
    }
  }
  document.addEventListener('visibilitychange', animate)
  reduced.addEventListener('change', animate)
  function update(next) {
    const change = reduced.matches || next.inside || data?.inside ? null : changeFor(data, next)
    next.groups.forEach((rooms, i) => ensureWing(i, rooms.length))
    if (
      next.inside !== data?.inside ||
      data?.total !== next.total ||
      data?.page !== next.page ||
      data?.mode !== next.mode
    ) {
      cancelAnimationFrame(frame)
      finishMotion()
      motion = change ? { ...change, start: performance.now() } : null
    }
    if (next.inside && !cutaway) {
      wings.forEach((wing) => {
        wing.root.visible = false
      })
      cutaway = makeCutaway(scene)
    } else if (!next.inside && cutaway) {
      cutaway.dispose()
      cutaway = null
      opening = false
    }
    if (data?.selected !== next.selected || data?.inside !== next.inside) {
      if (gesture?.cloth) cutaway?.climate.release()
      gesture = null
    }
    data = next
    projectionDirty = true
    relight()
    animate()
  }
  function resize() {
    const w = host.clientWidth,
      h = host.clientHeight
    if (!w || !h || lost) return
    aspect = w / h
    projectionDirty = true
    renderer.setSize(w, h)
    draw()
  }
  const observer = new ResizeObserver(resize)
  observer.observe(host)
  resize()
  const clock = setInterval(() => {
    if (!document.hidden && !lost && !data?.clock) {
      relight()
      draw()
    }
  }, 60000)

  function aim(x, y) {
    const bounds = canvas.getBoundingClientRect()
    pointer.set(((x - bounds.left) * 2) / bounds.width - 1, 1 - ((y - bounds.top) * 2) / bounds.height)
    ray.setFromCamera(pointer, camera)
  }
  function pick(x, y) {
    if (opening || motion || lost || !data) return null
    aim(x, y)
    if (cutaway) return cutaway.pick(ray)
    const walls = wings.flatMap(({ root, levels }) =>
      root.visible ? levels.filter((u) => u.anchor.visible).map((u) => u.wall) : [],
    )
    return ray.intersectObjects(walls, false)[0]?.object.userData.roomId ?? null
  }
  function turn(value) {
    renderer.shadowMap.needsUpdate = true
    projectionDirty = true
    if (cutaway) cutaway.turn(value)
    else angle = limit(value, -0.93, 0.93)
    draw()
  }
  // 门牌和楼体共用一次指针手势，拖动后即使回到起点也不打开房间。
  function startGesture(e) {
    if (e.button !== 0 || gesture) return
    gesture = {
      x: e.clientX, y: e.clientY, angle: cutaway?.angle ?? angle, id: e.pointerId,
      plaque: marker.contains(e.target), dragged: false,
    }
    if (cutaway && !opening && !lost) {
      aim(e.clientX, e.clientY)
      gesture.cloth = cutaway.climate.grab(ray)
    }
    canvas.setPointerCapture(e.pointerId)
  }
  host.addEventListener('pointerdown', startGesture)
  canvas.onpointermove = (e) => {
    if (gesture?.id !== e.pointerId) return
    if (!cutaway && !gesture.dragged) {
      if (Math.hypot(e.clientX - gesture.x, e.clientY - gesture.y) <= 5) return
      gesture.dragged = true
    }
    if (gesture.cloth) {
      aim(e.clientX, e.clientY)
      cutaway.climate.move(ray)
      animate()
    } else turn(gesture.angle + (e.clientX - gesture.x) * 0.007)
  }
  function releaseCurtain() {
    const patch = cutaway?.climate.release()
    gesture = null
    if (patch) onWindow(patch)
    animate()
  }
  canvas.onpointerup = (e) => {
    if (gesture?.id !== e.pointerId) return
    if (gesture.cloth) return releaseCurtain()
    const d = Math.hypot(e.clientX - gesture.x, e.clientY - gesture.y)
    const { plaque, dragged } = gesture
    gesture = null
    if (dragged || d > 5) return
    const id = plaque ? data.selected : pick(e.clientX, e.clientY)
    if (id !== null) onSelect(id)
    else if (cutaway && !opening && !lost && cutaway.climate.isGlass(ray)) onWindow({ open: !data.windowState.open })
  }
  canvas.onlostpointercapture = canvas.onpointercancel = (e) => {
    if (gesture?.id !== e.pointerId) return
    if (gesture.cloth) return releaseCurtain()
    gesture = null
  }
  function contextLost(e) {
    e.preventDefault()
    lost = true
    finishMotion()
    stop()
    onLoss(true)
  }
  function restored() {
    lost = false
    onLoss(false)
    relight()
    resize()
    animate()
  }
  canvas.addEventListener('webglcontextlost', contextLost)
  canvas.addEventListener('webglcontextrestored', restored)
  function dispose() {
    host.removeEventListener('pointerdown', startGesture)
    canvas.removeEventListener('webglcontextlost', contextLost)
    canvas.removeEventListener('webglcontextrestored', restored)
    stop()
    document.removeEventListener('visibilitychange', animate)
    reduced.removeEventListener('change', animate)
    wings.forEach(({ levels }) => levels.forEach((unit) => unit.windows?.dispose()))
    clearInterval(clock)
    observer.disconnect()
    cutaway?.dispose()
    scene.traverse((m) => {
      if (m.isInstancedMesh) m.dispose()
      if (!m.isSprite) m.geometry?.dispose()
      m.material?.dispose()
    })
    glow.dispose()
    key.shadow.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    canvas.remove()
  }
  return { update, pick, rotate: (delta) => turn((cutaway?.angle ?? angle) + delta), dispose }
}
