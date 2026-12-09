<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { toPng } from 'html-to-image'
import manifest from '../game.json' with { type: 'json' }
import { ACHIEVEMENTS, LIFE_STATS, LINES, OPENING_POINTS, RANKS, STATS, TALENT_PICK_COUNT, TIERS,
  bonusesForPoints, drawTalents, lifeSummary, named, pendingChoice, stepYear, talentBrief, talentEffects, trackLabel } from './engine.js'
import { createShrineAudio } from './shrineAudio.js'
import { currentFilmEvent, FILM_RETRIES } from './film.js'
import { useFilmReel } from './useFilmReel.js'
import ShrineStage from './ShrineStage.vue'
import LifeVitals from './LifeVitals.vue'
import YearMarks from './YearMarks.vue'
import Chronicle from './Chronicle.vue'
import PortraitMount from './PortraitMount.vue'
import ArchiveIcon from './ArchiveIcon.vue'

const spoolArt = './assets/ui/archive-spool.webp'
const emptyAllocation = () => Object.fromEntries(Object.keys(STATS).map(key => [key, 0]))
const achievementById = new Map(ACHIEVEMENTS.map(a => [a.id, a]))
const sdk = window.LinSheGameSDK,
  audio = createShrineAudio()
audio.setVolume(0.8)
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
const shrineReady = ref(false)
const enteringLife = ref(false), watchReady = ref(false)
const loadingLabel = computed(() => enteringLife.value || (screen.value === 'watch' && !watchReady.value)
  ? '人生准备中…'
  : screen.value === 'draw' && !shrineReady.value ? '签室准备中…' : '')
const dealt = ref(false), landed = ref(false), selected = ref([]), allocation = ref(emptyAllocation())
const arranging = ref(false)
const openingTotal = computed(() => OPENING_POINTS + (run.value?.bonus || 0))
const pointsLeft = computed(() => openingTotal.value - Object.values(allocation.value).reduce((total, points) => total + points, 0))
// speed: 0 paused, 1 one year a beat, 3 brisk reading. Every year now carries an event, so a beat is long enough to read.
const speed = ref(1), hold = ref(false)
const normalYearMs = 2000
const yearInterval = () => speed.value === 3 ? 420 : normalYearMs
const trophies = [], trophy = ref(null)
const announcedAchievements = new Set()
const chronicle = ref(null), galleryDialog = ref(null)
const guestPortraitDialog = ref(null), guestPortraitOpen = ref(false)
let galleryTrigger, guestPortraitTrigger
let playback, poll, living = true, noticeTimer, holdTimer, trophyTimer, openingSave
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
const { activeFilmKey, filmEntries, films, waiting, show: showFilm, close: closeFilm, fetchPictures, refreshPicture } = useFilmReel(
  run, (path) => get(path), () => screen.value === 'watch' && watchReady.value && !collectionOpen.value)
const activeEntry = computed(() => filmEntries.value.find(f => f.key === activeFilmKey.value && f.status === 'ready' && films.value[f.key]))
let filmTrigger, pictureTrigger
function focusInGame(element, allowed = document.hasFocus() || navigator.userActivation?.isActive) {
  if (element?.isConnected && allowed) {
    element.focus({ preventScroll: true })
  }
}
const pending = computed(() => life.value?.pending && run.value ? pendingChoice(life.value, run.value.talents) : null)
const playbackLocked = computed(() => !watchReady.value || !!busy.value || collectionOpen.value ||
  !!activeFilmKey.value || !!life.value?.pending || !!life.value?.result)
const isAdvancing = computed(() => screen.value === 'watch' && !!life.value &&
  !!speed.value && !playbackLocked.value && !hold.value)
