import { AsyncLocalStorage } from 'node:async_hooks';
import { config } from '../../config.js';

// 只向明确的生成和对话操作授予短期前台许可。读取、模拟、心跳、入住没有生成权限。
// 异步工作保留原始来源，切到后台后旧许可永久失效，回到页面也不补发。
const current = new AsyncLocalStorage();
const pages = new Map();
const pendingNpcRequests = new Map();
const ttl = 45_000;
// 按路由列出用户可以主动发起的动作，默认拒绝新增路由隐式调用模型。
const creative = [
  /^\/maps\/\d+\/behavior\/suggest$/,
  /^\/init\/(?:start|asset-prompts|samples|batch|layout|reroll|npcs|npc-roster)$/,
  /^\/assets(?:\/batch|\/\d+\/(?:regenerate|regenerate-prompt|hires))?$/,
  /^\/(?:npcs|characters)\/\d+\/(?:chat|sprites|portrait|asset-set|assets|reroll|persona-card)$/,
  /^\/npcs\/\d+\/(?:offers\/(?:generate|\d+\/reroll)|stock\/refresh|service\/(?:start|continue))$/,
  /^\/(?:npcs|characters|locations)\/[^/]+\/interactions\/[^/]+$/,
  /^\/buildings\/[^/]+\/(?:features\/(?:generate|execute)|refresh)$/,
  /^\/building-feature-operations\/[^/]+\/retry$/,
  /^\/map\/relayout$/,
  /^\/player\/(?:kit|portrait|sprites\/\w+)$/,
];

function page(id, mode = 'open') {
  const now = Date.now();
  for (const [key, entry] of pages) if (entry.until <= now) pages.delete(key);
  if (typeof id !== 'string' || !/^[a-z0-9-]{12,80}$/i.test(id)) return null;
  let entry = pages.get(id);
  if (mode === 'close') {
    // 关闭后不接受排队途中的旧心跳，也不让后到的请求复用这个许可。
    pendingNpcRequests.delete(id);
    pages.set(id, { until: now + ttl, closed: true });
    return null;
  }
  if (entry?.closed || (!entry && mode === 'pulse')) return null;
  if (!entry) {
    entry = { id };
    pages.set(id, entry);
  }
  entry.until = now + ttl;
  return entry;
}

export function townPageVisibility(req, res) {
  page(req.body?.page, req.body?.visible === true ? 'pulse' : 'close');
  res.sendStatus(204);
}

export function townAIRequest(getDb, external = false) {
  return (req, res, next) => {
    const manual = req.method === 'POST' && (external || creative.some((pattern) => pattern.test(req.path)));
    const permit = manual ? page(req.get('X-Town-Page')) : null;
    if ((external || manual && (req.path === '/init/start' || req.path.endsWith('/behavior/suggest')))
      && (!permit || !config.features.townLLM || !config.town.aiEnabled)) {
      return res.status(403).json({ error: '请在世界设置中开启「主动使用 AI」，并在前台操作。' });
    }
    const scope = { getDb, permit, source: req.path.slice(0, 150) };
    // 居民素材在同一 HTTP 请求内串行等待提示词和出图。仅在客户端仍等待时容忍心跳延迟，
    // 与普通页面许可分开，避免续期其他任务。切后台撤销整页，断连只移除对应请求。
    if (permit && !external && /^\/npcs\/\d+\/(?:asset-set|sprites|portrait)$/.test(req.path)) {
      const pending = pendingNpcRequests.get(permit.id) || new Set();
      pendingNpcRequests.set(permit.id, pending);
      scope.npcRequest = Symbol();
      pending.add(scope.npcRequest);
      res.once('close', () => {
        pending.delete(scope.npcRequest);
        if (!pending.size && pendingNpcRequests.get(permit.id) === pending) pendingNpcRequests.delete(permit.id);
      });
    }
    current.run(scope, next);
  };
}

function day() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: config.town.timeZone }).format(new Date());
}

export function townAIUsage(db) {
  const record = db.prepare("SELECT setting_value FROM system_settings WHERE setting_key='town_ai_usage'").get();
  if (record) {
    try {
      const data = JSON.parse(record.setting_value);
      if (data.day === day() && Array.isArray(data.calls)) return data.calls;
    } catch {
      /* 旧记录损坏，重新计数 */
    }
  }
  return [];
}

// 按实际进入生成接口的请求计数，包含失败的尝试，供应商内部重试不单独计费统计。
export function reserveTownGeneration(kind, featureId = '') {
  const scope = current.getStore();
  if (!scope && !String(featureId).startsWith('town.')) return;
  const deny = (message) => {
    throw Object.assign(new Error(message), { code: 'TOWN_AI_DISABLED', status: 403 });
  };
  if (!scope?.permit) deny('请在小镇前台主动发起生成。');
  if (scope.npcRequest) {
    if (!pendingNpcRequests.get(scope.permit.id)?.has(scope.npcRequest))
      deny('小镇页面已离开或连接已断开，请回到小镇重新发起生成。');
  } else if (pages.get(scope.permit.id) !== scope.permit || scope.permit.until <= Date.now()) {
    deny('小镇前台连接已超时，请回到小镇重新发起生成。');
  }
  if (!config.features.townLLM || config.town.aiEnabled !== true) deny('请先在世界设置开启「主动使用 AI」。');
  if (kind === 'image' && config.town.aiImages !== true) deny('请先在世界设置开启「AI 配图」。');
  const db = scope.getDb();
  db.transaction(() => {
    const calls = townAIUsage(db);
    if (!Number.isInteger(config.town.aiDailyLimit) || calls.length >= config.town.aiDailyLimit)
      deny('今天的小镇生成次数已用完。');
    calls.push({ at: Date.now(), kind, source: scope.source, featureId });
    db.prepare(
      "INSERT INTO system_settings(setting_key,setting_value) VALUES ('town_ai_usage',?) ON CONFLICT(setting_key) DO UPDATE SET setting_value=excluded.setting_value",
    ).run(JSON.stringify({ day: day(), calls }));
  }).immediate();
}
