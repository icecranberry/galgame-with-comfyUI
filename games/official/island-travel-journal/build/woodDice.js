import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { faceValues } from './dieFaces.js';

const TAU = Math.PI * 2;
const SIZE = 512;
const HALF = .5;
const LAND = .449; // Flat face ends here. The remaining stock is a plane-cut bevel.
const SEGMENTS = 32;

// Canvas rows increase downwards. These are the original handed layouts.
const dots = [
  [], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]],
  [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
  [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
];
const faceAxes = [
  [[1, 0, 0], [0, 0, -1]], [[-1, 0, 0], [0, 0, 1]],
  [[0, 1, 0], [1, 0, 0]], [[0, -1, 0], [1, 0, 0]],
  [[0, 0, 1], [1, 0, 0]], [[0, 0, -1], [-1, 0, 0]],
];

// Both the pawn and the dice are cut from pale, ring-porous ash. Pigment and
// tool relief use the same paths. Red carries height, green carries roughness.
export function makeAshMaterial(endGrain = false) {
  const canvases = Array.from({ length: 2 }, () => {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = SIZE;
    return canvas;
  });
  const [paint, relief] = canvases.map(c => c.getContext('2d'));
  const wash = paint.createLinearGradient(0, 0, SIZE * .29, SIZE);
  wash.addColorStop(0, '#e6cb9b');
  wash.addColorStop(.48, '#f0dcaf');
  wash.addColorStop(1, '#dfc397');
  paint.fillStyle = wash;
  paint.fillRect(0, 0, SIZE, SIZE);
  relief.fillStyle = 'rgb(152,193,0)';
  relief.fillRect(0, 0, SIZE, SIZE);

  let seed = endGrain ? 73571 : 31991;
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  function stroke(path, pigment, width, surface) {
    paint.strokeStyle = pigment;
    paint.lineWidth = width;
    paint.stroke(path);
    relief.strokeStyle = surface;
    relief.lineWidth = width;
    relief.stroke(path);
  }
  const course = (x, band) => band + 9 * Math.sin(x * .009 + band * .022)
    + 5 * Math.sin(x * .016 - band * .006) + 11 * Math.cos(x * .004 + band * .017);
  for (let band = endGrain ? 32 : -36; band < (endGrain ? 850 : 560); band += 16 + random() * 17) {
    const line = new Path2D();
    // The centre of the growth rings lies outside the sawn end of the blank.
    if (endGrain) line.ellipse(-153, 310, band * 1.08, band, -.21, 0, TAU);
    else for (let x = -4; x <= SIZE + 4; x += 4) {
      const y = course(x, band);
      if (x === -4) line.moveTo(x, y);
      else line.lineTo(x, y);
    }
    stroke(line, 'rgba(157,108,54,.12)', 6, 'rgba(139,207,0,.6)');
    stroke(line, 'rgba(129,79,36,.25)', 1.1, 'rgb(127,203,0)');
    const pores = new Path2D();
    for (let i = 0; i < (endGrain ? 190 : 64); i++) {
      let x = random() * SIZE, y;
      if (endGrain) {
        const angle = random() * TAU, r = band + (random() - .4) * 6;
        const ex = 1.08 * r * Math.cos(angle), ey = r * Math.sin(angle);
        x = -153 + ex * Math.cos(-.21) - ey * Math.sin(-.21);
        y = 310 + ex * Math.sin(-.21) + ey * Math.cos(-.21);
      } else y = course(x, band) + (random() - .4) * 7;
      const length = endGrain ? .55 + random() * 1.4 : 1.5 + random() * 6;
      pores.moveTo(x + length, y);
      pores.ellipse(x, y, length, .45 + random() * .65, 0, 0, TAU);
    }
    paint.fillStyle = 'rgba(112,75,42,.33)';
    paint.fill(pores);
    relief.fillStyle = 'rgb(92,219,0)';
    relief.fill(pores);
  }
  for (let i = 0; i < 3400; i++) {
    const x = random() * SIZE, y = random() * SIZE;
    paint.fillStyle = i % 3 ? 'rgba(255,247,213,.21)' : 'rgba(132,91,54,.14)';
    paint.fillRect(x, y, endGrain ? 1.1 : 1.5 + random() * 4, .8);
  }
  const [map, surface] = canvases.map(c => {
    const texture = new THREE.CanvasTexture(c);
    texture.wrapS = texture.wrapT = THREE.MirroredRepeatWrapping;
    texture.anisotropy = 4;
    return texture;
  });
  map.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({ map, bumpMap: surface, bumpScale: .009,
    roughnessMap: surface, roughness: .86 });
}

function projectGrain(geometry, normal) {
  const p = geometry.attributes.position, uv = geometry.attributes.uv;
  const end = Math.abs(normal.x) > .9, top = Math.abs(normal.y) > Math.abs(normal.z);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (end) uv.setXY(i, .48 + z * .88 + normal.x * .12, .49 + y * .92);
    else uv.setXY(i, .5 + x * .97, top ? .55 + z * .95 + normal.y * .34 : .41 + y * .95 + normal.z * .27);
  }
  return end ? 1 : 0;
}

