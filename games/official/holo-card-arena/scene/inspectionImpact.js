import * as T from 'three'
import { clamp, clearGroup, ease, lerp, mesh, TAU } from './materials.js'
import { cutGlassMaterial } from './impactGlass.js'
import { silverFlipScreen } from './inspectionPrintEffects.js'
import { thunderSeal } from './rInspectionEffect.js'

const travelTime = .20, backHold = .05, flipTime = .36
const strike = .16, edgeHold = .035
const flipStart = travelTime + backHold
const unit = value => clamp(value, 0, 1)
export const impactStarted = edgeAge => edgeAge >= -1e-6

// Hold a painted edge frame even if a slow frame spans the entire 35ms impact.
export function inspectionTurnFrame(clock, dt, reduced) {
  const previous = clock.elapsed
  let elapsed = previous === null ? 0 : previous + Math.min(dt, .08)
  const impact = flipStart + strike
  if (previous < impact && elapsed >= impact + edgeHold) elapsed = impact
  clock.elapsed = elapsed
  const travel = reduced ? 1 : ease(unit(elapsed / travelTime))
  const t = reduced ? flipTime : Math.max(0, elapsed - flipStart)
  const edgeAge = elapsed - impact
  const settle = ease(unit((t - strike - edgeHold) / (flipTime - strike - edgeHold)))
  let angle
  if (t <= .085) angle = Math.PI + .15 * ease(t / .085)
  else if (t < strike) angle = lerp(Math.PI + .15, Math.PI / 2, ease((t - .085) / (strike - .085)))
  else if (t <= strike + edgeHold) angle = Math.PI / 2
  else if (t < .305) angle = lerp(Math.PI / 2, -.12, 1 - (1 - unit((t - strike - edgeHold) / (.305 - strike - edgeHold))) ** 2)
  else angle = lerp(-.12, 0, ease(unit((t - .305) / (flipTime - .305))))
  return {
    direction: clock.direction, travel, flip: settle, edgeAge,
    yaw: clock.direction * (angle + .23 * (1 - travel)),
    light: reduced ? 0 : (1 - settle) * unit(elapsed / .07),
  }
}

// A raised ridge gives each polygon cut faces. Vertex colours remain readable on lightweight renderers.
function facets(points, ridge, colors, thickness = 0) {
  const vertices = [], rgb = []
  const palette = colors.map(color => new T.Color(color))
  points.forEach((point, i) => {
    const next = points[(i + 1) % points.length]
    vertices.push(...point, 0, ...next, 0, ...ridge)
    for (let j = 0; j < 3; j++) rgb.push(...palette[i % palette.length].toArray())
    if (thickness) {
      vertices.push(...next,0, ...point,0, ...point,-thickness,
        ...point,-thickness, ...next,-thickness, ...next,0)
      for (let j = 0; j < 6; j++) rgb.push(...palette[i % palette.length].toArray())
    }
  })
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(vertices, 3))
  geometry.setAttribute('color', new T.Float32BufferAttribute(rgb, 3))
  geometry.computeVertexNormals()
  return geometry
}

const flatVertex = 'varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}'
function printedSheet(parent, width, height, fragment, color, phase) {
  const material = new T.ShaderMaterial({
    vertexShader: flatVertex, fragmentShader: `varying vec2 vUv;uniform vec3 dye;uniform float alpha;uniform float phase;
      void main(){${fragment}
      #include <colorspace_fragment>
      }`,
    uniforms: { dye: { value: new T.Color(color) }, alpha: { value: 1 }, phase: phase ?? { value: 0 } },
    transparent: true, depthWrite: false, side: T.DoubleSide, toneMapped: false,
  })
  return mesh(parent, new T.PlaneGeometry(width, height), material)
}

function offsetPrint(root) {
  const stencil = `
    vec2 p=abs(vUv-.5)*vec2(1.,1.4);
    float edge=max(max(p.x-.485,p.y-.684),(p.x+p.y-1.13)*.707);
    float line=1.-smoothstep(.005,.013,min(abs(edge),abs(edge+.030)));
    float dotDist=length(fract(vUv*vec2(41.,57.))-.5);
    float dots=(1.-smoothstep(.15,.26,dotDist))*(1.-smoothstep(.0,.16,-edge));
    gl_FragColor=vec4(dye,alpha*max(line,dots*.85)*(1.-smoothstep(0.,.014,edge)));`
  const black = printedSheet(root, 1.55, 2.17, stencil, 0x19191e)
  const white = printedSheet(root, 1.55, 2.17, stencil, 0xf9f8f2)
  return p => {
    const offset = .39 * (1 - ease(unit(p / .76)))
    black.position.set(-offset, offset * .20, -.10)
    white.position.set(offset, -offset * .20, -.06)
    black.rotation.z = offset * .10
    white.rotation.z = -black.rotation.z
  }
}

