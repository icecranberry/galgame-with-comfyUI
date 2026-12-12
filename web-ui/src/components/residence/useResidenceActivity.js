import { computed, shallowRef, watch } from 'vue'
import { getResidenceActivity } from '../../api/index.js'
import { onEvent } from '../../stores/unifiedStream.js'
import { roomLife } from './roomLife.js'

export function useResidenceActivity(active, rooms, characters) {
  const snapshot = shallowRef(null)
  const status = shallowRef('loading')
  const clock = computed(() => snapshot.value?.clock ?? '')
  const lives = computed(() => {
    const raw = new Map(snapshot.value?.residents?.map((r) => [r.id, r]))
    const members = new Map(characters.value.map((c) => [c.id, c]))
    return new Map(rooms.value.map((room) => [room.id, roomLife(room, raw, members)]))
  })
  watch(
    active,
    (open, _, cleanup) => {
      snapshot.value = null
      if (!open) return
      status.value = 'loading'
      let timer, timeout, request
      function pause() {
        clearTimeout(timer)
        clearTimeout(timeout)
        request?.abort()
        request = null
      }
      async function refresh() {
        pause()
        if (document.hidden) return
        const controller = new AbortController()
        request = controller
        timeout = setTimeout(() => controller.abort(), 10000)
        let delay = 15000
        try {
          const next = await getResidenceActivity(controller.signal)
          if (controller !== request) return
          snapshot.value = next
          status.value = next.disabled ? 'disabled' : 'live'
          delay = Math.max(500, next.nextMinuteMs || 60000) + 160
        } catch {
          if (controller !== request) return
          status.value = 'offline'
          snapshot.value = null
        } finally {
          if (controller === request) {
            clearTimeout(timeout)
            request = null
            timer = setTimeout(refresh, delay)
          }
        }
      }
      function queue() {
        pause()
        if (!document.hidden) timer = setTimeout(refresh, 160)
      }
      const off = [
        onEvent('schedule_changed', queue),
        onEvent('schedule_state_change', queue),
        onEvent('connected', queue),
        onEvent('schedule_reset_progress', (event) => {
          if (event.phase === 'complete') queue()
        }),
        watch(rooms, queue),
      ]
      document.addEventListener('visibilitychange', refresh)
      cleanup(() => {
        pause()
        off.forEach((stop) => stop())
        document.removeEventListener('visibilitychange', refresh)
      })
      refresh()
    },
    { immediate: true },
  )
  const weather = computed(() => snapshot.value?.weather ?? null)
  return { lives, status, clock, weather }
}
