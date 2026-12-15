import { getProperty } from './core.js';
import { terms, RollTerm, OperatorTerm, NumericTerm, PoolTerm, Die, Coin, FateDie } from './dice-terms.js';

class MathTerm extends RollTerm {
  constructor({ fn, rolls, ...data }) {
    super(data);
    this.fn = fn;
    this.rolls = rolls;
  }
  get dice() { return this.rolls.flatMap(roll => roll.dice); }
  get expression() { return this.fn + '(' + this.rolls.map(roll => roll.formula).join(', ') + ')'; }
  get total() {
    const args = this.rolls.map(roll => roll.total);
    return this.fn ? Math[this.fn](...args) : args[0];
  }
  _evaluateSync(options) { for (const roll of this.rolls) roll.evaluateSync(options); }
}

class ParentheticalTerm extends MathTerm {
  constructor(data) { super({ ...data, fn: '' }); }
}
Object.assign(terms, { MathTerm, ParentheticalTerm });

const denominations = { d: Die, f: FateDie, c: Coin };
const invalid = () => new Error('无效的掷骰公式');
const math = new Set(['ceil', 'floor', 'round', 'abs', 'max', 'min', 'sqrt', 'pow', 'trunc', 'sign']);
const operators = { '+': 1, '-': 1, '*': 2, '/': 2, '%': 2, '**': 3 };
const own = (object, key) => Object.hasOwn(object, key) ? object[key] : undefined;

// Parse only this grammar. No expression, identifier, or flavor text is executable.
function parse(source) {
  if (!source || source.length > 4096) throw invalid();
  let cursor = 0, depth = 0, count = 0;
  function read(re) {
    re.lastIndex = cursor;
    const match = re.exec(source);
    if (!match) return;
    cursor = re.lastIndex;
    return match[0];
  }
  function requireMatch(re) {
    const value = read(re);
    if (value === undefined) throw invalid();
    return value;
  }
  function modifiers() {
    const result = [];
    for (;;) {
      const mod = read(/(?:[kd](?!f)[hl]?\d*|(?:min|max|ms)-?\d+|even|odd|c[01]|(?:rr?|xo?|cs|cf|df|sf)(?:(?:\d+)?(?:[<>!]=|==|[<>=])(?:\(-?\d+\)|-?\d+)|\d+)?)/iy);
      if (!mod) return result;
      result.push(mod.toLowerCase().replace(/[()]/g, ''));
      if (result.length > 32) throw invalid();
    }
  }
  function subrolls() {
    const rolls = [];
    do {
      const start = cursor;
      const list = expression();
      const roll = new Roll(source.slice(start, cursor));
      roll.terms = list;
      rolls.push(roll);
    } while (read(/,/y));
    return rolls;
  }
  function atom() {
    if (++count > 200) throw invalid();
    const fn = read(/(?:ceil|floor|round|abs|max|min|sqrt|pow|trunc|sign)(?=\()/iy)?.toLowerCase();
    let value;
    if (read(/\{/y)) {
      const rolls = subrolls();
      requireMatch(/\}/y);
      value = new PoolTerm({ rolls, terms: rolls.map(roll => roll.formula), modifiers: modifiers() });
    } else if (read(/\(/y)) {
      const rolls = subrolls();
      requireMatch(/\)/y);
      if (fn === 'pow' ? rolls.length !== 2 : !['max','min'].includes(fn) && rolls.length !== 1) throw invalid();
      value = fn ? new MathTerm({ fn, rolls }) : new ParentheticalTerm({ rolls });
    } else {
      const number = read(/(?:\d+(?:\.\d+)?|\.\d+)/y);
      if (number) value = new NumericTerm({ number: Number(number) });
    }
    if (read(/d/iy)) {
      const number = value instanceof NumericTerm ? value.number : value ?? 1;
      let faces = read(/\d+/y), key = 'd';
      if (faces) faces = Number(faces);
      else if (read(/\(/y)) {
        const rolls = subrolls();
        requireMatch(/\)/y);
        if (rolls.length !== 1) throw invalid();
        faces = new ParentheticalTerm({ rolls });
      } else key = requireMatch(/[a-z]/iy).toLowerCase();
      const Term = own(globalThis.CONFIG?.Dice?.terms || denominations, key);
      if (!Term || key === 'd' && !Number.isFinite(faces) && !(faces instanceof ParentheticalTerm)) throw invalid();
      value = new Term({ number, faces, modifiers: modifiers() });
    }
    if (!value) throw invalid();
    const flavor = read(/\[[^\]\n]*\]/y);
    if (flavor) value.options.flavor = flavor.slice(1, -1);
    return value;
  }
  function expression() {
    if (++depth > 32) throw invalid();
    const list = [];
    let operator;
    do {
      const sign = read(/[+-]/y);
      if (sign) list.push(new OperatorTerm({ operator: sign }));
      list.push(atom());
      operator = read(/\*\*|[+\-*/%]/y);
      if (operator) list.push(new OperatorTerm({ operator }));
    } while (operator);
    depth--;
    return list;
  }
  const list = expression();
  if (cursor !== source.length) throw invalid();
  return list;
}

