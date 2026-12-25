import { Hooks, mergeObject, randomID } from './core.js';

function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

// A transfer can affect several stacks. Use a single world revision so that a
// conflict cannot leave a card both in a hand and available in the deck.
async function transaction(action, apply) {
  if (!game.user.isGM) throw new Error('发牌需要守秘人权限');
  const changed = new Map();
  function edit(stack) {
    if (!stack || game.cards.get(stack.id) !== stack) throw new Error('牌堆不存在');
    if (!changed.has(stack)) changed.set(stack, stack.cards.toJSON());
    return changed.get(stack);
  }
  const options = { action };
  await game.commit(() => {
    apply(edit);
    for (const [stack, cards] of changed) {
      if (!Hooks.call('preUpdateCards', stack, { cards }, options, game.userId)) throw new Error('扩展取消了整次牌堆变更');
      stack.updateSource({ cards });
    }
  });
  for (const [stack, cards] of changed) Hooks.callAll('updateCards', stack, { cards }, options, game.userId);
}

function transfer(edit, from, to, id, changes) {
  if (from === to) throw new Error('请选择另一个牌堆');
  const source = edit(from), destination = edit(to);
  const index = source.findIndex(card => card._id === id);
  const card = source[index];
  if (!card || card.drawn) throw new Error('此牌已移走');
  const origin = card.origin || from.id;
  const result = mergeObject(card, changes, { inplace: false });
  Object.assign(result, { _id: id, origin, drawn: false });
  if (from.type === 'deck') card.drawn = true;
  else source.splice(index, 1);
  const found = destination.find(item => item._id === id);
  if (found && to.id === origin && found.drawn) Object.assign(found, result, { origin: null });
  else if (found) throw new Error('目标牌堆有重复的牌编号');
  else destination.push(result);
}

export function cardDocuments(Document) {
  class Card extends Document {
    get currentFace() { return this.faces?.[this.face] ?? null; }
    get img() { return this.currentFace?.img || this.back?.img || this._source.img; }
    get source() { return game.cards.get(this.origin) || this.parent; }
    flip(face = null) {
      if (face !== null && !this.faces?.[face]) throw new Error('找不到牌面');
      return this.update({ face });
    }
    async pass(to, options) { return (await this.parent.pass(to, [this.id], options))[0]; }
    async recall(options) { return this.parent === this.source ? this : this.pass(this.source, options); }
  }
  class Cards extends Document {
    get availableCards() {
      return this.cards.filter(card => !card.drawn).sort((a, b) => (a.sort || 0) - (b.sort || 0));
    }
    get drawnCards() { return this.cards.filter(card => card.drawn); }
    get typeLabel() { return { deck: '牌堆', hand: '手牌', pile: '弃牌区' }[this.type]; }
    _drawIds(count, how) {
      const cards = this.availableCards;
      if (!Number.isInteger(count) || count < 1 || count > cards.length) throw new Error('剩余牌数不足');
      if (how === CONST.CARD_DRAW_MODES.BOTTOM) cards.reverse();
      if (how === CONST.CARD_DRAW_MODES.RANDOM) shuffle(cards);
      return cards.slice(0, count).map(card => card.id);
    }
    async shuffle() {
      await transaction('shuffle', edit => shuffle(edit(this)).forEach((card, i) => { card.sort = i; }));
      return this;
    }
    async deal(to, number = 1, { how, updateData = {} } = {}) {
      const targets = [to].flat();
      await transaction('deal', edit => {
        const ids = this._drawIds(number * targets.length, how);
        ids.forEach((id, i) => transfer(edit, this, targets[i % targets.length], id, updateData));
      });
      return this;
    }
    async draw(from, number = 1, { how, ...options } = {}) {
      return from.pass(this, from._drawIds(number, how), { action: 'draw', ...options });
    }
    async pass(to, ids, { updateData = {}, action = 'pass' } = {}) {
      await transaction(action, edit => {
        for (const id of ids) transfer(edit, this, to, id, updateData);
      });
      return ids.map(id => to.cards.get(id));
    }
    async recall({ updateData = {} } = {}) {
      await transaction('recall', edit => {
        for (const stack of game.cards) {
          if (stack.type === 'deck') continue;
          for (const card of stack.cards) {
            if (!card.origin || stack !== this && card.origin !== this.id) continue;
            transfer(edit, stack, card.source, card.id, updateData);
          }
        }
      });
      return this;
    }
  }
  return { Card, Cards };
}

export function renderCards(panel, { element, row, action, promptFor }) {
  if (game.linshe.creating) {
    panel.append(row(action('新建牌堆', () => promptFor('新建牌堆', [['name', '牌堆名'], ['text', '牌名，每行一张', '', 'textarea']], data => {
      const names = data.text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
      if (!names.length) throw new Error('请填入牌名');
      return Cards.create({ name: data.name, type: 'deck', cards: names.map((name, sort) =>
        ({ _id: randomID(), name, sort, drawn: false, faces: [{ name }], face: 0 })) });
    })), action('新建手牌', () => {
      const players = [game.user, ...game.users.players];
      return promptFor('新建手牌', [['name', '手牌名'], ['owner', '持有人', 0, players.map(player => player.name)]], data =>
        Cards.create({ name: data.name, type: 'hand', cards: [], ownership: { [players[data.owner].id]: 3 } }));
    })));
  }
  const hands = game.cards.filter(stack => stack.type === 'hand');
  for (const stack of game.cards) {
    if (!stack.visible) continue;
    const line = row(element('strong', stack.name + ' · ' + stack.availableCards.length));
    if (game.user.isGM && stack.type === 'deck') {
      line.append(action('洗牌', () => stack.shuffle()), action('发牌', () => {
        if (!hands.length) return ui.notifications.info('请先新建手牌');
        return promptFor('发牌', [['hand', '发给', 0, hands.map(hand => hand.name)], ['count', '张数', 1, 'number']], data =>
          stack.deal([hands[data.hand]], data.count, { updateData: { face: 0 } }));
      }), action('收回', () => stack.recall()));
    }
    panel.append(line);
    if (stack.type === 'deck') continue;
    for (const card of stack.cards) {
      const item = row(element('span', card.currentFace?.name || card.name));
      if (game.user.isGM && card.origin) item.append(action('归还', () => card.recall()));
      panel.append(item);
    }
  }
}
