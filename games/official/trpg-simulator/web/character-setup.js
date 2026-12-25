import { readCharacterCard } from './card-import.js';
import { presetCards, professions, professionCard } from './card-presets.js';
import { cocExamples, pointsInput, pointsPanel, recommendAllocation, refreshPoints, validatePoints } from './coc-points.js';
import { recommendTraining, trainingInput, trainingPanel, validateTraining } from './fifth-choices.js';
import { packageName } from './tabletop/package-zh.js';
import { choosePerformer, performerChoice } from './casting.js';

const attributes = { STR:'力量', CON:'体质', DEX:'敏捷', INT:'智力', POW:'意志', APP:'外貌', SIZ:'体型', EDU:'教育', WIS:'感知', CHA:'魅力' };
const sources = { ai:'AI 车卡', create:'自己车卡', import:'导入已有卡', preset:'剧本预设卡' };
// The portrait belongs to the part, even if the player changes the stat card.
const rolePortraits = {
  守望者: 'night-watch/watcher.webp', 旅人: 'night-watch/traveler.webp', 星术师: 'night-watch/reader.webp',
  许宁: 'echo-station/reporter.svg', 周遥: 'echo-station/operator.svg',
};
const castIcon = `<svg class="lobby-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
  <circle cx="9" cy="7.5" r="3.5"/><path d="M2 20v-1a7 5 0 0 1 14 0v1m0-16a3.5 3.5 0 0 1 0 7m2 3q4 1 4 5v1"/>
</svg>`;
const examples = {
  ...cocExamples,
  体操:'保持平衡', 驯兽:'安抚动物', 奥秘:'辨认魔法', 运动:'攀爬游泳', 欺瞒:'掩饰真相', 历史:'回忆典故',
  洞悉:'识别谎言', 威吓:'施压震慑', 调查:'推理搜证', 医药:'诊断伤势', 自然:'辨认动植物', 察觉:'留意动静',
  表演:'取悦观众', 游说:'争取信任', 宗教:'识别信仰', 巧手:'精细操作', 隐匿:'躲藏潜行', 求生:'野外追踪',
};
const proficiencyNames = [[0, '未熟练'], [.5, '半熟练'], [1, '熟练'], [2, '专精']];
const saveTime = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'short', timeStyle: 'medium' });
const signed = value => value >= 0 ? `+${value}` : String(value);
const abilityBonus = score => Math.floor((score - 10) / 2);
const proficiency = level => 2 + Math.floor((level - 1) / 4);

function rollAttributes(card) {
  const die = () => Math.floor(Math.random() * 6) + 1;
  for (const key of Object.keys(card.attributes)) {
    if (card.ruleset === 'coc7') {
      card.attributes[key] = (die() + die() + (['SIZ','INT','EDU'].includes(key) ? 6 : die())) * 5;
    } else {
      const dice = [die(), die(), die(), die()];
      card.attributes[key] = dice.reduce((sum, d) => sum + d, 0) - Math.min(...dice);
    }
  }
  if (card.ruleset === 'coc7') card.luck = (die() + die() + die()) * 5;
  else delete card.maxHp;
}

function describeStats(card, rules) {
  const { attributes: a, level } = card;
  if (card.ruleset === 'coc7') return [
    ['生命', Math.max(1, Math.floor((a.CON + a.SIZ) / 10))], ['理智', a.POW], ['魔力', Math.floor(a.POW / 5)], ['幸运', card.luck],
  ];
  const die = Object.hasOwn(rules.hitDice, card.occupation) ? rules.hitDice[card.occupation] : 8;
  const bonus = abilityBonus(a.CON);
  const hp = Math.max(1, die + bonus) + (level - 1) * Math.max(1, die / 2 + 1 + bonus);
  return [['生命', card.maxHp ?? hp], ['等级', level], ['熟练加值', signed(proficiency(level))], ['理智', Math.min(99, a.WIS * 5)]];
}

