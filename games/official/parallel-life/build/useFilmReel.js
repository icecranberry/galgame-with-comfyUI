import { computed, ref, watch } from 'vue'
import { FILMS } from './film.js'
import { scenePrintStyle } from './scenePrints.js'

export function listFilmEntries(run) {
  return Object.entries(run?.media || {}).map(([key, frame]) => {
    const stage = frame.stage || key
    const age = frame.age ?? (stage === 'final' ? run.life?.age : run.life?.[stage + 'Age'])
    const label = frame.choiceLabel || FILMS[key] || frame.caption || '人生剧照'
    return { ...frame, key, stage, age, label, proofStyle: scenePrintStyle(frame) }
  })
  // Insertion order is exposure order; a reborn life repeats ages, so age is not a sort key.
}

export function useFilmReel(run, get) {
  const filmEntries = computed(() => listFilmEntries(run.value))
  const waiting = computed(() => filmEntries.value.some((frame) => frame.status === 'pending'))
  const activeFilmKey = ref(''), spotlight = ref(''), films = ref({})
  const requests = new Map()

  async function fetchPictures() {
    const session = run.value?.sessionId
    if (!session) return
    await Promise.all(filmEntries.value.filter((frame) => frame.status === 'ready').map((frame) => {
      const token = JSON.stringify([session, frame.key, frame.url])
      if (requests.has(token)) return requests.get(token)
      const request = get('/film?sessionId=' + encodeURIComponent(session) + '&stage=' + encodeURIComponent(frame.key))
        .then(({ src }) => {
          const current = run.value?.media[frame.key]
          if (run.value?.sessionId !== session || current?.status !== 'ready' || current.url !== frame.url) return
          if (src) films.value = { ...films.value, [frame.key]: src }
          else requests.delete(token)
        }).catch(() => requests.delete(token))
      requests.set(token, request)
      return request
    }))
  }

  // A new choice moves the projector. A finished image develops in its existing slot.
  watch([() => run.value?.sessionId, filmEntries], ([session, frames], [previousSession, previousFrames = []]) => {
    const fresh = session !== previousSession
    if (fresh) {
      requests.clear()
      films.value = {}
      activeFilmKey.value = ''
      spotlight.value = ''
    }
    const latest = frames.at(-1)
    const selected = frames.some((frame) => frame.key === activeFilmKey.value)
    if (!selected || latest?.key !== previousFrames.at(-1)?.key) activeFilmKey.value = latest?.key || ''
    void fetchPictures()
  }, { immediate: true, flush: 'sync' })

  function show(key) {
    if (run.value?.media[key]?.status !== 'ready') return
    activeFilmKey.value = key
    spotlight.value = key
  }

  return { filmEntries, waiting, activeFilmKey, films, spotlight, fetchPictures, show, close: () => { spotlight.value = '' } }
}
