<template>
  <DiaryIcon v-if="moduleId === 'diary'" :size="20" />
  <GamepadIcon v-else-if="moduleId === 'games'" :size="20" />
  <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
    <path :d="paths.get(moduleId) ?? defaultPath" />
  </svg>
</template>

<script setup>
import DiaryIcon from './DiaryIcon.vue'
import GamepadIcon from './GamepadIcon.vue'

defineProps({ moduleId: { type: String, required: true } })
</script>

<script>
// Match the navigation glyphs for chat, media, encounters, schedule, town and mail.
const paths = new Map([
  ['private', 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z'],
  ['vision', 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z'],
  ['group', 'M15 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M16 3.5a3.8 3.8 0 0 1 0 7.1 M17 14.2a4 4 0 0 1 4 4V20'],
  ['moments', 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M10 3.3l4 6.9 M18.6 5.8l-4.1 7 M20.6 14.6h-8 M14 20.7l-4-6.9 M5.4 18.2l4.1-7 M3.4 9.4h8'],
  ['media', 'M3 10v4a1 1 0 0 0 1 1h4l10 4V5L8 9H4a1 1 0 0 0-1 1Z M8 9v6M5 15l1 5h3l-1-5M21 9a5 5 0 0 1 0 6'],
  ['schedule', 'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M16 2v4M8 2v4M3 10h18'],
  ['mail', 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M3 6l9 7 9-7'],
  ['character', 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2'],
  ['gifts', 'M3 8h18v4H3z M5 12v9h14v-9 M12 8v13 M12 8H8a2.5 2.5 0 1 1 2.2-3.7L12 8z M12 8h4a2.5 2.5 0 1 0-2.2-3.7L12 8z'],
  ['memory', 'M3 11a9 9 0 1 1 2.6 7.4 M3 5v6h6 M12 7v5l3 2'],
  ['events', 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z'],
  ['studio', 'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0z'],
  ['world', 'M5 5a2 2 0 0 1 2-2h12v15H7a2 2 0 1 0 0 4h12 M5 5v15 M10 8h5M10 11h3'],
  ['maibot', 'M6 7h12a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3z M12 3v4M8 12v1m8-1v1m-6 3h4'],
  ['town', 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M2 12h20 M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z'],
  ['god', 'M11 4l2.3 6.7L20 13l-6.7 2.3L11 22l-2.3-6.7L2 13l6.7-2.3z M19 2v5m-2.5-2.5h5'],
])
const defaultPath = 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z'
</script>

