<template>
  <linshe-modal v-model="open" :title="project?.published ? '发布更新' : '发布 Mod'" @after-leave="feedback = ''">
    <div class="publish-guide">
      <ol>
        <li v-if="project">核对 {{ project.name }} v{{ project.version }} 的内容和依赖。</li>
        <li v-else>准备好要公开的 Mod，检查内容、版本和依赖。</li>
        <li>发布到 GitHub 公开仓库，添加 <code>linshe-mod</code> 主题。</li>
        <li>在「导入 Mod」用仓库链接预览，再刷新「市场」。</li>
      </ol>
      <section>
        <h4>交给 AI 的提示词</h4>
        <p ref="promptText" class="prompt" tabindex="0">{{ prompt }}</p>
      </section>
      <p v-if="feedback === 'error'" class="feedback" role="status">浏览器未允许复制，请手动复制上方提示词。</p>
    </div>
    <template #footer>
      <a class="guide-link" href="/api/mods/guide#:~:text=复制发布提示词" target="_blank" rel="noopener noreferrer">Mod 开发指南 ↗</a>
      <linshe-button variant="primary" aria-live="polite" :loading="copying" @click="copyPrompt">
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="8" y="8" width="13" height="13" rx="3" /><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2" />
        </svg>
        {{ feedback === 'success' ? '已复制' : '复制提示词' }}
      </linshe-button>
    </template>
  </linshe-modal>
</template>

<script setup>
import { computed, ref } from 'vue'
import LinsheButton from '../ui/LinsheButton.vue'
import LinsheModal from '../ui/LinsheModal.vue'
import { copyTextToClipboard } from '../../utils/clipboard.js'

const open = defineModel({ type: Boolean, default: false })
const props = defineProps({ project: Object })
const promptText = ref(null)
const copying = ref(false), feedback = ref('')

// 供外部编程助手使用。建议 medium，需核对多份文件、仓库状态与发布范围。
const prompt = computed(() => {
  const row = props.project
  const repo = row?.published?.repo
  const target = row ? '请在 mods/local/ 下找到' + (row.type === 'code' ? '代码扩展' : '内容包') + ' ' + row.id + '，当前版本为 ' + row.version + '。' : ''
  const destination = repo ? '上次发布到 ' + repo + '，请先核对仓库 ID ' + row.published.repoId + ' 和线上版本。' : '若路径或目标 GitHub 公开仓库不明确，先问我。'
  return `请按 docs/mod-development.md 的「发布到 GitHub」章节，帮我把当前 Mod 发布到邻舍.EXE 市场。${target}${destination}

检查版本、依赖和分发许可，排除密钥、私人数据和备份。用项目的 agent-core/scripts/mod.mjs 生成并校验发布文件。更新时递增版本，沿用原仓库、包 ID 和发布格式，保留同仓库的其他包。

先预览发布计划，列出账号、仓库、分支、文件和版本。等我确认后再提交到默认分支根目录，添加 linshe-mod 主题。

用 node agent-core/scripts/mod.mjs github inspect ${repo || 'owner/repo'}${row ? ' --link' : ''} 核对实际发布仓库${row ? '并关联本地项目' : '，将 owner/repo 换成实际仓库名'}。返回仓库链接、验证结果和未完成项。`
})

async function copyPrompt() {
  if (copying.value) return
  copying.value = true
  try {
    await copyTextToClipboard(prompt.value)
    feedback.value = 'success'
  } catch {
    if (promptText.value) window.getSelection()?.selectAllChildren(promptText.value)
    feedback.value = 'error'
  } finally { copying.value = false }
}
</script>

<style scoped>
.publish-guide { display: grid; gap: 16px; color: var(--text-primary); font-size: var(--fs-md); line-height: 1.65; overflow-wrap: anywhere; }
.publish-guide ol { display: grid; gap: 6px; margin: 0; padding-inline-start: 1.5em; }
.publish-guide li::marker { color: var(--accent-hover); font-weight: 700; }
.publish-guide code { font-size: var(--fs-base); user-select: text; }
.publish-guide h4 { margin: 0 0 8px; font-size: var(--fs-md); color: var(--text-bright); }
.publish-guide p { margin: 0; font-size: var(--fs-base); line-height: 1.65; }
.prompt { padding: 12px 14px; background: var(--bg-sunken); border-radius: var(--radius-md); white-space: pre-wrap; user-select: text; cursor: text; }
.feedback { color: var(--text-secondary); }
.guide-link { margin-right: auto; align-self: center; color: var(--accent-hover); font-size: var(--fs-base); font-weight: 600; }
@media (max-width: 767px) { .publish-guide { font-size: var(--fs-base); gap: 12px; } }
</style>
