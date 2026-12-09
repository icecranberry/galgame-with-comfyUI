import * as T from 'three'

// Shared by the stage light, bevel response and projected contact shadow.
export const deskKeyPosition = [-3.8, 5, 7]
const keyDirection = new T.Vector3(...deskKeyPosition).normalize()
const inverse = new T.Quaternion()

export function createDeskFinish(card) {
  const materials = new Set()
  card.traverse(node => {
    if (node.material?.isMeshPhysicalMaterial) materials.add(node.material)
  })
  for (const material of materials) {
    material.envMapIntensity = .62
    material.roughness = Math.max(material.roughness, .42)
    material.clearcoat = Math.min(material.clearcoat, .24)
    material.clearcoatRoughness = .36
    const compile = material.onBeforeCompile
    const cacheKey = material.customProgramCacheKey()
    material.onBeforeCompile = shader => {
      compile.call(material, shader)
      shader.uniforms.deskKeyDirection = { value: keyDirection }
      shader.vertexShader = 'varying vec3 vDeskNormal;\n' + shader.vertexShader
      shader.vertexShader = shader.vertexShader.replace('#include <defaultnormal_vertex>', `
        #include <defaultnormal_vertex>
        vDeskNormal = inverseTransformDirection(transformedNormal, viewMatrix);
      `)
      shader.fragmentShader = 'varying vec3 vDeskNormal; uniform vec3 deskKeyDirection;\n' + shader.fragmentShader
      shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
        float deskFacing = dot(normalize(vDeskNormal), deskKeyDirection);
        float deskEdgeLight = smoothstep(-.25, .85, deskFacing);
        // Existing foil hues stay on the physical bevel. The light-facing edge
        // catches a narrow warm glint; the other edges stop forming a white frame.
        outgoingLight *= mix(.58, 1.04, deskEdgeLight);
        outgoingLight += vec3(1., .96, .88) * pow(max(deskFacing, 0.), 10.) * .07;
        #include <opaque_fragment>
      `)
    }
    material.customProgramCacheKey = () => cacheKey + '-desk-key-v1'
  }

  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      lightDirection: { value: keyDirection.clone() },
      hover: { value: 0 },
      ink: { value: new T.Color('#302a39') },
    },
    vertexShader: `
      varying vec2 vShadowPoint;
      void main() {
        vShadowPoint = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: `
      varying vec2 vShadowPoint;
      uniform vec3 lightDirection;
      uniform float hover;
      uniform vec3 ink;
      float cardDistance(vec2 p) {
        vec2 q = abs(p) - vec2(.775 - .065, 1.085 - .065);
        return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - .065;
      }
      void main() {
        vec2 shift = -lightDirection.xy / max(.35, lightDirection.z) * (.065 + hover * .012);
        float contact = 1. - smoothstep(-.006, .017 + hover * .003,
          cardDistance(vShadowPoint - shift * .24));
        float soft = 1. - smoothstep(-.018, .070 + hover * .008,
          cardDistance(vShadowPoint - shift));
        float alpha = 1. - (1. - contact * .23) * (1. - soft * .16);
        gl_FragColor = vec4(ink, alpha * (1. - hover * .10));
      }
    `,
  })
  // Stay inside the same depth clearance as the previous shadow; no change
  // to the card pose, hover lift or collision bounds.
  const shadow = new T.Mesh(new T.PlaneGeometry(2.07, 2.71), material)
  shadow.position.z = -.065
  shadow.raycast = () => {}
  card.add(shadow)
  updateDeskFinish(card, shadow, 0)
  return shadow
}

export function updateDeskFinish(card, shadow, hover) {
  inverse.copy(card.quaternion).invert()
  shadow.material.uniforms.lightDirection.value.copy(keyDirection).applyQuaternion(inverse)
  shadow.material.uniforms.hover.value = hover
}

// Canvas fallback uses the same upper-left source. These screen-space shadow
// offsets do not rotate with the card, so all five prints share a single light.
export function paintDeskShadow(c, x, y, width, height, angle) {
  const unit = Math.abs(width) / 1.55
  for (const [blur, dx, dy, alpha] of [[.052, .030, .036, .16], [.013, .008, .010, .23]]) {
    c.save()
    c.translate(x, y)
    c.rotate(angle)
    c.shadowColor = `rgba(48,42,57,${alpha})`
    c.shadowBlur = unit * blur
    c.shadowOffsetX = unit * dx
    c.shadowOffsetY = unit * dy
    c.fillStyle = '#302a39'
    c.beginPath()
    c.roundRect(-width / 2, -height / 2, width, height, unit * .065)
    c.fill()
    c.restore()
  }
}

export function paintDeskEdge(c, x, y, width, height, angle, metallic) {
  c.save()
  // Create the gradient in screen space before rotating the card outline.
  const light = c.createLinearGradient(x - width / 2, y - height / 2, x + width / 2, y + height / 2)
  light.addColorStop(0, metallic ? 'rgba(255,249,235,.42)' : 'rgba(255,249,235,.18)')
  light.addColorStop(.48, 'rgba(255,249,235,.09)')
  light.addColorStop(1, 'rgba(255,249,235,0)')
  c.translate(x, y)
  c.rotate(angle)
  c.strokeStyle = light
  c.lineWidth = Math.max(.6, Math.abs(width) * .0025)
  const inset = c.lineWidth / 2
  c.beginPath()
  c.roundRect(-width / 2 + inset, -height / 2 + inset, width - inset * 2, height - inset * 2, Math.abs(width) / 1.55 * .065)
  c.stroke()
  c.restore()
}
