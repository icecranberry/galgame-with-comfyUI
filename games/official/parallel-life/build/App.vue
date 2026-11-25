<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { toPng } from 'html-to-image'
import { STATS, RARITIES, STAGES, RANKS, routeLabel, stepYear } from './engine.js'
import { createShrineAudio } from './shrineAudio.js'
import ShrineStage from './ShrineStage.vue'
import Chronicle from './Chronicle.vue'
import PortraitMount from './PortraitMount.vue'
import ArchiveIcon from './ArchiveIcon.vue'

const spoolArt = './assets/ui/archive-spool.webp'
const charmArt = './assets/ui/indigo-talisman.webp'
const sdk = window.LinSheGameSDK,
  audio = createShrineAudio()
const zero = () => ({ chr: 0, int: 0, str: 0, mny: 0 })
const screen = ref('lobby'),
  busy = ref(''),
  notice = ref(''),
  connected = ref(false),
  muted = ref(false)
const guests = ref([]),
  saves = ref([]),
  collection = ref([]),
  guest = ref(''),
  collectionOpen = ref(false)
const run = shallowRef(null),
  life = ref(null),
  selected = ref([]),
  allocation = ref(zero()),
  dealt = ref(false),
  landed = ref(false),
  tableKey = ref(0)
const speed = ref(0),
  films = ref({}),
  albumMemory = ref(true),
  chronicle = ref(null),
  galleryDialog = ref(null),
  galleryButton = ref(null)
let playback,
  poll,
  unsubscribe,
  living = true,
  filmRequest = 0,
  noticeTimer,
  mediaPending = false,
  draftId = '',
  reforgeId = ''
const sum = computed(() => Object.values(allocation.value).reduce((a, b) => a + b, 0))
const last = computed(() => run.value?.reactions[run.value.stage])
const currentFilm = computed(() => (run.value?.media.final ? 'final' : run.value?.media.prime ? 'prime' : ''))
const speaker = computed(
  () => run.value?.expressions.find((e) => e.key === last.value?.emotion)?.url || run.value?.portrait
)
const waiting = computed(() => Object.values(run.value?.media || {}).some((f) => f.status === 'pending'))
const activeSaves = computed(() => saves.value.filter((s) => !s.ended))
const invited = computed(() => guests.value.find((p) => p.name === guest.value))
const best = computed(() => collection.value[0])
const details = {
  chr: '靠脸吃饭还是靠气质镇场，全看这一盘。',
  int: '考名校、造永动机，还是信了保健品广告。',
  str: '熬夜肝活不倒下、吃黑暗料理不进医院的硬道理。',
  mny: '出生在罗马，还是出生在给罗马修路的工地。'
}
const phase = computed(() => (screen.value === 'draw' ? 'draw' : screen.value === 'weights' ? 'weights' : 'film'))
const visibleLogs = computed(() => life.value?.logs.slice().reverse() || [])
const lastReactionAge = computed(() => run.value?.lastAge ?? 0)
function tell(msg) {
  notice.value = msg
  clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => {
    notice.value = ''
  }, 4800)
}
async function work(label, fn) {
  if (busy.value) return
  busy.value = label
  notice.value = ''
  try {
    await fn()
  } catch (e) {
    if (living) tell(e.message || '操作未完成，请重试')
  } finally {
    if (living) busy.value = ''
  }
}
const get = (path) => sdk.ext.request(path)
const post = (path, body) => sdk.ext.request(path, { method: 'POST', body: JSON.stringify(body) })
const id = () =>
  Array.from(crypto.getRandomValues(new Uint32Array(4)), (n) => n.toString(16).padStart(8, '0')).join('')
