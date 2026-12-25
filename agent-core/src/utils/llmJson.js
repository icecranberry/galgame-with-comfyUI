// 先完整匹配合法转义（包括成对的反斜杠），只为剩下的单个反斜杠补转义。
// 这样同一段 JSON 中的 \( 和 \\( 解析后都能保留生图所需的 \(。
export function repairJson(text) {
  return text.replace(/\\(?:["\\/bfnrt]|u[0-9a-fA-F]{4})?/g, match =>
    match === '\\' ? '\\\\' : match
  );
}

export function parseJsonWithRepair(text) {
  try {
    return JSON.parse(text);
  } catch (err) {
    const repaired = repairJson(text);
    if (repaired === text) throw err;
    return JSON.parse(repaired);
  }
}

// 只截取第一个完整对象，跳过字符串中的引号转义和花括号。
export function extractFirstJson(text) {
  const start = text.indexOf('{');
  if (start === -1) return null;
  let depth = 0, inString = false;
  for (let i = start; i < text.length; i++) {
    const ch = text[i];
    if (inString && ch === '\\') { i++; continue; }
    if (ch === '"') { inString = !inString; continue; }
    if (inString) continue;
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return text.slice(start, i + 1);
    }
  }
  return null;
}

// 只容忍模型回复的包装和转义瑕疵。不能把列表、截断对象或多个答案拼成一份结果。
export function parseModelJsonObject(raw) {
  const text = raw.trim().replace(/^<think>[\s\S]*?<\/think>\s*/i, '');
  if (text.startsWith('{') && text.endsWith('}')) {
    try { return JSON.parse(text); } catch { /* 仅在标准解析失败后尝试修复 */ }
  }
  const json = extractFirstJson(text);
  if (!json) throw new SyntaxError('缺少完整的 JSON 对象');
  const start = text.indexOf('{');
  if (text.startsWith('"') || text.slice(0, start).includes('[') || /[{}\[\]]/.test(text.slice(start + json.length))) {
    throw new SyntaxError('需要单个 JSON 对象');
  }
  // 跳过整个字符串，避免改动正文中的 “,}” 或 “,]”。
  const cleaned = json.replace(/"(?:[^"\\]|\\.)*"|,(?=\s*[}\]])/g, token => token === ',' ? '' : token);
  return parseJsonWithRepair(cleaned);
}
