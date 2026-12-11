import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { writeFile } from 'node:fs/promises'
import { createPrintCacheRevision } from '../scene/printCacheRevision.mjs'

// Reuse the existing web workspace toolchain for this single-file official plugin.
const require = createRequire(new URL('../../../../web-ui/package.json', import.meta.url))
const { build } = require('esbuild')
const here = fileURLToPath(new URL('.', import.meta.url))
const { metafile, outputFiles } = await build({
  absWorkingDir: here, entryPoints: ['index.mjs'], outfile: 'plugin.mjs',
  platform: 'node', target: 'node22', format: 'esm', bundle: true, charset: 'utf8',
  inject: ['./thumbnailCanvas.mjs'], metafile: true, write: false,
  banner: { js: '// Official game bundle. Rebuild with node games/official/holo-card-arena/server/build.mjs.' },
})

const { revision, assets } = await createPrintCacheRevision(metafile, here, ['../scene/print.js', 'thumbnails.mjs'])
const bundle = outputFiles[0]
await writeFile(bundle.path, bundle.text +
  `\nconst thumbnailPrintRevision = ${JSON.stringify(revision)};\nconst thumbnailAssetVersions = ${JSON.stringify(assets)};\n`)
