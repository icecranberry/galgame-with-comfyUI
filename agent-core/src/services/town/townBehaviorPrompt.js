import { getSystemRulesWithWorld, getActiveWorldSetting, getWorldSettingById, isWorldSettingHidden } from '../../db/worldRepository.js';
import { getWorldIntegrationRule } from '../../builtinRules.js';
import { chatSync } from '../lorebook/runtime.js';
import { STRAINS, PRESSURE, RITES, PACE, RECOVERY_TIMES } from './townWorldRules.js';
import { playerMemoryContext } from './townMemoryFacts.js';
import { everydayKeys, placeActions, PERIODS, MOTIVES, RHYTHMS } from './townBehaviorRules.js';

const vocabulary = terms => Object.entries(terms).map(([key, name]) => key + '（' + name + '）').join('、');
export const BEHAVIOR_EXAMPLE = {
  customs: [{ name: '晨间树下会友', when: 'morning', action: 'gather', style: 'share' }],
  groups: [{ name: '兽人', favorite: 'gather', avoid: 'cool', rhythm: 'early' }],
  places: [
    { key: 'residential', action: 'home', label: '住宅', minutes: 10, seats: 3 },
    { key: 'cafe', action: 'gather', label: '听部族饮食故事', minutes: 15, seats: 4 },
    { key: 'tree_01', action: 'gather', label: '树下谈天', minutes: 10, seats: 2 },
    { key: 'bench_01', action: 'relax', label: '在长椅上小憩', minutes: 8, seats: 1 },
  ],
  worldNeeds: [
    { name: '归属感', group: '', strain: 'evening', pace: 'gentle', restore: 'gather', restoreLabel: '', restoreWhen: 'any', placeKey: '',
      affects: 'social', taboo: { name: '', when: 'steady', action: '' } },
    { name: '兽群共鸣', group: '兽人', strain: 'morning', pace: 'steady', restore: 'gather', restoreLabel: '在树下合声轻唱', restoreWhen: 'morning', placeKey: 'tree_01',
      affects: 'comfort', taboo: { name: '清晨不独坐', when: 'morning', action: 'relax' } },
  ],
  industry: { material: '橡果壳', product: '橡果挂饰' },
  lifePaths: {
    careers: [{ key: 'cafe', skill: 'service', entry: '橡果咖啡师', skilled: '调香师', master: '部族首席调香师', access: 'mentor', group: '' }],
    household: { name: '同巢之约', bond: 'kin', homeKey: 'residential', time: 'evening', action: 'gather', label: '围坐讲述部族旧事' },
    livelihood: { reserve: 'frugal', leanName: '树荫下歇脚省开支', leanAction: 'relax', prosperName: '丰收会友', prosperAction: 'gather' },
  },
  chapters: {
    wishes: [{ key: 'cook', kind: 'mastery', name: '成为部族首席调香师', fallback: 'custom' }],
    family: { sharing: 'equal', chores: 'rotate', duty: '晾晒橡果', other: '整理树屋', project: '树梢休息间', benefit: 'energy' },
    town: { charter: '橡林师徒会', growth: 'craft', succession: 'mentor' },
  },
  playerMemory: { name: '橡林旧谊', value: 'craft', sharing: 'guild', voice: 'warm' },
  invitations: {
    reunion: { name: '树下报喜', when: 'evening', action: 'gather', placeKey: 'tree_01', prefer: 'celebrate', enabled: true },
    moving: { name: '树屋迎新礼', when: 'evening', action: 'gather', placeKey: 'tree_01', prefer: 'settle', enabled: true },
    opening: { name: '橡林开市会', when: 'morning', action: 'gather', placeKey: '', prefer: 'publicize', enabled: true },
    family: { name: '树下话家事', when: 'any', action: 'relax', placeKey: 'bench_01', prefer: 'mediate', enabled: true },
    apprentice: { name: '调香拜师礼', when: 'day', action: 'gather', placeKey: 'cafe', prefer: 'introduce', enabled: true },
    farewell: { name: '收灯话别', when: 'evening', action: 'relax', placeKey: '', prefer: 'parting', enabled: true },
  },
  residents: [{ key: 'cook', group: '兽人', favorite: 'gather', motive: 'friends', rhythm: 'early' }],
};

