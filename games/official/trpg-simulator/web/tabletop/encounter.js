import { Hooks, Roll, randomID } from './core.js';
import { element, action } from './applications.js';
import { cast, glow, radiance } from './radiance.js';
import { templateTest, templateTypes } from './grid.js';
import { conditions, health, resolveHealth, usesCoC7 } from './coc-encounter.js';
import { checkModes, difficultyKeys, difficultyLabels, fixedDice, skillChoices, skillName } from './check-rules.js';

const labels = { hit: '伤害', heal: '治疗', miss: '未命中' };
const busy = new WeakSet();

// Keep the HP, defeat marker and private roll receipt in one world revision.
// Only the standalone investigator system defines the numeric HP used here.
async function adjudicate(combat, turn, round, targets, type, formula, test, kind, preset) {
  if (busy.has(combat)) return;
  if (!targets.length) throw new Error('请先选择目标');
  const batch = targets.map(target => ({ target, token:target.token, actor:target.actor }));
  if (new Set(batch.map(e => e.actor)).size !== batch.length) throw new Error('有多个棋子共用同一角色，请只选其中一个');
  busy.add(combat);
  const user = game.userId, options = { encounter:combat.id };
  let message, check, checkRoll;
  const intent = type;
  try {
    await game.commit(async () => {
      if (!game.user.isGM || game.system.id !== 'linshe' || game.linshe.campaign || game.combat !== combat ||
          game.paused || combat.round !== round || combat.combatant !== turn || turn.isDefeated ||
          !Object.hasOwn(labels,type)) throw new Error('当前不能结算，请检查行动者和暂停状态');
      for (const { target,token,actor } of batch) {
        if (target.token !== token || !token || target.actor !== actor || !actor || token.parent !== canvas.scene ||
            combat.combatants.get(target.id) !== target || !token.object?.visible || actor.getFlag('linshe','managed') ||
            !Number.isSafeInteger(actor._source.system?.hp)) throw new Error('请核对目标和生命值');
      }
      const data = turn.actor?.getRollData();
      if (preset && !presets(turn.actor).some(item => JSON.stringify(item) === JSON.stringify(preset))) {
        throw new Error('动作已变更，请重新选择');
      }
      let summary = preset ? Handlebars.escapeExpression(preset.name) + ' · ' : '';
      if (test) {
        Roll.parse(formula,data);
        const { roll,content,...details } = await turn.actor.rollSkill(test.skill,{ ...test,create:false,notify:false });
        check = details;
        checkRoll = roll;
        summary += Handlebars.escapeExpression(check.displaySkill ?? check.skill)+' · '+content+'　';
        if (!check.success) type = 'miss';
      }
      const roll = type === 'miss' ? null : await new Roll(formula,data).evaluate();
      const lines = [];
      for (const item of batch) {
        const { target,actor } = item;
        const before = actor._source.system.hp;
        const damage = type === 'hit' ? game.system.api.resolveDamage(actor,kind,roll.total) : null;
        const value = damage?.value ?? roll?.total ?? 0;
        if (!Number.isSafeInteger(value) || value < 0) throw new Error('结算值必须是非负整数');
        const after = type === 'hit' ? Math.min(before,Math.max(0,before-value)) : before+value;
        if (!Number.isSafeInteger(after)) throw new Error('结果超出数值范围');
        item.record = { combat:combat.id,scene:combat.scene,from:turn.tokenId,to:target.tokenId,
          intent,type,before,after,round,check,damage,action:preset?.name };
        lines.push(Handlebars.escapeExpression(target.name)+' · '+(check && !check.success ? labels[intent]+'未生效' : labels[type])+
          (roll ? ' '+(damage?.kind ? Handlebars.escapeExpression(breakdown(damage)) : value)+'　生命 '+before+' → '+after : ''));
        if (after !== before) {
          item.changes = { 'system.hp':after };
          if ((before<=0)!==(after<=0)) item.status = { defeated:after<=0 };
        }
      }
      const records = batch.map(item => item.record);
      message = new CONFIG.ChatMessage.documentClass({
        author:user,timestamp:Date.now(),whisper:[user],speaker:{ alias:turn.name,scene:combat.scene,token:turn.tokenId },
        rolls:[checkRoll,roll].filter(Boolean).map(die => die.toJSON()),
        flags:{ linshe:{ resolution:records[0], ...(records.length>1 && { resolutions:records }) } },
        content:'第 '+round+' 轮 · '+summary+lines.join('　／　'),
      });
      for (const { actor,target,changes,status } of batch) {
        if (changes && (await actor._preUpdate(changes,options,user) === false ||
            !Hooks.call('preUpdateActor',actor,changes,options,user))) return false;
        if (status && (await target._preUpdate(status,options,user) === false ||
            !Hooks.call('preUpdateCombatant',target,status,options,user))) return false;
      }
      if (await message._preCreate(message.toObject(),options,user) === false ||
          !Hooks.call('preCreateChatMessage',message,message.toObject(),options,user)) return false;
      for (const { actor,target,token,changes,status,record } of batch) {
        if (changes && changes['system.hp'] !== record.after || status && status.defeated !== (record.after<=0)) {
          throw new Error('扩展改写了裁定结果，已取消本次结算');
        }
        if (changes) {
          actor.updateSource(changes);
          if (actor.isToken) token.delta.capture(actor);
          else for (const scene of game.scenes) for (const piece of scene.tokens) {
            if (piece.actorId === actor.id) piece.refreshActor();
          }
        }
        if (status) target.updateSource(status);
      }
      game.messages.set(message.id,message);
    });
    if (!message || game.messages.get(message.id) !== message) return;
    for (const { actor,target,changes,status } of batch) {
      if (changes) {
        actor._onUpdate(changes,options,user);
        Hooks.callAll('updateActor',actor,changes,options,user);
      }
      if (status) {
        target._onUpdate(status,options,user);
        Hooks.callAll('updateCombatant',target,status,options,user);
      }
    }
    message._onCreate(options,user);
    Hooks.callAll('createChatMessage',message,options,user);
    if (check) Hooks.callAll('linsheSkillCheck',turn.actor,check,checkRoll);
    canvas.encounter.show(batch.map(item => item.record));
  } finally { busy.delete(combat); }
}

