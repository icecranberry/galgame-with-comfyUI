import * as T from 'three'
import { movingPart } from './miniatureMotion.js'

function plinth(a, p, width = 0.75, depth = 0.52) {
  a.bevelBlock(p, width, depth, 0.067, 0.1, 0.018, a.warmStone, 0, 0.034, 0)
}

function kiosk(a, p, awning) {
  plinth(a, p)
  a.box(p, 0.59, 0.33, 0.33, a.porcelain, 0, 0.222, -0.02, 0.043, 3)
  a.box(p, 0.494, 0.19, 0.025, a.ink, 0, 0.257, 0.15, 0.018, 2)
  a.box(p, 0.59, 0.034, 0.12, a.wood, 0, 0.168, 0.174, 0.012, 2)
  a.scallopedAwning(p, 0, 0.414, 0.083, 0.68, 0.255, awning, a.ivory, 6)
  for (const x of [-0.26, 0.26]) {
    a.rod(p, [x, 0.287, 0.14], [x, 0.392, 0.19], 0.008, a.gold)
  }
}

function enamelBottle(a, p, x, y, z, tint, height) {
  a.lathe(p, [[0.023, 0], [0.028, 0.007], [0.026, height * 0.67],
    [0.013, height * 0.81], [0.011, height]], tint, x, y, z, 12)
  a.cylinder(p, 0.015, 0.013, 0.016, a.gold, x, y + height, z, 8)
}

function nightMarket(a, p) {
  kiosk(a, p, a.glaze('#e77b94'))
  const bottles = [a.turquoise, a.glaze('#ebae61'), a.glaze('#d5849c')]
  for (const [i, height] of [0.095, 0.071, 0.119, 0.088].entries()) {
    enamelBottle(a, p, i * 0.083 - 0.149, 0.187, 0.177, bottles[i % 3], height)
  }
  const mount = movingPart(p, 0, 0.527, -0.032, (display, t) => { display.rotation.y = t * 0.72 })
  a.ring(mount, 0.107, 0.013, a.gold, 0, 0.033, 0, false)
  a.gem(mount, 0.078, a.glaze('#de739d'), 0, 0.027, 0)
  a.cylinder(p, 0.032, 0.051, 0.068, a.gold, 0, 0.448, -0.032, 12)
}

function newsstand(a, p) {
  kiosk(a, p, a.glaze('#ec887b'))
  a.box(p, 0.5, 0.095, 0.08, a.glaze('#b96753'), 0, 0.154, 0.209, 0.016, 2)
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 0.137
    a.box(p, 0.119, 0.096, 0.014, a.ivory, x, 0.216, 0.215)
    a.box(p, 0.086, 0.011, 0.006, a.ink, x, 0.247, 0.226)
    a.box(p, 0.041, 0.039, 0.006, i === 1 ? a.turquoise : a.clay, x - 0.022, 0.21, 0.226)
    for (const dy of [0, 0.017, 0.032]) a.box(p, 0.035, 0.005, 0.006, a.wood, x + 0.024, 0.195 + dy, 0.226)
  }
  for (const x of [-0.213, 0.213]) a.cylinder(p, 0.012, 0.016, 0.246, a.wood, x, 0.486, -0.018, 8)
  const board = movingPart(p, 0, 0.565, -0.018, (panel, t) => {
    panel.rotation.x = (Math.cos(t * 0.56 + 0.85) + 1) * 0.13 - 0.075
  })
  a.box(board, 0.414, 0.148, 0.049, a.glaze('#b96753'), 0, 0, 0, 0.018, 3)
  a.box(board, 0.369, 0.113, 0.017, a.ivory, 0, 0, 0.028, 0.009, 2)
  a.box(board, 0.093, 0.072, 0.009, a.glaze('#e98590'), -0.115, -0.001, 0.038)
  a.box(board, 0.191, 0.019, 0.009, a.ink, 0.053, 0.019, 0.038)
  a.box(board, 0.132, 0.009, 0.009, a.wood, 0.023, -0.016, 0.038)
}

