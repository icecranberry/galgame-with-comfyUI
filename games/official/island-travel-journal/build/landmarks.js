import * as THREE from 'three'

const TAU = Math.PI * 2
const C = {
  cream: '#fbf6ec',
  teal: '#367d80',
  red: '#c74d39',
  amber: '#f2994a',
  charcoal: '#2b2623',
  timber: '#a37b56',
  light: '#d8b488',
  dark: '#6e523f',
  rope: '#ddcca5',
  iron: '#37494b',
  gold: '#e1b573',
  slate: '#586a68',
  stone: '#85918a'
}
const vector = p => new THREE.Vector3(...p)

function extrude(shape, depth, bevel = 0.008) {
  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelSize: bevel,
    bevelThickness: bevel,
    bevelSegments: 1,
    curveSegments: 12
  })
}

function ring(kit, parent, finish, color, at, radius, tube, vertical = false) {
  const segments = radius < 0.08 ? 14 : radius < 0.18 ? 20 : 28
  const g = new THREE.TorusGeometry(radius, tube, tube < 0.016 ? 5 : 6, segments)
  if (!vertical) g.rotateX(-Math.PI / 2)
  kit.part(parent, finish, color, g, at)
}

function revolved(kit, parent, finish, color, profile, at = [0, 0, 0], sides = 24) {
  const points = profile.map(([r, h]) => new THREE.Vector2(r, h))
  kit.part(parent, finish, color, new THREE.LatheGeometry(points, sides), at)
}

function paperLantern(kit, parent, x, y, z, radius, tint = '#ffe2a0', moving = false) {
  const at = [x, y, z]
  const shade = kit.shape('folded-lantern', () => {
    const profile = []
    for (let i = 0; i <= 12; i++) {
      const h = (i - 6) / 6
      const width = (0.5 + 0.5 * Math.sqrt(1 - h * h)) * (i % 2 ? 1 : 0.935)
      profile.push(new THREE.Vector2(width, h * 1.12))
    }
    return new THREE.LatheGeometry(profile, 14)
  })
  kit.part(parent, 'lantern', tint, shade, at, null, [radius, radius, radius])
  for (const h of [-1, 1])
    kit.cylinder(
      parent,
      'wood',
      C.dark,
      [x, y + h * radius * 1.04, z],
      radius * 0.48,
      radius * 0.48,
      radius * 0.21,
      12
    )
  kit.lamp(parent, at, radius * 3.4, tint, false, moving)
}

function signpost(kit, parent, text, x, ground, z, width = 0.9, yaw = 0) {
  const post = kit.group(parent, text + ' · 木桩', [x, ground, z], yaw)
  for (const side of [-1, 1])
    kit.box(post, 'wood', C.timber, [side * width * 0.33, 0.16, 0], [0.045, 0.38, 0.055], 0.008)
  kit.plaque(post, text, [0, 0.28, 0.027], width, 0.205, 0.128)
}

