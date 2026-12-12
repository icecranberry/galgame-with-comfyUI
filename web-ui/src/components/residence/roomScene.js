import * as T from 'three'
import { makeClimate } from './windowClimate.js'
import { model } from './roomObjects.js'
import { makeRack } from './roomRack.js'
import { makeTraces } from './roomTraces.js'
import { themes, frontPanel, furnish } from './roomFurniture.js'

function free(group) {
  group.traverse((obj) => {
    obj.geometry?.dispose()
    obj.material?.map?.dispose()
    obj.material?.dispose()
  })
  group.removeFromParent()
}

export function makeCutaway(scene) {
  const root = new T.Group()
  scene.add(root)
  const climate = makeClimate(root)
  const rack = makeRack(root, free)
  const traces = makeTraces(root)
  let swinging = false, closeUp = false, zoom = 0, lastPose = 0
  const target = new T.Vector3()
  let furniture,
    walls = [],
    roomId,
    start,
    angle = -0.33
  const lamp = new T.PointLight(0xffa960, 2.6, 4.7)
  lamp.position.set(-3.34, 1.604, -0.389)
  const bulb = new T.PointLight(0xffc98d, 7.5, 6)
  bulb.position.set(0.3, 2.794, -0.1)
  const halo = model((box, oval, tube) => {
    tube(0xffda85, 0.3, 2.864, -0.1, 0.287, 0.246, 0.153)
    oval(0xffedb5, 0.3, 2.745, -0.1, 0.216, 0.129, 0.216)
    for (let i = 0; i < 14; i++) {
      const t = i / 13
      oval(
        i % 3 ? 0xffedb4 : 0xffb361,
        -3.93,
        3.224 - 0.297 * Math.sin(t * Math.PI * 2),
        -1.85 + t * 4.25,
        0.057,
        0.057,
        0.057,
      )
    }
  }, true)
  const cord = model((box, oval, tube) => {
    box(0x514457, 0.3, 3.322, -0.1, 0.028, 0.651, 0.028)
    for (let i = 0; i < 13; i++) {
      const t = (i + 0.5) / 13,
        d = ((0.297 * 2 * Math.PI) / 4.25) * Math.cos(t * Math.PI * 2)
      box(
        0x584136,
        -3.94,
        3.224 - 0.297 * Math.sin(t * Math.PI * 2),
        -1.85 + t * 4.25,
        0.024,
        0.026,
        0.36,
        0,
        0,
        Math.atan(d),
      )
    }
  })
  root.add(lamp, bulb, halo, cord)
  function update(data, now, reduced) {
    const { life, selected } = data
    closeUp = data.closeUp
    const theme = themes[selected % themes.length]
    climate.configure(data, theme, roomId !== selected || reduced, now)
    rack.update(life, data.focused, now)
    traces.update(life, data.focused)
    if (roomId !== selected) {
      if (furniture) free(furniture)
      furniture = furnish(theme)
      root.add(furniture)
      roomId = selected
      walls.forEach(free)
      walls = [-1, 1].map((s) => frontPanel(s, life.light === 'on'))
      root.add(...walls)
      start = now
    }
    lamp.visible = data.windowState.lamp ?? traces.reading
    bulb.visible = life.light === 'on'
    halo.material.color.set(bulb.visible ? 0xffffff : 0x745776)
  }
  function pose(camera, aspect, now, reduced) {
    swinging = rack.animate(now, reduced)
    traces.animate(now, reduced)
    climate.animate(now, reduced)
    const progress = reduced ? 1 : T.MathUtils.clamp((now - start) / 900, 0, 1)
    const t = progress * progress * (3 - 2 * progress)
    const step = Math.min(80, now - lastPose)
    lastPose = now
    const goal = Number(closeUp)
    zoom = reduced || Math.abs(goal - zoom) < 0.002 ? goal : T.MathUtils.lerp(zoom, goal, 1 - Math.exp(-step / 93))
    halo.visible = cord.visible = zoom < 0.56
    root.rotation.y = angle * t * (1 - zoom)
    walls.forEach((wall, i) => {
      wall.position.set((i ? 1 : -1) * (2.107 + t * 12), 0, 2.817 + t * 0.63)
      wall.visible = progress < 1
    })
    const half = T.MathUtils.lerp(Math.max(3.68, 5.45 / aspect) + 0.31 * (1 - t), Math.max(1.44, 2.28 / aspect), zoom)
    Object.assign(camera, { left: -half * aspect, right: half * aspect, top: half, bottom: -half })
    target.set(0, 1.45 + 0.81 * zoom, -1.87 * zoom)
    camera.position.set(0, T.MathUtils.lerp(9 + 8 * t, 3.8, zoom), 36)
    camera.lookAt(target)
    camera.updateProjectionMatrix()
    return progress < 1 || zoom !== goal
  }
  return {
    climate,
    update,
    pose,
    get swinging() {
      return swinging
    },
    get steaming() {
      return traces.steaming
    },
    pick(ray) {
      return rack.pick(ray) ?? traces.pick(ray)
    },
    turn(value) {
      if (!closeUp) angle = T.MathUtils.clamp(value, -0.765, 0.39)
    },
    get angle() {
      return angle
    },
    dispose() {
      free(root)
    },
  }
}
