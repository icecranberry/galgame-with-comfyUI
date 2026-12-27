import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import OpenAI from 'openai';

process.env.DB_PATH = ':memory:';
globalThis.fetch = async () => { throw new Error('Network forbidden'); };
const { config } = await import('../config.js');
config.dbPath = ':memory:';
config.llm.apiKey = 'test-only';
config.llm.baseURL = 'http://127.0.0.1:9';
config.features.town = false;
config.features.serializeBackgroundLLM = false;
const { resetClient } = await import('../llm/llm-client.js');
resetClient();
const { getDb, closeDb, getSystemRulesWithWorld } = await import('../db/index.js');
const { getWorldIntegrationRule } = await import('../builtinRules.js');
const { default: router, generateMomentPost } = await import('../routes/moments.js');
const { invalidateAllCache } = await import('./scheduleManager.js');
const { MOMENT_ORDINARY_TONE_RULES, MOMENT_TONE_RULES } = await import('./momentForms.js');
const { publishCode } = await import('../mods/codeBus.js');
afterEach(() => { publishCode([]); invalidateAllCache(); closeDb(); });

function seedCharacter() {
  const db = getDb();
  return Number(db.prepare("INSERT INTO characters (name, display_name, base_prompt) VALUES ('test', '测试角色', '喜欢散步')").run().lastInsertRowid);
}

function parsePostingExample(task) {
  const example = JSON.parse(task.split('\n').find(line => line.startsWith('{"text":')));
  assert.deepEqual(Object.keys(example), ['text', 'imagePrompt', 'imagePrompt2', 'imagePrompt3']);
  assert.ok(Object.values(example).every(value => typeof value === 'string' && value.length > 0));
  return example;
}

function generate(body) {
  return new Promise((resolve, reject) => {
    const res = {
      statusCode: 200,
      status(code) { this.statusCode = code; return this; },
      json(payload) { resolve({ status: this.statusCode, payload }); },
    };
    router.handle({ method: 'POST', url: '/generate', body }, res, err => err ? reject(err) : resolve(null));
  });
}

test('指定话题：参数错误或条目已删除时拒绝发送，不创建帖子或改变调度', async () => {
  const characterId = seedCharacter();
  const db = getDb();
  db.prepare("UPDATE characters SET next_moment_at = '2030-01-01 00:00:00' WHERE id = ?").run(characterId);
  const deletedId = Number(db.prepare("INSERT INTO moment_topics (name, source, is_active) VALUES ('已删除测试话题', 'custom', 0)").run().lastInsertRowid);
  for (const id of [0, -1, 1.5, '', '1', {}, []]) {
    assert.equal((await generate({ character_id: characterId, topic_id: id })).status, 400);
  }
  for (const id of [deletedId, 999999]) {
    assert.equal((await generate({ character_id: characterId, topic_id: id })).status, 404);
  }
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM moment_posts').get().n, 0);
  assert.equal(db.prepare('SELECT next_moment_at FROM characters WHERE id = ?').get(characterId).next_moment_at, '2030-01-01 00:00:00');
});

