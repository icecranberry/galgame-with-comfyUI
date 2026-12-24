<template>
  <div v-if="people.length" class="rack">
    <div class="rack-label">
      <strong>玄关钥匙板</strong>
      <span v-if="people.length > rackCapacity">{{ start + 1 }}–{{ start + visible.length }} / {{ people.length }}</span>
      <span v-else>在家挂钥匙 · 外出留拖鞋</span>
    </div>
    <div class="board" :class="{ many: visible.length > 3 }">
      <i class="screw left"></i><i class="screw right"></i>
      <div
        v-for="p in visible"
        :key="p.id"
        class="hook"
        role="button"
        tabindex="0"
        :data-hook="p.id"
        :aria-pressed="selected === p.id"
        :style="{ '--color': p.color }"
        :title="p.name + ' · ' + p.label"
        :aria-label="'查看' + p.name + '的日程，' + p.label"
        @click="pick(p.id)"
        @keydown.enter.prevent="pick(p.id)"
        @keydown.space.prevent="pick(p.id)"
      >
        <span class="name">{{ p.name }}</span>
        <svg viewBox="0 0 100 139" class="svg-key" aria-hidden="true" fill="none">
          <circle cx="50" cy="16" r="11" fill="#703919" />
          <path d="M50 17V26" stroke="#d9a458" stroke-width="11" stroke-linecap="round" />
          <g v-if="p.state === 'unknown' || p.state === 'pending'">
            <circle cx="50" cy="82" r="23" fill="#f6deb9" stroke="#924d2e" stroke-width="2" stroke-dasharray="4 2" />
            <text x="50" y="92" text-anchor="middle" fill="#7d543a" font-size="28" font-weight="700">
              {{ p.state === 'pending' ? '待' : '?' }}
            </text>
          </g>
          <g v-if="p.state === 'away'" transform="translate(50 80)">
            <g v-for="s in [-1, 1]" :key="s" :transform="'translate(' + s * 17 + ' 0) rotate(' + s * 6 + ')'">
              <rect x="-14" y="-31" width="28" height="64" rx="14" fill="#77452c" />
              <rect
                x="-14"
                y="-34"
                width="28"
                height="64"
                rx="14"
                fill="#ffe9bb"
                stroke="#824523"
                stroke-width="1.5"
              />
              <rect x="-11" y="-32" width="22" height="58" rx="11" fill="var(--color)" />
              <rect x="-8" y="-13" width="16" height="35" rx="8" fill="#ffebc8" />
              <ellipse cx="0" cy="-1" rx="11" ry="6" fill="#614031" />
              <path
                d="M-12 0V-20a12 12 0 0 1 24 0V0Q0 -8 -12 0"
                fill="var(--color)"
                stroke="#fce3a9"
                stroke-width="1.5"
              />
              <circle cx="0" cy="-16" r="3" fill="#ffedbe" />
            </g>
          </g>
          <Transition name="hang">
            <g v-if="p.inside" class="keys">
              <circle cx="50" cy="37" r="13" stroke="#67381a" stroke-width="6" />
              <circle cx="50" cy="37" r="13" stroke="#f7d78f" stroke-width="3.2" />
              <g transform="rotate(-16 52 57)">
                <path
                  d="M46 57H58V105H69V113H61V120H67V129H46Z"
                  fill="#f0b752"
                  stroke="#75421f"
                  stroke-width="2.4"
                  stroke-linejoin="round"
                />
                <path d="M50 70V126" stroke="#fff3b3" stroke-width="3" />
                <circle cx="52" cy="62" r="15" fill="#efb449" stroke="#82451e" stroke-width="2.5" />
                <circle cx="52" cy="59" r="6" fill="#94502a" stroke="#fff0af" stroke-width="2" />
              </g>
              <g transform="rotate(13 43 44)">
                <path d="M44 40V57" stroke="#fbe7a2" stroke-width="5" />
                <path
                  d="M44 48L65 63V91L44 107L23 91V63Z"
                  fill="var(--color)"
                  stroke="#6d381d"
                  stroke-width="3.5"
                  stroke-linejoin="round"
                />
                <path
                  d="M44 49L64 64V90L44 105L24 90V64Z"
                  stroke="#ffdda1"
                  stroke-width="2.4"
                  stroke-linejoin="round"
                />
                <circle cx="44" cy="58" r="2.6" fill="#fbe8bf" />
                <path :d="glyphs[p.id === 'user' ? 0 : (p.id - 1) % glyphs.length]" transform="translate(44 78)" fill="#ffedc0" />
              </g>
            </g>
          </Transition>
          <circle cx="50" cy="22" r="7.5" fill="#f6c06c" stroke="#804321" stroke-width="2" />
          <path d="M46 21Q47 17 52 18" stroke="#fff0bd" stroke-width="2.6" stroke-linecap="round" />
          <path v-if="p.state === 'sleep'" d="M69 39a14 14 0 0 0 17 14 13 13 0 1 1-17-14" fill="#fff5ca" />
        </svg>

        <span class="status" :class="p.state">{{ labels[p.state] }}</span>
      </div>
    </div>
  </div>
