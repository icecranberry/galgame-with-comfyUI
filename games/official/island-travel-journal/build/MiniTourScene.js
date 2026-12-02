import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { gsap } from 'gsap';
import { buildIsland } from './islandArt.js';
import { makeDicePair } from './woodDice.js';
import { makeSignWriter } from './signs.js';
import { InstantFilm } from './instantFilm.js';
import { makePawn, badgeCanvas, makeLandingMarker } from './travelerPawn.js';
import { createWorkshopMaterials } from './workshopMaterials.js';
import { createIslandLighting } from './islandLighting.js';
import { makeWorktable } from './worktable.js';
import { makeThrowTray } from './throwTray.js';

export const periods=['清晨','午后','黄昏','夜晚'];
const palettes = [
  ['#ffecd0','#bfdfed','#94a19a',2.35,1.22], ['#fff4e2','#c3e4eb','#839c91',2.55,1.25],
  ['#ffab73','#c4b7d2','#937562',2.39,1.24], ['#90b7ec','#7b9bc5','#44485a',.94,.86],
];
const tileColors = { landmark:'#cf6851', encounter:'#ead4a9', supply:'#a1bd9b', weather:'#95c9c4', shop:'#dfbd8e' };
const motionPreference = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
const reduced = () => motionPreference?.matches ?? false;
const direction = new THREE.Vector3(.27,.89,.99).normalize();
const vec=()=>new THREE.Vector3();
const upAxis=vec().set(0,1,0), overviewFocus=vec().set(.10,.32,.27);
const boardBounds=[];
for(const sx of [-1,1])for(const sz of [-1,1])for(const y of [-.55,.23]){
  for(const [x,z] of [[7.74,4.80],[7.47,5.48],[6.80,5.75]])boardBounds.push(vec().set(sx*x,y,sz*z));
}
boardBounds.push(vec().set(-4.3,2.95,-2.35),vec().set(-8.2,-.22,-8.22));
export function ringPositions() {
  const track=new THREE.Path();
  track.moveTo(-4.9,4);track.lineTo(4.9,4);track.quadraticCurveTo(6,4,6,2.9);
  track.lineTo(6,-2.9);track.quadraticCurveTo(6,-4,4.9,-4);track.lineTo(-4.9,-4);
  track.quadraticCurveTo(-6,-4,-6,-2.9);track.lineTo(-6,2.9);track.quadraticCurveTo(-6,4,-4.9,4);
  return Array.from({length:24},(_,i)=>{const p=track.getPointAt(i/24);return new THREE.Vector3(p.x,.55,p.y);});
}

function makeAirborneDust() {
  const positions=[];
  for(let i=0;i<22;i++){
    const angle=i*2.39996,radius=Math.sqrt((i+.5)/22);
    positions.push(6.3*radius*Math.cos(angle),.55+((i*.618)%1)*2.1,4*radius*Math.sin(angle));
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  const material=new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{clock:{value:0},phase:{value:0},pixelSize:{value:1}},
    vertexShader:`
      uniform float clock, pixelSize;
      varying float shimmer;
      void main(){
        float seed=position.x*.73+position.z;
        float rise=fract(position.y*.41+clock*.035);
        vec3 p=position+vec3(.16*sin(clock*.24+seed),rise*1.2,.11*cos(clock*.19+seed));
        shimmer=sin(3.14159*rise)*(.72+.28*sin(clock*.59+seed));
        vec4 eye=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(pixelSize/max(1.,-eye.z),1.5,7.);
      }`,
    fragmentShader:`
      uniform float phase;
      varying float shimmer;
      void main(){
        float r=length(gl_PointCoord-.5)*2.;
        float alpha=(1.-smoothstep(.12,1.,r))*shimmer;
        vec3 gold=mix(vec3(.99,.96,.82),vec3(1.,.71,.35),smoothstep(1.,2.,phase));
        vec3 ink=mix(gold,vec3(.78,.93,.54),smoothstep(2.,3.,phase));
        gl_FragColor=vec4(ink,alpha*(.23+.16*smoothstep(1.,3.,phase)));
        #include <colorspace_fragment>
      }`
  });
  return new THREE.Points(geometry,material);
}

