import { build } from 'esbuild'
import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const here = fileURLToPath(new URL('.', import.meta.url))
await build({
  absWorkingDir: here,
  entryPoints: ['VelvetMonopolyScene.js'],
  outfile: '../web/VelvetMonopolyScene.js',
  format: 'iife',
  bundle: true,
  loader: { '.webp': 'dataurl' },
  minify: true,
  legalComments: 'none',
  target: 'es2022',
  banner: {
    js: '/*! Velvet Monopoly | Rebuild in scene/ with npm ci && npm run build. Licenses in scene-LICENSE.txt */',
  },
})
const packages = ['three', 'cannon-es', 'gsap', 'troika-three-text', 'troika-three-utils', '@mapbox/tiny-sdf']
const notices = []
for (const pkg of packages) {
  const dir = new URL('node_modules/' + pkg + '/', import.meta.url)
  const metadata = JSON.parse(await readFile(new URL('package.json', dir), 'utf8'))
  const name = pkg === 'gsap' ? 'README.md' : pkg === '@mapbox/tiny-sdf' ? 'LICENSE.txt' : 'LICENSE'
  const file = await readFile(new URL(name, dir), 'utf8')
  notices.push(
    pkg + ' ' + metadata.version + '\n\n' + (pkg === 'gsap' ? file.split('### License').pop() : file).trim(),
  )
}
await writeFile(new URL('../web/scene-LICENSE.txt', import.meta.url), notices.join('\n\n'))
