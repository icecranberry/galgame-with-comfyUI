<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { toPng } from 'html-to-image'
import { OPENING_POINTS, RANKS, STAGES, STATS, TALENT_PICK_COUNT, routeLabel, stageQuestion, stepYear, toCheckpoint } from './engine.js'
import { createShrineAudio } from './shrineAudio.js'
import { useFilmReel } from './useFilmReel.js'
import ShrineStage from './ShrineStage.vue'
import LifeVitals from './LifeVitals.vue'
import YearMarks from './YearMarks.vue'
import Chronicle from './Chronicle.vue'
import PortraitMount from './PortraitMount.vue'
import ArchiveIcon from './ArchiveIcon.vue'

const spoolArt = './assets/ui/archive-spool.webp'
const emptyAllocation = () => Object.fromEntries(Object.keys(STATS).map(key => [key, 0]))
const sdk = window.LinSheGameSDK,
  audio = createShrineAudio()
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
const run = shallowRef(null), life = ref(null)
const dealt = ref(false), landed = ref(false), selected = ref([]), allocation = ref(emptyAllocation())
const pointsLeft = computed(() => OPENING_POINTS - Object.values(allocation.value).reduce((total, points) => total + points, 0))
const speed = ref(1), fastForward = ref(false)
const volume = ref(0.8), chronicle = ref(null), galleryDialog = ref(null), galleryButton = ref(null)
let playback, poll, living = true, noticeTimer, draftId = ''
const subscriptions = []
const { activeFilmKey, filmEntries, films, waiting, spotlight, show: showFilm,
  close: closeFilm, fetchPictures } = useFilmReel(run, (path) => get(path))