function perfumeVault(a, p) {
  plinth(a, p)
  const amber = a.glaze('#d7964c')
  a.box(p, 0.535, 0.23, 0.363, amber, 0, 0.185, 0, 0.035, 3)
  a.box(p, 0.454, 0.017, 0.296, a.glaze('#a45265'), 0, 0.305, 0, 0.014, 2)
  for (const x of [-0.19, 0.19]) a.box(p, 0.048, 0.213, 0.369, a.gold, x, 0.188, 0, 0.009, 2)
  for (let i = 0; i < 3; i++) a.cylinder(p, 0.054, 0.054, 0.016, a.gold, -0.112 + i * 0.089, 0.319, 0.068, 16)
  a.gem(p, 0.067, a.glaze('#ef96aa'), 0.094, 0.348, -0.03)
  const lid = movingPart(p, 0, 0.31, -0.181, (part, t) => {
    part.rotation.x = -0.31 - 0.67 * T.MathUtils.smoothstep(Math.sin(t * 0.68), -0.65, 0.7)
  })
  a.box(lid, 0.553, 0.093, 0.366, amber, 0, 0.0465, 0.181, 0.036, 3)
  for (const x of [-0.19, 0.19]) a.box(lid, 0.047, 0.097, 0.367, a.gold, x, 0.0465, 0.181, 0.013, 2)
  a.box(lid, 0.086, 0.069, 0.027, a.gold, 0, 0.011, 0.369, 0.015, 2)
}

function taxScales(a, p) {
  kiosk(a, p, a.glaze('#4dabc9'))
  // Bound ledgers on the tax counter, and a porcelain stamp pad.
  for (const [i, h] of [0.08, 0.11, 0.092].entries()) {
    a.box(p, 0.039, h, 0.045, i === 1 ? a.clay : a.turquoise, -0.177 + i * 0.047, 0.185 + h / 2, 0.176, 0.005, 2)
    a.box(p, 0.026, 0.007, 0.006, a.ivory, -0.177 + i * 0.047, 0.196 + h * 0.62, 0.201)
  }
  a.box(p, 0.092, 0.021, 0.052, a.ivory, 0.134, 0.195, 0.178, 0.009, 2)
  a.cylinder(p, 0.013, 0.025, 0.051, a.wood, 0.134, 0.226, 0.178, 10)
  a.lathe(p, [[0.068, 0], [0.077, 0.016], [0.031, 0.038], [0.017, 0.153], [0.032, 0.172]], a.gold, 0, 0.406, -0.033, 14)
  a.orb(p, 0.034, a.turquoise, 0, 0.607, -0.033)
  const beam = movingPart(p, 0, 0.581, -0.033, (part, t) => { part.rotation.z = 0.147 * Math.sin(t * 1.25) })
  a.rod(beam, [-0.205, 0.01, 0], [0.205, 0.01, 0], 0.012, a.gold)
  for (const s of [-1, 1]) {
    const x = s * 0.19
    for (const dz of [-0.048, 0.048]) a.rod(beam, [x, 0.014, 0], [x, -0.103, dz], 0.005, a.wood)
    a.lathe(beam, [[0.005, 0], [0.043, 0.007], [0.069, 0.031], [0.069, 0.039], [0.034, 0.02]], a.gold, x, -0.138, 0, 14)
  }
}

function roseGazebo(a, p) {
  plinth(a, p)
  a.cylinder(p, 0.244, 0.264, 0.302, a.porcelain, 0, 0.218, 0, 24)
  for (const phi of [-0.97, 0, 0.97]) {
    const x = Math.sin(phi) * 0.246, z = Math.cos(phi) * 0.246
    a.archedWindow(p, x, 0.222, z, 0.118, 0.172, a.seaGlass, a.gold, phi)
  }
  a.cylinder(p, 0.283, 0.304, 0.06, a.glaze('#d57d9c'), 0, 0.389, 0, 24)
  const rose = movingPart(p, 0, 0.409, 0, (flower, t) => { flower.rotation.y = t * 0.19 })
  for (let i = 0; i < 9; i++) {
    const outer = i < 5, count = outer ? 5 : 4, angle = (i * Math.PI * 2) / count + (outer ? 0 : 0.36)
    const r = outer ? 0.124 : 0.058
    const petal = a.orb(rose, outer ? 0.128 : 0.091, outer ? a.glaze('#ed96a9') : a.glaze('#d86b8e'),
      Math.sin(angle) * r, outer ? 0.073 : 0.13, Math.cos(angle) * r)
    petal.rotation.order = 'YXZ'
    petal.rotation.y = angle
    petal.rotation.x = outer ? 0.58 : 0.22
    petal.scale.set(0.87, 1.09, 0.43)
  }
  a.orb(rose, 0.049, a.gold, 0, 0.164, 0)
}

