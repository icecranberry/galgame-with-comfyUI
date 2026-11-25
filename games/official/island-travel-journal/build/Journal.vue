<script setup>
import { computed, h, nextTick, onBeforeUnmount, onMounted, ref, Transition, watch } from 'vue'
import { useTour } from './useTour.js'

const {
  stage, lobby, trip, pending, error, rolling, walking, charge, photo, view,
  start, resume, reload, roll, buy, use, choose, next, bind, restart,
  showPhoto, closePhoto, press, release, cancelPress,
  soundMuted, toggleSound, inspecting, toggleInspection, canInspect, previewCompanion, prints,
} = useTour()

const landmarksInOrder = [
  { name: '潮声栈道', tile: 2, seal: '潮' },
  { name: '汤烟秘境', tile: 6, seal: '汤' },
  { name: '狐火古社', tile: 10, seal: '社' },
  { name: '叮当商店街', tile: 14, seal: '街' },
  { name: '守望白灯塔', tile: 18, seal: '灯' },
  { name: '星火夜市', tile: 22, seal: '夜' },
]
const artRoot = './assets/ui/tidepool/'
const sheets = {
  'kit-tools': ['forward', 'close', 'tick', 'train', 'near', 'wide', 'sound', 'mute'],
  'pouch-objects': ['bag', 'book', 'shop', 'film', 'wind', 'tickets', 'die', 'cup'],
}
const loadedArt = ref(new Set())
const iconCells = new Map(Object.entries(sheets).flatMap(([sheet, names]) =>
  names.map((name, index) => [name, { sheet, index }])
))
function atlasStyle(sheet, index, columns) {
  return {
    backgroundImage: 'url("' + artRoot + sheet + '.webp")',
    backgroundSize: columns * 100 + '% 200%',
    backgroundPosition: (index % columns) * 100 / (columns - 1) + '% ' + Math.floor(index / columns) * 100 + '%',
  }
}
const itemIcons = { weighted: 'die', double: 'tickets', cocoa: 'cup', film: 'film' }
const paths = {
  forward: 'M4 12h16m-7-7 7 7-7 7',
  close: 'm6 6 12 12M18 6 6 18',
  tick: 'm4 12 5 5L20 6',
  train: 'M6 15V6q0-3 3-3h6q3 0 3 3v9q0 2-2 2H8q-2 0-2-2Zm0-5h12m-6-7v7m-4 4h1m6 0h1M8 17l-4 5m12-5 4 5M6 20h12',
  bag: 'M4 10q0-2 2-2h12q2 0 2 2l1 9q0 2-2 2H5q-2 0-2-2Zm4-2V6q0-4 4-4t4 4v2M4 13q8 4 16 0m-10 1v3h4v-3',
  book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14M5 9l4 1m6 0 4-1',
  film: 'm3 6 1 15 14-1M8 3l13 1-1 14-13-1L8 3Zm2 3 8 .6-.4 6.5-8-.6.4-6.5Z',
  shop: 'M3 9l2-6h14l2 6m-18 0q2 5 6 0 3 5 6 0 4 5 6 0M4 12v9h16v-9M8 21v-6h6v6',
  die: 'm3 7 9-5 9 5v10l-9 5-9-5Zm0 0 9 5 9-5m-9 5v10m-1-15h2m-6 5v1m10 0v1m-2 1v1',
  tickets: 'M2 7l16-4 2 8m-17 1-1-5m4 4 15-1 1 9-15 1-1-3q3-1 0-3Zm11 0v2m0 2v2',
  cup: 'M4 9h13v5q0 6-6 6h-1q-6 0-6-6Zm13 1h2q3 0 2 3t-4 3M3 22h16M7 6q-2-2 0-4m4 4q-2-2 0-4m4 4q-2-2 0-4',
  sound: 'M3 9h4l5-4v14l-5-4H3Zm13-1q4 4 0 8m3-11q7 7 0 14',
  mute: 'M3 9h4l5-4v14l-5-4H3Zm13 .5 5 5m0-5-5 5',
  near: 'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-1.5 4.5L21 21M7.5 10h5M10 7.5v5',
  wide: 'M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5m4-1 4-5 3 3 2-2 3 4',
  wind: 'M3 8h11q5 0 3-4-2-3-4 0M2 12h17q5 0 3 4-2 3-4 0M5 16h5q4 0 2 4',
}
const Icon = ({ name }) => {
  const cell = iconCells.get(name)
  const ready = cell && loadedArt.value.has(cell.sheet)
  return h('span', { class: ['ij-icon', { 'has-object': ready }], 'aria-hidden': 'true',
    style: ready ? atlasStyle(cell.sheet, cell.index, 4) : undefined,
  }, h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.65,
    'stroke-linecap': 'round', 'stroke-linejoin': 'round', focusable: 'false' }, [h('path', { d: paths[name] })]))
}
Icon.props = ['name']

// Keep the original shop copy, including its spaces and punctuation, when wrapping.
const itemMeasure = /([（(]?\d+(?:[ \t]*[～~–-][ \t]*\d+)?[ \t]*[步点][）)]?[。，]?)/u
const ItemEffect = ({ text }) => h('p', text.split(itemMeasure).map((part, i) =>
  i % 2 === 1 ? h('span', { class: 'ij-measure' }, part) : part
))
ItemEffect.props = ['text']