export const BEHAVIOR_REQUIREMENTS = [
  'behavior 是生活规则对象。customs、groups、places、residents、worldNeeds 是必填数组，industry、lifePaths、chapters、playerMemory、invitations 是必填对象。仅设计行为倾向，未来事件、实际时间、收费、奖励、数值变化、服务权限均由程序决定，不要写脚本、表达式、剧情或图像提示词。',
  '把世界观中的习俗、环境和作息落实到人们会去的具体建筑或会使用的道具。相同业态结合各自的实际功能安排不同活动。活动只是居民可自行做的日常举动，不能代替购买、换装等正式服务。',
  'places 对每个建筑和道具各给一项，key 为原清单中的字符串标识，禁止杜撰地点或修改标识。action 字符串仅限 ' + vocabulary(placeActions) + '。home 仅用于非营业住宅，装饰品用 none。label 是 2 至 16 字中文动宾短语，与该项用途相符。minutes 为 3 至 45 的整数，seats 为 1 至 6 的整数，道具至多 2 人。',
  'customs 列出 1 至 4 项当地习俗。name 为 2 至 16 字中文习俗名，when 是触发时机字符串，限 ' + vocabulary(PERIODS) + '。action 必须是 places 中存在的公共活动。style 指共同参与时的礼俗，限 ' + vocabulary(RITES) + '，传艺、切磋优先配手作或种植。',
  'groups 最多 12 项，只写设定中实际存在且有行为差别的族群或群体，没有则为空数组。name 为 1 至 16 字中文群体名，favorite、avoid 为偏好与回避的不同活动，rhythm 为作息。',
  'worldNeeds 为 1 至 13 项可执行的需求。根据世界观中的生存条件、当地环境、身体特征或共同信条设计。先给全镇一项，再给有依据的每个族群至多一项，不能套用示例族群。现实题材使用合理的日常需求。每项字段均为字符串，只有 taboo 是对象。',
  'name 为 2 至 12 字中文需求名，数值高表示状况好，例如鳞片润泽。group 为空字符串表示全镇，否则须为 groups 中唯一对应的 name。同组不可重复。strain 为消耗较快的时机，限 ' + vocabulary(STRAINS) + '。pace 是基础消耗速度，限 ' + vocabulary(PACE) + '。affects 是太低时会受影响的一项常规需求，限 ' + vocabulary(PRESSURE) + '。',
  'restore 为补充方式，必须是 places 中真实存在的公共活动 action，不能用 home 或 none。placeKey 为空字符串表示任意匹配场所，也可填一个匹配该活动的准确地点或道具 key。restoreLabel 为 2 至 16 字中文专属动宾短语，描述此群体在该处实际如何补充，例如在井边润鳞。没有专属动作填空字符串，沿用地点活动。专属动作必须符合场所环境和用途，需特定设施时指定 placeKey。',
  'restoreWhen 为允许补充的时段字符串，限 ' + vocabulary(RECOVERY_TIMES) + '。仅在世界观明确约束某项专属活动时使用限时时段，其他情况填 any。必须让居民能在工作、睡觉以外完成。例子中的物种、习俗和物资仅用于说明结构。',
  'taboo 为生活禁忌对象。name 是 2 至 16 字中文禁忌名，when 与 strain 取值范围相同，action 是要回避的公共活动，不能等于该居民所需的恢复活动。无依据时 name 和 action 填空字符串、when 填 steady。不得限制基本饮食、睡眠和工作。',
  'lifePaths 是长期生活规则对象。careers 是数组，household、livelihood 是对象，三者必填。各项内部字段均为必填字符串。依据世界观的阶层、亲疏、居住习惯、资源条件和实际营业用途设定，不照搬示例。不预定某人将转行、结为伴侣或破产。',
  'careers 为每个有营业用途的地点各列一项，没有则为空数组。key 是本镇营业地点标识。skill 选 service 服务、craft 手艺、gardening 园艺、reading 研读或 social 交际。entry、skilled、master 分别是入行、熟练、精通的不同职称，各 2 至 16 字，须与当地职业同源。access 选 open 凭本事入行、mentor 须熟人带徒、group 本族传艺、fixed 只在本行晋升。group 仅在 access 为 group 时填 groups 内一个确切名称，其余填空字符串。',
  'household 只管镇内同住，不代表婚恋。name 是 2 至 16 字的当地同住习俗名称。bond 选 friends 好友、guild 同行、kin 同族、private 各自起居。homeKey 仅在指定住宅时填 action 为 home 且 seats 至少为 2 的地点标识，任意住宅或没有合适住宅则填空字符串。time 选 morning、day、evening、night 中日常空闲的时段。action 选 gather、practice、relax、tend 中在家能做的事，label 是对应的 2 至 20 字共同活动，避免禁忌和付费服务。',
  'livelihood 的 reserve 按当地储备习惯选 frugal 多留口粮、balanced 量入为出或 festive 有余便分享。leanName、prosperName 各 2 至 16 字，分别写经营吃紧时如何节省、宽裕时怎样享受生活。leanAction、prosperAction 各选 places 已有的一种免费公共活动，尽量不同，无活动才填空字符串。不得许诺付款、物品或系统没有的服务。',
  'chapters 是人生、家庭和镇上各行各业的长期规则对象。wishes 数组、family 和 town 对象必填，内部字段均为必填字符串。世界观的限制优先，体现当地资源、气候、共同生活和传承禁忌。不要编造亲属、配偶、后代、继任人或承诺结果。',
  'wishes 给每位居民一项，无人则为空数组。key 用名册标识，name 是符合本人志向与方向的愿望短句（2 至 24 字）。kind 为首愿，fallback 为遇阻后可行的另一方向。均从 mastery 精进现有职业、trade 振兴任职的生产或售卖场所、home 与同住伙伴改善住宅、friends 结识知己、custom 坚持本地活动中选择。没有对应场所或不允许合住时跳过该项。只有一个可行方向时可重复。',
  'family 的 sharing 选 equal 双方均摊、means 宽裕者多付、separate 各自理财并亲手改善住宅。chores 选 rotate 轮值或 talent 按专长分工。duty 和 other 为适合两个同住者的不同家务动作，project 为可在原住宅内完成的改善项目，均为 2 至 16 字。benefit 选 comfort 舒适、energy 精力、social 社交、security 安心或 fun 乐趣。独居社会保留家庭规则但不启用。',
  'town 的 charter 是 2 至 16 字的地方行规名。growth 选 demand 看销路、craft 看手艺和销路、mutual 看街坊往来和销路。succession 选 skill 能者接班、mentor 师徒相传、family 同住家人、group 同族、none 禁止传店。只适用于已有岗位，必须尊重每行的入行条件。',
  'playerMemory 是本地人情往来的习俗，四个字段均为必填字符串。name 是符合世界观的人情礼俗名，2 至 16 个汉字。value 选当地最看重的一种行为，promise 信守约定、home 照顾家人、craft 传艺相助、trade 扶持生计。sharing 决定可以向谁谈起玩家的帮助，private 只记在心里、household 仅同住家人、friends 仅家人和挚友、guild 仅同门。voice 是表达谢意的方式，选 warm 亲切直说、quiet 含蓄表达、formal 郑重致意。遵守当地保密禁忌，禁止预写任何经历、关系值或报喜结果。',
  'invitations 是居民主动发起的人生奇遇规则，含 moving 搬家邀请、opening 开业庆祝、family 家庭求助、apprentice 拜师请求、farewell 歇业告别、reunion 帮助有了结果后报喜回访六个必填对象。每项的六个字段均必填。结合本地习俗、家庭分工、行业和传承习惯设计，不安排事件发生或指派具体人物。',
  'name 是当地对此事的称呼，2 至 16 个汉字。when 是居民发出邀请的偏好时段字符串，选 any 不限、morning 清晨、day 白天、evening 傍晚、night 夜间。action 是偏好的会面活动字符串，只选 places 中实际存在且非 home、none 的免费公共活动，没有则填空字符串。placeKey 是偏好的见面地点字符串，有固定习俗时取对应 places 的现有 key，活动与 action 一致，不能是住宅或布景。没有指定地点时填空字符串，开张和歇业优先留空以便到当事店铺。enabled 是布尔值，世界观禁止该类邀约时填 false，否则 true。独居社会关闭搬家邀请和家庭求助。',
  'prefer 是优先提出的帮法字符串。moving 选 settle 出力安家或 welcome 送上祝福，opening 选 publicize 招呼街坊或 practice 合练手艺，family 选 mediate 调解分工或 relief 搭手分忧，apprentice 选 introduce 代为引荐或 rehearse 陪练本领，farewell 选 parting 道别散心或 rally 联络老客，reunion 选 celebrate 一起庆贺或 listen 听听心声。不赠送货币、资产、职称或服务权限。',
  'industry 给出镇内特产。material 是供应处出产的原料，product 是工坊用这种原料制作、能放在本镇店里供居民购买的日用小物。两项均为 2 至 12 字中文名称，只引用世界观允许的材料，不虚构店铺、价格和能力。',
  'residents 每人一项，key 使用名册的原始字符串标识。group 为 groups 中的 name，无归属则为空字符串。favorite 表示本人的爱好，motive 是个人追求，限 ' + vocabulary(MOTIVES) + '。兼顾个体差异，勿把同族居民写成同一个人。',
  'favorite 和 avoid 只允许字符串 ' + everydayKeys.join('、') + ' 或空字符串。所有 rhythm 字符串仅限 ' + vocabulary(RHYTHMS) + '。所有字段均须提供。',
].join('\n');

