const abilityNames = { INT: '智力', WIS: '感知', CHA: '魅力' };
const labels = { subclass: '子职业', feats: '专长', cantrips: '戏法', spells: '法术' };

function classRules(card, options) {
  const job = card.occupation?.trim();
  return Object.hasOwn(options.classes, job) ? options.classes[job] : null;
}

export function trainingLimits(card, options) {
  const job = classRules(card, options);
  const level = card.level;
  if (!job || !Number.isInteger(level) || level < 1 || level > 20) {
    return { feats: 0, cantrips: 0, spells: 0, maxLevel: 0 };
  }
  const feats = job.featLevels.filter(required => required <= level).length;
  const casting = options.casting[job.casting].findLast(row => row.level <= level);
  return { feats, cantrips: casting?.cantrips ?? 0, spells: casting?.spells ?? 0, maxLevel: casting?.maxLevel ?? 0 };
}

// Cantrips and ranked spells use separate allowances but share one list in a saved build.
function groupsFor(card, options) {
  const job = classRules(card, options);
  const limits = trainingLimits(card, options);
  const training = card.training;
  const groups = {
    subclass: { max: Number(card.level >= options.subclassLevel), choices: Object.keys(job.subclasses), selected: training?.subclass ? [training.subclass] : [] },
    feats: { max: limits.feats, choices: Object.keys(options.feats), selected: [...(training?.feats ?? [])] },
    cantrips: { max: limits.cantrips, choices: [], selected: [] },
    spells: { max: limits.spells, choices: [], selected: [] },
  };
  for (const [name, spell] of Object.entries(options.spells)) {
    if (spell.level > limits.maxLevel || !spell.classes.includes(card.occupation.trim())) continue;
    const group = spell.level === 0 ? groups.cantrips : groups.spells;
    group.choices.push(name);
  }
  for (const name of training?.spells ?? []) {
    const group = options.spells[name]?.level === 0 ? groups.cantrips : groups.spells;
    group.selected.push(name);
  }
  return groups;
}

export function validateTraining(card, options) {
  if (card.training === undefined) return;
  if (!classRules(card, options)) throw new Error('进阶车卡请从职业模板中选择一种五版职业');
  if (!Number.isInteger(card.level) || card.level < 1 || card.level > 20) throw new Error('角色等级应为 1–20 的整数');
  const training = card.training;
  if (typeof training?.subclass !== 'string' || !Array.isArray(training.feats) || !Array.isArray(training.spells)) {
    throw new Error('进阶选项格式有误，请按职业重新推荐');
  }
  for (const [key, { max, choices, selected }] of Object.entries(groupsFor(card, options))) {
    if (!max && selected.length) throw new Error(`当前职业和等级尚未开放${labels[key]}，请清空或按职业推荐`);
    if (selected.length > max) throw new Error(`当前最多可选 ${max} 项${labels[key]}`);
    if (new Set(selected).size !== selected.length) throw new Error(`${labels[key]}不能重复选择`);
    if (selected.some(name => !choices.includes(name))) throw new Error(`请检查${labels[key]}是否适合当前职业和等级`);
  }
}

function recommended({ max, choices }, preferences, defaults) {
  const requested = Array.isArray(preferences) ? preferences : [];
  return [...new Set([...requested, ...defaults, ...choices])].filter(name => choices.includes(name)).slice(0, max);
}

export function recommendTraining(card, options, preferences = {}) {
  const job = classRules(card, options);
  card.training = { subclass: '', feats: [], spells: [] };
  if (!job || !Number.isInteger(card.level) || card.level < 1 || card.level > 20) return card.training;
  const groups = groupsFor(card, options);
  const cantrips = recommended(groups.cantrips, preferences?.spells, job.recommendedSpells);
  const spells = recommended(groups.spells, preferences?.spells, job.recommendedSpells);
  card.training = {
    subclass: recommended(groups.subclass, [preferences?.subclass], [])[0] || '',
    feats: recommended(groups.feats, preferences?.feats, job.recommendedFeats),
    spells: [...cantrips, ...spells],
  };
  return card.training;
}

