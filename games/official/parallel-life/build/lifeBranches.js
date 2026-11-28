import directions from '../data/directions.json' with { type: 'json' }

// These A/B/C rules are retained solely for a crossroads that was already on screen in a v1/v2 save.
const after = (delay, eventId) => ({ delay, eventId })

function school(life) {
  const { stats, tags, talentIds } = life
  return [
    {
      label: '拿修好的收音机敲少年实验班的门', effect: { int: 3, spr: -1 },
      addTags: ['少年实验班'], next: after(4, 'evt_science_offer')
    },
    {
      label: '背着书包去夜市争压轴那首歌', effect: { chr: 4, spr: 2, mny: -2 },
      addTags: ['街头艺人'], next: after(3, 'evt_street_invite'),
      risk: '演砸会赔掉摊主的音响押金',
      gamble: { chance: 0.25, text: '安可时音箱冒烟，你连唱四场才补回押金。', effect: { mny: -3, spr: -2 } }
    },
    (stats.int >= 10 || tags.includes('摸到灵气') || talentIds.includes('magic-wand')) && {
      label: '借走实验室的雨量尺，到天台画阵', effect: { int: 3, str: 2, spr: -2 },
      route: 'immortal', addTags: ['摸到灵气'], next: after(2, 'evt_rooftop')
    }
  ]
}

function youth(life) {
  const { stats, tags, talentIds } = life
  const withPartner = tags.includes('热恋中')
  return [
    {
      label: withPartner ? '和恋人合租小铺，给彼此发第一份工资' : '承下街角老铺，把第一年客人写进账本',
      effect: { mny: 3, spr: 2 }, route: 'business', addTags: ['自营摊主'],
      removeTags: ['待业中', '996社畜'], next: after(3, 'evt_shop_order')
    },
    {
      label: '押上存款，接下三个月无人敢碰的委托', effect: { mny: 6, int: 2, spr: -3 },
      addTags: ['合伙创业'], removeTags: ['待业中'], next: after(3, 'evt_venture'),
      risk: '约三成机会垫款落空，还会透支身体',
      gamble: { chance: 0.32, text: '合伙人带走预付款，催款函倒是一封没少。', effect: { mny: -12, str: -2, lif: -3 } }
    },
    (stats.mny >= 13 || stats.int >= 15 || talentIds.includes('crypto-yolo') || tags.includes('豪门')) && {
      label: '买下全城寄存柜的空置时段做对冲', effect: { mny: 10, int: 2, spr: -3 },
      route: 'heir', addTags: ['柜仓经纪人'], next: after(2, 'evt_lever_call'),
      risk: '两年后需要追加保证金'
    }
  ]
}

function prime(life) {
  const { stats, tags, talentIds } = life
  const debts = stats.mny < 0 || tags.includes('负债累累')
  const illness = stats.str <= 4 || stats.lif - life.age <= 8 || tags.includes('顽疾缠身')
  const steady = illness ? {
    label: '交出工作钥匙，亲自安排下一次复诊', effect: { mny: -3, str: 4, lif: 6, spr: 2 },
    addTags: ['按时复诊'], removeTags: ['996社畜'], next: after(4, 'evt_garden')
  } : debts ? {
    label: '和债主摊开账本，靠旧招牌重新开张', effect: { mny: 5, spr: 3, chr: 1 },
    addTags: ['自营摊主'], removeTags: ['待业中'], next: after(2, 'evt_comeback')
  } : {
    label: '把招牌和账本交给徒弟，留一股分红', effect: { mny: 4, spr: 3, lif: 2 },
    addTags: ['幕后掌柜'], removeTags: ['996社畜'], next: after(5, 'evt_shop_order')
  }
  const bold = illness ? {
    label: '顶着病假条，带乐队完成最后一站', effect: { chr: 7, spr: 3, lif: -3 },
    route: 'stage', addTags: ['带伤返场'], next: after(2, 'evt_street_invite'),
    risk: '有猝然退场的危险',
    gamble: { chance: 0.18, text: '谢幕后幕布落得很慢，你再没能走上返场的台阶。', fatal: true }
  } : {
    label: debts ? '租下黄金档，把欠条当成复业广告' : '撤掉保底条款，押注这一季的首演',
    effect: { mny: 8, chr: 3, spr: -3 }, addTags: ['押注首演'], next: after(3, 'evt_venture'),
    risk: '约四成机会票房落空，倒赔十二点家境',
    gamble: { chance: 0.4, text: '首演遇上全城停电，赔付名单比观众席还长。', effect: { mny: -12, spr: -4 } }
  }
  const hidden = (tags.includes('全网黑红') || stats.chr >= 16 || talentIds.includes('masked-star')) && {
    label: '戴上纸袋，把自己的危机直播成首映礼', effect: { chr: 5, mny: 6, spr: 3 },
    route: 'masked', addTags: ['蒙面顶流'], removeTags: ['全网黑红'], next: after(2, 'evt_street_invite')
  }
  return [steady, bold, hidden]
}

