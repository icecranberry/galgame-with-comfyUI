import { Hooks, Roll } from './core.js';
import { mountFolio, story } from './folio.js';
import { resources as spellResources, slotAt } from './spell-resources.js';
import { npcControls,installNpcTurns,installExploration } from './npc-turn.js';
import { startingPolicy } from './npc-memory.js';
import { partyTravel } from './party-travel.js';
import { action, element, ApplicationV2, DocumentSheetV2 } from './applications.js';
import { sceneData } from './world.js';
import { playlists } from './media.js';
import { richText } from './text.js';
import { parseMacroCommand, registerHotbar } from './macros.js';
import { renderCards } from './cards.js';
import { weightedRows } from './roll-tables.js';
import { drawingTools } from './shapes.js';
import { packagePlan } from './packages.js';
import { dndSkills, ruleName } from './rules-zh.js';
import { cocDescription, dndAbilities, entryName, entryType, localizeCocCheck, packTitle } from './sheet-zh.js';
import { guideTitle, isGuide, showCocGuide, topicTitle } from './coc-guide.js';
import { packageName, packageDescription } from './package-zh.js';
import { conditions } from './weather.js';
import { daylight } from './daylight.js';
import { previewLight } from './lighting.js';
import { lightStyles } from './radiance.js';
import { transitions } from './transitions.js';
import { atmospheres, effectSettings } from './scene-effects.js';
import { propKinds } from './model-scenery.js';
import { encounterControls, actorActions } from './encounter.js';
import { checkModes, difficultyKeys, difficultyLabels, initiativeFormula, skillChoices } from './check-rules.js';
import { initiative, usesCoC7, resolving, health, conditions as actorConditions } from './coc-encounter.js';

function row(...nodes) {
  const line = element('div', undefined, 'row');
  line.append(...nodes);
  return line;
}

function onSubmit(form, handler) {
  const button = form.querySelector(':scope > button');
  button.type = 'button';
  form.onkeydown = event => {
    if (event.key !== 'Enter' || event.isComposing || event.target.tagName !== 'INPUT') return;
    event.preventDefault();
    button.click();
  };
  button.onclick = async () => {
    if (form.reportValidity && !form.reportValidity()) return;
    button.disabled = true;
    try { await handler(); } finally { button.disabled = false; }
  };
}

function editor(fields, save) {
  const form = element('form', undefined, 'editor');
  for (const [name, label, value, type = 'text'] of fields) {
    const field = element('label', label);
    const choices = Array.isArray(type);
    const input = element(choices ? 'select' : type === 'textarea' ? 'textarea' : 'input');
    if (choices) {
      type.forEach((text, index) => input.add(new Option(text, index)));
    } else if (type !== 'textarea') input.type = type;
    if (type === 'number') input.step = 'any';
    input.name = name;
    if (type === 'checkbox') {
      field.classList.add('check');
      input.checked = Boolean(value);
    } else input.value = value ?? '';
    input.required = ['name', 'text'].includes(name);
    field.append(input);
    if (['img', 'background.src'].includes(name)) {
      field.append(action('选择图片', () => new FilePicker({ type: 'image', callback: path => { input.value = path; } }).browse()));
    }
    if (name === 'path') {
      input.required = true;
      field.append(action('选择音频', () => new FilePicker({ type: 'audio', callback: path => { input.value = path; } }).browse()));
    }
    form.append(field);
  }
  const button = element('button', '保存', 'primary');
  form.append(button);
  onSubmit(form, async () => {
    const values = {};
    for (const input of form.elements) {
      if (!input.name) continue;
      if (input.type === 'checkbox') values[input.name] = input.checked;
      else if (input.tagName === 'SELECT') values[input.name] = Number(input.value);
      else values[input.name] = input.type === 'number' ? input.valueAsNumber : input.value.trim();
    }
    await save(values);
  });
  return form;
}

function promptFor(title, fields, submit) {
  const dialog = new ApplicationV2({ window: { title } });
  dialog._renderHTML = () => editor(fields, async values => {
    await submit(values);
    await dialog.close();
  });
  return dialog.render(true);
}

function timedEffect(actor, refresh, inEncounter = false) {
  const battle = game.combat?.started ? game.combat : null;
  const fifth = actor.system.ruleset === 'dnd5e';
  const source = fifth ? 'skillModifiers' : 'skills';
  const choices = [['生命', 'hp'], ['理智', 'san'], ['魔力', 'mp']];
  for (const [name, value] of Object.entries(actor.system[source] || {})) {
    if (Number.isInteger(value) && !name.includes('.')) choices.push(['技能 · ' + name, source + '.' + name]);
  }
  const units = battle ? ['秒', '轮', '回合'] : ['秒'];
  return promptFor('添加限时效果 · ' + actor.name, [
    ['name', '名称'], ['attribute', '临时调整', inEncounter && choices.length > 3 ? 3 : 0, choices.map(pair => pair[0])],
    ['amount', '增减值', inEncounter && !fifth ? 10 : 1, 'number'],
    ['duration', '持续时长', inEncounter ? 1 : 60, 'number'],
    ['unit', '单位', inEncounter ? 1 : 0, units],
  ], async ({ name, attribute, amount, duration, unit }) => {
    if (!Number.isSafeInteger(duration) || duration < 1 || !Number.isSafeInteger(amount) || !amount) {
      throw new Error('增减值须为非零整数，时长须为正整数');
    }
    if (unit && (!battle || battle !== game.combat || !battle.started)) throw new Error('遭遇已变更，请重新设置效果');
    const key = 'system.' + choices[attribute][1];
    const clock = ['seconds', 'rounds', 'turns'][unit];
    await actor.createEmbeddedDocuments('ActiveEffect', [{ name, duration: { [clock]: duration },
      changes: [{ key, mode: CONST.ACTIVE_EFFECT_MODES.ADD, value: amount }] }]);
    await refresh?.();
  });
}

// The 6.x portrait and advancement parts depend on additional host templates.
// Keep the system's actual Actor and derived data, with a local sheet for play.
export class QuickCharacterSheet extends DocumentSheetV2 {
  get title() { return this.actor.name + ' · 邻舍简表'; }
  _renderHTML() {
    const actor = this.actor;
    const { attributes, abilities, skills } = actor.system;
    const body = element('div',undefined,'quick-character');
    const profile = actor.items.filter(item => ['class','subclass','race','background'].includes(item.type))
      .map(item => ruleName('dnd5e', item.name) + (item.type === 'class' && item.system.levels ? ` ${item.system.levels} 级` : ''));
    if (profile.length) body.append(element('small',profile.join(' · ')));
    const hp = attributes.hp;
    const readout = element('div',undefined,'quick-stats');
    for (const [label,value] of [['生命',hp.value + ' / ' + hp.max],['护甲等级',attributes.ac.value],['熟练加值',attributes.prof]]) {
      const stat = element('div',label);
      stat.append(element('strong',value ?? '—'));
      readout.append(stat);
    }
    const checkButton = (label, bonus) => {
      const mod = bonus.signedString();
      return action(label + ' ' + mod, async () => {
        const roll = new Roll('1d20' + mod);
        await roll.toMessage({ speaker:ChatMessage.getSpeaker({actor}), flavor:label + '检定' });
        ui.notifications.info(label + '检定 · ' + roll.total);
      });
    };
    const checks = element('div',undefined,'quick-checks');
    const fields = [['name','姓名',actor.name],['system.attributes.hp.value','生命',hp.value,'number'],
      ['system.attributes.hp.max','生命上限',hp.max,'number']];
    for (const [key,label] of Object.entries(dndAbilities)) {
      const ability = abilities[key];
      if (!Number.isFinite(ability?.mod)) continue;
      fields.push(['system.abilities.' + key + '.value',label,ability.value,'number']);
      checks.append(checkButton(label, ability.mod));
    }
    body.append(readout,element('small','基础属性检定 · 1d20 加调整值'),checks);
    const skillChecks = element('div', undefined, 'quick-checks');
    for (const [key, label] of Object.entries(dndSkills)) {
      const skill = skills?.[key];
      if (!Number.isFinite(skill?.total)) continue;
      const button = checkButton(label, skill.total);
      button.title = `${dndAbilities[skill.ability] || '属性'} · ${skill.value >= 2 ? '专精' : skill.value >= 1 ? '熟练' : '普通'}`;
      skillChecks.append(button);
    }
    if (skillChecks.childElementCount) {
      const details = element('details');
      details.append(element('summary', '技能检定 · 1d20 加技能总值'), skillChecks);
      body.append(details);
    }
    if (!this.isEditable) {
      const slots = [];
      for (let level = 1; level <= 9; level++) {
        const {value, max} = slotAt(actor, level);
        if (max) slots.push(`${level} 环 ${value}/${max}`);
      }
      if (slots.length) body.append(element('p', '法术位　' + slots.join(' · ')));
      const focus = actor.getFlag('linshe', 'focusSpell');
      if (focus) body.append(element('p', '专注　' + focus));
      appendInventory(body, actor);
      return body;
    }
    const form = editor(fields,async changes => {
      await actor.update(changes);
      await this.render();
    });
    for (const input of form.querySelectorAll('input[type=number]')) {
      input.step = '1';
      input.min = '0';
      input.required = true;
    }
    body.append(form);
    if (game.user.isGM && this.isEditable) body.append(spellResources(actor,()=>this.render()));
    return body;
  }
}

