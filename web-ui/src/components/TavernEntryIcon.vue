<template>
  <svg
    class="entry-art" aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" :stroke-width="name === 'sky' ? 1.8 : name === 'trail' ? 1.9 : 2"
    stroke-linecap="round" stroke-linejoin="round"
  >
    <template v-if="name === 'relations'">
      <g class="branch-left">
        <circle cx="6" cy="6" r="3" />
        <path d="M9 6l2 8" />
      </g>
      <g class="branch-right">
        <circle cx="18" cy="6" r="3" />
        <path d="M15 6l-2 8" />
      </g>
      <circle cx="12" cy="17" r="3" />
      <circle class="reveal" cx="12" cy="17" r="1.3" fill="currentColor" stroke="none" />
    </template>

    <template v-else-if="name === 'dorm'">
      <path class="roof" d="m3 10 9-7 9 7" />
      <path class="walls" d="M5 9v11h14V9" />
      <path d="M9 20v-7h6v7" />
      <path class="door" d="M9 13h6v7H9z" fill="currentColor" stroke="none" />
      <path class="heart reveal" d="M12 11C6 7 11 5 12 7.6C13 5 18 7 12 11Z" fill="currentColor" stroke="none" />
    </template>

    <template v-else-if="name === 'camera'">
      <path d="M4 7h3l1.4-2h7.2L17 7h3a2 2 0 0 1 2 2v10H2V9a2 2 0 0 1 2-2Z" />
      <g class="lens">
        <circle cx="12" cy="13" r="4" />
        <path class="reveal" d="M10 13a2 2 0 0 1 2-2" stroke-width="1.4" />
      </g>
      <g class="flash">
        <path class="flash-cross" d="M19 3v4m-2-2h4" />
        <path class="reveal" d="M19 1Q19.6 4.4 23 5Q19.6 5.6 19 9Q18.4 5.6 15 5Q18.4 4.4 19 1Z" fill="currentColor" stroke="none" />
      </g>
    </template>

    <template v-else-if="name === 'trail'">
      <circle cx="5" cy="18" r="2.5" />
      <path :d="trail" />
      <path class="traveller reveal" :d="trail" pathLength="100" stroke-dasharray=".1 101" stroke-width="4" />
      <path class="leaf" d="M15 7c0-3 2-4 6-4 0 4-2 6-6 6V7Zm0 2-2 2" />
    </template>

    <template v-else-if="name === 'sky'">
      <path class="star" d="m10 4 2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
      <path class="star-high" d="M19 2v6m-3-3h6" />
      <path class="star-low" d="M19 17v4m-2-2h4" />
    </template>

    <g v-else-if="name === 'mail'" class="envelope">
      <path class="flap" d="M2 4L12 13L22 4" />
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <g class="letter reveal" stroke-width="1.5">
        <path d="M5 6.7V0Q5-1.5 6.5-1.5h11Q19-1.5 19 0v6.7L12 13Z" fill="var(--tavern-paper-highlight)" />
        <path d="M9 2.5h6M9 6h4" />
      </g>
      <path class="reveal" d="M2 4L12 13L22 4" />
    </g>

    <template v-else-if="name === 'pack'">
      <path class="lid" d="M4 9a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v1H4V9z" />
      <path class="treasure reveal" d="m15 6.5.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9Z" fill="currentColor" stroke="none" />
      <path class="pocket" d="M4 10h16v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8zM10 13h4" />
    </template>

    <template v-else-if="name === 'world'">
      <circle cx="12" cy="12" r="10" />
      <g class="meridians">
        <ellipse cx="12" cy="12" rx="4" ry="10" />
        <path d="M2 12h20M12 2v20" />
      </g>
    </template>

    <template v-else-if="name === 'lorebook'">
      <path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15" />
      <path class="reveal" d="M5 9q2 0 4 1m6 0q2-1 4-1M5 13q2 0 4 1m6 0q2-1 4-1" stroke-width="1.5" />
    </template>

    <template v-else-if="name === 'presets'">
      <path d="M4 4h16M4 12h16M4 20h16" />
      <circle class="dial-top" cx="8" cy="4" r="2" />
      <circle class="dial-middle" cx="16" cy="12" r="2" />
      <circle class="dial-bottom" cx="10" cy="20" r="2" />
    </template>
  </svg>
</template>

<script setup>
defineProps({ name: { type: String, required: true } })
const trail = 'M7.5 18H17a3 3 0 0 0 0-6H7a3 3 0 0 1 0-6h4'
</script>

<style scoped>
.entry-art { overflow: visible; }
.reveal, .door { opacity: 0; }

