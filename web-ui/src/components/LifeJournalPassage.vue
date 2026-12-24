<template>
  <div class="passage" :class="{ compact }">
    <p v-if="cut.lead">{{ cut.lead }}<small v-if="item.phase === 'past' && isIntention(cut.lead)">当时的打算</small></p>
    <blockquote v-if="cut.line" :class="{ long: cut.line.length > 32 }">
      <svg class="quotation" viewBox="0 0 36 28" fill="currentColor" aria-hidden="true">
        <path d="M15 1C6 4 0 11 1 20a7 7 0 1 0 8-8c1-4 3-6 7-9Zm18 0C24 4 18 11 19 20a7 7 0 1 0 8-8c1-4 3-6 7-9Z"/>
      </svg>
      <span class="pencil">{{ cut.line }}</span>
    </blockquote>
    <p v-if="cut.rest">{{ cut.rest }}<small v-if="isIntention(cut.rest)">当时的打算</small></p>
    <div v-if="item.phase === 'past' && item.result" class="outcome">
      <b>结果</b>
      <p>{{ item.result }}</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  item: { type: Object, required: true },
  compact: Boolean,
})

// 只在本篇原文中挑一句手写强调，前后文保持原顺序。未结算时只读活动描述。
const cut = computed(() => {
  const text = props.item.description || ''
  if (props.compact || props.item.phase !== 'past') return { lead: text }
  const lines = text.match(/[^。！？!?\n]+[。！？!?]*[”’」』）]*/gu) || []
  const candidates = lines.filter(line => line.length >= 6 && line.length <= 48 && !isIntention(line))
  const line = candidates.find(line => /[！!]|——|^(算了|幸好|还好|偏偏|没想到|原来|总算|反正|难怪|倒是)/u.test(line))
    || (lines.length > 1 && candidates.at(-1))
  if (!line) return { lead: text }
  const start = text.indexOf(line)
  return { lead: text.slice(0, start), line, rest: text.slice(start + line.length) }
})

// 只给末句里明说的未来行动作旁注，不据此补写结果或串起另一篇。
function isIntention(text) {
  return /(?:明天|明早|明晚|后天|下次|改天|打算)[^。！？!?\n]*(?:再|试试|决定|准备|打算|要)[^。！？!?\n]*[。！？!?]*$/u.test(text)
}
</script>

<style scoped>
.passage {
  --size: clamp(16px, 1.18vw, 18px);
  --display: clamp(22px, 4.45cqi, 27px);
  --indent: 1.38em;
  color: var(--j-ink);
  font-size: var(--size);
  line-height: 1.82;
  overflow-wrap: anywhere;
  line-break: strict;
}
p { margin: 0; white-space: pre-line; text-wrap: pretty; }
blockquote {
  position: relative;
  margin: .34em 0 .32em;
  padding-left: var(--indent);
  font: 600 var(--display)/1.66 var(--j-script);
  text-wrap: balance;
  letter-spacing: .015em;
}
blockquote:first-child { margin-top: 0; }
.quotation { position: absolute; width: 1.04em; top: .2em; left: 0; color: var(--pen); opacity: .78; }
.pencil {
  background: linear-gradient(178deg, transparent 72%, color-mix(in srgb, var(--tape) 23%, transparent) 74% 91%, transparent 94%);
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}
small {
  display: inline-block;
  margin-left: .5em;
  vertical-align: .08em;
  white-space: nowrap;
  font: 600 var(--fs-sm)/1.55 'HarmonyOS Sans SC', 'PingFang SC', 'Microsoft YaHei', sans-serif;
  letter-spacing: .03em;
  color: color-mix(in srgb, var(--j-red) 82%, var(--j-ink));
  border-bottom: 1px dashed currentColor;
}
.outcome {
  margin-top: 10px;
  display: grid;
  grid-template-columns: auto minmax(0,1fr);
  gap: 10px;
  font-size: min(var(--size), 15px);
  line-height: 1.72;
  color: var(--j-teal);
}
.outcome b { padding-top: .08em; font-size: .9em; }
.outcome p { border-left: 2px solid color-mix(in srgb, var(--j-teal) 53%, transparent); padding-left: 10px; }
.compact { --size: 14.5px; --display: 18px; line-height: 1.72; color: var(--note); }
@container voice (min-width: 480px) {
  .passage:not(.compact) blockquote.long { font-size: clamp(19px, 3.9cqi, 24px); }
}
@container voice (max-width: 440px) {
  .passage { --size: 15.5px; --display: 20px; line-height: 1.75; }
  .compact { --size: 14px; --display: 18px; }
}
@container voice (max-width: 320px) {
  .passage { --display: 18px; }
  .outcome { gap: 6px; }
  .outcome p { padding-left: 7px; }
}
</style>
