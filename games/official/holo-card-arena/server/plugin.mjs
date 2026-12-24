// Official game bundle. Rebuild with node games/official/holo-card-arena/server/build.mjs.
var __defProp = Object.defineProperty;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};

// thumbnailCanvas.mjs
function useThumbnailCanvas(canvas) {
  runtime = canvas;
}
function Path2D(...args) {
  return new runtime.Path2D(...args);
}
function DOMMatrix(...args) {
  return new runtime.DOMMatrix(...args);
}
var runtime, document;
var init_thumbnailCanvas = __esm({
  "thumbnailCanvas.mjs"() {
    document = { createElement: () => runtime.createCanvas(300, 150) };
  }
});

// ../classes.mjs
function advantage(attacker, defender) {
  if (attacker === "ex" || defender === "ex") return 1.1;
  return strongAgainst[attacker] === defender ? 1.25 : 1;
}
function teamAdvantageBonus(attacker, defender, bonus = 0) {
  return strongAgainst[attacker] === defender && advantage(attacker, defender) > 1 ? bonus : 0;
}
var classNames, strongAgainst, casterAttackStep, casterAttackCap, casterSpecialistAttackCap, casterEchoDamage, casterEchoPierce, casterEchoDescription, casterDescription, casterSpecialistDescription, curseWeaken, curseSpecialistWeaken, curseDescription;
var init_classes = __esm({
  "../classes.mjs"() {
    init_thumbnailCanvas();
    classNames = { saber: "破锋", caster: "魔导", shielder: "重装", ranger: "游侠", ex: "厄咒" };
    strongAgainst = {
      caster: "shielder",
      shielder: "ranger",
      ranger: "caster"
    };
    casterAttackStep = 4;
    casterAttackCap = 16;
    casterSpecialistAttackCap = 24;
    casterEchoDamage = 42;
    casterEchoPierce = 75;
    casterEchoDescription = `出手的首段攻击命中时，与该段攻击一同结算「奥术回响」，追加相当于当前攻击力 ${casterEchoDamage}% 的伤害。回响无需再次判定命中，并穿透 ${casterEchoPierce}% 的护盾与减伤。`;
    casterDescription = `每次出手前，攻击力提高 ${casterAttackStep}%，最多累计提高 ${casterAttackCap}%。${casterEchoDescription}`;
    casterSpecialistDescription = `全队共享叠攻进度，每次出手前攻击力提高 ${casterAttackStep}%，最多累计提高 ${casterSpecialistAttackCap}%。${casterEchoDescription}`;
    curseWeaken = 20;
    curseSpecialistWeaken = 30;
    curseDescription = `第 1、3、5…次出手命中时，使目标下回合攻击降低 ${curseWeaken}%。可净化，与普通衰弱取较强值。`;
  }
});

// ../scene/seriesRegistry.js
function seriesNumber(id) {
  return registry.get(Number(id))?.displayNumber ?? String(id || 1).padStart(2, "0");
}
function seriesInfo(id) {
  return registry.get(Number(id)) || {
    id,
    name: ["日常与微光", "华彩礼装", "异界武装", "乖离与秘藏"][(id - 1) % 4],
    accent: ["#f5b800", "#e6324b", "#2b66ff", "#e62e8a"][(id - 1) % 4],
    coverUrl: `./assets/street/series-${(id - 1) % 4 + 1}.png`
  };
}
var registry;
var init_seriesRegistry = __esm({
  "../scene/seriesRegistry.js"() {
    init_thumbnailCanvas();
    registry = /* @__PURE__ */ new Map();
  }
});

// ../scene/kiraFoil.js
function kiraInkLayout(rank) {
  const regions = rank < 2 ? [[50, 96], [716, 792]] : [[68, 116], [747, 896]];
  const gutter = 8;
  let height5 = 0;
  const strips = regions.map(([start2, end2]) => {
    const offset = start2 - height5;
    height5 += end2 - start2 + gutter;
    return { start: start2, end: end2, offset };
  });
  const start = rank < 2 ? 706 : 730, end = rank < 2 ? 786 : 813;
  const nameStrip = { start, end, offset: start - height5 };
  return { height: height5 + end - start, hudHeight: height5 - gutter, strips, nameStrip };
}
function kiraNamePass(time, seed) {
  if (time <= 0) return -1;
  const phase = (time + seed % 113 * 0.031) % namePeriod / namePass;
  return phase <= 1 ? phase : -1;
}
function kiraInkSamples(rank) {
  const { height: height5, strips } = kiraInkLayout(rank);
  return strips.map(({ start, end, offset }) => `if(row>=${start}. && row<${end}.) ink=texture2D(kiraPrint,vec2(p.x,1.-(row-${offset}.)/${height5}.));`).join("\n  ");
}
function rollFoilStat(card, stat, sweep) {
  const value = card[stat] ?? 0;
  const normal = card[stat === "atk" ? "normalAtk" : "normalHp"] ?? value;
  const t = Math.max(0, Math.min(1, (sweep - 0.35) / 0.65));
  return Math.round(normal + (value - normal) * t * t * (3 - 2 * t));
}
function clipKiraSweep(c, width5, height5, sweep) {
  const edge = -0.1 + 1.2 * sweep;
  const x = (y) => (edge - (1 - y) * 0.35) / 0.65 * width5;
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(x(0), 0);
  c.lineTo(x(1), height5);
  c.lineTo(0, height5);
  c.closePath();
  c.clip();
}
function drawKiraSlash(c, width5, height5, sweep) {
  if (sweep <= 0 || sweep >= 1) return;
  const edge = -0.1 + 1.2 * sweep;
  const x = (y) => (edge - (1 - y) * 0.35) / 0.65 * width5;
  const tint = c.createLinearGradient(x(0), 0, x(1), height5);
  for (const [stop, color] of [[0, "#f9d6ff"], [0.24, "#e5ffff"], [0.53, "#fff8d9"], [0.78, "#d0e4ff"], [1, "#f9deff"]]) tint.addColorStop(stop, color);
  c.save();
  c.shadowColor = "#e3d4ff";
  c.shadowBlur = 12;
  c.globalAlpha *= Math.min(1, sweep * 12, (1 - sweep) * 12);
  c.strokeStyle = tint;
  c.lineWidth = width5 * 0.15;
  c.beginPath();
  c.moveTo(x(0), 0);
  c.lineTo(x(1), height5);
  c.stroke();
  c.lineWidth = width5 * 0.017;
  c.strokeStyle = "#fffafa";
  c.stroke();
  c.restore();
}
function drawKiraStar(c, x, y, radius, color) {
  c.beginPath();
  c.moveTo(x, y - radius);
  c.quadraticCurveTo(x + radius * 0.16, y - radius * 0.16, x + radius * 0.75, y);
  c.quadraticCurveTo(x + radius * 0.16, y + radius * 0.16, x, y + radius);
  c.quadraticCurveTo(x - radius * 0.16, y + radius * 0.16, x - radius * 0.75, y);
  c.quadraticCurveTo(x - radius * 0.16, y - radius * 0.16, x, y - radius);
  c.fillStyle = color;
  c.fill();
}
var namePeriod, namePass, buildKiraFront, kiraFront, standardKiraFront;
var init_kiraFoil = __esm({
  "../scene/kiraFoil.js"() {
    init_thumbnailCanvas();
    namePeriod = 4.8;
    namePass = 1.15;
    buildKiraFront = (standard = false) => `
// The atlas packs the small, interchangeable registration and stat strips.
uniform sampler2D kiraPrint;
uniform vec2 uNameSpan;
uniform float uKiraArrival, uAscendProgress, uMaxArrival, uRevealInk, uStatPulse, uFusionFlash, uNewPulse;
vec4 newPrintLight(vec2 uv) {
  if(uNewPulse<=0. || uNewPulse>=1.) return vec4(0.);
  float axis=.57*uv.x+.43*uv.y;
  float d=(axis-mix(-.12,1.12,uNewPulse))*18.;
  float edge=1.-smoothstep(.012,.065,min(min(uv.x,uv.y),1.-max(uv.x,uv.y)));
  float band=exp(-d*d);
  return vec4(mix(vec3(1.,.88,.29),vec3(.91,.96,1.),band),
    (.56*band+.43*edge)*sin(3.14159*uNewPulse));
}
vec3 ascensionLight(vec2 uv) {
  float p=uAscendProgress;
#if CARD_RANK < 2
  float statBand=smoothstep(.57,.68,uv.x)*(1.-smoothstep(.035,.085,abs(uv.y-.168)));
#else
  float statBand=1.-smoothstep(.08,.16,uv.y);
#endif
  vec3 hot=mix(vec3(1.,.73,.21),vec3(.96,.85,1.),step(uStatPulse,0.));
  vec3 hit=hot*abs(uStatPulse)*statBand*.52+vec3(.91,.83,.63)*uFusionFlash;
  if(p<=0. || p>=1.) return hit;
  float live=smoothstep(0.,.10,p)*(1.-smoothstep(.78,1.,p));
  float d=uv.y-mix(-.18,1.2,p);
  float band=exp(-d*d/.016);
  float rim=smoothstep(.82,.97,2.*max(abs(uv.x-.5),abs(uv.y-.5)));
  float streak=pow(.5+.5*cos(uv.x*106.),7.)*exp(-abs(d+.15)*6.);
  return hit+live*(vec3(1.,.77,.20)*(band*.74+streak*.31)+vec3(.98)*band*band*.48+
    mix(vec3(1.,.84,.29),vec3(.68,1.,0.),uMaxArrival)*rim*.65);
}
vec4 kiraOver(vec4 base, vec4 ink) {
  float coverage=ink.a+base.a*(1.-ink.a);
  return vec4((ink.rgb*ink.a+base.rgb*base.a*(1.-ink.a))/max(coverage,.00001),coverage);
}
vec4 kiraFrontInk(vec2 p) {
  if(uIsFoil<.5 && uRevealInk<.5) return vec4(0.);
  float row=(1.-p.y)*896.;
  vec4 ink=vec4(0.);
#if CARD_RANK < 2
  ${kiraInkSamples(0)}
#else
  ${kiraInkSamples(2)}
#endif
  ink.rgb=clamp(ink.rgb/max(ink.a,1./255.),0.,1.);
  ink=sRGBTransferEOTF(ink);
  float pulse=pow(.5+.5*cos(6.2831853*(p.x*.74+p.y*.39+dot(uTilt,vec2(.87,-.48))-uTime*.17)),8.);
  float faint=step(.89,uFoilSweep)*(.26+.74*pulse)${standard ? "*step(.5,uIsFoil)" : ""};
  // The printed lettering and counters keep their contrast under the prism.
  ink.rgb=kiraScreen(ink.rgb,ink.rgb*kiraPrism(p.x*1.3+p.y*.4+uTilt.x)*faint*.58);
  if(uIsFoil>.5 && uFoilSweep>=.96 && uTime>0.) {
    float pass=mod(uTime+seed*.031,${namePeriod})/${namePass};
#if CARD_RANK < 2
    const float top=${kiraInkLayout(0).nameStrip.start}., bottom=${kiraInkLayout(0).nameStrip.end}.;
    const float offset=${kiraInkLayout(0).nameStrip.offset}., height=${kiraInkLayout(0).height}.;
#else
    const float top=${kiraInkLayout(2).nameStrip.start}., bottom=${kiraInkLayout(2).nameStrip.end}.;
    const float offset=${kiraInkLayout(2).nameStrip.offset}., height=${kiraInkLayout(2).height}.;
#endif
    if(pass<=1. && row>=top && row<bottom) {
      float x=(p.x*640.-uNameSpan.x+(row-(top+bottom)*.5)*.24)/max(1.,uNameSpan.y);
      float d=x-mix(-.42,1.42,pass);
      float band=1.-smoothstep(.11,.34,abs(d));
      if(band>0.) {
        float glyph=texture2D(kiraPrint,vec2(p.x,1.-(row-offset)/height)).a;
        vec3 dye=mix(vec3(.40,.94,1.),vec3(.76,.50,1.),smoothstep(-.20,.0,d));
        dye=mix(dye,vec3(1.,.53,.78),smoothstep(.0,.15,d));
        dye=mix(dye,vec3(1.,.96,.77),1.-smoothstep(.0,.07,abs(d+.08)));
        ink=kiraOver(ink,vec4(sRGBTransferEOTF(vec4(dye,1.)).rgb,glyph*band));
      }
    }
  }
  return ink;
}
float kiraRake(vec2 uv) {
  return dot(uv-.5,vec2(.86,.58))-dot(uTilt,vec2(.80,-.62))+.10*sin(uTime*.65);
}
float kiraArrival(vec2 uv) {
  float front=mix(-.04,1.04,uKiraArrival);
  float d=(dot(uv,vec2(.65,.35))-front)/.052;
  float edge=1.-smoothstep(.012,.18,borderDistance(uv));
  return exp(-d*d)*sin(3.14159265*uKiraArrival)*(.12+.33*edge);
}
`;
    kiraFront = buildKiraFront();
    standardKiraFront = buildKiraFront(true);
  }
});

// ../scene/ssrIridescence.js
function drawGildedDiamond(c, x, y, radius, color) {
  c.beginPath();
  c.moveTo(x, y - radius * 1.15);
  c.lineTo(x + radius * 0.48, y);
  c.lineTo(x, y + radius * 1.15);
  c.lineTo(x - radius * 0.48, y);
  c.closePath();
  c.fillStyle = color;
  c.fill();
}
function stampStar(c, x, y, radius, rotation, hue, palette, gilded = false) {
  const color = palette[hue], split = palette[(hue + 2) % palette.length];
  c.save();
  c.translate(x, y);
  c.scale(starScale, starScale);
  c.rotate(rotation);
  if (radius > 9) {
    const halo = c.createRadialGradient(0, 0, 0, 0, 0, radius);
    halo.addColorStop(0, color + "e2");
    halo.addColorStop(0.28, color + "86");
    halo.addColorStop(0.66, split + "28");
    halo.addColorStop(1, split + "00");
    c.fillStyle = halo;
    c.fillRect(-radius, -radius, radius * 2, radius * 2);
    if (!gilded) {
      c.save();
      c.rotate(Math.PI / 4);
      drawKiraStar(c, 0, 0, radius * 0.64, split);
      c.restore();
    }
  }
  const rays = c.createLinearGradient(-radius * 0.36, -radius * 0.65, radius * 0.36, radius * 0.65);
  rays.addColorStop(0, color);
  rays.addColorStop(0.42, color);
  rays.addColorStop(0.54, "#fff8eb");
  rays.addColorStop(0.68, split);
  rays.addColorStop(1, split);
  if (gilded && hue % 2 === 1) {
    drawGildedDiamond(c, 0, 0, radius * 0.92, rays);
    drawGildedDiamond(c, 0, 0, radius * 0.38, "#fffaf0");
  } else {
    drawKiraStar(c, 0, 0, radius, rays);
    drawKiraStar(c, 0, 0, radius * 0.42, "#fffaff");
  }
  c.restore();
}
function buildStarPlates(palette, gilded = false) {
  const result = drift.map(() => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    return canvas;
  });
  const inks = result.map((canvas) => canvas.getContext("2d"));
  let seed = gilded ? 5419 : 3917;
  function random2() {
    seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
    return seed / 4294967296;
  }
  const specs = gilded ? [[9, 13, 6.2, 20], [18, 25, 1.8, 4.5]] : [[9, 13, 7.6, 25], [18, 25, 2, 5.5]];
  for (const [columns2, rows2, minRadius, span] of specs) {
    for (let row = 0; row < rows2; row++) for (let col = 0; col < columns2; col++) {
      const x = (col + random2()) * width / columns2;
      const y = (row + random2()) * height / rows2;
      const radius = minRadius + span * random2() ** 2;
      const ink = inks[(col + row) % 2];
      const rotation = (random2() - 0.5) * 0.95, hue = Math.floor(random2() * palette.length);
      const reach = radius * starScale + 1;
      const xs = [x], ys = [y];
      if (x < reach) xs.push(x + width);
      if (x > width - reach) xs.push(x - width);
      if (y < reach) ys.push(y + height);
      if (y > height - reach) ys.push(y - height);
      for (const px of xs) for (const py of ys) stampStar(ink, px, py, radius, rotation, hue, palette, gilded);
    }
  }
  return result;
}
function ssrStarPlates() {
  return rainbowPlates ??= buildStarPlates(rainbowColors, false);
}
function ssrGildedPlates() {
  return gildedPlates ??= buildStarPlates(gildedColors, true);
}
function smoothstep(lo, hi, x) {
  const t = Math.min(1, Math.max(0, (x - lo) / (hi - lo)));
  return t * t * (3 - 2 * t);
}
function bandGradient(ctx, center, direction) {
  const dx = direction * sweepX / width, dy = direction * sweepY / height;
  const norm = dx * dx + dy * dy;
  const origin = direction > 0 ? 0 : 1;
  const start = (center - spread - origin) / norm, end = (center + spread - origin) / norm;
  return ctx.createLinearGradient(start * dx, start * dy, end * dx, end * dy);
}
function drawDriftingStars(ctx, layer, time, isFoil) {
  const bank = isFoil ? rainbowPatterns ??= ssrStarPlates().map((canvas) => ctx.createPattern(canvas, "repeat")) : gildedPatterns ??= ssrGildedPlates().map((canvas) => ctx.createPattern(canvas, "repeat"));
  const x = drift[layer][0] * time % width, y = drift[layer][1] * time % height;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = bank[layer];
  ctx.fillRect(-x, -y, width, height);
  ctx.restore();
}
function paintSsrSweepLayer(c, tilt, lift, time, isFoil) {
  const view = tilt + 0.3 * lift, angle = Math.abs(view);
  const baseVis = 1 - smoothstep(fadeAngle, lastAngle, angle);
  if (baseVis <= 0) return;
  const visible = baseVis * (isFoil ? 0.68 + 0.32 * smoothstep(0, 0.18, angle) : 0.56 + 0.44 * smoothstep(0, 0.18, angle));
  const signedTravel = Math.max(-1, Math.min(1, view / lastAngle));
  const center = 0.5 + 0.42 * signedTravel + 0.1 * Math.sin(time * 0.62);
  const direction = 1, phase = time * 2.65 + signedTravel * 18;
  if (!reflection) {
    reflection = document.createElement("canvas");
    reflection.width = width;
    reflection.height = height;
  }
  const ink = reflection.getContext("2d");
  c.save();
  c.globalAlpha *= visible;
  c.save();
  c.globalAlpha *= isFoil ? baseOpacity : 0.22;
  for (let i = 0; i < 2; i++) drawDriftingStars(c, i, time, isFoil);
  c.restore();
  c.globalCompositeOperation = "screen";
  const veil = bandGradient(c, center, direction);
  for (let j = 0; j <= 12; j++) {
    const at = j / 12, d = (2 * at - 1) * spread;
    const lobe = 1 - smoothstep(0, spread, Math.abs(d));
    if (isFoil) {
      const rgb = [0, 2.094, 4.188].map((offset) => Math.round(255 * (0.08 + 0.92 * Math.pow(0.5 + 0.5 * Math.cos(d * 13 + time * 0.5 + offset), 1.18))));
      veil.addColorStop(at, `rgba(${rgb.join(",")},${0.14 * lobe * lobe})`);
    } else {
      const gold = Math.pow(lobe, 1.4);
      const rgb = [Math.round(61 + 194 * gold), Math.round(15 + 194 * gold), Math.round(107 - 5 * gold)];
      veil.addColorStop(at, `rgba(${rgb.join(",")},${0.2 * lobe})`);
    }
  }
  c.fillStyle = veil;
  c.fillRect(0, 0, width, height);
  c.globalAlpha *= isFoil ? reflectionOpacity : 0.72;
  for (let i = 0; i < 2; i++) {
    ink.clearRect(0, 0, width, height);
    drawDriftingStars(ink, i, time, isFoil);
    ink.save();
    ink.globalCompositeOperation = "destination-in";
    const mask = bandGradient(ink, center + (i === 0 ? batchOffset : -batchOffset), direction);
    for (let j = 0; j <= 12; j++) {
      const at = j / 12, d = (2 * at - 1) * spread;
      const lobe = 1 - smoothstep(0, spread, Math.abs(d));
      const glint = 0.76 + 0.24 * Math.cos(phase + 2.6 * i + d * 21);
      mask.addColorStop(at, `rgba(255,255,255,${lobe * glint})`);
    }
    ink.fillStyle = mask;
    ink.fillRect(0, 0, width, height);
    ink.restore();
    c.drawImage(reflection, 0, 0);
  }
  c.restore();
}
function drawSsrIridescence(c, tilt, lift, time, foilSweep = 0) {
  if (foilSweep <= 0) {
    paintSsrSweepLayer(c, tilt, lift, time, false);
    return;
  }
  if (foilSweep < 1) {
    paintSsrSweepLayer(c, tilt, lift, time, false);
    c.save();
    clipKiraSweep(c, width, height, foilSweep);
    paintSsrSweepLayer(c, tilt, lift, time, true);
    c.restore();
    return;
  }
  paintSsrSweepLayer(c, tilt, lift, time, true);
}
var width, height, sweepX, sweepY, spread, batchOffset, baseOpacity, reflectionOpacity, starScale, drift, fadeAngle, lastAngle, rainbowColors, gildedColors, rainbowPlates, gildedPlates, rainbowPatterns, gildedPatterns, ssrIridescence, reflection;
var init_ssrIridescence = __esm({
  "../scene/ssrIridescence.js"() {
    init_thumbnailCanvas();
    init_kiraFoil();
    width = 640;
    height = 896;
    sweepX = 0.73;
    sweepY = 0.27;
    spread = 0.3;
    batchOffset = 0.055;
    baseOpacity = 0.17;
    reflectionOpacity = 0.48;
    starScale = 0.49;
    drift = [[2.2, -3.3], [3.6, -5.3]];
    fadeAngle = 0.65;
    lastAngle = 0.82;
    rainbowColors = ["#52e6ff", "#5cffdb", "#ffe86e", "#ff70c8", "#ad88ff"];
    gildedColors = ["#ffe08a", "#fff6dc", "#c684ff", "#8f52e8"];
    ssrIridescence = `
varying vec2 ssrView;
uniform sampler2D ssrFirstStars, ssrSecondStars;
uniform sampler2D ssrGildedFirst, ssrGildedSecond;
float ssrStarReflection(float distance,float phase) {
  float lobe=1.-smoothstep(0.,${spread},abs(distance));
  float glint=.76+.24*cos(phase+distance*21.);
  return lobe*glint;
}
vec3 ssrStarFinish(vec3 color,vec2 p) {
  float tilt=-ssrView.x+.30*ssrView.y, angle=abs(tilt);
  float baseVis=1.-smoothstep(${fadeAngle},${lastAngle},angle);
  if(baseVis<=0.) return color;
  float signedTravel=clamp(tilt/${lastAngle},-1.,1.);
  float center=.5+.42*signedTravel+.10*sin(uTime*.62+seed*.17);
  float position=p.x*${sweepX}+(1.-p.y)*${sweepY};
  float d=position-center;
  vec2 travelUV=uTime/vec2(${width}.,-${height}.);
  float phase=uTime*2.65+signedTravel*18.;
  float a=ssrStarReflection(d-${batchOffset},phase);
  float b=ssrStarReflection(d+${batchOffset},phase+2.6);
  float veil=1.-smoothstep(0.,${spread},abs(d));

  // Normal SSR: gilded champagne-amethyst foil flakes & velvet silk sweep (non-rainbow).
  float normalVis=baseVis*mix(.56,1.,smoothstep(0.,.18,angle));
  vec4 gFirst=decodeInk(texture2D(ssrGildedFirst,p-travelUV*vec2(${drift[0].join(",")})));
  vec4 gSecond=decodeInk(texture2D(ssrGildedSecond,p-travelUV*vec2(${drift[1].join(",")})));
  vec3 normalColor=mix(color,gFirst.rgb,gFirst.a*normalVis*.22);
  normalColor=mix(normalColor,gSecond.rgb,gSecond.a*normalVis*.22);
  vec3 gReflected=gFirst.a*a*(gFirst.rgb*1.12+vec3(.13,.09,.02))+gSecond.a*b*(gSecond.rgb*1.12+vec3(.11,.04,.16));
  vec3 velvet=mix(vec3(.24,.06,.42),vec3(1.0,.82,.40),pow(veil,1.4));
  normalColor+=normalVis*(gReflected*.72+.11*veil*velvet);

  float slash;
  float foilMask=kiraSweepMask(p,slash);
  if(foilMask<=.001) return normalColor;

  // Foil SSR: 5-color rainbow stars & prism diffraction veil, smooth across all tilt angles.
  float foilVis=baseVis*mix(.68,1.,smoothstep(0.,.18,angle));
  vec4 fFirst=decodeInk(texture2D(ssrFirstStars,p-travelUV*vec2(${drift[0].join(",")})));
  vec4 fSecond=decodeInk(texture2D(ssrSecondStars,p-travelUV*vec2(${drift[1].join(",")})));
  vec3 foilColor=mix(color,fFirst.rgb,fFirst.a*foilVis*${baseOpacity});
  foilColor=mix(foilColor,fSecond.rgb,fSecond.a*foilVis*${baseOpacity});
  vec3 spectral=kiraPrism(d*1.85+p.x*.32+uTime*.08);
  vec3 fReflected=fFirst.a*a*(fFirst.rgb*1.06+.18*spectral)+fSecond.a*b*(fSecond.rgb*1.06+.18*spectral);
  foilColor+=foilVis*(fReflected*${reflectionOpacity}+.075*veil*veil*spectral);
  return mix(normalColor,foilColor,foilMask);
}
`;
  }
});

// ../scene/opalPearl.js
function frameBand(center, inner3, outer2) {
  const radius = (inner3 + outer2) * 0.5 * 1.5;
  const halfFeather = (outer2 - inner3) * 0.5 * 1.3;
  return { center, inner: radius - halfFeather, outer: radius + halfFeather };
}
function opalInk(phase, alpha = 1) {
  const step = (phase - Math.floor(phase)) * stones.length;
  const index = Math.floor(step), f = step - index;
  const blend = f * f * (3 - 2 * f);
  const rgb = stones[index].map((v, i) => Math.round(v + blend * (stones[(index + 1) % stones.length][i] - v)));
  return `rgba(${rgb.join(",")},${alpha})`;
}
var stones, UR_FRAME_FLOW_RATE, UR_FRAME_BANDS, frameStops, pigments, opalOptics;
var init_opalPearl = __esm({
  "../scene/opalPearl.js"() {
    init_thumbnailCanvas();
    stones = [[255, 111, 216], [56, 242, 255], [255, 225, 90], [185, 124, 255]];
    UR_FRAME_FLOW_RATE = 1.5;
    UR_FRAME_BANDS = [frameBand(-0.041, 0.035, 0.145), frameBand(0.229, 0.019, 0.093)];
    frameStops = UR_FRAME_BANDS.map(({ center, inner: inner3, outer: outer2 }) => `vec3(${center.toFixed(5)}, ${inner3.toFixed(5)}, ${outer2.toFixed(5)})`);
    pigments = stones.map((rgb) => "vec3(" + rgb.map((v) => (v / 255).toFixed(5)).join(",") + ")");
    opalOptics = `
vec3 opalSpectrum(float phase) {
  float x = fract(phase) * 4.;
  float f = smoothstep(0.,1.,fract(x));
  vec3 stone = x < 1. ? mix(${pigments[0]},${pigments[1]},f)
             : x < 2. ? mix(${pigments[1]},${pigments[2]},f)
             : x < 3. ? mix(${pigments[2]},${pigments[3]},f)
                      : mix(${pigments[3]},${pigments[0]},f);
  return sRGBTransferEOTF(vec4(stone,1.)).rgb;
}
float opalDistance(vec2 uv, vec2 tilt, float time) {
  return .71 * (uv.x + uv.y - 1.) - .76 * tilt.x - .43 * tilt.y - .085 * sin(time*.57);
}
float opalBands(vec2 uv, vec2 tilt, float time, vec3 first, vec3 second) {
  float d = opalDistance(uv,tilt,time);
  float primary = 1. - smoothstep(first.y,first.z,abs(d-first.x));
  float companion = 1. - smoothstep(second.y,second.z,abs(d-second.x));
  float viewZ = sqrt(max(.001,1.-dot(tilt,tilt)));
  vec2 towardsEdge = normalize((uv-.5)*vec2(1.,1.4)+vec2(.0001));
  float incidence = clamp(dot(normalize(vec3(towardsEdge*.74,1.)),normalize(vec3(tilt,viewZ))),0.,1.);
  float fresnel = pow(1.-incidence,3.);
  return max(primary, companion * (.79 + .21*fresnel));
}
float opalGate(vec2 uv, vec2 tilt, float time) {
  return opalBands(uv,tilt,time,vec3(-.037,.035,.145),vec3(.208,.019,.093));
}
float frontOpalGate(vec2 uv, vec2 tilt, float frameTime) {
  return opalBands(uv,tilt,frameTime,${frameStops.join(", ")});
}
`;
  }
});

// ../scene/urBackFinish.js
var jewelSites, flares, ceramicOptics;
var init_urBackFinish = __esm({
  "../scene/urBackFinish.js"() {
    init_thumbnailCanvas();
    jewelSites = [
      [320, 95, 16],
      [320, 785, 15],
      [92, 417, 12],
      [548, 417, 13],
      [132, 268, 8],
      [508, 268, 8],
      [340.3, 384.5, 6.5],
      [396.4, 427, 8]
    ];
    flares = jewelSites.map(([x, y, r]) => `jewelPin(pixel, vec2(${x.toFixed(2)},${y.toFixed(2)}), ${r.toFixed(1)}, aa)`).join(" + ");
    ceramicOptics = `
float gaussian(float x) { return exp(-x*x); }
float satinWave(float phase) {
  return sin(phase)*(1.-smoothstep(.75,3.1,fwidth(phase)));
}
vec3 ceramicFinish(vec3 ink,vec2 uv,float t) {
  float warp=.017*sin(uv.y*6.2+uv.x*2.8)+.011*cos(uv.x*8.4-uv.y*3.1);
  float d=dot(uv-.5,vec2(.72,.68))+warp-dot(uTilt,vec2(.85,.38))-.10*sin(t*.65);
  float wide=gaussian(d/.22), core=gaussian((d+.027)/.085);
  vec2 pixel=uv*vec2(640.,896.);
  float thread=satinWave(dot(pixel,vec2(.96,-1.38))+warp*64.);
  float silk=satinWave(dot(pixel,vec2(.52,-.72))+1.7*sin(uv.y*8.));
  float sand=satinWave(pixel.x*2.18+sin(pixel.y*1.41))*satinWave(pixel.y*1.89);
  vec2 slope=vec2(.09*thread+.046*silk,.042*sand-.062*thread);
  vec3 lamp=normalize(vec3(-.31+uTilt.x,.38+uTilt.y,1.));
  float grain=dot(normalize(vec3(slope,1.)),lamp)-lamp.z;
  vec3 basePorcelain=ink*.92;
  vec3 satin=basePorcelain*(.985+grain*(.12+.49*wide));
  vec3 platinumSilk=mix(vec3(.76,.80,.88),vec3(.90,.92,.95),smoothstep(-.11,.10,d));
  satin=screenLight(satin,(vec3(.075)*wide+platinumSilk*.080*core)*(.87+.08*thread+.05*silk));

  // Fixed silver grains resolve to about one print pixel, fading at binder size.
  vec2 g=pixel/4.8, id=floor(g);
  vec2 off=(fract(g)-(.20+.60*vec2(hash(id),hash(id+31.))))*4.8;
  vec2 footprint=fwidth(pixel);
  float aa=clamp(max(footprint.x,footprint.y)*.5,.16,1.);
  float dust=(1.-smoothstep(max(0.,.46-aa),.46+aa,length(off)))*step(.45,hash(id+61.));
  return satin+vec3(.11,.115,.122)*dust*wide*core*(1.-smoothstep(.8,2.4,aa*2.));
}
float traceLight(vec2 uv,float time) {
  // Both coordinates increase monotonically along the single engraved signal run.
  float path=(uv.x*640.-58.+308.-(1.-uv.y)*896.)/482.;
  float head=mod(time,4.)/1.35*1.24-.12;
  return gaussian((path-head)/.059);
}
vec4 jewelPin(vec2 pixel,vec2 site,float radius,float aa) {
  vec2 d=pixel-site;
  if(dot(d,d)>radius*radius*6.25) return vec4(0.);
  vec2 uv=vec2(site.x/640.,1.-site.y/896.);
  float cut=.71*(uv.x+uv.y-1.)-dot(uTilt,vec2(.86,.46))-.065*sin(uTime*.51);
  float incidence=max(opalGate(uv,uTilt,uTime),gaussian(cut/.088));
  float flicker=.86+.14*cos(uTime*1.35+dot(site,vec2(.043,.018))+dot(uTilt,vec2(8.,-5.)));
  float gain=pow(incidence*flicker,3.)*(.39+1.25*smoothstep(.03,.31,length(uTilt)));
  vec2 diag=rot2D(.785398)*d;
  float needle=max(.48,aa*.75);
  float rays=gaussian(d.y/needle)*exp(-abs(d.x)/(radius*.68))
            +gaussian(d.x/needle)*exp(-abs(d.y)/(radius*.83));
  rays+=.34*(gaussian(diag.x/needle)*exp(-abs(diag.y)/(radius*.30))
            +gaussian(diag.y/needle)*exp(-abs(diag.x)/(radius*.30)));
  float center=gaussian(length(d)/max(.85,aa));
  vec3 tint=mix(vec3(.94,.98,1.),opalSpectrum(site.x/650.+uTilt.x*.6),.20);
  // A narrow refracted shoulder gives even white-on-porcelain needles a visible edge.
  float shoulder=gaussian((d.y-.90)/needle)*exp(-abs(d.x)/(radius*.60))
                +gaussian((d.x+.90)/needle)*exp(-abs(d.y)/(radius*.75));
  return gain*vec4(center*vec3(.98)+tint*rays*.82,shoulder*.20);
}
vec4 settingFlares(vec2 uv) {
  vec2 pixel=vec2(uv.x,1.-uv.y)*vec2(640.,896.);
  vec2 footprint=fwidth(pixel);
  float aa=clamp(max(footprint.x,footprint.y)*.55,.28,1.3);
  return ${flares};
}
`;
  }
});

// ../scene/urBackMachining.js
function contour(inset, cut2) {
  const a = inset, b = inset + cut2;
  return new Path2D(`M${b} ${a}H${W - b}L${W - a} ${b}V${H - b}L${W - b} ${H - a}H${b}L${a} ${H - b}V${b}Z`);
}
function buses() {
  return [0, 1, 2].map((i) => {
    const d = i * 8;
    return new Path2D(`M${50 + d} ${75 - d}L${104 + d} ${129 - d}V${167 - d}L${154 + d} ${217 - d}H${185 + d}L${218 + d} ${250 - d}V${300 - d}`);
  });
}
function quadrant(ctx, sx, sy) {
  ctx.translate(sx < 0 ? W : 0, sy < 0 ? H : 0);
  ctx.scale(sx, sy);
}
function circle(x, y, r) {
  const p = new Path2D();
  p.arc(x, y, r, 0, Math.PI * 2);
  return p;
}
function toolingPaths() {
  if (paths) return paths;
  const clasps = new Path2D(shoulder);
  const exposed = new Path2D("M0 0H640V896H0Z M320 95L548 417L320 785L92 417Z");
  for (const sx of [1, -1]) for (const sy of [1, -1]) {
    exposed.addPath(clasps, new DOMMatrix([sx, 0, 0, sy, sx < 0 ? W : 0, sy < 0 ? H : 0]));
  }
  paths = {
    clasps,
    cap: new Path2D(cap),
    exposed,
    lip: contour(8, 14),
    rail: contour(29, 31),
    traces: buses(),
    plates: [[new Path2D(wing), 45], [new Path2D(upperPlate), 0], [new Path2D(sidePlate), -45]]
  };
  return paths;
}
function drawUrMachining(ctx, material = false) {
  ctx.save();
  ctx.lineJoin = "round";
  const paint2 = (name2, height5, degrees = 0) => {
    const [roughness, ink] = finishes[name2];
    const brush2 = degrees === "contour" ? 255 : Math.round((degrees + 180) % 180 * 254 / 180);
    return material ? `rgb(${Math.round(height5 * 255)},${brush2},${Math.round(roughness * 255)})` : ink;
  };
  function fill2(path, name2, height5, angle) {
    ctx.fillStyle = paint2(name2, height5, angle);
    ctx.fill(path);
  }
  function stroke3(path, width5, name2, height5, angle) {
    ctx.strokeStyle = paint2(name2, height5, angle);
    ctx.lineWidth = width5;
    ctx.stroke(path);
  }
  const die = toolingPaths();
  const body = new Path2D();
  body.rect(0, 0, W, H);
  fill2(body, "mirror", 0.37, "contour");
  for (const [inset, cut2, finish, height5] of [
    [2, 14, "facet", 0.52],
    [4, 14, "mirror", 0.68],
    [7, 14, "mirror", 0.78],
    [12, 14, "facet", 0.73],
    [14, 15, "recess", 0.43],
    [15.5, 16, "groove", 0.17],
    [20.5, 18, "recess", 0.31],
    [22.5, 22, "facet", 0.58],
    [25, 27, "rail", 0.65],
    [33, 35, "mirror", 0.59],
    [35, 36, "groove", 0.25],
    [37, 37, "pearl", 0.42]
  ]) fill2(contour(inset, cut2), finish, height5, "contour");
  stroke3(die.rail, 4.2, "recess", 0.32, "contour");
  stroke3(die.rail, 2.3, "trace", 0.61, "contour");
  for (const sx of [1, -1]) for (const sy of [1, -1]) {
    ctx.save();
    quadrant(ctx, sx, sy);
    const diagonal = sx * sy * 45;
    for (const [panel, degrees] of die.plates) {
      const angle = degrees * sx * sy;
      stroke3(panel, 3.4, "recess", 0.28, angle);
      stroke3(panel, 1.9, "facet", 0.52, angle);
      fill2(panel, "satin", 0.47, angle);
    }
    const seam = new Path2D("M39 388L62 365V326L109 279V192L145 156H185L239 102H282L303 81");
    stroke3(seam, 1.8, "recess", 0.3, diagonal);
    stroke3(seam, 0.65, "facet", 0.41, diagonal);
    for (const [i, path] of die.traces.entries()) {
      const w = i === 0 ? 6.1 : 4.5;
      stroke3(path, w, "recess", 0.24, diagonal);
      stroke3(path, w - 1.65, "mirror", 0.53, diagonal);
      stroke3(path, w - 2.65, "trace", 0.68, diagonal);
      const d = i * 8, end = circle(218 + d, 300 - d, 3.5 - i * 0.45);
      fill2(end, "recess", 0.3);
      stroke3(end, 1.6, "trace", 0.62, diagonal);
    }
    const teeth = new Path2D();
    for (let i = 0; i < 23; i++) {
      const y = 138 + i * 9, len = i % 5 === 0 ? 6 : 3;
      teeth.moveTo(25, y);
      teeth.lineTo(25 + len, y);
    }
    for (let i = 0; i < 17; i++) {
      const x = 140 + i * 8;
      teeth.moveTo(x, 25);
      teeth.lineTo(x, i % 4 === 0 ? 31 : 28);
    }
    stroke3(teeth, 1.2, "etch", 0.39);
    stroke3(die.clasps, 4.8, "groove", 0.19, diagonal);
    fill2(die.clasps, "mirror", 0.58, diagonal);
    stroke3(die.cap, 3.4, "facet", 0.76, diagonal);
    fill2(die.cap, "satin", 0.82, -diagonal);
    const rim3 = circle(44, 44, 13.5);
    fill2(rim3, "groove", 0.16);
    stroke3(rim3, 1.8, "facet", 0.78);
    fill2(circle(44, 44, 10.5), "rail", 0.56, diagonal);
    stroke3(circle(44, 44, 7), 1.4, "recess", 0.25);
    const cross = new Path2D("M32 44H40 M48 44H56 M44 32V40 M44 48V56");
    stroke3(cross, 1.55, "etch", 0.19);
    fill2(circle(44, 44, 1.85), "facet", 0.8);
    for (const [x, y] of [[86, 32], [32, 86]]) {
      fill2(circle(x, y, 5.2), "groove", 0.18);
      fill2(circle(x - 0.3, y - 0.5, 3.4), "mirror", 0.62, diagonal);
      stroke3(new Path2D(`M${x - 1.8} ${y + 1.8}l3.6 -3.6`), 1.45, "groove", 0.19);
    }
    ctx.restore();
  }
  const plaque = new Path2D("M187 836L194 829H446L453 836L446 843H194Z");
  stroke3(plaque, 2.8, "recess", 0.28);
  fill2(plaque, "satin", 0.49);
  ctx.font = '600 8px Consolas, "Liberation Mono", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.letterSpacing = ".60px";
  ctx.fillStyle = paint2("etch", 0.24);
  ctx.fillText("UR // OPAL PRISM FOIL · LIMITED ARCHIVE", 320, 836.5);
  ctx.restore();
}
var W, H, finishes, shoulder, cap, wing, upperPlate, sidePlate, paths;
var init_urBackMachining = __esm({
  "../scene/urBackMachining.js"() {
    init_thumbnailCanvas();
    init_opalPearl();
    W = 640;
    H = 896;
    finishes = {
      mirror: [0.18, "#c9d1dd"],
      groove: [0.38, "#4e586b"],
      rail: [0.34, "#b6c1d0"],
      satin: [0.48, "#c1cad7"],
      pearl: [0.92, "#dae1ec"],
      facet: [0.24, "#e3e8f1"],
      trace: [0.055, "#eef3fb"],
      recess: [0.52, "#79869a"],
      etch: [0.64, "#66758b"]
    };
    shoulder = "M19 37L37 19H104L116 31L99 48H81L48 81V99L31 116L19 104Z";
    cap = "M23 38L38 23H102L109 30L95 44H79L44 79V96L30 109L23 102Z";
    wing = "M38 129L129 38H202L169 71H143L71 143V228L38 261Z";
    upperPlate = "M174 75L207 42H307V68L278 97H202Z";
    sidePlate = "M38 278L75 241V163L108 130H141L96 175V268L58 306V365L38 385Z";
  }
});

// ../scene/editionBackDie.js
function cutRect(x, y, w, h, cut2) {
  return new Path2D(`M${x + cut2} ${y}h${w - 2 * cut2}l${cut2} ${cut2}v${h - 2 * cut2}l-${cut2} ${cut2}h-${w - 2 * cut2}l-${cut2} -${cut2}v-${h - 2 * cut2}Z`);
}
function circle2(x, y, r) {
  const path = new Path2D();
  path.arc(x, y, r, 0, Math.PI * 2);
  return path;
}
function editionDie(rank) {
  if (dies.has(rank)) return dies.get(rank);
  const royal = rank === 3;
  const cuts = [];
  let transform = new DOMMatrix(), mirror = 1;
  function cut2(shape2, finish, height5, angle = 0, width5 = 0) {
    const path = new Path2D();
    path.addPath(typeof shape2 === "string" ? new Path2D(shape2) : shape2, transform);
    const axis = angle === "rim" ? 255 : Math.round((angle * mirror + 180) % 180 * 254 / 180);
    const [roughness, silver, gold] = finishes2[finish];
    const corner = Number(transform.a < 0) + 2 * Number(transform.d < 0);
    cuts.push({
      path,
      width: width5,
      finish,
      ink: royal ? gold : silver,
      axis,
      corner,
      data: `rgb(${Math.round(height5 * 255)},${axis},${Math.round(roughness * 255)})`
    });
  }
  function ring2(inset, cutSize, width5, finish, z) {
    cut2(cutRect(inset, inset, W2 - inset * 2, H2 - inset * 2, cutSize), finish, z, "rim", width5);
  }
  ring2(11, 15, 23, "pit", 0.16);
  ring2(8, 15, 14, "satin", 0.52);
  ring2(8, 15, royal ? 4 : 9, "lip", 0.75);
  ring2(4.5, 15, 1.8, "edge", 0.65);
  ring2(16, 16, 3.2, "etch", 0.27);
  ring2(royal ? 27 : 23, 24, royal ? 15 : 10, "pit", 0.14);
  ring2(royal ? 27 : 23, 24, royal ? 10 : 6.8, "satin", 0.48);
  ring2(royal ? 27 : 23, 24, royal ? 3 : 4.2, royal ? "lip" : "wing", 0.62);
  if (royal) {
    ring2(39, 28, 7.2, "pit", 0.2);
    ring2(39, 28, 4.3, "satin", 0.51);
    ring2(38, 28, 1.35, "edge", 0.66);
  }
  function press(path, finish, z, angle) {
    cut2(path, "pit", 0.17, angle, 5.4);
    cut2(path, "satin", z - 0.12, angle, 2.5);
    cut2(path, finish, z, angle);
  }
  function bolt(x, y, r) {
    cut2(circle2(x, y, r + 1.6), "pit", 0.14);
    cut2(circle2(x, y, r), "lip", 0.63);
    cut2(circle2(x, y, r * 0.75), "satin", 0.55, 45);
    cut2(`M${x - r * 0.39} ${y}l${r * 0.2} -${r * 0.33}h${r * 0.38}l${r * 0.2} ${r * 0.33}l-${r * 0.2} ${r * 0.33}h-${r * 0.38}Z`, "pit", 0.19);
  }
  for (const sx of [1, -1]) for (const sy of [1, -1]) {
    mirror = sx * sy;
    transform = new DOMMatrix([sx, 0, 0, sy, sx < 0 ? W2 : 0, sy < 0 ? H2 : 0]);
    if (royal) {
      press("M47 186V140L139 47H291L257 77H164L116 123H109Z", "wing", 0.45, 38);
      press("M47 267L76 228V168L106 140L91 207V276L71 299V356L47 382Z", "plate", 0.42, -58);
      press("M45 389L72 361V292L90 273V342L80 378V411L64 431H45Z", "wing", 0.46, 67);
      cut2("M46 391L70 367V386L53 409H46Z", "satin", 0.57, -54);
      cut2("M49 418L65 400V379", "etch", 0.29, 62, 1.8);
      press("M177 99L203 82H256L287 51H316V80L279 118H199Z", "satin", 0.57, 14);
      cut2("M201 107H273L302 78", "etch", 0.3, 14, 1.6);
      cut2("M56 161L148 69H190", "lip", 0.6, 45, 1.4);
    } else {
      press("M32 153V112L112 32H268L238 61H159L83 138V183L54 212V151Z", "plate", 0.47, 43);
      press("M33 231L89 175V146L143 92H207L183 117H156L114 159V206L70 250V320L33 358Z", "wing", 0.44, -53);
      cut2("M34 233L88 179V186L40 236V347L34 354Z", "satin", 0.51, -53);
      press("M33 371L72 331V282L89 265V325L72 349V404L55 424H33Z", "plate", 0.45, 70);
      cut2("M35 374L69 339V350L42 380V415H35Z", "wing", 0.54, -70);
      cut2("M43 402L62 383 M43 393L62 374 M43 384L62 365", "etch", 0.32, -45, 2.4);
      press("M153 80L190 44H254L266 32H316V67L274 107H180Z", "plate", 0.43, 0);
      cut2("M157 80L191 46H250L244 52H194L165 82Z", "wing", 0.5, -44);
      for (let i = 0; i < 5; i++) {
        const x = 212 + i * 11;
        cut2(`M${x} 87l9 -9`, "etch", 0.32, 45, 2.2);
      }
      cut2("M35 367L78 324V255L118 215", "etch", 0.23, -53, 2);
    }
    for (let i = 0; i < 2; i++) {
      const d = i * 11;
      const path = royal ? `M${66 + d} ${60 - d}L${122 + d} ${116 - d}V${151 - d}L${162 + d} ${191 - d}H${190 + d}L${212 + d} ${213 - d}` : `M${55 + d} 82V${120 - d}L${101 + d} ${166 - d}V${195 - d}L${144 + d} ${238 - d}H${177 + d}L${194 + d} ${255 - d}`;
      cut2(path, "pit", 0.17, 45, royal ? 6.8 : 8);
      cut2(path, "satin", 0.43, 45, royal ? 4.85 : 5.7);
      cut2(path, "trace", 0.7, 45, royal ? 2.65 : 3.1);
      const x = (royal ? 212 : 194) + d, y = (royal ? 213 : 255) - d;
      cut2(circle2(x, y, 4.8), "pit", 0.19);
      cut2(circle2(x, y, 3.25), "trace", 0.62);
      cut2(circle2(x, y, 1.35), "etch", 0.26);
    }
    const knurl = new Path2D();
    for (let i = 0; i < (royal ? 18 : 5); i++) {
      const x = (royal ? 144 : 147) + i * (royal ? 6 : 12);
      knurl.moveTo(x, royal ? 25 : 20);
      knurl.lineTo(x + (royal ? 2 : 4), royal ? 29 : 26);
    }
    cut2(knurl, "pit", 0.23, 45, royal ? 1.2 : 2.5);
    if (!royal) {
      press("M15 37L37 15H95L108 27L86 49H67L49 67V86L27 108L15 95Z", "satin", 0.69, 45);
      cut2("M19 39L39 19H91L85 25H43L25 43V83L19 90Z", "lip", 0.79, -45);
      cut2("M59 33H83 M33 59V83", "etch", 0.29, 0, 3.3);
      bolt(40, 40, 10.2);
    } else {
      press("M15 45L45 15H113L126 29L106 49L85 53L53 85L49 106L29 126L15 113Z", "satin", 0.71, 38);
      cut2("M18 108V46L46 18H111", "lip", 0.82, -45, 2.1);
      cut2("M34 96L46 80L81 45L98 33L108 33L90 47L49 89L39 107Z", "wing", 0.51, 65);
      cut2("M72 35L90 31 M35 72L31 90", "edge", 0.81, 45, 1.6);
      bolt(52, 52, 6.5);
      cut2("M62 42L75 29 M42 62L29 75", "pit", 0.23, -45, 2);
    }
  }
  transform = new DOMMatrix();
  mirror = 1;
  if (royal) {
    cut2("M144 832H198 M442 832H496", "etch", 0.27, 0, 1.6);
    cut2("M159 832H197 M443 832H481", "edge", 0.4, 0, 0.9);
  } else {
    const plaque = cutRect(157, 817, 326, 38, 8);
    press(plaque, "satin", 0.56, 0);
    cut2(cutRect(161, 820, 318, 32, 6), "lip", 0.65);
    cut2("M178 845H280 M360 845H462", "etch", 0.33, 0, 1.05);
    bolt(168, 836, 3.5);
    bolt(472, 836, 3.5);
  }
  const result = { cuts, title: royal ? "SSR // IMPERIAL RELIEF FOIL" : "SR // OPTICAL DISC EDITION" };
  dies.set(rank, result);
  return result;
}
function paint(ctx, path, width5, ink) {
  if (width5) {
    ctx.strokeStyle = ink;
    ctx.lineWidth = width5;
    ctx.stroke(path);
  } else {
    ctx.fillStyle = ink;
    ctx.fill(path);
  }
}
function drawEditionDie(ctx, rank, material = false, lighting = null) {
  const { cuts, title } = editionDie(rank);
  ctx.save();
  ctx.lineJoin = "round";
  for (const cut2 of cuts) {
    paint(ctx, cut2.path, cut2.width, material ? cut2.data : cut2.ink);
    if (lighting) lighting(cut2);
  }
  ctx.font = '600 12px Consolas, "Liberation Mono", monospace';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.letterSpacing = "1.0px";
  ctx.fillStyle = material ? "rgb(160,0,230)" : rank === 2 ? "#292929" : champagne.face;
  ctx.fillText(title, 320, 832);
  ctx.restore();
}
var W2, H2, dies, champagne, finishes2;
var init_editionBackDie = __esm({
  "../scene/editionBackDie.js"() {
    init_thumbnailCanvas();
    W2 = 640;
    H2 = 896;
    dies = /* @__PURE__ */ new Map();
    champagne = { valley: "#6d6354", face: "#ddd3c0", peak: "#fffdf7" };
    finishes2 = {
      // Roughness, titanium ink, champagne ink
      pit: [0.92, "#101010", "#100e18"],
      etch: [0.86, "#292929", "#332e40"],
      plate: [0.76, "#363636", "#161321"],
      wing: [0.64, "#484848", "#201b2c"],
      satin: [0.43, "#888888", "#241f33"],
      lip: [0.25, "#dddddd", champagne.face],
      edge: [0.18, "#eeeeee", champagne.peak],
      trace: [0.06, "#c3c3c3", champagne.face]
    };
  }
});

// ../scene/srBackFinish.js
function groovePath() {
  if (!tracks) {
    tracks = new Path2D();
    for (let r = hub; r <= rim; r += pitch) {
      tracks.moveTo(cx + r, cy);
      tracks.arc(cx, cy, r, 0, turn);
    }
  }
  return tracks;
}
function printSrRecord(c) {
  c.save();
  c.globalAlpha *= 0.79;
  const bed = c.createRadialGradient(cx, cy, hub, cx, cy, rim);
  bed.addColorStop(0, "#15181e");
  bed.addColorStop(0.86, "#21262e");
  bed.addColorStop(1, "#12151a");
  c.beginPath();
  c.arc(cx, cy, rim, 0, turn);
  c.fillStyle = bed;
  c.fill();
  c.strokeStyle = "#69707c";
  c.lineWidth = 1;
  c.stroke();
  c.strokeStyle = "#424853";
  c.lineWidth = 0.8;
  c.stroke(groovePath());
  c.restore();
  c.save();
  const glint = c.createLinearGradient(122, 465, 218, 607);
  glint.addColorStop(0, "#8c9bad00");
  glint.addColorStop(0.38, "#b3becb");
  glint.addColorStop(0.6, "#81909d");
  glint.addColorStop(1, "#8c9bad00");
  c.strokeStyle = glint;
  c.lineWidth = 2.8;
  c.beginPath();
  c.arc(cx, cy, rim, 0.65 * Math.PI, 0.96 * Math.PI);
  c.stroke();
  c.restore();
}
var cx, cy, hub, rim, pitch, turn, tracks, srBackOptics;
var init_srBackFinish = __esm({
  "../scene/srBackFinish.js"() {
    init_thumbnailCanvas();
    init_kiraFoil();
    cx = 320;
    cy = 434;
    hub = 44;
    rim = 199;
    pitch = 4.25;
    turn = 2 * Math.PI;
    srBackOptics = `
// q is in card widths, centered on the disc. The logo mask excludes the raised silver ink.
vec3 srBackFinish(vec3 ink, vec4 m, vec2 uv, float rake, float brush, float relief) {
  vec2 q=(uv-vec2(.5,${1 - cy / 896}))*vec2(1.,1.4);
  float r=length(q), px=r*640.;
  vec2 radial=q/max(r,.00001);
  float axis=.37+dot(uTilt,vec2(2.4,-1.65))+.17*uTime;
  float incidence=abs(dot(radial,vec2(cos(axis),sin(axis))));
  float fan=pow(incidence,10.), peak=pow(incidence,66.);
  float trackPhase=(px-${hub}.)*TAU/${pitch};
  float groove=.5+.5*cos(trackPhase)*(1.-smoothstep(1.,3.14,fwidth(trackPhase)));
  float disc=smoothstep(${hub - 1}.,${hub + 2}.,px)*(1.-smoothstep(${rim - 2}.,${rim}.,px))
             *(1.-smoothstep(.02,.22,m.r));
  vec3 white=vec3(.95,.965,.99);
  float polish=exp(-abs(rake+.075*sin(uTime*.56))*11.);
  vec3 color=ink*(1.-.24*m.r*(1.-polish));
  color+=white*(fan*(.006+.014*groove)+peak*(.012+.025*groove))*disc;
  color+=white*((.03+.42*polish)*m.r*(.72+.28*brush)+(.055+.20*polish)*relief);
  if(uIsFoil>.01) {
    float slash;
    float coat=kiraSweepMask(uv,slash);
    float spread=abs(dot(radial,vec2(-sin(axis),cos(axis))));
    float phase=spread*2.20+r*1.95+uTilt.x*.53;
    vec3 spectral=.5+.5*cos(TAU*(phase+vec3(.0,.68,.36)));
    vec3 prism=mix(vec3(.58,.60,.68),spectral,.76);
    // Dispersion turns with the shoulders of the silver reflection.
    float shoulders=fan*(1.-peak);
    color+=prism*coat*disc*(.30+.70*groove)*.74*shoulders;
  }
  return color;
}
`;
  }
});

// ../scene/subjectArt.js
function binColor(bin) {
  return bin ? "#" + bin.slice(1, 4).map((channel) => Math.round(channel / bin[4]).toString(16).padStart(2, "0")).join("") : "";
}
function removePortraitWhite(img) {
  if (portraits.has(img)) return portraits.get(img);
  const canvas = document.createElement("canvas");
  const scale = Math.min(1, 1024 / Math.max(img.width, img.height));
  const w = canvas.width = Math.max(1, Math.round(img.width * scale));
  const h = canvas.height = Math.max(1, Math.round(img.height * scale));
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, w, h);
  const pixels = ctx.getImageData(0, 0, w, h);
  const data = pixels.data;
  const queue = new Int32Array(w * h);
  let tail = 0, edges = 0, transparent = 0;
  function visit(p) {
    const offset = p * 4;
    if (data[offset + 3] !== 255 || Math.min(data[offset], data[offset + 1], data[offset + 2]) < 232) return;
    data[offset + 3] = 0;
    queue[tail++] = p;
  }
  function edge(p) {
    edges++;
    if (data[p * 4 + 3] < 255) transparent++;
    else visit(p);
  }
  for (let x = 0; x < w; x++) {
    edge(x);
    if (h > 1) edge((h - 1) * w + x);
  }
  for (let y = 1; y < h - 1; y++) {
    edge(y * w);
    if (w > 1) edge(y * w + w - 1);
  }
  if (transparent || tail * 2 < edges) {
    portraits.set(img, img);
    return img;
  }
  for (let head = 0; head < tail; head++) {
    const p = queue[head], x = p % w;
    if (x > 0) visit(p - 1);
    if (x + 1 < w) visit(p + 1);
    if (p >= w) visit(p - w);
    if (p + w < w * h) visit(p + w);
  }
  if (tail === queue.length) {
    portraits.set(img, img);
    return img;
  }
  ctx.putImageData(pixels, 0, 0);
  portraits.set(img, canvas);
  return canvas;
}
function subjectArt(img, temporaryPortrait = false) {
  if (!img?.width) return null;
  if (temporaryPortrait) img = removePortraitWhite(img);
  if (decoded.has(img)) return decoded.get(img);
  const scale = Math.min(1, 320 / Math.max(img.width, img.height));
  const bitmap = document.createElement("canvas");
  const w = bitmap.width = Math.max(1, Math.round(img.width * scale));
  const h = bitmap.height = Math.max(1, Math.round(img.height * scale));
  const c = bitmap.getContext("2d", { willReadFrequently: true });
  c.drawImage(img, 0, 0, w, h);
  const source = c.getImageData(0, 0, w, h);
  const data = source.data;
  let clear = 0;
  for (let i = 3; i < data.length; i += 4 * 13) if (data[i] < 48) clear++;
  const transparent = clear > w * h / 13 * 0.015;
  let left = w, right = -1, top = h, bottom = -1;
  const bins = /* @__PURE__ */ new Map();
  for (let y2 = 0; y2 < h; y2++) {
    for (let x2 = 0; x2 < w; x2++) {
      const i = (y2 * w + x2) * 4;
      if (data[i + 3] < 110) continue;
      left = Math.min(left, x2);
      right = Math.max(right, x2);
      top = Math.min(top, y2);
      bottom = Math.max(bottom, y2);
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const chroma = Math.max(r, g, b) - Math.min(r, g, b);
      if (chroma < 28 || Math.max(r, g, b) < 55) continue;
      const key = (r >> 5) * 64 + (g >> 5) * 8 + (b >> 5);
      const bin = bins.get(key) || [0, 0, 0, 0, 0];
      bin[0] += chroma * chroma;
      bin[1] += r;
      bin[2] += g;
      bin[3] += b;
      bin[4]++;
      bins.set(key, bin);
    }
  }
  const best = [...bins.values()].sort((a, b) => b[0] - a[0])[0];
  let discBin, discScore = 0;
  for (const bin of bins.values()) {
    const [weight, red, green, blue, count] = bin;
    const r = red / count, g = green / count, b = blue / count;
    const redLead = r - Math.max(g, b), chroma = r - Math.min(g, b);
    const skinTone = redLead > 0 && redLead < r * 0.58 && b >= g - chroma * 0.72 && b <= g + chroma * 0.4;
    const score = weight * (skinTone ? 0.27 : 1);
    if (score > discScore) {
      discScore = score;
      discBin = bin;
    }
  }
  let croppedTop = false;
  if (transparent && top === 0) {
    c.clearRect(0, 0, w, 1);
    c.drawImage(img, 0, 0, img.width, 1, 0, 0, w, 1);
    const edge = c.getImageData(0, 0, w, 1).data;
    let opaque = 0;
    for (let i = 3; i < edge.length; i += 4) if (edge[i] >= 110) opaque++;
    croppedTop = opaque >= Math.max(2, Math.ceil(w * 0.02));
  }
  const x = Math.floor(Math.max(0, left - 1) * img.width / w);
  const y = Math.floor(Math.max(0, top - 1) * img.height / h);
  const art = right < 0 ? null : {
    image: img,
    transparent,
    accent: binColor(best),
    discAccent: binColor(discBin),
    croppedTop,
    x,
    y,
    w: Math.ceil(Math.min(w, right + 2) * img.width / w) - x,
    h: Math.ceil(Math.min(h, bottom + 2) * img.height / h) - y
  };
  decoded.set(img, art);
  return art;
}
function drawCrop(c, art, sx, sy, sw, sh, x, y, w, h) {
  c.imageSmoothingQuality = "high";
  c.drawImage(art.image, sx, sy, sw, sh, x, y, w, h);
}
function drawStandardSubject(c, art, x, y, w, h, frameTop = y) {
  const img = art.image;
  const fill2 = Math.max(w / img.width, h / img.height);
  const sw = w / fill2, sh = h / fill2;
  const sourceY = Math.max(0, (img.height - sh) * 0.035);
  const sy = art.transparent ? Math.min(sourceY, art.y) : sourceY;
  let top = y;
  if (art.transparent) {
    const raised = y + (sy - sourceY) * fill2 - portraitRise;
    top = art.croppedTop ? frameTop : Math.max(frameTop, raised);
  }
  const visibleRows = Math.min(img.height - sy, (y + h - top) / fill2);
  drawCrop(c, art, Math.max(0, (img.width - sw) / 2), sy, sw, visibleRows, x, top, w, visibleRows * fill2);
}
function drawBreakoutSubject(c, art, x, y, w, h) {
  const scale = Math.min(Math.max(w / art.w, h / art.h), w * 1.17 / art.w);
  const dw = art.w * scale;
  drawCrop(c, art, art.x, art.y, art.w, art.h, x + (w - dw) / 2, y, dw, art.h * scale);
}
function drawSubject(c, art, x, y, w, h, frameTop) {
  if (!art) return;
  const cropH = art.transparent ? Math.min(art.h, art.w * 1.86) : art.h;
  const fit = Math.min(w / art.w, h / cropH);
  const dw = art.w * fit, dh = cropH * fit;
  const top = y + Math.min(h * 0.11, (h - dh) / 2);
  const keepInsideFrame = frameTop !== void 0 && art.transparent;
  const portraitTop = keepInsideFrame ? art.croppedTop ? frameTop : Math.max(frameTop, top - portraitRise) : top;
  const rows2 = keepInsideFrame ? art.h : cropH;
  drawCrop(c, art, art.x, art.y, art.w, rows2, x + (w - dw) / 2, portraitTop, dw, rows2 * fit);
}
var decoded, portraits, portraitRise;
var init_subjectArt = __esm({
  "../scene/subjectArt.js"() {
    init_thumbnailCanvas();
    decoded = /* @__PURE__ */ new WeakMap();
    portraits = /* @__PURE__ */ new WeakMap();
    portraitRise = 5;
  }
});

// ../scene/standardPrint.js
function stroke(ctx, path, ink, width5) {
  ctx.strokeStyle = ink;
  ctx.lineWidth = width5;
  ctx.stroke(new Path2D(path));
}
function linear(c, x0, y0, x1, y1, stops) {
  const ink = c.createLinearGradient(x0, y0, x1, y1);
  for (const [at, color] of stops) ink.addColorStop(at, color);
  return ink;
}
function fill(c, path, ink, rule = "nonzero") {
  c.fillStyle = ink;
  c.fill(path, rule);
}
function brush(c, light, dark, pitch3 = 2.4) {
  if (!brushPaths.has(pitch3)) {
    const paths2 = [new Path2D(), new Path2D()];
    let seed = 71243;
    for (let y = 0; y < 955; y += pitch3) {
      seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
      paths2[seed >>> 8 & 1].rect((seed >>> 18) % 930 - 270, y, 65 + (seed >>> 6) % 520, 0.78);
    }
    brushPaths.set(pitch3, paths2);
  }
  const [darkLines, lightLines] = brushPaths.get(pitch3);
  c.save();
  c.transform(1, -0.09, 0, 1, 0, 0);
  fill(c, darkLines, dark);
  fill(c, lightLines, light);
  c.restore();
}
function drawBrushedMetalFill(c, path, base, lineAlpha, rule = "nonzero") {
  c.save();
  c.clip(path, rule);
  c.fillStyle = base;
  c.fillRect(0, 0, 640, 896);
  c.globalAlpha = lineAlpha;
  brush(c, "#e2f0ff", "#182230");
  c.restore();
}
function drawRivet(c, x, y, r, ink) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.strokeStyle = ink;
  c.lineWidth = 1.05;
  c.stroke();
}
function paperFibres(ctx) {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 96;
  const c = tile.getContext("2d");
  const pixels = c.createImageData(96, 96);
  let seed = 314159;
  for (let y = 0; y < 96; y++) for (let x = 0; x < 96; x++) {
    seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
    const i = (y * 96 + x) * 4;
    const light = seed >>> 31 ? 255 : 0;
    pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = light;
    pixels.data[i + 3] = 2 + (seed >>> 26) * 0.19 + ((x + y) % 8 < 2 ? 3 : 0);
  }
  c.putImageData(pixels, 0, 0);
  return ctx.createPattern(tile, "repeat");
}
function archiveHalftone(c, intercept, spread2, height5, ink) {
  c.fillStyle = ink;
  c.beginPath();
  for (let y = 0; y < height5; y += 7) {
    for (let x = y % 14 ? 3.5 : 0; x <= 640; x += 7) {
      const coverage = 1 - Math.abs(y + 0.71 * x - intercept) / spread2;
      if (coverage <= 0.04) continue;
      const radius = 2.1 * Math.sqrt(coverage);
      c.moveTo(x + radius, y);
      c.arc(x, y, radius, 0, Math.PI * 2);
    }
  }
  c.fill();
}
function archiveGround(c, card, fibres) {
  c.fillStyle = "#2f333d";
  c.fill(new Path2D("M0 380L190 245H230L0 408Z M640 106L548 170H495L640 69Z"));
  archiveHalftone(c, 518, 95, 720, "#626872");
  stroke(c, "M32 134V463L51 482 M607 128V189 M607 405V485L587 505 M40 477L120 420 M533 177L601 129", "#636a76", 1);
  c.beginPath();
  for (let i = 0; i < 34; i++) {
    const y = 151 + i * 9;
    c.moveTo(32, y);
    c.lineTo(32 + (i % 5 === 0 ? 12 : 4), y);
  }
  c.stroke();
  c.save();
  c.translate(607, 204);
  c.rotate(Math.PI / 2);
  c.font = "600 13px Consolas, monospace";
  c.textAlign = "left";
  c.fillStyle = "#a2a8b1";
  c.fillText("ARCHIVE // UNIT-" + (card.seriesNumber ?? seriesNumber(card.seriesId)), 0, 0);
  c.restore();
  for (const [x, y] of [[32, 120], [603, 505], [100, 500]]) {
    stroke(c, `M${x - 7} ${y}h14 M${x} ${y - 7}v14`, "#9298a3", 1);
  }
  c.globalAlpha = 0.58;
  c.fillStyle = fibres;
  c.fillRect(0, 0, 640, 896);
}
function archiveTrim(c) {
  c.save();
  c.strokeStyle = "#424751";
  c.lineWidth = 1;
  c.strokeRect(3.5, 3.5, 633, 889);
  c.strokeRect(6.5, 6.5, 627, 883);
  c.restore();
}
function standardGround(c, card, rank, fibres) {
  if (rank === 1) {
    c.fillStyle = "#0c1016";
    c.fillRect(0, 0, 640, 896);
    c.save();
    clipTitaniumWindow(c);
    c.fillStyle = linear(c, 45, 24, 565, 595, [[0, "#1c2531"], [1, "#10151d"]]);
    c.fillRect(0, 0, 640, 896);
    c.fillStyle = linear(c, 155, 145, 380, 570, [[0, "#738eab00"], [0.42, "#738eab2b"], [0.53, "#9ebbd834"], [1, "#738eab00"]]);
    c.fillRect(0, 0, 640, 896);
    brush(c, "#bad1eb11", "#05091037", 3.6);
    c.save();
    c.translate(247, 284);
    c.scale(2.06, 2.06);
    c.lineJoin = "bevel";
    const mark2 = classMarks[card.classId] || classMarks.ex;
    stroke(c, mark2, "#060a11a6", 8);
    c.translate(-1, -1);
    stroke(c, mark2, "#a4bfd73d", 6);
    c.restore();
    stroke(c, "M35 116V93H57 M583 128H605V151 M35 692V714H57 M583 714H604V692", "#8ca7bf9c", 1.2);
    c.restore();
    return;
  }
  const gradient2 = c.createLinearGradient(42, 0, 555, 612);
  gradient2.addColorStop(0, "#23262d");
  gradient2.addColorStop(1, "#16181e");
  c.fillStyle = gradient2;
  c.fillRect(0, 0, 640, 896);
  c.save();
  archiveGround(c, card, fibres);
  c.restore();
}
function standardPanel(c, rank) {
  c.save();
  c.globalAlpha = 0.92;
  fill(c, panelPath, rank === 0 ? "#090a0e" : linear(c, 270, 702, 300, 881, [[0, "#1c2734"], [1, "#0a0f18"]]));
  c.restore();
  stroke(c, panelEdge, "#05080eb8", 8);
  if (rank === 0) {
    fill(c, new Path2D("M546 8H632V81H523Z"), "#090c12");
    fill(c, new Path2D("M9 9H190L176 48H9Z M550 9H631V56H535Z"), "#f5f6f7");
    stroke(c, "M10 48H70", "#ccff15", 2.3);
    stroke(c, panelEdge, "#d6dbe3", 3);
    c.save();
    c.setLineDash([2, 4]);
    stroke(c, "M248 713H518L535 703H627", "#d3e0f079", 1);
    c.restore();
    return;
  }
  c.save();
  c.clip(panelPath);
  c.beginPath();
  for (let x = 6; x < 775; x += 5) {
    c.moveTo(x, 690);
    c.lineTo(x - 121, 889);
  }
  c.lineWidth = 0.72;
  c.strokeStyle = "#b6d7ff14";
  c.stroke();
  c.restore();
}
function clipTitaniumWindow(c) {
  c.clip(R_WINDOW_PATH);
}
function shadeTitaniumWindow(c) {
  c.save();
  clipTitaniumWindow(c);
  c.lineJoin = "bevel";
  c.strokeStyle = "#05080dc0";
  c.lineWidth = 4;
  c.stroke(R_WINDOW_PATH);
  c.strokeStyle = "#05080d58";
  c.lineWidth = 12;
  c.stroke(R_WINDOW_PATH);
  c.restore();
}
function titaniumBodies(c, legacyPainting, ink) {
  const metal = ink || linear(c, 20, 0, 606, 865, titanium);
  const chassis = [
    [R_BRIDGE_PATH, metal],
    [R_TOP_PLATE_PATH, ink || linear(c, 17, 17, 198, 39, serialPlate)],
    [R_BADGE_PLATE_PATH, ink || linear(c, 527, 17, 618, 39, polishedPlate)],
    [R_OUTER_FRAME_PATH, metal, "evenodd"]
  ];
  for (const [path, base, rule] of chassis) {
    if (ink) fill(c, path, base, rule);
    else drawBrushedMetalFill(c, path, base, 0.16, rule);
  }
  if (legacyPainting) {
    c.save();
    clipTitaniumWindow(c);
    if (ink) fill(c, R_PAINTING_CLIPS, ink);
    else drawBrushedMetalFill(c, R_PAINTING_CLIPS, metal, 0.16);
    c.restore();
  }
}
function drawTitaniumArmor(c, legacyPainting) {
  c.save();
  fill(c, R_BEVEL_LIP_PATH, linear(c, 12, 0, 628, 375, [[0, "#435063"], [0.11, "#111923"], [0.48, "#566579"], [1, "#1b2431"]]));
  fill(c, R_BADGE_HOUSING_PATH, linear(c, 480, 14, 606, 112, [[0, "#394453"], [0.42, "#101821"], [1, "#0b111a"]]));
  titaniumBodies(c, legacyPainting);
  stroke(c, "M44 12H608L628 32V852L596 884H44L12 852V44Z", "#101720", 1.6);
  stroke(c, "M3.5 23V873L23 892.5H617L636.5 873V23L617 3.5H23Z", "#dbebfc66", 1);
  stroke(c, "M18 56H78 M528 64H622", TITANIUM_ACCENT, 2);
  for (const [x, y] of R_RIVETS) {
    drawRivet(c, x, y, 3.8, "#3b4858");
    fill(c, new Path2D(`M${x - 2.3} ${y - 1.3}l2.3 -1.4 2.3 1.4v2.6l-2.3 1.4-2.3-1.4Z`), "#161e2a");
  }
  stroke(c, "M279 889H361 M302 887V891 M311 887V891 M320 886V892 M329 887V891 M338 887V891", "#364456", 1.25);
  c.restore();
}
function silverStamp(c, ink) {
  c.save();
  c.lineJoin = "bevel";
  stroke(c, R_BEVEL_RIM_PATH, ink, 1.5);
  stroke(c, "M40 17H198L184 56 M527 64L542 17H612 M40 725H103L92 779H29Z", ink, 1.5);
  stroke(c, "M20 718H38 M92 714L108 704 M385 704H515L533 694H620", ink, 1.35);
  stroke(c, `M98 ${STANDARD_SKILL_RULE_Y}H609 M289 891H351`, ink, 1);
  for (const [x, y] of R_RIVETS) drawRivet(c, x, y, 3.2, ink);
  c.restore();
}
function standardPortrait(c, subject, rank = 0) {
  if (rank === 1) {
    c.save();
    clipTitaniumWindow(c);
    if (subject.transparent) drawStandardSubject(c, subject, 18, 22, 604, 856, 20);
    else {
      c.clip(R_PAINTING_PATH);
      drawStandardSubject(c, subject, 50, 73, 540, 603);
    }
    c.restore();
    return;
  }
  if (subject.transparent) drawStandardSubject(c, subject, 0, 19, 640, 872, 10);
  else drawStandardSubject(c, subject, 58, 73, 524, 603);
}
function insetTitaniumPainting(c) {
  c.save();
  clipTitaniumWindow(c);
  c.lineJoin = "bevel";
  c.strokeStyle = "#0a0f17";
  c.lineWidth = 6;
  c.stroke(R_PAINTING_PATH);
  c.strokeStyle = "#7f90a4";
  c.lineWidth = 1.2;
  c.stroke(R_PAINTING_PATH);
  c.restore();
}
function paintArchiveFoilArea(canvas, subject, pending) {
  const c = canvas.getContext("2d");
  c.save();
  c.scale(canvas.width / 640, canvas.height / 896);
  c.clearRect(0, 0, 640, 896);
  c.fillStyle = "#fff";
  if (!pending) {
    c.fill(N_FOIL_PATH);
    c.globalCompositeOperation = "destination-out";
    if (subject) standardPortrait(c, subject);
    else c.fillRect(166, 230, 304, 177);
    c.globalCompositeOperation = "source-over";
  }
  c.strokeStyle = "#fff";
  c.lineWidth = 7;
  c.strokeRect(3.5, 3.5, 633, 889);
  c.restore();
}
function paintVarnish(c, subject, pending) {
  if (!subject || pending) return;
  standardPortrait(c, subject, 1);
  c.globalCompositeOperation = "source-in";
  c.fillStyle = "#000";
  c.fillRect(0, 0, 640, 896);
  c.globalCompositeOperation = "source-over";
}
function paintSpotPlate(canvas, subject, pending, varnishOnly = false) {
  const c = canvas.getContext("2d");
  c.save();
  c.scale(canvas.width / 640, canvas.height / 896);
  c.clearRect(0, 0, 640, 896);
  const legacyPainting = Boolean(subject && !subject.transparent);
  paintVarnish(c, subject, pending);
  if (varnishOnly) c.globalCompositeOperation = "destination-out";
  fill(c, R_MATTE_PATH, "#0000ff", "evenodd");
  titaniumBodies(c, legacyPainting, "#ff0000");
  silverStamp(c, "#00ff00");
  c.restore();
}
function reflectStandardFront(varnish, scratch, shift, legacyPainting) {
  const center = 580 + shift;
  const coat = scratch.getContext("2d");
  coat.save();
  coat.setTransform(scratch.width / 640, 0, 0, scratch.height / 896, 0, 0);
  coat.clearRect(0, 0, 640, 896);
  coat.drawImage(varnish, 0, 0, 640, 896);
  coat.globalCompositeOperation = "source-in";
  const strip = linear(coat, center - 92, 315, center + 90, 223, [
    [0, "#eaf5ff00"],
    [0.35, "#eaf5ff0a"],
    [0.5, "#eff8ff3b"],
    [0.57, "#eaf5ff18"],
    [1, "#eaf5ff00"]
  ]);
  coat.fillStyle = strip;
  coat.fillRect(0, 0, 640, 896);
  coat.globalCompositeOperation = "source-over";
  const panelSheen = linear(coat, center - 400, 640, center + 100, 480, [[0, "#b8d7ff00"], [0.53, "#b8d7ff08"], [1, "#b8d7ff00"]]);
  fill(coat, R_MATTE_PATH, panelSheen, "evenodd");
  const satin = linear(coat, center - 385, 310, center + 82, 170, [
    [0, "#dcf0ff00"],
    [0.3, "#dcf0ff13"],
    [0.52, "#eff8ff3d"],
    [0.63, "#d6edff2a"],
    [1, "#dcf0ff00"]
  ]);
  titaniumBodies(coat, legacyPainting, satin);
  const silver = linear(coat, center - 380, 310, center + 20, 108, [
    [0, "#65748719"],
    [0.31, "#99a8bb44"],
    [0.48, "#f4f8ffe6"],
    [0.54, "#ccd6e175"],
    [0.78, "#58647633"],
    [1, "#95a3b719"]
  ]);
  silverStamp(coat, silver);
  coat.restore();
}
function drawTitaniumKiraFoil(c, subject, pending, tilt = 0, lift = 0, time = 0) {
  const legacyPainting = Boolean(subject && !subject.transparent);
  const shift = Math.round(tilt * 320 - lift * 190);
  const viewGate = 0.2 + 0.8 * Math.min(1, Math.hypot(tilt, lift) / 0.32);
  if (!pending) {
    titaniumWindowScratch ??= document.createElement("canvas");
    if (titaniumWindowScratch.width !== 640 || titaniumWindowScratch.height !== 896) {
      titaniumWindowScratch.width = 640;
      titaniumWindowScratch.height = 896;
    }
    const wc = titaniumWindowScratch.getContext("2d");
    wc.setTransform(1, 0, 0, 1, 0, 0);
    wc.clearRect(0, 0, 640, 896);
    wc.save();
    wc.clip(R_FOIL_PATH);
    wc.globalAlpha = viewGate;
    const wash = linear(wc, 60 + shift, 20, 580 + shift, 590, [
      [0, "#44ebff00"],
      [0.22, "#66dcff12"],
      [0.43, "#9b6bff25"],
      [0.58, "#ff6ec72b"],
      [0.74, "#ffe79b18"],
      [1, "#44ebff00"]
    ]);
    wc.fillStyle = wash;
    wc.fillRect(0, 0, 640, 720);
    wc.restore();
    if (subject) {
      wc.save();
      wc.globalCompositeOperation = "destination-out";
      wc.globalAlpha = 0.65;
      standardPortrait(wc, subject, 1);
      wc.globalAlpha = 1;
      const faceQuiet = wc.createRadialGradient(320, 225, 25, 320, 225, 125);
      faceQuiet.addColorStop(0, "#000000d9");
      faceQuiet.addColorStop(1, "#00000000");
      wc.fillStyle = faceQuiet;
      wc.fillRect(160, 60, 320, 330);
      wc.restore();
    }
    c.save();
    c.globalCompositeOperation = "screen";
    c.drawImage(titaniumWindowScratch, 0, 0, 640, 896);
    c.restore();
  }
  c.save();
  c.globalCompositeOperation = "screen";
  c.globalAlpha = viewGate;
  const anodized = linear(c, 30 + shift, 20, 610 + shift, 870, [
    [0, "#4be9ff00"],
    [0.24, "#63cfff22"],
    [0.44, "#9e75ff46"],
    [0.59, "#ff81ca4a"],
    [0.74, "#ffe6a02c"],
    [1, "#58f2ff00"]
  ]);
  titaniumBodies(c, legacyPainting, anodized);
  const rimPrism = linear(c, 40 + shift * 0.7, 860, 600 + shift * 0.7, 40, [
    [0, "#62f5ff44"],
    [0.33, "#ff77cf44"],
    [0.66, "#ffe97d44"],
    [1, "#9d74ff44"]
  ]);
  silverStamp(c, rimPrism);
  c.restore();
}
var TITANIUM_ACCENT, STANDARD_PREFIX_Y, STANDARD_SKILL_RULE_Y, panelEdge, panelPath, exposedEdge, N_FOIL_PATH, R_FOIL_PATH, R_WINDOW_PATH, R_MATTE_PATH, R_OUTER_FRAME_PATH, R_BEVEL_LIP_PATH, R_BEVEL_RIM_PATH, R_BRIDGE_PATH, R_TOP_PLATE_PATH, R_BADGE_HOUSING_PATH, R_BADGE_PLATE_PATH, R_PAINTING_PATH, R_PAINTING_CLIPS, R_RIVETS, titanium, polishedPlate, serialPlate, classMarks, brushPaths, titaniumWindowScratch;
var init_standardPrint = __esm({
  "../scene/standardPrint.js"() {
    init_thumbnailCanvas();
    init_seriesRegistry();
    init_subjectArt();
    TITANIUM_ACCENT = "#8ed2ff";
    STANDARD_PREFIX_Y = 701;
    STANDARD_SKILL_RULE_Y = 817;
    panelEdge = "M9 720H87L109 706H516L534 696H631";
    panelPath = new Path2D(panelEdge + "V887H9Z");
    exposedEdge = `V720H30V703H106L114 ${STANDARD_PREFIX_Y - 17}H385V706H516L534 696`;
    N_FOIL_PATH = new Path2D("M9 48" + exposedEdge + "H631V81H523L546 9H190L176 48Z");
    R_FOIL_PATH = new Path2D("M18 56" + exposedEdge + "H622V89H515L538 18H198L184 56Z");
    R_WINDOW_PATH = new Path2D("M18 18H622V878H18Z");
    R_MATTE_PATH = new Path2D("M0 0H640V896H0Z");
    R_MATTE_PATH.addPath(R_FOIL_PATH);
    R_OUTER_FRAME_PATH = new Path2D("M2 2H638V894H2Z M44 12H608L628 32V852L596 884H44L12 852V44Z");
    R_BEVEL_LIP_PATH = new Path2D("M12 12H628V884H12Z M18 18V878H622V18Z");
    R_BEVEL_RIM_PATH = "M18 57V718 M199 18H537 M622 90V694 M44 12L12 44 M12 852L44 884 M596 884L628 852";
    R_BRIDGE_PATH = new Path2D("M18 718H86L108 704H515L533 694H622V698H535L517 708H110L88 722H18Z");
    R_TOP_PLATE_PATH = new Path2D("M17 17H198L184 56H17Z");
    R_BADGE_HOUSING_PATH = new Path2D("M538 16H624V89H515Z");
    R_BADGE_PLATE_PATH = new Path2D("M542 17H623V64H527Z");
    R_PAINTING_PATH = new Path2D("M60 73H580L590 83V666L580 676H60L50 666V83Z");
    R_PAINTING_CLIPS = new Path2D("M46 89V79L56 69H84L80 76H60L53 83V89Z M556 69H584L594 79V89H587V83L580 76H560Z M46 660H53V666L60 673H80L84 680H56L46 670Z M587 660H594V670L584 680H556L560 673H580L587 666Z");
    R_RIVETS = [[18, 23], [627, 13], [18, 875], [622, 875]];
    titanium = [[0, "#596679"], [0.29, "#8e9eaf"], [0.49, "#c8d4e0"], [0.56, "#9aa8ba"], [0.74, "#728194"], [1, "#536073"]];
    polishedPlate = [[0, "#596679"], [0.25, "#b6c5d4"], [0.45, "#edf4fb"], [0.51, "#c2cfdd"], [0.76, "#8e9eaf"], [1, "#c8d4e0"]];
    serialPlate = [[0, "#a8b6c8"], [0.28, "#dde5ef"], [0.56, "#bac6d6"], [0.73, "#d5e0ec"], [1, "#95a5b9"]];
    classMarks = {
      saber: "M-112 85L71 -100L112 -118L96 -74L-85 110ZM-90 50L-49 91",
      caster: "M0 -120L69 -24L0 33L-69 -24ZM0 33V116M-97 11L-72 60L-27 78M97 11L72 60L27 78",
      shielder: "M0 -116L102 -76L84 27L48 83L0 119L-48 83L-84 27L-102 -76ZM0 -84V81",
      ranger: "M-104 -76Q72 -85 89 101L8 5ZM-75 89L90 -77M42 -73L96 -84L85 -32",
      ex: "M0 -118L112 -13L0 119L-112 -13ZM-112 -13H112M0 -118L-38 -13L0 119L38 -13Z"
    };
    brushPaths = /* @__PURE__ */ new Map();
  }
});

// ../scene/archiveFoil.js
function drawArchiveFoil(c, tilt, lift, back = false) {
  c.save();
  const cx2 = 320 + (tilt * 0.93 - lift * 0.46) * 640 / 0.81;
  const stops = [[0, "#ff66c44c"], [0.2, "#ffe45e50"], [0.42, "#5effcb50"], [0.64, "#48d9ff50"], [0.84, "#ad75ff50"], [1, "#ff66c44c"]];
  const wash = c.createLinearGradient(cx2 - 260, 720, cx2 + 260, 180);
  for (const [p, ink] of stops) wash.addColorStop(p, ink.slice(0, 7) + (back ? "0e" : "16"));
  c.fillStyle = wash;
  c.fillRect(0, 0, 640, 896);
  const g = c.createLinearGradient(cx2 - 210, 610, cx2 + 210, 270);
  for (const [p, ink] of stops) g.addColorStop(p, ink);
  c.globalAlpha *= back ? 0.45 : 0.82;
  c.strokeStyle = g;
  c.lineWidth = 1.5;
  c.beginPath();
  for (let x = -900; x < 1550; x += pitch2) {
    c.moveTo(x, 0);
    c.lineTo(x + 896, 896);
  }
  c.stroke();
  const g2 = c.createLinearGradient(cx2 + 210, 610, cx2 - 210, 270);
  for (const [p, ink] of stops) g2.addColorStop(p, ink);
  c.strokeStyle = g2;
  c.beginPath();
  for (let x = -900; x < 1550; x += pitch2) {
    c.moveTo(x, 0);
    c.lineTo(x - 896, 896);
  }
  c.stroke();
  const palette = ["#ff77d6", "#ffe768", "#5ff5ff", "#c28fff"];
  for (let i = 0; i < 55; i++) {
    const x = (i * 281 + 37) % 640, y = (i * 157 + i * i * 3 + 19) % 896;
    const phase = (x / 640 - 0.5) * 0.81 + (0.5 - y / 896) * 0.62 - tilt * 0.93 + lift * 0.46;
    const band = Math.exp(-phase * phase / 0.09);
    if (band < 0.08) continue;
    c.save();
    c.globalAlpha *= 0.18 + 0.34 * band;
    c.fillStyle = palette[i % palette.length];
    const r = 1.5 + i % 5 * 0.48;
    c.beginPath();
    c.moveTo(x, y - r * 1.6);
    c.lineTo(x + r * 0.3, y - r * 0.3);
    c.lineTo(x + r, y);
    c.lineTo(x + r * 0.3, y + r * 0.3);
    c.lineTo(x, y + r * 1.6);
    c.lineTo(x - r * 0.3, y + r * 0.3);
    c.lineTo(x - r, y);
    c.lineTo(x - r * 0.3, y - r * 0.3);
    c.closePath();
    c.fill();
    c.restore();
  }
  c.restore();
}
var pitch2, columns, archiveFoilOptics;
var init_archiveFoil = __esm({
  "../scene/archiveFoil.js"() {
    init_thumbnailCanvas();
    pitch2 = 25;
    columns = (640 / pitch2).toFixed(1);
    archiveFoilOptics = `
vec3 archiveFoil(vec3 ink, vec2 uv, vec2 tilt, float coverage, float strength) {
  vec2 paper = uv * vec2(1.,1.4);
  vec2 grid = vec2(paper.x + paper.y, paper.x - paper.y) * ${columns};
  vec2 aa = max(fwidth(grid)*.5, vec2(.012));
  vec2 dist = abs(fract(grid + .5) - .5);
  vec2 lines = 1. - smoothstep(vec2(.040)-aa, vec2(.040)+aa, dist);
  lines = mix(lines, vec2(.08), smoothstep(vec2(.26),vec2(.52),aa));
  float thread = max(lines.x,lines.y);
  float phase = dot(uv-.5,vec2(.81,.62)) - dot(tilt,vec2(.93,-.46)) + .14*sin(uTime*.48);
  float beam = exp(-phase*phase/.085);
  float specPhase = uv.x*.88 - uv.y*.56 + dot(tilt,vec2(1.08,-.64)) + .11*uTime;
  vec3 prism = kiraPrism(specPhase + .18*(lines.x - lines.y));
  vec3 veil = kiraPrism(specPhase + .37);
  vec3 fleck = kiraDust(uv,vec2(22.,30.),tilt,uTime*.45,.88,0.);
  vec3 tintFleck = fleck * (.65 + .65*kiraPrism(uv.x*1.7 + uv.y*1.1 + uTime*.2));
  float white = smoothstep(.62,.94,dot(ink,vec3(.213,.715,.072)));
  float coat = coverage*strength;
  vec3 borderTint = mix(vec3(.78,.84,.94),prism,.45);
  ink = mix(ink,borderTint,white*thread*(.22+.26*beam)*coat);
  return kiraScreen(ink,coat*(prism*thread*(.09+.21*beam) + veil*(.032+.055*beam) + tintFleck*(.14+.32*beam)));
}
`;
  }
});

// ../scene/backPrint.js
function polygon(ctx, points, fill2, stroke3, width5 = 1) {
  ctx.beginPath();
  ctx.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
  ctx.closePath();
  if (fill2) {
    ctx.fillStyle = fill2;
    ctx.fill();
  }
  if (stroke3) {
    ctx.strokeStyle = stroke3;
    ctx.lineWidth = width5;
    ctx.stroke();
  }
}
function line(ctx, points, color, width5 = 1) {
  if (!color) return;
  ctx.beginPath();
  ctx.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) ctx.lineTo(points[i], points[i + 1]);
  ctx.lineWidth = width5;
  ctx.strokeStyle = color;
  ctx.stroke();
}
function register(ctx, ink) {
  ctx.save();
  for (const [x, y] of [[44, 45], [596, 45], [44, 851], [596, 851]]) {
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x, y, 7, 0, 2 * Math.PI);
    ctx.stroke();
    line(ctx, [x - 13, y, x + 13, y], ink);
    line(ctx, [x, y - 13, x, y + 13], ink);
  }
  ctx.restore();
}
function circuitRun(d) {
  return [58 + d, 308, 58 + d, 202 + d, 135 + d, 125 + d, 301 + d, 125 + d, 329 + d, 97 + d];
}
function turnEmblem(ctx, rank) {
  ctx.translate(320, 434);
  ctx.scale(emblemScale[rank], emblemScale[rank]);
  ctx.translate(-320, -434);
}
function drawDie(ctx, rank, inks) {
  if (rank === 2) return;
  const [shadow, body, bevel, edge] = inks;
  if (rank === 3) {
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.translate(320, 0);
      ctx.scale(side, 1);
      polygon(ctx, [10, 178, 174, 231, 238, 303, 204, 408, 181, 355, 207, 308, 152, 255, 10, 208], body, bevel, 2);
      polygon(ctx, [15, 180, 175, 232, 235, 302, 218, 305, 164, 249, 15, 198], bevel);
      polygon(ctx, [175, 240, 222, 294, 203, 295, 164, 250], edge);
      polygon(ctx, [220, 438, 195, 560, 135, 618, 8, 707, 36, 649, 149, 557, 181, 494], body, bevel, 2);
      polygon(ctx, [195, 554, 188, 573, 12, 707, 73, 638], bevel);
      line(ctx, [228, 434, 206, 560, 135, 631, 13, 716], edge, 2.5);
      for (let i = 0; i < 4; i++) {
        const x = 125 + 10 * i, y = 270 + i * 4;
        line(ctx, [x, y, x + 7, y + 11], edge, 2);
      }
      ctx.restore();
    }
    return;
  }
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.translate(320, 0);
    ctx.scale(side, 1);
    polygon(ctx, [0, 95, 107, 263, 62, 333, 0, 257], side > 0 ? bevel : body, bevel, 2);
    polygon(ctx, [0, 95, 63, 333, 0, 257], side > 0 ? body : shadow);
    polygon(ctx, [117, 258, 228, 417, 146, 502, 97, 414, 65, 338], side > 0 ? shadow : body, bevel, 2);
    polygon(ctx, [117, 258, 227, 417, 188, 430, 158, 361], bevel);
    polygon(ctx, [193, 445, 232, 425, 104, 633, 67, 599], body, bevel, 2);
    polygon(ctx, [98, 639, 0, 785, 0, 598, 56, 560], side > 0 ? body : bevel, bevel, 2);
    polygon(ctx, [65, 607, 0, 785, 6, 660], side > 0 ? shadow : body);
    polygon(ctx, [188, 268, 273, 379, 247, 396, 218, 329], body, bevel, 2);
    polygon(ctx, [231, 525, 253, 495, 210, 595, 175, 627], body, bevel, 1.5);
    line(ctx, [0, 95, 106, 263, 164, 340], edge, 3);
    line(ctx, [228, 431, 103, 636, 0, 785], edge, 2);
    for (let i = 1; i < 8; i++) {
      const y = 10 * i;
      line(ctx, [1, 111 + y * 1.5, y * 0.65, 212 + y], bevel, 1.1);
    }
    ctx.restore();
  }
}
function crystalFloor(ctx, tiltX = 0, tiltY = 0) {
  const well = ctx.createRadialGradient(320 - tiltX * 48, 434 - tiltY * 48, 12, 320, 434, 300);
  well.addColorStop(0, "#b2bdd4");
  well.addColorStop(1, "#cbd4e4");
  aperture(ctx, 4, well);
  ctx.save();
  ctx.clip();
  for (const [width5, ink] of [[21, "#4351720b"], [12, "#43517213"], [5, "#43517220"]]) {
    ctx.strokeStyle = ink;
    ctx.lineWidth = width5;
    ctx.stroke();
  }
  ctx.restore();
}
function archiveBackDie(ctx, maskInk, tiltX = 0, tiltY = 0) {
  polygon(ctx, outline, null, maskInk || "#606875", 2.4);
  ctx.save();
  ctx.translate(320, 448);
  ctx.scale(0.974, 0.981);
  ctx.translate(-320, -448);
  polygon(ctx, outline, null, maskInk || "#424955", 1.4);
  ctx.restore();
  register(ctx, maskInk || "#8a929d");
  ctx.save();
  turnEmblem(ctx, 0);
  for (const [i, blade] of emblem.entries()) {
    if (!maskInk) {
      ctx.save();
      ctx.translate(-1.1 + tiltX * 1.6, -1.8 - tiltY * 1.6);
      polygon(ctx, blade, "#0d1015", "#14171c", 2);
      ctx.restore();
    }
    polygon(ctx, blade, maskInk || ["#838d9c", "#78828f", "#8a93a2"][i]);
  }
  ctx.restore();
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = "600 17px Consolas, monospace";
  ctx.fillStyle = maskInk || "#a1a8b3";
  ctx.fillText("N // STANDARD ARCHIVE", 320, 788);
  for (let i = 0; i < 29; i++) {
    ctx.fillRect(265 + i * 3.8, 801, i % 3 === 0 ? 2.2 : 1.1, i % 5 === 0 ? 12 : 8);
  }
}
function standardBackDie(ctx, rank, ink) {
  if (!rank) return archiveBackDie(ctx, ink);
  polygon(ctx, outline, null, ink, rank ? 2.5 : 2);
  register(ctx, ink);
  ctx.save();
  turnEmblem(ctx, rank);
  for (const blade of emblem) polygon(ctx, blade, ink);
  ctx.restore();
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = "600 15px Consolas, monospace";
  ctx.fillStyle = ink;
  ctx.fillText("R // TITANIUM EDITION", 320, 806);
}
function standardBackPaper(ctx, rank) {
  if (!rank) {
    ctx.fillStyle = "#1b1e24";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    polygon(ctx, [0, 0, 478, 0, 0, 335], "#262a33");
    polygon(ctx, [640, 466, 640, 896, 68, 896], "#262a33");
    archiveHalftone(ctx, 321, 42, 338, "#464d58");
    archiveHalftone(ctx, 924, 46, 896, "#383e49");
    for (let i = 0; i < 5; i++) {
      const x = 109 + i * 11;
      line(ctx, [x, 78, x + 10, 63], "#737c89", 3);
      line(ctx, [665 - x, 764, 655 - x, 779], "#737c89", 3);
    }
    ctx.save();
    ctx.globalAlpha = 0.58;
    ctx.fillStyle = paperFibres(ctx);
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    ctx.restore();
    archiveBackDie(ctx);
    return;
  }
  const substrate = ctx.createLinearGradient(32, 32, 586, 850);
  substrate.addColorStop(0, "#232a35");
  substrate.addColorStop(1, "#151a22");
  ctx.fillStyle = substrate;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  if (rank) {
    ctx.save();
    ctx.transform(1, -0.09, 0, 1, 0, 0);
    let seed = 71243;
    for (let y = 0; y < 960; y += 1.7) {
      seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
      const x = (seed >>> 18) % 930 - 270;
      ctx.fillStyle = seed & 256 ? "#d0e0f415" : "#03060b4d";
      ctx.fillRect(x, y, 65 + (seed >>> 6) % 520, 0.78);
    }
    ctx.restore();
  }
  ctx.save();
  ctx.translate(0.8, 1.1);
  standardBackDie(ctx, rank, "#090e14");
  ctx.translate(-1.6, -2.2);
  standardBackDie(ctx, rank, "#4f5d6e");
  ctx.restore();
  const ink = ctx.createLinearGradient(142, 190, 498, 640);
  for (const [at, color] of [[0, "#596679"], [0.37, "#8e9eaf"], [0.5, "#c1ccd8"], [0.64, "#728194"], [1, "#536073"]]) ink.addColorStop(at, color);
  standardBackDie(ctx, rank, ink);
}
function drawCardBack(ctx, rank) {
  ctx.save();
  if (rank < 2) {
    standardBackPaper(ctx, rank);
    ctx.restore();
    return;
  }
  const substrate = rank === 2 || rank === 4 ? ctx.createRadialGradient(320, 420, 16, 320, 448, 547) : ctx.createLinearGradient(30, 0, 585, HEIGHT);
  const stock = substrateInks[Math.max(0, rank - 1)];
  substrate.addColorStop(0, stock[0]);
  substrate.addColorStop(0.28, stock[1]);
  substrate.addColorStop(0.65, stock[2]);
  substrate.addColorStop(1, stock[3]);
  ctx.fillStyle = substrate;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  ctx.save();
  if (rank === 4) {
    drawUrMachining(ctx);
  } else {
    drawEditionDie(ctx, rank);
    if (rank === 2) printSrRecord(ctx);
  }
  ctx.restore();
  drawDie(ctx, rank, dies2[rank]);
  if (rank === 4) crystalFloor(ctx);
  drawLogo(ctx, rank);
  ctx.restore();
}
function drawLogo(ctx, rank) {
  const enamel = rank >= 2;
  ctx.save();
  turnEmblem(ctx, rank);
  const alloy = ctx.createLinearGradient(110, 270, 477, 578);
  alloy.addColorStop(0, enamel ? dies2[rank][2] : "#56606a");
  alloy.addColorStop(0.35, enamel ? dies2[rank][0] : "#323b44");
  alloy.addColorStop(0.52, enamel ? dies2[rank][3] : dies2[rank][2]);
  alloy.addColorStop(0.7, enamel ? dies2[rank][1] : "#38414b");
  alloy.addColorStop(1, enamel ? dies2[rank][0] : "#252d35");
  for (const blade of emblem) {
    ctx.save();
    ctx.translate(1.5, 4);
    polygon(ctx, blade, enamel ? dies2[rank][0] : "#090c10", enamel ? dies2[rank][0] : "#0e1318", 2);
    ctx.restore();
    polygon(ctx, blade, alloy, dies2[rank][2], 1.7);
  }
  const edge = enamel ? dies2[rank][3] : rank === 1 ? "#798590" : "#565f69";
  line(ctx, [126, 446, 234, 307, 370, 307], edge, 2.5);
  line(ctx, [516, 416, 407, 557, 271, 557], edge, 2);
  if (rank >= 2) {
    line(ctx, [218, 326, 234, 307, 279, 307], rank === 2 ? dies2[2][3] : rank === 4 ? "#efdfc9" : champagne.peak, 2);
    line(ctx, [449, 502, 407, 557, 375, 557], rank === 2 ? dies2[2][2] : rank === 4 ? "#c8d8e8" : champagne.face, 1.5);
  }
  ctx.restore();
}
function aperture(ctx, rank, ink) {
  if (rank === 3) {
    polygon(ctx, [
      320,
      207,
      466,
      259,
      522,
      315,
      492,
      493,
      463,
      555,
      320,
      662,
      177,
      555,
      148,
      493,
      118,
      315,
      174,
      259
    ], ink);
  } else if (rank === 4) {
    polygon(ctx, [320, 137, 523, 434, 320, 731, 117, 434], ink);
  }
}
function makeBackMask(rank) {
  const width5 = rank === 3 ? 1536 : 768, height5 = Math.round(width5 * HEIGHT / WIDTH);
  const plate2 = document.createElement("canvas");
  plate2.width = width5;
  plate2.height = height5;
  const ctx = plate2.getContext("2d", { willReadFrequently: true, alpha: false });
  ctx.scale(width5 / WIDTH, height5 / HEIGHT);
  const data = new Uint8Array(width5 * height5 * 4);
  function channel(index, draw) {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    draw();
    const rgba = ctx.getImageData(0, 0, width5, height5).data;
    for (let i = 0; i < rgba.length; i += 4) data[i + index] = rgba[i];
  }
  channel(0, () => {
    if (rank < 2) return standardBackDie(ctx, rank, "#fff");
    if (rank !== 2 && rank !== 3) polygon(ctx, outline, null, "#767676", 3);
    drawDie(ctx, rank, ["#383838", "#666666", "#979797", "#b4b4b4"]);
    ctx.save();
    turnEmblem(ctx, rank);
    for (const blade of emblem) polygon(ctx, blade, "#fff", "#eee", 1.7);
    ctx.restore();
  });
  if (rank === 4) {
    channel(1, () => line(ctx, circuitRun(0), "#fff", 1.3));
    channel(2, () => {
      ctx.save();
      turnEmblem(ctx, 4);
      for (const blade of emblem) polygon(ctx, blade, "#fff");
      ctx.restore();
    });
  }
  if (rank === 3) {
    channel(2, () => {
      const crystal = ctx.createLinearGradient(30, 200, 610, 695);
      for (const [at, ink] of [[0, "#acacac"], [0.42, "#565656"], [0.67, "#484848"], [1, "#a0a0a0"]]) crystal.addColorStop(at, ink);
      ctx.fillStyle = crystal;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);
      drawDie(ctx, rank, ["#666", "#888", "#bdbdbd", "#aaa"]);
    });
  }
  if (rank >= 3) channel(3, () => aperture(ctx, rank, "#fff"));
  return { data, width: width5, height: height5 };
}
var WIDTH, HEIGHT, emblem, outline, dies2, substrateInks, emblemScale;
var init_backPrint = __esm({
  "../scene/backPrint.js"() {
    init_thumbnailCanvas();
    init_opalPearl();
    init_urBackFinish();
    init_urBackMachining();
    init_editionBackDie();
    init_srBackFinish();
    init_standardPrint();
    init_archiveFoil();
    init_kiraFoil();
    WIDTH = 640;
    HEIGHT = 896;
    emblem = [
      [126, 446, 234, 307, 372, 307, 344, 342, 253, 342, 180, 436, 232, 436, 300, 350, 350, 350, 264, 460, 140, 460],
      [285, 516, 375, 400, 501, 400, 516, 416, 407, 557, 269, 557, 296, 522, 387, 522, 463, 424, 409, 424, 336, 516],
      [198, 490, 212, 472, 427, 374, 414, 392]
    ];
    outline = [
      38,
      94,
      94,
      38,
      525,
      38,
      602,
      115,
      602,
      790,
      535,
      858,
      116,
      858,
      38,
      780
    ];
    dies2 = [
      ["#20262b", "#2c343b", "#424a50", "#586269"],
      ["#29323b", "#43515b", "#667480", "#96a7b1"],
      ["#5b6575", "#9da5b2", "#dce3ee", "#ffffff"],
      ["#100d18", champagne.valley, champagne.face, champagne.peak],
      ["#6d7892", "#adb7c9", "#e2e6ed", "#fffdf6"]
    ];
    substrateInks = [
      ["#30363d", "#151a20", "#222930", "#101419"],
      ["#202020", "#1b1b1b", "#161616", "#101010"],
      ["#1a122b", "#0d0916", "#181124", "#100c18"],
      ["#dfe5ef", "#dbe1ec", "#cdd5e4", "#bcc7da"]
    ];
    emblemScale = [0.8, 0.84, 0.6, 0.49, 0.39];
  }
});

// ../scene/srPressFoil.js
function mountDisc(c, width5, height5) {
  c.translate(width5 * discCenterX, height5 * discCenterY);
  c.transform(1, 0, -skew, 1, 0, 0);
  c.scale(width5, -width5);
}
function ring(c, r, color, weight) {
  c.strokeStyle = color;
  c.lineWidth = weight;
  c.beginPath();
  c.arc(0, 0, r, 0, Math.PI * 2);
  c.stroke();
}
function stripRail(c, width5, height5, offset) {
  c.moveTo((offset + stripSlope) * width5, 0);
  c.lineTo(offset * width5, height5);
}
function stripPath(c, width5, height5) {
  c.beginPath();
  stripRail(c, width5, height5, stripMin);
  c.lineTo(stripMax * width5, height5);
  c.lineTo((stripMax + stripSlope) * width5, 0);
  c.closePath();
}
function registerMarks(c, width5, height5) {
  const x = width5 * (1 - discCenterX);
  const unit = width5 / printWidth;
  c.strokeStyle = "#c3d6e575";
  c.lineWidth = unit;
  c.beginPath();
  for (const y of [height5 * 0.27, height5 * 0.7]) {
    c.moveTo(x - 8 * unit, y);
    c.lineTo(x + 8 * unit, y);
    c.moveTo(x, y - 8 * unit);
    c.lineTo(x, y + 8 * unit);
    for (const dy of [-28, -22, -16, 16, 22, 28]) {
      c.moveTo(x - 3 * unit, y + dy * unit);
      c.lineTo(x + 3 * unit, y + dy * unit);
    }
  }
  c.stroke();
}
function discPigment(color) {
  const rgb = color.slice(1).match(/../g).map((channel) => parseInt(channel, 16));
  const lift = 220 / Math.max(96, ...rgb);
  return "#" + rgb.map((channel) => Math.round(channel * lift).toString(16).padStart(2, "0")).join("");
}
function printSRDisc(c, width5, height5, color, seed) {
  const index = seed % 113, phase = index % 11 * 0.27;
  const unit = width5 / printWidth;
  const pigment = discPigment(color);
  c.save();
  const ground = c.createLinearGradient(width5 * 0.9, 0, 0, height5);
  ground.addColorStop(0, "#262e39");
  ground.addColorStop(1, "#181e27");
  c.fillStyle = ground;
  c.fillRect(0, 0, width5, height5);
  c.strokeStyle = "#d8edff18";
  c.lineWidth = 0.65 * unit;
  c.beginPath();
  for (let y = -width5 * 0.14; y < height5; y += 3.2 * unit) {
    c.moveTo(0, y);
    c.lineTo(width5, y + width5 * 0.14);
  }
  c.stroke();
  stripPath(c, width5, height5);
  c.fillStyle = pigment + "4d";
  c.fill();
  c.save();
  c.clip();
  c.strokeStyle = "#e8f3fa2f";
  c.lineWidth = 1.2 * unit;
  c.beginPath();
  for (let y = 0; y < height5 + width5; y += 22 * unit) {
    c.moveTo(0, y);
    c.lineTo(width5, y - width5 * 0.92);
  }
  c.stroke();
  c.restore();
  for (const [inset, ink, weight] of [[6e-3, "#e8f3fa7a", 1.7], [-2e-3, pigment + "86", 1.2]]) {
    c.strokeStyle = ink;
    c.lineWidth = weight * unit;
    c.beginPath();
    stripRail(c, width5, height5, stripMin + inset);
    stripRail(c, width5, height5, stripMax - inset);
    c.stroke();
  }
  registerMarks(c, width5, height5);
  mountDisc(c, width5, height5);
  const nickel = c.createLinearGradient(-outer, -outer, outer, outer);
  nickel.addColorStop(0, "#3b4654");
  nickel.addColorStop(0.47, "#596978");
  nickel.addColorStop(1, "#343e4b");
  c.fillStyle = nickel;
  c.beginPath();
  c.arc(0, 0, outer, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = pigment + "78";
  c.fill();
  for (let n = Math.ceil(inner * groovesPerWidth); n < outer * groovesPerWidth; n++) {
    ring(c, n / groovesPerWidth, n % 5 === 0 ? "#d5e5ed41" : pigment + "4c", 18e-4);
  }
  ring(c, 0.0715, "#9fb2c466", 0.027);
  for (const [r, weight] of [[0.058, 27e-4], [0.085, 18e-4], [0.113, 17e-4], [inner, 28e-4], [0.539, 25e-4], [0.552, 2e-3]]) {
    ring(c, r, "#e8f3fa92", weight);
  }
  for (const side of [-1, 1]) {
    c.beginPath();
    for (let i = 0; i <= 360; i++) {
      const a = Math.PI * i / 180;
      const r = 0.477 + 8e-3 * Math.sin(a * 5 + phase) + side * 0.021 * Math.sin(a * 16 + phase + (side > 0 ? 0 : 0.34));
      const x = r * Math.cos(a), y = r * Math.sin(a);
      if (i === 0) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.strokeStyle = side > 0 ? "#e8f3faaa" : SR_CYAN + "82";
    c.lineWidth = 2e-3;
    c.stroke();
  }
  c.beginPath();
  for (let i = 0; i < 96; i++) {
    if ((i / 32 + phase * 0.17) % 1 < 0.33) continue;
    const a = Math.PI * 2 * i / 96 - Math.PI;
    const end = i % 8 === 0 ? 0.596 : 0.587;
    c.moveTo(Math.cos(a) * 0.577, Math.sin(a) * 0.577);
    c.lineTo(Math.cos(a) * end, Math.sin(a) * end);
  }
  c.strokeStyle = "#dae4e5a6";
  c.lineWidth = 25e-4;
  c.stroke();
  c.restore();
}
function reflectSRDisc(c, width5, height5, color, seed, tilt, lift, isFoil = false) {
  const index = seed % 113;
  const pigment = discPigment(color);
  if (!isFoil) {
    const center = -0.05 + Math.max(-0.1, Math.min(0.1, tilt * 0.34 - lift * 0.2));
    const lineNormal = [1 / width5, stripSlope / height5];
    const normalSquared = lineNormal[0] ** 2 + lineNormal[1] ** 2;
    const lo = (center + stripSlope - 0.078) / normalSquared;
    const hi = (center + stripSlope + 0.078) / normalSquared;
    const coat = c.createLinearGradient(lo * lineNormal[0], lo * lineNormal[1], hi * lineNormal[0], hi * lineNormal[1]);
    coat.addColorStop(0, pigment + "00");
    coat.addColorStop(0.32, pigment + "29");
    coat.addColorStop(0.5, "#e8f3fa44");
    coat.addColorStop(0.68, pigment + "29");
    coat.addColorStop(1, pigment + "00");
    c.save();
    stripPath(c, width5, height5);
    c.clip();
    c.fillStyle = coat;
    c.globalAlpha *= 0.46 + 0.54 * Math.min(1, Math.hypot(tilt, lift));
    c.fillRect(0, 0, width5, height5);
    c.restore();
  } else {
    c.save();
    stripPath(c, width5, height5);
    c.clip();
    const holo = c.createLinearGradient(0, height5, width5, 0);
    holo.addColorStop(0, "#4beeff2e");
    holo.addColorStop(0.32, "#aa75ff36");
    holo.addColorStop(0.66, "#ff6bc938");
    holo.addColorStop(1, "#ffe66d30");
    c.fillStyle = holo;
    c.fillRect(0, 0, width5, height5);
    c.restore();
  }
  c.save();
  mountDisc(c, width5, height5);
  const angle = 0.67 + index % 11 * 0.27 * 0.19 + tilt * 1.48 - lift * 0.97;
  c.beginPath();
  c.arc(0, 0, outer, 0, Math.PI * 2);
  c.arc(0, 0, inner, 0, Math.PI * 2, true);
  if (isFoil) {
    const spectrum = c.createConicGradient(angle - 0.54, 0, 0);
    const lobe = [
      [0, "#cb84ff00"],
      [0.035, "#d592fdc2"],
      [0.07, "#5ef4ffdc"],
      [0.11, "#a6ffb8c8"],
      [0.15, "#ffe36ec8"],
      [0.19, "#ff72c9b8"],
      [0.235, "#fd9ad300"]
    ];
    for (const start of [0, 0.5]) for (const [stop, tone] of lobe) spectrum.addColorStop(start + stop, tone);
    spectrum.addColorStop(1, "#cb84ff00");
    c.fillStyle = spectrum;
  } else {
    const fan = c.createConicGradient(angle, 0, 0);
    for (const start of [0, 0.5]) {
      for (const [fraction, tone] of [
        [0, "#e8f3fa91"],
        [0.024, "#c3d9ea66"],
        [0.075, pigment + "76"],
        [0.14, pigment + "2a"],
        [0.25, pigment + "00"],
        [0.36, pigment + "2a"],
        [0.425, pigment + "76"],
        [0.476, "#c3d9ea66"]
      ]) {
        fan.addColorStop(start + fraction, tone);
      }
    }
    fan.addColorStop(1, "#e8f3fa91");
    c.fillStyle = fan;
  }
  c.fill("evenodd");
  c.restore();
}
function frameRail(inset) {
  const rail = new Path2D();
  const left = inset, right = printWidth - inset;
  const top = inset, bottom = printHeight - inset;
  rail.moveTo(left + chamfer, top);
  rail.lineTo(right - chamfer, top);
  rail.lineTo(right, top + chamfer);
  rail.lineTo(right, bottom - chamfer);
  rail.lineTo(right - chamfer, bottom);
  rail.lineTo(left + chamfer, bottom);
  rail.lineTo(left, bottom - chamfer);
  rail.lineTo(left, top + chamfer);
  rail.closePath();
  return rail;
}
function drawSRFrame(c, width5, height5, tilt = 0, lift = 0, time = 0, isFoil = false, sweep = 1) {
  rails ??= [frameRail(outerRail), frameRail((outerRail + innerRail) / 2), frameRail(innerRail)];
  const [outer2, channel, inner3] = rails;
  c.save();
  c.scale(width5 / printWidth, height5 / printHeight);
  c.lineJoin = "round";
  c.strokeStyle = "#111821cc";
  c.lineWidth = 8;
  c.stroke(channel);
  const pivot = 0.38 + Math.max(-0.25, Math.min(0.25, tilt * 0.37 - lift * 0.22));
  const silver = c.createLinearGradient(0, printHeight, printWidth, 0);
  silver.addColorStop(0, "#8094a6");
  silver.addColorStop(pivot, "#e8f3fa");
  silver.addColorStop(1, "#9fb2c4");
  c.strokeStyle = silver;
  c.lineWidth = 1.7;
  c.stroke(outer2);
  c.lineWidth = 1.1;
  c.stroke(inner3);
  const claspEdges = new Path2D();
  for (const sx of [1, -1]) for (const sy of [1, -1]) {
    const x = sx < 0 ? printWidth : 0, y = sy < 0 ? printHeight : 0;
    claspEdges.moveTo(x + sx * 31, y + sy * 12);
    claspEdges.lineTo(x + sx * 12, y + sy * 31);
    c.save();
    c.translate(x, y);
    c.scale(sx, sy);
    c.beginPath();
    c.moveTo(32, 7);
    c.lineTo(27, 7);
    c.lineTo(7, 27);
    c.lineTo(7, 32);
    c.lineTo(13, 32);
    c.lineTo(32, 13);
    c.closePath();
    const clasp = c.createLinearGradient(5, 5, 26, 26);
    clasp.addColorStop(0, "#e8f3fa");
    clasp.addColorStop(0.48, "#8197a9");
    clasp.addColorStop(1, "#414e5d");
    c.fillStyle = clasp;
    c.fill();
    c.strokeStyle = "#263543";
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(23, 15);
    c.lineTo(27, 11);
    c.moveTo(28, 14);
    c.lineTo(31, 11);
    c.moveTo(15, 23);
    c.lineTo(11, 27);
    c.moveTo(14, 28);
    c.lineTo(11, 31);
    c.stroke();
    c.fillStyle = "#d5e6ef";
    c.beginPath();
    c.arc(17, 17, 1.65, 0, Math.PI * 2);
    c.fill();
    const glint = 0.48 + 0.24 * Math.sin(time * 0.72 + sx * 1.5 - sy * 2 + tilt * sx * 2 + lift * sy);
    c.globalAlpha *= glint;
    c.strokeStyle = SR_CYAN;
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(6, 32);
    c.lineTo(6, 26);
    c.lineTo(26, 6);
    c.lineTo(32, 6);
    c.stroke();
    c.restore();
  }
  if (isFoil && sweep > 0) {
    clipKiraSweep(c, printWidth, printHeight, sweep);
    const split = c.createLinearGradient(0, printHeight, printWidth, 0);
    split.addColorStop(0, "#85e9ff18");
    split.addColorStop(pivot * 0.7, "#a1aafd86");
    split.addColorStop(pivot, "#cbfaffbd");
    split.addColorStop((pivot + 1) / 2, "#93f9e07d");
    split.addColorStop(1, "#d0b7ff2b");
    c.strokeStyle = split;
    c.lineWidth = 2.3;
    c.stroke(outer2);
    c.lineWidth = 1.3;
    c.stroke(inner3);
    c.stroke(claspEdges);
  }
  c.restore();
}
var discCenterX, discCenterY, outer, inner, skew, groovesPerWidth, stripSlope, stripMin, stripMax, printWidth, printHeight, outerRail, innerRail, chamfer, SR_CYAN, SR_SUBJECT_TOP, srBackground, rails;
var init_srPressFoil = __esm({
  "../scene/srPressFoil.js"() {
    init_thumbnailCanvas();
    init_kiraFoil();
    discCenterX = 0.785;
    discCenterY = 0.412;
    outer = 0.568;
    inner = 0.126;
    skew = 0.17;
    groovesPerWidth = 86;
    stripSlope = 0.69;
    stripMin = -0.18;
    stripMax = 0.08;
    printWidth = 640;
    printHeight = 896;
    outerRail = 6;
    innerRail = 14;
    chamfer = 20;
    SR_CYAN = "#38eadc";
    SR_SUBJECT_TOP = innerRail + 2;
    srBackground = `
float grooveLine(float phase, float width) {
  float footprint = max(fwidth(phase), 0.014);
  float line = 1.0 - smoothstep(width, width + footprint, abs(fract(phase + 0.5) - 0.5));
  return line * (1.0 - smoothstep(0.26, 0.82, footprint));
}
float engravedLine(float value, float width) {
  return 1.0 - smoothstep(width, width + max(fwidth(value), 0.0007), abs(value));
}
vec3 srCyan() {
  return sRGBTransferEOTF(vec4(0.220, 0.918, 0.863, 1.0)).rgb;
}
vec3 srIce() {
  return sRGBTransferEOTF(vec4(.910,.953,.980,1.)).rgb;
}
vec3 srFrameOverlay(vec3 base, vec2 p) {
  vec2 corner = (.5 - abs(p - .5)) * vec2(${printWidth}.0,${printHeight}.0);
  // Distances to the two sides and their miter, in master-print pixels.
  float miter = (corner.x + corner.y - ${chamfer}.0) * .5;
  float edge = min(min(corner.x, corner.y), miter);
  float outerRail = engravedLine((edge - ${outerRail}.0) / ${printWidth}.0,.00135);
  float innerRail = engravedLine((edge - ${innerRail}.0) / ${printWidth}.0,.00085);
  float channel = smoothstep(5.,7.,edge) * (1. - smoothstep(13.,15.,edge));
  float rake = dot(p - .5,vec2(.84,.56)) - dot(uTilt,vec2(.77,-.46));
  float sweep = (rake + .12) * 5.3;
  float polish = exp(-sweep * sweep);
  float cornerWindow = 1. - smoothstep(28.,32.,max(corner.x,corner.y));
  float clasp = channel * cornerWindow;
  float slots = engravedLine((miter - 9.) / 640.,.0006) + engravedLine((miter - 11.5) / 640.,.0006);
  slots *= smoothstep(5.,8.,abs(corner.x - corner.y)) * clasp;
  float rivet = 1. - smoothstep(1.,2.2,length(corner - vec2(17.,17.)));
  vec3 titanium = sRGBTransferEOTF(vec4(.624,.698,.769,1.)).rgb;
  vec3 silver = mix(titanium,srIce(),.20 + .54 * polish);
  float glint = cornerWindow * (.30 + .40 * polish + .12 * sin(uTime * .72 + p.x * 3. + p.y * 4.));
  vec3 color = mix(base,vec3(.018,.024,.034),channel * .76);
  color = mix(color,silver * .54,clasp * .75);
  color = mix(color,vec3(.020,.028,.038),slots * .72);
  color = mix(color,silver,clamp(outerRail * .77 + innerRail * .54 + rivet * .70,0.,1.));
  color = mix(color,srCyan(),glint * (.82 * outerRail + .30 * innerRail + .32 * rivet));
  if (uIsFoil > .5) {
    float slash;
    float coat = kiraSweepMask(p,slash);
    float prism = clamp(outerRail + innerRail * .66 + clasp * .42,0.,1.);
    vec3 split = mix(srCyan(),kiraSpectrum(rake * 1.75 + uTime * .09),.78);
    color = kiraScreen(color,split * coat * prism * (.08 + .22 * polish + .19 * glint));
  }
  return color;
}
float srCoatingCenter(vec2 tilt) {
  return -.05 + clamp(dot(tilt,vec2(.34,-.20)),-.10,.10);
}
float srRegisterMark(vec2 p, vec2 center) {
  vec2 d = abs(p - center) * vec2(1.,1.4);
  float crosshair = engravedLine(d.x,.0008) * (1. - smoothstep(.011,.013,d.y))
                  + engravedLine(d.y,.0008) * (1. - smoothstep(.011,.013,d.x));
  float scale = grooveLine(d.y * 95.,.10) * (1. - smoothstep(.004,.008,d.x))
              * smoothstep(.017,.020,d.y) * (1. - smoothstep(.045,.048,d.y));
  return clamp(crosshair + scale,0.,1.);
}
vec3 screenprint(vec2 p) {
  vec2 uv = p - uTilt * 0.026;
  float accentPeak = max(accent.r, max(accent.g, accent.b));
  vec3 pigment = accent / max(.12,accentPeak);
  vec3 ice = srIce();
  vec3 silver = mix(ice,accent / max(.27,accentPeak),.17);
  vec2 hub = vec2(${discCenterX},1.0 - ${discCenterY});
  vec2 q = (uv - hub) * vec2(1.0, 1.4);
  q.x -= q.y * ${skew};
  float r = max(length(q), 0.0001);
  vec2 radial = q / r;
  float a = atan(q.y, q.x);
  float registerPhase = mod(seed, 11.0) * 0.27;
  float angle = 0.67 + registerPhase * 0.19 + dot(uTilt, vec2(1.48, -0.97)) + sin(uTime * 0.23) * 0.052;
  float anisotropy = abs(dot(radial, vec2(cos(angle), sin(angle))));
  float fan = pow(anisotropy, 8.0);
  float caustic = pow(anisotropy, 72.0);
  float wash = pow(anisotropy, 2.8);

  // A cut diagonal swath of pigmented foil lies beneath the circular engraving.
  float stripCoord = uv.x - uv.y * ${stripSlope};
  float swath = smoothstep(${stripMin}, ${stripMin + 8e-3}, stripCoord) * (1.0 - smoothstep(${stripMax - 8e-3}, ${stripMax}, stripCoord));
  float hatch = grooveLine((uv.x * 0.92 + uv.y * 1.4) * 30.0, 0.095);
  float brush = grooveLine((uv.y * 1.4 + uv.x * .14) * 206.,.12);
  vec3 ground = mix(vec3(.010,.014,.020),vec3(.028,.038,.055),smoothstep(.05,1.03,uv.y * .74 + uv.x * .41));
  ground += silver * brush * .012;
  vec3 enamel = mix(pigment,ice,.17);
  ground = mix(ground,ground * .66 + enamel * (.115 + .060 * hatch),swath);
  float beam = (stripCoord - srCoatingCenter(uTilt)) * 26.;
  float sheen = exp(-beam * beam);
  ground += mix(pigment,ice,sheen * .72) * swath * sheen * (.036 + .077 * min(length(uTilt),1.));
  if (uIsFoil > .5) {
    float slash;
    float coat = kiraSweepMask(p, slash);
    float swathGrid = grooveLine((uv.x * 0.92 + uv.y * 1.4) * 44.0, 0.14);
    vec3 swathPrism = kiraPrism(stripCoord * 2.8 + uv.y * .85 + dot(uTilt, vec2(.9, -.5)) + uTime * .08);
    ground = kiraScreen(ground, swath * coat * swathPrism * (.09 + .15 * swathGrid + .18 * sheen));
  }
  float insideRail = engravedLine(stripCoord + .174,.0013) + engravedLine(stripCoord - .074,.0013);
  float outsideRail = engravedLine(stripCoord + .182,.0009) + engravedLine(stripCoord - .082,.0009);
  ground += ice * insideRail * .24 + pigment * outsideRail * .28;
  vec2 openSide = vec2(1. - hub.x,0.);
  ground += silver * (.18 * srRegisterMark(uv,vec2(openSide.x,.30))
                    + .12 * srRegisterMark(uv,vec2(openSide.x,.73)));

  // Two reflected fans run across the radial grooves of the nickel master.
  float die = 1.0 - smoothstep(${outer - 4e-3}, ${outer}, r);
  float cutTrack = smoothstep(${inner}, ${inner + 4e-3}, r) * die;
  float groove = grooveLine(r * ${groovesPerWidth}.0 + 0.10 * sin(a * 4.0 + registerPhase), 0.12);
  float oblique = dot(uv - 0.5, vec2(1.18, 0.63)) - dot(uTilt, vec2(0.60, 0.28));
  float rakeOffset = (oblique + 0.15) * 5.4;
  float rake = exp(-rakeOffset * rakeOffset);
  // Lift dark pigments on the nickel surface while leaving the bright glint silver.
  vec3 discSilver = mix(ice,pigment,.42);
  float interference = .5 + .5 * cos(r * 17. - a - angle * 2.6);
  vec3 nacre = mix(discSilver,pigment,.15 + .28 * interference);
  vec3 record = vec3(.027,.032,.041) + pigment * (.105 + fan * .125);
  record += cutTrack * (discSilver * (.046 + wash * .054 + fan * .09) + nacre * groove * (.12 + fan * .38 + rake * .15)
            + mix(nacre,ice,.46) * caustic * (.13 + .27 * groove));
  record += enamel * swath * (.008 + .011 * sheen);
  float labelEdge = engravedLine(r - ${inner}, 0.0017) + engravedLine(r - 0.113, 0.0009);
  float boss = smoothstep(0.043, 0.058, r) * (1.0 - smoothstep(0.085, 0.090, r));
  float spindle = engravedLine(r - .058,.0016) + engravedLine(r - .085,.0013);
  record += silver * (labelEdge * .44 + boss * (.10 + .25 * fan) + spindle * (.24 + .28 * wash));

  // Counter-running engine-turned waves form the security rosette on the outer track.
  float ribbon = 0.477 + 0.008 * sin(a * 5.0 + registerPhase);
  float etchA = engravedLine(r - ribbon - 0.021 * sin(a * 16.0 + registerPhase), 0.0011);
  float etchB = engravedLine(r - ribbon + 0.021 * sin(a * 16.0 + registerPhase + 0.34), 0.0011);
  float rim = engravedLine(r - 0.539, 0.0014) + engravedLine(r - 0.552, 0.0011);
  record += (ice * etchA + mix(ice,srCyan(),.62) * etchB) * (.24 + fan * .34 + rake * .10);
  record += silver * rim * (0.37 + 0.42 * fan);
  if(uIsFoil>.5) {
    float slash;
    float coat=kiraSweepMask(p,slash);
    // Both lobes share the original nickel master axis and the concentric tracks.
    float diffraction=pow(anisotropy,3.8);
    float wavelength=abs(sin(a-angle))*2.30+r*.78+.063*sin(r*190.)+uTilt.x*.58;
    vec3 dyeBand=.5+.5*cos(6.2831853*(wavelength+vec3(.0,.70,.38)));
    vec3 spectrum=mix(vec3(.18,.22,.35),dyeBand,.84);
    float foundation=cutTrack*diffraction*(.31+.47*groove)*(1.-smoothstep(.52,${outer},r));
    record=kiraScreen(record,spectrum*foundation*coat);
  }
  vec3 color = mix(ground, record, die);

  // Broken revolution markers leave quiet sectors between the indexed ticks.
  float revolution = (a + 3.14159265) / 6.28318531;
  float sector = fract(revolution * 3.0 + registerPhase * 0.17);
  float ticks = grooveLine(revolution * 96.0, 0.095);
  float majors = grooveLine(revolution * 12.0, 0.035);
  float indexBand = step(0.577, r) * (1.0 - step(0.596, r));
  float tickBand = step(0.577, r) * (1.0 - step(0.587, r));
  color += silver * step(0.33, sector) * (ticks * tickBand * 0.30 + majors * indexBand * 0.47);
  return color;
}
`;
  }
});

// ../scene/resourceBudget.js
function canvasBytes(canvases) {
  let bytes = 0;
  for (const canvas of new Set(canvases)) {
    if (canvas?.getContext) bytes += canvas.width * canvas.height * 4;
  }
  return bytes;
}
function analysisCanvas(width5 = 1, height5 = 1) {
  const canvas = document.createElement("canvas");
  canvas.width = width5;
  canvas.height = height5;
  return canvas;
}
async function runPrintSteps(steps, live = () => true) {
  try {
    while (live()) {
      const deadline = performance.now() + 6;
      do {
        const step = steps.next();
        if (step.done) return step.value;
      } while (live() && performance.now() < deadline);
      if (live()) await new Promise((resolve) => setTimeout(resolve, 0));
    }
    return null;
  } finally {
    steps.return();
  }
}
var ResourceBudget;
var init_resourceBudget = __esm({
  "../scene/resourceBudget.js"() {
    init_thumbnailCanvas();
    ResourceBudget = class {
      constructor(limit) {
        this.limit = limit;
        this.entries = /* @__PURE__ */ new Map();
        this.bytes = 0;
        this.clock = 0;
      }
      delete(key) {
        const entry = this.entries.get(key);
        if (!entry) return;
        this.bytes -= entry.bytes;
        this.entries.delete(key);
      }
      touch(key) {
        const used = ++this.clock;
        const entry = this.entries.get(key);
        if (entry) entry.used = used;
        return used;
      }
      set(key, bytes, evict, priority = 1, used = ++this.clock) {
        this.delete(key);
        this.entries.set(key, { bytes, evict, priority, used });
        this.bytes += bytes;
        this.trim();
        return this.entries.has(key);
      }
      trim() {
        while (this.bytes > this.limit && this.entries.size) {
          let oldest;
          for (const pair of this.entries) {
            if (!oldest || pair[1].priority < oldest[1].priority || pair[1].priority === oldest[1].priority && pair[1].used < oldest[1].used) oldest = pair;
          }
          this.delete(oldest[0]);
          oldest[1].evict();
        }
      }
      get stats() {
        return { bytes: this.bytes, limit: this.limit, entries: this.entries.size };
      }
    };
  }
});

// ../scene/ssrPress.js
function createSsrGuide() {
  const canvas = document.createElement("canvas");
  canvas.width = GUIDE_WIDTH;
  canvas.height = GUIDE_HEIGHT;
  return canvas;
}
function registerSsrInkAsync(guide, source, separate, live) {
  return runPrintSteps(registerSsrInkSteps(guide, source, separate), live);
}
function* registerSsrInkSteps(guide, source, separate) {
  const w = guide.width, h = guide.height;
  const ctx = guide.getContext("2d", { willReadFrequently: true });
  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(source, 0, 0, w, h);
  yield;
  const image = ctx.getImageData(0, 0, w, h), pixels = image.data;
  yield;
  const total = w * h;
  const skin = new Float32Array(total), integral = new Float32Array((w + 1) * (h + 1));
  for (let y = 0; y < h; y++) {
    let sum = 0;
    for (let x = 0; x < w; x++) {
      const i = y * w + x, k = i * 4;
      const r = pixels[k], g = pixels[k + 1], b = pixels[k + 2];
      skin[i] = clamp2((r - g - 2) / 16) * clamp2((r - b + 1) / 16) * clamp2((g - b + 29) / 26) * clamp2((r - 65) / 70) * clamp2((115 - r + g) / 45) * pixels[k + 3] / 255;
      sum += skin[i];
      integral[(y + 1) * (w + 1) + x + 1] = integral[y * (w + 1) + x + 1] + sum;
    }
  }
  yield;
  let faceX = 0.5, faceY = 0.245, highest = 0.13;
  const rx = 8, ry = 7, stride = w + 1;
  for (let y = 15; y < h * 0.59; y += 2) for (let x = 18; x < w - 18; x += 2) {
    const upper = (y - ry) * stride, lower = (y + ry) * stride;
    const coverage = (integral[lower + x + rx] - integral[upper + x + rx] - integral[lower + x - rx] + integral[upper + x - rx]) / (4 * rx * ry);
    const score = coverage * (0.44 + 0.56 * Math.exp(-((x / w - 0.5) ** 2 / 0.1 + (y / h - 0.23) ** 2 / 0.065)));
    if (score > highest) {
      highest = score;
      faceX = x / w;
      faceY = y / h;
    }
  }
  yield;
  const near = new Float32Array(total), far = new Float32Array(total);
  const ex = new Float32Array(total), ey = new Float32Array(total);
  const face = new Float32Array(total);
  function crossing(a, b) {
    const d = Math.max(Math.abs(pixels[a] - pixels[b]), Math.abs(pixels[a + 1] - pixels[b + 1]), Math.abs(pixels[a + 2] - pixels[b + 2])) / 255;
    return 1 + 31 * d;
  }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, dx = x / w - faceX, dy = y / h - faceY;
    const ellipse = Math.hypot(dx / 0.146, (dy + 0.012) / 0.108);
    face[i] = clamp2((1.37 - ellipse) * 3.4);
    if (separate) continue;
    const width5 = dy < -0.06 ? 0.15 : 0.22 + 0.07 * Math.sin(Math.PI * clamp2(dy / 0.72));
    const distance = Math.hypot(dx / width5, (dy - 0.15) / 0.57);
    near[i] = ellipse < 0.63 || dy > 0 && dy < 0.62 && Math.abs(dx) < 0.046 ? 0 : 1e4;
    far[i] = distance > 1.7 || x < 3 || x >= w - 3 || y >= h - 2 ? 0 : 1e4;
    if (x) ex[i] = crossing(i * 4, (i - 1) * 4);
    if (y) ey[i] = crossing(i * 4, (i - w) * 4);
  }
  yield;
  if (!separate) {
    for (const field of [near, far]) for (let pass = 0; pass < 3; pass++) {
      for (let i = 0; i < total; i++) {
        if (i % w) field[i] = Math.min(field[i], field[i - 1] + ex[i]);
        if (i >= w) field[i] = Math.min(field[i], field[i - w] + ey[i]);
      }
      for (let i = total - 1; i >= 0; i--) {
        if (i % w < w - 1) field[i] = Math.min(field[i], field[i + 1] + ex[i + 1]);
        if (i < total - w) field[i] = Math.min(field[i], field[i + w] + ey[i + w]);
      }
      yield;
    }
  }
  for (let i = 0; i < total; i++) {
    const k = i * 4;
    pixels[k] = separate ? pixels[k + 3] : 255 * clamp2(0.5 + (far[i] - near[i]) / 37);
    pixels[k + 1] = 255 * Math.max(face[i], clamp2(skin[i] * 1.65));
    pixels[k + 2] = 0;
    pixels[k + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  return { x: faceX, y: faceY };
}
function cutPath(x, y, w, h, cut2) {
  const path = new Path2D();
  path.moveTo(x + cut2, y);
  path.lineTo(x + w - cut2, y);
  path.lineTo(x + w, y + cut2);
  path.lineTo(x + w, y + h - cut2);
  path.lineTo(x + w - cut2, y + h);
  path.lineTo(x + cut2, y + h);
  path.lineTo(x, y + h - cut2);
  path.lineTo(x, y + cut2);
  path.closePath();
  return path;
}
function prepareFrame() {
  if (frame) return;
  inner2 = cutPath(24, 24, 592, 848, 23);
  frame = cutPath(0, 0, 640, 896, 11);
  frame.addPath(inner2);
}
function drawSsrFrame(c, tilt, lift, time, isFoil = false) {
  prepareFrame();
  c.save();
  const shift = 54 * Math.sin(time * 0.37) + tilt * 102 + lift * 63;
  const metal = c.createLinearGradient(0, shift - 60, 570, 870 + shift);
  for (const [at, ink] of [[0, "#673792"], [0.15, "#edc879"], [0.26, "#705380"], [0.45, "#442263"], [0.58, "#ffdf91"], [0.74, "#9862b7"], [0.9, "#d5ae68"], [1, "#44234f"]]) metal.addColorStop(at, ink);
  c.fillStyle = metal;
  c.fill(frame, "evenodd");
  c.save();
  c.clip(frame, "evenodd");
  if (isFoil) {
    const prism = c.createLinearGradient(0, shift - 40, 640, 896 + shift);
    for (const [at, ink] of [[0, "#46ecff52"], [0.22, "#a473ff54"], [0.46, "#ff6bc458"], [0.7, "#ffe56d56"], [1, "#46ecff52"]]) prism.addColorStop(at, ink);
    c.fillStyle = prism;
    c.fillRect(0, 0, 640, 896);
    const shards = ["#54f4ff4c", "#ff77cf4c", "#ffe9704c", "#b788ff4c"];
    for (let i = 0; i < 32; i++) {
      const x = i * 137 % 640, y = i * 211 % 896, s = 36 + i % 4 * 16;
      c.fillStyle = shards[i + Math.round(tilt * 5) & 3];
      c.beginPath();
      c.moveTo(x, y - s);
      c.lineTo(x + s * 0.9, y);
      c.lineTo(x, y + s);
      c.lineTo(x - s * 0.9, y);
      c.closePath();
      c.fill();
    }
  }
  c.strokeStyle = isFoil ? "#ffffff9e" : "#ffdf9f77";
  c.lineWidth = 1;
  for (let i = -896; i < 640; i += 13) {
    c.beginPath();
    c.moveTo(i, 0);
    c.lineTo(i + 896, 896);
    c.stroke();
  }
  c.restore();
  c.strokeStyle = isFoil ? "#a8f6ff" : "#f8d484";
  c.lineWidth = 2.2;
  c.stroke(inner2);
  c.strokeStyle = "#351b47";
  c.lineWidth = 2.6;
  c.stroke(cutPath(19, 19, 602, 858, 25));
  c.strokeStyle = isFoil ? "#ff9de0" : "#ffdf9c";
  c.lineWidth = 1.3;
  c.stroke(cutPath(4, 4, 632, 888, 16));
  c.restore();
}
function drawSsrFittings(c, time, tilt) {
  const x = 524, y = 27, w = 88, h = 46, cut2 = 13;
  const glint = c.createLinearGradient(x - 14, y, x + 94, y + 36);
  const phase = 0.5 + 0.2 * Math.sin(time * 0.55 + tilt * 4);
  glint.addColorStop(0, "#9366b4");
  glint.addColorStop(phase, "#ffdf92");
  glint.addColorStop(1, "#bf8f58");
  c.save();
  c.fillStyle = glint;
  c.beginPath();
  c.moveTo(x + cut2, y);
  c.lineTo(x + w, y);
  c.lineTo(x + w - cut2, y + h);
  c.lineTo(x, y + h);
  c.closePath();
  c.fill();
  c.fillStyle = glint;
  c.fillRect(34, 724, 182, 1.5);
  c.restore();
}
function drawSsrAtmosphere(c, time, tilt, lift, guide, isFoil = false) {
  prepareFrame();
  c.save();
  c.clip(inner2);
  if (guide) {
    const face = new Path2D();
    face.rect(0, 0, 640, 896);
    face.moveTo(guide.x * 640 + 99, guide.y * 896);
    face.ellipse(guide.x * 640, guide.y * 896, 99, 112, 0, 0, 2 * Math.PI);
    c.clip(face, "evenodd");
  }
  c.globalCompositeOperation = "screen";
  for (let i = 0; i < 3; i++) {
    const x = 90 + i * 207 + 32 * Math.sin(time * 0.38 + i) + tilt * 16;
    const ray = c.createLinearGradient(x, 0, x + 114, 65);
    if (isFoil) {
      const tint = i === 0 ? "#4beeff1e" : i === 1 ? "#ff70cc1e" : "#ffe6681e";
      ray.addColorStop(0, "#ffffff00");
      ray.addColorStop(0.49, tint);
      ray.addColorStop(1, "#ffffff00");
    } else {
      ray.addColorStop(0, "#ffe08a00");
      ray.addColorStop(0.49, i === 1 ? "#bf86ff26" : "#ffe08a2c");
      ray.addColorStop(1, "#ffe08a00");
    }
    c.fillStyle = ray;
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x + 104, 0);
    c.lineTo(x - 125, 685);
    c.lineTo(x - 325, 685);
    c.fill();
  }
  const motes = isFoil ? ["#5ef5ff6e", "#ff7bd06e", "#ffe8706e", "#b788ff58"] : ["#ffe39dad", "#b967ff48"];
  for (let i = 0; i < 22; i++) {
    const x = (i * 97 + 55 * Math.sin(i)) % 600 + 12 + tilt * (i % 3 ? 18 : 38);
    const y = 856 - (i * 193 + time * (8 + i % 9) + lift * 18) % 844;
    c.fillStyle = isFoil ? motes[i % motes.length] : i % 3 ? motes[0] : motes[1];
    c.beginPath();
    c.ellipse(x, y, i % 3 ? 2.8 : 6, i % 3 ? 1.3 : 6, time * 0.35 + i, 0, 2 * Math.PI);
    c.fill();
  }
  c.restore();
}
var GUIDE_WIDTH, GUIDE_HEIGHT, clamp2, inner2, frame;
var init_ssrPress = __esm({
  "../scene/ssrPress.js"() {
    init_thumbnailCanvas();
    init_resourceBudget();
    GUIDE_WIDTH = 160;
    GUIDE_HEIGHT = 224;
    clamp2 = (x) => Math.min(1, Math.max(0, x));
  }
});

// ../scene/paperDiffraction.js
function bandCenter(tilt, lift, time) {
  return -0.76 * tilt + 0.43 * lift + 0.085 * Math.sin(time * 0.57);
}
function paperSpectrum(c, tilt, lift, time, spread2, offset = -0.037, strength = 0.95, core = spread2 * 0.24) {
  const center = bandCenter(tilt, lift, time) + offset, norm = slopeX * slopeX + slopeY * slopeY;
  const a = (center - spread2) / norm, b = (center + spread2) / norm;
  const band = c.createLinearGradient(a * slopeX, a * slopeY, b * slopeX, b * slopeY);
  for (let i = 0; i <= 16; i++) {
    const x = i / 16, d = Math.abs(2 * x - 1) * spread2, f = Math.min(1, Math.max(0, (d - core) / (spread2 - core)));
    band.addColorStop(x, opalInk(x * 0.66 - tilt * 1.21 + lift * 0.78 + 0.12 * Math.sin(time * 0.57) + offset, strength * (1 - f * f * (3 - 2 * f))));
  }
  return band;
}
function paperPlatinumSpectrum(c, tilt, lift, time, spread2, offset = -0.037, strength = 0.45, core = spread2 * 0.24) {
  const center = bandCenter(tilt, lift, time) + offset, norm = slopeX * slopeX + slopeY * slopeY;
  const a = (center - spread2) / norm, b = (center + spread2) / norm;
  const band = c.createLinearGradient(a * slopeX, a * slopeY, b * slopeX, b * slopeY);
  for (let i = 0; i <= 16; i++) {
    const x = i / 16, d = Math.abs(2 * x - 1) * spread2, f = Math.min(1, Math.max(0, (d - core) / (spread2 - core)));
    const tone = i % 2 === 0 ? [182, 200, 226] : [224, 228, 236];
    band.addColorStop(x, `rgba(${tone.join(",")},${strength * (1 - f * f * (3 - 2 * f))})`);
  }
  return band;
}
function brushFoil(c, ink = "rgba(72,75,89,.045)") {
  if (!rulings) {
    rulings = new Path2D();
    for (let x = -height2; x < width2; x += 3.6) {
      rulings.moveTo(x, 0);
      rulings.lineTo(x + height2, height2);
    }
  }
  c.strokeStyle = ink;
  c.lineWidth = 0.65;
  c.stroke(rulings);
}
function hash2(x, y) {
  const v = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return v - Math.floor(v);
}
function paperStars(c, tilt, lift, time, strength, isFoil = false) {
  for (const [idx, s] of stars.entries()) {
    const dx = s.nx + tilt * 0.57 + 0.09 - 0.06 * Math.sin(time * 0.53);
    const dy = s.ny - lift * 0.57 - 0.15;
    const gain = (0.29 + 0.71 * Math.exp(-11 * (dx * dx + dy * dy))) * strength * (0.57 + 0.43 * Math.sin(time * 0.94 + s.nx * 16));
    if (gain < 0.14) continue;
    const r = s.size * Math.sqrt(gain) * (isFoil ? 1.18 : 1);
    c.save();
    if (isFoil) {
      c.globalAlpha *= Math.min(1, gain);
      c.fillStyle = starFoilColors[idx % starFoilColors.length];
    } else {
      c.fillStyle = "rgba(255,250,255," + Math.min(1, gain) + ")";
    }
    c.beginPath();
    c.moveTo(s.x, s.y - r);
    c.quadraticCurveTo(s.x, s.y, s.x + r * 0.76, s.y);
    c.quadraticCurveTo(s.x, s.y, s.x, s.y + r);
    c.quadraticCurveTo(s.x, s.y, s.x - r * 0.76, s.y);
    c.quadraticCurveTo(s.x, s.y, s.x, s.y - r);
    c.fill();
    c.restore();
  }
}
function paperPlatinumMosaic(c, tilt, lift, time) {
  const view = -1.18 * tilt - 0.84 * lift + 0.1 * Math.sin(time * 0.5);
  const center = bandCenter(tilt, lift, time);
  for (const cell of cells) {
    const a = 0.5 + 0.5 * Math.cos(tau * (cell.phase - view));
    const cutoff = cell.threshold - 0.1;
    if (a <= cutoff) continue;
    const d = Math.abs(slopeX * cell.x + slopeY * cell.y - center);
    const gate = d >= 0.52 ? 0.35 : 0.35 + 0.65 * (1 - d / 0.52);
    const strength = Math.min(1, (a - cutoff) / (0.9 - cutoff)) * cell.strength * gate * 0.7;
    const warm = cell.phase > 0.5;
    c.fillStyle = warm ? `rgba(224,228,236,${strength})` : `rgba(174,194,224,${strength})`;
    c.fillRect(cell.x, cell.y, cell.w, cell.h);
  }
}
function paperStardust(c, time, tilt, isFoil = false) {
  for (let i = 0; i < stardust.length; i++) {
    const { phase, x: baseX, y: baseY } = stardust[i];
    const x = baseX + 3 * Math.sin(time * 0.37 + phase * tau) + tilt * 9;
    const y = height2 * (1 - (baseY + time * (2e-3 + 4e-3 * phase)) % 1);
    const glow = 0.2 + 0.48 * (0.5 + 0.5 * Math.cos(time * 0.87 + phase * tau)) ** 2;
    c.fillStyle = isFoil ? starFoilColors[i % starFoilColors.length] + Math.round(Math.min(1, glow * 1.35) * 255).toString(16).padStart(2, "0") : "rgba(223,235,249," + glow + ")";
    c.beginPath();
    c.arc(x, y, (isFoil ? 0.9 : 0.7) + 1.1 * phase, 0, tau);
    c.fill();
  }
}
function paperCharacterGlints(c, w, h, face, tilt, lift, time) {
  let guards = faceGuards.get(face);
  if (!guards) {
    guards = figureGrains.map((grain) => {
      const distance = Math.hypot((grain.x - face.x) / face.rx, (grain.y - face.y) / face.ry);
      return 0.15 + 0.85 * Math.min(1, Math.max(0, (distance - 0.62) / 0.52));
    });
    faceGuards.set(face, guards);
  }
  for (let i = 0; i < figureGrains.length; i++) {
    const grain = figureGrains[i], guard = guards[i];
    const beat = 0.5 + 0.5 * Math.cos(grain.pick * tau - tilt * 14 + lift * 10 + time * 2.2);
    c.globalAlpha = guard * (0.14 + 0.86 * beat ** 3);
    const radius = w * (0.074 + 0.052 * grain.pick) / 42;
    c.fillStyle = grain.color;
    c.beginPath();
    c.arc(grain.x * w, grain.y * h, radius, 0, tau);
    c.fill();
  }
}
var tau, width2, height2, slopeX, slopeY, rulings, cells, stars, starFoilColors, stardust, figureGrains, faceGuards;
var init_paperDiffraction = __esm({
  "../scene/paperDiffraction.js"() {
    init_thumbnailCanvas();
    init_opalPearl();
    tau = Math.PI * 2;
    width2 = 640;
    height2 = 896;
    slopeX = 0.71 / width2;
    slopeY = -0.71 / height2;
    cells = [];
    for (const [cols, rows2, salt] of [[14, 20, 3], [24, 33, 17]]) {
      for (let j = 0; j < rows2; j++) for (let i = -1; i < cols; i++) {
        if (hash2(i + salt, j + 2) < 0.48) continue;
        cells.push({
          x: (i + j % 2 * 0.43 + 0.19) * width2 / cols,
          y: (j + 0.16) * height2 / rows2,
          w: (0.28 + 0.22 * hash2(i + salt, j + 21)) * width2 / cols,
          h: (0.28 + 0.21 * hash2(i, j + salt)) * height2 / rows2,
          phase: hash2(i + salt, j),
          threshold: 0.61 + 0.2 * hash2(j + salt, i),
          strength: cols === 14 ? 0.45 : 0.32
        });
      }
    }
    stars = [];
    for (let j = 0; j < 13; j++) for (let i = 0; i < 9; i++) {
      if (hash2(i + 5, j) < 0.42) continue;
      stars.push({
        x: (i + 0.18 + 0.59 * hash2(i, j + 2)) * width2 / 9,
        y: (j + 0.22 + 0.55 * hash2(i, j + 3)) * height2 / 13,
        nx: (hash2(i + 3, j) - 0.5) * 1.1,
        ny: (hash2(i + 9, j) - 0.5) * 1.1,
        size: 4.5 + 5 * hash2(i + 1, j + 1)
      });
    }
    starFoilColors = ["#5ff5ff", "#ff77cf", "#ffe873", "#c18bff"];
    stardust = Array.from({ length: 225 }, (_, i) => ({ phase: hash2(i, 71), x: hash2(i, 12) * width2, y: hash2(i, 61) }));
    figureGrains = [];
    for (let y = 0; y < 58; y++) for (let x = 0; x < 42; x++) {
      if (hash2(x + 7, y) < 0.78) continue;
      const pick3 = hash2(x, y + 33);
      figureGrains.push({
        x: (x + 0.23 + 0.54 * hash2(x + 51, y)) / 42,
        y: (y + 0.23 + 0.54 * hash2(x, y + 82)) / 58,
        pick: pick3,
        color: ["#88edff", "#ff95ce", "#ffdc96", "#f5faff"][Math.floor(pick3 * 4)]
      });
    }
    faceGuards = /* @__PURE__ */ new WeakMap();
  }
});

// ../scene/urRegistration.js
var UR_CAST_RISE, UR_SUBJECT_PARALLAX, UR_PORTRAIT_MARGIN, UR_SUBJECT_BLEED, UR_SUBJECT_TRAVEL, UR_SCENE_TRAVEL, UR_SCENE_CROP;
var init_urRegistration = __esm({
  "../scene/urRegistration.js"() {
    init_thumbnailCanvas();
    UR_CAST_RISE = 0.135;
    UR_SUBJECT_PARALLAX = 3.6;
    UR_PORTRAIT_MARGIN = 0.06;
    UR_SUBJECT_BLEED = UR_PORTRAIT_MARGIN * UR_SUBJECT_PARALLAX;
    UR_SUBJECT_TRAVEL = 0.032 * UR_SUBJECT_PARALLAX;
    UR_SCENE_TRAVEL = 0.085;
    UR_SCENE_CROP = 1 / 1.18;
  }
});

// ../scene/urSubjectEtching.js
function registerUrFeatures(source) {
  const tile = analysisCanvas(), w = 160, h = 224;
  tile.width = w;
  tile.height = h;
  const ctx = tile.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(source, 0, 0, w, h);
  const pixels = ctx.getImageData(0, 0, w, h).data;
  const mask = new Uint8Array(w * h), queue = new Int32Array(w * h);
  let best = null;
  for (const floor of [184, 102]) {
    for (let i = 0; i < mask.length; i++) {
      const k = i * 4, r = pixels[k], g = pixels[k + 1], b = pixels[k + 2];
      const red = r - g, yellow = g - b;
      mask[i] = pixels[k + 3] > 180 && r > floor && red > 9 && red < 90 && r - b > 16 && yellow < 0.7 * red + 1 && yellow > -5;
    }
    for (let first = 0; first < mask.length; first++) {
      if (!mask[first]) continue;
      let left = w, right = 0, top = h, bottom = 0, count = 1, sumX = 0, sumY = 0;
      queue[0] = first;
      mask[first] = 0;
      const visit = (i) => {
        if (mask[i]) {
          mask[i] = 0;
          queue[count++] = i;
        }
      };
      for (let j = 0; j < count; j++) {
        const i = queue[j], x2 = i % w, y2 = Math.floor(i / w);
        sumX += x2;
        sumY += y2;
        left = Math.min(left, x2);
        right = Math.max(right, x2);
        top = Math.min(top, y2);
        bottom = Math.max(bottom, y2);
        if (x2 > 0) visit(i - 1);
        if (x2 + 1 < w) visit(i + 1);
        if (y2 > 0) visit(i - w);
        if (y2 + 1 < h) visit(i + w);
      }
      const x = sumX / count / w, y = sumY / count / h;
      if (count < 60 || x < 0.15 || x > 0.85 || y < 0.1 || y > 0.57 || bottom - top > h * 0.4) continue;
      const score = Math.sqrt(count) * Math.exp(-((x - 0.48) ** 2 / 0.13 + (y - 0.32) ** 2 / 0.12));
      if (best && score <= best.score) continue;
      const rx = Math.max(0.057, Math.min(0.205, (right - left + 10) / (2 * w)));
      const ry = Math.max(0.044, Math.min(0.12, (bottom - top + 10) / (2 * h)));
      best = { x: (left + right) * 0.5 / w, y: (top + 0.4 * (bottom - top)) / h, rx, ry, score };
    }
    if (best) break;
  }
  return best || { x: 0.5, y: 0.31, rx: 0.082, ry: 0.057 };
}
function engraveUrSubject(mask, subject) {
  const steps = engraveUrSubjectSteps(mask, subject);
  let step;
  do {
    step = steps.next();
  } while (!step.done);
  return step.value;
}
function engraveUrSubjectAsync(mask, subject, live) {
  return runPrintSteps(engraveUrSubjectSteps(mask, subject), live);
}
function* engraveUrSubjectSteps(mask, subject) {
  const w = mask.width, h = mask.height;
  const c = mask.getContext("2d", { willReadFrequently: true });
  c.clearRect(0, 0, w, h);
  c.drawImage(subject, 0, 0, w, h);
  const image = c.getImageData(0, 0, w, h), pixels = image.data;
  yield;
  const face = registerUrFeatures(subject);
  yield;
  const relief = analysisCanvas();
  relief.width = Math.min(32, w);
  relief.height = Math.round(relief.width * h / w);
  relief.getContext("2d").drawImage(mask, 0, 0, relief.width, relief.height);
  c.clearRect(0, 0, w, h);
  c.drawImage(relief, 0, 0, w, h);
  const soft = c.getImageData(0, 0, w, h).data;
  const phase = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    if (y % 8 === 0) yield;
    for (let x = 0; x < w; x++) {
      const i = y * w + x, p = 4 * i, u = x / w, v = y / h;
      const reliefTone = luma(soft[p], soft[p + 1], soft[p + 2]) / 255;
      phase[i] = 1.3 * Math.sin(5.7 * u + 1.35 * Math.sin(4.6 * v)) + 0.97 * Math.cos(5.2 * v - 2 * u) + 0.49 * reliefTone;
    }
  }
  const step = 0.064;
  for (let y = 0; y < h; y++) {
    if (y % 8 === 0) yield;
    for (let x = 0; x < w; x++) {
      const i = y * w + x, p = i * 4;
      const alpha = pixels[p + 3];
      if (alpha === 0) continue;
      const r = pixels[p], g = pixels[p + 1], b = pixels[p + 2], tone = luma(r, g, b);
      const u = x / w, v = y / h;
      const groove = phase[i];
      const bundle = groove - Math.floor(groove) - 0.5;
      const line2 = Math.round(bundle / step + 1.5);
      pixels[p + 3] = 0;
      if (line2 < 0 || line2 > 3) continue;
      const dx = phase[y * w + Math.min(w - 1, x + 1)] - phase[y * w + Math.max(0, x - 1)];
      const dy = phase[Math.min(h - 1, y + 1) * w + x] - phase[Math.max(0, y - 1) * w + x];
      const slope = Math.max(34e-4, 0.5 * Math.hypot(dx, dy * h / w));
      const offset = (bundle - (line2 - 1.5) * step) / slope;
      const size = w / 640;
      const crest = clamp3(1.08 - Math.abs(offset - 0.52 * size) / (1.05 * size + 0.42));
      const recess = clamp3(1.04 - Math.abs(offset + 0.89 * size) / (0.87 * size + 0.42));
      const coverage = Math.max(crest, recess);
      if (!coverage) continue;
      const taper = clamp3((0.4 + 0.48 * Math.sin(12.1 * u - 8.4 * v + 0.8 * Math.sin(6.2 * v) + Math.floor(groove) * 1.27) - 0.08 * Math.abs(line2 - 1.5)) * 2.1);
      const distance = Math.hypot((u - face.x) / face.rx, (v - face.y) / face.ry);
      const strength = taper * (0.15 + 0.85 * clamp3((distance - 0.62) / 0.52));
      if (strength < 0.018) continue;
      const signedLight = (crest * (15 + 0.17 * Math.min(tone, 255 - tone)) - recess * (13 + 0.2 * tone)) / coverage;
      const hue = 0.5 + 0.5 * Math.sin(5.4 * u + 3.5 * v + 0.48 * line2);
      const red = -40 + 80 * hue, blue = 48 - 18 * hue;
      const green = -(0.213 * red + 0.072 * blue) / 0.715;
      const chroma = 0.38 + 0.53 * crest / coverage;
      pixels[p] = r + signedLight + chroma * red;
      pixels[p + 1] = g + signedLight + chroma * green;
      pixels[p + 2] = b + signedLight + chroma * blue;
      pixels[p + 3] = alpha * strength * coverage;
    }
  }
  c.putImageData(image, 0, 0);
  return face;
}
var clamp3, luma;
var init_urSubjectEtching = __esm({
  "../scene/urSubjectEtching.js"() {
    init_thumbnailCanvas();
    init_resourceBudget();
    clamp3 = (x) => Math.min(1, Math.max(0, x));
    luma = (r, g, b) => 0.213 * r + 0.715 * g + 0.072 * b;
  }
});

// ../scene/urPaperFoil.js
function drawUrSceneReflection(c, tilt, lift, time, hasSubject, face) {
  const scale = 1 / UR_SCENE_CROP;
  c.save();
  c.translate(
    width3 * ((1 - scale) / 2 - tilt * UR_SCENE_TRAVEL * scale),
    height3 * ((1 - scale) / 2 - lift * UR_SCENE_TRAVEL * scale)
  );
  c.scale(scale, scale);
  if (!hasSubject && face) {
    c.save();
    c.beginPath();
    c.ellipse(face.x * width3, (face.y + 0.18) * height3, width3 * 0.24, height3 * 0.46, 0, 0, Math.PI * 2);
    c.clip();
    paperCharacterGlints(c, width3, height3, face, tilt, lift, time);
    c.restore();
    const margins = new Path2D();
    margins.rect(0, 0, width3, height3);
    margins.moveTo((face.x + face.rx) * width3, face.y * height3);
    margins.ellipse(face.x * width3, face.y * height3, face.rx * width3, face.ry * height3, 0, 0, Math.PI * 2);
    c.clip(margins, "evenodd");
  }
  c.globalCompositeOperation = "screen";
  const wash = c.createLinearGradient(0, 0, width3, height3 * 0.73);
  wash.addColorStop(0, "rgba(176,196,226,.12)");
  wash.addColorStop(0.5, "rgba(222,226,236,.16)");
  wash.addColorStop(1, "rgba(172,190,220,.12)");
  c.fillStyle = wash;
  c.fillRect(0, 0, width3, height3);
  paperPlatinumMosaic(c, tilt, lift, time);
  c.globalAlpha *= 0.19;
  brushFoil(c, paperPlatinumSpectrum(c, tilt, lift, time, 0.26));
  c.restore();
}
function createUrEmbossing(plate2, mask, forPaper, face = engraveUrSubject(mask, plate2)) {
  if (!forPaper) return { face };
  const silhouette = document.createElement("canvas");
  silhouette.width = mask.width;
  silhouette.height = mask.height;
  silhouette.getContext("2d").drawImage(plate2, 0, 0, mask.width, mask.height);
  const reflection2 = document.createElement("canvas");
  reflection2.width = mask.width;
  reflection2.height = mask.height;
  const starMask = document.createElement("canvas");
  starMask.width = 160;
  starMask.height = 224;
  const ink = starMask.getContext("2d", { willReadFrequently: true });
  ink.drawImage(plate2, 0, 0, 160, 224);
  const pixels = ink.getImageData(0, 0, 160, 224), src = pixels.data;
  const coverage = new Uint8ClampedArray(160 * 224);
  for (let i = 0; i < coverage.length; i++) coverage[i] = src[i * 4 + 3];
  const alpha = (x, y) => coverage[Math.min(223, Math.max(0, y)) * 160 + Math.min(159, Math.max(0, x))];
  for (let y = 0; y < 224; y++) for (let x = 0; x < 160; x++) {
    const i = (y * 160 + x) * 4, a = alpha(x, y);
    const outside = Math.max(alpha(x - 6, y - 6), alpha(x + 6, y - 6), alpha(x - 6, y + 6), alpha(x + 6, y + 6));
    const inside = Math.min(alpha(x - 3, y), alpha(x + 3, y), alpha(x, y - 3), alpha(x, y + 3));
    const distance = Math.hypot((x / 160 - face.x) / face.rx, (y / 224 - face.y) / face.ry);
    const reserve = 0.15 + 0.85 * Math.min(1, Math.max(0, (distance - 0.62) / 0.52));
    src[i + 3] = Math.max(outside * (1 - a / 255), Math.max(0, a - inside)) * reserve;
  }
  ink.putImageData(pixels, 0, 0);
  return { face, mask, silhouette, reflection: reflection2, starMask, ctx: reflection2.getContext("2d") };
}
function silhouetteLight(c, embossing, dx, dy, ink) {
  const { silhouette, reflection: reflection2, ctx } = embossing;
  const w = silhouette.width, h = silhouette.height;
  ctx.globalCompositeOperation = "copy";
  ctx.drawImage(silhouette, dx * 0.35, dy * 0.35);
  ctx.globalCompositeOperation = "destination-out";
  ctx.drawImage(silhouette, -dx * 0.65, -dy * 0.65);
  ctx.globalCompositeOperation = "source-in";
  ctx.fillStyle = ink;
  ctx.fillRect(0, 0, w, h);
  c.drawImage(reflection2, 0, 0, width3, height3);
}
function drawUrEmbossing(c, embossing, tilt, lift, time, isFoil = false) {
  const { mask, reflection: reflection2, ctx } = embossing;
  const w = mask.width, h = mask.height;
  const lamp = 0.84 + 0.64 * tilt + 0.34 * lift + 0.23 * Math.sin(time * 0.45);
  const dx = 1.1 / w, dy = 0.62 / h, len2 = dx * dx + dy * dy;
  const start = (lamp - 0.49) / len2, end = (lamp + 0.49) / len2;
  const gate = ctx.createLinearGradient(start * dx, start * dy, end * dx, end * dy);
  gate.addColorStop(0, "rgba(0,0,0,.15)");
  gate.addColorStop(0.36 / 0.98, "#000");
  gate.addColorStop(0.62 / 0.98, "#000");
  gate.addColorStop(1, "rgba(0,0,0,.15)");
  ctx.globalCompositeOperation = "copy";
  ctx.drawImage(mask, 0, 0);
  ctx.globalCompositeOperation = "destination-in";
  ctx.fillStyle = gate;
  ctx.fillRect(0, 0, w, h);
  c.save();
  c.globalAlpha *= 0.36;
  c.drawImage(reflection2, 0, 0, width3, height3);
  c.restore();
  const angle = -1.97 - time * 0.33 + tilt * 2.6 + lift * 1.7;
  const radius = Math.max(1, w * 33e-4);
  const x = Math.cos(angle) * radius, y = Math.sin(angle) * radius;
  silhouetteLight(c, embossing, x, y, isFoil ? "#5df5ff9e" : "#e5edf67a");
  silhouetteLight(c, embossing, -x, -y, isFoil ? "#ff79d380" : "#eadcdb4f");
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  paperCharacterGlints(ctx, w, h, embossing.face, tilt, lift, time);
  ctx.restore();
  ctx.globalCompositeOperation = "destination-in";
  ctx.drawImage(embossing.silhouette, 0, 0);
  c.drawImage(reflection2, 0, 0, width3, height3);
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.globalCompositeOperation = "source-over";
  ctx.scale(w / width3, h / height3);
  paperStardust(ctx, time, tilt, isFoil);
  paperStars(ctx, tilt, lift, time, isFoil ? 1.5 : 1.05, isFoil);
  ctx.restore();
  ctx.globalCompositeOperation = "destination-in";
  ctx.drawImage(embossing.starMask, 0, 0, w, h);
  c.drawImage(reflection2, 0, 0, width3, height3);
}
var width3, height3;
var init_urPaperFoil = __esm({
  "../scene/urPaperFoil.js"() {
    init_thumbnailCanvas();
    init_paperDiffraction();
    init_urRegistration();
    init_urSubjectEtching();
    width3 = 640;
    height3 = 896;
  }
});

// ../scene/urBezel.js
function gradient(c, x0, y0, x1, y1, stops) {
  const result = c.createLinearGradient(x0, y0, x1, y1);
  for (const [position, colour] of stops) result.addColorStop(position, colour);
  return result;
}
function stroke2(c, path, colour, weight) {
  c.strokeStyle = colour;
  c.lineWidth = weight;
  c.stroke(path);
}
function urBezelPlate() {
  if (plate) return plate;
  plate = document.createElement("canvas");
  plate.width = width4 * 2;
  plate.height = height4 * 2;
  const c = plate.getContext("2d");
  c.scale(2, 2);
  const aperture2 = new Path2D(opening);
  rim2 = new Path2D(aperture2);
  rim2.rect(0, 0, width4, height4);
  c.save();
  c.clip(rim2, "evenodd");
  c.fillStyle = gradient(c, 0, 0, width4 * 0.94, height4 * 0.67, [
    [0, "#d2e8ed"],
    [0.21, "#f2f6f6"],
    [0.44, "#d7e2ed"],
    [0.64, "#edf3f6"],
    [0.81, "#ccdee4"],
    [1, "#f0f5f4"]
  ]);
  c.fillRect(0, 0, width4, height4);
  c.fillStyle = gradient(c, 0, 0, width4, height4, [[0, "#ffffffd9"], [0.5, "#9db7c461"], [1, "#e6f6f9aa"]]);
  c.fill(new Path2D("M0 0H198L174 10H37L9 36V323L0 339Z M640 896H440L461 886H600L630 859V609L640 588Z"));
  const bevel = gradient(c, 0, 0, width4, height4 * 0.74, [
    [0, "#8299a7"],
    [0.28, "#b7cbd2"],
    [0.48, "#f5faf9"],
    [0.69, "#91a6b8"],
    [1, "#b6cbd1"]
  ]);
  stroke2(c, aperture2, bevel, 9);
  stroke2(c, aperture2, "#f4fafb", 4);
  stroke2(c, aperture2, "#5b7384", 1.6);
  c.restore();
  return plate;
}
function drawUrBezel(c, tilt, lift, time, isFoil = false) {
  urBezelPlate();
  c.save();
  c.clip(rim2, "evenodd");
  c.drawImage(plate, 0, 0, width4, height4);
  const frameTime = time * UR_FRAME_FLOW_RATE;
  for (const [i, band] of UR_FRAME_BANDS.entries()) {
    const strength = i === 0 ? 0.95 : 0.79 + 0.16 * Math.abs(tilt);
    c.fillStyle = paperSpectrum(c, tilt, lift, frameTime, band.outer, band.center, strength, band.inner);
    c.fillRect(0, 0, width4, height4);
  }
  if (isFoil) {
    c.globalCompositeOperation = "screen";
    c.globalAlpha *= 0.36;
    c.fillStyle = paperSpectrum(c, tilt, lift, frameTime * 1.25, 0.42, 0.05, 0.85, 0.1);
    c.fillRect(0, 0, width4, height4);
  }
  c.restore();
  c.save();
  c.clip(rim2, "evenodd");
  stroke2(c, new Path2D(opening), isFoil ? "#bdf7ffd4" : "#f4f6ffb0", isFoil ? 3.5 : 3);
  c.strokeStyle = isFoil ? "#ff9ee0cc" : "#fff9";
  c.lineWidth = isFoil ? 2.4 : 1.8;
  c.strokeRect(0.9, 0.9, width4 - 1.8, height4 - 1.8);
  c.restore();
}
var width4, height4, opening, plate, rim2;
var init_urBezel = __esm({
  "../scene/urBezel.js"() {
    init_thumbnailCanvas();
    init_paperDiffraction();
    init_opalPearl();
    width4 = 640;
    height4 = 896;
    opening = "M51 71H147Q153 71 158 67L182 48Q186 45 192 45H509L528 61H585Q608 61 608 84V780Q608 795 596 804L568 825H488L468 846H66Q32 846 32 811V104Q32 89 42 79Z";
  }
});

// ../scene/statReel.js
function reelDigit(value, place) {
  const whole = Math.floor(value);
  const column = Math.floor(whole / place);
  const offset = (whole + 1) % place === 0 ? value - whole : 0;
  const current = column || place === 1 ? String(column % 10) : "";
  return { current, next: String((column + 1) % 10), offset };
}
var init_statReel = __esm({
  "../scene/statReel.js"() {
    init_thumbnailCanvas();
  }
});

// ../scene/palette.js
var CHROME_YELLOW, PRINT_YELLOW, ELECTRIC_VIOLET, MAGENTA, SERIES_ACCENTS, ARENA_STRIKE_INK;
var init_palette = __esm({
  "../scene/palette.js"() {
    init_thumbnailCanvas();
    CHROME_YELLOW = "#ffc800";
    PRINT_YELLOW = "#fff000";
    ELECTRIC_VIOLET = "#6d38ff";
    MAGENTA = "#e62e8a";
    SERIES_ACCENTS = ["#f5b800", "#e6324b", "#2b66ff", MAGENTA];
    ARENA_STRIKE_INK = {
      hit: "#ffb800",
      dodge: ELECTRIC_VIOLET,
      skill: MAGENTA,
      critical: CHROME_YELLOW,
      burn: SERIES_ACCENTS[1]
    };
  }
});

// ../scene/packTear.js
var packCut, packHeight, packMouthY, packTearTeeth;
var init_packTear = __esm({
  "../scene/packTear.js"() {
    init_thumbnailCanvas();
    packCut = 0.894;
    packHeight = 3.31;
    packMouthY = (packCut - 0.5) * packHeight;
    packTearTeeth = 34;
  }
});

// ../scene/inspectionWarmup.js
var InspectionAssets;
var init_inspectionWarmup = __esm({
  "../scene/inspectionWarmup.js"() {
    init_thumbnailCanvas();
    InspectionAssets = class {
      constructor(budget = 16 * 1024 * 1024, resourceBudget) {
        this.resourceBudget = resourceBudget;
        this.budget = budget;
        this.entries = /* @__PURE__ */ new Map();
        this.bytes = 0;
        this.running = false;
      }
      retain(urls) {
        const wanted = new Set(urls.filter(Boolean));
        for (const [url, entry] of this.entries) if (!wanted.has(url)) {
          entry.controller.abort();
          this.bytes -= entry.blob?.size || 0;
          this.resourceBudget?.delete(entry);
          this.entries.delete(url);
        }
        for (const url of wanted) if (!this.entries.has(url)) {
          this.entries.set(url, { controller: new AbortController(), started: false });
        }
        void this.drain();
      }
      async drain() {
        if (this.running) return;
        this.running = true;
        try {
          for (; ; ) {
            const next = [...this.entries].find(([, entry2]) => !entry2.started);
            if (!next) break;
            const [url, entry] = next;
            entry.started = true;
            entry.promise = this.download(url, entry);
            const blob = await entry.promise;
            if (this.entries.get(url) === entry && blob) {
              entry.blob = blob;
              this.bytes += blob.size;
              this.resourceBudget?.set(entry, blob.size, () => {
                if (this.entries.get(url) !== entry) return;
                this.entries.delete(url);
                this.bytes -= blob.size;
              }, 0);
            }
          }
        } finally {
          this.running = false;
        }
      }
      async download(url, entry) {
        const limit = this.budget - this.bytes;
        if (limit <= 0) return null;
        try {
          const load = globalThis.LinSheGameSDK?.catalogPrints?.artwork;
          if (!load) return null;
          const blob = await load(url, { signal: entry.controller.signal, maxBytes: limit });
          return !entry.controller.signal.aborted && blob instanceof Blob && blob.size <= limit ? blob : null;
        } catch {
          return null;
        }
      }
      take(url) {
        const entry = this.entries.get(url);
        if (!entry?.started) return null;
        this.entries.delete(url);
        this.bytes -= entry.blob?.size || 0;
        this.resourceBudget?.delete(entry);
        return entry.promise;
      }
    };
  }
});

// ../scene/print.js
var print_exports = {};
__export(print_exports, {
  INKS: () => INKS,
  RANKS: () => RANKS,
  TITLES: () => TITLES,
  createKiraHud: () => createKiraHud,
  createPrints: () => createPrints,
  makeCanvas: () => makeCanvas,
  random: () => random,
  rarity: () => rarity,
  seedFor: () => seedFor,
  smallArtwork: () => smallArtwork,
  urNumberUv: () => urNumberUv
});
function cardTitleParts(card) {
  const title = String(card.name || "闪卡");
  const prefix = card.formPrefix || title.match(/^([^·]+型)·/)?.[1] || "";
  const suffix = prefix && title.startsWith(prefix) ? title.slice(prefix.length).replace(/^·/, "") : "";
  return { prefix, name: card.characterName || suffix || title };
}
function rarity(card) {
  return Math.max(0, RANKS.indexOf(card?.rarity));
}
function seedFor(value) {
  let hash3 = 2166136261;
  for (const char of String(value)) hash3 = Math.imul(hash3 ^ char.charCodeAt(0), 16777619);
  return hash3 >>> 0;
}
function random(seed = 871) {
  return () => {
    seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
    return seed / 4294967296;
  };
}
function makeCanvas(width5, height5) {
  const canvas = document.createElement("canvas");
  canvas.width = width5;
  canvas.height = height5;
  return canvas;
}
function smallArtwork(url, display = false) {
  return url?.startsWith("/") || /^\.\/assets\/series-[1-4]\.webp$/.test(url) ? "/api/games/holo-card-arena/ext/thumbnail-art?source=" + encodeURIComponent(url) + (display ? "&display=hd" : "") : "";
}
function printImage(bank, card, url) {
  return bank.get(card.compactArtwork ? smallArtwork(url, card.compactArtwork === "display") || (/^\.\/assets\/street\//.test(url) ? url : "") : url);
}
function rect(c, color, x, y, w, h) {
  c.fillStyle = color;
  c.fillRect(x, y, w, h);
}
function shape(c, points, color) {
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
  c.closePath();
  c.fill();
}
function cut(c, x, y, w, h, color, slant = 12) {
  shape(c, [x + slant, y, x + w, y, x + w - slant, y + h, x, y + h], color);
}
function font(c, size, weight = 700, family = SANS) {
  c.font = weight + " " + size + "px " + family;
}
function type(c, text2, x, y, size, color = WHITE, options = {}) {
  font(c, size, options.weight ?? 800, options.mono ? MONO : SANS);
  c.fillStyle = color;
  c.textAlign = options.align ?? "left";
  c.textBaseline = "alphabetic";
  if (options.width) c.fillText(String(text2 ?? ""), x, y, options.width);
  else c.fillText(String(text2 ?? ""), x, y);
}
function rows(c, value, maxWidth) {
  const result = [];
  let row = "";
  for (const ch of String(value ?? "")) {
    if (ch === "\n" || row && c.measureText(row + ch).width > maxWidth && !/[，。！？、；：”’）]/u.test(ch)) {
      result.push(row);
      row = "";
      if (ch === "\n") continue;
    }
    row += ch;
  }
  if (row) result.push(row);
  return result;
}
function fitParagraph(c, value, w, h, size, weight) {
  let lines, leading;
  do {
    font(c, size, weight);
    lines = rows(c, value, w);
    leading = size * 1.27;
    if (lines.length * leading <= h || size <= 12) break;
    size--;
  } while (size > 0);
  if (lines.length === 2 && !String(value).includes("\n") && c.measureText(lines[1]).width < w * 0.32) {
    const totalWidth = c.measureText(String(value)).width;
    const balanced = rows(c, value, Math.min(w, totalWidth * 0.59));
    if (balanced.length === 2) lines = balanced;
  }
  return { lines, step: Math.min(leading, h / Math.max(1, lines.length)) };
}
function printParagraph(c, { lines, step }, x, y, w, color) {
  c.fillStyle = color;
  c.textAlign = "left";
  c.textBaseline = "top";
  lines.forEach((s, i) => c.fillText(s, x, y + i * step, w));
  c.textBaseline = "alphabetic";
}
function paragraph(c, value, x, y, w, h, size, color, weight = 500) {
  printParagraph(c, fitParagraph(c, value, w, h, size, weight), x, y, w, color);
}
function barcode(c, x, y, w, h, seed, color) {
  const next = random(seed), bars = [];
  let units = 0;
  for (let i = 0; i < 32; i++) {
    const bar = 1 + Math.floor(next() * 4), gap = 1 + Math.floor(next() * 2);
    bars.push([units, bar]);
    units += bar + gap;
  }
  c.fillStyle = color;
  for (const [left, bar] of bars) c.fillRect(x + left * w / units, y, bar * w / units, h);
}
function hazard(c, x, y, w, h, fill2, pitch3 = 17) {
  c.save();
  c.beginPath();
  c.rect(x, y, w, h);
  c.clip();
  for (let i = -h; i < w + h; i += pitch3) cut(c, x + i, y, pitch3 * 0.52 + h * 0.36, h, fill2, h * 0.36);
  c.restore();
}
function dots(c, x, y, w, h, color, spacing = 13) {
  c.fillStyle = color;
  for (let row = 0; row * spacing < h; row++) {
    for (let col = 0; col * spacing < w; col++) {
      const px = col * spacing + row % 2 * spacing * 0.5;
      const radius = 0.8 + 2.3 * (1 - px / w);
      c.beginPath();
      c.arc(x + px, y + row * spacing, Math.max(0.6, radius), 0, Math.PI * 2);
      c.fill();
    }
  }
}
function chrome(c, x, y, w, h) {
  const grad = c.createLinearGradient(x, y, x + w, y + h);
  for (const [pos, color] of [[0, "#666e7a"], [0.21, "#f0f4fb"], [0.34, "#a3acb9"], [0.48, "#737b87"], [0.51, "#d9dfe7"], [0.73, "#f4f6fa"], [1, "#79828f"]]) grad.addColorStop(pos, color);
  return grad;
}
function laminate(c, seed, ink) {
  rect(c, GRAPHITE, 0, 0, WIDTH2, HEIGHT2);
  shape(c, [0, 40, 368, 0, 150, 678, 0, 724], "#292f38");
  shape(c, [640, 190, 640, 850, 251, 896], "#101317");
  const rng = random(seed);
  for (let i = 0; i < 64; i++) {
    const x = rng() * WIDTH2;
    rect(c, "rgba(226,233,246,.055)", x, 0, 0.7, HEIGHT2);
  }
  dots(c, 13, 89, 208, 459, "#e1e8f51a", 16);
  cut(c, 35, 462, 111, 9, ink, 4);
}
function mark(c, x, y, scale, ink, shadow = true) {
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  const upper = [0, 62, 51, 0, 226, 0, 175, 62, 113, 62, 148, 20, 118, 20, 84, 62];
  const lower = [41, 152, 92, 89, 151, 89, 117, 132, 147, 132, 181, 89, 267, 89, 215, 152];
  if (shadow) {
    c.translate(5, 7);
    shape(c, upper, BLACK);
    shape(c, lower, BLACK);
    c.translate(-5, -7);
  }
  shape(c, upper, ink);
  shape(c, lower, ink);
  shape(c, [23, 89, 40, 69, 236, 69, 219, 89], ACID);
  c.restore();
}
function drawCover(c, img, x, y, w, h, vertical = 0.24) {
  if (!img?.width || !img.height) return;
  const scale = Math.max(w / img.width, h / img.height);
  const iw = w / scale, ih = h / scale;
  c.drawImage(img, (img.width - iw) * 0.5, (img.height - ih) * vertical, iw, ih, x, y, w, h);
}
function drawContain(c, img, x, y, w, h) {
  const ratio = Math.min(w / img.width, h / img.height);
  const iw = img.width * ratio, ih = img.height * ratio;
  c.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
}
function statNumber(c, value, roll, x, y, size, color, width5, align = "left") {
  if (roll == null || Number.isInteger(roll)) {
    type(c, value, x, y, size, color, { mono: true, width: width5, align });
    return;
  }
  const digits = String(Math.ceil(roll)).length;
  font(c, size, 800, MONO);
  const advance = Math.min(c.measureText("0").width, width5 / digits);
  const left = x - digits * advance * (align === "right" ? 1 : align === "center" ? 0.5 : 0);
  c.save();
  c.beginPath();
  c.rect(left, y - size * 0.82, digits * advance, size);
  c.clip();
  c.fillStyle = color;
  c.textAlign = "center";
  c.textBaseline = "alphabetic";
  for (let i = 0; i < digits; i++) {
    const { current, next, offset } = reelDigit(roll, 10 ** (digits - i - 1));
    const cx2 = left + (i + 0.5) * advance, baseline = y - offset * size;
    c.fillText(current, cx2, baseline, advance);
    if (offset) c.fillText(next, cx2, baseline + size, advance);
  }
  c.restore();
}
function standardStats(c, atk, hp, foil = false, roll) {
  for (const [x, value, reel] of [[standardAtkX, atk, roll?.atk], [standardHpX, hp, roll?.hp]]) {
    statNumber(c, value ?? 0, reel, x, 769, 42, foil ? opalInk2(c, x - 46, 769) : WHITE, 91, "center");
  }
}
function opalInk2(c, x, y) {
  const ink = c.createLinearGradient(x, y - 28, x + 92, y + 6);
  for (const [stop, tone] of [
    [0, "#88f5ff"],
    [0.24, "#ffffff"],
    [0.48, "#ffe88f"],
    [0.72, "#ebb0ff"],
    [0.88, "#ff93cf"],
    [1, "#ffe6be"]
  ]) ink.addColorStop(stop, tone);
  return ink;
}
function breakDiamonds(c, card, rank, foil = false) {
  const level = Math.min(5, Math.max(0, Number(card.breaks) || 0));
  const fifth = rank < 2 ? 612 - rank * 8 : WIDTH2 - (rank === 4 ? 45 : 31);
  const y = rank < 2 ? 68 + rank * 8 : 86;
  const radius = rank < 2 ? 5.6 : 5.8;
  c.save();
  for (let i = 0; i < 5; i++) {
    const x = fifth - (4 - i) * 16;
    c.beginPath();
    c.moveTo(x, y - radius);
    c.lineTo(x + radius, y);
    c.lineTo(x, y + radius);
    c.lineTo(x - radius, y);
    c.closePath();
    if (i < level) {
      c.fillStyle = foil ? opalInk2(c, x - 28, y) : rank >= 3 ? "#ffe1a8" : "#e2edf9";
      if (level === 5) {
        c.shadowColor = foil ? "#daa6ff" : rank >= 3 ? "#ffe1a8" : "#b8d4ef";
        c.shadowBlur = Math.max(2, 3 * Math.abs(c.getTransform().a));
      }
      c.fill();
      c.strokeStyle = foil ? "#fcf5ff" : "#ffffffaa";
      c.lineWidth = 0.8;
    } else {
      c.strokeStyle = rank < 2 ? "#dbe4f3bf" : "#abbacd99";
      c.lineWidth = rank < 2 ? 1.6 : 1.45;
    }
    c.stroke();
  }
  c.restore();
}
function cardNameLayout(c, name2, rank, foil) {
  const standard = rank < 2;
  const inset = rank === 4 ? 45 : 32;
  const x = standard ? 112 : inset;
  const y = standard ? 766 : 798;
  const size = standard ? 47 : 44;
  const width5 = standard ? 272 : WIDTH2 - inset * 2 - 180;
  font(c, size, 900);
  const measured = c.measureText(name2).width;
  const wraps = standard && (measured > width5 * 1.25 || foil && name2.includes("\n"));
  const wrapped = wraps ? fitParagraph(c, name2, width5, 56, 32, 850) : null;
  const inkWidth = wrapped ? Math.max(...wrapped.lines.map((line2) => c.measureText(line2).width)) : measured;
  return { x, y, size, width: width5, wrapped, inkWidth: Math.min(inkWidth, width5) };
}
function printCardName(c, name2, rank, foil, ink = WHITE, layout = cardNameLayout(c, name2, rank, foil)) {
  const { x, y, size, width: width5, wrapped } = layout;
  if (wrapped) printParagraph(c, wrapped, x, 723, width5, ink);
  else type(c, name2, x, y, size, ink, { weight: 900, width: width5 });
  return layout;
}
function reflectCardName(c, card, rank, time, sweep) {
  if (rank === 0 || !card.isFoil || sweep < 0.96) return;
  const pass = kiraNamePass(time, seedFor(card.id));
  if (pass < 0) return;
  const name2 = cardTitleParts(card).name, layout = cardNameLayout(c, name2, rank, true);
  if (!layout.inkWidth) return;
  const middle = layout.x + (1.84 * pass - 0.42) * layout.inkWidth;
  const radius = layout.inkWidth * 0.34, y = rank < 2 ? 746 : 771.5;
  const ink = c.createLinearGradient(middle - radius, y - radius * 0.24, middle + radius, y + radius * 0.24);
  for (const [stop, color] of [[0, "#66efff00"], [0.22, "#66efff"], [0.38, "#fff5c4"], [0.52, "#c280ff"], [0.76, "#ff87c7"], [1, "#ff87c700"]]) ink.addColorStop(stop, color);
  printCardName(c, name2, rank, true, ink, layout);
}
function flatFoilFace(sheet, card, rank) {
  return (c, tilt, lift, time, sweep = 1) => {
    c.drawImage(sheet, 0, 0, WIDTH2, HEIGHT2);
    reflectCardName(c, card, rank, time, sweep);
  };
}
function fullArtStat(c, value, right, y, foil = false, roll) {
  statNumber(c, value ?? 0, roll, right, y + 2, 29, foil ? opalInk2(c, right - 76, y) : WHITE, 100, "right");
}
function drawKiraHud(c, card, rank, sweep, values, roll) {
  const [atk, hp] = values;
  const foil = sweep >= 0.48;
  if (sweep >= 0.96 && card.breaks >= 5) breakDiamonds(c, card, rank, true);
  if (rank < 2) {
    standardStats(c, atk, hp, foil, roll);
  } else {
    const right = WIDTH2 - (rank === 4 ? 45 : 32);
    fullArtStat(c, atk, right, 803, foil, roll?.atk);
    fullArtStat(c, hp, right, 840, foil, roll?.hp);
  }
}
function drawRevealHud(c, card, rank, sweep, frame2) {
  const level = frame2?.level ?? card.breaks;
  const values = frame2 ? [frame2.atk, frame2.hp] : [rollFoilStat(card, "atk", sweep), rollFoilStat(card, "hp", sweep)];
  const current = { ...card, breaks: level };
  drawKiraHud(c, current, rank, card.isFoil ? sweep : 0, values, frame2?.statRoll);
  if (card.revealInk && !(card.isFoil && sweep >= 0.96 && level === 5)) breakDiamonds(c, current, rank);
}
function drawKiraPaper(c, card, rank, sweep, time, subject = null, tilt = 0, lift = 0) {
  if (sweep <= 0) return;
  c.save();
  clipKiraSweep(c, WIDTH2, HEIGHT2, sweep);
  if (rank === 1) {
    drawTitaniumKiraFoil(c, subject, card.artStatus === "pending", tilt, lift, time);
    const edge = c.createLinearGradient(0, 0, WIDTH2, HEIGHT2 * 0.76);
    edge.addColorStop(0, "#5ef4ff44");
    edge.addColorStop(0.32 + 0.19 * Math.sin(time * 0.63), "#ff78d248");
    edge.addColorStop(0.68, "#ffe77044");
    edge.addColorStop(1, "#9d74ff38");
    c.strokeStyle = edge;
    c.lineWidth = 3;
    c.strokeRect(1.5, 1.5, WIDTH2 - 3, HEIGHT2 - 3);
  }
  if (rank === 2) {
    const rng = random(seedFor(card.id) % 541 + 62);
    const palette = ["#5cf4ff", "#ff75cf", "#ffe870", "#b68aff"];
    for (let i = 0; i < 18; i++) {
      const edge = WIDTH2 * (0.048 + 0.135 * rng());
      const x = i % 2 === 0 ? edge : WIDTH2 - edge;
      const y = 118 + 580 * rng(), radius = 1.6 + 1.5 * rng();
      c.globalAlpha = 0.34 + 0.42 * (0.5 + 0.5 * Math.sin(i * 3.4 + time * 0.95));
      drawKiraStar(c, x, y, radius, palette[i % palette.length]);
    }
  } else if (rank === 3) {
    const rng = random(seedFor(card.id) % 541 + 62);
    const palette = ["#5ff5ff", "#ff73ce", "#ffe86e", "#b88aff"];
    for (let i = 0; i < 22; i++) {
      const x = WIDTH2 * (0.04 + 0.92 * rng()), start = rng(), radius = 1.6 + 2.6 * rng();
      const y = 114 + (start + time * 0.016) % 1 * 570;
      if (x > 182 && x < 452 && y < 435) continue;
      c.globalAlpha = 0.36 + 0.56 * (0.5 + 0.5 * Math.sin(i * 3.4 + time));
      drawKiraStar(c, x, y, radius, palette[i % palette.length]);
    }
  }
  c.restore();
  drawKiraSlash(c, WIDTH2, HEIGHT2, sweep);
}
function createKiraHud(card, rank, width5, sweep) {
  const scale = Math.min(1.6, width5 / WIDTH2);
  const { height: height5, hudHeight, strips, nameStrip } = kiraInkLayout(rank);
  const canvas = makeCanvas(Math.round(WIDTH2 * scale), Math.round(height5 * scale));
  const c = canvas.getContext("2d");
  let nameSpan = [0, 1];
  const printHeight2 = Math.round(hudHeight * canvas.height / height5);
  if (card.isFoil) {
    c.save();
    c.scale(canvas.width / WIDTH2, canvas.height / height5);
    c.translate(0, -nameStrip.offset);
    const { x, inkWidth } = printCardName(c, cardTitleParts(card).name, rank, true);
    nameSpan = [x, inkWidth];
    c.restore();
  }
  let signature;
  function paint2(sweep2, frame2) {
    const values = frame2 ? [frame2.atk, frame2.hp] : [rollFoilStat(card, "atk", sweep2), rollFoilStat(card, "hp", sweep2)];
    const level = frame2?.level ?? card.breaks;
    const roll = frame2?.statRoll;
    const key = [level, ...values, roll && Math.round(roll.atk * 16), roll && Math.round(roll.hp * 16), sweep2 >= 0.48, sweep2 >= 0.96].join(":");
    if (signature === key) return false;
    signature = key;
    c.resetTransform();
    c.clearRect(0, 0, canvas.width, printHeight2);
    for (const { start, end, offset } of strips) {
      c.save();
      c.setTransform(canvas.width / WIDTH2, 0, 0, canvas.height / height5, 0, 0);
      c.beginPath();
      c.rect(0, start - offset, WIDTH2, end - start);
      c.clip();
      c.translate(0, -offset);
      drawRevealHud(c, card, rank, sweep2, frame2);
      c.restore();
    }
    return true;
  }
  paint2(sweep);
  return { canvas, paint: paint2, nameSpan };
}
function gradeCorners(c, card, rank) {
  if (rank === 0) {
    c.strokeStyle = "#fafafa";
    c.lineWidth = 9;
    c.strokeRect(4.5, 4.5, WIDTH2 - 9, HEIGHT2 - 9);
    archiveTrim(c);
  }
  if (!card.revealInk) breakDiamonds(c, card, rank);
}
function standardSkill(c, effect) {
  const text2 = String(effect || ""), width5 = 574, ink = "#d3dbe6";
  if (!text2) return;
  const fallback = () => paragraph(c, text2, 33, 823, width5, 56, 22, ink, 550);
  if (text2.includes("\n")) return fallback();
  font(c, 22, 550);
  let lines = [text2], widest = c.measureText(text2).width;
  if (widest > width5) {
    for (const match of text2.matchAll(/[，；：]|概率|\d+次|(?=并|造成)/gu)) {
      const end = match.index + match[0].length;
      const a = text2.slice(0, end), b = text2.slice(end);
      const span = Math.max(c.measureText(a).width, c.measureText(b).width);
      if (span <= width5 && a.length >= b.length && /[，；：]$/.test(a)) {
        lines = [a, b];
        widest = span;
        break;
      }
      if (span < widest) {
        lines = [a, b];
        widest = span;
      }
    }
    if (widest > width5 * 1.2) return fallback();
  }
  const size = Math.min(22, Math.round(22 * width5 / widest));
  lines.forEach((line2, i) => type(c, line2, 33, 846 + (size - 22) * 0.5 + i * 26, size, ink, { width: width5, weight: 550 }));
}
function StandardCardTemplate(c, card, subject, badge, separateFoil, fibres) {
  const rank = rarity(card), seed = seedFor(card.id || card.name), series = Number(card.seriesId) || 1;
  const offset = rank * 8, accent = rank === 1 ? TITANIUM_ACCENT : ACID;
  const separateStats = separateFoil || card.revealInk;
  const legacyPainting = Boolean(subject && !subject.transparent);
  standardGround(c, card, rank, fibres);
  if (subject) standardPortrait(c, subject, rank);
  else if (rank === 0) mark(c, 172, 234, 1.1, "#667079");
  if (rank === 1 && legacyPainting) insetTitaniumPainting(c);
  if (card.artStatus === "pending") {
    c.save();
    if (rank === 1) clipTitaniumWindow(c);
    rect(c, card.previewUrl ? "#08323d40" : "#071b28bb", 0, 0, WIDTH2, 720);
    for (let i = 110; i < 700; i += 11) rect(c, "rgba(19,236,246,.15)", 0, i, WIDTH2, 1);
    const pct = Math.round(Math.max(0, Math.min(1, Number(card.artProgress) || 0)) * 100);
    const y = 442 - pct * 2.8;
    rect(c, "#11e8ff65", 0, y - 10, WIDTH2, 10);
    rect(c, "#b5ffff", 0, y, WIDTH2, 2);
    cut(c, 30, 454, 250, 59, BLACK);
    barcode(c, 56, 466, 96, 22, seed, ACID);
    type(c, pct + "%", 253, 489, 27, CYAN, { mono: true, align: "right" });
    type(c, "显影中", 59, 506, 12, WHITE);
    c.restore();
  }
  if (rank === 1) shadeTitaniumWindow(c);
  standardPanel(c, rank);
  if (rank === 1) drawTitaniumArmor(c, legacyPainting);
  barcode(c, 22 + offset, 20 + offset, 37, 18, seed, BLACK);
  type(c, "S" + (card.seriesNumber ?? seriesNumber(series)), 64 + offset, 35 + offset, 17, "#3e4b58", { mono: true, width: 30 });
  cut(c, 94 + offset, 19 + offset, 6.5, 20, "#1220317d", 5);
  type(c, card.number || "—", 104 + offset, 36 + offset, 19, BLACK, { mono: true, width: 69 });
  type(c, RANKS[rank], 585 - offset, 47 + offset, 40, BLACK, { align: "center", weight: 900 });
  const { prefix, name: name2 } = cardTitleParts(card);
  cut(c, 29, 725, 74, 54, rank === 1 ? "#0e1721" : "#242a33", 11);
  if (badge) drawContain(c, badge, 26, 703, 80, 80);
  else type(c, classNames[card.classId] || "特殊", 66, 760, 23, WHITE, { align: "center", width: 56 });
  if (prefix) {
    const scale = 1.2;
    font(c, 18 * scale, 850);
    const width5 = Math.min(272, Math.max(89 * scale, c.measureText(prefix).width + 24 * scale));
    cut(c, 113, STANDARD_PREFIX_Y - 13.5 * scale, width5, 27 * scale, rank === 1 ? "#92d5ff" : "#ecf0f5", 8 * scale);
    type(c, prefix, 113 + width5 / 2, STANDARD_PREFIX_Y + 6.5 * scale, 18 * scale, BLACK, { align: "center", width: width5 - 24 * scale, weight: 850 });
  }
  printCardName(c, name2, rank, card.isFoil);
  for (const x of [395, 494]) cut(c, x, 718, 16.5, 57, "#bbcde355", 15);
  type(c, "ATK", standardAtkX, 732, 19, accent, { mono: true, align: "center" });
  type(c, "HP", standardHpX, 732, 19, accent, { mono: true, align: "center" });
  if (!separateStats) standardStats(c, card.atk, card.hp);
  cut(c, 32, 786, 76, 24, "#2a333f", 7);
  type(c, "SKILL", 70, 804, 16, WHITE, { mono: true, align: "center", width: 58 });
  type(c, card.skillName || "—", 119, 809, 27, accent, { width: 490, weight: 850 });
  rect(c, "#acc3de75", 32, STANDARD_SKILL_RULE_Y, 577, 1.5);
  rect(c, accent, 32, STANDARD_SKILL_RULE_Y, 66, 2);
  for (let i = 0; i < 5; i++) cut(c, 570 + i * 7, STANDARD_SKILL_RULE_Y - 4, 4.5, 9, "#b5c4d5be", 3);
  standardSkill(c, card.skillEffect);
  if (rank === 1) silverStamp(c, chrome(c, 0, HEIGHT2, WIDTH2, -HEIGHT2));
  gradeCorners(c, card, rank);
}
function packPrint(c, { id: series, accent, name: name2 }, img) {
  laminate(c, 93 + series, accent);
  rect(c, chrome(c, -94, -70, 940, 990), 0, 0, WIDTH2, HEIGHT2);
  shape(c, [0, 47, 543, 47, 380, 739, 0, 837], BLACK);
  if (img) drawCover(c, img, 9, 89, 622, 720, 0);
  else mark(c, 94, 281, 1.68, chrome(c, 0, 0, 311, 182));
  shape(c, [0, 681, 179, 681, 211, 652, 640, 652, 640, 864, 0, 864], BLACK);
  cut(c, 24, 687, 132, 25, accent, 7);
  type(c, "SERIES " + seriesNumber(series), 39, 706, 18, BLACK, { mono: true });
  type(c, name2, 26, 771, 59, WHITE, { width: 529, weight: 900 });
  type(c, "01 CARD", 33, 810, 21, SILVER, { mono: true });
  barcode(c, 425, 786, 179, 28, series * 79, SILVER);
  rect(c, PRINT_YELLOW, 0, 0, WIDTH2, 91);
  c.strokeStyle = "#391498";
  c.lineWidth = 5;
  c.strokeRect(2.5, 2.5, WIDTH2 - 5, 86);
  rect(c, BLACK, 0, 86, WIDTH2, 5);
  hazard(c, 14, 18, 83, 36, BLACK, 15);
  type(c, "撕开", 117, 53, 30, BLACK);
  type(c, "TEAR   >>>", 602, 52, 24, BLACK, { mono: true, align: "right" });
  for (let i = 0; i < packTearTeeth; i++) rect(c, BLACK, (i + 0.5) * WIDTH2 / packTearTeeth - 4.5, 72, 9, 4);
  rect(c, "#acb4bf", 0, 827, WIDTH2, 69);
  for (let x = 2; x < WIDTH2; x += 7) {
    rect(c, x % 2 ? "#7d8794" : "#d4dce5", x, 832, 2, 61);
  }
}
function drawUrGrade(c, right) {
  const scale = 46 / 37;
  c.save();
  c.translate(right - 45 * scale, 27);
  c.scale(scale, scale);
  c.transform(1, 0, -Math.tan(Math.PI / 18), 1, 0, 0);
  const foil = c.createLinearGradient(-3.1, 6.6, 48.1, 30.4);
  foil.addColorStop(0, "#8cf2e7");
  foil.addColorStop(0.5, "#e7b7ff");
  foil.addColorStop(1, "#f0ff79");
  rect(c, foil, 0, 0, 45, 37);
  const letters = new Path2D(
    "M11.1 11.5H13.6V21.2Q13.6 24.1 16.1 24.1Q18.6 24.1 18.6 21.2V11.5H21.1V21.4Q21.1 26.7 16.1 26.7Q11.1 26.7 11.1 21.4Z M24.1 11.5H29.5Q34.6 11.5 34.6 16.1Q34.6 19 31.7 20.2L34.8 26.4H32.0L29 20.8H26.6V26.4H24.1Z M26.6 13.8V18.3H29.4Q32 18.3 32 16.1Q32 13.8 29.4 13.8Z"
  );
  for (const [offset, color] of [[-0.68, "#397bd2"], [0.68, "#c96643"], [0, "#161a1e"]]) {
    c.save();
    c.translate(offset, 0);
    c.fillStyle = color;
    c.fill(letters, "evenodd");
    c.restore();
  }
  c.restore();
}
function urCaptionShadow() {
  if (urCaptionShade) return urCaptionShade;
  urCaptionShade = makeCanvas(WIDTH2, Math.ceil(HEIGHT2 * 0.22));
  const ctx = urCaptionShade.getContext("2d");
  const h = urCaptionShade.height;
  const vertical = ctx.createLinearGradient(0, 0, 0, h);
  for (const [stop, alpha] of [[0, 0], [0.32, 0.48], [0.86, 0.88], [0.91, 0.84], [0.99, 0]]) {
    vertical.addColorStop(stop, `rgba(10,12,15,${alpha})`);
  }
  ctx.fillStyle = vertical;
  ctx.fillRect(0, 0, WIDTH2, h);
  const margin = ctx.createLinearGradient(0, 0, WIDTH2, 0);
  for (const [stop, alpha] of [[0.018, 0], [0.061, 1], [0.939, 1], [0.982, 0]]) {
    margin.addColorStop(stop, `rgba(0,0,0,${alpha})`);
  }
  ctx.globalCompositeOperation = "destination-in";
  ctx.fillStyle = margin;
  ctx.fillRect(0, 0, WIDTH2, h);
  return urCaptionShade;
}
function drawSRGrade(c, right) {
  const x = right - 84;
  const metal = c.createLinearGradient(x, 23, x + 69, 78);
  for (const [pos, color] of [[0, "#e8f3fa"], [0.37, "#a4b9c9"], [0.56, "#879bab"], [0.81, "#c1d9e6"], [1, "#b1f1ed"]]) {
    metal.addColorStop(pos, color);
  }
  cut(c, x, 27, 88, 46, metal, 13);
  c.strokeStyle = "#bdf9f2";
  c.lineWidth = 1.5;
  c.stroke();
  c.save();
  c.clip();
  c.strokeStyle = "#e8f3fa48";
  c.lineWidth = 0.8;
  c.beginPath();
  for (let y = 25; y < 75; y += 2.6) {
    c.moveTo(x, y);
    c.lineTo(x + 88, y - 3);
  }
  c.stroke();
  rect(c, SR_CYAN, x, 71, 88, 1.6);
  c.restore();
  type(c, "SR", right - 38, 61, 30, "#edf9ff", { align: "center", weight: 900, mono: true });
  type(c, "SR", right - 38, 60, 30, "#121b22", { align: "center", weight: 900, mono: true });
}
function drawSRCaption(c, left, right) {
  const metal = c.createLinearGradient(0, 726, 0, 876);
  metal.addColorStop(0, "#313d4d8a");
  metal.addColorStop(1, "#171f2bb9");
  shape(c, [34, 726, 616, 726, 616, 866, 606, 876, 24, 876, 24, 736], metal);
  c.lineWidth = 1;
  c.strokeStyle = "#9fb2c43e";
  c.stroke();
  rect(c, "#a3b8c7a6", left + 4, 727, right - left - 7, 1);
  rect(c, SR_CYAN, left + 4, 726, 50, 2);
  for (let x = right - 3; x > right - 33; x -= 6) rect(c, "#c0d7e799", x, 729, 1, 4);
  for (const y of [803, 840]) {
    cut(c, right - 152, y - 15, 42, 20, "#17202ad9", 4);
    c.strokeStyle = "#89a1b25e";
    c.lineWidth = 1;
    c.stroke();
  }
}
function drawFullArtNumber(c, card, rank, left) {
  cut(c, left - 5, 29, 154, 37, rank === 2 ? "#17202ad9" : "#0a0c10b8", 8);
  if (rank === 2) {
    c.lineWidth = 1.15;
    c.strokeStyle = "#9fb2c4b8";
    c.stroke();
    c.strokeStyle = SR_CYAN;
    c.beginPath();
    c.moveTo(left - 3, 53);
    c.lineTo(left + 3, 29);
    c.lineTo(left + 39, 29);
    c.stroke();
  }
  barcode(c, left + 8, 41, 36, 12, seedFor(card.id || card.name), "#e9edf2");
  type(c, card.number || "—", left + 53, 55, 17, WHITE, { mono: true, width: 85 });
}
function createUrNumberPlate(card, size) {
  const { x, y, width: width5, height: height5 } = urNumberBounds;
  const plate2 = makeCanvas(Math.ceil(size * width5 / WIDTH2), Math.ceil(size * height5 / WIDTH2));
  const c = plate2.getContext("2d");
  c.scale(plate2.width / width5, plate2.height / height5);
  c.translate(-x, -y);
  drawFullArtNumber(c, card, 4, 45);
  return plate2;
}
function fullArtHUD(c, card, rank) {
  const left = rank === 4 ? 45 : 32, right = WIDTH2 - left;
  const ink = "#e5ff00";
  if (rank === 4) c.drawImage(urCaptionShadow(), 0, HEIGHT2 * 0.78, WIDTH2, HEIGHT2 * 0.22);
  else {
    const scrim = c.createLinearGradient(0, HEIGHT2 * 0.78, 0, HEIGHT2);
    scrim.addColorStop(0, "rgba(10,12,15,0)");
    scrim.addColorStop(0.32, rank === 2 ? "#151d2852" : "rgba(10,12,15,.48)");
    scrim.addColorStop(1, rank === 2 ? "#101823bf" : "rgba(10,12,15,.88)");
    rect(c, scrim, 0, HEIGHT2 * 0.78, WIDTH2, HEIGHT2 * 0.22);
    drawFullArtNumber(c, card, rank, left);
  }
  if (rank === 4) {
    drawUrGrade(c, right + 4);
  } else if (rank === 3) {
    type(c, "SSR", right - 38, 60, 30, "#23152b", { align: "center", weight: 900, mono: true });
  } else {
    drawSRGrade(c, right);
  }
  if (!card.revealInk) breakDiamonds(c, card, rank);
  if (rank === 2) {
    drawSRCaption(c, left, right);
  } else if (rank === 3) {
    cut(c, left - 11, 724, right - left + 22, 140, "#bcd7d916", 12);
  }
  c.save();
  c.shadowColor = "#040509";
  c.shadowBlur = 5;
  const { prefix, name: name2 } = cardTitleParts(card);
  type(c, [prefix, classNames[card.classId]].filter(Boolean).join("  /  "), left, 751, 16, ink, { width: 295 });
  printCardName(c, name2, rank, card.isFoil);
  type(c, card.skillName || "", left, 831, 23, WHITE, { width: right - left - 176 });
  paragraph(c, card.skillEffect || "", left, 843, right - left - 174, 31, 16, "#ebeff4", 600);
  for (const [i, [label, value]] of [["ATK", card.atk], ["HP", card.hp]].entries()) {
    const y = 803 + i * 37;
    type(c, label, right - 145, y, 15, ink, { mono: true });
    if (!card.isFoil && !card.revealInk) fullArtStat(c, value, right, y);
  }
  if (card.artStatus === "pending") {
    type(c, "显影 " + Math.round(100 * (card.artProgress || 0)) + "%", left, 93, 17, WHITE, { mono: true });
  }
  c.restore();
}
function technicalGround(c, accent) {
  rect(c, "#0e141c", 0, 0, WIDTH2, HEIGHT2);
  const glow = c.createRadialGradient(402, 302, 9, 402, 302, 640);
  glow.addColorStop(0, accent + "a3");
  glow.addColorStop(1, accent + "03");
  rect(c, glow, 0, 0, WIDTH2, HEIGHT2);
  c.lineWidth = 1;
  c.strokeStyle = "#dff4fc2e";
  c.beginPath();
  for (let x = -680; x <= WIDTH2; x += 49) {
    c.moveTo(x, 0);
    c.lineTo(x + 670, HEIGHT2);
  }
  for (let y = 55; y < HEIGHT2; y += 55) {
    c.moveTo(0, y);
    c.lineTo(WIDTH2, y);
  }
  c.stroke();
  shape(c, [0, 107, 130, 0, 308, 0, 0, 374], accent + "42");
  shape(c, [0, 513, 483, 0, 506, 0, 0, 560], "#caf9fa26");
  dots(c, 6, 248, 145, 410, "#e5f6ff51", 11);
}
function printContext(canvas) {
  const c = canvas.getContext("2d");
  c.imageSmoothingQuality = "high";
  c.setTransform(canvas.width / WIDTH2, 0, 0, canvas.height / HEIGHT2, 0, 0);
  return c;
}
function FullArtCardTemplate(bank, card, size, kind, onChange, stored, { compactBattle = false, thumbnail = false } = {}) {
  const rank = rarity(card), series = Math.max(1, Number(card.seriesId) || 1);
  const canvas = (width5 = size) => makeCanvas(width5, Math.ceil(width5 * HEIGHT2 / WIDTH2));
  const layeredOutput = kind === "layers", inspect = kind === "inspect-front";
  const flatReveal = kind === "flat-reveal-front", flat = kind === "flat-front" || flatReveal;
  const fallbackScene = card.seriesArt || "./assets/series-" + ((series - 1) % 4 + 1) + ".webp";
  const original2 = card.artUrl || "";
  const legacyScene = !card.artLayout && (card.artStatus === "ready" || original2.includes("/game-media/"));
  const composed = card.artLayout === "scene" || legacyScene || rank === 3 && card.previewUrl && card.artLayout !== "layered";
  const separate = rank === 2 || !composed;
  const resident = original2 === fallbackScene ? "" : original2;
  const figureUrl = separate ? card.sceneSubjectUrl || card.cutoutUrl || (!card.artLayout || rank === 2 ? resident : "") : "";
  const sceneUrl = rank === 2 ? "" : !card.compactArtwork && card.previewUrl || (card.artLayout || composed ? original2 : fallbackScene);
  let accent = rank === 2 ? "#657785" : card.seriesAccent || SERIES_COLOR[(series - 1) % 4];
  const artWidth = Math.min(size, 2048);
  const subjectWidth = rank === 4 ? Math.min(Math.max(2048, size), Math.ceil(artWidth * (1 + 2 * UR_SUBJECT_BLEED) / (1 + 2 * UR_PORTRAIT_MARGIN))) : artWidth;
  const layers = stored ? { ...stored.images, featureCenter: stored.meta.featureCenter } : !flat && (layeredOutput || inspect || rank >= 3) ? {
    hud: canvas(),
    subject: figureUrl ? canvas(subjectWidth) : makeCanvas(1, 1),
    subjectFoil: rank === 4 ? figureUrl && !compactBattle ? canvas(Math.min(640, artWidth)) : makeCanvas(1, 1) : null,
    ssrGuide: rank === 3 ? createSsrGuide() : null,
    scene: rank > 2 || inspect ? canvas(artWidth) : null,
    accentColor: accent
  } : null;
  const sheet = stored || layeredOutput ? layers.hud : canvas();
  const numberPlate = rank === 4 ? createUrNumberPlate(card, size) : null;
  if (layers && numberPlate) layers.numberPlate = numberPlate;
  if (layers && !stored) fullArtHUD(printContext(layers.hud), card, rank);
  let live = true, sceneArt = null, figure = null;
  let embossing = null;
  let faceCenter = { x: 0.5, y: 0.25 };
  const seed = seedFor(card.id);
  function ground(c) {
    if (rank === 4 && figure && !figure.transparent) drawCover(c, figure.image, 0, 0, WIDTH2, HEIGHT2, 0.12);
    else if (rank === 2) printSRDisc(c, WIDTH2, HEIGHT2, accent, seed);
    else if (sceneArt) drawCover(c, sceneArt, 0, 0, WIDTH2, HEIGHT2, 0.12);
    else technicalGround(c, accent);
    if (rank === 3 && figure && !figure.transparent) {
      drawSubject(c, figure, 35, 30, WIDTH2 - 70, HEIGHT2 * 1.02);
    }
  }
  function portrait(c) {
    if (!figure || rank === 3 && !figure.transparent) return;
    if (rank === 4) {
      if (figure.transparent) {
        const margin2 = UR_PORTRAIT_MARGIN;
        const top = HEIGHT2 * 0.03;
        drawBreakoutSubject(c, figure, -WIDTH2 * margin2, top, WIDTH2 * (1 + 2 * margin2), HEIGHT2 * (1 + margin2) - top);
      }
      return;
    }
    const margin = figure.transparent ? 0 : 35;
    drawSubject(c, figure, margin, 30, WIDTH2 - 2 * margin, HEIGHT2 * 1.02, rank === 2 ? SR_SUBJECT_TOP : void 0);
  }
  function drawPaper(c, tilt = 0, lift = 0, time = 0, sweep = 1, frame2) {
    const rise = rank === 4 && figure?.transparent ? (frame2?.portraitLift || 0) * UR_CAST_RISE : 0;
    if (rank === 4) {
      const room = (1 - UR_SCENE_CROP) / (2 * UR_SCENE_TRAVEL);
      tilt = Math.max(-room, Math.min(room, tilt));
      lift = Math.max(-room, Math.min(room, lift));
    }
    c.save();
    c.beginPath();
    c.rect(0, 0, WIDTH2, HEIGHT2);
    c.clip();
    if (layers?.scene) {
      if (rank === 4) {
        const scale = 1 / UR_SCENE_CROP;
        c.drawImage(
          layers.scene,
          WIDTH2 * ((1 - scale) / 2 - tilt * UR_SCENE_TRAVEL * scale),
          HEIGHT2 * ((1 - scale) / 2 - lift * UR_SCENE_TRAVEL * scale),
          WIDTH2 * scale,
          HEIGHT2 * scale
        );
      } else if (rank === 3 && figure?.transparent) {
        const x = Math.min(0.04, Math.max(-0.04, tilt * 0.04)), y = Math.min(0.04, Math.max(-0.04, lift * 0.04));
        c.drawImage(layers.scene, WIDTH2 * x, HEIGHT2 * y, WIDTH2, HEIGHT2);
      } else {
        const depth = rank === 2 ? 7 : 0;
        c.drawImage(layers.scene, -depth * (1 + tilt), -depth * (1 + lift), WIDTH2 + 2 * depth, HEIGHT2 + 2 * depth);
      }
    } else ground(c);
    if (rank === 2) {
      reflectSRDisc(c, WIDTH2, HEIGHT2, accent, seed, tilt, lift);
      if (card.isFoil && sweep > 0) {
        c.save();
        clipKiraSweep(c, WIDTH2, HEIGHT2, sweep);
        reflectSRDisc(c, WIDTH2, HEIGHT2, accent, seed, tilt, lift, true);
        c.restore();
      }
      drawSRFrame(c, WIDTH2, HEIGHT2, tilt, lift, time, card.isFoil, sweep);
    } else if (rank === 4) {
      const activeFoil = card.isFoil ? sweep : 0;
      if (!flat) drawUrSceneReflection(c, tilt, lift, time, figure?.transparent, layers.featureCenter);
      drawUrBezel(c, tilt, lift, time, activeFoil > 0);
      const { x, y, width: width5, height: height5 } = urNumberBounds;
      c.drawImage(numberPlate, x, y, width5, height5);
    } else {
      const activeFoil = Boolean(card.isFoil && sweep > 0);
      if (!flat) drawSsrAtmosphere(c, time, tilt, lift, faceCenter, activeFoil);
      drawSsrFrame(c, tilt, lift, time, activeFoil);
    }
    if (rise) {
      c.restore();
      c.save();
      c.beginPath();
      c.rect(0, -HEIGHT2 * rise, WIDTH2, HEIGHT2 * (1 + rise));
      c.clip();
    }
    c.save();
    if (rank === 2 && figure?.transparent) {
      const scale = c.getTransform().a;
      c.shadowColor = "#080e19a6";
      c.shadowOffsetX = -(6 + 5 * tilt) * scale;
      c.shadowOffsetY = -(4 - 5 * lift) * scale;
      c.shadowBlur = 11 * scale;
    }
    if (figure) {
      if (flat) portrait(c);
      else if (rank === 4) {
        c.translate(WIDTH2 * (UR_SUBJECT_TRAVEL * tilt - UR_SUBJECT_BLEED), HEIGHT2 * (UR_SUBJECT_TRAVEL * lift - UR_SUBJECT_BLEED - rise));
        c.scale(1 + 2 * UR_SUBJECT_BLEED, 1 + 2 * UR_SUBJECT_BLEED);
        c.save();
        c.shadowColor = "rgba(41,43,66,.24)";
        c.shadowBlur = layers.subject.width * 9e-3;
        c.shadowOffsetX = (7e-3 - tilt * 0.024) * c.canvas.width;
        c.shadowOffsetY = (9e-3 - lift * 0.024) * c.canvas.height + rise * HEIGHT2 * c.getTransform().d * 0.24;
        c.drawImage(layers.subject, 0, 0, WIDTH2, HEIGHT2);
        c.restore();
        if (embossing) drawUrEmbossing(c, embossing, tilt, lift, time, Boolean(card.isFoil && sweep > 0));
      } else if (rank === 3 && figure.transparent) {
        c.shadowColor = "#ddbb7f";
        c.shadowBlur = 2;
        c.drawImage(layers.subject, -WIDTH2 * tilt * 0.02, -HEIGHT2 * lift * 0.02, WIDTH2, HEIGHT2);
      } else if (layers) c.drawImage(layers.subject, 0, 0, WIDTH2, HEIGHT2);
      else portrait(c);
    }
    c.restore();
    if (rank === 3) drawSsrFittings(c, time, tilt);
    if (layers) c.drawImage(layers.hud, 0, 0, WIDTH2, HEIGHT2);
    else fullArtHUD(c, card, rank);
    if (!flatReveal && card.isFoil) drawKiraPaper(c, card, rank, sweep, time);
    if (!flatReveal && (card.isFoil || card.revealInk)) drawRevealHud(c, card, rank, sweep, frame2);
    reflectCardName(c, card, rank, time, sweep);
    if (rank === 3 && !flat) drawSsrIridescence(c, tilt, lift, time, card.isFoil ? sweep : 0);
    c.restore();
  }
  function paint2(drawFace = true) {
    if (layers) {
      layers.accentColor = accent;
      layers.hasSubject = Boolean(figure?.transparent);
      if (layers.scene) ground(printContext(layers.scene));
      if (figure) {
        const c = printContext(layers.subject);
        c.clearRect(0, 0, WIDTH2, HEIGHT2);
        c.save();
        if (rank === 4) {
          const scale = 1 / (1 + 2 * UR_SUBJECT_BLEED);
          c.scale(scale, scale);
          c.translate(WIDTH2 * UR_SUBJECT_BLEED, HEIGHT2 * UR_SUBJECT_BLEED);
        }
        portrait(c);
        c.restore();
      }
    }
    if (drawFace && !layeredOutput) drawPaper(printContext(sheet));
  }
  if (stored) {
    figure = stored.meta.hasFigure ? { transparent: stored.meta.transparent } : null;
    faceCenter = stored.meta.faceCenter;
    if (layers.mask) {
      const reflection2 = makeCanvas(layers.mask.width, layers.mask.height);
      embossing = { ...layers, face: layers.featureCenter, reflection: reflection2, ctx: reflection2.getContext("2d") };
    }
    return {
      canvas: sheet,
      drawPaper,
      get bytes() {
        return canvasBytes([sheet, ...Object.values(layers), ...Object.values(embossing || {})]);
      },
      dispose() {
      }
    };
  }
  const assets = [];
  paint2();
  if (figureUrl) assets.push(printImage(bank, card, figureUrl).then(async (image) => {
    if (!live) return;
    let subject = subjectArt(image, figureUrl === card.fallbackPortrait);
    if (!subject && rank === 2 && resident && resident !== figureUrl) {
      subject = subjectArt(await printImage(bank, card, resident), resident === card.fallbackPortrait);
    }
    if (rank >= 3 && !subject?.transparent && card.cutoutUrl && card.cutoutUrl !== figureUrl) {
      const standing = subjectArt(await printImage(bank, card, card.cutoutUrl), card.cutoutUrl === card.fallbackPortrait);
      if (standing?.transparent) subject = standing;
    }
    if (!live || !subject) return;
    figure = subject;
    accent = (rank === 2 ? figure.discAccent : figure.accent) || accent;
    if (!thumbnail) paint2();
    onChange();
    return Boolean(image);
  }));
  if (rank > 2) assets.push(printImage(bank, card, sceneUrl || fallbackScene).then(async (image) => {
    const preferred = Boolean(image);
    if (!image && live && card.previewUrl && original2) image = await printImage(bank, card, original2);
    if (!image && live && sceneUrl !== fallbackScene) image = await printImage(bank, card, fallbackScene);
    if (!live || !image) return;
    sceneArt = image;
    if (!thumbnail) paint2();
    onChange();
    return preferred;
  }));
  const paperFace = flatReveal ? flatRevealFace(sheet, card, rank) : !flat && (inspect || rank >= 3 && !layeredOutput) ? drawPaper : kind === "front" && card.isFoil ? flatFoilFace(sheet, card, rank) : null;
  const registration = Promise.all(assets).then(async (loaded) => {
    if (!live) return loaded;
    const needsRegistration = layers && rank >= 3 && (figure || sceneArt);
    if (thumbnail) paint2(!needsRegistration);
    if (!needsRegistration) return loaded;
    if (compactBattle) {
      figure = figure ? { transparent: figure.transparent } : null;
      sceneArt = null;
      return loaded;
    }
    const key = JSON.stringify([
      rank,
      size,
      subjectWidth,
      sceneUrl,
      figureUrl,
      card.cutoutUrl,
      card.fallbackPortrait,
      Boolean(figure?.transparent)
    ]);
    const cached = bank.findAnalysis(key);
    const copy = (source) => {
      const result = makeCanvas(source.width, source.height);
      result.getContext("2d").drawImage(source, 0, 0);
      return result;
    };
    if (rank === 3) {
      if (cached) {
        layers.ssrGuide.getContext("2d").drawImage(cached.guide, 0, 0);
        faceCenter = cached.face;
      } else {
        faceCenter = await bank.analyze(
          "ssr",
          layers.ssrGuide,
          figure?.transparent ? layers.subject : layers.scene,
          !!figure?.transparent,
          () => live
        );
        if (live && faceCenter) bank.rememberAnalysis(key, { guide: copy(layers.ssrGuide), face: faceCenter });
      }
    } else if (figure?.transparent) {
      let face = cached?.face;
      if (cached) layers.subjectFoil.getContext("2d").drawImage(cached.mask, 0, 0);
      else {
        face = await bank.analyze("ur", layers.subjectFoil, layers.subject, false, () => live);
        if (live && face) bank.rememberAnalysis(key, { mask: copy(layers.subjectFoil), face });
      }
      if (live && face) {
        embossing = createUrEmbossing(layers.subject, layers.subjectFoil, !layeredOutput, face);
        layers.featureCenter = face;
      }
    } else {
      layers.featureCenter = cached?.face || registerUrFeatures(layers.scene);
      if (!cached) bank.rememberAnalysis(key, { face: layers.featureCenter });
    }
    if (live) {
      if (!layeredOutput) drawPaper(printContext(sheet));
      onChange();
      figure = figure ? { transparent: figure.transparent } : null;
      sceneArt = null;
    }
    return loaded;
  });
  const ready = () => registration;
  async function snapshot() {
    if (!(await ready()).every(Boolean) || !live) return null;
    if (flat || rank < 3) return { images: { face: sheet } };
    const images = { scene: layers.scene, hud: layers.hud };
    if (figure) images.subject = layers.subject;
    if (embossing) Object.assign(images, { mask: embossing.mask, silhouette: embossing.silhouette, starMask: embossing.starMask });
    return { images, meta: { hasFigure: !!figure, transparent: !!figure?.transparent, faceCenter, featureCenter: layers.featureCenter } };
  }
  return {
    canvas: sheet,
    layers,
    drawPaper: paperFace,
    ready,
    snapshot,
    get bytes() {
      return canvasBytes([sheet, ...Object.values(layers || {}), ...Object.values(embossing || {})]);
    },
    dispose() {
      live = false;
      figure = sceneArt = null;
    }
  };
}
function flatRevealFace(sheet, card, rank) {
  return (c, tilt, lift, time, sweep = 1, frame2) => {
    c.drawImage(sheet, 0, 0, WIDTH2, HEIGHT2);
    if (card.isFoil && sweep > 0 && sweep < 1) drawKiraSlash(c, WIDTH2, HEIGHT2, sweep);
    drawRevealHud(c, card, rank, sweep, frame2);
  };
}
function createPrints({ loadImage, imageBudget, resourceBudget } = {}) {
  const bank = new ImageBank(loadImage, imageBudget, resourceBudget);
  let fibres;
  const backMasks = /* @__PURE__ */ new Map();
  const backPlates = /* @__PURE__ */ new Map();
  return {
    anisotropy: 1,
    ready: () => bank.ready(),
    get loading() {
      return bank.pending.size > 0;
    },
    prefetchArtwork(cards) {
      bank.prefetch([...new Set(cards.flatMap((card) => [
        card.previewUrl,
        card.artUrl,
        card.sceneSubjectUrl,
        card.cutoutUrl
      ]).filter(Boolean))]);
    },
    inspectionBytes(card, size) {
      const pixels = (width5) => width5 * Math.ceil(width5 * HEIGHT2 / WIDTH2) * 4;
      const rank = rarity(card), artWidth = Math.min(size, 2048);
      const subjectWidth = rank === 4 ? Math.min(Math.max(2048, size), Math.ceil(artWidth * (1 + 2 * UR_SUBJECT_BLEED) / (1 + 2 * UR_PORTRAIT_MARGIN))) : artWidth;
      return pixels(size) * 2 + (rank >= 2 ? pixels(subjectWidth) + pixels(artWidth) : pixels(Math.min(size, 1024))) + 12 * 1024 * 1024;
    },
    detailWidth: 1024,
    tableWidth: 512,
    backMask(rank) {
      if (!backMasks.has(rank)) backMasks.set(rank, makeBackMask(rank));
      return backMasks.get(rank);
    },
    sheet(...args) {
      const sheet = this.makeSheet(...args);
      if (sheet.ready && !args[5]?.speculative) {
        const work = Promise.resolve(sheet.ready());
        bank.pending.add(work);
        work.then(() => bank.pending.delete(work), () => bank.pending.delete(work));
      }
      return sheet;
    },
    makeSheet(kind, data = {}, width5 = 1024, onChange = () => {
    }, stored, options) {
      const sourceBank = options?.speculative ? {
        get: (url) => bank.get(url, true),
        findAnalysis: (key) => bank.findAnalysis(key),
        rememberAnalysis: (key, value) => bank.rememberAnalysis(key, value),
        analyze: (...args) => bank.analyze(...args)
      } : bank;
      const isFront = ["front", "flat-front", "flat-reveal-front", "layers", "inspect-front", "webgl-front"].includes(kind);
      const size = Math.max(128, Math.round(width5));
      if (stored?.images.face) {
        const face = stored.images.face;
        const sheet2 = makeCanvas(face.width, face.height);
        sheet2.getContext("2d").drawImage(face, 0, 0);
        return {
          canvas: sheet2,
          drawPaper: flatFoilFace(sheet2, data, rarity(data)),
          get bytes() {
            return canvasBytes([sheet2]);
          },
          dispose() {
          }
        };
      }
      if (isFront && !data.mystery && rarity(data) >= 2) {
        return FullArtCardTemplate(sourceBank, data, size, kind, onChange, stored, options);
      }
      const rank = rarity(data);
      const foil = !!(isFront && !data.mystery && data.isFoil);
      const inspect = kind === "inspect-front";
      const flatReveal = kind === "flat-reveal-front";
      const archiveFoil = rank === 0 && foil && kind !== "flat-front" && !flatReveal;
      const glSpot = kind === "webgl-front" && (rank === 1 || archiveFoil) && !data.mystery;
      const separateFoil = foil && (inspect || kind === "webgl-front" || flatReveal);
      if (isFront) kind = data.mystery ? "hidden" : "front";
      if (kind === "back" || kind === "hidden") {
        const rank2 = kind === "hidden" || data.mystery ? 0 : rarity(data);
        let plate2 = backPlates.get(rank2);
        if (!plate2 || plate2.width < size) {
          plate2 = makeCanvas(size, Math.ceil(size * HEIGHT2 / WIDTH2));
          const ink = plate2.getContext("2d", { alpha: false });
          ink.scale(plate2.width / WIDTH2, plate2.height / HEIGHT2);
          drawCardBack(ink, rank2);
          backPlates.set(rank2, plate2);
        }
        return { canvas: plate2, dispose() {
        } };
      }
      const sheet = makeCanvas(size, Math.ceil(size * HEIGHT2 / WIDTH2));
      const c = sheet.getContext("2d", { alpha: false });
      if (data.compactArtwork === "display") c.imageSmoothingQuality = "high";
      const spotWidth = Math.min(size, 1024);
      const makeSpot = () => makeCanvas(spotWidth, Math.round(spotWidth * HEIGHT2 / WIDTH2));
      let spot = glSpot || archiveFoil ? makeSpot() : null, reflection2 = null, reflectionShift = null;
      let live = true, art = null, subject = null, emblem2 = null;
      const series = Math.max(1, Number(data.seriesId) || 1);
      const pack = kind === "pack" ? data.packSeries || seriesInfo(series) : null;
      function foilOverprint(ctx, time, sweep, frame2, tilt = 0, lift = 0) {
        if (archiveFoil && sweep > 0) {
          const shift = Math.round((tilt * 0.93 - lift * 0.46) * 640);
          if (reflectionShift !== shift) {
            reflection2 ??= makeSpot();
            const coat = reflection2.getContext("2d");
            coat.setTransform(reflection2.width / WIDTH2, 0, 0, reflection2.height / HEIGHT2, 0, 0);
            coat.clearRect(0, 0, WIDTH2, HEIGHT2);
            drawArchiveFoil(coat, tilt, lift);
            coat.globalCompositeOperation = "destination-in";
            coat.drawImage(spot, 0, 0, WIDTH2, HEIGHT2);
            coat.globalCompositeOperation = "source-over";
            reflectionShift = shift;
          }
          ctx.save();
          clipKiraSweep(ctx, WIDTH2, HEIGHT2, sweep);
          ctx.drawImage(reflection2, 0, 0, WIDTH2, HEIGHT2);
          ctx.restore();
        }
        if (foil) drawKiraPaper(ctx, data, rank, sweep, time, subject, tilt, lift);
        drawRevealHud(ctx, data, rank, sweep, frame2);
      }
      const paint2 = () => {
        if (!live) return;
        c.setTransform(sheet.width / WIDTH2, 0, 0, sheet.height / HEIGHT2, 0, 0);
        if (pack) packPrint(c, pack, art);
        else {
          if (rank === 0) fibres ??= paperFibres(c);
          StandardCardTemplate(c, data, subject, emblem2, foil, fibres);
          if (spot) {
            if (archiveFoil) paintArchiveFoilArea(spot, subject, data.artStatus === "pending");
            else paintSpotPlate(spot, subject, data.artStatus === "pending", inspect);
            reflectionShift = null;
          }
          if (foil && !separateFoil) foilOverprint(c, 0, 1);
        }
      };
      paint2();
      const assets = [];
      if (kind === "pack" || kind === "front") {
        const seriesPlate = "./assets/series-" + series + ".webp";
        const resident = data.artUrl !== seriesPlate ? data.artUrl : "";
        const target = pack ? pack.coverUrl : data.cutoutUrl || resident;
        const update = () => {
          if (live) {
            paint2();
            onChange();
          }
        };
        assets.push(printImage(sourceBank, data, target).then(async (image) => {
          const preferred = !target || Boolean(image);
          const source = !image && live && kind === "front" && resident ? resident : target;
          if (source !== target) image = await printImage(sourceBank, data, source);
          if (live && image) {
            if (kind === "pack") art = image;
            else subject = subjectArt(image, source === data.fallbackPortrait);
            update();
          }
          return preferred;
        }));
        if (kind === "front" && classNames[data.classId]) {
          assets.push(sourceBank.get("./assets/street/" + data.classId + ".png").then((image) => {
            if (live && image) {
              emblem2 = image;
              update();
            }
            return Boolean(image);
          }));
        }
      }
      const drawPaper = flatReveal ? flatRevealFace(sheet, data, rank) : inspect && (rank === 1 || foil || data.revealInk) ? (ctx, tilt, lift, time, sweep = 1, frame2) => {
        ctx.drawImage(sheet, 0, 0, WIDTH2, HEIGHT2);
        if (rank === 1) {
          if (!spot) {
            spot = makeSpot();
            reflection2 = makeSpot();
            paintSpotPlate(spot, subject, data.artStatus === "pending", true);
          }
          const shift = Math.round(-tilt * 474 + lift * 245);
          if (shift !== reflectionShift) {
            reflectStandardFront(spot, reflection2, shift, Boolean(subject && !subject.transparent));
            reflectionShift = shift;
          }
          ctx.drawImage(reflection2, 0, 0, WIDTH2, HEIGHT2);
        }
        if (foil || data.revealInk) foilOverprint(ctx, time, sweep, frame2, tilt, lift);
        reflectCardName(ctx, data, rank, time, sweep);
      } : foil && !separateFoil ? flatFoilFace(sheet, data, rank) : null;
      const ready = () => Promise.all(assets);
      async function snapshot() {
        return (await ready()).every(Boolean) && live ? { images: { face: sheet } } : null;
      }
      return { canvas: sheet, spotPlate: glSpot ? spot : null, drawPaper, ready, snapshot, dispose() {
        live = false;
        spot = reflection2 = null;
      } };
    },
    dispose() {
      backPlates.clear();
      backMasks.clear();
      bank.dispose();
      fibres = null;
    }
  };
}
var RANKS, INKS, TITLES, SERIES_COLOR, WIDTH2, HEIGHT2, urNumberBounds, urNumberUv, BLACK, GRAPHITE, SILVER, WHITE, ACID, CYAN, SANS, MONO, standardAtkX, standardHpX, ImageBank, urCaptionShade;
var init_print = __esm({
  "../scene/print.js"() {
    init_thumbnailCanvas();
    init_seriesRegistry();
    init_classes();
    init_ssrIridescence();
    init_backPrint();
    init_srPressFoil();
    init_ssrPress();
    init_urPaperFoil();
    init_urSubjectEtching();
    init_resourceBudget();
    init_urBezel();
    init_subjectArt();
    init_standardPrint();
    init_archiveFoil();
    init_urRegistration();
    init_kiraFoil();
    init_statReel();
    init_palette();
    init_packTear();
    init_inspectionWarmup();
    RANKS = ["N", "R", "SR", "SSR", "UR"];
    INKS = ["#cbd1dc", TITANIUM_ACCENT, SR_CYAN, "#cf9bff", "#e1fa51"];
    TITLES = ["日常与微光", "华彩礼装", "异界武装", "乖离与秘藏"];
    SERIES_COLOR = ["#caff18", "#ff6f8c", "#35efff", "#c39aff"];
    WIDTH2 = 640;
    HEIGHT2 = 896;
    urNumberBounds = { x: 38, y: 27, width: 158, height: 41 };
    urNumberUv = [
      urNumberBounds.x / WIDTH2,
      1 - (urNumberBounds.y + urNumberBounds.height) / HEIGHT2,
      urNumberBounds.width / WIDTH2,
      urNumberBounds.height / HEIGHT2
    ];
    BLACK = "#0a0c10";
    GRAPHITE = "#191d24";
    SILVER = "#cfd6e2";
    WHITE = "#f4f6fa";
    ACID = "#ccff00";
    CYAN = "#00f0ff";
    SANS = '"Deck Display","Bahnschrift","Arial","Microsoft YaHei","PingFang SC",system-ui,sans-serif';
    MONO = '"Cascadia Mono","Consolas","SFMono-Regular",monospace';
    standardAtkX = 454;
    standardHpX = 557;
    ImageBank = class {
      constructor(loadImage, imageBudget = 160 * 1024 * 1024, resourceBudget) {
        this.images = /* @__PURE__ */ new Map();
        this.displayImages = /* @__PURE__ */ new Map();
        this.loadImage = loadImage;
        this.pending = /* @__PURE__ */ new Set();
        this.failed = /* @__PURE__ */ new Set();
        this.imageBudget = imageBudget;
        this.imageSizes = /* @__PURE__ */ new Map();
        this.resourceBudget = resourceBudget || new ResourceBudget(imageBudget);
        this.analysis = /* @__PURE__ */ new Map();
        this.live = true;
        this.prefetched = new InspectionAssets(16 * 1024 * 1024, this.resourceBudget);
      }
      trackRequired(url, promise) {
        this.pending.add(promise);
        promise.then((image) => {
          this.pending.delete(promise);
          if (!image) this.failed.add(url);
          else this.failed.delete(url);
        });
        return promise;
      }
      get(url, optional = false) {
        if (!url) return Promise.resolve(null);
        const display = url.endsWith("&display=hd");
        const images = display ? this.displayImages : this.images;
        if (images.has(url)) {
          const cached = images.get(url);
          this.resourceBudget.touch(cached);
          images.delete(url);
          images.set(url, cached);
          return optional ? cached : this.trackRequired(url, cached);
        }
        let promise;
        if (this.loadImage) {
          promise = Promise.resolve().then(() => this.loadImage(url)).catch(() => null);
        } else {
          const img = new Image();
          img.crossOrigin = "anonymous";
          img.decoding = "async";
          promise = new Promise((resolve) => {
            let objectUrl;
            const release = () => {
              if (objectUrl) URL.revokeObjectURL(objectUrl);
            };
            const failed = () => {
              release();
              if (images.get(url) === promise) images.delete(url);
              resolve(null);
            };
            img.onload = () => img.decode().then(() => {
              release();
              resolve(img);
            }, failed);
            img.onerror = failed;
            const prefetched = this.prefetched.take(url);
            if (prefetched) void prefetched.then((blob) => {
              if (blob) objectUrl = URL.createObjectURL(blob);
              img.src = objectUrl || url;
            }).catch(failed);
            else img.src = url;
          });
        }
        images.set(url, promise);
        if (!optional) this.trackRequired(url, promise);
        promise.then((image) => {
          if (image) this.failed.delete(url);
          if (this.live && image && images.get(url) === promise) {
            this.imageSizes.set(url, image.width * image.height * 4);
            this.resourceBudget.set(promise, image.width * image.height * 4, () => {
              if (images.get(url) === promise) images.delete(url);
              this.imageSizes.delete(url);
            }, 2);
            this.trim();
          }
        });
        if (images.size > (display ? 8 : 48)) {
          const oldest = images.keys().next().value;
          this.resourceBudget.delete(images.get(oldest));
          this.imageSizes.delete(oldest);
          images.delete(oldest);
        }
        return promise;
      }
      trim() {
        const entries = [...this.images, ...this.displayImages];
        const urls = new Set(entries.map(([url]) => url));
        for (const url of this.imageSizes.keys()) if (!urls.has(url)) this.imageSizes.delete(url);
        let bytes = [...this.imageSizes.values()].reduce((sum, size) => sum + size, 0);
        for (const [url, promise] of entries) {
          if (bytes <= this.imageBudget) break;
          bytes -= this.imageSizes.get(url) || 0;
          this.imageSizes.delete(url);
          this.resourceBudget.delete(promise);
          this.images.delete(url);
          this.displayImages.delete(url);
        }
      }
      findAnalysis(key) {
        const value = this.analysis.get(key);
        if (value) this.resourceBudget.touch(value);
        return value;
      }
      rememberAnalysis(key, value) {
        if (!this.live) return;
        const old = this.analysis.get(key);
        if (old) this.resourceBudget.delete(old);
        this.analysis.set(key, value);
        this.resourceBudget.set(value, canvasBytes(Object.values(value)), () => this.analysis.delete(key), 2);
        while (this.analysis.size > 48) {
          const key2 = this.analysis.keys().next().value;
          this.resourceBudget.delete(this.analysis.get(key2));
          this.analysis.delete(key2);
        }
      }
      analyze(kind, target, source, separate, live) {
        return kind === "ssr" ? registerSsrInkAsync(target, source, separate, live) : engraveUrSubjectAsync(target, source, live);
      }
      prefetch(urls) {
        this.prefetched.retain(urls.filter((url) => !this.images.has(url) && !this.displayImages.has(url)));
      }
      async ready() {
        while (this.pending.size) await Promise.all([...this.pending]);
        if (this.failed.size) throw new Error("卡面素材未能完整加载，请检查连接后重试。");
      }
      dispose() {
        this.live = false;
        for (const entry of [...this.images.values(), ...this.displayImages.values(), ...this.analysis.values()])
          this.resourceBudget.delete(entry);
        this.analysis.clear();
        this.images.clear();
        this.displayImages.clear();
        this.failed.clear();
        this.imageSizes.clear();
        this.prefetched.retain([]);
      }
    };
  }
});

// index.mjs
init_thumbnailCanvas();

// series.mjs
init_thumbnailCanvas();
var DEFAULT_SERIES_SIZE = 100;
var SERIES_COLORS = ["#f5b800", "#e6324b", "#2b66ff", "#e62e8a", "#168a7b", "#794cd6"];
var SYSTEM_SERIES = [
  { id: 5, name: "始发站", coverUrl: "./assets/street/first-light.webp" },
  { id: 6, name: "航向标", coverUrl: "./assets/street/journey-prologue.webp" }
];
var tiers = ["UR", "SSR", "SR", "R", "N"];
var weights = [5, 10, 20, 30, 35];
var fail = (message) => {
  throw Object.assign(new Error(message), { status: 400 });
};
var text = (value, max) => typeof value === "string" ? value.trim().slice(0, max) : "";
var seriesList = (state) => state.series || [];
var seriesSize = (series) => series?.cards?.length || 0;
var rewardSeriesId = (state) => seriesList(state).find((s) => s.id === state.collectingSeriesId && seriesSize(s))?.id ?? seriesList(state).find((s) => seriesSize(s))?.id;
function raritySlots(size = DEFAULT_SERIES_SIZE) {
  const counts = weights.map((w) => Math.floor(size * w / 100));
  for (let left = size - counts.reduce((a, b) => a + b, 0), i = 4; left > 0; left--, i = (i + 4) % 5) counts[i]++;
  return tiers.flatMap((rarity2, i) => Array(counts[i]).fill(rarity2));
}
function appendSeriesCards(series, count, actors, drawCard) {
  const offset = series.cards.length;
  const seen = /* @__PURE__ */ new Map();
  for (const card of series.cards) {
    const key = `${card.characterId}/${card.rarity}`;
    seen.set(key, (seen.get(key) || 0) + 1);
  }
  for (const rarity2 of raritySlots(count)) {
    const actor = drawCard ? actors[Math.floor(Math.random() * actors.length)] : actors[series.cards.length % actors.length];
    const key = `${actor.id}/${rarity2}`, variant = seen.get(key) || 0;
    seen.set(key, variant + 1);
    const slot = series.cards.length + 1;
    series.cards.push({
      id: `s${series.id}-c${slot}`,
      characterId: actor.id,
      rarity: rarity2,
      variant,
      characterName: actor.name,
      ...drawCard?.(rarity2)
    });
  }
  series.revision = (series.revision || 0) + 1;
  series.expansions ||= [];
  series.expansions.push({ from: offset + 1, count, revision: series.revision });
}
function validateSeriesInput(body, roster) {
  const name2 = text(body.name, 32), theme = text(body.theme, 1200);
  if (!name2 || !theme) fail("请填写系列名称与主题");
  const randomCharacters = body.randomCharacters === true;
  const active2 = roster.filter((actor) => actor.active !== false);
  const ids = randomCharacters ? active2.map((actor) => actor.id) : [...new Set(Array.isArray(body.characterIds) ? body.characterIds : [])];
  if (!ids.length) fail(randomCharacters ? "没有可用角色" : "请至少选择一位角色");
  if (!randomCharacters && ids.length > DEFAULT_SERIES_SIZE) fail("一套初始系列最多选择 100 位角色");
  const actors = randomCharacters ? active2 : ids.map((id) => active2.find((a) => a.id === id));
  if (actors.some((a) => !a)) fail("所选角色已变化，请重新选择");
  const accent = /^#[0-9a-f]{6}$/i.test(body.accent || "") ? body.accent : SERIES_COLORS[0];
  const coverUrl = text(body.coverUrl, 512);
  const coverCharacterId = ids.includes(body.coverCharacterId) ? body.coverCharacterId : null;
  return { name: name2, theme, characterIds: ids, randomCharacters, coverCharacterId, accent, coverUrl, actors };
}
function validateCover(url, currentUrl) {
  if (typeof url !== "string" || !url || url !== currentUrl && !/^\/(?:game-media\/holo-card-arena\/holo-card-arena-collection\/series-cover-[a-f0-9]{64}|images\/game\/\d+_[a-f0-9-]{36})\.png$/i.test(url)) {
    fail("请先上传或生成封面");
  }
}
function systemSeriesCover(id, origin) {
  const coverUrl = origin === "system" && SYSTEM_SERIES.find((series) => series.id === id)?.coverUrl;
  return coverUrl ? { coverUrl, coverRevision: 2 } : void 0;
}
function makeSeries(id, input, origin = "custom", drawCard) {
  const { actors, ...fields2 } = input;
  const hero = actors.find((a) => a.id === input.coverCharacterId) || actors[0];
  const series = {
    ...fields2,
    id,
    origin,
    price: 40,
    cards: [],
    revision: 0,
    createdAt: Date.now(),
    coverRevision: 1,
    coverUrl: input.coverUrl || hero.standingUrl || hero.artUrl || "",
    ...systemSeriesCover(id, origin),
    fallbackArt: `./assets/series-${(id - 1) % 4 + 1}.webp`,
    lineage: "daily"
  };
  appendSeriesCards(series, DEFAULT_SERIES_SIZE, actors, drawCard);
  return series;
}
function initializeSeries(state, legacySeries, drawSystemCard2) {
  if (state.series?.length) {
    let renamed = false;
    for (const { id, name: name2 } of SYSTEM_SERIES) {
      const series = state.series.find((item) => item.id === id && item.origin === "system");
      if (series && series.name !== name2) {
        series.name = name2;
        renamed = true;
      }
    }
    return renamed;
  }
  const actors = state.roster.filter((a) => a.active !== false);
  if (!actors.length) return false;
  const old = state.version !== 2 || Object.keys(state.cards || {}).some((id) => /^s[1-4]-/.test(id)) || (state.packs || []).some((pack) => pack.seriesId >= 1 && pack.seriesId <= 4);
  state.series = old ? legacySeries.map((item, i) => {
    const quotas = raritySlots();
    const series = {
      ...item,
      origin: "custom",
      legacy: true,
      theme: item.name,
      accent: SERIES_COLORS[i],
      characterIds: actors.map((a) => a.id),
      coverCharacterId: actors[0].id,
      coverUrl: `./assets/street/series-${item.id}.png`,
      fallbackArt: `./assets/series-${item.id}.webp`,
      coverRevision: 1,
      revision: 1,
      createdAt: 0,
      cards: []
    };
    const used = {};
    for (let index = 0; index < DEFAULT_SERIES_SIZE; index++) {
      const rarity2 = quotas[index];
      const n = used[rarity2] || 0;
      used[rarity2] = n + 1;
      const actor = actors[n % actors.length];
      const legacyId = state.editions?.[item.id]?.[index] || (n < actors.length ? `s${item.id}-${actor.id}-${["N", "R", "SR", "SSR", "UR"].indexOf(rarity2)}` : null);
      series.cards.push(legacyId ? { id: legacyId, rarity: rarity2, legacy: true } : { id: `s${item.id}-c${index + 1}`, characterId: actor.id, characterName: actor.name, rarity: rarity2, variant: Math.floor(n / actors.length) });
    }
    return series;
  }) : [];
  for (const { id, name: name2 } of SYSTEM_SERIES) {
    const hero = actors[(id - 5) % actors.length];
    state.series.push(makeSeries(id, {
      name: name2,
      theme: "",
      characterIds: actors.map((a) => a.id),
      coverCharacterId: hero.id,
      accent: SERIES_COLORS[id - 1],
      coverUrl: "",
      actors
    }, "system", drawSystemCard2));
  }
  state.nextSeriesId = 7;
  state.collectingSeriesId = 5;
  state.version = 2;
  return true;
}
function refreshManifests(state) {
  state.editions = Object.fromEntries(seriesList(state).map((s) => [s.id, s.cards.map((card) => card.id)]));
}
function publicSeries(series, state) {
  const { cards, ...fields2 } = series;
  return {
    ...fields2,
    ...systemSeriesCover(series.id, series.origin),
    theme: series.origin === "system" ? "" : series.theme,
    size: cards.length,
    owned: cards.filter((c) => state.cards[c.id]).length,
    rarities: Object.fromEntries(tiers.map((r) => [r, cards.filter((c) => c.rarity === r).length])),
    characterNames: series.characterIds.map((id) => state.roster.find((a) => a.id === id)?.name || "已归档角色")
  };
}

// seriesStudio.mjs
init_thumbnailCanvas();
import { randomUUID as randomUUID2 } from "node:crypto";

// collection.mjs
init_thumbnailCanvas();

// ../bonds.mjs
init_thumbnailCanvas();
var isTeamMode = (mode) => mode === "relay";
var lowStar = (card) => card.rarity === "N" || card.rarity === "R";
var highStar = (card) => card.rarity === "SSR" || card.rarity === "UR";
var maxStamina = (rarity2) => ({ UR: 3, SSR: 4, SR: 5 })[rarity2] || 6;
var lineageNames = { daily: "日常的逆袭", festival: "盛典余韵", armored: "火力压制", awakened: "乖离领域" };
function teamBondProgress(cards) {
  const rows2 = [];
  function add(id, name2, members, level = members.length, required = 2, detail = "") {
    if (level) rows2.push({ id, name: name2, members: members.map((c) => c.id), level, required, detail, active: level >= required });
  }
  for (const [id, name2] of Object.entries(lineageNames)) add(id, name2, cards.filter((c) => c.lineage === id));
  if (cards.length <= 3) {
    const classes = new Set(cards.map((c) => c.classId));
    add("balanced", "三色均衡", cards, classes.size, 3);
    let specialists = [];
    for (const id of classes) {
      const members = cards.filter((c) => c.classId === id);
      if (members.length > specialists.length) specialists = members;
    }
    add("specialist", "同阶特化", specialists, specialists.length, 3, specialists[0]?.classId);
    const low = Math.min(2, cards.filter(lowStar).length), high = Number(cards.some(highStar));
    add("ace", "王牌带奇兵", cards, low + high, 3, `N/R ${low}/2 · SSR/UR ${high}/1`);
  }
  for (const id of new Set(cards.map((c) => c.characterId))) {
    const members = cards.filter((c) => c.characterId === id);
    add("parallel", "平行自我", members, new Set(members.map((c) => c.formPrefix)).size, 2, members[0].characterName);
  }
  const partners = /* @__PURE__ */ new Set();
  let partnerLevel = 0;
  let partnerTag = "";
  for (const tag of new Set(cards.flatMap((c) => c.characterTraits || []))) {
    const members = cards.filter((c) => c.characterTraits?.includes(tag));
    const level = new Set(members.map((c) => c.characterId)).size;
    if (level > partnerLevel) {
      partnerLevel = level;
      partnerTag = tag;
    }
    if (level >= 2) for (const member of members) partners.add(member);
  }
  add("partners", "默契搭档", [...partners], partnerLevel, 2, partnerTag);
  return rows2;
}
function teamBonds(cards) {
  const bonds = teamBondProgress(cards).filter((row) => row.active).map(({ id, name: name2, level, members }) => ({ id, name: name2, level, members }));
  const burst = bonds.find((b) => b.level === 3 && (b.id in lineageNames || b.id === "parallel"));
  return { bonds, bonusPercent: Math.min(3, bonds.length) * 15, burst: burst?.id || null };
}
function meetsTrendLineup(trend, mode, cards, bondCount) {
  if (cards.length !== (isTeamMode(mode) ? 3 : 1)) return false;
  switch (trend) {
    case "festival":
      return cards.some((card) => card.lineage === "festival");
    case "upset":
      return cards.some((card) => card.rarity === "N");
    case "light":
      return cards.every((card) => ["N", "R", "SR"].includes(card.rarity));
    case "bonds":
      return isTeamMode(mode) && (bondCount ?? teamBonds(cards).bonds.length) >= 2;
    default:
      return false;
  }
}

// skillsCatalog.mjs
init_thumbnailCanvas();
function skill(id, name2, timing, params, description, chance = 1, maxTriggers = Infinity) {
  return {
    id,
    name: name2,
    rarity: id.split("_")[0].toUpperCase(),
    trigger: [timing],
    params,
    description,
    chance,
    maxTriggers,
    cooldown: params.everyNTurns || 0,
    effectType: timing,
    logTemplate: "[技能]「" + name2 + "」"
  };
}
var standardSkills = [
  skill("n_01", "平地摔", "attack", { currentHp: 0.45, trueDamage: true, sure: true }, "攻击时5%摔中要害，扣对手当前生命45%，无视防御与盾。", 0.05),
  skill("n_02", "五五开", "struck", { swap: true }, "受击后5%互换双方下一回合的攻击力。", 0.05),
  skill("n_03", "蒙对了", "skillHit", { parry: 1.2 }, "受技能攻击时5%完美弹反，将本次技能伤害的120%返还。", 0.05),
  skill("n_04", "装死", "lethal", { lock: 0, repeatLock: true, feign: true, wakeCounter: 0.5 }, "受到致死伤害时留1点生命，免疫伤害并跳过下一次行动，随后苏醒反击50%。生命恢复到至少2点后可再次触发。"),
  skill("n_05", "马枪炮", "attack", { everyNTurns: 2, power: 2.5, missChance: 0.5 }, "每2回合轰出250%炮击，50%打偏砸地板。"),
  skill("n_06", "绊马索", "struck", { weaken: 0.35, duration: 1, counter: 0.6 }, "受击后30%偷踢60%，使对手下回合攻击降低35%。", 0.3),
  skill("n_07", "乱拳", "attack", { everyNTurns: 2, gamble: [{ hits: 3, power: 0.65, flavor: " 闭眼连挥" }, { power: 0.4, flavor: " 转晕了" }] }, "每2回合挥拳，50%连打三次65%，否则转晕只打40%。"),
  skill("n_08", "碰瓷", "struck", { heal: 0.15, doubleOnCrit: true }, "受击后30%回复15%最大生命，挨暴击时回复翻倍。", 0.3),
  skill("n_09", "乌龙球", "attack", { onTurn: 1, gamble: [{ currentHp: 0.3, flavor: " 炸中了对手" }, { selfCurrentHp: 0.2 }], sure: true, trueDamage: true }, "首回合掷弹，50%炸掉对手30%当前生命，否则炸掉自己20%当前生命。"),
  skill("n_10", "借东风", "attack", { stealShieldOrBuff: true }, "攻击时30%偷走敌方护盾，无盾则复制攻击增益。", 0.3),
  skill("n_11", "瞎猫撞", "attack", { power: 3, shieldPierce: 1, fixedCrit: true }, "攻击时5%盲挥暴击，造成300%穿盾伤害。", 0.05),
  skill("n_12", "顺风耳", "basicHit", { evade: true, counter: 0.7 }, "受普攻时30%完全闪避并反击70%。", 0.3),
  skill("n_13", "掀桌子", "low", { onHpBelow: 0.3, repeatThreshold: true, tableFlip: 0.25 }, "生命降至30%以下时，清空双方护盾与增益，并对双方造成自身最大生命25%的真伤。"),
  skill("n_14", "同归于尽", "onDeath", { deathFraction: 0.25 }, "阵亡时扣除对手当前生命25%，至少给对手留下1血。"),
  skill("r_01", "一击睡死", "attack", { onTurn: 1, everyNTurns: 3, power: 2.45, sleep: 1 }, "首回合及每3回合打出245%重击，随后酣睡一回合。"),
  skill("r_02", "抛硬币", "opening", { gamble: [{ buff: 0.4 }, { buff: -0.18 }] }, "开局抛硬币，50%攻击增加40%，否则降低18%，持续整场。"),
  skill("r_03", "猜拳", "attack", { gamble: [{ stun: 1 }, { sleep: 1 }] }, "攻击时30%猜拳，50%晕眩对手一回合，否则自己跳过下回合。", 0.3),
  skill("r_04", "燃血斩", "attack", { costCurrent: 0.22, power: 2.15 }, "攻击时30%消耗22%当前生命，斩出215%重击。", 0.3),
  skill("r_05", "赌命", "attack", { gamble: [{ power: 2.45, flavor: " 赌中了！" }, { power: 0.4, flavor: " 只擦破点皮" }] }, "攻击时30%赌命，50%打出245%重击，否则仅造成40%伤害。", 0.3),
  skill("r_06", "透支", "attack", { everyNTurns: 3, hits: 2, power: 1.15, sleep: 1 }, "每3回合连打两次115%，下回合力竭停手。"),
  skill("r_07", "顺手牵羊", "attack", { steal: 0.1 }, "攻击时30%偷取敌方10%攻击，持续整场，可叠加。", 0.3),
  skill("r_08", "孤注一掷", "low", { onHpBelow: 0.4, repeatThreshold: true, buff: 0.45, vulnerable: 0.3 }, "生命降至40%以下时，攻击增加45%（可叠加），本场受到伤害增加30%。"),
  skill("r_09", "借刀", "struck", { borrow: 1.05 }, "受击后30%借对手105%攻击力还击。", 0.3),
  skill("r_10", "连环计", "attack", { onTurn: 2, power: 1.15, mine: 0.95 }, "第2回合造成115%伤害并埋雷，两回合后引爆95%真伤。"),
  skill("r_11", "反客为主", "attack", { second: true, power: 1.65, armorPierce: 0.3 }, "当回合后手时30%造成165%伤害，无视30%减伤。", 0.3),
  skill("r_12", "卖血", "turn", { costMax: 0.15, shield: 0.26 }, "回合开始时30%消耗15%最大生命，获得26%最大生命护盾。", 0.3),
  skill("r_13", "走钢丝", "defend", { gamble: [{ evade: true }, { exposed: 0.25 }] }, "受击时30%走钢丝，50%闪避，否则多受25%伤害。", 0.3),
  skill("r_14", "趁火打劫", "attack", { needsAilment: true, power: 2.05 }, "攻击异常目标时30%造成205%伤害。", 0.3),
  skill("sr_01", "闭嘴打拳", "attack", { sure: true, power: 1.35, silence: 1, silencedCritPower: 2.1 }, "攻击时30%打出135%必中伤害并沉默1回合；若对手已被沉默，改为210%必中暴击。", 0.3),
  skill("sr_02", "回光返照", "lethal", { lock: 0, lastStand: true, lockImmuneTick: true, lockInspired: 0.25, lastStandCrit: true }, "首次致死留1血并免疫本回合余伤，攻击提高25%且下次出手必中暴击，出手后退场。", 1, 1),
  skill("sr_03", "憋大重炮", "attack", { chargeChance: 0.5, chargeBonus: 1.7, maxCharge: 3 }, "每次出手50%忍住蓄力（下次伤害+170%，最多3层），出手时全额必中真伤暴击倾泻。"),
  skill("sr_04", "抢拍连动", "attack", { priority: true, power: 1.25, extraTurn: true }, "首回合抢先出手；攻击时30%造成125%伤害并立刻再行动一回合（最多连抢3次）。", 0.3),
  skill("sr_05", "攻击互换", "struck", { permSwap: true, swapCounter: 1 }, "受击时35%将双方基础攻击力整场互换，并立刻用新攻击力反击100%。", 0.35),
  skill("sr_06", "上头连斩", "attack", { power: 1, chainHits: 5, chainChance: 0.6, chainPower: 0.6, independentCrit: true }, "攻击时30%进入连斩，额外挥出至多5刀60%追击（首刀追击必出，之后每刀60%续斩）。", 0.3),
  skill("sr_07", "火上浇油", "attack", { power: 1.2, burn: 0.09, duration: 2, detonateBurn: 2 }, "攻击时38%造成120%伤害并灼烧9%最大生命2回合；已在烧则立刻双倍引爆。", 0.38),
  skill("sr_08", "同命契约", "struck", { soulLink: 0.85, soulLinkTurns: 2 }, "首次受击后开启2回合同命契约：期间自己每次挨打，对手也承受85%真实伤害。", 1, 1),
  skill("sr_09", "赌命爆头", "attack", { gambleChance: 0.4, gamble: [{ power: 2.6, sure: true, trueDamage: true, crit: true, flavor: " 爆头一击！" }, { power: 0.55, flavor: " 擦偏了…" }] }, "攻击时40%赌命狙击：40%爆头打出260%必中真伤暴击，否则仅造成55%伤害。", 0.4),
  skill("sr_10", "狂欢轮盘", "opening", { wheel: [{ weight: 0.4, buff: 0.95, flavor: " 头奖！攻击+95%" }, { weight: 0.35, buff: 0.15, flavor: " 小奖，攻击+15%" }, { weight: 0.25, buff: -0.3, sleep: 1, flavor: " 大翻车！[酣睡] 昏睡1回合且攻击-30%" }] }, "开局转盘：40%攻击+95%，35%攻击+15%，25%昏睡1回合并攻击-30%。", 1, 1),
  skill("sr_11", "疯狂暴走", "opening", { shatterAllShields: true, selfCritBonus: 0.45, selfCritMult: 2.2, selfVulnerable: 0.15 }, "开局震碎全场护盾，自身暴击率+45%、暴击伤害改为2.2倍，但受到伤害+15%。", 1, 1),
  skill("sr_12", "左轮赌局", "attack", { rouletteGun: 2 }, "每次出手转动6格左轮：1/6实弹轰出200%必中真伤暴击，1/6卡壳跳过本回合，其余正常普攻。"),
  skill("sr_13", "击鼓传花", "opening", { hotPotato: { rounds: 2, pct: 0.42, passToEnemy: 0.65, passToSelf: 0.35 } }, "开局给对手挂上定时炸弹，两轮常规行动结束后对持弹者造成其最大生命42%的真伤。持弹命中可传给目标，自己65%、其他卡35%。", 1, 1),
  skill("sr_14", "换血魔术", "low", { onHpBelow: 0.35, swapHpPctChance: 0.4, failCostMax: 0.08 }, "首次低于35%生命时整活：40%概率与对手互换生命百分比，否则反扣自身8%最大生命。", 1, 1),
  skill("ssr_01", "华彩庇护", "passiveTurn", { openingShield: 0.2, everyNTurns: 2, shield: 0.2, shieldStrike: 0.6 }, "开局及每2回合获得20%最大生命护盾，有盾时攻击额外附带当前护盾60%的必中伤害。"),
  skill("ssr_02", "星辉贯穿", "attack", { sure: true, power: 1.8, armorPierce: 0.4, cleanseCrit: true }, "攻击时50%造成180%必中穿甲伤害（无视40%减伤），触发时若自身带有异常，先全部净化并必定暴击。", 0.5),
  skill("ssr_03", "绝境逢生", "low", { onHpBelow: 0.4, heal: 0.3, fullCleanse: true, buff: 0.25, extraTurn: true }, "首次低于40%生命时回复30%最大生命、净化异常、攻击增加25%至本场结束，并立刻额外行动一回合。", 1, 1),
  skill("ssr_04", "霜华凝滞", "attack", { everyNTurns: 2, power: 1.6, frost: 0.22, duration: 2, frozenCritPower: 2.1 }, "每2回合造成160%伤害并附加2回合寒霜（攻击降低22%、闪避归零），目标已有寒霜时改为210%必中暴击。"),
  skill("ssr_05", "烈阳裁决", "attack", { power: 1.65, burn: 0.1, duration: 2, burningShieldPierce: true }, "攻击时50%造成165%伤害并灼烧2回合（每回合扣除10%最大生命），攻击已灼烧的目标时无视护盾。", 0.5),
  skill("ssr_06", "灵基共鸣", "attack", { everyNTurns: 2, power: 1.7, sure: true, drain: 0.4, drainOverflow: true }, "每2回合造成170%必中伤害并吸血40%，溢出治疗全部转为护盾。"),
  skill("ssr_07", "无懈可击", "shielded", { openingShield: 0.25, shieldGuard: 0.3, shieldReflect: 0.35 }, "开局获得25%最大生命护盾，有盾时减伤30%并将来袭攻击伤害的35%以真伤反弹。"),
  skill("ssr_08", "疾风骤雨", "attack", { hitRange: [3, 5], power: 0.6, sure: true, independentCrit: true }, "攻击时50%连打3～5段60%必中伤害，每段独立判定暴击。", 0.5),
  skill("ssr_09", "圣光洗礼", "attack", { everyNTurns: 2, power: 1.7, sure: true, dispel: "all", purgeBuffs: true, healAfterHit: 0.16 }, "每2回合清空敌方所有护盾与增益，造成170%必中伤害并回复16%最大生命。"),
  skill("ssr_10", "镜花水月", "defend", { evade: true, counter: 1.5, counterSure: true, againstSure: { reduce: 0.4, counter: 1, counterSure: true } }, "受击时50%闪避并发动150%必中反击，遇必中攻击时改为减伤40%并发动100%必中反击。", 0.5),
  skill("ssr_11", "雷霆万钧", "attack", { onTurn: 1, everyNTurns: 3, power: 1.9, sure: true, pierce: 0.4, silence: 1, stunIfSilenced: 1 }, "首回合及每3回合造成190%必中破甲伤害（穿透40%护盾与减伤）并沉默1回合，目标已沉默时额外晕眩1回合。"),
  skill("ssr_12", "破晓之刃", "attack", { guaranteedTurn: 1, power: 1.7, halfHpTrue: 0.35 }, "首回合必发，此后攻击时50%造成170%伤害，目标高于半血时追加35%真伤，低于半血时改为必中暴击。", 0.5),
  skill("ur_01", "终焉敕令", "attack", { lock: 0.15, everyNTurns: 3, power: 2.1, sure: true, drain: 0.25 }, "首次致死锁至15%生命，每3回合造成210%必中伤害并吸血25%。"),
  skill("ur_02", "乖离压制", "attack", { immunity: ["swap", "stun", "silence"], everyNTurns: 2, power: 1.9, pierce: 0.4, sure: true }, "抵挡一次属性互换、晕眩或沉默。每2回合造成190%必中伤害，穿透40%护盾与减伤。"),
  skill("ur_03", "星穹降临", "attack", { openingShield: 0.25, everyNTurns: 3, power: 2.2, sure: true, refreshShield: 0.15 }, "开局获得25%护盾，每3回合造成220%必中伤害并刷新15%护盾。"),
  skill("ur_04", "绝对领域", "attack", { resistance: 0.12, everyNTurns: 2, power: 1.2, sure: true, cleanse: true }, "常驻减伤12%，每2回合造成120%必中伤害并净化自身。"),
  skill("ur_05", "万象归零", "attack", { immunity: ["reflect", "steal"], everyNTurns: 3, power: 2.15, sure: true, dispel: "all" }, "抵挡一次反弹或偷攻，每3回合清空对手护盾与增益，造成215%必中伤害。"),
  skill("ur_06", "永恒守护", "attack", { rescue: { onHpBelow: 0.3, heal: 0.1, shield: 0.1 }, everyNTurns: 2, power: 1.4, sure: true, heal: 0.1 }, "首次低于30%生命，回复10%生命并获得10%护盾。每2回合造成140%必中伤害并回复10%生命。"),
  skill("ur_07", "苍穹斩断", "attack", { neverMiss: true, everyNTurns: 2, power: 1.215, crit: true }, "普攻与技能必中，每2回合发动121.5%必暴击斩击。"),
  skill("ur_08", "因果律动", "attack", { growth: { buff: 0.06, resistance: 0.05 }, everyNTurns: 3, power: 2.05, sure: true }, "每回合叠加6%攻击与5%减伤，每3回合造成205%必中伤害。"),
  skill("ur_09", "圣杯加护", "attack", { teamShield: 0.15, everyNTurns: 2, power: 1.85, sure: true }, "开局全队获得各自最大生命15%的护盾，每2回合造成185%必中伤害。"),
  skill("ur_10", "世界线收束", "attack", { lock: 0, lastCounter: 0.5, everyNTurns: 3, power: 0.95, pierce: 0.3, sure: true }, "首次致死留1血并反击50%，每3回合造成95%必中伤害，其中30%无视防御。")
];
var curseSkills = {
  N: skill("n_15", "乌鸦嘴", "attack", { needsAilment: true, sure: true, power: 1.8 }, "攻击异常目标时45%说中倒霉事，造成180%必中伤害。", 0.45),
  R: skill("r_15", "扯后腿", "attack", { sure: true, power: 1.6, weaken: 0.25, duration: 1 }, "攻击时30%绊住对手，造成160%必中伤害，使其下回合攻击降低25%。", 0.3),
  SR: skill("sr_15", "盲盒诅咒", "attack", { sure: true, power: 1.4, curseBox: true }, "攻击时40%打出140%必中伤害并随机砸1种灾厄：晕眩1回合 / 沉默2回合 / 扣25%当前血真伤 / 偷25%攻击。", 0.4),
  SSR: skill("ssr_13", "厄印回响", "attack", { everyNTurns: 2, sure: true, power: 1.8, drain: 0.25, ailmentTrue: 0.25, maxAilments: 3 }, "每2回合造成180%必中伤害并吸血25%，对手每带1种异常额外追加25%真伤，最多计3种。"),
  UR: skill("ur_11", "灾厄敕令", "attack", { neverMiss: true, everyNTurns: 2, power: 1.7, silence: 1 }, "普攻与技能必中，每2回合降下敕令，造成170%伤害并沉默对手一回合。")
};
var skillsCatalog = [...standardSkills, ...Object.values(curseSkills)];
var skillById = new Map(skillsCatalog.map((skill2) => [skill2.id, skill2]));

// collection.mjs
import { randomUUID } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
var SERIES = [
  { id: 1, name: "日常与微光", price: 40 },
  { id: 2, name: "华彩礼装", price: 40 },
  { id: 3, name: "异界武装", price: 40 },
  { id: 4, name: "乖离与秘藏", price: 40 }
];
var RARITIES = ["N", "R", "SR", "SSR", "UR"];
var STARTER_SERIES = SERIES.slice(0, 2);
var needsGeneratedArt = (rarity2) => rarity2 === "SSR" || rarity2 === "UR";
var [urWeight, ssrWeight, srWeight] = [6, 10, 20];
var urChance = urWeight / 1e3;
var ssrOrHigherChance = (urWeight + ssrWeight) / 1e3;
var srOrHigherChance = (urWeight + ssrWeight + srWeight) / 1e3;
var rOrHigherChance = srOrHigherChance + (1 - srOrHigherChance) * (23.4 / 95.4);
var EDITION_QUOTAS = { UR: 5, SSR: 10, SR: 20, R: 30, N: 35 };
var EDITION_RARITIES = Object.entries(EDITION_QUOTAS).flatMap(([rarity2, count]) => Array(count).fill(rarity2));
var EDITION_SIZE = EDITION_RARITIES.length;
var MAX_BREAKS = 5;
var DUST = [4, 8, 24, 55, 110];
var FOIL_RATE = { N: 0.1, R: 0.1, SR: 0.08, SSR: 0.06, UR: 0.05 };
var FOIL_DUST_MULTIPLIER = 5;
var FOIL_REVERSAL_RATE = 0.4;
var FOIL_UPGRADE_REVERSAL_RATE = 0.8;
var CRAFT_COST = [16, 28, 80, 180, 400];
var CLASS = ["saber", "caster", "shielder", "ranger"];
var FORMS = {
  daily: ["第一型", "日常型", "学徒型", "社团型", "便装型", "睡衣型", "温泉型", "应援型"],
  festival: ["炎夏型", "新春型", "圣夜型", "华宴型", "花嫁型", "女仆型", "旗袍型"],
  armored: ["侍从型", "武装型", "异界型", "机能型", "怪盗型", "狂战型"],
  awakened: ["幻装型", "暗堕型", "乖离型", "终焉型", "魅魔型", "修女型"]
};
var nameOrder = new Intl.Collator("zh-CN-u-co-pinyin", { sensitivity: "base", numeric: true });
var nameKey = (name2) => name2.trim().replace(/^[a-z]/i, (letter) => "﷐" + letter.toUpperCase() + letter);
var compareCharacterNames = (a, b) => nameOrder.compare(nameKey(a.name), nameKey(b.name));
var THEMES = Object.keys(FORMS);
var builtInForms = Object.values(FORMS).flat();
var TIER_THEMES = ["daily", "daily", "armored", "festival", "awakened"];
var weightedSlots = {
  daily: "n_02 n_04 n_05 n_10 n_13 n_14 r_04 r_05 r_08 r_13 r_14 sr_06 ssr_03 ssr_07 ssr_10",
  festival: "n_08 r_09 sr_02 sr_10 sr_14 ssr_01 ssr_03 ssr_04 ssr_05 ssr_09 ur_06 ur_09",
  armored: "n_01 n_06 n_11 r_01 r_07 r_10 r_11 r_12 sr_01 sr_03 sr_11 ssr_02 ssr_06 ssr_08 ssr_11 ur_01 ur_02 ur_03 ur_04 ur_05 ur_07 ur_08 ur_09 ur_10",
  awakened: "n_01 n_06 sr_05 sr_08 sr_11 ssr_01 ssr_02 ssr_03 ssr_06 ssr_08 ssr_09 ur_01 ur_02 ur_03 ur_04 ur_05 ur_06 ur_07 ur_08 ur_09 ur_10"
};
var skillPools = Object.fromEntries(THEMES.map((theme) => {
  const preferred = new Set(weightedSlots[theme].split(" "));
  const byRarity = RARITIES.map((rarity2) => {
    const pool = standardSkills.filter((skill2) => skill2.rarity === rarity2);
    return [rarity2, [...pool, ...pool.filter((skill2) => preferred.has(skill2.id))]];
  });
  return [theme, Object.fromEntries(byRarity)];
}));
var isLegacyActor = (id) => /^house-[0-3]$/.test(id);
var isLegacyCard = (id) => /^s[1-4]-house-[0-3]-[0-4]$/.test(id);
var fault = (message, status2 = 400) => Object.assign(new Error(message), { status: status2 });
var cardId = (seriesId, actorId, tier) => `s${seriesId}-${actorId}-${tier}`;
var editionNumber = (index, size = EDITION_SIZE) => `${String(index + 1).padStart(3, "0")}/${size}`;
var classSeed = (seriesId, actorId, rarity2) => hash(`${actorId}/${seriesId}/${rarity2}`);
var originalClass = (tier, seed, roll) => tier === 4 && seed % 7 === 0 ? "ex" : CLASS[roll % CLASS.length];
function initialState() {
  return {
    version: 2,
    actionToken: randomUUID(),
    wallet: { tickets: 0, dust: 0, streak: 0 },
    roster: [],
    editions: {},
    cards: {},
    forge: {},
    pool: [],
    packs: [],
    pity: {},
    team: [],
    favorites: [],
    starterGranted: false,
    activeBattle: null,
    lastBattle: null,
    lastOpen: null,
    receipts: []
  };
}
function syncRoster(state, residents = []) {
  const rows2 = residents.filter((row) => row?.name && row.id != null && !isLegacyActor(row.id));
  const active2 = new Set(rows2.map((row) => row.id));
  const previous = new Map(state.roster.map((actor) => [actor.id, actor]));
  let changed = false;
  for (const actor of state.roster) {
    if (!active2.has(actor.id) && actor.active !== false) {
      actor.active = false;
      changed = true;
    }
  }
  for (const row of rows2) {
    const prior = previous.get(row.id);
    const next = {
      id: row.id,
      name: row.name,
      active: true,
      artUrl: row.artUrl || "",
      characterTraits: [...new Set(row.characterTraits || [])],
      standingUrl: row.standingUrl || "",
      expressions: (row.expressions || []).map((slot) => typeof slot === "string" ? slot : slot.url).filter(Boolean).slice(0, 16),
      expressionSlots: row.expressionSlots || 0,
      artIndex: prior?.artIndex ?? row.artIndex ?? state.roster.length % 4
    };
    if (!prior) {
      state.roster.push(next);
      changed = true;
    } else if (!isDeepStrictEqual(prior, next)) {
      Object.assign(prior, next);
      changed = true;
    }
  }
  if (state.team.some(isLegacyCard)) {
    state.team = state.team.filter((id) => !isLegacyCard(id));
    changed = true;
  }
  if (initializeSeries(state, SERIES, drawSystemCard)) changed = true;
  if (syncEditions(state)) changed = true;
  if ((changed || !state.curseCards?.ids) && syncCurseCards(state)) changed = true;
  if (changed) {
    state.rosterVersion = (state.rosterVersion || 0) + 1;
    state.cardsVersion = (state.cardsVersion || 0) + 1;
  }
  return changed;
}
function getSeries(id, state) {
  const series = (state?.series || SERIES).find((series2) => series2.id === Number(id));
  if (!series) throw fault("没有找到这套主题弹");
  return series;
}
function hash(text2) {
  let h = 2166136261;
  for (const ch of String(text2)) h = Math.imul(h ^ ch.codePointAt(0), 16777619);
  return h >>> 0;
}
function battlePacks(battle) {
  const packs = battle?.prizes?.packs ?? (battle?.result.won ? [battle.drop, ...battle.prizes?.extraPacks || []] : []);
  return packs.filter(Boolean).flatMap(splitPack);
}
function splitPack(pack) {
  if (pack.cardIds.length <= 1) return [pack];
  return pack.cardIds.map((id, index) => ({
    id: index ? `${pack.id}-${index + 1}` : pack.id,
    seriesId: pack.seriesId,
    kind: pack.kind,
    cardIds: [id],
    foilSlots: [pack.foilSlots?.[index] === true],
    refineId: pack.refineId && index === pack.cardIds.length - 1 ? id : null
  }));
}
function pendingPacks(state) {
  return [...state.packs, ...battlePacks(state.activeBattle)].filter(Boolean);
}
function syncEditions(state) {
  const prior = state.editions;
  refreshManifests(state);
  return !isDeepStrictEqual(prior, state.editions);
}
function fillCurseSlots(cards, target, selected) {
  const groups = Object.fromEntries(CLASS.map((classId) => [classId, []]));
  let curseCount = 0;
  for (const card of cards) {
    if (card.classId === "ex") curseCount++;
    else groups[card.classId].push(card);
  }
  const donors = Object.values(groups);
  for (const group of donors) group.sort((a, b) => b.order - a.order);
  while (curseCount < target) {
    const largest = donors.reduce((best, group) => group.length > best.length ? group : best);
    if (!largest.length) break;
    selected.add(largest.pop().id);
    curseCount++;
  }
  return curseCount;
}
function syncCurseCards(state) {
  const previous = state.curseCards?.ids;
  const selected = new Set(previous);
  const previousCount = selected.size;
  const active2 = state.roster.filter((actor) => actor.active !== false && !isLegacyActor(actor.id));
  for (const series of seriesList(state).filter((s) => s.legacy)) {
    const numberedIds = new Set(state.editions[series.id]);
    for (const [tier, rarity2] of RARITIES.entries()) {
      const numbered = [], reserve = [];
      for (const actor of active2) {
        const id = cardId(series.id, actor.id, tier);
        const classId = selected.has(id) ? "ex" : originalClass(tier, hash(id), classSeed(series.id, actor.id, rarity2));
        const group = numberedIds.has(id) ? numbered : reserve;
        group.push({ id, classId, order: hash(actor.id + "/curse") });
      }
      const numberedCurses = fillCurseSlots(numbered, Math.round(numbered.length / 5), selected);
      fillCurseSlots(reserve, Math.round(active2.length / 5) - numberedCurses, selected);
    }
  }
  if (previous && selected.size === previousCount) return false;
  state.curseCards = { ids: [...selected] };
  return true;
}
function editionEntries(state, catalog, seriesId) {
  return (state.editions?.[seriesId] || []).map((id) => catalog.get(id)).filter(Boolean);
}
function buildCatalog(state) {
  const result = /* @__PURE__ */ new Map();
  const curseCards = new Set(state.curseCards?.ids);
  for (const series of seriesList(state).filter((s) => s.legacy)) {
    const editionNumbers = new Map((state.editions?.[series.id] || []).map((id, index) => [id, index + 1]));
    state.roster.forEach((actor, index) => {
      if (isLegacyActor(actor.id)) return;
      const baseSeed = hash(cardId(series.id, actor.id, 0));
      const baseClass = CLASS[classSeed(series.id, actor.id, "N") % CLASS.length];
      const baseAtk = 118 + baseSeed % 16 + (baseClass === "saber" ? 17 : 0);
      const baseHp = 640 + baseSeed % 73 + (baseClass === "shielder" ? 135 : 0);
      RARITIES.forEach((rarity2, tier) => {
        const id = cardId(series.id, actor.id, tier);
        const editionSlot = editionNumbers.get(id) || 0;
        const seed = hash(id), skillSeed = classSeed(series.id, actor.id, rarity2);
        const classId = curseCards.has(id) ? "ex" : originalClass(tier, seed, skillSeed);
        const rarityPercent = 115 ** tier, rarityBase = 100 ** tier;
        const lineage = hash(id + "/theme") % 3 ? TIER_THEMES[tier] : THEMES[(series.id - 1) % 4];
        const forms = FORMS[lineage];
        const formPrefix = forms[hash(id + "/form") % forms.length];
        const pool = skillPools[lineage][rarity2];
        const skill2 = classId === "ex" ? curseSkills[rarity2] : pool[hash(id + "/skill") % pool.length];
        const collectionOrder = index * RARITIES.length + tier + 1;
        const serial = String(collectionOrder).padStart(3, "0");
        const total = String(state.roster.length * RARITIES.length).padStart(3, "0");
        const expressions = actor.expressions || [];
        const expression = expressions.length ? expressions[skillSeed % expressions.length] : "";
        const characterPortrait = actor.standingUrl || actor.artUrl || "";
        const fallbackPortrait = expression ? "" : characterPortrait;
        const cutoutUrl = expression || fallbackPortrait;
        const scene = `./assets/series-${series.id}.webp`;
        const layered = tier >= 3 && Boolean(cutoutUrl);
        result.set(id, {
          id,
          characterId: actor.id,
          characterName: actor.name,
          retired: actor.active === false && !editionSlot,
          classId,
          rarity: rarity2,
          formKey: rarity2,
          formPrefix,
          lineage,
          characterTraits: actor.characterTraits || [],
          seriesId: series.id,
          seriesName: series.name,
          editionSlot,
          collectionOrder,
          number: editionSlot ? editionNumber(editionSlot - 1, series.cards.length) : serial + "/" + total,
          name: formPrefix + actor.name,
          atk: Math.round(baseAtk * rarityPercent / rarityBase * ({ festival: 0.97, armored: 1.05, awakened: 1.04 }[lineage] || 1)),
          hp: Math.round(baseHp * rarityPercent / rarityBase * ({ festival: 1.05, armored: 0.97 }[lineage] || 1)),
          skillId: skill2.id,
          skillName: skill2.name,
          skillEffect: skill2.description,
          cutoutUrl,
          fallbackPortrait,
          expressionPortrait: expression,
          characterPortrait,
          artLayout: tier < 3 ? "cutout" : layered ? "layered" : "scene",
          artUrl: layered ? scene : cutoutUrl || actor.artUrl || scene,
          sceneSubjectUrl: layered ? cutoutUrl : "",
          artIndex: actor.artIndex,
          artStatus: "fallback",
          craftCost: CRAFT_COST[tier]
        });
      });
    });
  }
  for (const series of seriesList(state)) {
    const isSystem = series.origin === "system";
    series.cards.forEach((entry, index) => {
      const existing = result.get(entry.id);
      if (existing) {
        Object.assign(existing, { retired: false, editionSlot: index + 1, number: `${String(index + 1).padStart(3, "0")}/${series.cards.length}` });
        return;
      }
      const actor = entry.authored && entry.characterId === "user" ? { id: "user", name: "我", artIndex: 0, artUrl: entry.userPortrait || "" } : state.roster.find((a) => a.id === entry.characterId);
      if (!actor) return;
      const tier = RARITIES.indexOf(entry.rarity), seed = hash(entry.id);
      const classId = entry.classId || (seed % 5 === 4 ? "ex" : CLASS[seed % 4]);
      const lineage = entry.lineage || series.lineage || "daily";
      const pool = skillPools[lineage][entry.rarity];
      const skill2 = entry.skillId ? skillById.get(entry.skillId) : classId === "ex" ? curseSkills[entry.rarity] : pool[hash(entry.id + "/skill") % pool.length];
      const portrait = actor.standingUrl || actor.artUrl || "";
      const expression = actor.expressions?.[seed % (actor.expressions.length || 1)] || portrait;
      const forms = FORMS[lineage];
      const formPrefix = entry.formPrefix || (isSystem ? forms[hash(entry.id + "/form") % forms.length] : `${series.name}·${["初章", "巡游", "守望", "交锋", "回响", "远征", "誓约"][entry.variant % 7]}${entry.variant >= 7 ? entry.variant + 1 : ""}·`);
      result.set(entry.id, {
        id: entry.id,
        characterId: actor.id,
        characterName: entry.characterName || actor.name,
        retired: false,
        authored: Boolean(entry.authored),
        classId,
        rarity: entry.rarity,
        formKey: entry.id,
        formPrefix,
        lineage,
        formDescription: entry.formDescription || "",
        characterTraits: actor.characterTraits || [],
        seriesId: series.id,
        seriesName: series.name,
        seriesTheme: isSystem ? "" : series.theme,
        seriesAccent: series.accent,
        seriesArt: series.fallbackArt,
        editionSlot: index + 1,
        collectionOrder: index + 1,
        number: `${String(index + 1).padStart(3, "0")}/${series.cards.length}`,
        name: formPrefix + (entry.characterName || actor.name),
        atk: Math.round((118 + seed % 16 + (classId === "saber" ? 17 : 0)) * 1.15 ** tier),
        hp: Math.round((640 + seed % 73 + (classId === "shielder" ? 135 : 0)) * 1.15 ** tier),
        skillId: skill2.id,
        skillName: skill2.name,
        skillEffect: skill2.description,
        cutoutUrl: expression,
        fallbackPortrait: portrait,
        expressionPortrait: expression,
        characterPortrait: portrait,
        artLayout: tier < 3 ? "cutout" : "scene",
        artUrl: expression || series.fallbackArt,
        sceneSubjectUrl: "",
        artIndex: actor.artIndex,
        artStatus: "fallback",
        craftCost: CRAFT_COST[tier]
      });
    });
  }
  return result;
}
function drawCardDetails(rarity2, formPrefix, customForm) {
  const builtInLineage = Object.keys(FORMS).find((key) => FORMS[key].includes(formPrefix));
  const isCustom = !builtInLineage && customForm?.name === formPrefix && Boolean(customForm.description);
  const lineage = builtInLineage || (isCustom ? TIER_THEMES[RARITIES.indexOf(rarity2)] : null);
  if (!lineage || !RARITIES.includes(rarity2)) throw fault("请选择有效的卡型和等级");
  const classId = choose([...CLASS, "ex"], Math.random);
  const pool = isCustom ? standardSkills.filter((skill3) => skill3.rarity === rarity2) : skillPools[lineage][rarity2];
  const skill2 = classId === "ex" ? curseSkills[rarity2] : choose(pool, Math.random);
  return {
    formPrefix,
    ...isCustom ? { formDescription: customForm.description } : {},
    lineage,
    classId,
    skillId: skill2.id
  };
}
function drawSystemCard(rarity2) {
  return drawCardDetails(rarity2, choose(builtInForms, Math.random));
}
function createAuthoredEntry(seriesId, actor, rarity2, formPrefix, customForm) {
  return {
    id: `s${seriesId}-made-${randomUUID()}`,
    characterId: actor.id,
    characterName: actor.name,
    rarity: rarity2,
    ...drawCardDetails(rarity2, formPrefix, customForm),
    authored: true,
    variant: 0
  };
}
function cardView(base, owned, forge) {
  const card = forge ? forge.decorate({ ...base }) : { ...base };
  const { breaks = 0, wins = 0, kills = 0 } = owned || {};
  const winRate = owned?.battles ? (wins - (owned.winsBeforeTracking ?? 0)) / owned.battles : null;
  const isFoil = owned?.isFoil === true;
  const foilCost = owned && !isFoil ? baseDust(base.rarity) * FOIL_DUST_MULTIPLIER : 0;
  const normalAtk = finalStat(base.atk, breaks, false);
  const normalHp = finalStat(base.hp, breaks, false);
  const foilAtk = finalStat(base.atk, breaks, true);
  const foilHp = finalStat(base.hp, breaks, true);
  return {
    ...card,
    stamina: owned?.stamina ?? maxStamina(card.rarity),
    maxStamina: maxStamina(card.rarity),
    breaks,
    maxBreaks: MAX_BREAKS,
    wins,
    kills,
    winRate,
    owned: Boolean(owned),
    isFoil,
    foilCost,
    normalAtk,
    normalHp,
    foilAtk,
    foilHp,
    atk: isFoil ? foilAtk : normalAtk,
    hp: isFoil ? foilHp : normalHp
  };
}
var baseDust = (rarity2) => DUST[RARITIES.indexOf(rarity2)];
function finalStat(baseStat, breakLevel, isFoil) {
  const breaks = Math.min(MAX_BREAKS, Math.max(0, breakLevel));
  const breakMultiplier = 1 + 0.05 * breaks;
  const foilMultiplier = isFoil ? 1.1 : 1;
  return Math.round(baseStat * breakMultiplier * foilMultiplier);
}
var choose = (items, random2) => items[Math.floor(random2() * items.length)];
var isDrawable = (card) => Boolean(card?.editionSlot && !card.retired);
function replaceLegacyCards(pack, catalog) {
  if (!pack.cardIds.some(isLegacyCard)) return pack;
  const pool = [...catalog.values()].filter((card) => card.seriesId === pack.seriesId && isDrawable(card));
  if (!pool.length) throw fault("请先在邻舍招募角色，再拆开卡包", 409);
  const cardIds = pack.cardIds.map((id) => {
    if (!isLegacyCard(id)) return id;
    const rarity2 = RARITIES[Number(id.at(-1))];
    return choose(pool.filter((card) => card.rarity === rarity2), Math.random).id;
  });
  return { ...pack, cardIds, refineId: pack.refineId ? cardIds.at(-1) : null };
}
function rollPack(state, catalog, seriesId, kind = "standard", random2 = Math.random, isReady = (id) => state.forge?.[id]?.status === "ready") {
  const series = getSeries(seriesId, state);
  const pool = [...catalog.values()].filter((card2) => card2.seriesId === series.id && isDrawable(card2));
  if (!pool.length) throw fault("当前主题弹没有可用卡片", 409);
  const counter = state.pity[series.id] ||= { SR: 0, SSR: 0, UR: 0 };
  const roll = random2();
  const rolledTier = roll < urChance ? 4 : roll < ssrOrHigherChance ? 3 : roll < srOrHigherChance ? 2 : roll < rOrHigherChance ? 1 : 0;
  let guaranteedTier = 0;
  if (counter.SR >= 4) guaranteedTier = 2;
  if (counter.SSR >= 14) guaranteedTier = 3;
  if (counter.UR >= 29) guaranteedTier = 4;
  const tier = Math.max(rolledTier, guaranteedTier);
  for (const [threshold, rarity3] of RARITIES.entries()) {
    if (threshold >= 2) counter[rarity3] = tier >= threshold ? 0 : counter[rarity3] + 1;
  }
  const rarity2 = RARITIES[tier];
  const choices = pool.filter((card2) => card2.rarity === rarity2);
  let drawPool = choices;
  if (tier >= 2) {
    const prepared = choices.filter((card2) => state.pool.includes(card2.id) && !state.cards[card2.id]);
    const ready = prepared.filter((card2) => isReady(card2.id));
    if (ready.length || prepared.length) drawPool = ready.length ? ready : prepared;
  }
  const card = choose(drawPool, random2);
  if (tier >= 2) state.pool = state.pool.filter((id) => id !== card.id);
  return { id: randomUUID(), seriesId: series.id, kind, cardIds: [card.id], foilSlots: [random2() < FOIL_RATE[rarity2]] };
}
function revealDelta(card, prev, next, gain, dustGain = 0) {
  const prevBreakLevel = prev.breaks, newBreakLevel = next.breaks;
  const didLimitBreak = newBreakLevel > prevBreakLevel;
  const stats = (level, foil) => ["atk", "hp"].map((key) => finalStat(card[key], level, foil));
  const [beforeAtk, beforeHp] = stats(prevBreakLevel, prev.isFoil);
  const [afterBreakAtk, afterBreakHp] = stats(newBreakLevel, prev.isFoil);
  const [finalAtk, finalHp] = stats(newBreakLevel, next.isFoil);
  return {
    isNew: gain === "new",
    didLimitBreak,
    prevBreakLevel,
    newBreakLevel,
    isMaxBreakNow: didLimitBreak && newBreakLevel === MAX_BREAKS,
    isFoil: next.isFoil,
    didFoilUpgrade: gain !== "new" && !prev.isFoil && next.isFoil,
    overflowDust: dustGain,
    dustMultiplier: dustGain / baseDust(card.rarity),
    statStages: { beforeAtk, beforeHp, afterBreakAtk, afterBreakHp, finalAtk, finalHp }
  };
}
function addCard(state, card, { isFoil = false, random: random2 = Math.random } = {}) {
  state.cardsVersion = (state.cardsVersion || 0) + 1;
  let gain = "new", dustMultiplier = 0;
  const existing = state.cards[card.id];
  const wasFoil = existing?.isFoil === true;
  const previous = { breaks: existing?.breaks ?? 0, isFoil: wasFoil };
  const foilUpgradeFromNormal = Boolean(existing && !wasFoil && isFoil);
  if (!existing) state.cards[card.id] = { breaks: 0, wins: 0, kills: 0, isFoil };
  else if (existing.breaks < MAX_BREAKS) {
    existing.breaks++;
    gain = "break";
    if (wasFoil && isFoil) dustMultiplier = 1;
  } else {
    dustMultiplier = !isFoil ? 1 : foilUpgradeFromNormal ? 2 : 3;
    gain = "dust";
  }
  const owned = state.cards[card.id];
  owned.isFoil = wasFoil || isFoil;
  const dustGain = dustMultiplier * baseDust(card.rarity);
  state.wallet.dust += dustGain;
  let foilRevealMode = "none";
  if (isFoil) {
    const reversalRate = foilUpgradeFromNormal ? FOIL_UPGRADE_REVERSAL_RATE : FOIL_REVERSAL_RATE;
    foilRevealMode = random2() < reversalRate ? "reversal" : "direct";
  }
  if (state.team.length < 3 && !state.team.includes(card.id)) state.team.push(card.id);
  return {
    id: card.id,
    gain,
    dustGain,
    breaks: owned.breaks,
    drawnIsFoil: isFoil,
    foilUpgradeFromNormal,
    foilRevealMode,
    ...revealDelta(card, previous, owned, gain, dustGain)
  };
}

// forge.mjs
init_thumbnailCanvas();
init_classes();

// cardIdentity.mjs
init_thumbnailCanvas();
var workTitles = /* @__PURE__ */ new Map([
  ["原神", "Genshin Impact"],
  ["绝区零", "Zenless Zone Zero"],
  ["崩坏：星穹铁道", "Honkai: Star Rail"],
  ["崩坏3", "Honkai Impact 3rd"]
]);
var original = /^(?:OC|Original Character|原创(?:角色|设定|作品)?|未命名作品|（?未指定作品名）?)$/i;
var tagged = /^([A-Za-z][A-Za-z0-9_ .'\-:]{0,79}?)\s*\\?\(([^()\\\r\n]{1,100})\\?\)/;
var formatTag = (name2, series) => `${name2} \\(${series}\\)`;
var normalize = (text2) => text2.trim().replace(/[_ ]+/g, " ").toLowerCase();
var escapedTag = /[a-z0-9]\s*\\\([^()]+\\\)/i;
function cardIdentity(profile) {
  const appearance = (profile.appearance || "").replace(/^[-•]\s*/, "");
  const tag = tagged.exec(profile.identityTag || appearance);
  const source = profile.identityCorpus || profile.persona?.split("\n")[0] || "";
  const work = source.match(/来自\s*《([^》]+)》/)?.[1].trim();
  const alias = source.split("来自")[0].match(/[（(]([A-Za-z][A-Za-z0-9_ .'\-:]{0,79})[）)]/)?.[1];
  const name2 = (tag?.[1] || alias || profile.englishName || "").trim();
  const title = (tag?.[2] || work || "").trim();
  const series = original.test(title) ? "" : title;
  const english = workTitles.get(series) || (/^[\x20-\x7e]+$/.test(series) ? series : "");
  let instruction = "";
  if (series && (!name2 || !english)) {
    instruction = `原作《${series}》，请用${name2 || "角色英文名"}和原作的通用英文名写出完整的开头标签。`;
  } else if (name2) {
    instruction = `人物 imagePrompt 必须以「${english ? formatTag(name2, english) : name2}」开头。`;
  }
  return { name: name2, series, english, instruction, appearance };
}
function figurePrompt(text2, identity) {
  const { name: name2, series, english } = identity;
  if (typeof text2 !== "string" || !text2.trim()) return null;
  const prompt = text2.trim().replace(/\\{2,}([()])/g, "\\$1");
  const tag = tagged.exec(prompt);
  if (tag && name2 && normalize(tag[1]) !== normalize(name2)) return null;
  if (tag && english && normalize(tag[2]) !== normalize(english)) return null;
  if (series && !english && (!tag || !/[a-z]/i.test(tag[2]) || original.test(tag[2]))) return null;
  const bare = name2 && normalize(prompt.slice(0, name2.length)) === normalize(name2) && !/\w/.test(prompt[name2.length] || "");
  if (!tag && escapedTag.test(prompt)) return null;
  if (!tag && !bare && name2 && /^[A-Z][\w'-]*(?: [A-Z][\w'-]*){0,4}(?:,| (?:has|wears|is)\b)/.test(prompt)) return null;
  const body = prompt.slice(tag?.[0].length || (bare ? name2.length : 0));
  const actor = name2 || tag?.[1];
  const title = english || series && tag?.[2];
  if (series && !actor) return null;
  if (!actor) return prompt;
  const prefix = title ? formatTag(actor, title) : actor;
  return tag || bare ? prefix + body : `${prefix}, ${body}`;
}
function hasBackgroundTag(text2, { name: name2 }) {
  return escapedTag.test(text2) || Boolean(name2 && normalize(text2).includes(normalize(name2) + " ("));
}

// forge.mjs
var CONCEPTS = ["动作最有张力的一瞬", "有前因后果的电影镜头", "把角色的标志物化成视觉隐喻", "流露真实情绪的日常瞬间", "打破现实规律的幻想", "用意外的视角重新认识角色"];
var CAST_RULES = String.raw`你是《嘶啦！闪卡对决》的日系游戏主视觉插画师。为一张值得收藏的竖版卡写英文原画描述。缩到卡牌大小，仍要一眼认出主角，看懂此刻的情绪，记住一个独属于这个角色的画面。

【构思】在心中从六个方向各想一个不同的瞬间：${CONCEPTS.join("、")}。改变事件、姿态和镜头，避免只换颜色或道具。优先满足用户要求、系列主题、卡型和已完成图层，选最贴合角色、轮廓最清楚、最有感染力的一案。只描绘选中的瞬间，不输出过程、候选或拼图。职阶与技能仅供联想，可以完全不画战斗或装备，禁止把结算文字或数值画上去。

【人物身份】所有稀有度的 imagePrompt 第一个词必须是本次角色的英文名。已知原作时必须以完整的 Name \(Series\) 开头，标签必须实际写入 imagePrompt。照抄资料中的英文姓名、原作名和拼写，JSON 字符串中用双反斜杠转义括号。只有中文资料时将角色名和原作名转换为通用英文名。Series 指角色原作，严禁填入闪卡系列、卡型或技能。原创或原作未知时只用英文名或罗马字，不编造 IP。UR 的 subjectPrompt 是无人背景，严禁写入身份标签或人物外观。

【角色外观】紧接姓名与标签，依据角色资料中「你的外观」逐项写明年龄感、五官、发色及渐变、发长与发型、瞳色与特殊瞳孔、标志性发饰或身体特征。资料提到头发和眼睛时，必须在前两句明确写出 hair 和 eyes 及其具体特征。忠实翻译中文外观，不能用姓名代替外观，不能擅自补造缺失特征。先写清角色，再展开动作与环境。创意、光色和换装都不得改变角色身份或固有特征。

【服装】第一型保持原设服装。换装时只替换与本次卡型冲突的服装和配饰，保留指定英文服装短语，将中文要求转化为具体剪裁、材质与配色。让服装参与动作，避免罗列全身装备。

【画面】用自然英文描述一个可见的瞬间。由情绪决定景别与视角，视线、姿态与发丝或衣摆的走向共同引向一个焦点。手势简洁，交代手与物体的接触，避免遮脸。选有来源的主光，让它的颜色落在眼睛、头发和衣料上，用冷暖或明暗分出层次。写出精准线稿、丰富赛璐璐明暗与轮廓反光。单一主角占画面大部，脸和眼睛清楚、在上三分之一附近，发梢与头饰完整入镜，头顶有余量。上方两角和下四分之一安静，关键动作避开排版区。画面无文字、标志、水印、边框或界面。示例只示范写法，切勿套用示例的角色、道具或构图。`;
var OUTPUT_RULE = "【输出格式】只返回一个合法 JSON 对象，顶层使用 {}。严格使用本档示例的全部字段，均为必填，禁止额外字段、代码围栏、解释或其他文字。每个字段为 30–220 词、最多 1800 字符的单段英文字符串。imagePrompt 按人物身份、固有外观、当次服装与画面瞬间的顺序书写。";
var CUTOUT_RULE = "白底人物须明确写出 large isolated character cutout on pure white，轮廓分明、发丝边缘干净，无场景、地面、背板、投影或漂浮杂点。明暗、反光与色彩只落在主体上。";
var SINGLE_IMAGE_OUTPUT = String.raw`${OUTPUT_RULE}
imagePrompt 是唯一字段。只采用本次稀有度的规格。
- N 白底近景。用一个微表情、眼神或轻微转头体现性格，简洁干净，保留最醒目的轮廓。
- R 白底半身。用一个生活化动作或与一件随身物的小互动讲出性格，让眼神有落点。
- SR 白底大半身。用鲜明的动态轮廓、姿势与衣料走势表现张力，可用一处贴近主体的标志性效果。
以上三档共用白底要求。环境或系列氛围转为服饰、动作和反射色。${CUTOUT_RULE}
- SSR 单人全幅场景插画。让角色与环境共同构成一个事件。用近处的形状引导视线，中景放大人物，远景交代空间与光源。环境铺满四边，底部自然压暗。明确写出 full bleed environment、上方清晰的脸、头顶留白和安静的下四分之一，禁止白底、分屏或画框。

完整示例（SSR）：
{"imagePrompt":"Mara Vale \\(Last Train North\\) has a young adult face with freckles, long copper hair in a single braid, storm-gray eyes and a brass swallow pin on her indigo coat. The last train has just left. Seen from inside the carriage, she runs alongside the rain-streaked window, breaking into a breathless smile as her raised palm nearly touches the glass. Her braid and coat stream back along the curve of the platform. A passing amber lamp catches her eyes and the wet brass pin against deep teal evening haze. Blurred droplets lead past her face toward distant rails. Intimate vertical portrait, clear face in the upper third, all hair in frame with room above. Full bleed environment to every edge, quiet dark lower quarter. Fine anime linework, layered cel shading, warm rim light, no text or borders."}

完整示例（R）：
{"imagePrompt":"Ivo Reed \\(The Letter Room\\) has a narrow adult face, short dark hair in tight curls, green eyes and round brass glasses. He suppresses a laugh as he peers over a folded letter held against his red sweater. Soft window light grazes his curls and bounces off the paper onto his chin. Waist up, clear eyes, full hair in frame with space above. Precise lines and rich cel shading. Large isolated character cutout on pure white, no scenery, cast shadow or text."}`;
var LAYERED_IMAGE_OUTPUT = String.raw`${OUTPUT_RULE}
UR 用同一瞬间设计两张可独立使用的素材。两段分别写明相同的机位、光源方向、主色和运动方向，不能用“同上”代替。只重做一层时原样返回已完成的另一段，按已有构图配合。
- imagePrompt 写白底人物。让角色独有的意象与姿态组成强烈的大轮廓，可让一件标志物沿动作形成局部前景。材质、边缘光与反射光细腻，意象靠近人物、边界清楚，脱离背景也能独立成立。${CUTOUT_RULE}
- subjectPrompt 写铺满四边的无人环境。用远景和两侧景物呼应意象，中央留给人物，底部安静偏暗。禁止人物、姓名、IP 标签、人影、人物倒影或重复绘制前景道具。

完整示例（UR）：
{"imagePrompt":"Neri \\(The Silk River\\) has a round youthful face, short ink-blue hair with silver tips, amber eyes with ring-shaped pupils and pearl drop earrings. A sudden gust lifts her ivory sleeves as she turns to follow a single long translucent silk carp curling up around her from left to right. Her delighted eyes meet its golden eye. Low angle, warm lantern light from the lower left glows through the fins and reflects on her cheeks against cool indigo folds. Precise anime linework, luminous rim light, layered cel shading. Large isolated character cutout on pure white, face high in frame, hair fully visible with space above, no scenery, cast shadows or text.","subjectPrompt":"An empty riverside festival at blue hour, seen from a low angle. Amber lanterns at the lower left cast warm light across deep indigo roof tiles. Long pennants along the outer eaves stream from left to right toward distant misty hills. Full bleed vertical anime environment, softly lit open center, quiet dark lower quarter, no figures, silhouettes or text."}`;
var SERIES_LOOK = [
  "a sunlit elevated city crossing, acid-lime reflected light on wet concrete and wind-blown paper tickets",
  "an editorial fashion stage with chrome reflectors, crimson silk in motion and vermilion confetti",
  "a rain-dark alloy workshop with exposed titanium frames, hard electric-cyan light and welding sparks",
  "a faceted black-glass mirror installation where magenta and prismatic edge light refract through smoky quartz"
];
var COSTUME = {
  第一型: "the character's own default appearance",
  日常型: "relaxed everyday wear with a daily accessory",
  学徒型: "academy apprentice uniform with a student crest",
  社团型: "after-school club sportswear with a club emblem",
  便装型: "off-duty streetwear layers and casual sneakers",
  睡衣型: "silky off-shoulder sleepwear with delicate lace trim",
  温泉型: "loosely draped spa robe and bathhouse towel wrap",
  应援型: "cropped athletic cheerleader outfit with pleated mini skirt",
  炎夏型: "summer beachwear with a breezy resort cover-up",
  新春型: "festive new year traditional attire with auspicious motifs",
  圣夜型: "festive winter holiday coat with plush fur trim",
  华宴型: "formal gala evening attire with refined jewelry",
  花嫁型: "ceremonial white wedding attire with floral accents",
  女仆型: "frilly maid attire with lace apron and thigh-high stockings",
  旗袍型: "form-fitting high-slit qipao with cutout accents",
  侍从型: "heraldic squire attire with light armor and buckler",
  武装型: "engraved knight plate armor with open-faced headgear",
  异界型: "exotic otherworldly traveler attire with arcane sigils",
  机能型: "urban tactical techwear with modular straps and gear",
  怪盗型: "sleek phantom-thief attire with flowing cape and tilted hat",
  狂战型: "wild strapped leather battle gear with exposed midriff",
  幻装型: "ethereal translucent fantasy robes with prismatic accents",
  暗堕型: "revealing dark corrupted battlewear with strap cutouts and glowing fissures",
  乖离型: "asymmetrical dual-polarity armor with floating prism shards",
  终焉型: "apocalyptic sovereign cloak and dark crowned regalia",
  魅魔型: "revealing cutout succubus corset with garter stockings, horns, and bat wings",
  修女型: "ornate nun habit with sheer veil, high slit, and rosary"
};
var cardFields = ["id", "characterId", "characterName", "seriesId", "formPrefix", "formDescription", "rarity", "name", "classId", "skillName", "skillEffect", "cutoutUrl", "seriesTheme", "authored"];
var take = (value, fields2) => Object.fromEntries(fields2.map((key) => [key, value[key]]));
var usesCutout = (rank) => ["N", "R", "SR"].includes(rank);
var isDefaultForm = (card) => card.formPrefix === "第一型";
var presetOutfit = (card) => card.formDescription || isDefaultForm(card) ? "" : COSTUME[card.formPrefix];
var REDRAW_COST = 50;
var PREVIOUS_REDRAW_COST = 100;
function profileFor(ctx, card) {
  return card.characterId === "user" || Number.isSafeInteger(card.characterId) ? ctx.holoCards?.profile(card.characterId) || {} : {};
}
function validPrompt(text2) {
  const words = typeof text2 === "string" && text2.match(/[a-z]+/gi);
  return words && words.length >= 30 && words.length <= 220 && text2.length <= 1800 && !/[\u3400-\u9fff]/u.test(text2);
}
function readEtching(raw, layered, identity, requirements) {
  const value = JSON.parse(raw);
  if (!value || typeof value !== "object" || Array.isArray(value) || Object.keys(value).some((key) => key !== "imagePrompt" && key !== "subjectPrompt")) return null;
  const { imagePrompt, subjectPrompt = "" } = value;
  if (typeof imagePrompt !== "string" || layered && typeof value.subjectPrompt !== "string") return null;
  const figure = requirements.currentSubject || (requirements.backgroundOnly ? imagePrompt : figurePrompt(imagePrompt, identity));
  if (!requirements.currentSubject && !validPrompt(figure)) return null;
  if (!layered) return subjectPrompt === "" ? { prompt: figure, subjectPrompt: "" } : null;
  const background = requirements.currentBackground || subjectPrompt;
  if (!requirements.currentBackground && (!validPrompt(background) || hasBackgroundTag(background, identity))) return null;
  return { prompt: background, subjectPrompt: figure };
}
async function etch(ctx, card, profile, signal, requirements = {}) {
  const outfit = presetOutfit(card) || (!isDefaultForm(card) && !card.seriesTheme ? card.formPrefix : "");
  const layered = card.rarity === "UR";
  const identity = cardIdentity(profile);
  const rules = `${CAST_RULES}

${layered ? LAYERED_IMAGE_OUTPUT : SINGLE_IMAGE_OUTPUT}`;
  const characterName = profile.imageName || card.characterName;
  const turnData = [
    `角色「${characterName}」，卡名「${card.name}」，稀有度 ${card.rarity}。`,
    requirements.backgroundOnly ? "" : identity.instruction,
    card.seriesTheme ? `用户指定系列主题：${card.seriesTheme}` : "",
    `卡型「${card.formPrefix}」。${card.formDescription ? `用户自定义卡型描述：${card.formDescription}` : isDefaultForm(card) ? `卡型风格要求：${COSTUME[card.formPrefix]}（请直接使用角色自己的默认外观与原设服装，不额外换装）。` : outfit ? `卡型风格要求：${outfit}` : "服装由本次系列主题决定，省略默认卡型服装。"}`,
    `仅供灵感，允许略过：${classNames[card.classId] || card.classId}，技能「${card.skillName || ""}」。`
  ].filter(Boolean).join("\n");
  const hasDirection = requirements.subject || layered && (requirements.background || requirements.currentSubject || requirements.currentBackground);
  const customTask = [
    hasDirection ? "" : `若多个构思同样合适，本次可优先考虑「${CONCEPTS[Math.floor(Math.random() * CONCEPTS.length)]}」。`,
    requirements.subject ? `用户对${card.rarity === "SSR" ? "插画" : "立绘"}的额外要求：${requirements.subject}。请落实到 imagePrompt。` : "",
    layered && requirements.background ? `用户对背景的额外要求：${requirements.background}。请落实到 subjectPrompt。` : "",
    layered && requirements.currentSubject ? `已完成的人物层描述：${requirements.currentSubject}。请在 imagePrompt 原样返回，本次只重做背景。` : "",
    layered && requirements.currentBackground ? `已完成的背景层描述：${requirements.currentBackground}。请在 subjectPrompt 原样返回，本次只重做立绘。` : "",
    requirements.backgroundOnly ? "只设计无人背景，subjectPrompt 不得带入人物或身份标签。" : "核对 imagePrompt 开头的角色身份、原作标签和固有外观，换装时也必须保留角色辨识特征。",
    `为「${card.name}」按 ${card.rarity} 的素材规格交付英文原画描述，按约定 JSON 返回。`
  ].filter(Boolean).join("\n");
  const persona = profile.persona || characterName;
  const parse = (text2) => readEtching(text2, layered, identity, requirements);
  const raw = await ctx.llm.complete(
    {
      scope: "card-forge",
      rules,
      worldScope: "photo",
      personas: [persona],
      characterName,
      turnData,
      scanData: [persona, turnData].join("\n"),
      task: customTask
    },
    { responseFormat: "json", thinkingEffort: "low", signal, retry: {
      accepts: (text2) => {
        try {
          return Boolean(parse(text2));
        } catch {
          return false;
        }
      },
      taskSuffix: "\n请重新核对素材规格、字段和长度。" + (requirements.backgroundOnly ? "背景只写无人环境，禁止写入姓名和标签。" : "请重写人物字段，首句必须以正确姓名和已知原作标签开头，紧接着写清资料中的发色、发型、瞳色和标志物。")
    } }
  );
  return parse(raw);
}
function fallbackBrief(card, profile) {
  const identity = cardIdentity(profile);
  const { appearance } = identity;
  if (card.seriesTheme || card.formDescription) return {};
  if (!appearance || !/[a-z]{3}/i.test(appearance) || /[\u3400-\u9fff]/u.test(appearance)) return {};
  const figure = figurePrompt(appearance, identity);
  if (!figure) return {};
  const outfit = isDefaultForm(card) ? "" : COSTUME[card.formPrefix] || "a costume matching the series";
  const wearing = outfit ? ` wearing ${outfit}` : "";
  const portrait = `${figure}${wearing}. Large vertical portrait, clear eyes in the upper third, all hair in frame with room above. Fine anime linework, rich cel shading, luminous rim light.`;
  const cutout = "Isolated on pure white, crisp contours, no scenery, cast shadow or text.";
  const poses = {
    N: "Close portrait, a hint of recognition in the eyes, gentle side light across the cheek.",
    R: "Waist up, turning toward a familiar voice with a half smile, warm light catching the eyes.",
    SR: "A sudden turn into the wind, a sweeping diagonal silhouette traced by a narrow arc of amber light."
  };
  if (usesCutout(card.rarity)) return { prompt: `${portrait} ${poses[card.rarity]} ${cutout}` };
  const setting = SERIES_LOOK[(card.seriesId - 1) % SERIES_LOOK.length] || SERIES_LOOK[0];
  const lighting = "Slight low angle, amber backlight from the upper right, cool reflected light from below.";
  if (card.rarity === "UR") return {
    prompt: `Empty panoramic view of ${setting}. ${lighting} Full bleed vertical anime environment, open center, subdued dark lower quarter, no people, silhouettes, reflections of people or text.`,
    subjectPrompt: `${portrait} Suspended mid-turn, eyes following a single translucent ribbon of light curling around the shoulders and lifting toward the upper right. ${lighting} ${cutout}`
  };
  return { prompt: `${portrait} A fleeting glance back in ${setting}. A gust sweeps across the foreground and lifts strands of hair into the light. ${lighting} Deep atmospheric perspective, full bleed environment to all edges, quiet dark lower quarter, no text or borders.` };
}
function createForge(ctx, { read, update, onPrintReady, versionPrintAssets }) {
  const ledger = ctx.holoCards?.ledger;
  const entries = /* @__PURE__ */ new Map();
  const revealed = /* @__PURE__ */ new Map();
  const live = /* @__PURE__ */ new Map();
  const controller = new AbortController();
  const waiting = /* @__PURE__ */ new Map();
  const redraws = /* @__PURE__ */ new Map();
  let active2 = null;
  let activeEntry = null;
  let hydrated = false;
  let worker = null;
  function remember(id, entry) {
    entries.delete(id);
    entries.set(id, entry);
    if (entries.size > 256) entries.delete(entries.keys().next().value);
    return entry;
  }
  function load(id) {
    if (active2 === id && activeEntry) return activeEntry;
    if (entries.has(id)) return remember(id, entries.get(id));
    const stored = ledger ? ledger.load(id) : read()?.forge?.[id];
    return remember(id, stored ? { ...stored } : null);
  }
  function publicEntry(id, entry) {
    if (!entry) return null;
    if (entry.previous) return publicEntry(id, entry.previous);
    const view = {
      cardId: id,
      artJobId: id,
      artStatus: entry.textOnly ? "fallback" : entry.status,
      artProgress: entry.status === "ready" ? 1 : 0,
      redrawFailed: Boolean(entry.failedRedraw),
      artCleanupOnly: Boolean(entry.useStanding)
    };
    if (!entry.url) return view;
    const oldLowRank = !entry.layout && Number(id.split("-").at(-1)) <= 2;
    view.artUrl = entry.url;
    view.artLayout = entry.layout || (oldLowRank ? "cutout" : "scene");
    view.sceneSubjectUrl = entry.layout === "layered" ? entry.subjectUrl : "";
    if (entry.layout === "cutout") view.cutoutUrl = entry.url;
    return view;
  }
  function lookup(id) {
    const view = revealed.has(id) ? revealed.get(id) : publicEntry(id, load(id));
    if (redraws.has(id)) return {
      ...view,
      cardId: id,
      artJobId: id,
      artStatus: "pending",
      artProgress: 0,
      ...live.get(id),
      redrawPending: true,
      redrawFailed: false,
      artCleanupOnly: false
    };
    return view && { ...view, ...live.get(id), redrawPending: false };
  }
  function finishedPrint(id) {
    const view = publicEntry(id, load(id));
    return view?.artStatus === "ready" && view.artUrl ? view : null;
  }
  function publish(id, extra2, paidRedraw = false) {
    if (revealed.has(id) || redraws.has(id) || paidRedraw) {
      ctx.events?.emit("holo-forge", versionPrintAssets({ ...lookup(id), ...extra2 }));
    }
  }
  function store(entry) {
    if (ledger) ledger.save(entry);
    else update((state) => {
      const id = entry.card.id, previous = state.forge?.[id];
      if (!entry.useStanding && !entry.textOnly && entry.status !== "pending" && previous?.status === "pending" && !previous.textOnly && Object.hasOwn(state.cards || {}, id)) {
        const unread = state.tray ||= [];
        if (!unread.includes(id)) unread.push(id);
      }
      (state.forge ||= {})[id] = { ...entry };
    });
    remember(entry.card.id, entry);
    if (revealed.has(entry.card.id)) revealed.set(entry.card.id, publicEntry(entry.card.id, entry));
  }
  function progress(id, change) {
    if (controller.signal.aborted) return;
    live.set(id, { ...live.get(id), ...change });
    publish(id);
  }
  async function run(entry) {
    const { card } = entry;
    const signal = controller.signal;
    if (entry.textOnly || !ctx.holoCards) return;
    if (!needsGeneratedArt(card.rarity) && !entry.version) {
      entry.textOnly = true;
      return;
    }
    const layout = usesCutout(card.rarity) ? "cutout" : card.rarity === "UR" ? "layered" : "scene";
    const part = layout === "cutout" ? "subject" : layout === "layered" ? "background" : "scene";
    const cachedArt = ctx.holoCards.cached(card.id, part, entry.version);
    if (layout === "layered") entry.subjectUrl = ctx.holoCards.cached(card.id, "subject", entry.version) || "";
    if (cachedArt && (layout !== "layered" || entry.subjectUrl)) {
      Object.assign(entry, { url: cachedArt, layout });
      return;
    }
    if (!ctx.holoCards.available?.()) return;
    const profile = profileFor(ctx, card);
    const figureKey = layout === "layered" ? "subjectPrompt" : "prompt";
    if (entry.briefLayout === layout && entry.prompt && !entry.remote && !entry.subjectUrl) {
      const identity = cardIdentity(profile);
      entry[figureKey] = figurePrompt(entry[figureKey], identity);
      if (layout === "layered" && hasBackgroundTag(entry.prompt, identity)) delete entry.prompt;
    }
    if (entry.briefLayout !== layout || !entry.prompt || !entry[figureKey]) {
      delete entry.prompt;
      delete entry.subjectPrompt;
      let brief;
      if (ctx.llm && (profile.persona || entry.previous)) {
        try {
          brief = await etch(ctx, card, profile, AbortSignal.any([signal, AbortSignal.timeout(12e4)]));
        } catch {
          signal.throwIfAborted();
        }
      }
      Object.assign(entry, brief || fallbackBrief(card, profile), { briefLayout: layout });
      store(entry);
    }
    if (!entry.prompt || layout === "layered" && !entry.subjectPrompt) return;
    async function render(part2, prompt) {
      const cached = ctx.holoCards.cached(card.id, part2, entry.version);
      if (cached) return cached;
      const outfit = presetOutfit(card);
      if (part2 !== "background" && outfit && !prompt.toLowerCase().includes(outfit)) {
        prompt += ` Required costume and accessories: ${outfit}.`;
      }
      const subjectPass = part2 === "subject" && layout === "layered";
      const generated = await ctx.holoCards.render(card, prompt, {
        signal: AbortSignal.any([signal, AbortSignal.timeout(24e4)]),
        onSubmitted(remote) {
          if (!signal.aborted) {
            entry.remote = remote;
            store(entry);
          }
        },
        onProgress(event) {
          if (!Number.isFinite(event.progress)) return;
          const fraction = Math.min(1, Math.max(0, event.progress));
          const pct = 0.12 + 0.84 * (layout === "layered" ? (fraction + (subjectPass ? 0 : 1)) / 2 : fraction);
          if (pct > (live.get(card.id)?.artProgress || 0) + 0.025) progress(card.id, { artProgress: pct });
        }
      }, part2);
      signal.throwIfAborted();
      if (!generated?.url) throw Error("生图服务未返回卡面");
      return generated.url;
    }
    if (layout === "layered") {
      entry.subjectUrl = await render("subject", entry.subjectPrompt);
      store(entry);
    }
    entry.url = await render(part, entry.prompt);
    entry.layout = layout;
  }
  async function drain() {
    while (waiting.size && !controller.signal.aborted) {
      let id, best = Infinity;
      for (const [key, priority] of waiting) {
        if (priority < best) {
          id = key;
          best = priority;
        }
        if (priority === 0) break;
      }
      waiting.delete(id);
      const request = redraws.get(id);
      let entry = load(id);
      if (request && entry?.version !== request.version) {
        const previous = entry ? {
          ...take(entry, ["url", "subjectUrl", "layout", "version"]),
          card: { id },
          status: entry.url ? "ready" : "fallback"
        } : { card: { id }, status: "fallback" };
        entry = { card: take(request.card, cardFields), version: request.version, previous, status: "pending" };
        store(entry);
      }
      if (!entry) continue;
      active2 = id;
      activeEntry = entry;
      try {
        await run(entry);
      } catch {
      }
      if (controller.signal.aborted) return;
      entry.status = entry.url && entry.layout ? "ready" : "fallback";
      if (request && entry.status !== "ready") {
        entry = { ...entry.previous, failedRedraw: request.version };
      } else {
        delete entry.previous;
      }
      if (entry.status === "ready") {
        delete entry.remote;
        delete entry.prompt;
        delete entry.subjectPrompt;
      }
      if (entry.status === "ready" || entry.textOnly) {
        if (entry.card.rarity === "N") delete entry.prompt;
        entry.card = { id };
      }
      entry.retryAfter = Date.now() + 5 * 6e4;
      live.delete(id);
      store(entry);
      if (request) finishRedraw(id, request.version, Boolean(entry.failedRedraw));
      activeEntry = entry;
      if (entry.status === "ready" && !entry.failedRedraw) onPrintReady?.(id);
      publish(id, request && entry.failedRedraw ? { tickets: read().wallet.tickets } : void 0, Boolean(request));
      active2 = null;
      activeEntry = null;
    }
  }
  function start() {
    if (worker || controller.signal.aborted || !waiting.size) return;
    worker = Promise.resolve().then(drain).catch((error) => {
      if (!controller.signal.aborted) console.warn("[holo-card-arena] 卡面存档写入失败", error.message);
    }).finally(() => {
      worker = null;
      active2 = null;
      activeEntry = null;
      start();
    });
  }
  function schedule(id, entry) {
    waiting.set(id, entry.textOnly ? 2 : entry.idle ? 1 : 0);
  }
  function resume() {
    if (hydrated) return;
    const shouldResume = (id, job) => !isLegacyCard(id) && (!job.idle || /-[0-2]$/.test(id));
    if (ledger) {
      ledger.migrate();
      for (const job of ledger.pending()) if (shouldResume(job.id, job)) schedule(job.id, job);
    } else {
      for (const [id, entry] of Object.entries(read()?.forge || {})) {
        if (entry?.card?.id === id && entry.status === "pending" && shouldResume(id, entry)) schedule(id, entry);
      }
    }
    hydrated = true;
    start();
  }
  function finishRedraw(id, version, failed) {
    if (failed) {
      try {
        ctx.holoCards?.discardFailedRedraw?.(id, version);
      } catch (error) {
        console.warn("[holo-card-arena] 重绘残图清理失败", error.message);
      }
    }
    update((state) => {
      if (state.redraws?.[id] !== version) return;
      if (failed) state.wallet.tickets += state.redrawCosts?.[id] ?? PREVIOUS_REDRAW_COST;
      delete state.redraws[id];
      if (state.redrawCosts) delete state.redrawCosts[id];
    });
    redraws.delete(id);
  }
  function redraw(card, version) {
    const id = card.id;
    const entry = load(id);
    if (entry?.failedRedraw === version || entry?.version === version && entry.status === "ready") {
      finishRedraw(id, version, entry.failedRedraw === version);
      return;
    }
    if (redraws.has(id)) return;
    redraws.set(id, { card, version });
    waiting.set(id, 0);
    start();
    publish(id);
  }
  function queue(card, { idle = false } = {}) {
    resume();
    if (controller.signal.aborted || !needsGeneratedArt(card?.rarity)) return false;
    const id = card.id;
    if (active2 === id || redraws.has(id) || waiting.has(id) && (idle || waiting.get(id) === 0)) return false;
    const entry = load(id) || {};
    if (entry.status === "ready" && !entry.textOnly) return false;
    if (entry.retryAfter > Date.now() && !entry.textOnly) return false;
    Object.assign(entry, { card: take(card, cardFields), textOnly: false, idle, status: "pending" });
    delete entry.failedRedraw;
    delete entry.useStanding;
    store(entry);
    schedule(id, entry);
    start();
    publish(id);
    return true;
  }
  return {
    resume,
    queue,
    redraw,
    lookup,
    finishedPrint,
    installPrint(entry) {
      store(entry);
      onPrintReady?.(entry.card.id);
    },
    tray(state) {
      const ids = ledger ? ledger.tray() : [
        ...(state.tray || []).filter((id) => !state.forge?.[id]?.useStanding),
        ...Object.entries(state.forge || {}).filter(([, entry]) => !entry.useStanding && !entry.textOnly && entry.status === "pending").map(([id]) => id)
      ];
      return [.../* @__PURE__ */ new Set([...ids, ...redraws.keys()])].filter((id) => !isLegacyCard(id) && Object.hasOwn(state.cards || {}, id));
    },
    seen(ids, state) {
      const owned = new Set(ids.filter((id) => typeof id === "string" && Object.hasOwn(state.cards || {}, id) && !redraws.has(id)));
      if (!owned.size) return;
      if (ledger) ledger.seen([...owned]);
      else update((latest) => {
        latest.tray = (latest.tray || []).filter((id) => !owned.has(id) || !["ready", "fallback"].includes(latest.forge?.[id]?.status));
      });
    },
    // Only owned cards receive live previews of the job's progress.
    decorate(card) {
      if (!revealed.has(card.id)) revealed.set(card.id, publicEntry(card.id, load(card.id)));
      return { ...card, ...lookup(card.id) };
    },
    jobs: (ids) => Array.from(ids || [], (id) => lookup(id)).filter(Boolean),
    isIdle: () => !active2 && !waiting.size && Boolean(ctx.holoCards?.idle?.()),
    async dispose() {
      controller.abort();
      waiting.clear();
      live.clear();
      await worker;
    }
  };
}

// seriesStudio.mjs
var COVER_RULES = `你是角色卡包的封面插画师。为指定系列设计一张无字竖幅主题插画，只有指定主角入镜，人物面部靠上，底部留排印空间。遵循角色五官、发型和标志物，服装、场景、道具体现用户的系列主题。采用日系漫画墨线、分色硬光与少量印刷网点。不要画卡框、包装袋、文字或数值。
只返回一个合法 JSON 对象，顶层为 {}。所有字段必填，严格按示例结构输出，禁止代码围栏、解释或额外字段。
{"imagePrompt":"A silver-haired courier in a blue summer shirt stands beside a seaside kiosk, holding a glass soda bottle. Her familiar star hairpin catches the sunlight. Ocean waves and a striped parasol frame her face in the upper half. Vertical anime screenprint illustration, crisp ink contours, hard separated colors, generous quiet space at the bottom, no text or borders."}
imagePrompt 为 40–180 个英文单词的完整插画提示词，包含主角身份外观、符合指定主题的服饰、动作、场景和光线；不可出现本系列以外的人物。`;
var TYPE_RULES = `你负责为角色卡牌系列筛选已有卡型。按系列描述中的题材、服装、活动和场景，从候选中选出所有适合本系列的卡型。没有特别贴合的专门卡型时，可选择最相近且不冲突的通用卡型。
只返回一个合法的 JSON 对象，顶层为 {}，严格使用示例字段。cardTypes 必填，是至少含一个元素且无重复项的字符串数组。每项必须逐字使用候选中的卡型名称。禁止代码围栏、解释或额外字段。
{"cardTypes":["炎夏型","便装型"]}`;
var builtInTypes = Object.values(FORMS).flat().map((name2) => ({ name: name2, description: COSTUME[name2] }));
var pick = (items) => items[Math.floor(Math.random() * items.length)];
var drawFrom = (cardTypes, customForms) => (rarity2) => {
  const name2 = pick(cardTypes);
  return drawCardDetails(rarity2, name2, customForms?.find((form) => form.name === name2));
};
function registerSeriesStudio({ ctx, get, post, read, ensure, checkMutation, mutateOnce }) {
  const controller = new AbortController();
  const coverJobs = /* @__PURE__ */ new Map();
  const publishing = /* @__PURE__ */ new Set();
  ctx.router.post("/series/cover/upload", async (req, res, next) => {
    try {
      ensure();
      const url = await ctx.holoCards.saveSeriesCover(req.body?.data);
      res.json({ url });
    } catch (error) {
      next(error);
    }
  });
  const touch = (state) => {
    refreshManifests(state);
    state.rosterVersion = (state.rosterVersion || 0) + 1;
    state.cardsVersion = (state.cardsVersion || 0) + 1;
  };
  get("/series/studio", () => {
    const state = ensure(true);
    const actors = state.roster.filter((a) => a.active !== false).map(({ id, name: name2 }) => ({ id, name: name2 })).sort(compareCharacterNames);
    return { actors, nextSeriesId: state.nextSeriesId || 7 };
  });
  post("/series/target", (body, present) => {
    mutateOnce("series-target", body, [body.seriesId], (state) => {
      if (!state.series.some((s) => s.id === body.seriesId && s.cards.length)) throw new Error("系列尚未发行");
      state.collectingSeriesId = body.seriesId;
    });
    return { state: present() };
  });
  post("/series/publish", async (body, present) => {
    const args = [body.name, body.theme, body.characterIds, body.coverUrl, body.coverCharacterId, body.accent, body.randomCharacters];
    const { token, prior } = checkMutation("series-publish", body, args);
    if (prior) return { state: present(null), seriesId: prior.value };
    if (publishing.has(token)) throw fault("系列正在发行中，请稍候", 409);
    const saved = ensure(true);
    const input = validateSeriesInput(body, saved.roster);
    validateCover(input.coverUrl);
    publishing.add(token);
    try {
      const customForms = saved.customForms || [];
      const cardTypes = await selectCardTypes(input, [...builtInTypes, ...customForms]);
      ensure(true);
      const { value: seriesId } = mutateOnce("series-publish", body, args, (state) => {
        const current = validateSeriesInput(body, state.roster);
        const id = state.nextSeriesId++;
        state.series.push(makeSeries(id, { ...current, cardTypes }, "custom", drawFrom(cardTypes, customForms)));
        touch(state);
        return id;
      });
      return { state: present(null), seriesId };
    } finally {
      publishing.delete(token);
    }
  });
  async function selectCardTypes({ name: name2, theme }, candidates) {
    const turnData = `系列名称：${name2}
系列描述：${theme}
可用卡型：
${candidates.map(({ name: name3, description }) => `- ${name3}：${description}`).join("\n")}`;
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(12e4)]);
    const raw = await ctx.llm.complete(
      {
        scope: "series-types",
        rules: TYPE_RULES,
        worldScope: "photo",
        turnData,
        scanData: `系列名称：${name2}
系列描述：${theme}`,
        task: `根据用户指定的系列描述「${theme}」筛选适合的卡型，严格返回 cardTypes JSON 对象。`
      },
      { responseFormat: "json", thinkingEffort: "low", signal }
    );
    signal.throwIfAborted();
    let result;
    try {
      result = JSON.parse(raw);
    } catch {
    }
    const types = result?.cardTypes;
    const names = new Set(candidates.map((type2) => type2.name));
    if (!result || Object.keys(result).length !== 1 || !Array.isArray(types) || !types.length || new Set(types).size !== types.length || types.some((type2) => !names.has(type2))) {
      throw fault("模型未返回有效的卡型列表，请重试发行", 502);
    }
    return types;
  }
  post("/series/expand", (body, present) => {
    mutateOnce("series-expand", body, [body.seriesId, body.count], (state) => {
      const series = state.series.find((s) => s.id === body.seriesId && s.origin === "custom");
      if (!series) throw new Error("请选择自定义系列");
      if (!Number.isInteger(body.count) || body.count < 20 || body.count > 100 || series.cards.length + body.count > 1e3) throw new Error("每次可追加 20–100 张，系列最多 1000 张");
      const actors = series.characterIds.map((id) => state.roster.find((a) => a.id === id)).filter(Boolean);
      if (!actors.length) throw new Error("没有可用角色");
      appendSeriesCards(series, body.count, actors, series.cardTypes?.length ? drawFrom(series.cardTypes, state.customForms) : void 0);
      touch(state);
    });
    return { state: present(null) };
  });
  post("/series/cover", (body, present) => {
    mutateOnce("series-cover", body, [body.seriesId, body.coverUrl, body.accent, body.coverCharacterId], (state) => {
      const series = state.series.find((s) => s.id === body.seriesId && s.origin === "custom");
      if (!series) throw new Error("请选择自定义系列");
      validateCover(body.coverUrl, series.coverUrl);
      series.coverUrl = body.coverUrl;
      series.coverCharacterId = state.roster.some((actor) => actor.id === body.coverCharacterId) ? body.coverCharacterId : null;
      if (SERIES_COLORS.includes(body.accent)) series.accent = body.accent;
      series.coverRevision++;
    });
    return { state: present() };
  });
  get("/series/cover/job/:id", (req) => ({ job: coverJobs.get(req.params.id)?.job || null }));
  post("/series/cover/discard", (body) => {
    coverJobs.get(body.id)?.controller.abort();
    coverJobs.delete(body.id);
    return {};
  });
  post("/series/cover/generate", (body) => {
    const state = read();
    const series = state.series?.find((item) => item.id === body.seriesId && item.origin === "custom");
    if (body.seriesId != null && !series) throw fault("请选择自定义系列");
    const input = validateSeriesInput(series ? { ...series, coverCharacterId: body.coverCharacterId, randomCharacters: true } : body, state.roster);
    input.coverCharacterId ??= pick(input.actors).id;
    if (!ctx.holoCards?.available()) throw new Error("生图服务暂不可用，可上传封面");
    const job = { id: randomUUID2(), status: "pending" };
    const taskController = new AbortController();
    const signal = AbortSignal.any([controller.signal, taskController.signal, AbortSignal.timeout(3e5)]);
    coverJobs.set(job.id, { job, controller: taskController });
    void generateCover(input, job, signal).finally(() => {
      if (coverJobs.has(job.id)) setTimeout(() => coverJobs.delete(job.id), 6e5).unref();
    });
    return { job };
  });
  async function generateCover(input, job, signal) {
    try {
      const profile = ctx.holoCards.profile(input.coverCharacterId, { variant: "full" });
      const persona = profile?.persona || "";
      const turnData = `系列名称：${input.name}。用户指定主题：${input.theme}。仅描绘指定主角，其他角色不入镜。`;
      const raw = await ctx.llm.complete(
        {
          scope: "series-cover",
          rules: COVER_RULES,
          worldScope: "photo",
          personas: [persona],
          turnData,
          scanData: [persona, turnData].join("\n"),
          task: `为「${input.name}」创作封面插画，必须落实用户指定主题：${input.theme}。严格返回 imagePrompt JSON 对象。`
        },
        { responseFormat: "json", thinkingEffort: "low", signal }
      );
      signal.throwIfAborted();
      const parsed = JSON.parse(raw);
      const words = parsed?.imagePrompt?.match(/[a-z]+/gi)?.length || 0;
      if (Array.isArray(parsed) || Object.keys(parsed).length !== 1 || words < 40 || words > 180 || /[\u3400-\u9fff]/u.test(parsed.imagePrompt)) throw new Error("封面描述未通过校验，请重试");
      const result = await ctx.holoCards.renderSeriesCover(input.coverCharacterId, parsed.imagePrompt, signal);
      signal.throwIfAborted();
      if (!result?.url) throw new Error("封面生成未返回图片");
      Object.assign(job, { status: "ready", url: result.url, characterId: input.coverCharacterId });
    } catch (error) {
      Object.assign(job, { status: "failed", error: error.name === "TimeoutError" ? "封面制作超时，请重试" : String(error.message).slice(0, 200) });
    }
  }
  return { dispose: () => {
    controller.abort();
    coverJobs.clear();
  } };
}

// cardStudio.mjs
init_thumbnailCanvas();
var extra = (value) => {
  if (value == null) return "";
  if (typeof value !== "string" || value.length > 1200) throw fault("额外要求请控制在 1200 字以内");
  return value.trim();
};
var DRAFT_ID = "holo-card-arena-card-draft";
var validId = (id) => typeof id === "string" && /^[a-f0-9]{32}$/.test(id);
var matches = (work, selection) => work && ["characterId", "seriesId", "rarity", "formPrefix"].every((key) => work.card[key] === selection[key]);
function registerCardStudio({ ctx, get, post, read, mutateOnce, forge }) {
  let running;
  function saveDraft(state) {
    const old = ctx.db.load(DRAFT_ID);
    ctx.db.write(DRAFT_ID, "卡牌制作草稿", state, old?.revision ?? 0);
  }
  function readDraft() {
    const state = ctx.db.load(DRAFT_ID)?.state ?? {};
    const job = state.work?.job;
    if (job?.status === "pending" && running?.id !== job.id) {
      Object.assign(job, { status: "failed", phase: "", error: "生成服务已重启，请重新生成。" });
      saveDraft(state);
    }
    return state;
  }
  function visibleDraft(state = readDraft()) {
    if (!state.work) return { selection: state.selection ?? null, work: null };
    const { subjectPrompt, backgroundPrompt, entry, ...work } = state.work;
    return { selection: state.selection, work };
  }
  const selection = (body, state) => {
    const series = state.series.find((s) => s.id === body.seriesId);
    const actor = body.characterId === "user" ? { id: "user", name: "我", artUrl: ctx.holoCards.profile("user")?.portrait || "" } : state.roster.find((a) => a.id === body.characterId && a.active !== false);
    if (!series || series.cards.length >= 1e3) throw fault("请选择未满 1000 张的系列");
    if (!actor) throw fault("请选择可用角色");
    const customForm = state.customForms?.find((form) => form.name === body.formPrefix);
    if (!RARITIES.includes(body.rarity) || !Object.values(FORMS).flat().includes(body.formPrefix) && !customForm) throw fault("请选择有效的卡型和等级");
    return { series, actor, customForm };
  };
  function draft(body, prior) {
    if (matches(prior, body)) return prior;
    const state = read();
    const { series, actor, customForm } = selection(body, state);
    const entry = createAuthoredEntry(series.id, actor, body.rarity, body.formPrefix, customForm);
    if (actor.id === "user") entry.userPortrait = actor.artUrl;
    const draftSeries = { ...series, cards: [...series.cards, entry] };
    const card = buildCatalog({ ...state, series: [draftSeries] }).get(entry.id);
    return { id: entry.id, entry, card, subjectUrl: "", backgroundUrl: "" };
  }
  const editing = (body) => ({
    characterId: body.characterId,
    seriesId: body.seriesId,
    rarity: body.rarity,
    formPrefix: body.formPrefix,
    subjectExtra: extra(body.subjectExtra),
    backgroundExtra: body.rarity === "UR" ? extra(body.backgroundExtra) : ""
  });
  const forms = (state) => [.../* @__PURE__ */ new Set([...Object.values(FORMS).flat(), ...(state.customForms || []).map((form) => form.name)])];
  get("/card-studio", () => ({
    actors: [{ id: "user", name: "我" }, ...read().roster.filter((a) => a.active !== false).map(({ id, name: name2 }) => ({ id, name: name2 })).sort(compareCharacterNames)],
    forms: forms(read()),
    customForms: read().customForms || [],
    rarities: RARITIES,
    ...visibleDraft()
  }));
  get("/card-studio/work", () => visibleDraft());
  post("/card-studio/draft", (body) => {
    const saved = readDraft();
    if (running || (saved.work?.id ?? null) !== body.cardId) throw fault("草稿已更新，请重新打开制作器", 409);
    selection(body, read());
    saveDraft({ ...saved, selection: editing(body) });
    return {};
  });
  post("/card-studio/clear", (body) => {
    const work = readDraft().work;
    if ((work?.id ?? null) !== body.cardId) throw fault("草稿已更新，请重新打开制作器", 409);
    saveDraft({});
    running?.controller.abort();
    running = null;
    return visibleDraft({});
  });
  post("/card-studio/preview", (body) => {
    if (running) throw fault("图片正在制作，请等待完成", 409);
    const state = { selection: editing(body), work: draft(body, readDraft().work) };
    saveDraft(state);
    return visibleDraft(state);
  });
  post("/card-studio/forms", (body, present) => {
    let name2 = typeof body.name === "string" ? body.name.normalize("NFKC").trim() : "";
    const description = typeof body.description === "string" ? body.description.trim() : "";
    if (name2 && !name2.endsWith("型")) name2 += "型";
    if (name2.length < 2 || name2.length > 16 || /[\s\p{Cc}<>]/u.test(name2)) throw fault("卡型名称需为 2–16 字，以「型」结尾，不含空格或特殊控制字符");
    if (!description || description.length > 1200) throw fault("请填写卡型描述，最多 1200 字");
    const { value: form } = mutateOnce("card-studio-form", body, [name2, description], (state) => {
      if (forms(state).some((value) => value.toLocaleLowerCase() === name2.toLocaleLowerCase())) throw fault("这个卡型已存在，请换一个名称", 409);
      const form2 = { name: name2, description };
      (state.customForms ||= []).push(form2);
      return form2;
    });
    return { state: present(), form, forms: forms(read()), customForms: read().customForms || [] };
  });
  post("/card-studio/generate", (body) => {
    if (!validId(body.generationId)) throw fault("制作任务无效，请重试");
    const layered = body.rarity === "UR";
    if (!(layered ? ["card", "subject", "background"] : ["card", "subject"]).includes(body.part)) throw fault("请选择要生成的素材");
    const saved = readDraft();
    const prior = saved.work;
    if (prior?.job?.id === body.generationId) return visibleDraft(saved);
    if (running) throw fault("图片正在制作，请等待完成", 409);
    if (!ctx.holoCards?.available() || !ctx.holoCards.ledger || !ctx.llm) throw fault("生图服务暂不可用，请检查生图与模型设置");
    if (body.part === "background" && (!matches(prior, body) || !(prior.subjectUrl || prior.backgroundUrl))) {
      throw fault("请先生成 UR 卡面");
    }
    const settings = editing(body);
    const work = draft(body, prior);
    const part = layered && (body.part === "card" || !work.subjectUrl && !work.backgroundUrl) ? "both" : body.part === "background" ? "background" : "subject";
    work.job = { id: body.generationId, part, status: "pending", phase: "正在编写画面描述" };
    const state = { selection: settings, work };
    saveDraft(state);
    const task = { id: body.generationId, controller: new AbortController() };
    running = task;
    void generate(state, task).catch((error) => console.error("[holo-card-arena] 制卡草稿保存失败", error.message));
    return visibleDraft(state);
  });
  async function generate(state, task) {
    const { work, selection: { subjectExtra, backgroundExtra } } = state;
    const signal = AbortSignal.any([task.controller.signal, AbortSignal.timeout(3e5)]);
    const job = work.job;
    const ledger = ctx.holoCards.ledger;
    const layered = work.card.rarity === "UR";
    try {
      const profile = ctx.holoCards.profile(work.card.characterId);
      const brief = await etch(ctx, work.card, profile || {}, signal, {
        backgroundOnly: job.part === "background",
        subject: job.part !== "background" ? subjectExtra : "",
        background: job.part !== "subject" ? backgroundExtra : "",
        currentSubject: job.part === "background" ? work.subjectPrompt : "",
        currentBackground: layered && job.part === "subject" ? work.backgroundPrompt : ""
      });
      signal.throwIfAborted();
      if (!brief) throw fault("画面描述未通过校验，请重试");
      const layers = [];
      if (job.part !== "background") layers.push({
        slot: "subject",
        part: work.card.rarity === "SSR" ? "scene" : "subject",
        prompt: layered ? brief.subjectPrompt : brief.prompt
      });
      if (job.part !== "subject") layers.push({ slot: "background", part: "background", prompt: brief.prompt });
      ledger.save({ card: { id: work.id }, version: job.id, status: "pending", idle: true, studio: true });
      job.phase = job.part === "both" ? "正在生成立绘与背景" : job.part === "background" ? "正在生成背景" : "正在生成立绘并处理图片";
      saveDraft(state);
      const results = await Promise.allSettled(layers.map(async ({ slot, part, prompt }) => {
        const result = await ctx.holoCards.render(work.card, prompt, { signal }, part);
        if (!result?.url) throw fault("生图服务未返回图片，请重试");
        return { slot, prompt, url: result.url };
      }));
      signal.throwIfAborted();
      const failed = results.find((result) => result.status === "rejected");
      if (!failed || !(work.subjectUrl && work.backgroundUrl)) {
        for (const result of results) {
          if (result.status !== "fulfilled") continue;
          const { slot, prompt, url } = result.value;
          Object.assign(work, { [slot + "Prompt"]: prompt, [slot + "Url"]: url });
        }
      }
      if (failed) throw failed.reason;
      ledger.save({ card: { id: work.id }, status: "fallback", idle: true, studio: true });
      Object.assign(job, { status: "ready", phase: "" });
    } catch (error) {
      try {
        ledger.save({ card: { id: work.id }, status: "fallback", idle: true, studio: true });
      } catch {
      }
      const message = error.name === "TimeoutError" ? "图片制作超时，请重试" : error.status >= 400 && error.status < 500 ? error.message : error.gameMessage || "图片制作失败，请检查模型和生图服务后重试";
      Object.assign(job, { status: "failed", error: String(message).slice(0, 240) });
    } finally {
      if (running === task) {
        running = null;
        saveDraft(state);
      }
    }
  }
  post("/card-studio/publish", (body, present) => {
    const { value: cardId2 } = mutateOnce("card-studio-publish", body, [body.cardId], (state) => {
      const work = readDraft().work;
      if (!work || work.id !== body.cardId) throw fault("本次制作已结束，请重新打开制作器", 409);
      if (work.job?.status === "pending") throw fault("请等待图片制作完成");
      if (!work.subjectUrl || work.card.rarity === "UR" && !work.backgroundUrl) throw fault("请先完成所需图片");
      const { series } = selection(work.card, state);
      const layered = work.card.rarity === "UR";
      forge.installPrint({
        card: { id: work.id },
        status: "ready",
        version: work.id,
        layout: layered ? "layered" : work.card.rarity === "SSR" ? "scene" : "cutout",
        url: layered ? work.backgroundUrl : work.subjectUrl,
        subjectUrl: layered ? work.subjectUrl : ""
      });
      series.cards.push(work.entry);
      if (work.entry.characterId !== "user" && !series.characterIds.includes(work.entry.characterId)) series.characterIds.push(work.entry.characterId);
      series.revision = (series.revision || 0) + 1;
      refreshManifests(state);
      state.rosterVersion = (state.rosterVersion || 0) + 1;
      state.cardsVersion = (state.cardsVersion || 0) + 1;
      return work.id;
    });
    if (readDraft().work?.id === cardId2) saveDraft({});
    return { state: present(null), cardId: cardId2 };
  });
  return { dispose: () => {
    running?.controller.abort();
    running = null;
  } };
}

// season.mjs
init_thumbnailCanvas();
var winPacks = { duel: 1, relay: 2 };
var royaleRankRewards = [
  { packs: 5, tickets: 0 },
  { packs: 0, tickets: 100 },
  { packs: 0, tickets: 60 },
  { packs: 0, tickets: 40 },
  { packs: 0, tickets: 20 }
];
var relayExtraPackChance = 0.2;
var streakTiers = [{ wins: 3, tickets: 20 }, { wins: 5, tickets: 40 }, { wins: 8, tickets: 60 }];
var trends = [
  ["festival", "特辑·华彩盛典", "带至少 1 张盛典系卡获胜", "单挑和车轮战的胜利奖券 +40%", "盛典系卡本场攻击和生命 +15%"],
  ["upset", "爆冷赏金赛", "带至少 1 张 N 卡获胜", "额外获得 30 闪粉"],
  ["light", "轻装上阵", "出战卡全部为 SR 或以下稀有度", "单挑和车轮战的奖券 ×2"],
  ["bonds", "羁绊狂欢", "在 3v3 车轮战中激活至少 2 条羁绊并获胜", "卡包进度 +1，集满 3 格获得 1 包"]
];
function seasonView(state) {
  const matches2 = state.matches || 0;
  const cycle = Math.floor(matches2 / 3);
  const refreshed = state.trendRefreshCycle === cycle;
  const [id, name2, objective, reward, modifier] = trends[(cycle + (state.trendOffset || 0)) % trends.length];
  const description = [modifier, objective, reward].filter(Boolean).join("，");
  return {
    matches: matches2,
    trend: { id, name: name2, description, objective, reward, modifier, left: 3 - matches2 % 3, refreshed },
    relayStreak: state.relayStreak || 0,
    packProgress: state.packProgress || 0,
    rewards: { winPacks, royaleRankRewards, relayExtraPackChance, streakTiers }
  };
}
function refreshTrend(state) {
  state.trendRefreshCycle = Math.floor((state.matches || 0) / 3);
  state.trendOffset = (state.trendOffset || 0) + 1;
}
function battlePrizes(state, battle, dealPack, random2 = Math.random) {
  const team = battle.fighters.filter((c) => c.side === "player");
  const { won, score } = battle.result;
  const relay = isTeamMode(battle.mode);
  const royale = battle.mode === "royale";
  const rankReward = royale ? royaleRankRewards[battle.result.rank - 1] : null;
  const winStreak = won ? (state.wallet?.streak ?? 0) + 1 : 0;
  const streakTickets = streakTiers.findLast((tier) => winStreak >= tier.wins)?.tickets ?? 0;
  const { bonds, bonusPercent } = teamBonds(relay ? team : []);
  const base = (won ? 16 : 7) + Math.min(20, Math.floor(score / 12));
  const trend = battle.trend;
  const eligible = meetsTrendLineup(trend, battle.mode, team, bonds.length);
  let tickets = royale ? rankReward?.tickets ?? 0 : base * (relay ? 2 : 1) * (1 + bonusPercent / 100) * 1.35;
  let dust = relay ? Math.round((won ? 8 : 4) * (1 + bonusPercent / 100)) : 0;
  if (!royale && trend === "festival" && won && eligible) tickets *= 1.4;
  if (trend === "upset" && won && eligible) dust += 30;
  if (!royale && trend === "light" && eligible) tickets *= 2;
  let packCount = royale ? rankReward?.packs ?? 0 : won ? winPacks[battle.mode] : 0;
  if (won && battle.mode === "duel" && battle.result.close) packCount++;
  let packProgress = state.packProgress || 0;
  if (trend === "bonds" && won && eligible) {
    packProgress++;
    if (packProgress >= 3) {
      packProgress -= 3;
      packCount++;
    }
  }
  if (relay && won && random2() < relayExtraPackChance) packCount++;
  const seriesId = battle.rewardSeriesId || rewardSeriesId(state);
  const packs = Array.from({ length: packCount }, () => dealPack(state, seriesId, "standard"));
  const relayStreak = relay ? won ? (state.relayStreak || 0) + 1 : 0 : state.relayStreak || 0;
  return { tickets: Math.round(tickets) + streakTickets, streakTickets, dust, packs, bonusPercent, packProgress, relayStreak };
}
function advanceSeason(state, battle, catalog) {
  const team = battle.fighters.filter((c) => c.side === "player");
  const { packProgress, relayStreak } = battle.prizes;
  state.packProgress = packProgress;
  state.relayStreak = relayStreak;
  state.matches = (state.matches || 0) + 1;
  const used = new Set(team.map((c) => c.id));
  for (const [id, owned] of Object.entries(state.cards)) {
    const card = catalog.get(id);
    if (!card) continue;
    const max = maxStamina(card.rarity), played = used.has(id);
    owned.stamina = Math.min(max, Math.max(0, (owned.stamina ?? max) + (played ? -1 : 1)));
  }
}

// index.mjs
init_classes();
import { randomBytes, randomUUID as randomUUID3 } from "node:crypto";

// arena.mjs
init_thumbnailCanvas();
init_classes();

// combat.mjs
init_thumbnailCanvas();

// ../battleCue.mjs
init_thumbnailCanvas();
var classCue = { saber: "melee", shielder: "melee", ranger: "ranged", caster: "magic", ex: "phase" };
function battleCue(e) {
  if (e.type === "reflect") return "reflect";
  if (e.cue) return e.cue;
  if (["heal", "relay", "skip"].includes(e.type)) return e.type;
  if (["burn", "mine", "poison"].includes(e.type) || e.type === "skill" && e.text?.includes("延时雷引爆")) return "dot";
  if (e.type === "overheat" || !(e.damage || e.absorbed || e.type === "dodge")) return "status";
  if (e.actor === e.target) return "dot";
  if (e.type === "burst") return "magic";
  return classCue[e.actorClass] || "melee";
}

// combat.mjs
init_classes();
var burstNames = { daily: "日常大暴走", festival: "盛夏三重奏", armored: "武装齐射", awakened: "乖离终章", parallel: "全灵基解放" };
var burstPercent = 180;
var name = (f) => (f.card.isFoil ? "✦ " : "") + f.card.name;
var heal = (f, ratio) => {
  f.hp = Math.min(f.card.hp, f.hp + Math.round(f.card.hp * ratio));
};
var shield = (f, ratio) => {
  f.shield += Math.round(f.card.hp * ratio);
};
var active = (f, key) => f.status[key]?.value || 0;
var baseAttack = (f) => f.permAtk ?? f.card.atk;
var awakeningPower = (f) => (f.awakening?.remaining || 0) / 3;
var awakenedAs = (f, id) => f.card.classId === id ? awakeningPower(f) : 0;
var casterTurns = (f) => f.team.levels.specialist ? f.team.turns : f.actions;
var asPercent = (ratio) => `${Math.round(ratio * 100)}%`;
var saberKill = { heal: 0.38, attack: 0.45 };
var casterEcho = { damage: 1.25, drain: 0.95 };
var arcaneEcho = { damage: casterEchoDamage / 100, pierce: casterEchoPierce / 100 };
var shielderAwakening = { entryShield: 0.32, killShield: 0.28 };
var rangerAwakening = { dodge: 0.17, killHeal: 0.32 };
var ailmentStatuses = ["weak", "curse", "frost", "silence", "swappedAtk", "doomMark", "calamity"];
var directAttackTypes = ["hit", "critical", "skill", "combo", "assist", "burst"];
var exAwakening = {
  reserveVulnerability: 0.1,
  reserveDamage: 0.03,
  calamitySteal: 0.05,
  ailmentDamage: 0.12,
  ailmentDrain: 0.1,
  decoyRetaliation: 0.12
};
var awakenings = {
  caster: {
    title: "超载咏唱",
    name: "超载咏唱・禁咒连弹",
    traits: `叠攻至 40% · 首动释放周期技 · ${asPercent(casterEcho.damage)} 必中余震`,
    detail: `叠攻上限 40%，首动释放周期技。每次出手追加 ${asPercent(casterEcho.damage)} 攻击力的必中余震，穿透 50% 护盾与减伤，吸血 ${asPercent(casterEcho.drain)}。`
  },
  ex: {
    title: "深渊万厄",
    name: "深渊万厄・亡魂献祭",
    traits: "登场碎盾 · 替补挂厄印 · 一次锁血反晕",
    detail: `登场碎盾驱散，扣敌将 18% 当前生命，给替补挂厄印。命中减攻并随机加灾厄，打异常目标增伤 ${asPercent(exAwakening.ailmentDamage)}、吸血 ${asPercent(exAwakening.ailmentDrain)}。首次致死锁至 15% 生命，免当回合余伤并反击晕眩。`
  },
  saber: {
    title: "百战断钢",
    name: "百战断钢",
    traits: `暴击率 +18% · 击杀回血 ${asPercent(saberKill.heal)} · 击杀叠攻 +${asPercent(saberKill.attack)}`,
    detail: `暴击率 +18%，基础暴击倍率由 1.65 提高到 1.95。每次击杀回复 ${asPercent(saberKill.heal)} 最大生命并永久获得 +${asPercent(saberKill.attack)} 攻击。`
  },
  shielder: {
    title: "一夫当关",
    name: "一夫当关",
    traits: `登场盾 ${asPercent(shielderAwakening.entryShield)} · 减伤 15% · 真实反震 20% · 击杀净化续盾`,
    detail: `入场获得 ${asPercent(shielderAwakening.entryShield)} 最大生命护盾，常驻减伤 15%，将受击原始伤害的 20% 真伤反震，可叠加三重装反震。每次击杀净化全部异常并把护盾刷新到至少 ${asPercent(shielderAwakening.killShield)} 最大生命。`
  },
  ranger: {
    title: "孤影疾袭",
    name: "孤影疾袭",
    traits: `闪避率 +${asPercent(rangerAwakening.dodge)} · 75% 必中反击 · 击杀回血与抢拍`,
    detail: `闪避率 +${asPercent(rangerAwakening.dodge)}，闪避后必定以 75% 攻击力必中反击。每次击杀回复 ${asPercent(rangerAwakening.killHeal)} 最大生命并立即额外行动一次。`
  }
};
function status(f, key, value, turns) {
  f.status[key] = { value, until: f.turn + turns };
}
function applySilence(f, turns) {
  const remaining = (f.status.silence?.until ?? f.turn) - f.turn;
  status(f, "silence", 1, Math.max(turns, remaining));
}
function attackBonus(f) {
  return f.buffs.reduce((sum, bonus) => sum + bonus, 0) + active(f, "inspired") + (f.awakening?.killAttack || 0);
}
function attackStat(f) {
  let casterBonus = 0;
  if (f.card.classId === "caster") {
    const cap2 = f.team.levels.specialist ? casterSpecialistAttackCap : casterAttackCap;
    const stacked = (casterTurns(f) - (f.casterClearedTurns || 0)) * casterAttackStep;
    casterBonus = Math.min(stacked, cap2) / 100;
    if (f.awakening) {
      const overload = Math.min(40, f.awakening.entryStack + f.actions * casterAttackStep);
      casterBonus += Math.max(0, overload / 100 - casterBonus) * awakeningPower(f);
    }
  }
  const curse = active(f, "curse");
  const swapped = active(f, "swappedAtk");
  if (swapped) return swapped * (1 + casterBonus - curse);
  return baseAttack(f) * Math.max(
    0.1,
    1 + casterBonus + attackBonus(f) - f.penalty - Math.max(active(f, "weak"), curse) - active(f, "frost")
  );
}
function clearBuff(f, one = false) {
  if (f.shield) {
    f.shield = 0;
    if (one) return;
  }
  if (one && f.buffs.length) {
    f.buffs.pop();
    return;
  }
  f.buffs = [];
  if (active(f, "inspired")) {
    delete f.status.inspired;
    if (one) return;
  }
  f.bonusResistance = one ? Math.max(0, f.bonusResistance - (f.passive.growth?.resistance || 0)) : 0;
}
function cleanse(f) {
  for (const key of ailmentStatuses) delete f.status[key];
  f.dots = [];
  f.penalty = f.vulnerable = f.skip = 0;
  f.skipReason = "";
}
function hasAilment(f) {
  return f.dots.length || f.skip || f.penalty || f.vulnerable || ["weak", "curse", "frost", "silence", "doomMark", "calamity"].some((key) => active(f, key));
}
function burningShieldPierce(f, t) {
  return f.passive.burningShieldPierce && t.dots.some((dot) => dot.type === "burn" && dot.turns > 0) ? 1 : 0;
}
function markEffect(effects, fighter, kind) {
  const target = fighter.card.key;
  if (!effects.some((effect) => effect.target === target && effect.kind === kind)) effects.push({ target, kind });
}
function combat(mode, fighters, random2, advantage2) {
  const relay = isTeamMode(mode);
  const board = fighters.map((card) => {
    const skill2 = card.stamina === 0 ? null : skillById.get(card.skillId);
    const p = skill2?.params || {};
    return {
      card,
      skill: skill2,
      passive: p,
      hp: card.hp,
      shield: 0,
      dots: [],
      kills: 0,
      damage: 0,
      next: random2() - (card.classId === "ranger" ? 0.42 : 0),
      turn: 0,
      actions: 0,
      uses: 0,
      skip: 0,
      buffs: [],
      penalty: 0,
      vulnerable: 0,
      status: {},
      maxMissingHp: 0,
      stacks: 0,
      bonusResistance: 0,
      immune: !!p.immunity,
      immuneTick: -1,
      lock: p.lock,
      fought: false,
      permAtk: null,
      chargeStacks: 0,
      lastStandLeft: 0,
      critBonus: p.selfCritBonus || 0,
      critMult: p.selfCritMult || 1.65
    };
  });
  const firstSlot = Math.min(...board.map((f) => f.next));
  for (const f of board) if (f.passive.priority) {
    f.regularOpener = f.next;
    f.next = firstSlot - 0.01 + f.next * 1e-3;
  }
  let tick = 0, lastActor, chainedExtraTurns = 0;
  const events = [], fallen = [], hotPotatoes = [];
  function countAilments(f) {
    const dotTypes = new Set(f.dots.filter((dot) => dot.turns > 0).map((dot) => dot.type));
    return ailmentStatuses.filter((key) => active(f, key)).length + dotTypes.size + Number(f.skip > 0) + Number(f.penalty > 0) + Number(f.vulnerable > 0) + Number(hotPotatoes.some((bomb) => bomb.holder === f));
  }
  function fullCleanse(f) {
    cleanse(f);
    for (const bomb of hotPotatoes.filter((bomb2) => bomb2.holder === f)) hotPotatoes.splice(hotPotatoes.indexOf(bomb), 1);
  }
  const bombRound = /* @__PURE__ */ new Set();
  const roundParticipant = (f) => relay ? f.team : f;
  const pendingCasts = [];
  const deferredReflections = [];
  const pendingEffects = [];
  function announce(f, title = f.skill.name, timing = f.skill?.trigger[0]) {
    if (pendingCasts.some((cast) => cast.actor === f.card.key && cast.title === title)) return;
    pendingCasts.push({ actor: f.card.key, title, timing });
  }
  function setGamble(f, won2) {
    const cast = pendingCasts.find((item) => item.actor === f.card.key && item.title === f.skill.name);
    if (cast) cast.gambleWon = won2;
  }
  function cancelCast(f) {
    const index = pendingCasts.findIndex((cast) => cast.actor === f.card.key && cast.title === f.skill.name);
    if (index !== -1) pendingCasts.splice(index, 1);
  }
  const teams = {};
  for (const side of ["player", "enemy"]) {
    const members = board.filter((f) => f.card.side === side);
    const synergy = teamBonds(relay ? members.map((f) => f.card) : []);
    const team = { ...synergy, members, energy: 0, turns: 0, levels: Object.fromEntries(synergy.bonds.map((b) => [b.id, b.level])) };
    teams[side] = team;
    for (const f of members) f.team = team;
  }
  const players = teams.player.members;
  const deployed = new Set(Object.values(teams).flatMap((team) => team.members.slice(0, 1)));
  const lastKnockout = /* @__PURE__ */ new Map();
  const living = () => board.filter((f) => f.hp > 0);
  const areOpponents = (f, t) => f !== t && (mode === "royale" || f.team !== t.team);
  const opponents = (f) => living().filter((t) => areOpponents(f, t));
  function event(f, t, type2, text2, damage = 0, extra2 = {}) {
    const lucky = !!extra2.skillId && f.skill?.chance === 0.05;
    const snapshot = {
      actor: f.card.key,
      target: t.card.key,
      type: type2,
      damage,
      hp: t.hp,
      actorHp: f.hp,
      shield: t.shield,
      lucky,
      actorShield: f.shield,
      turn: f.turn,
      targetTurn: t.turn,
      dead: !t.hp,
      text: text2,
      actorClass: f.card.classId,
      targetClass: t.card.classId,
      advantage: 1,
      absorbed: 0,
      shieldBroken: false,
      blocked: false,
      ...extra2
    };
    if (type2 === "burst") announce(f, burstNames[extra2.lineage]);
    snapshot.casts = pendingCasts.length ? pendingCasts.splice(0) : null;
    if (pendingEffects.length) snapshot.statusEffects = pendingEffects.splice(0);
    snapshot.cue = battleCue(snapshot);
    events.push(snapshot);
    return snapshot;
  }
  function skillEvent(f, t, detail = "", presentation = {}) {
    return event(f, t, "skill", name(f) + " " + f.skill.logTemplate + detail, 0, { skillId: f.skill.id, ...presentation });
  }
  function resist(f, kind) {
    if (!f.immune || !f.passive.immunity.includes(kind)) return false;
    f.immune = false;
    announce(f);
    skillEvent(f, f, " 抵消了这次效果。");
    return true;
  }
  function choose2(p, f) {
    if (p.wheel) {
      let draw = random2();
      const index = p.wheel.findIndex((prize2) => (draw -= prize2.weight) < 0);
      const prize = p.wheel[index];
      if (index === 0 || prize.sleep) setGamble(f, index === 0);
      return prize;
    }
    if (!p.gamble) return p;
    const won2 = random2() < (p.gambleChance ?? 0.5);
    setGamble(f, won2);
    return { ...p, ...p.gamble[won2 ? 0 : 1] };
  }
  function roll(f, t, timing, turn2 = f.turn) {
    const s = f.skill;
    if (!s?.trigger.includes(timing) || f.uses >= s.maxTriggers) return null;
    const p = s.params;
    if (p.everyNTurns && f.awakening && f.card.classId === "caster" && f.actions === 1 && (timing === "turn" || timing === "attack")) {
      f.awakening.cycleOffset ??= p.everyNTurns - turn2 % p.everyNTurns;
    }
    if ((timing === "turn" || timing === "attack" || p.onTurn) && active(f, "silence") && !p.cleanseCrit) return null;
    const cycleTurn = turn2 + (f.awakening?.cycleOffset || 0);
    if ((p.everyNTurns || p.onTurn) && turn2 !== p.onTurn && !(p.everyNTurns && cycleTurn % p.everyNTurns === 0)) return null;
    if (p.second && t.turn < turn2 || p.needsAilment && !hasAilment(t)) return null;
    if (p.stealShieldOrBuff && !t.shield && !attackBonus(t)) return null;
    if (turn2 !== p.guaranteedTurn && s.chance < 1 && random2() >= s.chance) return null;
    f.uses++;
    announce(f, s.name, timing);
    return choose2(p, f);
  }
  function empower(f, p) {
    const before = f.hp;
    const oldShield = f.shield;
    if (p.fullCleanse) {
      fullCleanse(f);
      markEffect(pendingEffects, f, "buff");
    } else if (p.cleanse) cleanse(f);
    if (p.heal) heal(f, p.heal);
    if (p.shield) shield(f, p.shield);
    if (p.refreshShield) f.shield = Math.max(f.shield, Math.round(f.card.hp * p.refreshShield));
    if (p.buff < 0) {
      f.penalty -= p.buff;
      markEffect(pendingEffects, f, "debuff");
    }
    if (p.buff > 0 && (!p.stackLimit || f.stacks < p.stackLimit)) {
      f.buffs.push(p.buff);
      markEffect(pendingEffects, f, "buff");
      if (p.stackLimit) f.stacks++;
    }
    if (p.tempBuff) status(f, "inspired", p.tempBuff, p.duration);
    if (p.vulnerable) {
      f.vulnerable = p.vulnerable;
      markEffect(pendingEffects, f, "debuff");
    }
    if (p.tempBuff || f.shield > oldShield) markEffect(pendingEffects, f, "buff");
    if (f.hp > before) return { cue: "heal", healed: f.hp - before };
    if (p.shield || p.refreshShield) return { ward: true };
  }
  function sleep(f, turns) {
    f.skip += turns;
    f.skipReason = "💤 [酣睡]";
    markEffect(pendingEffects, f, "debuff");
  }
  function stealAttack(f, t, ratio, effects) {
    if (resist(t, "steal")) return false;
    const stolen = attackStat(t) * ratio;
    t.penalty += stolen / baseAttack(t);
    f.buffs.push(stolen / baseAttack(f));
    markEffect(effects, f, "buff");
    markEffect(effects, t, "debuff");
    return true;
  }
  function openCurseBox(f, t) {
    const outcome = Math.floor(random2() * 4);
    const label = ["[盲盒] 晕眩1回合", "[盲盒] 沉默2回合", "[盲盒] 扣除25%当前生命", "[盲盒] 偷取25%攻击"][outcome];
    let blocked = false;
    switch (outcome) {
      case 0:
        blocked = resist(t, "stun");
        if (!blocked) {
          t.skip++;
          t.skipReason = "[晕眩]";
          markEffect(pendingEffects, t, "debuff");
        }
        break;
      case 1:
        blocked = resist(t, "silence");
        if (!blocked) {
          applySilence(t, 2);
          markEffect(pendingEffects, t, "debuff");
        }
        break;
      case 2:
        hit(f, t, t.hp * 0.25, "skill", label, 1, { skillId: f.skill.id });
        return;
      case 3:
        blocked = !stealAttack(f, t, 0.25, pendingEffects);
        break;
    }
    skillEvent(f, t, " " + label + (blocked ? "（已抵消）" : ""));
  }
  function applyCurse(f, t, contact, effects) {
    const awakened = awakenedAs(f, "ex");
    if (!awakened && f.actions % 2 !== 1) return;
    const percent = f.team.levels.specialist ? curseSpecialistWeaken : curseWeaken;
    status(t, "curse", percent / 100, 1);
    markEffect(effects, t, "debuff");
    contact.text += ` [${classNames.ex}] ${name(t)}下回合攻击降低 ${percent}%。`;
    if (!awakened) return;
    const roll2 = Math.floor(random2() * 4);
    const labels = ["易伤", "沉默 1 回合", `偷取 ${asPercent(exAwakening.calamitySteal)} 攻击`, "延长异常 1 回合"];
    let blocked = false;
    switch (roll2) {
      case 0:
        status(t, "calamity", 0.15, 1);
        break;
      case 1:
        blocked = resist(t, "silence");
        if (!blocked) applySilence(t, 1);
        break;
      case 2:
        blocked = !stealAttack(f, t, exAwakening.calamitySteal, effects);
        break;
      case 3:
        for (const key of ailmentStatuses) {
          if (t.status[key]) t.status[key].until++;
        }
        for (const dot of t.dots) dot.turns++;
        if (t.skip) t.skip++;
        break;
    }
    contact.text += ` [百厄缠身] ${labels[roll2]}${blocked ? "（已抵消）" : ""}。`;
  }
  function onContact(f, t, p, contact) {
    const effects = contact ? contact.statusEffects || [] : pendingEffects;
    if (contact && f.card.classId === "ex" && (!f.awakening || contact.damage || contact.absorbed)) applyCurse(f, t, contact, effects);
    if (p.weaken) status(t, "weak", p.weaken, p.duration);
    if (p.frost) status(t, "frost", p.frost, p.duration);
    const stun = p.stunIfSilenced && active(t, "silence") ? p.stunIfSilenced : 0;
    if (p.silence && !resist(t, "silence")) {
      applySilence(t, p.silence);
      markEffect(pendingEffects, t, "debuff");
      skillEvent(f, t, " 🟣 [沉默] 封锁了对手的技能！");
    }
    if (stun && !resist(t, "stun")) {
      t.skip += stun;
      t.skipReason = "[晕眩]";
      markEffect(pendingEffects, t, "debuff");
      skillEvent(f, t, " [晕眩] 雷击使对手停手一回合。");
    }
    if (p.steal) stealAttack(f, t, p.steal, effects);
    if (p.burn) {
      if (p.detonateBurn) {
        const burning = t.dots.filter((dot) => dot.type === "burn");
        const remaining = burning.reduce((sum, dot) => sum + dot.power * dot.turns, 0);
        if (remaining) {
          t.dots = t.dots.filter((dot) => dot.type !== "burn");
          hit(f, t, remaining * p.detonateBurn, "burn", "[灼烧] 火种引爆", 1, { dotType: "burn", skillId: f.skill.id });
          if (!t.hp || !f.hp) return;
        }
      }
      t.dots = t.dots.filter((dot) => dot.type !== "burn" || dot.source !== f);
      t.dots.push({ type: "burn", source: f, turns: p.duration, power: t.card.hp * p.burn });
    }
    if (p.mine) {
      const sameRoundPending = t.turn < f.turn;
      t.dots.push({ type: "mine", source: f, turns: sameRoundPending ? 3 : 2, power: attackStat(f) * p.mine });
    }
    if (p.weaken || p.frost || p.burn || p.mine) markEffect(effects, t, "debuff");
    if (contact && effects.length) contact.statusEffects = effects;
    if (p.curseBox) openCurseBox(f, t);
  }
  function passBomb(bomb, target, detail) {
    const sender = bomb.holder;
    bomb.holder = target;
    markEffect(pendingEffects, target, "debuff");
    const remaining = bomb.rounds ? "（剩余" + bomb.rounds + "轮）" : "（即将引爆）";
    event(sender, target, "skill", name(target) + " " + detail + remaining + "。", 0, { bombRounds: bomb.rounds });
  }
  function finishBombRound(standing) {
    if (!hotPotatoes.length || standing.some((f) => f.regularNext !== void 0) || !standing.every((f) => bombRound.has(roundParticipant(f)))) return false;
    bombRound.clear();
    const ready = hotPotatoes.filter((bomb) => --bomb.rounds === 0);
    for (const bomb of ready) {
      if (!hotPotatoes.includes(bomb)) continue;
      hotPotatoes.splice(hotPotatoes.indexOf(bomb), 1);
      const f = bomb.holder;
      hit(bomb.source, f, f.card.hp * bomb.pct, "skill", "延时雷引爆", 1, { cue: "dot", dotType: "mine" });
    }
    return ready.length > 0;
  }
  function relayDeath(f) {
    if (!relay) return;
    const next = f.team.members.find((x) => x.hp > 0);
    if (!next) return;
    if (lowStar(f.card) && f.team.levels.ace) {
      const ace = f.team.members.find((x) => highStar(x.card) && x.hp);
      if (ace) {
        ace.buffs.push(0.12);
        shield(ace, 0.15);
      }
    }
    if (f.team.levels.festival === 3) heal(next, 0.15);
    if (f.team.levels.parallel && f.card.characterId === next.card.characterId && f.card.formPrefix !== next.card.formPrefix) {
      const share = f.team.levels.parallel === 3 ? 1 : 0.5;
      next.shield += Math.round(f.shield * share);
      next.buffs.push(Math.max(0, attackBonus(f) - f.penalty) * share);
      event(next, next, "relay", name(next) + "「另一个我，这次换我上！」");
    }
  }
  function awaken(f, t, marked) {
    const kit = awakenings[f.card.classId];
    if (f.card.classId === "caster") f.lastAttackLanded = true;
    const casterCap = f.team.levels.specialist ? casterSpecialistAttackCap : casterAttackCap;
    const inherited = Math.min(casterTurns(f) * casterAttackStep, casterCap);
    f.awakening = { remaining: 3, kills: 0, killAttack: 0, entryStack: inherited + 8, decoy: f.card.classId === "ex" };
    markEffect(pendingEffects, f, "buff");
    const presentation = { awakening: kit, entryFrom: lastKnockout.get(f.team)?.target, cue: "awakening" };
    if (f.card.classId === "ex") {
      for (const reserve of marked) {
        status(reserve, "doomMark", exAwakening.reserveVulnerability, 3);
        reserve.dots.push({ type: "curse", source: f, turns: 3, power: reserve.card.hp * exAwakening.reserveDamage });
        markEffect(pendingEffects, reserve, "debuff");
      }
      presentation.marked = marked.map((reserve) => reserve.card.key);
      const shieldBefore = t.shield;
      clearBuff(t);
      delete t.status.soulLink;
      t.stacks = 0;
      if (t.card.classId === "caster") t.casterClearedTurns = casterTurns(t);
      markEffect(pendingEffects, t, "debuff");
      const result = applyHit(
        f,
        t,
        t.hp * 0.18,
        "awakening",
        `觉醒「${kit.name}」· 全员种厄`,
        1,
        { ...presentation, shieldBefore, shieldBroken: shieldBefore > 0 }
      );
      if (result) settle(result);
      else event(
        f,
        t,
        "awakening",
        `${name(f)} 觉醒「${kit.name}」 · 驱散并刻下厄印。`,
        0,
        { ...presentation, shieldBefore, shieldBroken: shieldBefore > 0 }
      );
    } else {
      if (f.card.classId === "shielder") shield(f, shielderAwakening.entryShield);
      event(f, t, "awakening", `${name(f)} 觉醒「${kit.name}」。`, 0, presentation);
    }
  }
  function relayEntry(f, t, standing) {
    if (!relay || deployed.has(f)) return false;
    deployed.add(f);
    if (!awakenings[f.card.classId] || f.team.members.length !== 3 || t.team.members.length !== 3 || standing.length !== 4 || !t.team.members.every((enemy) => enemy.hp > 0)) return false;
    const knockout = lastKnockout.get(f.team);
    if (knockout) knockout.awakeningEntry = f.card.key;
    awaken(f, t, t.team.members.filter((enemy) => enemy !== t));
    return true;
  }
  function extraTurn(f) {
    if (f.regularNext !== void 0) {
      f.queuedTurns = (f.queuedTurns || 0) + 1;
      return;
    }
    f.regularNext = f.next;
    f.next = Math.min(...living().map((fighter) => fighter.next)) - 0.01;
  }
  function awakeningKill(f, defeated, snapshot) {
    const champion = defeated.team === teams.player ? teams.enemy.members.find((x) => x.awakening && x.hp) : players.find((x) => x.awakening && x.hp);
    if (!champion) return;
    const state = champion.awakening;
    state.remaining = defeated.team.members.filter((enemy) => enemy.hp).length;
    const credited = champion === f;
    if (credited) state.kills++;
    snapshot.awakeningProgress = { actor: champion.card.key, remaining: state.remaining, kills: state.kills, credited };
    if (!credited) return;
    const before = f.hp;
    const id = f.card.classId;
    if (id === "saber") {
      heal(f, saberKill.heal);
      state.killAttack += saberKill.attack;
    } else if (id === "shielder") {
      cleanse(f);
      for (const bomb of hotPotatoes.filter((bomb2) => bomb2.holder === f)) hotPotatoes.splice(hotPotatoes.indexOf(bomb), 1);
      f.shield = Math.max(f.shield, Math.round(f.card.hp * shielderAwakening.killShield));
    } else if (id === "ranger") {
      heal(f, rangerAwakening.killHeal);
      if (state.remaining) extraTurn(f);
    } else return;
    const label = { saber: "斩将回魂", shielder: "守城续盾", ranger: "连杀抢拍" }[id];
    markEffect(pendingEffects, f, "buff");
    event(
      f,
      f,
      "awakeningEffect",
      `${name(f)} · ${label}。`,
      0,
      { awakeningEffect: label, healed: f.hp - before, cue: id === "shielder" ? "status" : "heal" }
    );
  }
  function applyHit(f, t, power, type2, label, pierce = 0, extra2 = {}, shieldPierce = pierce, reduction = 0) {
    if (!t.hp || t.immuneTick === tick || t.feigning) return null;
    const shieldGuard = t.shield ? t.passive.shieldGuard || 0 : 0;
    const guardReflect = shieldGuard && areOpponents(f, t) && !extra2.dotType && directAttackTypes.includes(type2);
    if (guardReflect) announce(t);
    const armor = (t.card.classId === "shielder" ? 0.85 : 1) * Math.max(0, 1 - (t.passive.resistance || 0) - t.bonusResistance);
    const direct = power * pierce;
    const vulnerability = (1 + t.vulnerable + (t.passive.selfVulnerable || 0)) * (1 + active(t, "doomMark")) * (1 + active(t, "calamity"));
    const mitigation = armor * (1 - reduction) * (1 - shieldGuard) * (1 - 0.15 * awakenedAs(t, "shielder"));
    const normal = power * (1 - pierce) * vulnerability * mitigation;
    const raw = Math.max(1, Math.round(direct + normal));
    const segments = [{ raw, power, shieldPierce }];
    if (extra2.echoPower > 0) {
      const echoDirect = extra2.echoPower * arcaneEcho.pierce;
      const echoNormal = extra2.echoPower * (1 - arcaneEcho.pierce) * vulnerability * mitigation;
      const echoShieldPierce = f.passive.burningShieldPierce && shieldPierce === 1 ? 1 : arcaneEcho.pierce;
      segments.push({ raw: Math.max(1, Math.round(echoDirect + echoNormal)), power: extra2.echoPower, shieldPierce: echoShieldPierce });
    }
    const shieldBefore = t.shield;
    let absorbed = 0;
    for (const segment of segments) {
      const bypass = segment.shieldPierce === 1 ? segment.raw : Math.min(segment.raw, Math.round(segment.power * segment.shieldPierce));
      segment.absorbed = Math.min(t.shield, segment.raw - bypass);
      t.shield -= segment.absorbed;
      absorbed += segment.absorbed;
    }
    const before = t.hp;
    if (t.passive.repeatLock && before > 1) t.lock = t.passive.lock;
    const totalRaw = segments.reduce((sum, segment) => sum + segment.raw, 0);
    const hpFloor = extra2.nonlethal || type2 === "reflect" ? 1 : 0;
    t.hp = Math.max(hpFloor, t.hp - totalRaw + absorbed);
    let locked = false;
    const decoy = !t.hp && t.awakening?.decoy;
    if (decoy) {
      t.hp = Math.max(1, Math.round(t.card.hp * 0.15));
      t.awakening.decoy = false;
      t.immuneTick = tick;
      label += " [锁血]「替身稻草人」";
      markEffect(pendingEffects, t, "buff");
    } else if (!t.hp && t.lock !== void 0) {
      locked = true;
      announce(t);
      t.hp = Math.max(1, Math.round(t.card.hp * t.lock));
      t.lock = void 0;
      label += " 🟡 [锁血]「" + t.skill.name + "」";
      if (t.passive.lockImmuneTick) t.immuneTick = tick;
      if (t.passive.lastStand) {
        t.lastStandLeft = 1;
        status(t, "inspired", t.passive.lockInspired, Infinity);
        markEffect(pendingEffects, t, "buff");
      }
      if (t.passive.feign) {
        t.skip++;
        t.feigning = true;
        label += " 💤 [装死] 趴下躲过余波";
      }
    }
    const missingHp = 1 - t.hp / t.card.hp;
    if (t.hp && t.passive.missingHpScale && missingHp > t.maxMissingHp) markEffect(pendingEffects, t, "buff");
    t.maxMissingHp = Math.max(t.maxMissingHp, missingHp);
    const damage = Math.max(0, before - t.hp);
    let normalDamage = Math.min(damage, Math.max(0, segments[0].raw - segments[0].absorbed));
    const echoDamage = Math.max(0, damage - normalDamage);
    if (areOpponents(f, t)) f.damage += damage;
    const damageText = extra2.echoPower > 0 ? `，${name(t)} −${normalDamage}（${label}） −${echoDamage}（奥术回响）` : `，${name(t)} −${damage}`;
    const snapshot = event(f, t, type2, name(f) + " " + label + damageText + (t.hp ? "。" : "，退场！"), damage, {
      shieldBefore,
      ...extra2,
      ...extra2.reactiveDamage ? { reactiveReason: extra2.reactiveReason || label } : {},
      ...extra2.echoPower > 0 ? { normalDamage, echoDamage, simultaneousEcho: true, awakeningEffect: "奥术回响" } : {},
      absorbed,
      shieldBroken: !!extra2.shieldBroken || absorbed > 0 && !t.shield,
      blocked: absorbed === raw,
      ...reduction > 0 || shieldGuard ? { reduced: true } : {}
    });
    snapshot.contact = true;
    return { f, t, before, damage, locked, decoy, power, type: type2, snapshot, guardReflect };
  }
  function threshold(f, foe, before) {
    const p = f.passive.rescue || f.passive;
    const line2 = f.card.hp * p.onHpBelow;
    if (f.rescued || !(before >= line2 && f.hp > 0 && f.hp < line2)) return;
    if (!p.repeatThreshold) f.rescued = true;
    announce(f);
    if (p.swapHpPctChance && foe?.hp) {
      const success = random2() < p.swapHpPctChance;
      setGamble(f, success);
      if (success) {
        const myRatio = f.hp / f.card.hp;
        const foeBefore = foe.hp;
        const foeRatio = foeBefore / foe.card.hp;
        f.hp = Math.max(1, Math.min(f.card.hp, Math.round(f.card.hp * foeRatio)));
        foe.hp = Math.max(1, Math.min(foe.card.hp, Math.round(foe.card.hp * myRatio)));
        markEffect(pendingEffects, f, "buff");
        markEffect(pendingEffects, foe, "debuff");
        skillEvent(f, foe, " 🟡 [绝境] 血线触发！双方互换生命比例。");
        threshold(foe, f, foeBefore);
      } else {
        hit(
          f,
          f,
          f.card.hp * p.failCostMax,
          "skill",
          f.skill.logTemplate + " 🟡 [绝境] 血线触发！换血失败",
          1,
          { skillId: f.skill.id, nonlethal: true }
        );
      }
      return;
    }
    const presentation = empower(f, p);
    skillEvent(f, f, p.extraTurn ? " 🟡 [绝境] 血线触发，立刻抢拍！" : " 🟡 [绝境] 血线触发！", presentation);
    if (p.extraTurn && opponents(f).length) extraTurn(f);
    if (p.tableFlip && foe) {
      clearBuff(f);
      clearBuff(foe);
      const power = f.card.hp * p.tableFlip;
      const hits = [foe, f].map((target) => applyHit(f, target, power, "skill", "[绝境] 掀桌子", 1, { skillId: f.skill.id }));
      hits.forEach(settle);
    }
  }
  function settle(result) {
    if (!result) return;
    const { f, t, before, damage, locked, decoy, power, type: type2, snapshot, guardReflect } = result;
    const link = active(t, "soulLink");
    const hostile = areOpponents(f, t);
    const opposedHit = damage > 0 && hostile;
    const arcaneEchoHit = !!snapshot.arcaneEcho;
    const foe = hostile && f.hp ? f : opponents(t)[0];
    if (!t.hp) {
      if (t.retired) return;
      t.retired = true;
      fallen.push(t);
      if (hostile) f.kills++;
      if (relay) {
        lastKnockout.set(t.team, snapshot);
        awakeningKill(f, t, snapshot);
      }
      if (t.passive.deathFraction && foe) {
        announce(t);
        hit(
          t,
          foe,
          foe.hp * t.passive.deathFraction,
          "skill",
          "🔴 [亡语]「" + t.skill.name + "」",
          1,
          { skillId: t.skill.id, nonlethal: true }
        );
      }
      for (const bomb of hotPotatoes.filter((bomb2) => bomb2.holder === t)) {
        const next = opponents(t);
        if (next.length && (mode === "royale" ? living().length > 1 : t.team.members.some((ally) => ally.hp))) {
          passBomb(bomb, next.includes(f) ? f : next[0], "接过了退场者的炸弹");
        } else hotPotatoes.splice(hotPotatoes.indexOf(bomb), 1);
      }
      relayDeath(t);
    } else {
      if (decoy && hostile && f.hp) {
        f.skip = Math.max(1, f.skip);
        f.skipReason = "[晕眩]";
        markEffect(pendingEffects, f, "debuff");
        hit(t, f, f.hp * exAwakening.decoyRetaliation, "reflect", "替身稻草人 · 反扣生命并晕眩", 1, { awakeningEffect: "替身稻草人" });
      }
      if (locked && t.passive.lastCounter && foe) {
        hit(t, foe, attackStat(t) * t.passive.lastCounter, "skill", t.skill.logTemplate, 0, { skillId: t.skill.id });
      }
      threshold(t, foe, before);
    }
    if (guardReflect && f.hp && !resist(f, "reflect")) {
      const reflected = (power + (snapshot.echoPower || 0)) * t.passive.shieldReflect;
      hit(t, f, reflected, "reflect", t.skill.logTemplate + " 真实反伤", 1, { skillId: t.skill.id });
    }
    const shock = awakenedAs(t, "shielder");
    if (shock && t.hp && f.hp && hostile && !arcaneEchoHit && !snapshot.dotType && directAttackTypes.includes(type2) && (damage || snapshot.absorbed)) {
      deferredReflections.push(() => hit(
        t,
        f,
        power * 0.2 * shock,
        "reflect",
        "绝壁再起 · 真实反震",
        1,
        { awakeningEffect: "绝壁再起", reactiveDamage: true, reactiveReason: "绝壁再起 · 反震", nonlethal: true }
      ));
    }
    if (link && opposedHit && !arcaneEchoHit && type2 !== "reflect" && f.hp && !resist(f, "reflect")) {
      deferredReflections.push(() => hit(
        t,
        f,
        damage * link,
        "reflect",
        "[同命契约] 反伤",
        1,
        { skillId: t.skill.id, reactiveDamage: true, reactiveReason: t.skill.name + " · 同命反伤", nonlethal: true }
      ));
    } else if (t.hp && hostile && !arcaneEchoHit && (damage || result.snapshot.absorbed) && t.passive.soulLink && !t.uses && !result.snapshot.dotType && directAttackTypes.includes(type2)) {
      const p = roll(t, f, "struck");
      if (p) {
        status(t, "soulLink", p.soulLink, p.soulLinkTurns);
        markEffect(pendingEffects, t, "buff");
        skillEvent(t, t, " 签下同命契约。");
      }
    }
    if (opposedHit && !arcaneEchoHit && t.hp && ["hit", "critical", "skill", "combo", "assist"].includes(type2)) charge(t, 15);
  }
  function hit(...args) {
    let [f, t, power, type2, label, pierce = 0, extra2 = {}, shieldPierce = pierce, reduction = 0] = args;
    const dotHit = ["burn", "mine", "curse"].includes(type2) || !!extra2.dotType;
    const reflection2 = type2 === "reflect";
    if (dotHit || reflection2) extra2 = { ...extra2, reactiveDamage: true, reactiveReason: extra2.label || label };
    if (type2 === "reflect" && !extra2.resolveReflection) {
      deferredReflections.push(() => hit(
        f,
        t,
        power,
        type2,
        label,
        pierce,
        { ...extra2, resolveReflection: true, reactiveDamage: true, reactiveReason: label, nonlethal: true },
        shieldPierce,
        reduction
      ));
      return 0;
    }
    const result = applyHit(f, t, power, type2, label, pierce, extra2, shieldPierce, reduction);
    settle(result);
    return result?.damage || 0;
  }
  function resolveDeferredReflections() {
    while (deferredReflections.length) deferredReflections.shift()();
  }
  function assist(activeFighter, enemy, defense) {
    if (!relay || !activeFighter.hp || !enemy.hp) return;
    const { team } = activeFighter;
    const allies = team.members.filter((f) => f !== activeFighter && f.hp && f.card.stamina !== 0 && team.bonds.some((b) => b.members.includes(f.card.id) && b.members.includes(activeFighter.card.id) && (b.id !== "partners" || f.card.characterId !== activeFighter.card.characterId && f.card.characterTraits.some((tag) => activeFighter.card.characterTraits.includes(tag)))));
    if (!allies.length || random2() >= (team.levels.partners ? 0.35 : 0.25)) return;
    const helper = allies[Math.floor(random2() * allies.length)];
    helper.fought = true;
    if (defense) {
      shield(activeFighter, 0.12);
      markEffect(pendingEffects, activeFighter, "buff");
      event(helper, activeFighter, "assist", "★ [羁绊援护] " + name(helper) + " 展开护盾。", 0, { ward: true });
    } else hit(helper, enemy, attackStat(activeFighter) * 0.6, "assist", "★ [羁绊援护] 追击");
  }
  function charge(f, amount) {
    const team = f.team;
    if (team.burst) team.energy = Math.min(100, team.energy + amount);
  }
  function releaseBurst(f, t) {
    const team = f.team;
    team.energy = 0;
    const power = team.members.reduce((sum, x) => sum + attackStat(x), 0) / team.members.length * (burstPercent / 100);
    const shieldPower = f.shield * (f.passive.shieldStrike || 0);
    hit(
      f,
      t,
      power,
      "burst",
      "[合体奥义] " + burstNames[team.burst],
      0,
      { members: team.members.map((x) => x.card.key), lineage: team.burst },
      burningShieldPierce(f, t)
    );
    shieldStrike(f, t, shieldPower);
  }
  function dodge(t) {
    if (active(t, "frost")) return 0;
    return (t.card.classId === "ranger" ? 0.24 : 0.07) + (t.team.levels.specialist && t.card.classId === "ranger" && t.turn <= 1 ? 0.15 : 0) + rangerAwakening.dodge * awakenedAs(t, "ranger");
  }
  function calamityPower(f, t) {
    const power = awakenedAs(f, "ex");
    return power && (hasAilment(t) || hotPotatoes.some((bomb) => bomb.holder === t)) ? power : 0;
  }
  function awakeningDrain(f, damage, ratio, label) {
    if (!f.hp || !damage || f.hp === f.card.hp) return;
    const before = f.hp;
    heal(f, damage * ratio / f.card.hp);
    if (f.hp > before) event(
      f,
      f,
      "heal",
      `${name(f)} · ${label} 回复生命。`,
      0,
      { healed: f.hp - before, awakeningEffect: label }
    );
  }
  function evadeCounter(f, t) {
    if (!awakenedAs(f, "ranger") || !t.hp) return;
    hit(f, t, attackStat(f) * 0.75, "combo", "极速残影 · 必中反击", 0, { awakeningEffect: "极速残影" });
  }
  function resolveCounter(f, t, power, sure = false, pierce = 0) {
    if (!t.hp || !f.hp) return;
    if (!sure && !f.passive.neverMiss && random2() < dodge(t)) {
      event(f, t, "dodge", name(t) + " 闪过「" + f.skill.name + "」的反击。");
      evadeCounter(t, f);
      return;
    }
    const boost = calamityPower(f, t);
    const counterPower = power * (1 + exAwakening.ailmentDamage * boost);
    const result = applyHit(
      f,
      t,
      counterPower,
      "reflect",
      f.skill.logTemplate + " 反击",
      pierce,
      { skillId: f.skill.id, reactiveDamage: true, reactiveReason: f.skill.name + " 反击", nonlethal: true },
      pierce
    );
    settle(result);
    if (result && t.hp && f.hp && awakenedAs(f, "ex")) onContact(f, t, {}, result.snapshot);
    if (boost) awakeningDrain(f, result?.damage, exAwakening.ailmentDrain * boost, "百厄缠身");
  }
  function counter(f, t, power, sure = false, pierce = 0) {
    deferredReflections.push(() => resolveCounter(f, t, power, sure, pierce));
  }
  function afterStruck(t, f, critical) {
    if (t.passive.soulLink) return;
    const p = roll(t, f, "struck");
    if (!p) return;
    if (p.swap && !resist(f, "swap")) {
      const previous = attackStat(f);
      const received = attackStat(t);
      status(f, "swappedAtk", received, 1);
      status(t, "swappedAtk", previous, 1);
      if (previous !== received) {
        markEffect(pendingEffects, f, received > previous ? "buff" : "debuff");
        markEffect(pendingEffects, t, previous > received ? "buff" : "debuff");
      }
    }
    const swapped = p.permSwap && !resist(f, "swap");
    if (swapped) {
      const attacker = baseAttack(f);
      const defender = baseAttack(t);
      f.permAtk = defender;
      t.permAtk = attacker;
      if (attacker !== defender) {
        markEffect(pendingEffects, f, defender > attacker ? "buff" : "debuff");
        markEffect(pendingEffects, t, attacker > defender ? "buff" : "debuff");
      }
    }
    const before = t.hp;
    if (p.heal) heal(t, p.heal * (critical && p.doubleOnCrit ? 2 : 1));
    const contact = skillEvent(t, f, "", p.heal ? { cue: "heal", healed: t.hp - before } : {});
    onContact(t, f, p, contact);
    if (swapped) counter(t, f, attackStat(t) * p.swapCounter, true);
    if (p.counter) counter(t, f, attackStat(t) * p.counter);
    if (p.borrow) counter(t, f, attackStat(f) * p.borrow);
  }
  function shieldStrike(f, t, power, extra2) {
    if (!power || !f.hp || !t.hp) return 0;
    announce(f);
    return hit(
      f,
      t,
      power,
      "skill",
      f.skill.logTemplate + " 护盾追击",
      0,
      { ...extra2, skillId: f.skill.id }
    );
  }
  function swing(f, t, p, skill2, burnPierce) {
    const carried = hotPotatoes.filter((bomb) => bomb.holder === f);
    if (p.selfCurrentHp) {
      hit(f, f, f.hp * p.selfCurrentHp, "skill", f.skill.logTemplate + " 炸到了自己", 1, { skillId: f.skill.id });
      return;
    }
    if (p.missChance && random2() < p.missChance) {
      event(f, t, "dodge", name(f) + " 🟠 [打偏!]「" + f.skill.name + "」擦着头皮飞过，把地板炸了个坑！", 0, { skillId: f.skill.id });
      return;
    }
    if (p.stealShieldOrBuff) {
      if (t.shield) {
        f.shield += t.shield;
        t.shield = 0;
        markEffect(pendingEffects, t, "debuff");
      } else f.buffs.push(attackBonus(t) * t.card.atk / f.card.atk);
      markEffect(pendingEffects, f, "buff");
    }
    const edge = advantage2(f.card.classId, t.card.classId);
    const edgeBonus = teamAdvantageBonus(f.card.classId, t.card.classId, f.team.levels.balanced ? 0.1 : 0);
    const daily = lowStar(f.card) && f.actions === 1 ? f.team.levels.daily : 0;
    const firstHit = daily === 3 ? 1.3 : daily ? 1.15 : 1;
    const rage = 1 + (f.passive.missingHpScale || 0) * f.maxMissingHp;
    const calamity = calamityPower(f, t);
    const calamityMultiplier = 1 + exAwakening.ailmentDamage * calamity;
    const power = attackStat(f) * (edge + edgeBonus) * (0.9 + random2() * 0.2) * firstHit * rage * calamityMultiplier * (1 + f.team.turns * (f.team.levels.awakened === 3 ? 0.05 : f.team.levels.awakened ? 0.04 : 0));
    const sure = p.sure || f.passive.neverMiss;
    const cannotEvade = sure || active(t, "frost");
    const shieldPower = f.shield * (f.passive.shieldStrike || 0);
    const defendingTurn = Math.max(1, Math.min(t.turn + 1, Math.max(f.turn, t.turn)));
    const timing = skill2 ? "skillHit" : "basicHit";
    const sureDefense = sure && t.passive.againstSure;
    const reaction = cannotEvade && t.passive.evade && !sureDefense ? null : roll(t, f, timing, defendingTurn) || roll(t, f, "defend", defendingTurn);
    const def = (sureDefense ? reaction?.againstSure : reaction) || {};
    if (def.parry || def.reduce || def.evade || def.exposed) skillEvent(t, f);
    if (!def.parry && !cannotEvade && (def.evade || random2() < dodge(t))) {
      event(
        f,
        t,
        "dodge",
        name(t) + " 闪过 " + name(f) + (skill2 ? " 的「" + f.skill.name + "」。" : " 的普攻。"),
        0,
        skill2 ? { skillId: f.skill.id } : {}
      );
      evadeCounter(t, f);
      if (def.evade && def.counter) counter(t, f, attackStat(t) * def.counter, def.counterSure);
      shieldStrike(f, t, shieldPower, { advantage: edge, advantageBonus: edgeBonus });
      return def.reduce || 0;
    }
    const healthy = t.hp > t.card.hp * 0.6;
    const beforeDispel = t.shield;
    const detonate = p.detonate && t.shield;
    if (detonate) t.shield = 0;
    if (p.dispel) clearBuff(t, p.dispel === "one");
    if (p.purgeBuffs) {
      delete t.status.soulLink;
      t.stacks = t.chargeStacks = t.critBonus = 0;
      t.critMult = 1.65;
      if (t.card.classId === "caster") t.casterClearedTurns = casterTurns(t);
      if (t.awakening) t.awakening.killAttack = 0;
    }
    const dispelledShield = beforeDispel > 0 && t.shield === 0;
    const pierce = p.trueDamage ? 1 : p.armorPierce ?? p.pierce ?? 0;
    const shieldPierce = p.trueDamage || burnPierce ? 1 : p.shieldPierce ?? p.pierce ?? 0;
    const reduction = def.reduce || -(def.exposed || 0);
    const critChance = (f.card.classId === "saber" ? 0.22 + (f.team.levels.specialist ? 0.15 : 0) : 0.1) + f.critBonus + 0.18 * awakenedAs(f, "saber");
    const critMultiplier = f.critMult + 0.3 * awakenedAs(f, "saber");
    const bondCrit = f.team.levels.armored === 3 && f.team.turns === 1 && f === f.team.members[0];
    const multiplier = (p.power || 1) * (healthy ? 1 + (p.healthyBonus || 0) : 1);
    const extra2 = { advantage: edge, advantageBonus: edgeBonus, ...skill2 ? { skillId: f.skill.id } : {} };
    const wasRescued = t.rescued;
    let dealt = 0, biggestHit = 0, anyCritical = false;
    let reflectedPower = 0, contact;
    const hits = p.hits || 1;
    for (let i = 0; i < hits && f.hp && t.hp; i++) {
      const critical = !!(p.crit || p.fixedCrit || bondCrit || (!skill2 || p.independentCrit) && random2() < critChance);
      anyCritical ||= critical;
      const raw = p.currentHp ? t.hp * p.currentHp * calamityMultiplier : power * multiplier * (critical && !p.fixedCrit ? critMultiplier : 1);
      if (def.parry) {
        reflectedPower += raw;
        continue;
      }
      const type2 = skill2 ? "skill" : critical ? "critical" : "hit";
      const label = skill2 ? f.skill.logTemplate + (p.flavor || "") + (critical ? " 暴击" : "") : critical ? "暴击" : "普攻";
      const presentation = {
        ...extra2,
        critical,
        hitIndex: i,
        ...i === 0 && f.card.classId === "caster" ? { echoPower: attackStat(f) * arcaneEcho.damage } : {}
      };
      if (p.currentHp) Object.assign(presentation, { advantage: 1, advantageBonus: 0 });
      if (dispelledShield && i === 0) Object.assign(presentation, { shieldBroken: true, shieldBefore: beforeDispel });
      const result = applyHit(f, t, raw, type2, label, pierce, presentation, shieldPierce, reduction);
      settle(result);
      const damage = result?.damage || 0;
      if (result) contact = result.snapshot;
      dealt += damage;
      biggestHit = Math.max(biggestHit, damage);
    }
    let follow = detonate ? p.detonate : edge > 1 && p.edgeFollow ? p.edgeFollow : p.follow;
    if (def.parry) {
      reflectedPower += power * ((follow || 0) + (p.trueBonus || 0));
      if (!resist(f, "reflect")) counter(t, f, reflectedPower * def.parry, true, 1);
      return 0;
    }
    if (contact && f.hp && t.hp) onContact(f, t, p, contact);
    for (let i = 0; contact && i < p.chainHits && f.hp && t.hp; i++) {
      if (i > 0 && random2() >= p.chainChance) break;
      const critical = random2() < critChance;
      anyCritical ||= critical;
      const damage = hit(
        f,
        t,
        power * p.chainPower * (critical ? critMultiplier : 1),
        "combo",
        critical ? "上头追斩 暴击" : "上头追斩",
        0,
        { ...extra2, critical, hitIndex: i + 1 },
        0,
        reduction
      );
      dealt += damage;
      biggestHit = Math.max(biggestHit, damage);
    }
    if (!follow && !p.chainHits && !p.currentHp && f.card.classId === "ranger" && random2() < 0.16) follow = 0.62;
    if (follow && f.hp && t.hp) {
      const damage = hit(f, t, power * follow, "combo", "折返追击", 0, { ...extra2, hitIndex: hits }, burnPierce, reduction);
      dealt += damage;
      biggestHit = Math.max(biggestHit, damage);
    }
    if (p.trueBonus && t.hp && f.hp) dealt += hit(f, t, power * p.trueBonus, "skill", f.skill.logTemplate + " 追加真伤", 1, extra2);
    dealt += shieldStrike(f, t, shieldPower, extra2);
    if (calamity) awakeningDrain(f, dealt, exAwakening.ailmentDrain * calamity, "百厄缠身");
    if ((dealt || contact?.absorbed) && f.hp && t.hp) for (const bomb of carried) {
      if (bomb.holder !== f) continue;
      const chance = f === bomb.source ? bomb.passToEnemy : bomb.passToSelf;
      if (random2() < chance) passBomb(bomb, t, "接过了甩来的炸弹");
    }
    if (!wasRescued && t.rescued && t.passive.fullCleanse) fullCleanse(t);
    if (p.drain && dealt && f.hp) {
      const previousHp = f.hp;
      const amount = Math.round(dealt * p.drain);
      f.hp = Math.min(f.card.hp, f.hp + amount);
      const healed = f.hp - previousHp;
      const overflow = p.drainOverflow ? amount - healed : 0;
      if (overflow) {
        f.shield += overflow;
        markEffect(pendingEffects, f, "buff");
      }
      event(
        f,
        t,
        "heal",
        name(f) + (overflow ? " 汲取生命，溢出治疗转化为护盾。" : " 汲取生命。"),
        0,
        { healed, ...overflow ? { ward: true } : {} }
      );
    }
    if (contact && t.hp && f.hp) {
      afterStruck(t, f, anyCritical);
      if (def.reduce && def.counter) counter(t, f, attackStat(t) * def.counter, def.counterSure);
      if (def.thorns && !resist(f, "reflect")) counter(t, f, t.card.hp * def.thorns, true, 1);
    }
    if (t.team.levels.specialist && t.card.classId === "shielder" && dealt) hit(t, f, dealt * 0.15, "reflect", "重装反震", 1);
    if (anyCritical) assist(f, t, false);
    if (biggestHit > t.card.hp * 0.25) assist(t, f, true);
    f.lastAttackLanded = !!contact;
    return reduction;
  }
  function prepareAttack(f, t, p) {
    if (!p) return p;
    if (p.silencedCritPower && active(t, "silence")) return { ...p, power: p.silencedCritPower, crit: true };
    if (p.cleanseCrit && countAilments(f)) return { ...p, fullCleanse: true, crit: true };
    if (p.frozenCritPower && active(t, "frost")) return { ...p, power: p.frozenCritPower, sure: true, crit: true };
    if (p.hitRange) {
      const [min, max] = p.hitRange;
      return { ...p, hits: min + Math.floor(random2() * (max - min + 1)) };
    }
    if (p.halfHpTrue) {
      if (t.hp > t.card.hp / 2) return { ...p, trueBonus: p.halfHpTrue };
      if (t.hp < t.card.hp / 2) return { ...p, sure: true, crit: true };
    }
    if (p.ailmentTrue) return { ...p, trueBonus: p.ailmentTrue * Math.min(p.maxAilments, countAilments(t)) };
    if (p.chargeChance) {
      if (f.chargeStacks < p.maxCharge && random2() < p.chargeChance) {
        f.chargeStacks++;
        markEffect(pendingEffects, f, "buff");
        skillEvent(f, t, " 蓄力 " + f.chargeStacks + "/" + p.maxCharge + "。");
        return false;
      }
      if (f.chargeStacks) {
        const power = 1 + f.chargeStacks * p.chargeBonus;
        f.chargeStacks = 0;
        return { power, sure: true, trueDamage: true, crit: true };
      }
      cancelCast(f);
      return null;
    }
    if (p.rouletteGun) {
      const chamber = Math.floor(random2() * 6);
      if (chamber === 0) {
        setGamble(f, true);
        return {
          power: p.rouletteGun,
          sure: true,
          trueDamage: true,
          crit: true,
          flavor: ` 实弹！${Math.round(p.rouletteGun * 100)}%必中真伤`
        };
      }
      if (chamber === 1) {
        setGamble(f, false);
        event(f, t, "skip", name(f) + " 咔哒！左轮卡壳，跳过本回合攻击。", 0, { cue: "backfire", skillId: f.skill.id });
        return false;
      }
      cancelCast(f);
      return null;
    }
    return p;
  }
  for (const f of board) {
    const p = f.passive;
    if (p.openingShield) shield(f, p.openingShield);
    if (p.openingShield || p.resistance || p.neverMiss || p.immunity) markEffect(pendingEffects, f, "buff");
    if (f.team.levels.balanced) shield(f, 0.12);
    if (p.teamShield) for (const ally of relay ? f.team.members : [f]) {
      shield(ally, p.teamShield);
      markEffect(pendingEffects, ally, "buff");
    }
    const t = opponents(f)[0];
    if (!t) continue;
    if (f.skill?.trigger.includes("opening") && !p.shatterAllShields && !p.hotPotato) {
      announce(f);
      const opening2 = choose2(p, f);
      empower(f, opening2);
      if (opening2.sleep) sleep(f, opening2.sleep);
      skillEvent(f, f, opening2.flavor ?? (opening2.buff > 0 ? " 正面，攻击增加40%。" : " 反面，攻击降低18%。"));
    }
    if (!f.skill && f.card.stamina === 0) event(f, t, "overheat", "[过热压制] " + name(f) + " 攻血降低 25%，技能封印。");
    else if (f.skill && (p.lock !== void 0 || p.teamShield || p.openingShield || p.resistance || p.neverMiss || p.immunity || p.growth)) {
      if (p.teamShield || p.openingShield || p.resistance || p.neverMiss || p.growth) announce(f);
      skillEvent(f, f, "", { ward: !!(p.teamShield || p.openingShield) });
    }
  }
  for (const f of board) {
    if (f.passive.shatterAllShields) {
      announce(f);
      markEffect(pendingEffects, f, "buff");
      markEffect(pendingEffects, f, "debuff");
      skillEvent(f, f, " 震碎全场护盾，进入暴走。");
      for (const t of board) {
        if (!t.shield) continue;
        const shieldBefore = t.shield;
        t.shield = 0;
        event(f, t, "skill", name(t) + " 的护盾破碎。", 0, { shieldBefore, shieldBroken: true });
      }
    }
    if (f.passive.hotPotato) {
      const targets = opponents(f);
      const target = mode === "royale" ? targets[Math.floor(random2() * targets.length)] : targets[0];
      if (!target) continue;
      announce(f);
      hotPotatoes.push({ ...f.passive.hotPotato, source: f, holder: target });
      markEffect(pendingEffects, target, "debuff");
      skillEvent(
        f,
        target,
        " 给" + name(target) + "挂上定时炸弹（剩余" + f.passive.hotPotato.rounds + "轮）。",
        { bombRounds: f.passive.hotPotato.rounds }
      );
    }
  }
  for (tick = 1; tick <= 900; tick++) {
    pendingCasts.length = 0;
    const standing = living();
    if (standing.length < 2 || mode !== "royale" && standing.every((f2) => f2.team === standing[0].team)) break;
    if (finishBombRound(standing)) continue;
    const lineup = relay ? Object.values(teams).map((team) => team.members.find((f2) => f2.hp)) : standing;
    if (relay && lineup.some((fighter, i) => relayEntry(fighter, lineup[1 - i], standing))) continue;
    const f = [...lineup].sort((a, b) => a.next - b.next)[0];
    if (f !== lastActor) chainedExtraTurns = 0;
    lastActor = f;
    for (const bench of standing.filter((x) => !lineup.includes(x))) bench.next = Math.max(bench.next, f.next + 0.65);
    const targets = lineup.filter((t2) => t2 !== f && (mode === "royale" || t2.team !== f.team));
    const t = targets[Math.floor(random2() * targets.length)];
    const turnSlot = Math.max(f.next, f.regularOpener ?? f.next);
    if (hotPotatoes.length && f.regularNext === void 0) bombRound.add(roundParticipant(f));
    if (f.queuedTurns) f.queuedTurns--;
    else {
      f.next = f.regularNext ?? turnSlot + (f.card.classId === "ranger" ? 0.87 : 1) + random2() * 0.2;
      f.regularNext = void 0;
    }
    f.regularOpener = void 0;
    f.fought = t.fought = true;
    f.turn++;
    for (const [key, s] of Object.entries(f.status)) if (s.until < f.turn) delete f.status[key];
    const passiveTurn = roll(f, t, "passiveTurn");
    if (passiveTurn) skillEvent(f, f, "", empower(f, passiveTurn));
    if (f.passive.growth) {
      f.buffs.push(f.passive.growth.buff);
      f.bonusResistance += f.passive.growth.resistance;
      markEffect(pendingEffects, f, "buff");
    }
    for (const dot of [...f.dots]) {
      if (!f.hp || !f.dots.includes(dot)) continue;
      dot.turns--;
      if (dot.type !== "mine" || !dot.turns) {
        const label = { mine: "延时雷引爆", burn: "留下的火种灼烧", curse: "厄印 · 诅咒侵蚀" }[dot.type];
        hit(dot.source, f, dot.power, dot.type === "mine" ? "skill" : dot.type, label, 1, { cue: "dot", dotType: dot.type });
        resolveDeferredReflections();
      }
    }
    f.dots = f.dots.filter((d) => d.turns > 0);
    if (!f.hp || !t.hp) continue;
    if (f.skip) {
      f.skip--;
      event(f, t, "skip", name(f) + (f.feigning ? " 💤 [装死]" : " " + f.skipReason) + " 跳过本回合。");
      continue;
    }
    f.actions++;
    f.team.turns++;
    const useBurst = f.team.burst && f.team.energy >= 100 && f.card.stamina !== 0;
    const atTurn = useBurst ? null : roll(f, t, "turn");
    if (atTurn) {
      if (atTurn.costMax) hit(f, f, f.card.hp * atTurn.costMax, "skill", f.skill.logTemplate + " 消耗生命", 1);
      if (!f.hp || !t.hp) continue;
      const presentation = empower(f, atTurn);
      skillEvent(f, f, "", presentation);
    }
    const lastStand = f.lastStandLeft > 0;
    let attack;
    if (useBurst) {
      f.feigning = false;
      releaseBurst(f, t);
    } else {
      attack = prepareAttack(f, t, roll(f, t, "attack"));
      if (attack === false) continue;
      if (lastStand) {
        announce(f);
        attack = { sure: true, crit: f.passive.lastStandCrit };
      }
      if (f.feigning) {
        announce(f);
        f.feigning = false;
        attack = { power: f.passive.wakeCounter };
        skillEvent(f, t, " 💤 [装死] 苏醒反击！");
      }
      if (attack) {
        if (attack.costCurrent) hit(f, f, f.hp * attack.costCurrent, "skill", f.skill.logTemplate + " 消耗生命", 1);
        if (!f.hp || !t.hp) continue;
        empower(f, attack);
        if (attack.stun && !resist(t, "stun")) {
          t.skip += attack.stun;
          t.skipReason = "[晕眩]";
          markEffect(pendingEffects, t, "debuff");
          skillEvent(f, t, " 猜拳获胜，对手晕眩。");
        }
        if (attack.sleep) {
          sleep(f, attack.sleep);
          skillEvent(f, f, " 💤 [酣睡] 将跳过下一回合。");
        }
      }
      f.lastAttackLanded = false;
      const burnPierce = burningShieldPierce(f, t);
      const reduction = swing(f, t, attack || {}, !!attack, burnPierce);
      if (attack?.healAfterHit && f.hp) {
        const previousHp = f.hp;
        heal(f, attack.healAfterHit);
        if (f.hp > previousHp) event(f, f, "heal", name(f) + " 回复生命。", 0, { healed: f.hp - previousHp });
      }
      f.lastAttackLanded = false;
      const echo = awakenedAs(f, "caster");
      if (echo && f.hp && t.hp) {
        const damage = hit(
          f,
          t,
          attackStat(f) * casterEcho.damage * echo,
          "combo",
          "奥术余震",
          0.5,
          { cue: "magic", awakeningEffect: "奥术余震" },
          burnPierce || 0.5,
          reduction
        );
        awakeningDrain(f, damage, casterEcho.drain, "奥术余震");
      }
    }
    resolveDeferredReflections();
    if (!useBurst) charge(f, 20);
    if (lastStand) {
      f.lastStandLeft = 0;
      delete f.status.inspired;
      if (f.hp && opponents(f).length) {
        const before = f.hp;
        f.hp = 0;
        const snapshot = event(f, f, "skill", name(f) + " 力竭退场。", before, { cue: "status", skillId: f.skill.id });
        settle({ f, t: f, before, damage: before, type: "skill", snapshot });
      }
    }
    if (attack?.extraTurn && f.hp && opponents(f).length && chainedExtraTurns < 3) {
      chainedExtraTurns++;
      extraTurn(f);
    }
    const last = events.at(-1);
    if (last) last.energy = Object.fromEntries(Object.entries(teams).filter(([, s]) => s.burst).map(([side, s]) => [side, s.energy]));
  }
  const survivors = living().sort((a, b) => b.hp / b.card.hp - a.hp / a.card.hp);
  const victor = survivors[0] || fallen.at(-1);
  const won = victor.card.side === "player";
  const rank = mode === "royale" ? [...survivors, ...fallen.toReversed()].indexOf(players[0]) + 1 : won ? 1 : 2;
  const kills = players.reduce((sum, f) => sum + f.kills, 0);
  const score = Math.round(players.reduce((sum, f) => sum + f.damage, 0) / 25) + kills * 20 + (won ? 60 : 10);
  return { events, result: {
    won,
    winnerKey: victor.card.key,
    winner: victor.card.name,
    loser: fallen.at(-1)?.card.name || "",
    rank,
    score,
    kills,
    ...relay ? { burstPercent } : {},
    finisher: events.findLast((e) => e.dead)?.text || "",
    close: won && victor.hp <= victor.card.hp * 0.23,
    careers: players.filter((f) => f.fought).map((f) => ({ id: f.card.id, wins: Number(won), kills: f.kills }))
  } };
}

// matchmaking.mjs
init_thumbnailCanvas();
var clamp = (value, min, max) => Math.min(max, Math.max(min, value));
var pick2 = (items, random2) => items[Math.floor(random2() * items.length)];
var mean = (values) => values.reduce((sum, value) => sum + value, 0) / values.length;
function matchingProfile(state, mode) {
  const saved = state.matchmaking?.[mode];
  return {
    pressure: clamp(Number(saved?.pressure) || 0, -1, 1),
    losses: clamp(Math.trunc(Number(saved?.losses) || 0), 0, 3)
  };
}
function recordMatchResult(state, battle) {
  const { pressure, losses } = matchingProfile(state, battle.mode);
  const royale = battle.mode === "royale";
  const delta = royale ? [0.06, 0.02, -0.02, -0.06, -0.1][battle.result.rank - 1] ?? -0.02 : battle.result.won ? 0.04 : -0.12;
  const comfortable = royale ? battle.result.rank <= 2 : battle.result.won;
  state.matchmaking ??= {};
  state.matchmaking[battle.mode] = {
    pressure: clamp(pressure + delta, -1, 1),
    losses: comfortable ? 0 : Math.min(3, losses + 1)
  };
}
function teamPower(cards, mode, trend) {
  const { bonds } = teamBonds(isTeamMode(mode) ? cards : []);
  const factor = (id, two, three) => {
    const bond = bonds.find((item) => item.id === id);
    return bond ? bond.level === 3 ? three : two : 0;
  };
  const partners = 1 + factor("partners", 0.05, 0.1);
  const stats = Math.sqrt((1 + factor("armored", 0.08, 0.15)) * (1 + factor("festival", 0.08, 0.15)));
  const utility = 1 + Math.min(3, bonds.filter((b) => !["partners", "armored", "festival"].includes(b.id)).length) * 0.035;
  return mean(cards.map((card) => Math.sqrt(card.atk * card.hp) * (card.stamina === 0 ? 0.75 : 1) * (trend === "festival" && card.lineage === "festival" ? 1.15 : 1))) * partners * stats * utility;
}
function available(pool, players, enemies) {
  const unused = pool.filter((card) => !enemies.some((enemy) => enemy.id === card.id));
  const unique = unused.filter((card) => !players.some((player) => player.id === card.id));
  return unique.length ? unique : unused.length ? unused : pool;
}
function matchOpponents(mode, players, pool, random2, { trend = null, matching = {} } = {}) {
  if (!pool.length) throw fault("当前没有可对战的卡牌", 409);
  const pressure = clamp(Number(matching.pressure) || 0, -1, 1);
  const losses = clamp(Number(matching.losses) || 0, 0, 3);
  const count = mode === "royale" ? 4 : players.length;
  const growth = mean(players.map((card) => ((card.breaks || 0) + (card.isFoil ? 2 : 0)) / (MAX_BREAKS + 2)));
  const development = clamp(growth + pressure * 0.12 - 0.04 * losses, 0, 1);
  const encounter = random2();
  const mood = losses >= 2 ? -0.1 : encounter < 0.25 ? -0.07 : encounter > 0.85 ? 0.06 : 0;
  const comfort = mode === "duel" ? 0.84 : 0.8;
  const target = teamPower(players, mode, trend) * (comfort + pressure * 0.07 + mood + (random2() - 0.5) * 0.04);
  const grown = pool.map((base) => cardView(base, {
    breaks: clamp(Math.round(development * MAX_BREAKS - 0.5 + (random2() - 0.5) * 3), 0, MAX_BREAKS),
    isFoil: random2() < 0.03 + development * 0.57
  }));
  const showcasePool = losses < 2 && random2() < 0.08 ? available(pool.filter((card) => card.rarity === "UR"), players, []) : [];
  const showcase = showcasePool.length ? cardView(pick2(showcasePool, random2), null) : null;
  const candidates = [];
  for (let attempt = 0; attempt < 12; attempt++) {
    const enemies = showcase ? [{ ...showcase }] : [];
    const themed = isTeamMode(mode) && random2() < 0.1 + development * 0.25;
    while (enemies.length < count) {
      let choices = available(grown, players, enemies);
      if (themed && enemies.length) {
        const related = choices.filter((card) => card.lineage === enemies[0].lineage);
        if (related.length) choices = related;
      }
      const spent = enemies.reduce((sum, card) => sum + teamPower([card], "duel", trend), 0);
      const remaining = Math.max(target * 0.55, (target * count - spent) / (count - enemies.length));
      const ranked = choices.map((card) => ({ card, distance: Math.abs(Math.log(teamPower([card], "duel", trend) / remaining)) })).sort((a, b) => a.distance - b.distance);
      const band = ranked.filter((item) => item.distance <= Math.max(0.18, ranked[0].distance + 0.04));
      enemies.push({ ...pick2(band, random2).card });
    }
    const distance = Math.abs(Math.log(teamPower(enemies, mode, trend) / target));
    candidates.push({ enemies, distance });
  }
  candidates.sort((a, b) => a.distance - b.distance);
  const close = candidates.filter((item) => item.distance <= candidates[0].distance + 0.035);
  return pick2(close, random2).enemies.map((card, i) => ({ ...card, key: "e" + (i + 1), side: "enemy" }));
}

// arena.mjs
var isBattleMode = (mode) => ["duel", "relay", "royale"].includes(mode);
function seeded(seed) {
  let value = seed >>> 0;
  return () => {
    value = value + 1831565813 >>> 0;
    let n = Math.imul(value ^ value >>> 15, value | 1);
    n ^= n + Math.imul(n ^ n >>> 7, n | 61);
    return ((n ^ n >>> 14) >>> 0) / 4294967296;
  };
}
function makeFighters(mode, team, pool, seed, { trend = null, matching = {} } = {}) {
  if (!isBattleMode(mode)) throw fault("请选择一种对战模式");
  const count = isTeamMode(mode) ? 3 : 1;
  if (team.length < count) throw fault(count === 3 ? "车轮战需要三张不同的出战卡" : "请先开包，再选择一张出战卡");
  const players = team.slice(0, count).map((card, i) => ({ ...card, side: "player", key: "p" + (i + 1) }));
  const random2 = seeded(seed ^ 15090121);
  const enemies = matchOpponents(mode, players, pool, random2, { trend, matching });
  const fighters = [...players, ...enemies];
  for (const side of [players, enemies]) {
    const { bonds } = teamBonds(isTeamMode(mode) ? side : []);
    const factor = (id, two, three) => {
      const bond = bonds.find((b) => b.id === id);
      return bond ? bond.level === 3 ? three : two : 0;
    };
    for (const card of side) {
      card.advantageBonus = factor("balanced", 0.1, 0.1);
      const heat = card.stamina === 0 ? 0.75 : 1;
      const theme = trend === "festival" && card.lineage === "festival" ? 1.15 : 1;
      const partners = 1 + factor("partners", 0.05, 0.1);
      card.atk = Math.round(card.atk * heat * theme * partners * (1 + factor("armored", 0.08, 0.15)));
      card.hp = Math.round(card.hp * heat * theme * partners * (1 + factor("festival", 0.08, 0.15)));
    }
  }
  return fighters;
}
function simulate(mode, fighters, seed) {
  return combat(mode, fighters, seeded(seed), advantage);
}

// thumbnails.mjs
init_thumbnailCanvas();
init_thumbnailCanvas();
import { createHash } from "node:crypto";

// ../printCache.mjs
init_thumbnailCanvas();
function cardPrintAssetRevision(card, versions = {}) {
  if (card.mystery) return [];
  const urls = [card.artUrl, card.cutoutUrl, card.sceneSubjectUrl, card.fallbackPortrait];
  if (["SSR", "UR"].includes(card.rarity)) {
    const series = Math.max(1, Number(card.seriesId) || 1);
    urls.push(card.seriesArt || `./assets/series-${(series - 1) % 4 + 1}.webp`);
  }
  if (["N", "R"].includes(card.rarity)) urls.push(`./assets/street/${card.classId}.png`);
  return [...new Set(urls.filter(Boolean))].map((url) => versions[url.split(/[?#]/)[0]] ?? null);
}

// thumbnails.mjs
var fields = [
  "id",
  "name",
  "characterName",
  "formPrefix",
  "rarity",
  "seriesId",
  "seriesNumber",
  "number",
  "classId",
  "skillName",
  "skillEffect",
  "atk",
  "hp",
  "breaks",
  "isFoil",
  "artUrl",
  "cutoutUrl",
  "sceneSubjectUrl",
  "fallbackPortrait",
  "artLayout",
  "seriesArt",
  "seriesAccent",
  "revealInk"
];
function thumbnailSignature(card) {
  return createHash("sha256").update(JSON.stringify([
    thumbnailPrintRevision,
    cardPrintAssetRevision(card, thumbnailAssetVersions),
    ...fields.map((key) => card[key] ?? null)
  ])).digest("hex");
}
async function renderThumbnail(card, canvas) {
  useThumbnailCanvas(canvas);
  const { createPrints: createPrints2 } = await Promise.resolve().then(() => (init_print(), print_exports));
  const prints = createPrints2({ loadImage: canvas.loadImage });
  try {
    const sheet = prints.sheet("flat-front", { ...card, previewUrl: void 0 }, 320, void 0, void 0, { thumbnail: true });
    await sheet.ready();
    return await sheet.canvas.encode("webp", 82);
  } finally {
    prints.dispose();
  }
}

// achievements.mjs
init_thumbnailCanvas();
var TW = 0;
var TB = 1;
var TP = 2;
var TO = 3;
var TX = 4;
var rt = (tickets) => ({ tickets, dust: 0 });
var rd = (dust) => ({ tickets: 0, dust });
var rp = (count = 1) => ({ tickets: 0, dust: 0, packs: Array(count).fill("standard") });
var ACHIEVEMENT_TRACKS = [
  // ---- 拆包与欧非：长期阶梯 ----
  {
    id: "open",
    category: "pack",
    name: "撕开卡包",
    goal: (n) => `累计拆开 ${n} 包卡包`,
    steps: [[10, TW, rt(20)], [30, TB, rt(40)], [80, TP, rd(60)], [200, TX, rp(3)]],
    value: (s) => s.packsOpened
  },
  {
    id: "buy",
    category: "pack",
    name: "卡店熟客",
    goal: (n) => `在陈列架消耗奖券购入 ${n} 包卡包`,
    steps: [[5, TW, rt(20)], [20, TB, rt(40)], [60, TP, rp()], [150, TX, rp(3)]],
    value: (s) => s.packsBought
  },
  {
    id: "pullHigh",
    category: "pack",
    name: "高星降临",
    goal: (n) => `从卡包中直接开出 ${n} 次 SSR 或 UR 卡牌`,
    steps: [[1, TB, rd(30)], [5, TP, rd(60)], [15, TO, rp()], [35, TX, rp(3)]],
    value: (s) => s.ssrOrUrPulls
  },
  // ---- 拆包与欧非：一次达成 ----
  {
    id: "firstOpen",
    category: "pack",
    name: "第一声嘶啦",
    goal: () => "首次拆开 1 包卡包",
    steps: [[1, TW, rt(20)]],
    value: (s) => s.packsOpened
  },
  {
    id: "batchOpen",
    category: "pack",
    name: "五连喧响",
    goal: () => "首次单次同时满编拆开 5 包卡包",
    steps: [[1, TW, rt(25)]],
    value: (s) => s.batchFiveOpens
  },
  {
    id: "premiumOpen",
    category: "pack",
    name: "高阶鉴赏",
    goal: () => "首次从卡包中开出 SR 或以上卡牌",
    steps: [[1, TB, rd(30)]],
    value: (s) => Math.max(s.srOrHigherPulls || 0, s.premiumOpened || 0, s.ssrOrUrPulls || 0)
  },
  {
    id: "allSeries",
    category: "pack",
    name: "异世巡礼",
    goal: () => "在任意 4 套系列中拆开过卡包",
    steps: [[4, TP, rp()]],
    value: (s) => s.seriesOpenedCount
  },
  {
    id: "foilPull",
    category: "pack",
    name: "闪光卡包",
    goal: () => "首次直接从卡包中开出闪卡",
    steps: [[1, TB, rd(25)]],
    value: (s) => s.foilPulls
  },
  {
    id: "foilReversal",
    category: "pack",
    name: "黄金大反转",
    goal: () => "拆包揭晓时首次触发闪卡逆转升格",
    steps: [[1, TP, rd(50)]],
    value: (s) => s.foilReversals
  },
  {
    id: "foilHighPull",
    category: "pack",
    name: "天选时刻",
    goal: () => "直接从卡包中开出自带闪卡效果的 SSR 或 UR 卡牌",
    steps: [[1, TX, rp(3)]],
    value: (s) => s.foilHighPulls
  },
  {
    id: "dustOverflow",
    category: "pack",
    name: "化作星尘",
    goal: () => "首次抽到已满破卡牌并转化为虹彩闪粉",
    steps: [[1, TW, rt(25)]],
    value: (s) => s.dustConversions
  },
  {
    id: "tripleDust",
    category: "pack",
    name: "已经闪到溢出了",
    goal: () => "抽到已 5 破满星的同款闪卡，触发 3 倍虹彩闪粉转化",
    steps: [[1, TP, rd(55)]],
    value: (s) => s.tripleDusts
  },
  {
    id: "dry",
    category: "pack",
    name: "黑到深处自然非",
    goal: (n) => `连续 ${n} 包非保底包只开出 N 卡`,
    steps: [[4, TW, rt(35)]],
    value: (s) => s.dryStreakMax
  },
  {
    id: "hot",
    category: "pack",
    name: "今天的卡包没装 N 卡吗",
    goal: (n) => `连续 ${n} 包开出 R 及以上稀有度卡牌`,
    steps: [[5, TO, rp()]],
    value: (s) => s.hotStreakMax
  },
  {
    id: "doubleHighPull",
    category: "pack",
    name: "双黄蛋！",
    goal: () => "在同一次批量开包中开出至少 2 张 SSR 或 UR 卡牌",
    steps: [[1, TX, rp(3)]],
    value: (s) => s.doubleHighOpens
  },
  {
    id: "dupInBatch",
    category: "pack",
    name: "怎么又是你",
    goal: () => "在同一次批量开包中开出至少 2 张完全相同的卡牌",
    steps: [[1, TB, rd(30)]],
    value: (s) => s.batchDuplicates
  },
  // ---- 收集与养成：长期阶梯 ----
  {
    id: "cards",
    category: "collection",
    name: "图鉴收录",
    goal: (n) => `在卡牌册中累计收录 ${n} 张不同卡牌`,
    steps: [[10, TW, rt(20)], [30, TB, rt(40)], [80, TP, rd(60)], [160, TO, rp()], [260, TX, rp(3)]],
    value: (s) => s.cardsOwned
  },
  {
    id: "foils",
    category: "collection",
    name: "闪卡藏品",
    goal: (n) => `共持有 ${n} 张闪卡（含抽中与手动升格）`,
    steps: [[3, TW, rt(30)], [12, TB, rd(55)], [35, TO, rp()], [75, TX, rp(3)]],
    value: (s) => s.foilsOwned
  },
  {
    id: "maxBreak",
    category: "collection",
    name: "界限突破",
    goal: (n) => `将 ${n} 张卡牌界限突破至 5 破满星`,
    steps: [[1, TW, rd(25)], [5, TB, rd(50)], [20, TO, rp()], [50, TX, rp(3)]],
    value: (s) => s.maxBreakCards
  },
  // ---- 收集与养成：一次达成 ----
  {
    id: "rarityN",
    category: "collection",
    name: "平平无奇的日常番",
    goal: (n) => `累计收录 ${n} 张不同款式的 N 卡`,
    steps: [[15, TW, rt(20)]],
    value: (s) => s.rarityN
  },
  {
    id: "rarityR",
    category: "collection",
    name: "有点含金量，但不多",
    goal: (n) => `累计收录 ${n} 张不同款式的 R 卡`,
    steps: [[15, TW, rd(25)]],
    value: (s) => s.rarityR
  },
  {
    id: "raritySR",
    category: "collection",
    name: "紫气东来",
    goal: (n) => `累计收录 ${n} 张不同款式的 SR 卡`,
    steps: [[10, TB, rd(40)]],
    value: (s) => s.raritySR
  },
  {
    id: "raritySSR",
    category: "collection",
    name: "金色传说！",
    goal: (n) => `累计收录 ${n} 张不同款式的 SSR 卡`,
    steps: [[5, TP, rp()]],
    value: (s) => s.raritySSR
  },
  {
    id: "rarityUR",
    category: "collection",
    name: "命运石之门的选择",
    goal: () => "收录第 1 张 UR 稀有度卡牌",
    steps: [[1, TP, rp()]],
    value: (s) => s.rarityUR
  },
  {
    id: "urCollector",
    category: "collection",
    name: "天理的收藏家",
    goal: (n) => `累计收录 ${n} 张不同款式的 UR 卡牌`,
    steps: [[5, TX, rp(3)]],
    value: (s) => s.rarityUR
  },
  {
    id: "craft",
    category: "collection",
    name: "等价交换的真理",
    goal: () => "首次在图鉴消耗闪粉合成缺失卡牌",
    steps: [[1, TB, rt(30)]],
    value: (s) => s.cardsCrafted
  },
  {
    id: "foilUpgrade",
    category: "collection",
    name: "卡不闪？我自己加特效",
    goal: () => "首次消耗虹彩闪粉将普通卡手动升格为闪卡",
    steps: [[1, TB, rt(30)]],
    value: (s) => s.foilUpgrades
  },
  {
    id: "redraw",
    category: "collection",
    name: "这张不够帅，麻烦重画",
    goal: () => "首次消耗赛场奖券委托重绘卡面",
    steps: [[1, TB, rt(35)]],
    value: (s) => s.redrawsTriggered
  },
  {
    id: "allRarities",
    category: "collection",
    name: "五阶齐聚",
    goal: () => "同时拥有 N、R、SR、SSR、UR 五种稀有度卡牌",
    steps: [[5, TP, rp()]],
    value: (s) => s.raritiesOwnedCount
  },
  {
    id: "allClasses",
    category: "collection",
    name: "全职高手",
    goal: () => "收录涵盖全部 5 种职阶的卡牌（破锋/魔导/重装/游侠/厄咒）",
    steps: [[5, TP, rp()]],
    value: (s) => s.classesOwnedCount
  },
  {
    id: "allLineages",
    category: "collection",
    name: "四系共鸣",
    goal: () => "收录涵盖全部 4 种谱系的卡牌（日常/盛典/武装/乖离）",
    steps: [[4, TB, rt(40)]],
    value: (s) => s.lineagesOwnedCount
  },
  {
    id: "favorites",
    category: "collection",
    name: "你是我心动的唯一真相",
    goal: () => "在背包首次标记 1 张展台最爱卡牌",
    steps: [[1, TW, rt(20)]],
    value: (s) => s.maxFavorites
  },
  {
    id: "fullFavorites",
    category: "collection",
    name: "今天也是博爱的一天",
    goal: (n) => `在背包标记满 ${n} 张展台最爱卡牌`,
    steps: [[5, TP, rd(40)]],
    value: (s) => s.maxFavorites
  },
  {
    id: "singleOshiFav",
    category: "collection",
    name: "弱水三千，只取一推",
    goal: () => "展台标记满 5 张最爱，且 5 张全部属于同一位角色",
    steps: [[1, TO, rp()]],
    value: (s) => s.singleOshiFav
  },
  {
    id: "sameCharForms",
    category: "collection",
    name: "因为你，即是另一个我",
    goal: (n) => `使任意同一位角色收录至少 ${n} 种不同形态卡牌`,
    steps: [[8, TP, rp()]],
    value: (s) => s.sameCharMax
  },
  {
    id: "charAllSeries",
    category: "collection",
    name: "四弹同框",
    goal: () => "使任意同一位角色在第 1–4 弹均至少收录 1 张卡牌",
    steps: [[1, TP, rp()]],
    value: (s) => s.charAllSeriesCount
  },
  {
    id: "oneCharSeriesAll",
    category: "collection",
    name: "五阶全家桶",
    goal: () => "在任意一套主题弹中收齐同一位角色的 N 到 UR 全部 5 阶卡牌",
    steps: [[1, TO, rp(3)]],
    value: (s) => s.oneCharSeriesAll
  },
  {
    id: "ultimateCard",
    category: "collection",
    name: "跨越终焉",
    goal: () => "培养出 1 张 5 破且已升格为闪卡的完全体卡牌",
    steps: [[1, TX, rp(3)]],
    value: (s) => s.ultimateCards
  },
  {
    id: "brokeZero",
    category: "collection",
    name: "一滴也没有了",
    goal: () => "累计消费奖券与闪粉后，赛场奖券与虹彩闪粉同时恰好归零",
    steps: [[1, TP, rt(50)]],
    value: (s) => s.brokeZero
  },
  // ---- 竞技场征战：长期阶梯 ----
  {
    id: "battles",
    category: "arena",
    name: "沙场百战",
    goal: (n) => `在名字竞技场完成 ${n} 场对决（无论胜负）`,
    steps: [[5, TW, rt(20)], [25, TB, rt(45)], [80, TP, rd(70)], [200, TX, rp(3)]],
    value: (s) => s.battlesPlayed
  },
  {
    id: "wins",
    category: "arena",
    name: "胜场累积",
    goal: (n) => `在名字竞技场累计获胜 ${n} 场`,
    steps: [[5, TW, rt(25)], [25, TB, rt(50)], [75, TP, rp()], [150, TX, rp(3)]],
    value: (s) => s.battlesWon
  },
  {
    id: "streak",
    category: "arena",
    name: "连胜纪录",
    goal: (n) => `达成连续 ${n} 场竞技场连胜`,
    steps: [[3, TW, rt(30)], [6, TB, rd(50)], [10, TO, rp()], [16, TX, rp(3)]],
    value: (s) => s.winStreakMax
  },
  {
    id: "kills",
    category: "arena",
    name: "战果累累",
    goal: (n) => `我方卡牌在竞技场累计击破 ${n} 名对手`,
    steps: [[10, TW, rt(20)], [50, TB, rd(45)], [150, TO, rp()], [400, TX, rp(3)]],
    value: (s) => s.totalKills
  },
  // ---- 竞技场征战：一次达成 ----
  {
    id: "firstWin",
    category: "arena",
    name: "首战告捷",
    goal: () => "在名字竞技场赢下第 1 场对决",
    steps: [[1, TW, rt(25)]],
    value: (s) => s.battlesWon
  },
  {
    id: "relayHatTrick",
    category: "arena",
    name: "三连车轮",
    goal: (n) => `在 3v3 车轮战中达成 ${n} 连胜`,
    steps: [[3, TP, rp()]],
    value: (s) => s.relayStreakMax
  },
  {
    id: "trendsDone",
    category: "arena",
    name: "这就是版本答案",
    goal: (n) => `在满足本期风向任务目标的条件下累计获胜 ${n} 场`,
    steps: [[3, TB, rd(35)]],
    value: (s) => s.trendsCompleted
  },
  {
    id: "royaleWins",
    category: "arena",
    name: "最后的幸存者",
    goal: () => "首次在五卡乱斗模式中夺得第 1 名",
    steps: [[1, TP, rp()]],
    value: (s) => s.royaleWins
  },
  {
    id: "royaleKing",
    category: "arena",
    name: "乱斗之王",
    goal: (n) => `在五卡乱斗模式累计夺冠 ${n} 次`,
    steps: [[10, TX, rp(3)]],
    value: (s) => s.royaleWins
  },
  {
    id: "allModesWon",
    category: "arena",
    name: "全线制霸",
    goal: () => "在 1v1 单挑、3v3 车轮与五卡乱斗均获胜过",
    steps: [[3, TX, rp(3)]],
    value: (s) => s.modesWonCount
  },
  {
    id: "trendRefreshes",
    category: "arena",
    name: "借一场东风",
    goal: () => "在竞技场免费刷新一次本期风向",
    steps: [[1, TW, rt(20)]],
    value: (s) => s.trendRefreshes
  },
  {
    id: "ticketsEarned",
    category: "arena",
    name: "黄金万两",
    goal: (n) => `通过竞技场对决累计赢取 ${n} 张赛场奖券`,
    steps: [[5e3, TO, rp(3)]],
    value: (s) => s.ticketsEarned
  },
  // ---- 奇招与秘闻：一次达成 ----
  {
    id: "criticals",
    category: "tactics",
    name: "会心一击",
    goal: (n) => `我方卡牌在战斗中累计打出 ${n} 次暴击`,
    steps: [[15, TW, rt(20)]],
    value: (s) => s.criticals
  },
  {
    id: "dodges",
    category: "tactics",
    name: "身轻如燕",
    goal: (n) => `我方卡牌在战斗中成功闪避对手攻击 ${n} 次`,
    steps: [[10, TW, rt(20)]],
    value: (s) => s.dodges
  },
  {
    id: "shieldBreaks",
    category: "tactics",
    name: "破盾专家",
    goal: (n) => `在对战中由我方击碎或驱散对手护盾 ${n} 次`,
    steps: [[5, TW, rt(25)]],
    value: (s) => s.shieldBreaks
  },
  {
    id: "assists",
    category: "tactics",
    name: "默契援护",
    goal: (n) => `我方队友在组队战中触发羁绊援护追击或护盾 ${n} 次`,
    steps: [[5, TB, rt(30)]],
    value: (s) => s.assists
  },
  {
    id: "bursts",
    category: "tactics",
    name: "全灵基解放",
    goal: () => "我方在组队战中首次发动合体奥义",
    steps: [[1, TP, rp()]],
    value: (s) => s.burstsTriggered
  },
  {
    id: "closeWin",
    category: "tactics",
    name: "向死而生",
    goal: () => "决胜卡以不超过 23% 生命值惊险反杀获胜",
    steps: [[1, TB, rd(45)]],
    value: (s) => s.closeWins
  },
  {
    id: "giantSlayer",
    category: "tactics",
    name: "总有地上的生灵",
    goal: () => "在 1v1 单挑中使用 N 卡正面击败 SR 及以上对手",
    steps: [[1, TP, rp()]],
    value: (s) => s.giantSlayerWins
  },
  {
    id: "soloSweep",
    category: "tactics",
    name: "规则，就是用来打破的",
    goal: () => "在 3v3 车轮战中我方无人阵亡一穿三获胜",
    steps: [[1, TX, rp(3)]],
    value: (s) => s.soloSweeps
  },
  {
    id: "allFoilTeamWin",
    category: "tactics",
    name: "满船清梦压星河",
    goal: () => "在所有我方上场卡牌均为闪卡的条件下赢下对决",
    steps: [[1, TP, rp()]],
    value: (s) => s.allFoilTeamWins
  },
  {
    id: "allNTeamWin",
    category: "tactics",
    name: "凡人之躯",
    goal: () => "在 3v3 车轮战中全队 3 张均用 N 卡并获胜",
    steps: [[1, TO, rp(3)]],
    value: (s) => s.allNTeamWins
  },
  {
    id: "overheatWin",
    category: "tactics",
    name: "燃烧殆尽",
    goal: () => "队伍中存在 0 精力过热卡牌时依然赢下对决",
    steps: [[1, TB, rd(45)]],
    value: (s) => s.overheatWins
  },
  {
    id: "maxBonds",
    category: "tactics",
    name: "这就是羁绊的力量啊！",
    goal: () => "在组队战中同时激活至少 3 条羁绊并获胜",
    steps: [[1, TP, rp()]],
    value: (s) => s.threeBondWins
  },
  {
    id: "luckySkills",
    category: "tactics",
    name: "所有，或者一无所有",
    goal: () => "战斗中由我方触发 5% 概率奇招技能",
    steps: [[1, TP, rd(40)]],
    value: (s) => s.luckyTriggers
  },
  {
    id: "comedyFail",
    category: "tactics",
    name: "与垃圾桶的邂逅",
    goal: () => "战斗中我方触发「打偏」「炸到自己」「硬币反面」「转晕了」「酣睡」或「左轮卡壳」",
    steps: [[1, TW, rt(25)]],
    value: (s) => s.comedyFails
  },
  {
    id: "exWins",
    category: "tactics",
    name: "邪王真眼是最强的！",
    goal: () => "携带「厄咒」职阶卡牌出战并赢下对决",
    steps: [[1, TB, rd(40)]],
    value: (s) => s.exWins
  },
  {
    id: "onePunch",
    category: "tactics",
    name: "认真一拳",
    goal: (n) => `我方单次攻击或技能造成至少 ${n} 点伤害`,
    steps: [[1200, TP, rp()]],
    value: (s) => s.maxHitDamage
  },
  {
    id: "miracleSave",
    category: "tactics",
    name: "还不能在这里倒下！",
    goal: () => "我方卡牌在对战中触发锁血、装死或绝境技能",
    steps: [[1, TB, rd(40)]],
    value: (s) => s.miracleSaves
  },
  {
    id: "speedBlitz",
    category: "tactics",
    name: "无念，断绝",
    goal: () => "在 1v1 单挑中于 6 次战斗事件内速胜对手",
    steps: [[1, TP, rp()]],
    value: (s) => s.speedBlitzes
  },
  {
    id: "nightOwl",
    category: "tactics",
    name: "你见过凌晨四点的牌桌吗",
    goal: () => "在凌晨 0:00–5:00 期间拆开卡包或完成对决",
    steps: [[1, TB, rt(30)]],
    value: (s) => s.nightActions
  },
  {
    id: "earlyBird",
    category: "tactics",
    name: "早起的牌佬有包撕",
    goal: () => "在清晨 5:00–8:00 期间拆开卡包或完成对决",
    steps: [[1, TB, rt(30)]],
    value: (s) => s.dawnActions
  },
  // ---- 奇奇怪怪的战斗秘闻（一次达成） ----
  {
    id: "loseStreak3",
    category: "tactics",
    name: "今天不宜出门",
    goal: () => "在名字竞技场连续遭遇 3 场败北",
    steps: [[3, TB, rt(45)]],
    value: (s) => s.loseStreakMax
  },
  {
    id: "royaleFirstOut",
    category: "tactics",
    name: "落地成盒",
    goal: () => "在乱斗模式中全场最早退场，以最末名次结束对决",
    steps: [[1, TB, rt(40)]],
    value: (s) => s.royaleLastPlaces
  },
  {
    id: "upsetLoss",
    category: "tactics",
    name: "到底谁才是高星卡啊",
    goal: () => "在 1v1 单挑中使用 SSR 或 UR 卡却输给了 N 或 R 对手",
    steps: [[1, TB, rt(40)]],
    value: (s) => s.upsetLosses
  },
  {
    id: "untouchedDuel",
    category: "tactics",
    name: "毫发无损",
    goal: () => "在 1v1 单挑中未损失哪怕 1 点生命值赢得胜利",
    steps: [[1, TO, rp(3)]],
    value: (s) => s.untouchedDuels
  },
  {
    id: "oneHpSurvivor",
    category: "tactics",
    name: "你的生命已如风中残烛",
    goal: () => "我方卡牌生命值在战斗中一度被打到恰好剩 1 点且最终获胜",
    steps: [[1, TO, rp()]],
    value: (s) => s.oneHpWins
  },
  {
    id: "allOverheatWin",
    category: "tactics",
    name: "冒烟也要赢",
    goal: () => "在 3v3 组队战中全部 3 张出战卡均处于 0 精力过热状态仍赢下对决",
    steps: [[1, TO, rp(3)]],
    value: (s) => s.allOverheatWins
  },
  {
    id: "selfCloningTeam",
    category: "tactics",
    name: "影分身之术",
    goal: () => "让同一位角色的 3 种不同形态同时组队出战并赢下对决",
    steps: [[1, TP, rp()]],
    value: (s) => s.selfCloningWins
  },
  {
    id: "allExTeamWin",
    category: "tactics",
    name: "厄咒三重奏",
    goal: () => "在组队战中全队 3 张均携带「厄咒」职阶卡牌出战并获胜",
    steps: [[1, TX, rp(3)]],
    value: (s) => s.allExTeamWins
  },
  {
    id: "maxBreakNFoilDuel",
    category: "tactics",
    name: "十里坡剑神",
    goal: () => "用 1 张 5 破满星的闪卡 N 卡在 1v1 单挑中获胜",
    steps: [[1, TO, rp()]],
    value: (s) => s.maxBreakNFoilWins
  },
  {
    id: "tableFlipWin",
    category: "tactics",
    name: "优雅地掀翻牌桌",
    goal: () => "在对决中触发「掀桌子」清空双方护盾并赢下本场对决",
    steps: [[1, TB, rd(40)]],
    value: (s) => s.tableFlipWins
  },
  {
    id: "selfBombWin",
    category: "tactics",
    name: "狠起来连自己都炸",
    goal: () => "在对决中触发「乌龙球」炸伤自己后依然赢下对决",
    steps: [[1, TP, rp()]],
    value: (s) => s.selfBombWins
  },
  {
    id: "coinTailWin",
    category: "tactics",
    name: "硬币已经尽力演你了",
    goal: () => "开局「抛硬币」抛出反面降低攻击后依然赢下对决",
    steps: [[1, TB, rd(35)]],
    value: (s) => s.coinTailWins
  },
  {
    id: "sleepWin",
    category: "tactics",
    name: "打个盹先",
    goal: () => "战斗中我方触发「酣睡」跳过回合却依然赢下对决",
    steps: [[1, TB, rd(35)]],
    value: (s) => s.sleepWins
  },
  {
    id: "feignCounterWin",
    category: "tactics",
    name: "垂死病中惊坐起",
    goal: () => "触发「装死」苏醒反击并赢下该场对决",
    steps: [[1, TP, rd(50)]],
    value: (s) => s.feignCounterWins
  },
  {
    id: "swapAtkWin",
    category: "tactics",
    name: "众生平等",
    goal: () => "触发「五五开」与对手互换攻击力并赢得对决",
    steps: [[1, TP, rp()]],
    value: (s) => s.swapAtkWins
  },
  {
    id: "posthumousHit",
    category: "tactics",
    name: "人走了，伤害还在",
    goal: () => "我方卡牌退场后，留下的亡语、火种或延时雷依然命中对手",
    steps: [[1, TP, rd(45)]],
    value: (s) => s.posthumousHits
  },
  {
    id: "burnFinish",
    category: "tactics",
    name: "星火燎原",
    goal: () => "通过火种灼烧效果直接将对手烧到退场",
    steps: [[1, TB, rd(40)]],
    value: (s) => s.burnFinishes
  },
  {
    id: "mineFinish",
    category: "tactics",
    name: "真男人不回头看爆炸",
    goal: () => "通过「连环计」的延时雷直接引爆终结对手",
    steps: [[1, TP, rp()]],
    value: (s) => s.mineFinishes
  },
  {
    id: "parryFinish",
    category: "tactics",
    name: "反手一巴掌",
    goal: () => "通过技能反击或完美弹反直接终结对手",
    steps: [[1, TP, rd(45)]],
    value: (s) => s.parryFinishes
  },
  {
    id: "shieldTank3",
    category: "tactics",
    name: "根本不痛",
    goal: () => "单场对决中我方护盾完全抵挡对手攻击（0 伤害）至少 3 次",
    steps: [[1, TB, rt(35)]],
    value: (s) => s.shieldTankBattles
  },
  {
    id: "marathonBattle",
    category: "tactics",
    name: "世纪拉锯战",
    goal: () => "单场对决累计产生至少 45 条战斗事件",
    steps: [[1, TB, rd(40)]],
    value: (s) => s.marathonBattles
  },
  {
    id: "rpsWin",
    category: "tactics",
    name: "剪刀石头布",
    goal: () => "在对决中发动「猜拳」猜赢并晕眩对手",
    steps: [[1, TB, rt(35)]],
    value: (s) => s.rpsWins
  },
  {
    id: "stealWin",
    category: "tactics",
    name: "拿来吧你",
    goal: () => "发动「借东风」或「顺手牵羊」窃取对手护盾、增益或攻击力",
    steps: [[1, TB, rd(35)]],
    value: (s) => s.stealsTriggered
  },
  {
    id: "immuneBlock",
    category: "tactics",
    name: "无效宣言",
    goal: () => "触发免疫效果抵消对手的互换、晕眩、沉默、偷攻或反弹",
    steps: [[1, TP, rd(45)]],
    value: (s) => s.immuneBlocks
  },
  {
    id: "aceAnchor",
    category: "tactics",
    name: "压轴王牌",
    goal: () => "在「王牌压阵」羁绊下，两位低星队友退场后由存活王牌获胜",
    steps: [[1, TP, rp()]],
    value: (s) => s.aceAnchorWins
  },
  {
    id: "relayPass",
    category: "tactics",
    name: "拜托了，另一个我",
    goal: () => "在组队战中触发同角色异形态接棒并继承增益或护盾",
    steps: [[1, TB, rd(40)]],
    value: (s) => s.relayPasses
  },
  // ---- 总览：多阶 ----
  {
    id: "total",
    category: "meta",
    name: "愿此行，终抵群星",
    goal: (n) => `累计点亮 ${n} 阶成就奖杯`,
    steps: [[15, TW, rt(35)], [40, TB, rd(60)], [65, TP, rp()], [95, TO, rp()], [120, TX, rp(3)]],
    value: (s) => s.total
  }
];
var trackById = new Map(ACHIEVEMENT_TRACKS.map((track) => [track.id, track]));
function pendingAchievements(entries = []) {
  return entries.flatMap((item) => {
    const track = trackById.get(item?.id);
    const step = track?.steps[item.level];
    if (!step) return [];
    const [target] = step;
    return [{ ...item, name: track.name, goal: track.goal(target), target }];
  });
}
var defaultStats = () => ({
  packsOpened: 0,
  packsBought: 0,
  seriesOpened: [],
  srOrHigherPulls: 0,
  batchFiveOpens: 0,
  ticketsSpent: 0,
  dryStreak: 0,
  dryStreakMax: 0,
  hotStreak: 0,
  hotStreakMax: 0,
  ssrOrUrPulls: 0,
  foilPulls: 0,
  foilReversals: 0,
  foilHighPulls: 0,
  dustConversions: 0,
  tripleDusts: 0,
  doubleHighOpens: 0,
  batchDuplicates: 0,
  maxCardsOwned: 0,
  foilUpgrades: 0,
  cardsCrafted: 0,
  maxFavorites: 0,
  redrawsTriggered: 0,
  battlesPlayed: 0,
  battlesWon: 0,
  winStreakMax: 0,
  loseStreak: 0,
  loseStreakMax: 0,
  totalKills: 0,
  relayWins: 0,
  relayStreakMax: 0,
  royaleWins: 0,
  royaleLastPlaces: 0,
  upsetLosses: 0,
  modesWon: [],
  ticketsEarned: 0,
  trendsCompleted: 0,
  trendRefreshes: 0,
  criticals: 0,
  dodges: 0,
  assists: 0,
  closeWins: 0,
  giantSlayerWins: 0,
  soloSweeps: 0,
  allFoilTeamWins: 0,
  allNTeamWins: 0,
  overheatWins: 0,
  burstsTriggered: 0,
  threeBondWins: 0,
  luckyTriggers: 0,
  comedyFails: 0,
  exWins: 0,
  maxHitDamage: 0,
  shieldBreaks: 0,
  miracleSaves: 0,
  speedBlitzes: 0,
  nightActions: 0,
  dawnActions: 0,
  untouchedDuels: 0,
  oneHpWins: 0,
  allOverheatWins: 0,
  selfCloningWins: 0,
  allExTeamWins: 0,
  maxBreakNFoilWins: 0,
  tableFlipWins: 0,
  selfBombWins: 0,
  coinTailWins: 0,
  sleepWins: 0,
  feignCounterWins: 0,
  swapAtkWins: 0,
  posthumousHits: 0,
  burnFinishes: 0,
  mineFinishes: 0,
  parryFinishes: 0,
  shieldTankBattles: 0,
  marathonBattles: 0,
  rpsWins: 0,
  stealsTriggered: 0,
  immuneBlocks: 0,
  aceAnchorWins: 0,
  relayPasses: 0
});
function collectMetrics(state, catalog) {
  const stats = state.achievements?.stats || defaultStats();
  const rarityCounts = { N: 0, R: 0, SR: 0, SSR: 0, UR: 0 };
  const classesOwned = /* @__PURE__ */ new Set();
  const lineagesOwned = /* @__PURE__ */ new Set();
  const charCounts = /* @__PURE__ */ new Map();
  const charSeries = /* @__PURE__ */ new Map();
  const charSeriesRarities = /* @__PURE__ */ new Map();
  let cardsOwned = 0;
  let foilsOwned = 0;
  let maxBreakCards = 0;
  let ultimateCards = 0;
  let totalCardWins = 0;
  let totalCardKills = 0;
  for (const [id, owned] of Object.entries(state.cards || {})) {
    if (!owned || isLegacyCard(id)) continue;
    const card = catalog.get(id);
    if (!card) continue;
    cardsOwned++;
    rarityCounts[card.rarity] = (rarityCounts[card.rarity] || 0) + 1;
    if (card.classId) classesOwned.add(card.classId);
    if (card.lineage) lineagesOwned.add(card.lineage);
    if (card.characterId != null) {
      charCounts.set(card.characterId, (charCounts.get(card.characterId) || 0) + 1);
      let set = charSeries.get(card.characterId);
      if (!set) {
        set = /* @__PURE__ */ new Set();
        charSeries.set(card.characterId, set);
      }
      if (card.seriesId) set.add(card.seriesId);
      if (card.seriesId && card.rarity) {
        const key = `${card.seriesId}:${card.characterId}`;
        let rSet = charSeriesRarities.get(key);
        if (!rSet) {
          rSet = /* @__PURE__ */ new Set();
          charSeriesRarities.set(key, rSet);
        }
        rSet.add(card.rarity);
      }
    }
    if (owned.isFoil === true) foilsOwned++;
    if ((owned.breaks ?? 0) >= MAX_BREAKS) maxBreakCards++;
    if ((owned.breaks ?? 0) >= MAX_BREAKS && owned.isFoil === true) {
      ultimateCards++;
    }
    totalCardWins += owned.wins || 0;
    totalCardKills += owned.kills || 0;
  }
  let charAllSeriesCount = 0;
  for (const set of charSeries.values()) if (set.size >= 4) charAllSeriesCount++;
  const oneCharSeriesAll = [...charSeriesRarities.values()].some((set) => set.size >= 5) ? 1 : 0;
  const favCards = (state.favorites || []).filter((id) => !isLegacyCard(id)).map((id) => catalog.get(id)).filter((card) => card && card.characterId != null);
  const singleOshiFav = favCards.length === 5 && new Set(favCards.map((c) => c.characterId)).size === 1 ? 1 : 0;
  const brokeZero = (state.wallet?.tickets ?? 0) === 0 && (state.wallet?.dust ?? 0) === 0 && (stats.ticketsSpent || 0) >= 80 && (stats.cardsCrafted || 0) + (stats.foilUpgrades || 0) > 0 ? 1 : 0;
  return {
    ...stats,
    seriesOpenedCount: Array.isArray(stats.seriesOpened) ? stats.seriesOpened.length : 0,
    modesWonCount: Array.isArray(stats.modesWon) ? new Set(stats.modesWon.filter(isBattleMode)).size : 0,
    cardsOwned: Math.max(stats.maxCardsOwned || 0, cardsOwned),
    rarityN: rarityCounts.N,
    rarityR: rarityCounts.R,
    raritySR: rarityCounts.SR,
    raritySSR: rarityCounts.SSR,
    rarityUR: rarityCounts.UR,
    raritiesOwnedCount: Object.values(rarityCounts).filter(Boolean).length,
    classesOwnedCount: classesOwned.size,
    lineagesOwnedCount: lineagesOwned.size,
    foilsOwned,
    maxBreakCards,
    ultimateCards,
    charAllSeriesCount,
    oneCharSeriesAll,
    singleOshiFav,
    brokeZero,
    maxFavorites: Math.max(stats.maxFavorites || 0, (state.favorites || []).length),
    sameCharMax: charCounts.size ? Math.max(...charCounts.values()) : 0,
    battlesPlayed: Math.max(stats.battlesPlayed || 0, state.matches || 0),
    battlesWon: Math.max(stats.battlesWon || 0, state.wallet?.streak || 0),
    winStreakMax: Math.max(stats.winStreakMax || 0, state.wallet?.streak || 0),
    totalKills: Math.max(stats.totalKills || 0, totalCardKills),
    relayWins: Math.max(stats.relayWins || 0, state.relayStreak || 0),
    relayStreakMax: Math.max(stats.relayStreakMax || 0, state.relayStreak || 0),
    totalCardWins,
    total: 0
  };
}
function ensureAchievements(state, catalog) {
  if (state.achievements?.stats && state.achievements?.seen && Array.isArray(state.achievements?.pending)) {
    state.achievements.stats = { ...defaultStats(), ...state.achievements.stats };
    delete state.achievements.stats.coatingsDone;
    if (!Array.isArray(state.achievements.stats.seriesOpened)) state.achievements.stats.seriesOpened = [];
    if (!Array.isArray(state.achievements.stats.modesWon)) state.achievements.stats.modesWon = [];
    state.achievements.stats.relayStreakMax = Math.max(
      state.achievements.stats.relayStreakMax || 0,
      state.relayStreak || 0
    );
    state.achievements.pending = pendingAchievements(state.achievements.pending);
    if (!state.achievements.claimed || typeof state.achievements.claimed !== "object") {
      state.achievements.claimed = {};
    }
    return false;
  }
  const stats = defaultStats();
  const cards = Object.entries(state.cards || {}).filter(([id]) => !isLegacyCard(id) && catalog.has(id));
  const series = /* @__PURE__ */ new Set();
  let packsEst = 0;
  let totalCardWins = 0;
  let totalCardKills = 0;
  for (const [id, owned] of cards) {
    const card = catalog.get(id);
    if (card?.seriesId) series.add(card.seriesId);
    packsEst += 1 + (owned?.breaks || 0);
    totalCardWins += owned?.wins || 0;
    totalCardKills += owned?.kills || 0;
  }
  stats.packsOpened = packsEst;
  stats.seriesOpened = [...series];
  stats.maxCardsOwned = cards.length;
  stats.maxFavorites = (state.favorites || []).length;
  stats.battlesPlayed = state.matches || 0;
  stats.battlesWon = Math.max(state.wallet?.streak || 0, Math.min(state.matches || 0, totalCardWins));
  stats.winStreakMax = state.wallet?.streak || 0;
  stats.totalKills = totalCardKills;
  stats.relayWins = state.relayStreak || 0;
  stats.relayStreakMax = state.relayStreak || 0;
  state.achievements = { seen: {}, claimed: {}, pending: [], stats };
  evaluateAchievements(state, catalog, { quiet: true });
  return true;
}
function sumStepRewards(steps) {
  const sum = { tickets: 0, dust: 0, packs: [] };
  for (const [, , reward] of steps) {
    if (!reward) continue;
    sum.tickets += reward.tickets || 0;
    sum.dust += reward.dust || 0;
    if (reward.packs) sum.packs.push(...reward.packs);
  }
  return sum;
}
function computeStates(state, catalog) {
  const metrics = collectMetrics(state, catalog);
  const seenMap = state.achievements?.seen || {};
  const claimedMap = state.achievements?.claimed || {};
  const buildState = (track, order) => {
    const value = Math.max(0, Number(track.value(metrics)) || 0);
    let reached = track.steps.filter(([target2]) => value >= target2).length;
    reached = Math.max(reached, Math.min(track.steps.length, seenMap[track.id] ?? 0));
    const claimed = Math.min(reached, Math.max(0, Number(claimedMap[track.id]) || 0));
    const done = reached >= track.steps.length;
    const level = Math.min(reached, track.steps.length - 1);
    const target = track.steps[level][0];
    const currentGrade = reached > 0 ? track.steps[reached - 1][1] : -1;
    const targetGrade = track.steps[level][1];
    const ratio = done ? 1 : Math.min(1, value / target);
    const claimableCount = Math.max(0, reached - claimed);
    const claimableReward = claimableCount > 0 ? sumStepRewards(track.steps.slice(claimed, reached)) : null;
    const nextReward = track.steps[level][2] || null;
    return {
      track,
      order,
      value,
      reached,
      claimed,
      claimableCount,
      claimable: claimableCount > 0,
      claimableReward,
      nextReward,
      done,
      level,
      target,
      currentGrade,
      targetGrade,
      ratio
    };
  };
  const rest = ACHIEVEMENT_TRACKS.filter((track) => track.id !== "total").map((track, i) => buildState(track, i));
  metrics.total = rest.reduce((sum, item) => sum + item.reached, 0);
  const totalTrack = ACHIEVEMENT_TRACKS.find((track) => track.id === "total");
  return [...rest, buildState(totalTrack, rest.length)];
}
function evaluateAchievements(state, catalog, { quiet = false } = {}) {
  ensureAchievements(state, catalog);
  const { seen, pending, stats } = state.achievements;
  const metrics = collectMetrics(state, catalog);
  stats.maxCardsOwned = Math.max(stats.maxCardsOwned || 0, metrics.cardsOwned);
  stats.maxFavorites = Math.max(stats.maxFavorites || 0, (state.favorites || []).length);
  const states = computeStates(state, catalog);
  const unlockedNow = [];
  for (const item of states) {
    const prev = seen[item.track.id] ?? 0;
    if (item.reached > prev) {
      seen[item.track.id] = item.reached;
      if (!quiet) {
        const level = item.reached - 1;
        const [target, grade, reward] = item.track.steps[level];
        const entry = {
          key: `${item.track.id}:${level}`,
          id: item.track.id,
          category: item.track.category,
          name: item.track.name,
          goal: item.track.goal(target),
          level,
          totalLevels: item.track.steps.length,
          grade,
          target,
          reward: reward || null
        };
        unlockedNow.push(entry);
        if (!pending.some((existing) => existing.key === entry.key)) pending.push(entry);
      }
    }
  }
  if (pending.length > 60) pending.splice(0, pending.length - 60);
  return unlockedNow;
}
function recordTimeOfDay(stats, now = /* @__PURE__ */ new Date()) {
  const hour = now.getHours();
  if (hour < 5) stats.nightActions = (stats.nightActions || 0) + 1;
  else if (hour < 8) stats.dawnActions = (stats.dawnActions || 0) + 1;
}
function recordPackPurchase(state, catalog, price = 0) {
  ensureAchievements(state, catalog);
  const stats = state.achievements.stats;
  stats.packsBought = (stats.packsBought || 0) + 1;
  stats.ticketsSpent = (stats.ticketsSpent || 0) + (price || 0);
  return evaluateAchievements(state, catalog);
}
function recordPacksOpened(state, catalog, packs, rows2, now = /* @__PURE__ */ new Date()) {
  ensureAchievements(state, catalog);
  const stats = state.achievements.stats;
  stats.packsOpened = (stats.packsOpened || 0) + packs.length;
  if (packs.length >= 5) stats.batchFiveOpens = (stats.batchFiveOpens || 0) + 1;
  recordTimeOfDay(stats, now);
  const seriesSet = new Set(stats.seriesOpened || []);
  for (let i = 0; i < packs.length; i++) {
    const pack = packs[i];
    const row = rows2[i];
    const card = catalog.get(row?.id || pack?.cardIds?.[0]);
    if (pack?.seriesId) seriesSet.add(pack.seriesId);
    const isHigh = card?.rarity === "SSR" || card?.rarity === "UR";
    if (isHigh || card?.rarity === "SR") stats.srOrHigherPulls = (stats.srOrHigherPulls || 0) + 1;
    if (isHigh) stats.ssrOrUrPulls = (stats.ssrOrUrPulls || 0) + 1;
    if (row?.drawnIsFoil) {
      stats.foilPulls = (stats.foilPulls || 0) + 1;
      if (isHigh) stats.foilHighPulls = (stats.foilHighPulls || 0) + 1;
    }
    if (row?.foilRevealMode === "reversal") stats.foilReversals = (stats.foilReversals || 0) + 1;
    if (row?.gain === "dust") {
      stats.dustConversions = (stats.dustConversions || 0) + 1;
      if ((row?.dustMultiplier ?? 0) >= 3) stats.tripleDusts = (stats.tripleDusts || 0) + 1;
    }
    if (card?.rarity && card.rarity !== "N") {
      stats.hotStreak = (stats.hotStreak || 0) + 1;
      stats.hotStreakMax = Math.max(stats.hotStreakMax || 0, stats.hotStreak);
    } else if (card) {
      stats.hotStreak = 0;
    }
    if (pack?.kind !== "premium" && card) {
      if (card.rarity === "N") {
        stats.dryStreak = (stats.dryStreak || 0) + 1;
        stats.dryStreakMax = Math.max(stats.dryStreakMax || 0, stats.dryStreak);
      } else {
        stats.dryStreak = 0;
      }
    }
  }
  if (rows2.length >= 2) {
    const openedIds = rows2.map((row) => row?.id).filter(Boolean);
    if (openedIds.length >= 2 && new Set(openedIds).size < openedIds.length) {
      stats.batchDuplicates = (stats.batchDuplicates || 0) + 1;
    }
    const batchHighs = rows2.filter((row) => {
      const rarity2 = catalog.get(row?.id)?.rarity;
      return rarity2 === "SSR" || rarity2 === "UR";
    }).length;
    if (batchHighs >= 2) stats.doubleHighOpens = (stats.doubleHighOpens || 0) + 1;
  }
  stats.seriesOpened = [...seriesSet];
  return evaluateAchievements(state, catalog);
}
function recordCardCraft(state, catalog) {
  ensureAchievements(state, catalog);
  state.achievements.stats.cardsCrafted = (state.achievements.stats.cardsCrafted || 0) + 1;
  return evaluateAchievements(state, catalog);
}
function recordFoilUpgrade(state, catalog) {
  ensureAchievements(state, catalog);
  state.achievements.stats.foilUpgrades = (state.achievements.stats.foilUpgrades || 0) + 1;
  return evaluateAchievements(state, catalog);
}
function recordFavoritesChange(state, catalog) {
  ensureAchievements(state, catalog);
  return evaluateAchievements(state, catalog);
}
function recordArtRedraw(state, catalog, cost = 0) {
  ensureAchievements(state, catalog);
  const stats = state.achievements.stats;
  stats.redrawsTriggered = (stats.redrawsTriggered || 0) + 1;
  stats.ticketsSpent = (stats.ticketsSpent || 0) + (cost || 0);
  return evaluateAchievements(state, catalog);
}
function recordTrendRefresh(state, catalog) {
  ensureAchievements(state, catalog);
  state.achievements.stats.trendRefreshes = (state.achievements.stats.trendRefreshes || 0) + 1;
  return evaluateAchievements(state, catalog);
}
function recordBattleSettled(state, catalog, battle, now = /* @__PURE__ */ new Date()) {
  ensureAchievements(state, catalog);
  if (!battle?.result) return [];
  const stats = state.achievements.stats;
  const { result } = battle;
  const events = battle.events || [];
  const playerCards = (battle.fighters || []).filter((c) => c.side === "player");
  const enemyCards = (battle.fighters || []).filter((c) => c.side === "enemy");
  const playerKeys = new Set(playerCards.map((c) => c.key));
  const relay = isTeamMode(battle.mode);
  const { bonds } = teamBonds(relay ? playerCards : []);
  const earnedTickets = battle.reward?.tickets ?? battle.prizes?.tickets ?? 0;
  stats.battlesPlayed = Math.max((stats.battlesPlayed || 0) + 1, state.matches || 0);
  stats.totalKills = (stats.totalKills || 0) + (result.kills || 0);
  stats.ticketsEarned = (stats.ticketsEarned || 0) + (earnedTickets || 0);
  recordTimeOfDay(stats, now);
  if (result.won) {
    stats.loseStreak = 0;
    stats.battlesWon = (stats.battlesWon || 0) + 1;
    stats.winStreakMax = Math.max(stats.winStreakMax || 0, state.wallet?.streak || 0);
    stats.relayStreakMax = Math.max(stats.relayStreakMax || 0, state.relayStreak || 0);
    const modesWon = new Set(stats.modesWon || []);
    if (battle.mode) modesWon.add(battle.mode);
    stats.modesWon = [...modesWon];
    if (battle.mode === "relay") stats.relayWins = (stats.relayWins || 0) + 1;
    if (battle.mode === "royale") stats.royaleWins = (stats.royaleWins || 0) + 1;
    if (result.close) stats.closeWins = (stats.closeWins || 0) + 1;
    if (battle.mode === "duel" && playerCards[0]?.rarity === "N" && ["SR", "SSR", "UR"].includes(enemyCards[0]?.rarity)) {
      stats.giantSlayerWins = (stats.giantSlayerWins || 0) + 1;
    }
    if (battle.mode === "duel" && events.length <= 6) {
      stats.speedBlitzes = (stats.speedBlitzes || 0) + 1;
    }
    if (battle.mode === "duel" && !events.some((ev) => playerKeys.has(ev.target) && ev.damage > 0)) {
      stats.untouchedDuels = (stats.untouchedDuels || 0) + 1;
    }
    if (battle.mode === "duel" && playerCards[0]?.rarity === "N" && (playerCards[0]?.breaks ?? 0) >= MAX_BREAKS && playerCards[0]?.isFoil === true) {
      stats.maxBreakNFoilWins = (stats.maxBreakNFoilWins || 0) + 1;
    }
    if (events.some((ev) => playerKeys.has(ev.target) && ev.hp === 1)) {
      stats.oneHpWins = (stats.oneHpWins || 0) + 1;
    }
    if (relay && !events.some((ev) => ev.dead && playerKeys.has(ev.target))) {
      stats.soloSweeps = (stats.soloSweeps || 0) + 1;
    }
    if (playerCards.length > 0 && playerCards.every((c) => c.isFoil === true)) {
      stats.allFoilTeamWins = (stats.allFoilTeamWins || 0) + 1;
    }
    if (relay && playerCards.length === 3 && playerCards.every((c) => c.rarity === "N")) {
      stats.allNTeamWins = (stats.allNTeamWins || 0) + 1;
    }
    if (relay && playerCards.length === 3 && playerCards.every((c) => c.stamina === 0)) {
      stats.allOverheatWins = (stats.allOverheatWins || 0) + 1;
    }
    if (relay && playerCards.length === 3 && playerCards.every((c) => c.characterId != null) && new Set(playerCards.map((c) => c.characterId)).size === 1) {
      stats.selfCloningWins = (stats.selfCloningWins || 0) + 1;
    }
    if (relay && playerCards.length === 3 && playerCards.every((c) => c.classId === "ex")) {
      stats.allExTeamWins = (stats.allExTeamWins || 0) + 1;
    }
    if (playerCards.some((c) => c.stamina === 0)) stats.overheatWins = (stats.overheatWins || 0) + 1;
    if (playerCards.some((c) => c.classId === "ex")) stats.exWins = (stats.exWins || 0) + 1;
    if (relay && bonds.length >= 3) stats.threeBondWins = (stats.threeBondWins || 0) + 1;
    if (relay && bonds.some((b) => b.id === "ace") && events.filter((ev) => ev.dead && playerKeys.has(ev.target)).length >= 2) {
      stats.aceAnchorWins = (stats.aceAnchorWins || 0) + 1;
    }
    if (events.some((ev) => playerKeys.has(ev.actor) && ev.text?.includes("[绝境] 掀桌子"))) {
      stats.tableFlipWins = (stats.tableFlipWins || 0) + 1;
    }
    if (events.some((ev) => playerKeys.has(ev.actor) && ev.text?.includes("炸到了自己"))) {
      stats.selfBombWins = (stats.selfBombWins || 0) + 1;
    }
    if (events.some((ev) => playerKeys.has(ev.actor) && ev.text?.includes("反面，攻击降低"))) {
      stats.coinTailWins = (stats.coinTailWins || 0) + 1;
    }
    if (events.some((ev) => playerKeys.has(ev.actor) && ev.type === "skip" && ev.text?.includes("[酣睡]"))) {
      stats.sleepWins = (stats.sleepWins || 0) + 1;
    }
    if (events.some((ev) => playerKeys.has(ev.actor) && ev.text?.includes("[装死] 苏醒反击"))) {
      stats.feignCounterWins = (stats.feignCounterWins || 0) + 1;
    }
    if (events.some((ev, idx) => playerKeys.has(ev.actor) && ev.skillId === "n_02" && ev.type === "skill" && !events[idx - 1]?.text?.includes("抵消了这次效果"))) {
      stats.swapAtkWins = (stats.swapAtkWins || 0) + 1;
    }
    if (meetsTrendLineup(battle.trend, battle.mode, playerCards, bonds.length)) {
      stats.trendsCompleted = (stats.trendsCompleted || 0) + 1;
    }
  } else {
    stats.loseStreak = (stats.loseStreak || 0) + 1;
    stats.loseStreakMax = Math.max(stats.loseStreakMax || 0, stats.loseStreak);
    if (battle.mode === "royale" && result.rank >= (battle.fighters?.length || 5)) {
      stats.royaleLastPlaces = (stats.royaleLastPlaces || 0) + 1;
    }
    if (battle.mode === "duel" && ["SSR", "UR"].includes(playerCards[0]?.rarity) && ["N", "R"].includes(enemyCards[0]?.rarity)) {
      stats.upsetLosses = (stats.upsetLosses || 0) + 1;
    }
  }
  let shieldBlocks = 0;
  for (const ev of events) {
    if (playerKeys.has(ev.actor)) {
      if (Number.isFinite(ev.damage) && ev.damage > (stats.maxHitDamage || 0)) stats.maxHitDamage = ev.damage;
      if (ev.critical === true) stats.criticals = (stats.criticals || 0) + 1;
      if (ev.type === "assist") stats.assists = (stats.assists || 0) + 1;
      if (ev.type === "burst") stats.burstsTriggered = (stats.burstsTriggered || 0) + 1;
      if (ev.type === "relay") stats.relayPasses = (stats.relayPasses || 0) + 1;
      if (ev.lucky) stats.luckyTriggers = (stats.luckyTriggers || 0) + 1;
      if (ev.shieldBroken) stats.shieldBreaks = (stats.shieldBreaks || 0) + 1;
      if (ev.text?.includes("[绝境] 血线触发")) stats.miracleSaves = (stats.miracleSaves || 0) + 1;
      if (ev.text?.includes("猜拳获胜")) stats.rpsWins = (stats.rpsWins || 0) + 1;
      if (ev.text?.includes("抵消了这次效果")) stats.immuneBlocks = (stats.immuneBlocks || 0) + 1;
      if (ev.type !== "dodge" && ["n_10", "r_07"].includes(ev.skillId)) {
        stats.stealsTriggered = (stats.stealsTriggered || 0) + 1;
      }
      if (!playerKeys.has(ev.target) && ev.actorHp === 0 && ev.damage > 0) {
        stats.posthumousHits = (stats.posthumousHits || 0) + 1;
      }
      if (ev.type === "burn" && ev.dead) stats.burnFinishes = (stats.burnFinishes || 0) + 1;
      if (ev.type === "skill" && ev.dead && !playerKeys.has(ev.target) && ev.text?.includes("延时雷引爆") && playerCards.some((card) => card.key === ev.actor && card.skillId === "r_10")) {
        stats.mineFinishes = (stats.mineFinishes || 0) + 1;
      }
      if (!playerKeys.has(ev.target) && ev.dead && ev.text?.includes("反击")) {
        stats.parryFinishes = (stats.parryFinishes || 0) + 1;
      }
      if (ev.cue === "backfire" && ev.skillId === "sr_12" || ev.text?.includes("[打偏!]") || ev.text?.includes("炸到了自己") || ev.text?.includes("反面，攻击降低") || ev.text?.includes("转晕了") || ev.type !== "skip" && ev.text?.includes("[酣睡]")) {
        stats.comedyFails = (stats.comedyFails || 0) + 1;
      }
    }
    if (playerKeys.has(ev.target)) {
      if (ev.type === "dodge" && !ev.text?.includes("[打偏!]")) stats.dodges = (stats.dodges || 0) + 1;
      if (ev.text?.includes("[锁血]")) stats.miracleSaves = (stats.miracleSaves || 0) + 1;
      if (ev.blocked === true && ev.damage === 0) shieldBlocks++;
    }
  }
  if (shieldBlocks >= 3) stats.shieldTankBattles = (stats.shieldTankBattles || 0) + 1;
  if (events.length >= 45) stats.marathonBattles = (stats.marathonBattles || 0) + 1;
  return evaluateAchievements(state, catalog);
}
function claimAchievements(state, catalog, { trackId = null, all = false } = {}, dealPack, random2 = Math.random) {
  ensureAchievements(state, catalog);
  const states = computeStates(state, catalog);
  const targets = all ? states.filter((item) => item.claimable) : states.filter((item) => item.track.id === trackId && item.claimable);
  if (!targets.length) throw fault("当前没有可领取的成就奖励", 409);
  const total = { tickets: 0, dust: 0, packs: [] };
  for (const item of targets) {
    const reward = item.claimableReward;
    if (!reward) continue;
    total.tickets += reward.tickets || 0;
    total.dust += reward.dust || 0;
    if (reward.packs?.length) total.packs.push(...reward.packs);
  }
  const dealtPacks = [];
  if (total.packs.length) {
    const hasDrawable = [...catalog.values()].some(isDrawable);
    if (!hasDrawable) throw fault("请先招募角色后再领取卡包奖励", 409);
    for (const kind of total.packs) {
      const seriesId = rewardSeriesId(state);
      dealtPacks.push(dealPack(state, seriesId, kind));
    }
  }
  state.wallet.tickets += total.tickets;
  state.wallet.dust += total.dust;
  if (dealtPacks.length) state.packs.push(...dealtPacks);
  let claimedRungs = 0;
  const entries = [];
  for (const item of targets) {
    claimedRungs += item.claimableCount;
    for (let level = item.claimed; level < item.reached; level++) {
      const [target, grade] = item.track.steps[level];
      entries.push({
        id: `${item.track.id}:${level}`,
        name: item.track.name,
        goal: item.track.goal(target),
        grade,
        level: level + 1,
        totalSteps: item.track.steps.length
      });
    }
    state.achievements.claimed[item.track.id] = item.reached;
  }
  return { tickets: total.tickets, dust: total.dust, packs: dealtPacks, count: claimedRungs, entries };
}
function ackAchievements(state, keys) {
  if (!state.achievements?.pending?.length) return;
  if (!Array.isArray(keys) || !keys.length) {
    state.achievements.pending = [];
    return;
  }
  const acked = new Set(keys);
  state.achievements.pending = state.achievements.pending.filter((item) => !acked.has(item.key));
}
function publicAchievements(state, catalog) {
  const states = computeStates(state, catalog);
  const unlockedCount = states.reduce((sum, item) => sum + item.reached, 0);
  const totalCount = states.reduce((sum, item) => sum + item.track.steps.length, 0);
  const masteredCount = states.filter((item) => item.done).length;
  const claimableTracks = states.filter((item) => item.claimable);
  const claimableTotal = sumStepRewards(
    claimableTracks.flatMap((item) => item.track.steps.slice(item.claimed, item.reached))
  );
  const sorted = [...states].sort(
    (a, b) => Number(b.claimable) - Number(a.claimable) || Number(a.done) - Number(b.done) || b.ratio - a.ratio || b.reached - a.reached || a.order - b.order
  );
  return {
    unlockedCount,
    totalCount,
    masteredCount,
    trackCount: states.length,
    claimableTrackCount: claimableTracks.length,
    claimableCount: claimableTracks.reduce((sum, item) => sum + item.claimableCount, 0),
    claimableSummary: claimableTotal,
    pending: pendingAchievements(state.achievements?.pending || []),
    tracks: sorted.map((item) => ({
      id: item.track.id,
      category: item.track.category,
      name: item.track.name,
      goal: item.track.goal(item.target),
      value: Math.min(item.value, item.target),
      rawValue: item.value,
      target: item.target,
      reached: item.reached,
      claimed: item.claimed,
      claimableCount: item.claimableCount,
      claimable: item.claimable,
      claimableReward: item.claimableReward,
      nextReward: item.nextReward,
      totalSteps: item.track.steps.length,
      currentGrade: item.currentGrade,
      targetGrade: item.targetGrade,
      done: item.done,
      ratio: item.ratio
    }))
  };
}

// index.mjs
var SESSION_ID = "holo-card-arena-collection";
var TITLE = "嘶啦！闪卡对决";
var legacyCurseTag = "[咒缚]";
var MAX_OPEN_PACKS = 5;
var ALL_CATALOG_SERIES = "all";
var packView = ({ id, seriesId, kind }) => ({ id, seriesId, kind });
var receiptPacks = (receipt) => receipt.packIds ?? [receipt.packId];
var isLegacyStudioReceipt = (receipt) => /^\["(?:series-draft|series-cover-generate|card-studio-generate)",/.test(receipt.signature);
function register2(ctx) {
  let resumed = false;
  let cachedCatalog, rosterVersion, activeCount;
  function buildCatalog2(state) {
    if (!cachedCatalog || rosterVersion !== state.rosterVersion) {
      cachedCatalog = buildCatalog(state);
      rosterVersion = state.rosterVersion;
      activeCount = 0;
      for (const card of cachedCatalog.values()) if (isDrawable(card)) activeCount++;
    }
    return cachedCatalog;
  }
  const read = () => ctx.db.load(SESSION_ID)?.state || null;
  function update(change) {
    const saved = ctx.db.load(SESSION_ID);
    const state = saved?.state || initialState();
    change(state);
    ctx.db.write(SESSION_ID, TITLE, state, saved?.revision ?? 0);
    return state;
  }
  function versionPrintAssets(card, assets = /* @__PURE__ */ new Map()) {
    if (!ctx.holoCards?.printAssetUrl) return card;
    for (const field of ["artUrl", "cutoutUrl", "sceneSubjectUrl", "fallbackPortrait", "seriesArt"]) {
      const url = card[field];
      if (!url?.startsWith("/")) continue;
      if (!assets.has(url)) assets.set(url, ctx.holoCards.printAssetUrl(url));
      card[field] = assets.get(url);
    }
    return card;
  }
  function withThumbnail(card, assets) {
    versionPrintAssets(card, assets);
    if (ctx.holoCards?.cardThumbnail) {
      card.thumbnailUrl = "/api/games/holo-card-arena/ext/card-thumbnail/" + encodeURIComponent(card.id) + "/" + thumbnailSignature(card) + ".webp";
    }
    return card;
  }
  function catalogPrint(state, catalog, id, assets) {
    if (!catalog.has(id)) return null;
    const card = view(state, catalog, id);
    if (!card.owned) {
      const finished = forge.finishedPrint(id);
      const job = forge.lookup(id);
      if (finished) Object.assign(card, finished);
      if (job?.redrawPending || job?.redrawFailed) Object.assign(card, job);
      card.printVisible = !needsGeneratedArt(card.rarity) || Boolean(finished);
      if (!card.printVisible) return card;
    }
    return withThumbnail(card, assets);
  }
  const catalogRevisions = /* @__PURE__ */ new Map();
  const catalogRevision = (seriesId) => catalogRevisions.get(seriesId) || "";
  const forge = createForge(ctx, { read, update, versionPrintAssets(card) {
    const state = read();
    const thumbnail = state && catalogPrint(state, buildCatalog2(state), card.cardId ?? card.id);
    return { ...versionPrintAssets(card), thumbnailUrl: thumbnail?.thumbnailUrl, printVisible: thumbnail?.printVisible };
  }, onPrintReady(id) {
    const revision = randomUUID3();
    catalogRevisions.set(Number(/^s(\d+)-/.exec(id)?.[1]), revision);
    catalogRevisions.set(ALL_CATALOG_SERIES, revision);
  } });
  const dealPack = (state, seriesId, kind) => rollPack(
    state,
    buildCatalog2(state),
    seriesId,
    kind,
    Math.random,
    (id) => forge.lookup(id)?.artStatus === "ready"
  );
  function ensure(refresh = false) {
    let state = read();
    const splitInventory = state?.packs.some((pack) => pack.cardIds.length > 1);
    if (splitInventory) state = update((current) => {
      current.packs = current.packs.flatMap(splitPack);
    });
    if (!state || refresh || !resumed || !state.starterGranted) {
      const rows2 = ctx.holoCards?.roster?.() || [];
      const next = state || initialState();
      const changed = syncRoster(next, rows2);
      if (changed && next.pool.length) {
        const catalog = buildCatalog2(next);
        next.pool = next.pool.filter((id) => isDrawable(catalog.get(id)));
      }
      const grantStarter = !next.starterGranted && next.roster.some((actor) => actor.active);
      if (grantStarter) {
        next.packs.push(...seriesList(next).filter((s) => s.origin === "system").map((series) => dealPack(next, series.id, "starter")));
        next.starterGranted = true;
      }
      if (!state || grantStarter || changed) state = update((current) => Object.assign(current, next));
    }
    if (!state?.achievements) {
      state = update((current) => {
        ensureAchievements(current, buildCatalog2(current));
      });
    }
    if (!resumed) {
      resumed = true;
      const retiredBattles = ["activeBattle", "lastBattle"].filter((key) => state[key]?.mode === "cup");
      if (retiredBattles.length || Object.hasOwn(state, "cup") || state.matchmaking?.cup) {
        state = update((current) => {
          for (const key of retiredBattles) current[key] = null;
          delete current.cup;
          if (current.matchmaking) delete current.matchmaking.cup;
        });
      }
      if (state.seriesDrafts || state.cardStudio || state.receipts?.some(isLegacyStudioReceipt)) {
        state = update((current) => {
          delete current.seriesDrafts;
          delete current.cardStudio;
          current.receipts = (current.receipts || []).filter((receipt) => !isLegacyStudioReceipt(receipt));
        });
      }
      forge.resume();
      const catalog = buildCatalog2(state);
      for (const [id, version] of Object.entries(state.redraws || {})) forge.redraw(catalog.get(id), version);
    }
    return read();
  }
  function publicBattle(battle, catalog) {
    if (!battle) return null;
    const { drop, prizes, intro, outro, ...visible } = battle;
    const oldNames = /* @__PURE__ */ new Map();
    const assets = /* @__PURE__ */ new Map();
    catalog ??= buildCatalog2(read());
    const fighters = battle.fighters.map((original2) => {
      const { quote, ...card } = original2;
      card.isFoil = original2.isFoil === true;
      if (!card.skillEffect) {
        const skill2 = skillById.get(card.skillId) || skillsCatalog.find((item) => item.name === card.skillName);
        if (skill2) card.skillEffect = skill2.description;
      }
      const name2 = card.formPrefix && card.characterName ? card.formPrefix + card.characterName : card.name?.replace(/^([^·]+型)·/, "$1");
      if (name2 !== card.name) oldNames.set(card.name, name2);
      card.name = name2;
      if (isLegacyCard(card.id) && card.artUrl?.startsWith("./assets/")) card.artUrl = `./assets/series-${card.seriesId}.webp`;
      const current = catalog.get(card.id);
      Object.assign(card, forge.finishedPrint(card.id));
      versionPrintAssets(card, assets);
      const portraits2 = versionPrintAssets({
        artUrl: current?.expressionPortrait || card.expressionPortrait || "",
        fallbackPortrait: current?.characterPortrait || card.characterPortrait || card.fallbackPortrait || ""
      }, assets);
      card.cutInArt = {
        generated: card.artStatus === "ready" && card.artUrl ? {
          artUrl: card.artUrl,
          artLayout: card.artLayout,
          sceneSubjectUrl: card.sceneSubjectUrl
        } : null,
        expression: portraits2.artUrl,
        character: portraits2.fallbackPortrait
      };
      return card;
    });
    if (!oldNames.size && !battle.events.some((event) => event.text?.includes(legacyCurseTag))) {
      return { ...visible, fighters };
    }
    const legacyNames = [...oldNames.keys()].sort((a, b) => b.length - a.length).map((name2) => name2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const matcher = legacyNames.length ? new RegExp(legacyNames.join("|"), "g") : null;
    const updateText = (text2) => {
      const relabeled = text2?.replaceAll(legacyCurseTag, `[${classNames.ex}]`);
      return matcher ? relabeled?.replace(matcher, (name2) => oldNames.get(name2)) : relabeled;
    };
    const { result } = battle;
    return {
      ...visible,
      fighters,
      events: battle.events.map((event) => ({ ...event, text: updateText(event.text) })),
      result: {
        ...result,
        winner: oldNames.get(result.winner) ?? result.winner,
        loser: oldNames.get(result.loser) ?? result.loser,
        finisher: updateText(result.finisher)
      }
    };
  }
  function view(state, catalog, id, ownedOnly = false, preview = false) {
    const card = catalog.get(id);
    if (!card || ownedOnly && !state.cards[id]) throw fault("没有找到这张闪卡", 404);
    const shown = cardView(card, state.cards[id], state.cards[id] ? forge : null);
    const position = seriesList(state).findIndex((item) => item.id === card.seriesId);
    if (position >= 0) shown.seriesNumber = String(position + 1).padStart(2, "0");
    if (!preview) delete shown.previewUrl;
    return shown;
  }
  function revealRows(receipt, state, catalog, preview = false) {
    return receipt.rows.map((row) => {
      const {
        id,
        breaks,
        gain,
        dustGain,
        isFoil = false,
        foilUpgradeFromNormal = false,
        foilRevealMode = "none"
      } = row;
      const owned = state.cards[id];
      const ownedIsFoil = owned?.isFoil === true;
      const base = catalog.get(id);
      const delta = row.statStages ? row : revealDelta(
        base,
        { breaks: gain === "break" ? Math.max(0, breaks - 1) : breaks, isFoil: isFoil && gain !== "new" && !foilUpgradeFromNormal },
        { breaks, isFoil },
        gain,
        dustGain
      );
      const card = cardView(base, { ...owned, breaks, isFoil }, forge);
      if (ownedIsFoil) card.foilCost = 0;
      if (!preview) delete card.previewUrl;
      return {
        ...card,
        ...delta,
        atk: delta.statStages.finalAtk,
        hp: delta.statStages.finalHp,
        gain,
        dustGain,
        ownedIsFoil,
        drawnIsFoil: row.drawnIsFoil ?? isFoil,
        foilUpgradeFromNormal,
        foilRevealMode
      };
    });
  }
  function snapshot(changedIds = null) {
    const state = read(), catalog = buildCatalog2(state);
    const ids = changedIds === null ? [...catalog.keys()].filter((id) => state.cards[id]) : [...new Set(changedIds)].filter((id) => catalog.has(id));
    const catalogOwned = Object.keys(state.cards).filter((id) => catalog.get(id)?.editionSlot).length;
    const lastOpen = state.lastOpen?.rows.some((row) => isLegacyCard(row.id)) ? null : state.lastOpen;
    const packFoilCount = Object.fromEntries(seriesList(state).map((series) => [series.id, 0]));
    let totalFoilCount = 0;
    for (const card of catalog.values()) {
      if (state.cards[card.id]?.isFoil !== true) continue;
      totalFoilCount++;
      if (card.editionSlot) packFoilCount[card.seriesId]++;
    }
    const assets = /* @__PURE__ */ new Map();
    return {
      season: seasonView(state),
      actionToken: state.actionToken,
      wallet: { ...state.wallet },
      series: seriesList(state).map((series) => publicSeries(series, state)),
      collectingSeriesId: rewardSeriesId(state),
      pity: state.pity,
      cards: ids.map((id) => withThumbnail(view(state, catalog, id), assets)),
      cardsVersion: state.cardsVersion || 0,
      cardsDelta: changedIds !== null,
      catalogCount: seriesList(state).reduce((sum, series) => sum + series.cards.length, 0),
      catalogOwned,
      totalFoilCount,
      packFoilCount,
      maxBreaks: MAX_BREAKS,
      openBatchLimit: MAX_OPEN_PACKS,
      hasResidents: activeCount > 0,
      packs: activeCount ? state.packs.map((pack) => {
        const id = pack.cardIds[0];
        const glowRank = isLegacyCard(id) ? Number(id.at(-1)) : Math.max(0, RARITIES.indexOf(catalog.get(id)?.rarity));
        return { ...packView(pack), glowRank };
      }) : [],
      team: state.team,
      favorites: state.favorites || [],
      redrawCost: REDRAW_COST,
      tray: forge.tray(state),
      activeBattle: publicBattle(state.activeBattle, catalog),
      lastBattle: publicBattle(state.lastBattle, catalog),
      lastOpen: lastOpen ? { packId: lastOpen.packId, packIds: receiptPacks(lastOpen), cards: revealRows(lastOpen, state, catalog) } : null,
      achievements: publicAchievements(state, catalog)
    };
  }
  const get = (path, handler) => ctx.router.get(path, (req, res) => {
    ensure(path === "/state");
    res.json(handler(req));
  });
  const post = (path, handler) => ctx.router.post(path, async (req, res) => {
    const state = ensure(), body = req.body || {};
    const canPatch = body.cardsVersion === (state.cardsVersion || 0);
    res.json(await handler(body, (changed = []) => snapshot(canPatch ? changed : null)));
  });
  function validateTeam(ids, state) {
    if (!Array.isArray(ids) || ids.length < 1 || ids.length > 3 || new Set(ids).size !== ids.length || !ids.every((id) => typeof id === "string" && !isLegacyCard(id) && Object.hasOwn(state.cards, id))) throw fault("编队需选择一至三张不同的已收集闪卡");
    return [...ids];
  }
  function checkMutation(scope, body, args) {
    const token = body.requestId;
    if (typeof token !== "string" || !/^[\w-]{1,80}$/.test(token)) throw fault("缺少有效的操作编号");
    const independentPurchase = scope === "buy" && /^buy-[a-f0-9]{32}$/.test(token);
    const signature = JSON.stringify([scope, ...args]);
    const saved = read();
    const prior = independentPurchase ? saved.purchaseReceipts?.[token] : saved.receipts.find((item) => item.token === token);
    if (prior) {
      if (prior.signature !== signature) throw fault("该操作编号已用于其他操作", 409);
    } else if (!independentPurchase && token !== saved.actionToken) {
      throw fault("收藏已在其他窗口更新，请重新载入", 409);
    }
    return { token, signature, independentPurchase, prior };
  }
  function mutateOnce(scope, body, args, action) {
    const { token, signature, independentPurchase, prior } = checkMutation(scope, body, args);
    if (prior) return { value: prior.value, fresh: false };
    let value;
    update((state) => {
      if (!independentPurchase && token !== state.actionToken) throw fault("收藏已在其他窗口更新，请重新载入", 409);
      value = action(state);
      state.actionToken = randomUUID3();
      if (independentPurchase) {
        state.purchaseReceipts ??= {};
        state.purchaseReceipts[token] = { signature, value };
      } else {
        state.receipts.push({ token, signature, value });
        if (state.receipts.length > 250) state.receipts.shift();
      }
    });
    return { value, fresh: true };
  }
  const seriesStudio = registerSeriesStudio({ ctx, get, post, read, ensure, checkMutation, mutateOnce });
  const cardStudio = registerCardStudio({ ctx, get, post, read, mutateOnce, forge });
  get("/state", () => snapshot());
  ctx.router.get("/card-thumbnail/:cardId/:revision.webp", async (req, res) => {
    const state = read();
    const card = state && catalogPrint(state, buildCatalog2(state), req.params.cardId);
    const revision = req.params.revision;
    if (!card?.thumbnailUrl || revision !== thumbnailSignature(card)) throw fault("缩略卡面已更新", 404);
    const bytes = await ctx.holoCards.cardThumbnail(revision, (canvas) => renderThumbnail(card, canvas));
    res.set("Cache-Control", "private, max-age=31536000, immutable").type("webp").send(bytes);
  });
  ctx.router.get("/thumbnail-art", async (req, res) => {
    const asset = await ctx.holoCards?.thumbnailArtwork(req.query.source, req.query.display);
    if (!asset?.bytes) throw fault("缩略原画不存在", 404);
    res.set("Cache-Control", asset.versioned ? "private, max-age=31536000, immutable" : "private, no-cache").type("webp").send(asset.bytes);
  });
  get("/catalog", (req) => {
    const state = read(), catalog = buildCatalog2(state);
    const selection = req.query?.seriesId ?? rewardSeriesId(state);
    const series = selection === ALL_CATALOG_SERIES ? seriesList(state) : [getSeries(selection, state)];
    const seriesId = selection === ALL_CATALOG_SERIES ? selection : series[0].id;
    const entries = series.flatMap((item) => editionEntries(state, catalog, item.id)).sort((a, b) => RARITIES.indexOf(b.rarity) - RARITIES.indexOf(a.rarity));
    const total = series.reduce((count, item) => count + item.cards.length, 0);
    const offset = Math.min(total, Math.max(0, Math.trunc(Number(req.query?.offset)) || 0));
    const limit = Math.min(total, Math.max(1, Math.trunc(Number(req.query?.limit)) || total));
    const assets = /* @__PURE__ */ new Map();
    function catalogCard(card) {
      if (card.available === false) return card;
      const shown = catalogPrint(state, catalog, card.id, assets);
      if (shown.printVisible === void 0) shown.printVisible = !needsGeneratedArt(shown.rarity) || Boolean(forge.finishedPrint(card.id));
      return shown;
    }
    const residentIds = new Set(entries.filter((card) => card.available !== false).map((card) => card.characterId));
    const missing = state.roster.filter((actor) => residentIds.has(actor.id) && actor.expressionSlots > 0 && (actor.expressionSlots - actor.expressions.length) * 2 >= actor.expressionSlots).sort((a, b) => a.expressions.length - b.expressions.length);
    return {
      seriesId,
      offset,
      limit,
      total,
      revision: catalogRevision(seriesId),
      standingShortage: missing.length ? { count: missing.length, characterId: missing[0].id } : null,
      owned: entries.filter((card) => Object.hasOwn(state.cards, card.id)).length,
      packFoilCount: entries.filter((card) => state.cards[card.id]?.isFoil === true).length,
      cards: entries.slice(offset, offset + limit).map(catalogCard)
    };
  });
  get("/art", (req) => {
    const state = read(), catalog = buildCatalog2(state);
    const ids = String(req.query?.ids || "").split(",").slice(0, 100);
    const assets = /* @__PURE__ */ new Map();
    const cards = [...new Set(ids)].filter((id) => catalog.has(id)).map((id) => Object.hasOwn(state.cards, id) ? versionPrintAssets(view(state, catalog, id, true, true), assets) : catalogPrint(state, catalog, id, assets));
    return { tickets: state.wallet.tickets, cards };
  });
  post("/art/prepare", ({ cardId: cardId2 }) => {
    const state = read();
    return view(state, buildCatalog2(state), cardId2, true, true);
  });
  post("/art/redraw", (body, present) => {
    const { cardId: cardId2, requestId } = body;
    mutateOnce("redraw", body, [cardId2], (state2) => {
      const catalog2 = buildCatalog2(state2);
      if (!catalog2.has(cardId2) || !Object.hasOwn(state2.cards, cardId2) && !isDrawable(catalog2.get(cardId2))) {
        throw fault("没有找到可重绘的闪卡", 404);
      }
      if (state2.redraws?.[cardId2]) throw fault("这张闪卡已在重绘队列中", 409);
      if (state2.wallet.tickets < REDRAW_COST) throw fault("重绘需要 " + REDRAW_COST + " 奖券", 409);
      if (!ctx.holoCards?.available()) throw fault("生图服务暂不可用", 503);
      state2.redraws ||= {};
      state2.redraws[cardId2] = requestId;
      (state2.redrawCosts ||= {})[cardId2] = REDRAW_COST;
      state2.wallet.tickets -= REDRAW_COST;
      recordArtRedraw(state2, catalog2, REDRAW_COST);
      return cardId2;
    });
    const state = read();
    const catalog = buildCatalog2(state);
    if (state.redraws?.[cardId2] === requestId) forge.redraw(catalog.get(cardId2), requestId);
    if (Object.hasOwn(state.cards, cardId2)) return { state: present([cardId2]) };
    return { state: present(), card: catalogPrint(state, catalog, cardId2) };
  });
  post("/art/seen", ({ cardId: cardId2, cardIds }) => {
    const state = read();
    forge.seen(Array.isArray(cardIds) ? cardIds : [cardId2], state);
    return { tray: forge.tray(read()) };
  });
  get("/battle/:id", (req) => {
    const state = read();
    const battle = [state.activeBattle, state.lastBattle].find((battle2) => battle2?.id === req.params.id);
    if (!battle) throw fault("这份战报已归档", 404);
    return { battle: publicBattle(battle) };
  });
  post("/team", ({ cardIds }, present) => {
    update((state) => {
      state.team = validateTeam(cardIds, state);
    });
    return { state: present() };
  });
  post("/favorites", ({ cardIds, previous }, present) => {
    update((state) => {
      if (!Array.isArray(cardIds) || cardIds.length > 5 || new Set(cardIds).size !== cardIds.length || !cardIds.every((id) => typeof id === "string" && Object.hasOwn(state.cards, id) && buildCatalog2(state).has(id))) {
        throw fault("最多可选择五张不同的已收录卡片");
      }
      const saved = state.favorites || [];
      if (JSON.stringify(saved) !== JSON.stringify(cardIds) && JSON.stringify(saved) !== JSON.stringify(previous)) {
        throw fault("最爱已在其他窗口更改，请重新打开背包后选择", 409);
      }
      state.favorites = [...cardIds];
      recordFavoritesChange(state, buildCatalog2(state));
    });
    return { state: present() };
  });
  post("/packs/buy", (body, present) => {
    const series = getSeries(body.seriesId, read());
    const { value: pack, fresh } = mutateOnce("buy", body, [series.id], (state) => {
      const catalog = buildCatalog2(state);
      if (!activeCount) throw fault("请先在邻舍招募角色，再购入卡包", 409);
      if (state.wallet.tickets < series.price) throw fault("赛场奖券不足，完成对决即可获得奖券", 409);
      const pack2 = dealPack(state, series.id);
      state.wallet.tickets -= series.price;
      state.packs.push(pack2);
      recordPackPurchase(state, catalog, series.price);
      return packView(pack2);
    });
    return { state: present(), pack, purchased: fresh };
  });
  post("/packs/open", ({ packId }, present) => {
    const state = read(), catalog = buildCatalog2(state);
    let receipt = [state.lastOpen, ...state.openHistory || []].find((item) => item && receiptPacks(item).includes(packId));
    if (receipt?.rows.some((row) => isLegacyCard(row.id))) throw fault("该卡包的旧版开封记录已归档", 404);
    if (!receipt) {
      if (!activeCount) throw fault("请先在邻舍招募角色，再拆开卡包", 409);
      update((latest) => {
        const selected = latest.packs.find((pack) => pack.id === packId);
        if (!selected) throw fault("该卡包已拆开或不存在", 404);
        const packs = [selected, ...latest.packs.filter((pack) => pack.id !== packId).slice(0, MAX_OPEN_PACKS - 1)];
        const packIds = packs.map((pack) => pack.id);
        const rows2 = packs.map((saved) => {
          const pack = replaceLegacyCards(saved, catalog);
          return addCard(latest, catalog.get(pack.cardIds[0]), { isFoil: pack.foilSlots?.[0] === true });
        });
        latest.packs = latest.packs.filter((pack) => !packIds.includes(pack.id));
        latest.pool = latest.pool.filter((id) => !latest.cards[id]);
        receipt = { packId, packIds, rows: rows2 };
        latest.openHistory ||= [];
        if (latest.lastOpen) latest.openHistory.unshift(latest.lastOpen);
        latest.openHistory.length = Math.min(latest.openHistory.length, 16);
        latest.lastOpen = receipt;
        recordPacksOpened(latest, catalog, packs, rows2);
      });
      const newIds = [...new Set(receipt.rows.filter((row) => row.gain === "new").map((row) => row.id))];
      for (const id of newIds) forge.queue(catalog.get(id));
    }
    return { state: present(receipt.rows.map((row) => row.id)), cards: revealRows(receipt, read(), catalog, true) };
  });
  post("/cards/craft", (body, present) => {
    const id = body.cardId;
    const catalog = buildCatalog2(read());
    const { fresh } = mutateOnce("craft", body, [id], (state) => {
      const card = view(state, catalog, id, false);
      if (card.owned) throw fault("这张形态已经收入卡册", 409);
      if (!isDrawable(card)) throw fault("这张卡不在当前主题弹图鉴中", 409);
      const cost = card.craftCost;
      if (!cost) throw fault("无法合成这张形态", 409);
      if (state.wallet.dust < cost) throw fault("虹彩闪粉不足，满破后的同卡会化作闪粉", 409);
      state.wallet.dust -= cost;
      addCard(state, catalog.get(id));
      state.pool = state.pool.filter((cardId2) => cardId2 !== id);
      recordCardCraft(state, catalog);
      return id;
    });
    if (fresh) forge.queue(catalog.get(id));
    return { state: present([id]), card: view(read(), catalog, id) };
  });
  post("/cards/limit-break", (body, present) => {
    const id = body.cardId;
    const catalog = buildCatalog2(read());
    const receipt = mutateOnce("limit-break", body, [id], (state) => {
      const card = view(state, catalog, id, true);
      if (card.breaks >= MAX_BREAKS) throw fault("这张卡已达界限突破上限", 409);
      if (!(card.craftCost > 0)) throw fault("这张卡没有图鉴合成价格", 409);
      if (state.wallet.dust < card.craftCost) throw fault("虹彩闪粉不足", 409);
      state.wallet.dust -= card.craftCost;
      const breaks = card.breaks + 1;
      state.cards[id].breaks = breaks;
      state.cardsVersion = (state.cardsVersion || 0) + 1;
      if (breaks === MAX_BREAKS) evaluateAchievements(state, catalog);
      return revealDelta(catalog.get(id), card, { breaks, isFoil: card.isFoil }, "break");
    });
    return { state: present([id]), card: versionPrintAssets(view(read(), catalog, id, true, true)), reveal: receipt.value };
  });
  post("/foil-upgrade", (body, present) => {
    const id = body.cardId;
    const catalog = buildCatalog2(read());
    const receipt = mutateOnce("foil-upgrade", body, [id], (state2) => {
      const card2 = view(state2, catalog, id, true);
      if (card2.isFoil) throw fault("这张卡已经升格为闪卡", 409);
      if (state2.wallet.dust < card2.foilCost) throw fault("虹彩闪粉不足", 409);
      state2.wallet.dust -= card2.foilCost;
      state2.cards[id].isFoil = true;
      state2.cardsVersion = (state2.cardsVersion || 0) + 1;
      recordFoilUpgrade(state2, catalog);
      return revealDelta(catalog.get(id), card2, state2.cards[id], "upgrade");
    });
    const state = read();
    const card = view(state, catalog, id, true, true);
    const delta = receipt.value?.statStages ? receipt.value : revealDelta(catalog.get(id), { ...card, isFoil: false }, card, "upgrade");
    return { state: present([id]), card, reveal: delta, dust: state.wallet.dust };
  });
  function prebake(state) {
    if (!activeCount || !forge.isIdle()) return false;
    const catalog = buildCatalog2(state);
    const packs = pendingPacks(state);
    const owned = Object.keys(state.cards).map((id) => catalog.get(id)).filter(Boolean);
    const published = seriesList(state).filter((series2) => series2.origin === "custom" && !series2.legacy);
    const series = /* @__PURE__ */ new Set([
      rewardSeriesId(state),
      ...Object.keys(state.pity).map(Number),
      ...packs.map((pack) => pack.seriesId),
      ...owned.map((card) => card.seriesId),
      ...published.map((item) => item.id)
    ]);
    const editions = [...series].flatMap((id) => editionEntries(state, catalog, id)).filter(isDrawable).sort((a, b) => a.editionSlot - b.editionSlot);
    const ids = /* @__PURE__ */ new Set([...packs.flatMap((pack) => pack.cardIds), ...owned.map((card) => card.id), ...editions.map((card) => card.id)]);
    for (const id of ids) {
      const card = catalog.get(id);
      if (card && !card.retired && forge.queue(card, { idle: true })) return true;
    }
    return false;
  }
  const prebakeTimer = ctx.events?.hasPlayers ? setInterval(() => {
    if (!resumed || !ctx.events.hasPlayers()) return;
    try {
      prebake(read());
    } catch (error) {
      console.warn("[holo-card-arena] 图鉴补图调度失败", error.name);
    }
  }, 6500) : null;
  prebakeTimer?.unref();
  post("/prebake", ({ seriesId }) => {
    const state = read();
    const selection = seriesId ?? rewardSeriesId(state);
    const revision = catalogRevision(selection === ALL_CATALOG_SERIES ? selection : getSeries(selection, state).id);
    return { queued: ctx.events?.hasPlayers?.() !== false && prebake(state), revision };
  });
  post("/arena/refresh", (body, present) => {
    mutateOnce("refresh", body, [], (state) => {
      if (state.activeBattle || seasonView(state).trend.refreshed) throw fault("本期风向暂不可刷新", 409);
      refreshTrend(state);
      recordTrendRefresh(state, buildCatalog2(state));
    });
    return { state: present() };
  });
  post("/battle/start", (body, present) => {
    if (!isBattleMode(body.mode)) throw fault("请选择一种对战模式");
    const series = getSeries(rewardSeriesId(read()), read());
    const { value: id } = mutateOnce("battle", body, [body.mode, series.id, body.cardIds || null], (state2) => {
      if (state2.activeBattle) return state2.activeBattle.id;
      const catalog = buildCatalog2(state2), seed = randomBytes(4).readUInt32LE();
      if (!activeCount) throw fault("请先在邻舍招募角色，再开始对战", 409);
      const team = validateTeam(body.cardIds || state2.team, state2);
      const { trend } = seasonView(state2);
      const fighters = makeFighters(
        body.mode,
        team.map((id3) => view(state2, catalog, id3, true)),
        [...catalog.values()].filter(isDrawable),
        seed,
        { trend: trend.id, matching: matchingProfile(state2, body.mode) }
      );
      for (const fighter of fighters) {
        if (fighter.side === "enemy") Object.assign(fighter, forge.finishedPrint(fighter.id));
        delete fighter.previewUrl;
      }
      const { events, result } = simulate(body.mode, fighters, seed);
      const id2 = randomUUID3();
      state2.activeBattle = { id: id2, rewardSeriesId: series.id, seed, trend: trend.id, mode: body.mode, status: "active", fighters, events, result };
      state2.activeBattle.prizes = battlePrizes(state2, state2.activeBattle, dealPack);
      return id2;
    });
    const state = read(), battle = [state.activeBattle, state.lastBattle].find((item) => item?.id === id);
    if (!battle) throw fault("这场对决已结算并归档", 409);
    return { state: present(), battle: publicBattle(battle) };
  });
  post("/battle/settle", ({ battleId }, present) => {
    let battle = read().lastBattle;
    if (!battle || battle.id !== battleId) {
      update((state) => {
        battle = state.activeBattle;
        if (!battle || battle.id !== battleId) throw fault("没有找到待结算的对决", 404);
        const { result } = battle;
        const { tickets, dust, bonusPercent, streakTickets = 0 } = battle.prizes || { tickets: (result.won ? 16 : 7) + Math.min(20, Math.floor(result.score / 12)), dust: 0 };
        if (battle.prizes) advanceSeason(state, battle, buildCatalog2(state));
        recordMatchResult(state, battle);
        state.wallet.dust += dust;
        state.wallet.tickets += tickets;
        if (result.won) state.wallet.streak = (state.wallet.streak ?? 0) + 1;
        else if (battle.mode !== "royale" || result.rank !== 2) state.wallet.streak = 0;
        for (const career of result.careers) {
          const card = state.cards[career.id];
          card.winsBeforeTracking ??= card.wins;
          card.battles = (card.battles ?? 0) + 1;
          card.wins += career.wins;
          card.kills += career.kills;
        }
        state.cardsVersion = (state.cardsVersion || 0) + 1;
        const packs = battlePacks(battle);
        state.packs.push(...packs);
        const [pack = null, ...extraPacks] = packs.map(packView);
        battle.reward = { tickets, dust, bonusPercent, streakTickets, extraPacks, pack };
        battle.status = "settled";
        recordBattleSettled(state, buildCatalog2(state), battle);
        delete battle.prizes;
        delete battle.drop;
        state.lastBattle = battle;
        state.activeBattle = null;
      });
    }
    return { state: present(null), battle: publicBattle(battle), reward: battle.reward };
  });
  post("/achievements/ack", ({ keys }, present) => {
    update((state) => {
      ackAchievements(state, keys);
    });
    return { state: present([]) };
  });
  post("/achievements/claim", (body, present) => {
    const all = Boolean(body.all);
    const trackId = all ? null : String(body.trackId || "");
    const { value: claimed } = mutateOnce("achievement-claim", body, [all, trackId], (state) => {
      const reward = claimAchievements(state, buildCatalog2(state), { trackId, all }, dealPack);
      return { ...reward, packs: reward.packs.map(packView) };
    });
    return { state: present([]), claimed };
  });
  return { onUnload: () => {
    clearInterval(prebakeTimer);
    cardStudio.dispose();
    seriesStudio.dispose();
    return forge.dispose();
  } };
}
export {
  register2 as default
};

const thumbnailPrintRevision = "e8c39806ff96106f20e7ec4731a63bc9e08e604e5e8859ad2707dff04a2f04ad";
const thumbnailAssetVersions = {"./assets/street/saber.png":"98eada8ced4a3c2b2b3930c92d219d4fe0ddbe08112da0924906b25dbe417818","./assets/street/caster.png":"aca617766b221c837fa700fd13a68ebf0067e87df1a10c3c8f6886825435c69d","./assets/street/shielder.png":"82602226092704cd8880c7e5b468bd8e5fdb0586134d59e8e05e1516af96e012","./assets/street/ranger.png":"5b8632aa31567f05824b2fcf6565114e42c6109959df64d08805840fa24d4a77","./assets/street/ex.png":"734f73ac5ce5c7171ea16f2894a89702bb7868628e810371da77eb9ff567d701","./assets/series-1.webp":"1c0ccce5c0b9196db5d14ff860926052a2f7907ab0cd6934fcd0f053700e6e69","./assets/series-2.webp":"d4cd89ade72dc4355cf3cbc468214db1c74d54c6f56bf3a391dfb4f24671ad9b","./assets/series-3.webp":"77c9bd537ecb12e021ee62b2b7169322ca90b07eea606fd415cb302df91607ed","./assets/series-4.webp":"1954026a78bc64fb3e55e6e45e674817e15e72251cd8b68c631d972bc1dd5fd5"};
