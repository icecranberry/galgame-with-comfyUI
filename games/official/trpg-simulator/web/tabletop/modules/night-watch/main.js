// The light hooks use scene coordinates. The rings and reflections are drawn
// under fog and tokens so that no private information affects the animation.
const tau = Math.PI * 2;

function river(ctx, t) {
  ctx.fillStyle = '#9cf5ff';
  for (let i = 0; i < 88; i++) {
    const y = (i * 31 + t * 4) % 113;
    const x = 380 + Math.sin(i * 1.67) * (42 + y * .8) + Math.cos(t + i) * 6;
    ctx.globalAlpha = (.22 + .18 * Math.cos(t * 1.8 + i)) * (1 - y / 113);
    ctx.fillRect(x, y, 8 + Math.sin(i * 13) * 7, 1.5);
  }
  ctx.strokeStyle = '#94e9ff';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 28; i++) {
    const p = (i * .18 + t * .32) % 1;
    ctx.globalAlpha = .4 * Math.sin(Math.PI * p);
    ctx.beginPath();
    ctx.ellipse(1050 + i * 137 % 540, 899 + i * 37 % 95, 30 * p, 7 * p, -.22, 0, tau);
    ctx.stroke();
  }
}

function orrery(ctx, t, lit) {
  // The base and its gem have different origins in the isometric painting.
  // The party's interaction point is on the tiles beside the pedestal.
  ctx.translate(1154, 494);
  ctx.save();
  ctx.scale(1, .47);
  ctx.lineWidth = 2.5;
  const color = lit ? '#81ffff' : '#ffcd75';
  ctx.shadowColor = ctx.strokeStyle = ctx.fillStyle = color;
  ctx.shadowBlur = 8;
  for (let ring = 0; ring < 3; ring++) {
    const radius = 149 + ring * 41;
    ctx.save();
    ctx.rotate(t * (ring % 2 ? -.19 : .12) + ring);
    ctx.globalAlpha = lit ? .61 : .36;
    ctx.beginPath();
    for (let i = 0; i < 12; i++) {
      ctx.rotate(tau / 12);
      ctx.moveTo(radius - 7, 0);
      ctx.lineTo(radius + 7, 0);
      ctx.moveTo(radius, 0);
      ctx.arc(0, 0, radius, 0, tau / 12 - .045);
    }
    ctx.stroke();
    ctx.globalAlpha = .94;
    ctx.beginPath();
    ctx.arc(radius, 0, 7, 0, tau);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
  ctx.translate(0, -150);
  const haze = ctx.createLinearGradient(0, -330, 0, 0);
  haze.addColorStop(0, color + '00');
  haze.addColorStop(1, color + (lit ? '68' : '26'));
  ctx.fillStyle = haze;
  ctx.beginPath();
  ctx.moveTo(-125, -330);
  ctx.lineTo(-14, 0);
  ctx.lineTo(14, 0);
  ctx.lineTo(125, -330);
  ctx.fill();
  const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 44 + 8 * Math.cos(t * 2));
  glow.addColorStop(0, color + (lit ? 'da' : '89'));
  glow.addColorStop(1, color + '00');
  ctx.fillStyle = glow;
  ctx.fillRect(-52, -52, 104, 104);
  ctx.fillStyle = color;
  for (let i = 0; i < 55; i++) {
    const p = (t * .14 + i / 55) % 1;
    ctx.globalAlpha = Math.sin(p * Math.PI) * .85;
    ctx.fillRect(Math.cos(i * 77 - t) * (14 + 105 * p), -330 * p, 3, 4);
  }
}

Hooks.on('linsheDrawAtmosphere', (ctx, scene, seconds) => {
  const place = scene.getFlag('night-watch', 'place');
  if (!place) return;
  ctx.save();
  ctx.scale(scene.width / 1600, scene.height / 1000);
  ctx.globalCompositeOperation = 'lighter';
  if (place === 'river') river(ctx, seconds ?? 0);
  if (place === 'orrery') orrery(ctx, seconds ?? 0, scene.lights.get('nova')?.hidden === false);
  ctx.restore();
});

Hooks.once('ready', () => {
  if (canvas.scene?.getFlag('night-watch', 'place')) void canvas.playTransition(canvas.scene);
});

Hooks.on('canvasReady', board => {
  document.body.classList.toggle('night-watch', Boolean(board.scene?.getFlag('night-watch', 'place')));
});

// The ripple is drawn on an empty sprite. No map or fog texture is sampled.
const echoVertex = `
  attribute vec2 aVertexPosition;
  uniform mat3 projectionMatrix;
  uniform vec4 outputFrame;
  varying mediump vec2 local;

  void main() {
    vec2 screen = outputFrame.xy + aVertexPosition * outputFrame.zw;
    gl_Position = vec4((projectionMatrix * vec3(screen, 1.0)).xy, 0.0, 1.0);
    local = 2.0 * aVertexPosition - 1.0;
  }`;

const echoShader = `
  varying mediump vec2 local;
  uniform float progress;
  uniform vec3 tint;

  void main() {
    vec2 p = local * vec2(1.0, 1.72);
    float angle = atan(p.y, p.x);
    float radius = length(p);
    float wave = 0.86 - 0.78 * pow(1.0 - progress, 3.0);
    float d = radius - wave;
    float rim = exp(-abs(d) * 115.0);
    float glow = exp(-abs(d) * 17.0);
    float wake = exp(-abs(d + 0.13) * 82.0) * (0.6 + 0.4 * cos(angle * 6.0 - progress * 9.0));

    // Narrow glints drift along the leading edge and flare one by one.
    float orbit = angle * 12.0 + progress * 5.0;
    vec2 star = abs(vec2(sin(orbit) * wave / 12.0, d));
    float flare = exp(-55.0 * min(star.x, star.y) - 24.0 * length(star));
    flare *= pow(0.5 + 0.5 * cos(angle * 7.0 - progress * 14.0), 3.0);
    float fade = smoothstep(0.0, 0.08, progress) * (1.0 - smoothstep(0.3, 1.0, progress));
    float intensity = (0.88 * rim + 0.42 * glow + 0.75 * wake + 1.7 * flare) * fade;
    vec3 color = mix(tint, vec3(1.0), min(1.0, 0.5 * rim + flare));
    gl_FragColor = vec4(color, 1.0) * min(1.0, intensity);
  }`;

