import { createClientRequestId } from '../utils/clientRequestId.js'
import { townPageHeader } from './townPage.js'
export { leaveTownPage } from './townPage.js'

const BASE = '/api'

function submitBackground(path, body = {}) {
  return request(path, { method: 'POST', body: { requestId: createClientRequestId(), ...body } })
}

export const getWardrobeCandidates = id => request(`/characters/${encodeURIComponent(id)}/wardrobe/candidates`)
export const createWardrobeCandidate = (id, body) => request(`/characters/${encodeURIComponent(id)}/wardrobe/candidates`, { method: 'POST', body })
export const deleteWardrobeCandidate = (id, candidateId) => request(`/characters/${encodeURIComponent(id)}/wardrobe/candidates/${encodeURIComponent(candidateId)}`, { method: 'DELETE' })

export const getPhotoStudioCatalog = () => request('/photo-studio/catalog')
export const describePhotoStudioPose = (image, signal, direction = '') => request('/photo-studio/describe-pose', { method: 'POST', body: { image, direction }, signal })
export const getPhotoStudioBackgrounds = () => request('/photo-studio/backgrounds')
export const generatePhotoStudioBackground = ({ description, signal }) => request('/photo-studio/background-draft', { method: 'POST', body: { description }, signal })
export const getPhotoStudioCapability = ({ refreshPose3D = false } = {}) =>
  request(refreshPose3D ? '/photo-studio/capability?refreshPose3D=1' : '/photo-studio/capability')
export const getPhotoStudioPose3D = id => request(`/photo-studio/jobs/${encodeURIComponent(id)}/pose3d`)
export const getPhotoStudioCharacters = () => request('/photo-studio/characters')
export const getPhotoStudioJobs = () => request('/photo-studio/jobs')
export const getPhotoStudioFinishes = () => request('/photo-studio/finishes')
export const setPhotoStudioFinishDefaults = body => request('/photo-studio/finish-defaults', { method: 'PUT', body })
export const retryPhotoStudioFinish = id => request(`/photo-studio/jobs/${encodeURIComponent(id)}/finish/retry`, { method: 'POST' })
export async function savePhotoStudioFinish(id, recipe, png, reuseForNewPhotos = true) {
  const response = await fetch(`${BASE}/photo-studio/jobs/${encodeURIComponent(id)}/finish`, {
    method: 'PUT', headers: { 'Content-Type': 'image/png', 'X-Studio-Recipe': encodeURIComponent(JSON.stringify(recipe)), 'X-Studio-Reuse': String(reuseForNewPhotos) }, body: png,
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(result.error || `保存成品失败（${response.status}）`)
  return result
}
export const getPhotoStudioJob = id => request(`/photo-studio/jobs/${encodeURIComponent(id)}`)
export const createPhotoStudioJob = body => request('/photo-studio/jobs', { method: 'POST', body })
export const createPhotoStudioBatch = body => request('/photo-studio/batches', { method: 'POST', body })
export const getPhotoStudioBatch = id => request(`/photo-studio/batches/${encodeURIComponent(id)}`)
export const stopPhotoStudioBatch = id => request(`/photo-studio/batches/${encodeURIComponent(id)}/stop`, { method: 'POST' })
export const getPhotoStudioPrompt = body => request('/photo-studio/prompt-preview', { method: 'POST', body })
export const generateStudioClothingDraft = ({ signal, ...body }) => request('/photo-studio/clothing-draft', { method: 'POST', body, signal })

export const getSystemRulesOverride = () => request('/config/system-rules')
export const saveSystemRulesOverride = content => request('/config/system-rules', { method: 'PUT', body: { content } })

export const getCohabitation = () => request('/cohabitation')
export const getResidenceActivity = signal => request('/cohabitation/activity', { signal, cache: 'no-store' })
export const setUserPresence = (roomId, atHome) => request('/cohabitation/presence', { method: 'PUT', body: { roomId, atHome } })
export const takeResidencePhoto = (id, onStage, includeUser) => streamGeneration(`/cohabitation/rooms/${id}/photo`, { includeUser }, onStage)
export const createResidence = body => request('/cohabitation/rooms', { method: 'POST', body })
export const renameResidence = (id, name) => request(`/cohabitation/rooms/${id}`, { method: 'PUT', body: { name } })
export const deleteResidence = id => request(`/cohabitation/rooms/${id}`, { method: 'DELETE' })
export const moveResidenceMember = (id, roomId) => request(`/cohabitation/members/${id}`, { method: 'PUT', body: { roomId } })

export const getGodSaysState = session => request(`/god-says/state${session ? `?session=${session}` : ''}`)
export const getGodSaysSessions = (before, beforeId) => request(`/god-says/sessions${before ? `?before=${encodeURIComponent(before)}${beforeId ? `&before_id=${beforeId}` : ''}` : ''}`)
export const deleteGodSaysSession = id => request(`/god-says/sessions/${encodeURIComponent(id)}`, { method: 'DELETE' })
export const createGodSaysSession = () => request('/god-says/sessions', { method: 'POST' })
export const sendGodSaysMessage = (client_id, text, images = [], session_id = null) => request('/god-says/runs', { method: 'POST', body: { client_id, text, images, session_id } })
export const stopGodSaysRun = id => request(`/god-says/runs/${id}/stop`, { method: 'POST' })
export const deleteGodSaysTurn = id => request(`/god-says/runs/${encodeURIComponent(id)}`, { method: 'DELETE' })
export const getGodAngel = () => request('/god-says/angel')
export const updateGodAngel = body => request('/god-says/angel', { method: 'PUT', body })
export const summonGodAngel = ({ personalities, custom } = {}) => request('/god-says/angel/summon', { method: 'POST', body: { personalities, custom } })
export const getGodAngelImageJobs = () => request('/god-says/angel/image-jobs')
export const getGodAngelImageJob = id => request(`/god-says/angel/image-jobs/${encodeURIComponent(id)}`)
export const generateGodAngelImage = body => request('/god-says/angel/image-jobs', { method: 'POST', body })
export const saveGodAngelAvatar = (base64, expected) => request('/god-says/angel/avatar', { method: 'POST', body: { expected, base64 } })
export const saveGodAngelStanding = (base64, scene = 'work') => request('/god-says/angel/standing', { method: 'POST', body: { base64, scene } })
export const removeGodAngelStanding = (scene = 'work') => request(`/god-says/angel/standing?scene=${encodeURIComponent(scene)}`, { method: 'DELETE' })
export const generateGodAngelClothingDraft = ({ basePrompt, scene, tags, brief, signal }) => request('/god-says/angel/clothing-draft', { method: 'POST', body: { basePrompt, scene, tags, brief }, signal })
export const getGodWorldEvents = session => request(`/god-says/world-events${session ? `?session=${session}` : ''}`)
export const getGodAngelActivity = () => request('/god-says/activity')
export const retryGodWorldEvent = id => request(`/god-says/world-events/${id}/retry`, { method: 'POST' })
export const endGodTownEffect = id => request(`/god-says/world-events/${id}/end`, { method: 'POST' })

export const getLogs = after => request('/logs' + (after ? `?after=${after}` : ''))
export const clearLogs = () => request('/logs', { method: 'DELETE' })

export const getPromptPresets = () => request('/presets')
export const createPromptPreset = body => request('/presets', { method: 'POST', body })
export const updatePromptPreset = (id, body) => request(`/presets/${id}`, { method: 'PUT', body })
export const activatePromptPreset = (id, active, expectedRevision) => request(`/presets/${id}/active`, { method: 'PUT', body: { active, expectedRevision } })
export const deletePromptPreset = (id, expectedRevision) => request(`/presets/${id}`, { method: 'DELETE', body: { expectedRevision } })
export const previewPromptPreset = body => request('/presets/preview', { method: 'POST', body })

/**
 * 统一请求基元：非 2xx 自动抛出服务端 error 信息，成功返回解析后的 JSON。
 *
 * ★ 关于「新功能报 404」：本机后端没有热重载，改了 agent-core 的代码后必须重启服务，
 *   否则新路由根本不存在 —— Express 会直接吐一段 HTML（`Cannot POST /api/xxx`），
 *   而不是我们约定的 JSON `{ error }`。这类 404 极容易被误当成功能 bug。
 *   这里统一识别并补一句人话提示，省得每个调用点各写一遍
 *   （已踩三次：日报删除 / 传媒批量操作 / 外观扩写）。
 */
export async function request(path, { method = 'GET', body, headers, signal, cache, keepalive } = {}) {
  if (method === 'POST' && /^\/(?:town\/|events\/(?:town(?::|%3A))?\d+\/(?:choose|regenerate-image)$)/i.test(path)) headers = { ...headers, ...townPageHeader() }
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: body !== undefined ? { 'Content-Type': 'application/json', ...headers } : headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal,
    cache,
    keepalive,
  })
  const raw = await res.text()
  let result = {}
  try { result = raw ? JSON.parse(raw) : {} } catch { /* 非 JSON（多半是 Express 默认 HTML 错误页） */ }
  if (!res.ok) {
    // 404 + 拿不到结构化 error ⇒ 路由没注册（后端是旧代码），而不是"功能坏了"
    const isMissingRoute = res.status === 404 && !result.error && !result.message
    if (isMissingRoute) {
      throw new Error('接口不存在：后端服务还是旧代码，请先在启动器里重启服务再试')
    }
    throw Object.assign(new Error(result.error || result.message || `请求失败 (${res.status})`), { status: res.status })
  }
  return result
}

// 统一 SSE 解析循环：按行解析 event:/data: 帧，每帧回调 onEvent(event, data)。
// data 帧回调 JSON 解析后的对象；仅 event 行时 data 为 undefined。注释行（如 `: keepalive`）回调 onComment。
// 读取错误向上抛（由调用方决定静默断开还是向下游报错），流自然结束则正常返回。
async function consumeSSE(res, onEvent, terminalEvents, onComment) {
  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ''
  let eventType = null
  let eventId
  while (true) {
    const { done, value } = await reader.read()
    if (done) return
    const chunk = decoder.decode(value, { stream: true })
    buffer += chunk
    // 招募草稿可能携带立绘，只在收到换行时扫描累积的 JSON。
    if (!chunk.includes('\n')) continue
    const lines = buffer.split('\n')
    buffer = lines.pop() || ''
    for (const line of lines) {
      if (line.startsWith('event: ')) {
        eventType = line.slice(7).trim()
        eventId = undefined
        onEvent(eventType, undefined)
      } else if (line.startsWith(':')) {
        onComment?.()
      } else if (line.startsWith('id: ')) {
        eventId = Number(line.slice(4))
      } else if (line.startsWith('data: ')) {
        try {
          onEvent(eventType, JSON.parse(line.slice(6)), eventId)
          if (terminalEvents?.includes(eventType)) {
            void reader.cancel().catch(() => {})
            return
          }
        } catch { /* ignore parse errors */ }
      }
    }
  }
}

// ── 应用自身版本 ──
// 后端读取仓库根目录 VERSION，远端 tag 由 /api/github 提供。
export async function getAppVersion() {
  const data = await request('/version')
  return String(data?.version || '')
}

// ── Characters ──
export async function listCharacters() {
  return request(`/characters`)
}

export async function getMessages(characterId) {
  return request(`/characters/${characterId}/messages`)
}
export const retryChatImage = (characterId, taskId) =>
  request(`/characters/${characterId}/image-tasks/${taskId}/retry`, { method: 'POST' })
export const getDialogueTranscript = (id, cursor = {}) => request(`/characters/${id}/dialogue?${new URLSearchParams(cursor)}`)
export const getCharacterStandingState = id => request(`/characters/${id}/standing-display`)

export async function updateCharacter(id, data) {
  return request(`/characters/${id}`, { method: 'PUT', body: data })
}

// 设置角色置顶状态（幂等写入，不是 toggle —— 传目标值）
export async function togglePin(characterId, pinned) {
  return request(`/characters/${characterId}/pin`, { method: 'PUT', body: { pinned } })
}

// 开关角色的日程生成：关闭后不再刷 LLM 生成日程（省 token），
// 已生成的日程模板保留，角色仍按既有日程活动，只是内容不再变化
export async function setCharacterScheduleEnabled(characterId, enabled) {
  return request(`/characters/${characterId}/schedule-enabled`, { method: 'PUT', body: { enabled } })
}

export function setLifeTracksEnabled(characterId, enabled) {
  return request(`/characters/${characterId}/life-tracks`, { method: 'PUT', body: { enabled } })
}

