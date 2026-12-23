<template>
  <div class="journal-avatar" role="button" tabindex="0" :aria-pressed="active" :title="name"
    :aria-label="actor ? '查看' + name + '的生活轨迹' : '查看全部角色'"
    @click="choose" @keydown.enter.prevent="choose" @keydown.space.prevent="choose">
    <span class="face" :class="{ everyone: !actor }">
      <svg v-if="!actor" width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
        <circle cx="11" cy="10" r="4.2" />
        <path d="M3.5 23v-1.2a7.5 6 0 0 1 15 0V23M18 6.5a4 4 0 0 1 0 7.6M21 17q4 1.5 4 6" />
      </svg>
      <img v-else-if="actor.avatar_path && broken !== actor.avatar_path" :src="actor.avatar_path"
        alt="" loading="lazy" draggable="false" @error="broken = actor.avatar_path" />
      <span v-else>{{ Array.from(name)[0] }}</span>
      <span v-if="active && actor" class="check" aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="m2 6 2.6 2.6L10 3.3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </span>
    </span>
    <span class="caption">{{ name }}</span>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const props = defineProps({ actor: Object, active: Boolean })
const emit = defineEmits(['choose'])
const name = computed(() => props.actor ? props.actor.display_name || props.actor.name || '角色' : '大家')
const broken = ref('')
function choose() { emit('choose', props.actor?.id ?? 0) }
</script>

<style scoped>
.journal-avatar {
  min-width: 0;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 7px;
  padding: 5px 1px 2px;
  border-radius: var(--radius-md);
  cursor: pointer;
  text-align: center;
  user-select: none;
  color: var(--j-muted, var(--text-secondary));
}
.face {
  position: relative;
  display: grid;
  place-items: center;
  width: var(--face-size);
  height: var(--face-size);
  border-radius: 50%;
  background: var(--grad-soft);
  color: var(--text-primary);
  font-size: var(--fs-lg);
  font-weight: 700;
  box-shadow: 0 0 0 2px var(--bg-secondary), 0 2px 6px var(--tavern-paper-shadow);
  transition: transform var(--dur-interaction) var(--ease-spring);
}
.face img { border-radius: inherit; width: 100%; height: 100%; position: absolute; object-fit: cover; }
.face.everyone { background: var(--bg-secondary); color: var(--j-teal, var(--text-secondary)); }
.face::before {
  content: '';
  position: absolute;
  inset: -4px;
  border: 2px solid var(--accent);
  border-radius: inherit;
  opacity: 0;
  transition: opacity var(--dur-interaction);
}
.caption {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: var(--fs-sm);
  line-height: 1.5;
  font-weight: 550;
}
.journal-avatar[aria-pressed="true"] .face::before { opacity: 1; }
.journal-avatar[aria-pressed="true"] .everyone, .check { background: var(--accent); color: var(--on-accent); }
.journal-avatar[aria-pressed="true"] .caption { color: var(--j-red, var(--accent-hover)); font-weight: 750; }
.check {
  display: grid;
  place-items: center;
  position: absolute;
  bottom: -3px;
  right: -3px;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  box-shadow: 0 0 0 2px var(--bg-secondary);
}
@media (hover: hover) {
  .journal-avatar:hover .face { transform: translateY(-2px) rotate(-3deg); }
  .journal-avatar:hover .face::before { opacity: .55; }
}
.journal-avatar:active .face { transform: scale(.93); }
</style>
