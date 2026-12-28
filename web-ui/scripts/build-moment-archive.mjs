// node web-ui/scripts/build-moment-archive.mjs <output.html> [--index]
import { readFile, readdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import process from 'node:process'
import { build } from 'vite'
import vue from '@vitejs/plugin-vue'
import { dayPattern } from '../src/utils/momentExport/layout.js'
import { createCatalog, publicFolders } from '../src/momentArchive/catalog.js'

const destination = process.argv[2]
if (!destination || !/\.html$/i.test(destination)) throw new Error('请指定输出 HTML 文件路径')
// Only counts go into the offline page. Never include filenames, posts or image bytes.
async function indexDays() {
  const base = dirname(destination)
  const catalog = createCatalog()
  for (const day of await readdir(base, { withFileTypes: true })) {
    if (!day.isDirectory() || !dayPattern.test(day.name)) continue
    for (const child of await readdir(resolve(base, day.name), { withFileTypes: true })) {
      if (child.isFile()) catalog.add([day.name, child.name])
      if (!child.isDirectory() || !publicFolders.includes(child.name)) continue
      const files = await readdir(resolve(base, day.name, child.name), { withFileTypes: true })
      for (const file of files) {
        if (file.isFile()) catalog.add([day.name, child.name, file.name])
      }
    }
  }
  return catalog.rows().map(({ day, counts }) => ({ day, counts }))
}
const index = process.argv.includes('--index') ? await indexDays() : []
const root = fileURLToPath(new URL('../', import.meta.url))
const [{ output }] = await build({
  root, configFile: false, publicDir: false, plugins: [vue()],
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    write: false, cssCodeSplit: false,
    lib: { entry: resolve(root, 'src/momentArchive/main.js'), formats: ['iife'], name: 'MomentArchive' },
  },
})
const script = output.find(item => item.type === 'chunk').code
const style = output.find(item => item.fileName.endsWith('.css')).source
const licenses = await Promise.all(['vue', 'fflate'].map(name => readFile(resolve(root, 'node_modules', name, 'LICENSE'), 'utf8')))
const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'">
<title>图片打包 · 邻舍.EXE</title>
<style>${style}</style>
</head>
<body>
<div id="app"></div>
<noscript>请在支持 JavaScript 的浏览器中打开。</noscript>
<script type="application/json" id="archive-index" data-created="${Date.now()}">${JSON.stringify(index)}</script>
<script>${script.replaceAll(/<\/script/gi, '<\\/script')}</script>
<!-- ${licenses.join('\n')} -->
</body>
</html>`
await writeFile(destination, html, 'utf8')
console.log(destination)