export function getLifeTracks(characterId, before, since, { month, through } = {}) {
  const params = new URLSearchParams()
  if (characterId) params.set('character_id', characterId)
  if (before) params.set('before', before)
  if (since) params.set('since', since)
  if (month) params.set('month', month)
  if (through) params.set('through', through)
  return request('/characters/life-tracks?' + params, { cache: 'no-store' })
}

export function getLifeTracksUnreadCount() {
  return request('/characters/life-tracks/unread-count', { cache: 'no-store' })
}

export function markLifeTracksRead(through) {
  return request('/characters/life-tracks/mark-read', { method: 'POST', body: { through } })
}

export function setLifeTracksBudget(limit) {
  return request('/characters/life-tracks/budget', { method: 'PUT', body: { limit } })
}

// 批量开关全体角色的日程生成（「全量省 token」入口）
export async function setAllCharactersScheduleEnabled(enabled) {
  return request('/characters/schedule-enabled-all', { method: 'POST', body: { enabled } })
}

// ── 角色文件夹（单层分类）──
export function listCharacterFolders() {
  return request('/characters/folders')
}

export function createCharacterFolder(name) {
  return request('/characters/folders', { method: 'POST', body: { name } })
}

export function renameCharacterFolder(id, name) {
  return request(`/characters/folders/${id}`, { method: 'PUT', body: { name } })
}

export function deleteCharacterFolder(id) {
  return request(`/characters/folders/${id}`, { method: 'DELETE' })
}

/** 重排文件夹顺序（拖拽排序），ids 为期望的先后顺序 */
export function reorderCharacterFolders(ids) {
  return request('/characters/folders/reorder', { method: 'PUT', body: { ids } })
}

// folderId 传 null 表示移回「未分类」
export function moveCharacterToFolder(characterId, folderId) {
  return request(`/characters/${characterId}/folder`, { method: 'PUT', body: { folder_id: folderId } })
}

// ── 角色专属外观/形态 ──
export function listCharacterOutfits(characterId) {
  return request(`/characters/${characterId}/outfits`)
}

export function createCharacterOutfit(characterId, data) {
  return request(`/characters/${characterId}/outfits`, { method: 'POST', body: data })
}

export function updateCharacterOutfit(characterId, outfitId, data) {
  return request(`/characters/${characterId}/outfits/${outfitId}`, { method: 'PUT', body: data })
}

export function deleteCharacterOutfit(characterId, outfitId) {
  return request(`/characters/${characterId}/outfits/${outfitId}`, { method: 'DELETE' })
}

// ── 场景服装（工装/外出/居家/睡眠，由日程决定穿哪套）──

/** 该角色的场景服装 + 场景定义 */
export function listSceneOutfits(characterId) {
  return request(`/characters/${characterId}/outfits/scene`)
}

/** 此刻按日程该穿哪套（用于界面展示/调试） */
export function getCurrentSceneOutfit(characterId) {
  return request(`/characters/${characterId}/outfit-now`)
}

/**
 * 用 LLM 生成场景服装；save=true 时直接落库。
 * @param {object} [extra]
 * @param {string} [extra.baseAppearance] 常态外观（工装描述）：传了就**以它为基准**只换衣服，身体特征不变
 * @param {string[]} [extra.scenes] 只生成这几套（如 ['casual','home','sleep']）；不传则四套都出
 * @param {boolean} [extra.generateImages] 在后台设计、保存并生成对应形象，返回 task_id
 */
export function generateSceneOutfits(characterId, save = false, extra = {}) {
  return request(`/characters/${characterId}/outfits/generate`, { method: 'POST', body: { save, ...extra } })
}

/** 批量保存四套场景服装（同场景已存在则更新描述） */
export function saveSceneOutfits(characterId, outfits) {
  return request(`/characters/${characterId}/outfits/scene`, { method: 'PUT', body: { outfits } })
}

// ── 场景立绘（工装/私服/居家/睡衣四套形象，详情页左右切换）──

/** 四套场景立绘（未生成的场景返回空图；工装槽以默认立绘兜底） */
export function listSceneStandings(characterId) {
  return request(`/characters/${characterId}/standings`)
}

/** 场景立绘从生成提示词起进入后台；已有图时等待对比确认。传 prompt 时复用提示词。 */
export function generateSceneStanding(characterId, scene, requirement = '', prompt = '') {
  return submitBackground(`/characters/${characterId}/standings/generate`, { scene, requirement, prompt, background: true })
}

/** 上传本地图片作为某场景立绘（base64 data URL） */
export function uploadSceneStanding(characterId, scene, base64) {
  return request(`/characters/${characterId}/standings/upload`, { method: 'POST', body: { scene, base64 } })
}

/** 清掉某场景的显式立绘（工装槽会回落到默认立绘） */
export function deleteSceneStanding(characterId, scene) {
  return request(`/characters/${characterId}/standings/${encodeURIComponent(scene)}`, { method: 'DELETE' })
}

export async function clearMessages(characterId) {
  return request(`/characters/${characterId}/messages`, { method: 'DELETE' })
}

export async function undoLastRound(characterId) {
  return request(`/characters/${characterId}/messages/last-round`, { method: 'DELETE' })
}

export async function cutChatFrom(characterId, rawId) {
  return request(`/characters/${characterId}/messages/from/${rawId}`, { method: 'DELETE' })
}

export async function generateCharacter(description) {
  return request(`/characters/generate`, { method: 'POST', body: { description } })
}

/** 预览模式生成角色：只生成不入库，由前端确认后再调 createCharacter */
export async function generateCharacterPreview(description, { searchContext = '', onStage, signal } = {}) {
  const body = { description, save: false, searchContext }
  if (onStage) return streamGeneration('/characters/generate', body, onStage, signal)
  return request('/characters/generate', { method: 'POST', body, signal })
}

// 招募窗口的同一份请求可在收到交接凭证后改为后台执行。保留旧预览与神说的调用协议。
export function startRecruitment(input, { background = false, onStage, signal } = {}) {
  const path = '/characters/recruit/tasks'
  return background ? submitBackground(path, { ...input, background: true }) : streamGeneration(path, input, onStage, signal)
}

export function moveRecruitmentToBackground(ticket) {
  return request('/characters/recruit/background', { method: 'POST', body: { ticket } })
}

export function recruitmentAction(task, action, fields = {}) {
  return request('/characters/recruit/tasks/' + encodeURIComponent(task.id) + '/' + action, {
    method: 'POST', body: { token: task.token, revision: task.revision, ...fields },
  })
}

export async function generatePersonaDraft(id, body, onStage, signal) {
  return streamGeneration('/characters/' + id + '/persona-draft', body, onStage, signal)
}

async function streamGeneration(path, body, onStage, signal) {
  const response = await fetch(BASE + path, {
    method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'text/event-stream' }, body: JSON.stringify(body), signal,
  })
  if (!response.ok) throw new Error((await response.json()).error || '生成失败')
  if (response.headers.get('content-type')?.includes('application/json')) return response.json()
  let result, error
  await consumeSSE(response, (event, data) => {
    if (!data) return
    if (event === 'stage') onStage(data)
    if (event === 'result') result = data
    if (event === 'error') error = data.error
  }, ['result', 'error'])
  if (!result) throw new Error(error || '生成连接中断，请重试')
  return result
}
export const applyCharacterPersona = (id, body) => request('/characters/' + id + '/apply-persona', { method: 'POST', body })

/** 只重试已选百科页面的立绘，不调用角色生成、不修改角色卡。 */
export function retryCharacterReferenceImage(pageUrl, { name, ip, signal } = {}) {
  return request('/characters/reference-image', { method: 'POST', body: { pageUrl, name, ip }, signal })
}

/** 导入酒馆角色卡（PNG 内嵌 chara / JSON 卡），返回预览数据，直接进入招募预览步骤 */
export async function importCharacterCard({ data, mimetype, filename }) {
  return request(`/characters/import-card`, { method: 'POST', body: { data, mimetype, filename } })
}
/** 直接创建角色（确认入库） */
export async function createCharacter(data) {
  return request(`/characters`, { method: 'POST', body: data })
}

// ── 表情包管理 ──
export function startEmojiTask(body) {
  return submitBackground('/characters/emoji/tasks', body)
}

export function controlEmojiTask(task, command) {
  return request('/characters/emoji/tasks/' + encodeURIComponent(task.id) + '/' + command, {
    method: 'POST', body: { token: task.token },
  })
}

export function getEmojiOverview() {
  return request(`/characters/emoji/overview`)
}

// ── 表情包配置单（多套独立启用） ──
export function createEmojiSet(characterId, name = '') {
  return request(`/characters/emoji/sets`, { method: 'POST', body: { character_id: characterId, name } })
}

export function activateEmojiSet(setId, enabled = true) {
  return request(`/characters/emoji/sets/${setId}/activate`, { method: 'POST', body: { enabled } })
}

export function renameEmojiSet(setId, name) {
  return request(`/characters/emoji/sets/${setId}`, { method: 'PUT', body: { name } })
}

export function deleteEmojiSet(setId) {
  return request(`/characters/emoji/sets/${setId}`, { method: 'DELETE' })
}

export function getEmojiCategories() {
  return request(`/characters/emoji/categories`)
}

export function updateEmojiCategories(keys) {
  return request(`/characters/emoji/categories`, { method: 'PUT', body: { keys } })
}

export function getEmojiFixedTags() {
  return request(`/characters/emoji/tags`)
}

export function updateEmojiFixedTags(tags, styleMode, resolution) {
  return request(`/characters/emoji/tags`, {
    method: 'PUT',
    body: { tags, styleMode, ...(resolution ? { resolution } : {}) },
  })
}

export function preflightEmojiOutfits(character_ids, outfitScene = 'work') {
  return request(`/characters/emoji/outfits/preflight`, { method: 'POST', body: { character_ids, outfitScene } })
}

export function generateEmojiPrompts(character_ids, style = '', setId = null, options = {}) {
  return request(`/characters/emoji/prompts`, { method: 'POST', body: { character_ids, style, set_id: setId, ...options } })
}

export function generateEmojiImages(character_ids, keys = [], artist = '@ebora', includeDone = false, setId = null) {
  return request(`/characters/emoji/images`, {
    method: 'POST',
    body: { character_ids, keys, artist, includeDone: !!includeDone, set_id: setId },
  })
}

export function regenerateEmojiPrompt(characterId, key, style = '', setId = null, options = {}) {
  return request(`/characters/emoji/${characterId}/${key}/prompt`, { method: 'POST', body: { style, set_id: setId, ...options } })
}

export function regenerateEmojiImage(characterId, key, artist = '@ebora', setId = null) {
  return request(`/characters/emoji/${characterId}/${key}/image`, { method: 'POST', body: { artist, set_id: setId } })
}

export function uploadEmojiImage(characterId, key, base64, setId = null) {
  return request(`/characters/emoji/${characterId}/${encodeURIComponent(key)}/upload`, {
    method: 'POST',
    body: { base64, set_id: setId },
  })
}

export function deleteEmoji(characterId, key, setId = null) {
  const query = setId ? `?set_id=${setId}` : ''
  return request(`/characters/emoji/${characterId}/${key}${query}`, { method: 'DELETE' })
}

export async function deleteCharacter(id) {
  return request(`/characters/${id}`, { method: 'DELETE' })
}

export async function uploadAvatar(characterId, base64, expected) {
  return request(`/characters/${characterId}/avatar`, { method: 'POST', body: { expected, base64 } })
}

export async function getRecentImages(characterId) {
  return request(`/characters/${characterId}/recent-images`)
}

/** AI 生成角色头像（脸部特写，表情跟随人格） */
export function generateAvatar(characterId) {
  return submitBackground(`/characters/${characterId}/generate-avatar`, { background: true })
}

/** 上传/清除角色聊天背景（base64，空串 = 恢复默认） */
export async function uploadChatBg(characterId, base64, target = 'chat', expected) {
  return request(`/characters/${characterId}/chat-bg`, { method: 'POST', body: { expected, base64, target } })
}

export function generateChatBg(characterId, requirement = '', target = 'galgame', previewOnly = false, aspect) {
  return request(`/characters/${characterId}/generate-chat-bg`, { method: 'POST', body: { requirement, target, previewOnly, background: !!aspect, aspect, requestId: aspect ? createClientRequestId() : undefined } })
}

/** 生成角色立绘（requirement 为额外立绘需求，可空） */
export function generateStanding(characterId, requirement = '') {
  return request(`/characters/${characterId}/generate-standing`, { method: 'POST', body: { requirement } })
}

