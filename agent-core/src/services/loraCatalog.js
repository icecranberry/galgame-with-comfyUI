import fs from 'fs'
import path from 'path'
import crypto from 'crypto'
import { fileURLToPath } from 'url'
import { load as yamlLoad } from 'js-yaml'

const __filename = fileURLToPath(import.meta.url)
const AGENT_CORE = path.resolve(path.dirname(__filename), '..', '..')
const REPO_ROOT = path.resolve(AGENT_CORE, '..')
const CACHE_DIR = path.join(AGENT_CORE, 'data', 'lora-cache')
const PREVIEW_DIR = path.join(CACHE_DIR, 'previews')
const INDEX_FILE = path.join(CACHE_DIR, 'index.json')
const IMAGE_EXTS = ['.png', '.jpg', '.jpeg', '.webp', '.gif', '.avif']
const CIVITAI_HOSTS = new Set(['civitai.red', 'www.civitai.red', 'civitai.com', 'www.civitai.com', 'image.civitai.com'])
const metadataCache = loadCache()
const pendingIds = new Map()
const metadataQueue = []
const MAX_METADATA_WORKERS = 2
const cacheAllState = { running: false, total: 0, done: 0, failed: 0, startedAt: null, finishedAt: null }
let activeJobs = 0
let refreshTimer = null
let scanCache = null
let scanCacheAt = 0

function loadCache() {
  try {
    const data = JSON.parse(fs.readFileSync(INDEX_FILE, 'utf8'))
    return data && typeof data === 'object' && !Array.isArray(data) ? data : {}
  } catch { return {} }
}

function saveCacheSoon() {
  if (refreshTimer) return
  refreshTimer = setTimeout(() => {
    refreshTimer = null
    try {
      fs.mkdirSync(CACHE_DIR, { recursive: true })
      fs.writeFileSync(INDEX_FILE, JSON.stringify(metadataCache, null, 2))
    } catch (error) { console.warn('[loraCatalog] 保存缓存失败:', error.message) }
  }, 300)
  refreshTimer.unref?.()
}

function fileId(absPath) {
  return crypto.createHash('sha1').update(path.resolve(absPath)).digest('hex').slice(0, 20)
}

function stripExt(name) {
  return name.replace(/\.safetensors$/i, '')
}

function resolveScanDirs() {
  const launcherConfigPath = path.join(REPO_ROOT, 'launcher_config.json')
  if (!fs.existsSync(launcherConfigPath)) return { dirs: [], defaultDir: null, error: 'launcher_config.json 不存在，请先在启动器中配置 ComfyUI 路径' }
  let launcherConfig
  try { launcherConfig = JSON.parse(fs.readFileSync(launcherConfigPath, 'utf8')) }
  catch { return { dirs: [], defaultDir: null, error: 'launcher_config.json 读取失败' } }
  const comfyuiExe = launcherConfig.comfyui_exe
  if (!comfyuiExe) return { dirs: [], defaultDir: null, error: 'comfyui_exe 未配置，请先在启动器中设置 ComfyUI 启动器路径' }
  const rootDir = path.dirname(comfyuiExe)
  const defaultDir = path.join(rootDir, 'ComfyUI', 'models', 'loras')
  const dirs = []
  const seenDirs = new Set()
  const addDir = (dir, source) => {
    const abs = path.resolve(dir)
    if (seenDirs.has(abs) || !fs.existsSync(abs)) return
    seenDirs.add(abs)
    dirs.push({ dir: abs, source })
  }
  addDir(defaultDir, null)
  if (typeof launcherConfig.extra_lora_folders === 'string') {
    for (const folder of launcherConfig.extra_lora_folders.split(';').map(s => s.trim()).filter(Boolean)) addDir(folder, 'custom')
  }
  let yamlPath = path.join(rootDir, 'extra_model_paths.yaml')
  if (!fs.existsSync(yamlPath)) yamlPath = path.join(rootDir, 'ComfyUI', 'extra_model_paths.yaml')
  if (fs.existsSync(yamlPath)) {
    try {
      const yamlDir = path.dirname(yamlPath)
      const content = yamlLoad(fs.readFileSync(yamlPath, 'utf8'))
      for (const [groupName, groupConfig] of Object.entries(content || {})) {
        if (!groupConfig || typeof groupConfig !== 'object' || !groupConfig.base_path || groupConfig.loras === undefined) continue
        const values = Array.isArray(groupConfig.loras) ? groupConfig.loras : [groupConfig.loras]
        for (const value of values) {
          if (typeof value !== 'string') continue
          for (const line of value.split('\n').map(s => s.trim()).filter(Boolean)) {
            addDir(path.resolve(yamlDir, groupConfig.base_path, line === '.' ? '.' : line), groupName)
          }
        }
      }
    } catch (error) { console.warn('[loraCatalog] extra_model_paths.yaml 解析失败:', error.message) }
  }
  return { dirs, defaultDir, error: null }
}

