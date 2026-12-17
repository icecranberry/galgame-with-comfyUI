<template>
  <section class="card stage">
    <h3>试一次对话和配图</h3>
    <p class="hint">仅模拟角色和模型输入。切换组合或改完扩展设置后，点击「查看结果」。</p>
    <form class="fields" @submit.prevent="run">
      <label>模拟角色
        <linshe-select v-model="params.characterId" aria-label="模拟角色" :options="characters" />
      </label>
      <label>整点（0–23）
        <linshe-input v-model.number="params.hour" type="number" min="0" max="23" :disabled="params.useClock" required />
      </label>
      <linshe-tabs v-model="params.channel" size="sm" aria-label="会话" :options="channels" />
      <linshe-tabs v-model="shot" size="sm" aria-label="画面" :options="shots" />
      <label class="phrase">对话内容
        <linshe-input v-model="params.text" type="textarea" :rows="2" :maxlength="500" />
      </label>
      <linshe-button type="submit" :loading="busy" :disabled="busy" variant="primary">查看结果</linshe-button>
    </form>
    <div class="clock">
      <label>按程序时间预览 <linshe-switch v-model="params.useClock" aria-label="按程序时间预览" /></label>
      <linshe-button size="sm" variant="link" :disabled="busy" @click="run(true)">记录一次模拟出图</linshe-button>
      <linshe-button size="sm" variant="link" :disabled="busy" @click="run('turn')">模拟一轮回复</linshe-button>
      <linshe-button v-if="hasDraftFilter && params.channel === 'private'" size="sm" variant="link" :disabled="busy" @click="draftTrial">模拟发送失败</linshe-button>
    </div>
    <p v-if="error" class="problem" role="alert">{{ error }}</p>
    <p v-else-if="dirty" role="status" class="hint">参数已变，重新查看结果。</p>
    <div v-else-if="result" class="readouts" aria-live="polite">
      <div>
        <h4>日程与着装</h4>
        <p>{{ result.activity || '暂无活动' }} · {{ result.outfits.exclusive?.name || '沿用角色原设' }}</p>
        <p v-if="result.outfits.exclusive">{{ result.outfits.exclusive.description }}</p>
        <p v-for="item in result.outfits.limited" :key="item.id">{{ item.name }} · {{ item.description }}</p>
        <h4>追加到本轮的提示</h4>
        <p>{{ result.prompt || '无' }}</p>
        <p v-if="saved" role="status" class="hint">模拟回复已写入试装台，重新查看可预览下一轮。</p>
      </div>
      <div>
        <h4>正面提示词 · {{ result.hour }} 时</h4>
        <p>{{ result.image.prompt }}</p>
        <h4>负面提示词</h4>
        <p>{{ result.image.negative || '空' }}</p>
        <h4 v-if="result.loras?.length">角色 LoRA</h4>
        <p v-for="lora in result.loras" :key="lora.path">{{ lora.path }} × {{ lora.weight ?? '默认' }} {{ lora.triggerWord }}</p>
        <p v-if="recorded" role="status" class="hint">已通知扩展。未请求模型或生成图片。</p>
      </div>
    </div>
    <div class="trial">
      <mod-slot v-if="params.channel === 'private'" name="chat.private" :context="{ characterId: params.characterId, draft: params.text, appendDraft }" />
      <mod-slot v-else name="chat.group" :context="{ groupId: 1, draft: params.text, appendDraft }" />
      <mod-slot name="studio" :context="studio" />
      <p v-if="outfits[slot]" class="hint">本次搭配模拟 · {{ outfits[slot].customPrompt }}</p>
      <p v-if="hasFrameFilter || chosenFrame" class="hint">试装画幅 · {{ frame.width }} × {{ frame.height }}</p>
      <p v-if="hasTimeFilter" class="hint">会话显示时间 · {{ displayTime }}</p>
    </div>
  </section>
</template>

