<template>
  <linshe-modal v-model="open" title="配置自动打码模型" @after-leave="feedback = ''">
    <div class="model-guide">
      <p role="status" :class="{ issue }">
        {{ issue || `未找到自动打码模型（约 ${(spec.bytes / 1e6).toFixed(1)} MB）。手动框选仍可使用。` }}
      </p>
      <p>在运行邻舍.EXE 的电脑上，把下方提示词发给能下载和保存文件的 AI 编程助手。配置完成后，点击「重新检查」。</p>
      <linshe-input
        ref="promptField" type="textarea" :model-value="prompt" readonly :rows="9"
        aria-label="自动打码模型配置提示词" :spellcheck="false"
      />
      <p v-if="feedback === 'error'" role="status" class="issue">浏览器未允许复制，请手动复制已选中的提示词。</p>
    </div>
    <template #footer>
      <linshe-button :loading="checking" @click="$emit('recheck')">重新检查</linshe-button>
      <linshe-button variant="primary" :loading="copying" aria-live="polite" @click="copyPrompt">
        {{ feedback === 'success' ? '已复制' : '复制提示词' }}
      </linshe-button>
    </template>
  </linshe-modal>
</template>

<script setup>
import { ref } from 'vue'
import { MOMENT_CENSOR_MODEL as spec } from '../../../agent-core/src/shared/momentCensorModel.js'
import { copyTextToClipboard } from '../utils/clipboard.js'
import LinsheButton from './ui/LinsheButton.vue'
import LinsheInput from './ui/LinsheInput.vue'
import LinsheModal from './ui/LinsheModal.vue'

const open = defineModel({ type: Boolean, default: false })
defineProps({ checking: Boolean, issue: String })
defineEmits(['recheck'])
const promptField = ref(null), copying = ref(false), feedback = ref('')

// 供外部编程助手使用。建议 low，任务仅需按固定路径下载单个文件并校验。
const prompt = `请直接在本机为邻舍.EXE 的「朋友圈 → 投稿导出」配置自动打码模型。使用运行邻舍.EXE 后端的用户账号操作，仅安装模型文件，无需修改程序、安装依赖或上传任何图片。

1. 确定缓存根目录。按顺序取环境变量 LOCALAPPDATA、XDG_CACHE_HOME 中第一个非空值，都为空时使用用户主目录下的 .cache。在该目录下创建所需子目录，目标相对路径为
${spec.relativePath}

2. 检查目标文件。正确则直接复用，否则从以下固定版本地址下载到同目录的临时文件，允许跟随 HTTPS 重定向。
${spec.url}

3. 文件应为 ${spec.bytes} 字节，SHA-256 应为
${spec.sha256}
两项均匹配后才将临时文件改为目标文件名。若已有错误文件，先备份。下载或校验失败时保留原文件，清理本次临时文件并说明原因。

4. 复核安装路径、大小和 SHA-256。若后端正在运行，请通过本机 GET /api/moments/export/censor（默认 http://127.0.0.1:3099，按实际端口调整）确认 available 为 true。告诉我检查结果，并提醒我回到配置弹窗点击「重新检查」验证推理和启用自动检测。`

async function copyPrompt() {
  copying.value = true
  try {
    await copyTextToClipboard(prompt)
    feedback.value = 'success'
  } catch {
    promptField.value?.focus()
    promptField.value?.select()
    feedback.value = 'error'
  } finally {
    copying.value = false
  }
}
</script>

<style scoped>
.model-guide { display:grid; gap:12px; grid-template-columns:minmax(0, 1fr); }
.model-guide p { margin:0; color:var(--text-primary); font-size:var(--fs-base); line-height:1.65; overflow-wrap:anywhere; }
.model-guide .issue { color:var(--danger); }
</style>
