<template>
  <svg class="fortune" viewBox="0 0 208 117" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">
    <defs>
      <linearGradient id="life-dawn" x2="0" y2="1">
        <stop stop-color="#55b6e2"/><stop offset=".43" stop-color="#aee8ef"/>
        <stop offset=".75" stop-color="#fff1bb"/><stop offset="1" stop-color="#ffbc8c"/>
      </linearGradient>
      <radialGradient id="life-shine">
        <stop stop-color="#fff9a0"/><stop offset="1" stop-color="#ffca45" stop-opacity="0"/>
      </radialGradient>
      <pattern id="life-cloth" patternUnits="userSpaceOnUse" width="24" height="12">
        <path fill="none" stroke="#435378" d="M0 0l12 6 12-6M0 12l12-6 12 6M12 3v6M7 6h10"/>
        <path fill="#797da0" d="M11 5h2v2h-2z"/>
      </pattern>
      <g id="life-blossom">
        <path fill="#d45676" d="M-12 2v-5h4v-3h5v-3h8v2h4v4h4v6h-3v3H6v2h-9V6h-6V2z"/>
        <path fill="#ff91a3" d="M-12 0v-5h4v-3h5v-3h8v2h5v3h3v6h-3v3H6v2H0V3h-5v1h-4V0z"/>
        <path fill="#ffcad0" d="M-11-1v-4h4v-3h5v-2h6v2h4v3h3v3H7v2H3v-3H0v2h-3v-2h-3v2zM-5 2h3v2h-3zM6 2h2v2H6z"/>
        <path fill="#fff1df" d="M-7-5h4v-2h3v3h-4v2h-3zM5-6h2v2H5zM1-1h2v2H1z"/>
      </g>
      <g id="life-sakura">
        <path fill="#632e48" d="M0 0h8v16h20v-5h18V6h23v2H49v6H33v5H20v6H8v12H0z"/>
        <use href="#life-blossom" x="5" y="24"/><use href="#life-blossom" x="18" y="15"/>
        <use href="#life-blossom" x="39" y="9"/><use href="#life-blossom" x="60" y="1"/>
        <use href="#life-blossom" x="28" y="1"/><use href="#life-blossom" x="2" y="6"/>
        <path fill="#ffacbc" d="M14 26h3v2h-3zM43 20h2v2h-2zM54 11h3v3h-3zM72 4h2v2h-2z"/>
      </g>
      <path id="life-star" d="M-1-5h2v3h1v1h3v2H2v1H1v3h-2V2h-1V1h-3v-2h3v-1h1z"/>
      <g id="life-petal">
        <path fill="#ec6b8b" d="M0 0h5v2H3v2H0z"/>
        <path fill="#ffd4dc" d="M0 0v-1h5v2H3v1H0z"/>
      </g>
      <g id="life-stick">
        <path fill="#6a3535" d="M-4 0h8v-32h-1v-1h-6v1h-1z"/>
        <path fill="#f8b760" d="M-3-1h6v-30h-6z"/>
        <path fill="#ffdf91" d="M-3-1h3v-30h-3z"/>
        <path fill="currentColor" d="M-3-32h6v9h-6zM-3-22h6v2h-6z"/>
        <path fill="#fff1bd" d="M-2-31h1v6h-1zM-3-21h6v1h-6z"/>
      </g>
    </defs>

    <!-- 清晨的山湖与鸟居 -->
    <path fill="url(#life-dawn)" d="M0 0h208v79H0z"/>
    <path fill="#ffeca5" d="M137 12h10v2h4v3h2v3h2v11h-2v4h-3v2h-4v2h-10v-2h-4v-3h-2v-3h-2V20h2v-4h3v-2h4z"/>
    <path fill="#fffbc9" d="M137 14h9v2h4v3h2v12h-2v2h-4v3h-10v-2h-3v-3h-2V20h2v-3h4z"/>
    <path fill="#fffcdf" d="M15 32h14v-3h9v-4h7v-3h9v3h8v2h10v3h7v3H15zM126 31h12v-3h10v-4h10v-4h10v4h7v3h8v3h8v3h-65zM63 12h8v-2h10v2h6v2H63z"/>
    <path fill="#88b2d5" d="M6 57l24-11h6l22-18h11l24 18 12 11z"/>
    <path fill="#657cb6" d="M13 56l23-10 22-18h4L50 45l-7 2-2 5 6 3zM64 37l4 6-4-2-4 5zM71 38l14 11-7-2z"/>
    <path fill="#fffcdf" d="M44 40l14-12h11l14 11-9-3 1 4-8-6-2 5-2-4-5 6 1-7-7 5 1-3z"/>
    <path fill="#75b1af" d="M0 51l16-10 19 10 11-5 12 3 8-3 23 5 38-8 12 3 21-9 10 4 9-6 14 4 15-7v32H0z"/>
    <path fill="#42858a" d="M0 45h8v3h8v3h13v3h21v-2h10v3h14v1h47v-4h17v-3h10v-2h9v-3h16v3h12v-3h12v-4h11v23H0z"/>
    <path fill="#69b9ca" d="M0 58h208v19H0z"/>
    <path fill="#c1edf0" d="M0 58h208v2H0zM47 62h34v1H47zM59 66h14v1H59zM124 65h20v1h-20zM159 62h17v1h-17zM5 64h18v1H5z"/>
    <path fill="#fff4bd" d="M129 58h26v2h-26zM135 61h15v2h-15zM141 64h13v1h-13zM130 67h18v2h-18z"/>
    <g fill="#e85134">
      <path fill="#542e43" d="M13 35h7v2h33v-2h7v4h-4v2H17v-2h-4z"/>
      <path d="M18 40h37v3H18zM17 46h39v3H17zM22 43h5v21h-5zM46 43h5v21h-5zM35 42h3v5h-3z"/>
      <path fill="#ff9862" d="M19 40h35v1H19zM22 43h2v18h-2zM46 43h2v18h-2z"/>
      <path fill="#39334e" d="M21 60h7v5h-7zM45 60h7v5h-7zM34 42h5v5h-5z"/>
      <path fill="#ffda79" d="M36 43h1v3h-1z"/>
    </g>
    <path fill="#2b5766" d="M0 50h6v3h5v6h4v3h5v5h12v4H0zM152 65h13v-5h7v-6h8v-3h7v-6h12v-6h9v35h-56z"/>
    <use href="#life-sakura"/>
    <use href="#life-sakura" transform="translate(208 0) scale(-1 1)"/>
    <use href="#life-blossom" x="199" y="35"/>
    <use href="#life-blossom" x="189" y="24"/>
    <use href="#life-blossom" x="4" y="42"/>
    <path fill="#704658" d="M0 71h208v46H0z"/>
    <path fill="#de8554" d="M0 73h208v44H0z"/>
    <path fill="#ffbf73" d="M0 73h208v2H0zM0 83h208v1H0zM0 97h208v2H0zM0 108h208v2H0z"/>
    <path fill="#a25541" d="M0 81h208v2H0zM0 96h208v1H0zM0 106h208v2H0z"/>
    <path fill="#f4b867" d="M29 76h150l28 41H1z"/>
    <path fill="#273658" d="M31 76h146l27 41H4z"/>
    <path fill="url(#life-cloth)" d="M31 76h146l27 41H4z"/>
    <path fill="#141f3f" d="M66 93h15v-6h50v6h12v6h-11v3H77v-3H66zM23 88h36v3h8v5h-8v2H28v-2H18v-5h5z"/>

    <!-- 两条人生的纪念照 -->
    <g transform="translate(141 69) rotate(-12)">
      <path fill="#422945" d="M-2-2h36v33H-2z"/>
      <path fill="#ffebba" d="M0 0h32v29H0z"/>
      <path fill="#f18078" d="M2 2h28v21H2z"/>
      <path fill="#ffbe70" d="M2 9h28v12H2z"/>
      <path fill="#fff5a5" d="M9 6h6v2h2v6H7V8h2z"/>
      <path fill="#674671" d="M2 14h4v-4h4v5h5v-3h3V7h1V4h1v3h2v8h3v-5h5v13H2z"/>
      <path fill="#383254" d="M2 17h6v-3h4v6h4v-4h6v-3h5v4h3v6H2z"/>
      <path fill="#ffdfa1" d="M4 19h2v2H4zM9 16h1v2H9zM19 10h1v1h-1zM24 15h1v2h-1z"/>
    </g>
    <g transform="translate(160 78) rotate(13)">
      <path fill="#392c47" d="M-2-2h37v32H-2z"/>
      <path fill="#fffadb" d="M0 0h33v28H0z"/>
      <path fill="#63bfdd" d="M2 2h29v20H2z"/>
      <path fill="#e9f8ed" d="M2 11h3V9h5v2h3v2H2zM22 8h3V6h6v4h-9z"/>
      <path fill="#659d77" d="M2 15h5v2h10v-2h10v-2h4v9H2z"/>
      <path fill="#514b74" d="M9 19v-7h4v2h2V8h4v5h2v-2h4v8z"/>
      <path fill="#fff2b8" d="M10 19v-7h2v3h4V8h2v6h4v-3h2v8h-5v-3h-3v3z"/>
      <path fill="#de4947" d="M8 13l3-6 3 6zM14 9l3-6 3 6zM20 12l3-6 3 6z"/>
      <path fill="#ce7257" d="M4 24h9v1H4zM25 24h4v1h-4z"/>
    </g>

    <!-- 招财猫 -->
    <g transform="translate(42 93)">
      <path fill="#502634" d="M-14 0v-3h-2v-9h2v-6h-3v-12h2v-12h5v2h3v3H6v-3h3v-2h5v13h2v10h-3v4h-2v4h3v8h-2v3z"/>
      <path fill="#f2bc82" d="M-12-2v-2h-2v-7h2v-8h-3v-10h2v-11h2v2h3v3H7v-3h3v-2h2v11h2v9h-3v3H9v6h3v7h-2v2z"/>
      <path fill="#fff5cd" d="M-12-5v-6h2v-7h-2v-3h-3v-8h2v-10h2v2h2v3H7v-3h3v-2h1v12h2v6h-3v3H7v7h2v6z"/>
      <path fill="#ff8269" d="M-12-37h1v2h3v2h-4zM8-33v-2h2v-2h1v4zM-13-24h5v2h-5zM7-24h5v2H7z"/>
      <path fill="#e48837" d="M-4-35h8v4H1v2h-3v-3h-2z"/>
      <path fill="#562431" d="M-11-25v-2h2v-2h4v2h2v2h-2v-1h-4v1zM3-25v-2h2v-2h4v2h2v2H9v-1H5v1zM-1-23h2v2h2v-2h1v3H1v-1h-2v1h-3v-3h1v2h2z"/>
      <path fill="#eb5241" d="M-2-25h4v2h-4zM-11-17h21v3h-21z"/>
      <path fill="#a73836" d="M-11-14h21v1h-21z"/>
      <path fill="#7c3e2b" d="M-4-15h6v2h2v5H2v2h-6v-2h-2v-5h2z"/>
      <path fill="#ffc537" d="M-3-14h4v2h2v3H1v2h-4v-2h-2v-3h2z"/>
      <path fill="#874134" d="M-4-11h6v1h-2v2h-2v-2h-2z"/>
      <path fill="#fffde6" d="M-3-13h3v2h-3zM-11-6h6v3h-6zM4-6h5v3H4z"/>
      <g class="paw">
        <path fill="#502634" d="M8-9v-9h2v-8h2v-3h8v3h2v13h-2v4h-3v2h-6v-2z"/>
        <path fill="#f2bc82" d="M10-10v-7h2v-9h2v-1h5v2h1v11h-2v4z"/>
        <path fill="#fff6cd" d="M10-11v-6h2v-9h2v-1h5v3h-2v10h-2v3z"/>
        <path fill="#b56947" d="M12-21h7v1h-7zM14-24h1v3h-1zM17-24h1v3h-1z"/>
      </g>
    </g>

    <!-- 六角签筒，竹签下半截由筒身遮住 -->
    <g class="cup">
      <path fill="#582a33" d="M76 45v-7h4v-3h9v-2h30v2h9v3h4v7z"/>
      <path fill="#ffdb7a" d="M78 44v-5h4v-2h9v-2h26v2h9v2h4v5z"/>
      <path fill="#8d432e" d="M80 44v-4h7v-2h34v2h7v4z"/>
      <use href="#life-stick" transform="translate(96 53) rotate(-39)" color="#d84833"/>
      <use href="#life-stick" transform="translate(111 53) rotate(40)" color="#287d7f"/>
      <use href="#life-stick" transform="translate(96 45) rotate(-19)" color="#206681"/>
      <use href="#life-stick" transform="translate(112 46) rotate(19)" color="#d84539"/>
      <use href="#life-stick" transform="translate(95 57) rotate(-13)" color="#ed6b37"/>
      <use href="#life-stick" transform="translate(114 56) rotate(11)" color="#387653"/>
      <g class="draw">
        <path fill="#75332b" d="M99 61V21h1v-2h8v2h1v40z"/>
        <path fill="#ffb62e" d="M100 61V21h8v40z"/>
        <path fill="#ffe779" d="M100 61V21h5v40z"/>
        <path fill="#fffccd" d="M101 61V21h2v40z"/>
        <path fill="#d93d2f" d="M100 21h8v10h-8zM100 33h8v2h-8z"/>
        <path fill="#fff2a1" d="M103 22h2v2h2v3h-2v2h-2v-2h-2v-3h2z"/>
        <circle class="shine" fill="url(#life-shine)" cx="104" cy="25" r="18"/>
      </g>

      <path fill="#502332" d="M75 40h5v2h10v2h28v-2h10v-2h5v12h-2v31h1v10h-5v3h-9v2H90v-2h-9v-3h-5V83h1V52h-2z"/>
      <path fill="#9e4528" d="M79 48h50v42l-12 5H91l-12-5z"/>
      <path fill="#eb8436" d="M79 48h12v44l-12-4z"/>
      <path fill="#ffc25d" d="M91 48h26v44H91z"/>
      <path fill="#ffdd84" d="M80 51h2v33h-2zM92 54h2v31h-2zM114 57h1v29h-1z"/>
      <path fill="#c4662b" d="M84 56h2v18h-2zM88 73h1v12h-1zM119 53h2v32h-2zM126 54h2v21h-2z"/>
      <path fill="#762c27" d="M77 44h5v1h9v2h26v-2h9v-1h5v7h-4v2h-9v2H90v-2h-9v-2h-4zM77 82h5v2h9v2h26v-2h9v-2h5v9h-5v3h-9v2H91v-2h-9v-3h-5z"/>
      <path fill="#f59939" d="M77 43h4v1h9v2h28v-2h9v-1h4v6h-4v2h-9v2H90v-2h-9v-2h-4zM78 84h4v2h9v2h26v-2h9v-2h4v6h-4v2h-9v2H91v-2h-9v-2h-4z"/>
      <path fill="#ffda5a" d="M78 44h3v1h9v2h28v5H90v-2h-9v-2h-3zM79 85h3v2h9v2h26v4H91v-2h-9v-2h-3z"/>
      <path fill="#fff3b2" d="M82 45h7v2h-7zM91 47h24v1H91zM92 89h12v2H92zM80 85h2v3h-2z"/>
      <path fill="#a44229" d="M85 47h2v2h-2zM121 47h2v2h-2zM85 88h2v2h-2zM121 88h2v2h-2z"/>
      <!-- 朱红签牌 -->
      <path fill="#872536" d="M93 54h22v33H93z"/>
      <path fill="#e03932" d="M94 55h20v30H94z"/>
      <path fill="#ffbf55" d="M95 56h4v1h-3v3h-1zM113 56h-4v1h3v3h1zM95 84h4v-1h-3v-3h-1zM113 84h-4v-1h3v-3h1z"/>
      <path fill="#fff6af" d="M103 58h2v3h5v2h-5v2h2v2h2v1h1v2h-3v-2h-2v-2h-2v2h-2v2h-3v-2h1v-1h2v-2h2v-2h-5v-2h5zM103 71h2v1h5v2h-5v1h4v2H99v-2h4v-1h-5v-2h5zM99 78h10v5H99z"/>
      <path fill="#df3c2f" d="M101 80h6v1h-6z"/>
      <!-- 红绳与流苏 -->
      <path fill="#8c2b38" d="M116 57h15v3h-15zM78 55h14v3H78zM130 60h3v10h-3zM128 71h7v5h2v11h-11V76h2z"/>
      <path fill="#fa4734" d="M116 56h13v-2h2v4h-15zM78 54h14v2H78zM131 60h1v10h-1zM129 72h5v5h1v9h-7v-9h1z"/>
      <path fill="#ffcd58" d="M128 56h6v5h-6zM129 68h5v4h-5zM127 74h9v2h-9z"/>
      <path fill="#fff1ab" d="M129 56h2v3h-2zM130 68h2v2h-2z"/>
    </g>
    <g fill="#fff496" class="sparkles">
      <use href="#life-star" x="69" y="37"/><use href="#life-star" x="139" y="44"/>
      <use href="#life-star" x="67" y="71"/><use href="#life-star" x="146" y="85"/>
    </g>
    <g class="burst" fill="#fffde1">
      <use href="#life-star" x="93" y="9"/><use href="#life-star" x="116" y="12"/>
    </g>
    <use href="#life-petal" x="60" y="102"/><use href="#life-petal" x="135" y="106"/>
    <use href="#life-petal" x="28" y="104"/><use href="#life-petal" x="194" y="82"/>
    <g class="drift"><use href="#life-petal" x="38" y="18"/><use href="#life-petal" x="161" y="29"/></g>
    <g class="drift later"><use href="#life-petal" x="13" y="23"/><use href="#life-petal" x="174" y="9"/></g>
  </svg>
