<template>
  <aside ref="panel" class="room-now" aria-label="房间现况">
    <header>
      <div class="room-line">
        <span class="day-label">{{ address }} · 房间现况</span>
        <span class="time" role="status"><i :class="{ live: status === 'live' }"></i>{{ status === 'live' || (room.userHome != null && life.people.length === 1) ? clock : messages[status] }}</span>
      </div>
      <h4>{{ room.name }}</h4>
      <div v-if="room.memberIds.includes('user')" class="room-line">
        <span>{{ room.userHome ? '我在家' : '我已外出' }}</span>
        <linshe-button variant="chip" size="sm" :disabled="busy" @click="emit('presence')">{{ room.userHome ? '外出' : '回家' }}</linshe-button>
      </div>
      <div class="room-line">
        <span>{{ status === 'live' || room.userHome != null ? life.summary : '暂无实时位置' }}</span>
        <linshe-button v-if="active && active.id !== 'user'" size="sm" variant="chip" @click="showSky = true">
          记忆星空
        </linshe-button>
        <span v-else>{{ life.people.length }} 位住户</span>
      </div>
    </header>
    <KeyRack :people="life.people" :selected="selected" @select="inspect" />
    <div class="people" ref="list">
      <div v-if="!life.people.length" class="vacant">这里还没有住户</div>
      <div
        v-for="person in life.people"
        :key="person.id"
        class="entry"
        role="button"
        tabindex="0"
        :data-person="person.id"
        :class="{ selected: person.id === selected }"
        :aria-expanded="person.id === selected"
        @click="choose(person.id)"
        @keydown.space.prevent="choose(person.id)"
        @keydown.enter.prevent="choose(person.id)"
      >
        <div class="person">
          <img v-if="person.avatar" class="avatar" :src="person.avatar" alt="" />
          <span v-else class="avatar">{{ person.name.slice(0, 1) }}</span>
          <div class="identity">
            <div class="room-line">
              <strong>{{ person.name }}</strong>
              <span class="badge" :class="person.state">{{ person.label }}</span>
            </div>
            <div class="details">
              {{ person.id === 'user' ? '手动设置' : person.woken ? '临时醒来 · 原定' : ''
              }}{{ person.id === 'user' ? '' : person.activity || (status === 'live' ? '暂无日程' : messages[status]) }}
            </div>
          </div>
        </div>
        <div v-if="person.trace" class="trace"><i :style="{ background: person.color }"></i>{{ person.trace }}</div>
        <div v-if="person.location || person.start" class="where">
          <span v-if="person.start" class="hours">{{ person.start }}–{{ person.end }}</span>
          <span>{{ person.location || '地点未明' }}</span>
        </div>
        <div v-if="person.id === selected" class="detail">
          {{
            person.id === 'user' ? '在家状态由我手动设置。' : person.state === 'pending'
              ? '新的房间安排将在下轮全体日程中生效。'
              : person.woken
                ? '临时醒来，原日程仍在睡眠时段。'
                : person.description || person.activity || '暂无更多活动信息'
          }}
        </div>
      </div>
    </div>
    <div class="footnote">点名牌、拖鞋或住户查看详情。</div>
  </aside>
  <MemorySky v-if="showSky && active" v-model="showSky" :initial="{ cid: 'char_' + active.id, name: active.name }" />
</template>
<script setup>
import { ref, watch, nextTick, defineAsyncComponent, computed } from 'vue'
import LinsheButton from '../ui/LinsheButton.vue'
import KeyRack from './KeyRack.vue'
const props = defineProps({
  room: Object,
  address: String,
  life: Object,
  selected: [Number, String],
  busy: Boolean,
  status: String,
  clock: String,
})
const emit = defineEmits(['select', 'presence'])
const MemorySky = defineAsyncComponent(() => import('../memorySky/MemorySky.vue'))
const showSky = ref(false)
const active = computed(() => props.life.people.find(p => p.id === props.selected))
watch(() => props.selected, () => { showSky.value = false })
const messages = { loading: '正在同步', disabled: '日程已关闭', offline: '同步中断，稍后重试' }
const list = ref(null),
  panel = ref(null)
