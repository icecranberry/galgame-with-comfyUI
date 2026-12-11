import { createHash } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import path from 'node:path'

export async function createPrintCacheRevision(metafile, cwd, entries = ['print.js']) {
  const inputs = new Set()
  function visit(file) {
    if (inputs.has(file)) return
    inputs.add(file)
    for (const dependency of metafile.inputs[file].imports) {
      if (!dependency.external) visit(dependency.path)
    }
  }
  entries.forEach(visit)
  const root = path.resolve(cwd, '..')
  const assetsDir = path.resolve(root, 'web/assets')
  const digest = createHash('sha256').update('first-frame-pixels-v2\0')
  // Stable across checkout locations and Windows/Unix line endings. Only the
  // actual print dependency graph and shared font invalidate all printed faces.
  const sources = [...inputs].map(file => path.resolve(cwd, file))
    .map(file => ({ file, name: path.relative(root, file).replaceAll('\\', '/') }))
    .sort((a, b) => a.name.localeCompare(b.name))
  for (const { file, name } of sources) {
    digest.update(name + '\0').update((await readFile(file, 'utf8')).replace(/\r\n/g, '\n')).update('\0')
  }
  digest.update(await readFile(path.join(assetsDir, 'street/deck-display.woff2')))
  const assets = {}
  const names = [...['saber', 'caster', 'shielder', 'ranger', 'ex'].map(id => `street/${id}.png`),
    ...[1, 2, 3, 4].map(id => `series-${id}.webp`)]
  for (const name of names) {
    assets['./assets/' + name] = createHash('sha256')
      .update(await readFile(path.join(assetsDir, name))).digest('hex')
  }
  return { revision: digest.digest('hex'), assets }
}
