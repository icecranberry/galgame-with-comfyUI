import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

// Reuse the existing web workspace toolchain for this single-file official plugin.
const require = createRequire(new URL('../../../../web-ui/package.json', import.meta.url))
const { build } = require('esbuild')
const here = fileURLToPath(new URL('.', import.meta.url))
await build({
  absWorkingDir: here, entryPoints: ['index.mjs'], outfile: 'plugin.mjs',
  platform: 'node', target: 'node22', format: 'esm', bundle: true, charset: 'utf8',
  banner: { js: '// Official game bundle. Rebuild with node games/official/holo-card-arena/server/build.mjs.' },
})
