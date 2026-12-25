<template>
  <main class="game-theme game-player" :class="{ 'is-leaving': leaving }">
    <iframe v-if="game && !error" :key="frameRevision" ref="frame" :src="game.entryUrl" @load="syncGameInsets" :title="game.name" :allow="isOfficialTavern() || isParallelLife() || game.source === 'official' && game.id === 'holo-card-arena' ? 'autoplay' : undefined" :inert="Boolean(picturePreview)" sandbox="allow-scripts" referrerpolicy="same-origin" />
    <div v-if="error || game?.source !== 'official' || !['trpg-simulator', 'midnight-tavern', 'parallel-life', 'velvet-monopoly', 'holo-card-arena'].includes(game?.id)" class="game-exit"><GameAction variant="quiet" compact @click="exit">← 游戏馆</GameAction></div>
    <div v-if="error" class="game-error" role="alert">{{ error }}</div>
  </main>
  <Teleport to="body">
    <div v-if="isOfficialTrpg() || isParallelLife()" ref="pictureOverlay" tabindex="-1" style="--vel-z-index: 11000">
      <ImageLightbox
        :visible="pictureVisible"
        :imgs="picturePreview?.url"
        :show-delete="false"
        :show-regenerate="Boolean(picturePreview?.editable)"
        :show-upscale="Boolean(picturePreview?.editable)"
        :scroll-disabled="false"
        @hide="closePicturePreview"
      />
    </div>
  </Teleport>
  <ImageEditTaskFloater v-if="hasPictureEdits()" :game-id="game.id" />
  <Toast v-if="hasPictureEdits()" ref="toast" />