const spotFrame = computed(() => run.value?.media[spotlight.value])
const spotEntry = computed(() => filmEntries.value.find(f => f.key === spotlight.value))
const activeEntry = computed(() => filmEntries.value.find(f => f.key === activeFilmKey.value))
const spotReaction = computed(() => run.value?.reactions[spotEntry.value?.stage])
const spotCaption = computed(() => {
  const frame = spotFrame.value
  if (!frame) return ''
  const age = spotEntry.value?.age
  const caption = frame.caption || ''
  return age == null || caption.replace(/\s/g, '').startsWith(age + '岁') ? caption : age + ' 岁 · ' + caption
})
const spotDialog = ref(null)
let returnFocus
const last = computed(() => run.value?.reactions[run.value.stage])
const speaker = computed(
  () => run.value?.expressions.find((e) => e.key === last.value?.emotion)?.url || run.value?.portrait
)
const choices = computed(() => run.value?.reactions[life.value?.pending]?.crossroadChoices || [])
const music = computed(() => {
  if (screen.value === 'end' || (screen.value === 'watch' && life.value?.result)) return 'epilogue'
  if (screen.value !== 'watch') return 'shrine'
  const l = life.value
  if (l?.stats.spr <= 3 || l?.logs.at(-1)?.mood === 'crisis' || ['prime', 'ascension'].includes(l?.pending)) return 'crisis'
  return 'journey'
})
watch([music, collectionOpen, spotlight], () => audio.setMusic(music.value, { ducked: !!(collectionOpen.value || spotlight.value) }), { immediate: true })
watch(volume, (n) => audio.setVolume(n), { immediate: true })
watch(spotlight, async (key) => {
  if (!key) return
  returnFocus = document.activeElement
  await nextTick()
  spotDialog.value?.focus()
})
const activeSaves = computed(() => saves.value.filter((s) => !s.ended))
const invited = computed(() => guests.value.find((p) => p.name === guest.value))
const best = computed(() => collection.value[0])
const lastChoice = computed(() => Object.values(life.value?.choices || {}).at(-1))
const activeDirection = computed(() => lastChoice.value?.direction || routeLabel(life.value?.route))
const visibleLogs = computed(() => [...(life.value?.logs || [])].reverse())
const currentEvent = computed(() => life.value?.logs.at(-1))
const consequence = computed(() => lastChoice.value &&
  life.value.logs.findLast(row => row.events?.includes('echo-' + lastChoice.value.id)))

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
function adopt(s) {
  run.value = s
  life.value = s.life ? structuredClone(s.life) : null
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
    if (!subscriptions.length) {
      for (const event of ['parallel-life-film', 'parallel-life-reaction']) {
        subscriptions.push(sdk.on(event, (e) => {
          if (e.sessionId === run.value?.sessionId) refreshExtras()
        }))
      }
    }
  })
}
function draw() {
  if (!guest.value) return
  draftId ||= id()
  return work('正在打开签室', async () => {
    const s = await post('/draw', { sessionId: draftId, characterName: guest.value })
    draftId = ''
    enterRun(s)
  })
}
function selectGuest(name) {
  if (guest.value !== name) audio.play('paper')
  guest.value = name
  draftId = ''
}
function enterRun(s) {
  adopt(s)
  if (!s.life) {
    dealt.value = false
    landed.value = false
    selected.value = []
    allocation.value = emptyAllocation()
  }
  speed.value = 1
  fastForward.value = false
  closeFilm()
  collectionOpen.value = false
  switchScreen(s.ended ? 'end' : s.life ? 'watch' : 'draw')
}
function shake() {
  if (!busy.value && !collectionOpen.value && screen.value === 'draw') dealt.value = true
}
function chooseTalent(key) {
  if (!landed.value || busy.value || collectionOpen.value || screen.value !== 'draw') return
  if (selected.value.includes(key)) {
    selected.value = selected.value.filter(id => id !== key)
  } else if (selected.value.length < TALENT_PICK_COUNT) {
    selected.value = [...selected.value, key]
    audio.play(run.value.offered.find(t => t.id === key)?.rarity === 'legendary' ? 'gold' : 'wood')
  } else tell('先取下一项已选天赋')
}
function changeWeight(key, delta) {
  if (busy.value || collectionOpen.value || screen.value !== 'weights') return
  if (delta > pointsLeft.value || allocation.value[key] + delta < 0) return
  allocation.value = { ...allocation.value, [key]: allocation.value[key] + delta }
}
function randomWeights() {
  const result = emptyAllocation()
  const keys = Object.keys(STATS)
  for (let n = 0; n < OPENING_POINTS; n++) result[keys[Math.floor(Math.random() * keys.length)]]++
  allocation.value = result
}
function start() {
  if (selected.value.length !== TALENT_PICK_COUNT || pointsLeft.value !== 0) return
  work('正在开演', async () => {
    enterRun(await post('/start', {
      sessionId: run.value.sessionId,
      talentIds: selected.value,
      allocation: allocation.value
    }))
    audio.play('stamp')
  })
}
function milestone() {
  const stage = life.value?.pending
  if (!stage || busy.value) return
  work('正在翻页', async () => {
    const s = await post('/milestone', { sessionId: run.value.sessionId, stage })
    adopt(s)
    if (s.ended) {
      audio.play('stamp')
      switchScreen('end')
    } else audio.play(choices.value.some(c => c.hidden) ? 'gold_chime' : 'milestone')
  })
}
function nextYears() {
  if (screen.value !== 'watch' || busy.value || life.value.pending) return
  if (fastForward.value) {
    toCheckpoint(life.value, run.value.talents)
  } else {
    for (let i = 0; i < 3 && !life.value.pending && !life.value.result; i++) {
      stepYear(life.value, run.value.talents)
    }
  }
  audio.play(currentEvent.value?.mood === 'crisis' ? 'crisis_hit' : 'year_tick')
  if (life.value.pending) milestone()
}
// The clock only yields to a decision, an explicit pause, or a dialog the player opened.
watch([screen, speed, fastForward, () => life.value?.pending, busy, collectionOpen, spotlight], () => {
  clearInterval(playback)
  if (screen.value === 'watch' && speed.value && !life.value.pending && !busy.value && !collectionOpen.value && !spotlight.value) {
    playback = setInterval(nextYears, fastForward.value ? 330 : 580)
  }
})
function skipAhead() {
  fastForward.value = !fastForward.value
  speed.value = 1
  if (fastForward.value) nextYears()
}
async function choice(c) {
  await work('正在落笔', async () => {
    adopt(await post('/choice', { sessionId: run.value.sessionId, stage: life.value.pending, choiceId: c.id }))
    audio.play(c.hidden ? 'gold_chime' : 'stamp')
    speed.value = 1
  })
  if (life.value?.pending === 'final' && !run.value.ended) milestone()
}
async function resume(sessionId) {
  await work('正在续读', async () => {
    const s = await get('/state?sessionId=' + encodeURIComponent(sessionId))
    guest.value = s.characterName
    enterRun(s)
  })
  if (screen.value === 'watch' && life.value?.pending && !choices.value.length) milestone()
}
let refreshAgain = false, refreshing = false
async function refreshExtras() {
  if (!run.value) return
  if (refreshing) {
    refreshAgain = true
    return
  }
  const current = run.value
  refreshing = true
  try {
    const latest = await get('/state?sessionId=' + current.sessionId)
    if (!living || run.value !== current) return
    // The browser may already be years beyond the last saved checkpoint.
    run.value = { ...current, media: latest.media, reactions: latest.reactions }
  } catch {
    /* Pending frames are retried on the next poll or resume. */
  } finally {
    refreshing = false
    if (refreshAgain && living) {
      refreshAgain = false
      refreshExtras()
    }
  }
}
const backgroundPending = computed(() => waiting.value ||
  Object.values(run.value?.reactions || {}).some(reaction => reaction.voiceStatus === 'pending'))