function twilight(life) {
  const { stats, tags, talentIds } = life
  return [
    {
      label: '退掉晨会，把后院改成四季菜园', effect: { mny: -2, str: 4, spr: 3, lif: 10 },
      route: 'hermit', addTags: ['园中养老'], removeTags: ['996社畜'], next: after(4, 'evt_garden')
    },
    {
      label: '开一场跨城义演，把退休金压在头场', effect: { chr: 5, spr: 5, mny: -3 },
      route: 'stage', addTags: ['银发巡演'], next: after(2, 'evt_street_invite'),
      risk: '旅途劳顿，可能损失五年寿元',
      gamble: { chance: 0.3, text: '唱过四座城市，返程票随身放着，身边却多了一张病床。', effect: { lif: -5, str: -2 } }
    },
    (talentIds.includes('mystery-box') || life.route === 'immortal' || tags.includes('次元共鸣') || stats.spr >= 17) && {
      label: '押下百岁之约，把封存的谜题带回天台', effect: { lif: 15, spr: 3, int: 2 },
      route: 'immortal', addTags: ['百岁之约'], next: after(3, 'evt_box_clue')
    }
  ]
}

function ascension(life) {
  const { stats, tags, talentIds } = life
  return [
    {
      label: '开门收徒，把百年脉息抄给下一代', effect: { int: 4, str: 3, lif: 12 },
      route: 'immortal', addTags: ['凝气筑基'], next: after(5, 'evt_initiate')
    },
    {
      label: '迎着九重雷声，在天台上再踏一步', effect: { str: 7, int: 4, lif: 20, spr: -4 },
      route: 'immortal', addTags: ['九劫已渡'], next: after(2, 'evt_initiate'),
      risk: '渡劫可能当场退场',
      gamble: { chance: 0.23, text: '最后一道雷停在檐前，你的拂尘落在了第一百零一级台阶。', fatal: true, removeTags: ['九劫已渡'] }
    },
    (life.route === 'echo' || talentIds.includes('echo') || tags.includes('次元共鸣') || stats.int >= 18) && {
      label: '走进自己百年前留下的第一格底片', effect: { int: 6, spr: 5, lif: 22 },
      route: 'echo', addTags: ['击穿银幕'], next: after(1, 'evt_digitize_gate')
    }
  ]
}

const stages = { school, youth, prime, twilight, ascension }
const ids = ['A', 'B', 'C']
const biases = ['steady', 'chaotic', 'hidden']
const legacyScenes = {
  school: ['repaired radio, school science lab', 'guitar case, night market stage', 'rain gauge, rooftop formation'],
  youth: ['shop counter, ledger, brass keys', 'signed contract, packed suitcase', 'city lockers, trading ledger'],
  prime: ['old ledger, local shop', 'rehearsal stage, theater lights', 'paper mask, live broadcast camera'],
  twilight: ['vegetable garden, wooden gate', 'charity concert, tour bus', 'sealed box, rooftop under stars'],
  ascension: ['cultivation scroll, mountain school', 'thundercloud, rooftop talisman', 'silver screen portal, double exposure']
}

export function legacyChoices(life, stage) {
  const choices = stages[stage]?.(life) || []
  return choices.filter(Boolean).map((rule, i) => ({
    id: ids[i], routeBias: biases[i], hidden: i === 2, direction: rule.label, sceneTags: legacyScenes[stage][i], ...rule
  }))
}

const trackStats = {
  field: 'str', craft: 'int', kitchen: 'str', stage: 'chr', care: 'spr', market: 'mny', archive: 'int', veil: 'int',
  bonds: 'spr', journey: 'str'
}
const startingTracks = {
  hermit: 'field', kitchen: 'kitchen', food: 'kitchen', stage: 'stage', masked: 'stage',
  business: 'market', heir: 'market', immortal: 'veil', echo: 'archive'
}

