import { computed, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { getMemorySky, getMemoryStar } from '../../api/index.js'

export const types = {
  knowledge: { label: '知识', color: '#89caff' },
  emotion: { label: '情感', color: '#ff92b1' },
  event: { label: '事件', color: '#76e7cf' },
  skill: { label: '技能', color: '#baabff' },
  letter: { label: '信件', color: '#ffd18b' },
}
export const options = [
  { label: '全部类型', value: '' },
  ...Object.entries(types).map(([value, t]) => ({ label: t.label, value })),
  { label: '约定线索', value: 'promise' },
]
const dayMs = 86400000
const localDay = (value) => {
  const d = new Date(value)
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-')
}

export function useMemorySky(initial) {
  const data = shallowRef(),
    failure = ref(false),
    query = ref(''),
    kind = ref(''),
    cid = ref(initial?.cid || ''),
    selected = ref('')
  const detail = shallowRef(),
    error = ref(''),
    loading = ref(false),
    playing = ref(false),
    through = ref('')
  let listRequest, detailRequest, timer, playback
  const directory = computed(() => new Map((data.value?.owners ?? []).map((o) => [o.cid, o])))
  const owner = computed(() => directory.value.get(cid.value) ?? (cid.value === initial?.cid ? initial : undefined))
  const records = computed(() =>
    (data.value?.items ?? [])
      .map((item) => ({
        ...item,
        day: localDay(item.at),
        name: item.title || '未命名记忆',
        color: types[item.kind]?.color ?? '#9fc2f7',
        important: item.importance >= 4,
        promise:
          item.kind !== 'letter' && /约定|约好|约会|承诺|相约/.test([item.title, ...(item.tags ?? [])].join(' ')),
      }))
      .sort((a, b) => a.at.localeCompare(b.at)),
  )
  const dates = computed(() => [...new Set(records.value.map((m) => m.day))].sort())
  const last = computed(() => Math.max(0, dates.value.length - 1))
  const index = computed(() =>
    through.value
      ? Math.max(
          0,
          dates.value.findLastIndex((d) => d <= through.value),
        )
      : last.value,
  )
  const day = computed(() => dates.value[index.value])
  const allTime = computed(() => index.value === last.value)
  const cutoff = computed(() =>
    allTime.value ? Date.parse(data.value?.now) : Date.parse(day.value + 'T23:59:59.999'),
  )
  const visibleLinks = computed(() =>
    (data.value?.links ?? []).filter((l) => allTime.value || (l.at && Date.parse(l.at) <= cutoff.value)),
  )
  const related = computed(() => {
    const ids = new Set()
    for (const { a, b } of visibleLinks.value) {
      if (a === cid.value) ids.add(b)
      if (b === cid.value) ids.add(a)
    }
    return systems.value.filter((n) => ids.has(n.id) && n.visible)
  })
  const items = computed(() => {
    const needle = query.value.toLowerCase().trim()
    const now = cutoff.value
    return records.value.map((m) => {
      const text = [directory.value.get(m.cid)?.name, m.title, ...(m.tags ?? [])].join(' ').toLowerCase()
      const matches = !kind.value || (kind.value === 'promise' ? m.promise : m.kind === kind.value)
      const visible = matches && m.day <= day.value && text.includes(needle)
      const recalled = m.recalled && Date.parse(m.recalled) <= now ? Date.parse(m.recalled) : 0
      const elapsed = Math.max(0, (now - Math.max(Date.parse(m.at), recalled)) / dayMs)
      const recent = !!recalled && now - recalled < dayMs
      const lum = Math.min(1, 0.48 + 0.42 * Math.exp(-elapsed / 42) + 0.025 * m.importance + (recent ? 0.2 : 0))
      return { ...m, recent, visible, lum }
    })
  })
  const systems = computed(() => {
    const owners = new Map()
    for (const m of items.value) {
      if (!owners.has(m.cid))
        owners.set(m.cid, {
          id: m.cid,
          avatar: directory.value.get(m.cid)?.avatar,
          name: directory.value.get(m.cid)?.name || '未命名',
          group: m.cid.startsWith('group_'),
          total: 0,
          lum: 0,
          visible: false,
        })
      if (!m.visible) continue
      const n = owners.get(m.cid)
      n.total++
      n.lum = Math.max(n.lum, m.lum)
      n.visible = true
      n.recent ||= m.recent
      n.latest = m
    }
    return [...owners.values()]
  })
  const chart = computed(() => ({
    owner: owner.value,
    selected: selected.value,
    nodes: owner.value ? items.value.filter((m) => m.cid === cid.value) : systems.value,
    links: visibleLinks.value,
  }))
  const shown = computed(() => chart.value.nodes.filter((n) => n.visible))
  const rows = computed(() =>
    owner.value
      ? [...shown.value].reverse()
      : [...shown.value].sort((a, b) => b.latest.at.localeCompare(a.latest.at)),
  )
  const current = computed(() => shown.value.find((n) => n.id === selected.value))
  watch(current, (m) => {
    if (!m) selected.value = ''
  })
  function pause() {
    playing.value = false
    clearInterval(playback)
  }
  function seek(i) {
    through.value = i >= last.value ? '' : dates.value[i]
  }
  function play() {
    if (playing.value) return pause()
    selected.value = ''
    if (allTime.value) seek(0)
    playing.value = true
    playback = setInterval(
      () => {
        if (document.hidden) return
        seek(index.value + 1)
        if (allTime.value) pause()
      },
      Math.max(310, Math.min(1250, 18000 / (last.value || 1))),
    )
  }
  function choose(id) {
    pause()
    if (!id || id === initial?.cid || directory.value.has(id)) {
      selected.value = ''
      cid.value = id
    } else selected.value = id
  }
  function clear() {
    pause()
    query.value = ''
    kind.value = ''
    through.value = ''
  }
  async function refresh() {
    if (listRequest || document.hidden) return
    listRequest = new AbortController()
    try {
      const result = await getMemorySky(listRequest.signal)
      data.value = result
      failure.value = false
      if (cid.value && !owner.value) choose('')
      if (through.value && !dates.value.includes(through.value)) seek(index.value)
    } catch (e) {
      if (e.name !== 'AbortError') failure.value = true
    } finally {
      listRequest = null
    }
  }
  async function openPage(after = 0, view = detail.value?.view || 'matches') {
    detailRequest?.abort()
    const request = new AbortController()
    detailRequest = request
    loading.value = true
    error.value = ''
    try {
      const page = await getMemoryStar(selected.value, after, request.signal, view)
      if (!request.signal.aborted) {
        detail.value = after ? { ...page, messages: [...detail.value.messages, ...page.messages] } : page
      }
    } catch (e) {
      if (request.signal.aborted) return
      if (e.status === 404) {
        detail.value = null
        error.value = '这条记录已经不可用。'
      } else error.value = '未能读取来源，请重试。'
    } finally {
      if (!request.signal.aborted) loading.value = false
    }
  }
  watch(selected, (id) => {
    detailRequest?.abort()
    detail.value = null
    error.value = ''
    if (id) openPage()
  })
  onMounted(() => {
    refresh()
    timer = setInterval(refresh, 60000)
    document.addEventListener('visibilitychange', refresh)
  })
  onBeforeUnmount(() => {
    pause()
    clearInterval(timer)
    listRequest?.abort()
    detailRequest?.abort()
    document.removeEventListener('visibilitychange', refresh)
  })
  return {
    data,
    failure,
    query,
    kind,
    selected,
    detail,
    error,
    loading,
    playing,
    owner,
    last,
    index,
    day,
    allTime,
    related,
    chart,
    rows,
    current,
    pause,
    seek,
    play,
    choose,
    clear,
    refresh,
    openPage,
  }
}
