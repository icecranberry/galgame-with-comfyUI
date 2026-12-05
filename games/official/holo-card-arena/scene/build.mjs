import { build } from 'esbuild'
import { mkdir, copyFile, appendFile, readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = fileURLToPath(new URL('.', import.meta.url))
await mkdir(new URL('../web/', import.meta.url), { recursive: true })
const { metafile } = await build({
  absWorkingDir: here,
  entryPoints: ['stage.js'],
  outfile: '../web/scene.js',
  bundle: true,
  metafile: true,
  minify: true,
  target: 'es2022',
  format: 'iife',
  globalName: 'HoloStage',
  legalComments: 'none',
  banner: {
    js: '/*! 嘶啦！闪卡对决 | Three.js r176 | see scene-LICENSE.txt | rebuild with npm ci && npm run build in scene/ */',
  },
})
// Include only print dependencies and the bundled art used to compose fronts.
const inputs = new Set()
function visit(file) {
  if (inputs.has(file)) return
  inputs.add(file)
  for (const dep of metafile.inputs[file].imports) if (!dep.external) visit(dep.path)
}
visit('print.js')
const assets = ['street/deck-display.woff2', ...['saber','caster','shielder','ranger','ex'].map(id => 'street/' + id + '.png'),
  ...[1,2,3,4].map(id => 'series-' + id + '.webp')]
const digest = createHash('sha256')
for (const file of [...inputs].sort().concat(assets.map(name => '../web/assets/' + name))) {
  digest.update(await readFile(path.resolve(here, file)))
}
await appendFile(path.resolve(here, '../web/scene.js'), '\nHoloStage.catalogPrintRevision="' + digest.digest('hex') + '";\n')
await copyFile(
  new URL('node_modules/three/LICENSE', import.meta.url),
  new URL('../web/scene-LICENSE.txt', import.meta.url),
)