function appendCharacterFeatures(body, build) {
  const notes = Array.isArray(build?.features) ? build.features.filter(note => typeof note === 'string' && note) : [];
  if (!notes.length) return;
  const { feats, spells } = build.training || {};
  const heading = build.allocation ? `职业模板 · ${notes[0]}` : [
    '种族与职业特性', Array.isArray(feats) && feats.length && `${feats.length} 项专长`,
    Array.isArray(spells) && spells.length && `${spells.length} 个法术`,
  ].filter(Boolean).join(' · ');
  const points = build.allocation ? notes.slice(1, 3).join(' · ') : '';
  const descriptions = build.allocation ? notes.slice(3) : notes;
  const section = element(descriptions.length ? 'details' : 'div', undefined, 'character-features');
  const label = element(descriptions.length ? 'summary' : 'div', heading);
  if (points) label.append(element('small', points));
  section.append(label);
  for (const note of descriptions) section.append(element('p', note));
  body.append(section);
}

function appendInventory(body, actor, refresh) {
  const items = actor.items.filter(item => item.visible);
  if (!items.length && !refresh) return;
  body.append(element('h3', '随身物品'));
  for (const item of items) {
    const line = row(action(item.name, () => item.sheet.render(true), 'inventory-link'));
    if (Number.isFinite(item.system?.quantity)) line.append(element('small', '× ' + item.system.quantity));
    if (refresh) line.append(action('移除', async () => { await item.delete(); refresh(); }));
    body.append(line);
  }
  if (refresh) body.append(action('添加物品', () => promptFor('添加物品', [['name', '物品名称']], async data => {
    await actor.createEmbeddedDocuments('Item', [{ ...data, type: 'gear' }]);
    refresh();
  })));
}

export class RecordSheet extends DocumentSheetV2 {
  get title() { return isGuide(this.document.pack, this.document.name) ? guideTitle : super.title; }
  _journal({ pageId, edit = false }) {
    const entry = this.document.documentName === 'JournalEntryPage' ? this.document.parent : this.document;
    const editable = game.linshe.creating && this.isEditable;
    const body = element('div', undefined, 'journal-pages');
    const pages = entry.pages.filter(page => page.visible).sort((a, b) => (a.sort || 0) - (b.sort || 0));
    const page = pages.find(item => item.id === pageId) || pages[0];
    if (page && isGuide(entry.pack, entry.name)) {
      showCocGuide(body, pages, page, id => this.render({ pageId:id }), () => richText(page.text?.content, { secrets:game.linshe.creating }));
      return body;
    }
    const nav = element('nav');
    for (const item of pages) {
      const tab = action(item.name, () => this.render({ pageId: item.id }));
      tab.setAttribute('aria-pressed', item === page);
      nav.append(tab);
    }
    if (pages.length > 1 || editable) body.append(nav);
    else if (page && page.name !== entry.name) body.append(element('small', page.name, 'journal-location'));
    if (edit && editable && page) {
      const fields = [['name', '页标题', page.name]];
      if (page.type === 'image') fields.push(['src', '图片地址', page.src]);
      else fields.push(['text.content', '正文', page.text?.content, 'textarea']);
      body.append(editor(fields, async changes => {
        await page.update(changes);
        await this.render({ pageId: page.id });
      }));
      return body;
    }
    if (page?.type === 'image') {
      const image = element('img');
      image.src = page.src;
      image.alt = page.name;
      body.append(image);
    } else if (page) body.append(richText(page.text?.content, { secrets: game.linshe.creating }));
    else if (!editable) body.append(element('small', '暂无可阅读的内容。'));
    if (editable) {
      const controls = element('nav');
      if (page && ['text', 'image'].includes(page.type)) controls.append(action('编辑本页', () => this.render({ pageId: page.id, edit: true })));
      const add = async data => {
        const [created] = await entry.createEmbeddedDocuments('JournalEntryPage', [{ ...data, sort: (pages.at(-1)?.sort || 0) + 1000 }]);
        if (created) await this.render({ pageId: created.id });
      };
      controls.append(action('添加文字页', () => promptFor('添加文字页', [['name', '页标题'], ['text', '正文', '', 'textarea']], data =>
        add({ name: data.name, type: 'text', text: { content: data.text, format: 1 } }))),
      action('添加图片页', () => new FilePicker({ type: 'image', callback: src => add({ name: '图片 ' + (pages.length + 1), type: 'image', src }) }).browse()),
      action('修改标题', () => promptFor('修改标题', [['name', '日志标题', entry.name]], async data => {
        await entry.update(data);
        await this.close();
      })));
      body.append(controls, element('small', '正文支持 [[/r 1d20+3]] 和 @UUID[文档编号]{显示名称}。'));
    }
    return body;
  }
  _renderHTML(_context, options) {
    const doc = this.document;
    if (doc.documentName === 'JournalEntry') return this._journal(options);
    if (doc.documentName === 'JournalEntryPage' && doc.parent) return this._journal({pageId: doc.id, ...options});
    const isActor = doc.documentName === 'Actor';
    const body = element('div');
    if (doc.documentName === 'Item') body.classList.add('case-item');
    const readonly = !this.isEditable;
    if (readonly && isActor) {
      body.classList.add('actor-reader');
      const summary = element('div', undefined, 'actor-readout');
      const portrait = game.linshe.performer(doc.id)?.standing || doc.img;
      if (portrait) {
        const image = element('img');
        image.alt = '';
        image.onerror = () => image.remove();
        image.src = portrait;
        summary.append(image);
      }
      for (const [key,label] of [['hp','生命'],['san','理智'],['mp','魔力']]) {
        const value = doc.system?.[key] ?? doc.system?.attribs?.[key] ?? doc.system?.attributes?.[key];
        if (!Number.isFinite(value?.value ?? value)) continue;
        const stat = element('span', label);
        stat.append(element('b', value?.value ?? value));
        summary.append(stat);
      }
      if (summary.childElementCount) body.append(summary);
    }
    if (isActor && game.system.id === 'linshe' && ['coc7', 'dnd5e'].includes(doc.system.ruleset)) {
      const { build, ruleset } = doc.system;
      const role = build?.name && build.name !== doc.name && !doc.name.startsWith(build.name+'（') && build.name;
      const subclass = build?.training?.subclass;
      const profile = [packageName(ruleset), role, build?.ancestry, build?.occupation,
        typeof subclass === 'string' && subclass, build?.level && `${build.level} 级`];
      body.append(element('p', profile.filter(Boolean).join(' · ')));
      if (typeof build?.background === 'string' && build.background.trim()) {
        body.append(element('p', `背景 · ${build.background.slice(0, 500)}`));
      }
      appendCharacterFeatures(body, build);
    }
    if (isActor && doc.isToken && !readonly) {
      body.append(element('p', '独立棋子 · ' + (doc.token.name || doc.name)));
      body.append(action('恢复角色模板', async () => {
        if (!await foundry.applications.api.DialogV2.confirm({ window: { title: '恢复角色模板' },
          content: '清除这枚棋子的独立数值、物品和效果，恢复为当前角色模板？' })) return;
        await doc.token.delta.restore();
        await this.render();
      }));
    }
    if (readonly && !isActor) {
      body.append(element('p', typeof doc.text === 'string' ? doc.text : doc.name));
      return body;
    }
    if (!readonly) body.append(this._recordForm());
    if (isActor) this._actorDetails(body, doc, readonly);
    return body;
  }
  _recordForm() {
    const doc = this.document;
    const water = doc.documentName === 'Scene' ? doc.regions.contents : [];
    const fields = [['name', '名称', doc.name]];
    const isActor = doc.documentName === 'Actor';
    if (isActor && game.user.isGM) fields.push(['img', '头像素材路径', doc.img]);
    if (isActor && game.system.id === 'linshe') {
      for (const [key, label] of [['hp', '生命'], ['san', '理智'], ['mp', '魔力']]) {
        fields.push([`system.${key}`, label, doc._source.system?.[key] ?? 0, 'number']);
      }
    }
    if (doc.documentName === 'Scene') fields.push(
      ['background.src', '背景素材路径', doc.background?.src],
      ['flags.linshe.transition', '入场演出', doc.getFlag('linshe', 'transition') ?? 0, transitions],
      ['flags.linshe.caption', '章节副标题（公开）', doc.getFlag('linshe', 'caption')],
      ['flags.linshe.fxMode', '场景特效', doc.getFlag('linshe','fxMode') ?? 0, atmospheres],
      ...effectSettings.map(([key,label,value,min,max,unit]) =>
        ['flags.linshe.'+key, `${label}（${min}–${max}${unit}）`, doc.getFlag('linshe',key) ?? value, 'number']),
      ['width', '场景宽度', doc.width, 'number'], ['height', '场景高度', doc.height, 'number'],
      ['grid.type', '网格类型', doc.grid?.type ?? 1, ['无网格', '方格', '六边形 · 奇行错位', '六边形 · 偶行错位', '六边形 · 奇列错位', '六边形 · 偶列错位']],
      ['grid.size', '网格像素', doc.grid?.size ?? 80, 'number'],
      ['grid.distance', '每格距离', doc.grid?.distance ?? 1.5, 'number'], ['grid.units', '单位', doc.grid?.units || '米'],
      ['tokenVision', '按棋子视野显示地图', doc.tokenVision, 'checkbox'],
      ['flags.linshe.lightVision', '暗处缩短视野，亮区仍受墙壁和视距限制', doc.getFlag('linshe', 'lightVision'), 'checkbox'],
      ['fog.exploration', '记住已探索区域', doc.fog?.exploration !== false, 'checkbox'],
      ['flags.linshe.visionRange', '视野距离（' + (doc.grid?.units || '米') + '）', doc.getFlag('linshe', 'visionRange') || 9, 'number']
    );
    if (water.length) fields.push(['flags.linshe.fxWater','沙盘水面区域',
      water.findIndex(r => r.id === doc.getFlag('linshe','fxWater'))+1, ['沿用场景',...water.map(r=>r.name)]]);
    const form = editor(fields, async values => {
      if (water.length) values['flags.linshe.fxWater'] = water[values['flags.linshe.fxWater']-1]?.id ?? null;
      if ('grid.size' in values && !(values['grid.size'] >= 10 && values['grid.size'] <= 500)) throw new Error('网格尺寸应在 10 到 500 之间');
      for (const [key,label,,min,max] of effectSettings) {
        const value = values['flags.linshe.' + key];
        if (value !== undefined && !(value >= min && value <= max)) throw new Error(`${label}应在 ${min} 到 ${max} 之间`);
      }
      if ('grid.distance' in values && !(values['grid.distance'] > 0)) throw new Error('每格距离必须大于零');
      if ('width' in values && ![values.width, values.height].every(n => Number.isInteger(n) && n >= 100 && n <= 50000)) throw new Error('场景宽高应在 100 到 50000 像素之间');
      if ('flags.linshe.visionRange' in values && !(values['flags.linshe.visionRange'] > 0)) throw new Error('视野距离必须大于零');
      await doc.update(values);
      await this.close();
    });
    if (doc.documentName === 'Scene') {
      const details = element('details',undefined,'character-features');
      details.append(element('summary','特效强度、范围与时长'));
      form.elements.namedItem('flags.linshe.fxMode').parentElement.after(details);
      for (const [key] of effectSettings) details.append(form.elements.namedItem('flags.linshe.'+key).parentElement);
      if (water.length) details.append(form.elements.namedItem('flags.linshe.fxWater').parentElement);
    }
    return form;
  }
  _actorDetails(body, doc, readonly) {
    if (typeof doc.rollSkill === 'function' && game.system.id === 'linshe') {
      const { ruleset } = doc.system;
      const modes = checkModes(ruleset);
      body.append(element('h3', '自由检定'));
      if (ruleset === 'coc7') body.append(element('small', '掷百分骰，结果不超过目标就成功。比如技能值 60，普通、困难、极难的目标分别是 60、30、12。'));
      if (ruleset === 'dnd5e') body.append(element('small', '掷二十面骰，加上技能旁的修正值，达到难度就成功。优势掷两颗取高，劣势取低。'));
      if (game.linshe.campaign) body.append(element('small', '自由检定记录在桌面消息中。剧情判定请返回原跑团处理。'));
      const options = element('div', undefined, 'status-buttons');
      const mode = element('select'), difficulty = element('select');
      mode.setAttribute('aria-label', '骰型');
      difficulty.setAttribute('aria-label', '难度');
      modes.forEach(({ label }, index) => mode.add(new Option(label, index)));
      mode.disabled = modes.length === 1;
      difficultyLabels(ruleset).forEach((label, index) => difficulty.add(new Option(label, difficultyKeys[index])));
      options.append(mode, difficulty);
      const checks = element('div', undefined, 'status-buttons');
      const available = game.system.api.canAct(doc);
      for (const [skill, label] of skillChoices(doc, true)) {
        const button = action(label, async () => {
          const choice = skill === '理智' ? { dice: 'd100', mode: 'normal' } : modes[mode.selectedIndex];
          try {
            const result = await doc.rollSkill(skill, { difficulty: difficulty.value, dice: choice.dice, mode: choice.mode });
            ui.notifications.info(result.displaySkill + ' · ' + result.content);
          } catch (error) { ui.notifications.warn(error.message); }
        });
        button.disabled = !available;
        checks.append(button);
      }
      if (!available) body.append(element('small', '这名角色当前无法行动。'));
      body.append(options, checks);
      if (ruleset === 'dnd5e') body.append(element('small', '恐怖故事另用百分骰检定理智。普通、困难、极难分别取当前理智、半数和五分之一。'));
      if (!game.linshe.campaign && game.user.isGM && !readonly) {
        actorActions(body, doc, promptFor, () => this.render());
      }
    }
    if (doc.effects.size || !readonly) body.append(element('h3', '状态与效果'));
    for (const effect of doc.effects) {
      const line = row(element('span', effect.name || '效果'), element('small', effect.disabled ? '停用' : effect.duration.label));
      if (!readonly && game.linshe.creating) line.append(action('移除', async () => { await effect.delete(); await this.render(); }));
      body.append(line);
    }
    if (!readonly && game.linshe.creating) {
      const statuses = element('div', undefined, 'status-buttons');
      for (const status of Object.values(CONFIG.statusEffects)) {
        const button = action(game.i18n.localize(status.name || status.label || status.id), async () => {
          await doc.toggleStatusEffect(status.id);
          await this.render();
        });
        button.setAttribute('aria-pressed', doc.statuses.has(status.id));
        statuses.append(button);
      }
      body.append(statuses);
      if (game.system.id === 'linshe') body.append(action('添加限时效果', () => timedEffect(doc, () => this.render())));
    }
    appendInventory(body, doc, readonly ? null : () => this.render());
  }
}

