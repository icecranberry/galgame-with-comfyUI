import { isTeamMode, teamBonds } from '../bonds.mjs'
import { fault, isDrawable, isLegacyCard, MAX_BREAKS } from './collection.mjs'

const TW = 0, TB = 1, TP = 2, TO = 3, TX = 4
const rt = tickets => ({ tickets, dust: 0 })
const rd = dust => ({ tickets: 0, dust })
const rp = () => ({ tickets: 0, dust: 0, pack: 'standard' })
const rpp = () => ({ tickets: 0, dust: 0, pack: 'premium' })

export const ACHIEVEMENT_CATEGORIES = [
  { id: 'all', label: '全部' },
  { id: 'ready', label: '待领取' },
  { id: 'pack', label: '拆包与欧非' },
  { id: 'collection', label: '收集与养成' },
  { id: 'arena', label: '竞技场征战' },
  { id: 'tactics', label: '奇招与秘闻' },
  { id: 'done', label: '已达成' },
]

export const ACHIEVEMENT_TRACKS = [
  // ---- 拆包与欧非：长期阶梯 ----
  {
    id: 'open', category: 'pack', name: '撕开卡包',
    goal: n => `累计拆开 ${n} 包卡包`,
    steps: [[10, TW, rt(20)], [30, TB, rt(40)], [80, TP, rd(60)], [200, TX, rpp()]],
    value: s => s.packsOpened,
  },
  {
    id: 'buy', category: 'pack', name: '卡店熟客',
    goal: n => `在陈列架消耗奖券购入 ${n} 包卡包`,
    steps: [[5, TW, rt(20)], [20, TB, rt(40)], [60, TP, rp()], [150, TX, rpp()]],
    value: s => s.packsBought,
  },
  {
    id: 'pullHigh', category: 'pack', name: '高星降临',
    goal: n => `从卡包中直接开出 ${n} 次 SSR 或 UR 卡牌`,
    steps: [[1, TB, rd(30)], [5, TP, rd(60)], [15, TO, rp()], [35, TX, rpp()]],
    value: s => s.ssrOrUrPulls,
  },

  // ---- 拆包与欧非：一次达成 ----
  {
    id: 'firstOpen', category: 'pack', name: '第一声嘶啦',
    goal: () => '首次拆开 1 包卡包',
    steps: [[1, TW, rt(20)]],
    value: s => s.packsOpened,
  },
  {
    id: 'batchOpen', category: 'pack', name: '五连喧响',
    goal: () => '首次单次同时满编拆开 5 包卡包',
    steps: [[1, TW, rt(25)]],
    value: s => s.batchFiveOpens,
  },
  {
    id: 'premiumOpen', category: 'pack', name: '高阶鉴赏',
    goal: () => '首次拆开高阶包',
    steps: [[1, TB, rd(30)]],
    value: s => s.premiumOpened,
  },
  {
    id: 'allSeries', category: 'pack', name: '异世巡礼',
    goal: () => '在全部 4 套主题弹中均拆开过卡包',
    steps: [[4, TP, rp()]],
    value: s => s.seriesOpenedCount,
  },
  {
    id: 'foilPull', category: 'pack', name: '闪光卡包',
    goal: () => '首次直接从卡包中开出闪卡',
    steps: [[1, TB, rd(25)]],
    value: s => s.foilPulls,
  },
  {
    id: 'foilReversal', category: 'pack', name: '黄金大反转',
    goal: () => '拆包揭晓时首次触发闪卡逆转升格',
    steps: [[1, TP, rd(50)]],
    value: s => s.foilReversals,
  },
  {
    id: 'foilHighPull', category: 'pack', name: '天选时刻',
    goal: () => '直接从卡包中开出自带闪卡效果的 SSR 或 UR 卡牌',
    steps: [[1, TX, rpp()]],
    value: s => s.foilHighPulls,
  },
  {
    id: 'dustOverflow', category: 'pack', name: '化作星尘',
    goal: () => '首次抽到已满破卡牌并转化为虹彩闪粉',
    steps: [[1, TW, rt(25)]],
    value: s => s.dustConversions,
  },
  {
    id: 'tripleDust', category: 'pack', name: '已经闪到溢出了',
    goal: () => '抽到已 5 破满星的同款闪卡，触发 3 倍虹彩闪粉转化',
    steps: [[1, TP, rd(55)]],
    value: s => s.tripleDusts,
  },
  {
    id: 'dry', category: 'pack', name: '黑到深处自然非',
    goal: n => `连续 ${n} 包非保底包只开出 N 卡`,
    steps: [[4, TW, rt(35)]],
    value: s => s.dryStreakMax,
  },
  {
    id: 'hot', category: 'pack', name: '今天的卡包没装 N 卡吗',
    goal: n => `连续 ${n} 包开出 R 及以上稀有度卡牌`,
    steps: [[5, TO, rp()]],
    value: s => s.hotStreakMax,
  },
  {
    id: 'doubleHighPull', category: 'pack', name: '双黄蛋！',
    goal: () => '在同一次批量开包中开出至少 2 张 SSR 或 UR 卡牌',
    steps: [[1, TX, rpp()]],
    value: s => s.doubleHighOpens,
  },
  {
    id: 'dupInBatch', category: 'pack', name: '怎么又是你',
    goal: () => '在同一次批量开包中开出至少 2 张完全相同的卡牌',
    steps: [[1, TB, rd(30)]],
    value: s => s.batchDuplicates,
  },

  // ---- 收集与养成：长期阶梯 ----
  {
    id: 'cards', category: 'collection', name: '图鉴收录',
    goal: n => `在卡牌册中累计收录 ${n} 张不同卡牌`,
    steps: [[10, TW, rt(20)], [30, TB, rt(40)], [80, TP, rd(60)], [160, TO, rp()], [260, TX, rpp()]],
    value: s => s.cardsOwned,
  },
  {
    id: 'foils', category: 'collection', name: '闪卡藏品',
    goal: n => `共持有 ${n} 张闪卡（含抽中与手动升格）`,
    steps: [[3, TW, rt(30)], [12, TB, rd(55)], [35, TO, rp()], [75, TX, rpp()]],
    value: s => s.foilsOwned,
  },
  {
    id: 'maxBreak', category: 'collection', name: '界限突破',
    goal: n => `将 ${n} 张卡牌界限突破至 5 破满星`,
    steps: [[1, TW, rd(25)], [5, TB, rd(50)], [20, TO, rp()], [50, TX, rpp()]],
    value: s => s.maxBreakCards,
  },

  // ---- 收集与养成：一次达成 ----
  {
    id: 'rarityN', category: 'collection', name: '平平无奇的日常番',
    goal: n => `累计收录 ${n} 张不同款式的 N 卡`,
    steps: [[15, TW, rt(20)]],
    value: s => s.rarityN,
  },
  {
    id: 'rarityR', category: 'collection', name: '有点含金量，但不多',
    goal: n => `累计收录 ${n} 张不同款式的 R 卡`,
    steps: [[15, TW, rd(25)]],
    value: s => s.rarityR,
  },
  {
    id: 'raritySR', category: 'collection', name: '紫气东来',
    goal: n => `累计收录 ${n} 张不同款式的 SR 卡`,
    steps: [[10, TB, rd(40)]],
    value: s => s.raritySR,
  },
  {
    id: 'raritySSR', category: 'collection', name: '金色传说！',
    goal: n => `累计收录 ${n} 张不同款式的 SSR 卡`,
    steps: [[5, TP, rp()]],
    value: s => s.raritySSR,
  },
  {
    id: 'rarityUR', category: 'collection', name: '命运石之门的选择',
    goal: () => '收录第 1 张 UR 稀有度卡牌',
    steps: [[1, TP, rp()]],
    value: s => s.rarityUR,
  },
  {
    id: 'urCollector', category: 'collection', name: '天理的收藏家',
    goal: n => `累计收录 ${n} 张不同款式的 UR 卡牌`,
    steps: [[5, TX, rpp()]],
    value: s => s.rarityUR,
  },
  {
    id: 'craft', category: 'collection', name: '等价交换的真理',
    goal: () => '首次在图鉴消耗闪粉合成缺失卡牌',
    steps: [[1, TB, rt(30)]],
    value: s => s.cardsCrafted,
  },
  {
    id: 'foilUpgrade', category: 'collection', name: '卡不闪？我自己加特效',
    goal: () => '首次消耗虹彩闪粉将普通卡手动升格为闪卡',
    steps: [[1, TB, rt(30)]],
    value: s => s.foilUpgrades,
  },
  {
    id: 'redraw', category: 'collection', name: '这张不够帅，麻烦重画',
    goal: () => '首次消耗赛场奖券委托重绘卡面',
    steps: [[1, TB, rt(35)]],
    value: s => s.redrawsTriggered,
  },
  {
    id: 'allRarities', category: 'collection', name: '五阶齐聚',
    goal: () => '同时拥有 N、R、SR、SSR、UR 五种稀有度卡牌',
    steps: [[5, TP, rp()]],
    value: s => s.raritiesOwnedCount,
  },
  {
    id: 'allClasses', category: 'collection', name: '全职高手',
    goal: () => '收录涵盖全部 5 种职阶的卡牌（破锋/魔导/重装/游侠/厄咒）',
    steps: [[5, TP, rp()]],
    value: s => s.classesOwnedCount,
  },
  {
    id: 'allLineages', category: 'collection', name: '四系共鸣',
    goal: () => '收录涵盖全部 4 种谱系的卡牌（日常/盛典/武装/乖离）',
    steps: [[4, TB, rt(40)]],
    value: s => s.lineagesOwnedCount,
  },
  {
    id: 'favorites', category: 'collection', name: '你是我心动的唯一真相',
    goal: () => '在背包首次标记 1 张展台最爱卡牌',
    steps: [[1, TW, rt(20)]],
    value: s => s.maxFavorites,
  },
  {
    id: 'fullFavorites', category: 'collection', name: '今天也是博爱的一天',
    goal: n => `在背包标记满 ${n} 张展台最爱卡牌`,
    steps: [[5, TP, rd(40)]],
    value: s => s.maxFavorites,
  },
  {
    id: 'singleOshiFav', category: 'collection', name: '弱水三千，只取一推',
    goal: () => '展台标记满 5 张最爱，且 5 张全部属于同一位角色',
    steps: [[1, TO, rp()]],
    value: s => s.singleOshiFav,
  },
  {
    id: 'sameCharForms', category: 'collection', name: '因为你，即是另一个我',
    goal: n => `使任意同一位角色收录至少 ${n} 种不同形态卡牌`,
    steps: [[8, TP, rp()]],
    value: s => s.sameCharMax,
  },
  {
    id: 'charAllSeries', category: 'collection', name: '四弹同框',
    goal: () => '使任意同一位角色在第 1–4 弹均至少收录 1 张卡牌',
    steps: [[1, TP, rp()]],
    value: s => s.charAllSeriesCount,
  },
  {
    id: 'oneCharSeriesAll', category: 'collection', name: '五阶全家桶',
    goal: () => '在任意一套主题弹中收齐同一位角色的 N 到 UR 全部 5 阶卡牌',
    steps: [[1, TO, rpp()]],
    value: s => s.oneCharSeriesAll,
  },
  {
    id: 'ultimateCard', category: 'collection', name: '跨越终焉',
    goal: () => '培养出 1 张 5 破且已升格为闪卡的完全体卡牌',
    steps: [[1, TX, rpp()]],
    value: s => s.ultimateCards,
  },
  {
    id: 'brokeZero', category: 'collection', name: '一滴也没有了',
    goal: () => '累计消费奖券与闪粉后，赛场奖券与虹彩闪粉同时恰好归零',
    steps: [[1, TP, rt(50)]],
    value: s => s.brokeZero,
  },

  // ---- 竞技场征战：长期阶梯 ----
  {
    id: 'battles', category: 'arena', name: '沙场百战',
    goal: n => `在名字竞技场完成 ${n} 场对决（无论胜负）`,
    steps: [[5, TW, rt(20)], [25, TB, rt(45)], [80, TP, rd(70)], [200, TX, rpp()]],
    value: s => s.battlesPlayed,
  },
  {
    id: 'wins', category: 'arena', name: '胜场累积',
    goal: n => `在名字竞技场累计获胜 ${n} 场`,
    steps: [[5, TW, rt(25)], [25, TB, rt(50)], [75, TP, rp()], [150, TX, rpp()]],
    value: s => s.battlesWon,
  },
  {
    id: 'streak', category: 'arena', name: '连胜纪录',
    goal: n => `达成连续 ${n} 场竞技场连胜`,
    steps: [[3, TW, rt(30)], [6, TB, rd(50)], [10, TO, rp()], [16, TX, rpp()]],
    value: s => s.winStreakMax,
  },
  {
    id: 'kills', category: 'arena', name: '战果累累',
    goal: n => `我方卡牌在竞技场累计击破 ${n} 名对手`,
    steps: [[10, TW, rt(20)], [50, TB, rd(45)], [150, TO, rp()], [400, TX, rpp()]],
    value: s => s.totalKills,
  },

  // ---- 竞技场征战：一次达成 ----
  {
    id: 'firstWin', category: 'arena', name: '首战告捷',
    goal: () => '在名字竞技场赢下第 1 场对决',
    steps: [[1, TW, rt(25)]],
    value: s => s.battlesWon,
  },
  {
    id: 'relayHatTrick', category: 'arena', name: '三连车轮',
    goal: n => `在组队战中达成 ${n} 连胜，赢取车轮高阶包`,
    steps: [[3, TP, rp()]],
    value: s => s.relayStreakMax,
  },
  {
    id: 'trendsDone', category: 'arena', name: '这就是版本答案',
    goal: n => `在满足本期风向任务目标的条件下累计获胜 ${n} 场`,
    steps: [[3, TB, rd(35)]],
    value: s => s.trendsCompleted,
  },
  {
    id: 'cupClear', category: 'arena', name: '圣杯加冕',
    goal: () => '首次通关三轮征服杯（击败第 3 关满破 UR 守关队）',
    steps: [[1, TO, rpp()]],
    value: s => s.cupClears,
  },
  {
    id: 'cupMaster', category: 'arena', name: '圣杯都要被搬空了',
    goal: n => `累计通关三轮征服杯 ${n} 次`,
    steps: [[5, TX, rpp()]],
    value: s => s.cupClears,
  },
  {
    id: 'royaleWins', category: 'arena', name: '最后的幸存者',
    goal: () => '首次在五卡乱斗模式中夺得第 1 名',
    steps: [[1, TP, rp()]],
    value: s => s.royaleWins,
  },
  {
    id: 'royaleKing', category: 'arena', name: '乱斗之王',
    goal: n => `在五卡乱斗模式累计夺冠 ${n} 次`,
    steps: [[10, TX, rpp()]],
    value: s => s.royaleWins,
  },
  {
    id: 'allModesWon', category: 'arena', name: '全线制霸',
    goal: () => '在 1v1 单挑、3v3 车轮、三轮征服杯与五卡乱斗均获胜过',
    steps: [[4, TX, rpp()]],
    value: s => s.modesWonCount,
  },
  {
    id: 'trendRefreshes', category: 'arena', name: '借一场东风',
    goal: () => '在竞技场免费刷新一次本期风向',
    steps: [[1, TW, rt(20)]],
    value: s => s.trendRefreshes,
  },
  {
    id: 'ticketsEarned', category: 'arena', name: '黄金万两',
    goal: n => `通过竞技场对决累计赢取 ${n} 张赛场奖券`,
    steps: [[5000, TO, rpp()]],
    value: s => s.ticketsEarned,
  },

  // ---- 奇招与秘闻：一次达成 ----
  {
    id: 'criticals', category: 'tactics', name: '会心一击',
    goal: n => `我方卡牌在战斗中累计打出 ${n} 次暴击`,
    steps: [[15, TW, rt(20)]],
    value: s => s.criticals,
  },
  {
    id: 'dodges', category: 'tactics', name: '身轻如燕',
    goal: n => `我方卡牌在战斗中成功闪避对手攻击 ${n} 次`,
    steps: [[10, TW, rt(20)]],
    value: s => s.dodges,
  },
  {
    id: 'shieldBreaks', category: 'tactics', name: '破盾专家',
    goal: n => `在对战中由我方击碎或驱散对手护盾 ${n} 次`,
    steps: [[5, TW, rt(25)]],
    value: s => s.shieldBreaks,
  },
  {
    id: 'assists', category: 'tactics', name: '默契援护',
    goal: n => `我方队友在组队战中触发羁绊援护追击或护盾 ${n} 次`,
    steps: [[5, TB, rt(30)]],
    value: s => s.assists,
  },
  {
    id: 'bursts', category: 'tactics', name: '全灵基解放',
    goal: () => '我方在组队战中首次发动合体奥义',
    steps: [[1, TP, rp()]],
    value: s => s.burstsTriggered,
  },
  {
    id: 'closeWin', category: 'tactics', name: '向死而生',
    goal: () => '决胜卡以不超过 23% 生命值惊险反杀获胜',
    steps: [[1, TB, rd(45)]],
    value: s => s.closeWins,
  },
  {
    id: 'giantSlayer', category: 'tactics', name: '总有地上的生灵',
    goal: () => '在 1v1 单挑中使用 N 卡正面击败 SR 及以上对手',
    steps: [[1, TP, rp()]],
    value: s => s.giantSlayerWins,
  },
  {
    id: 'soloSweep', category: 'tactics', name: '规则，就是用来打破的',
    goal: () => '在 3v3 车轮战或征服杯中我方无人阵亡一穿三获胜',
    steps: [[1, TX, rpp()]],
    value: s => s.soloSweeps,
  },
  {
    id: 'allFoilTeamWin', category: 'tactics', name: '满船清梦压星河',
    goal: () => '在所有我方上场卡牌均为闪卡的条件下赢下对决',
    steps: [[1, TP, rp()]],
    value: s => s.allFoilTeamWins,
  },
  {
    id: 'allNTeamWin', category: 'tactics', name: '凡人之躯',
    goal: () => '在 3v3 车轮战或征服杯中全队 3 张均用 N 卡并获胜',
    steps: [[1, TO, rpp()]],
    value: s => s.allNTeamWins,
  },
  {
    id: 'overheatWin', category: 'tactics', name: '燃烧殆尽',
    goal: () => '队伍中存在 0 精力过热卡牌时依然赢下对决',
    steps: [[1, TB, rd(45)]],
    value: s => s.overheatWins,
  },
  {
    id: 'maxBonds', category: 'tactics', name: '这就是羁绊的力量啊！',
    goal: () => '在组队战中同时激活至少 3 条羁绊并获胜',
    steps: [[1, TP, rp()]],
    value: s => s.threeBondWins,
  },
  {
    id: 'luckySkills', category: 'tactics', name: '所有，或者一无所有',
    goal: () => '战斗中由我方触发 5% 概率奇招技能',
    steps: [[1, TP, rd(40)]],
    value: s => s.luckyTriggers,
  },
  {
    id: 'comedyFail', category: 'tactics', name: '与垃圾桶的邂逅',
    goal: () => '战斗中我方触发「打偏」「炸到自己」「硬币反面」「转晕了」「酣睡」或「左轮卡壳」',
    steps: [[1, TW, rt(25)]],
    value: s => s.comedyFails,
  },
  {
    id: 'exWins', category: 'tactics', name: '邪王真眼是最强的！',
    goal: () => '携带「厄咒」职阶卡牌出战并赢下对决',
    steps: [[1, TB, rd(40)]],
    value: s => s.exWins,
  },
  {
    id: 'onePunch', category: 'tactics', name: '认真一拳',
    goal: n => `我方单次攻击或技能造成至少 ${n} 点伤害`,
    steps: [[1200, TP, rp()]],
    value: s => s.maxHitDamage,
  },
  {
    id: 'miracleSave', category: 'tactics', name: '还不能在这里倒下！',
    goal: () => '我方卡牌在对战中触发锁血、装死或绝境技能',
    steps: [[1, TB, rd(40)]],
    value: s => s.miracleSaves,
  },
  {
    id: 'speedBlitz', category: 'tactics', name: '无念，断绝',
    goal: () => '在 1v1 单挑中于 6 次战斗事件内速胜对手',
    steps: [[1, TP, rp()]],
    value: s => s.speedBlitzes,
  },
  {
    id: 'nightOwl', category: 'tactics', name: '你见过凌晨四点的牌桌吗',
    goal: () => '在凌晨 0:00–5:00 期间拆开卡包或完成对决',
    steps: [[1, TB, rt(30)]],
    value: s => s.nightActions,
  },
  {
    id: 'earlyBird', category: 'tactics', name: '早起的牌佬有包撕',
    goal: () => '在清晨 5:00–8:00 期间拆开卡包或完成对决',
    steps: [[1, TB, rt(30)]],
    value: s => s.dawnActions,
  },

  // ---- 奇奇怪怪的战斗秘闻（一次达成） ----
  {
    id: 'loseStreak3', category: 'tactics', name: '今天不宜出门',
    goal: () => '在名字竞技场连续遭遇 3 场败北',
    steps: [[3, TB, rt(45)]],
    value: s => s.loseStreakMax,
  },
  {
    id: 'royaleFirstOut', category: 'tactics', name: '落地成盒',
    goal: () => '在乱斗模式中全场最早退场，以最末名次结束对决',
    steps: [[1, TB, rt(40)]],
    value: s => s.royaleLastPlaces,
  },
  {
    id: 'upsetLoss', category: 'tactics', name: '到底谁才是高星卡啊',
    goal: () => '在 1v1 单挑中使用 SSR 或 UR 卡却输给了 N 或 R 对手',
    steps: [[1, TB, rt(40)]],
    value: s => s.upsetLosses,
  },
  {
    id: 'untouchedDuel', category: 'tactics', name: '毫发无损',
    goal: () => '在 1v1 单挑中未损失哪怕 1 点生命值赢得胜利',
    steps: [[1, TO, rpp()]],
    value: s => s.untouchedDuels,
  },
  {
    id: 'oneHpSurvivor', category: 'tactics', name: '你的生命已如风中残烛',
    goal: () => '我方卡牌生命值在战斗中一度被打到恰好剩 1 点且最终获胜',
    steps: [[1, TO, rp()]],
    value: s => s.oneHpWins,
  },
  {
    id: 'allOverheatWin', category: 'tactics', name: '冒烟也要赢',
    goal: () => '在 3v3 组队战中全部 3 张出战卡均处于 0 精力过热状态仍赢下对决',
    steps: [[1, TO, rpp()]],
    value: s => s.allOverheatWins,
  },
  {
    id: 'selfCloningTeam', category: 'tactics', name: '影分身之术',
    goal: () => '让同一位角色的 3 种不同形态同时组队出战并赢下对决',
    steps: [[1, TP, rp()]],
    value: s => s.selfCloningWins,
  },
  {
    id: 'allExTeamWin', category: 'tactics', name: '厄咒三重奏',
    goal: () => '在组队战中全队 3 张均携带「厄咒」职阶卡牌出战并获胜',
    steps: [[1, TX, rpp()]],
    value: s => s.allExTeamWins,
  },
  {
    id: 'maxBreakNFoilDuel', category: 'tactics', name: '十里坡剑神',
    goal: () => '用 1 张 5 破满星的闪卡 N 卡在 1v1 单挑中获胜',
    steps: [[1, TO, rp()]],
    value: s => s.maxBreakNFoilWins,
  },
  {
    id: 'tableFlipWin', category: 'tactics', name: '优雅地掀翻牌桌',
    goal: () => '在对决中触发「掀桌子」清空双方护盾并赢下本场对决',
    steps: [[1, TB, rd(40)]],
    value: s => s.tableFlipWins,
  },
  {
    id: 'selfBombWin', category: 'tactics', name: '狠起来连自己都炸',
    goal: () => '在对决中触发「乌龙球」炸伤自己后依然赢下对决',
    steps: [[1, TP, rp()]],
    value: s => s.selfBombWins,
  },
  {
    id: 'coinTailWin', category: 'tactics', name: '硬币已经尽力演你了',
    goal: () => '开局「抛硬币」抛出反面降低攻击后依然赢下对决',
    steps: [[1, TB, rd(35)]],
    value: s => s.coinTailWins,
  },
  {
    id: 'sleepWin', category: 'tactics', name: '打个盹先',
    goal: () => '战斗中我方触发「酣睡」跳过回合却依然赢下对决',
    steps: [[1, TB, rd(35)]],
    value: s => s.sleepWins,
  },
  {
    id: 'feignCounterWin', category: 'tactics', name: '垂死病中惊坐起',
    goal: () => '触发「装死」苏醒反击并赢下该场对决',
    steps: [[1, TP, rd(50)]],
    value: s => s.feignCounterWins,
  },
  {
    id: 'swapAtkWin', category: 'tactics', name: '众生平等',
    goal: () => '触发「五五开」与对手互换攻击力并赢得对决',
    steps: [[1, TP, rp()]],
    value: s => s.swapAtkWins,
  },
  {
    id: 'posthumousHit', category: 'tactics', name: '人走了，伤害还在',
    goal: () => '我方卡牌退场后，留下的亡语、火种或延时雷依然命中对手',
    steps: [[1, TP, rd(45)]],
    value: s => s.posthumousHits,
  },
  {
    id: 'burnFinish', category: 'tactics', name: '星火燎原',
    goal: () => '通过火种灼烧效果直接将对手烧到退场',
    steps: [[1, TB, rd(40)]],
    value: s => s.burnFinishes,
  },
  {
    id: 'mineFinish', category: 'tactics', name: '真男人不回头看爆炸',
    goal: () => '通过「连环计」的延时雷直接引爆终结对手',
    steps: [[1, TP, rp()]],
    value: s => s.mineFinishes,
  },
  {
    id: 'parryFinish', category: 'tactics', name: '反手一巴掌',
    goal: () => '通过技能反击或完美弹反直接终结对手',
    steps: [[1, TP, rd(45)]],
    value: s => s.parryFinishes,
  },
  {
    id: 'shieldTank3', category: 'tactics', name: '根本不痛',
    goal: () => '单场对决中我方护盾完全抵挡对手攻击（0 伤害）至少 3 次',
    steps: [[1, TB, rt(35)]],
    value: s => s.shieldTankBattles,
  },
  {
    id: 'marathonBattle', category: 'tactics', name: '世纪拉锯战',
    goal: () => '单场对决累计产生至少 45 条战斗事件',
    steps: [[1, TB, rd(40)]],
    value: s => s.marathonBattles,
  },
  {
    id: 'rpsWin', category: 'tactics', name: '剪刀石头布',
    goal: () => '在对决中发动「猜拳」猜赢并晕眩对手',
    steps: [[1, TB, rt(35)]],
    value: s => s.rpsWins,
  },
  {
    id: 'stealWin', category: 'tactics', name: '拿来吧你',
    goal: () => '发动「借东风」或「顺手牵羊」窃取对手护盾、增益或攻击力',
    steps: [[1, TB, rd(35)]],
    value: s => s.stealsTriggered,
  },
  {
    id: 'immuneBlock', category: 'tactics', name: '无效宣言',
    goal: () => '触发免疫效果抵消对手的互换、晕眩、沉默、偷攻或反弹',
    steps: [[1, TP, rd(45)]],
    value: s => s.immuneBlocks,
  },
  {
    id: 'aceAnchor', category: 'tactics', name: '压轴王牌',
    goal: () => '在「王牌压阵」羁绊下，两位低星队友退场后由存活王牌获胜',
    steps: [[1, TP, rp()]],
    value: s => s.aceAnchorWins,
  },
  {
    id: 'relayPass', category: 'tactics', name: '拜托了，另一个我',
    goal: () => '在组队战中触发同角色异形态接棒并继承增益或护盾',
    steps: [[1, TB, rd(40)]],
    value: s => s.relayPasses,
  },

  // ---- 总览：多阶 ----
  {
    id: 'total', category: 'meta', name: '愿此行，终抵群星',
    goal: n => `累计点亮 ${n} 阶成就奖杯`,
    steps: [[15, TW, rt(35)], [40, TB, rd(60)], [65, TP, rp()], [95, TO, rp()], [120, TX, rpp()]],
    value: s => s.total,
  },
]

