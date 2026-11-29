import { LIFE_STATS, lineLabels, loveLabel, RARITIES, STATS, trackLabel } from './engine.js'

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
  watchPartyReaction: '我就借了一把旧吉他，怎么连安可都排上了？快看看台下，那位修音箱的师傅还举着我的欠条呢。',
  emotion: '惊讶',
  milestoneCaption: '旧吉他响起来的时候'
}
const forgeRules =
  '你是《平行人生重开录》的专属命运签铸造师。依据角色完整人格、口癖和近期生活，写三件熟人一看就能认出来的反差小事。只返回一个合法的顶层 JSON 对象，严格使用示例的全部字段与结构，禁止代码围栏、解释及额外字段。exclusiveTalents 必须正好三项，按顺序两紫一金。id 依次为 custom_1、custom_2、custom_3。name 是不重复的4至8字签名，description 是15至30字幽默签语。rarity 前两项 epic，第三项 legendary。statDelta 的 chr、int、str、mny 全为非负整数，紫签总和2至3，金签3至5。triggerAge 为1至85的整数。triggerEventText 为30至50字、在该年龄发生的具体事件。branchHint 为2至12字的发展方向。每个字段均必填。完整示例如下。\n' +
  JSON.stringify(forgeExample, null, 2)
const watchRules =
  '你是和玩家坐在放映台前的角色本体，正观看另一段人生。按自己的人格、口癖和眼前发生的事件说话。\n' +
  '看见另一个自己，可以直接认同、觉得别扭、替当时的自己担心，也可以不以为然。按你的性格和眼前这件事反应。只说这时会对身旁玩家说出口的话，有时一句认同就够了，不用每次都吐槽、煽情或向玩家追问。\n' +
  '只返回一个合法 JSON 对象，顶层用 {}，严格使用示例的三个字段，全部必填，禁止代码围栏、解释和额外字段。watchPartyReaction 是12至65字的简体中文现场台词，挑出本段一件具体的事，用人物自己的情绪回应。emotion 是可用表情名，没有匹配填正常。milestoneCaption 是4至20字的简体中文场景批注，不重复年龄。已经发生的行动、损益和结局必须保持准确，候选行动不得叙述为已发生。完整示例为：\n' +
  JSON.stringify(watchExample, null, 2)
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
  return Object.entries(LIFE_STATS)
    .filter(([k]) => Number.isFinite(values[k]))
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
// thinkingEffort: low（宿主默认）。单角色短 JSON 铸签，优先低延迟与自然口吻。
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
function deltaText(values = {}) {
  return Object.entries(values).filter(([k, n]) => LIFE_STATS[k] && n)
    .map(([k, n]) => LIFE_STATS[k] + (n > 0 ? '+' : '') + n).join('、')
}

// A reaction belongs to the opening, one major dilemma (keyed by its event) or the final verdict.
export function momentLabel(state, key) {
  if (key === 'opening') return '定签开演'
  if (key === 'final') return '终局画卷'
  const picked = state.life?.choices?.[key]
  return picked ? picked.age + '岁 · ' + picked.label : '人生路口'
}