export class MiniTourScene {
  constructor(host, tiles, playSound = () => {}, surface = {}) {
    this.host=host;this.tiles=tiles;this.positions=ringPositions();this.animations=new Set();
    this.playSound=playSound;this.zoom=1;this.inspection=null;
    this.overviewYaw=0;this.yaw=0;this.eyeDirection=direction.clone();
    this.fitRight=vec();this.fitUp=vec();this.fitOffset=vec();
    this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'low-power',...surface});
    try {this.initialize();} catch(error){this.dispose();throw error;}
  }
  initialize() {
    const r=this.renderer;
    r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;
    r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.02;r.autoClear=false;
    r.domElement.tabIndex=0;
    r.domElement.setAttribute('aria-label','二十四站微缩环岛棋盘，拖动或用左右方向键转动全岛视角'); this.host.append(r.domElement);
    this.world=new THREE.Scene();this.world.background=new THREE.Color('#debfa0');
    this.world.fog=new THREE.FogExp2('#e5dbbd',.012);
    this.camera=new THREE.PerspectiveCamera(28,1,.1,140);this.focus=overviewFocus.clone();
    this.day={value:0};
    this.workshop=createWorkshopMaterials();
    this.table=makeWorktable(this.workshop);this.world.add(this.table.group);
    this.windowLight=createIslandLighting(r,this.world);
    this.hemi=new THREE.HemisphereLight();this.world.add(this.hemi);
    this.sun=new THREE.DirectionalLight();this.sun.castShadow=true;
    const shadows=this.sun.shadow, mapSize=this.host.clientWidth>760?2048:1024;
    shadows.mapSize.set(mapSize,mapSize);shadows.bias=-.00026;shadows.normalBias=.009;
    Object.assign(shadows.camera,{left:-18,right:18,bottom:-15,top:15,near:.5,far:48});shadows.camera.updateProjectionMatrix();
    this.world.add(this.sun);
    this.signs=makeSignWriter();
    this.art=buildIsland(this.world,this.positions,this.tiles,this.signs.add,this.workshop);
    const shape=new RoundedBoxGeometry(1.02,.13,.69,2,.09);
    const paints=Object.fromEntries(Object.entries(tileColors).map(([type,color])=>[type,this.workshop.get('glaze',{color,roughness:.71,clearcoat:.22})]));
    const mounting=new THREE.InstancedMesh(new RoundedBoxGeometry(1.055,.095,.72,2,.075),this.workshop.get('wood',{color:'#a3815e'}),this.positions.length);
    const studs=new THREE.InstancedMesh(new THREE.SphereGeometry(.027,8,5),this.workshop.get('brass',{color:'#ddc89c'}),this.positions.length*2);
    const feet=new THREE.InstancedMesh(new THREE.CylinderGeometry(.15,.18,.76,12),this.workshop.get('wood',{color:'#b99b75'}),this.positions.length);
    mounting.castShadow=mounting.receiveShadow=feet.castShadow=feet.receiveShadow=true;
    const pin=new THREE.Object3D();this.world.add(mounting,studs,feet);
    this.fittings=[mounting,studs,feet];this.stopYaw=[];
    this.positions.forEach((p,i)=>{
      const t=this.tiles[i],next=this.positions[(i+1)%24],prev=this.positions[(i+23)%24];
      const stop=new THREE.Mesh(shape,paints[t.type]);stop.position.copy(p);
      const yaw=-Math.atan2(next.z-prev.z,next.x-prev.x);stop.rotation.y=yaw;stop.castShadow=stop.receiveShadow=true;this.world.add(stop);
      this.stopYaw.push(yaw);
      stop.updateMatrixWorld();pin.position.copy(p);pin.position.y-=.079;pin.rotation.y=yaw;pin.scale.setScalar(1);
      pin.updateMatrix();mounting.setMatrixAt(i,pin.matrix);
      pin.position.y=.045;pin.updateMatrix();feet.setMatrixAt(i,pin.matrix);
      for(const [j,side] of [-1,1].entries()){
        pin.position.set(side*.411,.071,0).applyMatrix4(stop.matrixWorld);pin.scale.set(1,.27,1);
        pin.updateMatrix();studs.setMatrixAt(i*2+j,pin.matrix);
      }
      const tag=this.signs.add(stop,String(i+1).padStart(2,'0'),{y:.073,size:.337,color:t.type==='landmark'?'#fff5de':'#28423c'});
      tag.rotation.x=-Math.PI/2;if(Math.cos(yaw)<-.05)tag.rotation.z=Math.PI;
    });
    this.pawn=makePawn(this.workshop);this.locationSign=makeLandingMarker(this.workshop);this.world.add(this.pawn.group,this.locationSign.group);
    this.pawnShade=this.workshop.contactShadow(1.15,.88,.51);this.world.add(this.pawnShade);this.setPawn(0);
    this.tray=makeThrowTray(this.workshop);this.world.add(this.tray.group);
    this.dice=makeDicePair(this.tray.group);this.film=new InstantFilm();
    this.dice[0].position.set(.62,2.50,-.25);this.dice[0].rotation.y=.27;this.dice[0].visible=true;
    this.tray.updateContact(0,this.dice[0]);
    const dustPositions=new Float32Array(12*3);
    const dustInk=new THREE.ShaderMaterial({
      transparent:true,depthWrite:false,uniforms:{uPower:{value:0},uPixelSize:{value:1}},
      vertexShader:`uniform float uPixelSize; varying float fade; void main(){
        vec4 eye=modelViewMatrix*vec4(position,1.); fade=.65+.35*sin(position.x*29.);
        gl_Position=projectionMatrix*eye; gl_PointSize=clamp(uPixelSize/-eye.z,1.,12.);}`,
      fragmentShader:`uniform float uPower; varying float fade; void main(){
        float r=length(gl_PointCoord-.5)*2.; float a=(1.-smoothstep(.30,1.,r))*fade*uPower;
        gl_FragColor=vec4(.97,.90,.73,a); #include <colorspace_fragment>
      }`.replace('; #include',';\n#include')
    });
    this.dust=new THREE.Points(new THREE.BufferGeometry(),dustInk);
    this.dust.geometry.setAttribute('position',new THREE.BufferAttribute(dustPositions,3));this.world.add(this.dust);
    this.dustAt=-Infinity;this.dust.frustumCulled=false;
    this.airborneDust=makeAirborneDust();this.world.add(this.airborneDust);
    this.composer=new EffectComposer(r);
    this.composer.renderToScreen=false;
    this.scenePass=new RenderPass(this.world,this.camera);this.bloom=new UnrealBloomPass(new THREE.Vector2(256,256),.31,.36,.91);
    this.composer.addPass(this.scenePass);this.composer.addPass(this.bloom);
    this.haloScene=new THREE.Scene();this.haloCamera=new THREE.Camera();
    this.haloQuad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.MeshBasicMaterial({
      map:this.bloom.renderTargetsHorizontal[0].texture,transparent:true,opacity:.42,blending:THREE.AdditiveBlending,
      depthTest:false,depthWrite:false,toneMapped:false
    }));
    this.haloScene.add(this.haloQuad);
    this.resize();this.observer=new ResizeObserver(()=>this.resize());this.observer.observe(this.host);
    this.pointer=e=>{
      const box=r.domElement.getBoundingClientRect(),x=(e.clientX-box.left)/box.width,y=(e.clientY-box.top)/box.height;
      if(this.orbit && e.type==='pointermove' && this.orbit.id===e.pointerId){
        const dx=e.clientX-this.orbit.x, dy=e.clientY-this.orbit.y;
        if(!this.canTurn()){this.orbit=null;return;}
        if(!this.orbit.moved){
          if(Math.max(Math.abs(dx),Math.abs(dy))<5)return;
          if(Math.abs(dx)<Math.abs(dy)){this.orbit=null;return;}
          this.orbit.moved=true;r.domElement.setPointerCapture(e.pointerId);
        }
        this.turnBoard(this.orbit.yaw-dx/box.width*.93);
        r.domElement.style.cursor='grabbing';return;
      }
      if(this.drag && this.drag.id!==e.pointerId)return;
      const dx=this.drag ? e.clientX-this.drag.x : e.movementX||0;
      const hit=this.film.point(x,y,dx);
      if(e.type==='pointerdown' && hit && e.button===0){
        this.drag={id:e.pointerId,x:e.clientX};
        r.domElement.setPointerCapture(e.pointerId);
      }else if(e.type==='pointerdown' && e.button===0 && e.isPrimary && this.canTurn()){
        this.orbit={id:e.pointerId,x:e.clientX,y:e.clientY,yaw:this.overviewYaw,moved:false};
      }
      if(this.drag)this.drag.x=e.clientX;
      r.domElement.style.cursor=this.drag?'grabbing':hit||this.canTurn()?'grab':'';
    };
    this.endPointer=e=>{
      if(this.drag && this.drag.id!==e.pointerId)return;
      if(this.orbit && this.orbit.id!==e.pointerId)return;
      if(e.type==='pointerleave' && (this.drag||this.orbit?.moved))return;
      this.orbit=null;
      this.drag=null;this.film.point(-1,-1);r.domElement.style.cursor='';
    };
    for(const event of ['pointermove','pointerdown'])r.domElement.addEventListener(event,this.pointer);
    for(const event of ['pointerup','pointercancel','lostpointercapture','pointerleave'])r.domElement.addEventListener(event,this.endPointer);
    this.turnKey=e=>{
      if(!this.canTurn() || !['ArrowLeft','ArrowRight','Home'].includes(e.key))return;
      e.preventDefault();this.turnBoard(e.key==='Home'?0:this.overviewYaw+(e.key==='ArrowLeft'?-.07:.07));
    };
    r.domElement.addEventListener('keydown',this.turnKey);
    this.clock=0;this.previousTime=0;
    this.motionChanged=event=>{
      if(!event.matches)return;
      for(const job of this.animations)job.tween.progress(1);
      if(this.inspectMove?.isActive())this.inspectMove.progress(1);
      if(this.period!==undefined){gsap.killTweensOf(this.day);this.day.value=this.period;}
      this.dustAt=-Infinity;
    };
    motionPreference?.addEventListener('change',this.motionChanged);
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
    const sceneTime=reduced()?0:(this.clock||0);
    this.art.update(sceneTime,phase);this.table.update(sceneTime,phase);
    this.airborneDust.material.uniforms.clock.value=sceneTime;
    this.airborneDust.material.uniforms.phase.value=phase;
    if(phase===this.litPhase)return;
    this.litPhase=phase;
    const i=Math.floor(phase),n=Math.min(i+1,3),f=phase-i,a=palettes[i],b=palettes[n];
    const mix=(target,index)=>target.set(a[index]).lerp(this.tempColor.set(b[index]),f);
    this.tempColor ||= new THREE.Color();
    mix(this.sun.color,0);mix(this.hemi.color,1);mix(this.hemi.groundColor,2);
    this.sun.intensity=THREE.MathUtils.lerp(a[3],b[3],f);this.hemi.intensity=THREE.MathUtils.lerp(a[4],b[4],f);
    this.sun.position.set(-8+3.7*phase,12-1.45*phase,7-phase*3.68);
    this.world.fog.color.copy(this.hemi.color);this.world.fog.density=.006+.0015*phase;
    this.windowLight.update(phase);
  }
  canTurn() {
    return this.inspection===null && !this.animations.size && !this.inspectMove?.isActive() && this.focus.x<9;
  }
  turnBoard(yaw) {
    this.yaw=this.overviewYaw=THREE.MathUtils.clamp(yaw,-.33,.33);
    this.fitOverview();this.positionCamera();
  }
  fitOverview() {
    const eye=this.eyeDirection.copy(direction).applyAxisAngle(upAxis,this.overviewYaw);
    const right=this.fitRight.crossVectors(upAxis,eye).normalize(), up=this.fitUp.crossVectors(eye,right);
    const tan=Math.tan(THREE.MathUtils.degToRad(this.camera.fov/2));
    this.distance=0;
    for(const point of boardBounds){
      const d=this.fitOffset.subVectors(point,overviewFocus);
      this.distance=Math.max(this.distance,d.dot(eye)+Math.max(
        Math.abs(d.dot(right))/(tan*this.camera.aspect*.955),Math.abs(d.dot(up))/(tan*.88)));
    }
  }
  resize() {
    const w=Math.max(1,this.host.clientWidth),h=Math.max(1,this.host.clientHeight);
    const density=Math.min(window.devicePixelRatio||1,1.55,Math.sqrt(1600000/(w*h)));
    if(w===this.viewWidth && h===this.viewHeight && density===this.pixelRatio)return;
    this.viewWidth=w;this.viewHeight=h;this.pixelRatio=density;
    this.renderer.setPixelRatio(this.pixelRatio);this.renderer.setSize(w,h,false);
    this.composer.setPixelRatio(this.pixelRatio*.6);this.composer.setSize(w,h);
    this.dust.material.uniforms.uPixelSize.value=h*this.pixelRatio*.092;
    this.airborneDust.material.uniforms.pixelSize.value=h*this.pixelRatio*.105;
    this.camera.aspect=w/h;this.camera.updateProjectionMatrix();
    this.fitOverview();
    if(this.inspection!==null)this.setInspection(this.inspection,true);
    this.positionCamera();
    if(this.previousTime)this.draw();
  }
  positionCamera() {
    this.eyeDirection.copy(direction).applyAxisAngle(upAxis,this.yaw);
    this.camera.position.copy(this.focus).addScaledVector(this.eyeDirection,this.distance*(this.zoom||1));
    this.camera.lookAt(this.focus);
    const depth=this.fitOffset.subVectors(this.camera.position,this.locationSign.group.position).dot(this.eyeDirection);
    const worldPerPixel=2*Math.tan(THREE.MathUtils.degToRad(this.camera.fov)*.5)*depth/this.viewHeight;
    this.locationSign.aim(this.camera,this.eyeDirection,worldPerPixel);
  }
  stationTarget(index) {
    const model=this.world.getObjectByName(this.tiles[index]?.name);
    if(model?.userData.tileIndex===index){
      const target=model.getWorldPosition(vec());target.y+=index===18?1.08:.72;return target;
    }
    const target=this.positions[index].clone().multiplyScalar(.87);
    target.y=.83;return target;
  }
  closeDistance(index=this.inspection) {
    const aspect=Math.min(1.35,this.camera.aspect);
    return index===2?Math.max(9.15,9.8/aspect):Math.max(7.5,8.25/aspect);
  }
  setInspection(index,immediate=false) {
    this.inspection=index;
    const dest=index===null?overviewFocus:this.stationTarget(index);
    if(index===2){dest.z+=.12;dest.y-=.13;}
    const yaw=index===null?this.overviewYaw:index===2?.55:0;
    const zoom=index===null?1:this.closeDistance()/this.distance;
    this.inspectMove?.kill();
    if(immediate||reduced()){this.focus.copy(dest);this.zoom=zoom;this.yaw=yaw;this.positionCamera();return;}
    const from=this.focus.clone(),base=this.zoom,angle=this.yaw,tick={value:0};
    this.inspectMove=gsap.to(tick,{value:1,duration:.48,ease:'sine.inOut',onUpdate:()=>{
      this.focus.lerpVectors(from,dest,tick.value);this.zoom=THREE.MathUtils.lerp(base,zoom,tick.value);
      this.yaw=THREE.MathUtils.lerp(angle,yaw,tick.value);
    }});
  }
  async frameSubject(subject, distance, seconds, yaw=this.overviewYaw) {
    const start=this.focus.clone(),zoom=this.zoom,angle=this.yaw;
    await this.tween(seconds,t=>{
      this.focus.lerpVectors(start,subject,t);
      this.zoom=THREE.MathUtils.lerp(zoom,distance/this.distance,t);
      this.yaw=THREE.MathUtils.lerp(angle,yaw,t);
    },'sine.inOut');
  }
  markLanding(index) {
    this.locationSign.mark(index,this.positions[index],this.stopYaw[index]);
  }
  setPawn(index) {
    this.pawn.group.position.copy(this.positions[index]);this.pawn.group.position.y+=.075;
    this.pawn.group.rotation.set(0,Math.atan2(direction.x,direction.z),0);
    this.pawnShade.position.copy(this.positions[index]);this.pawnShade.position.y+=.068;
    this.pawnShade.scale.set(1.15,1,.88);
    this.markLanding(index);
  }
  setCompanion(name, avatar) {
    if(this.name===name && this.avatar===avatar)return;
    if(this.avatarRequest)this.avatarRequest.onload=this.avatarRequest.onerror=null;
    this.avatarRequest=null;
    this.name=name;this.avatar=avatar;const assign=img=>{
      if(this.dead||this.name!==name||this.avatar!==avatar)return;
      const m=this.pawn.badge.material;m.map?.dispose();m.map=badgeCanvas(img,name||'旅');m.color.set(0xffffff);m.needsUpdate=true;
    };
    assign(null);
    if(avatar){
      const img=this.avatarRequest=new Image();img.crossOrigin='anonymous';
      const done=()=>{img.onload=img.onerror=null;if(this.avatarRequest===img)this.avatarRequest=null;};
      img.onload=()=>{done();assign(img);};img.onerror=done;img.src=avatar;
    }
  }
  setPeriod(slot, immediate=false) {
    const value=Math.max(0,periods.indexOf(slot));
    if(this.period===value&&!immediate)return;
    this.period=value;gsap.to(this.day,{value,duration:reduced()||immediate?0:.9,overwrite:true});
  }
  draw() {
    this.lights(this.day.value);this.positionCamera();
    const t=this.clock-this.dustAt;
    if(!reduced() && t>=0 && t<.82){
      const a=this.dust.geometry.attributes.position;
      for(let i=0;i<a.count;i++){
        const angle=i/a.count*Math.PI*2+.08*Math.sin(i),radius=.17+t*(.19+.07*Math.cos(i));
        a.setXYZ(i,Math.cos(angle)*radius,t*(.09+.05*Math.sin(i)),Math.sin(angle)*radius);
      }
      a.needsUpdate=true;this.dust.material.uniforms.uPower.value=.42*(1-t/.82)**2;
    }else this.dust.material.uniforms.uPower.value=0;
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
    this.inspectMove?.kill();this.inspection=null;
    this.dice.forEach(die=>{die.visible=false;});this.tray.shades.forEach(s=>{s.visible=false;});
    const center=this.tray.group.localToWorld(vec().set(0,2.95,0));
    await this.frameSubject(center,Math.max(8.1,10.15/Math.min(this.camera.aspect,1.45)),.37,0);
    if(this.dead)return;
    this.dice.forEach((die,i)=>{die.visible=i<plan.values.length;});
    const frames=plan.frames.map(frame=>plan.values.map((_,index)=>{
      const at=index*7, values=frame.slice(at,at+7).map(n=>n/10000);
      return {p:new THREE.Vector3().fromArray(values),q:new THREE.Quaternion().fromArray(values,3).normalize()};
    }));
    const last=frames.length-1;
    const impacts=[];
    for(let i=1;i<last;i++){
      const y=frames[i][0].p.y;
      if(y<3 && frames[i-1][0].p.y-y>.012 && frames[i+1][0].p.y>=y && i-(impacts.at(-1)??-10)>3)impacts.push(i);
    }
    let heard=0;
    await this.tween(Math.max(.75,Math.min(1.85,last/30)),fraction=>{
      const pos=fraction*last,a=Math.floor(pos),b=Math.min(last,a+1);
      frames[a].forEach((pose,i)=>{
        const die=this.dice[i];
        die.position.lerpVectors(pose.p,frames[b][i].p,pos-a);die.quaternion.slerpQuaternions(pose.q,frames[b][i].q,pos-a);
        this.tray.updateContact(i,die);
      });
      if(heard<3 && pos>=impacts[heard]){this.playSound('wood',1/(1+heard*.33));heard++;}
    });
    if(!heard)this.playSound('wood',.72);
    await this.tween(.16,()=>{});
  }
  async walk(from,steps) {
    if(this.dead || steps<=0)return;
    const stops=this.positions.length,stop=(from+steps)%stops;
    if(reduced()){this.setPawn(stop);this.setInspection(null,true);this.playSound('step',.68);return;}
    const start=this.positions[from].clone().multiplyScalar(.5);start.y=.76;
    await this.frameSubject(start,this.distance*.82,.32);
    if(this.dead)return;
    const duration=steps*(steps<=6?.34:Math.max(.26,.30-(steps-7)*.008));
    const pawn=this.pawn.group,follow=vec();
    let previous=0,lastStop=from;
    await this.tween(duration,progress=>{
      const stride=Math.min(steps-1,Math.floor(progress*steps)),t=progress*steps-stride;
      const index=(from+stride)%stops,a=this.positions[index],b=this.positions[(index+1)%stops];
      const ease=.5-.5*Math.cos(Math.PI*t),lift=Math.sin(Math.PI*t)**2;
      pawn.position.lerpVectors(a,b,ease);pawn.position.y+=.075+.11*lift;
      const length=Math.hypot(b.z-a.z,b.x-a.x);
      pawn.rotation.x=.037*lift*(b.z-a.z)/length;pawn.rotation.z=-.037*lift*(b.x-a.x)/length;
      this.pawnShade.position.lerpVectors(a,b,ease);this.pawnShade.position.y+=.068;
      this.pawnShade.scale.set(1.15+.035*lift,1,.88+.024*lift);
      this.pawnShade.material.uniforms.strength.value=.51-.035*lift;
      follow.set(pawn.position.x*.5,.76,pawn.position.z*.5);
      const damping=1-Math.exp(-6*(progress-previous)*duration);
      this.focus.lerp(follow,damping);this.zoom=THREE.MathUtils.lerp(this.zoom,.79,damping);
      previous=progress;
      if(lastStop!==index){this.markLanding(index);lastStop=index;}
    });
    if(this.dead)return;
    this.setPawn(stop);
    this.dust.position.copy(this.positions[stop]);this.dust.position.y+=.085;this.dustAt=reduced()?-Infinity:this.clock;
    this.playSound('step',.68);
    const dest=this.pawn.group.position.clone();
    if(this.tiles[stop].type==='landmark'){
      await this.frameSubject(this.stationTarget(stop),Math.max(this.closeDistance(stop)*1.65,this.distance*.62),.37);
    }else{
      dest.multiplyScalar(.14);dest.y=.60;await this.frameSubject(dest,this.distance*.94,.32);
    }
  }
  captureAt(photo) {
    const width=768,height=720,r=this.renderer,previous=r.getRenderTarget();
    if(!this.photoCamera){
      this.photoCamera=new THREE.PerspectiveCamera();
      const type=r.extensions.has('EXT_color_buffer_float')?THREE.HalfFloatType:THREE.UnsignedByteType;
      this.photoLinear=new THREE.WebGLRenderTarget(width,height,{type,samples:Math.min(2,r.capabilities.maxSamples)});
      this.photoColor=new THREE.WebGLRenderTarget(width,height,{depthBuffer:false});
      this.photoOutput=new OutputPass();
    }
    const camera=this.photoCamera.copy(this.camera,false);
    const point=photo.kind==='final'?vec().set(0,.64,0):this.stationTarget(photo.tile);
    const hidden=[this.pawn.group,this.pawnShade,this.locationSign.group,this.tray.group,...this.tray.shades];
    const visibility=hidden.map(object=>object.visible);
    const bytes=new Uint8Array(width*height*4);
    try {
      hidden.forEach(object=>{object.visible=false;});
      camera.aspect=width/height;camera.updateProjectionMatrix();
      const shotAngle=direction.clone().applyAxisAngle(upAxis,photo.kind!=='final'&&photo.tile===2?.24:0);
      camera.position.copy(point).addScaledVector(shotAngle,photo.kind==='final'?34:8.3);camera.lookAt(point);
      this.lights(photo.kind==='final'?2:Math.max(0,periods.indexOf(photo.slot)));
      r.setRenderTarget(this.photoLinear);r.clear();r.render(this.world,camera);
      this.photoOutput.render(r,this.photoColor,this.photoLinear);
      r.readRenderTargetPixels(this.photoColor,0,0,width,height,bytes);
    } finally {
      hidden.forEach((object,i)=>{object.visible=visibility[i];});
      r.setRenderTarget(previous);this.lights(this.day.value);
    }
    // WebGL starts rows at the bottom. The print uses the same ACES and sRGB
    // output as the live view without resizing or clearing the player's canvas.
    const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
    const ctx=canvas.getContext('2d'),print=ctx.createImageData(width,height),stride=width*4;
    for(let y=0;y<height;y++)print.data.set(bytes.subarray(y*stride,(y+1)*stride),(height-y-1)*stride);
    ctx.putImageData(print,0,0);
    return canvas.toDataURL('image/jpeg',.86);
  }
  showFilm(photo) {this.film.show(photo,reduced());}
  dispose() {
    if(this.dead)return;this.dead=true;cancelAnimationFrame(this.raf);
    if(this.avatarRequest)this.avatarRequest.onload=this.avatarRequest.onerror=null;
    this.avatarRequest=null;
    if(this.motionChanged)motionPreference?.removeEventListener('change',this.motionChanged);
    this.observer?.disconnect();
    this.renderer.domElement.removeEventListener('keydown',this.turnKey);
    for(const event of ['pointermove','pointerdown'])this.renderer.domElement.removeEventListener(event,this.pointer);
    for(const event of ['pointerup','pointercancel','lostpointercapture','pointerleave'])this.renderer.domElement.removeEventListener(event,this.endPointer);
    this.renderer.domElement.removeEventListener('webglcontextlost',this.contextLost);
    for(const job of this.animations){job.tween.kill();job.resolve();}this.animations.clear();
    this.inspectMove?.kill();if(this.day)gsap.killTweensOf(this.day);
    this.film?.dispose();this.art?.dispose?.();this.windowLight?.dispose();
    this.fittings?.forEach(mesh=>mesh.dispose());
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
    this.workshop?.dispose();
    this.photoLinear?.dispose();this.photoColor?.dispose();this.photoOutput?.dispose();
    this.signs?.dispose();this.scenePass?.dispose();this.bloom?.dispose();this.composer?.dispose();
    this.haloQuad?.geometry.dispose();this.haloQuad?.material.dispose();this.haloScene?.clear();
    const context=this.renderer.getContext();
    const release=context.isContextLost()?null:context.getExtension('WEBGL_lose_context');
    this.world?.clear();this.renderer.dispose();release?.loseContext();this.renderer.domElement.remove();
  }
}
