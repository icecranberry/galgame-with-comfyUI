import test from 'node:test';
import assert from 'node:assert/strict';
import { addCard, initialState } from '../../games/official/holo-card-arena/server/collection.mjs';
import {
  isDoubleReveal, isFoilReveal, PackRevealChoreographer, revealStatRange,
} from '../../games/official/holo-card-arena/scene/PackRevealChoreographer.js';

const base = { id: 'sr-test', rarity: 'SR', atk: 400, hp: 1600 };

function receipt(breaks, ownedFoil, drawnIsFoil, random = () => .5) {
  const state = initialState();
  if (breaks != null) state.cards[base.id] = { breaks, isFoil: ownedFoil, coating: 0 };
  return { ...base, ...addCard(state, base, { isFoil: drawnIsFoil, random }) };
}

function timeline(t) {
  let now = 0;
  let pending;
  const events = [], frames = new Map(), mounted = new Set();
  t.mock.method(performance, 'now', () => now);
  globalThis.requestAnimationFrame = fn => { pending = fn; return 1; };
  globalThis.cancelAnimationFrame = () => { pending = null; };
  t.after(() => {
    delete globalThis.requestAnimationFrame;
    delete globalThis.cancelAnimationFrame;
  });
  const show = new PackRevealChoreographer({
    flip: (tr, snap) => events.push(['flip', tr.index, Boolean(snap)]),
    frame: (tr, frame) => frames.set(tr.index, frame),
    phase(tr, name) { mounted.add(tr.index); events.push(['phase', tr.index, name]); },
    settle(tr) { mounted.delete(tr.index); frames.delete(tr.index); events.push(['settle', tr.index]); },
    done: () => events.push(['done']),
  });
  return { show, events, frames, mounted, at(ms) { now = ms; pending?.(ms); } };
}

test('真实收据的抽包矩阵只播放首次收录、新突破或新镀闪', t => {
  const clock = timeline(t);
  const cases = [
    [null, false, false, ['new']],
    [null, false, true, ['new', 'foil']],
    [1, false, false, ['ascend']],
    [1, false, true, ['cutin', 'double']],
    [1, true, false, ['ascend']],
    [1, true, true, ['ascend']],
    [5, false, false, []],
    [5, false, true, ['foil']],
    [5, true, false, []],
    [5, true, true, []],
  ];
  const entries = cases.map(([breaks, ownedFoil, drawnIsFoil, sequence], index) => {
    const card = receipt(breaks, ownedFoil, drawnIsFoil);
    assert.equal(isFoilReveal(card), sequence.includes('foil') || sequence.includes('double'));
    assert.equal(isDoubleReveal(card), sequence.includes('double'));
    return { index, card };
  });
  clock.show.play(entries);
  assert.deepEqual(clock.events.filter(([event]) => event === 'settle').map(([, i]) => i), [6, 8, 9]);
  for (let ms = 10; ms <= 5000; ms += 10) clock.at(ms);
  for (const [index, [,,, sequence]] of cases.entries()) {
    assert.deepEqual(clock.events.filter(([event, i]) => event === 'phase' && i === index).map(([, , name]) => name), sequence);
  }
  assert.equal(clock.show.active, false);
});

test('反转等到翻正，保留既有闪面，双触发数字依次经过原始、突破和最终值', t => {
  const clock = timeline(t);
  const card = receipt(4, false, true, () => 0);
  const existingFoil = receipt(2, true, true, () => 0);
  clock.show.play([{ card, index: 0 }, { card: existingFoil, index: 1 }]);
  clock.at(200);
  assert.equal(clock.frames.get(0).phase, 'waiting');
  assert.equal(clock.frames.get(0).sweep, 0);
  assert.equal(clock.frames.get(1).phase, 'waiting');
  assert.equal(clock.frames.get(1).sweep, 1);
  assert.equal(clock.frames.get(1).showFoil, true);
  clock.at(330);
  assert.equal(clock.frames.get(0).phase, 'cutin');
  assert.equal(clock.frames.get(0).atk, card.statStages.beforeAtk);
  clock.at(1241);
  assert.equal(clock.frames.get(1).phase, 'ascend');
  clock.at(1740);
  assert.equal(clock.frames.get(0).phase, 'double');
  assert.equal(clock.frames.get(0).level, 5);
  assert.ok(clock.frames.get(0).hp > card.statStages.beforeHp);
  assert.ok(clock.frames.get(0).hp < card.statStages.afterBreakHp);
  clock.at(1920);
  assert.equal(clock.frames.get(0).hp, card.statStages.afterBreakHp);
  clock.at(2240);
  assert.ok(clock.frames.get(0).hp > card.statStages.afterBreakHp);
  assert.ok(clock.frames.get(0).hp < card.statStages.finalHp);
  clock.at(3100);
  assert.equal(clock.frames.get(0).hp, card.statStages.finalHp);
  assert.deepEqual(revealStatRange(card, 'double'), { fromAtk: card.statStages.beforeAtk, fromHp: card.statStages.beforeHp,
    toAtk: card.statStages.finalAtk, toHp: card.statStages.finalHp });
});

test('同一手势先翻出普通突破，也等稍后翻出的漫画切入退场', t => {
  const clock = timeline(t);
  clock.show.setSweeping(true);
  clock.show.play([{ card: receipt(1, false, false), index: 0 }], { append: true });
  clock.at(400);
  assert.equal(clock.frames.get(0).phase, 'waiting');
  clock.show.play([{ card: receipt(4, false, true, () => .99), index: 1 }], { append: true });
  clock.at(760);
  clock.show.setSweeping(false);
  assert.equal(clock.frames.get(1).phase, 'cutin');
  clock.at(1469);
  assert.equal(clock.frames.get(0).phase, 'waiting');
  clock.at(1471);
  assert.deepEqual(clock.events.filter(([event]) => event==='phase'), [
    ['phase',1,'cutin'], ['phase',1,'double'], ['phase',0,'ascend'],
  ]);
  assert.equal(clock.frames.get(0).statRoll.progress, 0);
  clock.show.finish();
});

test('跳过、减少动态效果和手动镀闪各自正确结算', t => {
  const clock = timeline(t);
  const entries = [{ card: receipt(4, false, true), index: 0 }, { card: receipt(null, false, false), index: 1 }];
  clock.show.play(entries, { compact: true });
  clock.at(640);
  assert.equal(clock.frames.get(0).phase, 'cutin');
  assert.equal(clock.show.finish(), true);
  assert.equal(clock.mounted.size, 0);
  assert.equal(clock.frames.size, 0);
  assert.equal(clock.show.finish(), false);
  clock.events.length = 0;
  clock.show.play(entries, { reduced: true });
  assert.deepEqual(clock.events, [['flip',0,true],['settle',0],['flip',1,true],['settle',1],['done']]);
  const manual = { ...receipt(5, false, true), drawnIsFoil: false };
  clock.show.play([{ card: manual, index: 0 }], { manual: true });
  assert.equal(isFoilReveal(manual), true);
  assert.equal(clock.frames.get(0).phase, 'foil');
  clock.show.finish();
});