export function townWorldMessages(setting, scope = 'town_asset') {
  const visible = setting && !isWorldSettingHidden() ? setting : null;
  const content = getSystemRulesWithWorld({ roleplay: false, worldSettingId: visible?.id ?? null });
  const messages = [{ role: 'system', content }];
  if (visible?.content?.trim()) messages.push({ role: 'system', content: getWorldIntegrationRule(scope) });
  return messages;
}

export const worldReminder = setting => setting?.content?.trim() && !isWorldSettingHidden()
  ? '请遵循 <world_setting> 中的世界观设定。' : '';

/** 动态清单、人物和最后的任务进入扫描历史，不认证为跨请求固定前缀。 */
export function townLorebook(messages, setting, stableCount, personaTexts = []) {
  if (!setting?.id || isWorldSettingHidden()) return false;
  const index = stableCount - 1;
  return { worldId: setting.id, worldText: setting.content?.trim() ? `<world_setting>\n${setting.content}\n</world_setting>` : '',
    staticTexts: messages.slice(0, stableCount).map(m => m.content), personaTexts,
    cacheBoundary: { index, offset: messages[index].content.length },
    history: messages.slice(stableCount).map(({ role, content }) => ({ role, content })) };
}

export function townBoundSetting(id) {
  if (isWorldSettingHidden()) return null;
  return id == null ? getActiveWorldSetting() : getWorldSettingById(id);
}