const defaultStats = () => ({
  packsOpened: 0,
  packsBought: 0,
  seriesOpened: [],
  premiumOpened: 0,
  batchFiveOpens: 0,
  ticketsSpent: 0,
  dryStreak: 0,
  dryStreakMax: 0,
  hotStreak: 0,
  hotStreakMax: 0,
  ssrOrUrPulls: 0,
  foilPulls: 0,
  foilReversals: 0,
  foilHighPulls: 0,
  dustConversions: 0,
  tripleDusts: 0,
  doubleHighOpens: 0,
  batchDuplicates: 0,
  maxCardsOwned: 0,
  foilUpgrades: 0,
  cardsCrafted: 0,
  maxFavorites: 0,
  redrawsTriggered: 0,
  battlesPlayed: 0,
  battlesWon: 0,
  winStreakMax: 0,
  loseStreak: 0,
  loseStreakMax: 0,
  totalKills: 0,
  relayWins: 0,
  relayStreakMax: 0,
  cupClears: 0,
  royaleWins: 0,
  royaleLastPlaces: 0,
  upsetLosses: 0,
  modesWon: [],
  ticketsEarned: 0,
  trendsCompleted: 0,
  trendRefreshes: 0,
  criticals: 0,
  dodges: 0,
  assists: 0,
  closeWins: 0,
  giantSlayerWins: 0,
  soloSweeps: 0,
  allFoilTeamWins: 0,
  allNTeamWins: 0,
  overheatWins: 0,
  burstsTriggered: 0,
  threeBondWins: 0,
  luckyTriggers: 0,
  comedyFails: 0,
  exWins: 0,
  maxHitDamage: 0,
  shieldBreaks: 0,
  miracleSaves: 0,
  speedBlitzes: 0,
  nightActions: 0,
  dawnActions: 0,
  untouchedDuels: 0,
  oneHpWins: 0,
  allOverheatWins: 0,
  selfCloningWins: 0,
  allExTeamWins: 0,
  maxBreakNFoilWins: 0,
  tableFlipWins: 0,
  selfBombWins: 0,
  coinTailWins: 0,
  sleepWins: 0,
  feignCounterWins: 0,
  swapAtkWins: 0,
  posthumousHits: 0,
  burnFinishes: 0,
  mineFinishes: 0,
  parryFinishes: 0,
  shieldTankBattles: 0,
  marathonBattles: 0,
  rpsWins: 0,
  stealsTriggered: 0,
  immuneBlocks: 0,
  aceAnchorWins: 0,
  relayPasses: 0,
})