export function trainingInput(el, card, options) {
  const key = el.dataset.training;
  if (key === 'recommend') {
    recommendTraining(card, options, card.training);
    return true;
  }
  if (!Object.hasOwn(labels, key) || !card.training || !classRules(card, options)) return false;
  const groups = groupsFor(card, options);
  const { selected, choices, max } = groups[key];
  const index = Number(el.dataset.index);
  if (!Number.isInteger(index) || index < 0 || index > selected.length) return false;
  if (el.value) {
    if (index >= max || !choices.includes(el.value) || selected.includes(el.value)) return false;
    selected[index] = el.value;
  } else selected.splice(index, 1);
  card.training.subclass = groups.subclass.selected[0] || '';
  card.training.feats = groups.feats.selected;
  card.training.spells = [...groups.cantrips.selected, ...groups.spells.selected];
  return true;
}

export function trainingPanel(card, options, esc, editable) {
  const job = classRules(card, options);
  const ancestry = card.ancestry?.trim();
  const trait = Object.hasOwn(options.ancestries, ancestry) ? options.ancestries[ancestry] : '';
  const list = editable ? `<datalist id="fifth-ancestries">${Object.keys(options.ancestries).map(name => `<option value="${esc(name)}"></option>`).join('')}</datalist>` : '';
  const origin = trait ? `<p><b>${esc(ancestry)}特性</b>　${esc(trait)}</p>` : '<small>可在种族栏选择常见种族查看特性，或自行填写种族名称。</small>';
  const wrap = content => `<div class="fifth-training">${list}${trait || editable ? origin : ''}${content}</div>`;
  if (!job) return wrap('<p class="training-error">请先填写五版职业，可参考职业模板。</p>');
  if (!Number.isInteger(card.level) || card.level < 1 || card.level > 20) return wrap('<p class="training-error">等级范围为 1–20。</p>');

  const limits = trainingLimits(card, options);
  const groups = groupsFor(card, options);
  const problems = [];
  const sections = [];
  const locked = [];
  if (card.level < options.subclassLevel) locked.push(`${options.subclassLevel} 级可选子职业`);
  if (!limits.feats) locked.push(`${job.featLevels[0]} 级可选专长`);
  const start = options.casting[job.casting][0];
  if (start && !limits.spells) locked.push(`${start.level} 级开始施法`);

  function optionName(key, name) {
    const level = options.spells[name]?.level;
    return key === 'spells' && level ? `${level} 环 · ${esc(name)}` : esc(name);
  }
  function description(key, name) {
    if (key === 'subclass') return job.subclasses[name];
    if (key === 'feats') return options.feats[name];
    return options.spells[name].description;
  }

  for (const [key, { choices, max, selected }] of Object.entries(groups)) {
    if (!selected.length && (!editable || !max)) continue;
    const slots = [...selected];
    if (editable && slots.length < max) slots.push('');
    const rows = slots.map((value, index) => {
      const invalid = value && (index >= max || !choices.includes(value) || selected.indexOf(value) !== index);
      if (invalid) problems.push(value);
      const hint = value && !invalid ? `<small>${esc(description(key, value))}</small>` : '';
      if (!editable) return `<div><b>${optionName(key, value)}</b>${hint}</div>`;
      const available = index < max ? choices : [];
      return `<label><select data-training="${key}" data-index="${index}" aria-label="${labels[key]} ${index + 1}" ${invalid ? 'aria-invalid="true"' : ''}>
        <option value="">${value ? '清除此项' : `选择${labels[key]}`}</option>
        ${invalid ? `<option value="${esc(value)}" selected disabled>${esc(value)} · 需调整</option>` : ''}
        ${available.map(name => `<option value="${esc(name)}" ${name === value && !invalid ? 'selected' : selected.includes(name) ? 'disabled' : ''}>${optionName(key, name)}</option>`).join('')}
      </select>${hint}</label>`;
    });
    const cap = editable ? `<span>${selected.length} / ${max}</span>` : '';
    sections.push(`<section><h3>${labels[key]}${cap}</h3><div class="training-slots">${rows.join('')}</div></section>`);
  }
  const casting = limits.spells ? `<p>${esc(card.occupation)}以${abilityNames[job.ability]}施法，当前最高可选 ${limits.maxLevel} 环。${limits.cantrips ? '戏法是可反复施展的基础魔法。' : ''}</p>` : '';
  const warning = problems.length ? `<p class="training-error" role="alert">请调整「${esc(problems.join('、'))}」，或按职业推荐替换不适用的选项。</p>` : '';
  const suggest = editable && sections.length ? '<button type="button" data-training="recommend">按职业推荐</button>' : '';
  return wrap(`<div class="setup-section"><h3>${esc(card.occupation)} · ${card.level} 级</h3>${suggest}</div>
    ${casting}${editable && locked.length ? `<small>${locked.join('，')}。</small>` : ''}${warning}${sections.join('')}`);
}