</template>
<script setup>
import { computed, inject, nextTick, onBeforeUnmount, onMounted, provide, ref, shallowRef, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ImageEditTaskFloater from '../components/ImageEditTaskFloater.vue'
import ImageLightbox from '../components/ImageLightbox.vue'
import Toast from '../components/Toast.vue'
import GameAction from '../games/components/GameAction.vue'
import '../games/styles/game-ui.css'
import { gameRequest } from '../api/games.js'
import { catalogPrintRecord, catalogThumbnail } from '../games/holoPrintCache.js'
import { createHoloArtworkLoader } from '../games/holoArtworkLoader.js'
import { markTabletopSeen } from '../games/trpgUpdate.js'
import { useSettingsStore } from '../stores/settings.js'
import { startUnifiedStream, stopUnifiedStream } from '../stores/unifiedStream.js'
import { createClientRequestId } from '../utils/clientRequestId.js'
import { useStandingGravity } from '../composables/useStandingGravity.js'
const route = useRoute(), router = useRouter(), frame = ref(null), game = ref(null), error = ref('')
const openGameStandings = inject('openGameStandings')
const base = `/${encodeURIComponent(route.params.gameId)}`, abort = new AbortController()
const holoArtwork = createHoloArtworkLoader(abort.signal)
const devQuery = import.meta.hot ? '?dev=1' : ''
const frameRevision = ref(0)
let channel = createClientRequestId()
const seen = new Set(); let inFlight = 0
let events
let eventRetry, manifestRequest = 0, pendingFrameReload = false
let tavernSaveWrite
const trpgRequests = new Map()
function abortTrpgRequests() {
  for (const { controller } of trpgRequests.values()) controller.abort()
  trpgRequests.clear()
}
async function requestTrpgGeneration(subPath, body, signal) {
  const path = '/ext' + subPath
  if (!import.meta.hot || location.protocol !== 'http:') return request(path, { method: 'POST', body, signal })
  // Vite keeps waiting for upstream headers after a browser abort. Connect
  // directly in development so the server can cancel generation promptly.
  const url = new URL('/api/games' + base + path, location.origin)
  url.port = String(import.meta.env.LINSHE_AGENT_PORT)
  const response = await fetch(url, {
    method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' }, signal,
  })
  const result = await response.json()
  if (!response.ok) throw Object.assign(new Error(result.error || 'AI 请求失败'), { status: response.status })
  return result
}
const leaving = ref(false)
const cardTiltRequested = ref(false)
let exitTimer
const exit = () => {
  if (leaving.value) return
  leaving.value = true
  exitTimer = setTimeout(() => router.push('/games'), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 300)
}
const request = (path, options) => gameRequest(base + path, { signal: abort.signal, ...options })
const isOfficialTrpg = () => game.value?.id === 'trpg-simulator' && game.value.source === 'official'
const isOfficialTavern = () => game.value?.id === 'midnight-tavern' && game.value.source === 'official'
const isParallelLife = () => game.value?.id === 'parallel-life' && game.value.source === 'official'
const isOfficialHolo = () => game.value?.id === 'holo-card-arena' && game.value.source === 'official'
// Safe-area env() values inside a sandboxed iframe may all be zero.
function syncGameInsets() {
  if (!frame.value || game.value?.source !== 'official') return
  const type = isOfficialHolo() ? 'holo-insets' : game.value.id === 'velvet-monopoly' ? 'velvet-insets' : null
  if (!type) return
  const edges = getComputedStyle(frame.value).getPropertyValue('--game-insets').trim().split(/\s+/)
  const data = edges.map(edge => Number.parseFloat(edge))
  if (data.length === 4 && data.every(Number.isFinite)) {
    frame.value.contentWindow?.postMessage({ type, channel, rpcType: 'event', data }, '*')
  }
}
const android = typeof window.AndroidBridge?.startStandingGravity === 'function' ||
  /Android/i.test(navigator.userAgentData?.platform || navigator.userAgent)
if (route.params.gameId === 'holo-card-arena' && android) {
  useStandingGravity({
    excluded: false,
    suspended: computed(() => !isOfficialHolo() || !cardTiltRequested.value || leaving.value),
    onOffset({ x, y }) {
      if (!cardTiltRequested.value || !isOfficialHolo() || leaving.value) return
      frame.value?.contentWindow?.postMessage({
        type: 'holo-tilt', channel, rpcType: 'event', data: { x: x * 0.018, y: y * 0.025 },
      }, '*')
    },
  })
}
const hasPictureEdits = () => isOfficialTrpg() || isParallelLife()
const trpgAudioKey = 'linshe.trpg.audio'
const settings = useSettingsStore()
const toast = ref(null)
provide('toast', (...args) => toast.value?.show(...args))
watch(hasPictureEdits, active => {
  if (active) {
    settings.loadComfyConfig()
    startUnifiedStream()
  } else {
    stopUnifiedStream()
  }
})
const pictureOverlay = ref(null)
const picturePreview = shallowRef(null)
const pictureVisible = ref(false)
let pictureCloseTimer

function resetPicturePreview() {
  clearTimeout(pictureCloseTimer)
  pictureVisible.value = false
  picturePreview.value = null
}

async function openPicturePreview(url) {
  if (!hasPictureEdits() || typeof url !== 'string' || !url.startsWith('/')) {
    throw new Error('图片预览不可用')
  }
  if (isOfficialTrpg() && !/^\/(?:images|game-media\/trpg-simulator)\/[\w./%?=& -]+$/.test(url)) {
    throw new Error('图片预览不可用')
  }
  const source = new URL(url, window.location.origin)
  const allowed = isParallelLife() ? /^\/(?:images|avatars)\// : /^\/(?:images|game-media\/trpg-simulator)\//
  if (source.origin !== window.location.origin || !allowed.test(source.pathname)) throw new Error('图片预览不可用')
  if (picturePreview.value) throw new Error('正在预览图片')
  const editable = isOfficialTrpg() || /^\/images\/game\/[\w-]+\.(?:png|avif)$/.test(source.pathname)
  picturePreview.value = { url: source.pathname + source.search, target: frame.value?.contentWindow, editable, channel }
  pictureVisible.value = true
  await nextTick()
  pictureOverlay.value?.focus({ preventScroll: true })
  return { ok: true }
}

function closePicturePreview() {
  if (!pictureVisible.value) return
  const preview = picturePreview.value
  pictureVisible.value = false
  pictureCloseTimer = setTimeout(async () => {
    picturePreview.value = null
    await nextTick()
    const gameFrame = frame.value
    if (gameFrame && preview.target === gameFrame.contentWindow && preview.channel === channel) {
      const parallelLife = isParallelLife()
      const active = document.activeElement
      // The parent can return focus to the sandbox before the game restores its button.
      if (parallelLife && document.hasFocus() && (active === document.body || pictureOverlay.value?.contains(active))) {
        gameFrame.focus({ preventScroll: true })
      }
      preview.target.postMessage({ type: parallelLife ? 'picture-closed' : 'trpg:picture-closed', channel, rpcType: 'event' }, '*')
    }
  }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 300)
}

watch(frame, () => {
  abortTrpgRequests()
  cardTiltRequested.value = false
  resetPicturePreview()
})

function refreshGamePicture(event) {
  const { base, url } = event.detail || {}
  if (!hasPictureEdits() || !/^\/(?:images\/game|game-media\/trpg-simulator)\//.test(base || '')) return
  frame.value?.contentWindow?.postMessage({
    type: isParallelLife() ? 'picture-updated' : 'trpg:picture-updated', channel, rpcType: 'event', data: { base, url },
  }, '*')
}

async function dispatch(method, args) {
  const id = () => { if (!/^[\w-]{1,80}$/.test(args.sessionId)) throw new Error('无效存档编号'); return encodeURIComponent(args.sessionId) }
  switch (method) {
    case 'bridge': return request('/sdk/bridge', { method: 'POST', body: args })
    case 'llm': return request('/sdk/llm', { method: 'POST', body: args })
    case 'image': {
      const result = await request('/sdk/image', { method: 'POST', body: args })
      if (!isOfficialTrpg() || !args.tabletopIllustration) return result
      // Bind the attachment to this generation. The sandbox cannot submit a URL to read.
      const source = /^\/images\/game\/([\w-]+\.(?:png|avif))$/.exec(result.url)
      if (!source) throw new Error('没有取得本次插画')
      const image = await fetch(result.url, { signal: abort.signal, redirect: 'error' })
      if (!image.ok) throw new Error('无法读取生成的插画')
      const blob = await image.blob()
      return { ...result, file: new File([blob], source[1], { type: blob.type }) }
    }
    case 'save.list': return request('/sessions')
    case 'save.load': return request(`/sessions/${id()}`)
    case 'save.write': {
      const options = { method: 'POST', body: args }
      if (!isOfficialTavern()) return request(`/sessions/${id()}`, options)
      tavernSaveWrite = request(`/sessions/${id()}`, { ...options, signal: undefined })
      return tavernSaveWrite
    }
    case 'save.delete': return request(`/sessions/${id()}`, { method: 'DELETE' })
    case 'tabletop.install':
      if (!isOfficialTrpg() || !(args.file instanceof Blob)) throw new Error('请选择桌面扩展 ZIP')
      return request('/tabletop/install', { method: 'POST', raw: true, body: args.file })
    case 'tabletop.export': {
      if (!isOfficialTrpg()) throw new Error('桌面导出不可用')
      const progress = args.progress === true
      const response = await fetch(`/api/games${base}/tabletop/${id()}/archive${progress ? '?progress=1' : ''}`, { signal: abort.signal })
      if (!response.ok) throw new Error((await response.json().catch(() => ({}))).error || '世界导出失败')
      const link = document.createElement('a')
      link.href = URL.createObjectURL(await response.blob())
      link.download = (progress ? 'keeper-' : 'world-') + id() + '.zip'
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 30000)
      return { ok: true }
    }
    case 'tabletop.assets': {
      if (!isOfficialTrpg()) throw new Error('桌面素材不可用')
      const path = `/tabletop/${id()}/assets`
      if (!args.file) return request(path)
      if (!(args.file instanceof File) || args.file.size > 32 * 1024 * 1024) throw new Error('请选择 32 MiB 以内的素材')
      return request(path + '?name=' + encodeURIComponent(args.file.name), {
        method: 'POST', raw: true, body: args.file, headers: { 'Content-Type': 'application/octet-stream' }
      })
    }
    case 'trpg.picture.preview': return openPicturePreview(args.url)
    case 'picture.preview': return openPicturePreview(args.url)
    case 'holo.print.read':
    case 'holo.print.write':
      if (!isOfficialHolo()) throw new Error('卡面缓存不可用')
      return catalogPrintRecord(args, method === 'holo.print.write')
    case 'holo.thumbnail':
      if (!isOfficialHolo()) throw new Error('缩略卡面缓存不可用')
      return catalogThumbnail(args.url, abort.signal)
    case 'holo.artwork.load':
      if (!isOfficialHolo()) throw new Error('卡面预加载不可用')
      return holoArtwork.load(args)
    case 'holo.artwork.cancel':
      if (!isOfficialHolo()) throw new Error('卡面预加载不可用')
      holoArtwork.cancel(args.id)
      return { ok: true }
    case 'holo.cardTilt': {
      if (!isOfficialHolo() || typeof args.active !== 'boolean') throw new Error('闪卡感应不可用')
      cardTiltRequested.value = args.active
      return { ok: true }
    }
    case 'holo.audio.load':
    case 'trpg.audio.load': {
      const holo = method === 'holo.audio.load'
      const pattern = holo
        ? /^(?:bgm\/(?:lounge|battle)\.mp3|sfx\/[a-z0-9_]+\.ogg)$/
        : /^(?:bgm\/(?:explore|tense)\.mp3|ambience\/rain\.ogg|sfx\/[a-z0-9_]+\.ogg)$/
      if (!(holo ? isOfficialHolo() : isOfficialTrpg()) || typeof args.file !== 'string' || !pattern.test(args.file)) {
        throw new Error('音频资源不可用')
      }
      const slug = holo ? 'holo-card-arena' : 'trpg-simulator'
      const url = `/game-assets/${slug}/web/assets/audio/${args.file}`
      const controller = holo ? new AbortController() : null
      const cancel = () => controller.abort()
      const timer = holo ? setTimeout(cancel, args.file.startsWith('bgm/') ? 20000 : 8000) : null
      if (holo) abort.signal.addEventListener('abort', cancel, { once: true })
      try {
        const signal = abort.signal.aborted || !holo ? abort.signal : controller.signal
        const response = await fetch(url, { signal })
        if (!response.ok) throw new Error('音频资源不可用')
        return await response.arrayBuffer()
      } finally {
        clearTimeout(timer)
        if (holo) abort.signal.removeEventListener('abort', cancel)
      }
    }
    case 'holo.audio.preferences':
    case 'trpg.audio.preferences': {
      const holo = method === 'holo.audio.preferences'
      const key = holo ? 'linshe.holo.audio' : trpgAudioKey
      if (holo ? !isOfficialHolo() : !isOfficialTrpg()) throw new Error('音频设置不可用')
      const { settings } = args
      if (settings === undefined) return JSON.parse(localStorage.getItem(key))
      const { music, effects, muted } = settings
      if (![music, effects].every(value => Number.isFinite(value) && value >= 0 && value <= 1) || typeof muted !== 'boolean') {
        throw new Error('音频设置无效')
      }
      localStorage.setItem(key, JSON.stringify({ music, effects, muted }))
      return { ok: true }
    }
    case 'standings': {
      const { subject } = args
      const trpgSubject = isOfficialTrpg() && (subject?.player === true || (typeof subject?.characterName === 'string' && subject.characterName.trim()))
      const holoSubject = isOfficialHolo() && Number.isSafeInteger(subject?.characterId) && subject.characterId > 0
      if (!trpgSubject && !holoSubject) throw new Error('立绘管理入口不可用')
      const target = frame.value?.contentWindow, requestChannel = channel
      await openGameStandings(holoSubject ? { characterId: subject.characterId } : subject, () => {
        if (target && frame.value?.contentWindow === target && channel === requestChannel) {
          target.postMessage({ type: 'standing-assets', channel, rpcType: 'event' }, '*')
        }
      })
      return { ok: true }
    }
    case 'ext': {
      const subPath = args.subPath
      if (typeof subPath !== 'string' || !/^\/[a-zA-Z0-9_/-]*(?:\?[^#]*)?$/.test(subPath) || subPath.includes('//') || subPath.includes('..')) throw new Error('扩展接口路径无效')
      const options = args.fetchOptions || {}, method = String(options.method || 'GET').toUpperCase()
      if (!['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) throw new Error('请求方法不支持')
      const body = typeof options.body === 'string' ? JSON.parse(options.body) : options.body
      const fetchOptions = { method, body }
      // DELETE cancels only the matching request in this player and never reaches the game API.
      if (isOfficialTrpg() && (options.npcRequestId !== undefined || options.draftRequestId !== undefined)) {
        const npc = subPath === '/tabletop/npc-turn' && options.draftRequestId === undefined
        const draft = subPath === '/character-draft' && options.npcRequestId === undefined
        if (!npc && !draft) throw new Error('AI 请求与接口不匹配')
        const id = npc ? options.npcRequestId : options.draftRequestId
        if (typeof id !== 'string' || !/^[a-f0-9]{32}$/.test(id)) throw new Error('无效的 AI 请求编号')
        const pending = trpgRequests.get(subPath)
        if (method === 'DELETE') {
          if (pending?.id === id) {
            pending.controller.abort()
            trpgRequests.delete(subPath)
          }
          return { ok: true }
        }
        if (method !== 'POST' || pending || leaving.value || (npc && document.hidden)) {
          throw new Error(npc ? '当前无法发起 AI 行动' : '当前无法发起 AI 车卡')
        }
        const controller = new AbortController()
        trpgRequests.set(subPath, { id, controller })
        try {
          return await requestTrpgGeneration(subPath, body, controller.signal)
        } finally {
          if (trpgRequests.get(subPath)?.controller === controller) trpgRequests.delete(subPath)
        }
      }
      if (isOfficialTavern() && method === 'POST') {
        fetchOptions.signal = undefined
        if (subPath === '/progress/position' && body) {
          const previous = await tavernSaveWrite?.catch(() => null)
          if (previous?.sessionId === body.sessionId && previous.state.night === body.night && previous.state.turn === body.turn &&
            previous.state.editVersion > body.editVersion) {
            fetchOptions.body = { ...body, editVersion: previous.state.editVersion }
          }
        }
      }
      return request('/ext' + subPath, fetchOptions)
    }
    default: throw new Error('SDK 方法不支持')
  }
}
async function receive(event) {
  if (event.source !== frame.value?.contentWindow || event.origin !== 'null') return
  const data = event.data
  if (data?.type === 'linshe:game:ready') {
    if (isOfficialTrpg()) markTabletopSeen()
    holoArtwork.clear()
    abortTrpgRequests()
    cardTiltRequested.value = false
    channel = createClientRequestId()
    seen.clear()
    frame.value.contentWindow.postMessage({ type: 'linshe:host:init', channel }, '*')
    return
  }
  if (data?.type !== 'linshe:rpc' || data.channel !== channel || !Number.isSafeInteger(data.id) || seen.has(data.id)) return
  const target = event.source, requestChannel = channel, reply = result => {
    if (target !== frame.value?.contentWindow || channel !== requestChannel) return
    const transfer = result.result instanceof ArrayBuffer ? [result.result] : []
    target.postMessage({ type: 'linshe:rpc:result', channel: requestChannel, id: data.id, ...result }, '*', transfer)
  }
  if (data.method === 'exit') { exit(); reply({ result: { ok: true } }); return }
  if (inFlight >= 16 || JSON.stringify(data).length > 5 * 1024 * 1024) { reply({ error: '游戏请求过多或数据过大' }); return }
  seen.add(data.id); if (seen.size > 10000) seen.delete(seen.values().next().value)
  inFlight++
  try { reply({ result: await dispatch(data.method, data.args || {}) }) } catch (error) { reply({ error: error.message, status: error.status }) } finally { inFlight-- }
}
async function loadGame() {
  const revision = ++manifestRequest
  try {
    const next = await request(devQuery)
    if (revision !== manifestRequest || abort.signal.aborted) return
    if (!next.enabled || !next.compatible) throw new Error('游戏已停用或版本不兼容')
    game.value = next
    error.value = ''
    pendingFrameReload = false
    frameRevision.value++
  } catch (e) {
    if (revision === manifestRequest && !abort.signal.aborted) error.value = e.message
  }
}

function refreshGameFrame({ gameId, official }) {
  if (leaving.value || error.value || game.value?.id !== gameId || (game.value.source === 'official') !== official) return
  if (game.value.devBootId && events?.readyState !== EventSource.OPEN) pendingFrameReload = true
  else frameRevision.value++
}

function connectGameEvents() {
  const stream = new EventSource(`/api/games${base}/events${devQuery}`)
  events = stream
  stream.onmessage = event => { try { frame.value?.contentWindow?.postMessage({ type: 'linshe:event', channel, ...JSON.parse(event.data), rpcType: 'event' }, '*') } catch { /* Ignore an incomplete server event. */ } }
  if (!devQuery) return
  stream.addEventListener('game-host-ready', event => {
    if (leaving.value) return
    if (game.value?.devBootId !== event.data || error.value) void loadGame()
    else if (pendingFrameReload) {
      pendingFrameReload = false
      frameRevision.value++
    }
  })
  stream.onerror = () => {
    // A proxy can return 502 between processes, which permanently closes this EventSource.
    if (stream.readyState === EventSource.CLOSED) eventRetry = setTimeout(connectGameEvents, 750)
  }
}

onMounted(async () => {
  window.addEventListener('message', receive)
  if (['holo-card-arena', 'velvet-monopoly'].includes(route.params.gameId)) {
    window.addEventListener('resize', syncGameInsets, { signal: abort.signal })
    window.screen.orientation?.addEventListener('change', syncGameInsets, { signal: abort.signal })
  }
  window.addEventListener('image-overwritten', refreshGamePicture)
  import.meta.hot?.on('linshe:game-reload', refreshGameFrame)
  await loadGame()
  if (!abort.signal.aborted && (!error.value || devQuery)) connectGameEvents()
})
onBeforeUnmount(() => {
  abortTrpgRequests()
  resetPicturePreview()
  if (hasPictureEdits()) stopUnifiedStream()
  window.removeEventListener('message', receive)
  window.removeEventListener('image-overwritten', refreshGamePicture)
  import.meta.hot?.off('linshe:game-reload', refreshGameFrame)
  abort.abort()
  events?.close()
  clearTimeout(eventRetry)
  clearTimeout(exitTimer)
})
</script>
<style scoped>
.game-player { position: fixed; inset: 0; width: 100vw; height: 100dvh; background: var(--game-bg); animation: game-in .3s ease; transition: opacity .3s ease; }
.game-player.is-leaving { opacity: 0; pointer-events: none; }
iframe {
  width: 100%; height: 100%; border: 0; display: block;
  --game-insets: env(safe-area-inset-top, 0px) env(safe-area-inset-right, 0px) env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px);
}
.game-exit { position: absolute; left: max(12px, env(safe-area-inset-left)); top: max(10px, env(safe-area-inset-top)); opacity: .85; transition: opacity .3s; background:#101c24a8;backdrop-filter:blur(10px); }
.game-exit:hover, .game-exit:focus-within { opacity: 1; }
.game-error { display: grid; place-items: center; height: 100%; padding: 32px; color: var(--game-cream);font-size:15px;line-height:1.8; }
@keyframes game-in { from { opacity: 0; } to { opacity: 1; } }
</style>