const badImages = ref(new Set())
function onImageError(event) {
  badImages.value.add(event.currentTarget.getAttribute('src'))
}
function sizeStandingCrop(event) {
  const image = event.currentTarget
  image.classList.toggle('is-tall', image.naturalHeight > image.naturalWidth * 1.7)
}
function portraitSource(person, emotion, small = false) {
  const { avatar, standing, expressions } = person || {}
  const sources = small ? [avatar, standing] : [expressions?.[emotion], standing, avatar]
  return sources.find(url => url && !badImages.value.has(url)) || ''
}
const Portrait = ({ person, emotion, small, source }) => {
  const { name, companion, avatar } = person || {}
  const src = source ?? portraitSource(person, emotion, small)
  const seal = (name || companion || '').match(/\p{Script=Han}/gu)?.slice(-2).join('') || '同行'
  const crop = !src ? 'is-seal' : src === avatar ? 'is-avatar' : 'is-standing'
  return h('span', { class: ['ij-portrait', crop], 'aria-hidden': 'true' }, src
    ? h('img', { src, alt: '', onLoad: !small && crop === 'is-standing' ? sizeStandingCrop : undefined, onError: onImageError, draggable: false })
    : h('span', { class: 'ij-name-seal' }, seal))
}
Portrait.props = ['person', 'emotion', 'small', 'source']

const CompanionPhoto = ({ person, emotion }) => {
  const name = person?.name || person?.companion
  const source = portraitSource(person, emotion)
  return h('figure', { class: 'ij-companion-photo' }, [
    h('div', { class: 'ij-cradle' }, [h(Transition, { name: 'ij-portrait-swap' }, () =>
      h(Portrait, { key: JSON.stringify([name, source]), person, source, class: 'ij-cradle-window' }))]),
    h('figcaption', name),
  ])
}
CompanionPhoto.props = ['person', 'emotion']

const Stamp = ({ mark }) => {
  const ready = mark && loadedArt.value.has('tide-charms')
  return h('span', { class: ['ij-stamp', { 'has-object': ready }], 'aria-hidden': 'true',
    style: ready ? atlasStyle('tide-charms', mark.cell, 3) : undefined,
  }, h('span', { class: 'ij-charm-fallback' }, mark?.seal || '旅'))
}
Stamp.props = ['mark']

const playing = computed(() => view.value === 'trip' && !!trip.value)
const settled = computed(() => ['finished', 'bound'].includes(trip.value?.phase))
const busy = computed(() => pending.value || rolling.value || walking.value)
const characters = computed(() => lobby.value?.characters || [])
const rosterError = ref('')
watch([view, lobby, error], ([location, roster, issue]) => {
  if (location !== 'lobby' || roster) rosterError.value = ''
  else if (issue) rosterError.value = issue.message || String(issue)
}, { immediate: true })
const characterName = ref('')
const selected = computed(() => characters.value.find(c => c.name === characterName.value))
watch(characters, list => {
  if (!list.some(c => c.name === characterName.value)) characterName.value = list[0]?.name || ''
}, { immediate: true })
watch([selected, view], ([person, location]) => {
  if (location === 'lobby' && person) previewCompanion(person)
}, { immediate: true })
function boardWithCompanion() {
  const companion = selected.value
  if (!companion || pending.value) return
  if (companion.activeTrip) resume(companion.activeTrip)
  else start(companion.name)
}

// Saved stamps are board positions. The six ceramic charms follow the island clockwise.
const marks = computed(() => landmarksInOrder.map((mark, cell) => ({
  ...mark, cell, name: lobby.value?.tiles?.[mark.tile]?.name || mark.name,
})))
const stamps = computed(() => new Set(trip.value?.stamps || []))
const stampCount = computed(() => marks.value.filter(m => stamps.value.has(m.tile)).length)
const tile = computed(() => lobby.value?.tiles?.[trip.value?.position])
const currentMark = computed(() => marks.value.find(m => m.tile === trip.value?.position))
const items = computed(() => lobby.value?.items || [])
const owned = computed(() => items.value.filter(i => countItem(i.id) > 0))
const photos = computed(() => trip.value?.photos || [])
const lastPhoto = computed(() => photos.value.at(-1))
const stopNo = computed(() => String((trip.value?.position ?? 0) + 1).padStart(2, '0'))
const atShop = computed(() => playing.value && !settled.value && trip.value.turn > 0 && tile.value?.type === 'shop')
const filmAtLandmark = computed(() => tile.value?.type === 'landmark')
const current = computed(() => trip.value?.current)
const entry = computed(() => {
  if (settled.value) return trip.value?.ending
  if (trip.value?.phase !== 'choice' && current.value?.feedback) return current.value.feedback
  return current.value
})
function countItem(id) { return trip.value?.bag?.[id] || 0 }

