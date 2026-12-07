import * as T from 'three'

export const cardWidth = 1.55, cardHeight = 2.17

export function cardStockGeometry(width, height, cornerRadius, compact) {
  const halfDepth = 0.020, bevel = 0.012
  const cornerSteps = compact ? 8 : 24
  const bevelSteps = compact ? 2 : 8
  const faceRadius = cornerRadius - bevel
  const corners = [
    [width / 2 - cornerRadius, height / 2 - cornerRadius],
    [-width / 2 + cornerRadius, height / 2 - cornerRadius],
    [-width / 2 + cornerRadius, -height / 2 + cornerRadius],
    [width / 2 - cornerRadius, -height / 2 + cornerRadius],
  ]
  const contour = []
  corners.forEach(([cx, cy], corner) => {
    for (let i = 0; i <= cornerSteps; i++) {
      const angle = (corner + i / cornerSteps) * Math.PI / 2
      contour.push([cx, cy, Math.cos(angle), Math.sin(angle)])
    }
  })

  // The plate and the bevel end on the same contour. There is no metal cap
  // underneath the plate, nor a gap for a grazing ray to slip through.
  const facePoints = [0, 0, halfDepth], faceUVs = [0.5, 0.5], faceIndices = []
  for (const [i, [cx, cy, nx, ny]] of contour.entries()) {
    const x = cx + faceRadius * nx, y = cy + faceRadius * ny
    facePoints.push(x, y, halfDepth)
    faceUVs.push(0.5 + x / (width - 2 * bevel), 0.5 + y / (height - 2 * bevel))
    faceIndices.push(0, i + 1, (i + 1) % contour.length + 1)
  }
  const face = new T.BufferGeometry()
  face.setAttribute('position', new T.Float32BufferAttribute(facePoints, 3))
  face.setAttribute('uv', new T.Float32BufferAttribute(faceUVs, 2))
  face.setIndex(faceIndices)
  face.computeVertexNormals()

  const rimPoints = [], normals = [], rimIndices = []
  function addRing(side, i) {
    const angle = i / bevelSteps * Math.PI / 2
    const radial = i === bevelSteps ? 0 : Math.cos(angle)
    const axial = Math.sin(angle)
    const radius = faceRadius + bevel * radial
    const z = side * (halfDepth - bevel * (1 - axial))
    const start = rimPoints.length / 3
    for (const [j, [cx, cy, nx, ny]] of contour.entries()) {
      rimPoints.push(cx + radius * nx, cy + radius * ny, z)
      normals.push(radial * nx, radial * ny, axial * side)
      if (start === 0) continue
      const a = start - contour.length + j, b = start - contour.length + (j + 1) % contour.length
      rimIndices.push(a, b, a + contour.length, b, b + contour.length, a + contour.length)
    }
  }
  // Back lip, straight sidewall, front lip. The analytic normals follow the rolled
  // profile continuously, including where a straight edge enters a rounded corner.
  for (let i = bevelSteps; i >= 0; i--) addRing(-1, i)
  for (let i = 0; i <= bevelSteps; i++) addRing(1, i)
  const rim = new T.BufferGeometry()
  rim.setAttribute('position', new T.Float32BufferAttribute(rimPoints, 3))
  rim.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
  rim.setIndex(rimIndices)
  return { face, rim }
}
