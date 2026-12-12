import * as T from 'three'

// Keep the front and back sheets of rain outside the footprint of the building.
// A single draw call covers all the foreground and distant drops in either mode.
export function precipitation(scene) {
  const group = new T.Group()
  scene.add(group)
  const seeds = Array.from({ length: 510 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    z: (i % 3 ? -1 : 1) * (4 + Math.random() * 6),
    rate: 0.48 + Math.random() * 0.58,
  }))
  const positions = new T.BufferAttribute(new Float32Array(seeds.length * 6), 3)
  positions.setUsage(T.DynamicDrawUsage)
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', positions)
  const rain = new T.LineSegments(
    geometry,
    new T.LineBasicMaterial({
      color: 0xd6ecff,
      transparent: true,
      depthWrite: false,
      opacity: 0.49,
    }),
  )
  const snow = new T.Points(
    geometry,
    new T.PointsMaterial({
      color: 0xf1fcff,
      transparent: true,
      depthWrite: false,
      opacity: 0.89,
      size: 2.7,
    }),
  )
  rain.frustumCulled = snow.frustumCulled = false
  group.add(rain, snow)
  return function draw(sky, time, half, aspect, middle) {
    group.visible = Boolean(sky && (sky.rain || sky.snow))
    if (!group.visible) return
    snow.visible = sky.snow
    rain.visible = !snow.visible
    const height = half * 2 + 6
    const width = half * aspect * 2 + 2
    group.position.y = middle
    let vertex = 0
    for (const p of seeds) {
      const t = time * 0.001 * p.rate
      const distance = t * (sky.snow ? 1.22 : 14)
      const drift = distance * sky.breeze * 0.45 + (sky.snow ? Math.sin(t + p.y * 9) * 0.49 : 0)
      const x = ((p.x * width + drift + width) % width) - width * 0.5
      const y = height * 0.5 - ((p.y * height + distance) % height)
      positions.setXYZ(vertex++, x, y, p.z)
      if (!sky.snow) positions.setXYZ(vertex++, x + sky.breeze * 0.23 * p.rate, y - 0.51 * p.rate, p.z)
    }
    geometry.setDrawRange(0, vertex)
    positions.needsUpdate = true
  }
}