const panel = ref(null)
const section = computed(() => {
  if (!playing.value) return 'lobby'
  return panel.value || (settled.value ? 'ending' : 'travel')
})
const inTransit = computed(() => rolling.value || walking.value)
const showRoll = computed(() => section.value === 'travel' && (trip.value?.phase === 'ready' || inTransit.value))
const phoneQuery = window.matchMedia('(max-width: 720px) and (orientation: portrait), (max-width: 540px)')
const isPhone = ref(phoneQuery.matches)
function moveRollDock(event) {
  const focused = document.activeElement
  const restore = focused?.closest('.ij-roll-dock')
  abortThrow()
  isPhone.value = event.matches
  if (restore) nextTick(() => { if (focused.isConnected && !focused.disabled) focused.focus({ preventScroll: true }) })
}
const leafKey = computed(() => {
  if (section.value !== 'travel') return section.value
  if (inTransit.value) return 'in-transit'
  return ['travel', trip.value.turn, trip.value.phase].join('-')
})
const bookScroll = ref(null)
const enteredLeaf = ref(null)
const folio = ref(null)
const journalButton = ref(null)
const rollButton = ref(null)
let focusAfterTurn = null
let panelOpener = null
let focusRollWhenReady = false
function turnPage(to, trigger) {
  if (to === panel.value) return
  if (to === 'shop' && !atShop.value) return
  if (!panel.value) panelOpener = trigger || document.activeElement
  focusAfterTurn = to ? 'heading' : (panelOpener || 'heading')
  if (!to) panelOpener = null
  panel.value = to
}
function beforePageLeaves(el) {
  if (el.contains(document.activeElement) && !focusAfterTurn) focusAfterTurn = 'heading'
  if (enteredLeaf.value === el) enteredLeaf.value = null
  el.inert = true
}
function enterPage(el) {
  el.inert = false
  enteredLeaf.value = el
  if (bookScroll.value) bookScroll.value.scrollTop = 0
  const diceTarget = isPhone.value && (!focusAfterTurn || focusAfterTurn === 'heading') &&
    section.value === 'travel' && trip.value?.phase === 'ready' ? rollButton.value : null
  focusRollWhenReady = !!diceTarget?.disabled
  if (!focusAfterTurn && !diceTarget) return
  const opener = focusAfterTurn?.isConnected ? focusAfterTurn : focusAfterTurn?.id && document.getElementById(focusAfterTurn.id)
  const target = diceTarget || opener || el.querySelector('[data-page-focus]')
  target?.focus({ preventScroll: true })
  if (diceTarget) stage.value?.scrollIntoView({ block: 'start', behavior: 'instant' })
  else if (isPhone.value && panel.value) folio.value?.scrollIntoView({ block: 'start', behavior: 'instant' })
  else if (isPhone.value) target?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
  focusAfterTurn = null
}
watch(atShop, available => { if (!available && panel.value === 'shop') panel.value = 'bag' })

const armed = ref(null)
const targetSteps = ref(1)
const armedLabel = computed(() => items.value.find(i => i.id === armed.value)?.name)
const canRoll = computed(() => section.value === 'travel' && trip.value?.phase === 'ready' && !busy.value)
function rollOptions() {
  if (armed.value === 'weighted' && countItem('weighted')) return { item: 'weighted', target: targetSteps.value }
  if (armed.value === 'double' && countItem('double')) return { item: 'double' }
  return {}
}
function packItem(id) {
  if (busy.value || settled.value || !countItem(id)) return
  if (id === 'film' && filmAtLandmark.value) return
  if (id === 'weighted' || id === 'double') armed.value = armed.value === id ? null : id
  else if (id === 'cocoa' || id === 'film') use(id)
}
function purchase(item) {
  if (atShop.value && !busy.value && trip.value.gold >= item.price) buy(item.id)
}
watch([() => trip.value?.sessionId, playing], () => {
  focusAfterTurn = 'heading'
  panel.value = null
  panelOpener = null
  armed.value = null
  targetSteps.value = 1
  previewId.value = null
  hiddenFilmId.value = null
  developingId.value = null
})
watch(() => trip.value?.turn, () => { armed.value = null })
watch(() => armed.value && countItem(armed.value), count => { if (count === 0) armed.value = null })

const pointer = ref(null)
function beginThrow(event) {
  if (!canRoll.value || pointer.value !== null || event.button !== 0 || event.isPrimary === false) return
  pointer.value = event.pointerId
  press(event, rollOptions())
  if (!event.currentTarget.hasPointerCapture?.(event.pointerId)) event.currentTarget.setPointerCapture?.(event.pointerId)
}
function endThrow(event) {
  if (pointer.value !== event.pointerId) return
  const box = event.currentTarget.getBoundingClientRect()
  if (!canRoll.value || event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) {
    abortThrow()
    return
  }
  pointer.value = null
  release(event)
}
function abortThrow(event) {
  if (pointer.value === null || (event?.pointerId != null && event.pointerId !== pointer.value)) return
  pointer.value = null
  cancelPress()
}
function accessibleThrow(event) {
  // Native Enter, Space and assistive activation dispatch one non-pointer click.
  if (event.detail === 0 && pointer.value === null && canRoll.value) roll(rollOptions())
}
watch(canRoll, available => { if (!available) abortThrow() })
// The ready leaf can enter one Vue update before the request releases the roll button.
watch(canRoll, available => {
  if (!available || !focusRollWhenReady) return
  focusRollWhenReady = false
  const active = document.activeElement
  if (active === document.body || active?.closest('[inert]')) rollButton.value?.focus({ preventScroll: true })
}, { flush: 'post' })
const rollText = computed(() => rolling.value ? '木骰滚动中' : walking.value ? '前往下一站' : '掷木骰')

