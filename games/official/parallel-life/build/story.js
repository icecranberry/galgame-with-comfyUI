import { RARITIES, STAGES, STATS, routeLabel } from './engine.js'

const forgeExample = {
  exclusiveTalents: [
    {
      id: 'custom_1',
      name: '夜班点心师',
      rarity: 'epic',
      description: '别人半夜找灵感，你在锅里捞出了会哼歌的小汤圆。',
      statDelta: { chr: 1, int: 1, str: 0, mny: 0 },
      triggerAge: 19,
      triggerEventText: '末班车司机尝了你捏的点心，请你把小摊开到终点站。候车亭头一次有人愿意多等一班车。',
      branchHint: '夜班点心铺'
    },
    {
      id: 'custom_2',
      name: '别针收藏家',
      rarity: 'epic',
      description: '别人捡到零用钱，你每次弯腰都能捡起一颗星星。',
      statDelta: { chr: 0, int: 2, str: 0, mny: 1 },
      triggerAge: 26,
      triggerEventText: '一枚旧别针替你修好了首映礼的银幕，散场时放映员送来一张永远有效的电影票。',
      branchHint: '银幕修补匠'
    },
    {
      id: 'custom_3',
      name: '茶烟掌灯人',
      rarity: 'legendary',
      description: '你泡的晚茶一冒热气，整条巷子的灯就次第亮了。',
      statDelta: { chr: 2, int: 1, str: 1, mny: 0 },
      triggerAge: 35,
      triggerEventText: '全镇停电的黄昏，你端着一杯茶走过老街，屋檐下的纸灯笼一盏一盏照亮回家的路。',
      branchHint: '老街掌灯人'
    }
  ]
}
const watchExample = {
  watchPartyReaction:
    '等一下，那个捧着锅站在台上领奖的人真的是我？你先别笑，我记得上星期只是给邻居借过一次锅盖，怎么到那边就能开山立派了！',
  emotion: '惊讶',
  milestoneCaption: '三十二岁，在晚餐桌边收到第一束鲜花',
  crossroadChoices: [],
  finalVerdictTitle: '',
  finalChronicleSummary: '',
  imagePromptTags: '1girl, solo, adult woman, holding trophy, apron, brass pot, stage lighting, candid photo'
}
const forgeRules =
  '你是《平行人生重开录》的专属命运签铸造师。依据角色完整人格、口癖和近期生活，写三件熟人一看就能认出来的反差小事。只返回一个合法的顶层 JSON 对象，严格使用示例的全部字段与结构，禁止代码围栏、解释及额外字段。exclusiveTalents 必须正好三项，按顺序两紫一金。id 依次为 custom_1、custom_2、custom_3。name 是不重复的4至8字签名，description 是15至30字幽默签语。rarity 前两项 epic，第三项 legendary。statDelta 的 chr、int、str、mny 全为非负整数，紫签总和2至3，金签3至5。triggerAge 为1至85的整数。triggerEventText 为30至50字、在该年龄发生的具体事件。branchHint 为2至12字的发展方向。每个字段均必填。完整示例如下。\n' +
  JSON.stringify(forgeExample, null, 2)
const watchRules =
  '你是坐在玩家身边的角色本体，和玩家一起围观屏幕里平行世界的自己。沿用本人的称呼、口癖与世界观。年份、分岔、属性和结局均已由规则演算，围绕已发生的具体小事发表评论。可以偶尔联想到自己的近期生活。只返回一个合法 JSON 对象，严格遵循示例的字段和结构，禁止代码围栏、解释和额外字段。所有字段必填。watchPartyReaction 是45至95字的简体中文现场台词。emotion 必须取自提供的表情名单。milestoneCaption 是12至24字的年份手写批注。crossroadChoices 仅在青春节点提供两个对象，如 [{"id":"A","label":"给小镇修一间放映室","routeBias":"steady"},{"id":"B","label":"背上摄影机去巡游全城","routeBias":"chaotic"}]，各含固定 id、8至16字选项及对应倾向，其余节点为空数组。finalVerdictTitle 与 finalChronicleSummary 仅在终局填写，分别是6至12字的封号及70至110字的编年史总评，平时填空字符串。imagePromptTags 仅在巅峰和终局填写，写单人英文 Danbooru 标签，含 1girl, solo，保留角色固有外观，表现屏幕中人物当下的年龄、职业、道具、光影。开局与青春填空字符串。完整示例为巅峰节点。\n' +
  JSON.stringify(watchExample, null, 2)
