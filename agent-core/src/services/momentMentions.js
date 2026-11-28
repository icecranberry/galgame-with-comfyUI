/** 解析朋友圈正文或评论里的 @。长名优先匹配，且同一角色只命中一次。 */
export function parseMentionedCharacters(content, characters) {
  const text = String(content || '');
  if (!text.includes('@')) return [];

  const found = [];
  const takenSpans = [];
  const candidates = (characters || [])
    .flatMap(c => [c.display_name, c.name]
      .filter(Boolean)
      .map(name => ({ char: c, name })))
    .sort((a, b) => b.name.length - a.name.length);

  for (const { char, name } of candidates) {
    if (found.some(c => c.id === char.id)) continue;
    const token = '@' + name;
    let idx = text.indexOf(token);
    while (idx !== -1) {
      const end = idx + token.length;
      // 名字后面不能紧跟文字字符（防止「@小美美」被「@小美」抢匹配）
      const nextChar = text[end];
      const boundaryOk = !nextChar || !/[\u4e00-\u9fa5A-Za-z0-9]/.test(nextChar);
      const overlapped = takenSpans.some(([s, e]) => idx < e && s < end);
      if (boundaryOk && !overlapped) {
        found.push(char);
        takenSpans.push([idx, end]);
        break;
      }
      idx = text.indexOf(token, idx + 1);
    }
  }
  return found;
}