function makeBlank() {
  // Long grain, end grain, exposed bore, dark lacquer, vermilion lacquer.
  const cuts = Array.from({ length: 5 }, () => []);
  function collect(geometry, index) {
    cuts[index].push(geometry.index ? geometry.toNonIndexed() : geometry);
    if (geometry.index) geometry.dispose();
  }
  function facet(vertices) {
    const normal = new THREE.Vector3().subVectors(vertices[1], vertices[0])
      .cross(new THREE.Vector3().subVectors(vertices[2], vertices[0])).normalize();
    if (normal.dot(vertices[0]) < 0) { vertices.reverse(); normal.negate(); }
    const coords = vertices.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2];
    const geometry = new THREE.BufferGeometry().setFromPoints(coords.map(i => vertices[i]));
    geometry.computeVertexNormals();
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(coords.length * 2), 2));
    collect(geometry, projectGrain(geometry, normal));
  }

  faceValues.forEach((value, index) => {
    const [normal, right] = faceAxes[index].map(v => new THREE.Vector3(...v));
    const up = new THREE.Vector3().crossVectors(normal, right);
    const mount = new THREE.Matrix4().makeBasis(right, up, normal).setPosition(normal.clone().multiplyScalar(HALF));
    const face = new THREE.Shape();
    face.moveTo(-LAND, -LAND); face.lineTo(LAND, -LAND);
    face.lineTo(LAND, LAND); face.lineTo(-LAND, LAND); face.closePath();
    const r = value === 1 ? .121 : .086;
    for (const [col, row] of dots[value]) {
      const x = col * .245, y = -row * .245;
      const hole = new THREE.Path();
      hole.absarc(x, y, r, 0, TAU, true);
      face.holes.push(hole);
      function turned(profile) {
        return new THREE.LatheGeometry(profile.map(([radius, z]) => new THREE.Vector2(r * radius, z)), SEGMENTS)
          .rotateX(Math.PI / 2).translate(x, y, 0).applyMatrix4(mount);
      }
      // Bare, chamfered hole wall meets the meniscus below the face at every point.
      const bore = turned([[1, 0], [.95, -.005], [.86, -.024], [.83, -.029]]);
      projectGrain(bore, normal);
      collect(bore, 2);
      collect(turned([[.83, -.029], [.78, -.023], [.56, -.017], [.25, -.014], [0, -.0135]]), value === 1 ? 4 : 3);
    }
    const panel = new THREE.ShapeGeometry(face, SEGMENTS / 2).applyMatrix4(mount);
    collect(panel, projectGrain(panel, normal));
  });

  for (let axis = 0; axis < 3; axis++) {
    const b = (axis + 1) % 3, c = (axis + 2) % 3;
    for (const sb of [-1, 1]) for (const sc of [-1, 1]) {
      const vertex = (end, pb, pc) => new THREE.Vector3().setComponent(axis, end)
        .setComponent(b, sb * pb).setComponent(c, sc * pc);
      facet([vertex(-LAND, HALF, LAND), vertex(LAND, HALF, LAND),
        vertex(LAND, LAND, HALF), vertex(-LAND, LAND, HALF)]);
    }
  }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) {
    facet([new THREE.Vector3(x * HALF, y * LAND, z * LAND), new THREE.Vector3(x * LAND, y * HALF, z * LAND),
      new THREE.Vector3(x * LAND, y * LAND, z * HALF)]);
  }
  const batches = cuts.map(parts => {
    const geometry = mergeGeometries(parts);
    parts.forEach(part => part.dispose());
    return geometry;
  });
  const blank = mergeGeometries(batches, true);
  batches.forEach(part => part.dispose());
  return blank;
}

export function makeDicePair(scene) {
  const wood = makeAshMaterial(), end = makeAshMaterial(true), bore = wood.clone();
  bore.color.set('#be946c');
  bore.roughness = 1;
  const lacquer = color => new THREE.MeshPhysicalMaterial({ color, roughness: .32, clearcoat: .75, clearcoatRoughness: .24 });
  const geometry = makeBlank(), materials = [wood, end, bore, lacquer('#352923'), lacquer('#b93926')];
  return [0, 1].map(() => {
    const die = new THREE.Mesh(geometry, materials);
    die.name = '白蜡木嵌漆骰';
    die.visible = false;
    die.castShadow = die.receiveShadow = true;
    scene.add(die);
    return die;
  });
}
