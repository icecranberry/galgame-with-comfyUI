// 一条规则只决定在什么场合发出邀请、当地怎样称呼它、先提哪种帮法。
// 谁发起、谁同住、是否能拜师、是否复业，一律读取当前地图的事实。
export const INVITATIONS = Object.freeze({
  reunion: { label: '报喜回访', actions: ['gather','listen','relax','practice'], options: { celebrate: '一起庆贺', listen: '听听心声' } },
  moving: { label: '搬家邀请', actions: ['gather','relax','tend'], options: { settle: '帮忙安家', welcome: '送上祝福' } },
  opening: { label: '开业庆祝', actions: ['gather','explore','style'], options: { publicize: '招呼街坊', practice: '合练手艺' } },
  family: { label: '家庭求助', actions: ['relax','listen','gather'], options: { mediate: '商量分工', relief: '搭手分忧' } },
  apprentice: { label: '拜师请求', actions: ['practice','listen','explore'], options: { introduce: '帮忙引荐', rehearse: '陪练本领' } },
  farewell: { label: '歇业告别', actions: ['listen','relax','gather'], options: { parting: '道别散心', rally: '联络老客' } },
});
const forbidden = {
  reunion: /禁止(?:回访|报喜|答谢|还愿)|不得(?:回访|报喜|答谢)|不办答谢|不许回访/,
  moving: /乔迁不见客|搬家不(?:请|邀)客|禁止(?:乔迁宴|暖房)/,
  opening: /开业不庆祝|禁止(?:开业庆祝|开张庆典)/,
  family: /家事不外传|家丑不可外扬|禁止(?:向外人求助|外人介入家事)/,
  apprentice: /禁止拜师|不得拜师|禁止收徒|不许收徒/,
  farewell: /歇业不送别|禁止(?:歇业告别|送别会)/,
};
const rituals = {
  reunion: '报喜|回访|回谢|答谢|还愿',
  moving: '乔迁|搬家|迁居|入宅', opening: '初次开张|开业|开张|复业',
  family: '家事|家务|家庭求助', apprentice: '拜师|收徒|入门礼', farewell: '歇业|落锁|停业|闭店',
};
const moments = [['morning', /清晨|黎明|晨间/], ['day', /午间|午后|白天|正午/],
  ['evening', /黄昏|傍晚|日暮/], ['night', /入夜|夜里|深夜/]];
// 分开相邻的习俗，避免把同一句里另一场仪式的名字和时辰套过来。
const anotherRite = new RegExp('，(?=[^，。]{0,12}(?:' + Object.values(rituals).join('|') + '))', 'g');
function namedPlace(lines, places) {
  const context = lines.replace(/[「」《》“”]/g, '');
  return places.find(s => {
    const idx = context.indexOf(s.name);
    return idx >= 0 && /(?:在|齐聚|相约|于|到|前往|去)\s*$/.test(context.slice(0, idx));
  });
}
const shortName = s => typeof s === 'string' ? s.trim().replace(/[\x00-\x1F<>]/g, '').slice(0, 16) : '';

export function normalizeInvitations(raw, { world, sites, places, chapters, lifePaths, customs, playerMemory = { voice: 'warm' } }) {
  const { town, family } = chapters;
  const { household } = lifePaths;
  const available = new Set(places.map(p => p.action).filter(a => !['home','none'].includes(a)));
  const venues = sites.filter(s => s.name?.length >= 2).sort((a,b) => b.name.length - a.name.length);
  const actions = new Map(places.map(p => [p.key, p.action]));
  const names = {
    reunion: playerMemory.voice === 'formal' ? '登门致意' : playerMemory.voice === 'quiet' ? '想和你说件事' : '好消息想先告诉你',
    moving: household.name === '同住之约' ? '新居暖房' : household.name === '同檐夜话' ? '新居夜话' : household.name.replace(/之约$/, '') + '暖房礼',
    opening: { mutual: '街坊开市会', craft: '开张献艺', demand: '开市迎客' }[town.growth],
    family: family.chores === 'rotate' ? '轮值表上的难题' : '家里忙不过来了',
    apprentice: town.succession === 'mentor' ? '师门引见礼' : '向行家求教',
    farewell: town.succession === 'none' ? '收起招牌那天' : town.growth === 'mutual' ? '老街坊送别会' : '老店话别',
  };
  const wishes = { reunion: playerMemory.voice === 'warm' ? 'celebrate' : 'listen',
    moving: family.sharing === 'separate' ? 'settle' : 'welcome',
    opening: town.growth === 'craft' ? 'practice' : 'publicize',
    family: family.chores === 'rotate' ? 'mediate' : 'relief',
    apprentice: town.succession === 'mentor' ? 'introduce' : 'rehearse',
    farewell: town.growth === 'mutual' ? 'rally' : 'parting' };
  const clauses = world.slice(0, 80000).replace(anotherRite, '。').split(/[。；！\n]/);
  const result = {};
  for (const [kind, spec] of Object.entries(INVITATIONS)) {
    const proposal = raw?.[kind];
    const subject = new RegExp(rituals[kind]);
    const lines = clauses.filter(s => subject.test(s)).join('。');
    const rite = lines.match(/(?:举行|行|称为|名为|举办|办一场|办)[「“《]([\p{L}·]{2,16})[」”》]/u)?.[1];
    const time = moments.find(([, re]) => re.test(lines))?.[0];
    const custom = customs.find(c => spec.actions.includes(c.action) && available.has(c.action));
    const required = namedPlace(lines, venues);
    const site = required || venues.find(s => s.key === proposal?.placeKey || s.assetKey && s.assetKey === proposal?.placeKey);
    const siteAction = actions.get(site?.key);
    const placeKey = site && available.has(siteAction) ? site.key : '';
    const blocked = forbidden[kind].test(world) || (kind === 'family' && playerMemory.privateLife) || (['family','moving'].includes(kind) && household.bond === 'private')
      || (!!required && !placeKey);
    const enabled = proposal?.blocked ? proposal.resume !== false : proposal?.enabled !== false;
    const period = time || (['any', ...moments.map(r => r[0])].includes(proposal?.when) ? proposal.when : 'any');
    const action = [siteAction, proposal?.action, custom?.action, ...spec.actions, ...available].find(a => available.has(a)) || '';
    const name = shortName(proposal?.name);
    result[kind] = { name: rite || (name.length >= 2 ? name : shortName(names[kind])), when: period, action, placeKey, siteFixed: !!required,
      prefer: typeof proposal?.prefer === 'string' && Object.hasOwn(spec.options, proposal.prefer) ? proposal.prefer : wishes[kind],
      enabled: !blocked && enabled, blocked, ...(blocked ? { resume: enabled } : {}), timeFixed: !!time, manual: proposal?.manual === true };
  }
  return result;
}