</template>

<style scoped>
.fortune { position:absolute;inset:0;width:100%;height:100%; }
.shine { opacity:.18; }
.burst { opacity:0; }
@media (prefers-reduced-motion: no-preference) {
  .cup { transform-origin:104px 96px;animation:shake 6s ease-in-out infinite; }
  .draw { animation:draw 6s ease-out infinite; }
  .shine,.burst { animation:flash 6s ease-out infinite; }
  .paw { transform-origin:11px -11px;animation:beckon 6s steps(4) infinite; }
  .drift { animation:fall 6.5s linear infinite; }
  .later { animation-delay:-3.25s; }
  .sparkles { animation:twinkle 2.4s steps(4) infinite alternate; }
}
@keyframes shake {
  0%,15%,26%,100% { transform:rotate(0); }
  18%,23% { transform:rotate(-3deg); }
  21% { transform:rotate(3deg); }
}
@keyframes draw {
  0%,23%,53%,100% { transform:translateY(0); }
  29% { transform:translateY(-16px); }
  33%,46% { transform:translateY(-13px); }
  50% { transform:translateY(1px); }
}
@keyframes flash { 0%,24%,50%,100% { opacity:0; } 30%,39% { opacity:.9; } }
@keyframes beckon {
  0%,66%,74%,82%,100% { transform:rotate(0); }
  70%,78% { transform:rotate(21deg); }
}
@keyframes fall {
  0% { opacity:0;transform:translate(0,0); }
  12% { opacity:1; }
  35% { transform:translate(9px,18px); }
  65% { transform:translate(2px,32px); }
  85% { opacity:1; }
  100% { opacity:0;transform:translate(13px,50px); }
}
@keyframes twinkle { to { opacity:.25; } }
</style>
