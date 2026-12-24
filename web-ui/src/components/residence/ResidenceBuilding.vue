<template>
  <section class="building" aria-label="宿舍楼" :class="{ 'is-night': night, 'is-interior': inside, 'is-wet': sky.rain, 'is-cold': sky.snow }">
    <div
      ref="host"
      class="building-view"
      :class="{ 'can-pick': previewId != null && !inside && !busy }"
      role="group"
      :tabindex="fallback ? -1 : 0"
      :aria-hidden="fallback"
      :aria-label="
        inside ? '左右键转动房间，上下键切换房间，回车返回公寓' : '左右键旋转公寓，上下键选房，回车' + floorAction
      "
      @keydown.left.prevent="scene?.rotate(-0.14)"
      @keydown.right.prevent="scene?.rotate(0.14)"
      @keydown.up.prevent="navigate(1)"
      @keydown.down.prevent="navigate(-1)"
      @keydown.enter.prevent="inside ? emit('inspect') : activate(current?.id)"
      @keydown.space.prevent="activate(current?.id)"
      @pointermove="pointFloor"
      @pointerleave="clearPreview"
      @pointercancel="clearPreview"
      @dragover="onDragOver($event)"
      @dragleave="leave"
      @drop.prevent="onDrop($event)"
    >
      <div v-show="!fallback && !inside" ref="marker" class="building-markers" :class="{ 'is-drop': hovering }">
        <svg
          v-if="outlined" class="floor-outline" :class="{ 'is-hot': previewId === outlined.id || hovering }"
          width="100%" height="100%" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"
        >
          <defs>
            <mask :id="glowMask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
              <rect width="100%" height="100%" fill="white" />
              <path :d="outlined.path" fill="black" />
            </mask>
          </defs>
          <g :key="outlined.id" class="floor-frame">
            <g :mask="`url(#${glowMask})`">
              <path class="floor-glow" :d="outlined.path" />
            </g>
            <path class="floor-rim" :d="outlined.path" />
            <path class="floor-edge" :d="outlined.path" />
          </g>
        </svg>
        <div
          v-for="room in pins" :key="room.id"
          class="building-marker" :style="{ '--marker-x': room.x + 'px', top: room.y + 'px' }"
          :class="{ 'is-current': room.id === current?.id, 'is-preview': room.id === previewId }"
        >
          <div
            v-if="room.id === current?.id"
            class="room-plaque" :class="{ 'is-disabled': busy }" role="button" :tabindex="busy ? -1 : 0" :aria-disabled="busy"
            :aria-label="plaqueAction" :title="plaqueAction"
            @click="!$event.detail && activate(room.id)"
          >
            <svg class="plaque-key" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="16" cy="8" r="5.5" />
              <path d="M12 12 3 21m2-2 2.5 2.5M8 16l2 2" />
            </svg>
            <span class="room-plaque-name">{{ current.name }}</span>
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <path d="m6 3 5 5-5 5" />
            </svg>
          </div>
        </div>
      </div>
    </div>
    <div v-if="fallback && !inside" class="flat-view">
      <div v-for="(group, i) in plan.groups" :key="i" class="flat-wing">
        <div
          v-for="room in [...group].reverse()"
          :key="room.id"
          role="button"
          tabindex="0"
          class="flat-floor"
          :class="{ lit: room.life.light !== 'off', current: room.id === activeId }"
          @dragover="onDragOver($event, room.id)"
          @dragleave="leave"
          @drop.prevent="onDrop($event, room.id)"
          @click="activate(room.id)"
          @keydown.enter.prevent="activate(room.id)"
          @keydown.space.prevent="activate(room.id)"
        >
          {{ addressFor(room.id) }} {{ names.get(room.id) }}
        </div>
        <span>公共厨房</span>
      </div>
    </div>
    <div v-if="fallback && inside" class="room-plan">
      <span>房间概况 · {{ activeLife?.summary }}</span>
      <div class="room-beds">
        <span
          v-for="p in activeLife?.people"
          :key="p.id"
          :class="{ housed: p.state === 'awake' || p.state === 'sleep' }"
          >{{ p.name }} · {{ p.label }}</span>
      </div>
    </div>
    <div v-if="inside && !fallback" class="window-bar">
      <linshe-select v-model="mode" size="sm" :options="weatherOptions" aria-label="窗外天气" />
      <linshe-button size="sm" variant="chip" :active="closeUp" @click="closeUp = !closeUp">
        {{ closeUp ? '全景' : '窗边' }}
      </linshe-button>
      <linshe-button size="sm" variant="chip" :active="windowState.open" @click="changeWindow({ open: !windowState.open })">
        {{ windowState.open ? '关窗' : '开窗' }}
      </linshe-button>
      <linshe-button size="sm" variant="chip" @click="toggleCurtains">
        {{ parted ? '合帘' : '拉开' }}
      </linshe-button>
      <linshe-button size="sm" variant="chip" :active="lit" :aria-pressed="lit" @click="changeWindow({ lamp: !lit })">台灯</linshe-button>
      <linshe-button size="sm" variant="icon" title="恢复日程与预报" aria-label="恢复日程与预报" @click="resetWindow">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 11a9 9 0 1 1 2 7M3 5v6h6" />
        </svg>
      </linshe-button>
    </div>
    <linshe-button v-if="mode !== 'auto' && !inside" class="preview-end" size="sm" @click="mode = 'auto'">
      {{ sky.text }}预览 · 恢复预报
    </linshe-button>
    <div class="building-controls">
      <div v-if="rooms.length > 6 && !inside" class="building-option">
        <linshe-tabs
          :model-value="split ? 'split' : 'single'"
          size="sm"
          :options="modes"
          aria-label="宿舍布局"
          @update:model-value="emit('update:split', $event === 'split')"
        />
      </div>
      <span v-else class="building-hint">{{
        fallback
          ? inside
            ? '住户日程'
            : '平面楼层图'
          : inside
            ? closeUp ? '拖动左右窗帘 · 轻点玻璃开关窗' : '拖动帘布 · 轻点玻璃开窗 · 点物件看日程'
            : rooms.length ? `单击楼层${floorAction} · 拖动旋转` : '拖动旋转'
      }}</span>
      <div v-if="rooms.length" class="building-info">
        <linshe-button variant="icon" size="sm" touch-target aria-label="上一间" @click="navigate(-1)">
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path d="m15 5-7 7 7 7" />
          </svg>
        </linshe-button>
        <span class="building-name" aria-live="polite">{{ hovering ? '松开入住' : address }} {{ current?.name }}</span>
        <linshe-button variant="icon" size="sm" touch-target aria-label="下一间" @click="navigate(1)">
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path d="m9 5 7 7-7 7" />
          </svg>
        </linshe-button>
      </div>
      <span v-else class="building-empty">一楼 · 公共厨房</span>
    </div>
  </section>
