<template>
  <PeekFilm
    label="房间照片" :visible="visible" :suspended="zoom"
    :heading="shot?.room" :subtitle="caption" :people="shot?.people"
    :loading="shot?.busy" :progress="shot?.percent" :error="shot?.error" :empty="shot?.empty"
    :image="shot?.url" @open-image="zoom = true" @close="visible = false"
    @retry="open(shot.id, shot.room, shot.includeUser)" @retake="open(shot.id, shot.room, shot.includeUser)"
  >
    <template #actions>
      <linshe-button v-if="shot?.busy" size="sm" variant="ghost" @click="visible = false">后台拍摄</linshe-button>
      <linshe-button v-else-if="shot?.empty" size="sm" @click="visible = false">返回房间</linshe-button>
    </template>
  </PeekFilm>
  <Teleport to="body">
    <div v-if="shot?.url" style="--vel-z-index: 14000">
      <ImageLightbox :visible="zoom" :imgs="[shot.url]" :index="0"
        :show-regenerate="false" :show-upscale="false" :show-delete="false" @hide="zoom = false" />
    </div>
  </Teleport>
</template>

<script setup>
import { computed, defineAsyncComponent, inject, reactive, ref, shallowRef } from 'vue'
import LinsheButton from '../ui/LinsheButton.vue'
import PeekFilm from '../PeekFilm.vue'
import { takeResidencePhoto } from '../../api/index.js'

const ImageLightbox = defineAsyncComponent(() => import('../ImageLightbox.vue'))
const toast = inject('toast', null)
const visible = ref(false)
const zoom = ref(false)
const shot = shallowRef(null)
const caption = computed(() => {
  const names = shot.value?.people?.map(p => p.display_name).join('、')
  return [shot.value?.clock, names].filter(Boolean).join(' · ')
})
const pending = new Map()

// 关闭预览后仍可换房。每条流只写自己的照片，重新打开同一间时接回原进度。
async function open(id, room, includeUser = false) {
  visible.value = true
  if (pending.has(id)) {
    shot.value = pending.get(id)
    return
  }
  const photo = reactive({ id, room, includeUser, busy: true })
  pending.set(id, photo)
  shot.value = photo
  try {
    const result = await takeResidencePhoto(id, stage => Object.assign(photo, stage), includeUser)
    Object.assign(photo, result)
  } catch (error) {
    photo.error = error.message || '拍照失败，请重试'
  } finally {
    photo.busy = false
    pending.delete(id)
    if (!visible.value || shot.value !== photo) {
      if (photo.url) toast?.(`「${photo.room}」的照片已保存到图库的「日程」分类`, 'success')
      else toast?.(photo.empty || photo.error, photo.empty ? 'info' : 'error')
    }
  }
}
defineExpose({ open })
</script>