function shieldAfterimage(root, phase) {
  const seal = printedSheet(root, 3.6, 3.6, `
    vec2 p=(vUv-.5)*2.;
    float r=length(p), a=atan(p.y,p.x+.00001);
    float aa=max(.002,fwidth(r));
    float rim=1.-smoothstep(.002,.002+aa,abs(r-.64));
    float tickBand=1.-smoothstep(.014,.014+aa,abs(r-.612));
    float ticks=smoothstep(.78,1.,cos(a*72.))*tickBand;
    float roseRadius=.49+.037*cos(a*8.);
    float rose=1.-smoothstep(.002,.002+aa,abs(abs(r-roseRadius)-.008));
    float sweep=.5+.5*cos(a*2.-phase*4.+.7);
    float haze=exp(-22.*(r-.55)*(r-.55))*(.35+.65*sweep);
    float glow=exp(-20.*abs(abs(p.x)-.15*r))*exp(-4.*r);
    float marks=(rim+ticks+rose)*(.36+.60*pow(sweep,3.));
    float band=smoothstep(.535,.55,r)*(1.-smoothstep(.624,.64,r));
    float brushing=.5+.5*cos(r*480.);
    float lightAxis=cos(a-phase*2.+.5);
    float reflection=exp(-14.*lightAxis*lightAxis);
    vec3 alloy=mix(vec3(.15,.075,.082),dye,.21+.49*sweep+.23*reflection+.06*brushing);
    vec3 pigment=mix(vec3(.19,.071,.21),alloy,clamp(band+marks,0.,1.));
    gl_FragColor=vec4(pigment,alpha*min(.94,marks+.38*band+.19*haze+.28*glow));`,
    0xf8d7ab,phase)
  seal.material.userData.afterglow = true
  seal.position.z = -.51
  return seal
}

function shieldFragments(root, phase) {
  const count = 24
  const shards = new T.InstancedMesh(new T.OctahedronGeometry(1), cutGlassMaterial('CHAMPAGNE', phase), count)
  const pose = new T.Object3D()
  shards.instanceMatrix.setUsage(T.DynamicDrawUsage)
  shards.frustumCulled = false
  shards.position.z = .32
  root.add(shards)
  return p => {
    for (let i = 0; i < count; i++) {
      const side = i % 2 ? 1 : -1
      const seed = ((i * 47 + 11) % 101) / 101
      const level = ((i * 31 + 7) % 97) / 97
      const t = unit((p - seed * .15) / (.72 + level * .22))
      const travel = 1 - (1 - t) ** 2
      const size = .001 + (.024 + .037 * seed) * Math.sin(Math.PI * t) ** .65
      pose.position.set(side * (.11 + seed*.29 + travel*(.57+seed*1.2)),
        (level-.5)*(1.25+travel*1.62) - .20*t*t, -.21+travel*(.40+level*.75))
      pose.rotation.set(seed*5+t*3, level*8-t*4, -side*(.62+seed+t))
      pose.scale.set(size*.48,size*(1.1+seed),size*.30)
      pose.updateMatrix()
      shards.setMatrixAt(i,pose.matrix)
    }
    shards.instanceMatrix.needsUpdate = true
  }
}

