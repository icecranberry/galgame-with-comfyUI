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
  const brass = pack.get('brass', { color: '#c89e5e', roughness: .48 });
  const enamel = pack.get('glaze', { color: '#325d5b' });
  function place(geo, mat, y) {
    const part = new THREE.Mesh(geo, mat);
    part.position.y = y;part.castShadow = true;part.receiveShadow = true;holder.add(part);
    return part;
  }
  const shell = [[.01,0],[.55,0],[.62,.04],[.65,.09],[.635,.19],[.61,.23],[.55,.23],[.545,.12]];
  place(new THREE.LatheGeometry(shell.map(([x,y])=>new THREE.Vector2(x,y)),56),brass,0);
  const inset = new THREE.MeshStandardMaterial({ map:compassDial(),roughness:.75 });
  place(new THREE.CircleGeometry(.555,56).rotateX(-Math.PI/2),inset,.17);
  const needle = new THREE.Shape();needle.moveTo(-.046,0);needle.lineTo(0,.42);needle.lineTo(.046,0);needle.closePath();
  const pointer = new THREE.ExtrudeGeometry(needle,{depth:.008,bevelEnabled:true,bevelSize:.005,bevelThickness:.004,bevelSegments:1});
  pointer.rotateX(-Math.PI/2);pointer.rotateY(.31);
  place(pointer,pack.get('glaze',{color:'#a83c31'}),.19);
  place(pointer.clone().rotateY(Math.PI),enamel,.19);
  place(new THREE.SphereGeometry(.047,12,8),brass,.211);
  place(new THREE.TorusGeometry(.574,.014,7,56).rotateX(-Math.PI/2),brass,.236);
  const bail=place(new THREE.TorusGeometry(.15,.025,7,28).rotateX(-Math.PI/2),brass,.10);bail.position.z=-.72;
  return holder;
}

export function makeWorktable(pack) {
  const root = new THREE.Group();
  root.name = '海岸测绘桌';
  const day = { value: 0 };
  const wood = pack.get('wood',{color:'#c4aa86',roughness:.96,bumpScale:.005}).clone();
  wood.onBeforeCompile = shader => {
    shader.uniforms.uWindowPhase = day;
    shader.vertexShader = 'varying vec2 vDesk;\n'+shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vDesk = position.xy;');
    shader.fragmentShader = 'varying vec2 vDesk; uniform float uWindowPhase;\n'+shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      vec2 pane = vDesk + vec2(uWindowPhase * 1.7, 0.);
      float light = smoothstep(-7., 7., pane.x * .43 + pane.y);
      float mullion = exp(-pow((pane.x + pane.y * .42 + 4.) / .65, 2.));
      diffuseColor.rgb *= (vec3(.88,.91,.94) + vec3(.15,.095,.035)*light - vec3(.052)*mullion);
      diffuseColor.rgb *= mix(vec3(1.),vec3(.63,.75,.91),smoothstep(2.05,2.95,uWindowPhase));`);
  };
  const plane = new THREE.PlaneGeometry(110,110);
  const uv = plane.getAttribute('uv');
  for (let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*7,uv.getY(i)*12);
  const desk = new THREE.Mesh(plane,wood);desk.rotation.x=-Math.PI/2;desk.position.y=deskHeight;desk.receiveShadow=true;root.add(desk);
  const baseShadow=pack.contactShadow(16.55,12.48,.40,'box');baseShadow.position.y=deskHeight+.009;root.add(baseShadow);
  const paper = pack.get('paper',{color:'#fff8e5',side:THREE.DoubleSide}).clone();paper.map=chartPrint();
  const folio=new THREE.Group();folio.position.set(-6.0,deskHeight+.025,-7.3);folio.rotation.y=-.32;
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(6.75,4.45).rotateX(-Math.PI/2),paper);
  sheet.castShadow=true;sheet.receiveShadow=true;folio.add(sheet);
  const curlShadow=pack.contactShadow(6.94,4.7,.22,'box');curlShadow.position.y=-.016;folio.add(curlShadow);
  const compass=pocketCompass(pack);compass.position.set(-2.17,.015,.52);compass.rotation.y=.22;folio.add(compass);
  const shade=pack.contactShadow(1.52,1.49,.32);shade.position.set(-2.17,.01,.52);folio.add(shade);
  root.add(folio);
  return { group:root, day };
}