test('指定话题：未勾选、同名不同来源和空描述均按所选 id 进入生成提示词', async t => {
  const characterId = seedCharacter();
  const db = getDb();
  db.prepare("INSERT INTO moment_topics (name, desc, source) VALUES ('同名测试', '不应选到的系统描述', 'default')").run();
  const topicId = Number(db.prepare("INSERT INTO moment_topics (name, desc, source, checked) VALUES ('同名测试', '指定的雨后花园', 'custom', 0)").run().lastInsertRowid);
  const emptyId = Number(db.prepare("INSERT INTO moment_topics (name, desc, source) VALUES ('仅名称话题', '', 'custom')").run().lastInsertRowid);
  const requests = [];
  // 在真正的 LLM 边界截获请求后终止，不调用网络、生图或发布真实内容。
  t.mock.method(OpenAI.Chat.Completions.prototype, 'create', async params => {
    requests.push(params);
    throw Object.assign(new Error('TEST_PROMPT_CAPTURED'), { status: 400 });
  });
  t.mock.method(Math, 'random', () => 0.5);
  for (const [id, name, desc] of [[topicId, '同名测试', '指定的雨后花园'], [emptyId, '仅名称话题', '仅名称话题']]) {
    const result = await generate({ character_id: characterId, topic_id: id });
    assert.equal(result.payload.error, 'TEST_PROMPT_CAPTURED');
    const { messages } = requests.at(-1);
    const selected = messages.find(m => m.content.startsWith('【本次分享话题】'));
    assert.equal(selected.role, 'system');
    assert.ok(selected.content.includes(`名称：${name}\n描述：${desc}`));
    assert.equal(messages.at(-1).role, 'user');
    assert.match(messages.at(-1).content, /围绕上方指定话题/);
    assert.match(messages.at(-1).content, /你打开自己的朋友圈/);
    assert.equal(messages.at(-1).content.match(/JSON/g)?.length, 1);
    assert.ok(!messages.at(-1).content.includes('【此刻正在做】'));
    assert.ok(!JSON.stringify(messages).includes('不应选到的系统描述'));
    const post = db.prepare('SELECT style, status FROM moment_posts ORDER BY id DESC LIMIT 1').get();
    assert.deepEqual(post, { style: name, status: 'failed' });
  }
  assert.equal(requests.length, 2);
  // 不同指定话题保持前面的任务和人格层稳定，话题只出现在变量尾层。
  assert.deepEqual(requests[0].messages.slice(0, 3), requests[1].messages.slice(0, 3));
});

