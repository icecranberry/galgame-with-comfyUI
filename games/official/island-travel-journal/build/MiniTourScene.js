import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { gsap } from 'gsap';
import { buildIsland } from './islandArt.js';
import { makeDicePair } from './woodDice.js';
import { makeSignWriter } from './signs.js';
import { InstantFilm } from './instantFilm.js';

export const periods=['清晨','午后','黄昏','夜晚'];
const palettes = [
  ['#FFE6B8','#c3dee8','#9b795a',2.55,1.60], ['#FFF9EE','#e1ede3','#8a9c64',2.95,1.65],
  ['#FF8B4D','#c0abc9','#8e6858',2.55,1.45], ['#97b9df','#53668c','#1A2744',.90,.92],
];
const tileColors = { landmark:'#c25942', encounter:'#e3c38b', supply:'#8eaf84', weather:'#89b9bb', shop:'#deb572' };
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const direction = new THREE.Vector3(.32, .84, .96).normalize();
const vec=()=>new THREE.Vector3();
export function ringPositions() {
  const track=new THREE.Path();
  track.moveTo(-4.9,4);track.lineTo(4.9,4);track.quadraticCurveTo(6,4,6,2.9);
  track.lineTo(6,-2.9);track.quadraticCurveTo(6,-4,4.9,-4);track.lineTo(-4.9,-4);
  track.quadraticCurveTo(-6,-4,-6,-2.9);track.lineTo(-6,2.9);track.quadraticCurveTo(-6,4,-4.9,4);
  return Array.from({length:24},(_,i)=>{const p=track.getPointAt(i/24);return new THREE.Vector3(p.x,.55,p.y);});
}

function woodDesk() {
  const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
  const g=canvas.getContext('2d');const wash=g.createLinearGradient(0,0,0,256);
  wash.addColorStop(0,'#b08561');wash.addColorStop(.42,'#c09a74');wash.addColorStop(.78,'#b68b64');wash.addColorStop(1,'#b08561');
  g.fillStyle=wash;g.fillRect(0,0,256,256);
  for(let i=0;i<164;i++){
    g.strokeStyle=i%4?'rgba(91,49,24,.035)':'rgba(255,237,189,.09)';
    g.beginPath();
    for(let x=0;x<=256;x+=4) {
      const y=i*1.63+Math.sin(x*Math.PI/128+i*.029)*3.5+Math.sin(x*Math.PI/64+i*.08)*1.8;
      if(x)g.lineTo(x,y);else g.moveTo(x,y);
    }
    g.stroke();
  }
  const map=new THREE.CanvasTexture(canvas);
  map.wrapS=map.wrapT=THREE.RepeatWrapping;map.repeat.set(12,17);map.colorSpace=THREE.SRGBColorSpace;
  const desk=new THREE.Mesh(new THREE.PlaneGeometry(100,100),new THREE.MeshStandardMaterial({map,roughness:.9}));
  desk.rotation.x=-Math.PI/2;desk.position.y=-.78;desk.receiveShadow=true;return desk;
}