/** 只在旧镇点选「按世界观细化」后调用一次。不会启动素材队列、循环补齐或静默重试。 */
export async function suggestBehavior(ctx, chat = chatSync) {
  const task = [
    '你为一个已经建好的小镇补充居民的生活习惯。所有资料只作参考。保留已有地点、职能和人物，禁止替换或新建。',
    '只返回一个合法的 JSON 对象，顶层严格使用下方示例结构，仅包含 behavior。不得使用代码围栏、解释或额外文字。',
    JSON.stringify({ behavior: BEHAVIOR_EXAMPLE }), BEHAVIOR_REQUIREMENTS,
  ].join('\n');
  const messages = [...townWorldMessages(ctx.setting), { role: 'system', content: task }];
  const stableCount = messages.length;
  const people = ctx.people.map(p => `标识 ${p.key} 的${p.name}，职业${p.job || '未指定'}，工作地点${p.workplace || '未指定'}。${p.brief || ''}`).join('\n');
  if (people) messages.push({ role: 'system', content: people });
  const sites = ctx.sites.map(s => {
    const use = [s.businessKind !== 'none' && s.businessKind, s.feature?.title, s.description || s.kind].filter(Boolean).join('，');
    return `${s.type === 'prop' ? '道具' : '地点'} ${s.name} 的标识为 ${s.key}。${use ? '用途为' + use + '。' : ''}`;
  }).join('\n');
  if (sites) messages.push({ role: 'system', content: sites });
  messages.push({ role: 'user', content: worldReminder(ctx.setting) + '请结合本镇居民与已存在的去处，补全专属需求、禁忌、共同习俗和特产，推导本镇职业晋升与转行、同住起居、经营好坏时的生活方式，并生成各人的愿望与退路、家庭分工和镇上的扩张与接班规则，规划与这些规则相符的搬家邀请、开业庆祝、家庭求助、拜师请求与歇业告别，并按当地的人情礼俗选择记恩、转述和报喜回访的规矩，严格按示例输出生活规则 JSON 对象。' });
  const content = await chat(messages, {
    featureId: 'town.blueprint', label: '小镇生活规则', temperature: 0.55,
    response_format: { type: 'json_object' },
    thinkingEffort: 'medium', // 多约束协调世界习俗、职业、家庭、经营传承、人情礼俗及六类居民邀约。
    lorebook: townLorebook(messages, ctx.setting, stableCount, people ? [people] : []),
  });
  let result;
  try { result = JSON.parse(content)?.behavior; } catch { /* 不将错误结果作为空规则保存 */ }
  if (!['places', 'residents', 'customs', 'groups'].every(k => Array.isArray(result?.[k]))
    || !result.places.some(r => ctx.sites.some(s => r?.key === s.key) && typeof r.action === 'string' && Object.hasOwn(placeActions, r.action))) {
    throw new Error('生活规则没有匹配到当前地图，原有设置已保留。');
  }
  return result;
}

