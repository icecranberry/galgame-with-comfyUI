import { Hooks } from './core.js';
import { element } from './applications.js';
import { leaveWindow } from './transitions.js';

const ranks = { critical:'大成功', extreme:'极难成功', hard:'困难成功', regular:'通过', failure:'失败', fumble:'大失败' };
const modes = { advantage:'优势', disadvantage:'劣势', bonus:'奖励骰' };
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
let sound;
let tail = Promise.resolve();
let pending = 0;
let cancel;

// Snapshot after notifying a saved roll. Later throws must not delay its feedback.
export const currentDicePresentation = () => tail;

// Read only evaluated terms. Keep discarded faces (e.g. advantage), but never
// derive a face from a modified total or evaluate a formula a second time.
function faces(roll, check) {
  if (!roll.evaluated || !Number.isFinite(roll.total)) return [];
  const dice = roll.dice;
  if (check?.mode === 'bonus' && check.dice === 'd100') {
    const [tens, units] = dice;
    if (tens?.faces !== 10 || units?.faces !== 10) return [];
    return tens.results.map(({result}, i) => ({
      sides:100, value:(result - 1) * 10 + units.total, tensOnly:i < tens.results.length - 1
    }));
  }
  return dice.flatMap(die => die.results.map(row => ({sides:die.faces, value:row.result})));
}

function describe(roll, check, actor, flavor) {
  const pool = faces(roll, check);
  if (!pool.length) return;
  const counts = new Map();
  for (const {sides} of pool) counts.set(sides, (counts.get(sides) || 0) + 1);
  const type = check?.dice?.toUpperCase() || [...counts].map(([size,n]) => (n > 1 ? n : '') + 'D' + size).join(' + ');
  const title = [actor, check?.displaySkill || check?.skill || flavor, modes[check?.mode]].filter(Boolean).join(' · ');
  if (!check) {
    const expression = String(roll.result ?? '');
    const score = expression && expression !== String(roll.total) && expression.length <= 11
      ? expression + ' = ' + roll.total : String(roll.total);
    const values = pool.length > 1 && pool.length <= 6 ? pool.map(d => d.value).join(' / ') + '　' : '';
    return {pool, type, title, score, detail:values + roll.formula};
  }
  const d20 = check.dice === 'd20';
  const modifier = check.modifier || 0;
  const score = d20 && modifier
    ? check.value + (modifier > 0 ? ' + ' : ' − ') + Math.abs(modifier) + ' = ' + check.total
    : String(check.total);
  const threshold = d20 ? '难度 ' + check.target : '目标 ≤ ' + check.target;
  const candidates = modes[check.mode] ? pool.map(d => d.value).join(' / ') + '　' : '';
  const grade = !check.success && !['failure','fumble'].includes(check.rank) ? '未达难度' : ranks[check.rank];
  return { pool, type, title, score, detail:candidates + threshold, grade, rank:check.rank };
}

export function installDiceTray(port) {
  // The parent owns audio settings. No roll, label or audio URL crosses this port.
  sound = cue => port.postMessage({diceCue:cue});
  Hooks.on('createChatMessage', message => {
    if (!message.visible || message.blind || message.getFlag('linshe','keeperTurn')) return;
    if (message.speaker?.scene && message.speaker.scene !== canvas.scene?.id) return;
    if (!message._source.rolls?.length) return;
    if (Hooks.call('linsheShowMessageDice', message) === false) return;
    const check = message.getFlag('linshe','check') || message.getFlag('linshe','resolution')?.check;
    const actor = message.speaker?.alias;
    // A compound message may contain a check, damage and multiple saving throws.
    // Present only new messages and keep long batches from stalling the table.
    for (const [i,roll] of message.rolls.entries()) {
      if (pending >= 5) break;
      const card = describe(roll, i === 0 ? check : null, actor, message.flavor);
      if (card) enqueue(card, i > 0);
    }
  });
  Hooks.on('canvasReady', () => cancel?.());
  document.addEventListener('visibilitychange', () => { if (document.hidden) cancel?.(); });
}

