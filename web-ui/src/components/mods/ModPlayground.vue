<template>
  <section class="playground">
    <p class="info">试试同一句话在私聊和群聊里的效果。只预览内容包，不读取聊天或调用模型。</p>
    <form class="card setup" @submit.prevent="run">
      <label class="phrase">试说一句
        <linshe-input v-model="params.text" maxlength="500" placeholder="输入可能触发世界书的关键词" />
      </label>
      <label>世界书范围
        <linshe-select v-model="world" :options="worlds" aria-label="世界书范围" />
      </label>
      <label>会话
        <linshe-select v-model="params.channel" :options="channels" aria-label="会话类型" />
      </label>
      <label>整点（0–23）
        <linshe-input v-model.number="params.hour" type="number" min="0" max="23" required />
      </label>
      <linshe-button type="submit" variant="primary" :loading="busy" :disabled="busy">运行一次</linshe-button>
    </form>
    <p v-if="error" class="info warn" role="alert">{{ error }}</p>
    <p v-else-if="busy" class="info" role="status">正在试运行…</p>
    <p v-else-if="outdated" class="info" role="status">条件有变化，点击「运行一次」更新结果。</p>
    <div v-else-if="result" class="results" aria-live="polite">
      <article class="card">
        <h3>世界书 <small>命中 {{ result.lore.length }} / {{ result.total }}</small></h3>
        <div v-for="entry in result.lore" :key="entry.uid" class="entry">
          <h4>{{ entry.comment }} <small v-if="entry.comment !== nameOf(entry.modId)">{{ nameOf(entry.modId) }}</small></h4>
          <p>{{ entry.content }}</p>
        </div>
        <p v-if="!result.lore.length">{{ result.total ? '没有命中，换个关键词再试。' : '此范围下没有启用的 Mod 词条。' }}</p>
        <p v-if="result.skipped" class="warn">有 {{ result.skipped }} 条因预算跳过。</p>
        <p class="note">模拟只考虑绑定范围和默认预算。实际生成还取决于世界书开关、个人词条和上下文。</p>
      </article>
      <article class="card">
        <h3>当轮对话提示 <small>{{ result.prompts.selected.length }} 条</small></h3>
        <div v-for="item in result.prompts.selected" :key="item.modId + '/' + item.id" class="entry">
          <h4>{{ nameOf(item.modId) }} <small>{{ item.channel === 'both' ? '私聊和群聊' : item.channel === 'private' ? '私聊' : '群聊' }}</small></h4>
          <p>{{ item.text }}</p>
        </div>
        <p v-if="!result.prompts.selected.length">没有匹配的对话提示。可以更换关键词、时段或会话再试。</p>
        <p v-if="result.prompts.skipped" class="warn">有 {{ result.prompts.skipped }} 条超出预算。</p>
        <p class="note">按运行主机的时间匹配。私聊还会遵守本轮上下文预算。</p>
      </article>
      <article class="card">
        <h3>外观与服装 <small>服装改动 {{ result.clothing.total }} 件</small></h3>
        <div v-for="(colors, mode) in result.theme" :key="mode" class="palette">
          <span>{{ mode === 'warm' ? '暖色' : '暗夜' }}</span>
          <span v-if="!Object.keys(colors).length" class="note">跟随原版</span>
          <span v-for="(color, token) in colors" :key="token" class="chip" :style="{ backgroundColor: color }" :title="token + ' ' + color" />
        </div>
        <div v-for="item in result.clothing.sample" :key="item.tag" class="entry">
          <h4>{{ item.label }} <small>{{ item.tag }}</small></h4>
          <p class="note">{{ item.categories.join('、') }}<span v-if="item.aliases?.length"> · 别名 {{ item.aliases.join('、') }}</span></p>
          <p>{{ item.description }}</p>
        </div>
        <p v-if="result.clothing.total > result.clothing.sample.length" class="note">仅显示前 {{ result.clothing.sample.length }} 件，更多内容可到衣服库查看。</p>
      </article>
      <article v-if="result.backgrounds?.total" class="card">
        <h3>照相馆 <small>背景改动 {{ result.backgrounds.total }} 处</small></h3>
        <div v-for="item in result.backgrounds.sample" :key="item.id" class="entry">
          <h4>{{ item.label }} <small>{{ item.category }}</small></h4>
          <p>{{ item.description }}</p>
          <details>
            <summary>查看背景提示词</summary>
            <p>{{ item.prompt }}</p>
          </details>
        </div>
        <p v-if="result.backgrounds.total > result.backgrounds.sample.length" class="note">仅展示前 {{ result.backgrounds.sample.length }} 个背景。</p>
      </article>
    </div>
  </section>