test('随机梦境：创作指令只在末条 user，与普通帖的固定规则仅口吻不同', async t => {
  const characterId = seedCharacter();
  const db = getDb();
  const character = db.prepare('SELECT * FROM characters WHERE id = ?').get(characterId);
  const companionId = Number(db.prepare("INSERT INTO characters (name, display_name, base_prompt) VALUES ('companion', '同行测试角色', '喜欢逛裁缝店')").run().lastInsertRowid);
  db.prepare("UPDATE world_settings SET content = '居民们在海边生活。' WHERE is_active = 1").run();
  const activity = { location: '裁缝店', activity: '整理量尺', description: '用户帮忙熨布', participantIds: [companionId] };
  const { createLorebookRepository } = await import('../db/lorebookRepository.js');
  const worldId = db.prepare('SELECT id FROM world_settings WHERE is_active = 1').get().id;
  createLorebookRepository(db).save(worldId, {
    document: { entries: {
      0: { uid: 0, constant: true, position: 0, content: 'MOMENT_STABLE_LORE' },
      1: { uid: 1, constant: false, key: ['做梦/幻想'], position: 0, content: 'DREAM_CONDITIONAL_LORE' },
    } },
    settings: { positionPolicy: 'cache', contextTokens: 32768, budgetPercent: 100, budgetCap: 0 },
  });
  const requests = [];
  t.mock.method(OpenAI.Chat.Completions.prototype, 'create', async params => {
    requests.push(params);
    throw Object.assign(new Error('TEST_PROMPT_CAPTURED'), { status: 400 });
  });
  let rolls = [];
  t.mock.method(Math, 'random', () => rolls.length ? rolls.shift() : 0.5);

  const prefixes = [];
  for (const [index, countRoll] of [0.5, 0.8, 0.99].entries()) {
    rolls = [0.01, countRoll];
    const postedAt = new Date(Date.UTC(2026, 10, 20 + index, index * 8));
    await assert.rejects(generateMomentPost(character, { backfill: true, activity, postedAt }), /TEST_PROMPT_CAPTURED/);
    const { messages } = requests.at(-1);
    const [world, integration, rules, persona] = messages;
    assert.match(world.content, /<world_setting>/);
    assert.deepEqual(integration, { role: 'system', content: getWorldIntegrationRule('moments') });
    assert.match(rules.content, /MOMENT_STABLE_LORE/);
    assert.equal(persona.content, '喜欢散步');
    assert.doesNotMatch(messages.map(m => m.content).join('\n'), /裁缝店|同行测试角色|熨布|Environment reference：|ethereal soft lighting|hazy magical glow|柔光|浮空|星屑/);
    assert.doesNotMatch(messages.slice(0, -1).map(m => m.content).join('\n'), /DREAM_CONDITIONAL_LORE|A surreal dreamscape scene|梦的内容完全自由/);
    assert.equal(messages.filter(m => m.role === 'user').length, 1);
    const user = messages.at(-1);
    assert.equal(user.role, 'user');
    assert.match(user.content, new RegExp(`本次配 ${index + 1} 张图`));
    assert.match(user.content, /请遵循 <world_setting> 中的世界观设定/);
    assert.match(user.content, /DREAM_CONDITIONAL_LORE/);
    assert.match(user.content, /梦的内容完全自由，不受现实逻辑约束/);
    assert.match(user.content, /让配图有梦幻感和不真实感/);
    assert.match(user.content, /每张图的 imagePrompt 字段均以 "A surreal dreamscape scene:" 开头/);
    assert.match(user.content, /主景、构图、光线色调与氛围/);
    assert.match(user.content, /也可以成为这幅景象的一部分/);
    assert.match(user.content, /原本样貌出场.*写明英文身份标签/);
    assert.match(user.content, /连起同一场梦的不同片段/);
    assert.doesNotMatch(user.content, /最离谱|触发动作和后果/);
    assert.match(user.content, /40–80 字/);
    prefixes.push(messages.slice(0, 3));
  }
  assert.deepEqual(prefixes[1], prefixes[0]);
  assert.deepEqual(prefixes[2], prefixes[0]);
  parsePostingExample(prefixes[0][2].content);

  rolls = [0.5];
  await assert.rejects(generateMomentPost(character, { backfill: true, activity }), /TEST_PROMPT_CAPTURED/);
  const ordinary = requests.at(-1).messages;
  assert.deepEqual(ordinary.slice(0, 2), prefixes[0].slice(0, 2));
  const dreamRules = prefixes[0][2].content;
  const ordinaryRules = dreamRules.replace(MOMENT_TONE_RULES, MOMENT_ORDINARY_TONE_RULES);
  assert.notEqual(ordinaryRules, dreamRules);
  assert.deepEqual(ordinary[2], { role: 'system', content: ordinaryRules });
  const ordinaryText = ordinary.map(m => m.content).join('\n');
  assert.match(ordinaryText, /裁缝店整理量尺/);
  assert.match(ordinaryText, /同行测试角色/);
  assert.doesNotMatch(ordinaryText, /DREAM_CONDITIONAL_LORE|A surreal dreamscape scene|梦的内容完全自由/);
});

