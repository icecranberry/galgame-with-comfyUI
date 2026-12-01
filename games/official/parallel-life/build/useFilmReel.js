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

export function useFilmReel(run, get, canAutoOpen) {
  const filmEntries = computed(() => listFilmEntries(run.value))
  const waiting = computed(() => filmEntries.value.some((frame) => frame.status === 'pending'))
  const activeFilmKey = ref(''), films = ref({})
  const requests = new Map()
  const autoOpen = new Set()

  function fetchPicture(frame, version) {
    const session = run.value?.sessionId
    if (!session || frame?.status !== 'ready' || !frame.url) return
    const token = JSON.stringify([session, frame.key, frame.url])
    if (requests.has(token)) return requests.get(token)
    const freshness = version ? '&v=' + encodeURIComponent(version) : ''
    const request = get('/film?sessionId=' + encodeURIComponent(session) + '&stage=' + encodeURIComponent(frame.key) + freshness)
      .then(async ({ src }) => {
        if (!src) throw new Error('剧照没有图片')
        const image = new Image()
        image.src = src
        await image.decode()
        const current = run.value?.media[frame.key]
        if (requests.get(token) !== request || run.value?.sessionId !== session || current?.status !== 'ready' || current.url !== frame.url) return
        films.value = { ...films.value, [frame.key]: src }
        if (autoOpen.delete(frame.key) && !activeFilmKey.value && canAutoOpen()) activeFilmKey.value = frame.key
        return src
      }).catch(() => {
        if (requests.get(token) === request) requests.delete(token)
      })
    requests.set(token, request)
    return request
  }

  const fetchPictures = () => Promise.all(filmEntries.value.map(frame => fetchPicture(frame)))

  function refreshPicture(base, url) {
    const frame = filmEntries.value.find(frame => frame.status === 'ready' && frame.url === base)
    if (!frame) return
    requests.delete(JSON.stringify([run.value.sessionId, frame.key, frame.url]))
    return fetchPicture(frame, url)
  }

  // Restored pictures stay in the reel. Only pictures that finish during play open themselves.
  watch([() => run.value?.sessionId, filmEntries], ([session, frames], [previousSession, previousFrames = []]) => {
    if (session !== previousSession) {
      requests.clear()
      autoOpen.clear()
      films.value = {}
      activeFilmKey.value = ''
    } else {
      const previouslyReady = new Set(previousFrames.filter(frame => frame.status === 'ready').map(frame => frame.key))
      for (const frame of frames) {
        if (frame.status === 'ready' && !previouslyReady.has(frame.key)) autoOpen.add(frame.key)
      }
    }
    void fetchPictures()
  }, { immediate: true, flush: 'sync' })

  async function show(key) {
    const session = run.value?.sessionId
    const frame = filmEntries.value.find(frame => frame.key === key)
    autoOpen.delete(key)
    const src = await fetchPicture(frame)
    if (!src || run.value?.sessionId !== session || films.value[key] !== src || !canAutoOpen()) return false
    activeFilmKey.value = key
    return true
  }

  return { filmEntries, waiting, activeFilmKey, films, fetchPictures, refreshPicture, show, close: () => { activeFilmKey.value = '' } }
}
