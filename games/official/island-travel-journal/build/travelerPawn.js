import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { makeAshMaterial } from './woodDice.js';

const TAU = Math.PI * 2;
const BADGE_Y = .779;
const SEAT_Z = .074;

function rectangle(width, height, radius, path = new THREE.Shape()) {
  const x = width / 2, y = height / 2, r = radius;
  path.moveTo(-x + r, -y); path.lineTo(x - r, -y); path.quadraticCurveTo(x, -y, x, -y + r);
  path.lineTo(x, y - r); path.quadraticCurveTo(x, y, x - r, y);
  path.lineTo(-x + r, y); path.quadraticCurveTo(-x, y, -x, y - r);
  path.lineTo(-x, -y + r); path.quadraticCurveTo(-x, -y, -x + r, -y);
  return path;
}

function carving(shape, depth, bevel, size = bevel) {
  return new THREE.ExtrudeGeometry(shape, { depth, steps: 1, curveSegments: 12,
    bevelEnabled: true, bevelSize: size, bevelThickness: bevel, bevelSegments: 2 });
}

function upright() {
  const s = new THREE.Shape();
  // The narrow foot continues down into the mortise. Its shoulders bear on the stock.
  s.moveTo(-.195, .056); s.lineTo(.195, .056); s.lineTo(.195, .168); s.lineTo(.259, .168);
  s.quadraticCurveTo(.294, .173, .286, .212); s.lineTo(.245, .300);
  s.bezierCurveTo(.245, .36, .410, .407, .413, .527);
  s.quadraticCurveTo(.428, .629, .381, .710);
  s.quadraticCurveTo(.429, .865, .339, 1.000);
  s.quadraticCurveTo(.415, .995, .428, 1.026);
  s.quadraticCurveTo(.438, 1.068, .282, 1.096);
  s.bezierCurveTo(.238, 1.237, .180, 1.274, .016, 1.246);
  s.bezierCurveTo(-.088, 1.232, -.215, 1.275, -.278, 1.106);
  s.quadraticCurveTo(-.460, 1.092, -.454, 1.037);
  s.quadraticCurveTo(-.447, 1.002, -.360, 1.000);
  s.quadraticCurveTo(-.424, .862, -.382, .714);
  s.bezierCurveTo(-.482, .648, -.466, .471, -.405, .437);
  s.quadraticCurveTo(-.263, .367, -.246, .300); s.lineTo(-.286, .212);
  s.quadraticCurveTo(-.300, .172, -.259, .168); s.lineTo(-.195, .168); s.closePath();
  return s;
}

function woodUV(geometry, standing) {
  const p = geometry.attributes.position, n = geometry.attributes.normal, uv = geometry.attributes.uv;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (standing) uv.setXY(i, y * .76, .5 + (Math.abs(n.getZ(i)) > .45 ? x : z) * 1.13);
    else uv.setXY(i, x + .5, .49 + (Math.abs(n.getY(i)) > .45 ? z : y + .23));
  }
  return geometry;
}

function screwHead(radius) {
  // The two machined lands leave a real straight slot over the recessed screw head.
  const halfGap = .0028, angle = Math.asin(halfGap / radius);
  const half = new THREE.Shape();
  half.absarc(0, 0, radius, angle, Math.PI - angle, false); half.closePath();
  const a = carving(half, .0029, .0012), b = a.clone().rotateZ(Math.PI);
  const cap = mergeGeometries([a, b]);
  a.dispose(); b.dispose();
  return cap;
}

export function badgeCanvas(photo, name) {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d');
  const w = photo?.naturalWidth ?? photo?.videoWidth ?? photo?.width;
  const h = photo?.naturalHeight ?? photo?.videoHeight ?? photo?.height;
  g.fillStyle = '#f5ecd9'; g.fillRect(0, 0, 512, 512);
  if (w > 0 && h > 0) {
    const side = Math.min(w, h);
    g.drawImage(photo, (w - side) / 2, Math.min((h - side) / 2, h * .1), side, side, 0, 0, 512, 512);
  } else {
    const enamel = g.createLinearGradient(0, 0, 340, 512);
    enamel.addColorStop(0, '#327b78'); enamel.addColorStop(1, '#205459');
    g.fillStyle = enamel; g.fillRect(0, 0, 512, 512);
    g.fillStyle = '#fff0cb'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = 'bold 256px "Songti SC", "SimSun", serif';
    const text = String(name || '').trim();
    const initial = typeof Intl.Segmenter === 'function'
      ? Array.from(new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text)).at(-1)?.segment
      : [...text].at(-1);
    g.fillText(initial || '旅', 256, 266, 368);
  }
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.addEventListener('dispose',()=>{c.width=c.height=0;});
  return texture;
}

