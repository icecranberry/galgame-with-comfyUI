<template>
  <linshe-modal
    :model-value="modelValue"
    title="编辑 LoRA 资料"
    :transition-ms="300"
    :close-disabled="saving"
    @update:model-value="emit('update:modelValue', $event)"
    @after-leave="emit('after-leave')"
  >
    <form v-if="item" class="profile-form" @submit.prevent="save">
      <div class="profile-top">
        <div class="profile-image">
          <img v-if="coverSrc" :src="coverSrc" alt="LoRA 封面" />
          <span v-else>暂无封面</span>
        </div>
        <div class="profile-actions">
          <span class="profile-path">{{ item.path }}</span>
          <div class="profile-buttons">
            <linshe-button size="sm" :loading="reading" :disabled="saving" @click="fileInput.$el.click()">
              {{ coverSrc ? '更换封面' : '上传封面' }}
            </linshe-button>
            <linshe-button v-if="isManual('cover')" size="sm" variant="link" :disabled="busy" @click="reset('cover')">恢复自动封面</linshe-button>
          </div>
          <div hidden>
            <linshe-input ref="fileInput" type="file" accept="image/*" aria-label="选择封面" @change="pickCover" />
          </div>
        </div>
      </div>
      <div class="profile-field">
        <div class="profile-label">
          <label :for="id + '-name'">名称</label>
          <linshe-button v-if="isManual('displayName')" size="sm" variant="link" :disabled="busy" aria-label="恢复自动名称" @click="reset('displayName')">恢复自动</linshe-button>
        </div>
        <linshe-input :id="id + '-name'" :model-value="name" :maxlength="160" :disabled="saving" @update:model-value="setName" />
      </div>
      <div class="profile-field">
        <div class="profile-label">
          <label :for="id + '-words'">触发词</label>
          <linshe-button v-if="isManual('triggerWords')" size="sm" variant="link" :disabled="busy" aria-label="恢复自动触发词" @click="reset('triggerWords')">恢复自动</linshe-button>
          <linshe-button v-else size="sm" variant="link" :disabled="busy" @click="setWords('')">不使用触发词</linshe-button>
        </div>
        <linshe-input
          :id="id + '-words'" type="textarea" :rows="3" :model-value="words" :maxlength="4000"
          :disabled="saving" :placeholder="isManual('triggerWords') ? '不使用触发词' : '多个触发词用逗号或换行分隔'"
          @update:model-value="setWords"
        />
      </div>
      <p v-if="error" class="profile-error" role="alert">{{ error }}</p>
    </form>
    <template #footer>
      <linshe-button variant="ghost" :disabled="saving" @click="emit('update:modelValue', false)">取消</linshe-button>
      <linshe-button variant="primary" :loading="saving" :disabled="reading || !dirty || !name.trim()" @click="save">保存资料</linshe-button>
    </template>
  </linshe-modal>
</template>

<script setup>
import { computed, ref, useId, watch } from 'vue'
import { editLoraProfile } from '../api/index.js'
import { normalizeImage } from '../utils/imageUpload.js'
import LinsheButton from './ui/LinsheButton.vue'
import LinsheInput from './ui/LinsheInput.vue'
import LinsheModal from './ui/LinsheModal.vue'

const props = defineProps({ modelValue: Boolean, item: Object })
const emit = defineEmits(['update:modelValue', 'saved', 'after-leave'])
const id = useId()
const fileInput = ref(null)
const name = ref('')
const words = ref('')
const changes = ref({})
const saving = ref(false)
const reading = ref(false)
const error = ref('')
const busy = computed(() => saving.value || reading.value)
const dirty = computed(() => Object.keys(changes.value).length > 0)
const coverSrc = computed(() => changes.value.cover === null
  ? props.item?.automatic.previewUrl : changes.value.cover || props.item?.previewUrl)

watch(() => props.modelValue, open => {
  if (!open) return
  changes.value = {}
  error.value = ''
  name.value = props.item.displayName
  words.value = props.item.triggerWords.join(', ')
})

function isManual(field) {
  return field in changes.value ? changes.value[field] !== null : props.item.manual[field]
}

function setName(value) {
  name.value = value
  changes.value.displayName = value
}

function setWords(value) {
  words.value = value
  changes.value.triggerWords = value
}

function reset(field) {
  if (props.item.manual[field]) changes.value[field] = null
  else delete changes.value[field]
  if (field === 'displayName') name.value = props.item.automatic.displayName
  if (field === 'triggerWords') words.value = props.item.automatic.triggerWords.join(', ')
  error.value = ''
}

async function pickCover(event) {
  const file = event.target.files?.[0]
  event.target.value = ''
  if (!file || busy.value) return
  const draft = changes.value
  error.value = ''
  reading.value = true
  try {
    draft.cover = await normalizeImage(file)
  } catch (err) {
    if (changes.value === draft) error.value = err.message
  } finally {
    reading.value = false
  }
}

async function save() {
  if (busy.value || !dirty.value || !name.value.trim()) return
  error.value = ''
  saving.value = true
  try {
    const result = await editLoraProfile(props.item.id, changes.value)
    emit('saved', result)
    emit('update:modelValue', false)
  } catch (err) {
    error.value = err.message
  } finally {
    saving.value = false
  }
}
</script>

<style scoped>
.profile-form { display: grid; gap: 16px; }
.profile-top { display: flex; align-items: center; gap: 14px; }
.profile-image {
  display: grid;
  place-items: center;
  width: clamp(88px, 24vw, 128px);
  aspect-ratio: 1;
  flex: none;
  overflow: hidden;
  border-radius: var(--radius-md);
  background: var(--bg-primary);
  font-size: var(--fs-sm);
  color: var(--text-secondary);
}
.profile-image img { width: 100%; height: 100%; min-height: 0; object-fit: cover; }
.profile-actions { display: grid; min-width: 0; gap: 12px; }
.profile-buttons, .profile-label { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.profile-path { overflow-wrap: anywhere; font-size: var(--fs-sm); line-height: 1.5; color: var(--text-secondary); }
.profile-field { display: grid; gap: 6px; min-width: 0; }
.profile-label { justify-content: space-between; min-height: 26px; font-size: var(--fs-base); font-weight: 600; color: var(--text-bright); }
.profile-error { margin: 0; color: var(--danger); font-size: var(--fs-sm); line-height: 1.5; overflow-wrap: anywhere; }
</style>
