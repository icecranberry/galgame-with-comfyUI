import { build } from 'esbuild'
import { mkdir, copyFile, appendFile } from 'node:fs/promises'
import { createPrintCacheRevision } from './printCacheRevision.mjs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = fileURLToPath(new URL('.', import.meta.url))
await mkdir(new URL('../web/', import.meta.url), { recursive: true })
const { metafile } = await build({
  absWorkingDir: here,
  // Keep the shared renderer in one chunk. Only load the Canvas stage on demand.
  stdin: { contents: "import * as stage from './stage.js'; window.HoloStage = { ...stage }", resolveDir: here },
  outdir: '../web',
  entryNames: 'scene',
  chunkNames: 'scene-[name]',
  splitting: true,
  bundle: true,
  metafile: true,
  minify: true,
  target: 'es2022',
  // Keep embedded Three.js shaders escaped, including whitespace at line ends.
  supported: { 'template-literal': false },
  format: 'esm',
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
