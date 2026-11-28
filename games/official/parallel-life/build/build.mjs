import { build as bundle } from 'esbuild'
import { build as viteBuild } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath } from 'node:url'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
const here = fileURLToPath(new URL('.', import.meta.url))
const file = (relative) => fileURLToPath(new URL(relative, import.meta.url))
if (process.platform === 'win32') {
  // As in the host UI build, keep esbuild's temporary output on the project volume.
  const temp = file('node_modules/.cache/esbuild-temp/')
  await mkdir(temp, { recursive: true })
  process.env.TEMP = process.env.TMP = temp
}
await bundle({
  entryPoints: [file('plugin.js')],
  platform: 'node',
  format: 'esm',
  target: 'node22',
  bundle: true,
  charset: 'utf8',
  outfile: file('../server/index.mjs'),
  banner: { js: '// Compiled official game plugin. Sources: build/plugin.js, story.js and engine.js.' }
})
await viteBuild({
  root: here,
  configFile: false,
  publicDir: false,
  plugins: [vue()],
  resolve: {
    alias: [
      { find: /^troika-worker-utils$/, replacement: file('textOnMainThread.js') },
      { find: /^webgl-sdf-generator$/, replacement: file('labelSdf.js') }
    ]
  },
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    emptyOutDir: false,
    outDir: file('../web/vendor/'),
    target: 'es2022',
    lib: { entry: file('main.js'), name: 'ParallelLife', formats: ['iife'], fileName: () => 'game.js' },
    rollupOptions: { output: { inlineDynamicImports: true } },
    reportCompressedSize: false
  }
})
const normalize = (contents) => contents.replace(/[ \t]+(?=\r?$)/gm, '')
const browserBundle = file('../web/vendor/game.js')
await writeFile(browserBundle, normalize(await readFile(browserBundle, 'utf8')))
const names = [
  'three',
  'cannon-es',
  'troika-three-text',
  'troika-three-utils',
  'troika-worker-utils',
  'webgl-sdf-generator',
  'bidi-js',
  'gsap',
  'html-to-image',
  'vue',
  '@vue/runtime-core',
  '@vue/runtime-dom',
  '@vue/reactivity',
  '@vue/shared'
]
const licenses = []
for (const name of names) {
  const before = licenses.length
  for (const filename of ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'LICENSE.MD']) {
    try {
      licenses.push(name + '\n' + (await readFile(file('node_modules/' + name + '/' + filename), 'utf8')).trim())
      break
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
    }
  }
  if (licenses.length === before) {
    const pkg = JSON.parse(await readFile(file('node_modules/' + name + '/package.json'), 'utf8'))
    licenses.push(name + ' ' + pkg.version + '\n' + pkg.license)
  }
}
licenses.push(
  'Moon Stars Kai, subset for shrine labels\n' +
    (await readFile(file('../../../../web-ui/public/licenses/moon-stars-kai.txt'), 'utf8'))
)
await writeFile(file('../web/vendor/LICENSE.txt'), normalize(licenses.join('\n\n')))
