import * as THREE from 'three';

const tau = Math.PI * 2;
const deskHeight = -.558;

function printTexture(width, height, draw) {
  const stock = document.createElement('canvas');
  stock.width = width;
  stock.height = height;
  draw(stock.getContext('2d'), width, height);
  const texture = new THREE.CanvasTexture(stock);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.addEventListener('dispose', () => { stock.width = stock.height = 0; });
  return texture;
}

function chartPrint() {
  return printTexture(768, 512, (ink, w, h) => {
    ink.fillStyle = '#e1d9b9';
    ink.fillRect(0, 0, w, h);
    ink.strokeStyle = '#718c8185';
    ink.lineWidth = 1.5;
    for (let x = 28; x < w; x += 35) {
      ink.beginPath(); ink.moveTo(x, 12); ink.lineTo(x, h - 12); ink.stroke();
    }
    for (let y = 14; y < h; y += 35) {
      ink.beginPath(); ink.moveTo(10, y); ink.lineTo(w - 12, y); ink.stroke();
    }
    ink.save(); ink.translate(w * .52, h * .45); ink.rotate(-.25);
    for (let contour = 8; contour >= 0; contour--) {
      ink.beginPath();
      for (let point = 0; point <= 160; point++) {
        const a = point / 160 * tau;
        const coast = 1 + .16 * Math.sin(a * 3 + .4) + .075 * Math.sin(7 * a) + .043 * Math.cos(12 * a);
        const x = Math.cos(a) * (114 * coast + contour * 9), y = Math.sin(a) * (64 * coast + contour * 7);
        if (point) ink.lineTo(x, y); else ink.moveTo(x, y);
      }
      ink.closePath();
      if (!contour) { ink.fillStyle = '#9aa882'; ink.fill(); }
      ink.strokeStyle = contour ? '#517e788c' : '#526a56';ink.stroke();
    }
    ink.restore();
    ink.strokeStyle = '#6c7e6c'; ink.lineWidth = 2.3;
    ink.strokeRect(12, 12, w - 24, h - 24); ink.strokeRect(18, 18, w - 36, h - 36);
    ink.fillStyle = '#455d57'; ink.font = 'bold 22px Georgia'; ink.fillText('SOUNDINGS', 38, h - 35);
    for (let i = 0; i < 5; i++) ink.fillRect(w - 166 + i * 23, h - 45, 12, 3);
    const fold = ink.createLinearGradient(w * .48, 0, w * .52, 0);
    fold.addColorStop(0, '#75644700');fold.addColorStop(.48, '#75644732');
    fold.addColorStop(.52, '#fff8da60');fold.addColorStop(1, '#fff8da00');
    ink.fillStyle = fold; ink.fillRect(0, 0, w, h);
  });
}

function compassDial() {
  return printTexture(512, 512, (g, w, h) => {
    g.fillStyle = '#f3e5ba';g.fillRect(0, 0, w, h);g.translate(w / 2, h / 2);
    for (let n = 0; n < 72; n++) {
      g.save();g.rotate(n / 72 * tau);g.fillStyle = n % 6 ? '#6d7161' : '#425d58';
      g.fillRect(-1.7, -222, n % 6 ? 2 : 3.4, n % 6 ? 11 : 25);g.restore();
    }
    g.strokeStyle = '#64847a';g.lineWidth = 2;
    for (const radius of [152, 196, 228]) { g.beginPath();g.arc(0, 0, radius, 0, tau);g.stroke(); }
    for (let i = 0; i < 8; i++) {
      g.save();g.rotate(i * tau / 8);g.beginPath();g.moveTo(-9, 0);g.lineTo(0, i % 2 ? -75 : -120);g.lineTo(9, 0);
      g.fillStyle = i ? '#6f847b' : '#a34537';g.fill();g.restore();
    }
    g.font = 'bold 36px Georgia';g.textAlign = 'center';g.textBaseline = 'middle';
    for (const [i, label] of ['N','E','S','W'].entries()) {
      const a = i * tau / 4;g.fillStyle = i ? '#48655b' : '#973f34';g.fillText(label, 171 * Math.sin(a), -171 * Math.cos(a));
    }
  });
}

