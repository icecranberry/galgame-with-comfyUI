import { Hooks } from './core.js';
import { approachPath, paintPath, traversal } from './navigation.js';
import { action, element } from './applications.js';

// An explicitly schematic survey sheet when no scene art is available.
// Cache one fixed-size raster even if the GM scales the map to a large world.
function surveySheet(scene) {
  const image = document.createElement('canvas');
  image.width = 1600;
  image.height = 1000;
  const c = image.getContext('2d');
  const tau = Math.PI * 2;
  const seed = [...scene.name].reduce((s, ch) => s + ch.codePointAt(0), 0);
  const tint = [184,202,216,163][seed % 4];
  const base = c.createRadialGradient(800,430,26,800,490,940);
  base.addColorStop(0, 'hsl(' + tint + ' 36% 26%)');
  base.addColorStop(1, '#0a1726');
  c.fillStyle = base;
  c.fillRect(0,0,1600,1000);
  c.save();
  c.beginPath();
  c.rect(36,36,1528,928);
  c.clip();
  for (let i=0;i<4;i++) {
    const x = i%2 ? 1530 : 70, y = i<2 ? 20 : 920;
    for (let j=1;j<=34;j++) {
      c.strokeStyle = j%5 ? '#84d7e022' : '#a4f5ea42';
      c.lineWidth = j%5 ? 1.2 : 2;
      c.beginPath();
      for (let k=0;k<=180;k++) {
        const a = k*tau/180;
        const r = (20+j*17) * (1 + .13*Math.sin(a*4+seed+i) + .05*Math.cos(a*8-i) + .055*Math.sin(a*3+j*.24));
        c.lineTo(x + Math.cos(a)*r*1.3, y + Math.sin(a)*r*.94);
      }
      c.closePath();
      c.stroke();
    }
  }
  c.restore();
  c.strokeStyle = '#93c5ba70';
  c.lineWidth = 2;
  c.strokeRect(36,36,1528,928);
  c.fillStyle = '#d3dfc285';
  for (let x=50;x<1560;x+=10) {
    const h = x%100 ? 5 : 15;
    c.fillRect(x,36,1,h);
    c.fillRect(x,964-h,1,h);
  }
  c.save();
  c.translate(1360,776);
  c.strokeStyle = '#eed49c99';
  for (const r of [94,109,130]) {
    c.beginPath();
    c.arc(0,0,r,0,tau);
    c.stroke();
  }
  for(let i=0;i<64;i++) {
    c.rotate(tau/64);
    c.fillRect(0,110,1.6,i%4 ? 8 : 17);
    if(i%8) continue;
    c.fillStyle = '#e8c9939c';
    c.beginPath();
    c.moveTo(0,0);
    c.lineTo(0,i%16 ? 67 : 122);
    c.lineTo(16,17);
    c.fill();
    c.fillStyle = '#090f1fbb';
    c.beginPath();
    c.moveTo(0,0);
    c.lineTo(0,i%16 ? 67 : 122);
    c.lineTo(-16,17);
    c.fill();
  }
  c.restore();
  c.fillStyle = '#f6dfaa';
  c.font = 'bold 36px serif';
  c.fillText(scene.name,86,865,990);
  c.font = '21px system-ui';
  c.fillStyle = '#bee1dd';
  c.fillText('现场示意图    /    位置仅供推演',86,913);
  return image;
}

