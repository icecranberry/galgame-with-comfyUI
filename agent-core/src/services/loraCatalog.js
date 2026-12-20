import { readLocalMetadata, normalizeWords, profileKey, readProfile, writeProfile } from './loraMetadata.js'
import { getWebSearchDispatcher } from './webSearchTransport.js'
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
const MAX_METADATA_WORKERS = 2
const emptyProgress = { done: 0, matched: 0, unmatched: 0, failed: 0, coverFailed: 0 }
const cacheAllState = { running: false, total: 0, ...emptyProgress, startedAt: null, finishedAt: null }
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
        if (!groupConfig || typeof groupConfig !== 'object' || groupConfig.loras === undefined) continue
        const values = Array.isArray(groupConfig.loras) ? groupConfig.loras : [groupConfig.loras]
        for (const value of values) {
          if (typeof value !== 'string') continue
          for (const line of value.split('\n').map(s => s.trim()).filter(Boolean)) {
            addDir(path.resolve(yamlDir, groupConfig.base_path || '.', line), groupName)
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
    candidates.push(path.join(dir, stem + '.preview' + ext))
    candidates.push(path.join(dir, stem + ext))
    candidates.push(path.join(dir, base + ext))
  }
  for (const candidate of candidates) {
    try { if (fs.statSync(candidate).isFile()) return candidate } catch {}
  }
  return null
}

function allowedUrl(url) {
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' && CIVITAI_HOSTS.has(parsed.hostname.toLowerCase())
  } catch { return false }
}

function previewImageUrl(sidecar) {
  if (!Array.isArray(sidecar?.images)) return null
  for (const image of sidecar.images) {
    const url = typeof image === 'string' ? image : image?.url
    if (image?.type === 'video' || typeof url !== 'string' || !allowedUrl(url)) continue
    if (!/\.(mp4|webm|mov)$/i.test(new URL(url).pathname)) return url
  }
  return null
}

function localEntry(base, source) {
  return {
    id: base.absPath ? fileId(base.absPath) : crypto.createHash('sha1').update(base.name).digest('hex').slice(0, 20),
    name: base.name,
    path: base.name,
    source,
    sourceGroup: source,
    baseModel: '',
    displayName: stripExt(path.win32.basename(base.name)),
    triggerWords: [],
    loraWorks: '',
    links: [],
    previewUrl: null,
    metadataSource: null,
    metadataLoaded: false,
    sha256: null,
  }
}

// ComfyUI 返回的名称就是工作流使用的 lora_name。只从本机实例获取磁盘目录，
// 远程实例的路径绝不用于访问本机文件。旧版或离线时保留启动器目录扫描。
async function runningModels(comfyUrl) {
  if (!comfyUrl) return null
  const base = comfyUrl.replace(/\/+$/, '')
  try {
    const names = await fetchJson(base + '/models/loras', 2500, 'error')
    if (!Array.isArray(names) || !names.every(name => typeof name === 'string')) return null
    const roots = []
    if (['localhost', '127.0.0.1', '[::1]'].includes(new URL(base).hostname)) {
      const types = await fetchJson(base + '/experiment/models', 1500, 'error').catch(() => null)
      const folders = Array.isArray(types) && types.find(type => type?.name === 'loras')?.folders
      for (const dir of Array.isArray(folders) ? folders : []) {
        if (typeof dir === 'string' && path.isAbsolute(dir) && !/^[\\/]{2}/.test(dir)
          && path.basename(dir).toLowerCase() === 'loras') roots.push(dir)
      }
      if (!roots.length) roots.push(...resolveScanDirs().dirs.map(item => item.dir))
    }
    return { names, roots }
  } catch { return null }
}

