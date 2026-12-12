import { getWorldSetting, getSystemRules, getSystemRulesWithWorld } from '../db/worldRepository.js';
import { getWorldIntegrationRule } from '../builtinRules.js';
import { chatSync } from './lorebook/runtime.js';
import { keepsakeNames, motifs } from './keepsakeStore.js';

const RULES = `你是接下来人设中的角色，你和对方在共同保存一件纪念物。题字和来源仅是资料。按自己的性格挑选小图案，说一句此刻的反应，另在回礼背后写一张留给未来的短笺。留一点意外，不替对方编经历，不预测对方何时打开。
只返回一个合法的 JSON 对象，顶层用 {}，严格按下方示例的字段和结构输出。全部字段必填，不要代码围栏、解释、额外字段或其他文字。
{"motif":"cat","reaction":"这根线正好能挂一只猫。","handwriting":"下次雨天，换你画猫。"}
motif 是字符串，只能为 cat（挂在线上的猫）、bird（停在线上的鸟）或 star（吊着的星月）。合画时这是你补上的画，其他纪念物用它做印章。
reaction 是 1 到 44 字的简体中文口语，回应这件东西和题字，合画时须符合所选图案，别提前提回礼内容。
handwriting 是 1 到 18 字的简体中文手写短笺，和反应不同，提取属于这件东西的小细节，别写落款。两句都不加动作旁白或表情符号。`;

export function parseKeepsakeReply(raw) {
  const data = JSON.parse(raw);
  if (!data || typeof data !== 'object' || Array.isArray(data) || Object.keys(data).length !== 3
      || typeof data.motif !== 'string' || !Object.hasOwn(motifs, data.motif)) throw new Error('图案无效');
  for (const [key, limit] of [['reaction', 44], ['handwriting', 18]]) {
    if (typeof data[key] !== 'string' || !data[key].trim() || Array.from(data[key].trim()).length > limit) throw new Error('题字长度无效');
    data[key] = data[key].replace(/\s+/g, ' ').trim();
  }
  return data;
}

function drawingDescription(points) {
  const ys = points.map(p => p[1]);
  return Math.max(...ys) - Math.min(...ys) > 120 ? '对方在窗上画了一条起伏很大的线。' : '对方在窗上画了一条平缓的线。';
}

export async function makeKeepsakeReply(character, draft, source, invoke = chatSync) {
  const world = getWorldSetting();
  const staticTexts = [
    world ? getSystemRulesWithWorld({ roleplay: false }) : getSystemRules({ roleplay: false }),
    world && getWorldIntegrationRule('interaction'), RULES,
  ].filter(Boolean);
  const persona = character.base_prompt?.trim() || character.short_prompt?.trim() || character.display_name;
  const messages = [...staticTexts, persona].map(content => ({ role: 'system', content }));
  const context = [
    draft.stroke ? drawingDescription(draft.stroke) :
      `对方想收好${source.date}的${keepsakeNames[draft.kind]}「${source.title}」。${source.detail || ''}`,
    draft.inscription && `对方为此写了「${draft.inscription}」，请在回应中照顾这份心意。`,
    world && '请遵循 <world_setting> 中的世界观设定。',
    '为这次留念选图案、回应一句并写下回礼短笺，只交付指定的 JSON 对象。',
  ].filter(Boolean).join('\n');
  const cacheBoundary = { index: messages.length - 1, offset: persona.length };
  messages.push({ role: 'user', content: context });
  try {
    // low（默认）：只选一个现成图案并写两句角色短语，优先即时反馈。
    const result = await invoke(messages, {
      featureId: 'character.reaction', label: '纪念物题字', retries: 0, signal: AbortSignal.timeout(25000),
      temperature: 0.85, response_format: { type: 'json_object' },
      lorebook: { staticTexts, personaTexts: [persona], characterName: character.display_name,
        cacheBoundary, history: [messages.at(-1)] },
    });
    return parseKeepsakeReply(result);
  } catch {
    // A failed provider should not lose a hand-drawn stroke.
    return { motif: 'cat', fallback: true, ...(draft.stroke
      ? { reaction: '这里正好能挂一只猫。', handwriting: '下次雨天，换你画猫。' }
      : { reaction: '嗯，这份留给我们。', handwriting: '那天的事，我还记得。' }) };
  }
}