test('random topic source and focus determine schedule detail in the actual LLM request', async t => {
  const characterId = seedCharacter();
  const db = getDb();
  const character = db.prepare('SELECT * FROM characters WHERE id = ?').get(characterId);
  db.prepare('UPDATE moment_topics SET is_active = 0').run();
  const insertTopic = db.prepare('INSERT INTO moment_topics (name, desc, source, is_active) VALUES (?, ?, ?, 0)');
  // 同名话题仍按 source 区分，不能靠名称或描述猜来源。
  const customId = Number(insertTopic.run('同名来源测试', '发现新手机壳', 'custom').lastInsertRowid);
  const systemId = Number(insertTopic.run('同名来源测试', '发现新手机壳', 'default').lastInsertRowid);
  const { createLorebookRepository } = await import('../db/lorebookRepository.js');
  const worldId = db.prepare('SELECT id FROM world_settings WHERE is_active = 1').get().id;
  createLorebookRepository(db).save(worldId, {
    document: { entries: {
      0: { uid: 0, constant: true, position: 0, content: 'FOCUS_STABLE_RULE' },
      1: { uid: 1, constant: false, key: ['独有日程细节'], position: 0, content: 'DETAIL_ONLY_LORE' },
    } },
    settings: { positionPolicy: 'cache', contextTokens: 32768, budgetPercent: 100, budgetCap: 0 },
  });
  const requests = [];
  t.mock.method(OpenAI.Chat.Completions.prototype, 'create', async params => {
    requests.push(params);
    throw Object.assign(new Error('TEST_PROMPT_CAPTURED'), { status: 400 });
  });
  let rolls = [];
  t.mock.method(Math, 'random', () => rolls.length ? rolls.shift() : 0.5);
  const activity = { location: '裁缝店', activity: '整理量尺', description: '独有日程细节：用户帮忙熨平布料' };
  const fixedRules = [];
  for (const [id, coin, focus] of [[customId, 0, 'motive'], [systemId, 0.49, 'schedule'], [systemId, 0.5, 'motive']]) {
    db.prepare('UPDATE moment_topics SET is_active = CASE WHEN id = ? THEN 1 ELSE 0 END').run(id);
    // 模式、话题、形态、张数，然后才是系统话题的主次硬币（自定义不消耗）。
    rolls = [0.5, 0, 0.5, 0.5, coin];
    await assert.rejects(generateMomentPost(character, { backfill: true, activity }), /TEST_PROMPT_CAPTURED/);
    const messages = requests.at(-1).messages;
    const user = messages.at(-1).content;
    assert.match(user, /【此刻正在做】你此刻正在裁缝店整理量尺/);
    assert.match(user, /【本次发朋友圈动因】发现新手机壳/);
    assert.match(user, focus === 'schedule' ? /【本次内容主次】日程为主/ : /【本次内容主次】动因为主/);
    const all = messages.map(m => m.content).join('\n');
    if (focus === 'schedule') {
      assert.match(user, /独有日程细节/);
      assert.match(user, /DETAIL_ONLY_LORE/);
      assert.ok(messages.some(m => m.content.startsWith('**【此刻与你同在的人：')));
    } else {
      assert.doesNotMatch(all, /独有日程细节|熨平布料/);
      assert.doesNotMatch(all, /DETAIL_ONLY_LORE/);
      assert.ok(!messages.some(m => m.content.startsWith('**【此刻与你同在的人：')));
    }
    const task = messages.find(m => m.content.startsWith('你正在发朋友圈。')).content;
    const example = parsePostingExample(task);
    assert.ok(task.indexOf('FOCUS_STABLE_RULE') > task.indexOf(JSON.stringify(example)));
    assert.doesNotMatch(user, /FOCUS_STABLE_RULE/);
    assert.match(user, /正文字数范围：\d+-\d+字/);
    assert.equal(messages.filter(m => m.role === 'user').length, 1);
    fixedRules.push(task);
  }
  assert.ok(fixedRules.every(rules => rules === fixedRules[0]), 'source/focus must not enter the static prefix');
});

