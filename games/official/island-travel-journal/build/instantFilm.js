import * as THREE from 'three';
import { gsap } from 'gsap';

const vertexShader = 'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const fragmentShader = `
varying vec2 vUv;
uniform float uTime, uShake, uReveal, uAspect;
uniform sampler2D uPhoto;
void main() {
  vec2 p=vUv-.5;
  float ripple=sin(17.*length(p)+sin(p.y*9.+uTime*.5)+uTime*(1.6+uShake));
  vec3 chemical=mix(vec3(.045,.16,.17),vec3(.49,.31,.18),.45+.22*ripple+.22*sin(uTime*.7+p.x*4.));
  vec2 uv=vec2(.5)+(vUv-.5)*vec2(min(1.,1./uAspect),min(1.,uAspect));
  float rim=uReveal*.91-length(p);
  float exposure=smoothstep(-.065,.065,rim)*step(.001,uReveal);
  vec3 developed=texture2D(uPhoto,uv).rgb;
  gl_FragColor=vec4(mix(chemical,developed,exposure)+vec3(.18,.15,.10)*exp(-110.*abs(rim))*step(.001,uReveal),1.);
  #include <colorspace_fragment>
}`;
export class InstantFilm {
  constructor() {
    this.scene=new THREE.Scene(); this.camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,10);this.camera.position.z=3;
    this.group=new THREE.Group(); this.group.visible=false;this.scene.add(this.group);
    this.empty=new THREE.DataTexture(new Uint8Array([50,70,67,255]),1,1);this.empty.needsUpdate=true;
    this.material=new THREE.ShaderMaterial({ vertexShader, fragmentShader,
      uniforms:{uTime:{value:0},uShake:{value:0},uReveal:{value:0},uAspect:{value:1},uPhoto:{value:this.empty}} });
    const picture=new THREE.Mesh(new THREE.PlaneGeometry(.83,.82),this.material);
    picture.position.set(0,.055,.002);this.group.add(picture);
    const loader=new THREE.TextureLoader();
    this.frame=loader.load('./assets/ui/polaroid-frame.png',t=>{if(this.dead)t.dispose()});
    this.frame.colorSpace=THREE.SRGBColorSpace;
    const frameMat=new THREE.MeshBasicMaterial({map:this.frame,transparent:true,depthWrite:false});
    const rim=new THREE.Mesh(new THREE.PlaneGeometry(1,1.33),frameMat);rim.position.z=.01;this.group.add(rim);
    const backing=new THREE.Mesh(new THREE.BoxGeometry(.95,1.19,.018),new THREE.MeshBasicMaterial({color:0xf9eed5}));
    backing.position.set(0,-.045,-.022);this.group.add(backing);
    this.motion={slide:0, shake:0, x:0,y:0};this.loader=loader;
  }
  show(photo,reduced=false) {
    if (!photo) {
      if (this.id) {
        this.id=null;this.url=null;
        gsap.to(this.motion,{slide:0,duration:reduced?0:.3,overwrite:'auto',onComplete:()=>{if(!this.id)this.group.visible=false;}});
      }
      return;
    }
    if (this.id!==photo.id) {
      this.id=photo.id;this.url=null;this.group.visible=true;this.motion.slide=0;
      gsap.killTweensOf(this.material.uniforms.uReveal);this.material.uniforms.uReveal.value=0;
      gsap.to(this.motion,{slide:1,duration:reduced?0:.5,ease:'back.out(1.2)',overwrite:'auto'});
    }
    if (photo.url && this.url!==photo.url) {
      this.url=photo.url;
      this.loader.load(photo.url, texture=>{
        if(this.dead || this.id!==photo.id || this.url!==photo.url){texture.dispose();return;}
        texture.colorSpace=THREE.SRGBColorSpace;
        this.photo?.dispose();this.photo=texture;
        this.material.uniforms.uPhoto.value=texture;
        this.material.uniforms.uAspect.value=texture.image.width/texture.image.height;
        gsap.to(this.material.uniforms.uReveal,{value:1,duration:reduced?0:1.1,ease:'sine.inOut'});
      },undefined,()=>{});
    }
  }
  point(x,y,dx) {
    if (!this.group.visible || x<.47 || y<.45) return;
    this.motion.shake=Math.min(5,this.motion.shake+Math.abs(dx)*.035);
    gsap.to(this.motion,{x:(x-.75)*.6,y:(y-.75)*.6,duration:.18,overwrite:'auto'});
  }
  draw(renderer,time,aspect) {
    if (!this.group.visible) return;
    this.camera.left=-aspect;this.camera.right=aspect;this.camera.updateProjectionMatrix();
    const scale=Math.min(.42,aspect*.40), slide=this.motion.slide;
    this.group.scale.setScalar(scale);
    this.group.position.set(aspect-scale*.68+(1-slide)*scale*1.4,-1+scale*.83-(1-slide)*scale,0);
    this.group.rotation.set(this.motion.y,this.motion.x,-.08+(1-slide)*.2);
    this.motion.shake*=.95;
    this.material.uniforms.uTime.value=time;this.material.uniforms.uShake.value=this.motion.shake;
    renderer.clearDepth();renderer.render(this.scene,this.camera);
  }
  dispose() {
    this.dead=true;gsap.killTweensOf(this.motion);gsap.killTweensOf(this.material.uniforms.uReveal);
    this.scene.traverse(n=>{n.geometry?.dispose();n.material?.dispose();});
    this.frame.dispose();this.empty.dispose();this.photo?.dispose();this.scene.clear();
  }
}
