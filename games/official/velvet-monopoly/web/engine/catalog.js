export const GROUPS = ['暗香', '微醺', '霓虹', '丝绒']
export const TILE_COUNT = 28
export const EDGE_STEP = 7
export const ROUND_LIMIT = 18
export const ATTIRE_NAMES = ['防线失守', '仅余贴身', '衣衫半褪', '外衣褪去', '衣着完整']

// 28-tile expanded loop: 4 corners (0, 7, 14, 21), 12 properties at odd offsets (1,3,5 mod 7)
// preserving all 4 districts × 3 properties, interleaved 1:1 with 16 distinct Richman events.
const district = [
  ['午夜迎宾门', 'start'],
  ['私人更衣室', 0, 1200],
  ['黑市道具屋', 'shop'],
  ['香薰沙龙', 0, 1400],
  ['桃色头条', 'news'],
  ['私房摄影棚', 0, 1600],
  ['香氛小金库', 'bonus'],
  ['玻璃候场室', 'jail'],
  ['暗光调酒间', 1, 2000],
  ['保守安检门', 'tax'],
  ['月光水疗池', 1, 2200],
  ['玫瑰补妆亭', 'heal'],
  ['露天温泉', 1, 2400],
  ['点名挑战台', 'dare'],
  ['艳遇大转盘', 'wheel'],
  ['霓虹精品屋', 2, 2800],
  ['绯闻惊喜袋', 'fate'],
  ['假面贵宾厅', 2, 3000],
  ['劫富分红台', 'robin'],
  ['丝绒卡座', 2, 3200],
  ['快门打卡站', 'snapshot'],
  ['任意门电梯', 'warp'],
  ['全镜面舞厅', 3, 3800],
  ['红灯罚单口', 'ticket'],
  ['顶层套房', 3, 4200],
  ['私密拍卖台', 'auction'],
  ['红丝绒宫', 3, 4500],
  ['主仆换位台', 'chaos'],
]

export const PROPERTY_TILES = district
  .map(([, kind], id) => (Number.isInteger(kind) ? id : -1))
  .filter((id) => id >= 0)

export function createTiles(themes) {
  return district.map(([fallback, kind, price = 0], id) => {
    const theme = themes?.[id]
    const name =
      typeof theme === 'string' && theme.trim() ? [...theme.trim()].slice(0, 16).join('') : fallback
    const property = Number.isInteger(kind)
    return {
      id,
      name,
      type: property ? 'property' : kind,
      group: property ? kind : null,
      price,
      owner: null,
      level: 0,
      trap: null,
    }
  })
}

export const CARDS = {
  dice: {
    id: 'dice',
    name: '遥控骰子',
    symbol: '⚄',
    target: 'steps',
    price: 900,
    description: '精准锁定两枚骰子的总点数，指定前进 2 至 12 格。',
  },
  brooch: {
    id: 'brooch',
    name: '摘星胸针',
    symbol: '✧',
    target: 'player',
    price: 1000,
    description: '强行扯下对手 1 层衣着防线并羞耻 +18%；防线已失守时直接索赔 ¥800 当众打赏。',
  },
  incense: {
    id: 'incense',
    name: '迷雾香炉',
    symbol: '♨',
    target: 'tile',
    price: 1000,
    description: '在前方任意格设下催情迷雾路障，经过的首位对手当场停步并封锁手牌 2 轮。',
  },
  invite: {
    id: 'invite',
    name: '套房请柬',
    symbol: '✉',
    target: 'player',
    price: 1300,
    description: '将指定对手直接抓入你名下租金最高的套房，当场核算房租并被迫关门议价。',
  },
  photo: {
    id: 'photo',
    name: '聚光合影',
    symbol: '◈',
    target: 'player',
    price: 1200,
    description: '无视防线门槛直接对目标拍下私密艳照：令其羞耻 +16% 并强制收取 ¥1,600 票房。',
  },
  deed: {
    id: 'deed',
    name: '强买地契',
    symbol: '♜',
    target: 'tile',
    price: 1600,
    description: '直接指认对手名下一块非满级套房，以半价强行买归己有（满级套房按八折强夺）。',
  },
  swap: {
    id: 'swap',
    name: '乾坤换位',
    symbol: '⇄',
    target: 'player',
    price: 1300,
    description: '与全盘任意一名对手瞬间互换位置，把危险的满级高租套房甩给对方踩。',
  },
  collar: {
    id: 'collar',
    name: '支配项圈',
    symbol: '☿',
    target: 'player',
    price: 1500,
    description: '亲自给一名对手扣上 2 轮「从属项圈」（羞耻 +12%），期间踏入你的地盘绝对无法拒绝任何要求。',
  },
  veil: {
    id: 'veil',
    name: '免单披肩',
    symbol: '❦',
    target: 'player',
    price: 1100,
    description: '立刻补回 1 层衣着防线、羞耻 -20% 并解除手牌封锁；也可留作应急免单券抵消整笔租金或罚单。',
  },
  robin: {
    id: 'robin',
    name: '查账分红',
    symbol: '¥',
    target: 'player',
    price: 1400,
    description: '直接向指定对手查账并抽走其 20% 现金（保底 ¥1,200）充入己囊。',
  },
}
export const CARD_IDS = Object.keys(CARDS)