function actors(panel) {
  canvas.investigation.directory(panel);
  const header = element('header', undefined, 'directory-header');
  if (game.linshe.creating) panel.append(header);
  const cast = game.linshe.castActor;
  if (cast) header.append(action('邀请酒馆角色', () => cast(), 'primary'));
  if (game.linshe.creating && game.user.can('ACTOR_CREATE')) header.append(action('新建角色', () => {
    const types = game.documentTypes.Actor || [];
    const fields = [['name', '角色名称'], ['img', '头像素材路径']];
    if (types.length > 1) fields.splice(1, 0, ['type', '角色类型', 0, types.map(type => {
      const key = 'TYPES.Actor.' + type;
      return game.i18n.has(key) ? game.i18n.localize(key) : type;
    })]);
    return promptFor('新建角色', fields, data => Actor.create({ ...data, type: types[data.type ?? 0] || 'investigator',
      system: game.system.id === 'linshe' ? { hp: 10, san: 50, mp: 10 } : {} }));
  }, cast ? '' : 'primary'));
  for (const actor of game.actors) {
    if (!actor.visible) continue;
    const open = action('', () => actor.sheet.render(true), 'actor-entry');
    if (actor.img) {
      const image = element('img');
      image.alt = '';
      image.src = actor.img;
      image.onerror = () => image.remove();
      open.append(image);
    }
    open.append(element('strong', actor.name));
    const line = row(open);
    line.classList.add('actor-row', 'directory-item', 'actor');
    line.dataset.entryId = line.dataset.documentId = actor.id;
    line.draggable = game.linshe.creating;
    line.ondragstart = event => event.dataTransfer.setData('text/plain', JSON.stringify(actor.toDragData()));
    if (game.linshe.creating) line.append(action('放上地图', async () => {
      const size = canvas.grid.size;
      const index = canvas.scene.tokens.size;
      const token = await actor.getTokenDocument({ x: (2 + index % 8 * 2) * size, y: (3 + Math.floor(index / 8) * 2) * size });
      await canvas.scene.createEmbeddedDocuments('Token', [token.toObject()]);
    }));
    if (game.linshe.creating && !game.linshe.campaign) {
      if (cast) line.append(action(game.linshe.performer(actor.id) ? '更换扮演者' : '酒馆选角', () => cast(actor.id)));
      const player = game.users.find(user => !user.isGM && user.character === actor);
      const editable = player?.getFlag('linshe', 'editableActor') === actor.id;
      line.append(action(player ? player.name + (editable ? ' · 可编辑' : ' · 只读') : '分配席位', () =>
        promptFor('分配玩家席位', [['name', '玩家名称', player?.name ?? actor.name],
          ['edit', '允许玩家修改此角色的名称、规则数据和随身物品', editable, 'checkbox']], data => {
          const editableActor = data.edit ? actor.id : null;
          if (player) return player.update({ name: data.name, 'flags.linshe.editableActor': editableActor });
          return User.create({ name: data.name, role: 1, character: actor.id, hotbar: {}, flags: { linshe: { editableActor } } });
        })));
    }
    panel.append(line);
    if (game.system.id === 'linshe') {
      const { hp, san, mp } = actor.system || {};
      const stats = Object.entries({ 生命: hp, 理智: san, 魔力: mp }).filter(([, value]) => Number.isFinite(value));
      if (stats.length) {
        const summary = element('small', undefined, 'actor-stats');
        for (const [label, value] of stats) {
          const stat = element('span', label + ' ');
          stat.append(element('b', value));
          summary.append(stat);
        }
        panel.append(summary);
      }
    }
  }
  if (!game.actors.size) panel.append(element('p', game.linshe.creating ? '创建角色后，可将棋子放上地图。点棋子下方的名字查看角色卡。' : '队伍中暂无角色。'));
  if (!game.linshe.creating) return;
  const footer = element('footer', undefined, 'directory-footer status-buttons');
  footer.onclick = event => {
    const button = event.target.closest('[data-action]');
    if (button) ui.actors.options.actions[button.dataset.action]?.call(ui.actors, event, button);
  };
  panel.append(footer);
  Hooks.callAll('renderActorDirectory', ui.actors, panel, {}, {});
}

