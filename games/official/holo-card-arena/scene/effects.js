import * as T from 'three'
import { vec, TAU, clamp, lines, loop } from './materials.js'
import { random } from './print.js'
import { CHROME_YELLOW, ELECTRIC_VIOLET, FOIL_SILVER, MAGENTA } from './palette.js'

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
        const angle = Math.atan2(direction.y, direction.x) + (rng() - .5) * .92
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
  // The leading edge is sampled from the strike phase, independent of board size.
  const bolt = new T.Mesh(ray.geometry, beamMaterial.clone())
  bolt.material.depthTest = false
  bolt.renderOrder = 6
  bolt.visible = false
  parent.add(bolt)
  function projectile(from, to, tint, style, flight) {
    bolt.visible = flight > 0 && flight <= 1
    if (!bolt.visible) return
    const tail = style === 'ranged' ? Math.max(0, flight - .28) : 0
    bolt.position.lerpVectors(from, to, (tail + flight) / 2)
    bolt.position.z = Math.max(from.z, to.z) + .28
    bolt.rotation.z = Math.atan2(to.y - from.y, to.x - from.x)
    bolt.scale.set(Math.hypot(to.x-from.x, to.y-from.y) * (flight-tail), style === 'ranged' ? .10 : .28, 1)
    bolt.material.uniforms.tint.value.set(tint)
    bolt.material.uniforms.life.value = .85
  }

  const cuts = Array.from({ length: 2 }, () => {
    const material = new T.ShaderMaterial({
      uniforms: { tint: { value: new T.Color() }, life: { value: 0 } },
      vertexShader: beamMaterial.vertexShader,
      fragmentShader: `varying vec2 vUv;uniform vec3 tint;uniform float life;
        void main(){float x=vUv.x;float taper=max(0.,sin(3.14159*x));
        float d=abs(vUv.y-.19-.62*taper);
        float blade=1.-smoothstep(.012,.08*taper+.014,d);
        float glow=exp(-22.*d)*taper;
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
  const shardGeo = new T.TetrahedronGeometry(0.09, 0)
  const shards = new T.InstancedMesh(
    shardGeo,
    new T.MeshStandardMaterial({
      color: FOIL_SILVER,
      emissive: 0x422483,
      metalness: 0.72,
      roughness: 0.28,
      transparent: true,
      opacity: 1,
    }),
    22,
  )
  shards.frustumCulled = false
  shards.visible = false
  parent.add(shards)
  const fragments = [],
    transform = new T.Object3D()
  let shardLife = 0
  function shock(origin, tint, size = 2.4, shatter = false, shape = 'ring') {
    waveMaterial.uniforms.diamond.value = Number(shape === 'diamond')
    wave.userData.flat = shape === 'ground'
    wave.position.copy(origin)
    wave.position.z += 0.21
    waveSize = size
    waveLife = 0.53
    waveMaterial.uniforms.tint.value.set(tint)
    if (shatter) {
      fragments.length = 0
      shards.visible = true
      shardLife = 0.78
      for (let i = 0; i < shards.count; i++) {
        const angle = rng() * TAU
        fragments.push({
          p: origin.clone(),
          v: vec(Math.cos(angle) * (1 + rng() * 2.8), Math.sin(angle) * (1 + rng() * 2.8), rng() * 1.7),
          r: rng() * 7,
          s: [0.7 + rng() * 1.7, 0.25 + rng() * 0.5, 1 + rng() * 3.3],
        })
      }
    }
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
  function afterimage(origin, scale, angle) {
    ghostLife = 0.48
    ghosts.forEach((g, i) => {
      g.visible = true
      g.position.copy(origin)
      g.position.y += i * 0.19
      g.position.z += 0.16 + i * 0.02
      g.rotation.z = angle + i * 0.078
      g.scale.setScalar(scale)
    })
  }
  function update(dt, pixelRatio) {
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
    lineLife = Math.max(0, lineLife - dt)
    streakMaterial.opacity = lineLife / rayDuration
    ray.visible = lineLife > 0
    beamMaterial.uniforms.life.value = Math.sqrt(lineLife / rayDuration)
    waveLife = Math.max(0, waveLife - dt)
    wave.visible = waveLife > 0
    wave.scale.setScalar(waveSize * (1 - (waveLife / 0.53) ** 2))
    if (wave.userData.flat) wave.scale.y *= .35
    waveMaterial.uniforms.life.value = waveLife / 0.53
    ghostLife = Math.max(0, ghostLife - dt)
    ghosts.forEach((g, i) => {
      g.visible = ghostLife > 0
      g.material.opacity = ((0.36 + i * 0.12) * ghostLife) / 0.48
    })
    if (shardLife > 0) {
      shardLife = Math.max(0, shardLife - dt)
      shards.visible = shardLife > 0
      shards.material.opacity = Math.min(1, shardLife * 4)
      for (let i = 0; i < fragments.length; i++) {
        const f = fragments[i]
        f.p.addScaledVector(f.v, dt)
        f.v.y -= dt * 3.2
        transform.position.copy(f.p)
        transform.rotation.set(f.r + shardLife * 4, i + shardLife * 7, f.r + shardLife * 5)
        transform.scale.set(...f.s)
        transform.updateMatrix()
        shards.setMatrixAt(i, transform.matrix)
      }
      shards.instanceMatrix.needsUpdate = true
    }
    material.uniforms.px.value = pixelRatio
  }
  function reset() {
    bolt.visible = false
    for (const cut of cuts) cut.material.uniforms.life.value = 0
    lifetimes.fill(0)
    sizes.fill(0)
    geometry.attributes.scale.needsUpdate = true
    lineLife = waveLife = ghostLife = shardLife = 0
    shards.visible = false
  }
  return { burst, beam, shock, sparks, slash, projectile, afterimage, reset, update }
}