const previewId = ref(null)
const hiddenFilmId = ref(null)
const developingId = ref(null)
watch(lastPhoto, latest => {
  if (latest?.status === 'developing') developingId.value = latest.id
})
const activePhoto = computed(() => {
  if (!playing.value) return null
  if (photo.value) return photos.value.find(p => p.id === photo.value.id) || photo.value
  if (inTransit.value) return null
  const latest = lastPhoto.value
  return latest && latest.id !== hiddenFilmId.value &&
    (latest.status === 'developing' || latest.id === developingId.value) ? latest : null
})
const preview = computed(() => {
  const p = activePhoto.value
  return p && p.id === previewId.value && p.canShow !== false && (p.url || p.status !== 'developing') ? p : null
})
const lightbox = ref(null)
const mobileEncounter = computed(() => isPhone.value && section.value === 'travel' && !previewId.value && !lightbox.value)
const choicesAvailable = computed(() => !busy.value && trip.value?.phase === 'choice' && !!current.value?.choices?.length)
let landedTurn = -1
// Replayed pages and manually closed drawers keep their reading position. Only the
// end of an actual walk arms the scroll, even when the choices arrive a frame later.
watch([walking, mobileEncounter, () => trip.value?.turn, choicesAvailable, enteredLeaf],
  ([moving, visible, turn, available, leaf], [wasMoving], onCleanup) => {
    if (!visible || document.hidden) { landedTurn = -1; return }
    if (wasMoving && !moving) landedTurn = turn
    if (landedTurn !== turn || !available || !leaf) return
    const first = leaf.querySelector('.ij-choice')
    const heading = leaf.querySelector('.ij-stop-head')
    if (!first || !heading) return
    landedTurn = -1
    const root = document.scrollingElement
    const start = root.scrollTop
    const headTop = heading.getBoundingClientRect().top - 54
    const choiceBottom = first.getBoundingClientRect().bottom + 18 - root.clientHeight
    if (headTop >= 0 && choiceBottom <= 0) return
    const end = Math.max(0, Math.min(root.scrollHeight - root.clientHeight, start + Math.max(headTop, choiceBottom)))
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { root.scrollTop = end; return }
    const begin = performance.now()
    let frame
    function advance(now) {
      const progress = Math.min(1, (now - begin) / 300)
      root.scrollTop = start + (end - start) * (1 - (1 - progress) ** 3)
      if (progress < 1) frame = requestAnimationFrame(advance)
    }
    frame = requestAnimationFrame(advance)
    onCleanup(() => cancelAnimationFrame(frame))
  }, { flush: 'post' })
let photoOpener = null
function openPhoto(p, opener) {
  if (!p || p.canShow === false) return
  photoOpener = opener || document.activeElement
  previewId.value = p.url || p.status !== 'developing' ? p.id : null
  showPhoto(p)
}
function dismissPhoto() {
  hiddenFilmId.value = lastPhoto.value?.id
  previewId.value = null
  closePhoto()
}
function openDialog(el) {
  if (!el.open) el.showModal()
  el.querySelector('button')?.focus({ preventScroll: true })
}
function returnFromPhoto() {
  const target = photoOpener?.isConnected ? photoOpener : journalButton.value
  target?.focus({ preventScroll: true })
  photoOpener = null
}
function photoSource(p) {
  if (!p?.url || p.canShow === false) return ''
  const mounted = prints.value[p.url]
  if (mounted && !badImages.value.has(mounted)) return mounted
  return badImages.value.has(p.url) ? '' : p.url
}
function photoStatus(p) {
  if (p.canShow === false) return '暂不可预览'
  if (p.status === 'developing') return photoSource(p) ? '明信片预览' : '显影中'
  if (p.status === 'postcard') return '明信片'
  return photoSource(p) ? '拍立得' : '照片未能载入'
}
const PhotoFace = ({ record }) => {
  const src = photoSource(record)
  if (src) return h('img', { class: 'ij-photo-image', src, alt: record.name, onError: onImageError, draggable: false })
  const mark = marks.value.find(m => m.tile === record.tile)
  const postcard = record.status === 'postcard' && record.canShow !== false
  return h('span', { class: ['ij-film-fallback', { 'is-developing': record.status === 'developing' }] }, [
    postcard ? h(Portrait, { person: trip.value }) : h(Stamp, { mark }),
    h('span', { class: 'ij-film-state' }, photoStatus(record)),
  ])
}
PhotoFace.props = ['record']

function handleKey(event) {
  if (event.key !== 'Escape' || event.defaultPrevented || lightbox.value?.open) return
  if (pointer.value !== null) abortThrow()
  else if (activePhoto.value) dismissPhoto()
  else if (panel.value) turnPage(null)
  else return
  event.preventDefault()
}
function handleVisibility() { if (document.hidden) abortThrow() }
const artProbes = []
onMounted(() => {
  for (const name of [...Object.keys(sheets), 'tide-charms', 'tide-photo-cradle', 'sea-glass-key', 'label-rail']) {
    const probe = new Image()
    probe.onload = () => loadedArt.value.add(name)
    probe.src = artRoot + name + '.webp'
    artProbes.push(probe)
  }
  phoneQuery.addEventListener('change', moveRollDock)
  window.addEventListener('keydown', handleKey)
  window.addEventListener('blur', abortThrow)
  document.addEventListener('visibilitychange', handleVisibility)
})
onBeforeUnmount(() => {
  abortThrow()
  for (const probe of artProbes) probe.onload = null
  phoneQuery.removeEventListener('change', moveRollDock)
  window.removeEventListener('keydown', handleKey)
  window.removeEventListener('blur', abortThrow)
  document.removeEventListener('visibilitychange', handleVisibility)
})
</script>