const preferences = new WeakMap();

function breakdown(damage) {
  return damage.label + ' ' + damage.raw + ' · 抗性 ' + damage.resistance + '% → ' + damage.value;
}

function presets(actor) {
  const list = actor?.getFlag('linshe', 'actions');
  return Array.isArray(list) ? list.filter(item => item?.id && typeof item.name === 'string') : [];
}

export function actorActions(body, actor, promptFor, refresh) {
  const types = [...game.system.api.damageTypes].filter(([key]) => /^[a-z][a-z0-9_-]*$/i.test(key));
  const kindNames = ['普通伤害', ...types.map(([, def]) => def.label), '治疗'];
  const kinds = ['', ...types.map(([key]) => key), 'heal'];
  const { ruleset } = actor.system;
  const skills = [['', '无需检定'], ...skillChoices(actor)];
  const modes = checkModes(ruleset);
  const edit = item => promptFor(item ? '编辑动作' : '新增动作', [
    ['name', '动作名称', item?.name],
    ['skill', '检定技能', Math.max(0, skills.findIndex(([name]) => name === skillName(actor, item?.test?.skill))), skills.map(([, label]) => label)],
    ['mode', '检定骰', Math.max(0, modes.findIndex(m => m.dice === item?.test?.dice && m.mode === item?.test?.mode)), modes.map(m => m.label)],
    ['difficulty', '难度', Math.max(0, difficultyKeys.indexOf(item?.test?.difficulty)), difficultyLabels(ruleset)],
    ['kind', '效果类型', Math.max(0, kinds.indexOf(item?.kind)), kindNames],
    ['formula', '效果骰式', item?.formula || '1d6'],
  ], async data => {
    Roll.parse(data.formula, actor.getRollData());
    const record = { id: item?.id || randomID(), name: data.name, kind: kinds[data.kind], formula: data.formula,
      test: data.skill ? { skill: skills[data.skill][0], difficulty: difficultyKeys[data.difficulty],
        mode: modes[data.mode].mode, dice: modes[data.mode].dice } : null };
    const list = presets(actor);
    if (item && !list.some(entry => entry.id === item.id)) throw new Error('动作已移除');
    await actor.setFlag('linshe', 'actions', item ? list.map(entry => entry.id === item.id ? record : entry) : [...list, record]);
    await refresh();
  });
  body.append(element('h3', '遭遇动作'));
  const tools = element('div', undefined, 'status-buttons');
  tools.append(action('新增动作', () => edit()), action('调整抗性', () =>
    promptFor('抗性百分比 · 负值表示易伤', types.map(([key, def]) =>
      ['system.resistances.' + key, def.label, actor._source.system?.resistances?.[key] ?? 0, 'number']), async data => {
      if (Object.values(data).some(n => !Number.isInteger(n) || Math.abs(n) > 100)) throw new Error('请填入 -100 到 100 的整数');
      await actor.update(data);
      await refresh();
    })));
  body.append(tools);
  const stats = types.filter(([key]) => actor.system.resistances?.[key]);
  if (stats.length) body.append(element('small', stats.map(([key, def]) => def.label + ' ' + actor.system.resistances[key] + '%').join('　')));
  for (const item of presets(actor)) {
    const line = element('div', undefined, 'row');
    line.append(element('span', item.name + ' · ' + (kindNames[kinds.indexOf(item.kind)] || '未加载') + ' ' + item.formula),
      action('编辑', () => edit(item)), action('移除', async () => {
        await actor.setFlag('linshe', 'actions', presets(actor).filter(entry => entry.id !== item.id));
        await refresh();
      }));
    body.append(line);
  }
}