function soundEditor(doc, area) {
  const scene = canvas.scene;
  const mode = doc?.walls === false ? (doc.muffledEffect?.type === 'lowpass' ? 1 : 2) : 0;
  return promptFor('环境音', [
    ['name', '声源名称', doc?.name || '环境音'], ['path', '音频路径', doc?.path],
    ['radius', '半径（' + canvas.grid.units + '）', doc?.radius ?? area?.radius, 'number'],
    ['volume', '音量（0 到 1）', doc?.volume ?? .6, 'number'],
    ['mode', '墙与关闭的门', mode, ['完全隔音', '隔墙变闷', '声音穿透']],
    ['reverb', '混响（0 到 1）', doc?.reverb ?? 0, 'number'],
    ['angle', '发声角度 °', doc?.angle ?? 360, 'number'],
    ['rotation', '朝向 °（0 向下）', doc?.rotation ?? 0, 'number'],
    ['min', '开启暗度 %', (doc?.darkness?.min ?? 0) * 100, 'number'],
    ['max', '关闭暗度上限 %', (doc?.darkness?.max ?? 1) * 100, 'number'],
    ['easing', '距离越远音量越低', doc?.easing !== false, 'checkbox'],
    ['repeat', '循环播放', doc?.repeat !== false, 'checkbox'],
  ], async data => {
    if (!(data.radius > 0 && data.volume >= 0 && data.volume <= 1)) throw new Error('半径必须为正数，音量须在 0 到 1 之间');
    if (!(data.reverb >= 0 && data.reverb <= 1 && data.angle > 0 && data.angle <= 360 && Number.isFinite(data.rotation) &&
        data.min >= 0 && data.max <= 100 && data.min <= data.max)) throw new Error('请检查混响强度、角度和暗度范围');
    data.walls = data.mode === 0;
    data.muffledEffect = data.mode === 1 ? { type: 'lowpass', intensity: doc?.muffledEffect?.intensity ?? 6 } : null;
    data.darkness = { min: data.min / 100, max: data.max / 100 };
    delete data.mode;
    delete data.min;
    delete data.max;
    if (doc) return doc.update(data);
    return scene.createEmbeddedDocuments('AmbientSound', [{ ...area, ...data }]);
  });
}

function regionEditor(region, area) {
  const scene = region?.scene ?? canvas.scene;
  const notify = region?.behaviors.find(doc => doc.type === 'linshe.notify');
  const portal = region?.behaviors.find(doc => doc.type === 'linshe.portal');
  const pause = region?.behaviors.find(doc => doc.type === 'pauseGame');
  const triggers = { tokenEnter: '进入区域', tokenExit: '离开区域', tokenMoveWithin: '在区域内移动',
    tokenTurnStart: '行动开始', tokenTurnEnd: '行动结束', tokenRoundStart: '新一轮开始', tokenRoundEnd: '本轮结束' };
  const destinations = game.linshe.campaign ? [] : game.scenes.contents.flatMap(entry =>
    entry.regions.filter(other => other !== region && other.center && !other.hidden));
  const fields = [
    ['name', '区域名称', region?.name],
    ['trigger', '提示时机', Math.max(0, Object.keys(triggers).indexOf(notify?.system.events.values().next().value)), Object.values(triggers)],
    ['message', '给棋子操作者的提示（可留空）', notify?.system.message ?? region?.getFlag('linshe', 'message')],
    ['suppressWeather', '遮挡天气效果', region?.behaviors.some(b => b.type === 'suppressWeather' && !b.disabled), 'checkbox'],
  ];
  const hasBox = !region || region.shapes?.some(shape=>shape.type==='rectangle' && !shape.hole);
  if (hasBox) fields.splice(1,0,
    ['prop', '环境动效', Object.keys(propKinds).indexOf(region?.getFlag('linshe','fxProp'))+1, ['无', ...Object.values(propKinds)]],
    ['flip', '水平翻转动效', region?.getFlag('linshe','fxFlip'), 'checkbox']);
  if (!game.linshe.campaign) fields.push(['target', '进入后请守秘人确认传送到',
    destinations.findIndex(other => other.uuid === portal?.system.destination) + 1,
    ['不传送', ...destinations.map(other => other.scene.name + ' · ' + other.name)]],
    ['pause', '玩家棋子进入后暂停桌面', Boolean(pause && !pause.disabled), 'checkbox']);
  return promptFor('触发区域', fields, async data => {
    const behaviors = region?.behaviors.filter(row => row !== notify && row !== portal && row !== pause).map(row => row.toObject()) || [];
    const roofs = behaviors.filter(row => row.type === 'suppressWeather');
    if (!data.suppressWeather) {
      for (const roof of roofs) roof.disabled = true;
    } else if (!roofs.length) {
      behaviors.push({ _id: foundry.utils.randomID(), type: 'suppressWeather', name: '遮挡天气效果', system: {}, disabled: false });
    } else if (roofs.every(roof => roof.disabled)) roofs[0].disabled = false;
    if (data.pause || pause) behaviors.push({ ...(pause?.toObject() ?? { _id: foundry.utils.randomID(), type: 'pauseGame', name: '暂停', system: {} }),
      disabled: !data.pause });
    if (data.message) behaviors.push({ _id: notify?.id ?? foundry.utils.randomID(), type: 'linshe.notify', name: '提示',
      system: { message: data.message, events: [Object.keys(triggers)[data.trigger]] } });
    if (data.target) behaviors.push({ _id: portal?.id ?? foundry.utils.randomID(), type: 'linshe.portal', name: '传送',
      system: { destination: destinations[data.target - 1].uuid } });
    const changes = { name:data.name, behaviors };
    if (hasBox && (data.prop || region?.getFlag('linshe','fxProp'))) {
      changes.flags = { linshe:{ fxProp:Object.keys(propKinds)[data.prop-1] ?? null, fxFlip:!!data.prop && data.flip } };
    }
    if (region) return region.update({ ...changes, 'flags.linshe.-=message': null });
    return scene.createEmbeddedDocuments('Region', [{ ...changes, shapes: [{ ...area, type: 'rectangle' }] }]);
  });
}

function lightEditor(doc, area) {
  const scene = doc?.parent ?? canvas.scene;
  const token = doc?.documentName === 'Token';
  const config = (token ? doc.light : doc?.config) ?? {};
  const dim = config.dim ?? area?.radius ?? canvas.grid.distance * 4;
  const types = Object.keys(lightStyles);
  const animation = config.animation?.type || '';
  if (!types.includes(animation)) types.push(animation);
  const fields = [
    ['color', '光色', config.color ?? '#ffb95f', 'color'],
    ['type', '动态效果', types.indexOf(animation), types.map(key => Object.hasOwn(lightStyles, key) ? lightStyles[key] : key)],
    ['bright', '亮区半径 · ' + canvas.grid.units, config.bright ?? +(dim * .28).toFixed(1), 'number'],
    ['dim', '总半径 · ' + canvas.grid.units, dim, 'number'],
    ['alpha', '色彩强度 %', Math.round((config.alpha ?? .5) * 100), 'number'],
    ['speed', '动画速度 0–10', config.animation?.speed ?? 4, 'number'],
    ['intensity', '动画强度 0–10', config.animation?.intensity ?? 5, 'number'],
    ['reverse', '反向播放', config.animation?.reverse, 'checkbox'],
    ['angle', '光束夹角 °', config.angle ?? 360, 'number'],
    ['rotation', '朝向 °（0 向下）', doc?.rotation ?? 0, 'number'],
    ['min', '开启暗度 %', (config.darkness?.min ?? 0) * 100, 'number'],
    ['max', '关闭暗度上限 %', (config.darkness?.max ?? 1) * 100, 'number'],
    ['negative', '吸收光线', config.negative || config.luminosity < 0, 'checkbox'],
    ['walls', '墙壁遮光', (doc?.walls ?? config.walls) !== false, 'checkbox'],
  ];
  if (!token) fields.unshift(['name', '灯具名称', doc?.name || '场景灯']);
  const dialog = new ApplicationV2({ window: { title: token ? doc.name + ' · 随身灯' : '场景光源' } });
  dialog._renderHTML = () => {
    const form = editor(fields, async data => {
      if (data.dim < data.bright || data.max < data.min) {
        return ui.notifications.warn('总半径不能小于亮区半径，暗度上限不能低于开启暗度。');
      }
      const light = { bright: data.bright, dim: data.dim, color: data.color, alpha: data.alpha / 100,
        angle: data.angle, negative: data.negative, walls: data.walls,
        darkness: { min: data.min / 100, max: data.max / 100 },
        animation: { type: types[data.type], speed: data.speed, intensity: data.intensity, reverse: data.reverse } };
      if (config.luminosity < 0 && !data.negative) light.luminosity = Math.abs(config.luminosity);
      const changes = token ? { light, rotation: data.rotation } :
        { name: data.name, config: light, rotation: data.rotation, walls: data.walls };
      if (doc) await doc.update(changes);
      else await scene.createEmbeddedDocuments('AmbientLight', [{ x: area.x, y: area.y, ...changes }]);
      await dialog.close();
    });
    form.classList.add('light-editor');
    for (const input of form.querySelectorAll('input[type=number]')) {
      input.required = true;
      if (input.name !== 'rotation') input.min = input.name === 'angle' ? 1 : 0;
      if (['alpha', 'min', 'max'].includes(input.name)) input.max = 100;
      if (input.name === 'angle') input.max = 360;
      if (['speed', 'intensity'].includes(input.name)) input.max = 10;
    }
    previewLight(form, types, doc?.id);
    if (token && doc.light) form.append(action('卸下随身灯', async () => {
      await doc.update({ '-=light': null });
      await dialog.close();
    }));
    return form;
  };
  return dialog.render(true);
}

