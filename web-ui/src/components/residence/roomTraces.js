import * as T from 'three'
import { model } from './roomObjects.js'

function openBook() {
  const book = model((box, oval) => {
    for (const s of [-1, 1]) {
      const tilt = 0.195 * s
      box(0x8d3532, s * 0.237, 0.054, 0, 0.483, 0.037, 0.66, 0.013, tilt)
      box(0xfff2cb, s * 0.23, 0.113, 0, 0.459, 0.077, 0.617, 0.02, tilt)
      for (let j = 0; j < 6; j++)
        box(0x9f7954, s * 0.234, 0.154, -0.205 + j * 0.076, j === 5 ? 0.201 : 0.32, 0.01, 0.014, 0, tilt)
    }
    box(0xc74931, 0.07, 0.133, 0.19, 0.048, 0.015, 0.38, 0, 0.2)
    oval(0xffce57, 0.07, 0.144, 0.374, 0.034, 0.023, 0.033)
  })
  book.position.set(-3.31, 1.128, 0.264)
  book.rotation.x = 0.127
  book.rotation.y = 0.12
  return book
}

function headphones() {
  const set = model((box, oval) => {
    for (const s of [-1, 1]) {
      oval(0x3a3947, s * 0.24, 0.06, 0, 0.114, 0.171, 0.136)
      oval(0xedb373, s * 0.264, 0.065, 0.091, 0.076, 0.105, 0.057)
    }
  })
  const band = new T.Mesh(
    new T.TorusGeometry(0.24, 0.041, 8, 24, Math.PI),
    new T.MeshStandardMaterial({ color: 0x424356 }),
  )
  band.position.y = 0.107
  set.add(band)
  set.position.set(-0.244, 0.782, -1.085)
  set.rotation.y = -0.31
  return set
}

function hotDrink() {
  const mug = model((box, oval, tube) => {
    tube(0x99512d, 0, 0.012, 0, 0.235, 0.036)
    tube(0xffdda3, 0, 0.039, 0, 0.222, 0.034)
    tube(0xf8ede0, 0, 0.17, 0, 0.121, 0.244, 0.155)
    tube(0x8d4828, 0, 0.298, 0, 0.132, 0.013)
  })
  mug.position.set(0.317, 0.547, 0.195)
  const handle = new T.Mesh(new T.TorusGeometry(0.088, 0.024, 8, 18), new T.MeshStandardMaterial({ color: 0xffedce }))
  handle.position.set(0.167, 0.169, 0)
  mug.add(handle)
  const vapor = [-1, 1].map((s) => {
    const path = new T.CatmullRomCurve3(
      Array.from(
        { length: 12 },
        (_, i) => new T.Vector3(Math.sin(i * 0.68) * 0.038 * s, i * 0.047, Math.cos(i * 0.6) * 0.025),
      ),
    )
    const mist = new T.Mesh(
      new T.TubeGeometry(path, 24, 0.016, 6, false),
      new T.MeshBasicMaterial({ color: 0xfff7e2, transparent: true, depthWrite: false }),
    )
    mist.position.x = s * 0.058
    mug.add(mist)
    return mist
  })
  function animate(now, reduced) {
    if (!mug.visible) return
    vapor.forEach((mist, i) => {
      const t = reduced ? 0.35 : (now / 1890 + i * 0.5) % 1
      mist.position.y = 0.302 + t * 0.24
      mist.rotation.y = t * Math.PI + i
      mist.material.opacity = 0.66 * Math.sin(Math.PI * t)
    })
  }
  return { mug, animate }
}

export function makeTraces(root) {
  const book = openBook()
  const { mug, animate } = hotDrink()
  const music = headphones()
  const light = model((box, oval, tube) => {
    tube(0xffc461, 3.042, 1.22, 1.974, 0.218, 0.266, 0.131)
    oval(0xffedba, 3.042, 1.098, 1.974, 0.121, 0.069, 0.121)
  }, true)
  const glow = new T.PointLight(0xff9b44, 2.75, 3)
  glow.position.set(2.93, 1.157, 1.793)
  root.add(book, mug, music, light, glow)
  const clues = [book, mug, music, light]
  // Include the empty space under the headphone band and the handle of the mug.
  const targets = clues.map((obj, i) => {
    const [width, height, depth, x, y, z] = [
      [1.055, 0.305, 0.76, 0, 0.11, 0],
      [0.54, 0.49, 0.51, 0.023, 0.195, 0],
      [0.798, 0.599, 0.389, 0, 0.149, 0],
      [0.49, 0.52, 0.47, 3.042, 1.173, 1.974],
    ][i]
    const hit = new T.Mesh(new T.BoxGeometry(width, height, depth), new T.MeshBasicMaterial({ visible: false }))
    hit.position.set(x, y, z)
    obj.add(hit)
    return hit
  })
  function update(life, focused) {
    const who = (list) => list.find((p) => p.id === focused) ?? list[0]
    const owners = [
      who(life.awake.filter((p) => p.reading)),
      who(life.awake.filter((p) => p.tea)),
      who(life.awake.filter((p) => p.music)),
      who(life.sleepers),
    ]
    clues.forEach((obj, i) => {
      obj.visible = !!owners[i]
      obj.userData.residentId = owners[i]?.id
    })
    glow.visible = light.visible
  }
  function pick(ray) {
    const hit = ray.intersectObjects(
      targets.filter((hit) => hit.parent.visible),
      false,
    )[0]
    return hit?.object.parent.userData.residentId ?? null
  }
  return {
    update,
    animate,
    pick,
    get steaming() {
      return mug.visible
    },
    get reading() {
      return book.visible
    },
  }
}
