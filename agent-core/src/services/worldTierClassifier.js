import { getSystemRules, normalizeWorldTier } from '../db/worldRepository.js';
import { captureLlmRoute, chatSync, getLlmRouteContext } from '../llm/llm-client.js';
import { extractFirstJson, parseJsonWithRepair } from '../utils/llmJson.js';

const WORLD_TIER_CLASSIFIER_RULES = `你是世界观内容分级判定器。请仅依据 <world_setting> 中的世界观设定文本，判断该世界观属于以下哪一个等级（1、2 或 3）：

- 1（普通）：常规日常、校园、职场、奇幻、科幻、冒险等世界观，不包含色情、性行为、裸露规定或扶她设定。
- 2（R18）：包含色情、性行为、性器官描写、强制裸露或成人玩法规则，但不包含扶她/双性设定（包括明确排除或禁止扶她/长屌的情况）。
- 3（扶她 / Futa）：明确包含扶她（futanari）、双性、女性角色拥有阴茎/肉棒等设定，且不是否定、禁止或「没有扶她」的语境。

只返回一个合法的 JSON 对象，严格使用下方示例的字段和结构。所有字段必填。\`tier\` 只能是整数 \`1\`、\`2\` 或 \`3\`；\`reason\` 为 5–30 个汉字的简体中文简要依据。输出仅包含 JSON 对象，禁止代码围栏、解释或额外字段。

{
  "tier": 2,
  "reason": "世界观包含色情与裸露规则，但未包含扶她设定"
}`;

/**
 * 构建世界观分级请求消息：
 * 仅保留 system0（破限词 + 世界观），不注入世界观强化 system。
 */
export function buildWorldTierRequest(worldContent, { thinkingMode } = {}) {
  const world = String(worldContent || '').trim();
  const system0 = [
    getSystemRules({ roleplay: false, thinkingMode }),
    world ? `<world_setting>\n${world}\n</world_setting>` : '',
  ].filter(Boolean).join('\n\n');

  return [
    { role: 'system', content: system0 },
    { role: 'system', content: WORLD_TIER_CLASSIFIER_RULES },
    { role: 'user', content: '请判断上面 <world_setting> 中的世界观等级（1、2 或 3），并严格按 JSON 示例格式返回结果。' },
  ];
}

export function parseWorldTierResponse(raw) {
  const jsonStr = extractFirstJson(raw);
  if (!jsonStr) throw new Error('世界观分级响应中未找到 JSON');
  const parsed = parseJsonWithRepair(jsonStr);
  const tier = normalizeWorldTier(parsed?.tier);
  if (!tier) throw new Error(`世界观分级返回值无效: ${JSON.stringify(parsed?.tier)}`);
  return {
    tier,
    reason: String(parsed?.reason || '').trim(),
  };
}

/**
 * 使用 LLM 对非空世界观正文进行一次档位判定（1/2/3）。
 */
export async function classifyWorldTier(worldContent, { chat = chatSync } = {}) {
  const trimmed = String(worldContent || '').trim();
  if (!trimmed) {
    return { tier: 1, reason: '空世界观默认为普通级', skippedLlm: true };
  }
  const route = captureLlmRoute('world.tierClassify');
  const { thinkingMode } = getLlmRouteContext(route);
  const messages = buildWorldTierRequest(trimmed, { thinkingMode });
  const raw = await chat(messages, {
    ...route,
    temperature: 0,
    thinkingEffort: 'low',
    response_format: { type: 'json_object' },
    label: '世界观分级',
  });
  return parseWorldTierResponse(raw);
}