function findLocalPreview(filePath) {
  const dir = path.dirname(filePath)
  const base = path.basename(filePath)
  const stem = stripExt(base)
  const candidates = []
  for (const ext of IMAGE_EXTS) {
    candidates.push(path.join(dir, stem + ext))
    candidates.push(path.join(dir, base + ext))
  }
  for (const candidate of candidates) {
    try { if (fs.statSync(candidate).isFile()) return candidate } catch {}
  }
  return null
}

function readSidecar(filePath) {
  const dir = path.dirname(filePath)
  const base = path.basename(filePath)
  const candidates = [
    path.join(dir, base + '.weilin-info.json'),
    path.join(dir, stripExt(base) + '.weilin-info.json'),
  ]
  for (const candidate of candidates) {
    try {
      if (!fs.statSync(candidate).isFile()) continue
      const data = JSON.parse(fs.readFileSync(candidate, 'utf8'))
      if (data && typeof data === 'object') return data
    } catch {}
  }
  return null
}

function normalizeWords(trainedWords) {
  if (!Array.isArray(trainedWords)) return []
  return trainedWords.map(item => typeof item === 'string' ? item : item?.word).filter(Boolean)
}

function normalizeLinks(data) {
  const links = []
  if (Array.isArray(data?.links)) {
    for (const link of data.links) if (typeof link === 'string' && /^https?:\/\//i.test(link)) links.push(link)
  }
  return [...new Set(links)]
}

function allowedUrl(url) {
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' && CIVITAI_HOSTS.has(parsed.hostname.toLowerCase())
  } catch { return false }
}

function sidecarPreviewUrl(sidecar) {
  if (!Array.isArray(sidecar?.images)) return null
  for (const image of sidecar.images) {
    const url = typeof image === 'string' ? image : image?.url
    if (typeof url === 'string' && /^https?:\/\//i.test(url) && allowedUrl(url)) return url
  }
  return null
}

function localEntry(base, source) {
  return {
    id: fileId(base.absPath),
    name: base.name,
    path: base.name,
    source,
    sourceGroup: source,
    baseModel: '',
    displayName: stripExt(path.basename(base.name)),
    triggerWords: [],
    loraWorks: '',
    links: [],
    previewUrl: null,
    metadataSource: null,
    metadataLoaded: false,
    metadataPending: true,
    sha256: null,
  }
}

function applySidecar(entry, sidecar, localPreview) {
  entry.displayName = typeof sidecar.name === 'string' && sidecar.name.trim() ? sidecar.name.trim() : entry.displayName
  entry.baseModel = typeof sidecar.baseModel === 'string' ? sidecar.baseModel : ''
  // WeiLin 的 trainedWords 是训练标签频率表，不是 LoRA 激活词。
  entry.triggerWords = []
  entry.loraWorks = typeof sidecar.loraWorks === 'string' ? sidecar.loraWorks : ''
  entry.links = normalizeLinks(sidecar)
  entry.sha256 = typeof sidecar.sha256 === 'string' ? sidecar.sha256 : null
  entry.metadataSource = 'weilin'
  entry.metadataLoaded = true
  entry.metadataPending = false
  if (localPreview) entry.previewUrl = `/api/config/lora-preview/${entry.id}`
  else if (sidecarPreviewUrl(sidecar)) entry.previewUrl = `/api/config/lora-preview/${entry.id}`
}

function scanLoraFiles() {
  const resolved = resolveScanDirs()
  const files = []
  const seen = new Set()
  const dirMap = new Map(resolved.dirs.map(item => [item.dir, item.source]))
  const walk = (root, dir, source) => {
    let entries = []
    try { entries = fs.readdirSync(dir, { withFileTypes: true }) } catch { return }
    for (const entry of entries) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) { walk(root, full, source); continue }
      if (!entry.isFile() || !entry.name.toLowerCase().endsWith('.safetensors')) continue
      const relToDefault = resolved.defaultDir ? path.relative(resolved.defaultDir, full) : ''
      const isDefault = !!resolved.defaultDir && !relToDefault.startsWith('..') && !path.isAbsolute(relToDefault)
      const name = isDefault ? relToDefault : entry.name
      let groupName = source
      if (!isDefault && groupName === null) {
        for (const [abs, src] of dirMap) {
          const rel = path.relative(abs, full)
          if (!rel.startsWith('..') && !path.isAbsolute(rel)) { groupName = src; break }
        }
      }
      const key = name + '|' + (groupName ?? '')
      if (seen.has(key)) continue
      seen.add(key)
      files.push({ name, absPath: path.resolve(full), source: isDefault ? null : (groupName || 'unknown') })
    }
  }
  for (const { dir, source } of resolved.dirs) walk(dir, dir, source)
  files.sort((a, b) => a.name.localeCompare(b.name))
  return { files, ...resolved }
}