</template>
<script setup>
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useId, watch } from 'vue'
import LinsheButton from '../ui/LinsheButton.vue'
import LinsheSelect from '../ui/LinsheSelect.vue'
import { atmosphere, conditions, roomSettings, saveSettings } from './weather.js'
import LinsheTabs from '../ui/LinsheTabs.vue'
import { floorPlan, roomAddress } from './floorPlan.js'
const props = defineProps({
  rooms: { type: Array, required: true },
  activeId: Number,
  previewId: Number,
  split: Boolean,
  busy: Boolean,
  inside: Boolean,
  placing: Boolean,
  clock: String,
  weather: Object,
  focused: [Number, String],
  lives: { type: Map, required: true },
})
const emit = defineEmits(['activate', 'focus-room', 'place', 'update:split', 'update:previewId', 'inspect', 'focus-person'])
const modes = [
  { value: 'split', label: '分栋' },
  { value: 'single', label: '单栋' },
]
const host = ref(null),
  marker = ref(null),
  fallback = ref(false),
  hoverId = ref(null)
const night = computed(() => {
  const hour = props.clock ? Number(props.clock.slice(0, 2)) : new Date().getHours()
  return hour >= 18 || hour < 6
})
const hovering = computed(() => hoverId.value != null)
const floorAction = computed(() => props.placing ? '入住' : '进屋')
const current = computed(
  () => props.rooms.find((room) => room.id === (hoverId.value ?? props.activeId)) ?? props.rooms[0],
)
const plaqueAction = computed(() => (props.placing ? '入住' : '进入') + (current.value?.name ?? ''))
const pins = shallowRef([])
const glowMask = `floor-glow-${useId()}`
const outlined = computed(() =>
  pins.value.find((pin) => pin.id === (hoverId.value ?? props.previewId)) ??
  pins.value.find((pin) => pin.id === current.value?.id),
)
const names = computed(() => new Map(props.rooms.map((room) => [room.id, room.name])))
const activeLife = computed(() => props.lives.get(current.value?.id))
const mode = ref('auto')
const closeUp = ref(false)
const overrides = ref({})
const sky = computed(() => atmosphere(props.weather, mode.value))
const weatherOptions = computed(() => conditions.map(({ value, label }) => ({
  value,
  label: value === 'auto'
    ? props.weather ? '预报 · ' + [props.weather.text, props.weather.wind].filter(Boolean).join(' ') : '暂无预报'
    : '预览 · ' + label,
})))
function settingsFor(id) {
  return { ...roomSettings(id, props.lives.get(id)?.light === 'dim'), ...overrides.value[id] }
}
const windowState = computed(() => settingsFor(current.value?.id))
const lit = computed(() => windowState.value.lamp ?? !!activeLife.value?.awake.some(p => p.reading))
const parted = computed(() => windowState.value.left + windowState.value.right >= 1)
function changeWindow(patch) {
  const id = current.value?.id
  if (id == null) return
  overrides.value[id] = patch ? { ...overrides.value[id], ...patch } : {}
  saveSettings(id, patch)
}
function toggleCurtains() {
  const opening = Number(!parted.value)
  changeWindow({ left: opening, right: opening })
}
function resetWindow() {
  mode.value = 'auto'
  changeWindow(null)
}
watch(() => props.inside, () => { closeUp.value = false })
const plan = computed(() => ({
  ...floorPlan(props.rooms, current.value?.id, props.split, props.lives),
  inside: props.inside,
  life: activeLife.value,
  focused: props.focused,
  clock: props.clock,
  sky: sky.value,
  settingsFor,
  windowState: windowState.value,
  closeUp: closeUp.value,
}))
const address = computed(() => addressFor(current.value?.id))
function addressFor(id) {
  const index = props.rooms.findIndex((room) => room.id === id)
  return roomAddress(index, props.rooms.length, props.split)
}
function navigate(step) {
  if (!props.rooms.length) return
  const i = props.rooms.findIndex((room) => room.id === props.activeId)
  emit('focus-room', props.rooms[(i + step + props.rooms.length) % props.rooms.length].id)
}
function activate(id) {
  if (id != null && !props.busy && !props.inside) emit('activate', id)
}
function clearPreview() {
  if (props.previewId != null) emit('update:previewId', null)
}
function pointFloor(e) {
  if (props.inside || props.busy || e.buttons || e.pointerType === 'touch') return clearPreview()
  const id = marker.value.contains(e.target) ? current.value.id : scene?.pick(e.clientX, e.clientY) ?? null
  if (id !== props.previewId) emit('update:previewId', id)
}
function onDragOver(e, flatRoom) {
  if (props.inside || props.busy || !e.dataTransfer.types.includes('application/x-linshe-character')) return
  hoverId.value = flatRoom ?? scene?.pick(e.clientX, e.clientY) ?? null
  if (hovering.value) {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }
}
function leave(e) {
  if (!e.currentTarget.contains(e.relatedTarget)) hoverId.value = null
}
function onDrop(e, flatRoom) {
  if (props.inside) return
  const id = flatRoom ?? scene?.pick(e.clientX, e.clientY)
  hoverId.value = null
  if (id != null && !props.busy) emit('place', e, id)
}
function clearHover() {
  hoverId.value = null
}
let scene,
  disposed = false
