import * as THREE from 'three';
import { gsap } from 'gsap';

// Bounds of the die-cut opening in the packaged 768 × 1024 print, in card space.
const STOCK = { left: -.478, right: .475, top: .575, bottom: -.632 };
const WINDOW = { left: 66 / 768 - .5, right: 698 / 768 - .5,
  top: (.5 - 136 / 1024) * 1.33, bottom: (.5 - 738 / 1024) * 1.33 };
const BLEED = .013;
const imageWidth = WINDOW.right - WINDOW.left + 2 * BLEED;
const imageHeight = WINDOW.top - WINDOW.bottom + 2 * BLEED;

const vertexShader = `
varying vec2 vUv;
varying vec3 vNormal;
void main() {
  vUv = uv;
  vNormal = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`;
const fragmentShader = `
varying vec2 vUv;
varying vec3 vNormal;
uniform float uTime, uShake, uReveal, uSwap, uAspect, uOldAspect, uWindowAspect;
uniform sampler2D uPhoto, uOldPhoto;
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(.1031,.11369,.13787));
  q += dot(q, q.yzx + 19.19);
  return fract((q.x + q.y) * q.z);
}
float noiseAt(vec2 p) {
  vec2 cell = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash(cell), hash(cell + vec2(1.,0.)), f.x),
             mix(hash(cell + vec2(0.,1.)), hash(cell + 1.), f.x), f.y);
}
vec2 cover(float aspect) {
  return .5 + (vUv - .5) * vec2(min(1., uWindowAspect/aspect), min(1., aspect/uWindowAspect));
}
void main() {
  vec2 p = vUv;
  float slow = uTime * .10;
  float mottling = .60*noiseAt(p*4.9 + vec2(.11*slow,-.17*slow))
                 + .29*noiseAt(p*11. + vec2(2.1,.12*slow)) + .11*noiseAt(p*24.);
  float flow = sin(14.*p.y + 5.*mottling + slow + uShake*.25);
  vec3 emulsion = mix(vec3(.042,.090,.095),vec3(.235,.245,.185),mottling + .075*flow);
  // The reagent spreads from the pod at the wide foot. The front and the
  // short-lived silver lip follow the same irregular emulsion boundary.
  float edge = mix(-.26,1.26,uReveal) - p.y - (mottling-.5)*.27;
  float exposed = smoothstep(-.045,.053,edge);
  vec3 print = texture2D(uPhoto,cover(uAspect)).rgb;
  if (uSwap < .999) print = mix(texture2D(uOldPhoto,cover(uOldAspect)).rgb,print,uSwap);
  vec3 surface = mix(emulsion,print,exposed);
  float developing = smoothstep(0.,.09,uReveal)*(1.-smoothstep(.90,1.,uReveal));
  surface += developing*exp(-55.*abs(edge+.016))*vec3(.125,.113,.073);

  // Grains stay registered to the sheet. Smooth them when the card occupies
  // only a few screen pixels. Only the varnish reflects the light as it tilts.
  vec2 pitch = vec2(290.,276.);
  float resolved = 1./(1.+max(fwidth(p.x)*pitch.x,fwidth(p.y)*pitch.y));
  float grain = (noiseAt(p*pitch)-.5)*resolved;
  surface *= 1.+grain*mix(.22,.10,exposed);
  vec2 n = normalize(vNormal).xy;
  float strip = p.x + .42*p.y - .86 - dot(n,vec2(1.8,-.9));
  float gloss = .025*exp(-65.*strip*strip) + .011*exp(-460.*(strip-.105)*(strip-.105));
  surface += gloss*vec3(1.,.94,.81);
  gl_FragColor = vec4(surface,1.);
  #include <colorspace_fragment>
}`;

function inset(rect, amount) {
  return { left: rect.left + amount, right: rect.right - amount,
    bottom: rect.bottom + amount, top: rect.top - amount };
}
function outline(rect, radius, path = new THREE.Shape()) {
  const { left: l, right: r, top: t, bottom: b } = rect, k = radius;
  path.moveTo(l+k,b); path.lineTo(r-k,b); path.quadraticCurveTo(r,b,r,b+k);
  path.lineTo(r,t-k); path.quadraticCurveTo(r,t,r-k,t); path.lineTo(l+k,t);
  path.quadraticCurveTo(l,t,l,t-k); path.lineTo(l,b+k); path.quadraticCurveTo(l,b,l+k,b);
  return path;
}

