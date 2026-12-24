// 本地升级仅采纳有明确主语、实地名称、补充动作与对象的原句。
// 无法从原文确定的内容留给通用规则或玩家调整，不执行世界观提供的指令。
const times = [
  ['morning', /早晨|清晨|黎明|拂晓|晨间|早上/], ['evening', /傍晚|黄昏|日落|暮色/],
  ['night', /夜里|夜晚|入夜|夜间|深夜|晚上|每夜/], ['day', /白天|日间|中午|午后|正午/],
];
const stresses = [['rain', /雨天|雨季|下雨/], ['cold', /寒冷|低温|天冷/], ['hot', /炎热|高温|酷暑/], ...times];
const bans = [
  ['warm', /取暖|烤火|靠近火源|暖身/], ['cool', /乘凉|纳凉|冷水/], ['tend', /照看花草|采花/],
  ['gather', /聚会|结伴|聚集/], ['practice', /制作手工|练习手艺/], ['style', /试衣|打扮/],
];
const moment = (text, dict, fallback) => dict.find(([, pattern]) => pattern.test(text))?.[0] || fallback;
const canon = s => s.replace(/^[\s*#•·\-【「]+/, '').trim();

function localTaboo(text) {
  for (const clause of text.split(/[，,、；;]/)) {
    const verb = clause.match(/禁止|不得|不能|不可|忌讳|忌|避开/);
    if (!verb || /并不|不必|不再|无需/.test(clause)) continue;
    const tail = clause.slice(verb.index + verb[0].length);
    const ban = bans.find(([, pattern]) => pattern.test(tail));
    if (ban) return { name: '忌' + tail.match(ban[1])[0], action: ban[0], when: moment(clause, stresses, 'steady') };
  }
  return null;
}

export function readLocalNeeds({ world, sites, places, people, groups }) {
  if (!world.trim()) return [];
  const peopleText = people.map(p => [p.job, p.brief, p.name].filter(Boolean).join(' '));
  const actions = new Map(places.map(p => [p.key, p.action]));
  const available = sites.filter(s => s.name?.length >= 2 && !['none', 'home'].includes(actions.get(s.key)))
    .sort((a, b) => b.name.length - a.name.length);
  const rules = new Map();
  const sentences = world.split(/[。！？!;；\n]/).map(canon).filter(s => s && s.length <= 240);
  for (const sentence of sentences) {
    const verb = sentence.match(/(补充|汲取|吸收|恢复|补足|补回|凝聚|蓄积)([\u3400-\u9fff]{2,10})(?=$|[，,、。])/);
    if (!verb || /不必|不需要|无需|不得|不能|禁止|不再|传说中|假如/.test(sentence.slice(0, verb.index))) continue;
    const prefix = sentence.slice(0, verb.index);
    const site = available.find(s => {
      const at = prefix.lastIndexOf(s.name);
      return at >= 0 && /(?:在|到|去|前往|靠近|借助|通过|于)$/.test(prefix.slice(0, at))
        && /^(?:旁边?|边|里|内|附近|前|处|中|上|下|才能|来|以|，|,|\s)*$/.test(prefix.slice(at + s.name.length));
    });
    if (!site) continue;
    const subject = prefix.slice(0, prefix.indexOf(site.name));
    const common = /^(全镇居民|全体居民|所有居民|全镇|每位居民|每个居民|居民们)/.test(subject);
    let group = '';
    if (!common) {
      group = groups.find(g => subject.startsWith(g.name))?.name || subject.match(/^[\u3400-\u9fff]{1,7}?族/)?.[0];
      if (!group || !peopleText.some(text => text.includes(group))) continue;
      if (!groups.some(g => g.name === group)) {
        if (groups.length >= 12) continue;
        groups.push({ name: group, rhythm: 'regular', favorite: actions.get(site.key), avoid: '' });
      }
    }
    if (rules.has(group)) continue;
    const restoreWhen = moment(subject, times, 'any');
    const related = [sentence, ...sentences.filter(s => s !== sentence && s.startsWith(group || '全镇') && s.includes(verb[2]))];
    const stress = related.flatMap(s => s.split(/[，,]/)).find(t => /加快消耗|消耗加快|消耗更快|流失更快/.test(t));
    rules.set(group, { name: verb[2], group, restore: actions.get(site.key), restoreLabel: verb[0],
      restoreWhen, placeKey: site.key, pace: restoreWhen === 'any' ? 'steady' : 'gentle',
      strain: stress ? moment(stress, stresses, 'steady') : 'steady', affects: 'energy', taboo: localTaboo(sentence) });
    if (rules.size >= 13) break;
  }
  return [...rules.values()];
}