function makePawn() {
  const group=new THREE.Group(), mat=new THREE.MeshStandardMaterial({color:'#d8a266',roughness:.83});
  const block=new THREE.Mesh(new RoundedBoxGeometry(.9,.14,.56,2,.055),mat);block.position.y=.075;group.add(block);
  const slot=new THREE.Mesh(new THREE.BoxGeometry(.61,.016,.12),new THREE.MeshStandardMaterial({color:'#7b4b2a'}));
  slot.position.y=.148;group.add(slot);
  const outline=new THREE.Shape();outline.moveTo(-.25,0);outline.lineTo(-.29,.25);
  outline.bezierCurveTo(-.66,.65,-.42,1.06,0,1.06);outline.bezierCurveTo(.42,1.06,.66,.65,.29,.25);
  outline.lineTo(.25,0);outline.closePath();
  const wood=new THREE.Mesh(new THREE.ExtrudeGeometry(outline,{depth:.075,bevelEnabled:true,bevelThickness:.018,bevelSize:.012,bevelSegments:3,steps:1}),mat);
  wood.position.y=.15;group.add(wood);
  const badge=new THREE.Mesh(new THREE.CircleGeometry(.34,40),new THREE.MeshStandardMaterial({color:'#2c6e73',roughness:.85}));
  badge.position.set(0,.82,.098);group.add(badge);
  group.traverse(o=>{if(o.isMesh)o.castShadow=true;});return {group,badge};
}
function badgeCanvas(photo, name) {
  const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');
  g.fillStyle='#fbf6ec';g.fillRect(0,0,256,256);
  if(photo){
    const side=Math.min(photo.width,photo.height);g.drawImage(photo,(photo.width-side)/2,Math.min((photo.height-side)/2,photo.height*.10),side,side,0,0,256,256);
  }else{
    g.fillStyle='#2c6e73';g.fillRect(0,0,256,256);g.fillStyle='#fbf6ec';
    g.font='bold 118px serif';g.textAlign='center';g.textBaseline='middle';g.fillText([...name].slice(-1).join('')||'旅',128,132);
  }
  g.strokeStyle='#f5d598';g.lineWidth=10;g.beginPath();g.arc(128,128,121,0,Math.PI*2);g.stroke();
  const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;return texture;
}

