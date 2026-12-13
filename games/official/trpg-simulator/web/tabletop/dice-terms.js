function compare(value, operator, target) {
  switch (operator) {
    case '<': return value < target;
    case '<=': return value <= target;
    case '>': return value > target;
    case '>=': return value >= target;
    case '!=': return value !== target;
    default: return value === target;
  }
}

export class RollTerm {
  constructor({ options = {}, evaluated = false } = {}) {
    this.options = { ...options };
    this._evaluated = evaluated;
  }
  get evaluated() { return this._evaluated; }
  get flavor() { return this.options.flavor || ''; }
  get formula() { return this.expression + (this.flavor ? '[' + this.flavor + ']' : ''); }
  get dice() { return []; }
  get isDeterministic() { return !this.dice.length; }
  evaluateSync(options = {}) {
    if (!this.evaluated) {
      this._evaluateSync(options);
      this._evaluated = true;
    }
    return this;
  }
  async evaluate(options) { return this.evaluateSync(options); }
  toJSON() {
    const { _evaluated, ...fields } = this;
    return { ...fields, class: this.constructor.name, evaluated: this.evaluated };
  }
  static fromData(data) {
    const types = globalThis.CONFIG?.Dice?.termTypes || terms;
    const Term = Object.hasOwn(types, data.class) ? types[data.class] :
      Object.values(globalThis.CONFIG?.Dice?.terms ?? {}).find(type => type?.name === data.class);
    if (typeof Term !== 'function' || !(Term.prototype instanceof RollTerm)) throw new Error('无法读取骰式项');
    return new Term(data);
  }
}

export class NumericTerm extends RollTerm {
  constructor({ number, ...data }) { super(data); this.number = number; }
  get expression() { return String(this.number); }
  get total() { return this.number; }
  _evaluateSync() {}
}

export class OperatorTerm extends RollTerm {
  constructor({ operator, ...data }) { super(data); this.operator = operator; }
  get expression() { return this.operator; }
  get total() { return this.operator; }
  _evaluateSync() {}
}

class ResultsTerm extends RollTerm {
  constructor({ results = [], modifiers = [], margin = 0, ...data }) {
    super(data);
    this.results = results.map(row => ({ ...row }));
    this.modifiers = [...modifiers];
    this.margin = margin;
  }
  get values() { return this.results.filter(row => row.active).map(row => row.result); }
  get total() {
    return this.results.reduce((sum, row) => row.active ? sum + (row.count ?? row.result) : sum, -this.margin);
  }
  modify(modifier, options) {
    const active = this.results.filter(row => row.active);
    const keep = /^([kd])([hl]?)(\d*)$/.exec(modifier);
    if (keep) {
      const [, kind, order, n] = keep;
      const high = order ? order === 'h' : kind === 'k';
      active.sort((a, b) => high ? b.result - a.result : a.result - b.result);
      active.forEach((row, i) => {
        if ((i < Number(n || 1)) !== (kind === 'k')) Object.assign(row, { active: false, discarded: true });
      });
      return;
    }
    const match = /^(rr?|xo?|cs|cf|df|sf|ms|min|max|even|odd|c)(?:(\d+)?(<=|>=|!=|==|=|<|>))?(-?\d+)?$/.exec(modifier);
    if (!match) throw new Error('不支持的骰子修饰符 ' + modifier);
    const [, kind, cap, operator, threshold] = match;
    const target = Number(threshold ?? (['r','rr','df','sf','cf'].includes(kind) ? 1 : this.faces));
    if (kind === 'ms') { this.margin += target; return; }
    if (['r','rr','x','xo'].includes(kind)) {
      if (!(this instanceof DiceTerm)) throw new Error('此修饰符仅适用于单组骰子');
      const reroll = kind.startsWith('r');
      let remaining = cap === undefined ? Infinity : Number(cap);
      for (const row of active) {
        if (!remaining || !compare(row.result, operator, target)) continue;
        remaining--;
        if (reroll) Object.assign(row, { rerolled: true, active: false });
        else row.exploded = true;
        const extra = this.roll(options);
        if ((kind === 'rr' || kind === 'x') && !options.minimize && !options.maximize) active.push(extra);
      }
      return;
    }
    for (const row of active) {
      const hit = kind === 'odd' ? Boolean(row.result % 2) : kind === 'even' ? row.result % 2 === 0 :
        compare(row.result, operator, target);
      if (kind === 'min' || kind === 'max') {
        if (kind === 'min' ? row.result < target : row.result > target) {
          row.originalResult ??= row.result;
          row.result = target;
        }
      } else if (kind === 'df' || kind === 'sf') {
        if (hit) Object.assign(row, { failure: true, count: kind === 'df' ? -1 : -row.result });
      } else {
        row[kind === 'cf' ? 'failure' : 'success'] = hit;
        row.count = Number(hit);
      }
    }
  }
}

export class DiceTerm extends ResultsTerm {
  static DENOMINATION = 'd';
  constructor({ number = 1, faces, minValue = 1, ...data }) {
    super(data);
    this.number = number;
    this.faces = faces;
    this.minValue = minValue;
  }
  get dice() { return [this]; }
  get denomination() { return this.constructor.DENOMINATION; }
  get expression() {
    return (this.number?.formula ?? this.number) + 'd' +
      (this.denomination === 'd' ? this.faces?.formula ?? this.faces : this.denomination) + this.modifiers.join('');
  }
  roll({ minimize, maximize, budget } = {}) {
    if (budget && --budget.remaining < 0) throw new Error('单次掷骰最多产生 1000 个骰点');
    const random = globalThis.CONFIG?.Dice?.randomUniform ?? Math.random;
    const index = maximize ? this.faces - 1 : minimize ? 0 : Math.floor(random() * this.faces);
    const row = { result: index + this.minValue, active: true };
    this.results.push(row);
    return row;
  }
  _evaluateSync(options) {
    options = { budget: { remaining: 1000 }, ...options };
    for (const key of ['number', 'faces']) {
      if (this[key] instanceof RollTerm) this[key] = this[key].evaluateSync(options).total;
    }
    if (!Number.isInteger(this.number) || this.number < 1 || this.number > 1000 ||
        !Number.isInteger(this.faces) || this.faces < 1 || this.faces > 1000000) throw new Error('骰子数量或面数超限');
    for (let i = 0; i < this.number; i++) this.roll(options);
    for (const modifier of this.modifiers) this.modify(modifier, options);
  }
}

export class Die extends DiceTerm {}
export class FateDie extends DiceTerm {
  static DENOMINATION = 'f';
  constructor(data) { super({ ...data, faces: 3, minValue: -1 }); }
}
export class Coin extends DiceTerm {
  static DENOMINATION = 'c';
  constructor(data) { super({ ...data, faces: 2, minValue: 0 }); }
}

export class PoolTerm extends ResultsTerm {
  constructor({ terms: formulas = [], rolls = [], ...data }) {
    super(data);
    this.terms = formulas;
    this.rolls = rolls;
  }
  get expression() { return '{' + this.terms.join(', ') + '}' + this.modifiers.join(''); }
  get dice() { return this.rolls.flatMap(roll => roll.dice); }
  _evaluateSync(options) {
    this.results = this.rolls.map(roll => ({ result: roll.evaluateSync(options).total, active: true }));
    for (const modifier of this.modifiers) this.modify(modifier, options);
  }
}

export const terms = { RollTerm, NumericTerm, OperatorTerm, DiceTerm, Die, Coin, FateDie, PoolTerm };
