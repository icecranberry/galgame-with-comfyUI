import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const PROFILE_DIR = fileURLToPath(new URL('../../data/lora-profiles/', import.meta.url))
const MAX_METADATA_SIZE = 4 * 1024 * 1024
const headerCache = new Map()

function firstText(...values) {
  return values.find(v => typeof v === 'string' && v.trim())?.trim() || ''
}

// 管理器导出的 Unknown 是占位值，继续尝试其他来源和模型文件头。
function firstBaseModel(...values) {
  return firstText(...values.filter(v => typeof v === 'string' && !/^(unknown|未知|未识别|n\/a)$/i.test(v.trim())))
}

export function normalizeWords(value) {
  if (typeof value === 'string') value = value.split(/[,，\r\n]+/)
  if (!Array.isArray(value)) return []
  return [...new Set(value.map(v => firstText(v, v?.word)).filter(Boolean))]
}

// safetensors 开头 8 字节是小端 JSON 头长度。仅解析明确的资料字段，不把训练标签频率当触发词。
function readHeader(file, stat) {
  const cached = headerCache.get(file)
  if (cached?.size === stat.size && cached.mtimeMs === stat.mtimeMs) return cached.fields
  let fd
  const fields = {}
  try {
    fd = fs.openSync(file, 'r')
    const prefix = Buffer.alloc(8)
    if (fs.readSync(fd, prefix) !== 8) return fields
    const size = Number(prefix.readBigUInt64LE())
    if (size < 2 || size > MAX_METADATA_SIZE || size > stat.size - 8) return fields
    const header = Buffer.alloc(size)
    if (fs.readSync(fd, header) !== size) return fields
    const meta = JSON.parse(header.toString('utf8')).__metadata__ || {}
    fields.name = firstText(meta['modelspec.title'], meta.ss_output_name, meta.title)
    fields.baseModel = firstBaseModel(meta.ss_base_model_version, meta['modelspec.architecture'], meta.base_model)
    fields.triggerWords = normalizeWords(meta['modelspec.trigger_phrase'] || meta.trigger_words || meta.trigger_word)
  } catch { /* 没有可用的文件头时仍可编辑 */ }
  finally {
    if (fd !== undefined) fs.closeSync(fd)
    headerCache.set(file, { size: stat.size, mtimeMs: stat.mtimeMs, fields })
  }
  return fields
}

function readJson(file) {
  try {
    const stat = fs.statSync(file, { throwIfNoEntry: false })
    if (stat?.isFile() && stat.size <= MAX_METADATA_SIZE) return JSON.parse(fs.readFileSync(file, 'utf8'))
  } catch { /* 忽略不完整的第三方资料 */ }
}

export function readLocalMetadata(file, stat) {
  const stem = file.replace(/\.safetensors$/i, '')
  const sidecar = ext => readJson(stem + ext) || readJson(file + ext) || {}
  const wei = sidecar('.weilin-info.json')
  const manager = sidecar('.metadata.json')
  const civ = sidecar('.civitai.info')
  const extra = sidecar('.json')
  const header = readHeader(file, stat)
  const version = manager.civitai || {}
  const triggers = [extra.triggerWords, extra.trigger_words, extra['activation text'], manager.trigger_words,
    version.trainedWords, civ.trainedWords, header.triggerWords].map(normalizeWords).find(words => words.length)
  const links = Array.isArray(wei.links) ? wei.links.filter(link => typeof link === 'string' && /^https?:\/\//i.test(link)) : []
  for (const info of [civ, version]) {
    if (Number.isInteger(info.modelId) && Number.isInteger(info.id)) {
      links.push('https://civitai.com/models/' + info.modelId + '?modelVersionId=' + info.id)
    }
  }
  const name = firstText(extra.name, manager.model_name, wei.name, civ.model?.name, version.model?.name,
    civ.name, header.name)
  const baseModel = firstBaseModel(extra.baseModel, manager.base_model, wei.baseModel, civ.baseModel, version.baseModel, header.baseModel)
  return {
    name, baseModel, triggerWords: triggers || [], links: [...new Set(links)],
    sha256: [manager.sha256, wei.sha256, extra.sha256].find(v => typeof v === 'string' && /^[a-f0-9]{64}$/i.test(v)),
    loraWorks: firstText(wei.loraWorks),
    images: [manager.preview_url, ...[wei, civ, version].flatMap(info => Array.isArray(info.images) ? info.images : [])],
  }
}

// 手动资料跟随 ComfyUI 的相对模型名，和可清理的联网缓存分开。远程实例按服务地址隔离。
export function profileKey(file, comfyUrl) {
  const scope = file.absPath ? 'local' : comfyUrl
  return crypto.createHash('sha256').update(JSON.stringify([scope, file.name.replaceAll('\\', '/')])).digest('hex')
}

function profileFile(key) {
  return path.join(PROFILE_DIR, key + '.json')
}

export function readProfile(key) {
  try {
    return JSON.parse(fs.readFileSync(profileFile(key), 'utf8'))
  } catch (error) {
    if (error.code === 'ENOENT') return {}
    throw error
  }
}

function invalid(message) {
  throw Object.assign(new Error(message), { status: 400 })
}

// 仅更新提交的字段。null 恢复自动，空数组表示手动指定无触发词。
export async function writeProfile(key, patch) {
  if (!patch || typeof patch !== 'object' || Array.isArray(patch)) invalid('资料格式无效')
  const changes = {}
  for (const [field, value] of Object.entries(patch)) {
    if (!['displayName', 'triggerWords', 'cover'].includes(field)) invalid('不支持的资料字段')
    if (value === null) {
      changes[field] = null
    } else if (field === 'displayName') {
      if (typeof value !== 'string' || !value.trim() || value.length > 160) invalid('名称须为 1–160 个字符')
      changes.displayName = value.trim()
    } else if (field === 'triggerWords') {
      if (typeof value !== 'string' || value.length > 4000) invalid('触发词最多 4000 个字符')
      changes.triggerWords = normalizeWords(value)
    } else {
      if (typeof value !== 'string' || !/^data:image\/(jpeg|png|webp|gif|avif);base64,/i.test(value)) invalid('请选择有效的封面图片')
      const bytes = Buffer.from(value.slice(value.indexOf(',') + 1), 'base64')
      try {
        const image = sharp(bytes, { limitInputPixels: 40000000 })
        const { format } = await image.metadata()
        if (!['jpeg', 'png', 'webp', 'gif', 'heif'].includes(format)) invalid('封面图片格式不支持')
        const cover = await image.rotate().resize(640, 640, { fit: 'inside', withoutEnlargement: true }).webp({ quality: 88 }).toBuffer()
        changes.cover = cover.toString('base64')
      } catch { invalid('无法读取封面，请更换图片') }
    }
  }
  // 图片处理期间可能有其他字段被编辑，写入前再读最新版本。
  const profile = readProfile(key)
  for (const [field, value] of Object.entries(changes)) {
    if (value === null) delete profile[field]
    else profile[field] = value
  }
  if ('cover' in changes) {
    if (changes.cover) profile.coverVersion = crypto.randomUUID()
    else delete profile.coverVersion
  }
  const file = profileFile(key)
  if (!Object.keys(profile).length) {
    fs.rmSync(file, { force: true })
    return
  }
  fs.mkdirSync(PROFILE_DIR, { recursive: true })
  const temp = file + '.tmp'
  try {
    fs.writeFileSync(temp, JSON.stringify(profile))
    fs.renameSync(temp, file)
  } finally { fs.rmSync(temp, { force: true }) }
}
