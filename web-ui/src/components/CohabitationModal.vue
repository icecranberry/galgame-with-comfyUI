<template>
  <linshe-modal :model-value="modelValue" title="宿舍安排" :before-close="beforeClose" full :transition-ms="300" body-class="cohabitation-body" @update:model-value="emit('update:modelValue', $event)">
    <template #header-extra><span class="residence-count">房间 <b>{{ rooms.length }}</b></span></template>
    <div class="residence-content">
      <CollapseTransition :show="pendingChanges">
        <div class="residence-notice" @transitionend.self="alignAfterNotice">
          <div class="residence-notice-card" role="status">
            <span class="residence-notice-icon" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg></span>
            <p>角色安排在下次全体日程更新时生效，我的入住即时生效</p>
          </div>
        </div>
      </CollapseTransition>
    <div class="residence-layout" :class="{ 'with-building': showBuilding, 'is-inside': inside }" :aria-busy="busy || loading">
      <section class="residence-main" aria-label="房间">
        <div class="residence-toolbar">
          <linshe-tabs v-model="view" class="residence-views" :options="viewOptions" size="sm" aria-label="房间视图">
            <template #option="{ option }">
              <span class="residence-view-label">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path :d="option.icon" />
                </svg>
                {{ option.label }}
              </span>
            </template>
          </linshe-tabs>
          <div v-if="selected && !inside" class="selection-status" role="status">
            <span>{{ selected.display_name }} · {{ showBuilding ? '点窗户或房间入住' : '选择房间' }}</span>
            <linshe-button variant="link" tone="muted" size="sm" @click="selectedId = null">取消</linshe-button>
          </div>
          <linshe-switch v-if="inside && currentRoom?.userHome" v-model="joinShot" on-text="我也入镜" off-text="我也入镜" aria-label="我也入镜" />
          <linshe-button
            v-if="inside && currentRoom" variant="primary" size="sm" touch-target :disabled="busy"
            aria-label="拍照" title="拍照" @click="camera.open(currentRoom.id, currentRoom.name, !!currentRoom.userHome && joinShot)"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true">
              <path d="M4 7h3l2-3h6l2 3h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
            <span class="residence-create-label">拍照</span>
          </linshe-button>
          <linshe-button
            v-if="showBuilding && !inside" variant="primary" size="sm" touch-target :disabled="busy"
            aria-label="新建房间" title="新建房间" @click="create(selectedId)"
            @dragover.prevent="over($event, 'new')" @dragleave="leave" @drop.prevent="drop($event, 'new')"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M8 2v12M2 8h12" />
            </svg>
            <span class="residence-create-label">{{ dragTarget === 'new' ? '松开入住' : '新建房间' }}</span>
          </linshe-button>
        </div>
        <div v-if="loading" class="residence-empty" role="status">正在加载房间…</div>
        <div v-else-if="loadError" class="residence-empty" role="alert">
          <span>{{ loadError }}</span><linshe-button size="sm" @click="load">重试</linshe-button>
        </div>
        <div v-else class="residence-workspace">
          <Transition name="residence-title" @before-leave="keepViewSize">
            <ResidenceBuilding
              v-if="showBuilding" v-model:split="split" v-model:preview-id="previewId" :rooms="rooms" :active-id="activeRoomId" :busy="busy"
              :lives="lives" :weather="weather" :inside="inside" :clock="clock" :focused="personId" :placing="!!selected"
              @activate="activateFloor" @focus-room="focusRoom" @place="drop" @inspect="toggleInside" @focus-person="personId = $event"
            />
          </Transition>
          <div v-show="!inside" ref="roomList" class="residence-scroll">
            <TransitionGroup name="residence" tag="div" class="residence-grid">
              <section
                v-for="(room, index) in rooms" :key="room.id" class="residence-room" :data-room="room.id"
                :class="{ 'is-target': dragTarget === room.id, 'has-selection': selected && !busy, 'is-current': showBuilding && activeRoomId === room.id, 'is-preview': showBuilding && previewId === room.id }"
                @pointerenter="previewRoom($event, room.id)" @pointerleave="previewId = null"
                @click="showBuilding && !selected && toggleInside(room.id)" @focusin="activeRoomId = room.id"
                @dragover.prevent="over($event, room.id)" @dragleave="leave" @drop.prevent="drop($event, room.id)"
              >
                <header class="residence-heading">
                  <span
                    v-if="showBuilding" class="residence-emblem residence-number" role="button" tabindex="0"
                    :aria-label="`定位到${room.name} · ${roomAddress(index, rooms.length, split)}`"
                    @click.stop="focusRoom(room.id)"
                    @keydown.enter.prevent="focusRoom(room.id)" @keydown.space.prevent="focusRoom(room.id)"
                  >{{ roomAddress(index, rooms.length, split) }}</span>
                  <span v-else class="residence-emblem" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7M5 9v11h14V9M9 20v-7h6v7" /></svg>
                  </span>
                  <div class="residence-name-area">
                    <Transition name="residence-title" mode="out-in" @after-enter="focusName">
                      <div v-if="editingId === room.id" key="editing" class="residence-name-editor" @click.stop>
                        <linshe-input
                          :ref="el => { if (el) nameEditor = el }" v-model="draftNames[room.id]" size="sm" maxlength="60"
                          :aria-label="`${room.name}的名称`" :disabled="busy" :invalid="Boolean(nameErrors[room.id])"
                          :aria-describedby="nameErrors[room.id] ? `residence-error-${room.id}` : undefined"
                          @blur="rename(room)" @keydown.enter="finishName($event)" @keydown.esc.stop.prevent="cancelRename(room)"
                        />
                        <span v-if="nameErrors[room.id]" :id="`residence-error-${room.id}`" class="residence-name-error" role="alert">{{ nameErrors[room.id] }}</span>
                      </div>
                      <!-- 原位编辑的标题热区：保留正文门牌样式，不另做一套表单按钮。 -->
                      <div
                        v-else key="title" class="residence-title" role="button" tabindex="0" :aria-disabled="busy"
                        :aria-label="`修改${room.name}的名称`" title="点击修改名称"
                        @click.stop="beginRename(room)" @keydown.enter.prevent="beginRename(room)" @keydown.space.prevent="beginRename(room)"
                      >
                        <span class="residence-title-text">{{ room.name }}</span>
                        <svg class="residence-edit-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m14 5 5 5M4 20l5-1L20 8a3.5 3.5 0 0 0-5-5L4 14z" /></svg>
                      </div>
                    </Transition>
                  </div>
                  <span class="residence-delete-action" @click.stop>
                  <linshe-button variant="link" tone="muted" size="sm" touch-target :hover-motion="false" :disabled="busy" :aria-label="`删除${room.name}，成员移回未安排`" title="删除房间" @click="remove(room)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5m4-5v5" /></svg>
                  </linshe-button>
                  </span>
                </header>
                <div
                  class="residence-occupants" role="button" tabindex="0"
                  :aria-label="selected ? `将选中的角色移入${room.name}` : showBuilding ? `进入${room.name}` : room.name"
                  :aria-disabled="busy || (!selected && !showBuilding)" :class="{ 'can-place': selected && !busy }"
                  @click.stop="activateFloor(room.id)" @keydown.enter.self.prevent="activateFloor(room.id)" @keydown.space.self.prevent="activateFloor(room.id)"
                >
                  <div
                    v-for="character in roomCharacters(room)" :key="character.id" class="resident-avatar"
                    :class="{ 'is-selected': selectedId === character.id, 'is-disabled': busy }"
                    role="button" tabindex="0" :draggable="!busy" :aria-disabled="busy" :aria-pressed="selectedId === character.id" :aria-label="`选择${character.display_name}`"
                    @dragstart="startDrag($event, character.id)" @dragend="dragTarget = null" @click.stop="select(character.id)" @keydown.enter.stop.prevent="select(character.id)" @keydown.space.stop.prevent="select(character.id)"
                  >
                    <span class="resident-portrait"><img v-if="character.avatar_path" :src="character.avatar_path" alt="" draggable="false" /><span v-else class="resident-fallback">{{ character.display_name.slice(0, 1) }}</span></span>
                    <span class="resident-name">{{ character.display_name }}</span>
                  </div>
                  <span v-if="!room.memberIds.length" class="residence-drop-label">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>
                    {{ selected ? '安置到这里' : '拖入头像' }}
                  </span>
                </div>
                <footer class="residence-room-footer">
                  <span>{{ room.memberIds.length }} 人</span>
                  <span v-if="dragTarget === room.id" class="residence-drop-state">松开入住</span>
                  <template v-else-if="showBuilding">
                    <span class="room-summary">
                      <span class="room-light" :class="lives.get(room.id)?.light"></span>
                      {{ status === 'live' || room.userHome != null ? lives.get(room.id)?.summary : statusLabel[status] }}
                    </span>
                    <linshe-button
                      size="sm" variant="chip" :active="room.id === activeRoomId" :disabled="busy"
                      :aria-label="'进入' + room.name" @click.stop="toggleInside(room.id)"
                    >
                      进屋
                      <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="m6 3 5 5-5 5" />
                      </svg>
                    </linshe-button>
                  </template>
                </footer>
              </section>
              <div
                v-if="!showBuilding || !rooms.length" key="new" class="residence-new" role="button" tabindex="0" :aria-disabled="busy" :class="{ 'is-target': dragTarget === 'new', 'is-disabled': busy }"
                aria-label="新建房间，拖入头像可同时入住" @click="create(selectedId)" @keydown.enter.prevent="create(selectedId)" @keydown.space.prevent="create(selectedId)"
                @dragover.prevent="over($event, 'new')" @dragleave="leave" @drop.prevent="drop($event, 'new')"
              >
                <span class="residence-new-icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M12 4v16M4 12h16" /></svg></span>
                <span>{{ dragTarget === 'new' ? '松开新建并入住' : '新建房间' }}</span>
              </div>
            </TransitionGroup>
          </div>
        </div>
      </section>
      <RoomNow
        v-if="inside && currentRoom" :key="currentRoom.id" :room="currentRoom" :life="lives.get(currentRoom.id)"
        :busy="busy" @presence="setPresence" :selected="personId" :status="status" :clock="clock"
        :address="roomAddress(rooms.indexOf(currentRoom), rooms.length, split)" @select="personId = $event"
      />
      <aside
        v-else
        class="residence-pool" :class="{ 'is-target': dragTarget === 'pool' }" aria-label="未安排角色"
        @dragover.prevent="over($event, 'pool')" @dragleave="leave" @drop.prevent="drop($event, null)"
      >
        <div class="residence-pool-heading">
          <h4 class="residence-section-title">未安排 <span class="residence-pool-count">{{ unassigned.length }}</span></h4>
          <p class="residence-description"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7h.01" /></svg><span>我的入住即时生效，角色的分房安排随下次全体日程更新生效。</span></p>
          <linshe-button v-if="selected && assignedIds.has(selectedId)" variant="link" tone="muted" size="sm" :disabled="busy" @click="moveSelected(null)">移出房间</linshe-button>
        </div>
        <p class="residence-guide"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3" /></svg><span>拖动头像到房间，也可点选安排</span></p>
        <div class="residence-pool-avatars">
          <div
            v-for="character in unassigned" :key="character.id" class="resident-avatar"
            :class="{ 'is-selected': selectedId === character.id, 'is-disabled': busy }"
            role="button" tabindex="0" :draggable="!busy" :aria-disabled="busy" :aria-pressed="selectedId === character.id" :aria-label="`选择${character.display_name}`"
            @dragstart="startDrag($event, character.id)" @dragend="dragTarget = null" @click="select(character.id)" @keydown.enter.prevent="select(character.id)" @keydown.space.prevent="select(character.id)"
          >
            <span class="resident-portrait"><img v-if="character.avatar_path" :src="character.avatar_path" alt="" draggable="false" /><span v-else class="resident-fallback">{{ character.display_name.slice(0, 1) }}</span></span>
            <span class="resident-name">{{ character.display_name }}</span>
          </div>
          <span v-if="!loading && !unassigned.length" class="residence-pool-empty">都已安排妥当</span>
        </div>
      </aside>
    </div>
    </div>
  </linshe-modal>
  <ResidencePhoto ref="camera" />