@media (prefers-reduced-motion: no-preference) {
  .entry-art {
    --open: var(--entry-open, 0);
    --x: var(--entry-x, 0);
    --y: var(--entry-y, 0);
    transform: translate(calc(3px * var(--x)), calc(2px * var(--y))) rotate(calc(4deg * var(--x)));
  }
  .entry-art, .entry-art [class] {
    transition: transform var(--dur-fast) var(--ease-out), opacity var(--dur-fast) var(--ease-standard);
  }
  .reveal { opacity: var(--open); }

  /* 每条连线与自己的节点共用一个轴心。 */
  .branch-left {
    transform-origin: 11px 14px;
    transform: rotate(calc(-13deg * var(--open) + 10deg * var(--x) - 6deg * var(--y)));
  }
  .branch-right {
    transform-origin: 13px 14px;
    transform: rotate(calc(13deg * var(--open) + 10deg * var(--x) + 6deg * var(--y)));
  }

  .roof { transform: translateY(calc(-1.65px * var(--open) + 1.1px * var(--y))); }
  .walls {
    transform-origin: 12px 20px;
    transform: scaleY(calc(1 + .15 * var(--open) - .1 * var(--y)));
  }
  .door {
    opacity: calc(.65 * var(--open));
    transform-origin: 9px 13px;
    transform: skewY(calc(16deg * var(--open))) scale(calc(.52 + .24 * var(--x)), .84);
  }
  .heart {
    transform-origin: 12px 9px;
    transform: scale(calc(.3 + .8 * var(--open)));
  }

  .lens {
    transform-origin: 12px 13px;
    transform: translate(calc(2.3px * var(--x)), calc(-.7px * var(--open) + .6px * var(--y))) scale(calc(1 - .06 * var(--open)));
  }
  .flash {
    transform-origin: 19px 5px;
    transform: translate(calc(1.6px * var(--open)), calc(-4.6px * var(--open))) rotate(calc(12deg * var(--open)));
  }
  .flash-cross { opacity: calc(1 - var(--open)); }

  .entry-art .traveller {
    stroke-dashoffset: calc(-93 * var(--open));
    transition: stroke-dashoffset var(--dur-slow) var(--ease-standard), opacity var(--dur-fast) var(--ease-out);
  }
  .leaf {
    transform-origin: 13px 11px;
    transform: rotate(calc(-4deg * var(--open) + 11deg * var(--x) + 4deg * var(--y))) scale(calc(1 + .25 * var(--open)));
  }

  .star {
    transform-origin: 10px 12px;
    transform: rotate(calc(22deg * var(--open) + 16deg * var(--x))) scale(calc(1 + .12 * var(--open) - .08 * var(--y)));
  }
  .star-high, .star-low {
    transform-origin: center;
    transform-box: fill-box;
    transform: translate(calc(2px * var(--open) - 1.6px * var(--x)), calc(-2px * var(--open) - 1.5px * var(--y))) rotate(calc(-16deg * var(--open)));
  }
  .star-low {
    transform: translate(calc(1.5px * var(--open) + 1.5px * var(--x)), calc(1.5px * var(--open) + 1.5px * var(--y))) scale(calc(1 + .4 * var(--open)));
  }

  .envelope { transform: translateY(calc(3px * var(--open))); }
  .flap {
    transform-origin: 12px 4px;
    transform: scaleY(calc(1 - 1.85 * var(--open) + .18 * var(--y)));
  }
  .entry-art .letter {
    transform: translateY(calc(6px - 6px * var(--open)));
    transition: transform var(--dur-interaction) var(--ease-standard), opacity var(--dur-base) var(--ease-standard);
  }

  .lid {
    transform-origin: 12px 10px;
    transform: translateY(calc(-4px * var(--open) + 1px * var(--y))) rotate(calc(-8deg * var(--open) + 6deg * var(--x)));
  }
  .pocket { transform: translateY(calc(2.5px * var(--open))); }
  .treasure {
    transform-origin: 15px 9.5px;
    transform: scale(calc(.2 + .8 * var(--open)));
  }
  .entry-art :is(.flash, .heart, .treasure) {
    transition: transform var(--dur-interaction) var(--ease-spring), opacity var(--dur-base) var(--ease-standard);
  }

  .meridians { transform-origin: 12px 12px; transform: rotate(calc(-23deg * var(--open))); }
  .dial-top { transform: translateX(calc(7px * var(--open))); }
  .dial-middle { transform: translateX(calc(-8px * var(--open))); }
  .dial-bottom { transform: translateX(calc(4px * var(--open))); }
}
</style>
