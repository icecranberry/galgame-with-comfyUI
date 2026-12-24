<template>
  <linshe-modal v-model="open" title="轨迹设置" :transition-ms="300" :close-disabled="saving">
    <div class="preferences">
      <div class="master">
        <svg class="book" viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <g transform="rotate(-9 28 28)">
            <rect x="9" y="8" width="33" height="41" rx="5" fill="var(--bg-secondary)" />
            <path d="M14 8h28v33H14a5 4 0 0 0-5 4V13q0-5 5-5Z" fill="currentColor" fill-opacity=".15" />
            <path d="M16 9v31m-2 5h22m-9-5v12l4-3 4 3V40" />
            <path d="M24 23c-4-6 3-10 6-5 4-5 10 0 6 5l-6 6Z" fill="currentColor" stroke="none" />
          </g>
          <path d="M47 5v10m-5-5h10m-4 12h5m-2.5-2.5v5" />
        </svg>
        <div class="master-copy">
          <h4>记录大家的生活</h4>
          <p>{{ running ? '让角色在空闲时做点自己喜欢的事。' : '暂停期间，仍能翻看以前的经历和照片。' }}</p>
        </div>
        <linshe-switch v-model="running" aria-label="记录大家的生活" :disabled="saving" />
      </div>
      <Transition name="detail" mode="out-in">
        <section v-if="running" key="active" class="turns">
          <h4>遇到重要转折时</h4>
          <linshe-tabs :model-value="preset" :options="presets" :disabled="saving" aria-label="转折记录的丰富程度" @update:model-value="choosePreset">
            <template #option="{ option }">
              <svg width="18" height="18" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">
                <path d="M10 18V9q1-6 8-6-1 7-8 7" />
                <path v-if="option.value >= 8" d="M10 14Q3 14 2 7q7 0 8 7" />
                <path v-if="option.value >= 16" d="M10 8Q5 7 6 2q5 1 4 6" />
              </svg>
              <span class="preset-name">{{ option.label }}</span>
            </template>
          </linshe-tabs>
          <Transition name="detail" mode="out-in">
            <p :key="preset" class="explanation">{{ explanation }}</p>
          </Transition>
          <div class="usage">
            <linshe-button variant="link" size="sm" tone="muted" :aria-expanded="expanded" @click="expanded = !expanded">
              用量详情
              <svg :class="{ rotated: expanded }" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 6 5 5 5-5" /></svg>
            </linshe-button>
            <Transition name="detail">
              <div v-if="expanded" class="numbers">
                <div class="usage-line">
                  <span>已开启 <strong>{{ enabledCount }}</strong> 人</span>
                  <span>今天已用 <strong>{{ budget.used }}</strong> 次</span>
                </div>
                <span class="usage-label">全员每天最多细写几次转折</span>
                <linshe-tabs v-model="limit" size="sm" :options="limits" :disabled="saving" aria-label="全员每天额外调用模型的次数上限" />
                <p>次数用完后仍会记录尝试，日程和普通练习不受影响。</p>
              </div>
            </Transition>
          </div>
          <section v-if="budget.photos" class="turns">
            <div class="master">
              <div class="master-copy">
                <h4>自动拍生活照</h4>
                <p>{{ autoPhotos ? '每段经历结束后都拍一张。已经拍过的就不再拍了。' : '只在你点「拍一张生活照」或「瞄一眼」时拍照。' }}</p>
              </div>
              <linshe-switch v-model="autoPhotos" :disabled="saving" aria-label="自动拍生活照" />
            </div>
            <Transition name="detail">
              <div v-if="autoPhotos" class="usage-line usage">
                <span>每张都会调用模型和生图服务</span>
                <span>今天已发起 <strong>{{ budget.photos.used }}</strong> 次</span>
              </div>
            </Transition>
          </section>
        </section>
        <p v-else-if="original" key="pausing" class="warning">暂停会撤下大家还没开始的尝试。恢复后，角色会在下次生成日程时再做打算。</p>
      </Transition>
      <div class="master turns">
        <div class="master-copy">
          <h4>手账音效</h4>
          <p>在这台设备上播放开合、换本和翻页的声音。</p>
        </div>
        <linshe-switch v-model="sound" :disabled="saving" aria-label="手账音效" />
      </div>
    </div>
    <template #footer>
      <linshe-button variant="ghost" :disabled="saving" @click="open = false">取消</linshe-button>
      <linshe-button :variant="!running && original ? 'danger' : 'primary'" :loading="saving" :disabled="unchanged"
        @click="emit('save', nextLimit, autoPhotos, sound)">{{ !running && original ? '暂停记录' : running && !original ? '恢复记录' : '保存' }}</linshe-button>
    </template>
  </linshe-modal>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import LinsheButton from './ui/LinsheButton.vue'