</template>

<script setup>
import { userAvatar } from '../userConfig.js'
import LinsheSwitch from './ui/LinsheSwitch.vue'
import { computed, inject, nextTick, onBeforeUnmount, ref, shallowRef, watch } from 'vue'
import CollapseTransition from './CollapseTransition.vue'
import LinsheModal from './ui/LinsheModal.vue'
import LinsheButton from './ui/LinsheButton.vue'
import LinsheInput from './ui/LinsheInput.vue'
import LinsheTabs from './ui/LinsheTabs.vue'
import RoomNow from './residence/RoomNow.vue'
import ResidencePhoto from './residence/ResidencePhoto.vue'
import { useResidenceActivity } from './residence/useResidenceActivity.js'
import ResidenceBuilding from './residence/ResidenceBuilding.vue'
import { roomAddress } from './residence/floorPlan.js'
import * as api from '../api/index.js'
import { onEvent } from '../stores/unifiedStream.js'

const props = defineProps({ modelValue: Boolean })
const emit = defineEmits(['update:modelValue', 'room-count-change'])
const toast = inject('toast', null)
const camera = ref(null)
const rooms = ref([]), characters = ref([]), draftNames = ref({}), nameErrors = ref({})
const selectedId = ref(null), dragTarget = ref(null), editingId = ref(null)
const nameEditor = shallowRef(null)
const busy = ref(false), loading = ref(false), loadError = ref('')
const pendingChanges = ref(false)
const view = ref('building'), split = ref(true), activeRoomId = ref(null), roomList = ref(null)
const previewId = ref(null), personId = ref(null)
const showBuilding = computed(() => view.value !== 'list' && !loading.value && !loadError.value)
const inside = computed(() => view.value === 'inside')
const joinShot = ref(false)
async function setPresence() {
  const room = currentRoom.value
  if (room && await mutate(() => api.setUserPresence(room.id, !room.userHome))) joinShot.value = false
}
const currentRoom = computed(() => rooms.value.find(room => room.id === activeRoomId.value))
const viewOptions = computed(() => [
  {
    value: 'building', label: inside.value ? '返回公寓' : '3D 公寓',
    icon: inside.value ? 'M20 12H4m7-7-7 7 7 7' : 'm12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10',
  },
  { value: 'list', label: '房间列表', icon: 'M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1' },
  {
    value: 'inside', label: '房间内景', disabled: busy.value || loading.value || !!loadError.value || !currentRoom.value,
    icon: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  },
])
const { lives, status, clock, weather } = useResidenceActivity(
  computed(() => props.modelValue && showBuilding.value && rooms.value.length > 0), rooms, characters,
)
const statusLabel = { loading: '同步中', offline: '日程未同步', disabled: '日程已关闭' }
function toggleInside(id) {
  if (busy.value || !showBuilding.value || !rooms.value.length) return
  if (id != null) activeRoomId.value = id
  view.value = inside.value ? 'building' : 'inside'
}
function beforeClose(reason) {
  if (reason === 'escape' && inside.value) {
    toggleInside()
    return false
  }
  return true
}
watch(activeRoomId, () => { personId.value = null; joinShot.value = false })
watch(view, next => {
  previewId.value = null
  personId.value = null
  if (next === 'inside') selectedId.value = null
  else joinShot.value = false
  if (next === 'building' && activeRoomId.value != null) focusRoom(activeRoomId.value)
})
function previewRoom(event, id) {
  if (showBuilding.value && !busy.value && event.pointerType !== 'touch') previewId.value = id
}
function keepViewSize(element) {
  element.style.width = element.offsetWidth + 'px'
  element.style.height = element.offsetHeight + 'px'
}
async function focusRoom(id) {
  activeRoomId.value = id
  await nextTick()
  const list = roomList.value
  const card = list?.querySelector(`[data-room="${id}"]`)
  if (!card || !showBuilding.value || inside.value) return
  const top = card.offsetTop - list.scrollTop
  if (top < 0 || top + card.offsetHeight > list.clientHeight) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollTo({ top: card.offsetTop - 4, behavior: reduced ? 'instant' : 'smooth' })
  }
}
// The pending banner reduces the scroll viewport after the save completes.
function alignAfterNotice(event) {
  if (pendingChanges.value && showBuilding.value && activeRoomId.value != null && event.propertyName === 'max-height') {
    focusRoom(activeRoomId.value)
  }
}
function activateFloor(id) {
  if (busy.value || inside.value) return
  if (!selected.value) {
    if (showBuilding.value) toggleInside(id)
    return
  }
  focusRoom(id)
  moveSelected(id)
}
let pendingRequest = 0
let pendingRefreshQueued = false
const assignedIds = computed(() => new Set(rooms.value.flatMap(r => r.memberIds)))
const residentNameCollator = new Intl.Collator('zh-CN-u-co-pinyin', { sensitivity: 'base', numeric: true })
const unassigned = computed(() => characters.value
  .filter(c => !assignedIds.value.has(c.id))
  .sort((a, b) => a.id === 'user' ? -1 : b.id === 'user' ? 1 : residentNameCollator.compare(a.display_name, b.display_name)))