function atmospherePanel(scene) {
  const group = element('section', undefined, 'atmosphere');
  const level = element('output');
  const weather = element('select');
  weather.setAttribute('aria-label', '天气');
  for (const [key, text] of Object.entries(conditions)) weather.add(new Option(text, key));
  if (scene.weather && !Object.hasOwn(conditions, scene.weather)) weather.add(new Option(scene.weather, scene.weather));
  weather.value = scene.weather || '';
  weather.onchange = () => scene.update({ weather: weather.value });
  const range = element('input');
  range.type = 'range';
  range.setAttribute('aria-label', '场景暗度');
  const display = n => {
    range.value = Math.round(n * 100);
    level.textContent = '暗度 ' + range.value + '%';
  };
  display(canvas.environment.darknessLevel);
  const save = async n => {
    try { await scene.update({ 'environment.darknessLevel': n }); }
    catch (err) {
      if (scene === canvas.scene) canvas.environment.preview(canvas.environment.darknessLevelSource);
      throw err;
    }
  };
  range.oninput = () => {
    display(range.valueAsNumber / 100);
    canvas.environment.preview(range.valueAsNumber / 100);
  };
  range.onchange = () => save(range.valueAsNumber / 100);
  const presets = element('div');
  for (const [text, value] of [['日光', 0], ['黄昏', .42], ['月夜', .75], ['深夜', 1]]) {
    presets.append(action(text, async () => {
      display(value);
      if (await canvas.effects.animateDarkness(value, 900) && canvas.scene === scene) await save(value);
    }));
  }
  group.append(row(level, weather), range, presets);
  if (!game.linshe.campaign && game.user.isGM) {
    const auto=daylight(scene);
    const mode=element('select');
    mode.setAttribute('aria-label','昼夜变化');
    for (const name of ['手动光照与天气','随时间变化光照','随时间变化光照与天气']) mode.add(new Option(name));
    mode.selectedIndex=auto ? scene.flags.linshe.forecast ? 2 : 1 : 0;
    mode.onchange=()=>scene.update({'flags.linshe.daylight':mode.selectedIndex>0,'flags.linshe.forecast':mode.selectedIndex===2});
    group.prepend(mode);
    if (auto) {
      range.disabled=true;
      presets.hidden=true;
      weather.disabled=!!scene.flags.linshe.forecast;
      weather.value=auto.weather;
      group.append(element('small',auto.phase+' · '+(conditions[auto.weather] ?? auto.weather)+' · 进入「遭遇」推进世界时间'));
    }
  }
  return group;
}

function scenes(panel) {
  partyTravel(panel);
  const { plates, pinned } = canvas.weather;
  if (plates?.length) {
    const sceneId = canvas.scene.id;
    const block = element('section', undefined, 'map-plates');
    const choose = id => {
      if (sceneId !== canvas.scene.id) return;
      const selected = game.settings.get('linshe', 'mapPlates');
      if (id) selected[sceneId] = id;
      else delete selected[sceneId];
      return game.settings.set('linshe', 'mapPlates', selected);
    };
    const follow = action('跟随剧情', () => choose(null));
    follow.setAttribute('aria-pressed', String(!pinned));
    block.append(row(element('strong', '地图底图'), follow));
    const gallery = element('div', undefined, 'plate-list');
    plates.forEach(({ id, url }, index) => {
      const label = id === 'builtin' ? '原景' : '画面 ' + (index + (plates[0].id === 'builtin' ? 0 : 1));
      const button = action(label, () => choose(id));
      button.setAttribute('aria-pressed', String(id === pinned?.id));
      const preview = new Image();
      preview.alt = '';
      preview.loading = 'lazy';
      preview.src = url;
      button.prepend(preview);
      gallery.append(button);
    });
    block.append(gallery, element('small', pinned ? '已固定本幕底图，剧情舞台仍显示新画面。' : '点选画面可固定本幕底图。'));
    panel.append(block);
  }
  if (game.linshe.authoring) canvas.investigation.layoutPanel(panel);
  const cue = canvas.weather.direction;
  if (cue) {
    const light = { neutral: '原色', moon: '月光', amber: '暖光', alarm: '警示红光' }[cue.light];
    const summary = row(element('strong', canvas.weather.grade ? '剧情演出 · ' + conditions[canvas.weather.type] + ' / ' + light : '剧情光效已关闭'));
    const target = canvas.weather.focus();
    if (target) summary.append(action('定位 ' + target.name, () => {
      const visible = canvas.weather.focus();
      if (visible) return canvas.focusPoint(visible.displayCenter);
    }));
    panel.append(summary);
  }
  if (game.linshe.creating) panel.append(action('新建场景', () => promptFor('新建场景', [['name', '场景名称']], async data => {
    const scene = await Scene.create(sceneData(data.name));
    await scene.view();
  }), 'primary'));
  for (const scene of game.scenes) {
    const line = row(action(scene.name, () => scene.view()));
    if (scene === canvas.scene) line.classList.add('current');
    if (game.linshe.creating) line.append(action('配置', () => scene.sheet.render(true)), action('激活', () => scene.activate()));
    panel.append(line);
  }
  if (game.linshe.creating) {
    panel.append(atmospherePanel(canvas.scene));
    panel.append(row(action(canvas.visibility.preview ? '退出视野预览' : '预览棋子视野', () => {
      canvas.visibility.preview = !canvas.visibility.preview;
      game.refresh();
    }), action('重置迷雾', () => canvas.fog.reset())));
    if (canvas.scene.walls.some(wall => wall.door)) panel.append(element('small', '选择工具下点击门标记开关，右键上锁或解锁。'));
    for (const [collection, label] of [['tokens', '棋子'], ['lights', '光源'], ['walls', '墙壁'], ['notes', '标注'], ['templates', '范围模板'],
      ['drawings', '绘图'], ['tiles', '图块'], ['regions', '触发区域'], ['sounds', '环境音']]) {
      const docs = canvas.scene[collection];
      if (!docs.size) continue;
      panel.append(element('h3', label));
      docs.contents.forEach((doc, index) => {
        const title = collection === 'templates' ? `${CONST.MEASURED_TEMPLATE_TYPES[doc.t]} · ${doc.distance.toFixed(1)} ${canvas.grid.units}` : doc.name || doc.text;
        const line = row(element('span', title || `${label} ${index + 1}`));
        if (collection === 'regions') line.append(action('行为', () => regionEditor(doc)));
        if (collection === 'tokens' && !doc.getFlag('linshe', 'managed')) {
          line.classList.add('actor-row');
          line.append(action('随身灯', () => lightEditor(doc)));
        }
        if (collection === 'lights') line.append(action('编辑', () => lightEditor(doc)),
          action(doc.hidden ? '开灯' : '关灯', () => doc.update({ hidden: !doc.hidden })));
        if (collection === 'sounds') {
          line.classList.add('sound-row');
          const broadcast = action('广播一次', async () => {
            await canvas.sounds.emitAtPosition(doc.path, doc, doc.radius, doc);
            ui.notifications.info('已向其他窗口发送音效，范围内的角色可听见。');
          });
          broadcast.disabled = Boolean(doc.hidden);
          line.append(action('编辑', () => soundEditor(doc)), broadcast,
            action(doc.hidden ? '取消静音' : '静音', () => doc.update({ hidden: !doc.hidden })));
        }
        if (collection === 'tokens' && doc.baseActor && !doc.baseActor.getFlag('linshe', 'managed')) {
          line.append(action(doc.isLinked ? '改为独立' : '重新关联', async () => {
            if (doc.isLinked) return doc.update({ actorLink: false });
            if (!await foundry.applications.api.DialogV2.confirm({ window: { title: '关联角色' },
              content: '重新与角色共享数据？这枚棋子的独立改动将被清除。' })) return;
            await doc.update({ actorLink: true, '-=delta': null, '-=actorData': null });
          }));
        }
        line.append(action('移除', () => doc.delete()));
        panel.append(line);
      });
    }
  }
}

function journal(panel) {
  if (game.linshe.creating) panel.append(action('新建日志', () => promptFor('新建日志', [['name', '标题'], ['text', '正文', '', 'textarea']], data =>
    JournalEntry.create({ name: data.name, pages: [{ _id: foundry.utils.randomID(), type: 'text', name: data.name, text: { content: data.text, format: 1 } }] })), 'primary'));
  for (const entry of game.journal) {
    if (!entry.visible) continue;
    const line = row(action(entry.name, () => entry.sheet.render(true)));
    if (game.linshe.creating) line.append(action('标到地图', () => {
      canvas.pendingNote = entry.id;
      canvas.tool = 'note';
      ui.notifications.info('点击地图放置日志，切回选择工具后点标记即可阅读');
    }));
    if (game.linshe.creating && !game.linshe.campaign) {
      const shared = entry.ownership?.default >= 2;
      line.append(action(shared ? '收回' : '公开', () => entry.update({ 'ownership.default': shared ? 0 : 2 })));
    }
    panel.append(line);
  }
}

let startingCombat = false;
async function beginEncounter() {
  if (startingCombat || game.combat || !game.user.isGM) return;
  if (!canvas.tokens.placeables.length) throw Error('请先放置棋子');
  const scene = canvas.scene;
  startingCombat = true;
  try {
    const combatants = [];
    for (const token of [...canvas.tokens.placeables]) {
      if (usesCoC7() && !token.actor?.rollInitiative) continue;
      const entry = { _id:foundry.utils.randomID(),name:token.name,actorId:token.actor?.id,tokenId:token.id,hidden:!!token.document.hidden };
      const npc=startingPolicy(token.document);
      if (npc) entry.flags={linshe:{npc}};
      entry.initiative = usesCoC7() ? await initiative(token.actor,entry) :
        new Roll(initiativeFormula(token.actor),token.actor?.getRollData()).evaluateSync().total;
      combatants.push(entry);
    }
    if (!combatants.length) throw new Error('请先放置可计算先攻的角色棋子');
    if (game.combat || canvas.scene !== scene || combatants.some(t=>!scene.tokens.has(t.tokenId))) throw new Error('遭遇或场景已变化');
    const combat = await Combat.create({ active:true,round:1,turn:0,scene:scene.id,combatants,
      flags:{ linshe:{ skipDefeated:game.system.id==='linshe' && !game.linshe.campaign } } });
    if (combat) Hooks.callAll('combatStart',combat,combat.current);
    return combat;
  } finally { startingCombat = false; }
}