export const TERMS = {
  accessory: {
    label: '褪去 1 层衣物抵租',
    discount: 50,
    shame: 16,
    attire: 1,
    tag: '-50% 租金',
    hint: '真实卸下 1 层衣着防线 · 羞耻 +16%',
  },
  portrait: {
    label: '按指定羞耻姿势拍私密照抵租',
    discount: 70,
    shame: 22,
    attire: 1,
    tag: '-70% 租金',
    hint: '卸防线兼羞耻 +22% · 可一键生成私密 CG',
  },
  performance: {
    label: '贴身亲密侍奉抵租',
    discount: 100,
    shame: 28,
    attire: 0,
    tag: '免除 100%',
    hint: '贴身缠绵抵偿全租 · 羞耻飙升 +28%',
  },
  patron: {
    label: '戴上从属项圈（3 轮顺从）',
    discount: 100,
    shame: 24,
    attire: 0,
    tag: '免租 · 3轮顺从',
    hint: '未来 3 轮路过对方地盘强制羞耻行礼，且不得拒绝要求',
  },
}

const styles = [
  [0.78, 0.72, 0.41, 0.65, 0.45, 0, '今夜谁先卸下防线，还不一定呢。', '这点试探就敢动我的衣角？'],
  [0.52, 0.89, 0.32, 0.41, 0.27, 2, '把灯再调暗些，今晚的戏我包下了。', '哼，看你一会儿拿什么收场。'],
  [0.89, 0.4, 0.82, 0.76, 0.74, 3, '整条街的规矩，等会全听我的。', '敢碰我的防线？记住这笔账。'],
]
export function profileFor(input, seat) {
  const [buy, up, trick, firm, loan, group, hello, ouch] = styles[Math.max(0, seat - 1) % 3]
  const unit = (key, fallback) =>
    Number.isFinite(input?.[key]) ? Math.max(0, Math.min(1, input[key])) : fallback
  const line = (value, fallback) =>
    typeof value === 'string' && value.trim() ? [...value.trim()].slice(0, 60).join('') : fallback
  return {
    buyAggression: unit('buyAggression', buy),
    upgradeBias: unit('upgradeBias', up),
    sabotageBias: unit('sabotageBias', trick),
    stubbornness: unit('stubbornness', firm),
    loanTolerance: unit('loanTolerance', loan),
    favoriteGroup:
      Number.isInteger(input?.favoriteGroup) && input.favoriteGroup >= 0 && input.favoriteGroup < 4
        ? input.favoriteGroup
        : group,
    introTaunt: line(input?.introTaunt, hello),
    stripReactions: [
      line(input?.stripReactions?.[0], ouch),
      line(input?.stripReactions?.[1], '别以为褪了一层我就认输了。'),
    ],
  }
}