function collectMetrics(state, catalog) {
  const stats = state.achievements?.stats || defaultStats()
  const rarityCounts = { N: 0, R: 0, SR: 0, SSR: 0, UR: 0 }
  const classesOwned = new Set()
  const lineagesOwned = new Set()
  const charCounts = new Map()
  const charSeries = new Map()
  const charSeriesRarities = new Map()
  let cardsOwned = 0
  let foilsOwned = 0
  let maxBreakCards = 0
  let ultimateCards = 0
  let totalCardWins = 0
  let totalCardKills = 0

  for (const [id, owned] of Object.entries(state.cards || {})) {
    if (!owned || isLegacyCard(id)) continue
    const card = catalog.get(id)
    if (!card) continue
    cardsOwned++
    rarityCounts[card.rarity] = (rarityCounts[card.rarity] || 0) + 1
    if (card.classId) classesOwned.add(card.classId)
    if (card.lineage) lineagesOwned.add(card.lineage)
    if (card.characterId != null) {
      charCounts.set(card.characterId, (charCounts.get(card.characterId) || 0) + 1)
      let set = charSeries.get(card.characterId)
      if (!set) { set = new Set(); charSeries.set(card.characterId, set) }
      if (card.seriesId) set.add(card.seriesId)
      if (card.seriesId && card.rarity) {
        const key = `${card.seriesId}:${card.characterId}`
        let rSet = charSeriesRarities.get(key)
        if (!rSet) { rSet = new Set(); charSeriesRarities.set(key, rSet) }
        rSet.add(card.rarity)
      }
    }
    if (owned.isFoil === true) foilsOwned++
    if ((owned.breaks ?? 0) >= MAX_BREAKS) maxBreakCards++
    if ((owned.breaks ?? 0) >= MAX_BREAKS && owned.isFoil === true) {
      ultimateCards++
    }
    totalCardWins += owned.wins || 0
    totalCardKills += owned.kills || 0
  }

  let charAllSeriesCount = 0
  for (const set of charSeries.values()) if (set.size >= 4) charAllSeriesCount++
  const oneCharSeriesAll = [...charSeriesRarities.values()].some(set => set.size >= 5) ? 1 : 0

  const favCards = (state.favorites || [])
    .filter(id => !isLegacyCard(id))
    .map(id => catalog.get(id))
    .filter(card => card && card.characterId != null)
  const singleOshiFav = favCards.length === 5 && new Set(favCards.map(c => c.characterId)).size === 1 ? 1 : 0

  const brokeZero = (state.wallet?.tickets ?? 0) === 0 && (state.wallet?.dust ?? 0) === 0 &&
    (stats.ticketsSpent || 0) >= 80 && ((stats.cardsCrafted || 0) + (stats.foilUpgrades || 0)) > 0 ? 1 : 0

  return {
    ...stats,
    seriesOpenedCount: Array.isArray(stats.seriesOpened) ? stats.seriesOpened.length : 0,
    modesWonCount: Array.isArray(stats.modesWon) ? stats.modesWon.length : 0,
    cardsOwned: Math.max(stats.maxCardsOwned || 0, cardsOwned),
    rarityN: rarityCounts.N,
    rarityR: rarityCounts.R,
    raritySR: rarityCounts.SR,
    raritySSR: rarityCounts.SSR,
    rarityUR: rarityCounts.UR,
    raritiesOwnedCount: Object.values(rarityCounts).filter(Boolean).length,
    classesOwnedCount: classesOwned.size,
    lineagesOwnedCount: lineagesOwned.size,
    foilsOwned,
    maxBreakCards,
    ultimateCards,
    charAllSeriesCount,
    oneCharSeriesAll,
    singleOshiFav,
    brokeZero,
    maxFavorites: Math.max(stats.maxFavorites || 0, (state.favorites || []).length),
    sameCharMax: charCounts.size ? Math.max(...charCounts.values()) : 0,
    battlesPlayed: Math.max(stats.battlesPlayed || 0, state.matches || 0),
    battlesWon: Math.max(stats.battlesWon || 0, state.wallet?.streak || 0),
    winStreakMax: Math.max(stats.winStreakMax || 0, state.wallet?.streak || 0),
    totalKills: Math.max(stats.totalKills || 0, totalCardKills),
    relayWins: Math.max(stats.relayWins || 0, state.relayStreak || 0),
    relayStreakMax: Math.max(stats.relayStreakMax || 0, state.relayStreak || 0),
    totalCardWins,
    total: 0,
  }
}

