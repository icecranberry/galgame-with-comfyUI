<template>
  <div
    class="print" :class="{ small, photo }" :role="photo ? 'button' : undefined" :tabindex="photo ? 0 : undefined"
    :aria-label="photo ? '放大' + item.name + ' ' + item.day + ' 的照片，' + item.title + (photos.length > 1 ? '，共' + photos.length + '张' : '') : undefined"
    @click="show" @keydown.enter.prevent="show" @keydown.space.prevent="show"
  >
    <img v-if="photo" class="scene" :src="photo" :alt="item.title" width="1536" height="1152" :loading="eager ? 'eager' : 'lazy'" @error="broken.add($event.target.getAttribute('src'))">
    <div v-else class="sketch"><LifeJournalIllustration :item="item" feed /></div>
    <span v-if="photos.length > 1" class="count">{{ photos.length }} 张</span>
    <div v-if="!small" class="margin">
      <svg v-if="item.location" width="16" height="16" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <path d="M18.5 9c0 5-7.5 11.3-7.5 11.3S3.5 14 3.5 9a7.5 7.5 0 1 1 15 0Z"/>
        <circle cx="11" cy="9" r="2.7"/>
      </svg>
      {{ item.location }}
      <svg class="cancel" viewBox="0 0 119 65" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <g stroke-width="1.35">
          <path d="M2 29c12 7 17-8 30-2s17-6 26-3M1 35c13 7 18-8 31-2s17-6 27-3M3 41c12 6 17-8 30-2s16-6 25-3"/>
          <circle cx="86" cy="32" r="29"/>
          <circle cx="86" cy="32" r="25" stroke-dasharray="1 3"/>
        </g>
        <g transform="rotate(12 86 32)" stroke-width="1.9">
          <template v-if="period === 'night'">
            <path d="M84 19c-6 13 6 20 15 16a13.8 13.8 0 1 1-15-16Z"/>
            <path d="M94 17c.4 4 1.4 5.7 5 6-3.8.6-4.7 2.6-5 6-.6-4-1.6-5.7-5-6 3.5-.4 4.6-2.7 5-6Z" stroke-width="1.3"/>
            <path d="m70 21 3 1m-2-2 1 3"/>
          </template>
          <template v-else-if="period === 'dusk'">
            <path d="M70 35h32m-29 5h25m-21 5h10m5 0h2M77 34a9 9 0 0 1 18 0M86 17v4m-12 1 3 3m21-3-3 3M70 29l3 1m29-1-3 1"/>
          </template>
          <template v-else>
            <circle cx="86" cy="32" r="9"/>
            <path d="M86 15v5m0 24v5M69 32h5m24 0h5M74 20l3.5 3.5m17 17L98 44m0-24-3.5 3.5m-17 17L74 44"/>
          </template>
        </g>
      </svg>
    </div>
    <svg v-if="photo" class="enlarge" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M9 4H4v5M15 4h5v5M9 20H4v-5m11 5h5v-5"/>
    </svg>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import LifeJournalIllustration from './LifeJournalIllustration.vue'

const props = defineProps({ item: { type: Object, required: true }, small: Boolean, eager: Boolean })
const emit = defineEmits(['preview'])
// 进行中也可能已有手拍照片。预览仅使用服务端给出的可见图片。
const broken = ref(new Set())
const photos = computed(() => (props.item.images || []).filter(url => !broken.value.has(url)))
const photo = computed(() => photos.value[0])
const period = computed(() => {
  const hour = Number(props.item.start.split(':')[0])
  return hour >= 19 || hour < 6 ? 'night' : hour >= 16 ? 'dusk' : 'day'
})
function show() {
  if (photo.value) emit('preview', photos.value, 0)
}
</script>