export function makePawn(workshop) {
  const group = new THREE.Group();
  group.name = '戴檐帽的木雕旅伴';
  const wood = workshop?.get('wood', { color: '#d5ad7c' }) || makeAshMaterial();
  const stock = workshop?.get('wood', { color: '#a2825e' }) || wood.clone();
  if (!workshop) { wood.color.set('#d3a46f'); stock.color.set('#946d4d'); }
  const end = makeAshMaterial(true); end.color.set('#d3a46f');
  const brass = workshop?.get('brass', { color: '#d5a55f', metalness: .69, roughness: .49 })
    || new THREE.MeshStandardMaterial({ color: '#d5a55f', metalness: .69, roughness: .33,
      emissive: 0x5c4025, emissiveIntensity: .12 });
  const patina = new THREE.MeshStandardMaterial({ color: '#73573c', metalness: .4, roughness: .55 });
  const batches = new Map();
  function fit(material, geometry) {
    if (!batches.has(material)) batches.set(material, []);
    batches.get(material).push(geometry.index ? geometry.toNonIndexed() : geometry);
    if (geometry.index) geometry.dispose();
  }

  const sole = new RoundedBoxGeometry(.89, .044, .535, 2, .017).translate(0, .022, 0);
  fit(stock, woodUV(sole, false));
  const top = rectangle(.83, .46, .078);
  top.holes.push(rectangle(.438, .155, .020, new THREE.Path()));
  const shoe = carving(top, .102, .011, .012).rotateX(-Math.PI / 2).translate(0, .044, 0);
  fit(stock, woodUV(shoe, false));
  const binding=rectangle(.856,.479,.077);
  binding.holes.push(rectangle(.797,.425,.067,new THREE.Path()));
  const enamel=workshop?.get('glaze',{color:'#d96d52',roughness:.52}) ||
    new THREE.MeshStandardMaterial({color:'#d96d52',roughness:.52});
  fit(enamel,carving(binding,.036,.004).rotateX(-Math.PI/2).translate(0,.066,0));

  const board = carving(upright(), .104, .012, .013).translate(0, 0, -.052);
  woodUV(board, true);
  // Saw-cut edges get their own end grain where the cut crosses the vertical fibres.
  const cut = [], lengthwise = [], normals = board.attributes.normal, pos = board.attributes.position;
  for (let i = 0; i < pos.count; i += 3) {
    const crosses = Math.abs(normals.getY(i) + normals.getY(i + 1) + normals.getY(i + 2)) > 2.1;
    (crosses ? cut : lengthwise).push(i, i + 1, i + 2);
  }
  const along = board.clone().setIndex(lengthwise), across = board.setIndex(cut);
  const uv = across.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, .52 + pos.getX(i), .40 + pos.getZ(i) * 1.6);
  fit(wood, along); fit(end, across);

  // A retaining bezel bears on the badge. The two ears fasten through the upright.
  const profile = [[.305, 0], [.329, 0], [.343, .009], [.346, .019],
    [.341, .028], [.327, .035], [.316, .035], [.306, .025], [.305, .014]];
  const bezel = new THREE.LatheGeometry(profile.map(p => new THREE.Vector2(...p)), 64)
    .rotateX(Math.PI / 2).translate(0, BADGE_Y, SEAT_Z);
  fit(brass, bezel);
  const spindle = (rTop, rBottom, depth) => new THREE.CylinderGeometry(rTop, rBottom, depth, 24).rotateX(Math.PI / 2);
  for (const side of [-1, 1]) {
    const ear = rectangle(.125, .092, .034), hole = new THREE.Path();
    hole.absarc(side * .023, 0, .015, 0, TAU, true); ear.holes.push(hole);
    const x = side * .341, screwX = x + side * .023;
    fit(brass, carving(ear, .014, .0025).translate(x, BADGE_Y, .064));
    fit(patina, spindle(.014, .014, .148).translate(screwX, BADGE_Y, .004));
    fit(patina, spindle(.026, .023, .006).translate(screwX, BADGE_Y, .080));
    fit(brass, screwHead(.0235).rotateZ(side * .52).translate(screwX, BADGE_Y, .083));
    fit(brass, spindle(.020, .023, .007).translate(screwX, BADGE_Y, -.068));
  }
  for (const [material, parts] of batches) {
    const mesh = new THREE.Mesh(mergeGeometries(parts), material);
    mesh.castShadow = mesh.receiveShadow = true;
    group.add(mesh);
    parts.forEach(part => part.dispose());
  }
  const badge = new THREE.Mesh(new THREE.CircleGeometry(.309, 64),
    new THREE.MeshStandardMaterial({ map: badgeCanvas(null, '旅'), color: 0xffffff, roughness: .56 }));
  badge.name = '可更换的同行徽章';
  badge.position.set(0, BADGE_Y, SEAT_Z + .023);
  badge.receiveShadow = true;
  group.add(badge);
  return { group, badge };
}

