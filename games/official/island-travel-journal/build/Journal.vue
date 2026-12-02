<script setup>
import { computed, h, nextTick, onBeforeUnmount, onMounted, ref, Transition, watch } from 'vue'
import { useTour } from './useTour.js'

const {
  stage, lobby, trip, pending, error, rolling, walking, charge, photo, view,
  now, depart, resume, reload, roll, buy, harvest, note, returnHome, restart,
  showPhoto, closePhoto, press, release, cancelPress,
  soundMuted, toggleSound, inspecting, toggleInspection, canInspect, previewCompanion, displayedPrintId,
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
const itemIcons = { cocoa: 'cup', wind: 'wind', tickets: 'tickets', film: 'film', wood_die: 'die' }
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
const settled = computed(() => trip.value?.phase === 'returned')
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
async function boardWithCompanion() {
  const companion = selected.value
  if (!companion || pending.value) return
  if (companion.activeTrip) resume(companion.activeTrip)
  else if (await depart(companion.name, [...packed.value])) packed.value = []
}

// Saved stamps are board positions. The six ceramic charms follow the island clockwise.
const marks = computed(() => landmarksInOrder.map((mark, cell) => ({
  ...mark, cell, name: lobby.value?.tiles?.[mark.tile]?.name || mark.name,
})))
const desk = computed(() => lobby.value?.desk)
const stamps = computed(() => new Set(playing.value ? trip.value.stamps : desk.value?.stampsSeen || []))
const stampCount = computed(() => marks.value.filter(m => stamps.value.has(m.tile)).length)
const tile = computed(() => lobby.value?.tiles?.[trip.value?.position])
const currentMark = computed(() => marks.value.find(m => m.tile === trip.value?.position))
const items = computed(() => lobby.value?.items || [])
const packed = ref([])
const pouch = computed(() => packed.value.map(id => items.value.find(item => item.id === id)))
const shelf = computed(() => items.value.filter(item => desk.value?.pantry[item.id] > 0))
function remaining(id) {
  return (desk.value?.pantry[id] || 0) - packed.value.filter(item => item === id).length
}
function canPack(id) {
  return !busy.value && packed.value.length < 3 && remaining(id) > 0
}
function pack(id) {
  if (canPack(id)) packed.value.push(id)
}
watch(desk, value => {
  if (!value) return
  const available = { ...value.pantry }
  packed.value = packed.value.filter(id => available[id]-- > 0)
})
const shore = computed(() => {
  if (!desk.value) return 0
  const { harvestable, nextShellAt } = desk.value
  const extra = nextShellAt && now.value >= nextShellAt ? 1 + Math.floor((now.value - nextShellAt) / 120000) : 0
  return Math.min(24, harvestable + extra)
})
const countdown = computed(() => {
  if (!trip.value?.nextAt) return ''
  const seconds = Math.max(0, Math.ceil((trip.value.nextAt - now.value) / 1000))
  if (!seconds) return '即将抵达'
  return Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0')
})
const photos = computed(() => trip.value?.photos || [])
const stopNo = computed(() => String((trip.value?.position ?? 0) + 1).padStart(2, '0'))
const current = computed(() => trip.value?.current)
const entry = computed(() => settled.value ? trip.value.ending : current.value)

const panel = ref(null)
const inTransit = computed(() => rolling.value || walking.value)
const section = computed(() => panel.value || (!playing.value ? 'lobby' : settled.value && !inTransit.value ? 'ending' : 'travel'))
const showRoll = computed(() => section.value === 'travel' && (trip.value?.phase === 'traveling' || inTransit.value))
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
  if (to === 'shop' && playing.value) return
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
    section.value === 'travel' && trip.value?.phase === 'traveling' ? rollButton.value : null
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
const canRoll = computed(() => section.value === 'travel' && trip.value?.phase === 'traveling' && !busy.value)

watch([() => trip.value?.sessionId, playing], () => {
  focusAfterTurn = 'heading'
  panel.value = null
  panelOpener = null
  previewId.value = null
})


const pointer = ref(null)
function beginThrow(event) {
  if (!canRoll.value || pointer.value !== null || event.button !== 0 || event.isPrimary === false) return
  pointer.value = event.pointerId
  press(event)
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
  if (event.detail === 0 && pointer.value === null && canRoll.value) roll()
}
watch(canRoll, available => { if (!available) abortThrow() })
// The ready leaf can enter one Vue update before the request releases the roll button.
watch(canRoll, available => {
  if (!available || !focusRollWhenReady) return
  focusRollWhenReady = false
  const active = document.activeElement
  if (active === document.body || active?.closest('[inert]')) rollButton.value?.focus({ preventScroll: true })
}, { flush: 'post' })
const rollText = computed(() => rolling.value ? '木骰滚动中' : walking.value ? '前往下一站' : '掷木骰 · 推进一步')

const previewId = ref(null)
const activePhoto = computed(() => {
  if (!playing.value) return null
  if (photo.value) return photos.value.find(p => p.id === photo.value.id) || photo.value
  if (inTransit.value) return null
  return photos.value.find(p => p.id === displayedPrintId.value) || null
})
const preview = computed(() => {
  const p = activePhoto.value
  return p && p.id === previewId.value && p.canShow !== false && (p.url || p.status !== 'developing') ? p : null
})
const previewEntry = computed(() => preview.value?.kind === 'final' ? trip.value?.ending :
  trip.value?.entries?.find(row => row.turn === preview.value?.turn))
const lightbox = ref(null)
const mobileEncounter = computed(() => isPhone.value && section.value === 'travel' && !previewId.value && !lightbox.value)
const choicesAvailable = computed(() => !busy.value && trip.value?.phase === 'traveling' && !current.value?.chosen && !!current.value?.choices?.length)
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
  return badImages.value.has(p.url) ? '' : p.url
}
function photoStatus(p) {
  if (p.canShow === false) return '暂不可预览'
  if (p.status === 'developing') return photoSource(p) ? '景箱试印' : '显影中'
  return photoSource(p) ? '已收入相册' : '照片未能载入'
}
const PhotoFace = ({ record }) => {
  const src = photoSource(record)
  if (src) return h('img', { class: 'ij-photo-image', src, alt: [record.name, record.slot, record.caption].filter(Boolean).join(' · '), onError: onImageError, draggable: false })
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
            <li v-for="mark in marks" :key="mark.tile" :class="{ 'is-visited': stamps.has(mark.tile) }"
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
            <strong><Icon name="train" />第 <b>{{ trip.turn }}</b> / {{ trip.totalStops }} 站</strong>
            <span class="ij-remaining">{{ settled ? '已经归来' : trip.slot }}</span>
          </div>
          <div class="ij-ticket-facts">
            <span class="ij-case-weather"><Icon name="wind" />{{ trip.weather }}</span>
            <span v-if="!settled">下一站 <b>{{ countdown }}</b></span>
          </div>
        </header>
      </Transition>
      <div v-if="playing" class="ij-book-rail">
        <button type="button" class="ij-link" :disabled="busy" @click="restart()">回庭院</button>
        <nav class="ij-bookmarks" aria-label="旅行手账">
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
                <div v-if="desk" class="ij-desk-balance">
                  <span>海玻璃 <strong>{{ desk.shells }}</strong> 枚</span>
                  <button v-if="shore" type="button" class="ij-text-button" :disabled="busy" @click="harvest()">拾取岸边海玻璃 · {{ shore }} 枚</button>
                </div>
              </header>
              <div class="ij-boarding">
                <div v-if="selected" class="ij-passengers">
                  <CompanionPhoto :person="selected" class="ij-passenger-print" />
                  <div class="ij-roster-pocket">
                    <p id="ij-pick" class="ij-pick-prompt">挑选旅行的邻舍</p>
                    <fieldset class="ij-passenger-list" aria-labelledby="ij-pick" :disabled="pending">
                      <label v-for="c in characters" :key="c.name" class="ij-passenger" :class="{ 'is-selected': c.name === characterName }">
                        <input v-model="characterName" class="ij-radio" type="radio" name="ij-companion" :value="c.name">
                        <Portrait :person="c" :small="true" class="ij-passenger-avatar" />
                        <span>{{ c.name }}<small v-if="c.activeTrip" class="ij-away">旅行中</small></span><Icon v-if="c.name === characterName" name="tick" />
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
              <section v-if="desk" class="ij-packing">
                <div class="ij-pocket-head">
                  <h2 class="ij-subhead"><Icon name="bag" />行囊 <span>{{ packed.length }}/3</span></h2>
                  <button type="button" class="ij-shop-link" @click="turnPage('shop', $event.currentTarget)"><Icon name="shop" />杂货小摊</button>
                </div>
                <ol class="ij-pouch">
                  <li v-for="n in 3" :key="n">
                    <button v-if="pouch[n-1]" type="button" class="ij-pouch-slot is-packed" :disabled="busy"
                      :aria-label="'取出' + pouch[n-1].name" @click="packed.splice(n-1, 1)">
                      <Icon :name="itemIcons[pouch[n-1].id]" /><span>{{ pouch[n-1].name }}</span>
                    </button>
                    <button v-else type="button" class="ij-pouch-slot" :disabled="busy" :aria-label="'往第 ' + n + ' 格放入补给'"
                      @click="turnPage('bag', $event.currentTarget)"><span class="ij-slot-cross" aria-hidden="true">＋</span><span>放入补给</span></button>
                  </li>
                </ol>
              </section>
              <div class="ij-cover-actions">
                <button type="button" class="ij-glass ij-depart" :disabled="!selected || pending" @click="boardWithCompanion">
                  <span>{{ selected?.activeTrip ? '继续这趟旅行' : '送她出门' }}</span><Icon name="forward" />
                </button>
              </div>
              <section v-if="desk">
                <h2 class="ij-subhead">环岛图鉴 <span>{{ stampCount }}/6</span></h2>
                <ul class="ij-stamp-grid ij-desk-stamps">
                  <li v-for="mark in marks" :key="mark.tile" :class="{ 'is-collected': stamps.has(mark.tile) }">
                    <Stamp :mark="mark" /><span>{{ mark.name }}</span><small class="ij-sr">{{ stamps.has(mark.tile) ? '已点亮' : '未点亮' }}</small>
                  </li>
                </ul>
              </section>
              <section v-if="lobby?.trips?.length">
                <h2 class="ij-subhead">旅行车票</h2>
                <ul class="ij-trip-list">
                  <li v-for="ticket in lobby.trips" :key="ticket.sessionId"><button type="button" class="ij-trip-link" :disabled="busy" @click="resume(ticket.sessionId)">
                    <Icon name="tickets" /><strong>{{ ticket.companion }}</strong><span>{{ ticket.phase === 'returned' ? '已归来' : '第 ' + ticket.turn + ' / ' + ticket.totalStops + ' 站' }}</span><Icon name="forward" />
                  </button></li>
                </ul>
              </section>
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
              <Transition name="ij-exchange"><p v-if="current?.writing" class="ij-writing" role="status">正在写这一站的手记…</p></Transition>
              <div v-if="current?.chosen" class="ij-marginalia">
                <span>你的批注</span><p>{{ current.chosen.label }}</p>
                <p v-if="current.feedback?.dialogue">{{ current.feedback.dialogue }}</p>
              </div>
              <div v-else-if="current?.choices?.length" class="ij-turn-action">
                <h2 class="ij-subhead">留句话 <span>可选</span></h2>
                <div class="ij-options" aria-label="可选批注">
                  <button v-for="option in current.choices" :key="option.id" type="button" class="ij-choice"
                    :disabled="busy" @click="note(option.id)">
                    <span class="ij-choice-id">{{ option.id }}</span><span>{{ option.label }}</span>
                    <small v-if="option.toneHint">{{ option.toneHint }}</small>
                  </button>
                </div>
              </div>
            </template>

            <template v-else-if="section === 'bag' || section === 'shop'">
              <header class="ij-page-head">
                <h1 class="ij-heading ij-label-rail" data-page-focus tabindex="-1"><Icon :name="section === 'shop' ? 'shop' : 'bag'" />{{ section === 'shop' ? '杂货小摊' : '补给架' }}</h1>
                <button type="button" class="ij-icon-button" aria-label="回到庭院" @click="turnPage(null)"><Icon name="close" /></button>
              </header>
              <div class="ij-inserts" role="group" aria-label="行前整装">
                <button type="button" :aria-pressed="section === 'bag'" @click="turnPage('bag')">补给架</button>
                <button type="button" :aria-pressed="section === 'shop'" @click="turnPage('shop')">杂货小摊</button>
                <span class="ij-shelf-total">{{ section === 'shop' ? desk.shells + ' 枚海玻璃' : '行囊 ' + packed.length + ' / 3' }}</span>
              </div>
              <p v-if="section === 'bag' && !shelf.length" class="ij-empty">补给架空着，可以去小摊挑选，也可以轻装出门。</p>
              <ul class="ij-inventory">
                <li v-for="item in section === 'shop' ? items : shelf" :key="item.id" :class="{ 'is-packed': packed.includes(item.id) }">
                  <div class="ij-item-tray"><Icon :name="itemIcons[item.id]" class="ij-item-icon" /></div>
                  <div class="ij-item-body">
                    <div class="ij-item-head"><h2>{{ item.name }}</h2><span class="ij-quantity" :aria-label="'持有 ' + (desk.pantry[item.id] || 0) + ' 件'">×{{ desk.pantry[item.id] || 0 }}</span></div>
                    <ItemEffect v-if="item.effect" :text="item.effect" />
                    <button v-if="section === 'bag'" type="button" class="ij-small-action" :disabled="!canPack(item.id)"
                      @click="pack(item.id)">{{ !remaining(item.id) ? '已全部装入' : packed.length === 3 ? '行囊已满' : '放入行囊' }}</button>
                  </div>
                  <button v-if="section === 'shop'" type="button" class="ij-purchase"
                    :disabled="busy || desk.shells < item.price" @click="buy(item.id)"
                    :aria-label="item.name + '，' + item.price + ' 枚海玻璃，' + (desk.shells < item.price ? '余额不足' : '购买')">
                    <span class="ij-price"><b>{{ item.price }}</b> 海玻璃</span><span class="ij-buy">{{ desk.shells < item.price ? '余额不足' : '购买' }}</span>
                  </button>
                </li>
              </ul>
            </template>

            <template v-else-if="section === 'journal' || section === 'ending'">
              <template v-if="section === 'journal'">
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
              </template>
              <template v-else>
              <header class="ij-page-head ij-end-head">
                <h1 class="ij-heading" data-page-focus tabindex="-1">手账封底</h1>
                <span class="ij-end-count"><b>{{ stampCount }}</b>/6 枚印章</span>
              </header>
              <div class="ij-home-photo" role="img" aria-label="晚光下，随行包、贝壳与海玻璃搁在码头的木板上"></div>
              <div class="ij-end-postmarks" aria-hidden="true">
                <Stamp v-for="mark in marks" :key="mark.tile" :mark="mark" :class="{ 'is-collected': stamps.has(mark.tile) }" />
              </div>
              <div class="ij-end-entry">
                <p v-if="entry?.narration" class="ij-letter">{{ entry.narration }}</p>
                <p v-if="entry?.writing" class="ij-status" role="status">正在写下封底寄语…</p>
              </div>
              <div class="ij-signature">
                <Portrait :person="trip" :emotion="entry?.emotion" class="ij-signature-face" />
                <div><blockquote v-if="entry?.dialogue" class="ij-dialogue">{{ entry.dialogue }}</blockquote><cite>{{ trip.companion }}</cite></div>
              </div>
              <div class="ij-return-pocket">
                <strong>带回 {{ trip.reward }} 枚海玻璃</strong>
                <span v-if="trip.filmBonus">其中特选相纸纪念赏 {{ trip.filmBonus }} 枚</span>
                <span v-if="trip.newStamps?.length">新邮戳 · {{ marks.filter(m => trip.newStamps.includes(m.tile)).map(m => m.name).join('、') }}</span>
              </div>
              </template>
              <h2 class="ij-subhead">旅途留影 <span>{{ photos.length }} 张</span></h2>
              <p v-if="!photos.length" class="ij-empty"><Icon name="film" />这一趟还没有照片。</p>
              <ul v-else class="ij-album">
                <li v-for="p in photos" :key="p.id">
                  <button type="button" class="ij-print ij-album-print" :data-status="p.status" :disabled="p.canShow === false"
                    :aria-label="p.name + ' · ' + photoStatus(p)" :aria-haspopup="p.url || p.status !== 'developing' ? 'dialog' : undefined" @click="openPhoto(p, $event.currentTarget)">
                    <span class="ij-print-window"><PhotoFace :record="p" /></span>
                  </button>
                  <p v-if="!p.framed || !photoSource(p)" class="ij-photo-note">{{ p.name }} · {{ p.slot }}</p>
                </li>
              </ul>
              <section v-if="section === 'journal' && trip.entries?.length" class="ij-stop-entries">
                <h2 class="ij-subhead">沿途手记 <span>{{ trip.entries.length }} 站</span></h2>
                <ol>
                  <li v-for="record in trip.entries" :key="record.turn">
                    <details>
                      <summary><strong>{{ record.name }}</strong><small>第 {{ record.turn }} 站 · {{ record.slot }}</small></summary>
                      <p v-if="record.narration">{{ record.narration }}</p>
                      <blockquote v-if="record.dialogue">“{{ record.dialogue }}”</blockquote>
                      <p v-if="record.note">{{ record.note }}</p>
                      <p v-if="record.choice" class="ij-record-choice">你的批注 · {{ record.choice }}</p>
                      <p v-if="record.writing" class="ij-writing">这一页还在续写…</p>
                    </details>
                  </li>
                </ol>
              </section>
              <div v-if="section === 'ending'" class="ij-end-actions">
                <p class="ij-album-state" role="status">{{ trip.bookUrl ? '手账封底已自动收入相册' : '正在收存手账封底…' }}</p>
                <button type="button" class="ij-glass" :disabled="busy" @click="restart()">回到庭院整理行囊<Icon name="forward" /></button>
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
          <button type="button" class="ij-link" :disabled="busy || settled" @click="returnHome()">接她归来</button>
        </div>
      </Transition>
    </Teleport>

    <Transition name="ij-light" @enter="openDialog" @after-leave="returnFromPhoto">
      <dialog v-if="preview" ref="lightbox" class="ij-lightbox" aria-labelledby="ij-photo-name"
        @keydown.esc.stop @cancel.prevent="dismissPhoto" @click.self="dismissPhoto">
        <article class="ij-photo-sheet ij-folio">
          <header class="ij-photo-head"><h2 id="ij-photo-name">旅途留影</h2>
            <button type="button" class="ij-icon-button" aria-label="关闭照片" @click="dismissPhoto"><Icon name="close" /></button>
          </header>
          <figure class="ij-enlarged">
            <div class="ij-enlarged-mount">
              <PhotoFace :record="preview" />
            </div>
            <figcaption>
              <span v-if="previewEntry?.dialogue">{{ previewEntry.dialogue }}</span>
              <span v-if="!preview.framed && preview.caption && preview.caption !== preview.name">{{ preview.caption }}</span>
              <small>{{ [!preview.framed && preview.name, !preview.framed && preview.slot, previewEntry?.weather, photoStatus(preview)].filter(Boolean).join(' · ') }}</small>
            </figcaption>
          </figure>
        </article>
      </dialog>
    </Transition>
  </main>
</template>