function parasol(kit, pole) {
  kit.rod(pole, 'wood', C.timber, [0, 0, 0], [0, 1.11, 0], .031, .026)
  kit.cylinder(pole,'brass',C.gold,[0,.86,0],.048,.047,.066,12)
  const crown = kit.batch(kit.group(pole, '海伞 · 伞冠挂点', [0,1.115,0]))
  const parent = kit.group(crown, '伞面与撑骨', [0,-1.115,0])
  kit.motions.push(t => {
    crown.rotation.z=.023*Math.sin(.68*t)+.006*Math.sin(1.07*t+.5)
    crown.rotation.x=.013*Math.sin(.61*t+.4)
  })
  const ribs = 10,
    radius = .59
  for (let n = 0; n < ribs; n++) {
    const pos = [],
      uv = [],
      index = []
    for (let j = 0; j <= 4; j++) {
      const r = [0.003, 0.34, 0.71, 0.94, 1][j]
      for (let i = 0; i <= 4; i++) {
        const f = i / 4,
          a = (TAU * (n + f)) / ribs,
          scallop = Math.sin(f * Math.PI)
        const edge = j === 4 ? 0.035 * scallop : 0
        const h = 1.13 - .235 * Math.pow(r, 1.36) + .027*r*scallop - edge
        pos.push(Math.cos(a) * radius * r, h, Math.sin(a) * radius * r)
        uv.push(f, r)
        if (i && j) {
          const a0 = j * 5 + i,
            b = a0 - 5
          index.push(b - 1, b, a0 - 1, b, a0, a0 - 1)
        }
      }
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
    g.setIndex(index)
    g.computeVertexNormals()
    kit.part(parent, 'cloth', n % 2 ? '#f4f4e8' : '#d8684f', g)
    const a = (TAU * n) / ribs
    const dx=Math.cos(a)*radius, dz=Math.sin(a)*radius
    kit.rod(parent,'wood',C.light,[0,1.115,0],[dx,.895,dz],.010)
    kit.rod(parent,'metal',C.iron,[0,.86,0],[dx*.53,1.012,dz*.53],.0065)
  }
  kit.oval(parent, 'brass', C.gold, [0,1.14,0], [.04,.031,.04])
}

function foldingChair(kit, parent, x, z, yaw, tint) {
  const chair = kit.group(parent, '折叠帆布椅', [x, 0.345, z], yaw)
  for (const side of [-0.125, 0.125]) {
    kit.rod(chair, 'wood', C.timber, [side, 0.02, 0.15], [side, 0.3, -0.12], 0.018)
    kit.rod(chair, 'wood', C.light, [side, 0.02, -0.13], [side, 0.22, 0.12], 0.017)
    kit.rod(chair, 'wood', C.timber, [side, 0.16, -0.058], [side, 0.41, -0.17], 0.018)
    kit.oval(chair, 'brass', C.gold, [side, 0.15, -0.003], [0.021, 0.022, 0.022])
  }
  // A continuous sling sags between the side rails. The piping follows the
  // same cloth profile around the seat and up the back.
  const sling=new THREE.PlaneGeometry(.246,1,6,6)
  const {position,uv}=sling.attributes
  const contour=[[.209,.142],[.196,.074],[.181,.008],[.190,-.068],[.254,-.102],[.329,-.136],[.406,-.169]]
  for(let i=0;i<position.count;i++){
    const x=position.getX(i),[y,z]=contour[Math.round(uv.getY(i)*6)]
    position.setXYZ(i,x,y-.016*(1-(x/.123)**2),z)
  }
  sling.computeVertexNormals()
  kit.part(chair,'cloth',tint,sling)
  for(const side of [-1,1]){
    kit.cord(chair,'cloth',C.cream,contour.map(([y,z])=>[side*.115,y+.001,z]),.005,12)
  }
  kit.rod(chair,'wood',C.light,[-.129,.403,-.169],[.129,.403,-.169],.014)
}

function buildPier(kit, parent, name, groundAt) {
  const planks = ['#c5ac88', '#d5ba94', '#bfaa8c', '#deccb0', '#c6b89e']
  kit.contact(parent, 0, 0.34, 1.01, 0.63, 0.40, true)
  for (const x of [-0.53, 0.53]) kit.box(parent, 'wood', C.dark, [x, 0.232, 0.015], [0.117, 0.145, 1.73], 0.018)
  for (let row = 0; row < 13; row++) {
    const z = -0.79 + row * 0.133,
      head = row >= 7,
      w = head ? 1.85 : 1.28
    kit.box(
      parent,
      'wood',
      planks[(row * 3) % 5],
      [0.009 * Math.sin(row * 7), 0.303 + 0.006 * Math.sin(row * 3), z],
      [w, 0.083, 0.121],
      0.013,
      [0, 0.006 * Math.cos(row), 0]
    )
    if (row % 3 === 0) {
      const y = 0.348 + 0.006 * Math.sin(row * 3)
      kit.cord(
        parent,
        'wood',
        '#a48a68',
        [
          [-0.43, y, z + 0.017],
          [-0.28, y, z + 0.025],
          [-0.16, y, z + 0.018]
        ],
        0.004,
        6
      )
    }
    for (const x of [-1, 1])
      kit.cylinder(parent, 'metal', '#665a48', [x * (w / 2 - 0.065), 0.351, z], 0.013, 0.013, 0.008, 7)
  }
  for (const side of [-1, 1]) {
    const posts =
      side < 0
        ? [
            [-0.56, -0.77],
            [-0.56, -0.08],
            [-0.84, 0.24],
            [-0.84, 0.76]
          ]
        : [
            [0.56, -0.72],
            [0.57, -0.04],
            [0.85, 0.24],
            [0.85, 0.76]
          ]
    posts.forEach(([x, z], i) => {
      const ground=groundAt(x,z), foot=ground-.044, head=.63
      kit.contact(parent,x,z,.215,.174,.65)
      kit.contact(parent,x,z,.103,.095,.93)
      kit.cylinder(parent,'wood',i%2?C.timber:C.dark,[x,(foot+head)*.5,z],.05,.068,head-foot,10)
      kit.cylinder(parent,'wood','#84765e',[x,ground+.012,z],.066,.079,.062,10)
      kit.cylinder(parent, 'wood', C.light, [x, 0.639, z], 0.059, 0.061, 0.032, 10)
      ring(kit, parent, 'cloth', C.rope, [x, 0.554, z], 0.054, 0.014)
      if (i) {
        const [bx, bz] = posts[i - 1]
        kit.cord(
          parent,
          'cloth',
          C.rope,
          [
            [bx, 0.55, bz],
            [(x + bx) / 2, 0.46, (z + bz) / 2],
            [x, 0.55, z]
          ],
          0.017
        )
      }
    })
  }
  kit.box(parent, 'wood', '#876b50', [0, 0.239, 0.791], [1.80, 0.109, 0.11], 0.012)
  for (const x of [-0.53, 0.53]) {
    kit.box(parent, 'wood', '#d7bd96', [x, 0.244, 0.851], [0.092, 0.061, 0.018], 0.006)
  }
  const cleat = kit.group(parent, '双角系缆栓', [0.72, 0.353, 0.60], -0.18)
  kit.box(cleat, 'brass', C.gold, [0, 0.011, 0], [0.18, 0.022, 0.071], 0.008)
  kit.rod(cleat, 'brass', C.gold, [-0.044, 0.014, 0], [-0.055, 0.065, 0], 0.021, 0.018)
  kit.rod(cleat, 'brass', C.gold, [0.044, 0.014, 0], [0.055, 0.065, 0], 0.021, 0.018)
  kit.rod(cleat, 'brass', C.gold, [-0.112, 0.072, 0], [0.112, 0.072, 0], 0.021)
  const shade = kit.group(parent, '珊瑚条纹海伞', [-.48, .352, .22], .22)
  shade.rotation.z=-.066
  parasol(kit, shade)
  foldingChair(kit, parent, -0.49, 0.62, 0.32, '#d6ac71')
  foldingChair(kit, parent, 0.31, 0.43, -0.48, '#7caca9')
  // Four vermilion canvas bands wound around a bleached cork life ring.
  const ringAt = [0.4, 0.255, 0.871]
  ring(kit, parent, 'cloth', C.cream, ringAt, 0.135, 0.032, true)
  for (let i = 0; i < 4; i++) {
    const g = new THREE.TorusGeometry(0.135, 0.033, 6, 5, 0.43)
    g.rotateZ((i * Math.PI) / 2 + 0.23)
    kit.part(parent, 'cloth', C.red, g, ringAt)
  }
  for (const [x, z] of [
    [-0.82, 0.76],
    [0.56, -0.72]
  ]) {
    kit.cylinder(parent, 'metal', C.iron, [x, 0.674, z], 0.077, 0.048, 0.045, 8)
    kit.oval(parent, 'lens', '#ffe4b0', [x, 0.724, z], [0.061, 0.067, 0.061])
    kit.lamp(parent, [x, 0.733, z], 0.24)
  }
  const facing = Math.cos(parent.rotation.y) + 0.25 * Math.sin(parent.rotation.y) < 0 ? Math.PI : 0
  kit.box(parent,'wood',C.light,[.40,.307,-.52],[.78,.077,.17],.014)
  signpost(kit,parent,name,.43,.346,-.52,.99,facing+.15)
}

function springOutline(scale) {
  const shape = new THREE.Shape()
  const pts = []
  for (let i = 0; i < 15; i++) {
    const a = (TAU * i) / 15
    pts.push(
      new THREE.Vector2(
        Math.cos(a) * 0.77 * (1 + 0.075 * Math.sin(3 * a + 0.5)) * scale,
        -Math.sin(a) * 0.52 * (1 + 0.1 * Math.cos(4 * a)) * scale
      )
    )
  }
  const start = pts[0].clone().lerp(pts[14], 0.5)
  shape.moveTo(start.x, start.y)
  pts.forEach((v, i) => {
    const mid = v.clone().lerp(pts[(i + 1) % pts.length], 0.5)
    shape.quadraticCurveTo(v.x, v.y, mid.x, mid.y)
  })
  return shape
}

function steam(kit, parent, griddle = false) {
  const pos = [],
    uv = [],
    seed = [],
    idx = []
  const count = griddle ? 3 : 11
  for (let i = 0; i < count; i++) {
    const a = i * 2.39996,
      spread = (0.12 + 0.3 * ((i * 0.73) % 1)) * (griddle ? .45 : 1)
    for (const [u, v] of [
      [0, 0],
      [1, 0],
      [1, 1],
      [0, 1]
    ]) {
      pos.push(Math.cos(a) * spread, 0, Math.sin(a) * spread * 0.72)
      uv.push(u, v)
      seed.push((i+.18) / count, (i * 0.618) % 1)
    }
    const n = i * 4
    idx.push(n, n + 1, n + 2, n, n + 2, n + 3)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setAttribute('aSeed', new THREE.Float32BufferAttribute(seed, 2))
  g.setIndex(idx)
  const material = new THREE.ShaderMaterial({
    uniforms: { uTime: kit.clock, uDusk: kit.dusk, uGriddle: {value: griddle ? 1 : 0} },
    transparent: true,
    depthWrite: false,
    vertexShader: `
      uniform float uTime,uGriddle; attribute vec2 aSeed;
      varying vec2 vUv; varying float vLife, vSeed;
      void main(){
        float life=fract(uTime*(.19+aSeed.y*.055)+aSeed.x);
        vLife=life; vSeed=aSeed.y*6.283; vUv=uv*2.-1.;
        vec3 p=position;
        float reach=mix(1.,.39,uGriddle);
        p.y+=reach*life*(.70+.28*aSeed.y);
        p.x+=reach*life*(.13+.16*sin(life*4.+vSeed)); p.z+=reach*.08*life*cos(vSeed+life*3.);
        vec4 mv=modelViewMatrix*vec4(p,1.);
        mv.xy+=vUv*(.068+.20*life)*mix(vec2(.92,1.28),vec2(.25,.68),uGriddle);
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader: `
      uniform float uDusk,uGriddle;
      varying vec2 vUv; varying float vLife,vSeed;
      void main(){
        vec2 p=vUv; p.x+=.18*sin(p.y*4.+vSeed+3.*vLife);
        float mist=pow(max(0.,1.-dot(p,p)),2.);
        float fade=smoothstep(0.,.14,vLife)*(1.-smoothstep(.40,1.,vLife));
        vec3 mistColor=mix(vec3(1.,.97,.88),vec3(.41,.53,.57),uDusk);
        gl_FragColor=vec4(mix(mistColor,vec3(1.,.82,.64),uGriddle),(.48-.17*uDusk)*mix(1.,.62,uGriddle)*mist*fade);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  const cloud = new THREE.Mesh(g, material)
  cloud.name = griddle ? '铁板 · 暖热气' : '汤烟 · 上升的水汽'
  if (griddle) cloud.position.set(.24,.707,.52)
  else cloud.position.y = .216
  cloud.frustumCulled = false
  cloud.renderOrder = 3
  parent.add(cloud)
}

function buildBath(kit, parent, name) {
  kit.contact(parent, 0, 0, 1.02, 0.77, 0.60)
  const lip = springOutline(1.08)
  lip.holes.push(springOutline(0.945))
  const basin = extrude(lip, 0.19, 0.022).rotateX(-Math.PI / 2)
  kit.part(parent, 'stone', '#64716a', basin, [0, -0.045, 0])
  kit.part(parent, 'glaze', '#377f7e', new THREE.ShapeGeometry(springOutline(1)).rotateX(-Math.PI / 2), [0, 0.09, 0])
  const water = new THREE.ShapeGeometry(springOutline(0.979), 20).rotateX(-Math.PI / 2)
  kit.part(parent, 'spring', '#71cbb8', water, [0, 0.179, 0])
  const basalt = ['#697674', '#84928b', '#78867d', '#596965', '#91a094']
  const rock = new THREE.IcosahedronGeometry(1, 1),
    verts = rock.attributes.position
  const radial = rock.attributes.normal.clone()
  for (let i = 0; i < verts.count; i++) {
    const x = verts.getX(i),
      y = verts.getY(i),
      z = verts.getZ(i)
    const width = 1 + 0.08 * Math.sin(5 * x + 3 * y) * Math.cos(4 * z)
    verts.setXYZ(i, x * width, THREE.MathUtils.clamp(y, -0.74, 0.79) + x * 0.09, z * width)
  }
  rock.computeVertexNormals()
  const normal = new THREE.Vector3(),
    softened = new THREE.Vector3()
  for (let i = 0; i < verts.count; i++) {
    normal.fromBufferAttribute(rock.attributes.normal, i)
    normal.lerp(softened.fromBufferAttribute(radial, i), 0.48).normalize()
    rock.attributes.normal.setXYZ(i, normal.x, normal.y, normal.z)
  }
  for (let i = 0; i < 18; i++) {
    const a = (TAU * i) / 18,
      rand = 0.5 + 0.5 * Math.sin(i * 46.7),
      x = 0.79 * Math.cos(a) * (1 + 0.07 * Math.sin(3 * a + 0.5))
    const z = 0.536 * Math.sin(a) * (1 + 0.08 * Math.cos(4 * a))
    kit.part(
      parent,
      'stone',
      basalt[i % 5],
      rock,
      [x, 0.171 + rand * 0.037, z],
      [0.18 * Math.cos(i), -a - Math.PI / 2, 0.19 * Math.sin(i)],
      [0.155 + rand * 0.043, 0.106 + rand * 0.056, 0.113 + rand * 0.027]
    )
    if (i % 4 === 1)
      kit.part(
        parent,
        'paint',
        '#92a275',
        rock,
        [x * 1.04, 0.263 + rand * 0.04, z * 1.04],
        [0.1, -a, 0],
        [0.09, 0.027, 0.075]
      )
  }
  const fence = []
  for (let i = 0; i < 12; i++) {
    const a = Math.PI * (1.03 + (i * 0.9) / 11),
      x = Math.cos(a) * 0.99,
      z = Math.sin(a) * 0.72
    const h = 0.48 + 0.08 * Math.sin(i * 2.6)
    kit.cylinder(parent, 'wood', i % 3 ? C.timber : C.light, [x, h / 2 - 0.03, z], 0.055, 0.067, h + 0.06, 10)
    kit.cylinder(parent, 'wood', '#d9b48a', [x, h - 0.026, z], 0.051, 0.051, 0.009, 10)
    fence.push([x, 0.32, z])
  }
  for (const h of [0.14, 0.34])
    kit.cord(
      parent,
      'wood',
      C.dark,
      fence.map(([x, , z]) => [x, h, z]),
      0.035,
      26
    )
  // Bamboo rocker pivots around its axle. The dark inset follows the open lip.
  const sx = 0.68,
    sz = -0.16
  for (const z of [sz - 0.1, sz + 0.1]) kit.rod(parent, 'wood', '#9a9259', [sx, 0, z], [sx, 0.46, z], 0.034, 0.031)
  kit.rod(parent, 'metal', C.iron, [sx, 0.38, sz - 0.15], [sx, 0.38, sz + 0.15], 0.024)
  const rocker = kit.batch(kit.group(parent, '鹿威 · 摇臂', [sx, 0.38, sz]))
  kit.rod(rocker, 'wood', '#b2aa6b', [-0.28, 0, 0], [0.23, 0, 0], 0.059, 0.05, 12)
  kit.cylinder(rocker, 'wood', '#514e35', [-0.282, 0, 0], 0.041, 0.041, 0.004, 12, [0, 0, Math.PI / 2])
  for (const x of [-0.13, 0.13])
    kit.cylinder(rocker, 'wood', '#858852', [x, 0, 0], 0.061, 0.061, 0.02, 12, [0, 0, Math.PI / 2])
  kit.rod(parent, 'wood', '#98a16b', [0.91, 0.02, sz], [0.91, 0.71, sz], 0.041)
  kit.rod(parent, 'wood', '#b6b178', [0.91, 0.68, sz], [0.78, 0.66, sz], 0.035)
  kit.rod(parent, 'spring', '#b9eadd', [0.78, 0.64, sz], [0.78, 0.4, sz], 0.013, 0.009)
  const rings = []
  for (let i = 0; i < 3; i++) {
    const g = new THREE.TorusGeometry(.31, .005, 4, 32, Math.PI * (1.06 + i*.17))
    g.rotateX(-Math.PI/2);g.rotateY(.55+i*.24)
    const ink = new THREE.MeshBasicMaterial({color:'#b3dbc6', transparent:true, depthWrite:false})
    const ripple = new THREE.Mesh(g, ink)
    ripple.name = '鹿威 · 水纹'; ripple.position.set(.28,.185+i*.001,-.07)
    ripple.renderOrder = 2; parent.add(ripple); rings.push(ripple)
  }
  kit.motions.push(t => {
    const u = (t % 5.4) / 5.4
    const fill = THREE.MathUtils.smoothstep(u, 0, 0.76),
      tap = THREE.MathUtils.smoothstep(u, 0.76, 0.82)
    const reset = THREE.MathUtils.smoothstep(u, 0.83, 0.99)
    rocker.rotation.z = -0.2 + 0.32 * fill - 0.62 * tap + 0.3 * reset
    const sinceTap = THREE.MathUtils.euclideanModulo(u-.80,1)*5.4
    rings.forEach((ripple,i) => {
      const life=(sinceTap-i*.18)/2.08
      ripple.visible=life>=0 && life<1
      if (ripple.visible) {
        const size=.11+.99*(1-(1-life)**1.35)
        ripple.scale.set(size,1,size*.82)
        ripple.material.opacity=.61*THREE.MathUtils.smoothstep(life,0,.09)*(1-THREE.MathUtils.smoothstep(life,.23,1))
      }
    })
  })
  for (const [x, z] of [
    [-0.85, -0.33],
    [0.88, 0.27]
  ]) {
    kit.box(parent, 'wood', C.dark, [x, 0.095, z], [0.15, 0.23, 0.145], 0.016)
    kit.box(parent, 'lens', '#ffe4a7', [x, 0.245, z], [0.135, 0.155, 0.13], 0.019)
    kit.cylinder(parent, 'wood', C.dark, [x, 0.352, z], 0.041, 0.126, 0.075, 6)
    kit.lamp(parent, [x, 0.25, z], 0.28)
  }
  kit.box(parent, 'wood', C.light, [-0.62, 0.091, 0.54], [0.34, 0.13, 0.2], 0.02)
  kit.box(parent, 'cloth', C.cream, [-0.62, 0.172, 0.55], [0.24, 0.037, 0.16], 0.018)
  kit.box(parent, 'cloth', '#6e9f9d', [-0.68, 0.191, 0.55], [0.017, 0.003, 0.153], 0)
  // Low wooden bathing bucket, its brass hoop just below the rolled rim.
  revolved(kit, parent, 'wood', C.light, [[0.071,0],[0.09,0.106],[0.081,0.11],[0.072,0.034]],
    [-0.36, 0.018, 0.67], 14)
  ring(kit, parent, 'brass', C.gold, [-0.36, 0.094, 0.67], 0.085, 0.006)
  signpost(kit, parent, name, 0.34, -0.018, 0.58, 0.84)
  steam(kit, parent)
}

// A bevelled rectangular section follows the curved kasagi, including its
// dark upper lip. The end faces retain a rectangular timber silhouette.
function sweptLintel(curve, halfDepth, halfHeight) {
  const pos = [],
    uv = [],
    index = [],
    count = 21
  const h = halfHeight,
    d = halfDepth,
    b = Math.min(0.018, h * 0.43)
  const profile = [
    [-h + b, -d],
    [-h, -d + b],
    [-h, d - b],
    [-h + b, d],
    [h - b, d],
    [h, d - b],
    [h, -d + b],
    [h - b, -d]
  ]
  const across = new THREE.Vector3()
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1),
      p = curve.getPoint(t),
      dir = curve.getTangent(t)
    across.set(-dir.y, dir.x, 0)
    profile.forEach(([y, z], j) => {
      pos.push(p.x + across.x * y, p.y + across.y * y, z)
      uv.push(t, j / 8)
      if (i) {
        const a = (i - 1) * 8 + j,
          b0 = (i - 1) * 8 + ((j + 1) % 8)
        index.push(a, a + 8, b0, b0, a + 8, b0 + 8)
      }
    })
  }
  for (let i = 1; i < 7; i++) {
    const last = (count - 1) * 8
    index.push(0, i, i + 1, last, last + i + 1, last + i)
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}

function stoneLantern(kit, parent, x, z) {
  const lamp = kit.group(parent, '透雕石灯笼', [x, 0, z])
  kit.cylinder(lamp, 'stone', '#788980', [0, 0.055, 0], 0.154, 0.19, 0.13, 8)
  revolved(
    kit,
    lamp,
    'stone',
    '#8d9b8d',
    [
      [0.116, 0.09],
      [0.126, 0.14],
      [0.088, 0.18],
      [0.074, 0.36],
      [0.124, 0.39],
      [0.15, 0.43]
    ],
    undefined,
    10
  )
  kit.box(lamp, 'stone', '#738478', [0, 0.456, 0], [0.31, 0.061, 0.31], 0.02)
  kit.oval(lamp, 'lens', '#ffc979', [0, 0.572, 0], [0.096, 0.099, 0.096])
  for (const sx of [-0.109, 0.109])
    for (const sz of [-0.109, 0.109]) kit.box(lamp, 'stone', '#86938a', [sx, 0.57, sz], [0.044, 0.19, 0.044], 0.009)
  for (const sz of [-0.123, 0.123]) {
    kit.rod(lamp, 'stone', '#89988b', [-0.098, 0.49, sz], [0, 0.555, sz], 0.014)
    kit.rod(lamp, 'stone', '#89988b', [0, 0.555, sz], [0.098, 0.49, sz], 0.014)
  }
  revolved(
    kit,
    lamp,
    'stone',
    '#697d71',
    [
      [0.14, 0.657],
      [0.21, 0.669],
      [0.22, 0.701],
      [0.142, 0.749],
      [0.064, 0.81],
      [0.045, 0.819]
    ],
    undefined,
    8
  )
  kit.oval(lamp, 'stone', '#8e9d8c', [0, 0.858, 0], [0.054, 0.068, 0.054])
  kit.lamp(lamp, [0, 0.57, 0], 0.36)
}

function buildShrine(kit, parent, name) {
  kit.contact(parent, 0, 0.10, 1.10, 0.83, 0.57, true)
  for (let i = 0; i < 5; i++) {
    kit.box(
      parent,
      'stone',
      i % 2 ? '#99a699' : '#87968a',
      [0, 0.024 + i * 0.028, 0.61 - i * 0.19],
      [1.12 + 0.024 * Math.sin(i), 0.093 + i * 0.037, 0.255],
      0.034
    )
  }
  kit.box(parent, 'stone', '#91a089', [0, 0.098, -0.24], [1.81, 0.22, 0.57], 0.06)
  for (const s of [-1, 1]) {
    kit.cylinder(parent, 'stone', '#829183', [s * 0.657, 0.166, -0.16], 0.155, 0.175, 0.215, 10)
    kit.rod(parent, 'wood', C.red, [s * 0.669, 0.18, -0.16], [s * 0.58, 1.44, -0.16], 0.109, 0.09, 18)
    kit.rod(parent, 'metal', C.charcoal, [s * 0.668, 0.19, -0.16], [s * 0.651, 0.412, -0.16], 0.115, 0.109, 16)
    kit.cylinder(parent, 'paint', '#ae4230', [s * 0.59, 1.37, -0.16], 0.128, 0.113, 0.083, 14)
  }
  kit.box(parent, 'wood', C.red, [0, 1.066, -0.16], [1.77, 0.112, 0.158], 0.015)
  for (const s of [-1, 1]) {
    kit.box(parent, 'wood', '#956448', [s * 0.73, 1.138, -0.16], [0.12, 0.042, 0.19], 0.008, [0,0,s * 0.06])
    kit.box(parent, 'wood', '#e0a276', [s * 0.619, 1.075, -0.060], [0.061, 0.04, 0.023], 0.006)
  }
  kit.box(parent, 'paint', C.red, [0, 1.25, -0.16], [0.145, 0.31, 0.13], 0.014)
  kit.box(parent, 'brass', C.gold, [0, 1.225, -0.075], [0.175, 0.231, 0.028], 0.012)
  kit.box(parent, 'paint', C.teal, [0, 1.224, -0.052], [0.13, 0.18, 0.02], 0.004)
  kit.oval(parent, 'brass', C.gold, [0, 1.23, -0.038], [0.031, 0.054, 0.009])
  for (const [y, h, d, tint, span] of [
    [1.422, 0.066, 0.113, C.red, 1.04],
    [1.507, 0.046, 0.144, C.charcoal, 1.095]
  ]) {
    const curve = new THREE.CatmullRomCurve3(
      [
        [-span, y + 0.118, 0],
        [-0.68, y + 0.032, 0],
        [0, y, 0],
        [0.68, y + 0.032, 0],
        [span, y + 0.118, 0]
      ].map(vector)
    )
    kit.part(parent, 'paint', tint, sweptLintel(curve, d, h), [0, 0, -0.16])
  }
  kit.cord(
    parent,
    'cloth',
    C.rope,
    [
      [-0.6, 1.003, -0.07],
      [-0.29, 0.938, -0.068],
      [0, 0.922, -0.06],
      [0.29, 0.938, -0.068],
      [0.6, 1.003, -0.07]
    ],
    0.023
  )
  for (const x of [-0.44, -0.16, 0.15, 0.42]) {
    const shape = new THREE.Shape()
    const pts = [
      [-0.023, 0],
      [0.035, 0],
      [0.005, -0.061],
      [0.042, -0.061],
      [-0.007, -0.147],
      [-0.011, -0.093],
      [-0.048, -0.093],
      [-0.014, -0.046],
      [-0.045, -0.046]
    ]
    pts.forEach(([px, py], i) => {
      if (i) shape.lineTo(px, py)
      else shape.moveTo(px, py)
    })
    shape.closePath()
    const fold = kit.batch(kit.group(parent, '纸垂 · 绳结', [x,.927+Math.abs(x)*.075,-.048]))
    kit.part(fold,'paper',C.cream,extrude(shape,.009,.002))
    kit.motions.push(t => {
      fold.rotation.z=x*.33+.071*Math.sin(.93*t-x*2.9)
      fold.rotation.x=.08+.068*Math.sin(.81*t-x*3.5+.4)
    })
  }
  for (const side of [-1, 1]) stoneLantern(kit, parent, side * 0.91, 0.3)
  for (let i = 0; i < 6; i++) {
    const a = (TAU * i) / 6
    kit.lamp(parent, [0.69 * Math.cos(a), 0.44 + 0.13 * (i % 3), 0.04 + 0.38 * Math.sin(a)], 0.115, '#ffca61', true)
  }
  signpost(kit, parent, name, 0.3, -0.012, 0.695, 0.85)
}

function pitchedRoof(kit, parent, at, w, d, rise, tint, ribs = true) {
  const roof = kit.group(parent, '双坡屋顶', at)
  const pitch = Math.atan2(rise, d * 0.5),
    sheet = Math.hypot(d * 0.5, rise)
  const gable = new THREE.Shape()
  gable.moveTo(-d * 0.5, 0)
  gable.lineTo(d * 0.5, 0)
  gable.lineTo(0, rise)
  gable.closePath()
  const end = extrude(gable, 0.031, 0.006)
  for (const side of [-1, 1]) {
    kit.part(roof, 'wood', C.light, end, [side * (w * 0.5 - 0.065), -0.013, 0], [0, Math.PI / 2, 0])
    kit.box(roof, 'paint', tint, [0, rise * 0.5, side * d * 0.25], [w, 0.06, sheet + 0.035], 0.021, [
      side * pitch,
      0,
      0
    ])
    kit.box(roof, 'wood', C.dark, [0, -0.017, side * d * 0.5], [w + 0.025, 0.054, 0.049], 0.012)
    if (ribs)
      for (let j = 0; j < 9; j++) {
        const x = w * (j / 8 - 0.5) * 0.94
        kit.rod(roof, 'paint', tint, [x, rise + 0.026, 0], [x, 0.031, side * d * 0.5], 0.018, 0.018, 7)
      }
  }
  kit.box(roof, 'paint', ribs ? '#475e60' : tint, [0, rise + 0.023, 0], [w + 0.065, 0.069, 0.079], 0.024)
}

function canvasAwning(kit, parent, at, w, tint) {
  const awning = kit.group(parent, '条纹帆布棚', at)
  const colors = [tint, '#f6e5bd']
  const hem = x => -0.074 - 0.022 * (1 - (2 * x / w) ** 2)
  for (let i = 0; i < 7; i++) {
    const x = w * ((i + 0.5) / 7 - 0.5),
      color = colors[i % 2]
    const sheet = new THREE.PlaneGeometry(w / 7, 1, 2, 4)
    const { position, uv } = sheet.attributes
    for (let j = 0; j < position.count; j++) {
      const px = x + position.getX(j), t = 1 - uv.getY(j)
      position.setXYZ(j, px, hem(px) * t + 0.017 * Math.sin(Math.PI * t), t * 0.288)
    }
    sheet.computeVertexNormals()
    kit.part(awning, 'cloth', color, sheet)
    const shape = new THREE.Shape()
    const half = w / 14
    shape.moveTo(-half, 0)
    shape.lineTo(half, 0)
    shape.lineTo(half, -0.038)
    shape.quadraticCurveTo(0, -0.109, -half, -0.038)
    shape.closePath()
    kit.part(awning, 'cloth', color, extrude(shape, 0.012, 0.002), [x, hem(x), 0.283])
  }
  for (const x of [-w * 0.46, w * 0.46]) kit.rod(awning, 'brass', C.gold, [x, -0.23, 0], [x, hem(x), 0.28], 0.013)
}

function shop(kit, parent, at, w, h, accent, roofTone) {
  const s = kit.group(parent, '木造町屋', at),
    d = 0.63
  kit.box(s, 'stone', '#9a9a83', [0, 0.027, 0.026], [w + 0.076, 0.12, d + 0.115], 0.032)
  kit.box(s, 'paint', '#e7c897', [0, h * 0.5 + 0.067, 0], [w, h, d], 0.028)
  kit.box(s, 'wood', C.dark, [0, 0.135, 0.015], [w + 0.02, 0.13, d + 0.02], 0.015)
  for (const x of [-w * 0.46, w * 0.46])
    for (const z of [-d * 0.46, d * 0.51])
      kit.box(s, 'wood', C.timber, [x, h * 0.52 + 0.05, z], [0.062, h + 0.055, 0.073], 0.012)
  // Show joinery on the end walls as well as on the street-facing elevation.
  for (const side of [-1, 1])
    for (const z of [-0.17, 0.014, 0.18])
      kit.box(s, 'wood', C.light, [side * w * 0.5, h * 0.53 + 0.035, z], [0.025, h * 0.88, 0.025], 0.004)
  kit.box(s, 'wood', C.dark, [0, h - 0.02, d * 0.52], [w, 0.053, 0.04], 0.008)
  kit.box(s, 'paint', accent, [-w * 0.292, 0.342, d * 0.5 + 0.01], [w * 0.27, 0.5, 0.039], 0.009)
  kit.box(s, 'lens', '#e6ce8d', [-w * 0.291, 0.428, d * 0.5 + 0.034], [w * 0.205, 0.175, 0.013], 0.006)
  for (const x of [-0.35, -0.24]) kit.box(s, 'wood', C.dark, [w * x, 0.43, d * 0.5 + 0.048], [0.018, 0.195, 0.013], 0)
  kit.box(s, 'brass', C.gold, [-w * 0.203, 0.29, d * 0.5 + 0.041], [0.016, 0.054, 0.022], 0.005)
  kit.box(s, 'wood', C.dark, [w * 0.137, 0.392, d * 0.5 + 0.024], [w * 0.49, 0.328, 0.064], 0.012)
  kit.box(s, 'lens', '#9a916d', [w * 0.137, 0.393, d * 0.5 + 0.062], [w * 0.425, 0.266, 0.011], 0.006)
  kit.box(s, 'glass', '#e0eee5', [w * 0.137, 0.393, d * 0.5 + 0.073], [w * 0.419, 0.258, 0.009], 0)
  kit.box(s, 'wood', C.timber, [w * 0.137, 0.39, d * 0.5 + 0.082], [w * 0.44, 0.02, 0.017], 0)
  kit.box(s, 'wood', C.timber, [w * 0.137, 0.39, d * 0.5 + 0.082], [0.022, 0.27, 0.017], 0)
  kit.box(s, 'wood', C.light, [w * 0.147, 0.255, 0.396], [w * 0.54, 0.044, 0.145], 0.012)
  for (let j = 0; j < 4; j++) {
    const x = w * (0.01 + j * 0.092)
    kit.cylinder(s, 'glaze', [C.red, '#eac083', C.teal, C.cream][j], [x, 0.299, 0.423], 0.024, 0.03, 0.058, 9)
  }
  kit.lamp(s, [w * 0.137, 0.399, 0.402], 0.2, '#ffd595')
  pitchedRoof(kit, s, [0, h + 0.1, 0], w + 0.15, d + 0.2, 0.2, roofTone)
  canvasAwning(kit, s, [0, 0.655, d * 0.52], w + 0.023, accent)
  paperLantern(kit, s, w * 0.46, 0.55, 0.5, 0.083, '#ffcb85')
  kit.rod(s, 'metal', C.iron, [w * 0.46, 0.652, 0.5], [w * 0.46, 0.628, 0.5], 0.012)
  return s
}

function buildShops(kit, parent, name) {
  kit.contact(parent, 0, 0.035, 1.31, 0.93, 0.64, true)
  kit.box(parent, 'stone', '#adb09a', [0, -0.015, 0.07], [2.26, 0.125, 1.48], 0.075)
  for (let i = 0; i < 9; i++)
    kit.box(
      parent,
      'stone',
      i % 3 ? '#cbbd9e' : '#d9ceb0',
      [(i - 4) * 0.233, 0.065, 0.638],
      [0.219, 0.045, 0.23],
      0.018
    )
  const left = shop(kit, parent, [-0.536, 0.055, -0.06], 0.96, 0.88, C.teal, '#647f7e')
  const right = shop(kit, parent, [0.539, 0.055, -0.144], 0.93, 0.75, '#bd6e4e', '#827059')
  kit.plaque(left, name, [0, 0.868, 0.353], 0.923, 0.176, 0.114)
  kit.plaque(right, '风铃铺', [0, 0.779, 0.393], 0.66, 0.145, 0.105, 0, '#ead7ac', '#634b3a')
  // A glass wind chime and its long paper tanzaku move below the shop eave.
  kit.rod(right, 'metal', C.iron, [0.439,0.728,0.292], [0.511,0.831,0.692], 0.010)
  kit.rod(right, 'brass', C.gold, [0.439,0.832,0.292], [0.511,0.831,0.692], 0.013)
  const chime = kit.batch(kit.group(right, '玻璃风铃', [0.511, 0.829, 0.692]))
  kit.rod(chime, 'metal', C.dark, [0, 0, 0], [0, -0.055, 0], 0.006)
  // Outside lip, inside lip and dome share the same blown shell. The clapper
  // remains opaque behind the glass, including Three's transmission prepass.
  revolved(kit, chime, 'glass', '#c1ebe2',
    [[0.062,0],[0.065,0.006],[0.061,0.038],[0.047,0.065],[0.024,0.082],[0.009,0.084],
      [0.008,0.077],[0.022,0.074],[0.045,0.057],[0.055,0.034],[0.057,0.006],[0.062,0]],
    [0, -0.135, 0], 18)
  kit.rod(chime, 'metal', C.iron, [0,-0.06,0], [0,-0.152,0], 0.005)
  kit.oval(chime, 'brass', C.gold, [0,-0.13,0], [0.015,0.018,0.015])
  ring(kit, chime, 'brass', C.gold, [0, -0.131, 0], 0.062, 0.004)
  const tanzaku = kit.batch(kit.group(chime,'短册 · 系线',[0,-.151,0]))
  kit.box(tanzaku,'paper','#9bc6bc',[0,-.056,0],[.047,.115,.009],.002)
  kit.motions.push(t => {
    chime.rotation.z=.073*Math.sin(1.28*t)+.022*Math.sin(1.97*t)
    tanzaku.rotation.z=-.09+.068*Math.sin(1.28*t-.66)+.028*Math.sin(1.97*t-.86)
    tanzaku.rotation.x=.06+.067*Math.cos(1.03*t-.58)
  })
  for (const x of [-1.08, 1.08]) kit.rod(parent, 'wood', C.timber, [x, 0.034, 0.18], [x, 1.42, 0.18], 0.032, 0.023)
  const stringY = x => 1.43 - 0.16 * (1 - (x / 1.08) ** 2)
  kit.cord(
    parent,
    'cloth',
    C.rope,
    [
      [-1.08, 1.43, 0.18],
      [-0.54, stringY(-0.54), 0.18],
      [0, stringY(0), 0.18],
      [0.54, stringY(0.54), 0.18],
      [1.08, 1.43, 0.18]
    ],
    0.012,
    21
  )
  const flag = new THREE.Shape()
  flag.moveTo(-0.069, 0)
  flag.lineTo(0.071, 0)
  flag.lineTo(0.015, -0.153)
  flag.closePath()
  const flagGeom = extrude(flag, 0.009, 0.002)
  // The nine hems share one fabric draw. The top edge has zero lever arm.
  const vertices = flagGeom.attributes.position
  flagGeom.setAttribute('aDrop',new THREE.Float32BufferAttribute(
    Array.from({length:vertices.count},(_,i)=>Math.max(0,-vertices.getY(i))),1))
  const bunting = kit.finishes.bunting = kit.finishes.cloth.clone()
  bunting.onBeforeCompile = shader => {
    shader.uniforms.uBreeze=kit.clock
    shader.vertexShader='uniform float uBreeze; attribute float aDrop;\n'+shader.vertexShader.replace(
      '#include <begin_vertex>',`#include <begin_vertex>
       float gust=.14*sin(.96*uBreeze-position.x*2.28)+.037*sin(1.49*uBreeze-position.x*3.7);
       transformed.z+=aDrop*sin(gust);
       transformed.y+=aDrop*(1.-cos(gust));`)
  }
  for (let i = 0; i < 9; i++) {
    const x = -0.93 + i * 0.232
    kit.part(
      parent,
      'bunting',
      [C.red, '#e4b66b', C.teal, '#b8c990', C.cream][i % 5],
      flagGeom,
      [x, stringY(x), 0.18],
      [0.075 * Math.sin(i), 0, -x * 0.21]
    )
  }
}

function lighthouseBeam(kit, parent, y) {
  const sweep = kit.group(parent, '灯室 · 旋转菲涅尔透镜', [0, y, 0])
  const toIsland = point => kit.root.worldToLocal(sweep.localToWorld(point))
  const origin = toIsland(new THREE.Vector3())
  const axis = toIsland(new THREE.Vector3(0, 0, 1)).sub(origin)
  const baseYaw = Math.atan2(axis.x, axis.z)
  const drop = origin.y - kit.beacon.seaLevel
  const pitch = Math.atan2(drop, kit.beacon.reach.value)
  const range = Math.hypot(drop, kit.beacon.reach.value) + 0.39
  const g = new THREE.CylinderGeometry(0.43, 0.047, range, 36, 3, true)
  g.translate(0, range / 2, 0)
  g.rotateX(Math.PI / 2)
  const material = new THREE.ShaderMaterial({
    uniforms: { uDusk: kit.dusk },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      varying vec3 vNormalView,vToEye; varying float vLength;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        vNormalView=normalMatrix*normal; vToEye=-mv.xyz; vLength=uv.y;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader: `
      uniform float uDusk; varying vec3 vNormalView,vToEye; varying float vLength;
      void main(){
        float fresnel=1.-abs(dot(normalize(vNormalView),normalize(vToEye)));
        float body=pow(max(0.,1.-fresnel),.65);
        float falloff=(1.-smoothstep(.12,1.,vLength))*smoothstep(0.,.035,vLength);
        gl_FragColor=vec4(vec3(1.,.76,.39),(.34*body+.045)*falloff*uDusk);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  const beam = new THREE.Mesh(g, material)
  beam.name = '灯塔 · 海岬扫光'
  beam.rotation.x = pitch
  beam.renderOrder = 2
  beam.layers.enable(1)
  sweep.add(beam)
  const light = new THREE.SpotLight(0xffd99c, 0, range + 0.8, 0.21, 0.88, 2)
  light.name = '灯塔转灯'
  light.castShadow = false
  light.target.position.set(0, -drop, kit.beacon.reach.value)
  sweep.add(light, light.target)
  kit.motions.push((t, night) => {
    sweep.rotation.y = t * 0.4 + 0.62
    const yaw = baseYaw + sweep.rotation.y
    kit.beacon.heading.value.set(origin.x, origin.z, Math.sin(yaw), Math.cos(yaw))
    light.intensity = night * 4.4
    beam.visible = night > 0.003
  })
}

function buildBeacon(kit, parent, name) {
  kit.contact(parent, 0, -0.04, 0.83, 0.71, 0.66)
  const pedestal = new THREE.IcosahedronGeometry(1, 0)
  for (let j = 0; j < 9; j++) {
    const a = (TAU * j) / 9
    kit.part(
      parent,
      'stone',
      j % 3 ? '#8c9a8e' : '#728779',
      pedestal,
      [0.49 * Math.cos(a), 0.009, 0.36 * Math.sin(a)],
      [0.18, j * 0.88, 0.13],
      [0.25, 0.145 + (j % 3) * 0.028, 0.225]
    )
  }
  const tower = kit.group(parent, '灯塔 · 车削环纹', [0, 0.095, -0.065])
  kit.cylinder(tower, 'stone', '#b2b3a0', [0, 0.067, 0], 0.455, 0.53, 0.155, 24)
  kit.cylinder(tower, 'stone', '#d9ceac', [0, 0.165, 0], 0.387, 0.441, 0.089, 24)
  const stripes = [
    [0.185, 0.345, 0.427, 0.318, '#f4e8d1'],
    [0.427, 0.318, 0.681, 0.289, '#cc5848'],
    [0.681, 0.289, 1.007, 0.254, '#f8f0dc'],
    [1.007, 0.254, 1.211, 0.232, '#c45140'],
    [1.211, 0.232, 1.481, 0.209, '#f5ead6']
  ]
  for (const [lo, r0, hi, r1, tint] of stripes)
    revolved(kit, tower, 'paint', tint, [
      [r0, lo],
      [r1, hi]
    ])
  for (const [h, r] of [
    [0.199, 0.346],
    [0.68, 0.29],
    [1.211, 0.233]
  ])
    ring(kit, tower, 'paint', '#dfc6a5', [0, h, 0], r, 0.01)
  const door = new THREE.Shape()
  door.moveTo(-0.094, 0)
  door.lineTo(0.094, 0)
  door.lineTo(0.094, 0.165)
  door.absarc(0, 0.165, 0.094, 0, Math.PI, false)
  door.closePath()
  kit.part(tower, 'paint', C.teal, extrude(door, 0.038, 0.01), [0, 0.183, 0.303], [-0.07, 0, 0])
  kit.oval(tower, 'brass', C.gold, [0.057, 0.29, 0.342], [0.013, 0.013, 0.008])
  for (const [h, r, yaw] of [
    [0.83, 0.282, -0.12],
    [1.32, 0.229, 1.75],
    [0.57, 0.31, 2.36]
  ]) {
    const pane = kit.group(tower, '铜舷窗', [Math.sin(yaw) * r, h, Math.cos(yaw) * r], yaw)
    kit.oval(pane, 'paint', '#345d68', [0, 0, 0], [0.049, 0.058, 0.017])
    ring(kit, pane, 'brass', C.gold, [0, 0, 0.01], 0.053, 0.011, true)
  }
  revolved(kit, tower, 'metal', C.iron, [
    [0.205, 1.435],
    [0.262, 1.46],
    [0.287, 1.51],
    [0.359, 1.528],
    [0.359, 1.58],
    [0.201, 1.58]
  ])
  ring(kit, tower, 'metal', C.iron, [0, 1.745, 0], 0.326, 0.015)
  ring(kit, tower, 'metal', C.iron, [0, 1.659, 0], 0.326, 0.009)
  for (let i = 0; i < 14; i++) {
    const a = (TAU * i) / 14,
      x = Math.cos(a) * 0.326,
      z = Math.sin(a) * 0.326
    kit.rod(tower, 'metal', C.iron, [x, 1.56, z], [x, 1.751, z], 0.012)
  }
  // Eight glazed panels sit inside the eight structural posts; the return at
  // the sill and the head gives the lens room a thin, closed glass section.
  revolved(kit, tower, 'glass', '#d8ebe2',
    [[0.187,1.612],[0.184,1.906],[0.175,1.906],[0.179,1.612],[0.187,1.612]], undefined, 8)
  ring(kit, tower, 'brass', C.gold, [0, 1.615, 0], 0.188, 0.010)
  ring(kit, tower, 'brass', '#cbab79', [0, 1.911, 0], 0.186, 0.008)
  for (let i = 0; i < 8; i++) {
    const a = (TAU * i) / 8,
      x = 0.19 * Math.cos(a),
      z = 0.19 * Math.sin(a)
    kit.rod(tower, 'metal', C.iron, [x, 1.578, z], [x * 0.96, 1.929, z * 0.96], 0.015)
  }
  kit.oval(tower, 'lens', '#ffe5ac', [0, 1.765, 0], [0.093, 0.125, 0.093])
  for (const h of [1.71, 1.747, 1.783, 1.819]) ring(kit, tower, 'brass', '#efc480', [0, h, 0], 0.098, 0.009)
  revolved(kit, tower, 'metal', C.iron, [
    [0.18, 1.906],
    [0.243, 1.917],
    [0.258, 1.947],
    [0.204, 1.973],
    [0.15, 2.048],
    [0.044, 2.099],
    [0, 2.102]
  ])
  kit.oval(tower, 'brass', C.gold, [0, 2.114, 0], [0.04, 0.05, 0.04])
  kit.rod(tower, 'brass', C.gold, [0, 2.111, 0], [0, 2.244, 0], 0.013, 0.007)
  const vane = kit.batch(kit.group(tower,'海岬 · 黄铜风标',[0,2.226,0]))
  const arrow = new THREE.Shape()
  arrow.moveTo(-.155,.047);arrow.lineTo(-.078,.02);arrow.lineTo(-.078,-.018)
  arrow.lineTo(-.155,-.043);arrow.lineTo(-.131,.002);arrow.closePath()
  kit.part(vane,'brass',C.gold,extrude(arrow,.011,.002))
  kit.rod(vane,'brass',C.gold,[-.13,0,0],[.154,0,0],.009)
  kit.cylinder(vane,'brass','#e3c480',[.153,0,0],.002,.029,.065,8,[0,0,-Math.PI/2])
  kit.motions.push(t => { vane.rotation.y=.21+.32*Math.sin(.29*t)+.13*Math.sin(.48*t+.68) })
  for (let i=0;i<9;i++) {
    const angle=1.87+i*.57
    kit.sprig(parent,.59*Math.cos(angle),.048,.43*Math.sin(angle)-.014,.082+.022*(i%3),
      angle,.25*Math.sin(i),i%2?'#78956b':'#89a178')
  }
  kit.lamp(tower, [0, 1.766, 0], 0.4, '#ffe0a0')
  lighthouseBeam(kit, tower, 1.766)
  signpost(kit, parent, name, -0.02, 0.015, 0.575, 1.0)
}

function buildMarket(kit, parent, name) {
  kit.contact(parent, 0, 0, 1.31, 0.89, 0.63, true)
  kit.box(parent, 'stone', '#a9a18b', [0, -0.028, 0], [2.25, 0.135, 1.39], 0.07)
  const stall = kit.group(parent, '章鱼烧屋台', [0, 0.061, -0.1])
  kit.box(stall, 'wood', C.dark, [0, 0.077, 0], [1.62, 0.15, 0.82], 0.023)
  kit.box(stall, 'wood', '#a77c53', [0, 0.33, 0], [1.56, 0.46, 0.75], 0.032)
  for (let i = 0; i < 10; i++)
    kit.box(
      stall,
      'wood',
      i % 3 ? C.light : C.timber,
      [(i - 4.5) * 0.148, 0.315, 0.385],
      [0.136, 0.342, 0.031],
      0.006
    )
  for (const x of [-0.75, 0.75])
    for (const z of [-0.34, 0.34]) kit.box(stall, 'wood', C.dark, [x, 0.615, z], [0.073, 1.13, 0.072], 0.012)
  kit.box(stall, 'wood', '#d2a273', [0, 0.556, 0.065], [1.76, 0.095, 0.92], 0.025)
  kit.box(stall, 'paint', '#c2855a', [0, 0.75, -0.364], [1.44, 0.39, 0.045], 0.016)
  kit.box(stall, 'wood', C.dark, [0, 0.67, -0.291], [1.35, 0.055, 0.16], 0.011)
  for (let i = 0; i < 5; i++) {
    const x = -0.49 + i * 0.23
    kit.cylinder(stall, 'glaze', [C.cream, C.teal, C.red][i % 3], [x, 0.737, -0.265], 0.04, 0.049, 0.09, 9)
  }
  pitchedRoof(kit, stall, [0, 1.135, -0.075], 1.95, 0.9, 0.18, '#c99a61', false)
  kit.box(stall, 'wood', C.dark, [0, 1.115, 0.394], [1.8, 0.077, 0.065], 0.015)
  const cloth = new THREE.PlaneGeometry(0.292, 0.315, 8, 5)
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 0.31
    kit.part(stall, 'curtain', i % 2 ? '#bb4536' : '#d25843', cloth, [x, 0.932, 0.425], [0, 0, 0.014 * Math.sin(i)])
  }
  kit.plaque(stall, name, [0, 1.225, 0.338], 1.02, 0.185, 0.127, 0, '#813c31', '#fff0c6')
  // Cast-iron takoyaki griddle, browned dumplings, chopped nori and a pair of picks.
  kit.box(stall, 'wood', C.light, [0, 0.561, 0.543], [1.69, 0.087, 0.33], 0.024)
  kit.box(stall, 'metal', '#434244', [0.24, 0.623, 0.509], [0.58, 0.051, 0.35], 0.02)
  steam(kit,stall,true)
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 2; j++) {
      const x = 0.037 + i * 0.131,
        z = 0.45 + j * 0.13
      kit.cylinder(stall, 'metal', '#282c2c', [x, 0.653, z], 0.055, 0.051, 0.014, 12)
      if (i + j !== 3) {
        kit.oval(stall, 'paint', i % 2 ? '#dc9f57' : '#e8b56b', [x, 0.667, z], [0.046, 0.046, 0.046])
        kit.box(stall, 'paint', '#52664a', [x, 0.71, z], [0.029, 0.007, 0.012], 0, [0, i + j, 0])
      }
    }
  kit.rod(stall, 'brass', C.gold, [-0.08, 0.645, 0.56], [-0.24, 0.731, 0.43], 0.009)
  kit.rod(stall, 'brass', C.gold, [-0.025, 0.645, 0.51], [-0.184, 0.744, 0.395], 0.009)
  for (let i = 0; i < 4; i++)
    revolved(kit, stall, 'glaze', i % 2 ? C.cream : '#7ba8a2',
      [[0.052,0],[0.059,0.006],[0.098,0.021],[0.108,0.039],[0.101,0.041],[0.084,0.027],[0.041,0.018],[0,0.018]],
      [-0.53, 0.608 + 0.022 * i, 0.46], 14)
  for (const x of [-0.47, 0.45]) {
    kit.cylinder(parent, 'wood', C.timber, [x, 0.16, 0.574], 0.035, 0.054, 0.3, 8)
    kit.cylinder(parent, 'paint', '#ad5742', [x, 0.32, 0.574], 0.13, 0.126, 0.051, 14)
  }
  for (const x of [-1.02, 1.02])
    for (const z of [-0.49, 0.49]) kit.rod(parent, 'wood', C.timber, [x, 0.015, z], [x, 1.475, z], 0.033, 0.023)
  // Eight lanterns on two swags at different depths remain legible from above.
  for (const side of [-1, 1]) {
    const z = side * 0.49,
      y = side < 0 ? 1.63 : 1.49
    if (side < 0) for (const x of [-1.02, 1.02]) kit.rod(parent, 'wood', C.timber, [x, 1.46, z], [x, y, z], 0.024)
    kit.cord(
      parent,
      'cloth',
      C.rope,
      [
        [-1.02, y, z],
        [-0.51, y - 0.067, z],
        [0, y - 0.091, z],
        [0.51, y - 0.067, z],
        [1.02, y, z]
      ],
      0.013,
      18
    )
    for (let i = 0; i < 4; i++) {
      const x = -0.86 + i * 0.565 + (side > 0 ? 0.017 : 0),
        h = y - 0.091 * (1 - (x / 1.02) ** 2)
      const hook=kit.batch(kit.group(parent,'折纸灯笼 · 吊钩',[x,h,z]))
      kit.rod(hook,'metal',C.iron,[0,0,0],[0,-.058,0],.009)
      paperLantern(kit,hook,0,-.142,0,.091,i%2?'#ffda91':'#ffc37e',true)
      kit.motions.push((t,dusk) => {
        const phase=.83*t-x*1.76+side*.64
        hook.rotation.z=(.023+.019*dusk)*Math.sin(phase)+.006*Math.sin(1.43*phase)
        hook.rotation.x=.016*Math.sin(.78*phase+.5)
      })
    }
  }
}

// Half-extents reserve the silhouette and its nameplate when planting the island.
export const landmarkDesigns = [
  { name: '潮声栈道', inset: 1.64, extent: [0.98, 0.89], build: buildPier },
  { name: '汤烟秘境', inset: 1.64, extent: [1.1, 0.74], build: buildBath },
  { name: '狐火古社', inset: 1.78, extent: [1.15, 0.84], build: buildShrine },
  { name: '叮当商店街', inset: 1.82, extent: [1.17, 0.82], build: buildShops },
  { name: '守望白灯塔', inset: 1.74, extent: [0.78, 0.67], build: buildBeacon },
  { name: '星火夜市', inset: 1.83, extent: [1.14, 0.76], build: buildMarket }
]
