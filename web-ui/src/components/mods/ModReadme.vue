<template>
  <section class="readme" aria-label="仓库介绍" :aria-busy="loading">
    <p v-if="!rendered && item.description" class="description">{{ item.description }}</p>
    <div v-if="loading || error || stale" class="status" role="status">
      <span>{{ loading ? '正在读取 README.md…' : stale ? '暂时无法更新，正在显示缓存的说明。' : error }}</span>
      <linshe-button v-if="!loading" variant="link" size="sm" @click="load">重试</linshe-button>
    </div>
    <p v-else-if="!rendered && !item.description" class="status">仓库暂未提供说明。</p>
    <div
      v-show="rendered" ref="article" class="markdown"
      @click="zoom" @keydown.enter="zoom" @keydown.space="zoom" @error.capture="imageError"
    />
    <Teleport to="body">
      <div v-if="images.length" style="--vel-z-index: 11000">
        <ImageLightbox
          :visible="zooming" :imgs="images" :index="index" :show-regenerate="false" :show-upscale="false"
          :show-delete="false" :show-download="false" @hide="zooming = false"
        />
      </div>
    </Teleport>
  </section>
</template>

<script setup>
import { defineAsyncComponent, onBeforeUnmount, onMounted, ref } from 'vue'
import LinsheButton from '../ui/LinsheButton.vue'
import { githubReadme } from '../../api/mods.js'
import { renderReadme } from './renderReadme.js'

const ImageLightbox = defineAsyncComponent(() => import('../ImageLightbox.vue'))
const props = defineProps({ item: { type: Object, required: true } })
const zooming = defineModel('zooming', { type: Boolean, required: true })
const article = ref(null), images = ref([]), index = ref(0)
const rendered = ref(false), loading = ref(false), stale = ref(false), error = ref('')
const controller = new AbortController()

async function load() {
  if (loading.value) return
  loading.value = true
  error.value = ''
  try {
    const result = await githubReadme(props.item, controller.signal)
    if (controller.signal.aborted) return
    const content = renderReadme(result.markdown, props.item)
    rendered.value = !!(content.textContent.trim() || content.querySelector('img'))
    article.value.replaceChildren(content)
    stale.value = result.stale
  } catch (err) {
    if (!controller.signal.aborted) error.value = 'README.md 读取失败。' + (err.status ? err.message : '')
  } finally {
    loading.value = false
  }
}

function zoom(event) {
  const img = event.target
  if (img.tagName !== 'IMG') return
  event.preventDefault()
  const list = Array.from(article.value.querySelectorAll('img'))
  index.value = list.indexOf(img)
  images.value = list.map(node => node.src)
  zooming.value = true
}
function imageError({ target }) {
  if (target.tagName === 'IMG') target.replaceWith(target.alt || '图片加载失败')
}

onMounted(load)
onBeforeUnmount(() => controller.abort())
</script>

<style scoped>
.readme { min-width: 0; font-size: var(--fs-md); line-height: 1.8; color: var(--text-primary); overflow-wrap: anywhere; }
.description { margin: 0; white-space: pre-wrap; }
.status { display: flex; gap: 8px; align-items: baseline; flex-wrap: wrap; margin: 0; font-size: var(--fs-base); color: var(--text-secondary); }
.status + .markdown, .description + .status { margin-top: 12px; }
.markdown :deep(:is(p, ul, ol, pre, table, details, blockquote)) { margin: .8em 0; }
.markdown :deep(:is(h1, h2, h3, h4, h5, h6)) { margin: 1.4em 0 .55em; font-size: var(--fs-lg); color: var(--text-bright); line-height: 1.5; }
.markdown :deep(h1) { font-size: var(--fs-2xl); }
.markdown :deep(h2) { font-size: var(--fs-xl); }
.markdown :deep(:is(ul, ol)) { padding-left: 1.65em; }
.markdown :deep(ul) { list-style: disc; }
.markdown :deep(ol) { list-style: decimal; }
.markdown :deep(li + li) { margin-top: .25em; }
.markdown :deep(a) { color: var(--accent-hover); text-decoration: underline; text-underline-offset: 3px; }
.markdown :deep(blockquote) { padding: .5em 1em; color: var(--text-secondary); border-left: 3px solid var(--accent); background: var(--bg-sunken); }
.markdown :deep(:is(code, kbd)) { font-size: .92em; padding: .15em .35em; border-radius: 4px; background: var(--bg-sunken); }
.markdown :deep(pre) { overflow: auto; padding: 12px 16px; background: var(--bg-sunken); border-radius: var(--radius-md); line-height: 1.6; }
.markdown :deep(pre code) { padding: 0; background: transparent; }
.markdown :deep(table) { display: block; overflow-x: auto; border-collapse: collapse; }
.markdown :deep(:is(th, td)) { padding: 6px 12px; border: 1px solid var(--border); }
.markdown :deep(th) { background: var(--bg-sunken); }
.markdown :deep(hr) { border: 0; border-top: 1px solid var(--border); margin: 1.5em 0; }
.markdown :deep(summary) { cursor: pointer; font-weight: 600; }
.markdown :deep(img) { max-width: 100%; height: auto; vertical-align: middle; cursor: zoom-in; }
.markdown :deep(img:focus-visible) { outline: 2px solid var(--accent); }
.markdown :deep(> :first-child), .markdown :deep(blockquote > :first-child) { margin-top: 0; }
.markdown :deep(> :last-child), .markdown :deep(blockquote > :last-child) { margin-bottom: 0; }
@media (prefers-reduced-motion: no-preference) {
  .markdown { animation: reveal .3s ease; }
  @keyframes reveal { from { opacity: 0; } to { opacity: 1; } }
}
@media (max-width: 600px) {
  .markdown :deep(h1) { font-size: var(--fs-xl); }
  .markdown :deep(h2) { font-size: var(--fs-lg); }
}
</style>