// One swivel-mounted enamel stop number. The foot stays on the occupied tile;
// the broadside remains visible beside the traveler as the player turns the box.
export function makeLandingMarker(workshop) {
  const group=new THREE.Group(), swivel=new THREE.Group(), flag=new THREE.Group();
  group.name='当前格 · 珐琅位置签';group.add(swivel);swivel.add(flag);
  const brass=workshop.get('brass',{color:'#ba9d6d',roughness:.65});
  const edge=workshop.get('glaze',{color:'#d66c4f',roughness:.60});
  const socket=new THREE.Mesh(new THREE.CylinderGeometry(.052,.071,.057,12),brass);
  const pin=new THREE.Mesh(new THREE.CylinderGeometry(.023,.028,1,10),brass);
  swivel.add(socket,pin);socket.position.y=.027;
  const width=.79,height=.47;
  const body=new THREE.Mesh(new RoundedBoxGeometry(width,height,.063,2,.047),edge);
  body.castShadow=body.receiveShadow=true;flag.add(body);
  const c=document.createElement('canvas');c.width=256;c.height=152;
  const pen=c.getContext('2d'),texture=new THREE.CanvasTexture(c);
  texture.colorSpace=THREE.SRGBColorSpace;texture.anisotropy=4;
  texture.addEventListener('dispose',()=>{c.width=c.height=0;});
  const faceGeo=new THREE.ShapeGeometry(rectangle(width-.036,height-.036,.033),6);
  const {position,uv}=faceGeo.attributes;
  for(let i=0;i<uv.count;i++)uv.setXY(i,position.getX(i)/(width-.036)+.5,position.getY(i)/(height-.036)+.5);
  const face=new THREE.Mesh(faceGeo,new THREE.MeshStandardMaterial({
    map:texture,roughness:.76,emissiveMap:texture,emissive:0xffffff,emissiveIntensity:.12
  }));
  face.position.z=.035;face.name='当前格 · 可读号码';flag.add(face);
  let last=-1,side=1;
  function mark(index,point,tileYaw){
    if(index===last)return;
    group.position.copy(point);group.position.y+=.069;
    const radius=Math.hypot(point.x,point.z);
    side=point.x*.96-point.z*.26<0?-1:1;
    const dx=.82*side*.96+.64*point.x/radius, dz=-.82*side*.26+.64*point.z/radius;
    const cs=Math.cos(tileYaw),sn=Math.sin(tileYaw);
    const length=1/Math.max(Math.abs(cs*dx-sn*dz)/.50,Math.abs(sn*dx+cs*dz)/.337);
    swivel.position.set(dx*length,0,dz*length);
    pen.fillStyle='#ffefd3';pen.fillRect(0,0,256,152);
    pen.fillStyle='#124e4b';pen.fillRect(5,5,246,142);
    pen.fillStyle='#eb815e';pen.fillRect(side<0?8:232,8,16,136);
    pen.fillStyle='#fff7e3';pen.font='bold 128px Arial, sans-serif';
    pen.textAlign='center';pen.textBaseline='middle';
    pen.fillText(String(index+1).padStart(2,'0'),128-side*5,83);
    texture.needsUpdate=true;last=index;
  }
  function aim(camera,eye,worldPerPixel){
    const scale=THREE.MathUtils.clamp(26*worldPerPixel/width,.49,2.05);
    swivel.rotation.y=Math.atan2(camera.position.x-group.position.x,camera.position.z-group.position.z);
    const pole=.19+.46*scale;
    pin.scale.y=pole;pin.position.y=pole*.5;
    flag.position.set(side*width*scale*.41,pole,0);flag.scale.setScalar(scale);
    flag.rotation.x=-Math.asin(eye.y)*.70;
  }
  return {group,mark,aim};
}
