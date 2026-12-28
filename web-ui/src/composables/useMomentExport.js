import { computed, inject, onBeforeUnmount, onMounted, reactive, ref, shallowRef, watch } from 'vue'
import { getMomentBatch, request } from '../api/index.js'
import { momentDay, useMomentsStore } from '../stores/moments.js'
import { useMomentStickers } from './useMomentStickers.js'
import { canvasOf, exportPost, loadPhoto } from '../utils/momentExport/render.js'
import { detectRegions, hasMask, paintRegions } from '../utils/momentExport/masks.js'
import { languages, preference } from '../utils/momentExport/files.js'
import { exportBatch } from '../utils/momentExport/batch.js'

function contains(outer, inner) {
  return outer.x <= inner.x && outer.y <= inner.y &&
    outer.x + outer.w >= inner.x + inner.w && outer.y + outer.h >= inner.y + inner.h
}

export function useMomentExport(visible) {
  const toast = inject('toast')
  const store = useMomentsStore()
  const scope = ref('liked'), selectedDays = ref(new Set())
  const allRows = computed(() => visible.value ? store.directory.filter(row => scope.value === 'all' || row.liked) : [])
  const days = computed(() => {
    const stats = new Map()
    for (const { day, imageCount } of allRows.value) {
      if (!stats.has(day)) stats.set(day, { posts: 0, photos: 0 })
      const counts = stats.get(day)
      counts.posts++
      // A directory loaded before the server update has no photo counts.
      if (imageCount == null) counts.photos = null
      else if (counts.photos !== null) counts.photos += imageCount
    }
    return stats
  })
  const rows = computed(() => allRows.value.filter(row => selectedDays.value.has(row.day)))
  const entries = shallowRef([]), focus = ref(''), loading = ref(false), loadError = ref('')
  const drafts = new Map(), translations = new Map()
  const current = computed(() => entries.value.find(item => item.key === focus.value) || entries.value[0])
  const firstByDay = computed(() => {
    const first = new Map()
    for (const item of entries.value) {
      const day = momentDay(item.post.date)
      if (!first.has(day)) first.set(day, item)
    }
    return first
  })
  const checked = computed(() => entries.value.filter(item => item.selected))
  const options = reactive({ quality: 95 })
  let qualityEdited = false
  function setQuality(quality) {
    qualityEdited = true
    options.quality = quality
    remember('quality', quality)
  }
  const defaultMask = reactive({
    style: 'mosaic', transparency: 0, size: 55, density: 150,
    parts: { genitals: true, breast: false }, sticker: null,
  })
  // One threshold for every photo, including those with their own sticker or part settings.
  const detectionThreshold = ref(50)
  const maskScope = ref('photo')
  const editItem = computed(() => maskScope.value === 'photo' && current.value?.url ? current.value : null)
  const mask = computed(() => editItem.value?.mask ?? defaultMask)
  function previewItem(item) {
    focus.value = item.key
    maskScope.value = 'photo'
  }
  watch([current, visible], () => { maskScope.value = 'photo' })

  // Copy on the first edit only. Browsing a photo keeps it linked to the defaults.
  function editableMask() {
    const item = editItem.value
    if (!item) return defaultMask
    if (!item.customMask) item.customMask = { ...defaultMask, parts: { ...defaultMask.parts } }
    return item.customMask
  }
  const canDetect = mask => Object.values(mask.parts).some(Boolean)
  const detectionEnabled = computed(() => checked.value.some(item => item.url)
    ? checked.value.some(item => item.url && canDetect(item.mask)) : canDetect(defaultMask))
  function partEnabled({ part }, parts) {
    if (part === 'vulva' || part === 'penis') return parts.genitals
    if (part === 'nipple') return parts.breast
    return true // Manual boxes have no model label.
  }
  const enabled = reactive({ zh: true, ja: false, en: false })
  const selectedLanguages = computed(() => Object.keys(enabled).filter(key => enabled[key]))
  let languagesEdited = false
  function toggleLanguage(key) {
    if (enabled[key] && selectedLanguages.value.length === 1) return
    languagesEdited = true
    enabled[key] = !enabled[key]
    remember('languages', selectedLanguages.value)
  }
  // Count, translation and file output all use the same per-picture choices.
  const jobs = computed(() => {
    const cards = selectedLanguages.value
    return checked.value.map(item => {
      const variants = item.mode === 'photo' ? ['photo'] : item.mode === 'both' ? [...cards, 'photo'] : cards
      return { item, variants }
    })
  })
  const count = computed(() => jobs.value.reduce((n, job) => n + job.variants.length, 0))
  const directory = shallowRef(null), canPick = !!window.showDirectoryPicker
  const stickerLibrary = useMomentStickers(defaultMask, editableMask)
  const { importing, switching } = stickerLibrary
  const busy = ref(false), status = ref(''), errors = shallowRef([]), hasModel = ref(false)
  let read, task, disposed = false, maskEdited = false

  let pendingDay
  function selectDays(next, preferred) {
    pendingDay = next.has(preferred) ? preferred : [...next].find(day => !selectedDays.value.has(day))
    selectedDays.value = next
  }
  watch(scope, () => selectDays(new Set()), { flush: 'sync' })
  function useRange(start, end) {
    const match = [...days.value.keys()].filter(day => (!start || day >= start) && (!end || day <= end))
    if (!match.length) {
      toast('所选日期没有动态', 'warning')
      return false
    }
    selectDays(new Set(match), match[0])
    return match[0]
  }

  function itemFor(post, index) {
    const url = post.images[index] || ''
    const key = `${post.id}/${index}`
    const cached = drafts.get(key)
    if (cached && cached.url === url) {
      cached.post = post
      return cached
    }
    // Retain lower-confidence predictions so lowering the threshold needs no new scan.
    const boxes = reactive([]), customMask = ref(null)
    const itemMask = computed(() => customMask.value ?? defaultMask)
    const regions = computed(() => {
      const manual = boxes.filter(box => box.manual)
      // Don't paint a second layer of PNGs inside a manual mask.
      return boxes.filter(box => {
        if (box.manual) return true
        if (box.score < detectionThreshold.value / 100) return false
        return partEnabled(box, itemMask.value.parts) && !manual.some(area => contains(area, box))
      })
    })
    const hasManual = computed(() => boxes.some(box => box.manual))
    const item = reactive({ key, post, index, url, selected: false, mode: 'card', commentIds: new Set(), boxes, regions, hasManual, removed: [],
      customMask, mask: itemMask, scanned: false, scanError: '', seed: Math.floor(Math.random() * 4294967296) })
    drafts.set(key, item)
    return item
  }
  async function refresh() {
    read?.abort()
    if (!visible.value || busy.value) return
    read = new AbortController()
    const { signal } = read
    loading.value = true
    loadError.value = ''
    errors.value = []
    const next = []
    try {
      const list = rows.value
      for (let i = 0; i < list.length; i += 96) {
        const { posts } = await getMomentBatch(list.slice(i, i + 96).map(row => row.id), signal)
        signal.throwIfAborted()
        for (const raw of posts) {
          const post = exportPost(raw)
          if (post.images.length) post.images.forEach((_, index) => next.push(itemFor(post, index)))
          else if (post.text) next.push(itemFor(post, 0))
        }
      }
      entries.value = next
      focus.value = firstByDay.value.get(pendingDay)?.key || current.value?.key || ''
      pendingDay = undefined
    } catch (error) {
      if (!signal.aborted) loadError.value = error.message
    } finally {
      if (!signal.aborted) loading.value = false
    }
  }
  watch([visible, () => rows.value.map(row => row.id).join(',')], refresh, { immediate: true })
  const toggleComment = id => {
    const ids = current.value.commentIds
    if (ids.has(id)) ids.delete(id)
    else ids.add(id)
  }
  function addRegion(box) {
    const { boxes, removed } = current.value
    current.value.scanError = ''
    removed.length = 0
    boxes.push(box)
  }
  function removeRegion(index) {
    const { boxes, regions, removed } = current.value
    const target = boxes.indexOf(regions.at(index))
    if (target === -1) return
    // Restore the original draw order, including boxes hidden by the part filter.
    const [box] = boxes.splice(target, 1)
    removed.push({ index: target, box })
  }
  function restoreRegion() {
    const { boxes, removed } = current.value
    const entry = removed.pop()
    if (entry) boxes.splice(entry.index, 0, entry.box)
  }

  async function remember(key, value) {
    try { await preference(key, value) }
    catch { toast('本次可用，浏览器未能记住该设置', 'warning') }
  }
  function rememberMask() {
    if (maskScope.value !== 'default') return
    maskEdited = true
    const { style, transparency, size, density, parts } = defaultMask
    return remember('mask', { style, transparency, size, density, parts: { ...parts }, detectionThreshold: detectionThreshold.value })
  }
  function setMask(key, value) {
    editableMask()[key] = value
    if (key === 'style') rememberMask()
  }
  function togglePart(part) {
    const { parts } = editableMask()
    parts[part] = !parts[part]
    rememberMask()
  }
  async function pick() {
    try {
      directory.value = await window.showDirectoryPicker({ mode: 'readwrite', id: 'moment-export' })
      await remember('directory', directory.value)
      return true
    } catch (err) {
      if (err.name !== 'AbortError') toast('无法写入，请重新选择文件夹', 'error')
      return false
    }
  }
  const modelSetupOpen = ref(false), checkingModel = ref(false), modelIssue = ref('')
  async function checkModel(verify = false) {
    if (checkingModel.value) return
    checkingModel.value = true
    try {
      const { available } = await request('/moments/export/censor', { cache: 'no-store' })
      if (disposed) return
      if (!available) {
        hasModel.value = false
        modelIssue.value = verify ? '仍未找到匹配的模型，请核对安装目录、文件名和大小。' : ''
        return
      }
      // The initial GET checks size only. Verify checksum and inference on a blank image after setup.
      if (verify) await detectRegions(canvasOf(1, 1))
      if (disposed) return
      hasModel.value = true
      modelIssue.value = ''
      if (verify) {
        modelSetupOpen.value = false
        toast('打码模型验证通过，已启用自动检测', 'success')
      }
    } catch (err) {
      hasModel.value = false
      modelIssue.value = err.status ? err.message : '无法检查打码模型，请确认本机服务正在运行后重试。'
    } finally {
      checkingModel.value = false
    }
  }
  onMounted(async () => {
    checkModel()
    const [handle, saved, mask, savedLanguages, quality] = await Promise.all(
      ['directory', 'settings', 'mask', 'languages', 'quality'].map(key => preference(key).catch(() => null)),
    )
    if (disposed) return
    if (canPick && handle && !directory.value) directory.value = handle
    const savedQuality = quality ?? saved?.quality
    if (!qualityEdited && [95, 88, 0].includes(savedQuality)) options.quality = savedQuality
    if (!languagesEdited && Array.isArray(savedLanguages)) {
      const keys = Object.keys(enabled)
      if (keys.some(key => savedLanguages.includes(key))) {
        for (const key of keys) enabled[key] = savedLanguages.includes(key)
      }
    }
    // Older versions stored the mask with the last completed export.
    const previous = mask || saved
    if (!maskEdited && previous) {
      if (Number.isInteger(previous.detectionThreshold)) {
        detectionThreshold.value = Math.max(24, Math.min(95, previous.detectionThreshold))
      }
      for (const key of ['style', 'transparency', 'size', 'density']) if (previous[key] != null) defaultMask[key] = previous[key]
      const savedParts = previous.parts
      if (savedParts) {
        const { parts } = defaultMask
        // Keep the merged group on if either of its old categories was on.
        parts.genitals = savedParts.genitals ?? (savedParts.vulva !== false || savedParts.penis !== false)
        parts.breast = savedParts.breast ?? savedParts.nipple ?? false
      }
    }
  })
  async function run(fn) {
    if (busy.value || loading.value || loadError.value) return
    busy.value = true
    task = new AbortController()
    const { signal } = task
    try { await fn(signal) }
    catch (err) {
      if (!disposed) toast(signal.aborted ? '已停止，已导出的文件会保留' : err.message, signal.aborted ? 'info' : 'error')
    } finally {
      busy.value = false
      status.value = ''
    }
  }
  const cancel = () => task?.abort()
  onBeforeUnmount(() => { disposed = true; read?.abort(); cancel() })

  function showModelIssue(err) {
    // Only a missing or invalid model (HTTP 424) needs setup. Keep image errors per photo.
    if (err.status !== 424) return false
    hasModel.value = false
    modelIssue.value = err.message
    modelSetupOpen.value = true
    return true
  }
  const pendingPhotos = computed(() => checked.value.filter(item =>
    item.url && !item.hasManual && !item.scanned && canDetect(item.mask),
  ))
  async function scanPhoto(item, signal) {
    const photo = await loadPhoto(item.url)
    signal.throwIfAborted()
    const detected = await detectRegions(photo, signal)
    signal.throwIfAborted()
    item.removed.length = 0
    item.boxes.splice(0, item.boxes.length, ...detected)
    item.scanned = true
    item.scanError = ''
    return item.regions.length > 0
  }
  function detect() {
    if (!pendingPhotos.value.length) return
    return run(async signal => {
      const photos = pendingPhotos.value
      let failures = 0, hits = 0
      for (const [i, item] of photos.entries()) {
        signal.throwIfAborted()
        status.value = `检测中 ${i + 1} / ${photos.length}`
        try {
          if (await scanPhoto(item, signal)) hits++
        } catch (err) {
          signal.throwIfAborted()
          item.scanError = err.message
          if (showModelIssue(err)) return
          failures++
        }
      }
      toast(`已检测 ${photos.length} 张，${hits} 张有打码区域，${failures} 张失败。请检查成品`, failures ? 'warning' : 'info')
    })
  }
  const pending = computed(() => pendingPhotos.value.length)
  function maskBlock(items) {
    for (const item of items) {
      if (item.mask.style !== 'sticker' || !hasMask(item)) continue
      if (importing.value || switching.value) return '正在读取贴纸'
      if (!item.mask.sticker) return '请先添加 PNG 贴纸'
    }
    return ''
  }
  const blocked = computed(() => maskBlock(checked.value))
  const copyBlocked = computed(() => current.value ? maskBlock([current.value]) : '')
  function save(retry = false) {
    return run(async signal => {
      if (canPick && !directory.value && !await pick()) return
      const only = retry ? errors.value : null
      const total = only ? only.length : count.value
      status.value = `导出中 0 / ${total}`
      const result = await exportBatch({
        jobs: jobs.value, directory: directory.value, options: { ...options },
        cache: translations, signal, only,
        progress: (done, text) => { status.value = `${text} ${done} / ${total}` },
      })
      errors.value = result.errors
      if (result.errors.length) {
        toast({
          message: `已导出 ${result.saved} 张，失败 ${result.errors.length} 张`,
          description: result.errors.length === 1 ? result.errors[0].reason : '点击失败张数查看每张图片的失败原因',
          type: 'warning',
        })
      } else toast(`已导出 ${result.saved} 张`, 'success')
    })
  }
  watch(jobs, () => { errors.value = [] })
  function copyOptions(id, url, index) {
    const item = entries.value.find(row => row.post.id === id && row.index === index && row.url === url)
    return { applyMask: photo => paintRegions(photo, item) }
  }
  return { scope, days, selectedDays, selectDays, useRange, entries, firstByDay, current, previewItem, checked, enabled, toggleLanguage,
    options, setQuality, count, loading, loadError, refresh, pick, canPick, directory, toggleComment, ...stickerLibrary, rememberMask,
    modelSetupOpen, checkingModel, modelIssue, checkModel, hasModel,
    languages, maskScope, mask, setMask, togglePart, detectionThreshold, detectionEnabled, detect, addRegion, removeRegion, restoreRegion,
    pending, blocked, copyBlocked, status, busy, errors, save, cancel, copyOptions }
}