function checkControls(actor) {
  const fields = element('fieldset', undefined, 'encounter-check');
  const values = preferences.get(actor) ?? {};
  function choice(label, key, items) {
    const input = element('select');
    input.setAttribute('aria-label', label);
    for (const [value, name] of items) input.add(new Option(name, value));
    if (items.some(([keyValue]) => keyValue === values[key])) input.value = values[key];
    input.onchange = () => { values[key] = input.value; if (actor) preferences.set(actor, values); refresh(); };
    fields.append(input);
    return input;
  }
  const ruleset = actor?.system?.ruleset;
  const locked = fixedDice(ruleset);
  const skill = choice('检定技能', 'skill', [['', '手动裁定'], ...skillChoices(actor)]);
  const dice = choice('检定骰', 'dice', locked ? [[locked, locked.toUpperCase()]] : [['d20','D20'],['d100','D100']]);
  dice.disabled = Boolean(locked);
  const difficulty = choice('检定难度', 'difficulty', difficultyLabels(ruleset).map((label, i) => [difficultyKeys[i], label]));
  const mode = choice('检定方式', 'mode', [['normal','正常'],['advantage','优势'],['disadvantage','劣势']]);
  const hint = element('small');
  fields.append(hint);
  function refresh() {
    dice.hidden = difficulty.hidden = !skill.value;
    mode.hidden = !skill.value || dice.value === 'd100';
    hint.textContent = skill.value ? '检定成功才应用效果，失败不掷效果骰。' : '选择技能可自动检定。';
  }
  refresh();
  return { fields, read: () => skill.value ? {
    skill: skill.value, dice: dice.value, difficulty: difficulty.value, mode: mode.hidden ? 'normal' : mode.value,
  } : null };
}