const selected = computed(() => characters.value.find(c => c.id === selectedId.value))
const roomCharacters = room => characters.value.filter(c => room.memberIds.includes(c.id))
function applyRooms(next) {
  const index = rooms.value.findIndex(room => room.id === activeRoomId.value)
  rooms.value = next.map(room => ({ ...room, name: room.name === '新居室' ? '新房间' : room.name }))
  if (!rooms.value.some(room => room.id === activeRoomId.value)) {
    activeRoomId.value = rooms.value[Math.max(0, Math.min(index, rooms.value.length - 1))]?.id ?? null
  }
  emit('room-count-change', rooms.value.length)
  for (const room of rooms.value) if (!nameErrors.value[room.id]) draftNames.value[room.id] = room.name
}
async function load() {
  pendingRequest++
  loading.value = true; loadError.value = ''
  try { const data = await api.getCohabitation(); characters.value = [{ id: 'user', display_name: '我', avatar_path: userAvatar.value }, ...data.characters]; applyRooms(data.rooms); pendingChanges.value = Boolean(data.pendingChanges) }
  catch (error) { loadError.value = error.message }
  finally {
    loading.value = false
    if (pendingRefreshQueued) refreshPendingChanges()
    if (activeRoomId.value != null) focusRoom(activeRoomId.value)
  }
}
watch(() => props.modelValue, open => {
  if (open) load()
  else {
    joinShot.value = false
    if (inside.value) view.value = 'building'
    previewId.value = null
    personId.value = null
    selectedId.value = null
    dragTarget.value = null
    editingId.value = null
  }
}, { immediate: true })
async function refreshPendingChanges() {
  if (!props.modelValue) return
  if (busy.value || loading.value) { pendingRefreshQueued = true; return }
  pendingRefreshQueued = false
  const request = ++pendingRequest
  try {
    const data = await api.getCohabitation()
    if (props.modelValue && request === pendingRequest) pendingChanges.value = Boolean(data.pendingChanges)
  } catch { /* 读取失败保留已知状态，重新打开时再读取。 */ }
}
const unsubscribeBatch = onEvent('schedule_reset_progress', data => {
  if (data.phase === 'complete' && data.status === 'done') refreshPendingChanges()
})
const unsubscribeConnected = onEvent('connected', refreshPendingChanges)
onBeforeUnmount(() => { pendingRequest++; unsubscribeBatch(); unsubscribeConnected() })
function select(id) { if (!busy.value) selectedId.value = selectedId.value === id ? null : id }
function startDrag(event, id) {
  if (busy.value) { event.preventDefault(); return }
  selectedId.value = id
  event.dataTransfer.setData('application/x-linshe-character', String(id)); event.dataTransfer.effectAllowed = 'move'
}
function over(event, target) {
  if (!busy.value && [...event.dataTransfer.types].includes('application/x-linshe-character')) dragTarget.value = target
}
function leave(event) { if (!event.currentTarget.contains(event.relatedTarget)) dragTarget.value = null }
async function mutate(action, { clearSelection = false } = {}) {
  if (busy.value || loading.value) return false
  pendingRequest++
  busy.value = true
  try {
    const data = await action()
    applyRooms(data.rooms)
    pendingChanges.value = Boolean(data.pendingChanges)
    if (clearSelection) selectedId.value = null
    if (data.id != null) focusRoom(data.id)
    return true
  }
  catch (error) { toast?.(error.message, 'error'); return false }
  finally { busy.value = false; dragTarget.value = null; if (pendingRefreshQueued) refreshPendingChanges() }
}
async function create(id = null) {
  await mutate(() => api.createResidence({ name: '宿舍', ...(id ? { characterId: id } : {}) }), { clearSelection: true })
}
async function moveSelected(roomId) {
  if (!selectedId.value) return
  if (await mutate(() => api.moveResidenceMember(selectedId.value, roomId), { clearSelection: true }) && roomId != null) focusRoom(roomId)
}
async function drop(event, roomId) {
  dragTarget.value = null
  const rawId = event.dataTransfer.getData('application/x-linshe-character')
  const id = rawId === 'user' ? rawId : Number(rawId)
  if (!characters.value.some(c => c.id === id) || busy.value) return
  selectedId.value = id
  if (roomId === 'new') await create(id)
  else await moveSelected(roomId)
}
function focusName() { if (editingId.value !== null) { nameEditor.value?.focus(); nameEditor.value?.select() } }
async function beginRename(room) {
  if (busy.value) return
  if (!nameErrors.value[room.id]) draftNames.value[room.id] = room.name
  editingId.value = room.id
  await nextTick(); focusName()
}
function finishName(event) { if (!event.isComposing) { event.preventDefault(); event.target.blur() } }
function cancelRename(room) {
  editingId.value = null
  draftNames.value[room.id] = room.name
  nameErrors.value[room.id] = ''
}
async function rename(room) {
  if (editingId.value !== room.id || busy.value) return
  const name = (draftNames.value[room.id] || '').trim()
  if (name === room.name) { editingId.value = null; return }
  if (!name) { nameErrors.value[room.id] = '名称不能为空'; return }
  nameErrors.value[room.id] = ''
  if (await mutate(() => api.renameResidence(room.id, name))) editingId.value = null
  else nameErrors.value[room.id] = '未保存，请重试'
}
async function remove(room) { await mutate(() => api.deleteResidence(room.id)) }
</script>