test('发朋友圈 system2：生图规则和完整 JSON 示例固定，张数只在末条 user 指定', async t => {
  const characterId = seedCharacter();
  const db = getDb();
  db.prepare('UPDATE world_settings SET content = ? WHERE is_active = 1').run('居民们在海边过普通生活。');
  const otherId = Number(db.prepare("INSERT INTO characters (name, display_name, base_prompt) VALUES ('other', '另一位居民', '喜欢看书')").run().lastInsertRowid);
  const sharedSystem0 = getSystemRulesWithWorld({ roleplay: false });
  const momentsSystem1 = getWorldIntegrationRule('moments');
  const requests = [];
  t.mock.method(OpenAI.Chat.Completions.prototype, 'create', async params => {
    requests.push(params);
    throw Object.assign(new Error('TEST_PROMPT_CAPTURED'), { status: 400 });
  });
  let rolls = [];
  t.mock.method(Math, 'random', () => rolls.length ? rolls.shift() : 0.5);
  const prefixes = [];
  // 模式、话题、形态、张数；张数取三段不同区间，验证静态区不随张数变化。
  for (const [index, countRoll] of [0.5, 0.75, 0.95].entries()) {
    rolls = [0.5, 0.5, 0.5, countRoll];
    assert.equal((await generate({ character_id: index === 1 ? otherId : characterId })).payload.error, 'TEST_PROMPT_CAPTURED');
    const messages = requests.at(-1).messages;
    assert.deepEqual(messages[0], { role: 'system', content: sharedSystem0 });
    assert.deepEqual(messages[1], { role: 'system', content: momentsSystem1 });
    assert.match(messages.at(-1).content, /你打开自己的朋友圈/);
    assert.match(messages.at(-1).content, /请遵循 <world_setting> 中的世界观设定/);
    assert.doesNotMatch(messages.at(-1).content, /思考中的|格式提交/);
    assert.equal(messages.at(-1).content.match(/JSON/g)?.length, 1);
    assert.equal(messages.filter(m => m.role === 'user').length, 1);
    assert.equal(messages.at(-1).role, 'user');
    const task = messages.find(m => m.content.startsWith('你正在发朋友圈。')).content;
    parsePostingExample(task);
    prefixes.push(task);
    assert.match(task, /生图格式（每个 imagePrompt 均适用）：\n\S/);
    assert.doesNotMatch(task, /Environment reference：|发布形态参考|正文字数范围：|已缔结誓约|本次配 \d 张图/);
    assert.match(messages.at(-1).content, new RegExp(`本次配 ${index + 1} 张图`));
  }
  assert.ok(prefixes.every(prefix => prefix === prefixes[0]), 'image count must not enter the static prefix');
  // 无世界观不新增强化消息，沿用原有任务层与唯一 user。
  db.prepare("UPDATE world_settings SET content = '' WHERE is_active = 1").run();
  rolls = [0.5, 0.5, 0.5, 0.5];
  assert.equal((await generate({ character_id: characterId })).payload.error, 'TEST_PROMPT_CAPTURED');
  const noWorld = requests.at(-1).messages;
  assert.deepEqual(noWorld[0], { role: 'system', content: getSystemRulesWithWorld({ roleplay: false }) });
  assert.match(noWorld[1].content, /^你正在发朋友圈。/);
  assert.equal(noWorld.filter(m => m.role === 'user').length, 1);
  assert.equal(noWorld.at(-1).role, 'user');
  assert.doesNotMatch(noWorld.at(-1).content, /<world_setting>/);
});


test('日程赴约朋友圈：末条 user 使用本人处境，世界观强化保留在 system', async t => {
  t.mock.timers.enable({ apis: ['Date'], now: new Date(2030, 0, 1, 12).getTime() });
  const { runSpecialMomentCheck } = await import('./scheduleSpecialMoment.js');
  const { getLocalDateKey } = await import('../utils/localDate.js');
  const characterId = seedCharacter();
  const db = getDb();
  const schedule = [{ startTime: '11:00', endTime: '13:00', activity: '一起喝茶', location: '茶馆', replyDelay: 0, edited: 1, specialMomentStatus: 'pending' }];
  db.prepare('INSERT INTO daily_schedules (character_id, schedule_date, schedule_json) VALUES (?, ?, ?)')
    .run(characterId, getLocalDateKey(), JSON.stringify(schedule));
  const requests = [];
  t.mock.method(OpenAI.Chat.Completions.prototype, 'create', async params => {
    requests.push(params);
    throw Object.assign(new Error('TEST_PROMPT_CAPTURED'), { status: 400 });
  });
  for (const world of ['居民们在海边过普通生活。', '']) {
    db.prepare('UPDATE world_settings SET content = ? WHERE is_active = 1').run(world);
    const before = requests.length;
    await runSpecialMomentCheck();
    assert.equal(requests.length, before + 1);
    const messages = requests.at(-1).messages;
    assert.equal(messages.filter(m => m.role === 'user').length, 1);
    assert.equal(messages.at(-1).role, 'user');
    assert.match(messages.at(-1).content, /【此刻正在做】你此刻正在茶馆一起喝茶/);
    assert.match(messages.at(-1).content, /你打开自己的朋友圈/);
    assert.doesNotMatch(messages.at(-1).content, /思考中的|格式提交/);
    assert.equal(messages.at(-1).content.match(/JSON/g)?.length, 1);
    if (world) {
      assert.deepEqual(messages[1], { role: 'system', content: getWorldIntegrationRule('moments') });
      assert.match(messages.at(-1).content, /请遵循 <world_setting> 中的世界观设定/);
    } else {
      assert.doesNotMatch(messages.at(-1).content, /<world_setting>/);
    }
  }
});