// Map checks have no chat message. Their callers wait outside the save queue so
// a choice dialog cannot overtake the throw, even if the player skips it.
export function showSkillDice(name, check, roll, automated = false) {
  return enqueue(describe(roll, check, name), automated);
}

export function showKeeperDice({total, threshold, grade, actor, label}) {
  return enqueue({
    pool:[{sides:100, value:total}], type:'D100', title:actor + ' · ' + label,
    score:String(total), detail:'目标 ≤ ' + threshold, grade
  });
}

function enqueue(card, fast) {
  if (!card || document.hidden) return;
  if (game.settings.get('linshe', 'quickPlay')) {
    // Some quest rolls don't create chat messages. Keep their complete result
    // readable, including the threshold, even when there is no presentation.
    ui.notifications.info([card.title, card.type, card.score, card.detail, card.grade].filter(Boolean).join(' · '),
      { scene: canvas.scene?.id });
    return;
  }
  const scene = canvas.scene;
  const rate = fast ? 2.5 : pending ? 1.8 : 1;
  pending++;
  tail = tail.then(() => {
    if (canvas.scene === scene && !document.hidden) return present(card, rate);
  }).catch(error => console.warn('骰子演出失败', error)).finally(() => { pending--; });
  return tail;
}

async function present(card, rate) {
  const tray = element('dialog', undefined, 'survey-roll');
  tray.setAttribute('aria-label', '掷骰');
  const stage = element('div', undefined, 'roll-stage');
  stage.setAttribute('aria-hidden','true');
  const ticket = element('div', undefined, 'roll-ticket');
  ticket.setAttribute('role','status');
  const label = element('div', undefined, 'roll-heading');
  label.append(element('b',card.type), element('span',card.title || '掷骰'));
  const result = element('div', undefined, 'roll-reading');
  const skip = element('button','跳过动画','roll-skip');
  tray.append(stage, label, ticket, skip);
  const controller = new AbortController();
  const {signal} = controller;
  const stopped = new Promise(resolve => signal.addEventListener('abort', resolve, {once:true}));
  let dismissed = false;
  const closed = new Promise(resolve => {
    cancel = () => { dismissed = true; resolve(); };
  });
  let shown = false;
  const advance = () => shown ? cancel?.() : controller.abort();
  tray.onclick = advance;
  tray.oncancel = event => { event.preventDefault(); advance(); };
  const reveal = () => {
    if (shown || dismissed) return;
    shown = true;
    result.append(element('strong',card.score),element('small',card.detail));
    ticket.append(result);
    if (card.grade) ticket.append(element('b',card.grade,'roll-grade'));
    tray.classList.add('landed');
    skip.textContent = '收起';
    if (card.rank === 'fumble') sound('fumble');
    if (['critical','extreme'].includes(card.rank)) sound('critical');
  };
  document.body.append(tray);
  let timer;
  try {
    tray.showModal();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // Use the same lazy-loaded bundle as the narrative game. Limit the wait
      // for unsupported renderers or a lost context independently of the roll.
      const play = import('../vendor/dice-3d.js').then(() => !signal.aborted &&
        window.TrpgDice3D.playPool(stage,card.pool,signal,reveal,speed => sound(speed),{playbackRate:rate}));
      timer = setTimeout(() => controller.abort(), 4800);
      await Promise.race([play.catch(() => false), stopped, closed]);
      clearTimeout(timer);
    }
    if (!dismissed) {
      reveal();
      await Promise.race([sleep(rate === 1 ? 1150 : 580), closed]);
    }
  } finally {
    clearTimeout(timer);
    dismissed = true;
    cancel = null;
    await leaveWindow(tray);
    controller.abort();
    tray.close();
    tray.remove();
  }
}