function sheet(parent, outer, opening, bottom, thickness, radius, bevel, material, edgeMaterial = material) {
  const shape = outline(outer, radius);
  if (opening) shape.holes.push(outline(opening, .006, new THREE.Path()));
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: thickness, steps: 1, curveSegments: 5,
    bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 1 });
  const p = geometry.attributes.position, uv = geometry.attributes.uv;
  // The unprinted foot of the original artwork supplies the paper stock.
  // Its photographed tape and drop shadow would otherwise double the geometry.
  for (let i = 0; i < p.count; i++)
    uv.setXY(i, .15 + (p.getX(i) + .5) * .70, .055 + (p.getY(i) + .64) * .13);
  const mesh = new THREE.Mesh(geometry, material === edgeMaterial ? material : [material, edgeMaterial]);
  mesh.position.z = bottom;
  parent.add(mesh);
  return mesh;
}

function tornSeal() {
  const position = [], colors = [], indices = [];
  const cols = 12, rows = 8;
  const leftTear = [0,.007,-.004,.010,.002,.013,.004,-.005,0];
  const rightTear = [.002,-.007,.006,-.005,.009,.003,-.008,.004,-.001];
  const stride = cols + 1, skin = stride * (rows+1);
  for (let layer = 0; layer < 2; layer++) for (let j = 0; j <= rows; j++) {
    const v = j/rows;
    for (let i = 0; i <= cols; i++) {
      const u = i/cols, peel = Math.max(0,(u-.69)/.31);
      position.push((u-.5)*.37 + (1-u)*leftTear[j]+u*rightTear[j],
        (v-.5)*.092 + .004*Math.sin(5*u+2*v),
        .002*Math.sin(9*u+v) + .042*peel*peel*(.48+.52*v) - layer*.003);
      const fibre = .93 + .045*Math.sin(j*27.4+i*6.17) - .14*layer;
      colors.push(.48*fibre,.59*fibre,.36*fibre);
    }
  }
  const quad = (a,b,c,d) => indices.push(a,b,c,a,c,d);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const a = j*stride+i, b = a+1, c = b+stride, d = a+stride;
    quad(a,b,c,d); quad(d+skin,c+skin,b+skin,a+skin);
    if (i === 0) quad(a,d,d+skin,a+skin);
    if (i === cols-1) quad(c,b,b+skin,c+skin);
    if (j === 0) quad(b,a,a+skin,b+skin);
    if (j === rows-1) quad(d,c,c+skin,d+skin);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position,3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(colors,3));
  g.setIndex(indices); g.computeVertexNormals();
  const mesh = new THREE.Mesh(g,new THREE.MeshStandardMaterial({ vertexColors:true, roughness:.94 }));
  mesh.position.set(.02,.573,.033); mesh.rotation.z = .076;
  return mesh;
}