<template>
  <main class="ij-app" :data-page="section" :class="{
    'has-cradle': loadedArt.has('tide-photo-cradle'), 'has-glass': loadedArt.has('sea-glass-key'),
    'has-rail': loadedArt.has('label-rail'), 'has-insert': !!panel && playing, 'has-folio-dice': showRoll && !isPhone,
  }" aria-label="纸盒环岛手账">
    <section class="ij-case" aria-label="环岛微缩景箱">
      <div class="ij-scene-well" :data-slot="playing ? trip.slot : '清晨'">
        <div ref="stage" class="ij-stage" aria-label="实时微缩岛"></div>
        <div class="ij-case-controls" role="group" aria-label="景箱控制">
          <button type="button" class="ij-inspect-toggle" :disabled="!canInspect" :aria-pressed="!!inspecting"
            :title="inspecting ? '回到全岛' : '近看车站'" @click="toggleInspection()">
            <Icon :name="inspecting ? 'wide' : 'near'" /><span>{{ inspecting ? '全岛' : '近看' }}</span>
          </button>
          <button type="button" class="ij-sound-toggle" aria-label="游戏静音" :aria-pressed="!!soundMuted"
            :title="soundMuted ? '打开声音' : '静音'" @click="toggleSound()">
            <Icon :name="soundMuted ? 'mute' : 'sound'" />
          </button>
        </div>
      </div>
      <div class="ij-case-foot">
        <div class="ij-route" role="group" aria-label="环岛线路">
          <div class="ij-route-line" aria-hidden="true">
            <i v-if="playing" class="ij-here" :style="{ left: (trip.position / 23 * 100) + '%' }"></i>
          </div>
          <ol class="ij-stations">
            <li v-for="mark in marks" :key="mark.tile" :class="{ 'is-visited': playing && stamps.has(mark.tile) }"
              :aria-current="playing && trip.position === mark.tile ? 'location' : undefined"
              :style="{ left: (mark.tile / 23 * 100) + '%' }">{{ mark.name }}</li>
          </ol>
        </div>
        <div id="ij-stage-dock" class="ij-dice-slot"></div>
        <Transition name="ij-exchange">
          <div v-if="activePhoto" class="ij-film-strip" :data-status="activePhoto.status" role="group" aria-label="显影相纸">
            <span class="ij-film-contact" aria-hidden="true">
              <Transition name="ij-emulsion"><PhotoFace :key="photoSource(activePhoto) || activePhoto.status" :record="activePhoto" /></Transition>
            </span>
            <span class="ij-strip-caption" role="status"><strong>{{ activePhoto.name }}</strong><small>{{ photoStatus(activePhoto) }}</small></span>
            <button v-if="(activePhoto.url || activePhoto.status !== 'developing') && activePhoto.canShow !== false"
              type="button" class="ij-text-button" @click="openPhoto(activePhoto, $event.currentTarget)">查看照片</button>
            <button type="button" class="ij-icon-button" aria-label="收起照片" @click="dismissPhoto"><Icon name="close" /></button>
          </div>
        </Transition>
      </div>
    </section>

    <section ref="folio" class="ij-paper ij-folio" aria-label="旅行手账">
      <Transition name="ij-exchange">
        <header v-if="playing" class="ij-ticket" aria-label="环岛车票">
          <div class="ij-ticket-top">
            <strong><Icon name="train" />第 <b>{{ trip.day }}</b> 日 <i aria-hidden="true">/</i> {{ trip.slot }}</strong>
            <span class="ij-remaining">余 <b>{{ Math.max(0, 12 - trip.turn) }}</b> 回合</span>
          </div>
          <dl class="ij-vitals">
            <div><dt>旅费</dt><dd>{{ trip.gold }}<small>金币</small></dd></div>
            <div><dt>体力</dt><dd>{{ trip.stamina }}<small>/100</small></dd><meter aria-hidden="true" min="0" max="100" :value="trip.stamina"></meter></div>
            <div><dt>兴致</dt><dd>{{ trip.mood }}<small>/100</small></dd><meter aria-hidden="true" min="0" max="100" :value="trip.mood"></meter></div>
          </dl>
        </header>
      </Transition>
      <div v-if="playing" class="ij-book-rail">
        <span v-if="trip.weather" class="ij-case-weather" :title="trip.weather"><Icon name="wind" /><span>{{ trip.weather }}</span></span>
        <nav class="ij-bookmarks" aria-label="随行物品">
          <button type="button" :aria-pressed="panel === 'bag' || panel === 'shop'" aria-label="打开帆布旅行包"
            @click="turnPage(panel === 'bag' || panel === 'shop' ? null : 'bag', $event.currentTarget)">
            <Icon name="bag" /><span>行囊</span>
          </button>
          <button ref="journalButton" type="button" :aria-pressed="panel === 'journal'" :aria-label="'翻阅本趟手账，已收集 ' + stampCount + ' 枚印章'"
            @click="turnPage(panel === 'journal' ? null : 'journal', $event.currentTarget)">
            <Icon name="book" /><span class="ij-journal-label">手账<small>印章 {{ stampCount }}/6</small></span>
          </button>
        </nav>
      </div>
      <p v-if="error && !rosterError" class="ij-error" role="alert">{{ error.message || error }}</p>
      <div ref="bookScroll" class="ij-book-scroll">
        <Transition name="ij-page" appear @before-leave="beforePageLeaves" @after-enter="enterPage">
          <section :key="leafKey" class="ij-leaf" :class="'ij-leaf-' + section">
            <template v-if="section === 'lobby'">
              <header class="ij-cover-head">
                <h1 class="ij-cover-title" tabindex="-1" data-page-focus>纸盒环岛手账</h1>
                <p class="ij-subtitle">三天两夜，把小镇的风和你的笑脸一起装进口袋</p>
              </header>
              <div class="ij-boarding">
                <div v-if="selected" class="ij-passengers">
                  <CompanionPhoto :person="selected" class="ij-passenger-print" />
                  <div class="ij-roster-pocket">
                    <p id="ij-pick" class="ij-pick-prompt">挑选一位同行的邻舍，带上车票与相机，出发吧。</p>
                    <fieldset class="ij-passenger-list" aria-labelledby="ij-pick" :disabled="pending">
                      <label v-for="c in characters" :key="c.name" class="ij-passenger" :class="{ 'is-selected': c.name === characterName }">
                        <input v-model="characterName" class="ij-radio" type="radio" name="ij-companion" :value="c.name">
                        <Portrait :person="c" :small="true" class="ij-passenger-avatar" />
                        <span>{{ c.name }}</span><Icon v-if="c.name === characterName" name="tick" />
                      </label>
                    </fieldset>
                  </div>
                </div>
                <div v-else-if="rosterError" class="ij-roster-retry">
                  <p :role="pending ? 'status' : 'alert'" :title="rosterError">{{ pending ? '正在读取同行邻舍…' : '未能读取同行邻舍。' }}</p>
                  <button type="button" class="ij-small-action" :disabled="pending" @click="reload()">重试</button>
                </div>
                <p v-else class="ij-empty" role="status">{{ lobby ? '暂无可同行的邻舍。' : '正在读取同行邻舍…' }}</p>
              </div>
              <div class="ij-cover-actions">
                <button type="button" class="ij-glass ij-depart" :disabled="!selected || pending" @click="boardWithCompanion">
                  <span>{{ selected?.activeTrip ? '继续同行' : '出发' }}</span><Icon name="forward" />
                </button>
                <button v-if="lobby?.latest && lobby.latest !== selected?.activeTrip" type="button" class="ij-link"
                  :disabled="pending" @click="resume(lobby.latest)">继续上次旅程</button>
              </div>
            </template>

            <div v-else-if="section === 'travel' && inTransit" class="ij-in-transit" tabindex="-1" data-page-focus>
              <CompanionPhoto :person="trip" class="ij-en-route-print" />
              <h1 v-if="walking && tile?.name" class="ij-heading">{{ tile.name }}</h1>
              <div v-if="walking && current?.dice?.length" class="ij-dice-result">
                掷出 <template v-for="(die, i) in current.dice" :key="i"><span v-if="i">+</span><b class="ij-result-die">{{ die }}</b></template> 点
              </div>
            </div>
            <template v-else-if="section === 'travel'">
              <header class="ij-stop-head">
                <span class="ij-station-no" :aria-label="'第 ' + stopNo + ' 格'">{{ stopNo }}</span>
                <h1 class="ij-heading ij-label-rail" tabindex="-1" data-page-focus>{{ tile?.name || '环岛出发' }}</h1>
                <Stamp v-if="currentMark && stamps.has(currentMark.tile)" :mark="currentMark" class="ij-arrival-stamp" />
              </header>
              <div v-if="current?.dice?.length || current?.note" class="ij-entry-note">
                <span v-if="current?.dice?.length" class="ij-dice-result">
                  掷出 <template v-for="(die, i) in current.dice" :key="i"><span v-if="i">+</span><b class="ij-result-die">{{ die }}</b></template> 点
                </span>
                <span v-if="current?.note">{{ current.note }}</span>
              </div>
              <div class="ij-encounter">
                <CompanionPhoto :person="trip" :emotion="entry?.emotion" class="ij-companion-print" />
                <div class="ij-observations">
                  <p v-if="tile?.text && tile.text !== entry?.narration" class="ij-place-text">{{ tile.text }}</p>
                  <p v-if="entry?.narration" class="ij-narration">{{ entry.narration }}</p>
                </div>
                <blockquote v-if="entry?.dialogue" class="ij-dialogue">{{ entry.dialogue }}</blockquote>
              </div>
              <button v-if="atShop" id="ij-shop-entrance" type="button" class="ij-shop-link" @click="turnPage('shop', $event.currentTarget)">
                <Icon name="shop" />逛逛杂货亭<Icon name="forward" />
              </button>
              <div v-if="trip.phase !== 'ready'" class="ij-turn-action">
                <div v-if="trip.phase === 'choice'" class="ij-options" aria-label="选择回应">
                  <p v-if="!current?.choices?.length && pending" class="ij-status" role="status">正在记录这一站…</p>
                  <button v-for="option in current?.choices || []" :key="option.id" type="button" class="ij-choice"
                    :disabled="busy" @click="choose(option.id)">
                    <span class="ij-choice-id">{{ option.id }}</span><span>{{ option.label }}</span>
                    <small v-if="option.toneHint">{{ option.toneHint }}</small>
                  </button>
                </div>
                <button v-else-if="trip.phase === 'feedback'" type="button" class="ij-primary" :disabled="busy" @click="next()">
                  <span>{{ trip.turn >= 12 ? '翻到封底' : '下一站' }}</span><Icon name="forward" />
                </button>
              </div>
            </template>

            <template v-else-if="section === 'bag' || section === 'shop'">
              <header class="ij-page-head">
                <h1 class="ij-heading ij-label-rail" data-page-focus tabindex="-1"><Icon :name="section === 'shop' ? 'shop' : 'bag'" />{{ section === 'shop' ? '路边杂货亭' : '帆布旅行包' }}</h1>
                <button type="button" class="ij-icon-button" :aria-label="section === 'shop' ? '离开杂货亭' : '合上旅行包'" @click="turnPage(null)"><Icon name="close" /></button>
              </header>
              <div v-if="atShop" class="ij-inserts" role="group" aria-label="行囊与商店">
                <button type="button" :aria-pressed="section === 'bag'" @click="turnPage('bag')">行囊</button>
                <button type="button" :aria-pressed="section === 'shop'" @click="turnPage('shop')">杂货亭</button>
              </div>
              <p v-if="section === 'bag' && !owned.length && !trip.townBag?.length" class="ij-empty"><Icon name="bag" />旅行包里还没有道具。</p>
              <ul class="ij-inventory">
                <li v-for="item in section === 'shop' ? items : owned" :key="item.id" :class="{ 'is-packed': section === 'bag' && armed === item.id }">
                  <div class="ij-item-tray"><Icon :name="itemIcons[item.id] || 'bag'" class="ij-item-icon" /></div>
                  <div class="ij-item-body">
                    <div class="ij-item-head"><h2>{{ item.name }}</h2><span class="ij-quantity" :aria-label="'持有 ' + countItem(item.id) + ' 件'">×{{ countItem(item.id) }}</span></div>
                    <ItemEffect v-if="item.effect" :text="item.effect" />
                    <p v-if="item.text" class="ij-item-quote">{{ item.text }}</p>
                    <template v-if="section === 'bag' && !settled">
                      <button v-if="item.id === 'weighted' || item.id === 'double'" type="button" class="ij-small-action"
                        :aria-pressed="armed === item.id" :disabled="busy" @click="packItem(item.id)">
                        <Icon v-if="armed === item.id" name="tick" />{{ armed === item.id ? '已备好 · 取消' : '下次掷骰使用' }}
                      </button>
                      <button v-else type="button" class="ij-small-action" :disabled="busy || (item.id === 'film' && filmAtLandmark)" @click="packItem(item.id)">
                        {{ item.id === 'film' && filmAtLandmark ? '地标自动拍照' : '使用' }}
                      </button>
                    </template>
                  </div>
                  <button v-if="section === 'shop'" type="button" class="ij-purchase"
                    :disabled="busy || trip.gold < item.price" @click="purchase(item)"
                    :aria-label="item.name + '，' + item.price + ' 金币，' + (trip.gold < item.price ? '旅费不足' : '购买')">
                    <span class="ij-price"><b>{{ item.price }}</b> 金币</span><span class="ij-buy">{{ trip.gold < item.price ? '旅费不足' : '购买' }}</span>
                  </button>
                  <fieldset v-if="section === 'bag' && !settled && item.id === 'weighted' && armed === 'weighted'" class="ij-steps" :disabled="busy">
                    <legend>指定步数</legend>
                    <label v-for="n in 6" :key="n" :class="{ 'is-selected': n === targetSteps }">
                      <input v-model="targetSteps" class="ij-radio" type="radio" name="ij-steps" :value="n" :aria-label="n + ' 步'">{{ n }}
                    </label>
                  </fieldset>
                </li>
              </ul>
              <section v-if="section === 'bag' && trip.townBag?.length" class="ij-town-bag">
                <h2 class="ij-subhead">小镇背包</h2>
                <dl><div v-for="item in trip.townBag" :key="item.name"><dt>{{ item.name }}</dt><dd>×{{ item.count }}</dd></div></dl>
              </section>
            </template>

            <template v-else-if="section === 'journal'">
              <header class="ij-page-head">
                <h1 class="ij-heading ij-label-rail" data-page-focus tabindex="-1"><Icon name="book" />本趟手账</h1>
                <button type="button" class="ij-icon-button" aria-label="合上手账" @click="turnPage(null)"><Icon name="close" /></button>
              </header>
              <h2 class="ij-subhead">环岛印章 <span>{{ stampCount }}/6</span></h2>
              <ul class="ij-stamp-grid">
                <li v-for="mark in marks" :key="mark.tile" :class="{ 'is-collected': stamps.has(mark.tile) }">
                  <Stamp :mark="mark" /><span>{{ mark.name }}</span><small class="ij-sr">{{ stamps.has(mark.tile) ? '已收集' : '未收集' }}</small>
                </li>
              </ul>
              <h2 class="ij-subhead">拍立得 <span>{{ photos.length }} 张</span></h2>
              <p v-if="!photos.length" class="ij-empty"><Icon name="film" />这一趟还没有照片。</p>
              <ul v-else class="ij-album">
                <li v-for="p in photos" :key="p.id">
                  <button type="button" class="ij-print ij-album-print" :data-status="p.status" :disabled="p.canShow === false"
                    :aria-label="p.name + ' · ' + photoStatus(p)" :aria-haspopup="p.url || p.status !== 'developing' ? 'dialog' : undefined" @click="openPhoto(p, $event.currentTarget)">
                    <span class="ij-print-window"><PhotoFace :record="p" /></span>
                    <span class="ij-print-caption"><strong>{{ p.name }}</strong><small>{{ p.slot }} · {{ photoStatus(p) }}</small></span>
                  </button>
                  <p v-if="p.caption && p.caption !== p.name" class="ij-photo-note">{{ p.caption }}</p>
                </li>
              </ul>
            </template>

            <template v-else-if="section === 'ending'">
              <header class="ij-page-head ij-end-head">
                <h1 class="ij-heading" data-page-focus tabindex="-1">手账封底</h1>
                <span class="ij-end-count"><b>{{ stampCount }}</b>/6 枚印章</span>
              </header>
              <div class="ij-home-photo" role="img" aria-label="晚光下，随行包、贝壳与海玻璃搁在码头的木板上"></div>
              <div class="ij-end-postmarks" aria-hidden="true">
                <Stamp v-for="mark in marks" :key="mark.tile" :mark="mark" :class="{ 'is-collected': stamps.has(mark.tile) }" />
              </div>
              <div class="ij-end-entry">
                <button v-if="lastPhoto" type="button" class="ij-print ij-last-print" :data-status="lastPhoto.status"
                  :aria-label="'查看' + lastPhoto.name" aria-haspopup="dialog" :disabled="lastPhoto.canShow === false" @click="openPhoto(lastPhoto, $event.currentTarget)">
                  <span class="ij-print-window"><PhotoFace :record="lastPhoto" /></span>
                  <span class="ij-print-caption" :title="lastPhoto.caption || lastPhoto.name">{{ lastPhoto.caption || lastPhoto.name }}</span>
                </button>
                <p v-if="entry?.narration" class="ij-letter">{{ entry.narration }}</p>
                <p v-else-if="pending || entry?.writing" class="ij-status" role="status">正在写下封底寄语…</p>
              </div>
              <div class="ij-signature">
                <Portrait :person="trip" :emotion="entry?.emotion" class="ij-signature-face" />
                <div><blockquote v-if="entry?.dialogue" class="ij-dialogue">{{ entry.dialogue }}</blockquote><cite>{{ trip.companion }}</cite></div>
              </div>
              <div class="ij-end-actions">
                <button v-if="trip.phase === 'finished'" type="button" class="ij-glass ij-binding" :disabled="busy" @click="bind()">
                  <Icon name="book" />{{ pending ? '装订中…' : '装订成册 · 存入邻舍相册' }}
                </button>
                <p v-else class="ij-bound" role="status"><Icon name="tick" />已装订成册</p>
                <button type="button" :class="trip.phase === 'bound' ? 'ij-primary' : 'ij-link'" :disabled="busy" @click="restart()">
                  <Icon name="tickets" />再买一张返程车票
                </button>
              </div>
            </template>
          </section>
        </Transition>
        <div id="ij-folio-dock" class="ij-dice-slot"></div>
      </div>
    </section>

    <Teleport defer :to="isPhone ? '#ij-stage-dock' : '#ij-folio-dock'">
      <Transition name="ij-exchange" @before-leave="beforePageLeaves">
        <div v-if="showRoll" class="ij-roll-dock">
          <button v-if="armedLabel" id="ij-equipped" type="button" class="ij-equipped" @click="turnPage('bag', $event.currentTarget)">
            <Icon :name="itemIcons[armed]" />{{ armedLabel }}<template v-if="armed === 'weighted'"> · {{ targetSteps }} 步</template>
          </button>
          <button ref="rollButton" type="button" class="ij-glass ij-roll" :class="{ 'is-charging': pointer !== null }" :disabled="!canRoll"
            aria-live="polite" aria-atomic="true" aria-keyshortcuts="Enter Space" title="长按蓄力，或按 Enter / 空格直接投掷"
            :style="{ '--ij-charge': Math.min(1, Math.max(0, charge || 0)) }"
            @pointerdown="beginThrow" @pointerup="endThrow" @pointercancel="abortThrow" @lostpointercapture="abortThrow"
            @contextmenu.prevent @keydown="($event.repeat && ['Enter', ' '].includes($event.key)) && $event.preventDefault()"
            @click="accessibleThrow">
            <Icon name="die" class="ij-wood-die" />
            <span class="ij-roll-copy"><strong>{{ rollText }}</strong><small v-if="!rolling && !walking">{{ pointer !== null ? '松手投出' : '按住蓄力' }}</small></span>
            <span class="ij-charge-line" aria-hidden="true"></span>
          </button>
        </div>
      </Transition>
    </Teleport>

    <Transition name="ij-light" @enter="openDialog" @after-leave="returnFromPhoto">
      <dialog v-if="preview" ref="lightbox" class="ij-lightbox" aria-labelledby="ij-photo-name"
        @keydown.esc.stop @cancel.prevent="dismissPhoto" @click.self="dismissPhoto">
        <article class="ij-photo-sheet ij-folio">
          <header class="ij-photo-head"><h2 id="ij-photo-name">{{ preview.name }}</h2>
            <button type="button" class="ij-icon-button" aria-label="关闭照片" @click="dismissPhoto"><Icon name="close" /></button>
          </header>
          <figure class="ij-enlarged">
            <div class="ij-enlarged-mount">
              <PhotoFace :record="preview" />
            </div>
            <figcaption><span v-if="preview.caption && preview.caption !== preview.name">{{ preview.caption }}</span><small>{{ preview.slot }} · {{ photoStatus(preview) }}</small></figcaption>
          </figure>
        </article>
      </dialog>
    </Transition>
  </main>
</template>
