import { archiveFolder, dayPattern, imagePattern, languages } from '../utils/momentExport/layout.js'

const kinds = Object.values(languages)
export const publicFolders = [...kinds, '外语']

// Both the embedded index and live scans use the public paths as the manifest.
// Keep the date and version in the key: a card and illustration can share a name.
export function createCatalog(unmasked = false) {
  const images = new Map(), originals = new Map()
  function add(parts, file) {
    const day = parts[0], name = parts.at(-1)
    if (!dayPattern.test(day) || !imagePattern.test(name)) return
    if (parts.length === 4 && parts[1] === archiveFolder) {
      if (unmasked && kinds.includes(parts[2])) originals.set([day, parts[2], name].join('/'), file)
      return
    }
    if (parts.length !== 2 && parts.length !== 3) return
    const folder = parts.length === 3 ? parts[1] : ''
    if (folder && !publicFolders.includes(folder)) return
    const kind = folder === '外语'
      ? name.match(/_(日文|英文)(?:_\(\d+\))?\.[^.]+$/)?.[1]
      : folder || languages.zh
    if (!kind) return
    const path = [day, kind, name].join('/')
    // Prefer the explicit language folder over a legacy or loose duplicate.
    if (!images.has(path) || folder === kind) images.set(path, { day, kind, path, file })
  }
  function rows() {
    const dates = new Map()
    for (const image of images.values()) {
      const { day, kind, path } = image
      if (!dates.has(day)) dates.set(day, { day, files: [], counts: {} })
      const row = dates.get(day)
      row.counts[kind] = (row.counts[kind] || 0) + 1
      const original = originals.get(path)
      row.files.push(original ? { ...image, file: original, replaced: true } : image)
    }
    return [...dates.values()].sort((a, b) => b.day.localeCompare(a.day))
  }
  return { add, rows }
}
