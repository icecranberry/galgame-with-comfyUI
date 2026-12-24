import { defineStore } from 'pinia'
import { ref, shallowRef, computed } from 'vue'
import { getAppVersion } from '../api/index.js'
import { checkForUpdate, getSeenVersion, loadUpdateAnnotations, markUpdateSeen, nextUpdateDelay, shouldNotify } from '../utils/githubUpdate.js'

/**
 * 版本更新状态：系统设置页「有更新噢」标签与侧边栏设置项红点共用同一份数据。
 *
 * 本地版本由 GET /api/version 提供，远端 tag 通过 /api/github 查询，
 * 共用工坊的 GitHub 代理。
 * 到期后再查，失败静默，保留已有结果。注释由用户展开时按需加载。
 *
 * 提醒只出现一次：hasUpdate 同时要求「远端有更高的 tag」和「这个版本没被看过」，
 * 用户在标签上停留看过之后 markSeen() 记下版本号，标签与红点一起消失；
 * 直到远端又发布比本地版本更高的新 tag 才再次提醒。
 */
export const useUpdateStore = defineStore('updateInfo', () => {
  const info = shallowRef(null)
  const loading = ref(false)
  const loadingNotes = ref(false)
  const failed = ref(false)
  const seen = ref(getSeenVersion())
  let inflight = null

  const hasUpdate = computed(() => shouldNotify(info.value, seen.value))

  /** 记下当前远端版本已读：调用方是设置页的「有更新噢」标签 */
  function markSeen() {
    if (info.value?.latest) seen.value = markUpdateSeen(info.value.latest)
  }

  async function check({ force = false } = {}) {
    if (inflight) return inflight

    loading.value = true
    inflight = (async () => {
      try {
        // 先问后端「我这装的是哪版」，再拿它去比 GitHub 上的 tag
        const current = await getAppVersion()
        if (!current) throw new Error('后端没给出版本号（VERSION 文件缺失？）')
        info.value = await checkForUpdate({ force, currentVersion: current })
        failed.value = false
      } catch (err) {
        failed.value = true
        console.warn('[update] 检查更新失败：', err.message)
      } finally {
        loading.value = false
        inflight = null
      }
      return info.value
    })()
    return inflight
  }

  function start() {
    let timer, stopped = false
    async function tick() {
      await check()
      if (!stopped) timer = setTimeout(tick, nextUpdateDelay())
    }
    tick()
    return () => { stopped = true; clearTimeout(timer) }
  }

  async function loadNotes() {
    const current = info.value
    // A failed hover must not keep retrying the same requests on every mouse entry.
    if (!current || loadingNotes.value || current.annotationsFailed ||
        !current.tags.some(t => t.sha && t.annotation === undefined)) return
    loadingNotes.value = true
    try {
      const result = await loadUpdateAnnotations(current)
      if (info.value === current) info.value = result
    } finally {
      loadingNotes.value = false
    }
  }

  return { info, loading, loadingNotes, failed, hasUpdate, check, start, loadNotes, markSeen }
})