const cocSelections = new WeakMap();
function cocControls(box,combat,current,round) {
  const choices = combat.turns.filter(t => t.token?.object?.visible && health(t.actor) && t.actor.dealDamage && t.actor.setHp);
  if (!choices.length) return;
  const select = element('select');
  select.name = 'encounterTarget';
  select.setAttribute('aria-label','结算目标');
  const amount = element('input');
  amount.type = 'number';
  amount.min = '1';
  amount.placeholder = '输入点数';
  amount.setAttribute('aria-label','生命变化点数');
  const meter = element('section',undefined,'coc-vitals');
  const title = element('strong'), readout = element('span'), bar = element('progress');
  const states = element('small');
  meter.append(title,readout,bar,states);
  function display() {
    const entry = choices.find(t => t.id===select.value);
    if (!entry) return;
    const hp = health(entry.actor);
    title.textContent = entry.name;
    readout.textContent = '生命 '+hp.value+' / '+hp.max;
    bar.max = hp.max;
    bar.value = hp.value;
    states.textContent = conditions(entry.actor).join(' · ');
    states.hidden = !states.textContent;
    meter.classList.toggle('low',hp.value<=hp.max/2);
  }
  for (const t of choices) select.add(new Option(t.name,t.id));
  const remember = () => {
    cocSelections.set(combat,{ current:current.id,round,target:select.value });
    display();
  };
  const pick = (fromMap=false) => {
    const saved = cocSelections.get(combat);
    const previous = !fromMap && saved?.round===round && saved.current===current.id && choices.find(t=>t.id===saved.target);
    const marked = choices.find(t=>t.token.object.isTargeted);
    select.value = (previous || marked || choices.find(t=>t!==current) || current).id;
    remember();
  };
  select.addEventListener('targetsChanged',()=>pick(true));
  select.onchange = remember;
  pick();
  const actions = element('div');
  for (const [type,label] of Object.entries(labels)) actions.append(action(label, async () => {
    if (type!=='miss' && (!Number.isSafeInteger(amount.valueAsNumber) || amount.valueAsNumber<=0)) {
      amount.focus();
      return ui.notifications.warn('请填写正整数');
    }
    const target = combat.combatants.get(select.value);
    for (const b of box.closest('#panel').querySelectorAll('button')) b.disabled = true;
    try { await resolveHealth(combat,current,round,target,type,amount.valueAsNumber); }
    catch (error) { ui.notifications.warn(error.message); }
    finally { if (box.isConnected) game.refresh(); }
  }));
  box.append(select,amount,meter,element('small','单目标 · 克苏鲁七版会计算护甲与伤势，治疗受生命上限约束。'),actions);
}

export function encounterControls(panel, combat) {
  const current = combat.combatant, round = combat.round;
  if (!current || canvas.scene.id !== combat.scene) return;
  const box = element('section', undefined, 'encounter-control');
  const title = element('strong', '行动中　' + current.name);
  box.append(title);
  if (current.token?.object?.visible) box.append(action('定位', () => canvas.focusPoint(current.token.object.center)));
  panel.append(box);
  if (game.linshe.campaign || !game.user.isGM) return;
  if (usesCoC7()) {
    if (!current.isDefeated && !game.paused) cocControls(box,combat,current,round);
    return renderHistory(box,combat);
  }
  if (game.system.id !== 'linshe' || current.isDefeated || game.paused) return;
  const select = element('select');
  select.name = 'encounterTarget';
  select.setAttribute('aria-label', '结算目标');
  const choices = combat.turns.filter(entry => entry.token?.object?.visible && entry.actor);
  if (!choices.length) return;
  const picked = choices.find(entry => entry.token.object.isTargeted) ?? choices.find(entry => entry !== current) ?? current;
  for (const entry of choices) select.add(new Option(entry.name + ' · 生命 ' + entry.actor.system.hp, entry.id));
  select.value = picked.id;
  const group = element('option');
  group.value = '@targets';
  const selected = () => choices.filter(entry => entry.token?.object?.isTargeted && entry.token.object.visible);
  function refreshGroup() {
    const members = selected();
    group.textContent = '全部标记 · '+members.length+' 人';
    if (members.length>1) {
      if (!select.contains(group)) select.prepend(group);
      select.value = group.value;
    } else {
      group.remove();
      if (members.length) select.value = members[0].id;
    }
    updateNames();
  }
  function targets() {
    return select.value === group.value ? selected() : [combat.combatants.get(select.value)].filter(Boolean);
  }
  const names = element('small',undefined,'encounter-names');
  function updateNames() {
    const multi = select.value === group.value;
    names.textContent = multi ? '共用一次掷骰 · '+targets().map(t=>t.name).join('、') : 'Shift 多选地图目标可批量结算';
  }
  select.onchange = updateNames;
  select.addEventListener('targetsChanged',refreshGroup);
  refreshGroup();
  const area = element('select');
  area.setAttribute('aria-label','按模板选择目标');
  area.add(new Option('范围选人',''));
  for (const [index,template] of canvas.scene.templates.contents.entries()) {
    area.add(new Option((index+1)+' · '+(templateTypes[template.t] || template.t)+' '+Number(template.distance).toFixed(1)+canvas.grid.units,template.id));
  }
  area.add(new Option('清除标记','clear'));
  area.onchange = () => {
    const template = canvas.scene.templates.get(area.value);
    area.value = '';
    if (!template) return game.user.updateTokenTargets([]);
    const contains = templateTest(template,canvas.grid);
    const matches = choices.filter(entry => entry.token?.object?.visible && contains(entry.token.object.center));
    game.user.updateTokenTargets(matches.map(entry=>entry.tokenId));
    refreshGroup();
    if (!matches.length) {
      select.selectedIndex = -1;
      names.textContent = '模板内没有可结算的棋子，请另选目标。';
    }
  };
  const amount = element('input');
  amount.setAttribute('aria-label', '数值或骰式');
  amount.placeholder = '数值或骰式';
  const checks = checkControls(current.actor);
  const kind = element('select');
  kind.setAttribute('aria-label','伤害类型');
  kind.add(new Option('普通伤害', ''));
  for (const [id, def] of game.system.api.damageTypes) kind.add(new Option(def.label, id));
  const quick = element('section', undefined, 'quick-actions');
  for (const item of presets(current.actor)) {
    const healing = item.kind === 'heal';
    const def = game.system.api.damageTypes.get(item.kind);
    const button = action('', async () => {
      try {
        await adjudicate(combat, current, round, targets(), healing ? 'heal' : 'hit', item.formula, item.test, item.kind, item);
      } catch (error) { ui.notifications.warn(error.message); }
    });
    button.disabled = Boolean(item.kind && !healing && !def);
    button.style.setProperty('--accent', healing ? '#63ffcd' : def?.color || '#ffbb8e');
    const skill = item.test ? skillName(current.actor, item.test.skill) + ' · ' : '';
    button.append(element('strong', item.name), element('small', skill +
      (healing ? '治疗' : def?.label ?? (item.kind ? '类型未加载' : '伤害')) + ' ' + item.formula));
    quick.append(button);
  }
  const actions = element('div');
  for (const [key, label] of Object.entries(labels)) actions.append(action(label, async () => {
    if (key !== 'miss' && !amount.value.trim()) return amount.focus();
    try { await adjudicate(combat, current, round, targets(), key, amount.value.trim(), key === 'miss' ? null : checks.read(), kind.value); }
    catch (error) { ui.notifications.warn(error.message); }
  }));
  box.append(select,area,names);
  if (quick.children.length) box.append(quick);
  box.append(checks.fields, amount, kind, actions);
  renderHistory(box,combat);
}

