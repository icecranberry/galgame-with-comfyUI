const RELAY_REFUSAL_LINES = [
  "Sorry, I can't respond to this question.",
  '抱歉，系统检测到您当前输入的信息存在敏感内容，我无法响应您的请求，请检查后重新输入。',
];
const ANCHOR_LENGTH = 16;

export class CompletionBlockedError extends Error {
  constructor(message = '模型输出被上游拦截') {
    super(message);
    this.name = 'CompletionBlockedError';
    this.finishReason = 'content_filter';
  }
}

function isRelayLine(line) {
  return RELAY_REFUSAL_LINES.includes(line.trim());
}

function isPossibleRelayLine(candidate) {
  return RELAY_REFUSAL_LINES.some(line => line.startsWith(candidate) || candidate.trimEnd() === line);
}

function relayOpeningOffset(text) {
  let offset = 0;
  while (offset < text.length) {
    const first = text.slice(offset).search(/\S/u);
    if (first === -1) break;
    const newline = text.indexOf('\n', offset + first);
    if (newline === -1 || !isRelayLine(text.slice(offset + first, newline))) break;
    offset = newline + 1;
  }
  return offset;
}

function relayTrailerOffset(text) {
  const end = text.trimEnd();
  const offset = end.lastIndexOf('\n') + 1;
  return isRelayLine(end.slice(offset)) ? offset : -1;
}

// These openings identify common whole-response refusals after a provider block.
// Ordinary in-character lines such as “[某人]: 我不能回答” are not provider signals.
function looksLikeWholeRefusal(text) {
  const head = text.trimStart().replace(/^(?:你好|您好|hello|hi)[，,。.!！\s]+/iu, '');
  return /^(?:(?:i(?:'m| am) sorry|sorry)[,.\s]*(?:but\s+)?)?(?:i|we)\s+(?:can['’]t|cannot|can not|am unable to)\s+(?:help\b(?!\s+but\b)|assist\b|respond\s+to\b|comply\b|provide\b|continue\s+(?:this|with)\b)/iu.test(head)
    || /^(?:(?:很抱歉|抱歉|对不起)[，,。！!\s]*(?:但[，,\s]*)?(?:我|我们)?|我|我们)(?:无法|不能|没办法|不可以)(?:协助|提供|回答|生成|继续|满足|完成)/u.test(head)
    || /^(?:as an? (?:ai|language model)\b|作为(?:一个|一名)?(?:AI|语言模型|人工智能))/iu.test(head);
}

export function classifyCompletion(finishReason, refusal, text) {
  const opening = typeof text === 'string' ? relayOpeningOffset(text) : 0;
  const rest = opening ? text.slice(opening) : text;
  const offset = typeof rest === 'string' ? relayTrailerOffset(rest) : -1;
  const relayTrailer = offset >= 0;
  const relayNotice = opening > 0 || relayTrailer;
  // An opening notice is metadata. Retain following text only from an ordinary, complete response.
  const rejectOpening = opening && (finishReason !== 'stop' || refusal || !rest.trim());
  const content = rejectOpening ? '' : relayTrailer ? rest.slice(0, offset) : rest;
  const filtered = finishReason === 'content_filter' || relayTrailer || rejectOpening;
  const wholeRefusal = refusal || ((filtered || finishReason === 'length')
    && typeof content === 'string' && looksLikeWholeRefusal(content));
  if (filtered || wholeRefusal) {
    const canContinue = !opening && !wholeRefusal && typeof content === 'string' && /[\p{L}\p{N}]/u.test(content);
    return { content, finishReason: 'content_filter', canContinue, relayNotice, relayTrailer };
  }
  return { content, finishReason: finishReason ?? null, canContinue: finishReason === 'length', relayNotice };
}

// Ordinary text streams immediately. A reply with a relay notice at the front waits for its finish reason.
export function createRelayTextBuffer() {
  let pending = '';
  let atLineStart = true;
  let atOpening = true;
  let hasOpeningNotice = false;
  return {
    push(chunk) {
      const text = pending + chunk;
      if (atOpening) {
        hasOpeningNotice ||= relayOpeningOffset(text) > 0;
        if (hasOpeningNotice || isPossibleRelayLine(text.trimStart())) {
          pending = text;
          return '';
        }
        atOpening = false;
      }
      const offset = text.trimEnd().lastIndexOf('\n') + 1;
      const candidate = text.slice(offset).trimStart();
      if ((offset > 0 || atLineStart) && candidate && isPossibleRelayLine(candidate)) {
        pending = text.slice(offset);
        atLineStart = true;
        return text.slice(0, offset);
      }
      const newline = text.lastIndexOf('\n');
      const lastLine = text.slice(newline + 1);
      atLineStart = (newline >= 0 || atLineStart) && !lastLine.trim();
      pending = atLineStart ? lastLine : '';
      if (pending) return text.slice(0, newline + 1);
      return text;
    },
    finish(completion) {
      if (!pending) return '';
      const text = atOpening ? completion.content : completion.relayTrailer ? '' : pending;
      pending = '';
      return text || '';
    },
  };
}

export function isBlockedError(error) {
  const codes = [error?.code, error?.error?.code, error?.error?.innererror?.code];
  return error?.finishReason === 'content_filter'
    || codes.some(code => ['content_filter', 'content_policy_violation', 'ResponsibleAIPolicyViolation'].includes(code));
}

function isJsonObject(content) {
  try {
    const parsed = JSON.parse(content);
    return parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed);
  } catch {
    return false;
  }
}

