<template>
  <TransitionGroup tag="div" name="glimpse" class="street-cues" data-theme="warm">
    <div v-for="item in visible" :key="item.id" :ref="el => bind(item.id, el)"
      class="street-anchor" :style="{ transform: item.transform }">
      <div class="street-cue" role="button" tabindex="0" :class="'tail-' + item.side"
        :data-kind="item.kind" :aria-label="item.accessible"
        @pointerenter="hover = item.key" @pointerleave="hover = ''" @focus="hover = item.key" @blur="hover = ''"
        @click.stop="select(item)" @keydown.enter.stop.prevent="select(item)" @keydown.space.stop.prevent="select(item)">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
          stroke-linecap="round" stroke-linejoin="round">
          <path v-if="item.kind === 'letter'" d="M3 5.5h18v13H3z M3 6l9 7 9-7m-18 12 6-7m12 7-6-7" />
          <path v-else-if="item.kind === 'meet'" d="M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2" />
          <path v-else-if="item.kind === 'home'" d="M2 11 12 3l10 8m-3-2v11h-5v-6h-4v6H5V9" />
          <path v-else-if="item.kind === 'bond'" fill="currentColor" d="M12 20C8 17 2.5 13 2.5 8.8A5 5 0 0 1 12 7a5 5 0 0 1 9.5 1.8C21.5 13 16 17 12 20Z" />
          <path v-else-if="item.kind === 'work'" d="M3 8h18v12H3z M8 8V4h8v4M3 12q9 5 18 0m-9 1v3" />
          <path v-else-if="item.kind === 'wish'" d="M10 3c0 6 3 9 8 9-5 0-8 3-8 9 0-6-3-9-8-9 5 0 8-3 8-9ZM19 2v6m-3-3h6" />
          <path v-else-if="item.kind === 'low'" d="M3 9q3 2 6-1m3 0q3 3 5 1M6 17q3-4 7 0m7-7c-3 4-4 8 0 8 3 0 2-4 0-8Z" />
          <path v-else d="M3 10q2-5 5 0m8 0q2-5 5 0M7 15q5 7 10 0" />
        </svg>
        <span>{{ item.text }}</span>
      </div>
    </div>
  </TransitionGroup>
</template>

<script setup>
import { shallowRef } from 'vue'
import { cellCenterWorld } from '../../town/renderers/projection.js'

const emit = defineEmits(['select'])
const visible = shallowRef([])
let hover = ''
let lastRound = -1, previous = new Set(), shown = new Set()
const nodes = new Map()
const bind = (id, el) => el ? nodes.set(id, el) : nodes.delete(id)
function select(item) {
  if (visible.value.some(row => row.id === item.id)) emit('select', item.key)
}

const overlaps = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y
const bounds = (x, y, w, h) => ({ x, y, w, h })

// 位置和人物名牌使用同一帧投影，但字号、点击热区按屏幕像素。避开人物、已有气泡和建筑名牌。
function place(candidate, width, height, top, occupied, ctx) {
  const { x, head, text } = candidate
  const w = Math.ceil(Math.min(145, ctx.measureText(text).width)) + 50, h = 34
  const options = [
    ['bottom', x - w / 2, head - h - 8 - candidate.clearance],
    ['left', x + candidate.half + 9, head - h / 2],
    ['right', x - candidate.half - 9 - w, head - h / 2],
  ]
  for (const [side, left, y] of options) {
    const box = bounds(Math.round(left), Math.round(y), w, h)
    if (left < 6 || left + w > width - 6 || y < top || y + h > height - 7 || occupied.some(b => overlaps(box, b))) continue
    occupied.push(box)
    return { ...candidate, side, transform: 'translate3d(' + box.x + 'px,' + box.y + 'px,0)' }
  }
}