function renderHistory(box,combat) {
  const history = game.messages.contents.filter(m => m.visible && m._source.author === game.userId &&
    m.getFlag('linshe','resolution')?.combat === combat.id);
  const last = history.at(-1);
  if (last) {
    const record = last.getFlag('linshe','resolution');
    const result = element('output', undefined, 'encounter-result ' + record.type);
    const check = record.check;
    if (typeof check?.dice === 'string') result.append(element('b', check.dice.toUpperCase() + '　' + check.total + ' / ' + check.target),
      element('span', (check.displaySkill ?? check.skill) + (check.success ? '通过' : '失败')));
    const records = last.getFlag('linshe','resolutions');
    result.append(element('small','第 '+record.round+' 轮'+(record.action ? ' · '+record.action : '')));
    for (const r of Array.isArray(records) ? records.filter(Boolean) : [record]) {
      const name = combat.getCombatantByToken(r.to)?.name ?? '目标';
      result.append(element('small',name+'　'+(r.type === 'miss' ? (check ? labels[r.intent]+'未生效' : labels.miss) :
        '生命 '+r.before+' → '+r.after)+(r.damage?.kind ? ' · '+breakdown(r.damage) : '')));
    }
    box.append(result);
    const archive = element('details',undefined,'encounter-history');
    archive.append(element('summary','行动回放 · '+history.length+' 条'));
    archive.append(element('small','按棋子当前位置播放光效，不改动数值。'));
    for (const message of history.reverse()) {
      const first = message.getFlag('linshe','resolution');
      const entries = message.getFlag('linshe','resolutions');
      const list = Array.isArray(entries) ? entries.filter(Boolean) : [first];
      const source = combat.getCombatantByToken(first.from)?.name || '行动者';
      const label = list.map(r => combat.getCombatantByToken(r.to)?.name || '已移除').join('、');
      const button = action('▷ 第 '+first.round+' 轮 · '+source+' → '+label+' · '+(first.action || labels[first.type]),async () => {
        const scene = canvas.scene;
        const live = list.filter(r => r.scene === scene.id && canvas.tokens.get(r.to)?.visible);
        if (!live.length) return ui.notifications.warn('当前场景没有可见目标');
        const points = [...new Set([first.from,...live.map(r=>r.to)])].map(id=>canvas.tokens.get(id))
          .filter(t=>t?.visible).map(t=>t.displayCenter);
        if (await canvas.framePath(points) && canvas.scene === scene && game.combat === combat && !busy.has(combat)) {
          canvas.encounter.show(live,{ replay:true });
        }
      });
      archive.append(button);
    }
    box.append(archive);
  }
}