/** 删除角色立绘 */
export function deleteStanding(characterId) {
  return request(`/characters/${characterId}/standing`, { method: 'DELETE' })
}

/** 上传本地图片作为角色立绘（base64 data URL，替换旧立绘） */
export function uploadStanding(characterId, base64) {
  return request(`/characters/${characterId}/standing-upload`, { method: 'POST', body: { base64 } })
}

/** 修正外观：上传参考图（base64 data URL）+ 当前整卡文本（可为待确认的草稿卡），邻舍分析后重写「## 你的外观」（不入库，由前端回填）
 *  sceneLabel 用于按场景追加硬性约束（如睡衣必须赤脚）——原先没传，导致修睡衣与修工装走同一条提示词。 */
export function refineAppearanceDraft({ image, userProfile, basePrompt, displayName, sceneLabel, recruitment = false, signal }) {
  if (userProfile) {
    const { nickname, gender, appearance, persona } = userProfile
    return request('/characters/user/refine-appearance-draft', {
      method: 'POST', body: { image, nickname, gender, appearance, persona }, signal,
    })
  }
  return request(recruitment ? '/characters/recruit/refine-appearance-draft' : '/characters/refine-appearance-draft', {
    method: 'POST',
    body: { image, base_prompt: basePrompt, display_name: displayName, scene_label: sceneLabel },
    signal,
  })
}

/** 修正外观·文字模式：按纯文字要点扩写外观描述（不出图，只走文本 LLM；不入库，由前端回填） */
export function expandAppearanceDraft({ brief, characterId, basePrompt, displayName, sceneLabel }) {
  return request('/characters/expand-appearance-draft', {
    method: 'POST',
    body: { brief, character_id: characterId, base_prompt: basePrompt, display_name: displayName, scene_label: sceneLabel },
  })
}

export const getClothingLibrary = () => request('/characters/clothing-library')
export const generateClothingAppearanceDraft = ({ characterId, nickname, basePrompt, scene, tags, brief, signal }) => request('/characters/clothing-appearance-draft', {
  method: 'POST', body: { character_id: characterId, nickname, base_prompt: basePrompt, scene, tags, brief }, signal,
})

/** 生成角色立绘任务（已有立绘时走对比确认，requirement 为额外需求 / prompt 为直接复用提示词） */
export function generateStandingTask(characterId, body = {}) {
  return submitBackground(`/characters/${characterId}/generate-standing-task`, body)
}

/** 用已有英文 prompt 直接重出立绘（不重新请求提示词） */
export function regenerateStandingImage(characterId, prompt) {
  return request(`/characters/${characterId}/generate-standing-image`, { method: 'POST', body: { prompt } })
}

/** 当前立绘姿势风格（normal / dynamic，全局设置） */
export function getStandingMode() {
  return request(`/characters/standing-mode`)
}

/** 切换立绘姿势风格（system_settings 持久化） */
export function updateStandingMode(mode) {
  return request(`/characters/standing-mode`, { method: 'PUT', body: { mode } })
}

// ── Workflows ──
export async function getWorkflows() {
  return request(`/workflows`)
}

// ── Character Relationships ──
export const getRelationshipGraph = () => request('/relationships/graph')

export async function getRelationships(characterId) {
  return request(`/relationships?character_id=${characterId}`)
}

export async function createRelationship(from_character_id, to_character_id, relationship_text) {
  return request(`/relationships`, { method: 'POST', body: { from_character_id, to_character_id, relationship_text } })
}

export async function updateRelationship(id, relationship_text) {
  return request(`/relationships/${id}`, { method: 'PUT', body: { relationship_text } })
}

export async function deleteRelationship(id) {
  return request(`/relationships/${id}`, { method: 'DELETE' })
}

export async function deduceRelationships(characterId, boost, excludeNames) {
  return request(`/relationships/deduce`, { method: 'POST', body: { characterId, boost, excludeNames } })
}

export async function deduceUserRelationships(boost, excludeNames) {
  return request(`/relationships/deduce`, { method: 'POST', body: { mode: 'user', boost, excludeNames } })
}

// ── User Relationships ──
export async function getUserRelationships() {
  return request(`/user-relationships`)
}

export async function createUserRelationship(character_id, relationship_text) {
  return request(`/user-relationships`, { method: 'POST', body: { character_id, relationship_text } })
}

export async function updateUserRelationship(id, relationship_text) {
  return request(`/user-relationships/${id}`, { method: 'PUT', body: { relationship_text } })
}

export async function deleteUserRelationship(id) {
  return request(`/user-relationships/${id}`, { method: 'DELETE' })
}

export function chatStream(characterId, message, clientMsgId, { imageMode, townContext, galgameMode, resume, stickerId } = {}) {
  const controller = new AbortController()
  let hasResponse = Boolean(resume)
  let detaching = false
  const path = `${BASE}/characters/${characterId}/chat`
  const body = JSON.stringify({ message, client_msg_id: clientMsgId, image_mode: imageMode, stickerId,
    force_image_gen: imageMode === 'force', ...(galgameMode ? { galgame_mode: true } : {}), townContext })
  const stream = new ReadableStream({
    async start(outerController) {
      let accepted = Boolean(resume)
      let after = 0
      let failures = 0
      while (!controller.signal.aborted) {
        const attempt = new AbortController()
        const abortAttempt = () => attempt.abort()
        const timeout = setTimeout(abortAttempt, 8000)
        controller.signal.addEventListener('abort', abortAttempt, { once: true })
        try {
          const res = await (accepted
            ? fetch(`${path}/${encodeURIComponent(clientMsgId)}?after=${after}`, { signal: attempt.signal, cache: 'no-store' })
            : fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(townContext ? townPageHeader() : {}) }, body, signal: attempt.signal }))
            .finally(() => clearTimeout(timeout))
          hasResponse = true
          if (detaching) {
            void res.body?.cancel().catch(() => {})
            break
          }
          if (res.status >= 500) {
            void res.body?.cancel().catch(() => {})
            throw new Error(`聊天连接暂不可用 (${res.status})`)
          }
          if (!res.ok) {
            const detail = await res.json().catch(() => ({}))
            outerController.error(Object.assign(new Error(detail.error || `聊天请求失败 (${res.status})`), {
              status: res.status, code: detail.code, accepted,
            }))
            return
          }
          if (res.headers.get('Content-Type')?.includes('application/json')) {
            const json = await res.json()
            if (json.queued) outerController.enqueue({ event: 'queued', data: json })
            outerController.close()
            return
          }

          accepted ||= res.headers.get('X-Private-Chat-Stream') === '1'
          let ended = false
          await consumeSSE(res, (event, data, id) => {
            if (data === undefined) return
            if (Number.isSafeInteger(id)) after = id
            failures = 0
            if (event === 'chat_stream_end') ended = true
            else outerController.enqueue({ event, data })
          }, ['chat_stream_end'], () => {
            failures = 0
            outerController.enqueue({ event: 'keepalive', data: {} })
          })
          if (ended || !accepted) {
            outerController.close()
            return
          }
          throw new Error('回复连接已断开')
        } catch (err) {
          if (controller.signal.aborted) break
          if (++failures > 3) {
            outerController.error(Object.assign(new Error('连接中断，请稍后重试'), { accepted, cause: err }))
            return
          }
          await new Promise(resolve => setTimeout(resolve, failures * 1000))
        } finally {
          controller.signal.removeEventListener('abort', abortAttempt)
        }
      }
      outerController.close()
    },
    cancel() { controller.abort() },
  })
  return {
    stream,
    abort: () => controller.abort(),
    detach() {
      // The first POST still needs a chance to reach the server on a quick character switch.
      detaching = true
      if (hasResponse) controller.abort()
    },
  }
}

// ── Groups（群聊）──
export async function listGroups() {
  return request(`/groups`)
}

export function createGroup({ name, topic, member_ids }) {
  return request(`/groups`, { method: 'POST', body: { name, topic, member_ids } })
}

export async function updateGroup(id, data) {
  return request(`/groups/${id}`, { method: 'PATCH', body: data })
}

/** 设置群头像（base64 png）；传空值 = 恢复默认的成员拼图 */
export async function uploadGroupAvatar(id, base64) {
  return request(`/groups/${id}/avatar`, { method: 'POST', body: { base64 } })
}

export async function deleteGroup(id) {
  return request(`/groups/${id}`, { method: 'DELETE' })
}

export function undoLastGroupRound(id) {
  return request(`/groups/${id}/messages/last-round`, { method: 'DELETE' })
}

export function cutGroupChatFrom(id, rawId) {
  return request(`/groups/${id}/messages/from/${rawId}`, { method: 'DELETE' })
}

export async function getGroupMessages(id) {
  return request(`/groups/${id}/messages`)
}

export async function markGroupSeen(id, body) {
  return request(`/groups/${id}/seen`, { method: 'POST', body, keepalive: true })
}

/** 冷场续聊：用户停留但没人说话时触发角色继续聊（消息经统一 SSE 到达） */
export async function nudgeGroup(id) {
  return request(`/groups/${id}/nudge`, { method: 'POST' })
}

/** 群聊发言：SSE 流式返回本轮剧本（解析格式与 chatStream 一致）
 * @param {Array<{text, client_msg_id}>} items - 支持一次携带多条聚合消息
 * @param {number|null} truncateAfterMsgId - 打断播放时抛弃该 id 之后未上屏的分句
 */
export function groupChatStream(groupId, items, truncateAfterMsgId = null) {
  const controller = new AbortController()
  const stream = new ReadableStream({
    async start(outerController) {
      let res
      try {
        res = await fetch(`${BASE}/groups/${groupId}/chat`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: items, truncate_after_msg_id: truncateAfterMsgId }),
          signal: controller.signal,
        })
      } catch (err) {
        if (err.name === 'AbortError') { outerController.close(); return }
        outerController.error(err)
        return
      }
      if (!res.ok) {
        outerController.error(new Error(`Server returned ${res.status}`))
        return
      }
      try {
        await consumeSSE(res, (event, data) => {
          if (data !== undefined) {
            outerController.enqueue({ type: 'data', event, data })
          }
        })
        outerController.close()
      } catch (err) {
        if (err.name !== 'AbortError') outerController.error(err)
      }
    },
  })
  return { stream, abort: () => controller.abort() }
}

// ── Config ──
export async function getConfig() {
  return request(`/config`)
}

export async function updateComfyConfig(data) {
  return request(`/config/comfy`, { method: 'PUT', body: data })
}

export async function fetchLorasFiles() {
  return request(`/config/loras-files`)
}

export async function fetchLoraCatalog({ refresh = false, signal } = {}) {
  const data = await request(`/config/loras-catalog${refresh ? '?refresh=1' : ''}`, { signal })
  if (!Array.isArray(data?.loras)) throw new Error('后端未返回 LoRA 目录，请重启后端服务后重试')
  return data
}

export function editLoraProfile(id, body) {
  return request('/config/loras-catalog/' + encodeURIComponent(id), { method: 'PATCH', body })
}

export function cacheAllLoraCatalog() {
  return request('/config/loras-catalog/cache-all', { method: 'POST' })
}

export function fetchGlobalLoraSettings({ signal } = {}) {
  return request('/config/global-lora', { signal })
}

export function updateGlobalLora(loras, activePresetId) {
  return request('/config/global-lora', { method: 'PUT', body: { loras, activePresetId } })
}

export function addGlobalLoraPreset(name, loras) {
  return request('/config/global-lora/presets', { method: 'POST', body: { name, loras } })
}

export function activateGlobalLoraPreset(id) {
  return request(`/config/global-lora/presets/${encodeURIComponent(id)}/activate`, { method: 'POST' })
}

export function deleteGlobalLoraPreset(id) {
  return request(`/config/global-lora/presets/${encodeURIComponent(id)}`, { method: 'DELETE' })
}

/** 更新 HiresFix 细化专用 LoRA（仅作用于放大细化工作流） */
/** 更新 HiresFix 细化完整设置（LoRA + 步数/重绘幅度/CFG） */
export function updateHiresSettings({ loras, steps, cfg, denoise, maxSize, artistMode, artist, samplingMode, globalLoraScale, sourceBlend, upscaleModel, workflowMode }) {
  return request(`/config/hires`, { method: 'PUT', body: { loras, steps, cfg, denoise, maxSize, artistMode, artist, samplingMode, globalLoraScale, sourceBlend, upscaleModel, workflowMode } })
}

