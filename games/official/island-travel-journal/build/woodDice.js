import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { faceValues } from './dieFaces.js';

function faceMaps(value) {
  const paint = document.createElement('canvas'), height = document.createElement('canvas');
  paint.width = paint.height = height.width = height.height = 192;
  const g = paint.getContext('2d'), h = height.getContext('2d');
  g.fillStyle = '#e6c188'; g.fillRect(0,0,192,192);
  h.fillStyle = '#b9b6aa'; h.fillRect(0,0,192,192);
  for (let i=0;i<135;i++) {
    g.strokeStyle = i%3 ? 'rgba(114,69,35,.09)' : 'rgba(255,241,202,.23)';
    g.beginPath();
    for (let x=0;x<=192;x+=4) {
      const y = i*1.5+Math.sin(x*.029+i*.06)*3+Math.sin(x*.012+i*.14)*5;
      if (x) g.lineTo(x,y); else g.moveTo(x,y);
    }
    g.stroke();
  }
  const dots = { 1:[[0,0]], 2:[[-1,-1],[1,1]], 3:[[-1,-1],[0,0],[1,1]],
    4:[[-1,-1],[1,-1],[-1,1],[1,1]], 5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],
    6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]] }[value];
  for (const [dx,dy] of dots) {
    const x=96+dx*49, y=96+dy*49, r=value===1?21:15;
    const ink = g.createRadialGradient(x-3,y-4,1,x,y,r);
    ink.addColorStop(0,value===1?'#db4a35':'#513326'); ink.addColorStop(.82,value===1?'#af3225':'#362923'); ink.addColorStop(1,'#825536');
    g.fillStyle=ink; g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();
    const recess=h.createRadialGradient(x,y,r*.1,x,y,r);
    recess.addColorStop(0,'#444');recess.addColorStop(.75,'#666');recess.addColorStop(1,'#b9b6aa');
    h.fillStyle=recess;h.fillRect(x-r,y-r,r*2,r*2);
  }
  const map=new THREE.CanvasTexture(paint), bump=new THREE.CanvasTexture(height);
  map.colorSpace=THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({ map, bumpMap:bump, bumpScale:.055, roughnessMap:bump, roughness:.86 });
}

export function makeDicePair(scene) {
  const shape = new RoundedBoxGeometry(1,1,1,3,.12), materials=faceValues.map(faceMaps);
  return [0,1].map(() => {
    const mesh = new THREE.Mesh(shape,materials); mesh.visible=false; mesh.castShadow=true;
    scene.add(mesh); return mesh;
  });
}
