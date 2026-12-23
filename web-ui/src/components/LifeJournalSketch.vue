<template>
  <!-- 没有照片时直接在纸上画一只等着拍照的猫，和照片共用同一块留白。 -->
  <svg class="camera-cat" viewBox="0 0 360 218" fill="none" stroke="currentColor" stroke-width="2.5"
    stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <ellipse cx="182" cy="191" rx="117" ry="7" fill="currentColor" opacity=".08" stroke="none" />
    <g stroke="var(--leaf)">
      <path d="M92 182Q57 161 51 107m37 70q-9-39 6-63m-24 43q-14-18-39-18" />
      <path fill="var(--leaf)" d="M56 132q-24-7-25-26 20 3 25 26Zm2 4q-2-22 12-28 1 15-12 28Zm26 17q-13-10-8-25 13 8 8 25Zm-24-6q-19 13-31 1 11-6 31-1Zm18 26q-23 6-30-8 14-5 30 8Z" />
      <path d="M277 180q25-18 35-48m-21 31q5-17-3-30" />
      <path fill="var(--leaf)" d="M302 153q2-17 21-22-5 17-21 22Zm-9 14q19-16 35-9-12 13-35 9Zm-2-13q-13-10-10-24 12 6 10 24Z" />
    </g>
    <g fill="var(--gold)" stroke-width="1.7">
      <path d="M48 94c-12-13 3-23 7-5 8-16 22-5 8 6 20-1 15 16-1 9 5 18-11 17-11 1-11 16-23 2-9-5-18-8-5-20 6-6Z" />
      <circle cx="54" cy="98" r="4.7" fill="var(--milk)" />
      <path d="M91 112c-15-9-2-20 3-8 2-14 16-8 9 2 14-2 10 12-1 9 2 13-12 9-9 0-10 6-14-4-2-3Z" fill="var(--blush)" />
      <circle cx="97" cy="111" r="2.7" fill="var(--milk)" />
    </g>
    <!-- 弯尾巴和虎斑 -->
    <path d="M238 183q32-9 29-29c-10-33-4-63 19-71 18-7 28 9 15 19-18 10-16 22-10 42 10 33-20 50-53 46Z" fill="var(--ginger)" />
    <path d="m270 96 22 15m-30 8 25 6m-22 15 23 3m-15 14 18 7" stroke="var(--stripe)" stroke-width="5" />
    <path d="M100 126Q87 97 106 74q-3-27 6-46 17 3 39 23 26-8 55 0 25-23 41-23 10 23 6 48 22 31-3 59l-28 27H122Z" fill="var(--milk)" />
    <path d="M105 73q-1-29 7-45 19 5 39 23l14-3q-1 22-29 29-20 4-34 21-6-5 3-25Z" fill="var(--ginger)" stroke="none" />
    <path d="M206 51q25-23 41-23 10 23 6 48l6 12q-14-14-29-14-28-2-34-25Z" fill="var(--ginger)" stroke="none" />
    <path d="M105 75q-2-29 7-47 19 5 39 23 27-8 55 0 25-23 41-23 10 23 6 48" />
    <path d="M115 64q-1-13 3-22l18 14m87 0q9-10 19-14l2 21" fill="var(--blush)" stroke-width="1.7" />
    <path d="m151 53 6 7m-17-3 5 7m65-10-4 6m16-3-4 6" stroke="var(--stripe)" stroke-width="3.5" />
    <g fill="currentColor">
      <ellipse cx="144" cy="91" rx="4" ry="5.6" /><ellipse cx="214" cy="91" rx="4" ry="5.6" />
      <path d="m176 95 6 .2-3 3Z" />
    </g>
    <path d="M179 99c-.5 8-10 6-11 2m11-2c.5 8 10 6 11 2M111 94l-26-7m26 16-25 4m163-13 23-6m-22 15 18 4" />
    <g fill="var(--blush)" stroke="none"><ellipse cx="129" cy="101" rx="9" ry="5"/><ellipse cx="228" cy="101" rx="9" ry="5"/></g>
    <!-- 相机外壳、镜头和搭在机顶的爪子 -->
    <g transform="rotate(-3 178 150)">
      <rect x="107" y="111" width="26" height="11" rx="4" fill="var(--blush)" />
      <rect x="95" y="119" width="165" height="72" rx="10" fill="var(--milk)" />
      <path d="M95 146h165v35q0 10-10 10H105q-10 0-10-10Z" fill="var(--aqua)" />
      <path d="M155 119l7-9h33l6 9m-98 60v-25m6 6v17m139-27v30m-6-23v19" stroke-width="1.7" />
      <rect x="213" y="126" width="27" height="13" rx="3" fill="currentColor" />
      <path d="M219 130h10" stroke="var(--milk)" stroke-width="2" />
      <circle cx="119" cy="135" r="5.4" fill="var(--gold)" />
      <circle cx="179" cy="158" r="38" fill="var(--milk)" />
      <circle cx="179" cy="158" r="32" stroke-dasharray="1 3" stroke-width="3" />
      <circle cx="179" cy="158" r="27" fill="currentColor"/>
      <circle cx="179" cy="158" r="20" fill="var(--glass)" />
      <circle cx="179" cy="158" r="12" fill="currentColor" />
      <g fill="var(--milk)" stroke="none"><circle cx="169" cy="148" r="6.5" /><circle cx="187" cy="164" r="3.5" /></g>
      <path d="M176 180q15 2 23-13" stroke="var(--milk)" stroke-width="1.8" />
      <path d="M245 119c21-3 31 24 9 23-9 5-20-1-21-9q-1-10 12-14Zm-134 0c-21-3-31 24-9 23 9 5 20-1 21-9q1-10-12-14Z" fill="var(--milk)" />
      <path d="m99 135-2 6m11-5-1 7m148-8 2 6m-11-5 1 7" stroke-width="1.7" />
    </g>
    <g fill="var(--gold)" stroke-width="1.8">
      <path d="M80 26q1 15 13 16-12 3-13 17-3-14-13-17 10-1 13-16ZM311 41q1 13 12 14-10 1-12 14-2-13-12-14 10-1 12-14Z"/>
      <path d="M190 26c-14-9-7-18 0-11 6-11 16-2 0 11Z" fill="var(--blush)" />
    </g>
    <path d="m267 60 10-15m-5 25 16-5m-199 5-11-4M66 193l-12 2m22 4-8 2m215-13 26 2m-15 6h8" stroke-width="2" />
  </svg>
</template>

<style scoped>
.camera-cat {
  color: var(--town-paper-ink);
  --milk: var(--button-paper-bg);
  --ginger: color-mix(in srgb, var(--fun-orange) 65%, var(--milk));
  --stripe: var(--town-paper-accent);
  --blush: color-mix(in srgb, var(--accent) 65%, var(--milk));
  --gold: color-mix(in srgb, var(--fun-gold) 72%, var(--milk));
  --leaf: color-mix(in srgb, var(--fun-teal) 45%, var(--town-paper-ink));
  --aqua: color-mix(in srgb, var(--fun-teal) 42%, var(--milk));
  --glass: color-mix(in srgb, var(--sky-track) 60%, var(--fun-teal));
}
</style>
