import test, { afterEach } from 'node:test';
import assert from 'node:assert/strict';

const { publishCode } = await import('../src/mods/codeBus.js');
const { applyPromptBlocks } = await import('../src/mods/codeBindings.js');

const messages = [
  { role: 'system', content: 'core stable task' },
  { role: 'system', content: 'core persona' },
  { role: 'user', content: 'final task' },
];

function extension(fn) {
  const failures = [];
  return {
    failures,
    entry: {
      id: 'test.prompt-boundary',
      filters: new Map([['prompt.blocks', fn]]),
      events: new Map(),
      signal: new AbortController().signal,
      fail(name, error) { failures.push([name, error.message]); },
    },
  };
}

afterEach(() => publishCode([]));

test('prompt.blocks 无扩展时原样返回', () => {
  const actual = applyPromptBlocks(messages, {
    surface: 'moments', featureId: 'moments.post', stableAfter: 1,
  });
  assert.equal(actual, messages);
});

test('prompt.blocks 稳定块与动态块分层插入', () => {
  let seen;
  const { entry, failures } = extension((rows, context) => {
    seen = context;
    return [
      ...rows,
      { stage: 'stable', content: 'module stable rule' },
      { stage: 'dynamic', content: 'module dynamic context' },
    ];
  });
  publishCode([entry]);

  const actual = applyPromptBlocks(messages, {
    surface: 'moments', featureId: 'moments.post', stableAfter: 1,
    context: { characterId: 7, imageCount: 2 },
  });

  assert.deepEqual(actual.map(message => message.content), [
    'core stable task',
    'module stable rule',
    'core persona',
    'module dynamic context',
    'final task',
  ]);
  assert.deepEqual(seen, {
    surface: 'moments', featureId: 'moments.post', characterId: 7, imageCount: 2,
  });
  assert.equal(messages.length, 3);
  assert.equal(failures.length, 0);
});

test('prompt.blocks 坏步骤跳过并保留宿主消息', () => {
  const { entry, failures } = extension(rows => [
    ...rows,
    { stage: 'dynamic', content: '   ' },
  ]);
  publishCode([entry]);

  const actual = applyPromptBlocks(messages, {
    surface: 'newspaper', featureId: 'media.newspaper', stableAfter: 2,
  });

  assert.equal(actual, messages);
  assert.equal(failures.length, 1);
  assert.equal(failures[0][0], 'prompt.blocks');
});

test('prompt.blocks 前序结果不受坏扩展影响', () => {
  const good = extension(rows => [...rows, { stage: 'stable', content: 'first extension' }]);
  const bad = extension(rows => [...rows, { stage: 'dynamic', content: ' '.repeat(8) }]);
  publishCode([good.entry, bad.entry]);

  const actual = applyPromptBlocks(messages, {
    surface: 'moments', featureId: 'moments.post', stableAfter: 1,
  });

  assert.deepEqual(actual.map(message => message.content), [
    'core stable task',
    'first extension',
    'core persona',
    'final task',
  ]);
  assert.equal(good.failures.length, 0);
  assert.equal(bad.failures.length, 1);
});

test('prompt.blocks 限制块数、单块长度与总长度', () => {
  const invalidRows = [
    Array.from({ length: 9 }, () => ({ stage: 'stable', content: 'ok' })),
    [{ stage: 'stable', content: 'x'.repeat(4001) }],
    Array.from({ length: 5 }, () => ({ stage: 'stable', content: 'x'.repeat(4000) })),
    [{ stage: 'context', content: 'not a stage' }],
    [{ stage: 'stable', content: 'extra field', role: 'user' }],
    ['not an object'],
  ];
  for (const rows of invalidRows) {
    const { entry, failures } = extension(() => rows);
    publishCode([entry]);
    const actual = applyPromptBlocks(messages, {
      surface: 'moments', featureId: 'moments.post', stableAfter: 1,
    });
    assert.equal(actual, messages);
    assert.equal(failures.length, 1);
  }
});

test('prompt.blocks 拒绝无效调用边界', () => {
  publishCode([extension(() => []).entry]);
  for (const options of [
    { surface: 'moments', featureId: 'moments.post', stableAfter: 3 },
    { surface: 'moments', featureId: 'moments.post', stableAfter: -1 },
    { surface: '', featureId: 'moments.post', stableAfter: 1 },
    { surface: 'moments', featureId: '', stableAfter: 1 },
  ]) {
    assert.throws(() => applyPromptBlocks(messages, options), /提示词块调用边界无效/);
  }
  assert.throws(() => applyPromptBlocks([{ role: 'system', content: 'no user' }], {
    surface: 'moments', featureId: 'moments.post', stableAfter: 0,
  }), /提示词块调用边界无效/);
});