function inspect(id) {
  if (id === props.selected) reveal(id)
  else emit('select', id)
}
function choose(id) {
  emit('select', props.selected === id ? null : id)
}
async function reveal(id) {
  if (!id) return
  await nextTick()
  const entry = list.value?.querySelector('[data-person="' + id + '"]')
  if (!entry) return
  const scroller = list.value.scrollHeight > list.value.clientHeight ? list.value : panel.value
  const box = entry.getBoundingClientRect(),
    bounds = scroller.getBoundingClientRect()
  if (box.top < bounds.top || box.bottom > bounds.bottom) scroller.scrollTop += box.top - bounds.top - 4
}
watch(() => props.selected, reveal)
</script>
<style scoped>
.room-now {
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  border: 1px solid var(--residence-candy-edge);
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  overflow: hidden;
  font-size: var(--fs-base);
  color: var(--text-primary);
}
header {
  padding: 12px 15px 10px;
  background: var(--residence-candy-face);
  border-bottom: 1px solid var(--residence-candy-edge);
}
h4 {
  font-size: var(--fs-xl);
  line-height: 1.45;
  margin: 4px 0;
  overflow-wrap: anywhere;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.room-line,
.where,
.person,
.time {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.room-line,
.where {
  justify-content: space-between;
}
header .room-line,
.where,
.footnote {
  color: var(--residence-muted);
  font-size: var(--fs-sm);
}
.day-label {
  font-weight: 650;
  color: var(--residence-candy-ink);
}
.time,
.hours {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.time i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
}
.time i.live {
  background: var(--success, #549476);
}
.room-now > .rack {
  margin: 9px 9px 0;
  flex-shrink: 0;
}
.trace {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--fs-sm);
  margin-top: 7px;
  color: var(--residence-muted);
}
.trace i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex: none;
}
.people {
  min-height: 0;
  flex: 1;
  overflow: auto;
  overscroll-behavior: contain;
  padding: 2px 10px 10px;
}
.entry {
  border-radius: var(--radius-md);
  border: 1px solid var(--border);
  padding: 12px 12px 10px;
  margin-bottom: 9px;
  cursor: pointer;
  background: var(--bg-primary);
  transition:
    background 0.3s,
    border-color 0.3s;
}
.entry:hover,
.entry.selected {
  border-color: var(--accent);
  background: var(--residence-candy-face);
}
.avatar {
  width: 44px;
  height: 44px;
  object-fit: cover;
  flex: none;
  background: var(--bg-sunken);
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-size: var(--fs-lg);
}
.identity {
  flex: 1;
  min-width: 0;
}
strong,
.details,
.where span:last-child {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.badge {
  font-size: var(--fs-sm);
  background: var(--bg-sunken);
  color: var(--text-secondary);
  border-radius: var(--radius-full);
  padding: 3px 8px;
  white-space: nowrap;
}
.badge.awake,
.badge.sleep,
.badge.private {
  background: var(--residence-candy-face);
  color: var(--residence-candy-ink);
}
.details {
  font-size: var(--fs-base);
  margin-top: 4px;
}
.where {
  margin-top: 10px;
  padding-top: 8px;
  border-top: 1px solid var(--border);
}
.detail,
.vacant,
.footnote {
  font-size: var(--fs-sm);
  line-height: 1.65;
  overflow-wrap: anywhere;
}
.detail {
  margin-top: 9px;
  color: var(--residence-muted);
}
.vacant {
  padding: 24px;
  text-align: center;
}
.footnote {
  padding: 8px 12px;
  border-top: 1px solid var(--border);
}
@media (max-width: 767px), (max-height: 680px) {
  .room-now {
    overflow: auto;
    overscroll-behavior: contain;
  }
  .room-now > * {
    flex: none;
  }
  .people {
    overflow: visible;
  }
  .room-now > .rack {
    margin-top: 6px;
  }
  .footnote {
    display: none;
  }
}
@media (max-width: 767px) {
  header {
    padding: 9px 14px;
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 6px;
  }
  h4 {
    font-size: var(--fs-md);
    margin: 0;
    white-space: nowrap;
    display: block;
    text-overflow: ellipsis;
  }
  header .room-line:first-child {
    grid-column: 1/-1;
  }
  .people {
    padding: 7px;
  }
  .entry {
    padding: 8px 10px;
  }
  .where {
    margin-top: 6px;
    padding-top: 5px;
  }
  .footnote {
    padding: 5px 10px;
  }
}
</style>