async function scanLoraFiles(comfyUrl) {
  const live = await runningModels(comfyUrl)
  const files = []
  const seen = new Set()
  if (live) {
    const { roots } = live
    for (const name of live.names) {
      const key = name.replaceAll('\\', '/')
      if (!/\.safetensors$/i.test(key) || /[:\0]/.test(key) || key.split('/').some(part => !part || part === '.' || part === '..') || seen.has(key)) continue
      seen.add(key)
      const absPath = roots.map(root => path.join(root, key)).find(file => {
        try { return fs.statSync(file).isFile() } catch { return false }
      })
      files.push({ name, absPath, source: null })
    }
    return { files, defaultDir: roots[0] || null, error: null }
  }

  const resolved = resolveScanDirs()
  function walk(root, dir, source) {
    let entries
    try { entries = fs.readdirSync(dir, { withFileTypes: true }) } catch { return }
    for (const entry of entries) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) { walk(root, full, source); continue }
      if (!entry.isFile() || !/\.safetensors$/i.test(entry.name)) continue
      const name = path.relative(root, full)
      if (seen.has(name)) continue
      seen.add(name)
      files.push({ name, absPath: full, source })
    }
  }
  for (const { dir, source } of resolved.dirs) walk(dir, dir, source)
  files.sort((a, b) => a.name.localeCompare(b.name))
  return { files, ...resolved, error: resolved.error || (!files.length ? '无法读取 ComfyUI 的模型清单，启动器配置的目录中也没有 LoRA。请检查服务地址或模型目录。' : null) }
}

export async function getLoraFiles(comfyUrl) {
  const scan = await scanLoraFiles(comfyUrl)
  return {
    files: scan.files.map(({ name, absPath, source }) => ({ name, path: absPath || name, source })),
    lorasDir: scan.defaultDir,
    error: scan.error,
  }
}

function buildEntry(file, comfyUrl) {
  const entry = localEntry(file, file.source)
  const key = profileKey(file, comfyUrl)
  const profile = readProfile(key)
  const manual = {
    displayName: !!profile.displayName,
    triggerWords: Array.isArray(profile.triggerWords),
    cover: !!profile.cover,
  }
  const stat = file.absPath && fs.statSync(file.absPath, { throwIfNoEntry: false })
  const local = stat ? readLocalMetadata(file.absPath, stat) : {}
  const saved = metadataCache[entry.id]
  const cached = stat && saved?.size === stat.size && saved.mtimeMs === stat.mtimeMs ? saved : {}
  const localCover = stat && findLocalPreview(file.absPath)
  const cachedCover = cached.previewContentType && fs.existsSync(path.join(PREVIEW_DIR, entry.id))
  const preview = '/api/config/lora-preview/' + entry.id
  const name = local.name || (cached.displayName !== entry.displayName && cached.displayName)
  const words = local.triggerWords?.length ? local.triggerWords : cached.triggerWords || []
  const automatic = {
    displayName: name || entry.displayName,
    triggerWords: words,
    previewUrl: localCover || cachedCover ? preview + '?auto=1&v=' + (localCover ? 'local' : cached.sha256) : null,
  }
  const hasLocal = !!(local.name || local.baseModel || local.triggerWords?.length || localCover)
  const hasManual = Object.values(manual).some(Boolean)
  // CivitAI 已明确返回空字段时不反复请求。封面下载失败仍允许重试。
  const needs = {
    displayName: !manual.displayName && !name && !cached.checked?.displayName,
    triggerWords: !manual.triggerWords && !words.length && !cached.checked?.triggerWords,
    cover: !manual.cover && !automatic.previewUrl && !cached.checked?.cover,
  }
  const needsFill = !!stat && Object.values(needs).some(Boolean)
  return {
    ...entry, automatic, manual, needsFill,
    displayName: profile.displayName || automatic.displayName,
    triggerWords: profile.triggerWords ?? automatic.triggerWords,
    previewUrl: manual.cover ? preview + '?v=' + profile.coverVersion : automatic.previewUrl,
    baseModel: local.baseModel || cached.baseModel || '',
    links: local.links?.length ? local.links : cached.links || [],
    loraWorks: local.loraWorks || cached.loraWorks || '',
    sha256: local.sha256 || cached.sha256 || null,
    metadataSource: hasManual ? 'manual' : hasLocal ? 'local' : cached.metadataSource || null,
    metadataLoaded: hasManual || hasLocal || !!cached.metadataLoaded,
    _file: file, _key: key, _stat: stat, _needs: needs, _local: local, _cached: cached,
  }
}

function publicEntry({ _file, _key, _stat, _needs, _local, _cached, ...entry }) {
  return entry
}

