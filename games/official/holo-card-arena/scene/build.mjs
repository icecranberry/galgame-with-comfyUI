import { build } from 'esbuild'
import { mkdir, copyFile, appendFile } from 'node:fs/promises'
import { createPrintCacheRevision } from './printCacheRevision.mjs'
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
const { revision, assets } = await createPrintCacheRevision(metafile, here)
await appendFile(path.resolve(here, '../web/scene.js'),
  `\nHoloStage.catalogPrintRevision=${JSON.stringify(revision)};\nHoloStage.catalogAssetVersions=${JSON.stringify(assets)};\n`)
await copyFile(
  new URL('node_modules/three/LICENSE', import.meta.url),
  new URL('../web/scene-LICENSE.txt', import.meta.url),
)
