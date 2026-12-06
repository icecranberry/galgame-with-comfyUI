<template>
  <span class="sleep-zzz" aria-hidden="true">
    <svg viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path class="zzz-1" d="M4 9h4l-4 4h4"/><path class="zzz-2" d="M11 6h5l-5 5h5"/><path class="zzz-3" d="M17 3h5l-5 5h5"/></svg>
  </span>
</template>

<style scoped>
/* ── 睡眠 Zzz：三个 Z 从头像右上角逐个冒出（渐入→上飘→渐出） ── */
.sleep-zzz {
  position: absolute; top: -11px; right: -12px;
  width: 27px; height: 27px;
  pointer-events: none;
  /* 白色 Z 在浅色头像上也能看清 */
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.45));
}
.sleep-zzz svg { display: block; overflow: visible; }
.sleep-zzz path {
  opacity: 0;
  transform-box: fill-box; transform-origin: center;
  animation: zzz-pop 2.4s ease-in-out infinite;
}
.sleep-zzz .zzz-1 { animation-delay: 0s; }
.sleep-zzz .zzz-2 { animation-delay: 0.8s; }
.sleep-zzz .zzz-3 { animation-delay: 1.6s; }
@keyframes zzz-pop {
  0% { opacity: 0; transform: translate(0, 2px) scale(0.5); }
  25% { opacity: 1; transform: translate(0, 0) scale(1); }
  55% { opacity: 1; transform: translate(0, -2px) scale(1); }
  100% { opacity: 0; transform: translate(0, -5px) scale(1); }
}
</style>
