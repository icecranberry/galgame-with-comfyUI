// Legacy cards sometimes have just a Chinese work title and a Chinese appearance.
// Prefer the card's own spelling. Other titles are translated in the same forge request.
const workTitles = new Map([
  ['原神', 'Genshin Impact'], ['绝区零', 'Zenless Zone Zero'],
  ['崩坏：星穹铁道', 'Honkai: Star Rail'], ['崩坏3', 'Honkai Impact 3rd'],
]);
const original = /^(?:OC|Original Character|原创(?:角色|设定|作品)?|未命名作品|（?未指定作品名）?)$/i;
const tagged = /^([A-Za-z][A-Za-z0-9_ .'\-:]{0,79}?)\s*\\?\(([^()\\\r\n]{1,100})\\?\)/;
const formatTag = (name, series) => `${name} \\(${series}\\)`;
const normalize = text => text.trim().replace(/[_ ]+/g, ' ').toLowerCase();
const escapedTag = /[a-z0-9]\s*\\\([^()]+\\\)/i;

export function cardIdentity(profile) {
  const appearance = (profile.appearance || '').replace(/^[-•]\s*/, '');
  // Also accept legacy comma-separated tags that don't use "has" or "wearing".
  const tag = tagged.exec(profile.identityTag || appearance);
  const source = profile.identityCorpus || profile.persona?.split('\n')[0] || '';
  const work = source.match(/来自\s*《([^》]+)》/)?.[1].trim();
  const alias = source.split('来自')[0].match(/[（(]([A-Za-z][A-Za-z0-9_ .'\-:]{0,79})[）)]/)?.[1];
  const name = (tag?.[1] || alias || profile.englishName || '').trim();
  const title = (tag?.[2] || work || '').trim();
  const series = original.test(title) ? '' : title;
  const english = workTitles.get(series) || (/^[\x20-\x7e]+$/.test(series) ? series : '');
  let instruction = '';
  if (series && (!name || !english)) {
    instruction = `原作《${series}》，请用${name || '角色英文名'}和原作的通用英文名写出完整的开头标签。`;
  } else if (name) {
    instruction = `人物 imagePrompt 必须以「${english ? formatTag(name, english) : name}」开头。`;
  }
  return { name, series, english, instruction, appearance };
}

// Normalize only the actual figure layer. A conflicting identity must be rewritten
// by the model, never hidden behind a second, prepended character tag.
export function figurePrompt(text, identity) {
  const { name, series, english } = identity;
  if (typeof text !== 'string' || !text.trim()) return null;
  const prompt = text.trim().replace(/\\{2,}([()])/g, '\\$1');
  const tag = tagged.exec(prompt);
  if (tag && name && normalize(tag[1]) !== normalize(name)) return null;
  if (tag && english && normalize(tag[2]) !== normalize(english)) return null;
  if (series && !english && (!tag || !/[a-z]/i.test(tag[2]) || original.test(tag[2]))) return null;
  const bare = name && normalize(prompt.slice(0, name.length)) === normalize(name) && !/\w/.test(prompt[name.length] || '');
  if (!tag && escapedTag.test(prompt)) return null;
  if (!tag && !bare && name && /^[A-Z][\w'-]*(?: [A-Z][\w'-]*){0,4}(?:,| (?:has|wears|is)\b)/.test(prompt)) return null;
  const body = prompt.slice(tag?.[0].length || (bare ? name.length : 0));
  const actor = name || tag?.[1];
  const title = english || (series && tag?.[2]);
  if (series && !actor) return null;
  if (!actor) return prompt;
  const prefix = title ? formatTag(actor, title) : actor;
  return tag || bare ? prefix + body : `${prefix}, ${body}`;
}

export function hasBackgroundTag(text, { name }) {
  return escapedTag.test(text) || Boolean(name && normalize(text).includes(normalize(name) + ' ('));
}