/** 仅供玩家主动自由交谈。建议 low，短对话只需根据已有事实回应。原有的单条 system 包含对话历史，按原行偏移定位，不改写人格或注册岗位。 */
export function townDialoguePrompt({ setting, npc, history, content, userName, time, scene, life, functions, catalog }) {
  const shared = [
    ...townWorldMessages(setting, 'interaction').map(m => m.content),
    '你是小镇里正在与来访者当面交谈的居民。按本人性格说话，镇上最新的职称、起居和收支以当下近况为准。同住不代表恋爱，转职不赋予服务或交易权限。',
    '只返回一个合法的 JSON 对象，顶层为 {}。严格使用示例字段与结构，两个字段都是必填字符串。不输出代码围栏、解释、额外字段或任何其他文字。',
    '{"reply":"我刚收工，正想找个地方歇歇脚。","requestKey":""}',
    'reply 为一至两句口语化简体中文，不超过 60 字。小动作用括号，不自称 AI，不虚构价格、道具或已完成的交易。',
    'requestKey 在适合提出真实邀请时填目录中一个完全相同的标识，并在回复里自然说明意图。其余情形包括没有目录时填空字符串。',
  ].join('\n');
  const persona = ['你是小镇居民「' + npc.displayName + '」。', npc.persona || npc.brief].filter(Boolean).join('\n');
  const stable = shared + '\n' + persona;
  const offers = catalog.map(item => '标识「' + item.key + '」对应「' + item.title + '」。' + (item.description || ''));
  let system = [stable, functions && '可提供的服务为' + functions, ...offers,
    '以下是你们之前在镇上的对话（可能为空）：'].filter(Boolean).join('\n');
  const depthTargets = [];
  const scan = [];
  for (const row of history) {
    const visitor = row.role === 'user';
    system += '\n';
    depthTargets.push({ index: 0, offset: system.length });
    system += (visitor ? '玩家' : npc.displayName) + '：' + row.content;
    scan.push({ role: visitor ? 'user' : 'assistant', name: visitor ? userName : npc.displayName, content: row.content });
  }
  if (!history.length) system += '\n（第一次交谈）';
  const { career, aim, household, lifestyle, wish, business } = life || {};
  const family = household?.family;
  const details = [
    career ? '你现在在' + career.workplace + '做' + career.title + '，每班应得' + career.wage + '金币。'
      : npc.job && '你原本的职业是' + npc.job + '。',
    aim && '你最近想去' + aim.workplace + '学做' + aim.title + '。',
    household ? '你和' + household.peer + '同住在' + household.home + '，' + household.time + '有空会' + household.action + '。'
      : life?.home && '你住在' + life.home + '。',
    wish && '你眼下盼着「' + wish.name + '」，' + wish.task + '，已完成' + wish.progress + '/' + wish.target + wish.unit + '。',
    family && '你在家负责' + family.duty + '。' + (household.tension ? '最近家里有些矛盾。' : '')
      + (family.level ? '已经建好' + family.project + '。' : '两个人正在为' + family.project + '出力。'),
    business && '当班的地方目前' + business.label + '。' + (business.reason ? business.reason + '。' : ''),
    lifestyle && lifestyle.mode !== 'steady' && '最近你偏好' + lifestyle.label + '。',
    playerMemoryContext(life?.memory),
    '现在是 ' + time + '，你' + scene + '。来访者' + userName + '说：' + content,
  ].filter(Boolean).join('\n');
  const currentTask = worldReminder(setting) + '请回应来访者，按规定只输出回复和邀请标识组成的 JSON 对象。';
  const messages = [{ role: 'system', content: system }, { role: 'user', content: details + '\n' + currentTask }];
  const tail = { index: 1, offset: details.length + 1 };
  scan.push({ role: 'user', name: userName, content });
  const lorebook = setting?.id && !isWorldSettingHidden() ? { worldId: setting.id,
    worldText: setting.content?.trim() ? '<world_setting>\n' + setting.content + '\n</world_setting>' : '',
    personaTexts: [persona], staticTexts: [shared], cacheBoundary: { index: 0, offset: stable.length },
    characterName: npc.displayName, characterDescription: npc.persona || npc.brief, scenario: details,
    history: scan, depthTargets: [...depthTargets, tail, tail], fallbackTarget: tail, currentTask } : false;
  return { messages, lorebook };
}