export function localReaction(state, key) {
  const { life, profile, characterName } = state
  const final = key === 'final'
  const picked = life.choices?.[key]
  const majors = Object.values(life.choices || {}).filter(choice => choice.major)
  let line = '我看见这段了。这一回，换我也得想半天。'
  if (key === 'opening') line = '让我看看，「' + state.talents.map(t => t.name).join('」「') + '」？好，这一局我陪你看。'
  else if (final) line = '灯亮了。' + (majors.length ? '我还记得那次「' + majors.at(-1).label + '」。' : '开头那一幕我还记得。') + '这一辈子，值回票价。'
  else if (picked?.risky) line = picked.success
    ? '「' + picked.label + '」居然成了？换我自己都不一定敢这么赌。'
    : '「' + picked.label + '」……这一跤摔得我都替自己疼。'
  else if (picked) line = '选了「' + picked.label + '」啊，确实像我会干的事。'
  const emotion = final ? '比心' : key === 'opening' ? '无语' : picked?.risky && !picked.success ? '担心' : '惊讶'
  return {
    watchPartyReaction: line,
    emotion: profile.expressions.find(e => e.key === emotion)?.key || profile.expressions[0]?.key || '正常',
    milestoneCaption: final ? life.result.endingName : momentLabel(state, key).slice(0, 20),
    finalVerdictTitle: final ? life.result.title : '',
    finalChronicleSummary: final ? characterName + '陪着看完了这' + life.age + '年。'
      + (majors.length ? '那年「' + majors.at(-1).label + '」的岔路，如今也成了旧镜头。' : '')
      + '放映机停在「' + life.result.endingName + '」。' : ''
  }
}

export function stageCue(s, key) {
  const { life } = s
  const chunk = life.logs.filter(log => log.age >= (s.lastAge ?? 0) && log.kind !== 'quiet')
  const lines = [...chunk.filter(log => log.mood === 'legend' || log.major).slice(-3), ...chunk.slice(-5)]
  const picked = life.choices?.[key]
  return [
    '此刻是「' + momentLabel(s, key) + '」，' + Math.max(0, life.age) + '岁。职业：' + trackLabel(life) + '。感情：' + loveLabel(life) + '。'
      + (lineLabels(life).length ? '隐藏身份：' + lineLabels(life).join('、') + '。' : ''),
    ...[...new Set(lines)].sort((a, b) => a.age - b.age)
      .map(log => log.age + '岁，' + log.text + (deltaText(log.deltas) ? ' 变化：' + deltaText(log.deltas) + '。' : '')),
    picked && '刚才的处境：' + picked.situation + '\n玩家替这一生选了「' + picked.label + '」'
      + (picked.risky ? '（成功率' + Math.round(picked.probability * 100) + '%，结果' + (picked.success ? '成功' : '失败') + '）' : '')
      + '：' + picked.text,
    '此刻的属性：' + statText(life.stats) + '。标签：' + (life.tags.slice(-8).join('、') || '无') + '。',
    life.result && '这一生的终局是「' + life.result.endingName + '」，享年' + life.age + '岁，称号「' + life.result.title + '」，得分'
      + life.result.score + '，评级' + life.result.rank + '。'
  ].filter(Boolean).join('\n')
}

// thinkingEffort: low（宿主默认）。旁白仅需角色对已冻结的人生事实作短 JSON 回应。
export async function react(ctx, s, key, cue, signal) {
  const { profile } = s
  const background = [
    profile.appearance && '本局外观参考：' + profile.appearance,
    '可用表情：' + profile.expressions.map(e => e.key).join('、'),
    profile.recent && '近况：\n' + profile.recent,
    '开局天赋：' + s.talents.map(t => t.name + '（' + RARITIES[t.rarity] + '，' + t.effect + '）').join('；') +
      '。初始属性：' + statText(s.allocation) + '。'
  ].filter(Boolean).join('\n\n')
  const raw = await ctx.llm.complete({
    rules: watchRules, personas: [profile.persona], data: background, turnData: cue,
    scope: 'watch', characterName: s.characterName, worldSnapshot: profile.world,
    task: '根据「' + momentLabel(s, key) + '」这一刻的真实经历，以本体口吻写下旁白、表情和镜头批注。只返回约定的 JSON 对象。'
  }, { signal, responseFormat: 'json' })
  const row = object(raw)
  if (!sized(row?.watchPartyReaction, 12, 65) || !sized(row?.milestoneCaption, 4, 20)) return null
  return {
    watchPartyReaction: row.watchPartyReaction.trim(), milestoneCaption: row.milestoneCaption.trim(),
    ...(profile.expressions.some(e => e.key === row.emotion) && { emotion: row.emotion })
  }
}