function scanCatalog({ force = false } = {}) {
  const now = Date.now()
  if (!force && scanCache && now - scanCacheAt < 1500) return scanCache
  const scan = scanLoraFiles()
  const loras = []
  let pending = 0
  for (const file of scan.files) {
    let stat
    try { stat = fs.statSync(file.absPath) } catch { continue }
    const entry = localEntry(file, file.source)
    const localPreview = findLocalPreview(file.absPath)
    const sidecar = readSidecar(file.absPath)
    if (localPreview) entry.previewUrl = `/api/config/lora-preview/${entry.id}`
    if (sidecar) applySidecar(entry, sidecar, localPreview)
    if (!entry.previewUrl && fs.existsSync(path.join(PREVIEW_DIR, entry.id))) {
      entry.previewUrl = `/api/config/lora-preview/${entry.id}`
    }
    const cached = metadataCache[entry.id]
    const cacheValid = cached && cached.size === stat.size && cached.mtimeMs === stat.mtimeMs
    if (cacheValid) {
      entry.displayName = cached.displayName || entry.displayName
      entry.baseModel = cached.baseModel || entry.baseModel
      // WeiLin 侧车里的 trainedWords 是训练标签，不是激活词；只有 CivitAI 的 trainedWords 才写入触发词。
      if (!(sidecar && cached.metadataSource === 'weilin')) {
        entry.triggerWords = Array.isArray(cached.triggerWords) ? cached.triggerWords : entry.triggerWords
      }
      entry.loraWorks = cached.loraWorks || entry.loraWorks
      entry.links = Array.isArray(cached.links) ? cached.links : entry.links
      entry.sha256 = cached.sha256 || entry.sha256
      entry.metadataSource = cached.metadataSource || entry.metadataSource
      entry.metadataLoaded = !!cached.metadataLoaded
    }
    if (entry.sha256 && !cacheValid) {
      metadataCache[entry.id] = {
        size: stat.size, mtimeMs: stat.mtimeMs, sha256: entry.sha256, displayName: entry.displayName,
        baseModel: entry.baseModel, triggerWords: entry.triggerWords, loraWorks: entry.loraWorks,
        links: entry.links, metadataSource: entry.metadataSource, metadataLoaded: true,
      }
      saveCacheSoon()
    }
    entry.metadataPending = !entry.metadataLoaded
    if (entry.metadataPending) {
      const attemptedAt = metadataCache[entry.id]?.attemptedAt || 0
      if (attemptedAt && now - attemptedAt < 10 * 60 * 1000) {
        entry.metadataPending = false
      } else {
        pending++
        scheduleMetadata(entry.id, file.absPath, stat, localPreview, sidecar)
      }
    }
    entry._absPath = file.absPath
    loras.push(entry)
  }
  scanCache = { loras, pending, lorasDir: scan.defaultDir, error: scan.error }
  scanCacheAt = now
  return scanCache
}