// Each seat keeps an independent draft for each source and ruleset. A failed
// import never replaces the last usable card, even if the file resolves late.
export function characterSetup(root, { scenario, seats, rules, sdk, esc, submit, keeperName, adventure, initialRule, fixedRule, sessionId, newOperationId, roster, avatar }) {
  if (!rules?.skills || !rules.occupations || !rules.fifth) throw new Error('请刷新游戏，载入新版车卡规则');
  const drafts = new Map();
  const sourceOrder = adventure ? ['ai', 'create', 'import', 'preset'] : ['preset', 'ai', 'create', 'import'];
  const alternatives = new WeakMap();
  const roles = new Map((scenario.roles || []).filter(role => role.id).map(role => [role.id, role.title]));
  let ruleset = fixedRule || initialRule || 'coc7', active = 0, imagesEnabled = true;
  let library = [], loadingList, generation;
  const performers = seats.map(seat => adventure ? null : roster?.find(p => p.name === seat.name) || null);
  const isPlayer = index => seats[index].player || performers[index]?.kind === 'player';
  const actingName = index => isPlayer(index) ? '你' : performers[index]?.name || seats[index].name;
  let choosing = false;
  let disposed = false;
  const sourcesFor = () => drafts.get(ruleset).members;
  const current = () => sourcesFor()[active];
  const selected = member => member[member.source];
  const isAdvanced = card => !!(card?.allocation || card?.training);
  function validateChoices(card) {
    validatePoints(card, rules.occupations);
    validateTraining(card, rules.fifth);
  }
  function checkedCard(raw) {
    const card = { ...readCharacterCard(raw, ruleset), ruleset };
    validateChoices(card);
    return card;
  }
  // Keep alternate builds out of the submitted card. A quick draft retains its
  // own skill totals, while changes to the shared attributes apply to both.
  function enableAdvanced(card, preferences) {
    const saved = alternatives.get(card);
    if (card.ruleset === 'coc7') {
      const quickSkills = card.skills;
      if (saved?.allocation) {
        card.allocation = saved.allocation;
        card.skills = { ...quickSkills };
      } else recommendAllocation(card, rules.occupations, preferences?.profession, preferences?.skills);
      alternatives.set(card, { quickSkills });
    } else if (saved?.training) card.training = saved.training;
    else recommendTraining(card, rules.fifth, preferences);
  }
  function switchMode(card) {
    if (!isAdvanced(card)) return enableAdvanced(card);
    if (card.allocation) {
      card.skills = alternatives.get(card)?.quickSkills ?? { ...card.skills };
      alternatives.set(card, { allocation: card.allocation });
      delete card.allocation;
    } else {
      alternatives.set(card, { training: card.training });
      delete card.training;
    }
  }
  const roleOf = member => member.source === 'ai' ? member.aiRole : selected(member)?.roleId;
  function roleTitle(index) {
    const member = sourcesFor()[index];
    if (adventure || member.source === 'preset') return selected(member)?.occupation?.trim() || (ruleset === 'coc7' ? '调查员' : '冒险者');
    return roles.get(roleOf(member)) || (!scenario.handoutCount && scenario.roles?.[index]?.title) || '调查员';
  }
  function roleOwner(id, member) {
    const index = sourcesFor().findIndex(other => other !== member && roleOf(other) === id);
    if (index < 0) return '';
    return selected(sourcesFor()[index])?.name || (seats[index].player ? '你' : seats[index].name);
  }
  const options = (entries, chosen) => entries.map(([value, label]) =>
    `<option value="${esc(value)}" ${chosen === value ? 'selected' : ''}>${esc(label)}</option>`).join('');
  const button = (key, value, content, pressed) => `<button type="button" data-${key}="${esc(value)}"${pressed === undefined ? '' : ` aria-pressed="${pressed}"`}>${content}</button>`;
  function initialize() {
    if (drafts.has(ruleset)) return;
    const presets = presetCards(scenario, ruleset);
    presets.forEach(validateChoices);
    const names = new Set();
    const members = seats.map((seat, index) => {
      const preset = structuredClone(presets[index % presets.length]);
      preset.name = performers[index]?.name || seat.name;
      if (adventure && names.has(preset.name)) preset.name = `${preset.name.slice(0, 54)}·${index + 1}`;
      names.add(preset.name);
      if (index >= presets.length) delete preset.roleId;
      const create = professionCard(professions(ruleset)[0], ruleset);
      create.name = (performers[index]?.name || seat.name).slice(0, 60);
      return { source: fixedRule ? 'create' : 'preset', preset, presetIndex: index % presets.length, create, import: null,
        ai: null, description: '' };
    });
    drafts.set(ruleset, { members, presets, advanced: false });
  }

  function seatName(index) {
    if (!adventure || performers[index]) return actingName(index);
    return selected(sourcesFor()[index])?.name?.trim() || seats[index].name;
  }
  function seatStatus(entry, index = active) {
    if (entry.source === 'preset') return roleTitle(index);
    const name = selected(entry)?.name;
    const status = entry.source === 'ai' ? (entry.ai ? '已生成' : '等待生成') : sources[entry.source];
    const source = status + (isAdvanced(selected(entry)) ? ' · 进阶' : '');
    if (adventure) return `${roleTitle(index)} · ${source}`;
    if (!name && entry.source === 'ai') return source;
    return `${name || '待导入'} · ${source}`;
  }

  function seatPortrait(index) {
    if (performers[index]) return avatar(performers[index]);
    const portrait = adventure && rolePortraits[seats[index].original];
    return portrait ? `<img src="./tabletop/modules/${portrait}" alt="" data-portrait-fallback>` : '';
  }
  function castTitle() {
    const name = seatName(active);
    if (!adventure) return `${name} 饰 ${roleTitle(active)}`;
    return `${name} · ${roleTitle(active)}`;
  }
  function updateCastTitle() {
    const cast = root.querySelector('.setup-cast');
    if (!cast) return;
    cast.querySelector('.setup-cast-role strong').textContent = castTitle();
    cast.setAttribute('aria-label', roleTitle(active) + '选角');
  }
  function castingBar() {
    if (!adventure && (!roster || isPlayer(active))) return '';
    const guest = performers[active], role = esc(roleTitle(active));
    const occupied = performers.some(p => p?.kind === 'player');
    return `<div class="setup-cast" role="group" aria-label="${role}选角">
      <div class="setup-cast-role">${seatPortrait(active)}<div>
        <strong>${esc(castTitle())}</strong>
        ${adventure ? `<small>${isPlayer(active) ? '由你亲自行动' : guest ? '开启 AI 托管后，按原有性格行动' : '可保留原角，或邀请酒馆角色'}</small>` : ''}
      </div></div>
      <div class="setup-cast-actions">
        ${!adventure || occupied ? '' : button('play-self', '', '自己扮演')}
        ${button('cast-open', '', castIcon + (guest ? '更换扮演者' : '酒馆选角'))}
      </div></div>`;
  }
  function changePerformer(person) {
    const previous = performers[active];
    // AI cards belong to a performer. Keep edits when switching back, and
    // never submit another performer's draft after a ruleset change.
    for (const { members } of drafts.values()) {
      const entry = members[active];
      const { ai, previous: undo, reason, description } = entry;
      entry.byPerformer ??= new Map();
      entry.byPerformer.set(previous, { ai, previous: undo, reason, description, presetName: entry.preset.name });
      const saved = entry.byPerformer.get(person);
      entry.ai = saved?.ai || null;
      entry.previous = saved?.previous || null;
      entry.reason = saved?.reason || '';
      entry.description = saved?.description || '';
      entry.preset.name = adventure ? saved?.presetName ?? person?.name ?? seats[active].name : person.name;
      if (entry.ai) entry.aiRole = entry.ai.roleId;
      if (entry.source === 'ai' && !entry.ai) entry.source = 'preset';
      if (entry.create.name === (previous?.name || seats[active].name)) {
        entry.create.name = (person?.name || seats[active].name).slice(0, 60);
      }
    }
    performers[active] = person;
    if (!adventure) seats[active].name = person.name;
    endSelection();
  }
  function endSelection() {
    choosing = false;
    render();
    root.querySelector('[data-cast-open]').focus({ preventScroll: true });
    revealSection('.setup-cast');
  }

  function render() {
    initialize();
    const member = current(), coc = ruleset === 'coc7';
    const heading = adventure ? '剧本角色' : `守秘人 · ${esc(keeperName || '你')}`;
    const ruleControls = `<div class="setup-rules" role="group" aria-label="全队规则">${(fixedRule ? [fixedRule] : ['coc7','dnd5e']).map(key => button('rule', key,
      `<strong>${packageName(key)}</strong><small>${key === 'coc7' ? '悬疑调查 · 百分骰，点数越小越好' : '奇幻冒险 · 二十面骰，加值越高越好'}</small>`, ruleset === key)).join('')}</div>
      <label class="setup-advanced"><input type="checkbox" data-advanced ${drafts.get(ruleset).advanced ? 'checked' : ''}>
        <strong>AI 进阶车卡</strong><small>下次为你或队友生成时，${coc ? '分配职业点、兴趣点和信用评级' : '按职业和等级选择子职业、专长与法术'}</small></label>`;
    root.innerHTML = `<div class="setup-config${adventure ? ' setup-adventure' : ''}" ${generation ? 'inert' : ''}>${adventure ? '' : ruleControls}
      <div class="setup-body"><aside><h3>${fixedRule ? '替补队员' : heading}</h3><div class="setup-seats">${seats.map((seat, index) => {
        const entry = sourcesFor()[index];
        return button('seat', index, `${seatPortrait(index)}<strong>${esc(seatName(index))}</strong><small>${esc(seatStatus(entry,index))}</small>`, active === index);
      }).join('')}</div></aside>
      <section class="setup-sheet">${castingBar()}${adventure ? ruleControls : ''}
        <div class="setup-tabs">${sourceOrder.map(key => button('source', key, sources[key], member.source === key)).join('')}</div>
        <div class="setup-page">${sourcePanel(member)}${cardDetails(member)}</div>
      </section></div></div>
      <footer><p role="alert" hidden></p>${generation ? `<div class="setup-progress"><strong role="status">${esc(generation.status)}</strong>${button('stop-generation', '', '停止生成')}</div>` : `<div>${!adventure && !fixedRule ? `<label><input type="checkbox" data-images ${imagesEnabled ? 'checked' : ''}>自动生成剧情插图</label>` : ''}
        <span>${seats.length} 人 · ${coc ? '克苏鲁七版' : '龙与地下城五版'}</span>
        <button type="button" class="primary" data-confirm data-network>${fixedRule ? '加入队伍' : '确认开团'}</button></div>`}</footer>`;
    if (choosing) {
      const sheet = root.querySelector('.setup-sheet');
      sheet.innerHTML = `<h3>谁来扮演「${esc(roleTitle(active))}」</h3><div class="casting"></div>`;
      root.querySelector('footer').hidden = true;
      const taken = performers.flatMap((p, i) => p && i !== active ? [{ ...p, role: roleTitle(i) }] : []);
      choosePerformer(sheet.querySelector('.casting'), {
        roster: adventure ? roster : roster.filter(p => p.kind === 'character'), role: roleTitle(active), current: performers[active],
        taken, resetLabel: adventure && '恢复剧本原角', esc, avatar, cancel: endSelection, apply: changePerformer });
      return;
    }
    updateStats();
    if (member.source === 'import' && !generation) loadLibrary();
  }

  function aiPanel(member) {
    const seat = seats[active];
    const title = seat.player ? '你想扮演什么样的人？' : adventure ?
      `为${esc(actingName(active))}生成角色卡` : `根据「${esc(seat.name)}」的原有人设车卡`;
    const sample = ruleset === 'coc7' ? '做过急诊医生的记者，擅长观察细节，胆子小，遇到冲突会躲开。' : '5 级半精灵法师，擅长预言和鉴定魔法物品，怕黑，习惯用光亮术照路。';
    const placeholder = isPlayer(active) ? `例如，${sample}` : '可以直接生成，也可以补充这次想让队友擅长什么。';
    const action = member.ai ? '重新生成' : isPlayer(active) ? '生成角色卡' : '按人设生成';
    const roleId = member.aiRole;
    const role = scenario.roles?.find(entry => roleId && entry.id === roleId);
    return `<div class="setup-ai">
      <label>${title}<textarea rows="3" maxlength="1000" data-idea placeholder="${esc(placeholder)}">${esc(member.description)}</textarea></label>
      ${roleField({ roleId })}<small data-role-hint ${role?.publicSummary ? '' : 'hidden'}>${esc(role?.publicSummary)}</small>
      <div class="setup-ai-actions">${member.previous ? button('undo-ai', '', '恢复上一张') : ''}${button('generate', '', action)}</div>
      </div>${member.ai ? `<p class="setup-advice"><b>配点思路</b>${esc(member.reason)}</p><h3>角色卡 · 可直接修改</h3>` : ''}`;
  }

  function sourcePanel(member) {
    if (member.source === 'ai') return aiPanel(member);
    if (member.source === 'import') return `<div class="setup-import">
      <label>从本地导入角色卡<input type="file" accept=".json,application/json" data-file></label>
      <label>从已有游戏选卡<select data-save><option>读取存档列表…</option></select></label>
      <div class="setup-saved"></div></div>
      <p>可读取邻舍和虚拟桌面导出的单张角色 JSON。带入公开资料、属性和技能，邻舍卡可保留进阶选择，按满生命开局。</p>`;
    if (member.source === 'create') {
      const jobs = professions(ruleset).map(name => [name, name]);
      return `<div class="setup-template"><label>职业模板<select data-job><option value="">选择职业，套用推荐数值</option>${options(jobs, member.create.occupation)}</select></label>
        ${button('roll', '', '随机掷属性')}${button('reset', '', '恢复推荐值')}</div>
        <p>选职业会重设属性和技能。可自由调整数值，${ruleset === 'coc7' ? '属性与技能范围为 1–99。' : '属性范围为 1–30，等级为 1–20。'}</p>`;
    }
    return `<div class="setup-presets">${drafts.get(ruleset).presets.map((card, index) => {
      if (adventure) {
        const skills = Object.entries(card.skills).filter(([, score]) => score > 0)
          .sort((a, b) => b[1] - a[1]).slice(0, 2).map(([key]) => ruleset === 'coc7' ? key : rules.skills[key][0]);
        return button('preset', index, `<strong>${esc(card.occupation)}</strong><small>${esc(skills.join(' · '))}</small>`, member.presetIndex === index);
      }
      const identity = [...new Set([card.occupation, roles.get(card.roleId)])].filter(Boolean).join(' · ');
      return button('preset', index, `<strong>${esc(identity)}</strong><small>${esc(presetOwners(index))}</small>`, member.presetIndex === index);
    }).join('')}</div>
      <p class="setup-preset-hint">${adventure ? '更换职业会调整能力，姓名、任务和道具保持不变。' : presetHint(member)}</p>`;
  }

  function presetOwners(index) {
    return sourcesFor().filter(entry => entry.source === 'preset' && entry.presetIndex === index)
      .map(entry => entry.preset.name).join('、') || '未分配';
  }

  function presetHint(member) {
    return member.preset.roleId ? '选中队友的预设卡可互换职业和剧本身份，姓名不变。' : '更换预设卡会调整职业和能力，姓名不变。';
  }

  function cardDetails(member) {
    const card = selected(member);
    if (!card) return '';
    const content = sheet(card, member.source === 'create' || member.source === 'ai');
    return !adventure && member.source === 'preset' ? `<div class="setup-preset-details">${content}</div>` : content;
  }

  function refreshPreset(previousIndex, other) {
    const member = current();
    for (const index of [previousIndex, member.presetIndex]) {
      const option = root.querySelector(`[data-preset="${index}"]`);
      option.setAttribute('aria-pressed', String(index === member.presetIndex));
      option.querySelector('small').textContent = presetOwners(index);
    }
    for (const entry of other ? [member, other] : [member]) {
      const index = sourcesFor().indexOf(entry);
      root.querySelector(`[data-seat="${index}"] small`).textContent = seatStatus(entry, index);
    }
    updateCastTitle();
    const hint = root.querySelector('.setup-preset-hint');
    if (hint.textContent !== presetHint(member)) hint.textContent = presetHint(member);
    const details = root.querySelector('.setup-preset-details');
    details.innerHTML = sheet(member.preset, false);
    updateStats();
    showError('');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      details.getAnimations().forEach(animation => animation.cancel());
      details.animate([{ opacity: .65 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' });
    }
  }

  function roleField(card) {
    if (!roles.size) return '';
    if (current().source === 'preset' && card.roleId) return `<p>剧本身份 · ${esc(roles.get(card.roleId))}</p>`;
    const entries = Array.from(roles, ([id, title]) => {
      const owner = roleOwner(id, current());
      return [id, owner ? `${title}（${owner}已选）` : title];
    });
    return `<label>剧本身份<select data-role><option value="">随机分配剩余身份</option>${options(entries, card.roleId)}</select></label>`;
  }

  function sheet(card, editable) {
    const coc = ruleset === 'coc7';
    const field = (key, label, max = 0, readonly = false, list = '') => `<label>${label}<input data-field="${key}" value="${esc(card[key])}" ${max ? `type="number" min="1" max="${max}"` : 'maxlength="60"'} ${readonly ? 'readonly' : ''} ${list ? `list="${list}"` : ''}></label>`;
    const advanced = isAdvanced(card);
    const action = advanced ? '切回快速卡' : coc ? '按职业配点' : '选择进阶能力';
    const heading = coc ? (advanced ? '职业与兴趣配点' : '调查技能') : '种族与职业能力';
    const preset = !adventure && current().source === 'preset';
    const identity = preset ? '' : field('name', performers[active] ? '卡面姓名' : '角色姓名')
      + field('occupation', '职业', 0, !editable, !coc && editable ? 'fifth-classes' : '');
    const fields = `${identity}
      ${!coc && editable ? `<datalist id="fifth-classes">${Object.keys(rules.fifth.classes).map(name => `<option value="${esc(name)}"></option>`).join('')}</datalist>` : ''}
      ${coc ? (editable ? field('luck', '幸运', 99) : '') : field('ancestry', '种族', 0, !editable, card.training && editable ? 'fifth-ancestries' : '') + field('level', '等级', 20, !editable)}
    `.trim();
    return `${fields ? `<div class="setup-identity">${fields}</div>` : ''}${current().source === 'ai' ? '' : roleField(card)}
      ${editable ? `<label>公开背景<textarea rows="${current().source === 'ai' ? 4 : 2}" maxlength="500" data-field="background" placeholder="你的经历、擅长的事，以及来到这里的原因">${esc(card.background)}</textarea></label>` : `<p class="setup-story">${esc(card.background)}</p>`}
      <div class="setup-summary"></div>
      <div class="setup-section"><h3>人物属性</h3>${editable ? '' : button('copy', '', '复制到自己车卡')}</div>
      <div class="setup-attributes">${Object.entries(card.attributes).map(([key, score]) => `<label>${attributes[key]}${editable ? `<input type="number" min="1" max="${coc ? 99 : 30}" data-attribute="${key}" value="${esc(score)}">` : `<b>${score}</b>`}</label>`).join('')}</div>
      ${coc || editable || advanced ? `<div class="setup-section"><h3>${heading}</h3>${editable ? button('switch-mode', '', action) : ''}</div>` : ''}
      ${card.training ? trainingPanel(card, rules.fifth, esc, editable) : ''}
      ${coc ? '' : '<h3>技能与熟练度</h3>'}
      <p>${coc ? '以侦查 60 为例，百分骰掷出 60 以内就通过。困难时目标降到 30，极难降到 12。' : '二十面骰加上技能加值，达到 10／15／20 就通过。熟练加一次熟练加值，专精加两次，半熟练加一半并向下取整。恐怖剧本另用百分骰检定理智。'}</p>
      ${card.allocation ? pointsPanel(card, rules.occupations, esc, editable) : skillsPanel(card, editable)}`;
  }

  function skillsPanel(card, editable) {
    const coc = ruleset === 'coc7';
    return `<div class="setup-skills">${Object.entries(card.skills).map(([key, value]) => {
        const [name, ability] = coc ? [key] : rules.skills[key];
        const label = `<span>${name}<small>${coc ? '' : attributes[ability] + ' · '}${examples[name]}</small></span>`;
        if (coc) return `<label>${label}${editable ? `<input data-skill="${key}" type="number" min="1" max="99" value="${esc(value)}">` : `<b>${value}</b>`}</label>`;
        return `<label>${label}${editable ? `<select data-skill="${key}">${options(proficiencyNames, value)}</select>` : `<small>${proficiencyNames.find(([v]) => v === value)[1]}</small>`}<b data-modifier="${key}"></b></label>`;
      }).join('')}</div>`;
  }

  function updateStats() {
    const card = selected(current());
    if (!card) return;
    if (card.allocation) refreshPoints(root, card, rules.occupations);
    const summary = root.querySelector('.setup-summary');
    summary.innerHTML = describeStats(card, rules).map(([name, value]) => `<span>${name}<b>${String(value).includes('NaN') ? '—' : value}</b></span>`).join('');
    for (const el of root.querySelectorAll('[data-modifier]')) {
      const key = el.dataset.modifier;
      const score = card.attributes[rules.skills[key][1]];
      const bonus = abilityBonus(score) + Math.floor(proficiency(card.level) * card.skills[key]);
      el.textContent = Number.isFinite(bonus) ? signed(bonus) : '—';
    }
  }

  function showError(message) {
    const error = root.querySelector('footer p');
    error.hidden = !message;
    error.textContent = message || '';
  }
  function stopGeneration() {
    if (!generation) return;
    const { draftRequestId } = generation;
    generation = null;
    sdk.ext.request('/character-draft', { method: 'DELETE', draftRequestId }).catch(() => {});
    if (!disposed) render();
  }

  async function generateCard() {
    const { advanced } = drafts.get(ruleset);
    const index = active;
    const seat = seats[index];
    const entry = current();
    const description = entry.description.trim();
    const roleId = roleOf(entry) || '';
    const owner = roleId && roleOwner(roleId, entry);
    const label = actingName(index);
    const job = { draftRequestId: newOperationId(), status: `正在为${label}生成角色卡…` };
    generation = job;
    try {
      if (seat.player && !description) throw new Error('请先写一句你想扮演什么样的人');
      if (owner) throw new Error(`「${roles.get(roleId)}」已由${owner}选择，请换一个身份`);
      render();
      const result = await sdk.ext.request('/character-draft', {
        method: 'POST', draftRequestId: job.draftRequestId,
        body: JSON.stringify({ ruleset, advanced, seatIndex: index, roleId, description, sessionId,
          characterName: seat.player ? undefined : adventure ? seat.original : seat.name,
          performer: adventure ? performerChoice(performers[index]) : undefined,
          scenarioId: adventure ? undefined : scenario.id, adventure: adventure ? scenario.id : undefined }),
      });
      if (generation !== job) return;
      const card = { ...checkedCard(result.card), roleId };
      if (advanced) {
        enableAdvanced(card, result.preferences);
        validateChoices(card);
      }
      if (entry.ai) entry.previous = { card: entry.ai, reason: entry.reason };
      entry.ai = card;
      entry.aiRole = roleId;
      entry.reason = result.reason;
    } catch (error) {
      if (generation !== job) return;
      generation = null;
      render();
      showError(`${label} · ${error.message || '生成中断，请重试'}`);
      root.querySelector('[data-idea]')?.focus({ preventScroll: true });
      return;
    }
    generation = null;
    render();
    root.querySelector('.setup-advice')?.scrollIntoView({ block: 'nearest' });
  }

  async function loadLibrary() {
    const picker = root.querySelector('[data-save]');
    try {
      loadingList ??= Promise.all([sdk.save.list(), sdk.ext.request('/tabletop')]);
      const [saves, { worlds }] = await loadingList;
      if (!picker.isConnected) return;
      library = [...saves, ...worlds.map(world => ({ ...world, tabletop:true }))];
      const choices = library.map((save, i) => {
        const time = Number.isFinite(save.updatedAt) ? ` · ${saveTime.format(save.updatedAt)}` : '';
        return [i, `${save.tabletop ? '桌面' : '剧情'} · ${save.title}${time}`];
      });
      picker.innerHTML = `<option value="">${library.length ? '选择剧情存档或桌面世界' : '暂无可用存档'}</option>` + options(choices);
    } catch (error) {
      loadingList = null;
      if (picker.isConnected) showError(error.message);
    }
  }
  async function readSave(picker) {
    const list = root.querySelector('.setup-saved');
    list.replaceChildren();
    const choice = picker.value;
    if (!choice) return;
    const save = library[Number(choice)];
    const loading = document.createElement('small');
    loading.textContent = '正在读取角色卡…';
    list.append(loading);
    let data;
    try {
      data = await sdk.ext.request(`${save.tabletop ? '/tabletop/world' : '/state'}?sessionId=${encodeURIComponent(save.sessionId)}`);
    } catch (error) {
      if (loading.isConnected) showError(error.message);
    }
    if (!loading.isConnected) return;
    loading.remove();
    if (!data) return;
    const entries = save.tabletop ? data.world?.collections?.actors : data.investigators;
    const cards = [];
    for (const entry of entries || []) {
      try { cards.push(checkedCard(entry)); } catch { /* A world can also contain scenery and NPCs. */ }
    }
    if (!cards.length) throw new Error('这份存档中没有符合当前规则的完整角色卡，请换一个存档或切换规则');
    list.innerHTML = cards.map((card, i) => button('saved', i, `${esc(card.name)} · ${esc(card.occupation)}`)).join('');
    list.onclick = event => {
      const el = event.target.closest('[data-saved]');
      if (!el) return;
      current().import = cards[Number(el.dataset.saved)];
      render();
    };
  }
  async function readFile(input) {
    const file = input.files[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) throw new Error('请选择小于 4 MB 的单张角色卡');
    const content = await file.text();
    if (!input.isConnected || file !== input.files[0]) return;
    let raw;
    try { raw = JSON.parse(content.replace(/^\uFEFF/, '')); }
    catch { throw new Error('文件内容无法识别，请选择正确的角色卡 JSON 文件'); }
    current().import = checkedCard(raw);
    render();
  }
  function confirmParty() {
    const cards = [], names = new Set(), assigned = new Map();
    for (const [index, member] of sourcesFor().entries()) {
      try {
        const card = selected(member);
        if (!card) throw new Error(member.source === 'ai' ? '请先生成角色卡或选择其他建卡方式' : '请先导入一张卡或选择其他建卡方式');
        validateChoices(card);
        const clean = { ...readCharacterCard(card, ruleset), ruleset };
        if (names.has(clean.name)) throw new Error('队伍中有同名角色，请改名或换一张卡');
        names.add(clean.name);
        if (card.roleId) {
          if (assigned.has(card.roleId)) throw new Error(`「${roles.get(card.roleId)}」已由${assigned.get(card.roleId)}选择，请换一项身份或预设卡`);
          assigned.set(card.roleId, clean.name);
          clean.roleId = card.roleId;
        }
        cards.push(clean);
      } catch (error) {
        if (index !== active) { active = index; render(); }
        showError(`${seatName(index)} · ${error.message}`);
        return;
      }
    }
    submit({ cards, ruleset, imagesEnabled: !adventure && imagesEnabled,
      ...(adventure && { performers: performers.map(performerChoice) }) });
  }
  function applyJob(job) {
    const previous = current().create;
    const card = professionCard(job, ruleset);
    Object.assign(card, { name: previous.name, background: previous.background, roleId: previous.roleId });
    if (isAdvanced(previous)) enableAdvanced(card);
    current().create = card;
  }
  function reallocate(card, profession) {
    try {
      recommendAllocation(card, rules.occupations, profession);
      root.querySelector('.coc-points').outerHTML = pointsPanel(card, rules.occupations, esc, true);
      refreshPoints(root, card, rules.occupations);
      showError('');
    } catch (error) {
      root.querySelector('[data-profession]').value = card.allocation.profession;
      showError(error.message);
    }
  }
  function refreshTraining(card) {
    root.querySelector('.fifth-training').outerHTML = trainingPanel(card, rules.fifth, esc, true);
    showError('');
  }
  function revealSection(selector) {
    const target = root.querySelector(selector);
    const drawer = root.closest('.drawer-body');
    if (!target || !drawer) return;
    const offset = target.getBoundingClientRect().top - drawer.getBoundingClientRect().top;
    if (offset >= 0 && offset < drawer.clientHeight / 2) return;
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    drawer.scrollBy({ top: offset - 12, behavior });
  }
  root.addEventListener('click', event => {
    const el = event.target.closest('button');
    if (!el || el.disabled || disposed) return;
    const data = el.dataset, member = current();
    if ('stopGeneration' in data) return stopGeneration();
    if (generation || root.querySelector('[data-confirm]')?.disabled) return;
    if ('playSelf' in data) return changePerformer(roster[0]);
    if ('castOpen' in data) {
      choosing = true;
      render();
      revealSection('.setup-sheet');
      root.querySelector('.casting input').focus({ preventScroll: true });
      return;
    }
    if ('generate' in data) return generateCard();
    if ('confirm' in data) return confirmParty();
    const card = selected(member);
    if ('recommendPoints' in data) return reallocate(card);
    if (data.training && trainingInput(el, card, rules.fifth)) return refreshTraining(card);
    if ('switchMode' in data) {
      try { switchMode(card); }
      catch (error) { return showError(error.message); }
    } else if (data.rule) ruleset = data.rule;
    else if (data.seat) { active = Number(data.seat); choosing = false; }
    else if (data.source) {
      if (data.source === 'ai' && member.aiRole === undefined) member.aiRole = selected(member)?.roleId || '';
      member.source = data.source;
    } else if ('undoAi' in data && member.previous) {
      member.ai = member.previous.card;
      member.aiRole = member.ai.roleId;
      member.reason = member.previous.reason;
      member.previous = null;
    }
    else if ('roll' in data) {
      rollAttributes(member.create);
      if (member.create.allocation) recommendAllocation(member.create, rules.occupations);
    }
    else if ('reset' in data) applyJob(member.create.occupation);
    else if ('copy' in data) { member.create = structuredClone(selected(member)); member.source = 'create'; }
    else if (data.preset) {
      const index = Number(data.preset);
      if (index === member.presetIndex) return;
      if (adventure) {
        // Fixed adventures assign the story, inventory and cast to the seat.
        // Each seat can independently use the same profession.
        const { name, background } = member.preset;
        member.preset = { ...structuredClone(drafts.get(ruleset).presets[index]), name, background };
        member.presetIndex = index;
        return render();
      }
      const previousIndex = member.presetIndex;
      const other = sourcesFor().find(entry => entry !== member && entry.source === 'preset' && entry.presetIndex === index);
      // The profession and handout travel together. Names stay with their seats.
      const next = other?.preset ?? structuredClone(drafts.get(ruleset).presets[index]);
      if (other) {
        other.preset = { ...member.preset, name: other.preset.name };
        other.presetIndex = member.presetIndex;
      }
      member.preset = { ...next, name: member.preset.name };
      member.presetIndex = index;
      return refreshPreset(previousIndex, other);
    } else return;
    render();
    if ('switchMode' in data && isAdvanced(card)) revealSection('[data-switch-mode]');
    if (data.seat || 'copy' in data) revealSection(roster ? '.setup-sheet' : '.setup-tabs');
  });
  root.addEventListener('change', async event => {
    const el = event.target;
    const card = selected(current());
    try {
      if ('profession' in el.dataset) return reallocate(card, el.value);
      if (card?.training && (trainingInput(el, card, rules.fifth) || ['level', 'ancestry', 'occupation'].includes(el.dataset.field))) {
        return refreshTraining(card);
      }
      if ('job' in el.dataset && el.value) { applyJob(el.value); render(); }
      if ('save' in el.dataset) await readSave(el);
      if ('file' in el.dataset) await readFile(el);
    } catch (error) { if (el.isConnected) showError(error.message); }
  });
  root.addEventListener('input', event => {
    const el = event.target, data = el.dataset;
    showError('');
    if ('images' in data) { imagesEnabled = el.checked; return; }
    if ('advanced' in data) { drafts.get(ruleset).advanced = el.checked; return; }
    const member = current();
    if ('idea' in data) { member.description = el.value; return; }
    if ('role' in data && member.source === 'ai') {
      member.aiRole = el.value;
      const hint = root.querySelector('[data-role-hint]');
      hint.textContent = scenario.roles.find(role => role.id === el.value)?.publicSummary || '';
      hint.hidden = !hint.textContent;
    }
    const card = selected(member);
    if (!card) return;
    if (card.allocation && pointsInput(el, card, rules.occupations)) return refreshPoints(root, card, rules.occupations);
    if (data.field) card[data.field] = el.type === 'number' ? el.valueAsNumber : el.value;
    if (data.attribute) card.attributes[data.attribute] = el.valueAsNumber;
    if (data.skill) card.skills[data.skill] = el.type === 'number' ? el.valueAsNumber : Number(el.value);
    if ('role' in data) card.roleId = el.value;
    if (data.attribute === 'CON' || ['level','occupation'].includes(data.field)) delete card.maxHp;
    if (data.field === 'name' || (adventure && data.field === 'occupation')) {
      const seat = root.querySelector(`[data-seat="${active}"]`);
      seat.querySelector('strong').textContent = seatName(active);
      seat.querySelector('small').textContent = seatStatus(member);
      if (adventure) updateCastTitle();
    }
    updateStats();
  });
  render();
  return () => { disposed = true; stopGeneration(); };
}