function splitShield(root) {
  // Four separate slabs per wing share the jagged centre cut of the assembled shield.
  const sections = [
    [[0,.94],[.59,.83],[.75,.52],[.14,.34],[-.06,.48]],
    [[-.06,.48],[.14,.34],[.75,.52],[.67,-.10],[.09,-.16]],
    [[.09,-.16],[.67,-.10],[.48,-.58],[-.045,-.42]],
    [[-.045,-.42],[.48,-.58],[0,-1.01],[.055,-.71]],
  ]
  const phase = { value: 0 }
  const seal = shieldAfterimage(root, phase)
  const scatter = shieldFragments(root, phase)
  const wings = [], finish = cutGlassMaterial('AMETHYST', phase), trimGold = cutGlassMaterial('CHAMPAGNE', phase)
  const etched = cutGlassMaterial('ENGRAVED_LINER', phase)
  const engraving = new T.LineBasicMaterial({color:0xffdfa3, transparent:true, opacity:.42, depthWrite:false})
  for (const side of [-1, 1]) {
    const wing = new T.Group(), liner = new T.Group()
    root.add(liner, wing)
    for (const [i, polygon] of sections.entries()) {
      const points = polygon.map(([x,y]) => [x > .2 ? side*x : x, y])
      const ridge = [side*(i === 3 ? .14 : .29), [.67,.14,-.36,-.72][i], .14]
      const tones = [0x351744,0x834587,0x4d285e,0xb98ba6,0x291836]
      const plate = facets(points, ridge, tones, .085)
      mesh(wing, plate, finish)
      mesh(liner, plate, etched)
      const rim = points.map(([x,y]) => new T.Vector3(x,y,.012))
      const trim = new T.LineLoop(new T.BufferGeometry().setFromPoints(rim), engraving)
      wing.add(trim)
    }
    // A broad chased border reads at phone size, including the pointed foot.
    const rail = [[0,.94],[.59,.83],[.75,.52],[.67,-.10],[.48,-.58],[0,-1.01]]
    for (let i=1; i<rail.length; i++) {
      const [a,b] = [rail[i-1],rail[i]].map(([x,y]) => [side*x,y])
      const inset = ([x,y]) => [x*.92,y*.94]
      mesh(wing, facets([a,b,inset(b),inset(a)],[(a[0]+b[0])*.482,(a[1]+b[1])*.485,.045],
        [0xffefcb,0xbb9967,0xffe8c6,0xe2bd8b]), trimGold,0,0,.075)
    }
    const crack = [[0,.94],[-.06,.48],[.14,.34],[.09,-.16],[-.045,-.42],[.055,-.71],[0,-1.01]]
    const seam = new T.Shape(crack.map(([x,y]) => new T.Vector2(x,y)))
    for (const [x,y] of crack.slice().reverse()) seam.lineTo(x+side*.028,y)
    mesh(wing, new T.ShapeGeometry(seam), trimGold, 0,0,.115)
    wings.push({wing,liner,side})
  }
  return (p, fade) => {
    phase.value = p + .2*fade
    seal.scale.setScalar(.91 + .29 * ease(p))
    seal.rotation.z = p * .24 + fade * .08
    scatter(p)
    const split = 1 - (1 - p) ** 3
    for (const {wing,liner,side} of wings) {
      wing.position.set(side * (.075 + 1.50 * split), .10 * split, -.18 + .50 * split)
      wing.rotation.set(.08*split, side*(.08+.99*split), -side*.18*split)
      wing.scale.setScalar(1.08 + .20*split)
      const drift = ease(unit((p-.05)/.82))
      liner.position.set(side*(.07+1.32*drift), -.06*drift, -.35-.24*drift)
      liner.rotation.set(-.13*drift,side*(.08+.73*drift),side*.12*drift)
      liner.scale.setScalar(1.02+.18*drift)
    }
  }
}

