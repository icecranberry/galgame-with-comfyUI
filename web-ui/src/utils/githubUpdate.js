import { UPDATE_INTERVAL_MS } from '../../../agent-core/src/shared/updateInterval.js'

/**
 * 启动和之后每六小时只查一次 tag 列表。悬停或聚焦「有更新噢」才按 SHA 取注释。
 * 同一版本重载页面复用本地结果，下一次仍按上次检查时间安排。
 */

const REPO = 'icecranberry/galgame-with-comfyUI'
const REPO_URL = `https://github.com/${REPO}`
const API_BASE = '/api/github'
const REQUEST_TIMEOUT_MS = 18000
// 缓存键带版本号：payload 结构变了、或要丢弃旧的一份坏结果时把它 +1
const CACHE_KEY = 'linshe:update-check:v3'
const SEEN_KEY = 'linshe:update-seen'   // 已读版本（看过一次就不再提醒的那条）
const MAX_ANNOTATIONS = 30       // 逐个 tag 取注释，封顶避免打满未认证限流
const MAX_ANNOTATION_CHARS = 400 // 单条注释截断长度，防止长注释把弹层撑爆

let memoryCache = null // { key: string, at: number, data: object }

/** 去掉前面的 v，trim 成纯版本号：'v3.4.2' → '3.4.2' */
export function normalizeVersion(raw) {
  return String(raw ?? '').trim().replace(/^[vV]/, '')
}

/** '3.4.2-beta.1' → [3, 4, 2]：只比较数字段，非数字段按 0 处理 */
function parseVersion(raw) {
  return normalizeVersion(raw)
    .split('-')[0]
    .split('.')
    .map(seg => {
      const n = Number.parseInt(seg, 10)
      return Number.isFinite(n) ? n : 0
    })
}

/** 版本号比较：a > b 返回 1，a < b 返回 -1，相等返回 0 */
export function compareVersions(a, b) {
  const pa = parseVersion(a)
  const pb = parseVersion(b)
  const len = Math.max(pa.length, pb.length)
  for (let i = 0; i < len; i++) {
    const x = pa[i] ?? 0
    const y = pb[i] ?? 0
    if (x !== y) return x > y ? 1 : -1
  }
  return 0
}

/** 从 tag 列表里挑出最新 tag（版本号最大的那个） */
export function pickLatestTag(tags) {
  return tags.reduce((best, tag) => (!best || compareVersions(tag.version, best.version) > 0 ? tag : best), null)
}

/**
 * 挑出「比本地版本新」的 tag，按版本降序返回（最新在最前）—— 也就是从最新版本
 * 往回数经过的每一个版本，弹层按这个顺序逐条展示 tag 与注释。
 */
export function selectNewTags(tags, currentVersion) {
  return tags
    .filter(tag => compareVersions(tag.version, currentVersion) > 0)
    .sort((a, b) => compareVersions(b.version, a.version))
}

/** refs 接口的一条引用 → { tag, version, sha, annotated }；不是 tag 引用返回 null */
export function parseTagRef(ref) {
  const full = String(ref?.ref || '')
  const prefix = 'refs/tags/'
  if (!full.startsWith(prefix)) return null
  const tag = full.slice(prefix.length)
  const version = normalizeVersion(tag)
  if (!tag || !version) return null
  return {
    tag,
    version,
    // 附注 tag：object.sha 是 tag 对象自身的 sha，取注释要用它；轻量 tag 则直接指向提交
    sha: ref?.object?.sha || '',
    annotated: ref?.object?.type === 'tag',
  }
}

/** tag 注释：统一换行、去掉首尾空白，过长的截断 */
export function tagAnnotation(message) {
  const text = String(message ?? '').replace(/\r\n?/g, '\n').trim()
  if (!text) return ''
  return text.length > MAX_ANNOTATION_CHARS ? `${text.slice(0, MAX_ANNOTATION_CHARS)}…` : text
}

async function fetchJson(url) {
  let res
  try {
    res = await fetch(url, {
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    })
  } catch (err) {
    // 网络层失败（断网 / 代理不通 / 被拦）——对外统一成一句人话，原始错误挂在 cause 上
    throw new Error(`连不上 GitHub：${err.message}`, { cause: err })
  }
  if (!res.ok) {
    const result = await res.json().catch(() => ({}))
    throw new Error(result.error || `GitHub 接口返回 ${res.status}`)
  }
  return res.json()
}

/** 只为本次展开的版本补齐注释，旧请求不会覆盖新一轮的结果。 */
export async function loadUpdateAnnotations(info) {
  const tags = await Promise.all(info.tags.map(async item => {
    if (!item.sha || item.annotation !== undefined) return item
    try {
      const detail = await fetchJson(`${API_BASE}/tags/${encodeURIComponent(item.sha)}`)
      return { ...item, annotation: tagAnnotation(detail?.message) }
    } catch {
      return item
    }
  }))
  const result = { ...info, tags, annotationsFailed: tags.some(item => item.sha && item.annotation === undefined) }
  const cached = readCache()
  if (cached?.data?.fetchedAt === info.fetchedAt && cached.key === info.current) {
    writeCache(cached.key, result, cached.at)
  }
  return result
}