// The yearly event queue holds IDs, keeping a decision's delayed scene alive through reloads.
export const directionEchoes = Object.values(directions).flat().map(action => ({
  id: 'echo-' + action.id, text: action.followup.text, effect: action.followup.effect, mood: 'twist'
}))

function sample(seed, key) {
  let h = seed >>> 0
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619)
  h = Math.imul(h ^ (h >>> 16), 0x21f0aaad)
  h = Math.imul(h ^ (h >>> 15), 0x735a2d97)
  return (((h ^ (h >>> 15)) >>> 0) + 1) / 4294967297
}
function eligible(action, life, path) {
  const gate = action.requires
  if (!gate) return true
  if (gate.from) return path.some(track => gate.from.includes(track))
  if (gate.tags) return gate.tags.some(tag => life.tags.includes(tag))
  if (gate.talents) return gate.talents.some(id => life.talentIds.includes(id))
  return gate.max !== undefined ? life.stats[gate.stat] <= gate.max : life.stats[gate.stat] >= gate.min
}
function rule(action) {
  const { followup, requires, ...choice } = action
  return {
    ...choice,
    hidden: !!requires,
    routeBias: requires ? 'hidden' : choice.gamble ? 'chaotic' : 'steady',
    next: after(followup.delay, 'echo-' + action.id)
  }
}
export function branchChoices(life, stage = life.pending) {
  if (life.legacyChoiceStage === stage) return legacyChoices(life, stage)
  const deck = Object.hasOwn(directions, stage) ? directions[stage] : []
  if (!deck.length) return []
  const previous = Object.values(life.choices || {})
  const path = [startingTracks[life.route], ...previous.map(choice => choice.track)].filter(Boolean)
  const lastTrack = previous.at(-1)?.track
  const key = [stage, ...previous.map(choice => choice.id)].join('/')
  const candidates = deck.filter(action => eligible(action, life, path)).map(action => {
    const ability = Math.max(0, Math.min(life.stats[trackStats[action.track]], 25))
    const weight = 1 + ability / 16 + (path.includes(action.track) ? 0.7 : 0) + (action.requires ? 1.5 : 0)
    return { action, order: -Math.log(sample(life.seed, key + '/' + action.id)) / weight }
  }).sort((a, b) => a.order - b.order)
  // Reserve a recognizable continuation, then leave room for genuinely different directions.
  const continuing = candidates.find(({action}) => action.track === lastTrack)?.action
  const personal = ({track}) => track === 'bonds' || track === 'journey'
  const privateLife = candidates.find(({action}) => personal(action)).action
  const chosen = continuing ? [continuing] : []
  if (!chosen.some(personal)) chosen.push(privateLife)
  const count = sample(life.seed, key + '/length') < 0.66 ? 3 : 2
  for (const { action } of candidates) {
    if (chosen.length === count) break
    if (chosen.length === count - 1 && chosen.every(personal) && personal(action)) continue
    if (!chosen.some(other => other.track === action.track)) chosen.push(action)
  }
  // A returning trade occupies no fixed button; a stored ID always means the same action.
  return chosen.sort((a, b) => sample(life.seed, key + '/slot/' + a.id) - sample(life.seed, key + '/slot/' + b.id)).map(rule)
}

export function stageQuestion(life, stage = life?.pending) {
  if (!life) return ''
  const previous = Object.values(life.choices || {}).at(-1)?.direction
  switch (stage) {
    case 'childhood': return '暑假还剩几周，你想把这段时间留给哪件事？'
    case 'school': return '放学铃响了。教室外这些门里，你想先推开哪一扇？'
    case 'youth': return '日历刚翻到新一页，你准备把接下来的几年投在哪里？'
    case 'debut': return previous ? '做过「' + previous + '」之后，下一份邀约你想亲自接下哪一个？' : '几份邀约摆上桌，你想签下哪一份？'
    case 'prime': return life.stats.mny < 0 ? '手里的账还没还清。你要从哪件事重新起步？' :
      life.stats.str <= 4 ? '身体提醒你重新安排往后的日子。哪一件事值得先做？' : '你已经有了敢改主意的本钱。接下来，你想把它用在哪里？'
    case 'midlife': return '有人来找你拿主意。你愿意把这些年的经验交给哪件事？'
    case 'twilight': return '今天的日程可以自己写。你想在下一页留下什么？'
    case 'retirement': return '手里的钥匙和本领都有去处。你想亲自再带哪一程？'
    case 'ascension': return '第一百根生日蜡烛熄灭了。凡人之外的这段路，你想怎样走？'
    default: return ''
  }
}