Hooks.on('linsheQuestPulse', (scene, stageId, center) => {
  const renderer = canvas.app.renderer;
  if (renderer.type !== PIXI.RENDERER_TYPE.WEBGL || renderer.gl.isContextLost()) return;
  if (!scene.getFlag('night-watch', 'place') || !game.user.isGM || game.userId !== 'local') return;
  if (scene !== canvas.scene || canvas.visibility.active || !canvas.environment.cycle) return;

  const tint = stageId === 'ferry' ? [1, .56, .12] : [.13, .86, 1];
  const filter = new PIXI.Filter(echoVertex, echoShader, { progress: 0, tint });
  // Keep the center fixed at the investigation site even at the viewport edge.
  filter.autoFit = false;
  const echo = new PIXI.Sprite(PIXI.Texture.WHITE);
  echo.anchor.set(.5);
  echo.position.copyFrom(center);
  echo.filters = [filter];
  const update = () => {
    if (canvas.visibility.active || !canvas.environment.cycle || canvas.scene !== scene) {
      echo.visible = false;
      CanvasAnimation.terminateAnimation('night-watch.echo');
      return;
    }
    echo.width = echo.height = Math.min(7 * canvas.grid.size, 800 / canvas.stage.scale.x);
  };
  update();
  canvas.effects.addChild(echo);
  const animation = CanvasAnimation.animate([{ parent:filter.uniforms, attribute:'progress', to:1 }], {
    name:'night-watch.echo', duration:1350, ontick:update,
  });
  animation.finally(() => {
    echo.destroy();
    filter.destroy();
  }).catch(error => Hooks.onError('night-watch.echo', error));
  return false;
});

Hooks.on('linsheQuestEnding', (dialog, title) => {
  if (!canvas.scene?.getFlag('night-watch', 'place')) return;
  const image = dialog.querySelector('figure img');
  if (!image) return;
  // Early saves used the map itself as the ending plate.
  if (title === '第八盏灯' && image.src.endsWith('/crossing.webp')) image.src = 'modules/night-watch/lights.webp';
  if (title === '星河守夜人' && image.src.endsWith('/court.webp')) image.src = 'modules/night-watch/tower.webp';
});

function line(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function latestAction(scene) {
  const combat = game.combat;
  if (combat?.scene !== scene.id) return;
  let latest;
  // Turns are in initiative order, so a later entry wins a same-round tie.
  for (const entry of combat.turns) {
    if (!entry.token || entry.token.hidden) continue;
    const step = entry.token.getFlag('linshe', 'npcStep');
    if (step?.combat !== combat.id || step.round < (latest?.step.round ?? 0)) continue;
    latest = { entry, step };
  }
  return latest;
}

const expandedLogs = new Set();

Hooks.on('renderActorDirectory', (_app, panel) => {
  const scene = canvas.scene;
  if (!scene?.getFlag('night-watch', 'place') || !game.user.isGM || game.userId !== 'local' || canvas.visibility.active) return;
  const route = game.preferences['linshe.quests']?.['scene:' + scene.id];
  if (!route || (route.requireArrival && !route.arrival && !route.history.length)) return;

  // Show only completed records and the last actual arrival. Future stages,
  // unchosen options and NPC reasoning never enter the directory.
  const records = [...route.history];
  if (route.arrival) records.splice(route.arrival.index, 0, route.arrival);
  const current = records.pop();
  const log = document.createElement('section');
  log.className = 'night-log';
  const header = document.createElement('header');
  header.append(line('h3', scene.name));
  const journal = game.journal.get('logbook');
  if (journal?.visible) {
    const read = line('button', journal.name);
    read.onclick = () => journal.sheet.render(true);
    header.append(read);
  }
  log.append(header);
  const text = current?.clue || current?.label || route.intro;
  if (text) log.append(line('p', text));
  const action = latestAction(scene);
  if (current?.check && current.check !== action?.step.check?.content) {
    log.append(line('small', [current.actor, current.displaySkill, current.check].filter(Boolean).join(' · ')));
  }
  if (records.length) {
    const earlier = document.createElement('details');
    earlier.open = expandedLogs.has(scene.id);
    earlier.ontoggle = () => {
      if (earlier.open) expandedLogs.add(scene.id);
      else expandedLogs.delete(scene.id);
    };
    earlier.append(line('summary', '此前的线索'));
    for (const record of records.reverse()) {
      earlier.append(line('p', record.clue || record.name || record.label));
      if (record.check) earlier.append(line('small', [record.actor, record.displaySkill, record.check].filter(Boolean).join(' · ')));
    }
    log.append(earlier);
  }
  if (action) {
    const { entry, step } = action;
    const turn = document.createElement('div');
    turn.append(line('b', entry.name), line('span', '第 ' + step.round + ' 轮 · ' + step.label));
    if (step.speech) turn.append(line('p', '「' + step.speech + '」'));
    if (step.check) {
      const check = line('small', (step.check.displaySkill ?? step.check.skill) + ' · ' + step.check.content);
      if (!step.check.success) check.className = 'failed';
      turn.append(check);
    }
    log.append(turn);
  }
  panel.prepend(log);
});