export function ensureAchievements(state, catalog) {
  if (state.achievements?.stats && state.achievements?.seen && Array.isArray(state.achievements?.pending)) {
    state.achievements.stats = { ...defaultStats(), ...state.achievements.stats }
    delete state.achievements.stats.coatingsDone
    if (!Array.isArray(state.achievements.stats.seriesOpened)) state.achievements.stats.seriesOpened = []
    if (!Array.isArray(state.achievements.stats.modesWon)) state.achievements.stats.modesWon = []
    state.achievements.stats.relayStreakMax = Math.max(
      state.achievements.stats.relayStreakMax || 0,
      state.relayStreak || 0,
    )
    const trackById = new Map(ACHIEVEMENT_TRACKS.map(track => [track.id, track]))
    state.achievements.pending = state.achievements.pending
      .filter(item => trackById.has(item?.id))
      .map(item => ({ ...item, name: trackById.get(item.id).name }))
    if (!state.achievements.claimed || typeof state.achievements.claimed !== 'object') {
      state.achievements.claimed = {}
    }
    return false
  }
  const stats = defaultStats()
  const cards = Object.entries(state.cards || {}).filter(([id]) => !isLegacyCard(id) && catalog.has(id))
  const series = new Set()
  let packsEst = 0
  let totalCardWins = 0
  let totalCardKills = 0
  for (const [id, owned] of cards) {
    const card = catalog.get(id)
    if (card?.seriesId) series.add(card.seriesId)
    packsEst += 1 + (owned?.breaks || 0)
    totalCardWins += owned?.wins || 0
    totalCardKills += owned?.kills || 0
  }
  stats.packsOpened = packsEst
  stats.seriesOpened = [...series]
  stats.maxCardsOwned = cards.length
  stats.maxFavorites = (state.favorites || []).length
  stats.battlesPlayed = state.matches || 0
  stats.battlesWon = Math.max(state.wallet?.streak || 0, Math.min(state.matches || 0, totalCardWins))
  stats.winStreakMax = state.wallet?.streak || 0
  stats.totalKills = totalCardKills
  stats.relayWins = state.relayStreak || 0
  stats.relayStreakMax = state.relayStreak || 0

  state.achievements = { seen: {}, claimed: {}, pending: [], stats }
  evaluateAchievements(state, catalog, { quiet: true })
  return true
}

