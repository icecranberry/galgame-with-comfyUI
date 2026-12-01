<script setup>
defineProps({ name: String })
const paths = {
  back: 'M19 12H5m6-6-6 6 6 6',
  forward: 'M4 12h15m-6-6 6 6-6 6',
  book: 'M3.5 5.5c3.5-.9 6-.6 8.5 1.2 2.5-1.8 5-2.1 8.5-1.2v13c-3.4-.8-5.7-.4-8.5 1.1-2.7-1.5-5-1.9-8.5-1.1zM12 7v12',
  sound: 'M3 9h4l5-4v14l-5-4H3zM15 8c2.5 2 2.5 6 0 8m3-11c4 3.7 4 10.3 0 14',
  mute: 'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6',
  check: 'm5 12 4 4L20 5',
  film: 'M3 5h18v14H3zM3 8h18M3 16h18m-13-11v3m4-3v3m4-3v3M8 16v3m4-3v3m4-3v3',
  reel: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 8a2 2 0 1 0 .01 0M12 5v.1M6.6 9v.1m2 7.5v.1m8-1v.1m1-7v.1',
  print: 'M7 8V3h10v5M6 16H3V8h18v8h-3m-11-3h10v8H7zM17 10h1',
  expand: 'M9 4H4v5m11-5h5v5m0 6v5h-5m-6 0H4v-5',
  flower:
    'M12 19c-1.8-2-7.8-.8-7.6-4.8.1-2 2.3-2.7 3.7-2.8C.3 7 6.2 3 10 8.3c-1.1-7.2 5.2-7.2 4.1-.1 4.3-5.4 9.1-.5 2.1 3.4 6.3.8 5.9 6.5-.7 5.1z',
  ticket: 'M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4zM15 7v2m0 2v2m0 2v2',
  int: 'M3 5c3-1 6-.7 9 1.4C15 4.3 18 4 21 5v13c-3-.9-6-.4-9 1.4C9 17.6 6 17.1 3 18zM12 7v12',
  str: 'M12 20 4.5 13C-1 6 7.4.5 12 7.3 16.6.5 25 6 19.5 13z',
  mny: 'm12 2 9 10-9 10-9-10zm0 6-3 4 3 4 3-4z',
  close: 'm6 6 12 12M18 6 6 18',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 4v5l3 2'
}
</script>
<template>
  <svg class="archive-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path
      :d="paths[name]"
      fill="none"
      stroke="currentColor"
      stroke-width="1.65"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>