export class MiniTourScene {
  constructor(host, tiles) {
    this.host=host;this.tiles=tiles;this.positions=ringPositions();this.animations=new Set();
    this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power'});
    try {this.initialize();} catch(error){this.dispose();throw error;}
  }
  initialize() {
    const r=this.renderer;
    r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
    r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.12;r.autoClear=false;
    r.domElement.setAttribute('aria-label','二十四站微缩环岛棋盘'); this.host.append(r.domElement);
    this.world=new THREE.Scene();this.world.background=new THREE.Color('#debfa0');
    this.world.fog=new THREE.FogExp2('#e5dbbd',.012);
    this.camera=new THREE.PerspectiveCamera(28,1,.1,140);this.focus=vec().set(0,.55,0);
    this.day={value:0};this.world.add(woodDesk());
    this.hemi=new THREE.HemisphereLight();this.world.add(this.hemi);
    this.sun=new THREE.DirectionalLight();this.sun.castShadow=true;
    const shadows=this.sun.shadow;shadows.mapSize.set(1024,1024);shadows.bias=-.0007;shadows.normalBias=.025;
    Object.assign(shadows.camera,{left:-11,right:11,bottom:-11,top:11,near:.5,far:45});shadows.camera.updateProjectionMatrix();
    this.world.add(this.sun);
    this.signs=makeSignWriter();
    this.art=buildIsland(this.world,this.positions,this.tiles,this.signs.add);
    const shape=new RoundedBoxGeometry(1.02,.13,.69,2,.09);
    const paints=Object.fromEntries(Object.entries(tileColors).map(([type,color])=>[type,new THREE.MeshStandardMaterial({color,roughness:.87})]));
    this.positions.forEach((p,i)=>{
      const t=this.tiles[i],next=this.positions[(i+1)%24],prev=this.positions[(i+23)%24];
      const stop=new THREE.Mesh(shape,paints[t.type]);stop.position.copy(p);
      const yaw=-Math.atan2(next.z-prev.z,next.x-prev.x);stop.rotation.y=yaw;stop.receiveShadow=true;this.world.add(stop);
      const tag=this.signs.add(stop,String(i+1).padStart(2,'0'),{y:.073,size:.285,color:t.type==='landmark'?'#fff2cf':'#4b4936'});
      tag.rotation.x=-Math.PI/2;if(Math.cos(yaw)<-.05)tag.rotation.z=Math.PI;
    });
    this.pawn=makePawn();this.world.add(this.pawn.group);this.setPawn(0);
    this.dice=makeDicePair(this.world);this.film=new InstantFilm();
    const dustPositions=new Float32Array(12*3);
    this.dust=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({color:'#fff2cf',size:.09,transparent:true,depthWrite:false,opacity:0}));
    this.dust.geometry.setAttribute('position',new THREE.BufferAttribute(dustPositions,3));this.world.add(this.dust);
    this.dustAt=-1;
    this.composer=new EffectComposer(r);
    this.composer.renderToScreen=false;
    this.scenePass=new RenderPass(this.world,this.camera);this.bloom=new UnrealBloomPass(new THREE.Vector2(256,256),.22,.35,.18);
    this.composer.addPass(this.scenePass);this.composer.addPass(this.bloom);
    this.haloScene=new THREE.Scene();this.haloCamera=new THREE.Camera();
    this.haloQuad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.MeshBasicMaterial({
      map:this.bloom.renderTargetsHorizontal[0].texture,transparent:true,opacity:.42,blending:THREE.AdditiveBlending,
      depthTest:false,depthWrite:false,toneMapped:false
    }));
    this.haloScene.add(this.haloQuad);
    this.resize();this.observer=new ResizeObserver(()=>this.resize());this.observer.observe(this.host);
    this.pointer=e=>{const box=r.domElement.getBoundingClientRect();this.film.point((e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height,e.movementX||0);};
    r.domElement.addEventListener('pointermove',this.pointer);
    this.clock=0;this.previousTime=0;
    this.contextLost=e=>{e.preventDefault();this.host.dispatchEvent(new Event('island-context-lost'));};
    r.domElement.addEventListener('webglcontextlost',this.contextLost);
    const frame=time=>{
      if(this.dead)return;
      this.raf=requestAnimationFrame(frame);
      if(document.hidden){this.previousTime=0;return;}
      if(this.previousTime && time-this.previousTime<1000/32)return;
      this.clock+=this.previousTime?Math.min(.12,(time-this.previousTime)/1000):0;this.previousTime=time;
      this.draw();
    };
    this.raf=requestAnimationFrame(frame);
  }
  lights(phase) {
    const i=Math.floor(phase),n=Math.min(i+1,3),f=phase-i,a=palettes[i],b=palettes[n];
    const mix=(target,index)=>target.set(a[index]).lerp(this.tempColor.set(b[index]),f);
    this.tempColor ||= new THREE.Color();
    mix(this.sun.color,0);mix(this.hemi.color,1);mix(this.hemi.groundColor,2);
    this.sun.intensity=THREE.MathUtils.lerp(a[3],b[3],f);this.hemi.intensity=THREE.MathUtils.lerp(a[4],b[4],f);
    this.sun.position.set(-8+4*phase,phase<2?12:8,7-phase*4);
    this.world.fog.color.copy(this.hemi.color);this.world.fog.density=.009+.002*phase;
    this.art.update(this.clock||0,phase);
  }
  resize() {
    const w=Math.max(1,this.host.clientWidth),h=Math.max(1,this.host.clientHeight);
    this.pixelRatio=Math.min(window.devicePixelRatio||1,1.55,Math.sqrt(1600000/(w*h)));
    this.renderer.setPixelRatio(this.pixelRatio);this.renderer.setSize(w,h,false);
    this.composer.setPixelRatio(this.pixelRatio*.6);this.composer.setSize(w,h);
    this.camera.aspect=w/h;this.camera.updateProjectionMatrix();
    // Fit all eight corners in camera space, irrespective of the paper panel's aspect ratio.
    const right=vec().crossVectors(new THREE.Vector3(0,1,0),direction).normalize(), up=vec().crossVectors(direction,right);
    const tan=Math.tan(THREE.MathUtils.degToRad(14));
    this.distance=0;
    for(const x of [-7.9,7.9])for(const z of [-5.85,5.85])for(const y of [-.7,2.3]){
      const point=vec().set(x,y-.55,z);
      this.distance=Math.max(this.distance,point.dot(direction)+Math.max(Math.abs(point.dot(right))/(tan*w/h),Math.abs(point.dot(up))/tan));
    }
    this.distance*=.99;this.positionCamera();
  }
  positionCamera() {
    this.camera.position.copy(this.focus).addScaledVector(direction,this.distance*(this.zoom||1));
    this.camera.lookAt(this.focus);
  }
  setPawn(index) {
    this.pawn.group.position.copy(this.positions[index]);this.pawn.group.position.y+=.075;
    this.pawn.group.rotation.y=Math.atan2(direction.x,direction.z);
  }
  setCompanion(name, avatar) {
    if(this.name===name && this.avatar===avatar)return;
    this.name=name;this.avatar=avatar;const assign=img=>{
      if(this.dead||this.name!==name||this.avatar!==avatar)return;
      const m=this.pawn.badge.material;m.map?.dispose();m.map=badgeCanvas(img,name||'旅');m.color.set(0xffffff);m.needsUpdate=true;
    };
    assign(null);
    if(avatar){const img=new Image();img.crossOrigin='anonymous';img.onload=()=>assign(img);img.src=avatar;}
  }
  setPeriod(slot, immediate=false) {
    const value=Math.max(0,periods.indexOf(slot));
    if(this.period===value&&!immediate)return;
    this.period=value;gsap.to(this.day,{value,duration:reduced()||immediate?0:.9,overwrite:true});
  }
  draw() {
    this.lights(this.day.value);this.positionCamera();
    const t=this.clock-this.dustAt;
    if(t>=0 && t<.42){
      const a=this.dust.geometry.attributes.position;
      for(let i=0;i<a.count;i++){const angle=i/a.count*Math.PI*2;a.setXYZ(i,Math.cos(angle)*(.16+t*.85),Math.sin(t/.42*Math.PI)*.12,Math.sin(angle)*(.16+t*.85));}
      a.needsUpdate=true;this.dust.material.opacity=.8*(1-t/.42);
    }else this.dust.material.opacity=0;
    const twilight=this.day.value>1.65;
    if(twilight){
      const background=this.world.background;
      this.world.background=null;this.camera.layers.set(1);
      this.composer.render();this.camera.layers.set(0);this.world.background=background;
    }
    this.renderer.clear();this.renderer.render(this.world,this.camera);
    if(twilight)this.renderer.render(this.haloScene,this.haloCamera);
    this.film.draw(this.renderer,this.clock,this.camera.aspect);
  }
  tween(seconds,update,ease='none') {
    if(this.dead || reduced()){update(1);return Promise.resolve();}
    return new Promise(resolve=>{
      const t={v:0},job={resolve,tween:null};
      job.tween=gsap.to(t,{v:1,duration:seconds,ease,onUpdate:()=>update(t.v),onComplete:()=>{this.animations.delete(job);resolve();}});
      this.animations.add(job);
    });
  }
  async playDice(plan) {
    this.dice.forEach((die,i)=>{die.visible=i<plan.values.length;});
    const frames=plan.frames.map(frame=>plan.values.map((_,index)=>{
      const at=index*7, values=frame.slice(at,at+7).map(n=>n/10000);
      return {p:new THREE.Vector3().fromArray(values),q:new THREE.Quaternion().fromArray(values,3).normalize()};
    }));
    const last=frames.length-1;
    await this.tween(Math.max(.75,Math.min(1.85,last/30)),fraction=>{
      const pos=fraction*last,a=Math.floor(pos),b=Math.min(last,a+1);
      frames[a].forEach((pose,i)=>{const die=this.dice[i];die.position.lerpVectors(pose.p,frames[b][i].p,pos-a);die.quaternion.slerpQuaternions(pose.q,frames[b][i].q,pos-a);});
    });
  }
  async walk(from,steps) {
    this.dice.forEach(d=>{d.visible=false;});
    if(this.dead)return;
    if(reduced()){this.setPawn((from+steps)%24);return;}
    for(let i=1;i<=steps && !this.dead;i++){
      const a=this.positions[(from+i-1)%24],b=this.positions[(from+i)%24];
      await this.tween(.19,t=>{
        const arc=4*t*(1-t),pawn=this.pawn.group;
        pawn.position.lerpVectors(a,b,t);pawn.position.y+=.075+arc*.62;
        pawn.scale.set(1-.12*arc,1+.22*arc-.12*Math.pow(Math.abs(2*t-1),8),1-.12*arc);
        this.focus.set(pawn.position.x*.18,.56,pawn.position.z*.18);this.zoom=1-arc*.025;
      });
      this.dust.position.copy(b);this.dust.position.y+=.12;this.dustAt=this.clock;
    }
    if(this.dead)return;
    this.pawn.group.scale.setScalar(1);this.zoom=1;
    const dest=this.pawn.group.position.clone();
    await this.tween(.32,t=>this.focus.set(dest.x*(.18-.12*t),.55,dest.z*(.18-.12*t)),'sine.out');
  }
  captureAt(photo) {
    const r=this.renderer, camera=this.camera.clone(), point=this.positions[photo.tile].clone();
    const wasVisible=this.pawn.group.visible, dice=this.dice.map(d=>d.visible); const original=r.getSize(new THREE.Vector2());
    const canvas=document.createElement('canvas');canvas.width=800;canvas.height=566;
    try {
      this.pawn.group.visible=false;this.dice.forEach(d=>{d.visible=false;});
      point.multiplyScalar(.68);point.y=.67;
      camera.aspect=800/566;camera.updateProjectionMatrix();
      camera.position.copy(point).addScaledVector(direction,photo.kind==='final'?24:14);camera.lookAt(point);
      r.setPixelRatio(1);r.setSize(800,566,false);
      this.lights(photo.kind==='final'?2:Math.max(0,periods.indexOf(photo.slot)));
      r.setRenderTarget(null);r.clear();r.render(this.world,camera);
      canvas.getContext('2d').drawImage(r.domElement,0,0);
    } finally {
      this.pawn.group.visible=wasVisible;this.dice.forEach((d,i)=>{d.visible=dice[i];});
      r.setPixelRatio(this.pixelRatio);r.setSize(original.x,original.y,false);this.draw();
    }
    return canvas.toDataURL('image/jpeg',.86);
  }
  showFilm(photo) {this.film.show(photo,reduced());}
  dispose() {
    if(this.dead)return;this.dead=true;cancelAnimationFrame(this.raf);
    this.observer?.disconnect();this.renderer.domElement.removeEventListener('pointermove',this.pointer);
    this.renderer.domElement.removeEventListener('webglcontextlost',this.contextLost);
    for(const job of this.animations){job.tween.kill();job.resolve();}this.animations.clear();
    if(this.day)gsap.killTweensOf(this.day);this.film?.dispose();this.art?.dispose?.();
    const geometries=new Set(),materials=new Set(),textures=new Set();
    this.world?.traverse(n=>{
      if(n.geometry)geometries.add(n.geometry);
      for(const m of [n.material].flat().filter(Boolean)){
        materials.add(m);for(const v of Object.values(m))if(v?.isTexture)textures.add(v);
        for(const u of Object.values(m.uniforms||{}))if(u?.value?.isTexture)textures.add(u.value);
      }
      if(n.isLight)n.dispose?.();
    });
    geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());
    this.signs?.dispose();this.scenePass?.dispose();this.bloom?.dispose();this.composer?.dispose();
    this.haloQuad?.geometry.dispose();this.haloQuad?.material.dispose();this.haloScene?.clear();
    this.world?.clear();this.renderer.dispose();this.renderer.forceContextLoss();this.renderer.domElement.remove();
  }
}