function sumStepRewards(steps) {
  const sum = { tickets: 0, dust: 0, packs: [] }
  for (const [,, reward] of steps) {
    if (!reward) continue
    sum.tickets += reward.tickets || 0
    sum.dust += reward.dust || 0
    if (reward.pack) sum.packs.push(reward.pack)
  }
  return sum
}

function computeStates(state, catalog) {
  const metrics = collectMetrics(state, catalog)
  const seenMap = state.achievements?.seen || {}
  const claimedMap = state.achievements?.claimed || {}
  const buildState = (track, order) => {
    const value = Math.max(0, Number(track.value(metrics)) || 0)
    let reached = track.steps.filter(([target]) => value >= target).length
    reached = Math.max(reached, Math.min(track.steps.length, seenMap[track.id] ?? 0))
    const claimed = Math.min(reached, Math.max(0, Number(claimedMap[track.id]) || 0))
    const done = reached >= track.steps.length
    const level = Math.min(reached, track.steps.length - 1)
    const target = track.steps[level][0]
    const currentGrade = reached > 0 ? track.steps[reached - 1][1] : -1
    const targetGrade = track.steps[level][1]
    const ratio = done ? 1 : Math.min(1, value / target)
    const claimableCount = Math.max(0, reached - claimed)
    const claimableReward = claimableCount > 0 ? sumStepRewards(track.steps.slice(claimed, reached)) : null
    const nextReward = track.steps[level][2] || null
    return {
      track, order, value, reached, claimed, claimableCount, claimable: claimableCount > 0,
      claimableReward, nextReward, done, level, target, currentGrade, targetGrade, ratio,
    }
  }
  const rest = ACHIEVEMENT_TRACKS.filter(track => track.id !== 'total').map((track, i) => buildState(track, i))
  metrics.total = rest.reduce((sum, item) => sum + item.reached, 0)
  const totalTrack = ACHIEVEMENT_TRACKS.find(track => track.id === 'total')
  return [...rest, buildState(totalTrack, rest.length)]
}

