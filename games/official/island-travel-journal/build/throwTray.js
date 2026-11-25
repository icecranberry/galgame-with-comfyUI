import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// The rigid-body replay is in tray-local units. Its table surface is at y = 2.
export function makeThrowTray(workshop) {
  const group = new THREE.Group();
  group.name = '折边投骰盘';
  const scale = .62;
  group.scale.setScalar(scale);
  group.rotation.y = -.19;
  group.position.set(15.8, -.545 - 1.67 * scale, 1.45);
  const timber = workshop.get('wood', {color:'#967044',roughness:.79});
  const binding = workshop.get('brass', {color:'#bfa06b',roughness:.69});
  const cloth = workshop.get('cloth', {color:'#3b706b',roughness:.98});
  const seam = new THREE.MeshStandardMaterial({color:'#d7bb82',roughness:.9});
  const parts = new Map();
  function lay(material, geo, x,y,z, yaw=0) {
    const piece=geo.index ? geo.toNonIndexed() : geo;
    if (geo.index) geo.dispose();
    piece.rotateY(yaw);piece.translate(x,y,z);
    if (!parts.has(material)) parts.set(material,[]);
    parts.get(material).push(piece);
  }
  function block(mat,x,y,z,w,h,d,r) {
    lay(mat,new RoundedBoxGeometry(w,h,d,2,r),x,y,z);
  }
  block(timber,0,1.805,0,8.83,.27,5.9,.095);
  block(cloth,0,1.954,0,8.40,.092,5.46,.04);
  for(const s of [-1,1]){
    block(timber,s*4.30,2.126,0,.245,.58,5.83,.073);
    block(timber,0,2.126,s*2.83,8.48,.58,.224,.063);
    block(binding,s*4.29,2.412,0,.03,.02,5.51,.007);
    block(binding,0,2.412,s*2.828,8.45,.02,.03,.007);
    for(let i=-12;i<=12;i++)block(seam,i*.307,2.003,s*2.48,.104,.009,.018,.003);
    for(let i=-7;i<=7;i++)block(seam,s*3.97,2.003,i*.316,.018,.009,.10,.003);
    for(const t of [-1,1]) {
      block(binding,s*4.27,2.432,t*2.775,.24,.027,.29,.026);
      lay(binding,new THREE.SphereGeometry(.052,12,6).scale(1,.28,1),s*4.27,2.447,t*2.775);
    }
  }
  for(const [mat,geos] of parts){
    const part=new THREE.Mesh(mergeGeometries(geos,false),mat);
    part.castShadow=part.receiveShadow=true;group.add(part);geos.forEach(g=>g.dispose());
  }
  const penumbra=workshop.contactShadow(9.1,6.4,.3,'box');
  penumbra.position.y=1.66;group.add(penumbra);
  const shades=Array.from({length:2},()=>{
    const shade=workshop.contactShadow(1.40,1.40,.36);
    shade.position.y=2.009;shade.visible=false;group.add(shade);return shade;
  });
  group.updateMatrixWorld(true);
  return { group, shades };
}
