<template>
  <linshe-modal v-model="open" title="本地部署指南" wide @after-leave="expanded = {}">
    <div class="deployment-guide">
      <section class="hero">
        <h4>Gemma 4 + Anima 单卡双常驻：文风胜过 DeepSeek，高频畅聊零账单</h4>
        <p class="model-intro">文字核心选用 <strong>RPBizkit-Gemma4-v2-26B-A4B</strong>（RicardoEstep 已破甲版，Q8_0 约 25 GiB）：基于谷歌 MoE 底座的专门 RP 微调版，不用复杂破甲预设，给足人设与文风示例即可发挥约八成付费旗舰的文学表现，专精角色对话与活人感（重逻辑与代码偏弱）。</p>
        <ul class="highlights">
          <li>
            <strong>八成旗舰文风，胜过 DeepSeek</strong>
            <span>Q8 高精量化压低幻觉，支持超长上下文，活人感与细腻度优于 DeepSeek，省下 API 钱买奶茶。</span>
          </li>
          <li>
            <strong>MoE 高速推理，单卡双常驻</strong>
            <span>26B 总参仅激活 4B，速度碾压稠密模型；PolyStrata 默认摘掉原生视觉（省 1 GB+ 给 Anima）、并发 1，写文配图同卡稳跑。</span>
          </li>
          <li>
            <strong>扬长避短，混合体验最优</strong>
            <span>日常畅聊由本地全速零成本扛下；遇到识图、复杂推理、高并发或打游戏时，再交给线上 API 承接。</span>
          </li>
        </ul>
      </section>

      <section class="benchmark">
        <p class="requirements">建议配置 <strong>32 GB 内存 + 12 GB 显存</strong>（纯文本单跑可低至 8 GB 显存，低配可选 Q4/Q5）</p>
        <p class="hardware">作者实测 <strong>RTX 5070 Ti 16 GB</strong> <span>Ryzen 7 5700X3D</span> <span>48 GB DDR4-3200</span></p>
        <dl class="speeds">
          <div><dt>Gemma 4 Q8 输出</dt><dd><strong>44.7</strong> token/s</dd></div>
          <div><dt>单次文字回复</dt><dd><strong>9</strong> 秒</dd></div>
          <div><dt>Anima 高清配图</dt><dd><strong>34</strong> 秒 / 张</dd></div>
        </dl>
        <p class="sample">实测口径：Gemma 4 摘除视觉、并发 1，与 Anima 双常驻且生图优先（中位数，不含排队：文字 123 次 / 中位 232 token，配图 92 张 / 1600×1200、31 步）。</p>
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
        <p class="game-note"><strong>16 GB 显存可边玩《原神》《绝区零》边用 Anima 配图</strong>：开游戏自动暂卸 Gemma、保留 ComfyUI，退出后恢复。</p>
        <p class="agent-note">复制上方提示词发给 AI 编程助手，即可自动检查硬件、部署调优并完成实测验收。</p>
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
import { deploymentPlans as plans } from '../data/localDeployment.js'
import { copyTextToClipboard } from '../utils/clipboard.js'

const comparison = [
  { label: '文字主力', local: 'RPBizkit-Gemma4-v2-26B-A4B（Q8_0 纯文本 · 并发 1）', hybrid: 'Gemma 4 主力 + 线上 API 承接溢出' },
  { label: '本地生图', local: 'Anima 常驻', hybrid: 'Anima 常驻' },
  { label: '视觉与溢出', local: '默认摘除视觉省显存（可自留），忙时排队', hybrid: '摘除视觉让显存，识图、忙时与复杂推理交线上' },
  { label: '隐私与账单', local: '全留本机 · 0 元', hybrid: '日常留本机 0 元 · 溢出按量计费' },
  { label: '游戏让路', local: '暂卸 Gemma，保留 Anima', hybrid: '暂卸 Gemma，文字无缝切线上' },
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
