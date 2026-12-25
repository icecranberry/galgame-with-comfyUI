import { action, element } from '../../applications.js';
import { portrait } from '../../notebook.js';
import { skillRating } from '../../check-rules.js';
import { doorCenter } from '../../vision.js';
import { endingFor } from './finale.js';
import { stationReceipt } from './receipt.js';
import { showTicket } from './ticket-view.js';
import { revealChange } from '../../transitions.js';

const id = 'echo-station';
const opening = '停运七年的车站，电话又响了。许宁听见已故父亲的声音：“零点十三分前，替我寄一封信。”';

// The guide is a view of the actual adventure. There is no separate step
// counter to get out of sync when the player drags a token or reopens a save.
export function mountStationGuide(hallId, locations) {
  const dock = document.querySelector('#table-dock');
  const acting = document.querySelector('#acting');
  const copy = element('section', undefined, 'station-copy');
  const stops = element('div', undefined, 'station-stops');
  stops.setAttribute('role', 'group');
  stops.setAttribute('aria-label', '选择地点或回看调查票');
  const text = element('div', undefined, 'station-text');
  text.setAttribute('aria-live', 'polite');
  text.setAttribute('aria-atomic', 'true');
  const crew = element('div', undefined, 'station-crew');
  crew.setAttribute('role', 'group');
  crew.setAttribute('aria-label', '选择行动的调查员');
  const toggle = action('', () => setEnabled(!enabled), 'station-toggle');
  const explore = action('', null, 'station-extra');
  const story = action('试试正式剧本', () => game.linshe.finishGuide(true)
    .catch(error => ui.notifications.warn(error.message)), 'station-extra');
  story.hidden = true;
  const exit = () => game.linshe.finishGuide().catch(error => ui.notifications.warn(error.message));
  copy.append(stops, text);
  dock.prepend(copy);
  acting.prepend(crew, story, explore);
  document.querySelector('#bar').append(toggle);
  const instant = action('直显骰点', async () => {
    instant.disabled = true;
    try { await game.settings.set(id, 'instantCheck', !game.settings.get(id, 'instantCheck')); }
    catch (error) { ui.notifications.warn(error.message); }
    finally { instant.disabled = false; refreshInstant(); }
  }, 'station-instant');
  function refreshInstant() {
    const on = game.settings.get(id, 'instantCheck');
    instant.setAttribute('aria-pressed', String(on));
    instant.title = on ? '恢复调查掷骰动画' : '跳过本局调查掷骰动画，直接看结果';
  }
  document.querySelector('#map').append(instant);
  refreshInstant();
  Hooks.on('linsheWorldSync', refreshInstant);
  Hooks.on('updateSetting', refreshInstant);
  document.querySelector('#status').setAttribute('role', 'status');
  let enabled, target, currentToken, choice;

  function setEnabled(value) {
    const first = enabled === undefined;
    if (!value && currentToken && !currentToken.controlled && currentToken.document.object === currentToken) {
      currentToken.control();
    }
    enabled = value;
    if (!value) choice = null;
    document.body.classList.toggle('station-guided', value);
    toggle.textContent = value ? '收起引导' : '恢复引导';
    toggle.setAttribute('aria-pressed', String(value));
    if (value) ui.sidebar.collapse();
    Hooks.callAll('refreshTableAction');
    revealChange(dock, 'translateY(18px)');
    canvas.fit({ animate: !first });
  }

  function showText(title, story, hint, extra) {
    const stamp = JSON.stringify([title, story, hint, extra]);
    if (text.dataset.stamp === stamp) return;
    text.dataset.stamp = stamp;
    const heading = element('h2', title);
    const line = element('p', story);
    const tip = element('p', hint, 'station-tip');
    text.replaceChildren(heading, line, tip);
    if (extra) {
      const help = action('怎么看骰点？', () => {
        const open = help.getAttribute('aria-expanded') !== 'true';
        help.setAttribute('aria-expanded', String(open));
        help.textContent = open ? '收起说明' : '怎么看骰点？';
        tip.firstChild.textContent = open ? extra : hint;
        revealChange(tip);
      }, 'station-reminder');
      help.setAttribute('aria-expanded', 'false');
      tip.append(help);
    }
    copy.scrollTop = 0;
    revealChange(text, 'translateX(-14px)');
  }

  // Stations stay in map order. The stamped numbers show the player's own
  // investigation order, even on the platform or after reopening the world.
  const stations = ['ticket', 'brief', 'radio'].map(key => {
    const row = locations.find(item => item.key === key);
    const stop = action('', () => {
      const found = game.scenes.get(hallId).getFlag(id, 'discovered') || [];
      if (found.includes(key)) {
        if (row.skill) showTicket(row, stationReceipt(row));
        return;
      }
      choice = key;
      Hooks.callAll('refreshTableAction');
    });
    stop.dataset.site = key;
    const mark = element('b');
    mark.setAttribute('aria-hidden', 'true');
    stop.append(mark, row.label);
    stops.append(stop);
    return { row, stop, mark };
  });

  function showStops(found, site, disabled) {
    if (found.includes(choice)) choice = null;
    for (const { row, stop, mark } of stations) {
      const index = found.indexOf(row.key);
      const active = row === site;
      const done = index >= 0;
      const review = done && row.skill;
      stop.classList.toggle('visited', done);
      stop.disabled = !review && (!row.skill || disabled);
      if (active) stop.setAttribute('aria-current', 'step');
      else stop.removeAttribute('aria-current');
      mark.textContent = done ? String(index + 1) : active ? ({ ticket: '←', brief: '↓', radio: '→' })[row.key] : '';
      const label = review ? '回看' + row.label + ' · 第' + (index + 1) + '次调查' :
        row.skill ? '选择' + row.label : done ? '已决定信的去向' : active ? '前往邮筒' : '查完两处后前往邮筒';
      stop.setAttribute('aria-label', label);
      stop.title = label;
    }
  }

  function showCrew(token, site, disabled) {
    const actors = canvas.tokens.placeables.filter(piece => piece.visible && !piece.document.hidden && piece.actor?.visible);
    const skill = site.skill;
    const stamp = JSON.stringify(actors.map(piece => [piece.id, piece.name, piece.actor.img, skill,
      skill && skillRating(piece.actor, skill)]));
    if (stamp !== crew.dataset.stamp) {
      crew.dataset.stamp = stamp;
      crew.replaceChildren(...actors.map(piece => {
        const pick = action('', () => canvas.tokens.get(piece.id)?.control());
        pick.dataset.token = piece.id;
        const name = element('span', piece.name);
        if (skill) name.append(element('small', skill + ' ' + skillRating(piece.actor, skill)));
        const avatar = portrait(piece.actor.img, piece.name);
        avatar.setAttribute('aria-hidden', 'true');
        pick.append(avatar, name);
        return pick;
      }));
    }
    for (const pick of crew.children) {
      pick.setAttribute('aria-pressed', String(pick.dataset.token === token.id));
      pick.disabled = disabled;
    }
  }

  function update(command, scene, token, site, step) {
    target = null;
    if (!enabled) return;
    currentToken = token;
    const hall = game.scenes.get(hallId);
    const found = hall.getFlag(id, 'discovered') || [];
    const platform = game.scenes.get(hall.getFlag(id, 'platform'));
    const ending = endingFor(platform);
    showStops(found, ending ? null : site, command.disabled);
    instant.hidden = Boolean(ending) || !site?.skill;
    crew.hidden = Boolean(ending);
    story.hidden = !ending;
    story.disabled = Boolean(command.disabled && !game.paused);
    explore.hidden = !ending || scene !== platform || !site;
    if (ending) {
      // The optional coda reuses the real platform action. Leaving is always
      // the primary choice once the ending is saved.
      const echoes = game.messages.filter(message => message.visible && message.getFlag(id, 'platform') === platform.id);
      const recent = echoes.at(-1);
      const route = found.map(key => locations.find(item => item.key === key)).filter(item => item?.skill);
      const trail = route.map(item => {
        const roll = stationReceipt(item);
        return roll ? roll.actor + '查' + item.label + '（' + roll.cost + '）' : item.label;
      }).join(' → ');
      showText('本局完成 · ' + ending.title, ending.text, recent
        ? recent.flavor + '　' + recent.content
        : (trail ? trail + ' → ' : '') + '你选择了「' + ending.title + '」。结局已保存。');
      if (!explore.hidden) {
        target = scene.notes.get(site.key);
        explore.textContent = step === 'check' ? '听听' + site.label + '旁的余音' : '走到' + site.label + '旁';
        explore.onclick = command.run;
        explore.disabled = Boolean(command.disabled);
      }
      command.label = '返回大厅';
      command.run = exit;
      command.disabled = Boolean(command.disabled && !game.paused);
      return;
    }
    if (!site) return;
    showCrew(token, site, command.disabled);
    const door = site.door && scene.walls.get(site.door);
    target = step === 'open' && door?.ds === 2 ? doorCenter(door) : scene.notes.get(site.key);
    canvas.requestPaint();
    if (game.paused) {
      showText('调查暂停', '你们暂时停下了脚步。', '继续后从这里接着调查。');
      command.label = '继续调查';
      command.disabled = false;
      command.run = () => game.togglePause(false, { broadcast: true });
      return;
    }
    if (door?.ds === 2 && step === 'open') {
      showText(site.label + '的门锁上了', '你也负责管理这张地图，可以把门解锁。', '解锁后就能前往' + site.label + '。');
      command.label = '解锁' + site.side + '门';
      return;
    }
    if (step === 'check') {
      if (site.skill) {
        const score = Math.min(99, skillRating(token.actor, site.skill));
        const hook = site.key === 'ticket' ? '售票窗后空无一人。玻璃缝里，露出了一角泛黄的车票。' :
          '收音机的电源线早就断了，指针却每隔十三秒就跳一下。';
        const rule = '掷出 1 到 100 点，不超过 ' + score + ' 就成功。失败仍得线索，多用一分钟，不影响结局。';
        const practiced = locations.some(item => item.skill && found.includes(item.key) && stationReceipt(item));
        showText(site.skill + '检定 · ' + token.name, hook,
          practiced ? '骰点 ≤ ' + score + ' 就成功。' : rule, practiced ? rule : '');
        command.label = '掷骰调查';
      } else {
        showText('最后的决定', '车票上的笔迹、收音机里的声音，都指向七年前的许宁。她把信放到邮筒边，久久没有松手。',
          '这次不用掷骰。你来决定信的去向。');
        command.label = '决定信的去向';
      }
      return;
    }
    const last = locations.find(item => item.key === found.at(-1));
    const receipt = last && stationReceipt(last);
    const result = receipt ? receipt.test + ' · ' + receipt.grade : '获得线索';
    const clue = last && (receipt ? receipt.cost + '。' : '') + last.clue;
    if (site.key === 'brief') {
      showText(result, clue, '两条线索齐了。回中央邮筒决定信的去向，或点已查地点回看原票。');
    } else if (last) {
      const replay = receipt?.partner ? '可换人试算这一骰，不改结果。' : '回看这一骰。';
      showText(result, clue, '下一站用' + site.skill + '。点「' + last.label + '」' + replay);
    } else if (step === 'open') {
      showText('第一局 · 零点来信', opening,
        '先看车票，还是先听广播？点站名选地点，点头像选人。跟着橙色按钮查完两处，再去邮筒。');
    } else {
      showText('前往' + site.label, site.skill === '侦查' ? '玻璃后面传来撕票声。' : '广播室里传来一阵电流声。',
        token.name + '还没到。每位调查员都要亲自走近才能掷骰，' + site.skill + '越高越容易成功。');
    }
    command.label = token.name + '走到' + site.label;
  }

  function point(ctx, seconds) {
    if (!enabled || !target || canvas.visibility.active) return;
    const scale = canvas.scenePosition.scale;
    const bounce = seconds == null ? 0 : Math.sin(seconds * 3) * 2;
    ctx.save();
    ctx.translate(target.x, target.y);
    ctx.scale(1 / scale, 1 / scale);
    ctx.strokeStyle = '#ff8d41';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-36, -18, 72, 26, 5);
    ctx.fillStyle = '#24190dd9';
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#ff9e54';
    ctx.translate(0,bounce);
    ctx.beginPath();
    ctx.moveTo(-7, -32);
    ctx.lineTo(7, -32);
    ctx.lineTo(0, -24);
    ctx.fill();
    ctx.restore();
  }
  function clearChoice() {
    if (!choice) return;
    choice = null;
    Hooks.callAll('refreshTableAction');
  }
  return { update, point, clearChoice, choose(key) { choice=key; }, enable: () => setEnabled(true),
    get choice() { return choice; }, get active() { return enabled; } };
}
