import { Group, Mesh } from 'three'

// Queue programs against the actual render target, lights and shadow settings.
// Passing the live content as a second scene would count the pack lights twice.
// The proxies borrow the real materials, so their programs survive until disposal.
export function createProgramWarmup(renderer, camera, scene) {
  const gl = renderer.getContext()
  const parallel = gl.getExtension('KHR_parallel_shader_compile')
  let pending

  function cancel() {
    if (!pending) return
    clearTimeout(pending.timer)
    pending.resolve()
    pending = null
  }

  function compile(root, target, shadows, fades) {
    cancel()
    if (!parallel || gl.isContextLost()) return
    const previous = renderer.getRenderTarget()
    const previousShadows = renderer.shadowMap.enabled
    const group = new Group()
    const programs = new Set()
    try {
      renderer.shadowMap.enabled = shadows
      renderer.setRenderTarget(target)
      root.traverse(node => {
        if (node.isMesh && !node.isInstancedMesh) group.add(new Mesh(node.geometry, node.material))
      })
      // The seal and wrapper become transparent on exit. Compile that variant
      // before the opaque one, restoring the real materials before any draw.
      const changing = fades?.filter(f => !f.material.transparent)
      if (changing?.length) {
        try {
          for (const { material } of changing) material.transparent = true
          renderer.compile(group, camera, scene)
        } finally {
          for (const { material } of changing) {
            material.transparent = false
            material.needsUpdate = true
          }
        }
      }
      // Three r176's compileAsync polls material.currentProgram even after that
      // material is disposed. Poll the linked programs instead so navigation can
      // cancel immediately, including both sides of a double-sided material.
      for (const material of renderer.compile(group, camera, scene)) {
        const variants = renderer.properties.get(material).programs
        if (variants) for (const program of variants.values()) programs.add(program)
      }
    } catch {
      // Optional warmup must never prevent the ordinary render path.
      return
    } finally {
      renderer.shadowMap.enabled = previousShadows
      renderer.setRenderTarget(previous)
    }
    const deadline = performance.now() + 4000
    let resolve
    const ready = new Promise(done => { resolve = done })
    pending = { ready, resolve }
    function poll() {
      if (!pending || pending.ready !== ready) return
      if (gl.isContextLost() || performance.now() >= deadline) return cancel()
      try {
        for (const entry of programs) {
          if (!entry.program || gl.getProgramParameter(entry.program, parallel.COMPLETION_STATUS_KHR)) {
            programs.delete(entry)
          }
        }
      } catch { return cancel() }
      if (!programs.size) return cancel()
      pending.timer = setTimeout(poll, 12)
    }
    poll()
  }
  return { compile, cancel, get pending() { return pending?.ready } }
}
