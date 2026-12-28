import { Zip, ZipPassThrough } from 'fflate'
import { archiveFolder, dayPattern, languages } from '../utils/momentExport/layout.js'
import { createCatalog, publicFolders } from './catalog.js'

async function readFiles(dir, prefix, catalog) {
  for await (const file of dir.values()) {
    if (file.kind === 'file') catalog.add([...prefix, file.name], file)
  }
}

async function readDirectory(root, unmasked, catalog) {
  const days = dayPattern.test(root.name) ? [root] : root.values()
  for await (const day of days) {
    if (day.kind !== 'directory' || !dayPattern.test(day.name)) continue
    for await (const child of day.values()) {
      if (child.kind === 'file') catalog.add([day.name, child.name], child)
      else if (publicFolders.includes(child.name)) {
        await readFiles(child, [day.name, child.name], catalog)
      } else if (unmasked && child.name === archiveFolder) {
        for await (const kind of child.values()) {
          if (kind.kind === 'directory' && Object.values(languages).includes(kind.name)) {
            await readFiles(kind, [day.name, archiveFolder, kind.name], catalog)
          }
        }
      }
    }
  }
}

export async function scanArchive(source, unmasked = false) {
  const catalog = createCatalog(unmasked)
  if (source.kind === 'directory') await readDirectory(source, unmasked, catalog)
  else {
    for (const file of source) {
      const parts = file.webkitRelativePath.split('/')
      if (!dayPattern.test(parts[0])) parts.shift()
      if (parts.at(-1) === file.name) catalog.add(parts, file)
    }
  }
  const rows = catalog.rows()
  // Only open the file selected for each output path, never an orphan archive.
  if (source.kind === 'directory') {
    for (const row of rows) {
      for (const entry of row.files) entry.file = await entry.file.getFile()
    }
  }
  return rows
}

export function packageSize(items) {
  const encoder = new TextEncoder()
  // Stored ZIP with UTF-8 paths, local header, data descriptor and central directory.
  return items.reduce((n, item) => n + item.file.size + 92 + 2 * encoder.encode(item.path).length, 22)
}

export async function saveZip(items, filename, signal, progress, download) {
  if (items.length >= 65535 || packageSize(items) >= 0xffffffff) {
    throw new Error('单个 ZIP 需小于 4 GB 且少于 65535 张，请分批打包。')
  }
  let stream
  if (!download) {
    const handle = await window.showSaveFilePicker({
      suggestedName: filename, excludeAcceptAllOption: true,
      types: [{ description: 'ZIP 压缩包', accept: { 'application/zip': ['.zip'] } }],
    })
    if (!/\.zip$/i.test(handle.name)) throw new Error('请使用 .zip 后缀保存')
    signal.throwIfAborted()
    stream = await handle.createWritable()
  }

  // JPG and PNG are already compressed. Pass the bytes through unchanged and
  // wait for each file to reach disk before reading the next one.
  const chunks = [], parts = []
  const zip = new Zip((error, data) => {
    if (error) throw error
    chunks.push(data)
  })
  async function flush() {
    const part = new Blob(chunks)
    chunks.length = 0
    if (stream) await stream.write(part)
    else parts.push(part)
  }
  try {
    for (const [index, { path, file }] of items.entries()) {
      signal.throwIfAborted()
      let bytes
      try { bytes = await file.arrayBuffer() }
      catch { throw new Error('文件已变化或无法读取，请重新选择文件夹。' + path) }
      if (!bytes.byteLength) throw new Error('发现空文件，请重新导出。' + path)
      signal.throwIfAborted()
      const entry = new ZipPassThrough(path)
      zip.add(entry)
      entry.push(new Uint8Array(bytes), true)
      await flush()
      progress(index + 1)
    }
    signal.throwIfAborted()
    zip.end()
    await flush()
    signal.throwIfAborted()
    if (stream) await stream.close()
    else {
      const link = document.createElement('a')
      link.download = filename
      link.href = URL.createObjectURL(new Blob(parts, { type: 'application/zip' }))
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 60000)
    }
  } catch (error) {
    await stream?.abort().catch(() => {})
    throw error
  }
}