async function scanCatalog({ force = false, comfyUrl } = {}) {
  if (!force && scanCache && scanCache.comfyUrl === comfyUrl && Date.now() - scanCacheAt < 1500) return scanCache
  const scan = await scanLoraFiles(comfyUrl)
  const loras = scan.files.map(file => buildEntry(file, comfyUrl))
  scanCache = { comfyUrl, loras, lorasDir: scan.defaultDir, error: scan.error }
  scanCacheAt = Date.now()
  return scanCache
}

export async function editLoraProfile(id, patch, comfyUrl) {
  const catalog = await scanCatalog({ comfyUrl })
  const entry = catalog.loras.find(item => item.id === id)
  if (!entry) throw Object.assign(new Error('LoRA 已移除，请刷新列表'), { status: 404 })
  await writeProfile(entry._key, patch)
  clearLoraCatalogCache()
  return publicEntry(buildEntry(entry._file, comfyUrl))
}

// 只有手动批量缓存才访问 CivitAI，限制同时读盘、联网的任务数。
async function runCacheWorker(jobs) {
  while (jobs.length) {
    const task = jobs.pop()
    try {
      const result = await processMetadataTask(task)
      if (result) cacheAllState[result]++
    } catch (error) {
      cacheAllState.failed++
      console.warn('[loraCatalog] 资料查询失败', task._file.name, error.cause?.code || error.message)
    }
    cacheAllState.done++
    clearLoraCatalogCache()
  }
}

async function processMetadataTask(task) {
  // 排队期间可能已经手动补齐。网络返回后也只写入独立缓存，不修改手动资料。
  const entry = buildEntry(task._file, task.comfyUrl)
  if (!entry.needsFill) return
  const { id, _file: { absPath }, _stat: stat, _cached: old, _needs: needs } = entry
  const sha256 = entry.sha256 || await hashFile(absPath)
  // 未匹配和网络错误都可以再次查询，重试时复用同一文件的哈希。
  const cached = { ...old, size: stat.size, mtimeMs: stat.mtimeMs, sha256, checked: { ...old.checked } }
  metadataCache[id] = cached
  saveCacheSoon()
  const remote = await queryCivitai(sha256)
  const current = fs.statSync(absPath)
  if (current.size !== stat.size || current.mtimeMs !== stat.mtimeMs) throw new Error('模型文件已更改，请重新补全')
  if (!remote) return 'unmatched'
  cached.metadataSource = 'civitai'
  cached.metadataLoaded = true
  if (needs.displayName) {
    cached.displayName = remote.displayName
    cached.checked.displayName = true
  }
  if (needs.triggerWords) {
    cached.triggerWords = remote.triggerWords
    cached.checked.triggerWords = true
  }
  if (!entry.baseModel) cached.baseModel = remote.baseModel
  if (!entry.links.length) cached.links = remote.links
  saveCacheSoon()

  if (!needs.cover) return 'matched'
  const imageUrl = remote.imageUrl || previewImageUrl(entry._local)
  // 封面是独立步骤。只在下载成功或确实没有可用图片时标记为已检查。
  try {
    if (imageUrl) {
      const image = await downloadImage(imageUrl)
      fs.mkdirSync(PREVIEW_DIR, { recursive: true })
      fs.writeFileSync(path.join(PREVIEW_DIR, id), image.buffer)
      cached.previewContentType = image.contentType
    }
    cached.checked.cover = true
    saveCacheSoon()
  } catch (error) {
    cacheAllState.coverFailed++
    console.warn('[loraCatalog] 封面下载失败', task._file.name, error.cause?.code || error.message)
  }
  return 'matched'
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

async function fetchJson(url, timeoutMs = 8000, redirect = 'follow') {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(url, { redirect, signal: controller.signal, headers: { Accept: 'application/json', 'User-Agent': 'Linshe-LoRA-Catalog/1.0' } })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return await response.json()
  } finally { clearTimeout(timer) }
}

async function fetchCivitai(url, accept, timeoutMs) {
  // 仅外部请求使用项目的代理设置，本机 ComfyUI 仍然直连。
  const dispatcher = await getWebSearchDispatcher(url)
  return fetch(url, {
    dispatcher, signal: AbortSignal.timeout(timeoutMs),
    headers: { Accept: accept, 'User-Agent': 'Linshe-LoRA-Catalog/1.0' },
  })
}