</template>
<script setup>
import { computed } from 'vue'
import { rackCapacity, rackMembers } from './roomLife.js'
const props = defineProps({ people: { type: Array, required: true }, selected: [Number, String] })
const emit = defineEmits(['select'])
const visible = computed(() => rackMembers(props.people, props.selected))
const start = computed(() => props.people.indexOf(visible.value[0]))
const labels = { awake: '在家', private: '在家', away: '外出', sleep: '睡眠', unknown: '未知', pending: '待生效' }
const glyphs = [
  'M0 -12 C-2 -7 -6 -3 -11 0 C-6 2 -2 6 0 12 C2 6 6 2 11 0 C6 -3 2 -7 0 -12Z',
  'M-8 10 Q1 7 7 -5 Q4 5 -3 8 Q11 8 11 -11 Q-8 -10 -7 5 L-10 9Z',
  'M-12 -5 Q-6 -11 0 -5 Q6 1 12 -5 L12 0 Q6 6 0 0 Q-6 -6 -12 0Z M-12 4 Q-6 -2 0 4 Q6 10 12 4 L12 8 Q6 14 0 8 Q-6 2 -12 8Z',
]
function pick(id) {
  emit('select', id)
}
</script>
<style scoped>
.rack {
  padding: 0 2px 17px;
}
.rack-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin: 1px 2px 8px;
  color: var(--residence-muted);
  font-size: var(--fs-sm);
}
.rack-label strong {
  font-size: var(--fs-base);
  color: var(--text-primary);
}
.board {
  position: relative;
  display: flex;
  padding: 10px 14px 11px;
  align-items: stretch;
  gap: 3px;
  height: 174px;
  border-radius: 18px;
  background:
    repeating-linear-gradient(2deg, #ffd9a015 0 1.5px, transparent 3px 7px, #8133090a 8px 9px, transparent 11px 15px),
    linear-gradient(115deg, #e0ac76, #c98f5a 65%, #c58753);
  border: 2px solid #96532f;
  box-shadow:
    inset 0 3px #fbd49b,
    inset 0 -4px #97432170,
    inset 0 0 0 9px #f9cb8624,
    0 5px 0 #874c2d,
    0 9px 14px #6a371f24;
}
.board:before {
  content: '';
  position: absolute;
  inset: 8px;
  pointer-events: none;
  border-radius: 11px;
  border: 1px solid #8b4a236b;
  box-shadow: 0 1px #ffefb969;
}
.screw {
  position: absolute;
  width: 8px;
  height: 8px;
  top: 13px;
  border-radius: 50%;
  background: linear-gradient(130deg, #fac67e 36%, #905930 44% 56%, #e9bd74 63%);
  box-shadow: 0 1px 2px #764827;
  border: 1px solid #885732;
}
.left {
  left: 14px;
}
.right {
  right: 14px;
}
.hook {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  min-width: 0;
  min-height: 0;
  border-radius: 14px;
  box-shadow: none;
  background: transparent;
  padding: 5px 0 6px;
  cursor: pointer;
  flex: 1;
  max-width: 118px;
  position: relative;
  transition:
    background 0.25s,
    box-shadow 0.25s;
}
.hook:hover {
  background: #fcdda03b;
}
.hook[aria-pressed='true'] {
  background: #fff4c631;
  box-shadow: inset 0 0 0 1.5px #ffedbfa6;
}
.hook[aria-pressed='true']:after {
  content: '';
  position: absolute;
  bottom: -3px;
  width: 14px;
  height: 5px;
  border-radius: 4px;
  background: #fff4c3;
  box-shadow: 0 1px 4px #68361e70;
}
.name {
  font-weight: 700;
  color: #583421;
  letter-spacing: 0.13em;
  text-indent: 0.13em;
  font-size: var(--fs-base);
  background: linear-gradient(#fff0d2, #f9d9a6);
  width: 92%;
  line-height: 1.8;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  border-radius: 8px;
  border: 1px solid #91552e;
  box-shadow:
    inset 0 0 0 3px #fff1d2,
    inset 0 0 0 4px #ae703822,
    0 2px #90542f,
    0 3px 6px #663d1f33;
}
.svg-key {
  width: 100%;
  max-width: 114px;
  flex: 1;
  min-height: 0;
  overflow: visible;
  display: block;
}
.keys {
  transform-origin: 50px 23px;
  filter: drop-shadow(2px 4px 2px #62321560);
}
.hook:hover .keys,
.hook[aria-pressed='true'] .keys {
  animation: sway 0.86s ease-out;
}
.hook .hang-enter-active.keys {
  animation: arrive 0.8s ease-out;
}
.hang-leave-active.keys {
  transition:
    opacity 0.26s,
    transform 0.26s;
}
.hang-leave-to {
  opacity: 0;
  transform: translateY(-22px) rotate(19deg);
}
@keyframes sway {
  0% {
    transform: rotate(0);
  }
  22% {
    transform: rotate(16deg);
  }
  47% {
    transform: rotate(-10deg);
  }
  70% {
    transform: rotate(6deg);
  }
  90% {
    transform: rotate(-2deg);
  }
  100% {
    transform: rotate(0);
  }
}
@keyframes arrive {
  0% {
    opacity: 0;
    transform: translateY(-24px) rotate(-17deg);
  }
  25% {
    opacity: 1;
    transform: rotate(19deg);
  }
  51% {
    transform: rotate(-12deg);
  }
  80% {
    transform: rotate(5deg);
  }
  100% {
    transform: rotate(0);
  }
}
.status {
  font-size: var(--fs-sm);
  font-weight: 650;
  border-radius: 26px;
  padding: 3px 7px;
  color: #fff7db;
  background: #815031;
  box-shadow: inset 0 1px 1px #6a351e33;
  white-space: nowrap;
}
.awake {
  background: #2c665e;
}
.sleep {
  background: #524c78;
}
.unknown,
.pending {
  background: #624537;
}

.board {
  justify-content: center;
}
.hook {
  text-align: center;
}
.hook:focus-visible {
  outline: 2px solid var(--text-primary);
  outline-offset: 1px;
}
.hook .svg-key {
  height: 0;
  min-height: 0;
  max-width: 80px;
}
.many .name {
  font-size: var(--fs-sm);
  letter-spacing: 0;
}
.many .status {
  padding-inline: 4px;
}
@media (max-width: 767px) {
  .board {
    height: 143px;
  }
  .rack-label {
    margin-bottom: 5px;
  }
  .rack {
    padding-bottom: 13px;
  }
  .name {
    font-size: var(--fs-sm);
  }
}
@media (prefers-reduced-motion: reduce) {
  .keys {
    animation: none !important;
    transition: none !important;
  }
}
</style>
