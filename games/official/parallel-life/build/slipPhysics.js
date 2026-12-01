import { Body, Box, Material, Plane, Vec3, World } from 'cannon-es'

const bamboo = new Material({ friction: .65, restitution: .36 })

export function createSlipWorld() {
  const world = new World({ gravity: new Vec3(0, -17, 0), allowSleep: true })
  world.solver.iterations = 12
  const table = new Body({ mass: 0, shape: new Plane(), material: new Material({ friction: .85, restitution: .28 }) })
  table.quaternion.setFromEuler(-Math.PI / 2, 0, 0)
  world.addBody(table)
  return world
}

// The long axis is local Y. Ink is on local +Z, so the same pose drives both renderers.
export function createSlipBody(world, position, quaternion, velocity, angularVelocity) {
  const body = new Body({
    mass: .042,
    shape: new Box(new Vec3(.1725, 1.09, .043)),
    material: bamboo,
    linearDamping: .10,
    angularDamping: .18,
    sleepSpeedLimit: .18,
    sleepTimeLimit: .18
  })
  body.position.copy(position)
  body.quaternion.copy(quaternion)
  if (velocity) body.velocity.copy(velocity)
  if (angularVelocity) body.angularVelocity.copy(angularVelocity)
  world.addBody(body)
  return body
}
