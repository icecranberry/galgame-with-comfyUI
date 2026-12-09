import * as T from 'three'
import { BoosterPack3D } from './cards.js'
import { clearGroup, studioEnvironment } from './materials.js'
import { packHeight } from './packTear.js'
import { packIdlePose } from './packIdle.js'
import { createPrints } from './print.js'

export function createPackPreview(container) {
  const canvas = document.createElement('canvas')
  canvas.setAttribute('aria-label', '卡包预览')
  canvas.setAttribute('role', 'img')
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true })
  const renderer = gl ? new T.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true }) : null
  const scene = new T.Scene()
  const model = new T.Group()
  const camera = new T.PerspectiveCamera(26, 1, 0.1, 30)
  const prints = createPrints()
  const environment = renderer && studioEnvironment(renderer)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let revision = 0, sheet, frame = 0, lastFrame = null, elapsed = 0, visible = false, width = 0, height = 0
  if (renderer) {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    scene.environment = environment.texture
    const key = new T.DirectionalLight(0xf4f8ff, 2.12)
    key.position.set(-3, 4, 5)
    scene.add(model, key)
    container.replaceChildren(canvas)
  }
  function render() {
    if (!width || !height) return
    const { yaw, pitch, roll, bob } = packIdlePose(elapsed, reduced.matches ? 0 : 1)
    if (renderer) {
      model.rotation.set(pitch, yaw, roll, 'YXZ')
      model.position.y = bob
      renderer.render(scene, camera)
    } else if (sheet) {
      const lift = -bob * height * 0.85 / packHeight
      sheet.canvas.style.transform = `translateY(${lift}px) rotate(${-roll}rad) scale(${Math.cos(yaw)}, ${Math.cos(pitch)})`
    }
  }
  const resize = new ResizeObserver(() => {
    width = container.clientWidth
    height = container.clientHeight
    if (renderer && width && height) {
      const halfHeight = Math.max(packHeight * 0.59, 1.3 * height / width)
      camera.aspect = width / height
      camera.position.z = halfHeight / Math.tan(T.MathUtils.degToRad(camera.fov / 2))
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }
    render()
  })
  resize.observe(container)
  function tick(stamp) {
    if (lastFrame !== null) elapsed += Math.min(0.2, (stamp - lastFrame) / 1000)
    lastFrame = stamp
    render()
    frame = requestAnimationFrame(tick)
  }
  function updatePlayback() {
    if (visible && !document.hidden && !reduced.matches) {
      if (!frame) frame = requestAnimationFrame(tick)
    } else {
      cancelAnimationFrame(frame)
      frame = 0
      lastFrame = null
      if (visible && !document.hidden) render()
    }
  }
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    updatePlayback()
  })
  visibility.observe(container)
  reduced.addEventListener('change', updatePlayback)
  document.addEventListener('visibilitychange', updatePlayback)
  return {
    async show(series) {
      const current = ++revision
      let ready
      if (renderer) {
        clearGroup(model)
        const { pack } = BoosterPack3D(prints, series.id, true, series)
        model.add(pack)
        ready = pack.userData.printReady.then(([, assets]) => assets.every(Boolean))
      } else {
        sheet?.dispose()
        sheet = prints.sheet('pack', { seriesId: series.id, packSeries: series }, 512)
        sheet.canvas.className = 'paper-pack-preview'
        sheet.canvas.setAttribute('role', 'img')
        sheet.canvas.setAttribute('aria-label', '卡包预览')
        container.replaceChildren(sheet.canvas)
        ready = sheet.ready().then(assets => assets.every(Boolean))
      }
      const loaded = await ready
      if (current !== revision) return
      render()
      if (!loaded) throw new Error('封面预览加载失败')
    },
    dispose() {
      revision++
      cancelAnimationFrame(frame)
      resize.disconnect()
      visibility.disconnect()
      reduced.removeEventListener('change', updatePlayback)
      document.removeEventListener('visibilitychange', updatePlayback)
      clearGroup(model)
      sheet?.dispose()
      prints.dispose()
      environment?.dispose()
      renderer?.dispose()
      renderer?.forceContextLoss()
      container.replaceChildren()
    },
  }
}