export function prepareContinuation(params, content, finishReason) {
  if (typeof content !== 'string' || !content.trim() || !params.messages?.length) return null;
  if ([params.tool_choice, params.function_call].some(choice => choice != null && choice !== 'auto' && choice !== 'none')) return null;
  const vertexToolMode = params.toolConfig?.functionCallingConfig?.mode;
  if (vertexToolMode && vertexToolMode !== 'AUTO' && vertexToolMode !== 'NONE') return null;
  const { responseMimeType, responseSchema, responseJsonSchema } = params.generationConfig ?? {};
  if (responseSchema || responseJsonSchema || (responseMimeType && !['text/plain', 'application/json'].includes(responseMimeType))) return null;
  const format = params.response_format?.type;
  if (format && !['text', 'json_object'].includes(format)) return null;
  const json = responseMimeType ? responseMimeType === 'application/json' : format === 'json_object';
  if (json && (!content.trimStart().startsWith('{') || isJsonObject(content))) return null;

  const anchor = Array.from(content).slice(-ANCHOR_LENGTH).join('');
  const world = params.messages.some(message => message.role === 'system'
    && typeof message.content === 'string' && message.content.includes('<world_setting>'))
    ? '请遵循 <world_setting> 中的世界观设定。' : '';
  const interruption = finishReason === 'content_filter'
    ? '上一条回复提前中断。请遵循当前内容规则，只补写允许的后续；跳过被拦截的内容，无法继续时结束。'
    : '上一条回复在长度上限处中断。';
  const instruction = `${interruption}末尾原文为 ${JSON.stringify(anchor)}。\n`
    + world + '先原样输出这段末尾（保留空白和标点，输出实际字符），再紧接着写完剩余内容。'
    + (json ? '只输出这段末尾和补齐原 JSON 对象所需的后缀。' : '只输出这段末尾和新的后缀。')
    + '不要从头重写，不要添加解释或代码围栏。';

  const request = {
    ...params,
    stream: false,
    messages: [...params.messages, { role: 'assistant', content }, { role: 'user', content: instruction }],
  };
  delete request.stream_options;
  if (request.tools?.length) request.tool_choice = 'none';
  if (request.functions?.length) request.function_call = 'none';
  if (vertexToolMode === 'AUTO' || request.tools?.some(tool => tool.functionDeclarations)) {
    request.toolConfig = { functionCallingConfig: { mode: 'NONE' } };
  }
  if (json) {
    delete request.response_format;
    if (responseMimeType) request.generationConfig = { ...request.generationConfig, responseMimeType: 'text/plain' };
  }
  return { request, anchor, json };
}

export function acceptContinuation(base, { anchor, json }, choice) {
  const message = choice?.message;
  const content = message?.content;
  if (choice?.finish_reason !== 'stop' || typeof content !== 'string'
    || message.tool_calls?.length || message.function_call
    || !content.startsWith(anchor)) return '';
  if (base.length > anchor.length && content.startsWith(base)) return '';
  let suffix = content.slice(anchor.length);
  if (base.length >= 8 && suffix.startsWith(base)) return '';
  for (let length = anchor.length; length >= 8; length--) {
    if (suffix.startsWith(anchor.slice(-length))) {
      suffix = suffix.slice(length);
      break;
    }
  }
  if (!suffix.trim() || looksLikeWholeRefusal(suffix) || suffix.split('\n').some(isRelayLine)
    || (json && !isJsonObject(base + suffix))) return '';
  return suffix;
}