function stop() {
  clearInterval(playback)
  speed.value = 0
}
function adopt(s) {
  run.value = s
  life.value = s.life ? structuredClone(s.life) : null
  if (s.life) {
    selected.value = s.talents.map((t) => t.id)
    allocation.value = { ...s.allocation }
  }
}
function switchScreen(next) {
  screen.value = next
  window.scrollTo({ top: 0, behavior: 'instant' })
}
async function lobby() {
  const data = await get('/lobby')
  guests.value = data.guests
  saves.value = data.saves
  collection.value = data.collection
  if (!guests.value.some((p) => p.name === guest.value)) guest.value = guests.value[0]?.name || ''
}
async function boot() {
  await work('正在打开签室', async () => {
    if (!sdk) throw new Error('请从邻舍游戏馆打开这款游戏')
    await sdk.ready
    await lobby()
    connected.value = true
    unsubscribe ||= sdk.on('parallel-life-film', (e) => {
      if (e.sessionId === run.value?.sessionId) refreshFilms()
    })
  })
}
function resetTable() {
  stop()
  reforgeId = ''
  dealt.value = false
  landed.value = false
  selected.value = []
  allocation.value = zero()
  films.value = {}
  tableKey.value++
}
function draw() {
  if (!guest.value) return
  draftId ||= id()
  return work('正在备好专属签', async () => {
    const s = await post('/draw', { sessionId: draftId, characterName: guest.value })
    resetTable()
    adopt(s)
    draftId = ''
    switchScreen('draw')
  })
}
function selectGuest(name) {
  if (guest.value !== name) audio.play('paper')
  guest.value = name
  draftId = ''
}
function advanceOneYear() {
  stop()
  if (life.value.pending) milestone()
  else nextYear()
}
function shake() {
  if (screen.value !== 'draw' || busy.value || dealt.value) return
  audio.play('wood')
  dealt.value = true
}
function chooseTalent(key) {
  if (!landed.value || screen.value !== 'draw' || busy.value) return
  if (selected.value.includes(key)) selected.value = selected.value.filter((k) => k !== key)
  else if (selected.value.length < 3) {
    selected.value = [...selected.value, key]
    audio.play(run.value.offered.find((t) => t.id === key)?.rarity === 'legendary' ? 'gold' : 'wood')
  } else tell('签槽已满，先取下一枚再换签')
}
function reforge() {
  work('正在重铸专属签', async () => {
    reforgeId ||= id()
    const s = await post('/reforge', { sessionId: run.value.sessionId, operationId: reforgeId })
    reforgeId = ''
    if (s.reforgeFailed) {
      tell('这次未能重铸，原有专属签仍可使用')
      return
    }
    resetTable()
    adopt(s)
    shakeAfterReforge()
  })
}
function shakeAfterReforge() {
  dealt.value = true
  audio.play('wood')
}
function weight(key, delta) {
  if (busy.value || screen.value !== 'weights' || allocation.value[key] + delta < 0 || sum.value + delta > 20)
    return
  allocation.value = { ...allocation.value, [key]: allocation.value[key] + delta }
  audio.play('stone')
}
function randomWeights() {
  const result = zero(),
    keys = Object.keys(result)
  for (let i = 0; i < 20; i++) result[keys[Math.floor(Math.random() * 4)]]++
  allocation.value = result
  audio.play('stone')
}
function start() {
  if (sum.value !== 20 || selected.value.length !== 3) return
  work('本体正在看签', async () => {
    adopt(
      await post('/start', {
        sessionId: run.value.sessionId,
        talentIds: selected.value,
        allocation: allocation.value
      })
    )
    switchScreen('watch')
  })
}
function milestone() {
  const stage = life.value?.pending
  if (!stage || busy.value) return
  stop()
  work('本体正在看这一幕', async () => {
    const s = await post('/milestone', { sessionId: run.value.sessionId, stage })
    adopt(s)
    if (s.ended) {
      audio.play(s.coins ? 'coin' : 'stamp')
      switchScreen('end')
    }
    await fetchPictures()
  })
}
function nextYear(batch = 1) {
  if (screen.value !== 'watch' || busy.value || life.value?.result) return
  if (life.value.pending) {
    if (!run.value.reactions[life.value.pending]) milestone()
    return
  }
  for (let i = 0; i < batch && !life.value.pending; i++) stepYear(life.value, run.value.talents)
  audio.play('tick')
  if (life.value.pending) milestone()
}
function play(n) {
  if (speed.value === n) {
    stop()
    return
  }
  stop()
  if (life.value?.pending || busy.value) return
  speed.value = n
  playback = setInterval(() => nextYear(n === 8 ? 4 : 1), n === 1 ? 880 : n === 2 ? 440 : 55)
}
function choice(c) {
  work('正在定下分岔', async () => {
    adopt(await post('/choice', { sessionId: run.value.sessionId, choiceId: c.id }))
    audio.play('stone')
  })
}
function resume(sessionId) {
  work('正在接回胶片', async () => {
    const s = await get('/state?sessionId=' + encodeURIComponent(sessionId))
    resetTable()
    adopt(s)
    guest.value = s.characterName
    collectionOpen.value = false
    switchScreen(s.ended ? 'end' : s.life ? 'watch' : 'draw')
    await fetchPictures()
  })
}
async function fetchPictures() {
  const s = run.value
  if (!s) return
  const request = ++filmRequest
  const entries = await Promise.all(
    Object.entries(s.media)
      .filter(([, f]) => f.status !== 'pending')
      .map(async ([key, f]) => {
        try {
          return [key, (await get('/film?sessionId=' + s.sessionId + '&stage=' + key)).src]
        } catch {
          return [key, '']
        }
      })
  )
  if (living && request === filmRequest && run.value?.sessionId === s.sessionId)
    films.value = Object.fromEntries(entries)
}
async function refreshFilms() {
  if (!run.value || mediaPending) return
  const current = run.value.sessionId
  mediaPending = true
  try {
    const latest = await get('/state?sessionId=' + current)
    if (!living || run.value?.sessionId !== current) return
    const changed = Object.entries(latest.media).some(
      ([k, v]) => run.value.media[k]?.status !== v.status || run.value.media[k]?.url !== v.url
    )
    if (changed) {
      run.value = { ...run.value, media: latest.media }
      await fetchPictures()
    }
  } catch {
    /* A persisted pending film is recovered by the next state request. */
  } finally {
    mediaPending = false
  }
}
watch(waiting, (active) => {
  clearInterval(poll)
  if (active) poll = setInterval(refreshFilms, 3200)
})
function retryFilm(key) {
  work('正在送去冲洗', async () => {
    const data = await post('/retry-film', { sessionId: run.value.sessionId, stage: key })
    run.value = { ...run.value, media: data.media }
    await fetchPictures()
  })
}
function preview(key) {
  const f = run.value?.media[key],
    url = f?.url || f?.portrait
  if (url) sdk.ui.previewPicture(url).catch((e) => tell(e.message))
}
function returnLobby() {
  work('正在翻到扉页', async () => {
    await lobby()
    resetTable()
    run.value = null
    life.value = null
    draftId = ''
    switchScreen('lobby')
  })
}
async function openCollection() {
  await work('正在打开图鉴', async () => {
    await lobby()
    audio.play('open')
    collectionOpen.value = true
    await nextTick()
    galleryDialog.value?.focus()
  })
}
function closeCollection() {
  audio.play('paper')
  collectionOpen.value = false
  nextTick(() => galleryButton.value?.focus())
}
function toggleSound() {
  muted.value = !muted.value
  audio.mute(muted.value)
  if (!muted.value) audio.play('stone')
}
async function archive(remember) {
  await work('正在装裱长卷', async () => {
    const s = run.value
    let png
    if (!s.albumUrl) {
      await fetchPictures()
      await nextTick()
      const node = chronicle.value.paper
      await Promise.all([...node.querySelectorAll('img')].map((img) => img.decode().catch(() => {})))
      let ratio = Math.min(2.5, 1500 / node.offsetWidth)
      do {
        png = await toPng(node, { pixelRatio: ratio, skipFonts: true, backgroundColor: '#faf5eb' })
        ratio *= 0.8
      } while (png.length > 4_900_000 && ratio >= 0.65)
      if (png.length > 4_900_000) throw new Error('长卷超过相册传输上限，请重试装裱')
    }
    let data
    try {
      data = await post('/archive', { sessionId: s.sessionId, png, remember })
    } catch (error) {
      const saved = await get('/state?sessionId=' + s.sessionId).catch(() => null)
      if (saved?.albumUrl) {
        adopt(saved)
        if (remember && !saved.remembered) throw new Error('长卷已存入相册。点「写入角色长期记忆」可重试。')
        return
      }
      throw error
    }
    adopt(data)
    audio.play('stamp')
    tell(data.remembered ? '长卷已存入相册，邻舍也记住了这次围观。' : '平行人生长卷已存入相册。')
  })
}
function escape(e) {
  if (e.key === 'Escape' && collectionOpen.value) closeCollection()
}
function focusDialog(e) {
  if (e.key !== 'Tab' || !galleryDialog.value) return
  const buttons = [...galleryDialog.value.querySelectorAll('button:not(:disabled)')]
  if (!buttons.length) return
  if (e.shiftKey && [galleryDialog.value, buttons[0]].includes(document.activeElement)) {
    e.preventDefault()
    buttons.at(-1).focus()
  } else if (!e.shiftKey && document.activeElement === buttons.at(-1)) {
    e.preventDefault()
    buttons[0].focus()
  }
}
onMounted(() => {
  boot()
  window.addEventListener('keydown', escape)
})
onBeforeUnmount(() => {
  living = false
  stop()
  clearInterval(poll)
  clearTimeout(noticeTimer)
  unsubscribe?.()
  audio.dispose()
  window.removeEventListener('keydown', escape)
})
</script>
<template>
  <div class="shell" :data-screen="screen">
    <header class="mast">
      <button class="text-action" @click="sdk?.ui.exit()"><ArchiveIcon name="back" />游戏馆</button
      ><span v-if="screen !== 'lobby'" class="mast-title">平行人生重开录</span>
      <div class="mast-tools">
        <button class="text-action" :aria-pressed="!muted" @click="toggleSound">
          <ArchiveIcon :name="muted ? 'mute' : 'sound'" />{{ muted ? '声音关' : '声音开' }}</button
        ><button ref="galleryButton" class="text-action" :disabled="!!busy" @click="openCollection">
          <ArchiveIcon name="book" />终局图鉴
        </button>
      </div>
    </header>
    <Transition name="page" mode="out-in">
      <main v-if="screen === 'lobby'" key="lobby" class="lobby">
        <section class="cover">
          <i class="cover-corner" aria-hidden="true"></i>
          <div class="cover-copy">
            <div class="print-rule"></div>
            <h1>平行人生<br />重开录<span class="seal-mark">御签</span></h1>
            <p>摇一筒离谱天赋，拉着本体一起围观平行世界的自己发癫。</p>
          </div>
        </section>
        <section class="guest-page">
          <div class="invite-heading">
            <div class="heading-line">
              <h2>邀邻舍入席</h2>
              <span class="small-seal" aria-hidden="true">同观</span>
            </div>
            <p class="lead">叫上一位邻舍凑到屏幕前，看看如果把她丢进平行世界，能活出什么离谱剧本。</p>
          </div>
          <figure v-if="invited" class="guest-study">
            <PortraitMount :src="invited.portrait" :name="invited.name" variant="study" />
            <figcaption>
              <span>{{ invited.name }}</span
              ><i aria-hidden="true"></i>
            </figcaption>
          </figure>
          <div v-if="guests.length" class="guest-list" role="group" aria-label="选择陪看邻舍">
            <button
              v-for="p in guests"
              :key="p.name"
              :aria-pressed="guest === p.name"
              class="guest"
              :disabled="!!busy"
              @click="selectGuest(p.name)"
            >
              <PortraitMount :src="p.portrait" :name="p.name" variant="thumb" />
              <strong>{{ p.name }}</strong
              ><i aria-hidden="true"><ArchiveIcon v-if="guest === p.name" name="check" /></i>
            </button>
          </div>
          <p v-else class="empty">
            {{ busy || (!connected ? '签室尚未连接。' : '酒馆里还没有可邀请的邻舍，添加角色后即可入席。') }}
          </p>
          <button v-if="connected" class="primary" :disabled="!guest || !!busy" @click="draw">
            <ArchiveIcon name="ticket" />{{ busy || '同去摇签' }}
            <ArchiveIcon class="action-arrow" name="forward" /></button
          ><button v-else class="primary" :disabled="!!busy" @click="boot">{{ busy || '重新连接' }}</button>
          <button
            v-if="activeSaves.length"
            class="resume"
            :disabled="!!busy"
            @click="resume(activeSaves[0].sessionId)"
          >
            接着看 · {{ activeSaves[0].title }} ↗
          </button>
        </section>
      </main>
      <main v-else-if="screen === 'end'" key="end" class="ending">
        <Chronicle ref="chronicle" :run="run" :films="films" @preview="preview" />
        <aside class="end-actions">
          <img class="receipt-spool" :src="spoolArt" alt="" />
          <span class="small-seal">完映</span>
          <h2>终局画卷</h2>
          <p>{{ run.life.result.rank }} · {{ RANKS[run.life.result.rank] }}</p>
          <p v-if="run.coins" class="coin">
            <ArchiveIcon name="mny" />小镇金币 <b>＋{{ run.coins }}</b>
          </p>
          <p v-if="waiting" class="processing">正在冲洗平行世界胶片……{{ run.characterName }} 探头凑近了屏幕</p>
          <template v-for="k in ['prime', 'final']" :key="k"
            ><button
              v-if="run.media[k]?.status === 'fallback' && !run.albumUrl"
              class="link"
              :disabled="!!busy"
              @click="retryFilm(k)"
            >
              重新冲洗{{ k === 'prime' ? '巅峰' : '终局' }}胶片
            </button></template
          >
          <template v-if="!run.albumUrl">
            <label class="memory"
              ><input v-model="albumMemory" type="checkbox" :disabled="run.remembered || !!busy" /><span
                class="memory-check"
                aria-hidden="true"
                ><ArchiveIcon name="check" /></span
              >{{ run.remembered ? '已写入角色长期记忆' : '同时写入角色长期记忆' }}</label
            >
            <button class="primary" :disabled="!!busy || waiting" @click="archive(albumMemory)">
              {{ busy || '导出《平行人生长卷》存入相册' }}
            </button>
          </template>
          <template v-else>
            <p class="archive-saved" role="status"><ArchiveIcon name="check" />长卷已存入相册</p>
            <p v-if="run.remembered" class="memory-receipt">已写入角色长期记忆</p>
            <button v-else class="link" :disabled="!!busy" @click="archive(true)">写入角色长期记忆</button>
          </template>
          <button class="secondary" :disabled="!!busy" @click="returnLobby">不服！再摇一筒重开</button>
        </aside>
      </main>
      <main
        v-else
        key="table"
        class="worktable"
        :data-phase="phase"
        :class="{ 'watch-table': screen === 'watch' }"
      >
        <section class="stage-column">
          <div class="stage-caption">
            <span>{{ screen === 'watch' ? '胶片放映台' : '桧木签室' }}</span
            ><span>{{ run.characterName }} 同席</span>
          </div>
          <ShrineStage
            :key="tableKey"
            :phase="phase"
            :dealt="dealt"
            :offered="run.offered"
            :selected="selected"
            :allocation="allocation"
            :speed="speed"
            :audio="audio"
            :frame-key="currentFilm"
            :film-src="films[currentFilm]"
            @pick="chooseTalent"
            @shake="shake"
            @weight="(k) => weight(k, 1)"
            @preview="preview(currentFilm)"
            @landed="landed = true"
          />
          <div v-if="screen === 'watch'" class="watcher">
            <PortraitMount :name="run.characterName" :src="speaker" variant="speaker" />
            <div>
              <small>{{ run.characterName }} 本体 · 正在屏幕旁吃瓜</small>
              <p :key="run.stage" class="reaction-line">“{{ last?.watchPartyReaction }}”</p>
            </div>
          </div>
          <div v-else class="stage-foot">
            <span class="stamp-dot"></span
            >{{
              screen === 'weights'
                ? '点秤盘放砝码，也可用加减键微调。'
                : dealt
                  ? landed
                    ? '点选木签，或从签目中挑出三枚。'
                    : '木签正在落盘……'
                  : '轻点或晃动签筒，也可按下摇签。'
            }}
          </div>
        </section>
        <Transition name="page" mode="out-in"
          ><section :key="screen" class="paper-pane">
            <template v-if="screen === 'draw'"
              ><div class="heading-line">
                <h2>
                  <span v-if="!dealt" class="step-prefix">第一步 · </span
                  >{{ dealt ? '挑三根命运签' : '摇动御神签筒' }}
                </h2>
              </div>
              <p class="lead">
                {{
                  dealt
                    ? '十签落案，选中的三枚会嵌入案前签座。'
                    : '晃动签筒，摇出十根命运签，再挑三根带入平行世界。'
                }}
              </p>
              <template v-if="!dealt"
                ><div class="blank-ticket" aria-hidden="true">
                  <img :src="charmArt" alt="" /><span>御神签</span>
                </div>
                <button class="primary" :disabled="!!busy" @click="shake">用力摇签！</button></template
              >
              <template v-else
                ><div class="talents">
                  <button
                    v-for="t in run.offered"
                    :key="t.id"
                    :class="['talent', t.rarity]"
                    :disabled="!landed || !!busy"
                    :aria-pressed="selected.includes(t.id)"
                    @click="chooseTalent(t.id)"
                  >
                    <span class="rarity-pic" aria-hidden="true"></span
                    ><span
                      ><small>{{ t.exclusive ? '★ 邻舍专属签 · ' : '' }}{{ RARITIES[t.rarity] }}</small
                      ><strong>{{ t.name }}</strong
                      ><span>{{ t.effect }}</span
                      ><em v-if="selected.includes(t.id)">{{ t.description }}</em></span
                    ><i>{{ selected.includes(t.id) ? '✓' : '＋' }}</i>
                  </button>
                </div>
                <button
                  class="primary talents-next"
                  :disabled="selected.length !== 3 || !!busy"
                  @click="switchScreen('weights')"
                >
                  已选定 ({{ selected.length }}/3) · 进入属性配重
                </button></template
              >
              <div class="forge-row">
                <small v-if="!run.forged">本次使用离线专属签</small
                ><button class="link" :disabled="!!busy || (dealt && !landed)" @click="reforge">
                  {{ busy || '重铸专属天赋' }}
                </button>
              </div>
            </template>
            <template v-else-if="screen === 'weights'"
              ><div class="heading-line">
                <h2><span class="step-prefix">第二步 · </span>分配 20 枚初始命运砝码</h2>
              </div>
              <div class="remaining">
                <span>待落砝码</span>
                <div class="weight-scale" aria-hidden="true">
                  <i v-for="i in 20" :key="i" :class="{ filled: i <= sum }"></i>
                </div>
                <strong>{{ 20 - sum }} <small>/ 20</small></strong>
              </div>
              <div class="weight-list">
                <div v-for="(label, k) in STATS" :key="k" :class="'attribute-' + k">
                  <span class="stat-crest"><ArchiveIcon :name="k === 'chr' ? 'flower' : k" /></span>
                  <section>
                    <b
                      >{{ label }} <small>{{ k.toUpperCase() }}</small></b
                    >
                    <p>{{ details[k] }}</p>
                  </section>
                  <div class="stepper">
                    <button
                      :aria-label="'减少' + label"
                      :disabled="!allocation[k] || !!busy"
                      @click="weight(k, -1)"
                    >
                      −</button
                    ><output>{{ allocation[k] }}</output
                    ><button :aria-label="'增加' + label" :disabled="sum === 20 || !!busy" @click="weight(k, 1)">
                      ＋
                    </button>
                  </div>
                </div>
              </div>
              <div class="row">
                <button class="secondary" :disabled="!!busy" @click="randomWeights">随缘一键分配</button
                ><button class="secondary" :disabled="!sum || !!busy" @click="allocation = zero()">
                  清空重配
                </button>
              </div>
              <button class="primary" :disabled="sum !== 20 || !!busy" @click="start">
                {{ busy || '落子定命 · 开启平行人生！' }}</button
              ><button class="link" :disabled="!!busy" @click="switchScreen('draw')">← 回看天赋</button>
            </template>
            <template v-else
              ><div class="age">
                <h2>
                  第 <b>{{ life.age }}</b> 岁
                </h2>
                <span>{{ STAGES[run.stage] }}</span>
              </div>
              <div class="stats">
                <span v-for="(label, k) in STATS" :key="k"
                  >{{ label }} <b>{{ life.stats[k] }}</b></span
                >
              </div>
              <p class="route-line">当前路线 · {{ routeLabel(life.route) }}</p>
              <div v-if="life.pending === 'youth' && run.reactions.youth" class="crossroad">
                <h3>青春十字路</h3>
                <button
                  v-for="c in run.reactions.youth.crossroadChoices"
                  :key="c.id"
                  :disabled="!!busy"
                  @click="choice(c)"
                >
                  <b>{{ c.id }}</b
                  >{{ c.label }} <span>↗</span>
                </button>
              </div>
              <div v-else class="controls">
                <button class="secondary" :disabled="!!busy" @click="advanceOneYear">
                  {{ life.pending && !busy ? '接回拐点' : '下一年' }}</button
                ><button
                  v-for="[n, label] in [
                    [1, '自动 1x'],
                    [2, '快进 2x'],
                    [8, '极速直达拐点']
                  ]"
                  :key="n"
                  :aria-pressed="speed === n"
                  :disabled="!!busy || !!life.pending"
                  @click="play(n)"
                >
                  {{ speed === n ? 'Ⅱ ' : '' }}{{ label }}
                </button>
              </div>
              <p v-if="busy || waiting" class="processing" role="status">
                <i aria-hidden="true" class="emulsion-dots"></i>
                {{ busy || '正在冲洗平行世界胶片……' + run.characterName + ' 探头凑近了屏幕' }}
              </p>
              <p v-if="last && lastReactionAge === life.age" class="caption">{{ last.milestoneCaption }}</p>
              <ol class="timeline">
                <li v-for="l in visibleLogs" :key="l.age" :class="{ high: l.highlight }">
                  <b>{{ String(l.age).padStart(2, '0') }}</b>
                  <p>{{ l.text }}</p>
                </li>
              </ol>
            </template>
          </section></Transition
        >
      </main>
    </Transition>
    <Transition name="page"
      ><div v-if="collectionOpen" class="mask" @click.self="closeCollection">
        <section
          ref="galleryDialog"
          class="archive-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="终局图鉴"
          tabindex="-1"
          @keydown="focusDialog"
        >
          <div class="heading-line">
            <ArchiveIcon name="book" />
            <h2>终局图鉴</h2>
            <button class="close" aria-label="关闭图鉴" @click="closeCollection">
              <ArchiveIcon name="close" />
            </button>
          </div>
          <div v-if="best" class="archive-record">
            <img :src="spoolArt" alt="" />
            <p>
              最高纪录 <strong>{{ best.rank }}</strong
              ><span>{{ best.score }} 分</span>
            </p>
          </div>
          <p v-else class="empty">第一卷还在等你落签。</p>
          <ol class="book-list">
            <li v-for="entry in collection" :key="entry.sessionId">
              <b class="file-rank">{{ entry.rank }}</b>
              <div>
                <strong>{{ entry.verdict }}</strong
                ><small>{{ entry.characterName }} · {{ entry.age }} 岁 · {{ entry.score }} 分</small>
              </div>
              <button
                v-if="saves.some((s) => s.sessionId === entry.sessionId)"
                class="link"
                :aria-label="'翻阅《' + entry.verdict + '》'"
                :disabled="!!busy"
                @click="resume(entry.sessionId)"
              >
                翻阅
              </button>
            </li>
          </ol>
        </section>
      </div></Transition
    >
    <Transition name="page"
      ><div v-if="notice" class="notice" role="status">{{ notice }}</div></Transition
    >
  </div>
</template>
