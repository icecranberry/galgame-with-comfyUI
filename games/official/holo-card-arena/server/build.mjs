import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { readFile, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import path from 'node:path'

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

const digest = createHash('sha256')
const printInputs = Object.keys(metafile.inputs).filter(file =>
  file.startsWith('../scene/') || /^(thumbnail(Canvas|s)\.mjs|\.\.\/classes\.mjs)$/.test(file))
for (const file of printInputs.sort()) digest.update(await readFile(path.resolve(here, file)))
const bundle = outputFiles[0]
await writeFile(bundle.path, bundle.text + '\nconst thumbnailPrintRevision = "' + digest.digest('hex') + '"\n')