async function queryCivitai(sha256) {
  const bases = ['https://civitai.red', 'https://civitai.com']
  let lastError
  let notFound = false
  for (const base of bases) {
    try {
      const response = await fetchCivitai(`${base}/api/v1/model-versions/by-hash/${sha256}`, 'application/json', 10000)
      if (!response.ok) {
        // 网关也可能返回 404，只有接口明确返回 Model not found 才算未匹配。
        if (response.status === 404 && (await response.json().catch(() => null))?.error === 'Model not found') {
          notFound = true
          continue
        }
        await response.body?.cancel()
        throw new Error(`HTTP ${response.status}`)
      }
      const data = await response.json()
      if (!data?.id) throw new Error('CivitAI 返回的模型资料无效')
      const modelId = data.modelId || data.model?.id
      return {
        displayName: data.model?.name || data.name || '',
        baseModel: data.baseModel || '',
        triggerWords: normalizeWords(data.trainedWords),
        links: modelId ? [`${base}/models/${modelId}?modelVersionId=${data.id}`] : [],
        imageUrl: previewImageUrl(data),
      }
    } catch (error) { lastError = error }
  }
  if (notFound) return null
  throw lastError
}

async function downloadImage(url) {
  // 卡片只需缩略图，避免原图过大或传输超时。
  const thumbnail = new URL(url)
  if (thumbnail.hostname === 'image.civitai.com') {
    thumbnail.pathname = thumbnail.pathname.replace('/original=true/', '/width=450/')
  }
  const response = await fetchCivitai(thumbnail.href, 'image/*', 15000)
  const contentType = String(response.headers.get('content-type') || '').toLowerCase()
  const maxBytes = 8 * 1024 * 1024
  if (!response.ok || !contentType.startsWith('image/') || Number(response.headers.get('content-length')) > maxBytes) {
    await response.body?.cancel()
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    throw new Error(contentType.startsWith('image/') ? '图片过大' : '返回内容不是图片')
  }
  const chunks = []
  let size = 0
  for await (const chunk of response.body) {
    size += chunk.length
    if (size > maxBytes) throw new Error('图片过大')
    chunks.push(chunk)
  }
  if (!size) throw new Error('封面为空')
  return { buffer: Buffer.concat(chunks), contentType }
}

export async function getLoraCatalog(options = {}) {
  const { loras, lorasDir, error } = await scanCatalog(options)
  return {
    loras: loras.map(publicEntry),
    cacheableCount: loras.filter(item => item._stat).length,
    missingCount: loras.filter(item => item.needsFill).length,
    lorasDir,
    error,
    cacheAll: { ...cacheAllState },
  }
}

export async function cacheAllLoras(comfyUrl) {
  if (cacheAllState.running) return { ...cacheAllState }
  const scan = await scanCatalog({ comfyUrl, force: true })
  if (cacheAllState.running) return { ...cacheAllState }
  const jobs = scan.loras.filter(entry => entry.needsFill).map(entry => ({ _file: entry._file, comfyUrl }))
  if (!jobs.length) return { running: false, total: 0, ...emptyProgress, error: scan.error || null }
  Object.assign(cacheAllState, { running: true, total: jobs.length, ...emptyProgress, startedAt: Date.now(), finishedAt: null })
  Promise.all(Array.from({ length: MAX_METADATA_WORKERS }, () => runCacheWorker(jobs))).finally(() => {
    cacheAllState.running = false
    cacheAllState.finishedAt = Date.now()
  })
  return {
    ...cacheAllState,
    lorasDir: scan.lorasDir,
    error: scan.error || null,
  }
}

export async function readLoraPreview(id, comfyUrl, automatic = false) {
  const catalog = await scanCatalog({ comfyUrl })
  const entry = catalog.loras.find(item => item.id === id)
  if (!entry) return null
  if (!automatic && entry.manual.cover) {
    const cover = readProfile(entry._key).cover
    if (cover) return { buffer: Buffer.from(cover, 'base64'), contentType: 'image/webp' }
  }
  if (!entry.automatic.previewUrl) return null
  const local = findLocalPreview(entry._file.absPath)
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

function clearLoraCatalogCache() {
  scanCache = null
  scanCacheAt = 0
}
