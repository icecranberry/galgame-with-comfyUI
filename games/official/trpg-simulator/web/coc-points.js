import { cocSkillBases } from './card-import.js';

export const cocExamples = {
  侦查:'发现隐藏物件', 图书馆:'查找文献', 聆听:'分辨声响', 话术:'临场圆谎', 说服:'以理服人', 心理学:'判断真实意图',
  格斗:'近身搏斗', 闪避:'避开攻击', 急救:'处理伤口', 神秘学:'辨认仪式', 锁匠:'打开门锁', 潜行:'隐蔽移动',
};
const skillNames = Object.keys(cocExamples);
const statNames = { DEX: '敏捷', STR: '力量' };
const sum = values => Object.values(values).reduce((total, value) => total + value, 0);
const display = value => Number.isFinite(value) ? value : '—';

function budgets(attributes, profile) {
  const [best] = [...profile.stats].sort((a, b) => attributes[b] - attributes[a]);
  return {
    occupation: best ? (attributes.EDU + attributes[best]) * 2 : attributes.EDU * 4,
    formula: best ? `教育 × 2 ＋ ${statNames[best]} × 2` : '教育 × 4',
    interest: attributes.INT * 2,
  };
}

function totalFor(base, allocation, skill) {
  return base[skill] + (allocation.occupation[skill] ?? 0) + (allocation.interest[skill] ?? 0);
}

// Preserve the card's strongest skills first, then spread surplus points across
// eligible skills. One extra point per pass keeps the ranking stable at high EDU.
function distribute(points, skills, scores, targets) {
  const spent = {};
  if (!Number.isInteger(points) || points <= 0) return spent;
  function add(skill, amount) {
    if (!Number.isInteger(amount) || amount <= 0) return;
    spent[skill] = (spent[skill] || 0) + amount;
    scores[skill] += amount;
    points -= amount;
  }
  for (const skill of skills) add(skill, Math.min(points, targets[skill] - scores[skill]));
  while (points > 0 && skills.some(skill => scores[skill] < 99)) {
    for (const skill of skills) {
      if (points === 0) break;
      if (scores[skill] < 99) add(skill, 1);
    }
  }
  return spent;
}

export function recommendAllocation(card, occupations, preferredProfession, priorities = []) {
  if (Object.values(card.attributes).some(value => !Number.isInteger(value) || value < 1 || value > 99)) {
    throw new Error('请先把人物属性填为 1–99 的整数，再重新配点');
  }
  const profession = preferredProfession || card.allocation?.profession ||
    Object.keys(occupations).find(name => card.occupation?.includes(name)) || '通用';
  const profile = occupations[profession];
  const budget = budgets(card.attributes, profile);
  const [min, max] = profile.credit;
  const credit = Math.max(min, Math.min(max, Math.round(budget.occupation / 12) || 0));
  const scores = cocSkillBases(card.attributes.DEX);
  // Keep the AI's order even when two quick-start skills share the same score.
  const ranked = [...skillNames].sort((a, b) => (card.skills[b] || 0) - (card.skills[a] || 0));
  const ordered = [...new Set([...priorities.filter(skill => skillNames.includes(skill)), ...ranked])];
  const targets = {};
  ordered.forEach((skill, index) => {
    targets[skill] = Math.min(99, Math.max(Math.round(card.skills[skill]) || 0, 75 - 5 * index));
  });
  const jobSkills = ordered.filter(skill => profile.skills.includes(skill));
  const occupation = distribute(budget.occupation - credit, jobSkills, scores, targets);
  const interest = distribute(budget.interest, ordered, scores, targets);
  card.allocation = { profession, credit, occupation, interest };
  card.skills = scores;
}

function validatePool(pool, skills, label) {
  if (!pool || typeof pool !== 'object' || Array.isArray(pool)) throw new Error(`${label}格式有误`);
  for (const [skill, value] of Object.entries(pool)) {
    if (!skills.includes(skill)) throw new Error(`${label}包含模板以外的技能`);
    if (!Number.isInteger(value) || value < 0) throw new Error(`${skill}的${label}须为非负整数`);
  }
}

export function validatePoints(card, occupations) {
  if (card.allocation === undefined) return;
  const { profession, credit, occupation, interest } = card.allocation || {};
  if (typeof profession !== 'string' || !Object.hasOwn(occupations, profession)) throw new Error('请选择七版配点模板');
  const profile = occupations[profession];
  const budget = budgets(card.attributes, profile);
  const [min, max] = profile.credit;
  if (budget.occupation < min) throw new Error(`职业点不足以支付最低信用评级 ${min}，请调整属性或更换配点模板`);
  if (!Number.isInteger(credit) || credit < min || credit > max) throw new Error(`信用评级须为 ${min}–${max} 的整数`);
  validatePool(occupation, profile.skills, '职业点');
  validatePool(interest, skillNames, '兴趣点');
  const base = cocSkillBases(card.attributes.DEX);
  for (const skill of skillNames) {
    const value = totalFor(base, card.allocation, skill);
    if (value > 99) throw new Error(`${skill}最高为 99，请减去 ${value - 99} 点`);
    if (card.skills[skill] !== value) throw new Error(`${skill}与分配的点数不符，请重新配点`);
  }
  const excess = credit + sum(occupation) - budget.occupation;
  if (excess > 0) throw new Error(`职业点超出 ${excess} 点，请减少职业分配或调低信用评级`);
  if (sum(interest) > budget.interest) throw new Error(`兴趣点超出 ${sum(interest) - budget.interest} 点，请减少兴趣分配`);
}

