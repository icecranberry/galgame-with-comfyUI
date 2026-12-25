<template>
  <svg viewBox="0 0 192 108" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true" class="tabletop">
    <defs>
      <linearGradient id="trpg-sky" x2="0" y2="1">
        <stop stop-color="#211943"/><stop offset=".52" stop-color="#7855a4"/><stop offset="1" stop-color="#231938"/>
      </linearGradient>
      <radialGradient id="trpg-wood">
        <stop stop-color="#ffbb57"/><stop offset=".7" stop-color="#b85740"/><stop offset="1" stop-color="#613050"/>
      </radialGradient>
      <radialGradient id="trpg-glow">
        <stop stop-color="#fff9a2"/><stop offset=".45" stop-color="#ffa33e" stop-opacity=".52"/><stop offset="1" stop-color="#ff8336" stop-opacity="0"/>
      </radialGradient>
      <path id="trpg-spark" d="M0 -3h1v2h1v1h2v1H2v1H1v2H0V2h-1V1h-2V0h2v-1h1Z"/>
      <g id="trpg-pine">
        <path fill="#87533a" d="M-1 0v-3h2v3z"/>
        <path fill="#3b605a" d="M-4-2v-2h2v-2h-1v-1h1v-2h1v-2h2v2h1v2h1v1H2v2h2v2z"/>
        <path fill="#75a566" d="M-4-3v-1h2v-2h-1v-1h1v-2h1v-2h1v7h-2v1z"/>
      </g>
      <g id="trpg-base">
        <path fill="#ab573b" d="M-6 0l7-3 14 6-7 3z"/>
        <path fill="#422039" d="M-8-2h2v-1H6v1h2v4H6v1H-6V2h-2z"/>
        <path fill="#cc8050" d="M-7-1H7v2H5v1H-5V1h-2Z"/>
        <path fill="#fff0a2" d="M-7-1h9v2h-7V0h-2z"/>
      </g>
    </defs>

    <!-- 月夜的小镇 -->
    <path fill="url(#trpg-sky)" d="M0 0h192v108H0z"/>
    <path fill="#9166bb" d="M0 29h9v-3h13v2h7v2h12v2H0zM120 23h13v-2h11v-2h4v2h10v3h-38zM158 29h16v-3h12v-2h6v8h-34zM39 21h16v-2h8v-2h8v2h9v3H39z"/>
    <path fill="#f6cd8d" d="M157 5h7v1h-4v2h-2v6h2v2h3v1h5v-2h2v-2h1v5h-2v2h-3v1h-9v-1h-2v-2h-2v-3h-1V10h1V8h2V6h2z"/>
    <path fill="#fff3bb" d="M157 6h3v1h-2v2h-1v6h2v2h3v1h6v1h-3v1h-7v-1h-2v-2h-2v-7h1V8h2z"/>
    <path fill="#dec4fc" d="M6 4h1v1H6zM24 22h2v1h-2zM49 6h1v1h-1zM54 14h1v2h-1zM73 6h2v1h-2zM82 13h1v1h-1zM108 5h1v1h-1zM113 22h2v1h-2zM126 4h1v1h-1zM137 15h1v1h-1zM147 3h1v2h-1zM176 18h1v1h-1zM186 23h2v1h-2z"/>
    <g class="stars" fill="#ffe6a1">
      <use xlink:href="#trpg-spark" x="64" y="11"/><use xlink:href="#trpg-spark" x="122" y="13"/>
      <use xlink:href="#trpg-spark" x="40" y="27"/><use xlink:href="#trpg-spark" x="146" y="26"/>
    </g>
    <path fill="#4a367b" d="M0 42V30h5v-4h2v-3h2v3h2v4h4v8h4v-4h5v-5h4v3h6v5h9v-8h7v-4h6v3h4v7h6V25h7v-3h5v12h33V22h4v-4h4v7h10v5h7v-3h6v5h12V28h5v8h8v-5h5v-4h2v-3h2v3h2v4h9v-3h5v30H0Z"/>
    <path fill="#251c44" d="M0 36h8v6h5V32h3v-3h2v-4h2v4h2v3h3v11h6v-5h3v-3h3v-2h2v2h3v3h3v5h99v-8h4v-3h5v-3h2v3h4v3h3v8h5v-6h12v-3h4v-3h4v3h5v74H0Z"/>
    <path fill="#ffb569" d="M2 39h2v3H2zM15 35h2v3h-2zM20 35h2v3h-2zM20 40h2v3h-2zM32 40h2v2h-2zM51 31h2v2h-2zM68 27h2v2h-2zM139 29h1v2h-1zM152 36h2v3h-2zM157 36h2v3h-2zM171 39h2v2h-2zM181 38h2v3h-2zM186 38h2v3h-2zM186 44h2v3h-2z"/>
    <path fill="#19142e" d="M0 49h10v6h174v-5h8v58H0z"/>

    <!-- 斜视木桌、包铜桌沿 -->
    <path fill="#100f29" d="M4 53l89-34h6l89 34v12L100 99h-8L4 65z"/>
    <path fill="#6d3554" d="M6 54h180v9L98 97h-4L6 63z"/>
    <path fill="#472345" d="M96 86l90-32v9L98 97h-2z"/>
    <path fill="#ab5350" d="M6 58l88 34h4l88-34v2L98 94h-4L6 60z"/>
    <path fill="#f2a15c" d="M6 54h8v11l-8-3zM90 86h12v9l-4 2h-4l-4-2zM178 54h8v8l-8 3z"/>
    <path fill="#874250" d="M96 88h6v7l-4 2h-2zM179 61h2v2h-2zM11 61h2v2h-2zM92 92h2v2h-2z"/>
    <path fill="#371d38" d="M5 53l89-34h4l89 34v3L98 90h-4L5 56z"/>
    <path fill="#e08758" d="M6 53l88-33h4l88 33v2L98 89h-4L6 55z"/>
    <path fill="url(#trpg-wood)" d="M7 53l87-33h4l87 33-87 34h-4z"/>
    <path fill="none" stroke="#592640" opacity=".55" d="M19 57l86-33M37 64l86-33M55 71l86-33M73 78l86-33M90 85l86-33M24 51l26-10M29 51l8-3M87 81l9-3M124 73l15-6M123 71l8-3M169 54l7-3M57 39l18-7"/>
    <path fill="none" stroke="#f6a25f" d="M15 54l32-12M56 38l38-14M121 34l26 10M160 60l16-6M65 72l29 11h4l12-5"/>

    <!-- 地图折页、河道和调查路线 -->
    <path fill="#51253a" d="M40 56l35-14 2 1 24-11 2 1 14-3 33 26-47 22-2-1-11 4-50-21z"/>
    <path fill="#d3874d" d="M40 54l35-14 2 1 24-11 2 1 14-3 33 26v2l-47 20-2-1-11 4-50-22z"/>
    <path fill="#ffe195" d="M40 54l35-14 2 1 24-11 2 1 14-3 33 26-47 20-2-1-11 4z"/>
    <path fill="#ffefa7" d="M40 54l35-14 14 19-23 7zM101 30l16 16-28 13-12-18zM117 46l33 8-47 20-14-15z"/>
    <path fill="#edb462" d="M75 40l2 1 14 18 12 15-2-1-13-14zM101 30l2 1 16 15 10 17-2 1-11-18zM40 54l50 22 11-4v1l-11 5-50-22z"/>
    <path fill="#87b394" d="M55 50l9-4 5 1 11-4 5 1-14 6h-6l-5 2zM88 69l4-3 8 1 4 2-11 4zM119 39l5 1 10 7-8 1-5-4z"/>
    <path fill="none" stroke="#63979c" stroke-width="3" d="M88 37l6 6-4 3 1 4 10 3 5 6-3 3 8 3 2 5"/>
    <path fill="none" stroke="#b2e3c0" d="M88 37l6 6-4 3 1 4 10 3 5 6-3 3 8 3 2 5"/>
    <path fill="none" stroke="#bd8547" d="M47 54l25-10M51 54l7-3M86 72l5 2 7-3M123 63l17-8M130 58l9-4M103 34l10-3"/>
    <path fill="none" stroke="#c44d37" stroke-width="1.6" stroke-dasharray="2.4 2" d="M62 55l14-5 8 4 10 2 8 5 10-3 12-9M86 65l7-8"/>
    <path fill="#b93033" d="M91 54h2v1h2v-1h2v2h-2v1h2v2h-2v-1h-2v1h-2v-2h2v-1h-2z"/>
    <use xlink:href="#trpg-pine" x="56" y="55"/><use xlink:href="#trpg-pine" x="63" y="52"/>
    <use xlink:href="#trpg-pine" x="132" y="53"/><use xlink:href="#trpg-pine" x="138" y="56"/>
    <path fill="#ffe59c" opacity=".25" d="M87 21h19l30 33-41 12-36-12z"/>
    <ellipse class="light" cx="96" cy="33" rx="53" ry="33" fill="url(#trpg-glow)"/>

    <!-- 黄铜绿罩台灯 -->
    <path fill="#422239" d="M85 35h3v-2h5V19h6v14h5v2h3v4h-3v1H88v-1h-3z"/>
    <path fill="#bb5d2e" d="M87 36h3v-2h4V21h4v13h4v2h3v2H87z"/>
    <path fill="#ffca53" d="M89 35h5V23h2v11h3v1h3v2H89z"/>
    <path fill="#fff5a8" d="M91 35h5v1h-5zM94 26h1v7h-1z"/>
    <path fill="#301c36" d="M93 7h1V5h4v2h2v2h7v2h3v3h2v4h1v5h-5v2H84v-2h-5v-5h1v-4h2v-3h3V9h8z"/>
    <path fill="#e29942" d="M95 6h2v3h-2zM81 20h30v2h-4v2H85v-2h-4zM109 23h1v7h-1zM108 30h3v3h-3z"/>
    <path fill="#16605d" d="M81 19v-4h2v-3h3v-2h20v2h3v3h2v4z"/>
    <path fill="#25977c" d="M82 18v-3h2v-3h3v-2h14v2h3v3h2v3z"/>
    <path fill="#5fd6a0" d="M85 15v-2h3v-2h12v2h-8v2zM82 18h3v-2h3v2z"/>
    <path fill="#f9ffbd" d="M88 12h4v1h-4zM86 14h2v1h-2zM83 20h26v2H83z"/>
    <path fill="#fff" d="M88 21h16v2H88z"/>
    <ellipse class="light" fill="url(#trpg-glow)" cx="96" cy="23" rx="22" ry="7"/>

    <!-- 左侧案卷、照片与封蜡信 -->
    <path fill="#3c2037" d="M19 51l15-9 20 6v5l8 4v5l-18 7-24-12z"/>
    <path fill="#bb5535" d="M20 51l15-8 18 5v5l6 3v5l-16 6-23-11z"/>
    <path fill="#ffa94d" d="M20 51l15-8 18 5-13 12z"/>
    <path fill="#fff2b4" d="M24 50l14-9 15 5-14 12z"/>
    <path fill="#bf7653" d="M32 48l9-5 2 1-9 5zM35 50l9-5 2 1-9 5zM39 51l7-4 2 1-7 4z"/>
    <path fill="#3b2238" d="M23 46h14v13H23z"/>
    <path fill="#fff2ce" d="M24 45h12v13H24z"/>
    <path fill="#645181" d="M25 46h10v9H25z"/>
    <path fill="#282542" d="M26 55v-2h2v-5h1v-1h3v1h1v5h1v2z"/>
    <path fill="#df9362" d="M29 50h3v2h-3z"/>
    <path fill="#672538" d="M32 56l18-6 12 6v4l-18 6-12-7z"/>
    <path fill="#ffd58b" d="M32 56l18-6 12 7-18 7z"/>
    <path fill="#d28156" d="M33 56l14 1 3-6-1 8z"/>
    <path fill="#fff4bb" d="M32 56l18-6-3 7z"/>
    <path fill="#a62935" d="M44 56h2v-1h3v1h2v3h-2v1h-4v-1h-1z"/>
    <path fill="#ff6541" d="M45 56h3v2h-3z"/>

    <!-- 侦探、斗篷与探险家棋子 -->
    <g transform="translate(70 44)">
      <use xlink:href="#trpg-base"/>
      <path fill="#341f34" d="M-6 0v-5h2v-2h-2v-6h1v-3h2v-2h6v2h2v3h1v6H4v2h2v5z"/>
      <path fill="#b33143" d="M-5-1v-3h2v-4h-2v-5h1v-2h2v-2h4v2h2v2h1v5H3v4h2v3z"/>
      <path fill="#ff6745" d="M-5-1v-3h2v-4h-2v-5h1v-2h2v-2h4v2h2v2h-5v3h-1v7h-1v2z"/>
      <path fill="#40223c" d="M-2-11h6v4h-6z"/>
      <path fill="#ffe9a6" d="M-1-10h1v2h-1zM2-10h1v2H2zM0-6h2v2H0zM0-16h2v1H0z"/>
    </g>
    <g transform="translate(116 54)">
      <use xlink:href="#trpg-base"/>
      <path fill="#29213b" d="M-6 0v-5h2v-2h-2v-6h2v-3h2v-2h5v2h2v2h2v7H4v2h2v5z"/>
      <path fill="#17747a" d="M-5-1v-3h2v-4h-2v-5h2v-2h2v-2h3v2h2v2h2v5H3v4h2v3z"/>
      <path fill="#56ccac" d="M-3-1v-4h1v-2h-2v-5h-1v-1h2v-2h2v-2h2v2h1v2h2v2H1v5h-1v5z"/>
      <path fill="#392337" d="M-5-11h7v4h-7zM-2-6h2v5h-2z"/>
      <path fill="#ffe7a3" d="M-4-10h1v2h-1zM-1-10h1v2h-1zM-2-6h2v2h-2zM-1-16h2v1h-2z"/>
    </g>
    <g transform="translate(84 70)">
      <use xlink:href="#trpg-base"/>
      <g class="scout">
        <path fill="#352035" d="M-7 0v-5h2v-4h-1v-5h-3v-4h3v-4h2v-2h9v2h2v5h3v3H6v6H4v3h2v5z"/>
        <path fill="#ab5332" d="M-6-1v-3h2v-4h7v4h2v3zM-7-15v-2h2v-4h2v-2h7v2h2v4h2v2z"/>
        <path fill="#ffc954" d="M-5-19v-2h2v-2h7v2h1v2zM-8-17H8v1H-8zM-5-2v-2h2v-3h1v5zM2-7h1v3h1v2H2z"/>
        <path fill="#55303c" d="M-5-19H6v2H-5zM-1-7h3v6h-3z"/>
        <path fill="#ffdda0" d="M-2-13h7v4h-7zM-6-11h2v2h-2z"/>
        <path fill="#3b2236" d="M-1-13h1v3h-1zM3-13h1v3H3z"/>
        <path fill="#f44a32" d="M-4-9h7v2h-7zM-7-8h4v2h-4zM-10-9h3v2h-3z"/>
        <path fill="#fff6b6" d="M-3-22h4v1h-4zM-6-17h5v1h-5zM-1-7h2v2h-2z"/>
      </g>
    </g>

    <!-- 紫色二十面骰 -->
    <path fill="#432039" d="M137 59l16-8 21 7-16 10h-9z"/>
    <g class="die">
      <path fill="#321f45" d="M152 38h4l13 8v17l-14 9h-2l-14-9V46z"/>
      <path fill="#9564da" d="M154 40l13 7v15l-13 8-13-8V47z"/>
      <path fill="#edcaff" d="M141 47l13-7v6zM143 48l10-1-7 12z"/>
      <path fill="#c897ff" d="M155 41l10 6-10-1zM156 47l10 1-4 10zM142 61l4 1 6 6z"/>
      <path fill="#623c9d" d="M141 48l4 12h-4zM167 49v11h-4zM148 62h12l-6 7zM156 68l6-6h4z"/>
      <path fill="#43286a" d="M154 45l9 16h-18z"/>
      <path fill="#e7bdff" d="M154 47l7 13h-14z"/>
      <path fill="#49296f" d="M150 54h4v3h-3v1h3v1h-4v-3h3v-1h-3zM155 54h3v5h-3z"/>
      <path fill="#fff1ff" d="M156 55h1v3h-1zM143 47h5v1h-5zM144 48h1v3h-1z"/>
    </g>
    <g fill="#ffd472">
      <use xlink:href="#trpg-spark" x="19" y="71"/><use xlink:href="#trpg-spark" x="164" y="77"/>
      <use xlink:href="#trpg-spark" x="130" y="36"/><use xlink:href="#trpg-spark" x="59" y="84"/>
    </g>
    <g class="stars" fill="#fff1b7">
      <use xlink:href="#trpg-spark" x="173" y="47"/><use xlink:href="#trpg-spark" x="51" y="37"/>
      <path d="M31 80h2v2h-2zM45 92h1v1h-1zM67 95h2v2h-2zM142 87h2v2h-2zM175 69h1v1h-1zM124 95h1v1h-1z"/>
    </g>
  </svg>
</template>

<style scoped>
.tabletop { position:absolute;inset:0;width:100%;height:100%; }
@media (prefers-reduced-motion: no-preference) {
  .light { animation: breathe 4s ease-in-out infinite; }
  .scout { animation: hop 6s steps(3) infinite; }
  .die { transform-origin: 154px 55px; animation: roll 8s steps(6) infinite; }
  .stars { animation: twinkle 3s steps(3) infinite alternate; }
}
@keyframes breathe { 0%,100% { opacity:.48 } 50% { opacity:1 } }
@keyframes hop {
  0%,64%,73%,100% { transform:translateY(0) }
  68%,69% { transform:translateY(-3px) }
}
@keyframes roll {
  0%,22% { transform:translateY(0) rotate(0) }
  26% { transform:translateY(-6px) rotate(180deg) }
  30%,100% { transform:translateY(0) rotate(360deg) }
}
@keyframes twinkle { to { opacity:.25 } }
</style>