<script setup>
import { computed, reactive, ref, shallowRef, onMounted } from 'vue'
import LinsheInput from '../ui/LinsheInput.vue'
import LinsheSelect from '../ui/LinsheSelect.vue'
import LinsheTabs from '../ui/LinsheTabs.vue'
import LinsheButton from '../ui/LinsheButton.vue'
import LinsheSwitch from '../ui/LinsheSwitch.vue'
import ModSlot from './ModSlot.vue'
import { studioContext, validStudioFrame } from '../../utils/modStudio.js'
import { initialPhotoStudioFrame } from '../../utils/photoStudioDimensions.js'
import { simulateCode } from '../../api/mods.js'
import { hasDraftFilter, restoreChatDraft, codeClients, filterStudioFrame, chatDisplayTime } from '../../stores/modCode.js'

const characters = [{ value: 1, label: '小满' }, { value: 2, label: '阿澈' }]
const shots = [{ value: 'solo', label: '单人' }, { value: 'pair', label: '合照' }]
const channels = [{ value: 'private', label: '私聊' }, { value: 'group', label: '群聊' }]
const params = reactive({ characterId: 1, hour: 21, useClock: false, text: '', channel: 'private' })
const recorded = ref(false)
const saved = ref(false)
const shot = ref('solo'), result = shallowRef(null), error = ref(''), busy = ref(false)
const input = computed(() => ({ ...params, duo: shot.value === 'pair' }))
const outfits = reactive({})
const hasFrameFilter = computed(() => codeClients.value.some(c => c.filters.has('studio.frame')))
const hasTimeFilter = computed(() => codeClients.value.some(c => c.filters.has('chat.timeOffset')))
const displayTime = computed(() => chatDisplayTime(Date.now(), params.channel).d.toLocaleString('zh-CN', { hour12: false }))
const chosenFrame = shallowRef(null)
const frame = computed(() => chosenFrame.value ?? filterStudioFrame(initialPhotoStudioFrame(), {}, validStudioFrame))
const slot = computed(() => shot.value === 'pair' ? 'second' : 'first')
const studio = computed(() => studioContext(() => ({
  characterId: params.characterId, duo: shot.value === 'pair', secondCharacterId: 3 - params.characterId,
  slot: slot.value, outfit: outfits[slot.value], frame: frame.value,
}), change => { outfits[change.slot] = change.outfit }, next => { chosenFrame.value = next }))
const last = ref('')
const dirty = computed(() => last.value !== JSON.stringify(input.value))
function appendDraft(text) {
  const next = [params.text, text].filter(Boolean).join('\n')
  if (next.length > 500) return false
  params.text = next
  return true
}
function draftTrial() {
  const next = restoreChatDraft('上一条未发送的测试消息', { current: params.text, characterId: params.characterId, mode: 'dialogue' })
  if (next !== null) params.text = next.slice(0, 500)
}
async function run(record = false) {
  if (busy.value) return
  busy.value = true
  error.value = ''
  last.value = JSON.stringify(input.value)
  try {
    result.value = await simulateCode({ ...input.value, record: record === true, saveTurn: record === 'turn' })
    recorded.value = record === true
    saved.value = record === 'turn'
  }
  catch (err) { error.value = err.message }
  finally { busy.value = false }
}
onMounted(run)
</script>

<style scoped>
.stage { min-width: 0; display: grid; gap: 12px; }
.stage p, .stage h3, .stage h4 { margin: 0; }
.hint { color: var(--text-secondary); font-size: var(--fs-base); }
.trial { min-width: 0; overflow-wrap: anywhere; }
.problem { color: var(--danger); }
.fields { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; align-items: end; }
.fields label { display: grid; gap: 5px; }
.clock, .clock label { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; font-size: var(--fs-base); }
.readouts > div { min-width: 0; overflow-wrap: anywhere; }
.phrase { grid-column: span 3; }
.readouts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.readouts > div { padding: 14px; border-radius: var(--radius-md); background: var(--bg-sunken); white-space: pre-line; }
.readouts h4 { font-size: var(--fs-base); color: var(--text-secondary); }
.readouts p + h4 { margin-top: 12px; }
@media (max-width: 800px) {
  .fields { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .readouts { grid-template-columns: minmax(0, 1fr); }
  .phrase, .fields > :last-child { grid-column: 1 / -1; }
}
</style>