import {beaconControls} from './beacon.js';
import {questControls} from './quests.js';
function combat(panel) {
  canvas.spells.controls(panel);
  beaconControls(panel,element,action);
  questControls(panel,element,action,promptFor,partyTravel);
  const encounter = game.combat;
  const time = game.time.worldTime;
  const timer = row(element('span', '世界时间 · ' + time + ' 秒'));
  const sky=daylight(canvas.scene);
  if (sky) timer.firstChild.textContent=sky.phase+' '+game.time.calendar.format(game.time.components,'time')+' · '+(conditions[sky.weather] ?? sky.weather);
  if (game.user.isGM) timer.append(action('+1 分钟', () => game.time.advance(60)), action('+1 小时', () => game.time.advance(3600)));
  panel.append(timer);
  if (!encounter) {
    panel.append(element('p', '从当前场景的棋子建立先攻顺序。'));
    if (game.user.isGM) panel.append(action('开始遭遇', () => beginEncounter().catch(e=>ui.notifications.warn(e.message)), 'primary'));
    return;
  }
  panel.append(element('h3', `第 ${encounter.round} 轮`));
  encounterControls(panel, encounter);
  const tracker=element('ol',undefined,'combat-tracker directory-list');
  panel.append(tracker);
  for (const participant of encounter.turns) {
    const value = participant.initiative;
    const score = usesCoC7() && Number.isFinite(value) && !Number.isInteger(value) ? value.toFixed(2) : value;
    const entry=element('li',undefined,'combatant');
    entry.dataset.combatantId=participant.id;
    const name=element('span',participant.name,'token-name');
    const image=element('img',undefined,'token-image');
    image.alt='';
    const src=participant.img || participant.token?.texture?.src || participant.actor?.img;
    if (src) image.src=src;
    else image.hidden=true;
    image.onerror=()=>{image.hidden=true;};
    name.prepend(image);
    const initiativeScore=element('strong',undefined,'token-initiative');
    initiativeScore.append(element('span',score));
    const controls=element('div',undefined,'combatant-controls');
    const line = row(name, initiativeScore);
    if (game.user.isGM && usesCoC7() && health(participant.actor)) {
      const hp = health(participant.actor);
      line.append(element('small','生命 '+hp.value+'/'+hp.max));
    }
    if (game.user.isGM) controls.append(action('重投', () => encounter.rollInitiative(participant.id).catch(e=>ui.notifications.warn(e.message))),
      action(participant.defeated ? '恢复' : '退场', () => participant.update({ defeated: !participant.defeated })));
    if (participant.defeated) line.classList.add('defeated');
    if (participant === encounter.combatant) {
      line.classList.add('current');
      entry.classList.add('active');
    }
    if (game.linshe.creating && !game.linshe.campaign && game.system.id === 'linshe' && participant.actor && encounter.started) {
      controls.append(action('效果', () => timedEffect(participant.actor, null, true)));
    }
    line.append(controls);
    tracker.append(entry);
    entry.append(line);
    npcControls(entry,encounter,participant);
    if (usesCoC7() && game.user.isGM) {
      const states = actorConditions(participant.actor);
      if (states.length) entry.append(element('small',states.join(' · '),'coc-conditions'));
    }
    if (participant.actor?.isOwner) {
      const effects = participant.actor.appliedEffects.filter(effect => effect.isTemporary);
      for (const effect of effects) {
        const chip = row(element('small', effect.name + ' · 剩余 ' + effect.duration.label));
        chip.classList.add('effect-chip');
        if (game.linshe.creating && effect.parent === participant.actor && game.system.id === 'linshe' && !game.linshe.campaign) {
          chip.append(action('解除', () => effect.update({ disabled: true })));
        }
        entry.append(chip);
      }
    }
  }
  if (game.user.isGM) panel.append(row(action('上一位', () => encounter.previousTurn()), action('下一位', () => encounter.nextTurn(), 'primary'), action('结束遭遇', () => encounter.endCombat())));
  if (resolving.has(encounter)) for (const b of panel.querySelectorAll('button')) b.disabled = true;
}

function chat(panel) {
  for (const message of game.messages) {
    if (!message.visible) continue;
    const article = element('article', undefined, 'chat-message');
    article.dataset.messageId = message.id;
    article.append(element('strong', message.speaker?.alias || message.author.name));
    const turn = message.getFlag('linshe','keeperTurn');
    if (turn?.action) article.append(element('p',turn.action,'keeper-action'));
    const story = message.getFlag('linshe','story');
    if (typeof story === 'string' && game.users.get(message._source.author)?.isGM) {
      const ruling = message.getFlag('linshe','ruling');
      if (ruling) article.append(element('small', '裁定时 · ' + ruling, 'keeper-ruling'));
      article.append(element('p', story, 'keeper-story'));
    }
    if (message.whisper?.length) article.append(element('small', message.blind ? ' · 暗骰' : ' · 私密'));
    const isRoll = Boolean(message._source.rolls?.length);
    if (message.flavor) {
      const flavor = richText(message.flavor, { card: isRoll, scene: message.speaker?.scene });
      if (message.flags.CoC7?.load?.as === 'CoC7Check') localizeCocCheck(flavor);
      flavor.className = 'flavor-text';
      article.append(flavor);
    }
    const cardType = message.flags.CoC7?.load?.as;
    const groupCard = game.system.id === 'CoC7' && game.users.get(message._source.author)?.isGM &&
      ['CoC7ChatCombinedMessage','CoC7ChatOpposedMessage','CoC7Check'].includes(cardType) && cardType;
    if (groupCard) article.classList.add('group-message');
    const body = richText(message.content, { card: isRoll, groupCard, scene: message.speaker?.scene,
      speakerToken: message.author.isGM && message.speaker?.token });
    body.classList.add('message-content');
    if (isRoll && !body.querySelector('.dice-total') && message._source.rolls.length === 1) {
      const roll = message._source.rolls[0];
      if (roll && body.textContent === roll.formula + ' → ' + roll.total) {
        const formula = element('div', roll.formula, 'dice-formula');
        const total = element('strong', String(roll.total), 'dice-total');
        body.replaceChildren(formula, total);
      }
    }
    article.append(body);
    if (isRoll && !body.querySelector('.check-breakdown')) {
      const details = element('details', undefined, 'roll-details');
      details.append(element('summary', '查看骰点'));
      details.ontoggle = () => {
        if (!details.open || details.children.length > 1) return;
        try {
          for (const roll of message.rolls) details.append(roll.tooltipElement());
        } catch {
          details.append(element('small', '本条记录使用了当前无法解析的骰型。'));
        }
      };
      article.append(details);
    }
    panel.append(article);
    Hooks.callAll('renderChatMessageHTML', message, article, {});
  }
  panel.scrollTop = panel.scrollHeight;
}

