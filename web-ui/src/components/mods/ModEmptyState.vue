<template>
  <div class="mod-empty" role="status">
    <svg v-if="filtered" width="170" viewBox="0 0 200 132" aria-hidden="true">
      <ellipse cx="101" cy="120" rx="61" ry="5" fill="var(--ink)" opacity=".09" />
      <circle cx="92" cy="66" r="54" fill="var(--box)" opacity=".29" />
      <g stroke="var(--ink)" stroke-width="2.5">
        <g transform="rotate(-12 84 66)">
          <rect x="47" y="24" width="68" height="86" rx="9" fill="var(--box)" />
          <rect x="54" y="29" width="68" height="85" rx="9" fill="var(--button-paper-bg)" />
          <path d="M66 45h26M66 55h15M66 95h37" stroke="var(--box-side)" stroke-width="4" />
        </g>
        <path d="m131 85 25 26" stroke-width="14" />
        <path d="m131 85 25 26" stroke-width="9" stroke="var(--accent)" />
        <circle cx="110" cy="65" r="32" fill="var(--accent)" />
        <circle cx="110" cy="65" r="25" fill="var(--lens)" />
        <path :d="puzzle" transform="translate(109 66) scale(.58) rotate(8)" fill="var(--box-lid)" stroke-width="3" />
        <path d="M91 62q3-12 14-15" fill="none" stroke="var(--button-paper-bg)" stroke-width="3" />
      </g>
      <path :d="spark" fill="var(--fun-gold)" transform="translate(154 34)" />
      <path :d="spark" fill="var(--fun-gold)" transform="translate(28 74)" />
      <circle cx="36" cy="30" r="4" fill="var(--accent)" />
      <circle cx="164" cy="71" r="3" fill="var(--mint)" />
    </svg>
    <svg v-else width="208" viewBox="0 0 240 158" aria-hidden="true">
      <ellipse cx="121" cy="144" rx="85" ry="9" fill="var(--button-paper-hover)" opacity=".13" />
      <path d="M22 108C-18 40 101 46 62 21S-2 80 114 61S254 48 210 108" stroke="var(--button-paper-hover)" stroke-width="1.5" stroke-dasharray="3 6" fill="none" opacity=".48" />
      <g stroke="var(--ink)" stroke-width="2.6">
        <path d="m61 73-15-21 57-17 17 18 17-18 57 17-15 21Z" fill="var(--box)" />
        <path d="m61 73 59-20 59 20-59 22Z" fill="var(--button-paper-hover)" />
        <g transform="translate(121 46) rotate(-13) scale(1.18)">
          <path :d="puzzle" fill="var(--button-paper-hover)" transform="translate(0 3)" />
          <path :d="puzzle" fill="var(--accent)" />
          <path d="m-15-15h9m3 0h1" fill="none" stroke="var(--button-paper-bg)" stroke-width="2.5" />
        </g>
        <path d="m61 73 59 22 59-22v50l-59 23-59-23Z" fill="var(--box)" />
        <path d="m120 95 59-22v50l-59 23Z" fill="var(--box-side)" />
        <path d="m61 73 59 22-17 18-60-21Zm59 22 59-22 18 19-59 21Z" fill="var(--box-lid)" />
        <path d="m76 113 18 7m-18 0 8 3" fill="none" stroke-width="2" />
        <path d="m152 126 11-5" fill="none" stroke="var(--button-paper-bg)" stroke-width="5" />
      </g>
      <path :d="spark" fill="var(--fun-gold)" transform="translate(40 35)" />
      <path :d="spark" fill="var(--fun-gold)" transform="translate(206 55) scale(1.25)" />
      <path :d="spark" fill="var(--fun-gold)" transform="translate(189 129) scale(.7)" />
      <circle cx="37" cy="119" r="5" fill="var(--mint)" />
      <circle cx="174" cy="20" r="3" fill="var(--accent)" />
      <path d="m82 25-8-7m13 1-2-9m121 78 10-5m-8 13 8 3" stroke="var(--accent)" stroke-width="3" />
    </svg>
    <h3>{{ title }}</h3>
    <slot />
  </div>
</template>

<script setup>
defineProps({ title: { type: String, required: true }, filtered: Boolean })

const puzzle = 'M-20-20H-7a8 8 0 1 1 14 0H20V-7a8 8 0 1 1 0 14V20H7a8 8 0 1 0-14 0H-20V7a8 8 0 1 0 0-14Z'
const spark = 'M0-11Q2-1 9 0Q2 1 0 11Q-2 1-9 0Q-2-1 0-11Z'
</script>

<style scoped>
.mod-empty {
  --ink: color-mix(in srgb, var(--button-paper-ink) 40%, var(--cel-outline));
  --box: color-mix(in srgb, var(--fun-gold) 43%, var(--button-paper-bg));
  --box-side: color-mix(in srgb, var(--fun-orange) 61%, var(--button-paper-bg));
  --box-lid: color-mix(in srgb, var(--fun-gold) 11%, var(--button-paper-bg));
  --mint: color-mix(in srgb, var(--fun-teal) 41%, var(--button-paper-bg));
  --lens: color-mix(in srgb, var(--mint) 65%, var(--button-paper-bg));
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: var(--mods-empty-height);
  gap: 12px;
  padding: 24px 16px 40px;
  text-align: center;
  font-size: var(--fs-md);
  color: color-mix(in srgb, var(--text-primary) 28%, var(--text-secondary));
}
.mod-empty svg { max-width: 100%; margin-bottom: 4px; stroke-linecap: round; stroke-linejoin: round; }
.mod-empty h3 { margin: 0; font-size: 19px; line-height: 1.35; color: var(--text-bright); }
@container (max-width: 600px) {
  .mod-empty { padding: 18px 10px 30px; font-size: var(--fs-base); }
  .mod-empty svg { max-width: min(100%, 166px); }
  .mod-empty h3 { font-size: var(--fs-xl); }
}
</style>