function cabaretStage(a, p) {
  plinth(a, p)
  const lacquer = a.glaze('#d96383')
  a.cylinder(p, 0.3, 0.324, 0.14, lacquer, 0, 0.141, 0, 26)
  a.ring(p, 0.297, 0.014, a.gold, 0, 0.211, 0)
  a.box(p, 0.263, 0.045, 0.118, a.wood, 0, 0.096, 0.25, 0.014, 2)
  for (const s of [-1, 1]) {
    a.rod(p, [s * 0.228, 0.2, -0.103], [s * 0.228, 0.482, -0.103], 0.015, a.gold)
    const lamp = movingPart(p, s * 0.228, 0.483, -0.103, (light, t) => {
      light.rotation.y = -s * 0.62 + Math.sin(t * 0.71 + s) * 0.48
      light.rotation.x = -0.29
    })
    a.cylinder(lamp, 0.044, 0.058, 0.1, a.ink, 0, 0, 0, 14).rotation.x = Math.PI / 2
    a.cylinder(lamp, 0.043, 0.042, 0.025, a.warmGlass, 0, 0, 0.052, 16).rotation.x = Math.PI / 2
  }
  a.rod(p, [-0.23, 0.453, -0.117], [0.23, 0.453, -0.117], 0.012, a.gold)
  for (const x of [-0.177, -0.124, 0.124, 0.177]) a.orb(p, 0.063, lacquer, x, 0.333, -0.12).scale.set(0.66, 1.92, 0.57)
  a.cylinder(p, 0.051, 0.073, 0.06, a.ivory, 0, 0.241, 0, 16)
  a.gem(p, 0.072, a.glaze('#e97ca4'), 0, 0.321, 0)
}

function dividendBank(a, p) {
  kiosk(a, p, a.glaze('#ebb25c'))
  a.box(p, 0.306, 0.154, 0.01, a.turquoise, 0, 0.259, 0.165, 0.003, 2)
  a.cylinder(p, 0.044, 0.044, 0.008, a.gold, -0.105, 0.246, 0.174, 14).rotation.x = Math.PI / 2
  for (const x of [-0.165, -0.082, 0, 0.082, 0.165]) a.cylinder(p, 0.006, 0.006, 0.155, a.gold, x, 0.258, 0.169, 6)
  a.cylinder(p, 0.134, 0.158, 0.046, a.wood, 0, 0.424, -0.033, 20)
  const coin = movingPart(p, 0, 0.583, -0.033, (part, t) => { part.rotation.y = t * 0.65 })
  a.cylinder(coin, 0.146, 0.146, 0.042, a.gold, 0, 0, 0, 24).rotation.x = Math.PI / 2
  for (const s of [-1, 1]) {
    a.ring(coin, 0.118, 0.011, a.clay, 0, 0, 0.022 * s, false)
    a.prism(coin, [[0, 0.078], [0.05, 0], [0, -0.078], [-0.05, 0]], 0.012, a.ivory, 0, 0, 0.024 * s, 0.004, 2)
  }
}

function photoBooth(a, p) {
  plinth(a, p)
  a.box(p, 0.582, 0.368, 0.294, a.glaze('#e98b9e'), 0, 0.276, 0, 0.067, 3)
  a.box(p, 0.547, 0.085, 0.27, a.ivory, 0, 0.419, 0, 0.028, 3)
  a.box(p, 0.157, 0.085, 0.119, a.ink, -0.147, 0.475, 0, 0.018, 3)
  a.box(p, 0.101, 0.048, 0.016, a.seaGlass, -0.147, 0.479, 0.066, 0.009, 2)
  a.cylinder(p, 0.035, 0.042, 0.046, a.gold, 0.159, 0.475, -0.012, 12)
  for (const [r, depth, z, mat] of [[0.12, 0.06, 0.156, a.ink], [0.104, 0.051, 0.199, a.gold], [0.078, 0.028, 0.227, a.turquoise]]) {
    a.cylinder(p, r, r, depth, mat, 0.008, 0.296, z, 24).rotation.x = Math.PI / 2
  }
  a.orb(p, 0.021, a.ivory, -0.019, 0.321, 0.244).scale.z = 0.36
  a.box(p, 0.297, 0.025, 0.029, a.ink, -0.014, 0.137, 0.153, 0.009, 2)
  const print = movingPart(p, -0.014, 0.133, 0.135, (paper, t) => {
    const eject = T.MathUtils.smoothstep(Math.sin(t * 0.83 + 0.7), -0.54, 0.72)
    paper.position.z = 0.052 + 0.125 * eject
    paper.rotation.x = 0.28
  })
  a.box(print, 0.19, 0.009, 0.167, a.ivory, 0, 0, 0.045, 0.002, 2)
  a.box(print, 0.15, 0.006, 0.108, a.turquoise, 0, 0.006, 0.04)
  a.cylinder(print, 0.029, 0.03, 0.006, a.gold, -0.026, 0.011, 0.029, 12)
}

