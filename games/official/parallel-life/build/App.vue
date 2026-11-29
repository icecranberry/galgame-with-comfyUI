<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { toPng } from 'html-to-image'
import { ACHIEVEMENTS, LIFE_STATS, LINES, OPENING_MAX, OPENING_POINTS, RANKS, STATS, TALENT_PICK_COUNT, TIERS,
  lifeSummary, named, pendingChoice, standardTalents, stepYear, talentBrief, talentEffects, toCheckpoint, trackLabel } from './engine.js'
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
const standardIds = new Set(standardTalents.map(t => t.id))
const achievementById = new Map(ACHIEVEMENTS.map(a => [a.id, a]))
const sdk = window.LinSheGameSDK,
  audio = createShrineAudio()
const screen = ref('lobby'),
  busy = ref(''),
  notice = ref(''),
  connected = ref(false),
  muted = ref(false)
const guests = ref([]),
  saves = ref([]),
  readable = ref([]),
  collection = ref([]),
  meta = ref(null),
  guest = ref(''),
  collectionOpen = ref(false),
  codex = ref(null),
  codexTab = ref('achievements')
const run = shallowRef(null), life = ref(null)
const dealt = ref(false), landed = ref(false), selected = ref([]), allocation = ref(emptyAllocation())
const openingTotal = computed(() => OPENING_POINTS + (run.value?.bonus || 0))
const pointsLeft = computed(() => openingTotal.value - Object.values(allocation.value).reduce((total, points) => total + points, 0))
// speed: 0 paused, 1 one year a beat, 3 brisk reading. Every year now carries an event, so a beat is long enough to read.
const speed = ref(1), hold = ref(false)
// The outcome of the player's last choice stays on screen until read; trophies queue for a banner one at a time.
const verdict = ref(null), trophies = ref([]), trophy = ref(null)
const volume = ref(0.8), chronicle = ref(null), galleryDialog = ref(null), galleryButton = ref(null)
let playback, poll, living = true, noticeTimer, holdTimer, verdictTimer, trophyTimer, draftId = ''
const subscriptions = []
// Lives settled under rules v3 stored a route key instead of an ending name.
const LEGACY_ROUTES = {
  business: '商界传奇', hermit: '小镇隐士', food: '深夜美食家', kitchen: '厨房毁灭者', masked: '社恐顶流',
  immortal: '都市轻修仙', echo: '跨次元重逢', heir: '豪门荒诞剧', stage: '世界巡演巨星', naturalist: '山河博物志',
  science: '观测者手记', engineering: '人间造物师', medicine: '灯下行医人', education: '三尺讲台', civic: '街坊议事录',
  cinema: '银幕拾光人', journalism: '街巷著书人', navigation: '渡口航行史', design: '纸上设计室', kinship: '亲友之间',
  traveler: '往来山海间'
}
const routeName = route => LEGACY_ROUTES[route] || route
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
const last = computed(() => Object.values(run.value?.reactions || {}).at(-1))
const speaker = computed(
  () => run.value?.expressions.find((e) => e.key === last.value?.emotion)?.url || run.value?.portrait
)
const pending = computed(() => life.value?.pending && run.value ? pendingChoice(life.value, run.value.talents) : null)
const music = computed(() => {
  if (screen.value === 'end' || (screen.value === 'watch' && life.value?.result)) return 'epilogue'
  if (screen.value !== 'watch') return 'shrine'
  const l = life.value
  if (l?.stats.spr <= 2 || l?.logs.at(-1)?.mood === 'crisis' || pending.value?.major) return 'crisis'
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
const invited = computed(() => guests.value.find((p) => p.name === guest.value))
const inheritedSlip = computed(() => run.value?.offered?.find(t => t.inherited))
// Slip readings speak about the invited character instead of a generic you.
const offered = computed(() => (run.value?.offered || []).map(t => ({ ...t, brief: named(talentBrief(t), run.value.characterName) })))
const pickedTalents = computed(() => selected.value.map(key => offered.value.find(t => t.id === key)).filter(Boolean))
const talentBoost = computed(() => {
  const boost = {}
  for (const t of pickedTalents.value) for (const [key, n] of Object.entries(t.statDelta || {})) if (n) boost[key] = (boost[key] || 0) + n
  return boost
})
// Everything written since the clock last moved to a new year starts at this log index.
const yearStart = computed(() => {
  const logs = life.value?.logs || []
  let start = logs.length - 1
  while (start > 0 && logs[start - 1].age === logs.at(-1).age && logs[start - 1].kind !== 'death') start--
  return Math.max(0, start)
})
const currentYear = computed(() => (life.value?.logs || []).slice(yearStart.value)
  .filter(entry => !(pending.value && entry.kind === 'choice')))
// Older years, newest on top; consecutive quiet years fold into one line so eventful years stay visible.
const history = computed(() => {
  const list = []
  for (const [index, entry] of (life.value?.logs || []).slice(0, yearStart.value).entries()) {
    const prev = list.at(-1)
    if (entry.kind === 'quiet' && prev?.kind === 'quiet' && entry.age === prev.to + 1) {
      prev.to = entry.age
      prev.count += 1
      prev.text = entry.text
      continue
    }
    list.push({ ...entry, key: index, to: entry.age, count: 1 })
  }
  return list.reverse()
})
const summary = computed(() => (run.value?.life?.result ? lifeSummary(run.value.life) : []))
const earned = computed(() => (run.value?.earned?.achievements || []).map(id => achievementById.get(id)).filter(Boolean))
const newLines = computed(() => (run.value?.earned?.lines || []).map(id => LINES[id]?.name).filter(Boolean))
const inheritable = computed(() => (run.value?.talents || []).filter(t => standardIds.has(t.id)))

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
const pct = n => Math.round(n * 100) + '%'
function odds(option) {
  if (option.kind === 'check') return LIFE_STATS[option.stat] + '检定 ' + pct(option.probability)
  if (option.kind === 'chance') return '碰运气 ' + pct(option.probability)
  return '稳妥'
}
// How much of the rate the talents bought: check bonuses are attribute points at 7% each, luck adds a flat 10%.
const boostText = option => !option.bonus ? '' : '天赋 +' + (option.kind === 'chance' ? 10 : option.bonus * 7) + '%'
const signed = n => (n > 0 ? '+' : '') + n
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
  readable.value = data.readable || []
  collection.value = data.collection
  meta.value = data.meta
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
  hold.value = false
  verdict.value = null
  clearTimeout(verdictTimer)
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
  const next = allocation.value[key] + delta
  if (delta > pointsLeft.value || next < 0 || next > OPENING_MAX) return
  allocation.value = { ...allocation.value, [key]: next }
}
function randomWeights() {
  const result = emptyAllocation()
  const keys = Object.keys(STATS)
  for (let n = 0; n < openingTotal.value; n++) {
    const open = keys.filter(key => result[key] < OPENING_MAX)
    result[open[Math.floor(Math.random() * open.length)]]++
  }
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
function pauseFor(ms) {
  hold.value = true
  clearTimeout(holdTimer)
  holdTimer = setTimeout(() => { hold.value = false }, ms)
}
function arrive() {
  if (life.value.result) return finish()
  if (life.value.pending) {
    audio.play(pending.value?.major ? 'gold_chime' : 'milestone')
    return
  }
  const year = currentYear.value
  const mood = year.at(-1)?.mood
  audio.play(mood === 'crisis' ? 'crisis_hit' : mood === 'legend' ? 'gold_chime' : 'year_tick')
  // Legendary turns and new identities deserve a beat longer on screen.
  if (year.some(entry => entry.mood === 'legend' || entry.notes?.length)) pauseFor(speed.value === 3 ? 900 : 1500)
}
function nextYear() {
  if (screen.value !== 'watch' || busy.value || verdict.value || !life.value || life.value.pending || life.value.result) return
  const from = life.value.logs.length
  stepYear(life.value, run.value.talents)
  announce(from)
  arrive()
}
function skipAhead() {
  if (busy.value || verdict.value || !life.value || life.value.pending || life.value.result) return
  const from = life.value.logs.length
  toCheckpoint(life.value, run.value.talents)
  announce(from)
  arrive()
}
// Only achievements this profile has never owned earn a banner; repeats still show as a mark in the year.
function announce(from) {
  const known = new Set(run.value?.known || [])
  const fresh = (life.value?.logs || []).slice(from).flatMap(entry => entry.achievements || [])
    .filter(id => !known.has(id) && !trophies.value.includes(id) && trophy.value?.id !== id)
  if (!fresh.length) return
  trophies.value = [...trophies.value, ...fresh]
  if (!trophy.value) nextTrophy()
}
function nextTrophy() {
  clearTimeout(trophyTimer)
  const [id, ...rest] = trophies.value
  trophies.value = rest
  trophy.value = id ? achievementById.get(id) || null : null
  if (!trophy.value) return
  audio.play('gold_chime')
  trophyTimer = setTimeout(nextTrophy, 2800)
}
// The clock only yields to a decision, a result being read, an explicit pause, a held beat, or a dialog.
watch([screen, speed, () => life.value?.pending, () => life.value?.result, busy, hold, verdict, collectionOpen, spotlight], () => {
  clearInterval(playback)
  if (screen.value === 'watch' && speed.value && life.value && !life.value.pending && !life.value.result &&
    !busy.value && !hold.value && !verdict.value && !collectionOpen.value && !spotlight.value) {
    playback = setInterval(nextYear, speed.value === 3 ? 420 : 1150)
  }
})
async function choose(option) {
  const key = pending.value?.key
  if (!key) return
  const from = life.value.logs.length
  await work('正在落笔', async () => {
    adopt(await post('/choose', { sessionId: run.value.sessionId, key, choiceId: option.id }))
    const picked = life.value.choices[key]
    audio.play(!picked?.risky ? 'stamp' : picked.success ? 'gold' : 'crisis_hit')
    showVerdict(picked)
    announce(from)
  })
}
// The result card waits for the player; while the clock runs it also turns the page by itself after a long read.
function showVerdict(picked) {
  if (!picked) return
  verdict.value = { ...picked, ms: speed.value === 3 ? 4500 : 7000 }
  clearTimeout(verdictTimer)
  if (speed.value) verdictTimer = setTimeout(continueLife, verdict.value.ms)
}
function continueLife() {
  clearTimeout(verdictTimer)
  if (!verdict.value) return
  verdict.value = null
  if (life.value?.result && !run.value.ended) finish()
}
function finish() {
  return work('正在收卷', async () => {
    const s = await post('/finish', { sessionId: run.value.sessionId })
    adopt(s)
    audio.play('stamp')
    await new Promise(resolve => setTimeout(resolve, 1200))
    if (living && run.value === s) switchScreen('end')
  })
}
async function resume(sessionId) {
  await work('正在续读', async () => {
    const s = await get('/state?sessionId=' + encodeURIComponent(sessionId))
    guest.value = s.characterName
    enterRun(s)
  })
  if (screen.value === 'watch' && life.value?.result && !run.value.ended) finish()
}
async function inherit(talentId) {
  await work('正在封签', async () => {
    adopt(await post('/inherit', { sessionId: run.value.sessionId, talentId }))
    audio.play(talentId ? 'gold' : 'paper')
  })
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
    const [book] = await Promise.all([get('/codex'), lobby()])
    codex.value = book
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
function selectTab(tab) {
  if (codexTab.value === tab) return
  audio.play('paper')
  codexTab.value = tab
}
const codexTabs = [
  { value: 'achievements', label: '成就' }, { value: 'endings', label: '结局' },
  { value: 'roads', label: '轨道' }, { value: 'lives', label: '往世' }
]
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
  clearTimeout(holdTimer)
  clearTimeout(verdictTimer)
  clearTimeout(trophyTimer)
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
          <ArchiveIcon name="book" />命运图鉴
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
            <p>这垃圾人生一秒也不想待了？换一种活法，重开。</p>
          </div>
        </section>
        <section class="guest-page">
          <div class="invite-heading">
            <div class="heading-line">
              <h2>邀邻舍入席</h2>
              <span class="small-seal" aria-hidden="true">同观</span>
            </div>
            <p class="lead">选一位同席，看 TA 在平行世界里怎么活。</p>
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
          <div v-if="meta?.lives" class="meta-line" role="status">
            <span>第 <b>{{ meta.lives + 1 }}</b> 世</span>
            <span>成就 <b>{{ meta.achievements }}</b>/{{ meta.achievementTotal }}</span>
            <span>见闻 <b>{{ meta.seen }}</b>/{{ meta.eventTotal }}</span>
            <span v-if="meta.opening">初始属性 <b>+{{ meta.opening }}</b></span>
            <span v-if="meta.inherit" class="inherit-mark">继承 · {{ meta.inherit.name }}</span>
          </div>
          <button v-if="connected" class="primary" :disabled="!guest || !!busy" @click="draw">
            <ArchiveIcon name="ticket" />{{ busy || '立即重开' }}
            <ArchiveIcon class="action-arrow" name="forward" /></button
          ><button v-else class="primary" :disabled="!!busy" @click="boot">{{ busy || '重新连接' }}</button>
          <button
            v-if="saves.length"
            class="resume"
            :disabled="!!busy"
            @click="resume(saves[0].sessionId)"
          >
            接着看 · {{ saves[0].title }} ↗
          </button>
        </section>
      </main>
      <main v-else-if="screen === 'end'" key="end" class="ending">
        <Chronicle ref="chronicle" :run="run" :films="films" @preview="preview" />
        <aside class="end-actions">
          <img class="receipt-spool" :src="spoolArt" alt="" />
          <span class="small-seal">完映</span>
          <h2>{{ run.life.result.endingName }}</h2>
          <p>{{ run.life.result.rank }} · {{ RANKS[run.life.result.rank] }}</p>
          <dl class="life-summary">
            <div v-for="row in summary" :key="row.key" :class="'grade-' + row.level">
              <dt>{{ row.label }} <b>{{ row.value }}</b></dt>
              <dd><strong>{{ row.grade }}</strong>{{ row.text }}</dd>
            </div>
          </dl>
          <section v-if="earned.length || newLines.length" class="unlocks" aria-label="本局解锁">
            <h3>本局解锁</h3>
            <ul>
              <li v-for="item in earned" :key="item.id" :class="'tier-' + item.tier">
                <b>{{ TIERS[item.tier]?.name }}</b><span>{{ item.name }}<small>{{ item.desc }}</small></span>
              </li>
              <li v-for="name in newLines" :key="'line-' + name" class="tier-3">
                <b>隐藏线</b><span>{{ name }}<small>已收入图鉴</small></span>
              </li>
            </ul>
          </section>
          <section v-if="inheritable.length" class="inherit-pick" aria-labelledby="inherit-title">
            <h3 id="inherit-title">带一张签去下一世</h3>
            <div class="inherit-list" role="group" aria-labelledby="inherit-title">
              <button v-for="t in inheritable" :key="t.id" :class="['inherit-slip', t.rarity]"
                :aria-pressed="run.inherited === t.id" :disabled="!!busy" @click="inherit(t.id)">
                {{ t.name }}
              </button>
              <button class="inherit-slip none" :aria-pressed="run.inherited === null" :disabled="!!busy" @click="inherit(null)">
                不带
              </button>
            </div>
          </section>
          <p v-if="waiting && !run.albumUrl" class="processing">人物剧照仍在显影。现在保存，待显影的位置会收录场景画。</p>
          <template v-for="f in filmEntries" :key="f.key">
            <button v-if="f.status === 'fallback'" class="link" :disabled="!!busy" @click="retryFilm(f.key)">
              重新冲洗 · {{ f.label }}
            </button>
          </template>
          <button v-if="!run.albumUrl" class="secondary" :disabled="!!busy" @click="archive">
            {{ busy || '保存长卷到相册' }}
          </button>
          <p v-else class="archive-saved" role="status"><ArchiveIcon name="check" />长卷已存入相册</p>
          <button class="primary" :disabled="!!busy" @click="returnLobby">再来一世</button>
        </aside>
      </main>
      <main v-else-if="screen === 'draw' || screen === 'weights'" key="opening" class="worktable" :data-phase="screen">
        <section class="stage-column">
          <Transition name="page">
            <header v-if="screen === 'draw'" class="draw-heading">
              <h2>{{ !dealt ? '摇签' : '十连抽，选三张' }}</h2>
            </header>
          </Transition>
          <ShrineStage :phase="screen" :dealt="dealt" :offered="offered" :selected="selected"
            :allocation="allocation" :locked="!!busy || collectionOpen" :audio="audio"
            @shake="shake" @landed="landed = true" @pick="chooseTalent" @weight="key => changeWeight(key, 1)" />
          <Transition name="page">
            <footer v-if="screen === 'draw'" class="draw-footer">
              <p v-if="dealt && !landed" class="draw-guidance" role="status">落签中…</p>
              <p v-else-if="landed && selected.length < TALENT_PICK_COUNT" class="draw-guidance">
                <span v-if="inheritedSlip" class="inherit-mark">上一世留下的「{{ inheritedSlip.name }}」在签里</span>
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
            <div class="heading-line"><h2 id="weights-title">分配 {{ openingTotal }} 点属性</h2>
              <span v-if="run.bonus" class="small-seal" :title="'成就加成 +' + run.bonus">+{{ run.bonus }}</span>
            </div>
            <div class="remaining">
              <span>剩余</span>
              <div class="weight-scale" aria-hidden="true">
                <i v-for="n in openingTotal" :key="n" :class="{ filled: n > pointsLeft }"></i>
              </div>
              <strong role="status">{{ pointsLeft }} <small>/ {{ openingTotal }}</small></strong>
            </div>
            <div class="weight-list">
              <div v-for="(label, key) in STATS" :key="key" :class="'attribute-' + key">
                <span class="stat-crest"><ArchiveIcon :name="key === 'chr' ? 'flower' : key" /></span>
                <b>{{ label }}<small v-if="talentBoost[key]" class="talent-boost" :class="{ loss: talentBoost[key] < 0 }"
                  :title="'天赋带来的出生加成'">{{ signed(talentBoost[key]) }}</small></b>
                <div class="stepper">
                  <button :aria-label="'减少' + label" :disabled="!allocation[key] || !!busy" @click="changeWeight(key, -1)">−</button>
                  <output :aria-label="label">{{ allocation[key] }}</output>
                  <button :aria-label="'增加' + label" :disabled="!pointsLeft || allocation[key] >= OPENING_MAX || !!busy"
                    @click="changeWeight(key, 1)">＋</button>
                </div>
              </div>
            </div>
            <ul class="picked-talents" aria-label="本局天赋">
              <li v-for="t in pickedTalents" :key="t.id" :class="t.rarity">
                <strong>{{ t.name }}</strong>
                <small v-for="line in talentEffects(t)" :key="line">{{ line }}</small>
              </li>
            </ul>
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
            <ShrineStage phase="film" projector-only :speed="life.pending || life.result ? 0 : speed"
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
          <nav v-if="filmEntries.length" class="film-strip" aria-label="人生重大抉择剧照">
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
            <h2><b>{{ Math.max(0, life.age) }}</b> 岁</h2>
            <span>{{ trackLabel(life) }}</span>
          </div>
          <LifeVitals :life="life" :talents="run.talents" />
          <Transition name="page" mode="out-in">
            <section v-if="verdict" :key="'verdict-' + verdict.age + verdict.eventId" class="verdict-card"
              :class="!verdict.risky ? 'safe' : verdict.success ? 'win' : 'fail'" role="status" aria-live="polite">
              <header>
                <span class="verdict-seal">{{ !verdict.risky ? '已定' : verdict.success ? '成功' : '翻车' }}</span>
                <small v-if="verdict.risky">{{ verdict.stat ? LIFE_STATS[verdict.stat] + '检定' : '碰运气' }} {{ pct(verdict.probability) }}</small>
              </header>
              <p class="verdict-pick">{{ run.characterName }}选了「{{ verdict.label }}」</p>
              <p class="verdict-text">{{ verdict.text }}</p>
              <div class="verdict-gains">
                <span v-for="note in verdict.notes || []" :key="'!' + note" class="note">{{ note }}</span>
                <span v-for="[key, n] in Object.entries(verdict.deltas || {}).filter(([, n]) => n)" :key="key"
                  :class="n > 0 ? 'gain' : 'loss'">{{ LIFE_STATS[key] }} {{ signed(n) }}</span>
                <span v-for="tag in verdict.gained || []" :key="'+' + tag" class="tag">获得 · {{ tag }}</span>
                <span v-for="tag in verdict.lost || []" :key="'-' + tag" class="tag">告别 · {{ tag }}</span>
              </div>
              <footer><button class="primary" :disabled="!!busy" @click="continueLife">{{ life.result ? '看结局' : '继续人生' }}</button></footer>
              <i v-if="speed" class="verdict-timer" :style="{ animationDuration: verdict.ms + 'ms' }" aria-hidden="true"></i>
            </section>
            <div v-else :key="life.logs.length + (pending ? ':' + pending.key : '')" class="year-now">
              <p v-for="(entry, n) in currentYear" :key="n" class="current-event" :class="[entry.kind, entry.mood]">
                <small v-if="entry.kind === 'outcome'" class="pick-line" :class="{ auto: entry.auto }">
                  {{ entry.auto ? run.characterName + '自己选了' : '选了' }}「{{ entry.label }}」</small>
                <span v-if="entry.kind === 'outcome' && entry.risky" class="verdict-stamp" :class="{ fail: !entry.success }">
                  {{ entry.success ? '成功' : '翻车' }}<small>{{ pct(entry.probability) }}</small>
                </span>
                <span v-else-if="entry.kind === 'talent'" class="verdict-stamp talent">天赋</span>
                {{ entry.text }}
                <YearMarks :row="entry" />
              </p>
            </div>
          </Transition>
          <Transition name="page">
            <div v-if="pending && !verdict" class="crossroad dilemma" :class="{ major: pending.major }" :key="pending.key">
              <h3>{{ pending.text }}</h3>
              <button v-for="option in pending.options" :key="option.id" :class="['option', option.kind]"
                :disabled="!!busy" @click="choose(option)">
                <span class="branch-action">{{ option.label }}</span>
                <small class="odds">{{ odds(option) }}<template v-if="option.bonus"><br />{{ boostText(option) }}</template></small>
              </button>
            </div>
          </Transition>
          <div v-if="!verdict" class="controls" :class="{ 'at-crossroad': pending }">
            <template v-if="!pending && !life.result">
              <button class="secondary" :aria-pressed="!speed" @click="speed = speed ? 0 : 1">{{ speed ? '暂停' : '继续' }}</button>
              <button class="secondary" :aria-pressed="speed === 3" @click="speed = speed === 3 ? 1 : 3">倍速</button>
              <button class="secondary" :disabled="!!busy" @click="skipAhead">跳到下个抉择</button>
            </template>
            <button v-else-if="life.result && !run.ended" class="secondary" :disabled="!!busy" @click="finish">{{ busy || '收卷' }}</button>
          </div>

          <ol class="timeline" aria-label="往年纪事">
            <li v-for="row in history" :key="row.key" :class="[{ high: row.mood === 'legend' || row.notes?.length }, row.mood, row.kind]">
              <b>{{ row.count > 1 ? row.age + '–' + row.to : Math.max(0, row.age) }}</b>
              <div><p>{{ row.count > 1 ? '平淡 ' + row.count + ' 年 · ' : '' }}{{ row.kind === 'outcome' ? '→「' + row.label + '」' + (row.risky ? (row.success ? '成功：' : '翻车：') : '') : '' }}{{ row.text }}</p><YearMarks :row="row" /></div>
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
          <p v-if="spotFrame.text" class="spot-outcome">{{ spotFrame.text }}</p>
          <YearMarks :row="spotFrame" />
          <blockquote v-if="spotReaction?.watchPartyReaction">{{ spotReaction?.watchPartyReaction }}<cite>—— {{ run.characterName }}</cite></blockquote>
        </section>
      </div>
    </Transition>
    <Transition name="page"
      ><div v-if="collectionOpen && codex" class="mask" @click.self="closeCollection">
        <section
          ref="galleryDialog"
          class="archive-dialog codex"
          role="dialog"
          aria-modal="true"
          aria-label="命运图鉴"
          tabindex="-1"
          @keydown="focusDialog"
        >
          <div class="heading-line">
            <ArchiveIcon name="book" />
            <h2>命运图鉴</h2>
            <button class="close" aria-label="关闭图鉴" @click="closeCollection">
              <ArchiveIcon name="close" />
            </button>
          </div>
          <div class="archive-record">
            <img :src="spoolArt" alt="" />
            <p>
              已活 <strong>{{ codex.lives }}</strong> 世<span>成就点 {{ codex.points }}</span>
            </p>
          </div>
          <div class="codex-tabs" role="tablist" aria-label="图鉴分类">
            <button v-for="tab in codexTabs" :key="tab.value" role="tab" :aria-selected="codexTab === tab.value"
              @click="selectTab(tab.value)">{{ tab.label }}</button>
          </div>
          <Transition name="page" mode="out-in">
            <ol v-if="codexTab === 'achievements'" key="achievements" class="book-list codex-list">
              <li class="codex-count"><span>已解锁 <b>{{ codex.achievements }}</b> / {{ codex.achievementTotal }}</span>
                <span>见闻 <b>{{ codex.seen }}</b> / {{ codex.eventTotal }}</span></li>
              <li v-for="item in codex.list" :key="item.id" :class="['tier-' + item.tier, { locked: !item.unlocked }]">
                <b class="file-rank">{{ TIERS[item.tier]?.name }}</b>
                <div><strong>{{ item.name }}</strong><small>{{ item.desc }}<template v-if="item.by"> · {{ item.by }}</template></small></div>
              </li>
            </ol>
            <ol v-else-if="codexTab === 'endings'" key="endings" class="book-list codex-list">
              <li v-for="item in codex.endings" :key="item.id" :class="{ locked: !item.count }">
                <b class="file-rank">{{ item.count || '—' }}</b>
                <div><strong>{{ item.count ? item.name : '???' }}</strong><small>{{ item.count ? '达成 ' + item.count + ' 次' : '尚未见过' }}</small></div>
              </li>
            </ol>
            <ol v-else-if="codexTab === 'roads'" key="roads" class="book-list codex-list">
              <li v-for="road in [...codex.tracks, ...codex.lines]" :key="road.id" :class="{ locked: !road.best }">
                <b class="file-rank">{{ road.best }}/{{ road.ranks.length }}</b>
                <div><strong>{{ road.name }}</strong>
                  <small class="rank-chain"><span v-for="(rank, n) in road.ranks" :key="n" :class="{ reached: n < road.best }">{{ rank }}</span></small>
                </div>
              </li>
            </ol>
            <ol v-else key="lives" class="book-list codex-list">
              <li v-if="!collection.length" class="codex-count"><span>第一卷还没落签。</span></li>
              <li v-for="entry in collection" :key="entry.sessionId">
                <b class="file-rank">{{ entry.rank }}</b>
                <div>
                  <strong>{{ entry.verdict }}</strong
                  ><small>{{ entry.characterName }} · {{ routeName(entry.route) }} · {{ entry.age }} 岁 · {{ entry.score }} 分</small>
                </div>
                <button
                  v-if="readable.includes(entry.sessionId)"
                  class="link"
                  :aria-label="'翻阅《' + entry.verdict + '》'"
                  :disabled="!!busy"
                  @click="resume(entry.sessionId)"
                >
                  翻阅
                </button>
              </li>
            </ol>
          </Transition>
        </section>
      </div></Transition
    >
    <Transition name="trophy" mode="out-in">
      <div v-if="trophy" :key="trophy.id" class="trophy-banner" :class="'tier-' + trophy.tier" role="status" aria-live="polite">
        <i class="trophy-medal" aria-hidden="true">{{ TIERS[trophy.tier]?.name }}</i>
        <span><small>成就达成</small><strong>{{ trophy.name }}</strong><span>{{ trophy.desc }}</span></span>
      </div>
    </Transition>
    <Transition name="page"
      ><div v-if="notice" class="notice" role="status">{{ notice }}</div></Transition
    >
  </div>
</template>