</template>

<script setup>
import { computed, reactive, ref, shallowRef, watch } from 'vue'
import LinsheButton from '../ui/LinsheButton.vue'
import LinsheInput from '../ui/LinsheInput.vue'
import LinsheSelect from '../ui/LinsheSelect.vue'
import { probe } from '../../api/mods.js'

const props = defineProps({ state: { type: Object, required: true } })
const channels = [{ value: 'private', label: '私聊' }, { value: 'group', label: '群聊' }]
const nameOf = id => props.state.mods.find(row => row.id === id)?.name ?? id
const worlds = computed(() => [{ value: '', label: '仅不限范围的词条' },
  ...props.state.worlds.map(row => ({ value: String(row.id), label: row.name + (row.active ? '（当前）' : '') }))])
const world = ref(String(props.state.worlds.find(row => row.active)?.id ?? ''))
const params = reactive({ text: '', channel: 'private', hour: 21 })
const input = computed(() => ({ ...params, revision: props.state.revision, worldId: world.value ? Number(world.value) : null }))
const result = shallowRef(null), error = ref(''), busy = ref(false), lastRun = ref('')
const outdated = computed(() => lastRun.value && lastRun.value !== JSON.stringify(input.value))

let sequence = 0
async function run() {
  const seq = ++sequence
  busy.value = true
  error.value = ''
  lastRun.value = JSON.stringify(input.value)
  try {
    const response = await probe(input.value)
    if (seq === sequence) result.value = response
  } catch (err) {
    if (seq === sequence) error.value = err.message
  } finally {
    if (seq === sequence) busy.value = false
  }
}
watch(() => props.state.revision, run, { immediate: true })
</script>

<style scoped>
.playground { font-size: var(--fs-md); line-height: 1.65; overflow-wrap: anywhere; }
.playground .card { min-width: 0; padding: 20px; }
.playground p, .playground h4, .playground h3 { margin: 0; }
.playground .info { margin: 18px 0 14px; }
.playground .warn { color: var(--danger); }
.setup, .results { display: grid; gap: 16px; }
.setup { align-items: end; grid-template-columns: minmax(180px, 2fr) minmax(150px, 1fr) 110px 110px auto; margin-bottom: 16px; }
.setup label { display: grid; gap: 6px; min-width: 0; font-weight: 600; }
.results { grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }
.results h3, .results h4 { color: var(--text-bright); display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 12px; }
.results h3 { font-size: var(--fs-lg); margin-bottom: 12px; }
.entry summary { color: var(--text-secondary); cursor: pointer; font-size: var(--fs-base); }
.results small, .results .note { color: var(--text-secondary); font-size: var(--fs-base); font-weight: 500; }
.results p.note, .results .entry + .entry { margin-top: 12px; }
.entry + .entry { padding-top: 12px; border-top: 1px solid var(--border); }
.palette { display: flex; align-items: center; gap: 6px 10px; flex-wrap: wrap; margin-bottom: 8px; font-variant-numeric: tabular-nums; }
.palette .chip { display: inline-block; width: 22px; height: 22px; border-radius: 50%; border: 1px solid var(--border); }
@media (max-width: 980px) {
  .setup { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .phrase { grid-column: 1 / -1; }
  .results { grid-template-columns: minmax(0, 1fr); }
  .setup > :last-child { grid-column: 1 / -1; }
}
@media (max-width: 767px) {
  .playground { font-size: var(--fs-base); }
  .playground .card { padding: 14px; }
}
</style>