function auction(a, p) {
  plinth(a, p)
  a.cylinder(p, 0.244, 0.263, 0.23, a.glaze('#9874bc'), 0, 0.182, 0, 22)
  a.ring(p, 0.244, 0.013, a.gold, 0, 0.294, 0)
  a.cylinder(p, 0.093, 0.111, 0.035, a.wood, -0.103, 0.316, 0.01, 18)
  a.gem(p, 0.059, a.glaze('#ee9db4'), -0.103, 0.388, 0.01)
  const cloche = a.orb(p, 0.099, a.glass, -0.103, 0.394, 0.01)
  cloche.scale.y = 1.15
  a.orb(p, 0.021, a.gold, -0.103, 0.52, 0.01)
  a.cylinder(p, 0.06, 0.068, 0.026, a.wood, 0.112, 0.311, 0.066, 18)
  a.rod(p, [0.128, 0.304, -0.134], [0.128, 0.372, -0.134], 0.016, a.gold)
  const gavel = movingPart(p, 0.128, 0.363, -0.134, (part, t) => {
    const lift = T.MathUtils.smoothstep(Math.cos(t * 1.36 + 0.5), -0.78, 0.32)
    part.rotation.x = -0.83 * lift
  })
  a.rod(gavel, [0, 0, -0.024], [0, 0.006, 0.202], 0.014, a.wood, 0.012)
  a.cylinder(gavel, 0.045, 0.047, 0.089, a.gold, 0, 0.009, 0.202, 14)
}

function exchange(a, p) {
  plinth(a, p)
  const coral = a.glaze('#ef89a0')
  for (const s of [-1, 1]) {
    a.cylinder(p, 0.121, 0.136, 0.195, s === -1 ? coral : a.turquoise, s * 0.18, 0.166, 0, 16)
    a.ring(p, 0.115, 0.013, a.gold, s * 0.18, 0.265, 0)
  }
  a.object(p, a.geom('exchange-back-arch', () => new T.TorusGeometry(0.215, 0.015, 7, 20, Math.PI)), a.gold, 0, 0.29, -0.09)
  const tray = movingPart(p, 0, 0.329, 0, (part, t) => {
    const travel = T.MathUtils.smoothstep(Math.sin(t * 0.58), -0.58, 0.58)
    part.rotation.y = travel * Math.PI
    part.position.y = 0.323 + Math.sin(travel * Math.PI) * 0.084
  })
  a.gem(tray, 0.062, a.turquoise, -0.18, 0, 0)
  a.gem(tray, 0.062, coral, 0.18, 0, 0)
}

function fortuneGift(a, p) {
  plinth(a, p, 0.68, 0.52)
  const yellow = a.glaze('#e9aa58')
  a.box(p, 0.433, 0.253, 0.361, yellow, 0, 0.195, 0, 0.039, 3)
  a.box(p, 0.067, 0.251, 0.367, a.ivory, 0, 0.193, 0, 0.012, 2)
  a.box(p, 0.378, 0.009, 0.315, a.glaze('#bd795a'), 0, 0.326, 0, 0.003, 2)
  const note = a.box(p, 0.197, 0.074, 0.02, a.ivory, 0, 0.334, -0.038, 0.009, 2)
  note.rotation.z = -0.16
  const lid = movingPart(p, 0, 0.348, -0.176, (part, t) => {
    part.rotation.x = -0.34 * T.MathUtils.smoothstep(Math.sin(t * 0.86 + 2), -0.05, 0.85)
  })
  a.box(lid, 0.474, 0.073, 0.403, yellow, 0, 0, 0.176, 0.019, 3)
  a.box(lid, 0.478, 0.076, 0.058, a.ivory, 0, 0.001, 0.176, 0.009, 2)
  a.box(lid, 0.068, 0.076, 0.408, a.ivory, 0, 0.001, 0.176, 0.009, 2)
  for (const s of [-1, 1]) {
    const loop = a.ring(lid, 0.058, 0.015, a.ivory, s * 0.06, 0.091, 0.174, false)
    loop.rotation.z = s * 0.51
    loop.scale.x = 1.21
  }
  a.orb(lid, 0.026, a.gold, 0, 0.064, 0.18)
}

export const streetStalls = new Map([
  [2, nightMarket], [4, newsstand], [6, perfumeVault], [9, taxScales],
  [11, roseGazebo], [13, cabaretStage], [16, fortuneGift], [18, dividendBank],
  [20, photoBooth], [25, auction], [27, exchange],
])
