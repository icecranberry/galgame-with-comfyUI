import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { createGameServices } from '../src/games/gameServices.js';
import { config } from '../src/config.js';
import { chatAgentStream } from '../src/llm/llm-client.js';
import { buildVertexBody } from '../src/llm/vertex-client.js';

const tools = ['roll_dice', 'narrate'].map(name => ({ type: 'function', function: {
  name, parameters: { type: 'object', properties: {} },
} }));
const streamChunk = (call, finish = 'tool_calls') => `data: ${JSON.stringify({ choices: [{
  delta: call ? { tool_calls: [{ index: 0, ...call }] } : {}, finish_reason: finish,
}] })}\n\ndata: [DONE]\n\n`;
const call = (id, name, args) => ({ id, type: 'function', function: { name, arguments: args } });

function sseServer(t, responses) {
  const requests = [];
  const server = createServer(async (req, res) => {
    let body = '';
    for await (const chunk of req) body += chunk;
    requests.push(JSON.parse(body));
    res.writeHead(200, { 'Content-Type': 'text/event-stream' });
    res.end(responses[requests.length - 1] ?? streamChunk(null, 'stop'));
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => {
    t.after(async () => new Promise(done => server.close(done)));
    resolve({ requests, baseURL: `http://127.0.0.1:${server.address().port}/v1` });
  }));
}

function useConnection(t, baseURL) {
  const previous = { ...config.llm };
  Object.assign(config.llm, { connectionType: 'openai', freeEgg: false, baseURL,
    apiKey: 'fixture', model: 'fixture', maxTokens: 2048, thinkingMode: 'disabled', headers: {}, extraBody: {} });
  t.after(() => Object.assign(config.llm, previous));
}

test('KP 裁决后只开放并指定 narrate，最终请求不混用正文 JSON 模式', async t => {
  const { requests, baseURL } = await sseServer(t, [
    streamChunk(call('roll-1', 'roll_dice', '{}')),
    streamChunk(call('narrate-1', 'narrate', '{"narration":"雨声盖住了脚步声。","playerExpression":"正常","suggestions":[]}')),
  ]);
  useConnection(t, baseURL);
  const checkpoint = {};
  const executed = [];
  const content = await createGameServices('trpg-simulator', { game: () => ({ installed: true, enabled: true }) }, () => {}).llm.agent({
    rules: '主持回合', task: '完成本轮', scope: 'test:keeper', includeWorldSetting: false,
  }, tools, async name => { executed.push(name); return { accepted: true, ...(name === 'narrate' ? { __endTurn: true } : {}) }; }, {
    checkpoint, save() {}, responseFormat: 'json', toolChoice: 'required', terminalTool: 'narrate',
  });
  assert.equal(content, '');
  assert.deepEqual(executed, ['roll_dice', 'narrate']);
  assert.equal(requests.length, 2);
  assert.deepEqual(requests[0].tools.map(tool => tool.function.name), ['roll_dice', 'narrate']);
  assert.equal(requests[0].tool_choice, 'auto');
  assert.deepEqual(requests[1].tools.map(tool => tool.function.name), ['narrate']);
  assert.deepEqual(requests[1].tool_choice, { type: 'function', function: { name: 'narrate' } });
  assert.equal(requests[1].response_format, undefined);
});

test('独立输出和纠错重试都指定 narrate，不重跑 KP 工具', async t => {
  const { requests, baseURL } = await sseServer(t, [
    streamChunk(call('bad', 'narrate', '{"narration":"太短"}')),
    streamChunk(call('good', 'narrate', '{"narration":"门后的脚步停了，潮湿的空气里多出一股铁锈味。","playerExpression":"正常","suggestions":[]}')),
  ]);
  useConnection(t, baseURL);
  let accepted;
  const raw = await createGameServices('trpg-simulator', { game: () => ({ installed: true, enabled: true }) }, () => {}).llm.complete({
    rules: '只读叙事', task: '提交 narrate', scope: 'test:narration', includeWorldSetting: false,
  }, {
    outputTool: tools[1],
    retry: {
      accepts(value) { try { const parsed = JSON.parse(value); if (parsed.narration.length < 10) return false; accepted = parsed; return true; } catch { return false; } },
      taskSuffix: '\n补足公开叙事。',
    },
  });
  assert.equal(raw, JSON.stringify(accepted));
  assert.equal(requests.length, 2);
  for (const request of requests) {
    assert.deepEqual(request.tool_choice, { type: 'function', function: { name: 'narrate' } });
    assert.deepEqual(request.tools, [tools[1]]);
    assert.equal(request.response_format, undefined);
  }
});

test('Vertex 将指定工具调用转换为 ANY 和 allowedFunctionNames', () => {
  const body = buildVertexBody({ model: 'gemini-3', messages: [{ role: 'user', content: '输出' }],
    tools: [tools[1]], tool_choice: { type: 'function', function: { name: 'narrate' } } });
  assert.deepEqual(body.toolConfig.functionCallingConfig, { mode: 'ANY', allowedFunctionNames: ['narrate'] });
});