export async function updateFeatureFlag(key, value) {
  await request(`/config/features`, { method: 'PUT', body: { key, value } })
}

// ── 角色操作反馈（右下角轻通知）──

/** 本次候选需要的素材：该角色启用表情包配置单里已完成的图片 + 头像（不做任何生成） */
export function getCharacterReactionAssets(characterId) {
  return request(`/characters/${characterId}/reaction-assets`)
}

/** 低概率即时反应：一次获准事件至多一次请求，由后端校验事实与额度 */
export function requestCharacterReaction(payload, { signal } = {}) {
  return request(`/character-reactions/instant`, { method: 'POST', body: payload, signal })
}

/** 短句包（M2）：按角色读取 / 用户主动生成 / 删除。只有 generate 会产生模型调用 */
export function getCharacterReactionPack(characterId) {
  return request(`/character-reactions/packs/${characterId}`)
}

export function generateCharacterReactionPack(characterId, eventTypes) {
  const body = Array.isArray(eventTypes) ? { eventTypes } : {}
  return request(`/character-reactions/packs/${characterId}/generate`, { method: 'POST', body })
}

export function deleteCharacterReactionPack(characterId) {
  return request(`/character-reactions/packs/${characterId}`, { method: 'DELETE' })
}

/** 保存用户手动编辑的短句包（服务端走同一套严格校验） */
export function saveCharacterReactionPack(characterId, pack) {
  return request(`/character-reactions/packs/${characterId}`, { method: 'PUT', body: { pack } })
}

export function updateProactiveFreq(value, mode) {
  return request('/config/proactive-freq', { method: 'PUT', body: { value, mode } })
}

/** 更新群聊 LLM 温度 0.5~1.2（所有群共享） */
export function updateGroupTemperature(value) {
  return request(`/config/group-temperature`, { method: 'PUT', body: { value } })
}

export function updateGroupActivity(value) {
  return request('/config/group-activity', { method: 'PUT', body: { value } })
}

/** 更新群聊记忆总结/滑动窗口推进轮次（所有群共享） */
export function updateGroupSummaryInterval(value) {
  return request(`/config/group-summary-interval`, { method: 'PUT', body: { value } })
}

/** 更新奇遇触发频率 0~1 */
export async function updateEventFreq(value) {
  await request(`/config/event-freq`, { method: 'PUT', body: { value } })
}

/** 更新朋友圈频率（0~24）；mode 区分「默认」与具体时间档。 */
export async function updateMomentFreq(value, mode) {
  await request(`/config/moment-freq`, { method: 'PUT', body: { value, mode } })
}

/** 更新日程刷新周期（天，1~3）与独立思考设置 */
export async function updateScheduleRefreshDays(value, disableThinking) {
  await request(`/config/schedule-refresh-days`, { method: 'PUT', body: { value, disableThinking } })
}

/** 更新后台 LLM 并发数 1~10 */
export async function updateBackgroundConcurrency(value) {
  await request(`/config/background-llm-concurrency`, { method: 'PUT', body: { value } })
}

/** 更新防打扰模式总开关 */
export async function updateDisturbMode(value) {
  return request(`/config/disturb-mode`, { method: 'PUT', body: { value } })
}

/** 更新防打扰时间段和角色列表 */
export async function updateDisturbSettings(data) {
  return request(`/config/disturb-settings`, { method: 'PUT', body: data })
}

/** 设置天气城市 */
export async function updateWeatherCity(city) {
  return request(`/config/weather-city`, { method: 'PUT', body: { city } })
}

function llmProfileUrl(path, profileId) {
  return profileId ? `${path}?profileId=${encodeURIComponent(profileId)}` : path
}

export function getLlmProfileConfig(profileId) {
  return request(llmProfileUrl('/config/llm', profileId))
}

export function getLlmRouting() {
  return request('/config/llm/routing', { cache: 'no-store' })
}

export function setLlmRouting(assignments) {
  return request('/config/llm/routing', { method: 'PUT', body: assignments })
}

export async function updateLlmConfig(data, profileId) {
  return request(llmProfileUrl('/config/llm', profileId), { method: 'PUT', body: data })
}

export function testLlmConnection(data, profileId) {
  return request(llmProfileUrl('/config/llm/test', profileId), { method: 'POST', body: data })
}

export function validateVertexServiceAccount(data, profileId) {
  return request(llmProfileUrl('/config/llm/vertex/validate', profileId), { method: 'POST', body: data })
}

export function fetchLlmApiKey(profileId) {
  return request(llmProfileUrl('/config/llm/key', profileId))
}

export function fetchLlmModels(data, profileId) {
  return request(llmProfileUrl('/config/llm/models', profileId), { method: 'POST', body: data })
}

// ── LLM Profile 管理 ──

export async function getLlmProfiles() {
  return request('/config/llm/profiles', { cache: 'no-store' })
}

export async function addLlmProfile(name, config = {}, profileId) {
  return request(llmProfileUrl('/config/llm/profiles', profileId), { method: 'POST', body: { name, ...config } })
}

export async function deleteLlmProfile(id) {
  return request(`/config/llm/profiles/${id}`, { method: 'DELETE' })
}

export async function activateLlmProfile(id) {
  return request(`/config/llm/profiles/${id}/activate`, { method: 'POST' })
}

export async function syncActiveLlmProfile() {
  await request(`/config/llm/profiles/active/sync`, { method: 'PUT' })
}

// ── NovelAI 配置 Profile 管理 ──

export async function getNovelaiProfiles() {
  return request(`/config/novelai/profiles`)
}

/** 新增配置：后端默认复制当前生效的整套 NovelAI 参数（含 API Key） */
export async function addNovelaiProfile(name) {
  return request(`/config/novelai/profiles`, { method: 'POST', body: { name } })
}

export async function deleteNovelaiProfile(id) {
  return request(`/config/novelai/profiles/${id}`, { method: 'DELETE' })
}

export async function activateNovelaiProfile(id) {
  return request(`/config/novelai/profiles/${id}/activate`, { method: 'POST' })
}

// ── Chat Memory ──
async function jsonRequest(url, options) {
  if (options?.method === 'POST' && url.startsWith(BASE + '/town/') && !/\/(?:heartbeat|move|dir|hold|release|carry)$/.test(url)) {
    options = { ...options, headers: { ...options.headers, ...townPageHeader() } }
  }
  const res = await fetch(url, options)
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw Object.assign(new Error(data.error || `Request failed (${res.status})`), { status: res.status, code: data.code, requestId: data.requestId, characterId: data.characterId })
  return data
}

export function getMemoryConfig() {
  return request(`/config/memory`)
}

export function updateMemoryConfig(data) {
  return request(`/config/memory`, { method: 'PUT', body: data })
}

export function testMemoryEmbedding(data) {
  return request(`/config/memory/test-embedding`, { method: 'POST', body: data })
}

export function testMemoryReranker(data) {
  return request(`/config/memory/test-reranker`, { method: 'POST', body: data })
}

export function getMemoryStats() {
  return request(`/memory/stats`)
}

export const getMemorySky = signal => request('/memory/sky', { signal, cache: 'no-store' })
export const getMemoryStar = (key, after, signal, view = 'matches') =>
  request(`/memory/sky/${encodeURIComponent(key)}?after=${after}&view=${encodeURIComponent(view)}`, { signal, cache: 'no-store' })

// 记忆系统体检：当前生效配置 + 缺失项 + 每条问题的处置建议（设置页展示用）
export function getMemoryHealth() {
  return request(`/memory/health`)
}

// 阶段三：整理 daemon 运行状态 + 待整理候选数
export function getConsolidationState() {
  return request(`/memory/consolidation/state`)
}

// 阶段四：archived 记忆恢复
export function restoreMemoryFragment(id) {
  return request(`/memory/fragments/${encodeURIComponent(id)}/restore`, { method: 'POST' })
}

// 阶段三：整理 daemon 任务队列与手动触发
export function getConsolidationJobs(limit = 30) {
  return request(`/memory/consolidation/jobs?limit=${encodeURIComponent(limit)}`)
}

export function runConsolidationNow() {
  return request(`/memory/consolidation/run`, { method: 'POST' })
}

export function getMemoryFragments(params = {}) {
  const query = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') query.set(key, value)
  }
  return request(`/memory/fragments?${query}`)
}

export function searchMemories(queryText, options = {}) {
  const query = new URLSearchParams({ q: queryText })
  if (options.conversationId) query.set('conversation_id', options.conversationId)
  if (options.topK) query.set('top_k', options.topK)
  return request(`/memory/search?${query}`)
}

export function deleteMemoryFragment(id) {
  return request(`/memory/fragments/${encodeURIComponent(id)}`, { method: 'DELETE' })
}

export function getMemoryIndexJobs(limit = 30) {
  return request(`/memory/index-jobs?limit=${encodeURIComponent(limit)}`)
}

export function reindexMemories() {
  return request(`/memory/reindex`, { method: 'POST' })
}

export function retryFailedMemories() {
  return request(`/memory/retry-failed`, { method: 'POST' })
}

export function skipFailedMemoryIndexes(fragmentIds) {
  return request('/memory/skip-failed', { method: 'POST', body: { fragmentIds } })
}

// ── World Settings ──
export async function getWorldSettings() {
  return request(`/config/world-settings`)
}
export const getWorldLorebook = id => request(`/config/world-settings/${id}/lorebook`)
export const saveWorldLorebook = (id, body) => request(`/config/world-settings/${id}/lorebook`, { method:'PUT', body })
export const previewWorldLorebook = (id, body) => request(`/config/world-settings/${id}/lorebook/preview`, { method:'POST', body })
export const probeWorldLorebookCache = id => request(`/config/world-settings/${id}/lorebook/cache-probe`, { method:'POST', body:{} })

export async function createWorldSetting(data) {
  return request(`/config/world-settings`, { method: 'POST', body: data })
}

export async function updateWorldSetting(id, data) {
  return request(`/config/world-settings/${id}`, { method: 'PUT', body: data })
}

export async function deleteWorldSetting(id) {
  return request(`/config/world-settings/${id}`, { method: 'DELETE' })
}

export async function getSystemRules() {
  return request(`/config/system-rules`)
}

export async function polishWorldSetting(data) {
  return request(`/config/world-settings/polish`, { method: 'POST', body: data })
}

export async function polishWorldLanguageStyle(id, data) {
  return request(`/config/world-settings/${id}/language-style/polish`, { method: 'POST', body: data })
}

export async function activateWorldSetting(id) {
  return request(`/config/world-settings/${id}/activate`, { method: 'POST' })
}

// ── Global Rules ──
export async function getGlobalRules() {
  return request(`/config/rules`)
}

export async function updateGlobalRule(key, data) {
  return request(`/config/rules/${encodeURIComponent(key)}`, { method: 'PUT', body: data })
}

/** 获取单条规则的默认值（不修改，仅供预览） */
export async function getDefaultRule(key) {
  return request(`/config/rules/${encodeURIComponent(key)}/default`)
}

/** 重置单条全局规则为默认值 */
export async function resetGlobalRule(key) {
  return request(`/config/rules/${encodeURIComponent(key)}/reset`, { method: 'POST' })
}

// ── User Avatar ──
export async function getUserAvatar() {
  return request(`/config/user-avatar`)
}

export async function uploadUserAvatar(base64, expected) {
  return request(`/config/user-avatar`, { method: 'POST', body: { expected, base64 } })
}

// ── User config (nickname + persona) ──
export async function getUserConfig() {
  return request(`/config/user`)
}

export async function updateUserConfig(data) {
  return request(`/config/user`, { method: 'PUT', body: data })
}

// ── 测试画风（固定提示词，不存 DB；mode: 'chat' | 'moments'；prompt 可选覆盖默认；
// sceneDesc 可选自由画面描述 → LLM 完善；reuseSceneLoras 复用上次自由画面测试匹配到的角色 lora）──
export async function testStyle({ artist, width, height, mode = 'chat', prompt = '', sceneDesc = '', includeUser, reuseSceneLoras = false, alreadyPrepared = false } = {}, { onPrompt } = {}) {
  const body = { artist, width, height, mode };
  if (prompt) body.prompt = prompt;
  if (sceneDesc) body.sceneDesc = sceneDesc;
  if (sceneDesc && typeof includeUser === 'boolean') body.includeUser = includeUser
  if (reuseSceneLoras) body.reuseSceneLoras = true;
  if (alreadyPrepared) body.alreadyPrepared = true;
  if (!onPrompt) return request('/images/test-style', { method: 'POST', body })
  const res = await fetch(`${BASE}/images/test-style`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...body, stream: true }),
  })
  // 兼容尚未重启的旧后端，以及鉴权等中间件返回的 JSON 错误。
  if (!res.ok || !res.headers.get('content-type')?.includes('text/event-stream')) {
    const result = await res.json()
    if (!res.ok) throw new Error(result.error || `请求失败 (${res.status})`)
    return result
  }
  let result
  await consumeSSE(res, (event, data) => {
    if (!data) return
    if (event === 'prompt') onPrompt(data)
    else if (event === 'result') result = data
  })
  if (!result) throw new Error('生成连接已中断，请重试')
  return result
}

