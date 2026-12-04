import { build } from 'esbuild'
import { copyFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url))
const options = {
  bundle: true,
  minify: true,
  target: 'es2022',
  legalComments: 'none',
  banner: {
    js: '/*! Velvet Monopoly. Includes XState 5.24.0, see xstate.LICENSE.txt. Rebuild in engine-build with npm ci && npm run build. */',
  },
}
await build({
  ...options,
  entryPoints: [path('phase.mjs')],
  outfile: path('../web/engine/phase.js'),
  format: 'esm',
})
await build({
  ...options,
  entryPoints: [path('../web/engine/index.js')],
  outfile: path('../web/engine/velvet-engine.js'),
  format: 'iife',
  globalName: 'VelvetEngine',
})
await copyFile(path('node_modules/xstate/LICENSE'), path('../web/engine/xstate.LICENSE.txt'))