function scheduleMetadata(id, absPath, stat, localPreview, sidecar, options = {}) {
  const forceCivitai = options.forceCivitai === true
  const batch = options.batch === true
  const existing = pendingIds.get(id)
  if (existing) {
    if (forceCivitai) existing.forceCivitai = true
    if (batch) existing.batch = true
    return
  }
  const task = { id, absPath, stat, localPreview, sidecar, forceCivitai, batch, failed: false }
  pendingIds.set(id, task)
  metadataQueue.push(task)
  pumpMetadataQueue()
}

function pumpMetadataQueue() {
  while (activeJobs < MAX_METADATA_WORKERS && metadataQueue.length) {
    const task = metadataQueue.shift()
    activeJobs++
    processMetadataTask(task).finally(() => {
      activeJobs--
      pendingIds.delete(task.id)
      if (task.batch) {
        cacheAllState.done++
        if (task.failed) cacheAllState.failed++
        scanCache = null
        scanCacheAt = 0
      }
      maybeFinishCacheAll()
      pumpMetadataQueue()
    })
  }
  maybeFinishCacheAll()
}

function maybeFinishCacheAll() {
  if (!cacheAllState.running || cacheAllState.done < cacheAllState.total || activeJobs > 0 || metadataQueue.length) return
  cacheAllState.running = false
  cacheAllState.finishedAt = Date.now()
}

async function processMetadataTask(task) {
  const { id, absPath, stat, localPreview, sidecar } = task
  try {
    let sha256 = metadataCache[id]?.sha256 || null
    if (!sha256) sha256 = await hashFile(absPath)
    const existingStat = fs.existsSync(absPath) ? fs.statSync(absPath) : stat
    const old = metadataCache[id]?.size === existingStat.size && metadataCache[id]?.mtimeMs === existingStat.mtimeMs
      ? metadataCache[id]
      : null
    const cacheEntry = { ...(old || {}), size: existingStat.size, mtimeMs: existingStat.mtimeMs, sha256, metadataLoaded: false }
    metadataCache[id] = cacheEntry
    const forceCivitai = task.forceCivitai
    let remote = null
    if (!sidecar || forceCivitai) {
      try { remote = await queryCivitai(sha256) }
      catch (error) {
        if (forceCivitai) task.failed = true
        console.warn('[loraCatalog] CivitAI 查询失败', path.basename(absPath), error.message)
      }
    }
    if (forceCivitai && !remote) task.failed = true
    const sidecarLinks = sidecar ? normalizeLinks(sidecar) : []
    const priorTriggerWords = sidecar && old?.metadataSource !== 'civitai' && old?.metadataSource !== 'weilin+civitai'
      ? []
      : (old?.triggerWords || [])
    const merged = {
      ...cacheEntry,
      displayName: sidecar?.name || remote?.displayName || old?.displayName || stripExt(path.basename(absPath)),
      baseModel: sidecar?.baseModel || remote?.baseModel || old?.baseModel || '',
      triggerWords: remote?.triggerWords ?? priorTriggerWords,
      loraWorks: sidecar?.loraWorks || old?.loraWorks || '',
      links: [...new Set([...sidecarLinks, ...(remote?.links || []), ...(remote ? [] : (old?.links || []))])],
      metadataSource: sidecar && remote ? 'weilin+civitai' : sidecar ? 'weilin' : remote ? 'civitai' : (old?.metadataSource || null),
      metadataLoaded: !!(sidecar || remote || old?.metadataLoaded),
    }
    metadataCache[id] = merged
    const imageUrl = remote?.imageUrl || sidecarPreviewUrl(sidecar)
    const previewFile = path.join(PREVIEW_DIR, id)
    if (!localPreview && imageUrl && allowedUrl(imageUrl) && !fs.existsSync(previewFile)) {
      try {
        const image = await downloadImage(imageUrl)
        fs.mkdirSync(PREVIEW_DIR, { recursive: true })
        fs.writeFileSync(previewFile, image.buffer)
        merged.previewContentType = image.contentType
      } catch (error) { console.warn('[loraCatalog] 预览下载失败', path.basename(absPath), error.message) }
    }
  } catch (error) {
    task.failed = true
    console.warn('[loraCatalog] 元数据补全失败', path.basename(absPath), error.message)
  } finally {
    if (metadataCache[id]) metadataCache[id].attemptedAt = Date.now()
    saveCacheSoon()
  }
}