/** 测试细化（最近一张图，HiresFix 参数流程，不落盘，返回原图+细化图） */
export function testHires() {
  return request(`/images/test-hires`, { method: 'POST' });
}

// ── Moments 朋友圈 ──
export const getMomentTimeline = signal => request('/moments/timeline', { signal })
export const getMomentBatch = (ids, signal) => request('/moments/batch?ids=' + ids.join(','), { signal })

/**
 * 分页拉取朋友圈帖子（服务端 keyset 分页：发布时间、id 倒序，before_id 定位时间游标）
 * @param {{ limit?: number, beforeId?: number }} opts 缺省 limit=1000；传 beforeId 续拉下一批
 */
export async function listMoments({ limit, beforeId } = {}) {
  const params = new URLSearchParams()
  if (limit) params.set('limit', limit)
  if (beforeId) params.set('before_id', beforeId)
  const qs = params.toString()
  return request(`/moments${qs ? `?${qs}` : ''}`)
}

/**
 * 连接朋友圈 SSE 推送流
 * @param {(post: object) => void} onNewPost 新帖回调
 * @returns {{ close: () => void }} 关闭函数，含 _closed 标记用于重连判断
 */
export function connectMomentsStream(onNewPost) {
  const controller = new AbortController()
  const conn = { _closed: false }

  conn.close = () => {
    conn._closed = true
    controller.abort()
  }

  fetch(`${BASE}/moments/stream`, { signal: controller.signal })
    .then(async (res) => {
      if (!res.ok) {
        console.warn('[api] moments SSE connection failed:', res.status)
        conn._closed = true
        return
      }
      try {
        await consumeSSE(res, (event, data) => {
          if (data !== undefined && event === 'new_post') onNewPost(data)
        })
      } catch { /* 连接中断，交给上层重连逻辑 */ }
      conn._closed = true
    })
    .catch(err => {
      conn._closed = true
      if (err.name !== 'AbortError') {
        console.warn('[api] moments SSE error:', err.message)
      }
    })

  return conn
}

/**
 * 连接主动聊天 SSE 推送流
 * @param {(data: object) => void} onProactiveMessage 新主动消息回调
 * @returns {{ close: () => void }} 关闭函数，含 _closed 标记用于重连判断
 */
export function connectNotificationsStream(onProactiveMessage) {
  const controller = new AbortController()
  const conn = { _closed: false }

  conn.close = () => {
    conn._closed = true
    controller.abort()
  }

  fetch(`${BASE}/notifications/stream`, { signal: controller.signal })
    .then(async (res) => {
      if (!res.ok) {
        console.warn('[api] notifications SSE connection failed:', res.status)
        conn._closed = true
        return
      }
      try {
        await consumeSSE(res, (event, data) => {
          if (data !== undefined && event === 'proactive_message') onProactiveMessage(data)
        })
      } catch { /* 连接中断，交给上层重连逻辑 */ }
      conn._closed = true
    })
    .catch(err => {
      conn._closed = true
      if (err.name !== 'AbortError') {
        console.warn('[api] notifications SSE error:', err.message)
      }
    })

  return conn
}

/** 获取有未读主动消息的角色列表 */
export async function getProactiveUnread() {
  return request(`/notifications/unread`)
}

/** 标记某角色的主动消息已读 */
export async function markProactiveRead(characterId) {
  await request(`/notifications/mark-read/${characterId}`, { method: 'POST' })
}

export function markPrivateReplyRead(characterId, rawId) {
  return request(`/notifications/private-chat/${characterId}/read`, { method: 'POST', body: { raw_id: rawId } })
}

/** 调试：强制随机角色发起一次主动聊天 */
export async function forceProactive() {
  return request(`/notifications/force-proactive`, { method: 'POST' })
}

export async function getMoment(id) {
  return request(`/moments/${id}`)
}

/** 获取朋友圈未读计数 */
export async function getMomentsUnread() {
  return request(`/moments/unread-count`)
}

/** 清零朋友圈未读计数 */
export async function markMomentsRead() {
  return request(`/moments/mark-read`, { method: 'POST' })
}

export async function generateMoment(characterId, topicId, withUser = false) {
  return request(`/moments/generate`, { method: 'POST', body: { character_id: characterId, topic_id: topicId, withUser } })
}

export async function updateMoment(postId, content) {
  return request(`/moments/${postId}`, { method: 'PUT', body: { content } })
}

export async function deleteMoment(id) {
  return request(`/moments/${id}`, { method: 'DELETE' })
}

export async function commentMoment(postId, content, replyToCommentId = null) {
  return request(`/moments/${postId}/comments`, {
    method: 'POST',
    body: { content, reply_to_comment_id: replyToCommentId },
  })
}

/** 用户自己发朋友圈（文字 + 可选 base64 图片数组），角色随后陆续来评论 */
export async function createUserMoment({ content, images = [], includeUser = false }) {
  return request(`/moments/user-post`, { method: 'POST', body: { content, images, includeUser } })
}

export async function deleteMomentComment(postId, commentId) {
  return request(`/moments/${postId}/comments/${commentId}`, { method: 'DELETE' })
}

export async function likeMoment(postId) {
  return request(`/moments/${postId}/like`, { method: 'POST' })
}

/** 按帖子原本的提示词重新出图，补上因生图失败缺失的配图 */
export async function regenerateMomentImage(postId) {
  return request(`/moments/${postId}/regenerate-image`, { method: 'POST' })
}

// ── 角色对用户的画像（user_portraits）──
export async function getCharacterPortrait(characterId) {
  return request(`/portraits/${characterId}`)
}

export function addPortrait(characterId, traitType, content) {
  return request(`/portraits`, { method: 'POST', body: { characterId, traitType, content } })
}

export function updatePortrait(id, content) {
  return request(`/portraits/${id}`, { method: 'PUT', body: { content } })
}

export function deletePortrait(id) {
  return request(`/portraits/${id}`, { method: 'DELETE' })
}

// ── ComfyUI health ──
export function imageRequestError(err) {
  if (err instanceof TypeError && /fetch|network|load failed|terminated/i.test(err.message)) {
    return '页面与邻舍后端的连接中断了。请确认邻舍仍在运行，刷新页面后重试。'
  }
  return err?.message || '生图请求失败，请稍后重试。'
}

export async function comfyuiHealth() {
  try {
    return await request(`/images/comfyui-health`)
  } catch (err) { return { connected: null, error: imageRequestError(err) } }
}

export function imageServiceStatus() {
  return request(`/images/service-status`)
}

export function regenerateEventImage(eventId, step, stepId) {
  return request(`/events/${encodeURIComponent(eventId)}/regenerate-image`, { method: 'POST', body: { step, stepId } })
}

export async function imageProviderHealth(data = {}) {
  try {
    return await request(`/images/provider-health`, { method: 'POST', body: data })
  } catch (err) {
    return { connected: null, provider: data.provider || 'comfyui', error: imageRequestError(err) }
  }
}

// ── Gift 送礼 ──
export async function sendGift(characterId, giftType, giftLine = '', clientGiftId) {
  return request(`/characters/${characterId}/gift`, { method: 'POST', body: { giftType, giftLine, clientGiftId } })
}

export async function getGiftCooldowns() {
  return request(`/characters/gift/cooldowns`)
}

export async function resetGiftCooldowns() {
  return request(`/characters/gift/cooldowns`, { method: 'DELETE' })
}

// ── 誓约系统 ──

export async function getOathStatus(characterId) {
  return request(`/characters/${characterId}/oath`)
}

export async function removeOath(characterId) {
  return request(`/characters/${characterId}/oath`, { method: 'DELETE' })
}

// ── Gallery 相册 ──
export function listGalleryImages(limit = 100, offset = 0, folder = '', characterId = null) {
  let path = `/images/gallery?limit=${limit}&offset=${offset}`
  if (folder) path += `&folder=${encodeURIComponent(folder)}`
  if (characterId) path += `&character=${encodeURIComponent(characterId)}`
  return request(path)
}

/**
 * 批量删除图片（相册多选用）。后端逐张删除、只失效一次相册缓存。
 * @returns {Promise<{success:boolean, deleted:number, failed:number, failedItems:Array}>}
 */
export function deleteImagesBatch(urls) {
  return request(`/images/delete-batch`, { method: 'POST', body: { urls } })
}

/** 提交后台重新生成任务（完成后需确认才覆盖原图） */
export function getImagePrompt(imageUrl, signal) {
  return request(`/images/prompt?${new URLSearchParams({ url: imageUrl })}`, { signal })
}

export function regenerateImage(imageUrl, { prompt, negativePrompt } = {}) {
  return request(`/images/regenerate`, { method: 'POST', body: { url: imageUrl, prompt, negativePrompt } })
}

/** 提交后台 HiresFix 细化任务（完成后需确认才覆盖原图） */
export function upscaleImage(imageUrl) {
  return request(`/images/upscale`, { method: 'POST', body: { url: imageUrl } })
}

/** 运行中 / 待确认 / 失败的图片编辑任务 */
export function listImageEditTasks() {
  return request(`/images/edit-tasks`)
}

/** 确认覆盖：用暂存结果原子替换原图 */
export function applyImageEditTask(taskId, token) {
  return request(`/images/edit-tasks/${taskId}/apply`, { method: 'POST', body: { token } })
}

/** 重新生成：按原动作 + 原图再跑一次 */
export function rerunImageEditTask(taskId, token) {
  return request(`/images/edit-tasks/${taskId}/rerun`, { method: 'POST', body: { token } })
}

/** 保留原图：删除暂存结果 */
export function discardImageEditTask(taskId, token) {
  return request(`/images/edit-tasks/${taskId}/discard`, { method: 'POST', body: { token } })
}
/** 删除指定图片（物理文件） */
export function deleteImage(imageUrl) {
  return request(`/images/delete`, { method: 'DELETE', body: { url: imageUrl } })
}

// ── 图片压缩 ──
export async function getCompressStatus() {
  return request(`/images/compress/status`)
}

export async function updateCompressConfig(data) {
  return request(`/images/compress/config`, { method: 'PUT', body: data })
}

export async function startCompress() {
  return submitBackground(`/images/compress/start`)
}

export async function cancelCompress(id) {
  return request('/images/compress/cancel', { method: 'POST', body: { id } })
}

// ── 画师串收藏夹 ──
export async function getArtistFavorites() {
  return request(`/config/artist-favorites`)
}

export async function addArtistFavorite({ label, artist }) {
  return request(`/config/artist-favorites`, { method: 'POST', body: { label, artist } })
}

export async function updateArtistFavorite(id, data) {
  return request(`/config/artist-favorites/${id}`, { method: 'PUT', body: data })
}

export async function deleteArtistFavorite(id) {
  return request(`/config/artist-favorites/${id}`, { method: 'DELETE' })
}

// ── Events 奇遇 ──
export async function listEvents() {
  return request(`/events`)
}

export async function getActiveEvent(characterId) {
  return request(`/events/active/${characterId}`)
}

/** 按 id 取历史事件详情；未找到（非 2xx）返回 null 而不抛错 */
export async function getEventById(eventId) {
  try {
    return await request(`/events/by-id/${eventId}`)
  } catch { return null }
}

export async function chooseEventOption(eventId, choice, customText) {
  // 120s 超时：LLM (~15s) + ComfyUI 生图 (~90s) 的总耗时上限
  // 避免请求无限挂起耗尽浏览器 HTTP/1.1 连接池（6 连接限制 + 3 SSE = 仅剩 3 可用）
  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), 120_000)
  try {
    return request(`/events/${eventId}/choose`, { method: 'POST', body: { choice, customText }, signal: controller.signal })
  } finally {
    clearTimeout(timeoutId)
  }
}

export async function undoEventOption(eventId) {
  return request(`/events/${eventId}/undo`, { method: 'POST' })
}

export async function dismissEvent(eventId) {
  return request(`/events/${eventId}/dismiss`, { method: 'POST' })
}