function opalWindow(root, optics) {
  const jewel = new T.Group(), rings = []
  root.add(jewel)
  const phase = { value: 0 }, finish = cutGlassMaterial('OPAL', phase)
  optics.jewel = jewel
  finish.uniforms.backdrop = optics.backdrop
  const corners = [[0,1.08],[.82,0],[0,-1.08],[-.82,0]]
  const tint = [0xffa5d8,0x88f4fa,0xffe4a4,0xbba3ff]
  corners.forEach((a,i) => {
    const b = corners[(i+1)%4]
    const inside = ([x,y]) => [x*.82,y*.82]
    mesh(jewel,facets([a,b,inside(b),inside(a)],
      [(a[0]+b[0])*.455,(a[1]+b[1])*.455,.13],[tint[i],0xfffcf1,tint[(i+1)%4],0xe9e7fb],.065),finish)
  })
  for (let i=0; i<2; i++) {
    const ring = new T.Group()
    root.add(ring)
    const radius = .88-i*.12
    const [wire, halo, pinFinish] = ['STAR_ORBIT','ORBIT_HALO','ORBIT_STAR'].map(kind => {
      const material = cutGlassMaterial(kind, phase)
      material.uniforms.nearRing = { value: i }
      material.userData.afterglow = true
      material.side = T.FrontSide
      return material
    })
    mesh(ring,new T.TorusGeometry(radius,.015,12,80),wire)
    mesh(ring,new T.TorusGeometry(radius,.034,12,80),halo)
    const star = new T.OctahedronGeometry(.062)
    for (let j=0;j<8;j++) {
      const a = TAU*j/8
      const pin=mesh(ring,star,pinFinish,Math.cos(a)*radius,Math.sin(a)*radius)
      pin.scale.set(.68,1.65,.6)
      pin.rotation.z = a - Math.PI/2
    }
    rings.push(ring)
  }
  return (p, fade) => {
    phase.value = p + .2*fade
    const launch = 1 - (1 - p) ** 2
    jewel.position.z = .26 + 9.6 * launch
    jewel.scale.setScalar(.87 + .39 * launch)
    jewel.rotation.set(.16*(1-launch), -.26*(1-launch), .10*launch)
    rings[0].position.set(-.075*launch,.04*launch,-.44-.88*launch)
    rings[1].position.set(.095*launch,-.035*launch,.12+1.58*launch)
    rings[0].rotation.set(.17 + .54*p, .19 + .5*p, 1.7*p + .24*fade)
    rings[1].rotation.set(-.45 - .40*p, 1.12 - .63*p, -1.85*p - .30*fade)
    for (const ring of rings) ring.scale.setScalar(1.05 + .53 * launch)
  }
}

const editions = [offsetPrint, thunderSeal, silverFlipScreen, splitShield, opalWindow]
const flipScreenSpeed = 1.2
const motionTimes = [.17, .36, .44 / flipScreenSpeed, .395, .40]