export function pointsInput(el, card, occupations) {
  const allocation = card.allocation;
  if (!allocation) return false;
  if ('credit' in el.dataset) {
    allocation.credit = el.valueAsNumber;
    return true;
  }
  const pool = el.dataset.occupation ? 'occupation' : 'interest';
  const skill = el.dataset[pool];
  if (!skillNames.includes(skill)) return false;
  if (pool === 'occupation' && !occupations[allocation.profession].skills.includes(skill)) return false;
  if ((el.value === '' && !el.validity?.badInput) || el.valueAsNumber === 0) delete allocation[pool][skill];
  else allocation[pool][skill] = el.valueAsNumber;
  card.skills[skill] = totalFor(cocSkillBases(card.attributes.DEX), allocation, skill);
  return true;
}

export function pointsPanel(card, occupations, esc, editable) {
  const { allocation } = card;
  const profile = occupations[allocation.profession];
  const [min, max] = profile.credit;
  const base = cocSkillBases(card.attributes.DEX);
  const options = Object.keys(occupations).map(name =>
    `<option ${name === allocation.profession ? 'selected' : ''}>${esc(name)}</option>`).join('');
  function cell(skill, pool, label) {
    if (pool === 'occupation' && !profile.skills.includes(skill)) return '—';
    const amount = allocation[pool][skill] ?? 0;
    if (!editable) return esc(amount);
    return `<input type="number" inputmode="numeric" data-${pool}="${skill}" aria-label="${skill}${label}" min="0" max="98" value="${esc(amount)}">`;
  }
  return `<section class="coc-points">
    <div class="coc-profile">
      <label>配点模板<select data-profession ${editable ? '' : 'disabled'}>${options}</select></label>
      <label>信用评级 · ${min}–${max}<input type="number" inputmode="numeric" data-credit aria-label="信用评级" min="${min}" max="${max}" value="${esc(allocation.credit)}" ${editable ? '' : 'readonly'}></label>
      ${editable ? '<button type="button" data-recommend-points>一键重配</button>' : ''}
    </div>
    <p>${editable ? '切换模板会按现有强项重新配点。' : ''}信用评级反映经济状况，与本职技能共用职业点。兴趣点可加给任意技能，单项最高 99。</p>
    <table aria-label="七版调查技能配点">
      <colgroup><col><col><col><col><col></colgroup>
      <thead>
        <tr><td colspan="5"><div class="coc-budget" aria-live="polite">
          <div>职业点 <b data-budget="occupation"></b><small data-formula></small></div>
          <div>兴趣点 <b data-budget="interest"></b><small>智力 × 2</small></div>
          <p data-points-error hidden></p>
        </div></td></tr>
        <tr><th scope="col">调查技能</th><th scope="col">基础</th><th scope="col">职业</th><th scope="col">兴趣</th><th scope="col">合计</th></tr>
      </thead>
      <tbody>${skillNames.map(skill => `<tr>
        <th scope="row">${skill}<small>${cocExamples[skill]}</small></th>
        <td data-base="${skill}">${display(base[skill])}</td>
        <td>${cell(skill, 'occupation', '职业点')}</td>
        <td>${cell(skill, 'interest', '兴趣点')}</td>
        <td data-total="${skill}">${display(card.skills[skill])}</td>
      </tr>`).join('')}</tbody>
    </table>
  </section>`;
}

export function refreshPoints(root, card, occupations) {
  const panel = root.querySelector('.coc-points');
  if (!panel || !card.allocation) return;
  const { credit, profession, occupation, interest } = card.allocation;
  const budget = budgets(card.attributes, occupations[profession]);
  function balance(key, used) {
    const left = budget[key] - used;
    const el = panel.querySelector(`[data-budget="${key}"]`);
    el.textContent = `${left < 0 ? '超出' : '剩余'} ${display(Math.abs(left))} / ${display(budget[key])}`;
    el.classList.toggle('over-limit', left < 0);
  }
  balance('occupation', credit + sum(occupation));
  balance('interest', sum(interest));
  panel.querySelector('[data-formula]').textContent = budget.formula;
  const base = cocSkillBases(card.attributes.DEX);
  panel.querySelector('[data-base="闪避"]').textContent = display(base.闪避);
  for (const cell of panel.querySelectorAll('[data-total]')) {
    const skill = cell.dataset.total;
    const total = totalFor(base, card.allocation, skill);
    card.skills[skill] = total;
    cell.textContent = display(total);
    cell.classList.toggle('over-limit', !Number.isInteger(total) || total < 1 || total > 99);
  }
  const error = panel.querySelector('[data-points-error]');
  try {
    validatePoints(card, occupations);
    error.hidden = true;
  } catch (problem) {
    error.textContent = problem.message;
    error.hidden = false;
  }
}