export class EncounterAnimation {
  events = [];
  get event() { return this.events[0]; }
  show(receipts,{ replay=false }={}) {
    const start = performance.now();
    this.events = [];
    for (const receipt of Array.isArray(receipts) ? receipts : [receipts]) {
      if (receipt.scene !== canvas.scene.id || !Object.hasOwn(labels,receipt.type)) continue;
      this.events.push({ ...receipt, start });
      if (!replay) Hooks.callAll('linsheCombatResolution', receipt);
    }
    canvas.paint();
  }
  // Put the spill and trail below fog, walls, token portraits and labels.
  illuminate(ctx, scale) {
    for (const event of this.events) this.illuminateOne(ctx,scale,event);
  }
  illuminateOne(ctx,scale,event) {
    if (!event || !canvas.environment.cycle || event.scene !== canvas.scene.id) return;
    const t = (performance.now() - event.start) / 1500;
    const target = canvas.tokens.get(event.to);
    if (t >= .78 || !target?.visible) return;
    const source = canvas.tokens.get(event.from);
    const dest = target.displayCenter;
    const color = this.colorOf(event);
    const kind = event.damage?.kind;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const trail = kind === 'storm' && this.events.length>1 ? .56 : .32;
    if (t < trail && source?.visible && source !== target && !canvas.visibility.active) {
      cast(ctx, source.displayCenter, dest, scale, kind, color, t / trail);
    }
    if (t > .22 && event.type !== 'miss') {
      const u = (t - .22) / .56;
      const radius = Math.min(target.w, target.h) * .47 + (64 + 72 * Math.sqrt(u)) / scale;
      ctx.translate(dest.x, dest.y);
      const strength = Math.sin(Math.PI * Math.sqrt(u)) * (1 - u);
      glow(ctx, 0, 0, radius, color, strength);
      const style = kind === 'echo' || event.damage?.value === 0 ? 'wave' :
        event.type === 'heal' || kind === 'fire' ? 'vortex' : 'sunburst';
      radiance(ctx, style, color, radius, u * 4, strength);
    }
    ctx.restore();
  }
  colorOf({ type, damage }) {
    return /^#[\da-f]{6}$/i.test(damage?.color) ? damage.color :
      { hit: '#ff855e', heal: '#63ffcd', miss: '#b2ceef' }[type];
  }
  paint(ctx, scale) {
    const active = game.combat?.combatant;
    const token = active?.token?.parent === canvas.scene && active.token.object;
    const now = performance.now();
    const motion = canvas.environment.cycle;
    if (usesCoC7() && game.user.isGM && game.combat?.started && game.combat.scene===canvas.scene.id) {
      for (const participant of game.combat.combatants) {
        const piece = participant.token?.object;
        if (!piece?.visible || participant.isDefeated) continue;
        const hp = health(participant.actor);
        if (!hp) continue;
        const ratio = Math.clamp(hp.value/hp.max,0,1);
        const { x,y } = piece.displayCenter;
        const radius = Math.min(piece.w,piece.h)*.43+3/scale;
        const pulse = motion ? .5+.5*Math.sin(now*.005) : .5;
        ctx.save();
        ctx.translate(x,y);
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#101b2a';
        ctx.lineWidth = 5/scale;
        const start = Math.PI*.08, span = Math.PI*.84;
        ctx.beginPath();
        ctx.arc(0,0,radius,start,start+span);
        ctx.stroke();
        ctx.strokeStyle = ctx.shadowColor = ratio>.5 ? '#80ffd9' : ratio>0 ? '#ff9c5e' : '#ff405d';
        ctx.shadowBlur = ratio>.5 ? 4 : 6+9*pulse;
        ctx.lineWidth = 3/scale;
        ctx.beginPath();
        if (ratio>0) ctx.arc(0,0,radius,start+span*(1-ratio),start+span);
        else {
          ctx.globalAlpha = .5+.5*pulse;
          ctx.arc(0,0,radius,0,Math.PI*2);
        }
        ctx.stroke();
        ctx.restore();
      }
    }
    ctx.save();
    if (token?.visible && !active.isDefeated) {
      const { x, y } = token.displayCenter;
      const phase = motion ? now * .001 : 0;
      const radius = Math.min(token.w, token.h) * .44 + 9 / scale;
      ctx.lineWidth = 2 / scale;
      ctx.strokeStyle = '#95ffdf';
      ctx.shadowColor = '#4afac8';
      ctx.shadowBlur = 8;
      for (let i = 0; i < 4; i++) {
        const a = phase + i * Math.PI / 2;
        ctx.beginPath();
        ctx.arc(x, y, radius, a, a + 1.07);
        ctx.stroke();
      }
    }
    ctx.restore();
    if (!this.events.length) return;
    this.events = this.events.filter(e => now-e.start<1500 && e.scene === canvas.scene.id && canvas.tokens.get(e.to)?.visible);
    for (const event of this.events) this.paintOne(ctx,scale,event,now,motion);
  }
  paintOne(ctx,scale,event,now,motion) {
    const { to, type, before, after, start } = event;
    const b = canvas.tokens.get(to);
    const t = (now - start) / 1500;
    const color = this.colorOf(event);
    const dest = b.displayCenter;
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 12;
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    if (t >= .22 || !motion) {
      const p = motion ? Math.max(0, (t - .22) / .78) : .25;
      ctx.translate(dest.x, dest.y);
      ctx.scale(1 / scale, 1 / scale);
      ctx.globalAlpha = Math.min(1, (1 - p) * 3);
      if (motion && type !== 'miss' && p < .55) {
        ctx.save();
        const kind = event.damage?.kind;
        const u = p / .55;
        ctx.globalAlpha = 1 - u;
        ctx.lineWidth = 2;
        if (kind === 'echo' || type === 'heal' || event.damage?.value === 0) {
          for (let ring = 0; ring < 3; ring++) {
            const phase = u * 1.5 - ring * .25;
            if (phase < 0 || phase > 1) continue;
            ctx.globalAlpha = 1 - phase;
            ctx.beginPath();
            ctx.arc(0, 0, 18 + Math.sqrt(phase) * 59, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        const count = kind === 'frost' ? 6 : kind === 'storm' ? 8 : 18;
        ctx.globalAlpha = 1 - u;
        for (let i = 0; i < count; i++) {
          const r = 14 + Math.sqrt(p) * (57 + i % 5 * 9);
          const size = 14 * (1 - u);
          ctx.rotate(2 * Math.PI / count);
          ctx.beginPath();
          ctx.moveTo(r, 0);
          if (kind === 'storm') {
            ctx.lineTo(r + size, -8);
            ctx.lineTo(r + size * .75, 3);
            ctx.lineTo(r + size * 2, -6);
          } else if (kind === 'frost') {
            ctx.lineTo(r + size * 2, 0);
            ctx.moveTo(r + size * 1.5, -size * .6);
            ctx.lineTo(r + size * .8, 0);
            ctx.lineTo(r + size * 1.5, size * .6);
          } else if (kind === 'fire') {
            ctx.quadraticCurveTo(r + size, -10, r + size * 2, 0);
          } else if (type === 'heal') {
            ctx.lineTo(r + size, 0);
            ctx.moveTo(r + size / 2, -size / 2);
            ctx.lineTo(r + size / 2, size / 2);
          } else ctx.lineTo(r + size, 0);
          ctx.stroke();
        }
        ctx.restore();
      }
      const resisted = event.damage?.raw > 0 && event.damage.value === 0;
      const text = type === 'miss' ? (event.check ? '未生效' : labels.miss) : resisted ? '抵消' : (after > before ? '+' : '') + (after - before);
      ctx.font = 'bold 26px system-ui';
      ctx.textAlign = 'center';
      ctx.strokeStyle = '#0a1520';
      ctx.lineWidth = 5;
      ctx.fillStyle = color;
      const y = -Math.min(b.w, b.h) * scale / 2 - 15 - 42 * Math.sqrt(p);
      ctx.strokeText(text, 0, y);
      ctx.fillText(text, 0, y);
    }
    ctx.restore();
  }
}