// Campaign annotations are projected from public narrative data. Independent
// CoC7 scenes store public markers with the plate and outcomes in chat.
export class Investigation {
  sites = [];
  selected = '';
  moving = false;
  sync(scene) {
    if (!this.moving) this.route = null;
    const campaign = game.linshe.campaign;
    const previous = this.scene === scene.id ? this.sites : [];
    if (this.scene !== scene.id) this.selected = '';
    this.scene = scene.id;
    const active = campaign && scene.getFlag('linshe', 'managed') === 'scene:' + campaign.scene.id;
    const plate = canvas.weather.pinned || canvas.weather.plates?.at(-1);
    const set = !campaign && game.system.id === 'CoC7' && canvas.weather.keeperSet;
    const key = active ? JSON.stringify([scene.id, canvas.weather.backdrop ? 'builtin' : plate?.id || scene.background?.src || 'default']) :
      set ? JSON.stringify([scene.id,set.url]) : '';
    if (this.layoutKey !== key) {
      this.stopPlacement();
      this.selected = '';
    }
    this.layoutKey = key;
    const layout = game.preferences['linshe.siteLayouts']?.[key];
    this.layout = Array.isArray(layout) ? layout : [];
    const points = Array.isArray(set?.sites) ? set.sites.slice(0,6).filter(p => typeof p?.name === 'string' &&
      Number.isFinite(p.x) && Number.isFinite(p.y)).map(p => ({ name:p.name, x:p.x*100, y:p.y*100 })) : [];
    const history = new Map();
    if (points.length) for (const message of game.messages.contents) {
      const record = message.getFlag('linshe','investigation');
      if (record?.sceneId === scene.id && record.url === set.url && message._source.author === 'local' &&
          !message.whisper?.length && !message.blind && message.getFlag('linshe','keeperResult')) {
        const grade = record.grade || (record.success ? '成功' : '失败');
        const score = Number.isFinite(record.total) ? ' · '+record.total+' / '+record.threshold : '';
        history.set(record.name,{ id:message.id, success:record.success, grade, score, text:message.getFlag('linshe','story') });
      }
    }
    if (this.history && previous.length && set && this.lastPlate === set.url) {
      for (const [name,record] of history) {
        if (record.id !== this.history.get(name)?.id) this.trace = { name, start:performance.now() };
      }
    } else this.trace = null;
    this.lastPlate = set?.url;
    this.history = history;
    this.sites = (active ? campaign.scene.mapSites || [] : points).map((site, index) => {
      const point = { ...site, index: index + 1, x: site.x * scene.width / 100, y: site.y * scene.height / 100 };
      const npc = active && canvas.tokens.placeables.find(t => t.document.getFlag('linshe','cast') && t.name === site.name);
      if (npc) Object.assign(point, npc.center, { castId: npc.id });
      const edit = !npc && this.layout.find(entry => entry.name === site.name);
      if (edit) {
        if (Number.isFinite(edit.u) && Number.isFinite(edit.v) && edit.u >= 0 && edit.u <= 1 && edit.v >= 0 && edit.v <= 1) {
          point.x = edit.u * scene.width;
          point.y = edit.v * scene.height;
        }
        point.offscreen = Boolean(edit.offscreen);
      }
      const last = previous[index];
      return last && last.offscreen === point.offscreen && last.castId === point.castId && last.name === point.name && last.x === point.x && last.y === point.y &&
        last.action === point.action && last.proposedRound === point.proposedRound ? last : point;
    });
    if (this.placing && !this.visible(this.placing)) this.stopPlacement();
    if (set || !this.sites.length || scene.background?.src || canvas.weather.set || canvas.weather.backdrop || scene.getFlag('linshe','animateBackdrop') ||
        scene.tiles.size || scene.drawings.size) {
      this.sheet = null;
    } else if (this.sheet?.title !== scene.name) {
      this.sheet = { title: scene.name, image: surveySheet(scene) };
    }
  }
  get player() {
    if (!game.linshe.campaign) {
      const tokens = this.walkers;
      return tokens.find(t => t.id === this.walkerId) || tokens.find(t => t.controlled) || tokens[0];
    }
    const card = game.linshe.campaign?.investigators.find(actor => actor.player);
    if (!card || card.outOfAction) return;
    return canvas.tokens.placeables.find(t => t.visible && !t.document.hidden && t.actor?.isOwner &&
      t.actor.getFlag('linshe', 'managed') === 'investigator:' + card.name);
  }
  visible(site, includeOffscreen = false) {
    return this.sites.includes(site) && (includeOffscreen || !site.offscreen) &&
      (!site.castId || canvas.tokens.placeables.some(t => t.id === site.castId && t.visible)) &&
      canvas.visibility.testVisibility(site);
  }
  stopPlacement() {
    this.placing = this.pointer = null;
    this.tip?.remove();
    document.querySelector('#board')?.classList.remove('placing-site');
    this.tip = null;
  }
  async changeLayout(site, edit) {
    if (this.saving || !this.layoutKey || (site && (!this.visible(site, true) || site.castId))) return;
    const key = this.layoutKey;
    this.stopPlacement();
    this.saving = true;
    try {
      const all = game.settings.get('linshe', 'siteLayouts');
      const next = site ? this.layout.filter(e => e.name !== site.name) : [];
      if (site && edit) next.push({ ...edit, name: site.name });
      if (next.length) all[key] = next;
      else delete all[key];
      await game.settings.set('linshe', 'siteLayouts', all);
    } catch (error) {
      ui.notifications.error(error.message);
    } finally { this.saving = false; }
  }
  placeAt(point) {
    const { width, height } = canvas.scene;
    if (point.x < 0 || point.x > width || point.y < 0 || point.y > height ||
        !canvas.visibility.testVisibility(point)) return ui.notifications.warn('请选择地图内可见的位置');
    const close = p => Math.hypot(point.x-p.x, point.y-p.y) < canvas.grid.size * .7;
    if (this.sites.some(s => s !== this.placing && this.visible(s) && close(s)) ||
        canvas.tokens.placeables.some(t => t.visible && close(t.center))) return ui.notifications.warn('位置与棋子或其他调查点重叠');
    return this.changeLayout(this.placing, { u: point.x / width, v: point.y / height });
  }
  layoutPanel(panel) {
    const sites = this.sites.filter(s => !s.castId && this.visible(s, true));
    if (!sites.length && !this.layout.length) return;
    const box = element('section', undefined, 'site-layout');
    const title = element('header');
    title.append(element('strong','调查点位置'));
    if (this.layout.length) title.append(action('还原本图', () => this.changeLayout(null)));
    box.append(title, element('small','更改只对这张底图生效。蓝环人物跟随剧情。'));
    for (const site of sites) {
      const line = element('div');
      const current = this.layout.find(e => e.name === site.name);
      const move = action(this.placing === site ? '取消' : '定位', () => {
        const cancel = this.placing === site;
        this.stopPlacement();
        if (!cancel) {
          this.placing = site;
          this.tip = element('div','点击地图放置「' + site.name + '」 · Esc 取消','placement-tip');
          document.querySelector('#map').append(this.tip);
          document.querySelector('#board').classList.add('placing-site');
        }
        game.refresh();
      });
      move.disabled = Boolean(site.offscreen);
      move.setAttribute('aria-pressed', String(this.placing === site));
      const toggle = action(site.offscreen ? '显示' : '画外', () =>
        this.changeLayout(site, site.offscreen && current?.u == null ? null : { ...current, offscreen: !site.offscreen }));
      line.append(element('span', site.index + ' · ' + site.name), move, toggle);
      if (site.offscreen) line.className = 'offscreen';
      box.append(line);
    }
    panel.append(box);
  }
  hit(point, scale) {
    let nearest, distance = 19;
    for (const site of this.sites) {
      const pixels = Math.hypot(point.x - site.x, point.y - site.y) * scale;
      if (site.castId && pixels <= canvas.grid.size * scale * .43 && this.visible(site)) return site;
      if (pixels <= distance && this.visible(site)) { nearest = site; distance = pixels; }
    }
    return nearest;
  }
  select(site, locate = false) {
    if (!this.visible(site)) return;
    if (!this.moving) this.route = null;
    this.selected = site.name;
    if (canvas.weather.keeperSet) this.trace = { name:site.name, start:performance.now() };
    canvas.paint();
    ui.actors.render();
    document.querySelector('#panel').scrollTop = 0;
    if (locate) void canvas.focusPoint(site);
    Hooks.callAll('linsheInspectSite', canvas.scene, { ...site });
  }
  paint(ctx, scale) {
    if (!this.sites.length || canvas.tool !== 'select' && !this.placing) return;
    if (this.placing && this.pointer) {
      const p = this.pointer;
      ctx.save();
      ctx.strokeStyle = '#8dfff0';
      ctx.lineWidth = 1.5 / scale;
      ctx.setLineDash([4/scale,5/scale]);
      ctx.beginPath();
      ctx.moveTo(this.placing.x,this.placing.y);
      ctx.lineTo(p.x,p.y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.translate(p.x,p.y);
      ctx.scale(1/scale,1/scale);
      ctx.shadowColor = '#39f5ee';
      ctx.shadowBlur = 9;
      ctx.beginPath();
      ctx.arc(0,0,17,0,2*Math.PI);
      ctx.stroke();
      for (let i=0;i<4;i++) {
        ctx.rotate(Math.PI/2);
        ctx.beginPath(); ctx.moveTo(10,0); ctx.lineTo(24,0); ctx.stroke();
      }
      ctx.restore();
    }
    const phase = canvas.environment.seconds;
    if (this.route && this.visible(this.route.site) && this.route.token.visible && !this.placing) {
      const { token,points } = this.route;
      paintPath(ctx,[token.displayCenter,...points.slice(1)],scale,phase);
    }
    for (const site of this.sites) {
      if (!this.visible(site)) continue;
      const active = this.placing ? site === this.placing : site.name === this.selected;
      const record = this.history.get(site.name);
      const accent = record ? record.success ? '#7cdeff' : '#ff997f' : active ? '#95ffdd' : '#ffda91';
      const token = active && !this.route && this.player;
      if (token && !token.checkCollision(site, { type: 'sight' })) {
        const start = token.displayCenter;
        ctx.save();
        ctx.setLineDash([3 / scale, 8 / scale]);
        ctx.lineDashOffset = -(phase ?? 0) * 19 / scale;
        ctx.strokeStyle = '#95ffddad';
        ctx.lineWidth = 1.6 / scale;
        ctx.beginPath();
        ctx.moveTo(start.x, start.y);
        ctx.lineTo(site.x, site.y);
        ctx.stroke();
        ctx.restore();
      }
      if (site.castId) continue;
      ctx.save();
      ctx.translate(site.x, site.y);
      ctx.scale(1 / scale, 1 / scale);
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.5;
      if (this.trace?.name === site.name && phase !== null) {
        const t = Math.min(1,(performance.now()-this.trace.start)/1550);
        if (t >= 1) this.trace = null;
        else {
          ctx.save();
          ctx.rotate(2.5*t);
          const radius = 28 + 55*(1-t)**3;
          ctx.globalAlpha = Math.sin(Math.PI*t);
          ctx.shadowBlur = 10;
          ctx.shadowColor = accent;
          for (let i=0;i<4;i++) {
            ctx.rotate(Math.PI/2);
            ctx.beginPath();
            ctx.arc(0,0,radius,.22,1.35);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(radius-6,0);
            ctx.lineTo(radius+6,0);
            ctx.stroke();
          }
          ctx.restore();
        }
      }
      const wave = phase === null ? .35 : (phase * .48 + site.index * .21) % 1;
      ctx.globalAlpha = .68 * (1 - wave);
      ctx.beginPath();
      ctx.arc(0,0,15 + 13 * wave,0,Math.PI*2);
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.shadowColor = accent;
      ctx.shadowBlur = active ? 16 : 6;
      ctx.beginPath();
      ctx.moveTo(0,-16);
      ctx.lineTo(16,0);
      ctx.lineTo(0,16);
      ctx.lineTo(-16,0);
      ctx.closePath();
      ctx.fillStyle = '#0c2331ed';
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.fillStyle = accent;
      ctx.textAlign = 'center';
      ctx.font = 'bold 15px Georgia';
      ctx.fillText(site.index,0,5);
      if (active || (this.sheet || canvas.weather.keeperSet) && scale > .32) {
        ctx.font = 'bold 14px system-ui';
        const label = site.name + (record ? active ? ' · '+record.grade+record.score : record.success ? ' ✓' : ' ×' : '');
        const w = ctx.measureText(label).width + 24;
        const x = Math.max(w/2-site.x*scale,Math.min(0,(canvas.scene.width-site.x)*scale-w/2));
        const y = site.y*scale < 55 ? 26 : -52;
        ctx.fillStyle = '#0b202ded';
        ctx.beginPath();
        ctx.roundRect(x-w/2,y,w,26,5);
        ctx.fill();
        ctx.fillStyle = accent;
        ctx.fillText(label,x,y+18);
      }
      ctx.restore();
    }
  }
  get walkers() {
    return canvas.tokens.placeables.filter(t => t.visible && !t.document.hidden && (game.user.isGM || t.actor?.isOwner));
  }
  preview(site) {
    const token = this.player;
    if (!token || !this.visible(site) || this.moving || token.routing || token._moving) return;
    const plan = approachPath(token,site,this.sites.filter(s => this.visible(s)));
    if (!plan) return ui.notifications.warn('未找到可通行路线，请检查门、障碍与落脚空间。');
    this.route = { token,site,...plan };
    void canvas.framePath([...plan.points,site]);
    canvas.paint();
    ui.actors.render();
  }
  async approach(site) {
    const route = this.route, token = this.player;
    if (!route || route.token !== token || route.site !== site || !this.visible(site) || this.moving ||
        token.routing || token._moving || game.paused) return;
    this.moving = token.routing = true;
    try {
      if (!token.control()) return;
      ui.actors.render();
      while (route.points.length>1) {
        const [from,to] = route.points;
        if (game.paused || canvas.scene !== token.document.parent || !this.visible(site) || !token.visible ||
            token.destroyed || Math.hypot(token.center.x-from.x,token.center.y-from.y)>.01 ||
            !traversal(token)(from,to)) throw new Error('路线已变化，移动停止。');
        const dest = { x:to.x-token.w/2,y:to.y-token.h/2 };
        if (!await token.document.move(dest)) throw new Error('移动已停止。');
        route.points.shift();
      }
    } catch (error) { ui.notifications.warn(error.message); }
    finally {
      this.moving = token.routing = false;
      this.route = null;
      canvas.paint();
      if (this.panel?.isConnected) ui.actors.render();
    }
  }
  travel(box,site,enabled) {
    const player = this.player;
    if (!player) return;
    if (!game.linshe.campaign && this.walkers.length>1) {
      const select = element('select');
      select.setAttribute('aria-label','移动棋子');
      for (const t of this.walkers) select.add(new Option(t.name,t.id,false,t===player));
      select.disabled = this.moving;
      select.onchange = () => {
        this.walkerId = select.value;
        this.route = null;
        ui.actors.render();
        canvas.paint();
      };
      box.append(select);
    }
    if (!game.linshe.campaign) this.walkerId = player.id;
    const distance = canvas.grid.measurePath([player.center, site]).distance;
    const blocked = player.checkCollision(site,{type:'sight'}) || player.checkCollision(site);
    const detail = element('div',undefined,'site-range');
    const path = this.route?.site === site && this.route.token === player ? this.route : null;
    const label = path ? '路线 '+path.distance.toFixed(1) : '直线 '+distance.toFixed(1);
    detail.append(element('span',player.name+' · '+label+' '+canvas.grid.units+(blocked && !path ? ' · 有阻挡' : '')));
    if (this.moving || distance>canvas.grid.distance*2 || blocked) {
      const button = action(this.moving ? '移动中' : path ? '沿路线走近' : '规划路线', () => path ? this.approach(site) : this.preview(site));
      button.disabled = this.moving || game.paused || !enabled;
      detail.append(button);
    }
    box.append(detail);
    if (path && !this.moving) box.append(action('取消路线', () => {
      this.route = null;
      canvas.paint();
      ui.actors.render();
    }));
  }
  directory(panel) {
    const sites = this.sites.filter(site => this.visible(site));
    if (!sites.length) return;
    const box = this.panel = element('section', undefined, 'investigation');
    panel.append(box);
    const campaign = game.linshe.campaign;
    const title = element('header');
    title.append(element('strong', '现场调查'),element('small', campaign?.scene.name ?? canvas.scene.name));
    box.append(title);
    const list = element('div', undefined, 'site-list');
    for (const site of sites) {
      const button = action('', () => this.select(site, true));
      button.setAttribute('aria-pressed', String(site.name === this.selected));
      const record = this.history.get(site.name);
      button.append(element('b',site.index), element('span',site.name + (record ? record.success ? ' ✓' : ' ×' : '')));
      list.append(button);
    }
    box.append(list);
    if (campaign && canvas.scene.background?.src) box.append(element('small', '调查点使用剧本坐标，可能与背景图中的物件位置不同。'));
    const site = sites.find(s => s.name === this.selected);
    if (!site) {
      box.append(element('p', '点击地图上的菱形编号、蓝环人物或上方地点，查看现场描述。'));
      return;
    }
    if (!campaign) {
      if (game.user.isGM && !game.linshe.safeMode) this.travel(box,site,true);
      const record = this.history.get(site.name);
      if (record) box.append(element('strong',record.grade+record.score));
      box.append(element('p',record?.text || '尚无公开调查记录。','site-quote'));
      if (game.user.isGM && game.linshe.inspectSet && !game.linshe.safeMode) {
        box.append(action('调查「'+site.name+'」', () => game.linshe.inspectSet(site.name).catch(e => ui.notifications.warn(e.message))));
      }
      return;
    }
    const sentence = campaign.scene.publicDesc.match(/[^。！？]+[。！？]?[”’」』]*/gu)?.find(line => line.includes(site.name));
    box.append(element('p', sentence || campaign.scene.publicDesc, 'site-quote'));
    if (campaign.mode !== 'investigator') return;
    this.travel(box,site,campaign.canDraft);
    if (site.proposedRound !== undefined) {
      box.append(element('small', '第 ' + (site.proposedRound + 1) + ' 轮已提出过这项行动，结果以主持叙事为准。'));
    }
    const proposal = element('p', site.action, 'site-proposal');
    const draft = action('带回行动栏', async () => {
      if (!this.visible(site) || this.moving) return;
      draft.disabled = true;
      try { await game.linshe.draftSite(site.name); }
      catch (error) { ui.notifications.warn(error.message); draft.disabled = false; }
    }, 'site-draft');
    draft.disabled = !campaign.canDraft || this.moving;
    box.append(proposal, draft, element('small', campaign.canDraft ?
      '可编辑后再发送。是否需要检定由主持裁定。' : '当前无法填写行动，请先返回剧情查看进度。'));
  }
}