const clip = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const sized = (v, min, max) => typeof v === 'string' && [...v.trim()].length >= min && [...v.trim()].length <= max
function object(text) {
  if (typeof text !== 'string') return null
  const source = text.trim().replace(/^\s*```(?:json)?\s*|\s*```\s*$/gi, '')
  for (const candidate of [source, source.slice(source.indexOf('{'), source.lastIndexOf('}') + 1)]) {
    try {
      const parsed = JSON.parse(candidate)
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) return parsed
    } catch {
      /* Try the delimited object. */
    }
  }
  return null
}
export function statText(values) {
  return Object.entries(STATS)
    .map(([k, v]) => v + ' ' + values[k])
    .join(' · ')
}
function exclusive(t, index) {
  const rarity = index === 2 ? 'legendary' : 'epic'
  if (
    t?.rarity !== rarity ||
    t.id !== 'custom_' + (index + 1) ||
    !sized(t.name, 4, 8) ||
    !sized(t.description, 15, 30) ||
    !sized(t.triggerEventText, 30, 50) ||
    !sized(t.branchHint, 2, 12) ||
    !Number.isInteger(t.triggerAge) ||
    t.triggerAge < 1 ||
    t.triggerAge > 85 ||
    !t.statDelta ||
    !Object.keys(STATS).every(
      (k) => Number.isInteger(t.statDelta[k]) && t.statDelta[k] >= 0 && t.statDelta[k] <= 5
    )
  )
    return null
  const delta = Object.fromEntries(Object.keys(STATS).map((k) => [k, t.statDelta[k]]))
  const total = Object.values(delta).reduce((a, b) => a + b, 0)
  if (total < (index === 2 ? 3 : 2) || total > (index === 2 ? 5 : 3)) return null
  return {
    id: t.id,
    name: t.name.trim(),
    description: t.description.trim(),
    rarity,
    exclusive: true,
    statDelta: delta,
    effect:
      Object.entries(delta)
        .filter(([, n]) => n)
        .map(([k, n]) => STATS[k] + ' +' + n)
        .join('，') +
      ' · ' +
      t.triggerAge +
      '岁触发「' +
      t.branchHint +
      '」',
    rule: { age: t.triggerAge, event: t.triggerEventText.trim(), branchHint: t.branchHint.trim() }
  }
}
function fallbackTalents(name) {
  return forgeExample.exclusiveTalents.map((t, i) => {
    const nickname = [...name].slice(0, 2).join('')
    return { ...exclusive(t, i), name: nickname + ['的夜宵摊', '的放映室', '的掌灯夜'][i] }
  })
}
// low uses the host default. Both tasks express a single persona in a fixed schema.
export async function forge(ctx, name, profile, signal) {
  const raw = await ctx.llm.complete(
    {
      rules: forgeRules,
      personas: [profile.persona],
      characterName: name,
      scope: 'forge',
      data: profile.recent,
      task:
        '为「' +
        name +
        '」铸造两枚紫签和一枚金签。把人物特点与近期真实小事写进签语和触发事件，返回约定的 JSON 对象。'
    },
    { signal, responseFormat: 'json' }
  )
  const rows = object(raw)?.exclusiveTalents
  const ts = Array.isArray(rows) && rows.length === 3 ? rows.map(exclusive) : []
  if (ts.length !== 3 || ts.some((t) => !t) || new Set(ts.map((t) => t.name)).size !== 3)
    throw new Error('专属签格式无效')
  return ts
}
export { fallbackTalents }
export const defaultChoices = [
  { id: 'A', label: '留下来把手艺慢慢磨好', routeBias: 'steady' },
  { id: 'B', label: '收拾行李去闯一条野路', routeBias: 'chaotic' }
]
const opening = '等等，你给我挑的这三根都是什么奇葩签啊！平行世界的我真的能靠这个活过二十岁吗？'
const youth = '噗……等等，那个世界的我居然真干出这种事了？好丢人，但又有点想继续往下看……'
const ending = '哇，没想到兜兜转转竟然走到了这一步！快把这张照片存下来，我要好好纪念一下另一个自己！'
const propsByRoute = {
  kitchen: 'chef apron, frying pan',
  food: 'noodle stand, lantern',
  masked: 'stage mask, microphone',
  stage: 'concert stage, microphone',
  echo: 'movie screen, film ticket',
  heir: 'vintage suit, key ring',
  business: 'business suit, market stall',
  hermit: 'linen clothes, country garden',
  immortal: 'rooftop, flowing robes, moonlight'
}
function defaults(s, stage) {
  const { life, profile } = s,
    name = s.characterName,
    route = routeLabel(life.route)
  const final = stage === 'final',
    cg = final || stage === 'prime'
  const appearance = profile.appearance.match(/[a-zA-Z][a-zA-Z0-9 _,'()\\.-]{2,}/g)?.join(', ') || ''
  const emotion = stage === 'opening' ? '无语' : stage === 'youth' ? '害羞' : final ? '比心' : '惊讶'
  return {
    watchPartyReaction: stage === 'opening' ? opening : stage === 'youth' ? youth : ending,
    emotion: profile.expressions.some((e) => e.key === emotion) ? emotion : profile.expressions[0]?.key || '正常',
    milestoneCaption: life.age + '岁 · ' + (cg ? route : STAGES[stage]),
    crossroadChoices: stage === 'youth' ? defaultChoices : [],
    finalVerdictTitle: final ? route.split(' · ')[0] + '纪事' : '',
    finalChronicleSummary: final
      ? name +
        '和你坐在屏幕前，从「' +
        s.talents[0].name +
        '」的一声落签，看到另一个自己走进「' +
        route +
        '」。青春时你选了「' +
        life.choice.label +
        '」，胶片在第' +
        life.age +
        '岁收卷。片尾亮了，茶还温着，那张歪歪的票根谁也没舍得扔。'
      : '',
    imagePromptTags: cg
      ? [
          '1girl',
          'solo',
          appearance,
          life.age >= 65 ? 'elderly woman, aged face' : 'adult woman',
          propsByRoute[life.route],
          'warm backlighting, analog film'
        ]
          .filter(Boolean)
          .join(', ')
      : ''
  }
}
export async function react(ctx, s, stage, signal) {
  const fallback = defaults(s, stage)
  const { life, profile } = s
  const frozen = [
    profile.appearance && '本局外观参考：' + profile.appearance,
    '可用表情：' + profile.expressions.map((e) => e.key).join('、'),
    profile.recent && '近况：\n' + profile.recent,
    '开局定签：' +
      s.talents.map((t) => t.name + '（' + RARITIES[t.rarity] + '，' + t.effect + '）').join('；') +
      '。初始配重：' +
      statText(s.allocation) +
      '。'
  ]
    .filter(Boolean)
    .join('\n\n')
  const from = (s.lastAge ?? -1) + 1
  const chunk = life.logs
    .filter((log) => log.age >= from)
    .map((log) => log.age + '岁，' + log.text)
    .join('\n')
  const turn = [
    chunk,
    '当前四维：' + statText(life.stats) + '。当前路线：' + routeLabel(life.route) + '。',
    life.choice && '青春时选了「' + life.choice.label + '」。',
    life.result &&
      '结局是' + life.result.type + '，引擎评分' + life.result.score + '，评级' + life.result.rank + '。'
  ]
    .filter(Boolean)
    .join('\n')
  const instructions = {
    opening: '对抽出的三枚天赋发表开场吐槽或立下一个约定。',
    youth: '吐槽这段青春，给玩家两个具体决定，一个稳健、一个放飞。',
    prime: '评说刚刚发生的巅峰或大劫，提供一张符合当年境遇的定格照标签。',
    final: '为完整人生发表感言并赐予封号，写编年史总评与纪念照标签。'
  }
  try {
    const raw = await ctx.llm.complete(
      {
        rules: watchRules,
        personas: [profile.persona],
        data: frozen,
        turnData: turn,
        scope: 'watch',
        characterName: s.characterName,
        worldSnapshot: profile.world,
        task:
          '本轮是「' +
          STAGES[stage] +
          '」。' +
          instructions[stage] +
          '作为屏幕旁的本体回应，严格返回约定的 JSON 对象。'
      },
      { signal, responseFormat: 'json' }
    )
    const result = object(raw)
    if (!result || !sized(result.watchPartyReaction, 5, 160)) return fallback
    const row = { ...fallback, watchPartyReaction: clip(result.watchPartyReaction, 95) }
    if (profile.expressions.some((e) => e.key === result.emotion)) row.emotion = result.emotion
    if (sized(result.milestoneCaption, 2, 35)) row.milestoneCaption = clip(result.milestoneCaption, 24)
    if (stage === 'youth' && Array.isArray(result.crossroadChoices) && result.crossroadChoices.length === 2) {
      const choices = ['A', 'B'].map((id, i) =>
        result.crossroadChoices.find(
          (c) => c?.id === id && c.routeBias === defaultChoices[i].routeBias && sized(c.label, 4, 24)
        )
      )
      if (choices.every(Boolean))
        row.crossroadChoices = choices.map(({ id, label, routeBias }) => ({
          id,
          label: clip(label, 16),
          routeBias
        }))
    }
    if (stage === 'final') {
      if (sized(result.finalVerdictTitle, 3, 18)) row.finalVerdictTitle = clip(result.finalVerdictTitle, 12)
      if (sized(result.finalChronicleSummary, 18, 160))
        row.finalChronicleSummary = clip(result.finalChronicleSummary, 110)
    }
    if (
      fallback.imagePromptTags &&
      sized(result.imagePromptTags, 8, 3000) &&
      /^[\x20-\x7e\s]+$/.test(result.imagePromptTags)
    ) {
      row.imagePromptTags = [
        ...new Set([
          '1girl',
          'solo',
          ...result.imagePromptTags
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean)
        ])
      ].join(', ')
    }
    return row
  } catch {
    return fallback
  }
}