function hashFile(filePath) {
  return new Promise((resolve, reject) => {
    const hash = crypto.createHash('sha256')
    const stream = fs.createReadStream(filePath)
    stream.on('data', chunk => hash.update(chunk))
    stream.on('error', reject)
    stream.on('end', () => resolve(hash.digest('hex')))
  })
}

async function fetchJson(url, timeoutMs = 8000) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(url, { signal: controller.signal, headers: { Accept: 'application/json', 'User-Agent': 'Linshe-LoRA-Catalog/1.0' } })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return await response.json()
  } finally { clearTimeout(timer) }
}

async function queryCivitai(sha256) {
  const bases = ['https://civitai.red', 'https://civitai.com']
  let lastError
  for (const base of bases) {
    try {
      const data = await fetchJson(`${base}/api/v1/model-versions/by-hash/${sha256}`)
      if (!data || typeof data !== 'object') continue
      const images = Array.isArray(data.images) ? data.images : []
      const image = images.find(item => typeof item?.url === 'string' && allowedUrl(item.url))
      return {
        displayName: data.model?.name || data.name || '',
        baseModel: data.baseModel || '',
        triggerWords: normalizeWords(data.trainedWords),
        links: [
          data.modelId && data.id ? `${base}/models/${data.modelId}?modelVersionId=${data.id}` : null,
          data.model?.id && data.id ? `${base}/models/${data.model.id}?modelVersionId=${data.id}` : null,
        ].filter(Boolean),
        imageUrl: image?.url || null,
      }
    } catch (error) { lastError = error }
  }
  throw lastError || new Error('CivitAI 无结果')
}

async function downloadImage(url) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 12000)
  try {
    const response = await fetch(url, { signal: controller.signal, headers: { 'User-Agent': 'Linshe-LoRA-Catalog/1.0' } })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const contentType = String(response.headers.get('content-type') || '').toLowerCase()
    if (!contentType.startsWith('image/')) throw new Error('返回内容不是图片')
    const length = Number(response.headers.get('content-length') || 0)
    if (length > 8 * 1024 * 1024) throw new Error('图片过大')
    const buffer = Buffer.from(await response.arrayBuffer())
    if (buffer.length > 8 * 1024 * 1024) throw new Error('图片过大')
    return { buffer, contentType }
  } finally { clearTimeout(timer) }
}

export function getLoraCatalog(options = {}) {
  const { loras, pending, lorasDir, error } = scanCatalog(options)
  return {
    loras: loras.map(({ _absPath, ...item }) => item),
    pending,
    lorasDir,
    error,
    cacheAll: { ...cacheAllState },
  }
}

export function cacheAllLoras() {
  clearLoraCatalogCache()
  const scan = scanLoraFiles()
  const jobs = []
  for (const file of scan.files) {
    let stat
    try { stat = fs.statSync(file.absPath) } catch { continue }
    jobs.push({
      id: fileId(file.absPath),
      absPath: file.absPath,
      stat,
      localPreview: findLocalPreview(file.absPath),
      sidecar: readSidecar(file.absPath),
    })
  }
  cacheAllState.running = true
  cacheAllState.total = jobs.length
  cacheAllState.done = 0
  cacheAllState.failed = 0
  cacheAllState.startedAt = Date.now()
  cacheAllState.finishedAt = null
  for (const job of jobs) {
    scheduleMetadata(job.id, job.absPath, job.stat, job.localPreview, job.sidecar, { forceCivitai: true, batch: true })
  }
  if (!jobs.length) maybeFinishCacheAll()
  return {
    ...cacheAllState,
    lorasDir: scan.defaultDir,
    error: scan.error || null,
  }
}

export function readLoraPreview(id) {
  const catalog = scanCatalog()
  const entry = catalog.loras.find(item => item.id === id)
  if (!entry) return null
  const local = findLocalPreview(entry._absPath)
  if (local) {
    const ext = path.extname(local).toLowerCase()
    const type = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : ext === '.gif' ? 'image/gif' : ext === '.avif' ? 'image/avif' : 'image/jpeg'
    return { buffer: fs.readFileSync(local), contentType: type }
  }
  const cached = metadataCache[id]
  const file = path.join(PREVIEW_DIR, id)
  if (fs.existsSync(file)) return { buffer: fs.readFileSync(file), contentType: cached?.previewContentType || 'image/jpeg' }
  return null
}

export function clearLoraCatalogCache() {
  scanCache = null
  scanCacheAt = 0
}
