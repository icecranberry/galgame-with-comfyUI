import { Hooks, Roll } from './core.js';
import { PoolTerm } from './dice-terms.js';

export function weightedRows(rows) {
  let total = 0;
  const results = rows.map(row => {
    const weight = row.weight ?? 1;
    if (!Number.isInteger(weight) || weight < 1 || total + weight > 1000000) throw new Error('权重应为正整数，总和不超过 100 万');
    const start = total + 1;
    total += weight;
    return { ...row, weight, range: [start, total] };
  });
  if (!total) throw new Error('随机表至少需要一个结果');
  return { results, formula: '1d' + total };
}

function chatData(table, results, { roll, messageData = {}, messageMode } = {}) {
  const message = { flavor: table.name, speaker: ChatMessage.getSpeaker(), rolls: roll ? [roll] : [],
    content: results.map(result => result.getChatText()).join('\n'), ...messageData };
  if (!message.whisper) ChatMessage.applyRollMode(message, messageMode || game.settings.get('core', 'messageMode'));
  return message;
}

// For a single uniform die, roll over the union of remaining ranges. A rare
// final result should still be reachable without unbounded rejection sampling.
function uniformRoll(faces, rows) {
  const intervals = [];
  for (const { range } of [...rows].sort((a,b) => a.range[0] - b.range[0])) {
    const lo = Math.max(1, range[0]), hi = Math.min(faces, range[1]);
    if (hi < lo) continue;
    const tail = intervals.at(-1);
    if (tail && lo <= tail[1] + 1) tail[1] = Math.max(tail[1], hi);
    else intervals.push([lo, hi]);
  }
  const size = intervals.reduce((n, [lo, hi]) => n + hi - lo + 1, 0);
  if (!size) throw new Error('剩余结果不在骰式范围内');
  const roll = new Roll('1d' + faces);
  let offset = Math.floor(CONFIG.Dice.randomUniform() * size);
  for (const [lo, hi] of intervals) {
    if (offset <= hi - lo) {
      const [die] = roll.terms;
      die.results = [{ active: true, result: lo + offset }];
      die._evaluated = true;
      return roll.evaluateSync();
    }
    offset -= hi - lo + 1;
  }
  throw new Error('无法产生有效骰点');
}

async function resolve(table, { roll, results, recursive = true }, pending, path = []) {
  if (path.includes(table.uuid) || path.length >= 16) throw new Error('随机表存在循环引用或层级超过 16');
  if (++pending.visits > 500) throw new Error('一次抽取最多访问 500 张表');
  const available = table.results.filter(row => table.replacement !== false || !row.drawn && !pending.rows.has(row));
  if (!available.length) throw new Error(table.name + ' 已抽完，请重置随机表');
  let chosen = results;
  if (chosen) {
    if (!chosen.length || chosen.some(row => !available.includes(row))) throw new Error('指定结果已失效');
    if (roll) await roll.evaluate();
  } else {
    const normalized = !table.formula || available.some(row => !Array.isArray(row.range)) ? weightedRows(table.results.toJSON()) : null;
    const ranges = new Map(normalized?.results.map(row => [row._id, row.range]));
    const rows = available.map(row => ({ row, range: ranges.get(row.id) ?? row.range }));
    const formula = normalized?.formula ?? table.formula;
    const uniform = /^1?d(\d+)$/i.exec(formula);
    if (!roll && uniform && Number(uniform[1]) <= 1000000) roll = uniformRoll(Number(uniform[1]), rows);
    else roll = await (roll || new Roll(formula)).evaluate();
    for (let attempt = 0; attempt < 100; attempt++) {
      chosen = rows.filter(({ range }) => range[0] <= roll.total && roll.total <= range[1]).map(({ row }) => row);
      if (chosen.length) break;
      if (roll.isDeterministic) throw new Error('给定点数未命中可用结果');
      roll = await roll.reroll();
    }
    if (!chosen.length) throw new Error('骰式未命中可用结果，请检查范围');
  }
  const output = [];
  for (const row of chosen) {
    if (table.replacement === false) pending.rows.add(row);
    const target = recursive && row.uuidLink ? await fromUuid(row.uuidLink) : null;
    if (target?.documentName === 'RollTable') {
      const inner = await resolve(target, { recursive }, pending, [...path, table.uuid]);
      output.push(...inner.results);
    } else output.push(row);
  }
  return { roll, results: output };
}