function resources(panel) {
  const heading=(id,title)=>{
    const label=element('h3',title);
    label.dataset.directory=id;
    panel.append(label);
  };
  const header=element('header',undefined,'directory-header');
  header.dataset.directory='compendium';
  header.append(element('h3','资料库'),element('div',undefined,'header-actions action-buttons flexrow'));
  panel.append(header);
  const available = game.packs.filter(entry => entry.visible);
  for (const pack of available) panel.append(action(packTitle(pack), async event => {
    const button = event.currentTarget;
    const index = await pack.getIndex();
    if (!button.isConnected) return;
    panel.querySelector('.pack-list')?.remove();
    const list = element('div');
    list.className = 'pack-list';
    const search = element('input');
    search.type = 'search';
    search.placeholder = '搜索中文名、原名或类型';
    const count = element('small');
    const rows = element('div');
    const more = action('显示更多', () => { limit += 40; render(); });
    list.append(search,count,rows,more);
    const names = new Map(index.map(entry => [entry._id, entryName(pack, entry.name)]));
    const manual = index.find(entry => isGuide(pack.collection, entry.name));
    if (manual) list.prepend(action('阅读七版中文导读', async () => (await pack.getDocument(manual._id)).sheet.render(true)));
    let limit = 40;
    const renderEntry = entry => {
      const preview = element('details');
      const title = element('summary', names.get(entry._id));
      title.title = entry.name;
      preview.append(title);
      preview.ontoggle = () => {
        if (!preview.open || preview.childElementCount > 1 || !pack.visible) return;
        const raw = pack.sources.get(entry._id);
        const originalName = names.get(entry._id) !== entry.name ? entry.name : '';
        preview.append(element('small', [entryType(pack.documentName,entry.type),originalName,raw.system?.source?.book].filter(Boolean).join(' · ')));
        const description = raw.system?.description?.value ?? raw.description ?? raw.text?.content;
        const html = element('template');
        if (typeof description === 'string') html.innerHTML = description;
        for (const paragraph of html.content.childNodes) {
          const text = paragraph.textContent.trim();
          if (text) preview.append(element('p', pack.metadata.packageName === 'CoC7' ? cocDescription(raw.name, text) : text));
        }
        for (const item of raw.items ?? []) preview.append(element('div',ruleName(pack.metadata.packageName,item.name)));
        for (const page of raw.pages ?? []) preview.append(element('div',entry === manual ? topicTitle(page.name) : page.name));
      };
      const line = row(preview);
      line.draggable = game.linshe.creating;
      line.ondragstart = event => event.dataTransfer.setData('text/plain', JSON.stringify({type:pack.documentName, uuid:entry.uuid}));
      if (game.linshe.creating) line.append(action('导入', async () => {
        const doc = await pack.getDocument(entry._id);
        if (doc.documentName === 'Adventure') await doc.import();
        else await doc.constructor.create(doc.toObject());
        ui.notifications.info('已导入 ' + names.get(entry._id));
      }));
      return line;
    };
    function render() {
      const term = search.value.trim().toLowerCase();
      const matches = index.filter(doc => !term || [doc.name,doc.type,names.get(doc._id),entryType(pack.documentName,doc.type)]
        .some(value => String(value ?? '').toLowerCase().includes(term)));
      count.textContent = matches.length + ' / ' + index.size + ' 条';
      rows.replaceChildren(...matches.slice(0,limit).map(renderEntry));
      more.hidden = matches.length <= limit;
    }
    search.oninput = () => { limit = 40; render(); };
    render();
    button.after(list);
    search.focus();
  }));
  if (!available.length) panel.append(element('p', game.linshe.creating ? '启用带有资料库的扩展后可导入文档。' : '暂无可查阅的资料。'));
  heading('items','世界物品');
  if (game.linshe.creating) panel.append(action('新建物品',()=>{
    const types=game.documentTypes.Item ?? [];
    const fields=[['name','物品名称']];
    if (types.length>1) fields.push(['type','物品类型',0,types.map(id=>{
      const key='TYPES.Item.'+id;
      return game.i18n.has(key) ? game.i18n.localize(key) : id;
    })]);
    return promptFor('新建物品',fields,data=>Item.create({name:data.name,type:types[data.type ?? 0] ?? 'gear'}));
  }));
  for (const item of game.items) {
    if (!item.visible) continue;
    const label = ['skill','occupation','archetype','setup','class','subclass','race','background','spell'].includes(item.type)
      ? ruleName(game.system.id,item.name) : item.name;
    const entry=row(action(label,()=>item.sheet.render(true)),element('small',entryType('Item',item.type)));
    entry.classList.add('directory-item','item');
    entry.dataset.entryId=entry.dataset.documentId=item.id;
    entry.draggable = game.linshe.creating;
    entry.ondragstart=event=>event.dataTransfer.setData('text/plain',JSON.stringify(item.toDragData()));
    panel.append(entry);
  }
  heading('macros','宏与快捷栏');
  const edit = macro => promptFor(macro ? '编辑宏' : '新建宏', [
    ['name', '名称', macro?.name], ['kind', '宏类型', macro?.type === 'script' ? 1 : 0, ['聊天', '脚本']],
    ['command', '命令或脚本', macro?.command ?? '/r 1d100', 'textarea'],
  ], ({ kind, command, name }) => {
    if (!command) throw new Error('请填写命令');
    const data = { name, command, type: kind ? 'script' : 'chat', author: game.userId };
    return macro ? macro.update(data) : Macro.create(data);
  });
  if (game.linshe.creating) panel.append(action('新建宏', () => edit()));
  for (const macro of game.macros) {
    if (!macro.visible) continue;
    const run = action(macro.name, event => macro.execute({ event }));
    run.draggable = game.linshe.creating;
    run.ondragstart = event => event.dataTransfer.setData('text/plain', JSON.stringify({ type: 'Macro', uuid: macro.uuid }));
    const line = row(run);
    if (game.linshe.creating) line.append(action('编辑', () => edit(macro)), action('快捷栏', async () => {
      const slot = game.user.getHotbarMacros(ui.hotbar.page).find(item => !item.macro)?.slot;
      if (!slot) return ui.notifications.warn('本页已满，请换页或右键移出一个宏');
      await game.user.assignHotbarMacro(macro, slot);
    }));
    panel.append(line);
  }
  heading('tables','随机表');
  if (game.linshe.creating) panel.append(action('新建随机表', () => promptFor('新建随机表', [
    ['name', '名称'], ['text', '每行一项，可用「3 * 雨夜」指定权重', '', 'textarea'],
    ['unique', '抽过的结果不放回', false, 'checkbox'],
  ], data => {
    const lines = data.text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
    const rows = lines.map(line => {
      const match = /^(\d+)\s*[*×]\s*(.+)$/.exec(line);
      const description = match ? match[2] : line;
      const documentUuid = /^@UUID\[([^\]]+)\]$/.exec(description)?.[1];
      const content = documentUuid ? { type: 'document', documentUuid } : { type: 'text', text: description, description };
      return { _id: foundry.utils.randomID(), ...content, weight: match ? Number(match[1]) : 1 };
    });
    return RollTable.create({ name: data.name, replacement: !data.unique, ...weightedRows(rows) });
  })));
  for (const table of game.tables) {
    const unique = table.replacement === false;
    const left = table.results.filter(result => !result.drawn).length;
    const button = action('抽取 · ' + table.name, async () => {
      if (button.disabled) return;
      button.disabled = true;
      try {
        const { results } = await table.draw();
        ui.notifications.info(results.map(result => result.description || result.text || result.name || '已发送到消息').join('、').slice(0, 150));
      } finally { button.disabled = false; }
    });
    button.disabled = unique && (!left || !game.user.isGM);
    const line = row(button, element('small', unique ? '余 ' + left + '/' + table.results.size : table.formula));
    if (unique && game.linshe.creating) line.append(action('重置', () => table.resetResults()));
    panel.append(line);
  }
  heading('cards','牌堆与手牌');
  renderCards(panel, { element, row, action, promptFor });
}

function extensions(panel) {
  const renderer = canvas.app.renderer.type === PIXI.RENDERER_TYPE.WEBGL ? '硬件加速（WebGL）' : '二维画布（Canvas 2D）';
  const introduction = element('section', undefined, 'system-intro');
  const rulesets = game.system.id === 'linshe' ? new Set(game.actors.filter(a => a.visible && a.type === 'investigator').map(a => a.system.ruleset)) : new Set();
  const [ruleset] = rulesets;
  const active = rulesets.size === 1 && ['coc7','dnd5e'].includes(ruleset) ? ruleset : game.system;
  const heading = element('h3', packageName(active));
  heading.title = `${game.system.id} ${game.system.version || ''}`;
  const engine = active === game.system ? '' : '邻舍内置检定 · ';
  introduction.append(heading, element('p', packageDescription(active)), element('small', `${engine}桌面 ${game.version} · ${renderer}`));
  panel.append(introduction);
  const manage = game.linshe.creating || (game.user.isGM && game.linshe.safeMode);
  if (manage) extensionManager(panel);
  panel.append(element('h3', '规则和插件设置'));
  for (const config of game.settings.menus) {
    if (config.restricted && !manage) continue;
    panel.append(action(game.i18n.localize(config.label || config.name), () => new config.type().render(true)));
  }
  for (const config of game.settings.settings) {
    if (!config.config || config.scope === 'world' && !manage) continue;
    const choices = typeof config.choices === 'function' ? config.choices() : config.choices;
    const input = element(choices ? 'select' : 'input');
    const field = element('label', game.i18n.localize(config.name));
    const value = game.settings.get(config.namespace, config.key);
    if (choices) {
      for (const [key, name] of Object.entries(choices)) input.add(new Option(game.i18n.localize(name), key));
    } else input.type = config.type === Boolean || typeof value === 'boolean' ? 'checkbox' :
      config.type === Number || typeof value === 'number' ? 'number' : 'text';
    if (input.type === 'checkbox') input.checked = value;
    else input.value = value ?? '';
    input.onchange = () => {
      const next = input.type === 'checkbox' ? input.checked : config.type === Number || input.type === 'number' ? Number(input.value) : input.value;
      return game.settings.set(config.namespace, config.key, next);
    };
    field.append(input);
    panel.append(field);
  }
}

function extensionManager(panel) {
  panel.append(element('h3', '扩展插件'));
  if (game.linshe.safeMode) panel.append(element('p', '排错模式下仅启动规则系统及必要依赖。原有选择已保留，保存后才会更改。', 'package-warning'));
  panel.append(element('p', '勾选需要的插件，保存后重新进入世界即可使用。', 'package-help'));
  const selected = new Set(game.enabled);
  const planDetails = element('small', '', 'package-plan');
  planDetails.setAttribute('role', 'status');
  const save = action('保存扩展选择', async () => {
    const plan = packagePlan(selected);
    if (plan.errors.size) return;
    await game.commit(() => { game.enabled = plan.modules; });
    ui.notifications.info('已保存，重新进入世界后生效');
  }, 'primary');
  function preview() {
    const { modules, errors } = packagePlan(selected);
    const additions = modules.filter(id => !selected.has(id));
    const name = id => packageName(game.modules.get(id) || id);
    save.disabled = errors.size > 0;
    planDetails.classList.toggle('package-warning', save.disabled);
    planDetails.textContent = errors.size ? [...errors.values()].join('\n') :
      (additions.length ? '会一并启用所需插件 ' + additions.map(name).join('、') + '\n' : '') +
      (modules.length ? '启动顺序　' + modules.map(name).join(' → ') : '未选择插件');
  }
  const missing = [...selected].filter(id => !game.modules.has(id)).map(id => ({ id, error: '此插件未安装，可取消勾选' }));
  for (const pkg of [...game.modules, ...missing]) {
    const label = element('label', undefined, 'package-entry');
    label.title = [pkg.title, pkg.id, pkg.version].filter(value => typeof value === 'string').join(' · ');
    const checkbox = element('input');
    checkbox.type = 'checkbox';
    checkbox.checked = selected.has(pkg.id);
    checkbox.disabled = Boolean(pkg.error && !checkbox.checked);
    checkbox.onchange = () => {
      if (checkbox.checked) selected.add(pkg.id);
      else selected.delete(pkg.id);
      preview();
    };
    const status = pkg.error ? '不可用' : pkg.active ? '已启用' : '未启用';
    const subtitle = element('small', pkg.error || packageDescription(pkg), pkg.error ? 'package-warning' : '');
    label.append(checkbox, element('strong', packageName(pkg)), element('small', status), subtitle);
    if (pkg.adapter) label.append(element('small', '使用' + pkg.adapter));
    panel.append(label);
  }
  preview();
  panel.append(planDetails, save);
}