<style scoped>
:global(.cohabitation-body) { display: flex; flex-direction: column; overflow: hidden; }
.residence-content {
  --residence-muted: color-mix(in srgb, var(--text-primary) 48%, var(--text-secondary));
  --residence-line: color-mix(in srgb, var(--border-strong) 75%, var(--border));
  --residence-candy-edge: color-mix(in srgb, var(--accent-hover) 52%, var(--bg-secondary));
  --residence-candy-lip: color-mix(in srgb, var(--accent-hover) 62%, var(--bg-secondary));
  --residence-candy-highlight: color-mix(in srgb, var(--accent-light) 30%, var(--bg-secondary));
  --residence-candy-face: color-mix(in srgb, var(--accent) 14%, var(--bg-secondary));
  --residence-candy-ink: color-mix(in srgb, var(--accent) 22%, var(--text-primary));
  display: flex; flex-direction: column; flex: 1; min-height: 0; color: var(--text-primary);
}
.residence-description { display: flex; align-items: flex-start; justify-content: flex-end; gap: 6px; flex: 1 1 200px; min-width: 0; margin: 0; color: var(--text-secondary); font-size: var(--fs-sm); line-height: 1.6; }
.residence-description svg { flex-shrink: 0; margin-top: 2px; }
.residence-description span { max-width: 30em; text-wrap: pretty; }
.residence-notice { flex-shrink: 0; padding: 0 2px 16px; }
.residence-notice-card { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border: 1.5px solid var(--residence-candy-edge); border-radius: var(--radius-lg); background: color-mix(in srgb, var(--accent) 23%, var(--bg-secondary)); box-shadow: 0 3px 0 var(--residence-candy-lip), inset 0 1px 0 var(--residence-candy-highlight); }
.residence-notice-icon { display: grid; place-items: center; flex: 0 0 34px; height: 34px; border-radius: var(--radius-md); color: var(--on-accent); background: var(--accent); box-shadow: var(--shadow-hard-sm); }
.residence-notice p { margin: 0; color: var(--text-primary); font-size: var(--fs-md); font-weight: 600; line-height: 1.6; }
.residence-layout {
  display: grid; grid-template-columns: minmax(0, 1fr) minmax(340px, 38%); gap: 28px;
  flex: 1; min-height: 0;
}
.residence-main { min-width: 0; min-height: 0; display: flex; flex-direction: column; padding: 4px 0; }
.residence-workspace, .residence-scroll { min-width: 0; min-height: 0; flex: 1; }
.residence-workspace { display: flex; position: relative; }
.residence-workspace > .residence-title-leave-active { position: absolute; top: 0; left: 0; z-index: 1; pointer-events: none; }
.residence-scroll { position: relative; overflow: auto; padding: 4px 6px 8px; overscroll-behavior: contain; }
.residence-views { flex: none; margin-right: auto; }
.residence-view-label { display: inline-flex; align-items: center; gap: 5px; }
.room-light { display: inline-block; margin-right: 4px; width: 8px; height: 8px; border-radius: 50%; background: var(--border-strong); }
.room-light.on { background: var(--accent); box-shadow: 0 0 6px var(--accent); }
.room-light.dim { background: var(--residence-candy-ink); opacity: .6; }
.room-summary { display: flex; align-items: center; gap: 3px; margin-left: auto; }
.room-summary .room-light { flex: none; }
.residence-layout.with-building { grid-template-columns: minmax(0, 1fr) minmax(255px, 28%); gap: 18px; }
.with-building .residence-workspace { display: grid; grid-template-columns: minmax(0, 1fr) minmax(248px, 42%); gap: 10px; }
.with-building .residence-grid { grid-template-columns: minmax(0, 1fr); gap: 13px; }
.with-building .residence-heading { padding: 6px 9px 6px 10px; gap: 8px; min-height: 54px; align-items: center; }
.with-building .residence-occupants { min-height: 84px; padding: 12px 9px 6px; gap: 6px 3px; }
.with-building .residence-room-footer { padding: 2px 12px 8px; min-height: 24px; }
.with-building .residence-occupants .resident-avatar { width: 63px; gap: 6px; }
.with-building .residence-occupants :is(.resident-portrait, .resident-portrait img, .resident-fallback) { width: 45px; height: 45px; }
.with-building .residence-number { width: auto; min-width: 34px; padding-inline: 7px; font-size: var(--fs-sm); font-weight: 700; cursor: pointer; font-variant-numeric: tabular-nums; }
.with-building .residence-room.is-current { outline: 2px solid var(--accent); outline-offset: 1px; }
.with-building .residence-room.is-current .residence-heading { background: color-mix(in srgb, var(--accent) 24%, var(--bg-secondary)); }
.with-building .residence-room,
.with-building .residence-occupants[aria-disabled="false"] { cursor: pointer; }
.with-building .residence-title { width: fit-content; max-width: 100%; }
.with-building .residence-room.is-preview::before {
  opacity: 1;
  box-shadow: 0 0 0 2px var(--accent), var(--shadow-sm);
}
.with-building .residence-room:has(.residence-occupants:active):not(:has(.resident-avatar:active)) {
  transform: translateY(1px) scale(.99);
}
.with-building .residence-room.is-target { outline: 3px solid var(--accent); }
.residence-toolbar, .residence-pool-heading { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 38px; margin-bottom: 16px; }
.residence-toolbar { flex: none; min-height: 44px; container-type: inline-size; }
@container (max-width: 374px) {
  .residence-view-label svg { display: none; }
}
@container (max-width: 296px) {
  .residence-create-label { display: none; }
}
.residence-section-title { margin: 0; display: flex; align-items: center; gap: 10px; font-size: var(--fs-lg); font-weight: 650; line-height: 1.5; }
.selection-status { display: flex; align-items: center; justify-content: flex-end; gap: 12px; min-width: 0; font-size: var(--fs-base); line-height: 1.5; color: var(--residence-muted); }
.selection-status > span { white-space: nowrap; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.residence-count { color: color-mix(in srgb, var(--text-primary) 48%, var(--text-secondary)); font-size: var(--fs-base); }
.residence-count b { margin-left: 6px; color: var(--text-primary); font-weight: 600; }
.residence-pool-count { display: inline-flex; align-items: center; justify-content: center; min-width: 28px; padding: 2px 8px; border-radius: var(--radius-full); background: var(--residence-candy-face); color: var(--residence-candy-ink); font-size: var(--fs-base); font-weight: 600; line-height: 1.5; font-variant-numeric: tabular-nums; }
.residence-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr)); gap: 20px; }
.residence-room {
  position: relative; isolation: isolate; display: flex; flex-direction: column; min-width: 0;
  border: 1.5px solid var(--residence-candy-edge); border-radius: var(--radius-lg); background: var(--bg-secondary);
  box-shadow: 0 3px 0 var(--residence-candy-lip); transition: transform var(--dur-interaction) var(--ease-standard);
}
.residence-room::before, .residence-new::before {
  content: ''; position: absolute; inset: -1px; z-index: -1; border-radius: inherit; pointer-events: none; opacity: 0;
  box-shadow: var(--shadow-sm), inset 0 0 0 1px var(--border-strong); transition: opacity var(--dur-interaction) var(--ease-standard);
}
.residence-room:hover::before, .residence-room:focus-within::before, .residence-new:hover::before, .residence-new:focus-visible::before { opacity: 1; }
.residence-room:hover, .residence-new:hover { transform: translateY(-2px); }
.residence-heading {
  display: flex; align-items: flex-start; gap: 10px; min-height: 64px; padding: 12px 12px 10px 16px;
  background: var(--residence-candy-face); border-radius: calc(var(--radius-lg) - 2px) calc(var(--radius-lg) - 2px) 0 0;
  border-bottom: 1px solid color-mix(in srgb, var(--accent-hover) 24%, var(--bg-secondary));
}
.residence-emblem { display: grid; place-items: center; flex-shrink: 0; width: 34px; height: 34px; margin-block: 4px; border: 1px solid var(--accent); border-radius: var(--radius-md); color: var(--on-accent); background: var(--accent); box-shadow: var(--shadow-hard-sm); }
.residence-name-area { flex: 1; min-width: 0; }
.residence-title { display: flex; align-items: center; gap: 8px; min-height: 44px; cursor: text; text-align: left; border-radius: var(--radius-sm); }
.residence-title-text { min-width: 0; overflow-wrap: anywhere; font-size: var(--fs-lg); font-weight: 600; line-height: 1.5; }
.residence-edit-icon { flex-shrink: 0; color: var(--residence-muted); }
.residence-delete-action { display: inline-flex; flex-shrink: 0; }
.residence-edit-icon, .residence-delete-action { transition: opacity var(--dur-interaction) var(--ease-standard); }
@media (hover: hover) and (pointer: fine) {
  .residence-edit-icon, .residence-delete-action { opacity: 0; }
  .residence-delete-action { pointer-events: none; }
  .residence-room:hover .residence-edit-icon, .residence-room:focus-within .residence-edit-icon,
  .residence-room:hover .residence-delete-action, .residence-room:focus-within .residence-delete-action { opacity: 1; pointer-events: auto; }
}
.residence-title[aria-disabled="true"] { cursor: default; opacity: .6; }
.residence-name-editor { display: flex; flex-direction: column; justify-content: center; min-height: 42px; gap: 6px; }
.residence-name-editor > :first-child { width: 100%; }
.residence-name-error { color: color-mix(in srgb, var(--danger) 70%, var(--text-primary)); font-size: var(--fs-base); line-height: 1.5; }
.residence-occupants { display: flex; flex-wrap: wrap; align-content: flex-start; gap: 12px 8px; min-height: 130px; flex: 1; padding: 18px 16px 8px; text-align: left; cursor: default; border-radius: 0 0 var(--radius-lg) var(--radius-lg); }
.residence-occupants.can-place { cursor: pointer; }
.resident-avatar { position: relative; width: 72px; display: flex; flex-direction: column; align-items: center; gap: 9px; padding: 5px 2px; text-align: center; cursor: grab; border-radius: var(--radius-md); transition: transform var(--dur-interaction) var(--ease-standard); }
.resident-avatar:hover { transform: translateY(-2px); }
.resident-avatar:active { cursor: grabbing; }
.resident-portrait { position: relative; display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; }
.resident-portrait::after { content: ''; position: absolute; inset: -4px; border: 2px solid var(--border-strong); border-radius: inherit; opacity: 0; transition: opacity var(--dur-interaction) var(--ease-standard), transform var(--dur-interaction) var(--ease-standard); transform: scale(.92); }
.resident-avatar:hover .resident-portrait::after { opacity: 1; transform: scale(1); }
.resident-avatar.is-selected .resident-portrait::after { border-color: var(--accent); opacity: 1; transform: scale(1); }
.resident-avatar.is-selected .resident-portrait::before { content: '✓'; position: absolute; right: -5px; bottom: -2px; z-index: 1; display: grid; place-items: center; width: 20px; height: 20px; border-radius: 50%; background: var(--text-primary); color: var(--bg-secondary); font-size: var(--fs-sm); font-weight: 700; }
.resident-avatar img, .resident-fallback { width: 56px; height: 56px; border-radius: 50%; object-fit: cover; background: var(--bg-sunken); box-shadow: var(--shadow-xs); }
.resident-fallback { display: grid; place-items: center; color: var(--residence-muted); font-size: var(--fs-lg); }
.resident-name { width: 100%; font-size: var(--fs-base); line-height: 1.5; overflow-wrap: anywhere; }
.residence-room-footer { display: flex; align-items: center; justify-content: space-between; min-height: 30px; gap: 12px; padding: 0 18px 12px; color: var(--residence-muted); font-size: var(--fs-base); line-height: 1.5; font-variant-numeric: tabular-nums; }
.residence-drop-state { color: var(--text-primary); font-weight: 600; }
.residence-new {
  position: relative; isolation: isolate; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px;
  min-height: 226px; border: 1.5px dashed var(--residence-candy-edge); border-radius: var(--radius-lg);
  background: color-mix(in srgb, var(--accent) 6%, var(--bg-secondary)); color: var(--residence-candy-ink); font-size: var(--fs-md); font-weight: 600; text-align: center; cursor: pointer;
  transition: transform var(--dur-interaction) var(--ease-standard);
}
.residence-new-icon { display: grid; place-items: center; width: 48px; height: 48px; border: 1px solid var(--accent-hover); border-radius: var(--radius-lg); color: var(--bg-secondary); background: var(--grad-cel); box-shadow: 0 3px 0 var(--btn-lip), inset 0 1px 0 var(--accent-light); }
.residence-new-hint { font-size: var(--fs-base); font-weight: 400; color: var(--residence-muted); }
.residence-new:active { transform: translateY(1px) scale(.99); }
.residence-room.is-target, .residence-new.is-target, .residence-pool.is-target { outline: 2px solid var(--accent); outline-offset: 2px; }
.residence-room.is-target::before, .residence-new.is-target::before { opacity: 1; box-shadow: var(--shadow-sm), inset 0 0 0 1px var(--accent); }
.residence-drop-label { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; color: var(--residence-muted); font-size: var(--fs-base); line-height: 1.6; margin: auto; padding: 8px 0; }
.residence-drop-label svg { opacity: .65; }
.residence-pool { display: flex; flex-direction: column; min-width: 0; min-height: 0; padding: 16px 18px 8px; border: 1px solid var(--residence-candy-edge); border-radius: var(--radius-lg); background: color-mix(in srgb, var(--accent) 6%, var(--bg-secondary)); }
.residence-pool-heading { flex-shrink: 0; flex-wrap: wrap; margin-bottom: 14px; min-height: 28px; }
.residence-pool-heading > .residence-section-title { flex-shrink: 0; }
.residence-guide { display: flex; flex-shrink: 0; align-items: flex-start; gap: 8px; margin: 0; padding-top: 12px; border-top: 1px solid var(--residence-line); color: var(--text-primary); font-size: var(--fs-base); line-height: 1.6; }
.residence-guide svg { flex-shrink: 0; margin-top: 1px; color: var(--residence-candy-ink); }
.residence-pool-avatars { display: grid; grid-template-columns: repeat(auto-fill, minmax(72px, 1fr)); align-content: start; justify-items: center; gap: 18px 8px; overflow: auto; padding: 18px 4px 12px; margin-top: 4px; }
.residence-pool-empty { grid-column: 1/-1; padding: 28px 0; color: var(--residence-muted); font-size: var(--fs-base); line-height: 1.6; text-align: center; }
.residence-empty { display: flex; align-items: center; justify-content: center; gap: 12px; min-height: 200px; color: var(--residence-muted); font-size: var(--fs-md); line-height: 1.6; }
.is-disabled { cursor: default; opacity: .6; }
.residence-move, .residence-enter-active, .residence-leave-active, .residence-title-enter-active, .residence-title-leave-active { transition: opacity var(--dur-interaction) var(--ease-standard), transform var(--dur-interaction) var(--ease-standard); }
.residence-enter-from, .residence-leave-to { opacity: 0; transform: translateY(8px); }
.residence-title-enter-from, .residence-title-leave-to { opacity: 0; transform: translateY(2px); }
@media (max-width: 1050px) and (min-width: 768px) {
  .residence-layout { grid-template-columns: minmax(0, 1fr) minmax(300px, 40%); gap: 20px; }
}
@media (max-width: 1040px) {
  .with-building .residence-workspace { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(140px, 48%) minmax(100px, 1fr); }
  .residence-layout.with-building { gap: 12px; }
  .with-building .residence-toolbar { gap: 6px; margin-bottom: 8px; }
  .with-building .selection-status { gap: 4px; }
}
@media (max-width: 767px) {
  .residence-content { overflow-y: auto; overscroll-behavior: contain; }
  .residence-layout, .residence-layout.with-building { grid-template-columns: minmax(0, 1fr); grid-template-rows: minmax(175px, 1fr) minmax(190px, 37dvh); gap: 12px; }
  .residence-layout.with-building { grid-template-rows: minmax(316px, 1fr) minmax(153px, 26dvh); }
  .with-building .residence-workspace { gap: 6px; grid-template-rows: minmax(130px, 1fr) minmax(138px, 40%); }
  .with-building .residence-pool { padding: 9px 10px 6px; min-height: 0; }
  .with-building .residence-pool-heading { gap: 5px; margin-bottom: 2px; }
  .with-building .residence-description { display: none; }
  .with-building .residence-guide { font-size: var(--fs-sm); margin: 0; padding-top: 4px; }
  .with-building .residence-pool-avatars { margin-top: 0; padding-block: 6px; grid-template-columns: repeat(auto-fill,minmax(57px,1fr)); gap: 8px 2px; }
  .with-building .residence-pool :is(.resident-portrait, .resident-avatar img, .resident-fallback) { width: 42px; height: 42px; }
  .with-building .residence-pool .resident-avatar { width: 100%; }
  .residence-notice { padding-bottom: 8px; }
  .residence-notice-card { padding: 6px 9px; gap: 8px; }
  .residence-notice p { font-size: var(--fs-sm); }
  .residence-notice-icon { flex-basis: 26px; height: 26px; }
  .with-building .selection-status { order: 1; flex-basis: 100%; min-height: 24px; }
  .with-building .residence-heading { min-height: 45px; padding-block: 2px; }
  .with-building .residence-room-footer { min-height: 17px; padding: 1px 10px 4px; font-size: var(--fs-sm); }
  .with-building .residence-occupants { min-height: 70px; padding-block: 6px 4px; }
  .with-building .residence-occupants :is(.resident-portrait, .resident-portrait img, .resident-fallback) { width: 38px; height: 38px; }
  .residence-toolbar { flex-wrap: wrap; column-gap: 4px; }
  .selection-status { justify-content: flex-start; }
  .residence-grid { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .residence-heading { padding-left: 12px; }
  .residence-occupants { min-height: 110px; padding: 14px 12px 8px; }
  .residence-new { min-height: 150px; gap: 10px; }
  .residence-pool { min-height: 0; padding: 14px 12px 8px; }
  .residence-pool-heading { margin-bottom: 10px; }
  .residence-guide { margin-bottom: 8px; }
  .residence-pool .resident-avatar { gap: 6px; }
  .residence-pool-avatars { min-height: 0; gap: 8px; padding: 10px 4px 8px; }
}
.is-inside .residence-workspace { display: flex; }
.is-inside .residence-workspace > :first-child { flex: 1; }
@media (max-width: 767px) {
  .residence-layout.with-building.is-inside { grid-template-rows: minmax(240px, 1fr) minmax(214px, 48%); }
}
</style>
