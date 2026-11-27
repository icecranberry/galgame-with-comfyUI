// Pure rules shared by the browser playback and the authoritative checkpoint replay.
export const STATS = { chr: '颜值', int: '智力', str: '体质', mny: '家境' }
export const RANKS = {
  SSR: '载入史册的传奇',
  SR: '耀眼又离谱的精彩一生',
  R: '笑泪交织的烟火日常',
  N: '剧情急刹车的荒诞速通'
}
export const STAGES = { opening: '定签开演', youth: '青春十字路', prime: '巅峰或大劫', final: '终局画卷' }
export const RARITIES = {
  common: '凡品 · 白签',
  rare: '奇遇 · 青签',
  epic: '秘闻 · 紫签',
  legendary: '天命 · 金签'
}

const routes = {
  business: [
    '商界传奇',
    'mny',
    'steady',
    '把零用钱借给卖汽水的同学，换回了第一本手写账册。',
    '用一张菜场收据谈成了人生最大的一单，签约大厅临时改在了豆腐摊。',
    '把自己的商学院开在早市，毕业论文要写明一把青菜的来路。'
  ],
  hermit: [
    '小镇隐士',
    'str',
    'steady',
    '在河湾租下小院，给门外每棵树都起了名字。',
    '电视台追来采访世外高人，你正和隔壁大爷争论咸菜要不要放糖。',
    '院门钥匙挂在窗台上，有人来就多添一副碗筷。'
  ],
  food: [
    '深夜美食家',
    'str',
    'chaotic',
    '给城里还亮着灯的小摊画了一份夜宵地图。',
    '夜班列车为你的小摊改了报站词，深夜整座站台都在排队加辣。',
    '深夜食堂的最后一道菜定名为「到家了」，客人都肯慢慢吃完。'
  ],
  kitchen: [
    '厨房毁灭者 · 黑暗料理界',
    'str',
    'chaotic',
    '第一次把糖壳煮出了回声，厨师协会寄来了旁听证。',
    '以一道会唱歌的焦糖锅巴夺冠，评委一边流泪一边要了第二份。',
    '退休课只收敢洗锅的人，小徒弟终于复刻了那枚会跳的荷包蛋。'
  ],
  masked: [
    '社恐顶流 · 蒙面之夜',
    'chr',
    'chaotic',
    '隔着纸袋录完第一期节目，连麦前足足排练了三天。',
    '戴着手缝的纸袋头套登台，万人体育馆举起同款纸袋和你合唱。',
    '终于办了一场可以不说话的见面会，粉丝排队和你一起晒太阳。'
  ],
  immortal: [
    '异界修仙 · 都市轻修仙',
    'int',
    'chaotic',
    '晚自习抄公式抄得入定，窗外的麻雀在你头上排成了阵。',
    '在天台渡过雷劫，楼下洗衣店顺便用余电烘干了半条街的棉被。',
    '收徒第一课是按时睡觉，天台晾着师徒们一尘不染的床单。'
  ],
  echo: [
    '跨次元重逢',
    'int',
    'chaotic',
    '拍立得里多出来的倒影，穿着你昨天梦里的那件衣服。',
    '隔着放映幕与另一个自己碰杯，两张电影票上的座位号刚好相邻。',
    '把空白信纸放进银幕背后，第二天收到了熟悉笔迹的问候。'
  ],
  heir: [
    '豪门荒诞剧',
    'mny',
    'steady',
    '家族董事会第一次在寄存柜门口召开，议题是钥匙放在哪。',
    '在继承仪式上打开最后一只保险柜，里面是全家人没拍完的合照。',
    '把祖宅改成共享客厅，家族传下来的那串钥匙终于少了一半。'
  ],
  stage: [
    '世界巡演巨星',
    'chr',
    'chaotic',
    '街角弹唱第一次收到安可，零钱盒里多了一张新车票。',
    '巡演返场时话筒没了声，全场替你把第一首街头小曲唱完。',
    '把最后一场演唱会放回街角，舞台只有一阶旧台阶。'
  ]
}
const ordinary = [
  [
    1,
    [
      '抓周抓走了垫盘，家里第一次为一块布召开家庭会议。',
      '扶着桌沿走完一圈，第一位观众是蹲在门外的麻雀。',
      '把砂糖当雪撒满饭桌，大人们只好提前过冬。',
      '学会了系鞋带，也学会了替不会系的大人保密。',
      '把雨后的水洼都踩了一遍，地图上多了七片小海。',
      '画了幅全家福，太阳占了半张纸。',
      '第一次自己买酱油，找零一路攥得发烫。',
      '在操场边种下西瓜籽，天天蹲着等它来报到。',
      '攒齐汽水瓶盖，给布娃娃做了一身铠甲。',
      '把最长的一支彩笔留给了转学的新同桌。'
    ]
  ],
  [
    11,
    [
      '帮广播站念失物启事，把一只手套念得像走失的朋友。',
      '在卷子背面写下第一首小诗，老师悄悄替你圈出了韵脚。',
      '用废纸板搭起一架放映机，请同学看了三分钟倒影。',
      '把心事塞进校服内袋，洗衣机替你做了纸浆。',
      '在运动会负责递水，记住了每个跑最后一名的人。',
      '晚自习停电，全班借着窗外的月亮讲完同一个故事。',
      '第一次独自坐错车，在陌生站台买到最好吃的饭团。',
      '毕业照快门响时打了个喷嚏，笑容成了全年级最亮的一格。'
    ]
  ],
  [
    19,
    [
      '搬进第一间小屋，把纸箱倒扣成茶几。',
      '靠一把借来的伞，认识了每天同班车的乘客。',
      '把第一份工资换成一台二手相机，第一张拍了自己的影子。',
      '第一次给家里做饭，饭生了，大家认真夸了盘子。',
      '在屋顶晾衣服时看见流星，愿望是明天袜子别飞。',
      '把陌生城市的末班车站点抄在本子里，周末一站一站去看。',
      '学会修水龙头，邻居用一盆新鲜樱桃结账。',
      '下班路过旧照相馆，老板说你笑起来像一张刚晒干的相纸。',
      '寄出了离家后的第一张明信片，又跑去邮筒旁看了三回。',
      '把一周饭钱分进七个信封，周五提前拆开了周日。',
      '淘回一张歪腿桌子，从此每餐都有免费的摇摆座位。',
      '答应替邻居浇花，花盆里长出了实习生般拘谨的小苗。',
      '从搬家纸箱里翻出旧作文，小时候的自己给了你一句好建议。',
      '和老朋友拼桌吃面，聊天聊到老板重新端上热汤。'
    ]
  ],
  [
    33,
    [
      '给自己放了半天假，去看了那条总在车窗外经过的河。',
      '在市集开了一天摊，收摊时带回的东西比出门时还多。',
      '旧挂钟慢了七分钟，你决定晚饭也晚七分钟。',
      '被邀请做经验分享，最后教会全场如何挑西瓜。',
      '第一次学会拒绝加班，回家赶上了街灯依次亮起。',
      '把旧外套改成手提袋，口袋里摸出去年忘掉的电影票。',
      '学骑一辆脾气很大的旧车，摔完扶起它又笑了。',
      '给小店画了新招牌，路人第一次停下脚步读完店名。',
      '答应了一场说走就走的旅行，目的地是隔壁没去过的小镇。',
      '为老朋友的婚礼掌镜，最好的照片是两人抢最后一块蛋糕。',
      '把楼顶的闲置花箱装满了土，夏末分出一整篮番茄。',
      '在夜市认出小时候的摊主，对方还记得你不要香菜。',
      '替社区电影院修好门帘，电影还没开演你先得了掌声。',
      '写给未来自己的信到期了，回信写得比当年长。',
      '答应帮人看一天店，结果学会了给瓷杯补一道金线。',
      '桌上的年历第一次被手写的聚餐日期占满。',
      '翻出旧录音带，年轻时候的笑声把窗边的猫吓了一跳。'
    ]
  ],
  [
    50,
    [
      '把闹钟调迟一刻钟，腾出来的一刻钟专门用来看天。',
      '给街角的行道树织了围巾，春天拆下时发现上面有个鸟窝。',
      '修好家里的老收音机，午后又能收到当年的点歌节目了。',
      '和朋友合开一天的跳蚤市场，最受欢迎的是写价签的毛笔字。',
      '第一次去上陶艺课，新杯子歪得刚好能装下拇指。',
      '徒步途中迷路，误打误撞走到一座没有门票的古桥。',
      '把旧相册按食物重新分类，人生忽然显得非常丰盛。',
      '接下给邻居孩子讲故事的差事，听众第二天带来了续集。',
      '试着把爱吃的菜写成食谱，才发现一勺一直是个谜。',
      '给长椅重新刷漆，坐上去等漆干的人正是你自己。',
      '雨天在屋里听完整张唱片，连唱针跑偏都成了熟悉的副歌。',
      '整理旧钥匙，发现只有装钥匙的抽屉还需要上锁。',
      '学着把照片洗成黑白，窗台上的白猫表示没有变化。',
      '替远行的朋友守了一季花圃，临走时花籽装满了口袋。',
      '重走上学的路，旧文具店还卖那种很难削的三角铅笔。',
      '用一整天学会编第一只竹篮，第二天就提它去了菜场。',
      '火车晚点，和同车厢的人一起写了首乱押韵的小诗。',
      '翻到童年画的地图，终于走完了那条用蜡笔画的路线。'
    ]
  ],
  [
    68,
    [
      '教会孩子们熬糖，在案板上画出一条自由发挥的龙。',
      '每逢下雨便拢起窗帘，听雨点帮旧屋敲一首小曲。',
      '帮邮差认出了没有门牌的老屋，找回一封迟到多年的信。',
      '在园艺比赛里拿到特别奖，奖名是「最不像盆景的盆景」。',
      '重新穿上压箱底的外套，兜里还有半张戏票。',
      '做了一架有点偏心的风车，最轻的风也会让它多转半圈。',
      '和老邻居互换拿手菜，谁也不好意思先拿回盘子。',
      '听见孩子吹跑调的口哨，你接上了完全相同的下一句。',
      '在旧照片背面补上人名，一整晚都像在和老朋友碰杯。',
      '带着放大镜看晨报，最后对着窗台上的小蚂蚁看得最久。',
      '被请去当街坊才艺会评委，你把奖品匀给了所有害羞的人。',
      '把一盆开过十年的花送给搬来的新邻居，让它见识另一扇窗。',
      '旧钟停摆，你把它拨到最喜欢的下午三点继续挂着。',
      '坐在车站数归来的行李箱，忽然很想再走一次远路。',
      '在树荫下赢了一盘棋，回家才想起棋子是糖做的。',
      '把老友的地址写得极大，寄信前又在信封上画了朵小花。',
      '用孙辈的相机拍下第一张歪掉的自拍，意外成了全家人的壁纸。'
    ]
  ],
  [
    85,
    [
      '每天留一小把米给窗外的鸟，来做客的队伍越来越长。',
      '晚饭桌上再讲当年的糗事，细节随着笑声悄悄多了一点。',
      '把一生去过的地方描进地图，没去过的留给下一个借书人。',
      '翻箱找到了年轻时的存折，里面夹着一片完好的银杏叶。',
      '用老花镜替孩子聚了一点太阳光，地上的光斑跑得像兔子。',
      '亲手刻了一枚歪歪的印章，整条街都来请你盖手帐。',
      '把总也记不住的歌词改了一句，现在终于和旋律成了朋友。',
      '让家人把椅子再往门口搬一点，今天也要第一个迎接晚归的人。',
      '老朋友在信里附上一撮茶叶，你泡了两杯，一杯留在照片旁。',
      '给木窗上了新漆，午后的日光又在窗台上住了下来。',
      '雨停后拄着伞散步，沿路的水洼依然是小时候的海。',
      '重新念起当年那首短诗，最后一句和窗外的鸟鸣齐了拍。',
      '小镇给你拍口述史，你带去一盒糖，坚持边吃边讲。',
      '在院中坐了整晚，听三代人把同一个笑话讲出三种结尾。',
      '收到了街坊联名寄来的生日卡，签名一直写到了信封背后。',
      '翻到相册末页，留出一格空白，等下一次春天的光。'
    ]
  ]
]
function noise(seed, age, lane) {
  let n = (seed ^ Math.imul(age + 1, 0x9e3779b1) ^ Math.imul(lane + 1, 0x85ebca6b)) >>> 0
  n = Math.imul(n ^ (n >>> 16), 0x21f0aaad)
  n = Math.imul(n ^ (n >>> 15), 0x735a2d97)
  return ((n ^ (n >>> 15)) >>> 0) / 4294967296
}
function add(stats, delta = {}) {
  for (const key of Object.keys(STATS)) stats[key] = Math.max(0, Math.min(30, stats[key] + (delta[key] || 0)))
}
export function validAllocation(value) {
  return (
    value &&
    Object.keys(value).length === 4 &&
    Object.keys(STATS).every((k) => Number.isInteger(value[k]) && value[k] >= 0 && value[k] <= 20) &&
    Object.values(value).reduce((a, b) => a + b, 0) === 20
  )
}
function pickRoute(life, talents) {
  const hints = talents.map((t) => t.rule.route).filter(Boolean)
  const pool = ['hermit', 'business', ...new Set(hints.filter((r) => r !== 'hermit' && r !== 'business'))]
  const scores = pool.map((key) => {
    const [, stat, bias] = routes[key]
    return (
      1 +
      Math.min(life.stats[stat], 15) * 0.35 +
      hints.filter((r) => r === key).length * 12 +
      (life.choice?.routeBias === bias ? 13 : 0)
    )
  })
  let pick = noise(life.seed, life.choice ? 20 : 0, 11) * scores.reduce((a, b) => a + b, 0)
  return pool.find((_, i) => (pick -= scores[i]) < 0) || pool[0]
}
export function routeLabel(key) {
  return routes[key]?.[0] || '尚未定签'
}
export function startLife(seed, talents, allocation) {
  if (!validAllocation(allocation) || talents.length !== 3) throw new Error('需要三枚天赋和整整二十点配重')
  const stats = { ...allocation }
  talents.forEach((t) => add(stats, t.statDelta))
  const life = {
    seed,
    age: 0,
    stats,
    logs: [],
    pending: 'opening',
    choice: null,
    highlights: 0,
    joy: 0,
    watchUsed: false,
    youthAge: 16 + Math.floor(noise(seed, 1, 1) * 5),
    primeAge: 28 + Math.floor(noise(seed, 1, 2) * 15),
    endAge: 100,
    ending: ''
  }
  life.route = pickRoute(life, talents)
  life.logs.push({
    age: 0,
    text: '冲洗槽里浮出第一格画面。平行世界的你睁开眼，伸手抓住了一束光。',
    stats: { ...stats },
    highlight: true
  })
  return life
}
export function acknowledge(life, stage, choice) {
  if (life.pending !== stage || stage === 'final') throw new Error('人生拐点已变化')
  if (stage === 'youth') {
    if (!['steady', 'chaotic'].includes(choice?.routeBias)) throw new Error('请选择青春分岔')
    life.choice = { id: choice.id, label: choice.label, routeBias: choice.routeBias }
  }
  life.pending = null
}
function outcome(life) {
  const score = Math.min(
    100,
    Math.max(
      0,
      Math.round(
        life.age * 0.27 +
          Object.values(life.stats).reduce((a, b) => a + b, 0) * 0.75 +
          life.highlights * 1.05 +
          Math.min(life.joy, 5)
      )
    )
  )
  const rank = life.ending === '搞笑早退' || score < 40 ? 'N' : score < 65 ? 'R' : score < 85 ? 'SR' : 'SSR'
  return { rank, score, title: RANKS[rank], type: life.ending }
}
export function stepYear(life, talents) {
  if (life.pending || life.result) return
  const age = ++life.age
  const has = (perk) => talents.some((t) => t.rule.perk === perk)
  const roll = (lane) => noise(life.seed, age, lane)
  if (age === life.youthAge + 1) {
    life.route = pickRoute(life, talents)
    add(life.stats, life.choice?.routeBias === 'steady' ? { mny: 2, int: 1 } : { chr: 2, str: 1 })
    const danger =
      life.choice?.routeBias === 'chaotic' && roll(1) < (life.stats.str < 5 ? 0.48 : 0.12) && !has('luck')
    if (danger) {
      life.primeAge = 26 + Math.floor(roll(2) * 3)
      life.endAge = life.primeAge + 1
    } else if (roll(3) < 0.22 && life.stats[routes[life.route][1]] >= 9)
      life.endAge = 58 + Math.floor(roll(4) * 20)
  }
  const [, stat, , firstScene, peakScene, lateScene] = routes[life.route]
  const [start, deck] = ordinary.findLast(([start]) => start <= age)
  const offset = Math.floor(noise(life.seed, start, 29) * deck.length)
  let text = deck[(offset + age - start) % deck.length],
    highlight = false
  const notes = []
  if (age === life.youthAge + 1) {
    text = '你选了「' + life.choice.label + '」。' + firstScene
    highlight = true
  } else if (age === life.primeAge) {
    text = life.endAge < 30 ? '你的辞职宣言被印成限量车票，整座车站排队等你登上提早退休专列。' : peakScene
    add(life.stats, { [stat]: 2 })
    highlight = true
  } else if (age === 54) {
    text = lateScene
    highlight = true
  } else if (roll(6) < 0.075 + (has('detour') ? 0.15 : 0)) {
    if (has('luck') || roll(7) < 0.56) {
      text = [
        '摸到义卖最后一张奖券，奖品竟是一直想要的绝版画册。',
        '帮迷路的旅人指路，被邀请坐上河港第一班观光船。',
        '旧货箱的夹层里藏着亲笔手稿，失主专程来和你吃了顿饭。'
      ][Math.floor(roll(8) * 3)]
      add(life.stats, { mny: 1 })
      highlight = true
    } else {
      text = '为集市的神秘抽奖腾空了柜子，奖品是一只比柜子还大的玩偶。'
      add(life.stats, { mny: -1 })
    }
  } else if (age >= 12 && age % 7 === 0) {
    if (roll(3) < 0.45) {
      text = '临时上台把主持词念成购物清单，观众席安静得能听见秒针。'
      add(life.stats, { chr: has('shield') ? -1 : -2 })
    } else if (age <= 25 && has('calm')) {
      text = '考试前夜全寝室焦虑得睡不着，你就着旧综艺吃光了一碗白饭，醒来神清气爽。'
    } else {
      text = '清单上多了几件急事，你把它们一件件做完，回家的路却比往常长。'
      add(life.stats, { str: -1 })
    }
  } else if (age > 20 && age < 65 && age % 6 === 0) {
    const won = life.stats.int + life.stats.mny + (has('observer') ? 15 : 0) >= 8 + Math.floor(roll(5) * 20)
    text = won
      ? '看懂了合同夹页里的小字，你替整个团队谈下一个可以好好过周末的条件。'
      : '报价少算了运费，你把这张亏本的账单贴在书桌前，记住了这一课。'
    add(life.stats, won ? { mny: 2 } : { mny: -1, int: 1 })
    highlight = won
  } else if (age % 4 === 0) add(life.stats, { [Object.keys(STATS)[Math.floor(roll(9) * 4)]]: 1 })
  for (const t of talents)
    if (t.rule.age === age) {
      notes.push(t.rule.event)
      add(life.stats, t.rule.bonus)
      highlight = true
    }
  if (age % 10 === 0 && has('thrift') && roll(12) < 0.72) {
    notes.push('二手摊淘到稀罕货，卖家的零钱盒和你的钱包都高兴了。')
    add(life.stats, { mny: 2 })
    highlight = true
  }
  if (age % 10 === 0 && has('mayor')) {
    notes.push('街坊又把你推上竞选台，这次要你替大家争取一张有靠背的长椅。')
    add(life.stats, { chr: 1 })
    highlight = true
  }
  if (age % 9 === 0 && has('cats')) {
    notes.push('巷口的猫照例送来了藏好的礼物。')
    add(life.stats, { chr: 1 })
  }
  if (has('joy')) life.joy++
  if (age === life.endAge && age < 30 && has('watch') && !life.watchUsed) {
    life.endAge = 100
    life.watchUsed = true
    notes.push('旧怀表倒转三格，你下错站躲过了速通结局。')
    highlight = true
  }
  if (age === life.endAge) {
    life.ending = age < 30 ? '搞笑早退' : age < 100 ? '登顶传说' : '百岁收卷'
    text =
      age < 30
        ? '你真坐上了那班退休专列，售票员啪地盖下全剧终，平行世界比预想早了七十年散场。'
        : age < 100
          ? lateScene + ' 镇志收下你的故事，在最精彩的一页合上封皮。'
          : '百岁生日这天，放映机慢慢停稳。屏幕里的你回过头，向镜头这边挥了挥手。'
    life.pending = 'final'
    highlight = true
  } else if (age === life.youthAge) life.pending = 'youth'
  else if (age === life.primeAge) life.pending = 'prime'
  if (highlight) life.highlights++
  life.logs.push({ age, text: [text, ...notes].join(' '), highlight, stats: { ...life.stats } })
  if (life.pending === 'final') life.result = outcome(life)
}
export function toCheckpoint(life, talents) {
  while (!life.pending && !life.result) stepYear(life, talents)
  return life.pending
}