export async function concludeEvent(eventId) {
  return request(`/events/${eventId}/conclude`, { method: 'POST' })
}

export async function deleteEvent(eventId) {
  return request(`/events/${eventId}`, { method: 'DELETE' })
}

export async function getEventsUnread() {
  return request(`/events/unread-count`)
}

export async function markEventsRead() {
  return request(`/events/mark-read`, { method: 'POST' })
}

export async function generateEvent(characterId, eventTypeKey, customPrompt, withUser = false) {
  return request(`/events/generate`, { method: 'POST', body: { characterId, eventTypeKey, customPrompt, withUser } })
}

/**
 * 连接统一 SSE 推送流（替代 3 个独立 SSE 长连接）
 *
 * 合并以下三条流为一个 HTTP 连接，释放 HTTP/1.1 6 连接限制下的 2 个连接位：
 *   - /api/events/stream    → handlers['new_event'|'event_update'|...]
 *   - /api/moments/stream    → handlers['new_post']
 *   - /api/notifications/stream → handlers['proactive_message']
 *
 * @param {{ [eventType: string]: Function }} handlers - key = SSE event type, value = callback(data)
 * @returns {{ close: () => void, _closed: boolean }}
 */
export function connectUnifiedStream(handlers = {}, { onClose } = {}) {
  const controller = new AbortController()
  const conn = { _closed: false }

  conn.close = () => {
    conn._closed = true
    controller.abort()
  }

  function _handleClose() {
    if (conn._closed) return  // 已经关闭过（可能是主动 close）
    conn._closed = true
    if (onClose) onClose()
  }

  fetch(`${BASE}/stream`, { signal: controller.signal })
    .then(async (res) => {
      if (!res.ok) {
        console.warn('[api] unified SSE connection failed:', res.status)
        _handleClose()
        return
      }
      try {
        await consumeSSE(res, (event, data) => {
          if (data === undefined) return
          const fn = handlers[event]
          if (fn) fn(data)
        })
      } catch { /* 连接中断，交给上层重连逻辑 */ }
      _handleClose()
    })
    .catch(err => {
      if (err.name !== 'AbortError') {
        console.warn('[api] unified SSE error:', err.message)
      }
      _handleClose()
    })

  return conn
}

/** @deprecated 使用 connectUnifiedStream 替代 */
export function connectEventsStream(handlers = {}) {
  const controller = new AbortController()
  const conn = { _closed: false }

  conn.close = () => {
    conn._closed = true
    controller.abort()
  }

  fetch(`${BASE}/events/stream`, { signal: controller.signal })
    .then(async (res) => {
      if (!res.ok) {
        console.warn('[api] events SSE connection failed:', res.status)
        conn._closed = true
        return
      }
      try {
        await consumeSSE(res, (event, data) => {
          if (data === undefined) return
          if (event === 'new_event') handlers.onNewEvent?.(data)
          else if (event === 'event_update') handlers.onUpdate?.(data)
          else if (event === 'event_concluded') handlers.onConclusion?.(data)
          else if (event === 'event_expired') handlers.onExpired?.(data)
        })
      } catch { /* 连接中断，交给上层重连逻辑 */ }
      conn._closed = true
    })
    .catch(err => {
      conn._closed = true
      if (err.name !== 'AbortError') {
        console.warn('[api] events SSE error:', err.message)
      }
    })

  return conn
}

// ── Schedule 日程系统 ──

export function getScheduleOverview() {
  return request(`/schedule`)
}

export function getCharacterSchedule(characterId) {
  return request(`/schedule/${characterId}`)
}

export function getCurrentActivity(characterId) {
  return request(`/schedule/${characterId}/current`)
}

/** 编辑单条日程（标记为已编辑，进入当天特殊朋友圈队列） */
export function updateScheduleActivity(characterId, index, patch) {
  return request(`/schedule/${characterId}/activity`, { method: 'PUT', body: { index, ...patch } })
}

export function peekSnapshot(characterId, genImage = true, activityContext = null) {
  const body = { gen_image: genImage };
  if (activityContext) body.activity = activityContext;
  return request(`/schedule/${characterId}/peek`, { method: 'POST', body })
}

/** 瞄一眼再拍一张：使用已生成的 prompt 重新提交 ComfyUI 生图 */
export function retakePeekSnapshot(characterId, prompt, participantIds) {
  return request(`/schedule/${characterId}/peek/retake`, { method: 'POST', body: { prompt, participantIds } })
}

export function regenerateSchedule(characterId, direction) {
  const body = {}
  if (direction) body.direction = direction
  return request(`/schedule/${characterId}/regenerate`, { method: 'POST', body })
}

/** 重置世界线：重新生成所有角色日程（后端 SSE 推送进度） */
export function regenerateAllSchedules(direction, resume = false, planId) {
  const body = { resume, planId }
  if (direction) body.direction = direction
  return submitBackground(`/schedule/regenerate-all`, body)
}

/** 取消正在进行的重置世界线任务 */
export async function cancelRegenerateAll(planId) {
  return request('/schedule/regenerate-all/cancel', { method: 'POST', body: { planId } })
}

/** 查询当前重置世界线任务状态（页面刷新恢复用） */
export function getResetStatus() {
  return request(`/schedule/reset-status`)
}

/** 清空指定角色的所有日程（模板、快照、禁用自动生成） */
export function clearSchedule(characterId) {
  return request(`/schedule/${characterId}/clear`, { method: 'POST' })
}

// ── 叫醒系统 ──

/** 电话叫醒（40% 概率成功） */
export function wakeUpByPhone(characterId) {
  return request(`/schedule/${characterId}/wake-up-phone`, { method: 'POST' })
}

/** 上门摇醒（必定成功） */
export function wakeUpByDoor(characterId) {
  return request(`/schedule/${characterId}/wake-up-door`, { method: 'POST' })
}

// ── 工作流管理 ──
export async function checkWorkflowStatus() {
  return request(`/workflows/status`)
}

export async function restoreWorkflow() {
  return request(`/workflows/restore`, { method: 'POST' })
}

export async function updateWorkflowMode(mode, customTemplate) {
  const body = { mode }
  // mode === 'custom' 时一并提交全局自定义工作流文件名
  if (customTemplate !== undefined) body.customTemplate = customTemplate
  return request(`/config/workflow-mode`, { method: 'PUT', body })
}

export async function updateWorkflowScene(scene) {
  return request(`/config/workflow-scene`, { method: 'PUT', body: { scene } })
}

// ── 信箱 ──

export async function listLetters(page = 1, limit = 20) {
  return request(`/mailbox?page=${page}&limit=${limit}`)
}

export async function getUnreadCount() {
  return request(`/mailbox/unread`)
}

export async function sendLetter(characterId, title, content, extra = {}) {
  return request(`/mailbox/send`, { method: 'POST', body: { character_id: characterId, title, content, ...extra } })
}

export async function getLetter(id) {
  return request(`/mailbox/${id}`)
}

export async function markLetterRead(id) {
  return request(`/mailbox/${id}/mark-read`, { method: 'PUT' })
}

export async function deleteLetter(id) {
  return request(`/mailbox/${id}`, { method: 'DELETE' })
}

// ── 角色日记 ──

/** 取某个角色某一天的日记（date 省略 = 今天） */
export function getDiary(characterId, date) {
  const q = date ? `?date=${encodeURIComponent(date)}` : ''
  return request(`/diaries/${characterId}${q}`)
}

/** 历史日记简目（最新在前，供日记本翻页导航） */
export function listDiaries(characterId, limit = 60) {
  return request(`/diaries/${characterId}/history?limit=${limit}`)
}

/** 生成 / 重新生成某一天的日记（后台执行，进度走 SSE 与后台任务列表） */
export function generateDiary(characterId, date) {
  const body = {}
  if (date) body.date = date
  return request(`/diaries/${characterId}/generate`, { method: 'POST', body })
}

// ── 《邻舍日报》预告报纸 ──

export async function getTodayNewspaper() {
  return request(`/newspaper/today`)
}

// 历史期简目（最新在前，供期号导航）
export async function listNewspaperEditions({ favoritesOnly = false } = {}) {
  return request(`/newspaper/editions${favoritesOnly ? '?favorites=1' : ''}`)
}

export function setNewspaperFavorite(id, favorite) {
  return request(`/newspaper/editions/${id}/favorite`, { method: 'PUT', body: { favorite } })
}

// 按日期回看某一期
export async function getNewspaperByDate(date) {
  return request(`/newspaper/by-date/${date}`)
}

export async function deleteNewspaperEdition(date) {
  return request(`/newspaper/editions/${encodeURIComponent(date)}`, { method: 'DELETE' })
}

export async function generateNewspaper() {
  return request(`/newspaper/generate`, { method: 'POST' })
}

export async function regenerateTodayNewspaper() {
  return request('/newspaper/regenerate', { method: 'POST' })
}

// 手动补印一张缺失的报纸配图（slot: lead=特稿 / world=今日异闻 / item=普通新闻，index 为新闻下标；
// date 省略 = 今天，带日期可给历史期补图）
export async function regenerateNewspaperImage({ slot, index, date } = {}) {
  return request(`/newspaper/regenerate-image`, { method: 'POST', body: { slot, index, date } })
}

// 消除/恢复今天的世界影响（异闻不再/重新注入角色提示词）
export async function dismissNewspaperWorldState(dismissed) {
  return request(`/newspaper/dismiss-world`, { method: 'POST', body: { dismissed } })
}

// ── 事件库管理（奇遇事件类型 / 朋友圈话题）──

export async function listEventTypes() {
  return request(`/library/event-types`)
}

export function describeLibraryImage(type, image, direction, signal) {
  return request('/library/describe-image', { method: 'POST', body: { type, image, direction }, signal })
}

export function createEventType(data) {
  return request(`/library/event-types`, { method: 'POST', body: data })
}

export function updateEventType(id, data) {
  return request(`/library/event-types/${id}`, { method: 'PUT', body: data })
}

export function deleteEventType(id) {
  return request(`/library/event-types/${id}`, { method: 'DELETE' })
}

export function generateEventTypes(direction) {
  return request(`/library/event-types/generate`, { method: 'POST', body: { direction } })
}

export function saveEventTypeBatch(items) {
  return request(`/library/event-types/save-batch`, { method: 'POST', body: { items } })
}

export async function listTopics() {
  return request(`/library/topics`)
}

export function getMomentDreamMode() {
  return request('/library/topics/dream-mode')
}

export function setMomentDreamMode(enabled) {
  return request('/library/topics/dream-mode', { method: 'PUT', body: { enabled } })
}

export function createTopic(data) {
  return request(`/library/topics`, { method: 'POST', body: data })
}

export function updateTopic(id, data) {
  return request(`/library/topics/${id}`, { method: 'PUT', body: data })
}

export function deleteTopic(id) {
  return request(`/library/topics/${id}`, { method: 'DELETE' })
}

// 批量勾选 / 取消勾选话题（决定参不参与抽题，条目本身保留）
// 传 { all: true } 表示全选/清空，或 { ids: [...] } 指定条目
export function setTopicsChecked({ ids = null, all = false, checked }) {
  return request(`/library/topics/set-checked`, { method: 'POST', body: { ids, all, checked } })
}

export function generateTopics(direction) {
  return request(`/library/topics/generate`, { method: 'POST', body: { direction } })
}

export function saveTopicBatch(items) {
  return request(`/library/topics/save-batch`, { method: 'POST', body: { items } })
}

// ── MaiBot 桥接（供系统设置内「MaiBot 桥接」页面调用）──
async function maibotFetch(path, options = {}) {
  const headers = {}
  if (options.body !== undefined) headers['Content-Type'] = 'application/json'
  const res = await fetch(`${BASE}/maibot${path}`, {
    ...options,
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  })
  let data = null
  try { data = await res.json() } catch { /* 非 JSON 响应按 null 处理 */ }
  if (!res.ok) throw new Error((data && data.error) || (`HTTP ${res.status}`))
  return data
}