export function evaluateAchievements(state, catalog, { quiet = false } = {}) {
  ensureAchievements(state, catalog)
  const { seen, pending, stats } = state.achievements
  const metrics = collectMetrics(state, catalog)
  stats.maxCardsOwned = Math.max(stats.maxCardsOwned || 0, metrics.cardsOwned)
  stats.maxFavorites = Math.max(stats.maxFavorites || 0, (state.favorites || []).length)
  const states = computeStates(state, catalog)
  const unlockedNow = []
  for (const item of states) {
    const prev = seen[item.track.id] ?? 0
    if (item.reached > prev) {
      seen[item.track.id] = item.reached
      if (!quiet) {
        const level = item.reached - 1
        const [target, grade, reward] = item.track.steps[level]
        const entry = {
          key: `${item.track.id}:${level}`,
          id: item.track.id,
          category: item.track.category,
          name: item.track.name,
          goal: item.track.goal(target),
          level,
          totalLevels: item.track.steps.length,
          grade,
          target,
          reward: reward || null,
        }
        unlockedNow.push(entry)
        if (!pending.some(existing => existing.key === entry.key)) pending.push(entry)
      }
    }
  }
  if (pending.length > 60) pending.splice(0, pending.length - 60)
  return unlockedNow
}

function recordTimeOfDay(stats, now = new Date()) {
  const hour = now.getHours()
  if (hour < 5) stats.nightActions = (stats.nightActions || 0) + 1
  else if (hour < 8) stats.dawnActions = (stats.dawnActions || 0) + 1
}

export function recordPackPurchase(state, catalog, price = 0) {
  ensureAchievements(state, catalog)
  const stats = state.achievements.stats
  stats.packsBought = (stats.packsBought || 0) + 1
  stats.ticketsSpent = (stats.ticketsSpent || 0) + (price || 0)
  return evaluateAchievements(state, catalog)
}

export function recordPacksOpened(state, catalog, packs, rows, now = new Date()) {
  ensureAchievements(state, catalog)
  const stats = state.achievements.stats
  stats.packsOpened = (stats.packsOpened || 0) + packs.length
  if (packs.length >= 5) stats.batchFiveOpens = (stats.batchFiveOpens || 0) + 1
  recordTimeOfDay(stats, now)
  const seriesSet = new Set(stats.seriesOpened || [])
  for (let i = 0; i < packs.length; i++) {
    const pack = packs[i]
    const row = rows[i]
    const card = catalog.get(row?.id || pack?.cardIds?.[0])
    if (pack?.seriesId) seriesSet.add(pack.seriesId)
    if (pack?.kind === 'premium') stats.premiumOpened = (stats.premiumOpened || 0) + 1
    const isHigh = card?.rarity === 'SSR' || card?.rarity === 'UR'
    if (isHigh) stats.ssrOrUrPulls = (stats.ssrOrUrPulls || 0) + 1
    if (row?.drawnIsFoil) {
      stats.foilPulls = (stats.foilPulls || 0) + 1
      if (isHigh) stats.foilHighPulls = (stats.foilHighPulls || 0) + 1
    }
    if (row?.foilRevealMode === 'reversal') stats.foilReversals = (stats.foilReversals || 0) + 1
    if (row?.gain === 'dust') {
      stats.dustConversions = (stats.dustConversions || 0) + 1
      if ((row?.dustMultiplier ?? 0) >= 3) stats.tripleDusts = (stats.tripleDusts || 0) + 1
    }
    if (card?.rarity && card.rarity !== 'N') {
      stats.hotStreak = (stats.hotStreak || 0) + 1
      stats.hotStreakMax = Math.max(stats.hotStreakMax || 0, stats.hotStreak)
    } else if (card) {
      stats.hotStreak = 0
    }
    if (pack?.kind !== 'premium' && card) {
      if (card.rarity === 'N') {
        stats.dryStreak = (stats.dryStreak || 0) + 1
        stats.dryStreakMax = Math.max(stats.dryStreakMax || 0, stats.dryStreak)
      } else {
        stats.dryStreak = 0
      }
    }
  }
  if (rows.length >= 2) {
    const openedIds = rows.map(row => row?.id).filter(Boolean)
    if (openedIds.length >= 2 && new Set(openedIds).size < openedIds.length) {
      stats.batchDuplicates = (stats.batchDuplicates || 0) + 1
    }
    const batchHighs = rows.filter(row => {
      const rarity = catalog.get(row?.id)?.rarity
      return rarity === 'SSR' || rarity === 'UR'
    }).length
    if (batchHighs >= 2) stats.doubleHighOpens = (stats.doubleHighOpens || 0) + 1
  }
  stats.seriesOpened = [...seriesSet]
  return evaluateAchievements(state, catalog)
}

export function recordCardCraft(state, catalog) {
  ensureAchievements(state, catalog)
  state.achievements.stats.cardsCrafted = (state.achievements.stats.cardsCrafted || 0) + 1
  return evaluateAchievements(state, catalog)
}

export function recordFoilUpgrade(state, catalog) {
  ensureAchievements(state, catalog)
  state.achievements.stats.foilUpgrades = (state.achievements.stats.foilUpgrades || 0) + 1
  return evaluateAchievements(state, catalog)
}

