<template>
  <header class="journal-heading">
    <em>{{ month.slice(5) }}</em>
    <div class="heading">
      <small>{{ month.slice(0, 4) }}　{{ english[index] }}</small>
      <h2 :title="title">{{ title }}</h2>
    </div>
    <nav class="bookmarks" aria-label="手账翻阅方式">
      <div v-for="(label, i) in ['时间轴', '月历']" :key="label" class="bookmark" role="button" tabindex="0"
        :aria-pressed="calendar === Boolean(i)" @click="calendar = Boolean(i)"
        @keydown.enter.prevent="calendar = Boolean(i)" @keydown.space.prevent="calendar = Boolean(i)">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
          stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <template v-if="i">
            <rect x="3" y="5" width="18" height="16" rx="2"/>
            <path d="M3 10h18M8 3v4m8-4v4M8 14h1m5 0h1M8 17h1m5 0h1"/>
          </template>
          <template v-else>
            <path d="M6 8v8M12 6h9m-9 6h6m-6 6h9"/>
            <circle cx="6" cy="6" r="2.2"/><circle cx="6" cy="18" r="2.2"/>
          </template>
        </svg>
        {{ label }}
      </div>
    </nav>
  </header>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ month: String, name: String })
const calendar = defineModel('calendar', { type: Boolean, required: true })
const english = 'JANUARY FEBRUARY MARCH APRIL MAY JUNE JULY AUGUST SEPTEMBER OCTOBER NOVEMBER DECEMBER'.split(' ')
const chinese = '一 二 三 四 五 六 七 八 九 十 十一 十二'.split(' ')
const index = computed(() => Number(props.month.slice(5)) - 1)
const title = computed(() => props.name + '的' + chinese[index.value] + '月')
</script>

<style scoped>
.journal-heading {
  display: flex;
  align-items: center;
  gap: clamp(8px,3cqw,15px);
  --page-top: clamp(18px,4cqh,36px);
  padding-block: var(--page-top) 2.4cqh;
  border-bottom: 1px solid var(--j-rule);
}
em { color: var(--j-red); font: italic 600 min(17cqw,11cqh)/1 Georgia,serif; letter-spacing: -.07em; }
.heading { flex: 1; min-width: 0; }
small { font: 500 clamp(10px,3cqw,16px) Georgia,serif; color: var(--j-red); letter-spacing: .13em; white-space: nowrap; }
h2, small { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
h2 { margin: 3px 0 0; font: 600 clamp(17px,5.8cqw,32px)/1.2 var(--j-script); }
.bookmarks {
  display: flex;
  align-self: stretch;
  gap: clamp(5px,1.8cqw,10px);
  margin-top: calc(-1 * var(--page-top));
  filter: drop-shadow(0 2px 1px var(--tavern-paper-shadow));
}
.bookmark {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 3px;
  width: clamp(46px,12.5cqw,60px);
  min-height: 67px;
  text-align: center;
  font-size: var(--fs-sm);
  font-weight: 600;
  line-height: 1.2;
  cursor: pointer;
  isolation: isolate;
  color: var(--j-muted);
  padding-bottom: 9px;
}
.bookmark::before {
  content: '';
  position: absolute;
  inset: 0 0 6px;
  background:
    linear-gradient(to bottom,var(--tavern-paper-shadow),transparent 12%),
    color-mix(in srgb, var(--tavern-paper-line) 46%, var(--j-leaf));
  clip-path: polygon(0 0,100% 0,100% 100%,50% calc(100% - 8px),0 100%);
  z-index: -1;
  transform-origin: top;
  transition: transform var(--dur-interaction) var(--ease-out);
}
.bookmark::after {
  content: '';
  position: absolute;
  inset: 3px 4px 18px;
  opacity: .32;
  border-inline: 1px dashed;
  pointer-events: none;
}
.bookmark[aria-pressed=true] { color: var(--button-paper-bg); }
.bookmark[aria-pressed=true]::before {
  background: linear-gradient(var(--leather),var(--button-paper-hover) 10%,color-mix(in srgb,var(--button-paper-hover) 60%,var(--accent)));
  transform: scaleY(1.1);
}
.bookmark[aria-pressed=false]:is(:hover,:focus-visible)::before { transform: scaleY(1.06); }
.bookmark:focus-visible { outline: 2px solid var(--j-red); outline-offset: 2px; }
@container desk (max-width: 825px) {
  .journal-heading { --page-top: 10px; padding-bottom: 5px; gap: 8px; }
  em { font-size: 34px; }
  h2 { font-size: clamp(15px,5.8cqw,18px); margin: 0; }
  small { font-size: 10px; letter-spacing: .06em; }
  .bookmarks { gap: 5px; }
  .bookmark { min-height: 51px; width: 44px; padding-bottom: 8px; gap: 1px; font-size: 11px; }
  .bookmark svg { width: 16px; height: 16px; }
  .bookmark::after { inset-inline: 3px; }
}
</style>