export function maibotGetWebuiSettings() {
  return maibotFetch('/webui-settings')
}
export function maibotSaveWebuiSettings(token) {
  return maibotFetch('/webui-settings', { method: 'POST', body: { token } })
}
export function maibotListCharacters() {
  return maibotFetch('/characters')
}
export function maibotGetPluginConfig() {
  return maibotFetch('/plugin-config')
}
export function maibotUpdatePluginConfig(config) {
  return maibotFetch('/plugin-config', { method: 'PUT', body: { config } })
}
export function maibotGetPluginPersona() {
  return maibotFetch('/plugin-persona')
}
export function maibotUpdatePluginPersona(payload) {
  return maibotFetch('/plugin-persona', { method: 'PUT', body: payload })
}
export function maibotDeriveStyle(basePrompt) {
  return maibotFetch('/derive-style', { method: 'POST', body: { base_prompt: basePrompt } })
}
export function maibotGetLatestMemory() {
  return maibotFetch('/latest-memory')
}
export function maibotDeleteLatestMemory(sessionId) {
  return maibotFetch(`/latest-memory?session_id=${encodeURIComponent(sessionId)}`, { method: 'DELETE' })
}

// ── 背包 / 道具系统 ──

// 背包内容（已收下）+ 待收下道具 + 宝箱冷却状态 + 生效中的效果
export function listItems() {
  return request(`/items`)
}

// 开启每日宝箱。有库存时蓄力两秒，缺货时道具图片在后台绘制。
export function openChest() {
  return request(`/items/chest/open`, { method: 'POST' })
}

export function listRecoverableItems() {
  return request(`/items/recovery/items`)
}

export function recoverUsedItem(itemId) {
  return request(`/items/recovery/${itemId}`, { method: 'POST' })
}

// 收下道具（开箱后需收下才出现在背包）
export function collectItem(itemId) {
  return request(`/items/${itemId}/collect`, { method: 'POST' })
}

// 使用道具
export function useItem(itemId, characterId) {
  return request(`/items/${itemId}/use`, { method: 'POST', body: { character_id: characterId } })
}

// 丢弃道具
export function discardItem(itemId) {
  return request(`/items/${itemId}`, { method: 'DELETE' })
}

// 提前移除已生效的效果（服饰/变身会同步撤销临时外观）
export function removeActiveEffect(effectId) {
  return request(`/items/effects/${effectId}`, { method: 'DELETE' })
}

// ── AI 小镇（世界页）──

// 生活规则与地图、素材分开保存。只有主动细化会请求模型。
export const getTownBehavior = mapId => jsonRequest(`${BASE}/town/maps/${mapId}/behavior`, { cache: 'no-store' })
export const saveTownBehavior = (mapId, payload) => jsonRequest(`${BASE}/town/maps/${mapId}/behavior`, townJson('PUT', payload))
export const suggestTownBehavior = (mapId, payload, signal) =>
  jsonRequest(`${BASE}/town/maps/${mapId}/behavior/suggest`, { ...townJson('POST', payload), signal })

// 全量快照：地图/POI/agents/玩家/天气/活跃相遇
// mapId 省略 = 玩家当前那张图；显式指定用于出行前预载目标图（不含玩家坐标）
export function fetchTownState(mapId = null) {
  return jsonRequest(`${BASE}/town/state${mapId != null ? `?mapId=${encodeURIComponent(mapId)}` : ''}`)
}

// 出行目录：所有小镇（含居民数与建成状态）+ 玩家所在地图 + 场景修订号
export function fetchTownMaps() {
  return jsonRequest(`${BASE}/town/maps`)
}

// 给一座小镇改名（只动名字，不重写图层与 POI）
export function renameTownMap(mapId, name) {
  return jsonRequest(`${BASE}/town/maps/${encodeURIComponent(mapId)}`, townJson('PATCH', { name }))
}

// 出行：把玩家搬到另一张图。expectedPlayerRevision 用于并发时只让第一个请求生效
export function travelTown(targetMapId, { expectedPlayerRevision = null, worldId, worldEpoch } = {}) {
  return jsonRequest(`${BASE}/town/travel`, townJson('POST', { targetMapId, expectedPlayerRevision, worldId, worldEpoch }))
}

// 世界页在线打点：TownView 挂载期间定期调用，服务端据此开启相遇/气泡等页面演出
export function townViewerHeartbeat() {
  return jsonRequest(`${BASE}/town/viewer/heartbeat`, townJson('POST'))
}

// 居民详细状态（需求/心情/目标/技能/最近来往，只读展示层）
export function fetchTownActorStatus(actorId) {
  return jsonRequest(`${BASE}/town/actors/${encodeURIComponent(actorId)}/status`)
}

// 居民活动流水（只读展示层）：全镇信息流（左上角浮窗/动态面板）+ 单居民行动记录
export function fetchTownActivity(limit = 40) {
  return jsonRequest(`${BASE}/town/activity?limit=${encodeURIComponent(limit)}`)
}
export function fetchTownActorActivity(actorId, limit = 100) {
  return jsonRequest(`${BASE}/town/actors/${encodeURIComponent(actorId)}/activity?limit=${encodeURIComponent(limit)}`)
}

// 玩家 token 移动（服务端寻路 + town_move 广播）；带 mapId 让跨图后的旧请求被服务端拒掉
export function moveTownPlayer(x, y, { worldId, worldEpoch, mapId } = {}) {
  return jsonRequest(`${BASE}/town/player/move`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ x, y, worldId, worldEpoch, ...(mapId != null ? { mapId } : {}) }),
  })
}

// 相遇对话记录
export function fetchTownEncounterMessages(encounterId) {
  return jsonRequest(`${BASE}/town/encounters/${encounterId}/messages`)
}

// 小镇角色名单（在场状态）
export function fetchTownCharacters() {
  return jsonRequest(`${BASE}/town/characters`)
}

// ── AI 小镇 v2：素材库 / 瓦片地图 / 初始化向导 / 轻量居民 ──

function townJson(method, body) {
  return {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body ?? {}),
  }
}

// 素材库
export function fetchTownAssets(kind = null) {
  return jsonRequest(`${BASE}/town/assets${kind ? `?kind=${encodeURIComponent(kind)}` : ''}`)
}

export function createTownAsset(payload) {
  return jsonRequest(`${BASE}/town/assets`, townJson('POST', payload))
}

export function regenerateTownAsset(id, overrides = {}) {
  return jsonRequest(`${BASE}/town/assets/${id}/regenerate`, townJson('POST', overrides))
}

export function deleteTownAsset(id) {
  return jsonRequest(`${BASE}/town/assets/${id}`, { method: 'DELETE' })
}

export function fetchTownAsset(id) {
  return jsonRequest(`${BASE}/town/assets/${id}`)
}

export function regenerateTownAssetPrompt(id, requirement, options = {}) {
  return jsonRequest(`${BASE}/town/assets/${id}/regenerate-prompt`, townJson('POST', { requirement, ...options }))
}

// 保存单张素材的画师串 / LoRA / 固定前缀
export function updateTownAssetGeneration(id, payload) {
  return jsonRequest(`${BASE}/town/assets/${id}/generation`, townJson('PATCH', payload))
}
// 保存前端编辑后的素材图（点击抠除颜色 / 裁剪，dataUrl PNG）
export function saveTownAssetImage(id, dataUrl) {
  return jsonRequest(`${BASE}/town/assets/${id}/image`, townJson('POST', { dataUrl }))
}

// 手动上传本地图片替换素材（base64 dataUrl）：后端按素材规格走生成同款后处理
export function uploadTownAssetImage(id, dataUrl) {
  return jsonRequest(`${BASE}/town/assets/${id}/upload`, townJson('POST', { dataUrl }))
}
// 按截取框裁剪素材并覆盖（放大查看后划定最终成图范围）
export function cropTownAsset(id, rect) {
  return jsonRequest(`${BASE}/town/assets/${id}/crop`, townJson('POST', rect))
}

// 地砖专用：按菱形框（x/y/w，高 = 宽 / 2）在裁剪前原图上重裁并覆盖成品
export function cropTownTileAsset(id, diamond) {
  return jsonRequest(`${BASE}/town/assets/${id}/crop-tile`, townJson('POST', diamond))
}

// 小镇立绘 HiresFix 细化（按全局 HiresFix 设置覆盖原图）
export function refineTownAssetHires(id) {
  return jsonRequest(`${BASE}/town/assets/${id}/hires`, townJson('POST', {}))
}

// 地图（编辑器保存 / 渲染载荷）；mapId 省略 = 玩家当前那张图
export function fetchTownMap(mapId = null) {
  return jsonRequest(`${BASE}/town/map${mapId != null ? `?mapId=${encodeURIComponent(mapId)}` : ''}`)
}

export function saveTownMap(payload) {
  return jsonRequest(`${BASE}/town/map`, townJson('PUT', payload))
}

// 天空远景：生成/重生成地图外圈的两层剪影（世界观 LLM 出词 + ComfyUI）
export function generateTownSkyBackdrops() {
  return jsonRequest(`${BASE}/town/sky-backdrops`, townJson('POST', {}))
}

// 初始化向导
export function fetchTownInitState() {
  return jsonRequest(`${BASE}/town/init`)
}

export function startTownInit(payload) {
  return jsonRequest(`${BASE}/town/init/start`, townJson('POST', payload))
}

export function updateTownBlueprint(blueprint) {
  return jsonRequest(`${BASE}/town/init/blueprint`, townJson('PUT', blueprint))
}

export function generateTownAssetPrompts(payload) {
  return jsonRequest(`${BASE}/town/init/asset-prompts`, townJson('POST', payload))
}

export function generateTownSamples() {
  return jsonRequest(`${BASE}/town/init/samples`, townJson('POST', {}))
}

export function startTownBatch() {
  return jsonRequest(`${BASE}/town/init/batch`, townJson('POST', {}))
}

export function fetchTownInitPreview() {
  return jsonRequest(`${BASE}/town/init/preview`)
}

export function generateTownLayout() {
  return jsonRequest(`${BASE}/town/init/layout`, townJson('POST', {}))
}

export function rerollTownLayout() {
  return jsonRequest(`${BASE}/town/init/reroll`, townJson('POST', {}))
}

// 向导居民步：按蓝图提前建档居民（稳定人格卡）
export function commitTownWizardNpcs() {
  return jsonRequest(`${BASE}/town/init/npcs`, townJson('POST', {}))
}

// 向导居民步：按数量重新生成名单（拉条）
export function regenerateTownNpcRoster(count) {
  return jsonRequest(`${BASE}/town/init/npc-roster`, townJson('POST', { count }))
}

export function confirmTownInit() {
  return jsonRequest(`${BASE}/town/init/confirm`, townJson('POST', {}))
}

export function cancelTownInit() {
  return jsonRequest(`${BASE}/town/init`, { method: 'DELETE' })
}

// 轻量居民（NPC）
export function fetchTownNpcs() {
  return jsonRequest(`${BASE}/town/npcs`)
}

export function fetchTownNpc(id) {
  return jsonRequest(`${BASE}/town/npcs/${id}`)
}

export function createTownNpc(payload) {
  return jsonRequest(`${BASE}/town/npcs`, townJson('POST', payload))
}

export function updateTownNpc(id, payload) {
  return jsonRequest(`${BASE}/town/npcs/${id}`, townJson('PUT', payload))
}

export function deleteTownNpc(id) {
  return jsonRequest(`${BASE}/town/npcs/${id}`, { method: 'DELETE' })
}

export function generateTownNpcSprites(id, overrides = {}) {
  const body = { ...overrides }
  if (typeof body.refreshAppearance !== 'boolean') delete body.refreshAppearance
  return jsonRequest(`${BASE}/town/npcs/${id}/sprites`, townJson('POST', body))
}

export function generateTownNpcPortrait(id, overrides = {}) {
  return jsonRequest(`${BASE}/town/npcs/${id}/portrait`, townJson('POST', overrides))
}

/** 一次出齐全套素材（正面 / 背面 / 大立绘）：后端一次 LLM 返回三条提示词再分别出图 */
export function generateTownNpcAssetSet(id, overrides = {}) {
  const body = { ...overrides }
  if (typeof body.refreshAppearance !== 'boolean') delete body.refreshAppearance
  return jsonRequest(`${BASE}/town/npcs/${id}/asset-set`, townJson('POST', body))
}

export function regenerateTownNpcPersonaCard(id, overrides = {}) {
  return jsonRequest(`${BASE}/town/npcs/${id}/persona-card`, townJson('POST', overrides))
}

export function inviteTownNpc(id) {
  return jsonRequest(`${BASE}/town/npcs/${id}/invite`, townJson('POST', {}))
}

export function generateTownCharacterPortrait(characterId) {
  return jsonRequest(`${BASE}/town/characters/${characterId}/portrait`, townJson('POST', {}))
}

