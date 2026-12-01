<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { LIFE_STATS, lineLabels, loveLabel, talentEffects } from './engine.js'

const props = defineProps({ life: Object, talents: Array })
const order = ['chr', 'int', 'str', 'mny', 'spr']
const left = computed(() => Math.max(0, props.life.lifespan - props.life.age))
const roles = computed(() => lineLabels(props.life))
// The last change of each attribute floats beside its value for a moment, so a year's effect reads at a glance.
const moved = ref({})
let clearTimer
watch(() => [props.life.seed, props.life.loop, ...order.map(key => props.life.stats[key]), props.life.lifespan], (now, before) => {
  if (!before || now[0] !== before[0] || now[1] !== before[1]) return
  const next = {}
  ;[...order, 'lif'].forEach((key, index) => {
    const delta = now[index + 2] - before[index + 2]
    if (delta) next[key] = delta
  })
  if (!Object.keys(next).length) return
  moved.value = next
  clearTimeout(clearTimer)
  clearTimer = setTimeout(() => { moved.value = {} }, 1600)
})
const talentRow = ref(null)
const detail = ref(null)
const open = ref('')
const opened = computed(() => props.talents?.find(t => t.id === open.value))
let pinned = ''
function closeTalent() {
  open.value = pinned = ''
}
function toggleTalent(id) {
  open.value = pinned = pinned === id ? '' : id
}
function leaveTalent(event) {
  if (event.pointerType !== 'mouse' || talentRow.value?.contains(event.relatedTarget) || detail.value?.contains(event.relatedTarget)) return
  if (!talentRow.value?.querySelector(':focus-visible')) open.value = pinned
}
function outsideTalent(event) {
  if (open.value && !talentRow.value?.contains(event.target) && !detail.value?.contains(event.target)) closeTalent()
}
function escapeTalent(event) {
  if (event.key === 'Escape') closeTalent()
}
function placeDetail() {
  const card = detail.value
  if (!card || !open.value) return
  const button = talentRow.value?.querySelector('[aria-expanded="true"]')
  if (!button) return
  const anchor = button.getBoundingClientRect()
  if (anchor.bottom <= 0 || anchor.top >= document.documentElement.clientHeight) return closeTalent()
  const edge = 8
  const above = anchor.top - edge
  const below = document.documentElement.clientHeight - anchor.bottom - edge
  const upwards = below < card.scrollHeight + 2 && above > below
  card.style.maxHeight = Math.max(0, upwards ? above : below) + 'px'
  card.style.top = (upwards ? anchor.top - card.offsetHeight : anchor.bottom) + 'px'
  card.style.left = Math.max(edge, Math.min(anchor.left, document.documentElement.clientWidth - card.offsetWidth - edge)) + 'px'
}
watch(open, placeDetail, { flush: 'post' })
onMounted(() => {
  document.addEventListener('pointerdown', outsideTalent)
  document.addEventListener('keydown', escapeTalent)
  document.addEventListener('scroll', placeDetail, true)
  window.addEventListener('resize', placeDetail)
})
onBeforeUnmount(() => {
  clearTimeout(clearTimer)
  document.removeEventListener('pointerdown', outsideTalent)
  document.removeEventListener('keydown', escapeTalent)
  document.removeEventListener('scroll', placeDetail, true)
  window.removeEventListener('resize', placeDetail)
})
const signed = n => (n > 0 ? '+' : '') + n
</script>
<template>
  <section class="vitals" aria-label="人生属性">
    <ul class="stat-row">
      <li v-for="key in order" :key="key" :class="['stat-' + key, { critical: (key === 'spr' || key === 'str') && life.stats[key] <= 1, debt: life.stats[key] < 0 }]">
        <small>{{ LIFE_STATS[key] }}</small><b>{{ life.stats[key] }}</b>
        <Transition name="stat-move"><i v-if="moved[key]" :key="moved[key]" :class="moved[key] > 0 ? 'gain' : 'loss'">{{ signed(moved[key]) }}</i></Transition>
      </li>
      <li class="stat-lif" :class="{ critical: left <= 5 }">
        <small>寿命</small><b>{{ life.lifespan }}</b>
        <Transition name="stat-move"><i v-if="moved.lif" :key="moved.lif" :class="moved.lif > 0 ? 'gain' : 'loss'">{{ signed(moved.lif) }}</i></Transition>
      </li>
    </ul>
    <div class="status-tags">
      <span v-for="role in roles" :key="role" class="role">{{ role }}</span>
      <span class="role">{{ loveLabel(life) }}<template v-if="life.kids.length"> · {{ life.kids.length }} 个孩子</template></span>
      <span v-for="tag in life.tags.slice(-5)" :key="tag">{{ tag }}</span>
    </div>
    <div v-if="talents?.length" ref="talentRow" class="talent-row" role="group" aria-label="本局天赋"
      @pointerleave="leaveTalent" @focusout="closeTalent">
      <span class="talent-caption" aria-hidden="true">天赋</span>
      <button v-for="t in talents" :key="t.id" type="button" class="talent-chip" :data-rarity="t.rarity"
        :aria-expanded="open === t.id" :aria-describedby="open === t.id ? 'vitals-talent-detail' : undefined"
        @pointerenter="$event.pointerType === 'mouse' && (open = t.id)" @focus="open = t.id"
        @click="toggleTalent(t.id)">{{ t.name }}</button>
      <Teleport to="body">
        <Transition name="page">
          <div v-if="opened" id="vitals-talent-detail" ref="detail" class="talent-effects" role="tooltip"
            @pointerleave="leaveTalent" @mousedown.prevent>
            <ul><li v-for="line in talentEffects(opened)" :key="line">{{ line }}</li></ul>
          </div>
        </Transition>
      </Teleport>
    </div>
  </section>
</template>