function calculate(list, options) {
  let index = 0;
  function value(precedence) {
    const sign = list[index]?.operator;
    if (sign === '-' || sign === '+') index++;
    const term = list[index++];
    if (!term || term instanceof OperatorTerm) throw invalid();
    let total = term.evaluateSync(options).total * (sign === '-' ? -1 : 1);
    while (index < list.length) {
      const operator = list[index].operator, rank = own(operators, operator);
      if (!rank) throw invalid();
      if (rank < precedence) break;
      index++;
      const right = value(rank + (operator === '**' ? 0 : 1));
      switch (operator) {
        case '+': total += right; break;
        case '-': total -= right; break;
        case '*': total *= right; break;
        case '/': total /= right; break;
        case '%': total %= right; break;
        case '**': total **= right; break;
      }
    }
    if (!Number.isFinite(total)) throw invalid();
    return total;
  }
  return value(1);
}

function hydrate(data) {
  if (data instanceof RollTerm) return data;
  if (data.class === 'MathTerm' && !math.has(data.fn)) throw invalid();
  const row = { ...data };
  if (row.rolls) row.rolls = row.rolls.map(roll => Roll.fromData(roll));
  for (const key of ['number', 'faces']) if (row[key]?.class) row[key] = hydrate(row[key]);
  return RollTerm.fromData(row);
}