export function tableDocuments(Document) {
  class TableResult extends Document {
    get uuidLink() {
      if (this.documentUuid) return this.documentUuid;
      if (!this.documentCollection || !this.documentId) return null;
      const prefix = this.documentCollection.includes('.') ? 'Compendium.' : '';
      return prefix + this.documentCollection + '.' + this.documentId;
    }
    getChatText() {
      const text = this.description || this.text || this.name;
      return this.uuidLink ? '@UUID[' + this.uuidLink + ']' + (text ? '{' + text + '}' : '') : text || '空白';
    }
  }

  class RollTable extends Document {
    async normalize({ save = true } = {}) {
      const data = weightedRows(this.results.toJSON());
      if (save) return this.update(data);
      this.updateSource(data);
      return this;
    }
    async resetResults() {
      const updates = this.results.filter(row => row.drawn).map(row => ({ _id: row.id, drawn: false }));
      if (updates.length) await this.updateEmbeddedDocuments('TableResult', updates);
      return this;
    }
    getResultsForRoll(value) {
      return this.results.filter(row => (this.replacement !== false || !row.drawn) &&
        row.range?.[0] <= value && value <= row.range[1]);
    }
    async roll(options = {}) {
      return resolve(this, options, { rows: new Set(), visits: 0 });
    }
    async toMessage(results, options = {}) {
      return ChatMessage.create(chatData(this, results, options), options.messageOptions);
    }
    async draw(options = {}) { return this._draw(1, options); }
    async drawMany(number, options = {}) { return this._draw(number, options, true); }
    async _draw(number, options, pool = false) {
      if (!Number.isInteger(number) || number < 1 || number > 100) throw new Error('抽取次数应为 1 到 100');
      const pending = { rows: new Set(), visits: 0 }, results = [], rolls = [];
      let roll, message;
      const context = { action: 'draw' };
      // Consume nested non-repeating results and create the chat message in one revision.
      await game.commit(async () => {
        if (!this.inCompendium && game.tables.get(this.id) !== this) throw new Error('随机表不存在');
        for (let i = 0; i < number; i++) {
          const draw = await resolve(this, { ...options, roll: i ? options.roll?.clone() : options.roll }, pending);
          results.push(...draw.results);
          if (draw.roll) rolls.push(draw.roll);
        }
        if (pool && rolls.length) {
          const term = new PoolTerm({ terms: rolls.map(roll => roll.formula), rolls });
          roll = await Roll.fromTerms([term]).evaluate();
        } else roll = rolls[0];
        for (const row of pending.rows) {
          if (!game.user.isGM || row.inCompendium) throw new Error('不放回抽取需要守秘人操作世界中的随机表');
          const changes = { drawn: true };
          if (await row._preUpdate(changes, context, game.userId) === false ||
              !Hooks.call('preUpdateTableResult', row, changes, context, game.userId)) throw new Error('扩展取消了随机表抽取');
          row.updateSource(changes);
        }
        if (options.displayChat !== false) {
          const data = JSON.parse(JSON.stringify(chatData(this, results, { ...options, roll })));
          message = new CONFIG.ChatMessage.documentClass(data);
          if (await message._preCreate(data, context, game.userId) === false ||
              !Hooks.call('preCreateChatMessage', message, data, context, game.userId)) throw new Error('扩展取消了结果消息');
          game.messages.set(message.id, message);
        }
        return Boolean(message || pending.rows.size);
      });
      for (const row of pending.rows) {
        row._onUpdate({ drawn: true }, context, game.userId);
        Hooks.callAll('updateTableResult', row, { drawn: true }, context, game.userId);
      }
      if (message) {
        message._onCreate(context, game.userId);
        Hooks.callAll('createChatMessage', message, context, game.userId);
      }
      return { roll, results };
    }
  }
  return { RollTable, TableResult };
}