watch(backgroundPending, active => {
  clearInterval(poll)
  if (active) poll = setInterval(refreshExtras, 3200)
})
async function retryFilm(key) {
  // The image queue has its own lifetime and must never hold the year clock.
  const current = run.value
  try {
    await post('/retry-film', { sessionId: current.sessionId, stage: key })
    if (run.value?.sessionId === current.sessionId) await refreshExtras()
  } catch (e) { tell(e.message || '重新冲洗失败') }
}
function preview(key) {
  const f = run.value?.media[key],
    url = f?.url || f?.portrait
  if (url) sdk.ui.previewPicture(url).catch((e) => tell(e.message))
}
function inspectFilm(key) {
  const frame = run.value?.media[key]
  if (!frame) return
  activeFilmKey.value = key
  if (frame.status === 'ready') {
    audio.play('shutter')
    showFilm(key)
  }
  else if (frame.status === 'fallback') retryFilm(key)
}
function filmClosed() {
  if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true })
  else document.querySelector('.film-strip [aria-pressed="true"]')?.focus({ preventScroll: true })
}
const filmState = { pending: '显影中', ready: '看剧照', fallback: '重洗' }
function returnLobby() {
  work('正在翻到扉页', async () => {
    await lobby()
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
async function archive() {
  await work('正在装裱长卷', async () => {
    const s = run.value
    if (s.albumUrl) return
    await fetchPictures()
    await nextTick()
    if (Object.entries(s.media).some(([key, frame]) => frame.status === 'ready' && !films.value[key]))
      throw new Error('剧照尚未读入，请稍后再装裱。')
    const node = chronicle.value.paper
    await Promise.all([...node.querySelectorAll('img')].map((img) => img.decode()))
    let ratio = Math.min(2.5, 1500 / node.offsetWidth), png
    do {
      png = await toPng(node, { pixelRatio: ratio, skipFonts: true, backgroundColor: '#faf5eb' })
      ratio *= 0.8
    } while (png.length > 4_900_000 && ratio >= 0.65)
    if (png.length > 4_900_000) throw new Error('长卷超过相册传输上限，请重试装裱')
    let data
    try {
      data = await post('/archive', { sessionId: s.sessionId, png })
    } catch (error) {
      data = await get('/state?sessionId=' + s.sessionId).catch(() => null)
      if (!data?.albumUrl) throw error
    }
    adopt(data)
    audio.play('stamp')
    tell('平行人生长卷已存入相册。')
  })
}
function escape(e) {
  if (e.key !== 'Escape') return
  if (spotlight.value) closeFilm()
  else if (collectionOpen.value) closeCollection()
}
function focusDialog(e) {
  const dialog = e.currentTarget
  if (e.key !== 'Tab') return
  const buttons = [...dialog.querySelectorAll('button:not(:disabled), input:not(:disabled)')]
  if (!buttons.length) return
  if (e.shiftKey && [dialog, buttons[0]].includes(document.activeElement)) {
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
  clearInterval(playback)
  clearInterval(poll)
  clearTimeout(noticeTimer)
  subscriptions.forEach(unsubscribe => unsubscribe?.())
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
        <button v-if="screen === 'end'" class="text-action replay-shortcut" :disabled="!!busy" @click="returnLobby">
          <ArchiveIcon name="ticket" />再开一局
        </button>
        <input v-model.number="volume" class="sound-level" type="range" min="0" max="1" step="0.05"
          aria-label="游戏音量" :title="'音量 ' + Math.round(volume * 100) + '%'" />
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
            <p>如果那年走了另一条路，你会过上怎样的一生？</p>
          </div>
        </section>
        <section class="guest-page">
          <div class="invite-heading">
            <div class="heading-line">
              <h2>邀邻舍入席</h2>
              <span class="small-seal" aria-hidden="true">同观</span>
            </div>
            <p class="lead">选一位同席，看平行世界里的另一种活法。</p>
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
            <ArchiveIcon name="ticket" />{{ busy || '进入签室' }}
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
          <p v-if="waiting && !run.albumUrl" class="processing">人物剧照仍在显影。现在保存，待显影的位置会收录场景画。</p>
          <template v-for="f in filmEntries" :key="f.key">
            <button v-if="f.status === 'fallback'" class="link" :disabled="!!busy" @click="retryFilm(f.key)">
              重新冲洗 · {{ f.label }}
            </button>
          </template>
          <button v-if="!run.albumUrl" class="primary" :disabled="!!busy" @click="archive">
            {{ busy || '保存当前长卷到相册' }}
          </button>
          <p v-else class="archive-saved" role="status"><ArchiveIcon name="check" />长卷已存入相册</p>
          <button class="secondary" :disabled="!!busy" @click="returnLobby">再过一种人生</button>
        </aside>
      </main>
      <main v-else-if="screen === 'draw' || screen === 'weights'" key="opening" class="worktable" :data-phase="screen">
        <section class="stage-column">
          <Transition name="page">
            <header v-if="screen === 'draw'" class="draw-heading">
              <h2>{{ !dealt ? '摇签' : '选择天赋' }}</h2>
            </header>
          </Transition>
          <ShrineStage :phase="screen" :dealt="dealt" :offered="run.offered" :selected="selected"
            :allocation="allocation" :locked="!!busy || collectionOpen" :audio="audio"
            @shake="shake" @landed="landed = true" @pick="chooseTalent" @weight="key => changeWeight(key, 1)" />
          <Transition name="page">
            <footer v-if="screen === 'draw'" class="draw-footer">
              <p v-if="dealt && !landed" class="draw-guidance" role="status">落签中…</p>
              <p v-else-if="landed && selected.length < TALENT_PICK_COUNT" class="draw-guidance">
                <span class="mouse-guidance">悬停读签，点击选择</span>
                <span class="touch-guidance">轻点读签，再点选择</span>
              </p>
              <div class="draw-actions">
                <button v-if="!dealt" class="draw-advance" :disabled="!!busy" @click="shake">
                  摇签 <ArchiveIcon name="forward" />
                </button>
                <template v-else-if="landed">
                  <span class="draw-count" role="status" aria-label="已选天赋">{{ selected.length }} / {{ TALENT_PICK_COUNT }}</span>
                  <button class="draw-advance" :disabled="selected.length !== TALENT_PICK_COUNT" @click="switchScreen('weights')">
                    去配点 <ArchiveIcon name="forward" />
                  </button>
                </template>
              </div>
            </footer>
          </Transition>
        </section>
        <Transition name="page">
          <section v-if="screen === 'weights'" class="paper-pane weight-pane" aria-labelledby="weights-title">
            <div class="heading-line"><h2 id="weights-title">分配 {{ OPENING_POINTS }} 点属性</h2></div>
            <div class="remaining">
              <span>剩余</span>
              <div class="weight-scale" aria-hidden="true">
                <i v-for="n in OPENING_POINTS" :key="n" :class="{ filled: n > pointsLeft }"></i>
              </div>
              <strong role="status">{{ pointsLeft }} <small>/ {{ OPENING_POINTS }}</small></strong>
            </div>
            <div class="weight-list">
              <div v-for="(label, key) in STATS" :key="key" :class="'attribute-' + key">
                <span class="stat-crest"><ArchiveIcon :name="key === 'chr' ? 'flower' : key" /></span>
                <b>{{ label }}</b>
                <div class="stepper">
                  <button :aria-label="'减少' + label" :disabled="!allocation[key] || !!busy" @click="changeWeight(key, -1)">−</button>
                  <output :aria-label="label">{{ allocation[key] }}</output>
                  <button :aria-label="'增加' + label" :disabled="!pointsLeft || !!busy" @click="changeWeight(key, 1)">＋</button>
                </div>
              </div>
            </div>
            <div class="row">
              <button class="secondary" :disabled="!!busy" @click="randomWeights">随缘分配</button>
              <button class="primary" :disabled="!!busy || pointsLeft !== 0" @click="start">{{ busy || '开始人生' }}</button>
            </div>
            <button class="link" :disabled="!!busy" @click="switchScreen('draw')"><ArchiveIcon name="back" />返回选签</button>
          </section>
        </Transition>
      </main>
      <main v-else key="watch" class="worktable watch-table" data-phase="film">
        <section class="stage-column">
          <div class="stage-caption"><span>胶片放映台</span><span>{{ run.characterName }} 同席</span></div>
          <div class="projector-screen">
            <ShrineStage phase="film" projector-only :speed="life.pending ? 0 : speed"
              :audio="audio" :frame-key="activeFilmKey" :film-src="films[activeFilmKey]"
              :film-status="run.media[activeFilmKey]?.status" @preview="inspectFilm(activeFilmKey)" />
            <Transition name="page">
              <button v-if="films[activeFilmKey]" :key="'photo-' + activeFilmKey" class="projected-still"
                :aria-label="'查看剧照 · ' + run.media[activeFilmKey].caption" @click="inspectFilm(activeFilmKey)">
                <img :src="films[activeFilmKey]" :alt="run.media[activeFilmKey].caption" />
              </button>
              <figure v-else-if="activeEntry?.proofStyle" :key="activeFilmKey" class="projected-still scene-location">
                <div class="scene-proof" :style="activeEntry.proofStyle"></div>
                <figcaption>{{ activeEntry.age }} 岁 · {{ activeEntry.label }}</figcaption>
              </figure>
            </Transition>
          </div>
          <nav v-if="filmEntries.length" class="film-strip" aria-label="人生选择剧照">
            <button v-for="f in filmEntries" :key="f.key" :class="f.status"
              :aria-pressed="activeFilmKey === f.key" @click="inspectFilm(f.key)">
              <img v-if="films[f.key] && f.status === 'ready'" :src="films[f.key]" alt="" />
              <i v-else-if="f.proofStyle" class="scene-thumb" :style="f.proofStyle" aria-hidden="true"></i>
              <span>{{ f.label }}<small>{{ f.age }} 岁 · {{ filmState[f.status] }}</small></span>
            </button>
          </nav>
          <div v-if="last?.watchPartyReaction" class="watcher">
            <PortraitMount :name="run.characterName" :src="speaker" variant="speaker" />
            <div><small>{{ run.characterName }} · 同席</small>
              <p :key="last.watchPartyReaction" class="reaction-line">“{{ last.watchPartyReaction }}”</p>
            </div>
          </div>
        </section>
        <section class="paper-pane">
          <div class="age">
            <h2><b>{{ life.age }}</b> 岁</h2>
            <span>{{ life.pending ? STAGES[life.pending] : activeDirection }}</span>
          </div>
          <p v-if="currentEvent" class="current-event" :key="currentEvent.age">{{ currentEvent.text }}</p>
          <aside v-if="choices.length && consequence && consequence.age !== life.age" class="choice-recall">
            <small>{{ consequence.age }} 岁 · {{ lastChoice.direction || lastChoice.label }}</small>
            <p>{{ consequence.text }}</p>
          </aside>
          <div v-if="choices.length" class="crossroad" :key="life.pending">
            <h3>{{ stageQuestion(life) || '你打算怎么做？' }}</h3>
            <button v-for="c in choices" :key="c.id" :class="{ 'hidden-choice': c.hidden }"
              :disabled="!!busy" @click="choice(c)">
              <span class="branch-action">{{ c.label }}<small v-if="c.risk">{{ c.risk }}</small></span>
              <span>{{ c.hidden ? '秘签 ↗' : '↗' }}</span>
            </button>
          </div>
          <div class="controls" :class="{ 'at-crossroad': choices.length }">
            <button v-if="life.pending && !choices.length" class="secondary" :disabled="!!busy" @click="milestone">{{ busy || '重试翻页' }}</button>
            <button v-if="!life.pending" class="secondary" :aria-pressed="!speed" @click="speed = speed ? 0 : 1">{{ speed ? '暂停细读' : '继续人生' }}</button>
            <button class="secondary" :aria-pressed="fastForward" @click="skipAhead">只看抉择</button>
          </div>
          <details class="vitals-fold"><summary>人生轨迹与属性</summary>
            <p class="route-line">{{ activeDirection }}</p><LifeVitals :life="life" />
          </details>
          <ol class="timeline" aria-label="往年纪事">
            <li v-for="l in visibleLogs.slice(1)" :key="l.age" :class="[{ high: l.highlight }, l.mood]">
              <b>{{ l.age }}</b><div><p>{{ l.text }}</p><YearMarks :row="l" /></div>
            </li>
          </ol>
        </section>
      </main>
    </Transition>
    <Transition name="page" @after-leave="filmClosed">
      <div v-if="spotFrame" class="mask film-mask" @click.self="closeFilm()">
        <section ref="spotDialog" class="archive-dialog spotlight" role="dialog" aria-modal="true"
          aria-labelledby="spot-title" tabindex="-1" @keydown="focusDialog">
          <div class="heading-line"><h2 id="spot-title">{{ spotEntry?.label }}</h2>
            <button class="close" aria-label="关闭剧照" @click="closeFilm()"><ArchiveIcon name="close" /></button>
          </div>
          <button class="spot-print" aria-label="全屏查看原图" @click="preview(spotlight)">
            <img :src="films[spotlight] || spotFrame.url" :alt="spotFrame.caption" />
          </button>
          <p class="spot-caption">{{ spotCaption }}</p>
          <div v-if="spotFrame.tags?.length" class="status-tags"><span v-for="tag in spotFrame.tags.slice(-4)" :key="tag">{{ tag }}</span></div>
          <YearMarks :row="spotFrame" />
          <blockquote v-if="spotReaction?.watchPartyReaction">{{ spotReaction?.watchPartyReaction }}<cite>—— {{ run.characterName }}</cite></blockquote>
        </section>
      </div>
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
