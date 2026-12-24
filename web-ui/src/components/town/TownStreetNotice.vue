<template>
  <Transition name="street-slip" mode="out-in">
    <aside v-if="shown && current" :key="current.key" class="street-note" data-theme="warm">
      <div class="street-person" role="button" tabindex="0" :aria-label="'在地图上找到' + current.person.displayName"
        :title="current.text" @click="locate" @keydown.enter.stop.prevent="locate" @keydown.space.stop.prevent="locate">
        <div class="street-face">
          <img v-if="face" :src="face" alt="" />
          <span v-else>{{ current.person.displayName.slice(0, 1) }}</span>
        </div>
        <div class="street-words">
          <strong>{{ current.person.displayName }}<span> · {{ current.title }}</span></strong>
          <span>{{ current.text }}</span>
        </div>
      </div>
      <linshe-button size="sm" :variant="current.task === 'look' ? 'secondary' : 'primary'" @click="act">{{ action }}</linshe-button>
      <linshe-button size="sm" variant="icon" title="收起这条提醒" aria-label="收起这条提醒" @click="dismiss">✕</linshe-button>
    </aside>
    <div v-else-if="shown && activity" :key="'feed:' + activity.seq" class="street-ticker" data-theme="warm"
      role="button" tabindex="0" :aria-label="'居民动态，' + activity.name + activity.text"
      @click="$emit('feed')" @keydown.enter.stop.prevent="$emit('feed')" @keydown.space.stop.prevent="$emit('feed')">
      <strong>{{ activity.name }}</strong><span>{{ activity.text }}</span>
    </div>
  </Transition>
</template>

<script setup>
import { computed, ref } from 'vue'
import LinsheButton from '../ui/LinsheButton.vue'

const props = defineProps({ notices: { type: Array, required: true }, activity: Object, shown: Boolean })
const emit = defineEmits(['feed', 'locate', 'story', 'meet'])
// 只收起这次到访时的地图提醒，不代替玩家回信。已答应的约定、已碰面的结果各有自己的标识。
const read = ref(new Set())
const current = computed(() => props.notices.find(n => !read.value.has(n.key)))
const face = computed(() => {
  const person = current.value.person
  return person.sprites?.down || person.standingUrl || person.avatarPath
})
const action = computed(() => ({ letter: '读口信', meet: '赴约', story: '看约定', result: '看结果', look: '去看看' })[current.value.task])
function dismiss() {
  if (current.value) read.value.add(current.value.key)
}
function locate() {
  const item = current.value
  if (!item) return
  emit('locate', item.person.agentKey)
  if (item.task === 'look') dismiss()
}
function act() {
  const item = current.value
  if (!item) return
  if (item.task === 'look') return locate()
  emit(item.task === 'meet' ? 'meet' : 'story', item.eventId)
}
</script>

<style scoped>
.street-note, .street-ticker {
  position: absolute;
  z-index: 6;
  bottom: 16px;
  left: 16px;
  display: flex;
  align-items: center;
  gap: 9px;
  box-sizing: border-box;
  max-width: calc(100% - 32px);
  background: var(--dialogue-paper);
  color: var(--town-paper-ink);
  border: 1.5px solid var(--town-paper-muted);
  box-shadow: 0 3px 0 color-mix(in srgb, var(--town-paper-ink) 22%, transparent), var(--shadow-sm);
}
.street-note { width: min(405px, calc(100% - 32px)); border-radius: 24px 13px 16px 14px; padding: 8px 10px 8px 8px; }
.street-person, .street-ticker {
  display: flex;
  align-items: center;
  gap: 9px;
  cursor: pointer;
  text-align: left;
  font-size: var(--fs-sm);
}
.street-person { flex: 1; min-width: 0; border-radius: var(--radius-md); }
.street-ticker { width: fit-content; max-width: min(440px, calc(100% - 32px)); padding: 7px 12px; border-radius: 18px 12px 16px 10px; }
.street-person:focus-visible, .street-ticker:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.street-face {
  flex: none;
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1px solid var(--town-paper-line);
  background: var(--bg-sunken);
  overflow: clip;
}
.street-face img { width: 100%; height: 100%; min-height: 0; object-fit: contain; object-position: center bottom; }
.street-words { min-width: 0; line-height: 1.55; }
.street-words strong, .street-words > span, .street-ticker span { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.street-words > span, .street-ticker span { font-size: var(--fs-xs); color: var(--town-paper-muted); }
.street-words strong span { color: var(--dialogue-speech-ink); }
.street-ticker strong { flex: none; }
.street-slip-enter-active, .street-slip-leave-active { transition: opacity .3s var(--ease-out), transform .3s var(--ease-out); }
.street-slip-leave-active { pointer-events: none; }
.street-slip-enter-from, .street-slip-leave-to { opacity: 0; transform: translateY(6px); }
@container town-world (max-width: 900px) {
  .street-note, .street-ticker { bottom: 9px; left: 10px; gap: 6px; padding: 5px 8px; }
  .street-face { width: 34px; height: 34px; }
}
</style>