const reelSpeed = computed(() => isAdvancing.value ? normalYearMs / yearInterval() : 0)
const historyPane = ref(null), choiceAboveHistory = ref(false)
watch([historyPane, () => pending.value?.key], ([pane, key], _, onCleanup) => {
  choiceAboveHistory.value = false
  const choice = key && pane?.querySelector('.timeline-choice')
  if (!choice) return
  const observer = new IntersectionObserver(([entry]) => {
    choiceAboveHistory.value = !entry.isIntersecting && !!entry.rootBounds &&
      entry.boundingClientRect.bottom <= entry.rootBounds.top
  }, { root: pane })
  observer.observe(choice)
  onCleanup(() => observer.disconnect())
}, { flush: 'post' })
function returnToChoice() {
  const pane = historyPane.value
  const choice = pane?.querySelector('.timeline-choice')
  if (!choice) return
  const top = pane.scrollTop + choice.getBoundingClientRect().top - pane.getBoundingClientRect().top - pane.clientTop
  const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  choice.querySelector('h3')?.focus({ preventScroll: true })
  pane.scrollTo({ top, behavior })
}
const music = computed(() => {
  if (screen.value === 'end' || (screen.value === 'watch' && life.value?.result)) return 'epilogue'
  if (screen.value !== 'watch') return 'shrine'
  const l = life.value
  if (l?.stats.spr <= 2 || l?.logs.at(-1)?.mood === 'crisis' || pending.value?.major) return 'crisis'
  return 'journey'
})
watch([music, collectionOpen, activeFilmKey], () => audio.setMusic(music.value, { ducked: !!(collectionOpen.value || activeFilmKey.value) }), { immediate: true })
const invited = computed(() => guests.value.find((p) => p.name === guest.value))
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
function isQuietWithoutChanges(entry) {
  return entry?.kind === 'quiet' && !entry.notes?.length && !entry.achievements?.length &&
    !entry.gained?.length && !entry.lost?.length && !Object.values(entry.deltas || {}).some(Boolean)
}
const history = computed(() => {
  const logs = life.value?.logs || []
  const list = []
  for (const [index, entry] of logs.entries()) {
    const prev = list.at(-1)
    if (entry.kind === 'outcome' && prev?.kind === 'choice' && entry.id &&
      entry.id === prev.id && entry.age === prev.age) {
      // Keep the question's row in place while its result replaces the options.
      list[list.length - 1] = { ...entry, key: prev.key, to: entry.age, count: 1, prompt: prev }
      continue
    }
    if (isQuietWithoutChanges(entry) && isQuietWithoutChanges(prev) && entry.age === prev.to + 1) {
      prev.to = entry.age
      prev.count += 1
      prev.text = entry.text
      continue
    }
    list.push({ ...entry, key: index, to: entry.age, count: 1 })
  }
  if (pending.value) {
    const { id, age, text, mood, major } = pending.value
    const last = list.at(-1)
    if (last?.kind === 'choice' && last.id === id && last.age === age) {
      last.options = pending.value.options
    } else {
      list.push({ id, age, text, mood, major, kind: 'choice', key: logs.length, to: age, count: 1, options: pending.value.options })
    }
  }
  return list.reverse()
})
const summary = computed(() => (run.value?.life?.result ? lifeSummary(run.value.life) : []))
const earned = computed(() => (run.value?.earned?.achievements || []).map(id => achievementById.get(id)).filter(Boolean))
const newLines = computed(() => (run.value?.earned?.lines || []).map(id => LINES[id]?.name).filter(Boolean))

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
  const previous = run.value
  run.value = s?.sessionId === previous?.sessionId && s?.revision < previous?.revision
    ? { ...s, media: previous.media, revision: previous.revision, imageServiceAvailable: previous.imageServiceAvailable }
    : s
  life.value = s?.life ? structuredClone(s.life) : null
}
function adoptFilms(latest) {
  const current = run.value
  if (!living || current?.sessionId !== latest.sessionId || latest.revision < current.revision) return
  const { revision, media, imageServiceAvailable } = latest
  if (revision === current.revision && imageServiceAvailable === current.imageServiceAvailable) return
  run.value = { ...current, revision, media, imageServiceAvailable }
}
function switchScreen(next) {
  if (next !== 'watch') closeFilm()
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
      subscriptions.push(sdk.on('parallel-life-film', (e) => {
        if (e.sessionId === run.value?.sessionId) refreshFilm()
      }), sdk.on('picture-updated', ({ base, url }) => refreshPicture(base, url)), sdk.on('picture-closed', () => {
        focusInGame(pictureTrigger)
        pictureTrigger = null
      }))
    }
  })
}
function draw() {
  if (!guest.value || busy.value) return
  enterRun(null)
}
function selectGuest(name) {
  if (guest.value !== name) audio.play('paper')
  guest.value = name
}
async function openGuestPortrait(event) {
  if (!invited.value?.standing || guestPortraitOpen.value || guestPortraitDialog.value?.open) return
  guestPortraitTrigger = event.currentTarget
  guestPortraitOpen.value = true
  await nextTick()
  guestPortraitDialog.value?.showModal()
  focusInGame(guestPortraitDialog.value?.querySelector('.guest-portrait-close'))
}
function guestPortraitClosed() {
  const restoreFocus = document.hasFocus()
  guestPortraitDialog.value?.close()
  focusInGame(guestPortraitTrigger, restoreFocus)
  guestPortraitTrigger = null
}
function enterRun(s) {
  openingSave = null
  if (screen.value !== 'watch' || run.value?.sessionId !== s?.sessionId) watchReady.value = false
  adopt(s)
  if (!s?.life) {
    shrineReady.value = false
    dealt.value = false
    landed.value = false
    arranging.value = false
    selected.value = []
    allocation.value = emptyAllocation()
  }
  speed.value = 1
  hold.value = false
  clearTimeout(holdTimer)
  closeFilm()
  galleryTrigger = null
  collectionOpen.value = false
  switchScreen(s?.ended ? 'end' : s?.life ? 'watch' : 'draw')
}
function shake() {
  if (!shrineReady.value || dealt.value || busy.value || collectionOpen.value || screen.value !== 'draw') return
  if (!run.value) {
    const opening = { sessionId: id(), characterName: guest.value, drawPoints: meta.value.points }
    const bonus = bonusesForPoints(opening.drawPoints)
    run.value = {
      ...opening, bonus: bonus.opening, offered: drawTalents(opening.sessionId, bonus.legendary),
      media: {}
    }
    // The host saves the same hand. Reading and choosing slips need no round trip.
    const persist = () => post('/draw', opening)
    openingSave = {
      persist,
      saved: persist().then(() => true, () => {
        if (living && run.value?.sessionId === opening.sessionId) tell('签面暂未存档，开始人生时将重试。')
        return false
      })
    }
  }
  dealt.value = true
  audio.play('shaker')
}
function chooseTalent(key) {
  if (!landed.value || busy.value || collectionOpen.value || screen.value !== 'draw') return
  const talent = offered.value.find(t => t.id === key)
  if (!talent) return
  selected.value = selected.value[0] === key ? [] : [key]
  if (selected.value.length) audio.play(talent.rarity === 'legendary' ? 'gold' : 'wood')
}
function changeWeight(key, delta) {
  if (busy.value || collectionOpen.value || screen.value !== 'weights') return
  const next = allocation.value[key] + delta
  if (delta > pointsLeft.value || next < 0) return
  allocation.value = { ...allocation.value, [key]: next }
}
function randomWeights() {
  const result = emptyAllocation()
  const keys = Object.keys(STATS)
  for (let n = 0; n < openingTotal.value; n++) {
    const key = keys[Math.floor(Math.random() * keys.length)]
    result[key]++
  }
  allocation.value = result
}
function loadLife(label, load) {
  return work(label, async () => {
    enteringLife.value = true
    try {
      await load()
    } finally {
      enteringLife.value = false
    }
  })
}
function start() {
  if (selected.value.length !== TALENT_PICK_COUNT || pointsLeft.value !== 0) return
  return loadLife('正在开演', async () => {
    if (openingSave) {
      if (!await openingSave.saved) await openingSave.persist()
      openingSave = null
    }
    if (!living) return
    const s = await post('/start', {
      sessionId: run.value.sessionId,
      talentIds: selected.value,
      allocation: allocation.value
    })
    if (!living) return
    enterRun(s)
    audio.play('stamp')
  })
}
function pauseFor(ms, onElapsed) {
  hold.value = true
  clearTimeout(holdTimer)
  holdTimer = setTimeout(() => {
    hold.value = false
    onElapsed?.()
  }, ms)
}
function arrive() {
  if (life.value.result) return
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
  if (!isAdvancing.value) return
  const from = life.value.logs.length
  stepYear(life.value, run.value.talents)
  announce(from)
  arrive()
}
function changePlayback(action) {
  if (screen.value !== 'watch' || playbackLocked.value) return
  if (action === 'pause') speed.value = speed.value ? 0 : 1
  if (action === 'speed') speed.value = speed.value === 3 ? 1 : 3
}
// Only achievements this profile has never owned earn a banner; repeats still show as a mark in the year.
function announce(from) {
  const known = new Set(run.value?.known || [])
  const fresh = (life.value?.logs || []).slice(from).flatMap(entry => entry.achievements || [])
  for (const id of fresh) {
    const item = achievementById.get(id)
    if (!item || known.has(id) || announcedAchievements.has(id)) continue
    announcedAchievements.add(id)
    trophies.push(item)
  }
  if (!trophy.value && trophies.length) nextTrophy()
}
function nextTrophy() {
  trophy.value = trophies.shift() || null
}
function trophyEntered() {
  if (!trophy.value) return
  clearTimeout(trophyTimer)
  const legendary = trophy.value.tier === 3
  audio.play(legendary ? 'gold_chime' : 'stamp')
  trophyTimer = setTimeout(nextTrophy, legendary ? 3900 : 3200)
}
watch(() => run.value?.sessionId, () => {
  clearTimeout(trophyTimer)
  announcedAchievements.clear()
  trophies.length = 0
  trophy.value = null
}, { flush: 'sync' })
// Start the clock once the first frame is visible, then respect pauses and dialogs.
watch([isAdvancing, speed], () => {
  clearInterval(playback)
  if (isAdvancing.value) playback = setInterval(nextYear, yearInterval())
})
async function choose(option) {
  const key = pending.value?.key
  if (!watchReady.value || !key) return
  const from = life.value.logs.length
  await work('正在落笔', async () => {
    adopt(await post('/choose', { sessionId: run.value.sessionId, key, choiceId: option.id }))
    const picked = life.value.choices[key]
    audio.play(!picked?.risky ? 'stamp' : picked.success ? 'gold' : 'crisis_hit')
    announce(from)
    if (!life.value.result) pauseFor(1000, nextYear)
  })
}