// 缓存：内存优先，miss 时回落到 localStorage（跨重启复用，省限流额度）。
// 隐私模式 / 存储被禁用时 localStorage 会抛异常，退化成只有内存缓存。
function readCache() {
  if (memoryCache) return memoryCache
  try {
    const raw = globalThis.localStorage?.getItem(CACHE_KEY)
    memoryCache = raw ? JSON.parse(raw) : null
  } catch {
    memoryCache = null
  }
  return memoryCache
}

function writeCache(key, data, at = Date.now()) {
  memoryCache = { key, at, data }
  try {
    globalThis.localStorage?.setItem(CACHE_KEY, JSON.stringify(memoryCache))
  } catch {
    // 存不进去不影响本次展示
  }
}

export function nextUpdateDelay() {
  const age = Date.now() - readCache()?.at
  return age >= 0 && age < UPDATE_INTERVAL_MS ? UPDATE_INTERVAL_MS - age : UPDATE_INTERVAL_MS
}

/**
 * 已读版本：用户看过「有更新噢」弹层后记下的版本号，跟着浏览器走（跨会话保留）。
 * 记的是版本号而不是 tag 名，比较时走同一套 compareVersions。
 */
export function getSeenVersion() {
  try {
    return normalizeVersion(globalThis.localStorage?.getItem(SEEN_KEY) || '')
  } catch {
    // 隐私模式 / 存储被禁用：退化成每次打开都提醒，功能不受影响
    return ''
  }
}

/** 记下已读版本，返回归一化后的版本号 */
export function markUpdateSeen(version) {
  const seen = normalizeVersion(version)
  try {
    globalThis.localStorage?.setItem(SEEN_KEY, seen)
  } catch {
    // 存不进去就只在本次会话内生效
  }
  return seen
}

/**
 * 该不该提醒：远端有更新，并且这个版本还没被看过。
 * 看过之后标签和红点一起消失；直到远端又出比本地版本更高的新 tag 才再提醒一次。
 */
export function shouldNotify(updateInfo, seenVersion) {
  if (updateInfo?.hasUpdate !== true || !updateInfo.latest) return false
  return compareVersions(updateInfo.latest, normalizeVersion(seenVersion || '')) > 0
}

/**
 * 查询更新状态。currentVersion 是本地装着的版本（由 GET /api/version 给出），必传。
 * 返回结构直接对应前端弹层，不再二次加工。
 */
export async function checkForUpdate({ force = false, currentVersion } = {}) {
  const current = normalizeVersion(currentVersion)
  // 拿不到本地版本就没法判断「新不新」：宁可什么都不显示，也别拿错版本去比。
  // 不以数字开头的一律当没有版本（如未打 tag 时写进发布包的 'dev'）—— 那种值拿去比
  // 会得出「落后几十个版本」的假警报，而这标签一弹就要用户跑去更新。
  if (!/^\d/.test(current)) throw new Error(`缺少可用的本地版本号（拿到的是「${current}」，先看 GET /api/version）`)
  // 缓存按本地版本分键：升级后版本号变了必须重新比对，不能复用旧结论
  const cached = readCache()
  const age = Date.now() - cached?.at
  if (!force && cached?.key === current && age >= 0 && age < UPDATE_INTERVAL_MS) return cached.data

  const rawRefs = await fetchJson(`${API_BASE}/tags`)
  const tags = (Array.isArray(rawRefs) ? rawRefs : []).map(parseTagRef).filter(Boolean)

  const latest = pickLatestTag(tags)
  const base = {
    repo: REPO,
    repoUrl: REPO_URL,
    current,
    latest: latest ? latest.version : '',
    latestTag: latest ? latest.tag : '',
    hasUpdate: false,
    tagCount: 0,
    annotationsTrimmed: false,
    annotationsFailed: false,
    compareUrl: REPO_URL,
    tags: [],
    fetchedAt: new Date().toISOString(),
  }

  // 本地已经不比远端旧（或远端根本没有版本 tag）：什么都不用提示，结论也要缓存
  if (!latest || compareVersions(latest.version, current) <= 0) {
    writeCache(current, base)
    return base
  }

  const newTags = selectNewTags(tags, current)
  const shown = newTags.slice(0, MAX_ANNOTATIONS)
  const previous = new Map(cached?.data?.tags?.filter(t => t.sha).map(t => [t.sha, t.annotation]))
  const result = {
    ...base,
    hasUpdate: true,
    latest: latest.version,
    latestTag: latest.tag,
    tagCount: newTags.length,
    annotationsTrimmed: newTags.length > shown.length,
    compareUrl: `${REPO_URL}/compare/v${current}...${latest.tag}`,
    tags: shown.map(item => ({
      tag: item.tag,
      version: item.version,
      sha: item.annotated ? item.sha : '',
      annotation: item.annotated ? previous.get(item.sha) : '',
    })),
  }

  writeCache(current, result)
  return result
}

/** 清空缓存（测试用） */
export function resetCache() {
  memoryCache = null
  try {
    globalThis.localStorage?.removeItem(CACHE_KEY)
  } catch {
    // 没存过或存不了都不用管
  }
}
