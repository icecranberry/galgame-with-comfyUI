import * as T from 'three'
import { vec, TAU, clamp, lines, loop } from './materials.js'
import { random } from './print.js'
import { CHROME_YELLOW, ELECTRIC_VIOLET, FOIL_SILVER, MAGENTA } from './palette.js'
import { glassGlint, glassShapes, glassTint, projectileInk } from './battleInk.js'

export function lightsAndFragments(parent) {
  const rng = random(3549),
    count = 184,
    velocities = [],
    lifetimes = new Float32Array(count),
    totals = new Float32Array(count)
  const positions = new Float32Array(count * 3),
    colors = new Float32Array(count * 3),
    sizes = new Float32Array(count),
    shape = new Float32Array(count)
  const geometry = new T.BufferGeometry()
  for (const [name, arr, dim] of [
    ['position', positions, 3],
    ['color', colors, 3],
    ['scale', sizes, 1],
    ['shape', shape, 1],
  ]) {
    geometry.setAttribute(name, new T.BufferAttribute(arr, dim).setUsage(T.DynamicDrawUsage))
  }
  for (let i = 0; i < count; i++) {
    positions[i * 3 + 2] = -50
    velocities[i] = vec()
  }
  const material = new T.ShaderMaterial({
    vertexShader: [
      'attribute vec3 color; attribute float scale, shape; varying vec3 vColor; varying float vShape;',
      'uniform float px;void main(){vColor=color;vShape=shape;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=max(.01,scale*px);}',
    ].join('\n'),
    fragmentShader: [
      'varying vec3 vColor;varying float vShape;void main(){vec2 p=abs(gl_PointCoord-.5)*2.;',
      'vec2 q=gl_PointCoord-.5;float angle=vShape*3.14-.65;vec2 u=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;',
      'float blade=1.-smoothstep(.045,.135,abs(u.x+u.y*.19));float cut=1.-smoothstep(.31,.52,abs(u.y));',
      'float dotCore=1.-smoothstep(.12,.48,abs(q.x)+abs(q.y));float a=vShape>.82?dotCore:blade*cut;',
      'a*=1.-smoothstep(.78,1.,length(p));if(a<.0001)discard;gl_FragColor=vec4(vColor*1.85,a);}',
    ].join('\n'),
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    uniforms: { px: { value: 1 } },
  })
  const points = new T.Points(geometry, material)
  points.visible = false
  points.frustumCulled = false
  points.renderOrder = 5
  parent.add(points)
  let cursor = 0
  function burst(origin, tint = CHROME_YELLOW, number = 44, force = 1, upward = 0, direction = null) {
    const color = new T.Color(tint)
    for (let n = 0; n < number; n++) {
      const i = cursor++ % count,
        a = rng() * TAU,
        s = (0.6 + rng() * 2.9) * force
      const v = velocities[i]
      v.set(Math.cos(a) * s, Math.sin(a) * s + upward, (rng() - 0.12) * 2.8)
      if (direction) {
        const angle = Math.atan2(direction.y, direction.x) + (rng() - .5) * (direction.spread ?? .92)
        v.set(Math.cos(angle) * s, Math.sin(angle) * s, rng() * .9)
      }
      positions.set([origin.x, origin.y, origin.z + 0.1], i * 3)
      const blend = rng() * 0.62
      colors.set(
        [color.r * (1 - blend) + blend, color.g * (1 - blend) + blend, color.b * (1 - blend) + blend],
        i * 3,
      )
      sizes[i] = 3 + rng() * 8
      shape[i] = rng()
      lifetimes[i] = totals[i] = 0.35 + rng() * 0.66
    }
    geometry.attributes.color.needsUpdate = geometry.attributes.shape.needsUpdate = true
  }
  function sparks(origin, direction, tint, count, force) {
    burst(origin, tint, count, force, 0, direction)
  }
  const streakGeometry = new T.BufferGeometry().setFromPoints([vec(), vec()])
  const streakMaterial = new T.LineBasicMaterial({
    color: ELECTRIC_VIOLET,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: T.AdditiveBlending,
  })
  const streak = new T.Line(streakGeometry, streakMaterial)
  streak.visible = false
  streak.frustumCulled = false
  parent.add(streak)
  let lineLife = 0
  const beamMaterial = new T.ShaderMaterial({
    uniforms: { tint: { value: new T.Color() }, life: { value: 0 } },
    vertexShader:
      'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: [
      'varying vec2 vUv;uniform vec3 tint;uniform float life;void main(){',
      // A multisample edge may extrapolate UVs past the quad. A fractional power must stay finite before bloom.
      'float cross=vUv.y-.5;float r=abs(cross)*2.;float flare=pow(max(0.,1.-r),3.2);float runner=fract(vUv.x*6.-life*2.5);',
      'float stripe=exp(-61.*abs(cross-.14*sin(vUv.x*9.+life*3.)))*(.48+.52*step(.22,runner));',
      'float ribbon=exp(-100.*abs(cross+.30-.08*vUv.x));float taper=pow(max(0.,sin(3.14159*vUv.x)),.22);float a=(flare+stripe*.83+ribbon*.62)*taper*life;',
      'a*=smoothstep(0.,.06,min(vUv.x,1.-vUv.x))*(1.-smoothstep(.82,1.,r));',
      'if(a<.0001)discard;gl_FragColor=vec4(mix(tint,vec3(1.),flare*.8)*2.2,a);}',
    ].join('\n'),
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
    side: T.DoubleSide,
  })
  const ray = new T.Mesh(new T.PlaneGeometry(1, 1), beamMaterial)
  ray.renderOrder = 4
  parent.add(ray)
  let rayDuration = 0.38
  function beam(a, b, color, width = 0.3, duration = 0.38) {
    const pos = streak.geometry.attributes.position
    pos.setXYZ(0, a.x, a.y, a.z + 0.12)
    pos.setXYZ(1, b.x, b.y, b.z + 0.12)
    pos.needsUpdate = true
    streakMaterial.color.set(color).multiplyScalar(2.2)
    streakMaterial.opacity = 1
    lineLife = rayDuration = duration
    ray.position.lerpVectors(a, b, 0.5)
    ray.position.z += 0.14
    ray.rotation.z = Math.atan2(b.y - a.y, b.x - a.x)
    ray.scale.set(Math.hypot(b.y - a.y, b.x - a.x), width, 1)
    beamMaterial.uniforms.tint.value.set(color)
    beamMaterial.uniforms.life.value = 1
    const p = vec()
    for (let i = 0; i < 13; i++) burst(p.lerpVectors(a, b, i / 12), color, 2, 0.21)
  }
  const inkLayers = [false, true].map(glow => {
    const geometry = new T.BufferGeometry()
    const positions = new T.BufferAttribute(new Float32Array(12000 * 3), 3).setUsage(T.DynamicDrawUsage)
    const colors = new T.BufferAttribute(new Float32Array(12000 * 4), 4).setUsage(T.DynamicDrawUsage)
    geometry.setAttribute('position', positions)
    geometry.setAttribute('ink', colors)
    geometry.setDrawRange(0, 0)
    const mesh = new T.Mesh(geometry, new T.ShaderMaterial({
      uniforms: { inkGain: { value: glow ? 2.35 : 1 } },
      vertexShader: `attribute vec4 ink; varying vec4 vInk;
        void main() { vInk=ink; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec4 vInk; uniform float inkGain;
        void main() { gl_FragColor=vec4(vInk.rgb * inkGain, vInk.a);
        #include <colorspace_fragment>
        }`,
      blending: glow ? T.AdditiveBlending : T.NormalBlending,
      transparent: true, depthTest: false, depthWrite: false, side: T.DoubleSide, forceSinglePass: true,
    }))
    mesh.visible = false
    mesh.frustumCulled = false
    mesh.renderOrder = glow ? 9 : 8
    parent.add(mesh)
    return { geometry, positions, colors, mesh, count: 0 }
  })
  const inkColor = new T.Color(), inkPoint = vec(), inkHead = vec()
  function inkAt(origin, scale = 1, roll = 0, card = null) {
    const transform = card && new T.Matrix4().copy(parent.matrixWorld).invert().multiply(card.matrixWorld)
    const cos = Math.cos(roll), sin = Math.sin(roll)
    return (path, tint, width, alpha, fill = false, glow = false) => {
      if (alpha < .005) return
      inkColor.set(tint)
      const layer = inkLayers[Number(glow)]
      function vertex(x, y) {
        if (transform) inkPoint.set(x,y,.18).applyMatrix4(transform)
        else inkPoint.set(origin.x + scale * (x*cos - y*sin), origin.y + scale * (x*sin + y*cos), origin.z + .31)
        layer.positions.setXYZ(layer.count, inkPoint.x, inkPoint.y, inkPoint.z)
        layer.colors.setXYZW(layer.count++, inkColor.r, inkColor.g, inkColor.b, alpha)
      }
      for (let i = 1; i < path.length; i++) {
        if (layer.count + 6 > layer.positions.count) break
        const [ax,ay] = path[i-1], [bx,by] = path[i]
        if (fill) {
          if (i > 1) { vertex(...path[0]); vertex(ax,ay); vertex(bx,by) }
        } else {
          const length = Math.hypot(bx-ax,by-ay) || 1
          const x = (ay-by) * width / (2 * length), y = (bx-ax) * width / (2 * length)
          vertex(ax+x,ay+y); vertex(ax-x,ay-y); vertex(bx+x,by+y)
          vertex(ax-x,ay-y); vertex(bx-x,by-y); vertex(bx+x,by+y)
        }
      }
    }
  }
  function projectile(from, to, style, flight, boosted, scale) {
    if (flight <= 0 || flight > 1) return
    inkHead.lerpVectors(from, to, flight)
    inkHead.z = Math.max(from.z, to.z)
    const span = Math.hypot(to.x - from.x, to.y - from.y) / Math.max(.01, scale)
    projectileInk(inkAt(inkHead, scale, Math.atan2(to.y-from.y, to.x-from.x)), style, flight, boosted, span)
  }

  const cuts = Array.from({ length: 2 }, () => {
    const material = new T.ShaderMaterial({
      uniforms: { tint: { value: new T.Color() }, life: { value: 0 } },
      vertexShader: beamMaterial.vertexShader,
      fragmentShader: `varying vec2 vUv;uniform vec3 tint;uniform float life;
        void main(){float x=vUv.x;float taper=max(0.,sin(3.14159*x));
        float d=abs(vUv.y-.19-.62*taper);
        float blade=1.-smoothstep(.009,.055*taper+.011,d);
        float glow=exp(-19.*d)*taper;
        float sweep=smoothstep(x-.18,x,.45+2.6*(1.-life));
        float edge=min(min(x,1.-x),min(vUv.y,1.-vUv.y));
        float a=(blade+glow*.55)*life*sweep*taper*smoothstep(0.,.06,edge);
        if(a<.0001)discard;gl_FragColor=vec4(mix(tint,vec3(1.),blade)*1.8,a);}`,
      transparent: true, depthWrite: false, depthTest: false, blending: T.AdditiveBlending,
    })
    const mesh = new T.Mesh(ray.geometry, material)
    mesh.renderOrder = 7
    mesh.visible = false
    parent.add(mesh)
    return mesh
  })
  let cutIndex = 0
  function slash(origin, angle, tint, scale) {
    const cut = cuts[cutIndex++ % cuts.length]
    cut.position.copy(origin)
    cut.position.z += .28
    cut.rotation.z = angle
    cut.scale.set(scale * 1.9, scale * .65, 1)
    cut.material.uniforms.tint.value.set(tint)
    cut.material.uniforms.life.value = 1
    cut.visible = true
  }
  const waveMaterial = new T.ShaderMaterial({
    uniforms: { tint: { value: new T.Color() }, life: { value: 0 } },
    vertexShader:
      'varying vec2 vUv;void main(){vUv=(uv-.5)*1.25;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: [
      'varying vec2 vUv;uniform vec3 tint;uniform float life;uniform float diamond;void main(){float r=mix(length(vUv),abs(vUv.x)+abs(vUv.y),diamond)*2.;',
      'float angle=atan(vUv.y,vUv.x);float arc=step(.27,fract(angle*1.59+life*.15));float outer=exp(-90.*abs(r-.87))*mix(.22,1.,arc);',
      'float flare=exp(-17.*abs(r-.85));float inner=exp(-124.*abs(r-.70))*arc;',
      'float a=life*(outer+.32*flare+inner*.62)*(1.-smoothstep(.95,1.23,r));',
      'if(a<.0001)discard;gl_FragColor=vec4(tint*2.+.45,a);}',
    ].join('\n'),
    transparent: true,
    depthWrite: false,
    blending: T.AdditiveBlending,
  })
  waveMaterial.uniforms.diamond = { value: 0 }
  // Give the halo room outside the ring so its light reaches zero before the carrier's edges.
  const wave = new T.Mesh(new T.PlaneGeometry(1.25, 1.25), waveMaterial)
  wave.renderOrder = 4
  parent.add(wave)
  let waveLife = 0,
    waveSize = 1
  const shards = glassShapes.map(shape => {
    const geometry = new T.BufferGeometry(), vertices = []
    const vertex = (i,z) => vertices.push(shape[i][0] * .105, shape[i][1] * .091, z)
    for (let i=1; i<shape.length-1; i++) {
      vertex(0,.010); vertex(i,.010); vertex(i+1,.010)
      vertex(0,-.010); vertex(i+1,-.010); vertex(i,-.010)
    }
    for (let i=0; i<shape.length; i++) {
      const next = (i+1)%shape.length
      vertex(i,.010); vertex(i,-.010); vertex(next,-.010)
      vertex(i,.010); vertex(next,-.010); vertex(next,.010)
    }
    geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
    geometry.computeVertexNormals()
    const mesh = new T.InstancedMesh(geometry, new T.MeshPhysicalMaterial({
      metalness: .36, roughness: .13, clearcoat: .82, clearcoatRoughness: .09,
      transparent: true, opacity: .73, side: T.DoubleSide, depthWrite: false, forceSinglePass: true,
    }), 20)
    mesh.frustumCulled = false
    mesh.visible = false
    parent.add(mesh)
    return mesh
  })
  const fragments = [],
    transform = new T.Object3D()
  let shardLife = 0
  function shatter(origin, card) {
    fragments.length = 0
    shardLife = .88
    for (const mesh of shards) {
      mesh.visible = true
      for (let i = 0; i < mesh.count; i++) {
        const angle = rng() * TAU, speed = 1.1 + rng() * 4.2
        const color = new T.Color(glassTint(card, fragments.length))
        mesh.setColorAt(i, color)
        fragments.push({ mesh, i, p: origin.clone().add(vec((rng()-.5)*.57,(rng()-.5)*.82, .22)),
          v: vec(Math.cos(angle)*speed, Math.sin(angle)*speed + .55, rng()*1.7),
          r: rng()*7, spin: 7+rng()*13, color, s: [.46+rng()*1.4,.42+rng()*.82,.52+rng()*.88] })
      }
      mesh.instanceColor.needsUpdate = true
    }
  }
  function shock(origin, tint, size = 2.4, shape = 'ring') {
    waveMaterial.uniforms.diamond.value = Number(shape === 'diamond')
    wave.userData.flat = shape === 'ground'
    wave.position.copy(origin)
    wave.position.z += 0.21
    waveSize = size
    waveLife = 0.53
    waveMaterial.uniforms.tint.value.set(tint)
  }
  const ghosts = []
  for (const color of [ELECTRIC_VIOLET, MAGENTA, CHROME_YELLOW]) {
    const ghost = lines(
      parent,
      [loop(1.48, 2.15, 0.09, 0), loop(1.41, 2.08, 0.08, 0.005)],
      color,
      0.66,
    )
    ghost.visible = false
    ghosts.push(ghost)
  }
  let ghostLife = 0
  function afterimage(origin, scale, angle, tint = ELECTRIC_VIOLET, single = false) {
    ghostLife = 0.48
    ghosts.forEach((g, i) => {
      g.visible = !single || !i
      g.userData.active = g.visible
      g.material.color.set(i === 0 ? tint : i === 1 ? FOIL_SILVER : MAGENTA)
      g.position.copy(origin)
      g.position.y += i * 0.19
      g.position.z += 0.16 + i * 0.02
      g.rotation.z = angle + i * 0.078
      g.scale.setScalar(scale)
    })
  }
  function update(dt, pixelRatio) {
    for (const layer of inkLayers) {
      layer.mesh.visible = layer.count > 0
      layer.geometry.setDrawRange(0, layer.count)
      if (layer.count) {
        for (const buffer of [layer.positions,layer.colors]) {
          buffer.clearUpdateRanges()
          buffer.addUpdateRange(0, layer.count * buffer.itemSize)
          buffer.needsUpdate = true
        }
      }
      layer.count = 0
    }
    for (const cut of cuts) {
      const life = cut.material.uniforms.life
      life.value = Math.max(0, life.value - dt * 3.8)
      cut.visible = life.value > 0
    }
    let moving = false
    for (let i = 0; i < count; i++) {
      if (lifetimes[i] <= 0) continue
      moving = true
      lifetimes[i] -= dt
      const v = velocities[i],
        idx = i * 3
      positions[idx] += v.x * dt
      positions[idx + 1] += v.y * dt
      positions[idx + 2] += v.z * dt
      v.y -= dt * 2.6
      v.multiplyScalar(Math.exp(-dt * 1.4))
      sizes[i] = lifetimes[i] > 0 ? (3 + shape[i] * 10) * clamp((lifetimes[i] / totals[i]) * 2, 0, 1) : 0
    }
    if (moving) {
      geometry.attributes.position.needsUpdate = geometry.attributes.scale.needsUpdate = true
    }
    points.visible = moving
    lineLife = Math.max(0, lineLife - dt)
    streakMaterial.opacity = lineLife / rayDuration
    ray.visible = lineLife > 0
    streak.visible = lineLife > 0
    beamMaterial.uniforms.life.value = Math.sqrt(lineLife / rayDuration)
    waveLife = Math.max(0, waveLife - dt)
    wave.visible = waveLife > 0
    wave.scale.setScalar(waveSize * (1 - (waveLife / 0.53) ** 2))
    if (wave.userData.flat) wave.scale.y *= .35
    waveMaterial.uniforms.life.value = waveLife / 0.53
    ghostLife = Math.max(0, ghostLife - dt)
    ghosts.forEach((g, i) => {
      g.visible = ghostLife > 0 && g.userData.active
      g.material.opacity = ((0.36 + i * 0.12) * ghostLife) / 0.48
    })
    if (shardLife > 0) {
      shardLife = Math.max(0, shardLife - dt)
      for (const mesh of shards) {
        mesh.visible = shardLife > 0
        mesh.material.opacity = .73 * Math.min(1, shardLife * 4)
      }
      for (const f of fragments) {
        f.p.addScaledVector(f.v, dt)
        f.v.y -= dt * 3.2
        transform.position.copy(f.p)
        const elapsed = .88 - shardLife
        const roll = f.r + elapsed * f.spin
        transform.rotation.set(roll, f.i + elapsed * f.spin * .70, roll * .63)
        transform.scale.set(...f.s)
        transform.updateMatrix()
        f.mesh.setMatrixAt(f.i, transform.matrix)
        f.mesh.setColorAt(f.i, inkColor.copy(f.color).multiplyScalar(.60 + 1.54 * glassGlint(roll)))
      }
      for (const mesh of shards) {
        mesh.instanceMatrix.needsUpdate = true
        mesh.instanceColor.needsUpdate = true
      }
    }
    material.uniforms.px.value = pixelRatio
  }
  function reset() {
    for (const layer of inkLayers) {
      layer.mesh.visible = false
      layer.count = 0
      layer.geometry.setDrawRange(0, 0)
    }
    for (const cut of cuts) {
      cut.material.uniforms.life.value = 0
      cut.visible = false
    }
    points.visible = ray.visible = streak.visible = wave.visible = false
    for (const ghost of ghosts) ghost.visible = false
    lifetimes.fill(0)
    sizes.fill(0)
    geometry.attributes.scale.needsUpdate = true
    lineLife = waveLife = ghostLife = shardLife = 0
    for (const mesh of shards) mesh.visible = false
  }
  return { burst, beam, shock, sparks, slash, projectile, inkAt, shatter, afterimage, reset, update }
}