export function inspectionImpacts(host) {
  // One reusable set per visited edition, including consecutive cards of the same rarity.
  const cache = new Map()
  const optics = { jewel: null, backdrop: { value: null }, portrait: { value: null } }
  const bufferSize = new T.Vector2()
  let refractionTarget = null
  let active = null, pending = null, handoffAge = 0, age = 0
  function activate(effect) {
    if (active) active.root.visible = false
    optics.portrait.value = null
    active = effect
    if (active) active.root.position.set(0,0,0)
    pending = null
    handoffAge = 0
    age = -Infinity
  }
  const stop = () => activate(null)
  return {
    select(rank) {
      if (!cache.has(rank)) {
        const root = new T.Group(), burst = new T.Group()
        root.add(burst)
        const pose = editions[rank](burst, optics)
        const materials = new Map()
        burst.traverse(node => { if (node.material) materials.set(node.material,node.material.opacity) })
        const blade = printedSheet(root,.24,2.52,`
          vec2 d=abs(vUv-.5)*2.;
          float glow=exp(-d.x*5.)*(1.-smoothstep(.60,1.,d.y));
          gl_FragColor=vec4(mix(dye,vec3(1.),exp(-d.x*17.)),alpha*glow);`,
          [0xf7f5ec,0x9bddff,0xd2d7fa,0xffdfaa,0xb7faff][rank])
        blade.material.opacity = rank === 1 ? .86 : 1
        root.visible = false
        host.add(root)
        const motionTime = motionTimes[rank]
        const highTier = rank >= 3
        const opal = rank === 4
        const flipScreen = rank === 2
        const thunder = rank === 1
        const leadTime = thunder ? .070 : flipScreen ? .065 / flipScreenSpeed : 0
        const handoffTime = opal ? .16 : flipScreen ? .10 / flipScreenSpeed : leadTime ? .10 : 0
        const fadeTime = opal ? .78 : rank === 3 ? .42 : thunder ? .30 : motionTime / 2
        cache.set(rank,{root,burst,blade,pose,materials,motionTime,fadeTime,highTier,opal,flipScreen,thunder,leadTime,handoffTime})
      }
      const next = cache.get(rank)
      if (active?.handoffTime && active.root.visible && active.burst.visible) pending = next
      else activate(next)
    },
    draw(turn, dt, reduced, departingCard, currentCard) {
      if (!active) return
      if (reduced) { stop(); return }
      let handoffAlpha = 1
      if (pending) {
        handoffAge += Math.min(dt,.05)
        if (handoffAge >= active.handoffTime || !turn || turn.edgeAge >= -.075) activate(pending)
        else {
          handoffAlpha = 1 - ease(handoffAge / active.handoffTime)
          if (active.leadTime && departingCard) active.root.position.copy(departingCard.position)
          turn = null
        }
      }
      const {root,burst,blade,pose,materials,motionTime,fadeTime,highTier,opal,flipScreen,thunder,leadTime} = active
      // Keep the afterglow visible across several frames even when rendering is slow.
      age = turn ? turn.edgeAge : age + (highTier || thunder ? Math.min(dt, .05) : dt)
      const fade = unit((age - motionTime / 2) / fadeTime)
      if (fade === 1 || (!turn && age < 0)) { activate(pending); return }
      root.visible = age >= -.075
      if (!root.visible) return
      if (turn) root.scale.x = turn.direction
      // Match the incoming speed at the start of the fade and reach rest at its end.
      const p = (opal || thunder) && fade > 0 ? 1 - .5 * (1-fade) ** (2*fadeTime/motionTime) : unit(age / motionTime)
      burst.visible = impactStarted(age+leadTime)
      if (burst.visible) {
        if (flipScreen) {
          if (!pending) optics.portrait.value = currentCard?.userData.surface?.subject?.value ?? null
          else if (departingCard?.userData.surface?.subject?.value !== optics.portrait.value) optics.portrait.value = null
          burst.visible = !!optics.portrait.value
        }
        if (!pending || opal) pose(age<0 ? age/motionTime : p, ease(fade), turn, currentCard)
        const afterglow = 1 - ease(fade)
        // Fade the rushing frame independently of the slower star orbits.
        const body = opal ? 1 - ease(unit((age - .08) / .38)) : highTier ? 1 - ease(unit(fade / .80)) : afterglow
        if (optics.jewel?.parent === burst) optics.jewel.visible = body > 0
        const leadAlpha = leadTime && age<0 ? ease(unit(1+age/leadTime)) : 1
        for (const [material,base] of materials) {
          const opacity = leadAlpha * handoffAlpha * (material.userData.afterglow ? afterglow : body)
          if (material.isShaderMaterial) material.uniforms.alpha.value = opacity
          else material.opacity = base * opacity
        }
      }
      const yaw = turn ? turn.yaw * turn.direction : 0
      blade.position.set(age < 0 ? -.76 * Math.cos(yaw) : 0,0,.85)
      blade.scale.set(.22 + .96 * (1 - unit(Math.abs(age)/.075)), 1, 1)
      blade.material.uniforms.alpha.value = blade.material.opacity * handoffAlpha * (age < 0 ? unit(1 + age/.075) : 1 - unit(age/.083))
      blade.visible = blade.material.uniforms.alpha.value > 0
      return true
    },
    captureRefraction(renderer, scene, camera) {
      if (!active?.root.visible || !active.burst.visible || !optics.jewel?.visible || optics.jewel.parent !== active.burst) return
      renderer.getDrawingBufferSize(bufferSize)
      const scale = Math.min(.5, 1024 / Math.max(bufferSize.x,bufferSize.y))
      const width = Math.max(1, Math.round(bufferSize.x*scale))
      const height = Math.max(1, Math.round(bufferSize.y*scale))
      if (!refractionTarget) {
        refractionTarget = new T.WebGLRenderTarget(width,height,{ colorSpace:T.LinearSRGBColorSpace })
        optics.backdrop.value = refractionTarget.texture
      } else refractionTarget.setSize(width,height)
      const previousTarget = renderer.getRenderTarget(), shadowUpdate = renderer.shadowMap.autoUpdate
      optics.jewel.visible = false
      try {
        renderer.shadowMap.autoUpdate = false
        renderer.setRenderTarget(refractionTarget)
        renderer.render(scene,camera)
      } finally {
        renderer.setRenderTarget(previousTarget)
        renderer.shadowMap.autoUpdate = shadowUpdate
        optics.jewel.visible = true
      }
    },
    dispose() {
      stop()
      optics.backdrop.value = null
      refractionTarget?.dispose()
      for (const {root} of cache.values()) { root.removeFromParent(); clearGroup(root) }
      cache.clear()
    },
    stop,
  }
}