// Save the terminal checkpoint and rewards even if the player leaves before opening the long scroll.
let settlement
async function settleLife() {
  const { sessionId, ended } = run.value
  if (ended) return
  if (settlement?.sessionId === sessionId) return settlement.request

  const request = post('/finish', { sessionId })
    .then(s => {
      if (living && run.value?.sessionId === sessionId) adopt(s)
    })
    .finally(() => {
      if (settlement?.request === request) settlement = null
    })
  settlement = { sessionId, request }
  return request
}
watch(() => screen.value === 'watch' && watchReady.value && life.value?.result ? run.value?.sessionId : null, sessionId => {
  if (!sessionId) return
  void settleLife().catch(() => {
    // The ending button can retry the save without advancing the timeline.
  })
})
function showEnding() {
  const sessionId = run.value.sessionId
  return work('正在收卷', async () => {
    await settleLife()
    if (!living || screen.value !== 'watch' || run.value?.sessionId !== sessionId) return
    audio.play('stamp')
    switchScreen('end')
  })
}
function resume(sessionId) {
  return loadLife('正在续读', async () => {
    const s = await get('/state?sessionId=' + encodeURIComponent(sessionId))
    if (!living) return
    guest.value = s.characterName
    enterRun(s)
  })
}
function onWatchReady() {
  if (watchReady.value) return
  watchReady.value = true
}
let refreshAgain = false, refreshing = false
async function refreshFilm() {
  if (!run.value) return
  if (refreshing) {
    refreshAgain = true
    return
  }
  const current = run.value
  refreshing = true
  try {
    const latest = await get('/state?sessionId=' + current.sessionId)
    // The browser may already be years beyond the last saved checkpoint.
    adoptFilms(latest)
  } catch {
    /* Pending frames are retried on the next poll or resume. */
  } finally {
    refreshing = false
    if (refreshAgain && living) {
      refreshAgain = false
      refreshFilm()
    }
  }
}
watch(() => waiting.value || (screen.value === 'watch' && run.value?.imageServiceAvailable === false), active => {
  clearInterval(poll)
  if (active) poll = setInterval(refreshFilm, 3200)
})
const idleFilmEvent = computed(() => {
  if (screen.value !== 'watch' || !watchReady.value || busy.value || collectionOpen.value || waiting.value ||
      !run.value?.media || run.value.imageServiceAvailable === false) return ''
  const index = currentFilmEvent(life.value, run.value.media)
  return index < 0 ? '' : run.value.sessionId + '|' + index
})
let capturingFilm = false
async function captureIdleFilm() {
  const event = idleFilmEvent.value
  if (!event || capturingFilm || !living) return
  const [sessionId, index] = event.split('|')
  capturingFilm = true
  try {
    adoptFilms(await post('/idle-film', { sessionId, logIndex: Number(index) }))
  } catch {
    // Reconcile if the request reached the server even though its reply was lost.
    if (run.value?.sessionId === sessionId) await refreshFilm()
  } finally {
    capturingFilm = false
    if (idleFilmEvent.value !== event) void captureIdleFilm()
  }
}
watch(idleFilmEvent, captureIdleFilm)
async function retryFilm(key) {
  // The image queue has its own lifetime and must never hold the year clock.
  const current = run.value
  try {
    await post('/retry-film', { sessionId: current.sessionId, stage: key })
    if (run.value?.sessionId === current.sessionId) await refreshFilm()
  } catch (e) { tell(e.message || '重新冲洗失败') }
}
function preview(key, trigger = document.activeElement) {
  const frame = run.value?.media[key]
  if (frame?.status !== 'ready' || !frame.url) return
  sdk.ui.previewPicture(frame.url).then(() => { pictureTrigger = trigger }).catch((e) => tell(e.message))
}
async function inspectFilm(key, trigger) {
  const session = run.value?.sessionId
  const frame = run.value?.media[key]
  if (!frame) return
  if (frame.status === 'ready') {
    if (await showFilm(key)) {
      filmTrigger = trigger
      audio.play('shutter')
    } else if (run.value?.sessionId === session && screen.value === 'watch' && !collectionOpen.value) {
      tell('剧照尚未读入，请再试一次。')
    }
  }
  else if (frame.status === 'fallback') retryFilm(key)
}
function filmOpened(panel) {
  if (screen.value !== 'watch' || !activeFilmKey.value) return
  if (matchMedia('(max-width: 760px)').matches) {
    panel.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }
  if (filmTrigger?.isConnected) focusInGame(panel.querySelector('.projected-close'))
}
function filmClosed() {
  if (activeFilmKey.value) return
  if (screen.value === 'watch') focusInGame(filmTrigger)
  filmTrigger = null
}
const filmState = { pending: '显影中', ready: '看剧照', cancelled: '已中止' }
function filmStatus(frame) {
  if (frame.status === 'pending' && frame.failedAttempts) return `重试 ${frame.failedAttempts}/${FILM_RETRIES}`
  if (frame.status === 'fallback') return [frame.failure || '显影失败', !run.value.ended && '重洗'].filter(Boolean).join(' · ')
  return filmState[frame.status]
}
function returnLobby() {
  work('正在翻到扉页', async () => {
    await lobby()
    run.value = null
    life.value = null
    openingSave = null
    switchScreen('lobby')
  })
}
async function openCollection(event) {
  const trigger = event.currentTarget
  await work('正在打开图鉴', async () => {
    const [book] = await Promise.all([get('/codex'), lobby()])
    codex.value = book
    galleryTrigger = trigger
    audio.play('open')
    collectionOpen.value = true
    await nextTick()
    focusInGame(galleryDialog.value)
  })
}
function closeCollection() {
  audio.play('paper')
  collectionOpen.value = false
}
function collectionClosed() {
  focusInGame(galleryTrigger)
  galleryTrigger = null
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
    tell('人生长卷已存入相册。')
  })
}
function escape(e) {
  if (e.key !== 'Escape') return
  if (collectionOpen.value) closeCollection()
  else if (activeFilmKey.value) closeFilm()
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
  clearTimeout(trophyTimer)
  subscriptions.forEach(unsubscribe => unsubscribe?.())
  audio.dispose()
  window.removeEventListener('keydown', escape)
})
</script>
<template>
  <div class="shell" :data-screen="screen" :data-loading="loadingLabel ? true : undefined">
    <header class="mast">
      <button class="text-action" @click="sdk?.ui.exit()"><ArchiveIcon name="back" />游戏馆</button
      ><span v-if="screen !== 'lobby'" class="mast-title">{{ manifest.name }}</span>
      <div class="mast-tools">
        <button v-if="screen === 'end'" class="text-action replay-shortcut" :disabled="!!busy" @click="returnLobby">
          <ArchiveIcon name="ticket" />再开一局
        </button>
        <template v-else>
          <button class="text-action" :aria-pressed="!muted" @click="toggleSound">
            <ArchiveIcon :name="muted ? 'mute' : 'sound'" />{{ muted ? '声音关' : '声音开' }}
          </button>
          <button class="text-action" aria-haspopup="dialog" :disabled="!!busy || !!loadingLabel" @click="openCollection">
            <ArchiveIcon name="book" />命运图鉴
          </button>
        </template>
      </div>
    </header>
    <Transition name="page">
      <div v-if="loadingLabel" class="shrine-loading" role="status">
        <div class="shrine-loading-plaque">
          <span>{{ loadingLabel }}</span>
          <span class="shrine-loading-track" aria-hidden="true"></span>
        </div>
      </div>
    </Transition>
    <Transition name="page" mode="out-in">
      <main v-if="screen === 'lobby'" key="lobby" class="lobby" :inert="!!loadingLabel">
        <section class="cover">
          <i class="cover-corner" aria-hidden="true"></i>
          <div class="cover-copy">
            <div class="print-rule"></div>
            <h1 :aria-label="manifest.name">人生重开<br />模拟器<span class="seal-mark" aria-hidden="true">御签</span></h1>
            <p>这垃圾人生一秒也不想待了？换一种活法，重开。</p>
          </div>
        </section>
        <section class="guest-page">
          <div class="invite-heading">
            <div class="invite-copy">
              <div class="heading-line">
                <h2>选择角色</h2>
              </div>
              <p class="lead">看 TA 在平行世界里怎么活。</p>
            </div>
            <button
              v-if="invited"
              type="button"
              class="guest-study guest-study-trigger"
              :disabled="!invited.standing"
              :aria-label="invited.standing ? `查看${invited.name}的全身立绘` : `${invited.name}暂无全身立绘`"
              aria-haspopup="dialog"
              @click="openGuestPortrait"
            >
              <PortraitMount :src="invited.avatar || invited.standing || invited.portrait" :name="invited.name"
                variant="study" aria-hidden="true" />
              <span v-if="invited.standing" class="guest-study-expand"><ArchiveIcon name="expand" /></span>
              <span class="guest-study-caption"><span>{{ invited.name }}</span><i aria-hidden="true"></i></span>
            </button>
          </div>
          <div v-if="guests.length" class="guest-picker">
          <div class="guest-list" role="group" aria-label="选择角色">
              <button
                v-for="p in guests"
                :key="p.name"
                :aria-pressed="guest === p.name"
                class="guest"
                :disabled="!!busy"
                @click="selectGuest(p.name)"
              >
                <PortraitMount :src="p.avatar || p.portrait" :name="p.name" variant="thumb" aria-hidden="true" />
                <strong>{{ p.name }}</strong
                ><i aria-hidden="true"><ArchiveIcon v-if="guest === p.name" name="check" /></i>
              </button>
            </div>
            <figure v-if="invited" class="guest-study guest-study-full">
              <PortraitMount :src="invited.standing" :name="invited.name" variant="standing" lazy />
              <figcaption class="guest-study-caption"><span>{{ invited.name }}</span><i aria-hidden="true"></i></figcaption>
              <span v-if="!invited.standing" class="guest-standing-missing">暂无全身立绘</span>
            </figure>
          </div>
          <p v-else class="empty">
            {{ busy || (!connected ? '签室尚未连接。' : '酒馆里还没有可邀请的角色，招募后即可入席。') }}
          </p>
          <div v-if="meta?.lives" class="meta-line" role="status">
            <span>第 <b>{{ meta.lives + 1 }}</b> 世</span>
            <span>成就 <b>{{ meta.achievements }}</b>/{{ meta.achievementTotal }}</span>
            <span>见闻 <b>{{ meta.seen }}</b>/{{ meta.eventTotal }}</span>
            <span v-if="meta.opening">初始属性 <b>+{{ meta.opening }}</b></span>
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
      <main v-else-if="screen === 'end'" key="end" class="ending" :inert="!!loadingLabel">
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
          <button type="button" class="link" aria-haspopup="dialog" :disabled="!!busy" @click="openCollection">
            <ArchiveIcon name="book" />命运图鉴
          </button>
          <button v-if="!run.albumUrl" class="secondary" :disabled="!!busy" @click="archive">
            {{ busy || '保存长卷到相册' }}
          </button>
          <p v-else class="archive-saved" role="status"><ArchiveIcon name="check" />长卷已存入相册</p>
          <button class="primary" :disabled="!!busy" @click="returnLobby">再来一世</button>
        </aside>
      </main>
      <main v-else-if="screen === 'draw' || screen === 'weights'" key="opening" class="worktable" :data-phase="screen"
        :data-register-open="screen === 'draw' && landed" :inert="!!loadingLabel">
        <section class="stage-column">
          <Transition name="page">
            <header v-if="screen === 'draw'" class="draw-heading">
              <h2>{{ landed ? '十签择一' : '摇签' }}</h2>
            </header>
          </Transition>
          <ShrineStage :phase="screen" :dealt="dealt" :offered="offered" :selected="selected"
            :allocation="allocation" :points-left="pointsLeft" :locked="!!busy || collectionOpen" :audio="audio"
            @ready="shrineReady = true"
            @shake="shake" @arrange="arranging = true" @landed="landed = true" @pick="chooseTalent" @weight="changeWeight" />
          <Transition name="page">
            <footer v-if="screen === 'draw'" class="draw-footer">
              <p v-if="dealt && !landed" class="draw-guidance" role="status">{{ arranging ? '理签中…' : '落签中…' }}</p>
              <p v-else-if="landed && selected.length < TALENT_PICK_COUNT" class="draw-guidance">
                <span class="mouse-guidance">悬停看详解，点击选签</span>
                <span class="touch-guidance">轻点看详解，再点选签</span>
              </p>
              <div class="draw-actions">
                <button v-if="!dealt" class="draw-advance" :disabled="!!busy || !shrineReady" @click="shake">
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
          <aside v-show="screen === 'draw' && landed" id="fortune-register" class="paper-pane register-pane"
            aria-label="天赋签谱"></aside>
        </Transition>
        <Transition name="page">
          <section v-if="screen === 'weights'" class="paper-pane weight-pane" aria-labelledby="weights-title">
            <div class="heading-line"><h2 id="weights-title">分配 {{ openingTotal }} 点属性</h2>
              <span v-if="run.bonus" class="small-seal" :title="'成就加成 +' + run.bonus">+{{ run.bonus }}</span>
            </div>
            <p class="tray-hint">点盘面空处加一点，点砝码取回一点。</p>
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
                  <button :aria-label="'增加' + label" :disabled="!pointsLeft || !!busy"
                    @click="changeWeight(key, 1)">＋</button>
                </div>
              </div>
            </div>
            <ul class="picked-talents" aria-label="本局天赋">
              <li v-for="t in pickedTalents" :key="t.id" :data-rarity="t.rarity">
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
      <main v-else :key="'watch-' + run.sessionId" class="worktable watch-table" data-phase="film" :inert="!!loadingLabel">
        <section class="stage-column">
          <div class="stage-caption">
            <span>胶片放映台</span>
            <span v-if="run.imageServiceAvailable === false" role="status">生图服务未连接</span>
            <span v-else>{{ run.characterName }}</span>
          </div>
          <div class="projector-screen">
            <Transition name="page" mode="out-in" @after-enter="filmOpened" @after-leave="filmClosed">
              <section v-if="activeEntry" :key="activeEntry.key" class="projected-still" aria-labelledby="projected-title">
                <header class="projected-heading">
                  <div>
                    <p v-if="activeEntry.age != null" class="projected-age">{{ activeEntry.age }} 岁</p>
                    <h2 id="projected-title">{{ activeEntry.label }}</h2>
                  </div>
                  <button type="button" class="close projected-close" aria-label="关闭剧照" @click="closeFilm">
                    <ArchiveIcon name="close" />
                  </button>
                </header>
                <button type="button" class="projected-print" :aria-label="'查看原图 · ' + activeEntry.label"
                  @click="preview(activeEntry.key, $event.currentTarget)">
                  <img :src="films[activeEntry.key]" :alt="activeEntry.caption || activeEntry.label" />
                </button>
                <div class="projected-notes">
                  <p v-if="activeEntry.text">{{ activeEntry.text }}</p>
                  <YearMarks :row="activeEntry" />
                </div>
              </section>
            </Transition>
            <ShrineStage phase="film" projector-only :speed="reelSpeed"
              :playback-speed="speed" :playback-locked="playbackLocked"
              :audio="audio" @ready="onWatchReady" @playback="changePlayback" />
          </div>
          <nav v-if="filmEntries.length" class="film-strip" aria-label="人生剧照">
            <button v-for="f in filmEntries" :key="f.key" :class="f.status"
              :disabled="f.status === 'pending' || f.status === 'cancelled' || (f.status === 'fallback' && run.ended)"
              :aria-pressed="activeFilmKey === f.key" @click="inspectFilm(f.key, $event.currentTarget)">
              <img v-if="films[f.key] && f.status === 'ready'" :src="films[f.key]" alt="" />
              <span>{{ f.label }}<small><template v-if="f.age != null">{{ f.age }} 岁 · </template>{{ filmStatus(f) }}</small></span>
            </button>
          </nav>
        </section>
        <section class="paper-pane watch-paper">
          <div class="watch-vitals">
            <div class="age">
              <h2><b>{{ Math.max(0, life.age) }}</b> 岁</h2>
              <Transition name="page">
                <button v-if="pending && choiceAboveHistory" type="button" class="secondary choice-return"
                  aria-controls="current-life-choice" @click="returnToChoice">
                  <ArchiveIcon name="forward" />回到当前抉择
                </button>
              </Transition>
              <span>{{ trackLabel(life) }}</span>
            </div>
            <LifeVitals :life="life" :talents="run.talents" />
            <Transition name="page">
              <button v-if="life.result" type="button" class="primary watch-summary-button"
                :disabled="!!busy" @click="showEnding">{{ busy || '查看总结' }}</button>
            </Transition>
          </div>
          <ol ref="historyPane" class="timeline watch-history" aria-label="年份纪事" tabindex="0">
            <li v-for="row in history" :key="row.key"
              :class="[{ high: row.mood === 'legend' || row.notes?.length || row.prompt?.notes?.length, 'has-branch': row.options || row.prompt }, row.mood, row.kind]">
              <b>{{ row.count > 1 ? row.age + '–' + row.to : Math.max(0, row.age) }}</b>
              <div class="timeline-entry">
                <div v-if="row.options" id="current-life-choice" class="crossroad dilemma timeline-choice" :class="{ major: row.major }">
                  <h3 tabindex="-1">{{ row.text }}</h3>
                  <YearMarks :row="row" />
                  <button v-for="option in row.options" :key="option.id" :class="['option', option.kind]"
                    :disabled="!!busy" @click="choose(option)">
                    <span class="branch-action">{{ option.label }}</span>
                    <small class="odds">{{ odds(option) }}<template v-if="option.bonus"><br />{{ boostText(option) }}</template></small>
                  </button>
                </div>
                <template v-else-if="row.kind === 'outcome'">
                  <div v-if="row.prompt" class="timeline-prompt">
                    <p>{{ row.prompt.text }}</p>
                    <YearMarks :row="row.prompt" />
                  </div>
                  <div class="timeline-outcome">
                    <small class="pick-line" :class="{ auto: row.auto }">
                      {{ row.auto ? run.characterName + '自己选了' : '选了' }}「{{ row.label }}」</small>
                    <p>
                      <span v-if="row.risky" class="verdict-stamp" :class="{ fail: !row.success }">
                        {{ row.success ? '成功' : '翻车' }}<small>{{ pct(row.probability) }}</small>
                      </span>
                      {{ row.text }}
                    </p>
                    <YearMarks :row="row" />
                  </div>
                </template>
                <template v-else>
                  <p>
                    <span v-if="row.kind === 'talent'" class="verdict-stamp talent">天赋</span>
                    {{ row.count > 1 ? '平淡 ' + row.count + ' 年 · ' : '' }}{{ row.text }}
                  </p>
                  <YearMarks :row="row" />
                </template>
              </div>
            </li>
          </ol>
        </section>
      </main>
    </Transition>
    <dialog ref="guestPortraitDialog" class="guest-portrait-dialog" aria-labelledby="guest-portrait-name"
      @cancel.prevent="guestPortraitOpen = false">
      <Transition name="guest-portrait" @after-leave="guestPortraitClosed">
        <div v-if="guestPortraitOpen && invited" class="guest-portrait-mask" @click.self="guestPortraitOpen = false">
          <figure class="guest-portrait-sheet">
            <button type="button" class="close guest-portrait-close" aria-label="关闭立绘"
              @click="guestPortraitOpen = false"><ArchiveIcon name="close" /></button>
            <PortraitMount :src="invited.standing" :name="invited.name" variant="standing" />
            <figcaption id="guest-portrait-name" class="guest-study-caption">
              <span>{{ invited.name }}</span><i aria-hidden="true"></i>
            </figcaption>
          </figure>
        </div>
      </Transition>
    </dialog>
    <Transition name="page" @after-leave="collectionClosed"
      ><div v-if="collectionOpen && codex" class="mask" :inert="enteringLife" @click.self="closeCollection">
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
              已收卷 <strong>{{ codex.lives }}</strong> 局<span>成就点 {{ codex.points }}</span>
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
    <div class="achievement-lane" role="status" aria-live="polite" aria-atomic="true">
      <Transition name="achievement" mode="out-in" @after-enter="trophyEntered">
        <article v-if="trophy" :key="trophy.id" class="achievement-toast" :data-tier="trophy.tier">
          <i class="achievement-seal" aria-hidden="true"></i>
          <div class="achievement-copy">
            <div class="achievement-meta"><span>成就达成</span><span>{{ TIERS[trophy.tier]?.name }}</span></div>
            <strong class="achievement-name">{{ trophy.name }}</strong>
            <p class="achievement-description">{{ trophy.desc }}</p>
          </div>
        </article>
      </Transition>
    </div>
    <Transition name="page"
      ><div v-if="notice" class="notice" role="status">{{ notice }}</div></Transition
    >
  </div>
</template>
