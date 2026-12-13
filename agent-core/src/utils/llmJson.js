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
