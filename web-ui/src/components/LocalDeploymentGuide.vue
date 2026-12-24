<template>
  <linshe-modal v-model="open" title="本地部署指南" wide @after-leave="expanded = {}">
    <div class="deployment-guide">
      <section class="hero">
        <h4>Gemma 4 写文，Anima 按需配图</h4>
        <p class="model-intro">文字模型选用 <strong>RPBizkit-Gemma4-v2-26B-A4B</strong>（Q8_0 约 25 GiB）。它针对角色扮演做了微调，适合聊天和朋友圈创作。PolyStrata 可把部分专家权重放在系统内存中。</p>
        <ul class="highlights">
          <li>
            <strong>日常创作</strong>
            <span>纯文字聊天、发帖和评论只需加载 Gemma。</span>
          </li>
          <li>
            <strong>按需配图</strong>
            <span>Gemma 先写好画面描述，再切换到 Anima。多张配图可以一次排队生成。</span>
          </li>
          <li>
            <strong>可选线上备用</strong>
            <span>完全本地时忙则排队。混合部署可把识图、长输入或忙时请求交给已授权的线上模型。</span>
          </li>
        </ul>
      </section>

      <section class="benchmark">
        <p class="requirements"><strong>8 GB 显存可试分时加载</strong>，先分别测试文字和生图，必要时改用较低量化和较小画幅。8 GB 下尚未验证 Q8 和 32K 上下文。</p>
        <p class="hardware">作者实测 <strong>RTX 5070 Ti 16 GB</strong> <span>Ryzen 7 5700X3D</span> <span>48 GB DDR4-3200</span></p>
        <dl class="speeds">
          <div><dt>Gemma Q8 输出</dt><dd><strong>{{ benchmark.text }}</strong> token/s</dd></div>
          <div><dt>单次文字处理</dt><dd><strong>{{ benchmark.response }}</strong> 秒</dd></div>
          <div><dt>Anima 配图</dt><dd><strong>{{ benchmark.image }}</strong> 秒 / 张</dd></div>
        </dl>
        <p class="sample">{{ benchmark.sample }}{{ benchmark.latest }}</p>
      </section>

      <section>
        <table class="comparison" aria-label="完全本地与混合部署对比">
          <thead>
            <tr>
              <th scope="col">方案对比</th>
              <th v-for="plan in plans" :key="plan.value" scope="col">{{ plan.label }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in comparison" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td v-for="plan in plans" :key="plan.value">{{ row[plan.value] }}</td>
            </tr>
          </tbody>
          <tfoot>
            <tr>
              <th scope="row">交给 Agent</th>
              <td v-for="plan in plans" :key="plan.value">
                <div class="plan-actions">
                  <linshe-button
                    :variant="plan.value === 'hybrid' ? 'primary' : 'secondary'"
                    size="sm"
                    :aria-label="'复制' + plan.label + '提示词'"
                    @click="copyPrompt(plan)"
                  >
                    复制提示词
                  </linshe-button>
                  <linshe-button
                    variant="link"
                    size="sm"
                    :aria-expanded="!!expanded[plan.value]"
                    :aria-label="(expanded[plan.value] ? '收起' : '预览') + plan.label + '提示词'"
                    @click="expanded[plan.value] = !expanded[plan.value]"
                  >
                    {{ expanded[plan.value] ? '收起' : '预览' }}
                  </linshe-button>
                </div>
              </td>
            </tr>
          </tfoot>
        </table>
        <p class="game-note"><strong>游戏让路可选。</strong>随附的 GemmaManager 通用版会在指定游戏启动时卸载 Gemma，保留 ComfyUI。游戏期间能否配图取决于剩余显存。</p>
        <p class="agent-note">将提示词复制给本机 AI 编程助手，并告诉它邻舍的安装路径。助手会先询问是否启用管理器。</p>
        <template v-for="plan in plans" :key="plan.value">
          <Transition name="prompt-reveal" @after-enter="showPreview">
            <div v-if="expanded[plan.value]" class="prompt-preview">
              <pre tabindex="0" :aria-label="plan.label + '部署提示词'">{{ plan.prompt }}</pre>
            </div>
          </Transition>
        </template>
      </section>
    </div>
  </linshe-modal>
</template>

<script setup>
import { inject, ref } from 'vue'
import LinsheButton from './ui/LinsheButton.vue'
import LinsheModal from './ui/LinsheModal.vue'
import { deploymentBenchmark as benchmark, deploymentPlans as plans } from '../data/localDeployment.js'
import { copyTextToClipboard } from '../utils/clipboard.js'

const comparison = [
  { label: '文字主力', local: 'RPBizkit-Gemma4-v2-26B-A4B（Q8_0 纯文本 · 并发 1）', hybrid: 'Gemma 4 主力 + 线上 API 承接溢出' },
  { label: '本地生图', local: 'Anima 按需加载', hybrid: 'Anima 按需加载' },
  { label: '视觉与溢出', local: '纯文本，忙时排队', hybrid: '识图、超长输入与忙时请求可走线上' },
  { label: '隐私与账单', local: '全留本机 · 0 元', hybrid: '日常留本机 0 元 · 溢出按量计费' },
  { label: '游戏让路', local: '暂卸 Gemma，暂停文字生成', hybrid: '暂卸 Gemma，文字可走线上' },
  { label: '适合谁', local: '彻底隐私 · 纯本地零花费', hybrid: '综合体验最优（推荐）' },
]

const open = defineModel({ type: Boolean })
const toast = inject('toast')
const expanded = ref({})

function showPreview(el) {
  el.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
}

async function copyPrompt({ value, label, prompt }) {
  try {
    await copyTextToClipboard(prompt)
    toast?.(`已复制「${label}」部署提示词`, 'success')
  } catch {
    expanded.value[value] = true
    toast?.('浏览器未允许复制，请选中提示词手动复制', 'warning')
  }
}
</script>

<style scoped>
.deployment-guide { font-size: var(--fs-base); color: var(--text-primary); line-height: 1.65; }
.deployment-guide section + section { margin-top: 16px; }
.deployment-guide h4, .deployment-guide p, .deployment-guide dl, .deployment-guide dd, .deployment-guide ul { margin: 0; }
.deployment-guide h4 { font-size: var(--fs-lg); line-height: 1.45; text-wrap: balance; }
.deployment-guide .model-intro { margin-top: 6px; color: var(--text-secondary); text-wrap: pretty; }
.deployment-guide .model-intro strong { color: var(--text-primary); }
.deployment-guide .highlights {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px 16px;
  margin-top: 12px;
  padding: 12px 14px;
  list-style: none;
  border-radius: var(--radius-md);
  background: color-mix(in srgb, var(--accent) 6%, var(--bg-sunken));
  border: 1px solid var(--border);
}
.highlights li { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.highlights li + li { border-left: 1px solid var(--border); padding-left: 16px; }
.highlights strong { font-size: var(--fs-base); color: color-mix(in srgb, var(--accent) 68%, var(--text-primary)); }
.highlights span { font-size: var(--fs-sm); color: var(--text-secondary); line-height: 1.55; text-wrap: pretty; }
.deployment-guide .benchmark { padding-top: 14px; border-top: 1px solid var(--border); }
.deployment-guide .sample { font-size: var(--fs-sm); color: var(--text-secondary); }
.deployment-guide .requirements { text-wrap: pretty; }
.deployment-guide .hardware { display: flex; flex-wrap: wrap; gap: 0 12px; margin-top: 8px; }
.deployment-guide .speeds { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin: 12px 0 8px; }
.speeds > div + div { border-left: 1px solid var(--border); padding-left: 20px; }
.speeds dt { color: var(--text-secondary); }
.speeds dd { font-variant-numeric: tabular-nums; white-space: nowrap; }
.speeds strong { font-size: var(--fs-2xl); line-height: 1.45; color: color-mix(in srgb, var(--accent) 68%, var(--text-primary)); }
.comparison { width: 100%; border-collapse: collapse; table-layout: fixed; text-align: left; }
.comparison th, .comparison td { padding: 7px 12px; border-bottom: 1px solid var(--border); overflow-wrap: anywhere; }
.comparison th { text-align: left; font-weight: 600; }
.comparison thead th { font-size: var(--fs-md); background: color-mix(in srgb, var(--accent) 9%, transparent); }
.comparison thead th:first-child { width: 21%; }
.comparison tfoot th, .comparison tfoot td { padding-block: 10px; border: none; }
.plan-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.deployment-guide .game-note { margin-top: 4px; text-wrap: pretty; }
.deployment-guide .agent-note { margin-top: 6px; font-size: var(--fs-sm); color: var(--text-secondary); text-wrap: pretty; }
.prompt-preview { display: grid; grid-template-rows: 1fr; }
.prompt-preview pre {
  min-height: 0;
  max-height: min(36vh, 300px);
  margin: 0;
  overflow: auto;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font: inherit;
  user-select: text;
}
.prompt-preview pre::before { content: ''; display: block; height: 10px; }
.prompt-reveal-enter-active, .prompt-reveal-leave-active {
  transition: grid-template-rows 0.3s var(--ease-standard), opacity 0.3s var(--ease-standard);
}
.prompt-reveal-enter-from, .prompt-reveal-leave-to { grid-template-rows: 0fr; opacity: 0; }
@media (max-width: 700px) {
  .deployment-guide .highlights { grid-template-columns: 1fr; gap: 10px; padding: 10px 12px; }
  .highlights li + li { border-left: none; border-top: 1px solid var(--border); padding-left: 0; padding-top: 10px; }
  .speeds dt { font-size: var(--fs-sm); }
  .comparison th, .comparison td { padding: 7px 5px; font-size: var(--fs-sm); }
  .comparison tbody td { text-wrap: balance; }
  .comparison thead th { font-size: var(--fs-base); }
  .comparison thead th:first-child { width: 25%; }
  .plan-actions { flex-direction: column; align-items: flex-start; gap: 2px; }
}
@media (max-width: 520px) {
  .deployment-guide .speeds { grid-template-columns: 1fr; gap: 4px; }
  .speeds > div { display: flex; align-items: baseline; justify-content: space-between; gap: 4px; }
  .speeds > div + div { border: none; padding-left: 0; }
  .speeds strong { font-size: var(--fs-xl); }
}
</style>