function pocketCompass(pack) {
  const holder = new THREE.Group();
  holder.name = '浅青瓷测潮罗盘';
  const brass = pack.get('brass', { color: '#d5bd90', roughness: .45 });
  const enamel = pack.get('glaze', { color: '#3c7771', roughness:.48 });
  function place(geo, mat, y, parent = holder) {
    const part = new THREE.Mesh(geo, mat);
    part.position.y = y;part.castShadow = true;part.receiveShadow = true;parent.add(part);
    return part;
  }
  const shell = [[.01,0],[.55,0],[.62,.04],[.65,.09],[.635,.19],[.61,.23],[.55,.23],[.545,.12]];
  place(new THREE.LatheGeometry(shell.map(([x,y])=>new THREE.Vector2(x,y)),56),brass,0);
  const stock=compassDial(), inset=pack.get('glaze',{roughness:.64,clearcoat:.17,bumpScale:.0015}).clone();
  inset.map=stock;
  pack.loadCoastalAlbedo('soundings-dial',false,map=>{
    // The engraved cross meets at (320,314) on the 640 px print. Seat its
    // circular ceramic edge under the brass bezel, with the coral index at -Z.
    map.repeat.set(.925,.925);
    map.offset.set(.5-.925/2,1-314/640-.925/2);
    inset.map=map;inset.needsUpdate=true;stock.dispose();
  });
  // CircleGeometry puts the spindle at UV (.5,.5); local +Y / twelve o'clock
  // rotates to -Z in both the ceramic face and the north half of the needle.
  const dial=place(new THREE.CircleGeometry(.55,64).rotateX(-Math.PI/2),inset,.17);
  dial.name='测潮刻度瓷盘';
  place(new THREE.TorusGeometry(.554,.015,8,64).rotateX(-Math.PI/2),enamel,.178);
  const needle = new THREE.Shape();needle.moveTo(-.049,0);needle.lineTo(0,.473);needle.lineTo(.049,0);needle.closePath();
  const pointer = new THREE.ExtrudeGeometry(needle,{depth:.008,bevelEnabled:true,bevelSize:.005,bevelThickness:.004,bevelSegments:1});
  pointer.rotateX(-Math.PI/2);
  place(new THREE.CylinderGeometry(.042,.052,.035,16),brass,.184);
  const spindle = new THREE.Group();spindle.name='测潮指针';spindle.position.y=.198;holder.add(spindle);
  place(pointer,pack.get('glaze',{color:'#cf654c'}),0,spindle);
  place(pointer.clone().rotateY(Math.PI),enamel,0,spindle);
  place(new THREE.SphereGeometry(.054,16,8).scale(1,.53,1),brass,.222);
  place(new THREE.TorusGeometry(.574,.014,7,56).rotateX(-Math.PI/2),brass,.236);
  const bail=place(new THREE.TorusGeometry(.15,.025,7,28).rotateX(-Math.PI/2),brass,.10);bail.position.z=-.72;
  return { holder, spindle };
}

export function makeWorktable(pack) {
  const root = new THREE.Group();
  root.name = '海岸测绘桌';
  const day = { value: 0 };
  const wood = pack.get('wood',{color:'#b8beb7',roughness:.93,bumpScale:.0028}).clone();
  wood.onBeforeCompile = shader => {
    shader.uniforms.uWindowPhase = day;
    shader.vertexShader = 'varying vec2 vDesk;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vDesk = position.xy;');
    shader.fragmentShader = 'varying vec2 vDesk; uniform float uWindowPhase;\n'+shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      vec2 pane = vDesk + vec2(uWindowPhase * 1.7, 0.);
      float light = smoothstep(-8., 8., pane.y-pane.x*.36);
      float mullion = exp(-pow((pane.x + pane.y * .42 + 4.) / .65, 2.));
      vec3 dayWood=mix(vec3(.76,.83,.88),vec3(1.13,1.06,.97),light);
      vec3 nightWood=mix(vec3(.42,.54,.69),vec3(.74,.87,1.04),light);
      diffuseColor.rgb*=mix(dayWood,nightWood,smoothstep(2.05,2.95,uWindowPhase))-.046*mullion;`);
  };
  const plane = new THREE.PlaneGeometry(110,110);
  const uv = plane.getAttribute('uv');
  for (let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*7,uv.getY(i)*12);
  const desk = new THREE.Mesh(plane,wood);desk.rotation.x=-Math.PI/2;desk.position.y=deskHeight;desk.receiveShadow=true;root.add(desk);
  const baseShadow=pack.contactShadow(16.28,12.18,.55,'box');baseShadow.position.y=deskHeight+.006;root.add(baseShadow);
  const paper = pack.get('paper',{color:'#fff8e5',side:THREE.DoubleSide}).clone();paper.map=chartPrint();
  const folio=new THREE.Group();folio.position.set(-6.0,deskHeight+.025,-7.3);folio.rotation.y=-.32;
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(6.75,4.45).rotateX(-Math.PI/2),paper);
  sheet.castShadow=true;sheet.receiveShadow=true;folio.add(sheet);
  const curlShadow=pack.contactShadow(6.94,4.7,.22,'box');curlShadow.position.y=-.016;folio.add(curlShadow);
  const {holder: compass,spindle}=pocketCompass(pack);compass.position.set(-1.62,.015,.20);compass.rotation.y=.22;compass.scale.setScalar(1.21);folio.add(compass);
  const shade=pack.contactShadow(1.77,1.74,.43);shade.position.set(-1.62,.008,.20);folio.add(shade);
  root.add(folio);
  return {
    group:root,
    update(time, phase) {
      day.value=phase;
      spindle.rotation.y=.11*Math.sin(.095*time+phase*tau/4)+.028*Math.sin(.16*time+.31);
    }
  };
}