// 入住角色的全套素材（立绘 + 正/背小人；已有素材的环节后端自动跳过，force = true 时整套重新生成）
export function ensureTownCharacterAssets(characterId, options = {}) {
  return jsonRequest(`${BASE}/town/characters/${characterId}/assets`, townJson('POST', options?.force === true ? { force: true } : {}))
}

export function rerollTownNpc(id) {
  return jsonRequest(`${BASE}/town/npcs/${id}/reroll`, townJson('POST', {}))
}

export function fetchTownNpcMessages(id) {
  return jsonRequest(`${BASE}/town/npcs/${id}/messages`)
}

export function chatWithTownNpc(id, message, { clientMessageId, worldId, worldEpoch, openingLine } = {}) {
  return jsonRequest(`${BASE}/town/npcs/${id}/chat`, townJson('POST', { message, clientMessageId, worldId, worldEpoch, openingLine }))
}

// 入住角色开关
export function setTownCharacterEnabled(characterId, townEnabled) {
  return jsonRequest(`${BASE}/town/characters/${characterId}`, townJson('PUT', { townEnabled }))
}

// 入住角色的职能权限（打工 / 服务 / 交易，至少一项）
export function setTownCharacterCapabilities(characterId, capabilities) {
  return jsonRequest(`${BASE}/town/characters/${characterId}`, townJson('PUT', { capabilities }))
}

// 为酒馆角色建托管居民档案（服务 / 打工 / 货架项目落库用，幂等）
export function ensureTownCharacterProfile(characterId) {
  return jsonRequest(`${BASE}/town/characters/${characterId}/profile`, townJson('POST', {}))
}

// 角色四方向spirit生成（管理面板）
export function generateTownCharacterSprites(characterId, options = {}) {
  return jsonRequest(`${BASE}/town/characters/${characterId}/sprites`, townJson('POST',
    typeof options.refreshAppearance === 'boolean' ? { refreshAppearance: options.refreshAppearance } : {}))
}

// 玩家形象套装（立绘 + 正/背小人）
export function fetchTownPlayerKit() {
  return jsonRequest(`${BASE}/town/player/kit`)
}

export function regenerateTownPlayerKit(overrides = {}) {
  return jsonRequest(`${BASE}/town/player/kit`, townJson('POST', overrides))
}

export function regenerateTownPlayerSprite(direction, overrides = {}) {
  return jsonRequest(`${BASE}/town/player/sprites/${direction}`, townJson('POST', overrides))
}

// 小镇设置 / 世界重置
export function fetchTownSettings() {
  return jsonRequest(`${BASE}/town/settings`)
}

export function updateTownSettings(patch) {
  return jsonRequest(`${BASE}/town/settings`, townJson('PUT', patch))
}

export function relayoutTownMap() {
  return jsonRequest(`${BASE}/town/map/relayout`, townJson('POST', {}))
}

export function resetTownWorld() {
  return jsonRequest(`${BASE}/town/world`, { method: 'DELETE' })
}

// 重新初始化**一座小镇**：只清这一张图的地图/POI/居民/相遇，别的镇不受影响
export function resetTownMap(mapId) {
  return jsonRequest(`${BASE}/town/maps/${encodeURIComponent(mapId)}`, { method: 'DELETE' })
}
// 玩家方向键单步移动（本地节流上报）；带 mapId 让跨图后的旧按键请求被服务端拒掉
export function moveTownPlayerDir(dx, dy, { worldId, worldEpoch, mapId } = {}) {
  return jsonRequest(`${BASE}/town/player/dir`, townJson('POST', { dx, dy, worldId, worldEpoch, ...(mapId != null ? { mapId } : {}) }))
}

// 对话驻留：打开对话框时让对方停走（服务端租约制，开窗续租、关闭释放、失联自动过期）
export function holdTownActor(actorId, { worldId, worldEpoch } = {}) {
  return jsonRequest(`${BASE}/town/actors/${encodeURIComponent(actorId)}/hold`, townJson('POST', { worldId, worldEpoch }))
}

export function releaseTownActor(actorId, { worldId, worldEpoch } = {}) {
  return jsonRequest(`${BASE}/town/actors/${encodeURIComponent(actorId)}/release`, townJson('POST', { worldId, worldEpoch }))
}

export function carryTownActor(actorId, body) {
  return jsonRequest(`${BASE}/town/actors/${encodeURIComponent(actorId)}/carry`, townJson('POST', body))
}


export function regenerateTownPlayerPortrait(overrides = {}) {
  return jsonRequest(`${BASE}/town/player/portrait`, townJson('POST', overrides))
}

export { getTownWallet, executeTownLifeCommand, createTownTargetTradeCommand,
  fetchTownInteractions, offerTownInteraction, respondTownInteraction,
  fetchTownNpcFunctions, receiveTownNpcGift } from './townLife.js'


// 独立角色表情立绘；与普通立绘和小镇素材分开存储。
const expressionStandingPath = (id, slot = '') => `${id === 'player' ? '/expression-standings/player' : `/characters/${id}/expression-standings`}${slot ? '/' + encodeURIComponent(slot) : ''}`
export const getStandingOverview = () => request('/expression-standings/overview')
export const preflightAllExpressionStandings = body => request('/expression-standings/preflight', { method: 'POST', body })
export const preflightExpressionStandings = (id, body) => request(expressionStandingPath(id) + '/preflight', { method: 'POST', body })
export const generateAllExpressionStandings = body => request('/expression-standings/generate', { method: 'POST', body })
export const listExpressionStandings = id => request(expressionStandingPath(id))
export const generateExpressionStandings = (id, body) => request(expressionStandingPath(id) + '/generate', { method: 'POST', body })
export const controlExpressionStandingTask = (id, jobId, action, body) => request(expressionStandingPath(id) + `/jobs/${encodeURIComponent(jobId)}/${action}`, { method: 'POST', body })
export const updateExpressionStandingPrompt = (id, slot, prompt, generation) => request(expressionStandingPath(id, slot) + '/prompt', { method: 'PATCH', body: { prompt, generation } })
export const editExpressionStanding = (id, slot, action, body = {}) => request(expressionStandingPath(id, slot) + '/' + action, { method: 'POST', body })
export const deleteExpressionStanding = (id, slot) => request(expressionStandingPath(id, slot), { method: 'DELETE' })
export const getStandingDisplayState = () => request('/standing-display/state')
export const getStandingInteraction = (id, { signal } = {}) => request(`/characters/${id}/standing-interaction`, { signal })
export const getStandingTouchLines = id => request(`/characters/${id}/expression-standings/touch-lines`)
export const saveStandingTouchLines = (id, body) => request(`/characters/${id}/expression-standings/touch-lines`, {method:'PUT',body})
export const generateStandingTouchLines = (id, expectedVersion) => request(`/characters/${id}/expression-standings/touch-lines/generate`, {method:'POST',body:{expectedVersion}})
export const generateStandingTouchSpeech = (id, body) => request(`/characters/${id}/expression-standings/touch-lines/speech`, {method:'POST',body})
export const fillAllStandingTouchSpeech = () => request('/expression-standings/touch-lines/speech/fill', {method:'POST'})
export const setStandingDisplayCharacter = body => request('/standing-display/active', { method: 'PUT', body })

export const fillAllStandingTouchLines = () => request('/expression-standings/touch-lines/fill', { method:'POST' })

export const backfillMoments = () => request('/moments/backfill', { method: 'POST' })

export const stopBackfillMoments = taskId => request(`/moments/backfill/${encodeURIComponent(taskId)}/stop`, { method: 'POST' })

// ── 媒体内容页（传媒 / 板块 / 帖子）──

export function listMediaAvatars() {
  return request('/media/avatars')
}
export function generateMediaAvatars(direction = '', artist = '@ebora', count = 10) {
  return request('/media/avatars/generate', { method: 'POST', body: { direction, artist, count } })
}
export function regenerateMediaAvatar(id, direction = '', artist = '@ebora') {
  return request(`/media/avatars/${id}/regenerate`, { method: 'POST', body: { direction, artist } })
}
export function removeMediaAvatar(id) {
  return request(`/media/avatars/${id}`, { method: 'DELETE' })
}

/** 全部媒体（含板块数与帖子数） */
export function listMediaOutlets() {
  return request('/media/outlets')
}

export function createMediaOutlet(body) {
  return request('/media/outlets', { method: 'POST', body })
}

export function generateMediaOutletDraft(body, signal) {
  return request('/media/outlets/draft', { method: 'POST', body, signal })
}

export function updateMediaOutlet(id, body) {
  return request(`/media/outlets/${id}`, { method: 'PUT', body })
}

export function deleteMediaOutlet(id) {
  return request(`/media/outlets/${id}`, { method: 'DELETE' })
}

/** 某媒体下的板块 */
export function listMediaBoards(outletId) {
  return request(`/media/outlets/${outletId}/boards`)
}

export function createMediaBoard(outletId, body) {
  return request(`/media/outlets/${outletId}/boards`, { method: 'POST', body })
}

export function updateMediaBoard(boardId, body) {
  return request(`/media/boards/${boardId}`, { method: 'PUT', body })
}

export function deleteMediaBoard(boardId) {
  return request(`/media/boards/${boardId}`, { method: 'DELETE' })
}

/** 轻量未读计数，沿用媒体页的设备级已读游标。 */
export function getMediaUnread(seen = {}) {
  const query = new URLSearchParams({ digital: seen.digital || 0, social: seen.social || 0 })
  return request(`/media/unread-count?${query}`)
}

/** 帖子分页（不传 outlet 则跨媒体） */
export function listMediaPosts({ outlet = null, board = null, category = null, favoritesOnly = false, limit = 40, offset = 0 } = {}) {
  let path = `/media/posts?limit=${limit}&offset=${offset}`
  if (outlet) path += `&outlet=${encodeURIComponent(outlet)}`
  if (board) path += `&board=${encodeURIComponent(board)}`
  // 分类过滤：digital = 数字报刊；social = 社交平台；收藏可在各分类内独立筛选
  if (category) path += `&category=${encodeURIComponent(category)}`
  if (favoritesOnly) path += '&favorites=1'
  return request(path)
}

/** 抓一批新帖（异步：返回 started 后靠 SSE media_new_posts 得知完成） */
export function refreshMediaPosts(body = {}) {
  return request('/media/refresh', { method: 'POST', body })
}

export function setMediaPostFavorite(postId, favorite) {
  return request(`/media/posts/${postId}/favorite`, { method: 'PUT', body: { favorite } })
}

/** 催一次封面补印 */
export function fillMediaImages(limit = 6) {
  return request('/media/fill-images', { method: 'POST', body: { limit } })
}

/** 传媒自动抓帖状态（当前档位 + 距下次还有多久 + 可选档位表） */
export function getMediaAuto() {
  return request('/media/auto')
}

/** 改传媒自动抓帖频率；minutes=0 关闭自动（只手动刷新） */
export function setMediaAuto(minutes) {
  return request('/media/auto', { method: 'PUT', body: { minutes } })
}


/** 为某条媒体内容重新生成配图（周刊/海报会连同小图一起重出） */
export function regenerateMediaPostImage(postId) {
  return request(`/media/posts/${postId}/regenerate-image`, { method: 'POST' })
}

/** 删除某条媒体内容（配图文件一并删除） */
export function deleteMediaPost(postId) {
  return request(`/media/posts/${postId}`, { method: 'DELETE' })
}

/** 批量删除媒体内容。ids 为帖子 id 数组，返回逐条结果（成功数 / 失败明细） */
export function deleteMediaPosts(ids) {
  return request('/media/posts/batch', { method: 'DELETE', body: { ids } })
}

/** 批量重新生图（清空旧图并置回待生成队列） */
export function regenerateMediaPostImages(ids) {
  return request('/media/posts/batch/regenerate-image', { method: 'POST', body: { ids } })
}

/**
 * 门户：生成（或读取缓存的）某个板块的正文。
 * 已生成过后端直接返回缓存（二次点开秒开）；首次要调 LLM，所以是同步等待。
 */
export function generateMediaSection(postId, sectionKey) {
  return request(`/media/posts/${postId}/sections/${encodeURIComponent(sectionKey)}`, { method: 'POST' })
}

export const getGodWork = session => request(`/god-says/work?session=${session}`)
export const decideGodChange = (id, version, decision) => request(`/god-says/changes/${id}/decision`, { method: 'POST', body: { version, decision } })

export const stopGodBatch = id => request(`/god-says/batches/${id}/stop`, { method: 'POST' })

export const getUserLooks = () => request('/characters/user/looks')
export const applyUserLook = appearance => request('/characters/user/looks', { method: 'PUT', body: { appearance } })