export function recordFavoritesChange(state, catalog) {
  ensureAchievements(state, catalog)
  return evaluateAchievements(state, catalog)
}

export function recordArtRedraw(state, catalog, cost = 0) {
  ensureAchievements(state, catalog)
  const stats = state.achievements.stats
  stats.redrawsTriggered = (stats.redrawsTriggered || 0) + 1
  stats.ticketsSpent = (stats.ticketsSpent || 0) + (cost || 0)
  return evaluateAchievements(state, catalog)
}

export function recordTrendRefresh(state, catalog) {
  ensureAchievements(state, catalog)
  state.achievements.stats.trendRefreshes = (state.achievements.stats.trendRefreshes || 0) + 1
  return evaluateAchievements(state, catalog)
}

export function recordBattleSettled(state, catalog, battle, now = new Date()) {
  ensureAchievements(state, catalog)
  if (!battle?.result) return []
  const stats = state.achievements.stats
  const { result } = battle
  const events = battle.events || []
  const playerCards = (battle.fighters || []).filter(c => c.side === 'player')
  const enemyCards = (battle.fighters || []).filter(c => c.side === 'enemy')
  const playerKeys = new Set(playerCards.map(c => c.key))
  const relay = isTeamMode(battle.mode)
  const { bonds } = teamBonds(relay ? playerCards : [])
  const earnedTickets = battle.reward?.tickets ?? battle.prizes?.tickets ?? 0

  stats.battlesPlayed = Math.max((stats.battlesPlayed || 0) + 1, state.matches || 0)
  stats.totalKills = (stats.totalKills || 0) + (result.kills || 0)
  stats.ticketsEarned = (stats.ticketsEarned || 0) + (earnedTickets || 0)
  recordTimeOfDay(stats, now)

  if (result.won) {
    stats.loseStreak = 0
    stats.battlesWon = (stats.battlesWon || 0) + 1
    stats.winStreakMax = Math.max(stats.winStreakMax || 0, state.wallet?.streak || 0)
    stats.relayStreakMax = Math.max(stats.relayStreakMax || 0, state.relayStreak || 0)
    const modesWon = new Set(stats.modesWon || [])
    if (battle.mode) modesWon.add(battle.mode)
    stats.modesWon = [...modesWon]
    if (battle.mode === 'relay') stats.relayWins = (stats.relayWins || 0) + 1
    if (battle.mode === 'royale') stats.royaleWins = (stats.royaleWins || 0) + 1
    if (battle.prizes?.cupCleared || battle.reward?.cupCleared) stats.cupClears = (stats.cupClears || 0) + 1
    if (result.close) stats.closeWins = (stats.closeWins || 0) + 1
    if (battle.mode === 'duel' && playerCards[0]?.rarity === 'N' && ['SR', 'SSR', 'UR'].includes(enemyCards[0]?.rarity)) {
      stats.giantSlayerWins = (stats.giantSlayerWins || 0) + 1
    }
    if (battle.mode === 'duel' && events.length <= 6) {
      stats.speedBlitzes = (stats.speedBlitzes || 0) + 1
    }
    if (battle.mode === 'duel' && !events.some(ev => playerKeys.has(ev.target) && ev.damage > 0)) {
      stats.untouchedDuels = (stats.untouchedDuels || 0) + 1
    }
    if (battle.mode === 'duel' && playerCards[0]?.rarity === 'N' &&
        (playerCards[0]?.breaks ?? 0) >= MAX_BREAKS && playerCards[0]?.isFoil === true) {
      stats.maxBreakNFoilWins = (stats.maxBreakNFoilWins || 0) + 1
    }
    if (events.some(ev => playerKeys.has(ev.target) && ev.hp === 1)) {
      stats.oneHpWins = (stats.oneHpWins || 0) + 1
    }
    if (relay && !events.some(ev => ev.dead && playerKeys.has(ev.target))) {
      stats.soloSweeps = (stats.soloSweeps || 0) + 1
    }
    if (playerCards.length > 0 && playerCards.every(c => c.isFoil === true)) {
      stats.allFoilTeamWins = (stats.allFoilTeamWins || 0) + 1
    }
    if (relay && playerCards.length === 3 && playerCards.every(c => c.rarity === 'N')) {
      stats.allNTeamWins = (stats.allNTeamWins || 0) + 1
    }
    if (relay && playerCards.length === 3 && playerCards.every(c => c.stamina === 0)) {
      stats.allOverheatWins = (stats.allOverheatWins || 0) + 1
    }
    if (relay && playerCards.length === 3 && playerCards.every(c => c.characterId != null) &&
        new Set(playerCards.map(c => c.characterId)).size === 1) {
      stats.selfCloningWins = (stats.selfCloningWins || 0) + 1
    }
    if (relay && playerCards.length === 3 && playerCards.every(c => c.classId === 'ex')) {
      stats.allExTeamWins = (stats.allExTeamWins || 0) + 1
    }
    if (playerCards.some(c => c.stamina === 0)) stats.overheatWins = (stats.overheatWins || 0) + 1
    if (playerCards.some(c => c.classId === 'ex')) stats.exWins = (stats.exWins || 0) + 1
    if (relay && bonds.length >= 3) stats.threeBondWins = (stats.threeBondWins || 0) + 1
    if (relay && bonds.some(b => b.id === 'ace') &&
        events.filter(ev => ev.dead && playerKeys.has(ev.target)).length >= 2) {
      stats.aceAnchorWins = (stats.aceAnchorWins || 0) + 1
    }
    if (events.some(ev => playerKeys.has(ev.actor) && ev.text?.includes('[绝境] 掀桌子'))) {
      stats.tableFlipWins = (stats.tableFlipWins || 0) + 1
    }
    if (events.some(ev => playerKeys.has(ev.actor) && ev.text?.includes('炸到了自己'))) {
      stats.selfBombWins = (stats.selfBombWins || 0) + 1
    }
    if (events.some(ev => playerKeys.has(ev.actor) && ev.text?.includes('反面，攻击降低'))) {
      stats.coinTailWins = (stats.coinTailWins || 0) + 1
    }
    if (events.some(ev => playerKeys.has(ev.actor) && ev.type === 'skip' && ev.text?.includes('[酣睡]'))) {
      stats.sleepWins = (stats.sleepWins || 0) + 1
    }
    if (events.some(ev => playerKeys.has(ev.actor) && ev.text?.includes('[装死] 苏醒反击'))) {
      stats.feignCounterWins = (stats.feignCounterWins || 0) + 1
    }
    if (events.some((ev, idx) => playerKeys.has(ev.actor) && ev.skillId === 'n_02' &&
        ev.type === 'skill' && !events[idx - 1]?.text?.includes('抵消了这次效果'))) {
      stats.swapAtkWins = (stats.swapAtkWins || 0) + 1
    }

    const trend = battle.trend
    const trendHit =
      (trend === 'festival' && playerCards.some(c => c.lineage === 'festival')) ||
      (trend === 'upset' && playerCards.some(c => c.rarity === 'N')) ||
      (trend === 'light' && playerCards.every(c => ['N', 'R', 'SR'].includes(c.rarity))) ||
      (trend === 'bonds' && relay && bonds.length >= 2)
    if (trendHit) stats.trendsCompleted = (stats.trendsCompleted || 0) + 1
  } else {
    stats.loseStreak = (stats.loseStreak || 0) + 1
    stats.loseStreakMax = Math.max(stats.loseStreakMax || 0, stats.loseStreak)
    if (battle.mode === 'royale' && result.rank >= (battle.fighters?.length || 5)) {
      stats.royaleLastPlaces = (stats.royaleLastPlaces || 0) + 1
    }
    if (battle.mode === 'duel' && ['SSR', 'UR'].includes(playerCards[0]?.rarity) &&
        ['N', 'R'].includes(enemyCards[0]?.rarity)) {
      stats.upsetLosses = (stats.upsetLosses || 0) + 1
    }
  }

  let shieldBlocks = 0
  for (const ev of events) {
    if (playerKeys.has(ev.actor)) {
      if (Number.isFinite(ev.damage) && ev.damage > (stats.maxHitDamage || 0)) stats.maxHitDamage = ev.damage
      if (ev.critical === true) stats.criticals = (stats.criticals || 0) + 1
      if (ev.type === 'assist') stats.assists = (stats.assists || 0) + 1
      if (ev.type === 'burst') stats.burstsTriggered = (stats.burstsTriggered || 0) + 1
      if (ev.type === 'relay') stats.relayPasses = (stats.relayPasses || 0) + 1
      if (ev.lucky) stats.luckyTriggers = (stats.luckyTriggers || 0) + 1
      if (ev.shieldBroken) stats.shieldBreaks = (stats.shieldBreaks || 0) + 1
      if (ev.text?.includes('[绝境] 血线触发')) stats.miracleSaves = (stats.miracleSaves || 0) + 1
      if (ev.text?.includes('猜拳获胜')) stats.rpsWins = (stats.rpsWins || 0) + 1
      if (ev.text?.includes('抵消了这次效果')) stats.immuneBlocks = (stats.immuneBlocks || 0) + 1
      if (ev.type !== 'dodge' && ['n_10', 'r_07'].includes(ev.skillId)) {
        stats.stealsTriggered = (stats.stealsTriggered || 0) + 1
      }
      if (!playerKeys.has(ev.target) && ev.actorHp === 0 && ev.damage > 0) {
        stats.posthumousHits = (stats.posthumousHits || 0) + 1
      }
      if (ev.type === 'burn' && ev.dead) stats.burnFinishes = (stats.burnFinishes || 0) + 1
      if (ev.type === 'skill' && ev.dead && !playerKeys.has(ev.target) && ev.text?.includes('延时雷引爆') &&
          playerCards.some(card => card.key === ev.actor && card.skillId === 'r_10')) {
        stats.mineFinishes = (stats.mineFinishes || 0) + 1
      }
      if (!playerKeys.has(ev.target) && ev.dead && ev.text?.includes('反击')) {
        stats.parryFinishes = (stats.parryFinishes || 0) + 1
      }
      if (ev.cue === 'backfire' && ev.skillId === 'sr_12' ||
          ev.text?.includes('[打偏!]') || ev.text?.includes('炸到了自己') ||
          ev.text?.includes('反面，攻击降低') || ev.text?.includes('转晕了') ||
          (ev.type !== 'skip' && ev.text?.includes('[酣睡]'))) {
        stats.comedyFails = (stats.comedyFails || 0) + 1
      }
    }
    if (playerKeys.has(ev.target)) {
      if (ev.type === 'dodge' && !ev.text?.includes('[打偏!]')) stats.dodges = (stats.dodges || 0) + 1
      if (ev.text?.includes('[锁血]')) stats.miracleSaves = (stats.miracleSaves || 0) + 1
      if (ev.blocked === true && ev.damage === 0) shieldBlocks++
    }
  }
  if (shieldBlocks >= 3) stats.shieldTankBattles = (stats.shieldTankBattles || 0) + 1
  if (events.length >= 45) stats.marathonBattles = (stats.marathonBattles || 0) + 1

  return evaluateAchievements(state, catalog)
}

