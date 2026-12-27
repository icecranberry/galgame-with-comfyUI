import { captureModRoute, chatSync, getLlmRouteContext } from '../llm/llm-client.js';
import { modError } from './schema.js';

const day = () => new Date().toISOString().slice(0, 10);
const count = n => Number.isSafeInteger(n) && n >= 0 ? n : null;
function inputMessages(input) {
  const rows = input.prompt !== undefined && input.messages === undefined
    ? [{ role: 'user', content: input.prompt }] : input.prompt === undefined && input.messages;
  if (!Array.isArray(rows) || !rows.length || rows.length > 128 || rows.at(-1)?.role !== 'user')
    throw modError('请提供 prompt 或以 user 结尾的 messages');
  let length = 0;
  return rows.map(({ role, content }) => {
    if (!['system', 'assistant', 'user'].includes(role) || typeof content !== 'string' ||
        !content.trim() || (length += content.length) > 64000) throw modError('无效的模型输入或超过 64000 字');
    return { role, content };
  });
}

export function modelService(db) {
  db.exec('CREATE TABLE IF NOT EXISTS mod_model_usage(id TEXT PRIMARY KEY, day TEXT NOT NULL, calls INTEGER NOT NULL)');
  const read = db.prepare('SELECT calls FROM mod_model_usage WHERE id=? AND day=?');
  const reserve = db.prepare(`INSERT INTO mod_model_usage VALUES(?,?,1) ON CONFLICT(id) DO UPDATE SET
    day=excluded.day, calls=CASE WHEN day=excluded.day THEN calls+1 ELSE 1 END
    WHERE day<>excluded.day OR calls<?`);
  const busy = new Set();
  const used = id => read.get(id, day())?.calls ?? 0;

  function bind(id, settings, lifetime) {
    function quota() {
      lifetime.throwIfAborted();
      return { dailyLimit: settings().dailyLimit, used: used(id), day: day() };
    }
    async function generate(input) {
      lifetime.throwIfAborted();
      const { featureId, signal, timeout = 60000, maxTokens = 1024, temperature = 0.7 } = input;
      if (typeof featureId !== 'string' || !/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$/.test(featureId)
          || !Number.isInteger(timeout) || timeout < 1 || timeout > 180000 ||
          !Number.isInteger(maxTokens) || maxTokens < 1 || maxTokens > 4096 ||
          !Number.isFinite(temperature) || temperature < 0 || temperature > 2) throw modError('请检查功能名、超时、输出上限和温度');
      const messages = inputMessages(input);
      const deadline = AbortSignal.any([lifetime, AbortSignal.timeout(timeout), ...(signal ? [signal] : [])]);
      deadline.throwIfAborted();
      const { dailyLimit, profileId } = settings();
      if (!dailyLimit) throw modError('请先在 Mod 详情中启用模型额度', 403);
      if (busy.has(id)) throw modError('该 Mod 已有模型请求在执行', 429);
      const route = captureModRoute('mod.' + id + '.' + featureId, profileId);
      const limit = getLlmRouteContext(route).maxTokens;
      if (!reserve.run(id, day(), dailyLimit).changes) throw modError('已达该 Mod 每日模型调用上限', 429);
      busy.add(id);
      try {
        // low (default): one author-supplied text task, no built-in planning, tools or
        // hidden prompt. Keep the user's thinking switch and the caller's role order.
        const result = await chatSync(messages, {
          ...route, label: route.featureId, temperature, timeout, signal: deadline, modGeneration: true,
          returnMeta: true, retries: 0, maxRetries: 0,
          requestBudget: {
            maxOutputTokens: limit > 0 ? Math.min(limit, maxTokens) : maxTokens,
            validate(params) {
              deadline.throwIfAborted();
              if (params.n != null && params.n !== 1) throw modError('Mod 模型请求只允许生成一个结果');
            },
          },
        });
        deadline.throwIfAborted();
        const u = result.usage;
        return { content: result.content, finishReason: result.finishReason, featureId: route.featureId,
          usage: { promptTokens: count(u?.prompt_tokens), completionTokens: count(u?.completion_tokens),
            reasoningTokens: count(u?.completion_tokens_details?.reasoning_tokens ?? u?.completion_thinking_tokens) } };
      } catch (error) {
        deadline.throwIfAborted();
        throw modError('模型调用失败，请检查本机模型设置和日志', error.status || 502);
      } finally { busy.delete(id); }
    }
    return { generate, quota };
  }
  return { bind, used };
}