export class Roll {
  constructor(formula, data = {}, options = {}) {
    this.formula = String(formula);
    this.data = data;
    this.options = options;
  }
  static create(...args) { return new this(...args); }
  static parse(formula, data) {
    const resolved = this.replaceFormulaData(formula, data).replace(/\[[^\]\n]*\]|\s+/g, item => item.startsWith('[') ? item : '');
    return parse(resolved);
  }
  static fromTerms(list, options) {
    const roll = new this(list.map(term => term.formula).join(' '), {}, options);
    roll.terms = list;
    if (list.every(term => term.evaluated)) roll.evaluateSync();
    return roll;
  }
  static fromData(data) {
    const roll = new this(data.formula, {}, data.options);
    // Older worlds serialized only the final dice. Never re-roll when viewing history.
    roll.terms = data.terms?.map(hydrate) ?? (data.dice || []).map(die => new Die({ ...die, evaluated: true }));
    return Object.assign(roll, { total: data.total, _evaluated: Number.isFinite(data.total), result: data.result });
  }
  static fromJSON(text) { return this.fromData(JSON.parse(text)); }
  static validate(formula) {
    try { new this(formula).evaluateSync({ minimize: true }); return true; }
    catch { return false; }
  }
  static replaceFormulaData(formula, data, { missing = '0' } = {}) {
    return String(formula).replace(/@([\p{L}\p{N}_.]+)/gu, (_, key) => String(Number(getProperty(data, key) ?? missing)));
  }
  get terms() { return this._terms ??= this.constructor.parse(this.formula, this.data); }
  set terms(list) { this._terms = list; }
  get dice() { return this.terms.flatMap(term => term.dice); }
  get evaluated() { return Boolean(this._evaluated); }
  get isDeterministic() { return this.terms.every(term => term.isDeterministic); }
  toJSON() {
    // Never serialize the actor or unused roll data into a shared chat message.
    return { class: this.constructor.name, formula: this.formula, options: this.options, terms: this.terms.map(term => term.toJSON()),
      total: this.total, evaluated: this.evaluated, result: this.result };
  }
  clone() { return new this.constructor(this.formula, this.data, this.options); }
  reroll(options) { return this.clone().evaluate(options); }
  evaluateSync(options = {}) {
    if (this.evaluated) return this;
    this.total = calculate(this.terms, { budget: { remaining: 1000 }, ...options });
    this.result = this.terms.map(term => String(term.total)).join(' ');
    this._evaluated = true;
    return this;
  }
  async evaluate(options) { return this.evaluateSync(options); }
  async roll(options) { return this.evaluate(options); }
  get breakdown() {
    const lines = [];
    function collect(list, level = 0) {
      for (const term of list) {
        if (term.results?.length) {
          const points = term.results.map(row => {
            let label = row.originalResult === undefined ? String(row.result) : row.originalResult + '→' + row.result;
            if (row.rerolled) label += ' 重掷';
            else if (!row.active) label += ' 舍弃';
            else {
              if (row.exploded) label += ' 爆骰';
              if (row.count !== undefined) label += ' 计' + row.count;
            }
            return { label, active: row.active, success: row.success, failure: row.failure };
          });
          lines.push({ level, label: term.formula + ' = ' + term.total, points });
        }
        for (const roll of term.rolls || []) collect(roll.terms, level + 1);
      }
    }
    collect(this.terms);
    return lines;
  }
  tooltipElement() {
    const tooltip = document.createElement('div');
    tooltip.className = 'dice-tooltip';
    for (const line of this.breakdown) {
      const group = document.createElement('div');
      group.className = 'dice-group';
      group.style.paddingLeft = Math.min(line.level, 4) * 8 + 'px';
      const heading = document.createElement('small');
      heading.textContent = line.label;
      group.append(heading);
      for (const point of line.points) {
        const node = document.createElement('span');
        node.className = !point.active ? 'discarded' : point.failure ? 'failure' : point.success ? 'success' : '';
        node.textContent = point.label;
        group.append(node);
      }
      tooltip.append(group);
    }
    return tooltip;
  }
  async getTooltip() {
    await this.evaluate();
    return this.tooltipElement().outerHTML;
  }
  async render({ isPrivate = false } = {}) {
    await this.evaluate();
    const root = document.createElement('div');
    root.className = 'dice-roll';
    root.textContent = isPrivate ? '私密掷骰' : this.formula + ' → ' + this.total;
    if (!isPrivate) root.append(this.tooltipElement());
    return root.outerHTML;
  }
  async toMessage(data = {}, { create = true, rollMode, messageMode } = {}) {
    await this.evaluate();
    const message = { speaker: ChatMessage.getSpeaker(), content: this.formula + ' → ' + this.total, rolls: [this], ...data };
    if (!message.whisper) ChatMessage.applyRollMode(message, messageMode || rollMode || game.settings.get('core', 'messageMode'));
    return create ? ChatMessage.create(message) : message;
  }
}

export function registerDice() {
  Roll.CHAT_TEMPLATE = 'templates/dice/roll.html';
  CONFIG.Dice.fulfillment = { methods: { default: { label: '虚拟骰', interactive: false } } };
  Object.assign(CONFIG.Dice, { terms: { ...denominations }, termTypes: { ...terms }, randomUniform: () => Math.random() });
  Object.assign(foundry.dice, { terms, Roll });
  Object.assign(window, { RollTerm, DiceTerm: terms.DiceTerm, Die, PoolTerm, NumericTerm, OperatorTerm });
}