export function claimAchievements(state, catalog, { trackId = null, all = false } = {}, dealPack, random = Math.random) {
  ensureAchievements(state, catalog)
  const states = computeStates(state, catalog)
  const targets = all
    ? states.filter(item => item.claimable)
    : states.filter(item => item.track.id === trackId && item.claimable)
  if (!targets.length) throw fault('当前没有可领取的成就奖励', 409)

  const total = { tickets: 0, dust: 0, packs: [] }
  for (const item of targets) {
    const reward = item.claimableReward
    if (!reward) continue
    total.tickets += reward.tickets || 0
    total.dust += reward.dust || 0
    if (reward.packs?.length) total.packs.push(...reward.packs)
  }

  const dealtPacks = []
  if (total.packs.length) {
    const hasDrawable = [...catalog.values()].some(isDrawable)
    if (!hasDrawable) throw fault('请先招募角色后再领取卡包奖励', 409)
    for (const kind of total.packs) {
      const seriesId = 1 + Math.floor(random() * 4)
      dealtPacks.push(dealPack(state, seriesId, kind))
    }
  }

  state.wallet.tickets += total.tickets
  state.wallet.dust += total.dust
  if (dealtPacks.length) state.packs.push(...dealtPacks)
  let claimedRungs = 0
  const entries = []
  for (const item of targets) {
    claimedRungs += item.claimableCount
    // Freeze the actual claimed tiers, rather than the next goal shown by the refreshed catalog.
    for (let level = item.claimed; level < item.reached; level++) {
      const [target, grade] = item.track.steps[level]
      entries.push({
        id: `${item.track.id}:${level}`, name: item.track.name,
        goal: item.track.goal(target), grade, level: level + 1, totalSteps: item.track.steps.length,
      })
    }
    state.achievements.claimed[item.track.id] = item.reached
  }
  return { tickets: total.tickets, dust: total.dust, packs: dealtPacks, count: claimedRungs, entries }
}

export function ackAchievements(state, keys) {
  if (!state.achievements?.pending?.length) return
  if (!Array.isArray(keys) || !keys.length) {
    state.achievements.pending = []
    return
  }
  const acked = new Set(keys)
  state.achievements.pending = state.achievements.pending.filter(item => !acked.has(item.key))
}

export function publicAchievements(state, catalog) {
  const states = computeStates(state, catalog)
  const unlockedCount = states.reduce((sum, item) => sum + item.reached, 0)
  const totalCount = states.reduce((sum, item) => sum + item.track.steps.length, 0)
  const masteredCount = states.filter(item => item.done).length
  const claimableTracks = states.filter(item => item.claimable)
  const claimableTotal = sumStepRewards(
    claimableTracks.flatMap(item => item.track.steps.slice(item.claimed, item.reached)),
  )
  const sorted = [...states].sort(
    (a, b) => Number(b.claimable) - Number(a.claimable) ||
      Number(a.done) - Number(b.done) ||
      b.ratio - a.ratio ||
      b.reached - a.reached ||
      a.order - b.order,
  )
  return {
    unlockedCount,
    totalCount,
    masteredCount,
    trackCount: states.length,
    claimableTrackCount: claimableTracks.length,
    claimableCount: claimableTracks.reduce((sum, item) => sum + item.claimableCount, 0),
    claimableSummary: claimableTotal,
    pending: [...(state.achievements?.pending || [])],
    tracks: sorted.map(item => ({
      id: item.track.id,
      category: item.track.category,
      name: item.track.name,
      goal: item.track.goal(item.target),
      value: Math.min(item.value, item.target),
      rawValue: item.value,
      target: item.target,
      reached: item.reached,
      claimed: item.claimed,
      claimableCount: item.claimableCount,
      claimable: item.claimable,
      claimableReward: item.claimableReward,
      nextReward: item.nextReward,
      totalSteps: item.track.steps.length,
      currentGrade: item.currentGrade,
      targetGrade: item.targetGrade,
      done: item.done,
      ratio: item.ratio,
    })),
  }
}