onMounted(async () => {
  window.addEventListener('dragend', clearHover)
  try {
    const { mountApartment } = await import('./apartmentScene.js')
    if (disposed) return
    scene = mountApartment(host.value, marker.value, {
      onSelect: (id) => props.inside ? emit('focus-person', id) : activate(id),
      onLoss: (unavailable) => { fallback.value = unavailable },
      onWindow: changeWindow,
      onProject: (floors) => { pins.value = floors },
    })
    scene.update(plan.value)
  } catch (error) {
    if (disposed) return
    scene?.dispose()
    scene = null
    fallback.value = true
    console.warn('3D 宿舍不可用，切换到平面楼层图', error)
  }
})
watch(plan, (state) => scene?.update(state))
onBeforeUnmount(() => {
  disposed = true
  window.removeEventListener('dragend', clearHover)
  scene?.dispose()
})
</script>
<style scoped>
.building {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-width: 0;
  min-height: 0;
  background: var(--bg-sunken);
  border-radius: var(--radius-lg);
  user-select: none;
  box-shadow: var(--shadow-sm);
}
.building::before,
.building::after {
  content: '';
  position: absolute;
  inset: -6px;
  pointer-events: none;
  z-index: -1;
}
.building::before {
  background: url('./coast.webp') center / cover;
  filter: blur(3px);
}
.building::after {
  background: linear-gradient(#ffc4826b, #edab7524 56%, #12223766);
}
.building.is-night::after {
  background: linear-gradient(#142d5766, #06162655 56%, #051126aa);
}
.building.is-wet::after { background: linear-gradient(#12203e88, #23345777 60%, #13204088); }
.building.is-cold::after { background: linear-gradient(#b8d7f588, #a5c8e455); }
.preview-end {
  position: absolute;
  left: 9px;
  bottom: 57px;
  z-index: 1;
}
.building-view {
  position: absolute;
  inset: 0 0 40px;
  touch-action: none;
  cursor: grab;
}
.building:has(.building-option) .building-view {
  top: 38px;
}
.building-view.can-pick {
  cursor: pointer;
}
.building-view:active {
  cursor: grabbing;
}
.building-view:focus-visible {
  outline-offset: -3px;
}
.building-view :deep(canvas) {
  display: block;
}
.building-info,
.building-option,
.building-empty {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-full);
  box-shadow: var(--shadow-sm);
  font-weight: 600;
}
.building-markers {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  opacity: 0;
  transition: opacity var(--dur-interaction) var(--ease-standard);
}
.floor-outline {
  position: absolute;
  inset: 0;
  --edge-width: 2px;
  --edge-color: color-mix(in srgb, var(--accent-2-light) 70%, var(--on-accent));
}
[data-compact] .floor-outline {
  --edge-width: 1.3px;
}
.floor-frame {
  animation: frame-in var(--dur-interaction) var(--ease-out);
}
.floor-glow {
  stroke: var(--accent-2);
  filter: blur(var(--edge-width));
  opacity: 0;
  animation: expand-glow 2.4s var(--ease-standard);
}
.floor-rim {
  stroke: var(--accent-hover);
  stroke-width: calc(var(--edge-width) * 2);
}
.floor-edge {
  stroke: var(--edge-color);
  stroke-width: var(--edge-width);
}
.floor-outline.is-hot {
  --edge-color: color-mix(in srgb, var(--fun-gold) 60%, var(--on-accent));
}
.floor-outline.is-hot .floor-glow {
  stroke: var(--fun-gold);
}
.building-view.can-pick:active .floor-edge {
  stroke: var(--on-accent);
}
@keyframes frame-in {
  from { opacity: .4; }
  to { opacity: 1; }
}
@keyframes expand-glow {
  0% { stroke-width: var(--edge-width); opacity: 0; }
  32% { stroke-width: calc(var(--edge-width) * 4); opacity: .75; }
  90%, 100% { stroke-width: calc(var(--edge-width) * 8); opacity: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .floor-frame, .floor-glow { animation: none; }
  .floor-glow { display: none; }
}
.building-marker {
  position: absolute;
  left: var(--marker-x);
  display: flex;
  align-items: center;
  width: max-content;
  transform: translate(-50%, -50%);
  filter: drop-shadow(0 2px 2px color-mix(in srgb, var(--cel-outline) 35%, transparent));
}
.building-marker.is-current {
  max-width: min(13em, calc(var(--marker-x) - 8px));
  transform: translate(-100%, -50%);
  z-index: 1;
  font-size: var(--fs-md);
}
.room-plaque {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  padding: 5px 6px 5px 8px;
  cursor: pointer;
  pointer-events: auto;
  text-align: left;
  background: color-mix(in srgb, var(--on-accent) 90%, var(--town-paper-line));
  color: var(--town-paper-ink);
  border: 1.5px solid var(--town-paper-ink);
  border-radius: var(--radius-md);
  box-shadow: 0 2px 0 var(--town-paper-line);
  font-weight: 700;
  line-height: 1.4;
  transition: transform var(--dur-interaction) var(--ease-standard);
}
.room-plaque[aria-disabled="true"],
.is-drop .room-plaque {
  pointer-events: none;
}
.room-plaque:active {
  transform: translateY(2px) scale(.96);
}
.room-plaque svg {
  flex: none;
  color: var(--accent-hover);
}
.room-plaque-name {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.building-marker.is-current::before,
.building-marker::after {
  content: '';
  flex: none;
  order: 1;
}
.building-marker.is-current::before {
  width: 12px;
  height: 2px;
  background: var(--on-accent);
}
.building-marker::after {
  width: 7px;
  height: 7px;
  background: var(--town-paper-ink);
  border: 2px solid var(--on-accent);
  border-radius: 50%;
  transition: transform var(--dur-interaction) var(--ease-spring);
}
.building-marker.is-current::after {
  margin-right: -5px;
}
.building-marker.is-current::after,
.building-marker.is-preview::after {
  background: var(--accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 38%, transparent);
}
.building-marker.is-preview::after {
  transform: scale(1.35);
}
.building-marker.is-preview .room-plaque,
.room-plaque:focus-visible,
.is-drop .room-plaque {
  border-color: var(--accent);
  box-shadow: 0 2px 0 var(--accent-hover), 0 0 0 4px color-mix(in srgb, var(--accent) 32%, transparent);
}
/* 窄屏让门牌贴住楼层，长名称也不越过画布左边缘。 */
[data-compact] .building-marker.is-current {
  left: 0;
  transform: translate(max(6px, calc(var(--marker-x) - 50%)), -50%);
  max-width: min(8em, 40%);
  font-size: var(--fs-sm);
}
[data-compact] .building-marker::after {
  width: 5px;
  height: 5px;
  border-width: 1.5px;
}
[data-compact] .plaque-key,
[data-compact] .building-marker.is-current::before,
[data-compact] .building-marker.is-current::after {
  display: none;
}
[data-compact] .room-plaque {
  padding: 2px 3px 2px 6px;
  gap: 1px;
  border-radius: var(--radius-sm);
}
.building-info,
.building-empty,
.building-option {
  left: 50%;
  transform: translateX(-50%);
  background: var(--modal-bg);
  max-width: calc(100% - 16px);
  backdrop-filter: blur(12px);
  color: var(--text-primary);
  border: 1px solid var(--border);
  font-size: var(--fs-base);
}
.building-info,
.building-empty {
  bottom: 7px;
  gap: 10px;
  width: max-content;
  padding: 3px 5px;
}
.building-empty {
  padding: 7px 15px;
}
.building-name {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-align: center;
  min-width: 0;
}
.building-hint {
  position: absolute;
  top: 12px;
  left: 14px;
  color: white;
  text-shadow: 0 1px 5px #102038bb;
  font-size: var(--fs-sm);
  pointer-events: none;
}
.building-option {
  top: 6px;
  border-radius: var(--radius-md);
}
.flat-view {
  position: absolute;
  inset: 8px 6px 53px;
  display: flex;
  gap: 8px;
  align-items: flex-end;
  justify-content: center;
  overflow: auto;
}
.building:has(.building-option) .flat-view {
  top: 45px;
}
.flat-wing {
  display: grid;
  max-height: 100%;
  min-width: 0;
  overflow: auto;
  gap: 2px;
  padding: 5px;
  border-radius: var(--radius-md);
  background: var(--bg-secondary);
  font-size: var(--fs-sm);
  text-align: center;
}
.flat-floor {
  padding: 7px 10px;
  cursor: pointer;
  border-radius: var(--radius-sm);
  background: var(--bg-sunken);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-height: 32px;
}
.flat-floor.lit {
  background: var(--residence-candy-face);
}
.flat-floor.current {
  box-shadow: inset 0 0 0 2px var(--accent);
}
@media (max-width: 1040px) {
  .building-controls {
    position: absolute;
    inset: 0 7px 0 auto;
    width: 114px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }
  .building-hint {
    position: static;
    display: block;
    max-width: 6em;
    text-align: center;
    text-wrap: balance;
    line-height: 1.6;
  }
  .building-info,
  .building-empty,
  .building-option {
    position: static;
    transform: none;
    max-width: 100%;
    box-sizing: border-box;
    border-radius: var(--radius-md);
  }
  .building-view,
  .building:has(.building-option) .building-view,
  .flat-view,
  .building:has(.building-option) .flat-view {
    inset: 0 124px 0 0;
  }
  .building-info {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2px;
    padding: 5px;
    justify-items: center;
    width: 100%;
  }
  .building-name {
    font-size: var(--fs-sm);
    grid-row: 1;
    grid-column: 1 / -1;
    max-width: 100%;
  }
  .building-empty {
    font-size: var(--fs-sm);
    padding: 6px 9px;
  }
  .flat-floor {
    font-size: var(--fs-sm);
    padding-inline: 3px;
  }
}
.room-plan {
  position: absolute;
  inset: 48px 10% 65px;
  display: grid;
  align-content: center;
  gap: 13px;
  color: var(--text-primary);
  border-radius: var(--radius-md);
  background: var(--modal-bg);
  padding: 14px;
  font-size: var(--fs-base);
  text-align: center;
  overflow: auto;
}
.room-beds {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
}
.room-beds span {
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  padding: 10px 12px;
}
.room-beds .housed {
  background: var(--residence-candy-face);
}
.window-bar {
  position: absolute;
  top: 7px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 3px;
  width: max-content;
  max-width: calc(100% - 12px);
  padding: 4px 6px;
  border-radius: var(--radius-lg);
  background: var(--modal-bg);
  backdrop-filter: blur(14px);
  box-shadow: var(--shadow-sm);
  z-index: 1;
}
.window-bar :deep(.ls-select-wrapper) { width: 147px; min-width: 70px; }
.window-bar :deep(.ls-btn) { white-space: nowrap; flex-shrink: 0; padding: 5px 7px; }
.is-interior .building-hint {
  top: 54px;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  background: #101a2c80;
  border-radius: var(--radius-full);
  padding: 6px 12px;
}
.is-interior .building-view {
  inset: 58px 0 43px;
}
@media (max-width: 1040px) {
  .window-bar { gap: 0; padding: 3px; }
  .window-bar :deep(.ls-btn) { padding: 5px; }
  .is-interior .building-view { top: 42px; }
}
@media (max-width: 1040px) {
  .is-interior .building-controls {
    inset: auto 0 6px;
    width: 100%;
    pointer-events: none;
  }
  .is-interior .building-info {
    display: flex;
    width: max-content;
    padding: 2px 4px;
    border-radius: var(--radius-full);
    max-width: 95%;
    pointer-events: auto;
  }
  .is-interior .building-hint {
    display: none;
  }
  .is-interior .building-name {
    flex: 1;
    padding: 0 9px;
  }
  .is-interior .building-info > :is(:first-child, :last-child) {
    flex: none;
  }
}
</style>