test('prompt.blocks 在朋友圈请求中分层生效', async t => {
  const characterId = seedCharacter();
  const requests = [];
  let calls = 0;
  t.mock.method(OpenAI.Chat.Completions.prototype, 'create', async params => {
    requests.push(params);
    throw Object.assign(new Error('TEST_PROMPT_CAPTURED'), { status: 400 });
  });
  const failures = [];
  publishCode([{
    id: 'test.prompt-blocks',
    filters: new Map([['prompt.blocks', (rows, context) => {
      calls++;
      assert.equal(context.surface, 'moments');
      assert.equal(context.featureId, 'moments.post');
      assert.equal(context.characterId, characterId);
      assert.ok(Number.isInteger(context.imageCount) && context.imageCount >= 1);
      return [
        ...rows,
        { stage: 'stable', content: '【模块稳定规则】' },
        { stage: 'dynamic', content: '【模块动态语境】' },
      ];
    }]]),
    events: new Map(),
    signal: new AbortController().signal,
    fail(name, error) { failures.push([name, error.message]); },
  }]);

  const result = await generate({ character_id: characterId });

  assert.equal(result.payload.error, 'TEST_PROMPT_CAPTURED');
  const messages = requests.at(-1).messages;
  const stable = messages.findIndex(message => message.content === '【模块稳定规则】');
  const dynamic = messages.findIndex(message => message.content === '【模块动态语境】');
  assert.ok(stable > 0 && stable < dynamic, '静态块必须在动态块之前');
  assert.equal(dynamic, messages.length - 2, '动态块必须紧邻末条 user');
  assert.equal(messages.at(-1).role, 'user');
  assert.equal(calls, 1);
  assert.equal(failures.length, 0);
});

test('prompt.blocks 在日程赴约朋友圈请求中分层生效', async t => {
  t.mock.timers.enable({ apis: ['Date'], now: new Date(2030, 0, 1, 12).getTime() });
  const { runSpecialMomentCheck } = await import('./scheduleSpecialMoment.js');
  const { getLocalDateKey } = await import('../utils/localDate.js');
  const characterId = seedCharacter();
  const db = getDb();
  const schedule = [{ startTime: '11:00', endTime: '13:00', activity: '一起喝茶', location: '茶馆', replyDelay: 0, edited: 1, specialMomentStatus: 'pending' }];
  db.prepare('INSERT INTO daily_schedules (character_id, schedule_date, schedule_json) VALUES (?, ?, ?)')
    .run(characterId, getLocalDateKey(), JSON.stringify(schedule));
  const requests = [];
  t.mock.method(OpenAI.Chat.Completions.prototype, 'create', async params => {
    requests.push(params);
    throw Object.assign(new Error('TEST_PROMPT_CAPTURED'), { status: 400 });
  });
  let seen;
  publishCode([{
    id: 'test.appointment-blocks',
    filters: new Map([['prompt.blocks', (rows, context) => {
      seen = context;
      return [
        ...rows,
        { stage: 'stable', content: '【赴约稳定块】' },
        { stage: 'dynamic', content: '【赴约动态块】' },
      ];
    }]]),
    events: new Map(),
    signal: new AbortController().signal,
    fail() {},
  }]);

  await runSpecialMomentCheck();

  assert.equal(requests.length, 1);
  const messages = requests.at(-1).messages;
  const stable = messages.findIndex(message => message.content === '【赴约稳定块】');
  const dynamic = messages.findIndex(message => message.content === '【赴约动态块】');
  assert.ok(stable > 0 && stable < dynamic, '静态块必须在动态块之前');
  assert.equal(dynamic, messages.length - 2, '动态块必须紧邻末条 user');
  assert.equal(messages.at(-1).role, 'user');
  assert.deepEqual(seen, {
    surface: 'moments', featureId: 'moments.appointmentPost', characterId,
  });
});