// 不新建时钟。沿用世界绘制循环，移动时只更新位置，内容变更才交给 Vue 切换。
function draw(ctx, frames, moments, { cam, width, height, top, badges, now, focus, reduced }) {
  const candidates = [], occupied = [...badges, bounds(0, height - 86, 435, 86)]
  ctx.save()
  ctx.font = '600 13px "HarmonyOS Sans SC", sans-serif'
  const small = width < 800 || height < 510
  for (const { agent, pos, bob } of frames) {
    const center = cellCenterWorld(pos.x, pos.y)
    const x = width / 2 + (center.x - cam.x) * cam.zoom
    const feet = height / 2 + (center.y - cam.y) * cam.zoom
    const head = feet - (80 + (reduced ? 0 : bob)) * cam.zoom
    const half = Math.max(23, (agent.displayName?.length || 1) * 5 + 5) * cam.zoom
    occupied.push(bounds(x - half, head - 8 * cam.zoom, half * 2, feet - head + 8 * cam.zoom))
    if (agent.bubble?.until > Date.now()) {
      occupied.push(bounds(x - 96 * cam.zoom, head - 100 * cam.zoom, 192 * cam.zoom, 104 * cam.zoom))
      continue
    }
    const key = agent.agentKey
    const moment = moments.get(key)
    if (!moment || agent.sleeping || agent.encounterId || x < 0 || x > width || feet < top || head > height) continue
    const active = hover === key || focus === key
    const responding = moment.peer && (moment.peer === hover || moment.peer === focus)
    const action = moment.kind === 'letter' ? '读口信' : moment.kind === 'meet' ? '查看约定' : '搭话'
    candidates.push({ x, head, half, clearance: cam.zoom * 8, key, kind: moment.kind, text: moment.text, source: moment.source,
      peer: moment.peer, rank: active ? 6 : responding ? 4.5 : moment.priority, id: key + ':' + moment.kind + ':' + moment.text,
      accessible: [agent.displayName, moment.text, action].join(' · ') })
  }
  const next = []
  // 同屏最多两条，矮屏一条。普通念头有留白，悬停、定位和来信不需要等待下一轮。
  const round = reduced ? 0 : Math.floor(now / 9000)
  if (round !== lastRound) {
    previous = round === lastRound + 1 ? shown : new Set()
    shown = new Set()
    lastRound = round
  }
  if (candidates.length) candidates.push(...candidates.splice(0, round % candidates.length))
  candidates.sort((a, b) => b.rank - a.rank || Number(!!b.peer) - Number(!!a.peer))
  for (const candidate of candidates) {
    if (next.length >= (small ? 1 : 2)) break
    if (candidate.rank < 5) {
      const answering = candidate.peer && next.some(it => it.key === candidate.peer && it.rank === 6)
      if (!answering && (previous.has(candidate.id) || (!reduced && now % 9000 > 6500))) continue
      // 两人的短句可以一同出现，互不相干的心声轮流说。
      if (next.some(it => it.rank < 5 && it.peer !== candidate.key)) continue
    }
    if (candidate.source && next.some(it => it.source === candidate.source)) continue
    const item = place(candidate, width, height, top, occupied, ctx)
    if (item) {
      next.push(item)
      shown.add(item.id)
    }
  }
  ctx.restore()
  if (hover && !next.some(item => item.key === hover)) hover = ''
  if (next.length !== visible.value.length || next.some((item, i) => item.id !== visible.value[i].id || item.side !== visible.value[i].side)) {
    visible.value = next
  } else {
    for (const item of next) {
      const el = nodes.get(item.id)
      if (el && el.style.transform !== item.transform) el.style.transform = item.transform
    }
  }
}

function clear() {
  if (visible.value.length) visible.value = []
  hover = ''
  if (lastRound !== -1) {
    lastRound = -1
    previous.clear()
    shown.clear()
  }
}
defineExpose({ draw, clear })
</script>

<style scoped>
.street-cues { position: absolute; inset: 0; pointer-events: none; overflow: clip; z-index: 3; }
.street-anchor { position: absolute; top: 0; left: 0; width: max-content; }
.street-cue {
  position: relative;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 11px 0 9px;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.25;
  text-align: left;
  letter-spacing: 0;
  color: var(--town-paper-ink);
  border: 1.5px solid var(--town-paper-ink);
  border-radius: 15px 12px 16px 10px;
  background: var(--dialogue-paper);
  box-shadow: 0 3px 0 color-mix(in srgb, var(--town-paper-ink) 23%, transparent);
  pointer-events: auto;
  cursor: pointer;
  transition: background-color .3s var(--ease-out);
}
.street-cue::after {
  content: '';
  position: absolute;
  width: 8px;
  height: 8px;
  border: solid var(--town-paper-ink);
  border-width: 0 1.5px 1.5px 0;
  background: inherit;
  transform: rotate(45deg);
}
.tail-bottom::after { bottom: -5px; left: calc(50% - 5px); }
.tail-left::after { left: -5px; transform: rotate(135deg); }
.tail-right::after { right: -5px; transform: rotate(-45deg); }
.street-cue span { max-width: 145px; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
.street-cue svg { width: 18px; height: 18px; flex: none; color: var(--dialogue-speech-ink); }
.street-cue[data-kind="low"] svg { color: var(--fun-purple); }
.street-cue[data-kind="wish"] svg { color: var(--fun-orange); }
.street-cue[data-kind="day"] svg, .street-cue[data-kind="home"] svg { color: var(--town-paper-accent); }
.street-cue[data-kind="letter"], .street-cue[data-kind="meet"] {
  background: color-mix(in srgb, var(--fun-gold) 12%, var(--dialogue-paper));
  border-color: var(--dialogue-speech-ink);
}
.street-cue[data-kind="letter"]::after, .street-cue[data-kind="meet"]::after { border-color: var(--dialogue-speech-ink); }
.street-cue:hover, .street-cue:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.glimpse-enter-active, .glimpse-leave-active { transition: opacity .3s var(--ease-out); }
.glimpse-enter-from, .glimpse-leave-to { opacity: 0; }
.glimpse-leave-active .street-cue { pointer-events: none; }
@media (prefers-reduced-motion: no-preference) {
  .street-cue[data-kind="letter"] svg, .street-cue[data-kind="wish"] svg,
  .street-cue[data-kind="bond"] svg { animation: street-beat 3.6s var(--ease-out) infinite; }
  @keyframes street-beat {
    0%, 22%, 100% { transform: none; }
    9% { transform: translateY(-1.5px) rotate(-10deg) scale(1.14); }
    15% { transform: rotate(6deg); }
  }
}
</style>