const toolIcons = {
  select: 'M4 3l16 9-7 1-4 7z M13 14l6 7',
  target: 'M12 2v5m0 10v5M2 12h5m10 0h5M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0M11 12h2',
  pan: 'M12 2v20M2 12h20M9 5l3-3 3 3m0 14-3 3-3-3M5 9l-3 3 3 3m14 0 3-3-3-3',
  measure: 'M2 16L16 2l6 6L8 22zM6 12l3 3m1-7 2 2m2-6 3 3',
  wall: 'M2 4h20v16H2zM2 9h20M2 15h20M8 4v5m8-5v5m-4 0v6m-4 0v5m8-5v5',
  door: 'M2 21h20M5 21V4h14v17M5 4l10-2v20L5 21M12 13h.5',
  light: 'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4M9 8a3 3 0 0 1 3-3',
  sound: 'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q6 7 0 14',
  note: 'M12 22Q4 14 4 10a8 8 0 1 1 16 0q0 4-8 12M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
};

function toolIcon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(svg.namespaceURI, 'path');
  path.setAttribute('d', toolIcons[name]);
  svg.append(path);
  return svg;
}

export function mountInterface() {
  if (!game.linshe.authoring) {
    installNpcTurns();
    installExploration(beginEncounter);
  }
  const panel = document.querySelector('#panel');
  const tools = document.querySelector('#tools');
  const views={story,actors,scenes,journal,combat,chat,compendium:resources,playlists,settings:extensions};
  const hasStory = game.modules.get('night-watch')?.active || game.modules.get('echo-station')?.active || game.preferences['linshe.quests'];
  const preparePage = game.linshe.creating || game.linshe.campaign ? 'scenes' : 'actors';
  const firstPage = game.linshe.safeMode ? 'settings' : game.linshe.authoring ? preparePage : hasStory && !game.linshe.campaign ? 'story' : 'actors';
  ui.sidebar=new foundry.applications.sidebar.Sidebar(views,firstPage,action);
  const folio = mountFolio();
  const rail = document.querySelector('#rail');
  const markActive = active => {
    for (const tool of document.querySelectorAll('#map .map-tool')) tool.setAttribute('aria-pressed', tool === active);
  };
  const controls = { select: '选择', target: '目标', pan: '平移', measure: '测距' };
  const groups = { tokens: { name: 'tokens', tools: {} } };
  ui.controls = { control: groups.tokens, controls: groups, render() {
    tools.querySelectorAll('[data-tool]').forEach(node => node.remove());
    for (const tool of Object.values(this.control.tools)) {
      if (tool.visible === false) continue;
      const button = action(game.i18n.localize(tool.title), async event => {
        if (tool.toggle) tool.active = !tool.active;
        await tool.onChange?.(event, tool.active);
        await tool.onClick?.(event);
        this.render();
      });
      button.dataset.tool = tool.name;
      if (tool.toggle) button.setAttribute('aria-pressed', Boolean(tool.active));
      tools.append(button);
    }
    Hooks.callAll('renderSceneControls', this, tools, {});
  } };
  Hooks.callAll('getSceneControlButtons', groups);
  if (game.linshe.creating) Object.assign(controls, { wall: '墙壁', door: '门', light: '光源', sound: '声源', note: '标注' });
  for (const [id, label] of Object.entries(controls)) {
    const button = action(label, () => {
      if (canvas.investigation.placing) {
        canvas.investigation.stopPlacement();
        game.refresh();
      }
      canvas.pendingNote = null;
      canvas.tool = id;
      canvas.paint();
      markActive(button);
    });
    button.setAttribute('aria-pressed', id === 'select');
    button.prepend(toolIcon(id));
    button.classList.add('map-tool');
    if (id === 'target') button.title = '点击棋子设为目标，Shift 多选，点击空白取消。选择工具下可按住 Alt 点选。';
    if (id === 'light') button.title = '拖出照明半径，点击灯心编辑，拖动灯心移动，右键开关灯。';
    if (id === 'select' || id === 'pan') {
      button.title = label;
      button.setAttribute('aria-label', label);
      rail.insertBefore(button, rail.querySelector('.folio-tool'));
    } else tools.append(button);
  }
  if (game.linshe.creating) {
    for (const [name, choices] of [['范围模板', CONST.MEASURED_TEMPLATE_TYPES], ['绘图', drawingTools]]) {
      const shape = element('select');
      shape.setAttribute('aria-label', name);
      shape.add(new Option(name, ''));
      for (const [value, label] of Object.entries(choices)) shape.add(new Option(label, value));
      shape.onchange = () => {
        canvas.tool = shape.value || 'select';
        canvas.paint();
        canvas.pendingNote = null;
        for (const other of tools.querySelectorAll('select')) if (other !== shape) other.value = '';
        markActive(null);
      };
      for (const group of [rail, tools]) group.addEventListener('click', event => {
        if (event.target.closest('.map-tool[aria-pressed="true"]')) shape.value = '';
      });
      tools.append(shape);
    }
  }
  const paused = element('div', '桌面已暂停', 'pause-notice');
  paused.setAttribute('role', 'status');
  document.querySelector('#map').append(paused);
  const toggle = action('', () => game.togglePause(!game.paused, { broadcast: true }));
  if (game.user.isGM && !game.linshe.campaign) tools.append(toggle);
  function showPause(value) {
    paused.hidden = !value;
    toggle.textContent = value ? '继续' : '暂停';
    toggle.setAttribute('aria-pressed', String(value));
  }
  Hooks.on('pauseGame', showPause);
  showPause(game.paused);
  ui.controls.render();
  if (game.linshe.creating) {
    game.addNote = point => promptFor('地图标注', [['text', '标注内容']], data => canvas.scene.createEmbeddedDocuments('Note', [{ ...point, ...data }]));
    game.addRegion = area => regionEditor(null, area);
    game.addSound = area => soundEditor(null, area);
    game.editLight = lightEditor;
  }
  Hooks.on('targetToken', user => {
    if (user !== game.user) return;
    const control = panel.querySelector('[name=encounterTarget]');
    control?.dispatchEvent(new Event('targetsChanged'));
  });
  game.sendChat = async text => {
    if (!text || !Hooks.call('chatMessage', ui.chat, text, {})) return;
    if (/^\/(?:macro|m)\s+/i.test(text)) return parseMacroCommand(text);
    const match = text.match(/^\/(r|roll|gmr|gmroll|br|blindroll|sr|selfroll)\s+(.+)$/i);
    const whisper = text.match(/^\/(?:w|whisper)\s+(?:"([^"]+)"|(\S+))\s+(.+)$/i);
    let message;
    if (match) {
      const actor = canvas.tokens.controlled[0]?.actor || game.user.character;
      const command = match[1].toLowerCase();
      const rollMode = { gmr: 'gmroll', br: 'blindroll', sr: 'selfroll', r: 'publicroll', roll: 'publicroll' }[command] || command;
      const [formula, ...comment] = match[2].split(/\s+#\s*/);
      const flavor = comment.join(' # ').trim();
      message = await new Roll(formula, actor?.getRollData()).toMessage(flavor ? { flavor } : {}, { rollMode });
    } else if (whisper) {
      const users = ChatMessage.getWhisperRecipients(whisper[1] || whisper[2]);
      if (!users.length) throw new Error('未找到收件人');
      message = await ChatMessage.create({ content: whisper[3], whisper: users.map(user => user.id), speaker: ChatMessage.getSpeaker() });
    } else message = await ChatMessage.create({ content: text, speaker: ChatMessage.getSpeaker(), author: game.user.id, timestamp: Date.now() });
    ui.sidebar.changeTab('chat');
    return message;
  };
  const form = document.querySelector('#chat');
  onSubmit(form, async () => {
    const input = form.querySelector('input');
    await game.sendChat(input.value.trim());
    input.value = '';
  });
  ui.nav = { element: document.querySelector('#bar') };
  ui.chat.element=form;
  ui.chat.processMessage=text=>game.sendChat(text);
  ui.chat.scrollBottom=()=>{ panel.scrollTop=panel.scrollHeight; };
  Object.defineProperty(ui.chat,'isAtBottom',{get:()=>panel.scrollHeight-panel.clientHeight-panel.scrollTop<5});
  Hooks.callAll('renderChatLog', ui.chat, form, {}, {});
  registerHotbar(action, element);
  const players = element('span');
  players.id = 'players';
  document.querySelector('#status').before(players);
  game.renderPlayers = () => {
    const active = game.users.filter(user => user.active);
    players.textContent = game.user.name + ' · ' + active.length + ' 人在线';
    players.title = active.map(user => user.name).join('、');
  };
  const label = game.linshe.safeMode ? '排错' : game.linshe.creating ? '创作模式'
    : game.linshe.authoring ? (game.linshe.campaign ? '地图布置' : '整理角色卡') : '';
  document.querySelector('h1').textContent = label ? label + ' · ' + game.world.title : game.world.title;
  game.refresh = () => {
    canvas.draw();
    ui.hotbar.render();
    game.renderPlayers();
    game.linshe.refreshExploration?.();
    document.querySelector('#scene').textContent = canvas.scene?.name || '';
    folio.refresh();
    ui.sidebar.refresh();
  };
  game.refresh();
  Hooks.callAll('renderSidebar',ui.sidebar,ui.sidebar.element,{},{});
}