<style scoped>
.print {
  --edge: clamp(6px, .66vw, 10px);
  min-width: 0;
  position: relative;
  display: block;
  padding: var(--edge) var(--edge) 0;
  background: var(--dialogue-photo-paper);
  border: 1px solid color-mix(in srgb, var(--tavern-paper-line) 45%, transparent);
  border-radius: 3px 4px 2px 3px;
  box-shadow: var(--dialogue-photo-shadow), 0 9px 20px var(--tavern-paper-shadow);
  transform: rotate(var(--slant));
  transition: transform var(--dur-interaction) var(--ease-out);
  text-align: left;
}
.photo { cursor: zoom-in; }
.count {
  position: absolute;
  top: calc(var(--edge) + 5px);
  left: calc(var(--edge) + 5px);
  padding: 2px 7px;
  border-radius: var(--radius-full);
  background: var(--dialogue-photo-paper);
  color: var(--dialogue-photo-caption);
  font-size: var(--fs-sm);
}
.small .count { inset: auto 5px 7px auto; padding-inline: 4px; }
.sketch { aspect-ratio: 440/300; overflow: hidden; }
.print::before {
  content: '';
  position: absolute;
  z-index: 1;
  width: 26%;
  height: clamp(19px, 1.9vw, 27px);
  left: 37%;
  top: -10px;
  transform: rotate(calc(-2 * var(--slant)));
  clip-path: polygon(0 1%, 100% 0, 98.5% 15%, 100% 28%, 98.4% 46%, 100% 60%, 98% 79%, 100% 97%, 0 100%, 1.5% 82%, 0 66%, 1.5% 52%, 0 36%, 2% 16%);
  background:
    repeating-linear-gradient(115deg, transparent 0 5px, color-mix(in srgb, var(--dialogue-photo-paper) 64%, transparent) 5px 8px),
    color-mix(in srgb, var(--tape) 56%, var(--dialogue-photo-paper));
  opacity: .9;
  pointer-events: none;
}
.scene { display: block; width: 100%; height: auto; aspect-ratio: 4/3; object-fit: cover; border-radius: 1px; }
.margin {
  position: relative;
  min-height: 38px;
  display: flex;
  gap: 5px;
  align-items: center;
  padding: 5px 94px 5px 3px;
  overflow-wrap: anywhere;
  color: var(--dialogue-photo-caption);
  font: 600 15px/1.4 var(--j-script);
  letter-spacing: .04em;
}
.margin > svg { flex: none; }
.cancel {
  position: absolute;
  width: 94px;
  right: -9px;
  bottom: -6px;
  color: var(--button-paper-hover);
  transform: rotate(-8deg);
  opacity: .87;
}
.enlarge {
  position: absolute;
  width: 29px;
  height: 29px;
  top: calc(var(--edge) + 6px);
  right: calc(var(--edge) + 6px);
  padding: 4px;
  border-radius: 50%;
  background: var(--dialogue-photo-paper);
  color: var(--dialogue-photo-ink, var(--button-paper-ink));
  opacity: 0;
  transition: opacity var(--dur-interaction) var(--ease-standard);
}
.small {
  --edge: 4px;
  padding-bottom: 6px;
  transform: rotate(calc(-1.7 * var(--slant)));
  box-shadow: var(--dialogue-photo-shadow);
}
.small::before { display: none; }
.small .enlarge { inset: 50% auto auto 50%; transform: translate(-50%,-50%); }
.print:focus-visible .enlarge { opacity: 1; }
@media (hover: hover) and (pointer: fine) {
  .photo:hover .enlarge { opacity: 1; }
  .photo:hover { transform: translateY(-3px) rotate(0); }
}
@media (max-width: 600px) {
  .margin { min-height: 31px; padding-right: 77px; font-size: var(--fs-md); }
  .cancel { width: 76px; bottom: -4px; }
  .small { --edge: 3px; }
}
@media (prefers-reduced-motion: reduce) {
  .photo:hover { transform: rotate(var(--slant)); }
  .small:hover { transform: rotate(calc(-1.7 * var(--slant))); }
}
</style>