export class InstantFilm {
  constructor() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(-1,1,1,-1,.1,10);
    this.camera.position.z = 3;
    this.group = new THREE.Group();
    this.group.name = '显影相纸';
    this.group.visible = false;
    this.scene.add(this.group, new THREE.HemisphereLight(0xfff6e4,0xb4a28f,1.78));
    const key = new THREE.DirectionalLight(0xfff3da,1.95);
    key.position.set(-2,3,4); this.scene.add(key);
    const rough = color => new THREE.MeshStandardMaterial({ color, roughness:.94 });
    const stock = rough('#fffaed'), edge = rough('#d6c6a7');
    const back = sheet(this.group,inset(STOCK,.003),null,-.024,.010,.018,.0017,rough('#e4d6b9'),edge);
    sheet(this.group,inset(STOCK,.0035),WINDOW,-.014,.023,.016,.0012,rough('#aaa292'));
    const front = sheet(this.group,STOCK,WINDOW,.009,.016,.017,.0017,stock,edge);
    const silver = new THREE.MeshStandardMaterial({ color:'#969389', metalness:.56, roughness:.39 });
    sheet(this.group,inset(WINDOW,-.006),inset(WINDOW,.008),.003,.007,.010,.001,silver);
    // The sealed chemistry pocket adds thickness behind the wide paper margin.
    sheet(this.group,{left:-.448,right:.444,bottom:-.620,top:-.540},null,-.032,.010,.013,.002,rough('#d0c1a6'));
    const tape = tornSeal(); this.group.add(tape);
    this.empty = new THREE.DataTexture(new Uint8Array([59,73,67,255]),1,1);
    this.empty.colorSpace = THREE.SRGBColorSpace; this.empty.needsUpdate = true;
    this.material = new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms:{
      uTime:{value:0}, uShake:{value:0}, uReveal:{value:0}, uSwap:{value:1},
      uAspect:{value:1}, uOldAspect:{value:1}, uWindowAspect:{value:imageWidth/imageHeight},
      uPhoto:{value:this.empty}, uOldPhoto:{value:this.empty},
    }});
    this.u = this.material.uniforms;
    const image = new THREE.Mesh(new THREE.PlaneGeometry(imageWidth,imageHeight),this.material);
    image.position.set((WINDOW.left+WINDOW.right)/2,(WINDOW.top+WINDOW.bottom)/2,.002);
    this.group.add(image);
    this.hitSurfaces = [front, image, back, tape];
    this.ray = new THREE.Raycaster(); this.ndc = new THREE.Vector2(); this.hits = [];
    this.aim = new THREE.Vector2(); this.tilt = new THREE.Vector2();
    this.motion = { slide:0 }; this.shake = 0; this.request = 0; this.lastTime = null;
    this.loader = new THREE.TextureLoader();
    this.frame = this.loader.load('./assets/ui/polaroid-frame.png', texture => {
      if (this.dead) return;
      texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 4;
      stock.map = texture; stock.needsUpdate = true;
    });
    const c = document.createElement('canvas'); c.width = 512; c.height = 64;
    this.caption = c.getContext('2d'); this.captionMap = new THREE.CanvasTexture(c);
    this.captionMap.colorSpace = THREE.SRGBColorSpace;
    this.imprint = new THREE.Mesh(new THREE.PlaneGeometry(.72,.09),
      new THREE.MeshBasicMaterial({ map:this.captionMap, transparent:true, depthWrite:false, toneMapped:false }));
    this.imprint.position.set(-.005,-.456,.0285); this.group.add(this.imprint);
    this.pref = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    this.reduced = this.pref?.matches ?? false;
    this.forcedReduced = false;
    this.preferenceChanged = e => this.setReduced(this.forcedReduced || e.matches);
    this.pref?.addEventListener('change',this.preferenceChanged);
  }

  describe(photo) {
    const name = String(photo.name || '').trim(), slot = String(photo.slot || '').trim();
    const text = [name,slot].filter(Boolean).join(' · ');
    if (text === this.group.userData.description) return;
    this.group.userData.description = text;
    const g = this.caption;
    g.clearRect(0,0,512,64);
    this.imprint.visible = Boolean(text);
    if (text) {
      g.fillStyle = '#504d43'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.font = '30px "Songti SC","SimSun",serif';
      let label = text;
      if (g.measureText(label).width > 482) {
        const letters = [...label];
        while (letters.length && g.measureText(letters.join('')+'…').width > 482) letters.pop();
        label = letters.join('')+'…';
      }
      g.fillText(label,256,33);
    }
    this.captionMap.needsUpdate = true;
  }

  finishSwap() {
    gsap.killTweensOf(this.u.uSwap);
    this.u.uSwap.value = 1;
    this.u.uOldPhoto.value = this.empty;
    this.previousPhoto?.dispose(); this.previousPhoto = null;
  }

  releasePhoto() {
    gsap.killTweensOf(this.u.uReveal);
    this.finishSwap();
    this.u.uReveal.value = 0; this.u.uPhoto.value = this.empty;
    this.photo?.dispose(); this.photo = null;
  }

  setReduced(value) {
    if (this.reduced === value) return;
    this.reduced = value;
    if (!value) return;
    gsap.killTweensOf(this.motion); gsap.killTweensOf(this.u.uReveal);
    this.aim.set(0,0); this.tilt.set(0,0); this.shake = 0;
    this.u.uTime.value = this.u.uShake.value = 0;
    this.group.visible = this.id != null;
    this.motion.slide = this.group.visible ? 1 : 0;
    if (this.group.visible) {
      this.finishSwap(); this.u.uReveal.value = this.photo ? 1 : 0;
    } else {
      this.releasePhoto(); this.group.userData.description = ''; this.imprint.visible = false;
    }
  }

  show(photo, reduced = this.pref?.matches ?? false) {
    if (this.dead) return;
    this.forcedReduced = Boolean(reduced && !this.pref?.matches);
    this.setReduced(this.forcedReduced || Boolean(this.pref?.matches));
    if (!photo) {
      if (this.id == null) return;
      this.id = null; this.url = ''; this.request++;
      const hide = () => {
        if (this.id != null) return;
        this.group.visible = false; this.releasePhoto(); this.group.userData.description = ''; this.imprint.visible = false;
      };
      gsap.killTweensOf(this.motion);
      if (this.reduced) { this.motion.slide = 0; hide(); }
      else gsap.to(this.motion,{slide:0,duration:.3,ease:'power2.in',onComplete:hide});
      return;
    }
    if (this.id !== photo.id) {
      this.request++; this.id = photo.id; this.url = '';
      this.releasePhoto(); this.lastTime = null; this.shake = 0;
      this.u.uTime.value = this.u.uShake.value = 0;
      this.aim.set(0,0); this.tilt.set(0,0); this.drawn = false;
      gsap.killTweensOf(this.motion);
      this.group.visible = true; this.motion.slide = this.reduced ? 1 : 0;
      if (!this.reduced) gsap.to(this.motion,{slide:1,duration:.3,ease:'power2.out'});
    }
    this.describe(photo);
    const url = photo.canShow === false ? '' : photo.url || '';
    if (!url) {
      if (this.url || this.photo) { this.url = ''; this.request++; this.releasePhoto(); }
      return;
    }
    if (url === this.url) return;
    this.url = url;
    const ticket = ++this.request;
    this.loader.load(url, texture => {
      if (this.dead || ticket !== this.request) { texture.dispose(); return; }
      texture.colorSpace = THREE.SRGBColorSpace; texture.anisotropy = 4;
      this.finishSwap();
      const previous = this.photo;
      this.previousPhoto = previous; this.photo = texture;
      this.u.uOldAspect.value = this.u.uAspect.value;
      this.u.uAspect.value = texture.image.width / texture.image.height;
      this.u.uPhoto.value = texture;
      if (this.reduced) { this.finishSwap(); this.u.uReveal.value = 1; return; }
      if (previous) {
        this.u.uOldPhoto.value = previous; this.u.uSwap.value = 0;
        gsap.to(this.u.uSwap,{value:1,duration:.38,ease:'sine.inOut',onComplete:()=>this.finishSwap()});
      } else gsap.to(this.u.uReveal,{value:1,duration:1.05,ease:'sine.inOut'});
    },undefined,()=>{ if (ticket === this.request) this.url = ''; });
  }

  // Top-left origin, relative to the WebGL canvas, just like point().
  hitTest(x,y) {
    if (this.dead || this.id == null || !this.drawn || !this.group.visible || this.motion.slide <= 0 ||
        !Number.isFinite(x) || !Number.isFinite(y) || x < 0 || x > 1 || y < 0 || y > 1) return false;
    this.ray.setFromCamera(this.ndc.set(x*2-1,1-y*2),this.camera);
    this.hits.length = 0; this.ray.intersectObjects(this.hitSurfaces,false,this.hits);
    return this.hits.length > 0;
  }

  point(x,y,dx = 0) {
    if (this.dead) return false;
    this.setReduced(this.forcedReduced || Boolean(this.pref?.matches));
    const hit = this.hitTest(x,y);
    if (this.reduced || !hit) { this.aim.set(0,0); return hit; }
    const local = this.group.worldToLocal(this.hits[0].point);
    this.aim.set(THREE.MathUtils.clamp(local.x*2,-1,1)*.23,THREE.MathUtils.clamp(local.y*1.6,-1,1)*.16);
    this.shake = Math.min(1,this.shake + Math.min(80,Math.abs(dx) || 0)*.012);
    return true;
  }

  draw(renderer,time,aspect) {
    if (this.dead) return;
    // The media-query change event can arrive after the next pointer or frame.
    this.setReduced(this.forcedReduced || Boolean(this.pref?.matches));
    if (!this.group.visible || !(aspect > 0)) return;
    const dt = this.lastTime == null ? 0 : THREE.MathUtils.clamp(time-this.lastTime,0,.12);
    this.lastTime = time;
    this.camera.left = -aspect; this.camera.right = aspect; this.camera.updateProjectionMatrix();
    const scale = Math.min(.42,aspect*.40), slide = this.motion.slide;
    if (!this.reduced) {
      this.tilt.lerp(this.aim,1-Math.exp(-dt*13));
      this.shake *= Math.exp(-dt*3.4);
      if (this.u.uReveal.value < 1) this.u.uTime.value += dt*(1+this.shake);
      this.u.uShake.value = this.shake;
    }
    this.group.scale.setScalar(scale);
    this.group.position.set(aspect-scale*.68+(1-slide)*scale*1.5,-1+scale*.83-(1-slide)*scale,0);
    this.group.rotation.set(.035-this.tilt.y,this.tilt.x,-.07+(1-slide)*.15);
    this.camera.updateMatrixWorld(); this.group.updateWorldMatrix(true,true);
    this.drawn = true;
    renderer.clearDepth(); renderer.render(this.scene,this.camera);
  }

  dispose() {
    if (this.dead) return;
    this.dead = true; this.request++;
    this.pref?.removeEventListener('change',this.preferenceChanged);
    gsap.killTweensOf(this.motion); this.releasePhoto();
    const geometry = new Set(), material = new Set();
    this.group.traverse(n => {
      if (n.geometry) geometry.add(n.geometry);
      if (n.material) for (const m of [n.material].flat()) material.add(m);
    });
    geometry.forEach(g=>g.dispose()); material.forEach(m=>m.dispose());
    this.frame.dispose(); this.captionMap.dispose(); this.empty.dispose();
    this.scene.clear();
  }
}