import LinsheModal from './ui/LinsheModal.vue'
import LinsheSwitch from './ui/LinsheSwitch.vue'
import LinsheTabs from './ui/LinsheTabs.vue'

const props = defineProps({ budget: { type: Object, required: true }, enabledCount: Number, saving: Boolean, soundEnabled: Boolean })
const emit = defineEmits(['save'])
const open = defineModel({ type: Boolean })
const running = ref(true)
const expanded = ref(false)
const limit = ref(8)
const previous = ref(8)
const original = ref(0)
const autoPhotos = ref(true)
const sound = ref(true)
const limits = computed(() => props.budget.limits.filter(n => n > 0).map(value => ({ label: value + ' 次', value })))
const presets = [
  { label: '精简', value: 4 },
  { label: '适中', value: 8 },
  { label: '丰富', value: 16 },
]
// 手动选过 32 或 64 次时保留精确值，打开设置或取消不会将它降回 16。
const preset = computed(() => Math.min(16, limit.value))
function choosePreset(value) {
  if (value !== preset.value) limit.value = value
}
const nextLimit = computed(() => running.value ? limit.value : 0)
const unchanged = computed(() => nextLimit.value === original.value &&
  autoPhotos.value === props.budget.photos?.enabled && sound.value === props.soundEnabled)
const explanation = computed(() => ({
  4: '只为少数转折多写几笔，节省用量。平常的练习照常记录。',
  8: '有些尝试会有后续。比如练琴时总是卡住，明天就试试放慢节拍。',
  16: '让更多角色有机会记下这次尝试的结果和下一步打算，用量也会随之增加。',
})[preset.value])

watch(() => props.budget.limit, value => { if (value) previous.value = value }, { immediate: true })
watch(open, visible => {
  if (!visible) return
  original.value = props.budget.limit
  autoPhotos.value = props.budget.photos?.enabled
  sound.value = props.soundEnabled
  running.value = props.budget.limit > 0
  limit.value = props.budget.limit || previous.value
  expanded.value = false
}, { immediate: true })
</script>

<style scoped>
.preferences { color: var(--text-primary); }
.master { display: flex; align-items: center; gap: 14px; }
.book { width: 48px; color: var(--accent); flex: none; }
.master-copy { flex: 1; }
.preferences h4 { font-size: var(--fs-lg); font-weight: 700; line-height: 1.5; margin: 0; }
.preferences p { color: var(--text-secondary); font-size: var(--fs-md); line-height: 1.7; margin: 0; }
.master-copy p { margin-top: 3px; }
.turns, .preferences .warning { margin-top: 20px; padding-top: 17px; border-top: 1px solid var(--border); }
.turns > h4 { margin-bottom: 12px; }
.preset-name { margin-left: 5px; }
.preferences .explanation { margin-top: 12px; min-height: 3.4em; color: color-mix(in srgb, var(--text-secondary) 70%, var(--text-primary)); }
.usage { margin-top: 8px; }
.usage svg { transition: transform var(--dur-interaction) var(--ease-standard); }
.rotated { transform: rotate(180deg); }
.numbers { display: grid; gap: 10px; padding-top: 8px; }
.usage-line { display: flex; align-items: baseline; justify-content: space-between; gap: 4px 12px; flex-wrap: wrap; font-size: var(--fs-base); }
.usage-line strong { font-size: var(--fs-md); font-variant-numeric: tabular-nums; }
.usage-label { font-size: var(--fs-base); color: var(--text-secondary); }
.numbers p { font-size: var(--fs-base); }
.detail-enter-active, .detail-leave-active { transition: opacity var(--dur-interaction) var(--ease-standard); }
.detail-enter-from, .detail-leave-to { opacity: 0; }
@media (max-width: 480px) {
  .master { gap: 10px; }
  .book { width: 36px; }
  .preferences p { font-size: var(--fs-base); }
}
</style>
