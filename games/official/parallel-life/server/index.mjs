// Compiled official game plugin. Sources: build/plugin.js, story.js and engine.js.

// plugin.js
import { randomBytes, randomInt } from "node:crypto";
import { readFileSync } from "node:fs";

// ../data/events.json
var events_default = [
  {
    id: "evt_incubator",
    age: [0, 0],
    weight: 2,
    mood: "crisis",
    text: "出生当天你住进保温箱，家人轮班站在玻璃外，给拳头大的你读明天的天气预报。",
    effect: { str: -2, lif: -3 },
    addTags: ["早产儿"],
    next: { delay: 3, eventId: "evt_first_race" }
  },
  {
    id: "evt_caul",
    age: [0, 0],
    weight: 8,
    mood: "twist",
    text: "街坊误把产房窗上的晚霞当成祥瑞，小卖部出了同款橘子汽水，你先领走一箱代言费。",
    effect: { mny: 3, spr: 1 }
  },
  {
    id: "evt_twins",
    age: [0, 0],
    weight: 8,
    mood: "normal",
    text: "育婴室里你和隔壁床握紧手指，两家索性对半买奶粉，一张尿布券拆成两份亲戚。",
    effect: { spr: 2, mny: -1 }
  },
  {
    id: "evt_pawn",
    age: [0, 0],
    weight: 8,
    mood: "crisis",
    text: "家里把婚戒当了才交齐押金。你的襁褓里压着当票，背面写的名字已经想好。",
    effect: { mny: -2, spr: 1 },
    include: { maxStats: { mny: 4 } },
    addTags: ["寒门"],
    next: { delay: 9, eventId: "evt_redeem_ring" }
  },
  {
    id: "evt_silver_spoon",
    age: [0, 0],
    weight: 8,
    mood: "lucky",
    text: "你满月收到三把保险柜钥匙，家族律师在奶瓶旁边摆好指纹印泥。",
    effect: { mny: 4, chr: 1 },
    include: { minStats: { mny: 9 } },
    addTags: ["豪门"]
  },
  {
    id: "evt_counting",
    age: [1, 5],
    weight: 8,
    mood: "lucky",
    text: "你还不会叫人，却能在藏起一颗糖后举手抗议。姥姥从此请你监督菜场秤。",
    effect: { int: 2, spr: 1 },
    include: { minStats: { int: 6 } },
    addTags: ["神童"]
  },
  {
    id: "evt_crib",
    age: [1, 4],
    weight: 8,
    mood: "crisis",
    text: "童床的护栏突然松了，家里连夜换床。家具店后来把修订版护栏命名为你的乳名。",
    effect: { str: -2, mny: -2 }
  },
  {
    id: "evt_fair_split",
    age: [2, 5],
    weight: 8,
    mood: "normal",
    text: "你把生日蛋糕按人头分好，特意给独自唱歌的收银员留了最大的那块。",
    effect: { int: 1, spr: 1 }
  },
  {
    id: "evt_lost_key",
    age: [2, 5],
    weight: 8,
    mood: "twist",
    text: "你把钥匙塞进储蓄罐，开锁师傅拿走了罐里一半硬币，留下第一张收费收据。",
    effect: { mny: -1, int: 1 }
  },
  {
    id: "evt_first_race",
    age: [0, 220],
    weight: 8,
    mood: "lucky",
    text: "当年隔着保温箱读天气预报的人都来了。你歪歪扭扭跑过终点，喊的是明天晴！",
    effect: { str: 2, spr: 2 },
    queuedOnly: true
  },
  {
    id: "evt_redeem_ring",
    age: [0, 220],
    weight: 8,
    mood: "lucky",
    text: "当铺要关门了，老板循着当票上的小名找来。那枚婚戒被你亲手戴回家人手上。",
    effect: { mny: 2, spr: 3 },
    queuedOnly: true
  },
  {
    id: "evt_sticker",
    age: [3, 5],
    weight: 8,
    mood: "normal",
    text: "午睡小红花能换饼干，你替不会穿鞋的小孩系鞋带，一下午攒出半个饼干盒。",
    effect: { chr: 1, mny: 1 }
  },
  {
    id: "evt_coal",
    age: [3, 5],
    weight: 8,
    mood: "twist",
    text: "你在新刷的客厅墙上画出完整疏散图。家里罚你擦墙，幼儿园买下了画稿。",
    effect: { int: 1, chr: -1 }
  },
  {
    id: "evt_hospital_cot",
    age: [2, 5],
    weight: 8,
    mood: "crisis",
    text: "高烧住院错过合照，全班把照片上唯一的空凳子贴满退热贴送到床边。",
    effect: { str: -1, mny: -3, spr: -1 }
  },
  {
    id: "evt_wood_ticket",
    age: [1, 5],
    weight: 8,
    mood: "twist",
    text: "你从旧棉被夹层摸出半张电影票。上面的座号，写的是你家还没搬去的门牌。",
    effect: { int: 1 },
    addTags: ["半张票根"],
    next: { delay: 12, eventId: "evt_second_ticket" },
    exclude: { hasEvents: ["evt_wood_ticket"] }
  },
  {
    id: "evt_milk_powder",
    age: [1, 5],
    weight: 8,
    mood: "normal",
    text: "你一闻就拒绝变味奶粉，全楼跟着退货，街道送来的锦旗比你长了一倍。",
    effect: { mny: 1, str: 1 }
  },
  {
    id: "evt_hatchling",
    age: [1, 5],
    weight: 8,
    mood: "lucky",
    text: "赶集买的“恐龙蛋”真孵出只鹅，你跟着它追了两年，跑得比来讨蛋钱的人还快。",
    effect: { spr: 2, str: 1 }
  },
  {
    id: "evt_doll",
    age: [1, 5],
    weight: 8,
    mood: "twist",
    text: "拆了会说话的娃娃找里面的小人，又把录音盒装进门铃，来客被迎宾声吓了一跳。",
    effect: { spr: -1, int: 2 }
  },
  {
    id: "evt_flute",
    age: [1, 5],
    weight: 8,
    mood: "normal",
    text: "托儿所独唱忘词，你用口哨吹到了最后。老师把节目单上你的头衔改成伴奏。",
    effect: { chr: 1, spr: 2 }
  },
  {
    id: "evt_house_fire",
    age: [1, 5],
    weight: 8,
    mood: "crisis",
    text: "老屋水管冻裂淹了半墙，大家临时在浴室吃年饭。你认定全镇只有自家餐厅有浴缸。",
    effect: { mny: -3, str: -1 }
  },
  {
    id: "evt_pawnshop",
    age: [1, 5],
    weight: 8,
    mood: "lucky",
    text: "你一眼认出摊贩混进花生里的石子，家里把省下的钱换成了第一盒彩色积木。",
    effect: { mny: 2, int: 1 },
    include: { maxStats: { mny: 5 } }
  },
  {
    id: "evt_near_miss",
    age: [1, 5],
    weight: 4,
    mood: "crisis",
    text: "走丢那晚你被送到急诊室。第二天，街坊在那口没盖好的旧井上安了第一道护栏。",
    effect: { str: -2, lif: -2 },
    include: { maxStats: { str: 3 } },
    branch: [
      { when: { maxStats: { str: 0 } }, text: "急救车上的灯一直亮到天明。", fatal: true }
    ]
  },
  {
    id: "evt_math_team",
    age: [6, 12],
    weight: 8,
    mood: "lucky",
    text: "奥数赛卷子少印了一页，你另写两种解法交上去，赛后被请去帮老师校题。",
    effect: { int: 3, spr: -1 },
    include: { minStats: { int: 7 } },
    addTags: ["神童"]
  },
  {
    id: "evt_chalk_tax",
    age: [6, 12],
    weight: 8,
    mood: "twist",
    text: "班上的粉笔头被你换成彩色橡皮，班主任宣布征收“黑板税”，小商行当场上市又退市。",
    effect: { mny: 2, chr: -1 }
  },
  {
    id: "evt_locker",
    age: [6, 12],
    weight: 8,
    mood: "normal",
    text: "你给同学出租雨天干燥的储物格，财务课的第一笔坏账是一袋漏汤的包子。",
    effect: { mny: 2, int: 1 },
    routes: ["business", "heir"]
  },
  {
    id: "evt_shoe_wall",
    age: [6, 12],
    weight: 8,
    mood: "crisis",
    text: "球鞋被藏到楼梯顶，你拉着值日生一起去取。值班老师终于记下了每个恶作剧者的名字。",
    effect: { spr: -3, str: -1 },
    next: { delay: 4, eventId: "evt_old_teammate" }
  },
  {
    id: "evt_old_teammate",
    age: [0, 220],
    weight: 8,
    mood: "lucky",
    text: "当年替你守楼梯的人挤过看台递来一双鞋，这回你们一起踏进决赛场。",
    effect: { chr: 2, spr: 3 },
    queuedOnly: true
  },
  {
    id: "evt_robot",
    age: [6, 12],
    weight: 8,
    mood: "twist",
    text: "竞赛机器人上台后径直去收垃圾。你丢了竞速奖，却拿到学校保洁处的第一份订单。",
    effect: { int: 2, mny: -1 },
    branch: [
      { when: { minStats: { int: 9 } }, text: "你把拾物程序开源后，隔壁学校也送来两张订单。", effect: { mny: 2 } }
    ]
  },
  {
    id: "evt_rain_gauge",
    age: [6, 12],
    weight: 25,
    mood: "lucky",
    text: "你拿漏水的搪瓷盆记雨量，校车司机照你的记录绕开积水路口，一个孩子都没迟到。",
    effect: { int: 2, mny: 1 },
    include: { anyTalents: ["umbrella", "radio"] }
  },
  {
    id: "evt_relay",
    age: [6, 12],
    weight: 8,
    mood: "lucky",
    text: "接力棒掉到你脚边，你追上前队交回去，体校教练把你的名字记在两队之间。",
    effect: { str: 3, chr: 1 },
    include: { minStats: { str: 6 } }
  },
  {
    id: "evt_solo_race",
    age: [6, 12],
    weight: 8,
    mood: "crisis",
    text: "班里争第一的跑道上只剩你，校医把脚踝包成粽子，逼你学会第一次弃赛。",
    effect: { str: -2, spr: -1 }
  },
  {
    id: "evt_ration",
    age: [6, 12],
    weight: 8,
    mood: "lucky",
    text: "伙食费只够点白饭，你发起拼菜小队，食堂最后专门留了张八人长桌。",
    effect: { mny: 2, spr: 1 },
    include: { maxStats: { mny: 3 } }
  },
  {
    id: "evt_prank",
    age: [6, 12],
    weight: 8,
    mood: "twist",
    text: "你把午休广播调成鸟叫，生物老师顺势办了盲听赛，校长连一分都没拿到。",
    effect: { chr: -1, int: 2 }
  },
  {
    id: "evt_rescue_purse",
    age: [6, 12],
    weight: 8,
    mood: "normal",
    text: "在车站捡到装着急诊押金的钱包，你花掉午饭钱坐车追上失主。",
    effect: { spr: 2, mny: -1 },
    next: { delay: 14, eventId: "evt_purse_return" },
    exclude: { hasEvents: ["evt_rescue_purse"] }
  },
  {
    id: "evt_purse_return",
    age: [0, 220],
    weight: 8,
    mood: "lucky",
    text: "你那张垫付的车票一直留在失主钱包里。多年后你找工位，对方给你留了把椅子。",
    effect: { mny: 5, str: 1 },
    queuedOnly: true
  },
  {
    id: "evt_second_ticket",
    age: [0, 220],
    weight: 8,
    mood: "twist",
    text: "修电影院时，有人捡到另半张票。两半拼齐，放映员给你看了一场尚未拍摄的电影。",
    effect: { spr: 2, int: 1 },
    queuedOnly: true,
    addTags: ["次元共鸣"]
  },
  {
    id: "evt_drama",
    age: [6, 12],
    weight: 8,
    mood: "lucky",
    text: "树的角色没有台词，你在谢幕时落下三片纸叶子，第二年剧本里多了一句“树说”。",
    effect: { chr: 2, spr: 1 },
    routes: ["stage", "masked"]
  },
  {
    id: "evt_pencil_fund",
    age: [6, 12],
    weight: 8,
    mood: "normal",
    text: "你用一本作业本记下每支借出铅笔的下落，学期末连老师也来登记失物。",
    effect: { int: 1, mny: 1 }
  },
  {
    id: "evt_library_fee",
    age: [6, 12],
    weight: 8,
    mood: "twist",
    text: "图书证超期罚款超过零用钱，你替馆员整理一整架错放的书，认识了十个新世界。",
    effect: { mny: -1, int: 3 }
  },
  {
    id: "evt_dog_school",
    age: [6, 12],
    weight: 8,
    mood: "normal",
    text: "你训练看门狗摇铃叫早，铃响时全家跑步上学。一个学期后，先瘦下来的是看门大爷。",
    effect: { str: 1, spr: 2 }
  },
  {
    id: "evt_bully_letter",
    age: [6, 12],
    weight: 8,
    mood: "crisis",
    text: "手写班报遭人撕掉，你把碎片一张张拼回公告栏，第二天有人在背面写下证词。",
    effect: { spr: -2, chr: 1 },
    addTags: ["敢于发声"]
  },
  {
    id: "evt_market_magic",
    age: [6, 12],
    weight: 8,
    mood: "twist",
    text: "旧魔法棒点亮了全街坏掉的路灯，你从此每天放学巡街，书包里多了件反光斗篷。",
    effect: { str: 8, spr: 2 },
    queuedOnly: true,
    addTags: ["街头魔法使"],
    next: { delay: 5, eventId: "evt_wand_duel" }
  },
  {
    id: "evt_wand_duel",
    age: [6, 12],
    weight: 8,
    mood: "crisis",
    text: "另一条街的魔法使发来切磋帖。斗篷绞进旋转舞台，你的巡演差点在这一晚谢幕。",
    effect: { str: -3, lif: -3 },
    queuedOnly: true,
    branch: [
      { when: { maxStats: { str: 7 } }, text: "舞台的保护结界熄灭，镜头在翻滚中脱了焦。", fatal: true }
    ]
  },
  {
    id: "evt_wand_retire",
    age: [6, 12],
    weight: 8,
    mood: "twist",
    text: "二十岁生日，魔法棒只剩手电筒功能。你把斗篷缝成书包，交给下一位夜班巡街人。",
    effect: { str: -2, spr: 3 },
    queuedOnly: true,
    removeTags: ["街头魔法使"],
    addTags: ["魔法退休生"]
  },
  {
    id: "evt_lotus",
    age: [6, 12],
    weight: 8,
    mood: "twist",
    text: "你在晨读时听见墙里的第三声回音，体育馆施工图上恰好少画了一间屋。",
    effect: { int: 2, spr: -1 },
    include: { anyTalents: ["night-cultivator", "night-shift", "moon"] },
    addTags: ["摸到灵气"]
  },
  {
    id: "evt_spring_fair",
    age: [6, 12],
    weight: 8,
    mood: "crisis",
    text: "你囤了一书包校徽等校庆涨价，新校长第二天宣布换标，全班都收到了你的旧徽章。",
    effect: { mny: -2, spr: -1 }
  },
  {
    id: "evt_antique_book",
    age: [6, 12],
    weight: 8,
    mood: "lucky",
    text: "义卖会上买到一本倒装的字典，印刷厂来换书时发现你已标完全部错页。",
    effect: { int: 2, mny: 1 }
  },
  {
    id: "evt_pledge",
    age: [6, 12],
    weight: 8,
    mood: "normal",
    text: "体育课没人愿意当守门员，你背着两只洗碗手套上场，第一颗球正中掌心。",
    effect: { str: 1, chr: 1 }
  },
  {
    id: "evt_pond_sketch",
    age: [6, 12],
    weight: 8,
    mood: "twist",
    text: "画的校园地图被说厕所太大。校长拿它疏散演习，全校第一次没人走错出口。",
    effect: { int: 2, chr: 1 }
  },
  {
    id: "evt_bread_sale",
    age: [6, 12],
    weight: 8,
    mood: "lucky",
    text: "烘焙课把面团捏成校舍的小模型，校友把图书馆一口买下，留下够全班春游的钱。",
    effect: { mny: 2, spr: 1 },
    routes: ["kitchen", "food"]
  },
  {
    id: "evt_music_fee",
    age: [6, 12],
    weight: 8,
    mood: "crisis",
    text: "为学琴你放弃新球鞋，老师听见你拿旧鞋盒打拍子，把你调去了乐队的鼓位。",
    effect: { mny: -2, spr: 2 }
  },
  {
    id: "evt_mirror",
    age: [13, 18],
    weight: 8,
    mood: "twist",
    text: "暑假回来，连门卫都让你登记访客。你拿小学照片做证，被同学推选去拍招生海报。",
    effect: { chr: 3, spr: -1 }
  },
  {
    id: "evt_brace",
    age: [13, 18],
    weight: 8,
    mood: "crisis",
    text: "戴上牙套的第一天有人叫你铁嘴，你用牙套弹出两声和弦，把绰号当成了乐队名。",
    effect: { chr: -2, spr: 2 }
  },
  {
    id: "evt_exam_swap",
    age: [13, 18],
    weight: 8,
    mood: "crisis",
    text: "考场座号临时换过，你在门外看见自己名字的最后一秒，交卷时手心还捏着旧准考证。",
    effect: { int: -1, spr: -3 }
  },
  {
    id: "evt_exam_quiet",
    age: [13, 18],
    weight: 8,
    mood: "lucky",
    text: "考场停电，旁边有人急哭了。你把公式念成节拍稳住呼吸，交卷铃才想起来害怕。",
    effect: { int: 3, spr: 1 },
    include: { minStats: { int: 7 } }
  },
  {
    id: "evt_chorus",
    age: [13, 18],
    weight: 8,
    mood: "lucky",
    text: "校庆告白话筒接错到操场广播，对方跑去广播站，用同一支话筒说了“听见了”。",
    effect: { chr: 2, spr: 2 },
    addTags: ["热恋中"],
    include: { notTags: ["热恋中"] }
  },
  {
    id: "evt_valentine",
    age: [13, 18],
    weight: 8,
    mood: "crisis",
    text: "写好的情书夹进了公开传阅的错题本，你收回本子时，整整齐齐多了一页匿名安慰。",
    effect: { spr: -3, chr: -1 }
  },
  {
    id: "evt_bankruptcy_home",
    age: [13, 18],
    weight: 8,
    mood: "crisis",
    text: "放学发现家里的店贴上封条，今晚的数学作业是算清还能交几个月房租。",
    effect: { mny: -7, spr: -2 },
    include: { minStats: { mny: 3 } },
    addTags: ["家道中落"],
    next: { delay: 7, eventId: "evt_old_counter" }
  },
  {
    id: "evt_old_counter",
    age: [0, 220],
    weight: 8,
    mood: "twist",
    text: "倒闭旧店的木柜被拍卖，你认出柜背的欠条，和当年的供货商重开了一扇小窗。",
    effect: { mny: 4, int: 2 },
    queuedOnly: true
  },
  {
    id: "evt_demolition",
    age: [13, 18],
    weight: 8,
    mood: "lucky",
    text: "小院的拆迁红线穿过鸡窝，家里一夜住进电梯房，公鸡成了整栋楼最准的闹钟。",
    effect: { mny: 9, spr: 2 },
    include: { maxStats: { mny: 6 } },
    addTags: ["暴富新贵"],
    exclude: { hasEvents: ["evt_demolition"] }
  },
  {
    id: "evt_scholarship",
    age: [13, 18],
    weight: 8,
    mood: "lucky",
    text: "奖学金到账前你一直用图书馆的灯。领证那天，你多印了一张给晚班馆员。",
    effect: { mny: 3, int: 2 },
    include: { minStats: { int: 6 }, maxStats: { mny: 6 } }
  },
  {
    id: "evt_sprint",
    age: [13, 18],
    weight: 8,
    mood: "lucky",
    text: "运动会上跑错道仍破了纪录，裁判吹哨取消名次，省队教练却把你留了下来。",
    effect: { str: 3, chr: 1 }
  },
  {
    id: "evt_cast",
    age: [13, 18],
    weight: 8,
    mood: "twist",
    text: "骨折不能跑操，你替同桌画训练计划，被照表执行的校队破了三项纪录。",
    effect: { int: 1, str: -2 },
    next: { delay: 8, eventId: "evt_coach_note" }
  },
  {
    id: "evt_coach_note",
    age: [0, 220],
    weight: 8,
    mood: "lucky",
    text: "当年被你画过训练表的队长退役，邀你一起给街道运动场开第一堂课。",
    effect: { mny: 3, str: 2 },
    queuedOnly: true
  },
  {
    id: "evt_vintage",
    age: [13, 18],
    weight: 8,
    mood: "normal",
    text: "你低价盘下校服换代的库存，染成黑色卖给街舞社，班主任认出了胸口的校徽轮廓。",
    effect: { mny: 3, chr: -1 },
    routes: ["business", "masked"]
  },
  {
    id: "evt_lab",
    age: [13, 18],
    weight: 8,
    mood: "twist",
    text: "科学赛规定材料费不能过百，你的天平只用两根筷子，却秤出了评委口袋里的硬币差额。",
    effect: { int: 3, mny: -1 }
  },
  {
    id: "evt_soundtrack",
    age: [13, 18],
    weight: 8,
    mood: "lucky",
    text: "偷偷给学校默片配乐，配到校长摔跤时乐器全停，礼堂掌声盖过了片尾字幕。",
    effect: { spr: 2, chr: 2 },
    routes: ["stage", "echo"]
  },
  {
    id: "evt_soup_stall",
    age: [13, 18],
    weight: 8,
    mood: "crisis",
    text: "第一次夜市摆摊只卖出一碗面。隔天你逐户试吃才发现，整条街要的是清汤。",
    effect: { mny: -2, str: 2 },
    routes: ["food", "kitchen"]
  },
  {
    id: "evt_adoption",
    age: [13, 18],
    weight: 8,
    mood: "normal",
    text: "同桌转学留下不会开花的仙人掌，班里赌它活不过期末，你拿它赢回一整套教辅。",
    effect: { spr: 2, mny: -1 }
  },
  {
    id: "evt_sleep_debt",
    age: [13, 18],
    weight: 8,
    mood: "crisis",
    text: "你用三个凌晨换来年级榜上一格名次。体检单比榜单先贴出，上面也有你的名字。",
    effect: { spr: -2, lif: -2, int: 1 },
    include: { minStats: { int: 5 } }
  },
  {
    id: "evt_parent_meet",
    age: [13, 18],
    weight: 8,
    mood: "twist",
    text: "替出差的家长参加家委会，投票时你举手给自己班争到了放学后开排练室的权利。",
    effect: { chr: 2, spr: -1 }
  },
  {
    id: "evt_cross_country",
    age: [13, 18],
    weight: 8,
    mood: "normal",
    text: "越野赛走错路绕回起点，你干脆当领跑员，把最后一名稳稳送过终点线。",
    effect: { str: 2, spr: 1 }
  },
  {
    id: "evt_mirror_talk",
    age: [13, 18],
    weight: 8,
    mood: "crisis",
    text: "镜子里的人晚了半拍才开口，把你明天的错题念得一字不差。你整夜不敢再开灯。",
    effect: { spr: -3, int: 2 },
    include: { anyTalents: ["cthulhu-whisper", "echo", "cinema"] },
    addTags: ["次元共鸣"]
  },
  {
    id: "evt_inherit_letter",
    age: [13, 18],
    weight: 8,
    mood: "lucky",
    text: "远亲送的寄存柜钥匙只能开一个空柜，你把柜门当广告位租出，赚到第一笔租金。",
    effect: { mny: 3, chr: 1 },
    routes: ["heir"]
  },
  {
    id: "evt_locker_band",
    age: [13, 18],
    weight: 8,
    mood: "twist",
    text: "你躲进储物间练歌，隔壁消防演习把你请上全校直播，真音竟比排练好听。",
    effect: { chr: 2, str: -1 },
    routes: ["masked", "stage"]
  },
  {
    id: "evt_debate",
    age: [13, 18],
    weight: 8,
    mood: "lucky",
    text: "辩论赛抽到自己最反对的立场，你访问食堂阿姨三天，上台说服的第一个人是自己。",
    effect: { int: 2, chr: 1 }
  },
  {
    id: "evt_detention",
    age: [13, 18],
    weight: 8,
    mood: "crisis",
    text: "替朋友承认打碎窗户，被罚做了整月值日。最后一天真凶带着半份赔款来陪你扫地。",
    effect: { spr: -2, mny: -1 }
  },
  {
    id: "evt_raft",
    age: [13, 18],
    weight: 8,
    mood: "normal",
    text: "暴雨淹到校门，你用社团做的水位尺帮司机挪车，期末物理卷里多了一道真题。",
    effect: { str: 1, int: 1 }
  },
  {
    id: "evt_admit",
    age: [17, 18],
    weight: 8,
    mood: "twist",
    text: "志愿表上填错的专业来电面试，你临时借来一本入门书，念到凌晨竟没舍得放下。",
    effect: { spr: 2, int: 1 }
  },
  {
    id: "evt_shadow_play",
    age: [13, 18],
    weight: 8,
    mood: "lucky",
    text: "学校礼堂停电，你借两束手电演完压轴的影戏，班费从此多了一笔巡演收入。",
    effect: { chr: 2, mny: 1 }
  },
  {
    id: "evt_track_captain",
    age: [13, 18],
    weight: 8,
    mood: "normal",
    text: "你每天给田径队记圈，终于被叫去跑了一趟；原来替大家追丢掉的接力棒早已练够里程。",
    effect: { str: 2, spr: 1 }
  },
  {
    id: "evt_clock_in",
    age: [19, 29],
    weight: 8,
    mood: "crisis",
    text: "你领到第一张加班餐券，月底才发现它只在店家打烊后生效。工资涨了，夜里开始听见工牌响。",
    effect: { mny: 3, spr: -3, lif: -2 },
    addTags: ["996社畜"],
    include: { notTags: ["996社畜"] }
  },
  {
    id: "evt_overtime_collapse",
    age: [19, 29],
    weight: 8,
    mood: "crisis",
    text: "工位忽然向一侧倾斜，等你醒来，手机里还挂着“正在输入周报”的状态。",
    effect: { str: -4, spr: -4, lif: -5 },
    include: { hasTags: ["996社畜"] },
    addTags: ["住院经历"],
    next: { delay: 6, eventId: "evt_health_review" },
    exclude: { hasEvents: ["evt_overtime_collapse"] },
    branch: [
      { when: { minStats: { mny: 14 } }, text: "隔壁床的病友听你讲完方案，出院时成了项目合伙人。", effect: { mny: 5, spr: 3 } },
      { when: { maxStats: { str: 0 } }, text: "监护屏上的光点忽然暗了下去。", fatal: true }
    ]
  },
  {
    id: "evt_health_review",
    age: [0, 220],
    weight: 8,
    mood: "twist",
    text: "六年前的急诊护士认出你，只问了一句现在几点睡。你退了夜班群，把复诊日写进年历。",
    effect: { mny: -2, str: 2, lif: 3 },
    queuedOnly: true,
    removeTags: ["996社畜"]
  },
  {
    id: "evt_market_bell",
    age: [19, 29],
    weight: 8,
    mood: "lucky",
    text: "你把旧菜摊搬到写字楼门口，第一天被物业赶走，第二天被请回去承包员工午餐。",
    effect: { mny: 9, spr: 2 },
    addTags: ["暴富新贵"],
    routes: ["business", "food"]
  },
  {
    id: "evt_leverage",
    age: [19, 29],
    weight: 8,
    mood: "crisis",
    text: "半夜盯盘时你还在算要买几套房，天亮后第一通电话来自催缴房租的房东。",
    effect: { mny: -12, spr: -4 },
    include: { minStats: { mny: 4 } },
    addTags: ["爆仓经历"],
    exclude: { hasEvents: ["evt_leverage"] },
    branch: [
      { when: { maxStats: { mny: -3 } }, text: "你把欠条逐一贴在桌上；桌面终于比账户满了。", addTags: ["负债累累"], effect: { spr: -1 } }
    ]
  },
  {
    id: "evt_inherit_debt",
    age: [19, 29],
    weight: 8,
    mood: "twist",
    text: "合伙人的“独门配方”只有一张赊账单。你把原料逐包退回，买到商学院没教的一课。",
    effect: { mny: -4, int: 2 }
  },
  {
    id: "evt_first_love",
    age: [19, 29],
    weight: 8,
    mood: "lucky",
    text: "为躲末班公交上的暴雨，你和邻座在终点吃了两碗面，后来两张月票总是一起续费。",
    effect: { spr: 4, chr: 1 },
    addTags: ["热恋中"],
    include: { notTags: ["热恋中"] }
  },
  {
    id: "evt_broken_key",
    age: [19, 29],
    weight: 8,
    mood: "crisis",
    text: "同居的钥匙被放在鞋柜上，对方只带走自己的碗。你把另一只碗装进纸箱，重新找房。",
    effect: { spr: -5, mny: -2 },
    include: { hasTags: ["热恋中"] },
    removeTags: ["热恋中"],
    addTags: ["心碎"]
  },
  {
    id: "evt_crypto_gift",
    age: [19, 29],
    weight: 25,
    mood: "twist",
    text: "你忘记密码的账户意外找回，卖出那天刚好够还学贷。第二天的价格让你主动关了行情软件。",
    effect: { mny: 8, spr: -2 },
    include: { anyTalents: ["crypto-yolo"] }
  },
  {
    id: "evt_ghost_shift",
    age: [19, 29],
    weight: 28,
    mood: "crisis",
    text: "空会议室的投影替你讲完方案，最后一页写着你没说出口的秘密。老板要求下次继续保持。",
    effect: { spr: -4, int: 4 },
    include: { anyTalents: ["cthulhu-whisper"] }
  },
  {
    id: "evt_stall_magic",
    age: [19, 29],
    weight: 8,
    mood: "lucky",
    text: "试吃摊前无人排队，你拿锅盖敲出曲子，第一批顾客以为是在买演出票。",
    effect: { chr: 3, mny: 3 },
    routes: ["kitchen", "food"]
  },
  {
    id: "evt_mask_leak",
    age: [19, 29],
    weight: 8,
    mood: "twist",
    text: "蒙面演出最红的一段，是你蹲下捡掉落的头套。第二天全网都学会了这个谢幕动作。",
    effect: { chr: 5, spr: -3 },
    routes: ["masked", "stage"],
    addTags: ["全网黑红"]
  },
  {
    id: "evt_rental",
    age: [19, 29],
    weight: 8,
    mood: "crisis",
    text: "退租那天房东说阳光晒淡了墙色也要扣钱。你在合同反面逐字反驳，等到天黑才拿回一半。",
    effect: { mny: -4, spr: -2 }
  },
  {
    id: "evt_ticket_app",
    age: [19, 29],
    weight: 8,
    mood: "normal",
    text: "写的抢末班车提醒程序先救了值夜班的同事，几个月后，公交站牌多出你设计的那一列。",
    effect: { int: 2, mny: 2 }
  },
  {
    id: "evt_barter",
    age: [19, 29],
    weight: 8,
    mood: "twist",
    text: "公司用十箱马克杯抵奖金，你带去陶艺展换了摊位，居然卖得比打卡更快。",
    effect: { mny: 3, int: 1 }
  },
  {
    id: "evt_injury",
    age: [19, 29],
    weight: 8,
    mood: "crisis",
    text: "仓库的货架歪了一下，你替同事挡了箱子，工伤回访时才发现没人给临时工买保险。",
    effect: { str: -3, lif: -3, mny: -2 },
    addTags: ["住院经历"]
  },
  {
    id: "evt_grant",
    age: [19, 29],
    weight: 8,
    mood: "lucky",
    text: "你写遍所有被拒的项目名才抽到最后一张面试号。评委记住了你对失败成本的算法。",
    effect: { mny: 4, int: 2 },
    include: { minStats: { int: 8 } }
  },
  {
    id: "evt_cofound",
    age: [19, 29],
    weight: 8,
    mood: "twist",
    text: "辞掉工位和朋友盘下一间小店，招牌上两个人的名字写反了，你们决定先赚钱再改。",
    effect: { mny: -3, spr: 2 },
    addTags: ["自营摊主"],
    removeTags: ["996社畜"]
  },
  {
    id: "evt_curtain_call",
    age: [19, 29],
    weight: 8,
    mood: "lucky",
    text: "合租的五个人都收到裁员信，你们把最后一顿外卖拍成短剧，播放分成够交了下月房租。",
    effect: { chr: 2, spr: 3 }
  },
  {
    id: "evt_pyramid",
    age: [19, 29],
    weight: 8,
    mood: "crisis",
    text: "“保证分红”的项目连门牌都租来的。你带着转账单报案，在办事大厅遇见宣传片里的导师。",
    effect: { mny: -6, spr: -2 }
  },
  {
    id: "evt_freelance",
    age: [19, 29],
    weight: 8,
    mood: "normal",
    text: "第一次对免费试稿说了不。客户走掉三位，第四位照报价付款，你终于有个用得上的价目表。",
    effect: { int: 2, spr: 2 }
  },
  {
    id: "evt_debt_supper",
    age: [19, 29],
    weight: 8,
    mood: "lucky",
    text: "催债人看上你摊上的卤菜，连吃七晚，临走介绍了整队夜班工人的订餐单。",
    effect: { mny: 3, spr: 2 },
    include: { maxStats: { mny: -1 } }
  },
  {
    id: "evt_hospital_date",
    age: [19, 29],
    weight: 8,
    mood: "normal",
    text: "对象把约会地点约在体检中心，等报告时两人打完三局牌，你第一次把复查排在加班之前。",
    effect: { spr: 3, str: 1 },
    include: { hasTags: ["热恋中"] }
  },
  {
    id: "evt_rain_camera",
    age: [19, 29],
    weight: 8,
    mood: "twist",
    text: "替婚礼掌镜遇上停电，你拍下宾客举手机照亮台阶的那一刻。新人的朋友排队预订雨天档。",
    effect: { mny: 2, chr: 2 }
  },
  {
    id: "evt_paper_resume",
    age: [19, 29],
    weight: 8,
    mood: "lucky",
    text: "面试官说你简历留白太多，你当场画出三个月送餐的路线图，物流组要走了那张纸。",
    effect: { int: 2, mny: 2 }
  },
  {
    id: "evt_name_tag",
    age: [19, 29],
    weight: 8,
    mood: "crisis",
    text: "项目奖杯上的名字唯独漏了你。庆功宴上，你把自己做的版本记录投到了大屏幕。",
    effect: { spr: -3, chr: -1 },
    addTags: ["敢于发声"]
  },
  {
    id: "evt_blind_tasting",
    age: [19, 29],
    weight: 8,
    mood: "lucky",
    text: "试菜时你吃光评委嫌辣的那锅汤，直播里一声“再来点面”救活了街尾的老店。",
    effect: { mny: 3, str: 1 },
    include: { anyTalents: ["iron-stomach", "night-grill", "test-kitchen"] }
  },
  {
    id: "evt_mountain_mail",
    age: [19, 29],
    weight: 8,
    mood: "twist",
    text: "徒步遇见山中邮差，你替他背完最后一袋信。三个月后收到回信，信封上的邮戳足有一百岁。",
    effect: { lif: 3, spr: 1 },
    routes: ["hermit", "immortal"]
  },
  {
    id: "evt_flatmate",
    age: [19, 29],
    weight: 8,
    mood: "normal",
    text: "室友们把共用电器逐件署名，合租解散那天账本上只剩一条未结清的“欢迎回家”。",
    effect: { mny: 2, spr: 1 }
  },
  {
    id: "evt_salary",
    age: [19, 29],
    weight: 8,
    mood: "lucky",
    text: "第一次谈涨薪，你打印出别人从不结算的值班表，开完会整个小组收到了补发通知。",
    effect: { mny: 4, spr: 1 },
    include: { hasTags: ["996社畜"] }
  },
  {
    id: "evt_radio_pitch",
    age: [19, 29],
    weight: 8,
    mood: "twist",
    text: "直播开场忘关后台麦，观众先听见你给自己加油。粉丝把这句当成固定片头。",
    effect: { chr: 3, spr: -1 },
    routes: ["masked", "stage"]
  },
  {
    id: "evt_tin_roof",
    age: [19, 29],
    weight: 8,
    mood: "crisis",
    text: "工作室的铁皮房顶被台风掀开，订单淋坏一半，你们抱着剩下的一半去邻居家交货。",
    effect: { str: -2, mny: -2 }
  },
  {
    id: "evt_hesitation",
    age: [19, 29],
    weight: 8,
    mood: "normal",
    text: "跳槽邮件在草稿箱里躺了一宿，你删掉致歉那一段，按发送后睡了入职以来第一个午觉。",
    effect: { spr: 2, lif: 1 },
    removeTags: ["996社畜"]
  },
  {
    id: "evt_till_balance",
    age: [19, 29],
    weight: 8,
    mood: "lucky",
    text: "收银机多出几块钱，你逐单核查找出小数取整的旧错误，店主请你把整条街的机器都修了。",
    effect: { mny: 3, int: 1 }
  },
  {
    id: "evt_rainy_audition",
    age: [19, 29],
    weight: 8,
    mood: "crisis",
    text: "试镜日你带着湿透的台本赶到，角色已经定了。化妆师却记下了你画在纸角的分镜。",
    effect: { str: -2, spr: 2 }
  },
  {
    id: "evt_layoff",
    age: [33, 43],
    weight: 8,
    mood: "crisis",
    text: "轮到你签离职单，行政才发现群公告还写着“入职十周年快乐”。你把那张截图存成了收据。",
    effect: { mny: -6, spr: -3 },
    removeTags: ["996社畜"],
    addTags: ["待业中"],
    next: { delay: 3, eventId: "evt_old_desk" }
  },
  {
    id: "evt_old_desk",
    age: [0, 220],
    weight: 8,
    mood: "lucky",
    text: "三年前你搬走的工位成了公司陈列品，而你回公司那天，戴的是客户的访客证。",
    effect: { mny: 4, spr: 3 },
    queuedOnly: true,
    removeTags: ["待业中"]
  },
  {
    id: "evt_overwork",
    age: [30, 55],
    weight: 8,
    mood: "crisis",
    text: "等红灯时你睡着了，被路人送进医院。医生看过打卡记录，把病假直接开到了下个月。",
    effect: { str: -4, spr: -3, lif: -5 },
    include: { hasTags: ["996社畜"] },
    addTags: ["顽疾缠身"],
    next: { delay: 4, eventId: "evt_ward_friend" },
    exclude: { hasEvents: ["evt_overwork"] }
  },
  {
    id: "evt_ward_friend",
    age: [0, 220],
    weight: 8,
    mood: "lucky",
    text: "同病房的人出院后组了个按时吃饭的群，卖便当的你意外成了唯一允许发广告的成员。",
    effect: { str: 2, spr: 2, mny: 2 },
    queuedOnly: true
  },
  {
    id: "evt_flood",
    age: [30, 55],
    weight: 8,
    mood: "crisis",
    text: "积水淹过货仓的最后一排纸箱，你从泥里捞起账本，按没化开的签名逐户补发货。",
    effect: { mny: -7, str: -1 },
    routes: ["business", "heir", "food"]
  },
  {
    id: "evt_syndicate",
    age: [30, 55],
    weight: 8,
    mood: "lucky",
    text: "你把散摊的进货量写成同一张订单，供应商终于肯降价。街坊拿第一笔差价给秤换了电池。",
    effect: { mny: 7, spr: 2 },
    routes: ["business", "food"]
  },
  {
    id: "evt_diagnosis",
    age: [30, 55],
    weight: 8,
    mood: "crisis",
    text: "体检时那个不起眼的阴影终于被叫出了名字。你把下季度的行程划掉一半，给治疗腾出位置。",
    effect: { str: -3, lif: -5, spr: -2 },
    addTags: ["顽疾缠身"],
    exclude: { hasEvents: ["evt_diagnosis"] },
    branch: [
      { when: { minStats: { mny: 18 } }, text: "手里的积蓄够你停工治疗，病友帮你找到了第一本康复手册。", effect: { mny: -4, lif: 3, str: 2 } }
    ]
  },
  {
    id: "evt_recovery",
    age: [30, 55],
    weight: 8,
    mood: "lucky",
    text: "重返诊室时你带来一摞散步记录。医生划掉一个长期用药项，还借去了那张无台阶的路线图。",
    effect: { str: 3, lif: 4, mny: -3 },
    include: { hasTags: ["顽疾缠身"] },
    removeTags: ["顽疾缠身"]
  },
  {
    id: "evt_blacklist",
    age: [30, 55],
    weight: 8,
    mood: "crisis",
    text: "被剪成五秒的视频登上热榜，一整天没人肯点开原片。你关了消息，带着原始胶卷去见记者。",
    effect: { chr: -3, spr: -3 },
    addTags: ["全网黑红"],
    next: { delay: 2, eventId: "evt_uncut" },
    exclude: { hasEvents: ["evt_blacklist"] }
  },
  {
    id: "evt_uncut",
    age: [0, 220],
    weight: 8,
    mood: "twist",
    text: "当年的记者播出未剪的十分钟。热搜已经冷了，认出你的人这回走过来握了握手。",
    effect: { chr: 4, spr: 2 },
    queuedOnly: true,
    removeTags: ["全网黑红"]
  },
  {
    id: "evt_silver_merger",
    age: [30, 55],
    weight: 8,
    mood: "twist",
    text: "收购合同写着店名必须改。你拿到了第一笔大钱，也亲手拆下挂了十年的旧招牌。",
    effect: { mny: 6, spr: -3 },
    include: { minStats: { mny: 8 } }
  },
  {
    id: "evt_old_loan",
    age: [30, 55],
    weight: 8,
    mood: "lucky",
    text: "多年以前借出去的一篮工具回来了，里面还有对方装修队的第一份分包合同。",
    effect: { mny: 5, spr: 1 }
  },
  {
    id: "evt_cookoff",
    age: [30, 55],
    weight: 8,
    mood: "lucky",
    text: "厨艺擂台上你把烧焦的锅底命名为“雷雨前夜”，评委要了第二盘，还带走了锅。",
    effect: { mny: 4, chr: 3 },
    routes: ["kitchen"]
  },
  {
    id: "evt_sibling",
    age: [30, 55],
    weight: 8,
    mood: "twist",
    text: "家人开店缺钱，这回你没有直接转账，而是每晚下班去替一小时班。三个月后菜单多了你的名字。",
    effect: { mny: -3, spr: 3 }
  },
  {
    id: "evt_old_stage",
    age: [30, 55],
    weight: 8,
    mood: "lucky",
    text: "巡演大巴开不进老街，你把器材一件件往里背；首场观众里有人仍戴着你当年的纸袋头套。",
    effect: { chr: 3, spr: 2 },
    routes: ["stage", "masked"]
  },
  {
    id: "evt_lockers",
    age: [30, 55],
    weight: 8,
    mood: "twist",
    text: "寄存柜流转账目看似一团乱，你给每把钥匙配了颜色，遗产执行人终于承认你比锁匠管用。",
    effect: { mny: 5, int: 2 },
    routes: ["heir"]
  },
  {
    id: "evt_contract_fine",
    age: [30, 55],
    weight: 8,
    mood: "crisis",
    text: "一个漏写的交付日期让你补了整年利息。从此工作室盖章前，所有人都得把日历念出声。",
    effect: { mny: -5, int: 2 }
  },
  {
    id: "evt_roadshow",
    age: [30, 55],
    weight: 8,
    mood: "lucky",
    text: "投资人嫌演示太抽象，你拎着修好的旧泵走到楼下，喷泉一响，对方先脱鞋再签字。",
    effect: { int: 2, mny: 4 },
    include: { minStats: { int: 8 } }
  },
  {
    id: "evt_sandwich",
    age: [30, 55],
    weight: 8,
    mood: "crisis",
    text: "白天陪家人候诊，晚上给孩子检查作业，你手机里的“我的预约”连续往后挪了三次。",
    effect: { spr: -3, str: -1 }
  },
  {
    id: "evt_foster",
    age: [30, 55],
    weight: 8,
    mood: "normal",
    text: "你把空房间给一名异地实习生住，冰箱上第一次贴了两个人的水电账单和互不相同的休息日。",
    effect: { spr: 3, mny: -2 }
  },
  {
    id: "evt_second_exam",
    age: [30, 55],
    weight: 8,
    mood: "twist",
    text: "再进考场时监考员叫你家长，你亮出准考证，考完和门口等你的孩子交换了错题本。",
    effect: { int: 4, mny: -2 }
  },
  {
    id: "evt_night_school",
    age: [30, 55],
    weight: 8,
    mood: "lucky",
    text: "夜校规定每人教一次最拿手的事。你教大家写讨薪信，下一周教室挤得要添三排椅子。",
    effect: { int: 2, spr: 2 },
    include: { maxStats: { mny: 6 } },
    branch: [
      { when: { hasTags: ["敢于发声"] }, text: "当年读过你班报的人捧来一盒新粉笔，坐在了第一排。", effect: { spr: 2, chr: 2 } }
    ]
  },
  {
    id: "evt_landlord",
    age: [30, 55],
    weight: 8,
    mood: "crisis",
    text: "店租涨幅比销量快了一倍，你把菜单搬上自行车后座，从此没有固定门牌，熟客照样认铃。",
    effect: { mny: -4, spr: -1 },
    addTags: ["流动摊主"]
  },
  {
    id: "evt_mortgage",
    age: [30, 55],
    weight: 8,
    mood: "normal",
    text: "提前还掉第一小笔贷款，到账短信短得只占一行。你还是打印出来，贴在门背后量身高的刻痕旁。",
    effect: { mny: -3, spr: 3 },
    include: { minStats: { mny: 4 } }
  },
  {
    id: "evt_mutual_aid",
    age: [30, 55],
    weight: 8,
    mood: "lucky",
    text: "邻居们轮班陪诊，你排的表救了两次忘带证件的人。轮到你生病时，表上每个空格都有人签。",
    effect: { spr: 3, lif: 2 }
  },
  {
    id: "evt_tape",
    age: [30, 55],
    weight: 8,
    mood: "twist",
    text: "你修复的家庭录像里多了一间陌生客厅；另一边的人也在修一盘写着你地址的录像带。",
    effect: { int: 2, spr: 2 },
    routes: ["echo"],
    addTags: ["次元共鸣"]
  },
  {
    id: "evt_roof",
    age: [30, 55],
    weight: 8,
    mood: "twist",
    text: "楼顶避雷针响了三下，你认出这是少年时墙里的节拍。物业次日收到一张写着“请勿拆阵”的报修单。",
    effect: { int: 3, lif: 3 },
    routes: ["immortal"],
    addTags: ["摸到灵气"]
  },
  {
    id: "evt_thief",
    age: [30, 55],
    weight: 8,
    mood: "crisis",
    text: "小店遭窃，监控拍得最清楚的是你在柜台打瞌睡。保险员批准赔付，也递来附近体检中心的名片。",
    effect: { mny: -4, chr: -1 }
  },
  {
    id: "evt_lottery",
    age: [30, 55],
    weight: 8,
    mood: "lucky",
    text: "义卖抽中的大奖是一台冷柜，你没法抬回家，于是和街坊合开了全巷第一间共享冷库。",
    effect: { mny: 6, spr: 1 }
  },
  {
    id: "evt_soup_return",
    age: [30, 55],
    weight: 8,
    mood: "lucky",
    text: "当年靠你的一碗饭撑过试用期的客人回来，带来全厂的团餐合同。章盖在洗干净的油渍旁边。",
    effect: { mny: 4, spr: 2 },
    routes: ["food", "kitchen"]
  },
  {
    id: "evt_closed_bridge",
    age: [30, 55],
    weight: 8,
    mood: "crisis",
    text: "连续几周绕路进货，肩膀先撑不住了。康复师让你把小车的把手换到另一边。",
    effect: { str: -2, lif: -2 }
  },
  {
    id: "evt_community",
    age: [30, 55],
    weight: 8,
    mood: "normal",
    text: "议事会上人人抢话，你把发言时间刻上厨房沙漏，一件拖了两年的事竟在沙落完前通过了。",
    effect: { chr: 2, int: 1 }
  },
  {
    id: "evt_guarantee",
    age: [30, 55],
    weight: 8,
    mood: "crisis",
    text: "替亲友作保的签名从柜子里翻出来，借款人早换了电话。你把最常用的车钥匙交给了评估员。",
    effect: { mny: -8, spr: -2 },
    include: { minStats: { mny: 4 } }
  },
  {
    id: "evt_self_publish",
    age: [30, 55],
    weight: 8,
    mood: "twist",
    text: "出版社退回书稿，你在洗衣店旁自印五十本。头一位读者买走两本，说一本得留给当年的自己。",
    effect: { mny: -2, chr: 3 }
  },
  {
    id: "evt_quiet_prize",
    age: [30, 55],
    weight: 8,
    mood: "lucky",
    text: "平时没人注意的流程被评了奖，你登台时请来夜班清洁工，因为字典上那句英文是她替你查的。",
    effect: { chr: 3, mny: 3 }
  },
  {
    id: "evt_sleep_coop",
    age: [30, 55],
    weight: 8,
    mood: "normal",
    text: "几个朋友轮流替彼此看店，好让每家每周歇半天。你终于知道巷口的早市几点散。",
    effect: { spr: 2, lif: 2 },
    removeTags: ["996社畜"]
  },
  {
    id: "evt_teach_repair",
    age: [30, 55],
    weight: 8,
    mood: "lucky",
    text: "旧厂拆迁前，你抢救出一本维修手册，带着它给三个班的学徒讲完最后一台机器。",
    effect: { int: 2, mny: 2 }
  },
  {
    id: "evt_marriage_council",
    age: [30, 55],
    weight: 8,
    mood: "twist",
    text: "你和伴侣把争吵的家务逐项标价，算到凌晨才发现两个人都给自己开了远低于市价的工钱。",
    effect: { spr: 2, mny: -1 },
    include: { hasTags: ["热恋中"] }
  },
  {
    id: "evt_disabled_lift",
    age: [30, 55],
    weight: 8,
    mood: "normal",
    text: "你推动给办公楼装坡道，第一个推车过去的竟是当年反对预算的总监，他手上提着新生儿的包。",
    effect: { str: 1, chr: 2 }
  },
  {
    id: "evt_pension",
    age: [56, 99],
    weight: 8,
    mood: "crisis",
    text: "号称能翻倍的养老预存卡突然停兑，你在空店门口遇见半个舞蹈队，大家合借一支笔登记追回款。",
    effect: { mny: -5, spr: -2 },
    next: { delay: 3, eventId: "evt_pension_return" },
    exclude: { hasEvents: ["evt_pension"] }
  },
  {
    id: "evt_pension_return",
    age: [0, 220],
    weight: 8,
    mood: "lucky",
    text: "追回的钱只够当初一半，舞蹈队照样开了庆功宴。那支借来的笔被裱进了社区公告栏。",
    effect: { mny: 3, spr: 2 },
    queuedOnly: true
  },
  {
    id: "evt_hearing",
    age: [56, 99],
    weight: 8,
    mood: "crisis",
    text: "助听器初次开机，你才发现钟表铺的猫不只会张嘴，已经冲你叫过好多年。",
    effect: { str: -2, spr: 1 }
  },
  {
    id: "evt_park_laps",
    age: [56, 99],
    weight: 8,
    mood: "lucky",
    text: "公园步道量得不准，你重新标了每一圈的距离。半年复查，医生问是谁让你坚持练的。",
    effect: { str: 2, lif: 3 },
    routes: ["hermit"]
  },
  {
    id: "evt_late_diploma",
    age: [56, 99],
    weight: 8,
    mood: "twist",
    text: "你拿到毕业证时台下坐着三代人，只有你敢在集体照里把帽子抛得比体育馆顶灯还高。",
    effect: { int: 3, spr: 3 }
  },
  {
    id: "evt_vip_room",
    age: [56, 99],
    weight: 8,
    mood: "lucky",
    text: "排到外院复诊号，你掏出多年积蓄坐上第一班车。回来的行李里少了存折，多了一双散步鞋。",
    effect: { mny: -4, str: 3, lif: 5 },
    include: { minStats: { mny: 12 } },
    exclude: { hasEvents: ["evt_vip_room"] }
  },
  {
    id: "evt_remission",
    age: [56, 99],
    weight: 8,
    mood: "lucky",
    text: "旧病稳定后你第一次取消了出租车，一站一站走回家，顺手画出沿途所有能坐下歇脚的店。",
    effect: { str: 3, spr: 2, lif: 4 },
    include: { hasTags: ["顽疾缠身"] },
    removeTags: ["顽疾缠身"]
  },
  {
    id: "evt_chairlift",
    age: [56, 99],
    weight: 8,
    mood: "normal",
    text: "老楼的电梯迟迟不来，你凑钱先装了扶手。整栋楼的人用一场慢吞吞的登楼赛给它剪彩。",
    effect: { mny: -2, str: 2, lif: 2 }
  },
  {
    id: "evt_street_band",
    age: [56, 99],
    weight: 8,
    mood: "lucky",
    text: "退休乐队缺鼓手，你提着买菜篮上台，敲出年轻时催开会的节奏，一首歌下去收了四份婚宴请帖。",
    effect: { chr: 3, spr: 2 }
  },
  {
    id: "evt_memory_box",
    age: [56, 99],
    weight: 8,
    mood: "twist",
    text: "你开始把容易忘的事录成磁带。孙辈剪掉日期，做成镇上第一个全是普通人声音的电台节目。",
    effect: { int: 2, spr: -1 }
  },
  {
    id: "evt_old_robber",
    age: [56, 99],
    weight: 8,
    mood: "crisis",
    text: "假客服连你的生日都背得出，你差点信了。银行柜员多问的一句“他叫你怎么称呼”留住半笔存款。",
    effect: { mny: -3, spr: -1 }
  },
  {
    id: "evt_estate",
    age: [56, 99],
    weight: 8,
    mood: "twist",
    text: "提前谈遗产把大家都吓跑了，你改发相册认领表，谁先写清照片里的名字，谁先选走一样东西。",
    effect: { spr: 2, mny: -2 }
  },
  {
    id: "evt_bread_oven",
    age: [56, 99],
    weight: 8,
    mood: "lucky",
    text: "你接手将关门的面包坊，只做上学路上的旧口味。排在最前面的，是已经做了校长的当年学生。",
    effect: { mny: 4, spr: 1 },
    routes: ["food", "kitchen"]
  },
  {
    id: "evt_marathon",
    age: [56, 99],
    weight: 8,
    mood: "crisis",
    text: "报名高龄马拉松那天膝盖先请假，医生没有没收号码布，你戴着它当了四小时的补给员。",
    effect: { str: -2, lif: -2, spr: 1 }
  },
  {
    id: "evt_headlines",
    age: [56, 99],
    weight: 8,
    mood: "twist",
    text: "一句方言被短视频剪成名言，上街买菜时总有人要你再说一遍。你索性每次都换一个新结尾。",
    effect: { chr: 3, spr: -2 }
  },
  {
    id: "evt_glasshouse",
    age: [56, 99],
    weight: 8,
    mood: "normal",
    text: "养老院温室的钥匙交到你手里，你把空床号写在花盆上，每个新住户第一天都有一盆专属的苗。",
    effect: { str: 1, spr: 2 }
  },
  {
    id: "evt_widow_train",
    age: [56, 99],
    weight: 8,
    mood: "crisis",
    text: "买票时习惯性地要了两张。站务员没催你退，你把多的那张折好，带它再坐了一趟原来的路线。",
    effect: { spr: -3, lif: -1 }
  },
  {
    id: "evt_mentor",
    age: [56, 99],
    weight: 8,
    mood: "lucky",
    text: "广场上一个年轻人拿着旧论文找来，你早忘了当年的奖，却还能指给他看公式里那个错号。",
    effect: { int: 2, spr: 2 },
    include: { minStats: { int: 8 } }
  },
  {
    id: "evt_blackouts",
    age: [56, 99],
    weight: 8,
    mood: "crisis",
    text: "在自家门前也迷了一回路，你和家人把最常走的路拍成连环画，第一页画着回家的那盏灯。",
    effect: { str: -3, lif: -3 }
  },
  {
    id: "evt_tea_club",
    age: [56, 99],
    weight: 8,
    mood: "lucky",
    text: "水壶换了第三个杯盖，你牵头让街坊轮流带热饭去医院。医生说你最近来得勤，却很少挂号。",
    effect: { lif: 4, spr: 2 },
    include: { anyTalents: ["longevity-tea", "soup", "thermos"] }
  },
  {
    id: "evt_portrait",
    age: [56, 99],
    weight: 8,
    mood: "twist",
    text: "老年模特班让你自带衣服，你穿了补过几次的工装。画师出价想连衣服一并买下，被你婉拒。",
    effect: { chr: 2, mny: 2 }
  },
  {
    id: "evt_radio_allcall",
    age: [56, 99],
    weight: 8,
    mood: "normal",
    text: "老友都换了号码，你在点歌台留下一截旧暗号。那晚家里电话响到话机发热。",
    effect: { int: 1, spr: 2 }
  },
  {
    id: "evt_archive",
    age: [56, 99],
    weight: 8,
    mood: "lucky",
    text: "地方志漏了一条将拆的胡同，你带编辑挨户补访，印出来那期每份都被主人认领。",
    effect: { spr: 3, int: 1 }
  },
  {
    id: "evt_garage",
    age: [56, 99],
    weight: 8,
    mood: "crisis",
    text: "清车库请来清运车，你在秤台边看见第一辆自行车，最终花钱请司机又把它抬了回去。",
    effect: { mny: -3, str: -1 }
  },
  {
    id: "evt_inheritance",
    age: [56, 99],
    weight: 8,
    mood: "normal",
    text: "你把退休金分一小份给奖学金，要求获奖理由也接受“这学期撑下来了”。第一封回信足有六页。",
    effect: { mny: -2, spr: 3 }
  },
  {
    id: "evt_timeshare",
    age: [56, 99],
    weight: 8,
    mood: "twist",
    text: "度假推介会的赠品是三晚酒店，你和同伴背熟合同，完整休假后只带回一盒免费肥皂。",
    effect: { mny: 3, spr: 1 },
    include: { minStats: { int: 9 } }
  },
  {
    id: "evt_weather_station",
    age: [56, 99],
    weight: 8,
    mood: "lucky",
    text: "手抄气压记录被气象站收走，换回一台新仪器。你为了把余下十年的空白填完，每天准时起床。",
    effect: { int: 2, lif: 2 }
  },
  {
    id: "evt_hip",
    age: [56, 99],
    weight: 8,
    mood: "crisis",
    text: "浴室地砖滑了一下，你在休养期发起防滑垫团购，货车那天在小区门口卸了半小时。",
    effect: { str: -3, mny: -2, lif: -2 }
  },
  {
    id: "evt_lost_recipe",
    age: [56, 99],
    weight: 8,
    mood: "twist",
    text: "失传的腌菜配比记在旧账本边角，儿孙按斤计算全错了，你示范才知道原来的秤少一颗砝码。",
    effect: { mny: 2, spr: 2 },
    routes: ["food", "hermit"]
  },
  {
    id: "evt_digitize",
    age: [56, 99],
    weight: 8,
    mood: "normal",
    text: "你把胶片扫描仪学得比晚辈还熟，从此全巷子的人都拎着一袋旧底片来找你修回忆。",
    effect: { int: 2, spr: 1 }
  },
  {
    id: "evt_film_bid",
    age: [56, 99],
    weight: 8,
    mood: "lucky",
    text: "收藏家竞拍你的老片约，你坚持让买家先放一次免费露天电影。夜场座无虚席。",
    effect: { mny: 4, chr: 2 },
    routes: ["masked", "echo", "stage"]
  },
  {
    id: "evt_old_chair",
    age: [56, 99],
    weight: 8,
    mood: "normal",
    text: "你把常坐的藤椅借给楼下候车点，自己每天多走两个来回送坐垫，腿脚反倒渐渐利索。",
    effect: { spr: 2, str: 1 }
  },
  {
    id: "evt_reunion",
    age: [56, 99],
    weight: 8,
    mood: "lucky",
    text: "同学聚会只剩半桌人，你们决定一年聚两次。饭店老板从此把那张桌子的订金算成长期账。",
    effect: { spr: 3, lif: 1 }
  },
  {
    id: "evt_fake_tonic",
    age: [56, 99],
    weight: 8,
    mood: "crisis",
    text: "“神奇补药”的标签一沾水露出糖果厂地址，你拎着剩下的三盒去给隔壁药店上了一堂反诈课。",
    effect: { mny: -3, str: -1 }
  },
  {
    id: "evt_first_patent",
    age: [56, 99],
    weight: 8,
    mood: "twist",
    text: "药盒总打不开，你用木夹发明一个省力掰盖器，收到第一笔专利费时，比盖盒子还费劲。",
    effect: { int: 2, mny: 2 }
  },
  {
    id: "evt_open_sea",
    age: [56, 99],
    weight: 8,
    mood: "lucky",
    text: "终于踏上想了一生的渡轮，你请船员把返程票改成下周，船舱里第一次出现用老花镜看海图的学徒。",
    effect: { lif: 3, spr: 2 }
  },
  {
    id: "evt_freezer",
    age: [56, 99],
    weight: 8,
    mood: "normal",
    text: "你把冰柜里的冻菜标明年份，最底下那袋包子居然有九位街坊愿意带着故事来竞拍。",
    effect: { mny: 1, spr: 2 }
  },
  {
    id: "evt_qi_meter",
    age: [100, 220],
    weight: 8,
    mood: "twist",
    text: "电表在你打坐时倒转，供电所派人查了三回，最后请你每晚避开用电高峰吐纳。",
    effect: { int: 2, str: 1 },
    routes: ["immortal"]
  },
  {
    id: "evt_cloud_deed",
    age: [100, 220],
    weight: 8,
    mood: "lucky",
    text: "天上第一块云田拍卖，你递交了楼顶花盆的使用证明。登记员在“土壤”一栏写下晚霞。",
    effect: { mny: 4, spr: 2 }
  },
  {
    id: "evt_star_mail",
    age: [100, 220],
    weight: 8,
    mood: "twist",
    text: "寄给童年的信绕行一颗恒星才送达，回邮只有一张涂出界的太阳，认得出是你的蜡笔。",
    effect: { spr: 2, int: 2 },
    routes: ["echo"]
  },
  {
    id: "evt_digital_body",
    age: [100, 220],
    weight: 8,
    mood: "twist",
    text: "第一次把记忆备份到社区机房，你醒来发现副本报名上夜班，两个人为谁该休假开了会。",
    effect: { int: 4, str: -2 },
    addTags: ["数字分身"]
  },
  {
    id: "evt_copy_right",
    age: [100, 220],
    weight: 8,
    mood: "crisis",
    text: "数字分身代你签了三场演讲，讲的全是你想忘掉的糗事。律师要求你们先确认谁付咨询费。",
    effect: { mny: -4, spr: -2 },
    include: { hasTags: ["数字分身"] }
  },
  {
    id: "evt_thunder_platform",
    age: [100, 220],
    weight: 8,
    mood: "crisis",
    text: "雷云排队取号，你的号码是九。第一声雷只劈走屋顶天线，后面八声在等你下决心。",
    effect: { str: -4, lif: -6, spr: -2 },
    include: { hasTags: ["凝气筑基"] },
    next: { delay: 3, eventId: "evt_ninth_thunder" },
    exclude: { hasEvents: ["evt_thunder_platform"] },
    branch: [
      { when: { maxStats: { str: 1 } }, text: "引雷的阵纹碎了，等候的云层忽然散尽。", fatal: true }
    ]
  },
  {
    id: "evt_ninth_thunder",
    age: [0, 220],
    weight: 8,
    mood: "legend",
    text: "第九道雷落下，全城旧灯泡一起闪亮。你走出云层，先替被熄灭的那盏路灯换了灯丝。",
    effect: { str: 5, int: 4, lif: 8 },
    queuedOnly: true,
    addTags: ["九劫已渡"]
  },
  {
    id: "evt_gate_screen",
    age: [100, 220],
    weight: 8,
    mood: "legend",
    text: "银幕那边伸来一只熟悉的手。你穿过放映孔，终于和每年看着你长大的那位交换了座位。",
    effect: { int: 4, spr: 3 },
    include: { hasTags: ["次元共鸣"] },
    addTags: ["击穿银幕"],
    exclude: { hasEvents: ["evt_gate_screen"] }
  },
  {
    id: "evt_pill",
    age: [100, 220],
    weight: 8,
    mood: "crisis",
    text: "不老仙丹的检验报告上写着“可能暂停打喷嚏一百年”。你打出珍贵的最后一个喷嚏，翻开下一本药典。",
    effect: { str: -2, int: 2, lif: -4 }
  },
  {
    id: "evt_comet_ride",
    age: [100, 220],
    weight: 8,
    mood: "lucky",
    text: "彗星顺路送来散失百年的飞船，你换了一把扫帚当船票，绕完月背购买了回程联票。",
    effect: { str: 2, lif: 3 }
  },
  {
    id: "evt_immortal_tax",
    age: [100, 220],
    weight: 8,
    mood: "twist",
    text: "仙籍登记要求提供祖上三代，你递来三份不同年纪的自己，窗口叫来了所有值班员。",
    effect: { mny: -2, int: 3 }
  },
  {
    id: "evt_copy_market",
    age: [100, 220],
    weight: 8,
    mood: "lucky",
    text: "银河交易所要买你十年记忆的使用权，你只卖出那十年每天的早餐，竟成了独家爆款。",
    effect: { mny: 5, spr: -1 },
    routes: ["business", "heir"]
  },
  {
    id: "evt_fossil_seed",
    age: [100, 220],
    weight: 8,
    mood: "lucky",
    text: "童年藏下的果核在月球苗圃发芽，树的年轮恰好少你一岁。你赶着每个果季回去收成。",
    effect: { lif: 4, spr: 2 }
  },
  {
    id: "evt_spirit_kitchen",
    age: [100, 220],
    weight: 8,
    mood: "twist",
    text: "星港餐车里水沸点太低，你算准压力重开老面摊，来看九天银河的游客先问加不加辣。",
    effect: { str: 3, mny: 2 },
    routes: ["kitchen", "food"]
  },
  {
    id: "evt_time_debt",
    age: [100, 220],
    weight: 8,
    mood: "crisis",
    text: "借来的时间开始计息，账本列的都是你说过“过阵子再见”的人。你把三年的额度挪给一次重逢。",
    effect: { lif: -6, spr: -2 }
  },
  {
    id: "evt_planet_stage",
    age: [100, 220],
    weight: 8,
    mood: "legend",
    text: "第一场跨星球巡演的掌声迟了八年，你等到最后一个音头落下，才在空剧场鞠躬谢幕。",
    effect: { chr: 4, spr: 2 },
    routes: ["stage", "masked"]
  },
  {
    id: "evt_soul_guard",
    age: [100, 220],
    weight: 8,
    mood: "normal",
    text: "星门的守门人要你留下最重的执念。你摸出那串从未还回去的钥匙，对方只留下一把。",
    effect: { str: 2, spr: 2 }
  },
  {
    id: "evt_meridian",
    age: [100, 220],
    weight: 8,
    mood: "twist",
    text: "闭关百日醒来发现地铁从洞府穿过，你修改经络图，第一次带全车乘客一起吐了口气。",
    effect: { int: 3, str: -1 },
    routes: ["immortal"]
  },
  {
    id: "evt_archive_error",
    age: [100, 220],
    weight: 8,
    mood: "crisis",
    text: "史馆误把你记进四个世纪的讣告，你亲自上门纠正，写错的那位竟是你的一个旧徒弟。",
    effect: { int: -2, spr: -3 }
  },
  {
    id: "evt_satellite",
    age: [100, 220],
    weight: 8,
    mood: "lucky",
    text: "修理报废卫星时找到自己的老表信号，那天夜里，全城电钟忽然一起走准了三秒。",
    effect: { mny: 2, int: 3 },
    include: { anyTalents: ["old-watch", "repair", "radio"] }
  },
  {
    id: "evt_bamboo",
    age: [100, 220],
    weight: 8,
    mood: "normal",
    text: "竹林越过原来的省界，你每年顺着最新的笋尖修路，小镇地图从此以节而非公里标里程。",
    effect: { str: 1, lif: 2 }
  },
  {
    id: "evt_ink_clone",
    age: [100, 220],
    weight: 8,
    mood: "twist",
    text: "画像在博物馆里开口替你答问，你偷偷坐在最后一排，第一次听见自己没讲完的故事。",
    effect: { chr: 3, int: 1 }
  },
  {
    id: "evt_anchor",
    age: [100, 220],
    weight: 8,
    mood: "legend",
    text: "时间洪峰冲走了路牌，你以常去的小店名字给整条街定位，街灯一盏接一盏从往年亮回来。",
    effect: { spr: 4, lif: 4 }
  },
  {
    id: "evt_hearth",
    age: [100, 220],
    weight: 8,
    mood: "lucky",
    text: "地热勘探队在你家炉灶下找到一口灵泉，你只提了一个条件，泉水先供巷尾澡堂营业。",
    effect: { mny: 4, str: 1 }
  },
  {
    id: "evt_century_exam",
    age: [100, 220],
    weight: 8,
    mood: "twist",
    text: "新式仙考不收古籍引用，你把一百年前错过的那道题重新证明，考官发现出题人就是当年的你。",
    effect: { int: 3, spr: -1 }
  },
  {
    id: "evt_space_debt",
    age: [100, 220],
    weight: 8,
    mood: "crisis",
    text: "星际货币按恒星年龄折算利息，你的旧债一夜重估，只好卖掉还在排队交付的一座云亭。",
    effect: { mny: -5, lif: -3 }
  },
  {
    id: "evt_star_bridge",
    age: [100, 220],
    weight: 8,
    mood: "normal",
    text: "两座轨道城之间没有人行天桥，你带着百岁时买的卷尺，从一颗螺丝开始动工。",
    effect: { str: 2, chr: 1 }
  },
  {
    id: "evt_film_backup",
    age: [141, 220],
    weight: 8,
    mood: "lucky",
    text: "旧太阳最后一次落下时，你把声响录进一盘空带，从此每一代新居民都能听见老家傍晚。",
    effect: { int: 3, spr: 2 }
  },
  {
    id: "evt_cloud_child",
    age: [100, 220],
    weight: 8,
    mood: "normal",
    text: "新出生的云精问你人怎样长大。你把童年一直想要的秋千装在云边，让它从低处慢慢荡起。",
    effect: { spr: 3, mny: -2 }
  },
  {
    id: "evt_comet_school",
    age: [145, 220],
    weight: 8,
    mood: "lucky",
    text: "你在彗星尾开夜校，每七十年开一次家长会。第一排的学生这回来时，自己已经是祖辈。",
    effect: { int: 2, lif: 3 }
  },
  {
    id: "evt_lost_face",
    age: [100, 220],
    weight: 8,
    mood: "crisis",
    text: "百年前认识的人叫不出你的脸，只记得你替他系过鞋带。你坐下来，再替他打了一次那个结。",
    effect: { spr: -4, chr: -1 }
  },
  {
    id: "evt_grain_vault",
    age: [100, 220],
    weight: 8,
    mood: "twist",
    text: "星舰粮仓最后一麻袋种子来自旧街菜场，你认出当年的摊主字迹，照原价换回一片试验田。",
    effect: { mny: 3, int: 2 }
  },
  {
    id: "evt_cross_broadcast",
    age: [150, 220],
    weight: 8,
    mood: "legend",
    text: "你在万年前的星光里插播老友的笑话。回声抵达的那天，观测站走廊上第一次有人笑出了声。",
    effect: { chr: 3, spr: 2 }
  },
  {
    id: "evt_quiet_orbit",
    age: [100, 220],
    weight: 8,
    mood: "normal",
    text: "飞升之后也有值日表，你认领轨道站的清晨，按亮走廊灯时，地平线恰好露出从前那条河。",
    effect: { spr: 2, lif: 2 }
  },
  {
    id: "evt_cloud_lease",
    age: [100, 220],
    weight: 8,
    mood: "crisis",
    text: "租来的洞府每年向东飘半里，合同却按地面门牌计费。你耗去半个春天争回重复缴的租金。",
    effect: { mny: -4, int: 2 }
  },
  {
    id: "evt_star_vault",
    age: [151, 220],
    weight: 8,
    mood: "lucky",
    text: "保险柜跨过一个纪元才解锁，里面只有半张过期车票；星际馆长却认出那是现存最早的回程票。",
    effect: { mny: 3, spr: 2 }
  },
  {
    id: "evt_dark_night",
    age: [12, 220],
    weight: 19,
    mood: "crisis",
    text: "凌晨四点你盯着天花板，把白天没说出口的话排演了几十遍。闹钟响时，台词还是一句也没说。",
    effect: { spr: -2, lif: -2 },
    include: { maxStats: { spr: 3 } }
  },
  {
    id: "evt_call_home",
    age: [12, 220],
    weight: 23,
    mood: "lucky",
    text: "电话接通后你没说话，对面也没催。等粥煮好的那十分钟，你终于开口说了第一句话。",
    effect: { spr: 4, str: 1 },
    include: { maxStats: { spr: 4 } }
  },
  {
    id: "evt_spark",
    age: [12, 220],
    weight: 8,
    mood: "lucky",
    text: "灵感突然把两件看似无关的麻烦接在一起。你拿餐巾纸画出原型，等菜上桌时已有人愿意试用。",
    effect: { int: 3, mny: 2 },
    include: { minStats: { spr: 15 } }
  },
  {
    id: "evt_patron",
    age: [14, 220],
    weight: 8,
    mood: "lucky",
    text: "你愿意多等最后一个提问者五分钟。对方递来一封介绍信，你在里面看见一扇原以为早关上的门。",
    effect: { mny: 4, chr: 2 },
    include: { minStats: { spr: 15 } }
  },
  {
    id: "evt_odd_change",
    age: [6, 220],
    weight: 20,
    mood: "twist",
    text: "你理解了墙缝里不断变调的低语，醒来能背出整本星表，却忘了怎样在镜头前微笑。",
    effect: { int: 4, chr: -2 },
    include: { anyTalents: ["cthulhu-whisper"] }
  },
  {
    id: "evt_odd_echo",
    age: [6, 220],
    weight: 19,
    mood: "crisis",
    text: "脑海里的第二个声音开始替你数脉搏，数字每慢一拍，沉重的门便能被你再多推开一寸。",
    effect: { spr: -4, str: 3 },
    include: { anyTalents: ["cthulhu-whisper"] }
  },
  {
    id: "evt_iron_pot",
    age: [6, 220],
    weight: 8,
    mood: "lucky",
    text: "试吃摊让你排出了生熟次序，同行全被辣得停筷，只有你替每个摊主写完了点评。",
    effect: { str: 2, spr: 1 },
    include: { anyTalents: ["iron-stomach"] }
  },
  {
    id: "evt_fool_bonus",
    age: [6, 220],
    weight: 8,
    mood: "lucky",
    text: "填错领取地址把你的奖品送到仓库，等你取货时，包装错误的那一版已被收藏家高价预订。",
    effect: { mny: 4, spr: 2 },
    include: { anyTalents: ["born-lucky-fool", "koi"] }
  },
  {
    id: "evt_trend_hound",
    age: [13, 220],
    weight: 18,
    mood: "crisis",
    text: "热搜标题漏掉一个“不”字，原本没人听过的发言突然上墙，连澄清声明都被印成了表情包。",
    effect: { chr: 3, spr: -2 },
    include: { anyTalents: ["gossip-magnet", "masked-star"] },
    addTags: ["全网黑红"]
  },
  {
    id: "evt_hard_pitch",
    age: [19, 55],
    weight: 8,
    mood: "twist",
    text: "你答应的死线让所有同行摇头，交稿的确提前三小时，代价是你睡过了自己的庆功宴。",
    effect: { int: 3, spr: -2, lif: -2 },
    include: { anyTalents: ["glass-cannon"] }
  },
  {
    id: "evt_sickbed",
    age: [6, 220],
    weight: 8,
    mood: "crisis",
    text: "例行检查又多了一张单子。护士把你认识的名字写在轮班牌上，你不再假装这是一次普通探访。",
    effect: { str: -2, spr: -2, lif: -4 },
    include: { hasTags: ["顽疾缠身"] }
  },
  {
    id: "evt_loose_change",
    age: [18, 99],
    weight: 8,
    mood: "lucky",
    text: "你在账单背面记下所有可以延一周的付款，第一次把红色欠款数往回拨了一格。",
    effect: { mny: 3, spr: 1 },
    include: { maxStats: { mny: -1 } }
  },
  {
    id: "evt_interest",
    age: [18, 99],
    weight: 8,
    mood: "crisis",
    text: "利息扣款短信比闹钟早到，你卖掉闲置的桌子，给余下的钱争回一个月。",
    effect: { mny: -3, spr: -1 },
    include: { maxStats: { mny: -3 } }
  },
  {
    id: "evt_burnout_leave",
    age: [19, 65],
    weight: 8,
    mood: "normal",
    text: "你请的半天假终于获批，把手机寄存在图书馆前台，取回时竟没有任何人记得催过你。",
    effect: { str: 2, spr: 2, lif: 1 },
    include: { hasTags: ["996社畜"] },
    removeTags: ["996社畜"]
  },
  {
    id: "evt_clearance",
    age: [12, 99],
    weight: 8,
    mood: "lucky",
    text: "当铺柜台缺人，你替老板估准一件落灰的旧货，换回那张压了好几年的借据。",
    effect: { mny: 4, spr: 1 },
    include: { anyTalents: ["thrift", "auction", "coupon"] }
  },
  {
    id: "evt_slow_step",
    age: [12, 99],
    weight: 8,
    mood: "normal",
    text: "你把通勤的最后一站改成步行，老表上多出的那些分钟，年末在病历里换成一行好消息。",
    effect: { str: 2, lif: 2 },
    include: { anyTalents: ["longevity-tea", "thermos", "kite"] }
  },
  {
    id: "evt_seam",
    age: [6, 220],
    weight: 8,
    mood: "twist",
    text: "修好的老放映机向墙上投出一间尚未装修的屋。你伸手摸到墙缝里另一侧递来的票根。",
    effect: { int: 2, spr: 2 },
    include: { hasTags: ["次元共鸣"] }
  },
  {
    id: "evt_lone_walk",
    age: [16, 220],
    weight: 8,
    mood: "normal",
    text: "你把独处的时段写进共享日历，过去一接电话就散掉的那点思路，终于够你画完整张图。",
    effect: { int: 1, spr: 2 }
  },
  {
    id: "evt_pantry",
    age: [14, 220],
    weight: 8,
    mood: "normal",
    text: "把快过期的库存写成公开清单，邻居带着自己的余货来换，一只破筐做成了周转最快的仓库。",
    effect: { mny: 2, spr: 1 }
  },
  {
    id: "evt_balance",
    age: [6, 220],
    weight: 8,
    mood: "normal",
    text: "桌子一直不平，你学会用尺量而不再塞纸片；顺手校正的那架旧秤，替街坊找回不少零头。",
    effect: { str: 1, int: 1 }
  },
  {
    id: "evt_aid",
    age: [10, 220],
    weight: 8,
    mood: "lucky",
    text: "你在路口替陌生人接了一段沉重的行李，隔天对方回头帮你搬东西，两家人用一趟路省掉一笔钱。",
    effect: { str: 2, spr: 1 }
  },
  {
    id: "evt_audit",
    age: [18, 220],
    weight: 8,
    mood: "twist",
    text: "银行多扣的几块钱被你查到小数点后，柜员递来更正单时，顺便请你帮忙看眼自己的流水。",
    effect: { mny: 2, int: 1 }
  },
  {
    id: "evt_farewell",
    age: [6, 220],
    weight: 8,
    mood: "crisis",
    text: "一位老邻居搬走前办了场小小的告别会，你第一次主动拿起话筒，说出了名字之外的感谢。",
    effect: { spr: -2, chr: 1 }
  },
  {
    id: "evt_invention",
    age: [6, 220],
    weight: 8,
    mood: "lucky",
    text: "一个常卡住的小抽屉让你琢磨出新的滑轨，邻居抬着更多坏家什找上了门。",
    effect: { int: 2, spr: 1 }
  },
  {
    id: "evt_phoenix_note",
    age: [6, 220],
    weight: 8,
    mood: "lucky",
    text: "最低谷时收下的那张废铺租单真的生了意，第一位客人认得当年柜台上的灰印。",
    effect: { mny: 6, spr: 3 },
    queuedOnly: true
  },
  {
    id: "evt_science_offer",
    age: [6, 220],
    weight: 8,
    mood: "lucky",
    text: "你带去少年实验班的草图，被请来给新生当入门题。第一笔讲师费装在一只旧铅笔盒里。",
    effect: { int: 3, mny: 2 },
    queuedOnly: true
  },
  {
    id: "evt_street_invite",
    age: [6, 220],
    weight: 8,
    mood: "twist",
    text: "当年街头义演时拍手最响的人找来了，为你留了后台最后一张工作证。",
    effect: { chr: 3, mny: 2 },
    queuedOnly: true
  },
  {
    id: "evt_rooftop",
    age: [6, 220],
    weight: 8,
    mood: "lucky",
    text: "用雨量尺画出的第一张阵图在屋顶应验，你把雷声的间隔写进新笔记第一页。",
    effect: { int: 3, str: 2 },
    queuedOnly: true,
    addTags: ["摸到灵气"]
  },
  {
    id: "evt_shop_order",
    age: [6, 220],
    weight: 8,
    mood: "lucky",
    text: "第一位签下长期合约的客人下了回头单，这次你为自己也留了一份带薪假期。",
    effect: { mny: 4, spr: 2 },
    queuedOnly: true
  },
  {
    id: "evt_venture",
    age: [6, 220],
    weight: 8,
    mood: "twist",
    text: "那桩没人敢接的委托终于验收，打款比预期晚了三周，连催款电话都成了你们的暗号。",
    effect: { mny: 6, spr: -2 },
    queuedOnly: true
  },
  {
    id: "evt_lever_call",
    age: [6, 220],
    weight: 8,
    mood: "crisis",
    text: "杠杆交易的追加保证金通知赶在开市前抵达，你亲手按下平仓键，给翻身计划留下了本钱。",
    effect: { mny: -6, str: -2, spr: -2 },
    queuedOnly: true
  },
  {
    id: "evt_garden",
    age: [6, 220],
    weight: 8,
    mood: "lucky",
    text: "养生园里第一批果实熟了，当初笑你种得太慢的人如今排队来换一把种子。",
    effect: { str: 3, lif: 5 },
    queuedOnly: true
  },
  {
    id: "evt_comeback",
    age: [6, 220],
    weight: 8,
    mood: "lucky",
    text: "你在旧摊前重挂当年的招牌，连原来最挑剔的熟客也把账先结到了下个月。",
    effect: { mny: 4, chr: 2 },
    queuedOnly: true
  },
  {
    id: "evt_box_clue",
    age: [6, 220],
    weight: 8,
    mood: "twist",
    text: "盒盖上刻的日期距今还有十年。你把身体检查报告连同谜底一起锁好，决定赴这场约。",
    effect: { lif: 6, int: 2 },
    queuedOnly: true
  },
  {
    id: "evt_initiate",
    age: [6, 220],
    weight: 8,
    mood: "legend",
    text: "筑基台开门那天，你把多年抄录的脉息交给后辈，传授的第一句却是下雨记得收被子。",
    effect: { str: 4, int: 3, lif: 8 },
    queuedOnly: true,
    addTags: ["凝气筑基"]
  },
  {
    id: "evt_digitize_gate",
    age: [6, 220],
    weight: 8,
    mood: "legend",
    text: "备份完成后，你第一次在两间放映厅间同时看见了自己的脸，银幕不再需要放映员换片。",
    effect: { int: 4, spr: 3 },
    queuedOnly: true,
    addTags: ["次元共鸣", "数字分身"]
  },
  {
    id: "evt_field-marker",
    age: [8, 99],
    weight: 14,
    mood: "normal",
    text: "原先齐膝的水线已挪到桥墩另一侧。你和街坊把新旧两道线都描下来，提醒后来的人河道会动。",
    effect: { int: 2 },
    track: "field"
  },
  {
    id: "evt_field-blind",
    age: [10, 220],
    weight: 14,
    mood: "lucky",
    text: "观察点附近出现了一对格外怕人的鸟，你把遮棚往后挪了几步，把最好的视野留给它们。",
    effect: { str: 2, spr: 2 },
    track: "field"
  },
  {
    id: "evt_field-loss",
    age: [22, 99],
    weight: 14,
    mood: "crisis",
    text: "一场倒春寒冻死了你守了一冬的试验苗。你重新抄了一份失败记录，寄给下一处试种的山村。",
    effect: { mny: -3, spr: -2 },
    track: "field"
  },
  {
    id: "evt_craft-spare",
    age: [8, 220],
    weight: 14,
    mood: "normal",
    text: "总被遗忘的那颗垫片终于找到了位置。机器转起来时，你听出了修好以前从来没有过的轻响。",
    effect: { int: 2 },
    track: "craft"
  },
  {
    id: "evt_craft-recall",
    age: [19, 99],
    weight: 14,
    mood: "crisis",
    text: "你在出厂的零件里发现同一处磨痕，连夜挨家上门替换，被敲门的人后来还记得你手电的光。",
    effect: { mny: -3, spr: -1 },
    track: "craft"
  },
  {
    id: "evt_craft-template",
    age: [22, 220],
    weight: 14,
    mood: "lucky",
    text: "一位学徒把你只画给自己看的夹具图做成了木样，从此谁也不用拿手指去试那道缝隙。",
    effect: { chr: 2, int: 2 },
    track: "craft"
  },
  {
    id: "evt_kitchen-substitute",
    age: [8, 99],
    weight: 14,
    mood: "twist",
    text: "常用的食材断货了一季，你从替代品里试出一股新香气。熟客下次来，专程要那道临时改的菜。",
    effect: { int: 2, str: 1 },
    track: "kitchen"
  },
  {
    id: "evt_kitchen-table",
    age: [16, 220],
    weight: 14,
    mood: "lucky",
    text: "一桌客人整晚只点了一道菜。第二天他们回来，带来一本记着各自家乡口味的菜单。",
    effect: { chr: 2, spr: 2 },
    track: "kitchen"
  },
  {
    id: "evt_kitchen-spoil",
    age: [19, 99],
    weight: 14,
    mood: "crisis",
    text: "冷柜坏了，能救的菜只够今天吃。你挨门分了整条街，给留下的空篮一只只写了名签。",
    effect: { mny: -3, str: -1 },
    track: "kitchen"
  },
  {
    id: "evt_stage-cue",
    age: [8, 220],
    weight: 14,
    mood: "twist",
    text: "演出时一处提示灯失灵，你用两次有节奏的拍手把台上所有人带回了拍子。",
    effect: { chr: 3 },
    track: "stage"
  },
  {
    id: "evt_stage-aisle",
    age: [17, 99],
    weight: 14,
    mood: "lucky",
    text: "最差的边座又卖不出去，你试着坐了一场，隔天把整段出场戏移到了那条窄窄的过道。",
    effect: { spr: 2, chr: 2 },
    track: "stage"
  },
  {
    id: "evt_stage-rain",
    age: [19, 99],
    weight: 14,
    mood: "crisis",
    text: "暴雨打坏了露天演出的布景。你和观众把还能用的椅子搬进门廊，改演一场没有票房的小戏。",
    effect: { mny: -3, spr: -1 },
    track: "stage"
  },
  {
    id: "evt_care-waiting",
    age: [8, 220],
    weight: 14,
    mood: "normal",
    text: "一直不肯开口的人终于把话讲完。你只挪走桌上那只响个不停的钟，一直陪他坐着。",
    effect: { spr: 2, int: 1 },
    track: "care"
  },
  {
    id: "evt_care-corridor",
    age: [18, 99],
    weight: 14,
    mood: "twist",
    text: "走廊的门槛让手推车卡住了好几次，你捧着测好的高度一家家敲门，周末凑齐了改造的钱。",
    effect: { chr: 2, str: 1 },
    track: "care"
  },
  {
    id: "evt_care-time",
    age: [24, 99],
    weight: 14,
    mood: "crisis",
    text: "日程表被别人的需要填满，连吃饭都得设提醒。街坊拉着你坐下，商量谁能接走其中两班。",
    effect: { spr: -2, lif: -1 },
    track: "care"
  },
  {
    id: "evt_market-credit",
    age: [8, 99],
    weight: 14,
    mood: "normal",
    text: "账簿里多出的那笔小额尾款追了三条街，你把钱交回去，却收到比尾款更厚一叠的介绍信。",
    effect: { int: 2, mny: 1 },
    track: "market"
  },
  {
    id: "evt_market-spare",
    age: [17, 220],
    weight: 14,
    mood: "lucky",
    text: "你留下的备用供应名单终于派上用场。主仓停水的那天，整条街仍在照常开门。",
    effect: { mny: 4, spr: 1 },
    track: "market"
  },
  {
    id: "evt_market-notice",
    age: [22, 99],
    weight: 14,
    mood: "crisis",
    text: "供应商把涨价条款印在折叠线背面。你买了一次教训，把下一季合同重新誊清给所有合伙人。",
    effect: { mny: -4, int: 1 },
    track: "market"
  },
  {
    id: "evt_archive-mislabel",
    age: [8, 220],
    weight: 14,
    mood: "twist",
    text: "一件藏品的标签贴错了年代，你按墙上的影子查到拍摄季节，也顺手找出了摄影者的名字。",
    effect: { int: 2, chr: 1 },
    track: "archive"
  },
  {
    id: "evt_archive-copy",
    age: [17, 220],
    weight: 14,
    mood: "lucky",
    text: "你替旧片留出的备份救回一段被水泡坏的声音。那位演员的孩子第一次听见了完整的台词。",
    effect: { spr: 3, int: 2 },
    track: "archive"
  },
  {
    id: "evt_archive-rights",
    age: [23, 99],
    weight: 14,
    mood: "crisis",
    text: "影像即将公开时有人撤回了授权，你拆掉最看重的片段，把原件亲手送回当事人家里。",
    effect: { mny: -3, spr: -1 },
    track: "archive"
  },
  {
    id: "evt_veil-pulse",
    age: [8, 220],
    weight: 14,
    mood: "twist",
    text: "收音机在同一时刻响了两次，你试着给两种回声起不同名字，后来其中一种真的回了头。",
    effect: { int: 2, spr: -1 },
    track: "veil"
  },
  {
    id: "evt_veil-postcard",
    age: [16, 220],
    weight: 14,
    mood: "lucky",
    text: "你试着在明信片上画了本地还没开放的花。收到的回信上，它正盛开在另一座同名的小镇。",
    effect: { spr: 3, lif: 2 },
    track: "veil"
  },
  {
    id: "evt_veil-silence",
    age: [20, 220],
    weight: 14,
    mood: "crisis",
    text: "两边的时钟有一天不再同步，你在空出的那一秒里叫了对方的名字，整整一年才等到回音。",
    effect: { spr: -3, lif: -2 },
    track: "veil"
  },
  {
    id: "evt_bonds-post",
    age: [8, 220],
    weight: 14,
    mood: "lucky",
    text: "朋友仍用多年前约好的方式敲门。你忙到没时间招待，只递出去一只杯子，对方已经替你挪开了挡路的箱子。",
    effect: { spr: 2, chr: 1 },
    track: "bonds"
  },
  {
    id: "evt_bonds-distance",
    age: [16, 150],
    weight: 14,
    mood: "crisis",
    text: "一次谁也抽不开身的约定拖过了整季，你才意识到最熟悉的人也会累。你们改了见面方式，没把错都推给距离。",
    effect: { spr: -2, int: 1 },
    track: "bonds"
  },
  {
    id: "evt_bonds-seat",
    age: [23, 220],
    weight: 14,
    mood: "twist",
    text: "合照时有人替一个没能赶来的人留空了位置，你把自己挪过去半步，让他回来时刚好站在中间。",
    effect: { spr: 2 },
    track: "bonds"
  },
  {
    id: "evt_journey-map",
    age: [8, 220],
    weight: 14,
    mood: "lucky",
    text: "你按老地图走进一条改过名字的街，好心人把新旧路名写在一起。后来你用同一张纸替另一个初来的人指了路。",
    effect: { int: 2, spr: 1 },
    track: "journey"
  },
  {
    id: "evt_journey-deposit",
    age: [18, 99],
    weight: 14,
    mood: "crisis",
    text: "两座城的房租短暂重叠了一个月。你把行李压到一只箱子，仍留下那本写满地址的旧册。",
    effect: { mny: -3, spr: -1 },
    track: "journey"
  },
  {
    id: "evt_journey-return",
    age: [25, 220],
    weight: 14,
    mood: "twist",
    text: "路过旧居时你没有敲门，隔街买下两张明信片。一张寄到现在的家，一张给还留在这里的老邻居。",
    effect: { spr: 2, chr: 1 },
    track: "journey"
  }
];

// ../data/quietYears.json
var quietYears_default = [
  {
    age: [
      1,
      5
    ],
    scenes: [
      "午后醒得比大人早，你把枕边掉下来的纽扣藏进抽屉，饭后又煞有介事地领全家去找。",
      "家里替你量身高，铅笔尖在门框上折了一截。你坚持也给总陪着自己的小凳子画一条。",
      "玩捉迷藏时你露着两只鞋尖，外婆绕着桌子寻了三圈，最后还是让你先笑出了声。",
      "睡前你给玩偶盖好被子，过一会儿又坐起来摸摸它的脚，担心它也偷偷踢被。",
      "你趴在澡盆边吹走最后一个泡泡，浴室里还留着两个人没唱完的半首儿歌。",
      "门口挂起新铃铛。最初每声你都跑去开门，后来学会分辨哪一次只是风。",
      "换季收衣时你执意留下一件袖口太短的小衫，把它套在了陪你长大的布熊身上。",
      "你用饭粒在桌沿排了一列小车，家人收碗时绕过它，让整支车队平平安安过了夜。"
    ]
  },
  {
    age: [
      6,
      12
    ],
    scenes: [
      "课本借给同桌一晚，还来时书角多了一朵铅笔画的小云，你在旁边添了把伞。",
      "轮到你最后一个关教室的窗，才发觉空屋里的粉笔声和满座时听起来完全不一样。",
      "家里给旧书桌换了台灯，你拧到最暗的那一格，继续在抽屉里给漫画角色写信。",
      "雨天校门口堆着外形相似的伞。你把自己那把留到最后，伞柄上还绕着家人系的线。",
      "午饭排队时谁也没讲话，你和后桌悄悄比谁能用手敲出广播里那首歌的前奏。",
      "你把暑假作业的最后一行写得很慢，楼下卖冰棍的小车已经从街尾推到街头。",
      "新学期换座位，旧桌沿那道刻痕留给了别人。某天下课你路过，发现旁边多了个问号。",
      "买练习本时你选了最素的封面，回家给它画上一张脸，写错题时便翻过来装作没看见。",
      "学校统一换了新铃声，第一周大家总在旧铃声该响的时候，一起朝窗外看一眼。"
    ]
  },
  {
    age: [
      13,
      18
    ],
    scenes: [
      "自习课结束时走廊里全是椅脚的回声。你把借来的草稿纸叠好，夹在对方习题册里。",
      "合照冲洗出来，你发现有人在快门落下时正偷偷望向镜头以外，和你望的是同一个地方。",
      "你听完一整面磁带才起身写作业。最后一首留白很长，录音的人把翻书声也留了进去。",
      "毕业班在楼下排练，你隔着一块玻璃跟着口型哼完副歌，谁也没听见。",
      "书摊搬到下一条街，你照旧在放学路上绕过去，老板仍给你留那张靠门的折凳。",
      "你把日记换了个藏处。上一处实在太隐秘，你自己也在找上一册里那篇没写完的结尾。",
      "运动会结束后，全班坐在台阶上数空水瓶。谁也想不起名次，倒都记得谁走音喊破了嗓子。",
      "食堂窗口又换回常见的那道菜。队伍里有人埋怨，你却记得上星期最想吃它的也是他。",
      "老师把去年收起的纸条还到你手上。你没打开，照着当年的折痕一层层叠了回去。"
    ]
  },
  {
    age: [
      19,
      35
    ],
    scenes: [
      "钥匙总在最深的衣袋里。你终于在门口钉了一个小钩，隔天回来，还是先摸了摸衣袋。",
      "邻桌的人忙着看手机，茶馆老板把多冲的一杯搁在你面前。你坐到杯里的茶叶都沉了底。",
      "换季翻出一张发黄的乘车凭条，字都快化光了，只有你记得那趟车为什么晚点。",
      "你把一只破损的饭盒收进柜顶。过几天整理家什，它又不知不觉回了最顺手的那层。",
      "朋友发来一句“改日见”。这回你认真翻开日历圈了个空白，先把那一天留在那里。",
      "你决定步行回家，走到一半熟悉的那班车从身旁过去，窗边的人正好打了个哈欠。",
      "晾好最后一件衣服，楼上有人也在收衣架。两层窗台的金属轻响，隔着墙应了几声。",
      "假日你去买惯了的那家早餐，发现它原来下午也开门。你坐进同一把椅子，要了一杯茶。",
      "你把通讯录里过期的旧地址重新誊了一遍，虽然信已经很少寄，纸上那条路倒还没变。",
      "周末的街坊总有人练琴。你一直不认识他，但已经知道哪一个音之后他会停下来重弹。"
    ]
  },
  {
    age: [
      36,
      59
    ],
    scenes: [
      "住了许多年的房间换了窗帘，第二天你在地板上看到陌生的光斑，愣了一会儿才想起缘故。",
      "偶然在街上遇到旧识，对方认出了你惯用的手势。你们聊的都是最近的雨，没有问彼此过得够不够好。",
      "餐桌比过去多了几把不配套的椅子，你给最吱呀作响的一把紧了螺丝，午饭时偏偏有点想念那声响。",
      "理完一抽屉旧钥匙，竟还有一把没人说得出开哪里的门。大家商量了一会儿，仍把它挂回原处。",
      "今天没人有空一起吃晚饭。你把拿手菜分成小碟摆开，郑重地给自己留了靠窗的位置。",
      "回去探望家人时，你终于能在墙根找到少年时藏过东西的裂缝。里面是空的，伸手的动作却还记得。",
      "朋友搬去了另一片街区，你们在两个地方各买一只相似的杯子，通话时就这么隔空碰了一下。",
      "旧衣上那颗早该换的纽扣终于掉了，你在抽屉底摸到同色的一粒，像是它一直在等今天。",
      "有人把年轻时的合影发来，群里猜了半晚当时吃的是什么，始终没人猜对你手里那一碗。",
      "你提早一点出门，绕去看那家总在关门后路过的花店。白天的店比想象中安静，门铃却很清亮。"
    ]
  },
  {
    age: [
      60,
      99
    ],
    scenes: [
      "你起得很早，给桌上两盆植物转了半圈。午后才发现有一盆一直追着玻璃上的倒影长。",
      "午睡醒来，一时分不清楼下叫卖的是今早那家还是旧年那家。你开窗听到结尾，才认出新的尾音。",
      "你把汤勺摆在老位置，来做客的年轻人却先伸手拿到。你笑了，自己也是这样学会这一桌规矩的。",
      "一位没人记得最初怎么认识的老朋友打来电话。你们认真回忆片刻，最后决定从今天重新认识一回。",
      "屋里那张软塌塌的旧坐垫被补上了一角新布。你坐下去时，最熟悉的还是中间那点微微的凹陷。",
      "你沿街慢慢认门牌。后来搬来的人家换了门，但几道门槛上的磨痕还朝着从前的方向。",
      "旧菜谱上有一行字被蒸汽洇开了，你把锅盖掀开闻了闻，划掉那行字，留了一圈小小的油印。",
      "有人提着礼物来认你家门，走时忘了带空篮。你把篮子挂在门后，当成给下回见面留的借口。",
      "家人劝你把没用的旧报纸扔掉。你先抽出天气栏，夹在记事本里，那天的雨你确实还记得。",
      "阳光照进屋时，墙上的钟影比指针走得慢些。你挪了椅子，安静坐到了两根影子重合。"
    ]
  },
  {
    age: [
      100,
      220
    ],
    scenes: [
      "从前熟悉的星座已偏离原处，你仍按原来的角度仰头看了片刻，才慢慢转过去。",
      "你去找少年时那条路，地图早换过许多版，街口卖热汤的人却照样往碗底撒一点葱花。",
      "屋外来了访客，很年轻，想听一件你从来没讲过的小事。你想了半晌，告诉他自己小时候不肯吃豆皮。",
      "档案馆请你给一张老照片断代，你说不准年份，却认得相纸边缘的缺口出自哪把剪刀。",
      "你把跨了一个世纪的旧信摊在桌面，没有拆第二次。纸与纸合拢时发出的响声，本身已很像回信。",
      "云层的颜色如今可以人工调节，你坚持在窗边等了一晚，终于等到一抹没安排过的灰蓝。",
      "旧历书上的日期没人再使用。你还是把今天细细圈起来，像小时候等一次普通的假期。",
      "你在地球和远方各存了一段晚风的录音，睡前随手按下一段。今晚听完，仍没分辨出是哪颗星球。",
      "你在一张全新的星图边沿画了一只平凡的茶杯。过了这许多年，杯柄仍然朝右边。",
      "看过太多次新纪元的日出，你开始记下日落之后第一扇亮起的窗。今晚那盏灯有些摇晃。"
    ]
  }
];

// ../data/talents.json
var talents_default = [
  {
    id: "night-grill",
    name: "半夜外卖召唤师",
    brief: "听得出三条街外哪家在烤串",
    rarity: "common",
    effect: "体质 -1，快乐常驻，心态 +3、寿元 -1",
    description: "凌晨两点不点一份烧烤，总觉得这一天没有闭环。",
    statDelta: { str: -1, spr: 3, lif: -1 },
    rule: { route: "food", perk: "joy", age: 19, event: "凭听声分辨出三条街外的烤串摊，夜宵互助会推你当了会长。" },
    tags: ["夜宵熟客"]
  },
  {
    id: "wrong-turn",
    name: "路痴但总能撞见好店",
    brief: "迷路时更容易撞见奇遇",
    rarity: "common",
    effect: "智力 -1，隐藏奇遇率 +15%，心态 +1",
    description: "导航说直走，你拐进了巷子深处，顺手发现一家神级拉面摊。",
    statDelta: { int: -1, spr: 1 },
    rule: { perk: "detour" },
    tags: ["走岔达人"]
  },
  {
    id: "dinner-video",
    name: "电子榨菜鉴赏家",
    brief: "少年时不易被压力拖垮",
    rarity: "common",
    effect: "家境 +0，12~25 岁压力免疫，心态 +3",
    description: "只要下饭视频选得对，白米饭也能吃出满汉全席的幸福。",
    statDelta: { mny: 0, spr: 3 },
    rule: { perk: "calm" },
    tags: ["饭点无忧"]
  },
  {
    id: "blank-face",
    name: "天然呆护盾",
    brief: "遇上社交冷场也能稳住",
    rarity: "rare",
    effect: "颜值 +2，社交尴尬伤害减半，心态 +1",
    description: "只要你自己没意识到冷场，尴尬的就是全世界。",
    statDelta: { chr: 2, spr: 1 },
    rule: { perk: "shield" },
    tags: ["镇定自若"]
  },
  {
    id: "thrift",
    name: "二手市场捡漏王",
    brief: "每十年有一次捡漏机会",
    rarity: "rare",
    effect: "家境 +2，每 10 年额外财富检定，心态 +1",
    description: "花三十块淘回来的破茶壶，转手被收藏家加了三个零。",
    statDelta: { mny: 2, spr: 1 },
    rule: { perk: "thrift", route: "business" },
    tags: ["识货"]
  },
  {
    id: "test-kitchen",
    name: "厨房核爆研发者",
    brief: "家政课上能炒出发明奖",
    rarity: "rare",
    effect: "体质 +1，解锁【黑暗料理界】支线，心态 +1",
    description: "你只是想煎个蛋，消防车却已经在楼下待命了。",
    statDelta: { str: 1, spr: 1 },
    rule: { route: "kitchen", age: 15, event: "家政课那颗会自己弹出锅的荷包蛋，被老师以发明作品名义送展。" },
    tags: ["摇锅学徒"]
  },
  {
    id: "cat-envoy",
    name: "猫猫外交官",
    brief: "流浪猫认得你，偶尔带路",
    rarity: "rare",
    effect: "颜值 +1，全镇流浪动物好感拉满，心态 +1",
    description: "你路过巷口时，整条街的橘猫都会排成两列向你致敬。",
    statDelta: { chr: 1, spr: 1 },
    rule: { perk: "cats", age: 8, event: "猫群领你找到了丢失的钥匙，还把半条小鱼干当作停车费。" },
    tags: ["猫群之友"]
  },
  {
    id: "masked-star",
    name: "社恐但全网爆红",
    brief: "戴上面具，反倒容易走红",
    rarity: "epic",
    effect: "颜值 +2，解锁【蒙面顶流】支线，心态 +1",
    description: "本来只是想发条吐槽视频，醒来发现粉丝破了三百万。",
    statDelta: { chr: 2, spr: 1 },
    rule: { route: "masked" },
    tags: ["蒙面新人"]
  },
  {
    id: "night-cultivator",
    name: "熬夜修仙预备役",
    brief: "从熬夜开始修仙",
    rarity: "epic",
    effect: "体质 +2，智力 +2，解锁【都市轻修仙】隐藏线，心态 +1",
    description: "别人通宵掉头发，你通宵居然隐约摸到了炼气期门槛。",
    statDelta: { str: 2, int: 2, spr: 1 },
    rule: { route: "immortal" },
    tags: ["摸到灵气"]
  },
  {
    id: "old-watch",
    name: "祖传神秘旧怀表",
    brief: "第一次命悬一线时能倒拨时间",
    rarity: "epic",
    effect: "家境 +1，首次致命危机倒拨怀表，寿元 +12、心态 +4",
    description: "关键时刻指针倒转了三格，把你从社死边缘硬生生拽了回来。",
    statDelta: { mny: 1 },
    rule: { perk: "watch" },
    tags: ["怀表守时"]
  },
  {
    id: "read-room",
    name: "满级人类观察家",
    brief: "做生意时更容易遇到好事",
    rarity: "epic",
    effect: "智力 +3，商战与职场事件胜率大幅提升",
    description: "别人还没张嘴，你已经把对方的底牌算得明明白白。",
    statDelta: { int: 3 },
    rule: { perk: "observer", route: "business" },
    tags: ["善察人心"]
  },
  {
    id: "koi",
    name: "锦鲤附体·天选欧皇",
    brief: "好事更容易落到你头上",
    rarity: "legendary",
    effect: "全属性 +2，抽奖与奇遇必出正向高光，心态 +1",
    description: "买瓶饮料连中七次再来一瓶，便利店老板见你就头疼。",
    statDelta: { chr: 2, int: 2, str: 2, mny: 2, spr: 1 },
    rule: { perk: "luck" },
    tags: ["鸿运当头"]
  },
  {
    id: "echo",
    name: "平行世界记忆残响",
    brief: "有机会遇见另一个自己",
    rarity: "legendary",
    effect: "智力 +3，颜值 +2，解锁【跨次元重逢】隐藏线",
    description: "总觉得梦里有个熟悉的身影，正隔着屏幕笑嘻嘻地看着自己。",
    statDelta: { int: 3, chr: 2 },
    rule: { route: "echo" },
    tags: ["次元共鸣"]
  },
  {
    id: "legacy",
    name: "百亿继承人体验卡",
    brief: "成年那天收到一串遗产钥匙",
    rarity: "legendary",
    effect: "家境直接 +6，触发【豪门荒诞剧】专属事件链",
    description: "十八岁生日那天，失联多年的远房叔公递来一串数不清的钥匙。",
    statDelta: { mny: 6 },
    rule: { route: "heir", age: 18, event: "远房叔公递来一大串钥匙。核对遗嘱才发现，继承的第一项产业是全城寄存柜。" },
    tags: ["豪门"]
  },
  {
    id: "stage",
    name: "绝对音感与舞台光环",
    brief: "从小就有登台巡演的本钱",
    rarity: "legendary",
    effect: "颜值 +3，解锁【世界巡演巨星】传说路线，心态 +1",
    description: "哪怕只是在街角随口哼两句，路过的人都会停下脚步鼓掌。",
    statDelta: { chr: 3, spr: 1 },
    rule: { route: "stage" },
    tags: ["舞台常客"]
  },
  {
    id: "mayor",
    name: "莫名其妙的镇长体质",
    brief: "每十年都有人推你参选",
    rarity: "epic",
    effect: "颜值 +1，智力 +2，每十年触发离谱竞选事件，心态 +1",
    description: "你明明只想去买菜，怎么走着走着就被街坊抬上了主席台？",
    statDelta: { chr: 1, int: 2, spr: 1 },
    rule: { perk: "mayor" },
    tags: ["街坊信任"]
  },
  {
    id: "umbrella",
    name: "移动晴雨预报",
    brief: "带上伞就能影响春游天气",
    rarity: "common",
    effect: "智力 +1，七岁发现天气窍门，心态 +1",
    description: "你一带伞就放晴，运动会组委会开始提前预约。",
    statDelta: { int: 1, spr: 1 },
    rule: { age: 7, event: "全班凑钱请你把伞带上，春游果然一滴雨都没下。" },
    tags: ["识天色"]
  },
  {
    id: "receipt",
    name: "发票折纸大师",
    brief: "废小票也能折出第一笔生意",
    rarity: "common",
    effect: "智力 +1，二十二岁收获第一桶金，心态 +1",
    description: "账没记明白，折出来的千纸鹤先被老板买走了。",
    statDelta: { int: 1, spr: 1 },
    rule: { age: 22, event: "把报废小票折成的纸鹤摆在收银台，有人专门坐车来买。", bonus: { mny: 2 } },
    tags: ["会记小账"]
  },
  {
    id: "train",
    name: "末班车磁铁",
    brief: "错过末班车前会遇上一位老师",
    rarity: "common",
    effect: "体质 +1，十七岁解锁夜游，心态 +1",
    description: "再晚跑到站台，司机师傅总能刚好看见你挥手。",
    statDelta: { str: 1, spr: 1 },
    rule: { age: 17, event: "末班车司机多等了你半分钟，车上唯一的乘客教会你认北斗星。" },
    tags: ["夜路熟客"]
  },
  {
    id: "queue",
    name: "排队队尾风向标",
    brief: "光在店门口站着就能招客",
    rarity: "common",
    effect: "家境 +1，二十岁多一笔外快，心态 +1",
    description: "你排在哪条队，后面的人就相信那里有好东西。",
    statDelta: { mny: 1, spr: 1 },
    rule: { age: 20, event: "被新店请去站门口看报纸。一小时后，门前排到了下个路口。", bonus: { mny: 1 } },
    tags: ["队尾行家"]
  },
  {
    id: "button",
    name: "电梯关门礼仪官",
    brief: "按住一次电梯，可能交到挚友",
    rarity: "common",
    effect: "颜值 +1，十三岁结识新友，心态 +1",
    description: "你替陌生人按住开门键，对方替你保住最后一个蛋挞。",
    statDelta: { chr: 1, spr: 1 },
    rule: { age: 13, event: "为了等一台轮椅按住电梯，错过早读，倒在楼下认识了日后的挚友。" },
    tags: ["乐于助人"]
  },
  {
    id: "soup",
    name: "保温杯蹦迪客",
    brief: "带着保温杯也能跳一辈子舞",
    rarity: "common",
    effect: "体质 +2，四十五岁培养新习惯，心态 +1、寿元 +4",
    description: "灯球亮起时你先拧开杯盖，等枸杞泡得正好。",
    statDelta: { str: 2, spr: 1, lif: 4 },
    rule: { age: 45, event: "练完舞后分给队友一壶热茶，第二天整队人都背上了保温杯。" },
    tags: ["温壶在手"]
  },
  {
    id: "nap",
    name: "三分钟入睡选手",
    brief: "午休睡得快，接力跑得快",
    rarity: "common",
    effect: "体质 +1，十五岁午休恢复体力，心态 +1、寿元 +3",
    description: "只要眼皮碰头，隔壁装修也像一首摇篮曲。",
    statDelta: { str: 1, spr: 1, lif: 3 },
    rule: { age: 15, event: "午休铃还没响完你就睡着了。下午接力时你跑出全班最快的一棒。", bonus: { str: 1 } },
    tags: ["安眠"]
  },
  {
    id: "coupon",
    name: "折扣券考古员",
    brief: "攒下的旧券多年后还能兑现",
    rarity: "rare",
    effect: "家境 +2，三十一岁兑出旧券，心态 +1",
    description: "钱包深处总有一张刚好还能抵五块的祖传神券。",
    statDelta: { mny: 2, spr: 1 },
    rule: { age: 31, event: "揣着十年前的终身兑换券找到老店，老板亲手给你盛了碗面。", bonus: { mny: 1 } },
    tags: ["折扣猎手"]
  },
  {
    id: "radio",
    name: "收音机调台员",
    brief: "能从深夜电台听到寻猫线索",
    rarity: "common",
    effect: "智力 +1，十一岁第一次上电台，心态 +1",
    description: "天线向左歪三度，就能收到隔壁镇的寻猫启事。",
    statDelta: { int: 1, spr: 1 },
    rule: { age: 11, event: "深夜在电台听见寻猫启事，循着窗外的叫声把橘猫送回了家。" },
    tags: ["收听来信"]
  },
  {
    id: "kite",
    name: "风筝线修理铺",
    brief: "一场大风能给你送来一摊生意",
    rarity: "rare",
    effect: "体质 +2，二十七岁留住一场风，心态 +1、寿元 +1",
    description: "握着一团缠成毛球的线，你看见的全是商机。",
    statDelta: { str: 2, spr: 1, lif: 1 },
    rule: { age: 27, event: "一场大风送来十七只断线风筝，你站在桥头做了一下午免费修理。", bonus: { chr: 1 } },
    tags: ["修线能手"]
  },
  {
    id: "stamp",
    name: "邮戳收集狂",
    brief: "你寄出的信会有远方的回音",
    rarity: "common",
    effect: "家境 -1，十六岁收到远方回信，心态 +1",
    description: "写信的目的从来很明确，信封比里面的信要厚。",
    statDelta: { mny: -1, spr: 1 },
    rule: { age: 16, event: "集齐沿河七个镇的邮戳后，最远的邮局寄来了第八枚。", bonus: { int: 2 } },
    tags: ["通信地址"]
  },
  {
    id: "bakery",
    name: "面包边外交术",
    brief: "剩下的面包能帮你交朋友",
    rarity: "rare",
    effect: "颜值 +2，十九岁收获同盟，心态 +1",
    description: "总能用一袋隔夜面包和楼下鸽子谈成合作。",
    statDelta: { chr: 2, spr: 1 },
    rule: { route: "food", age: 19, event: "你把当天卖剩的面包分给赶末班车的人，第二天收到了写满留言的一面墙。" },
    tags: ["面包学徒"]
  },
  {
    id: "repair",
    name: "万能螺丝收容所",
    brief: "攒下的小零件总有派上用场的一天",
    rarity: "rare",
    effect: "智力 +2，二十四岁独立修复机器，心态 +1",
    description: "多余的螺丝你从来不丢，因为它们都有下一站。",
    statDelta: { int: 2, spr: 1 },
    rule: { age: 24, event: "全厂停工等一个零件。你打开饼干盒，把压箱底的小螺丝递了过去。", bonus: { mny: 2 } },
    tags: ["修理能手"]
  },
  {
    id: "balcony",
    name: "阳台土豆大亨",
    brief: "一只旧盆就能种起自己的菜园",
    rarity: "rare",
    effect: "家境 +1，开启小镇隐士路线，心态 +1、寿元 +2",
    description: "买菜钱省了下来，整栋楼开始研究你的花盆。",
    statDelta: { mny: 1, spr: 1, lif: 2 },
    rule: { route: "hermit", age: 14, event: "从漏水的搪瓷盆里刨出第一窝土豆，给每个邻居都分了两个。" },
    tags: ["乡土根脉"]
  },
  {
    id: "chess",
    name: "公园棋局替补",
    brief: "六十岁还能和老对手下一盘棋",
    rarity: "common",
    effect: "智力 +1，六十岁重逢棋友，心态 +1",
    description: "棋艺还没学明白，保温瓶倒是认全了。",
    statDelta: { int: 1, spr: 1 },
    rule: { age: 60, event: "在老棋摊摆好失传多年的残局，第一位停步的正是当年的对手。" },
    tags: ["棋友遍城"]
  },
  {
    id: "busker",
    name: "红绿灯即兴歌手",
    brief: "随口哼的曲子可能被人记下来",
    rarity: "rare",
    effect: "颜值 +2，舞台路线权重上升，心态 +1",
    description: "等灯的九十秒，足够你唱完副歌再谢一次幕。",
    statDelta: { chr: 2, spr: 1 },
    rule: { route: "stage", age: 23, event: "街角一小段哼唱被写进曲谱，曲名就叫《还剩十二秒》。" },
    tags: ["舞台常客"]
  },
  {
    id: "pencil",
    name: "铅笔用到最后",
    brief: "考试最后一刻也能沉住气",
    rarity: "common",
    effect: "家境 +1，十八岁耐住长考，心态 +1",
    description: "别人带了半袋文具，你一支短铅笔还够写两份卷。",
    statDelta: { mny: 1, spr: 1 },
    rule: { age: 18, event: "长考最后十分钟，手心那支短铅笔写出了最漂亮的一行答案。", bonus: { int: 1 } },
    tags: ["耐住长考"]
  },
  {
    id: "night-shift",
    name: "月亮打卡同事",
    brief: "夜班是你的修行时间",
    rarity: "epic",
    effect: "智力 +2，体质 +1，进入修仙候选，寿元 -2",
    description: "总说月亮先下班你再睡，月亮已经申请了调休。",
    statDelta: { int: 2, str: 1, lif: -2 },
    rule: { route: "immortal" },
    tags: ["摸到灵气"]
  },
  {
    id: "mask",
    name: "口罩时装评论家",
    brief: "镜头前只露双眼也能走红",
    rarity: "rare",
    effect: "颜值 +1，蒙面路线权重上升，心态 +1",
    description: "口罩一戴你就妙语连珠，摘下来只会说谢谢。",
    statDelta: { chr: 1, spr: 1 },
    rule: { route: "masked", age: 21, event: "用只露眼睛的镜头录了穿搭点评，第一条评论是「能教教我怎么眨眼吗」。" },
    tags: ["蒙面新人"]
  },
  {
    id: "alley",
    name: "巷口旧书房",
    brief: "有间旧书房，可以慢慢过日子",
    rarity: "rare",
    effect: "智力 +2，小镇隐士路线权重上升，心态 +1、寿元 +2",
    description: "书店老板说借期不限，你顺手把书架也修好了。",
    statDelta: { int: 2, spr: 1, lif: 2 },
    rule: { route: "hermit" },
    tags: ["乡土根脉"]
  },
  {
    id: "cinema",
    name: "散场字幕留守者",
    brief: "散场后坐一会，银幕还有秘密",
    rarity: "epic",
    effect: "智力 +2，颜值 +1，触发银幕重逢，心态 +1",
    description: "总要等最后一行字幕，天知道后面还有谁的名字。",
    statDelta: { int: 2, chr: 1, spr: 1 },
    rule: { route: "echo", age: 26, event: "散场后银幕亮了一秒，你看到另一个自己也捏着半张电影票。" },
    tags: ["次元共鸣"]
  },
  {
    id: "lunchbox",
    name: "便当盖预言家",
    brief: "便当盖上的花纹能给你线索",
    rarity: "rare",
    effect: "智力 +1，厨房路线权重上升，心态 +1",
    description: "饭盒一打开，你从汤汁走向读出了今天的运势。",
    statDelta: { int: 1, spr: 1 },
    rule: { route: "kitchen", age: 12, event: "你按便当里酱汁的花纹押中了运动会接力名次，体育委员请你加餐。" },
    tags: ["摇锅学徒"]
  },
  {
    id: "auction",
    name: "菜场举牌冠军",
    brief: "从菜场的叫价里学做生意",
    rarity: "epic",
    effect: "家境 +2，智力 +1，偏向商界传奇，心态 +1",
    description: "大拍卖场里最后一个出价的人，先问了葱送不送。",
    statDelta: { mny: 2, int: 1, spr: 1 },
    rule: { route: "business" },
    tags: ["识货"]
  },
  {
    id: "book",
    name: "一本正经盖章",
    brief: "从小就有人把东西托付给你",
    rarity: "common",
    effect: "颜值 +1，九岁第一次当选，心态 +1",
    description: "你带去班会的那枚橡皮章，比竞选宣言好用多了。",
    statDelta: { chr: 1, spr: 1 },
    rule: { age: 9, event: "全班投票选你保管失物招领箱，聘书是你自己用橡皮章盖的。" },
    tags: ["街坊信任"]
  },
  {
    id: "thermos",
    name: "汤圆慢跑俱乐部",
    brief: "跑过终点会有一碗热汤圆",
    rarity: "rare",
    effect: "体质 +2，三十六岁跑过终点，心态 +1、寿元 +4",
    description: "报名马拉松时只问了一句，补给站有芝麻馅的吗。",
    statDelta: { str: 2, spr: 1, lif: 4 },
    rule: { age: 36, event: "在终点接过志愿者递来的汤圆，那是你最后五公里唯一惦记的事。", bonus: { str: 2 } },
    tags: ["长跑习惯"]
  },
  {
    id: "island",
    name: "一人小卖部",
    brief: "四十岁能挂起自己的店牌",
    rarity: "rare",
    effect: "家境 +2，四十岁换份工作，心态 +1",
    description: "你的店没有员工大会，只有自己给自己递瓜子。",
    statDelta: { mny: 2, spr: 1 },
    rule: { route: "hermit", age: 40, event: "在村口挂起木牌，第一笔生意是拿两颗纽扣换一本旧杂志。" },
    tags: ["自营家学"]
  },
  {
    id: "second-take",
    name: "全城替身演员",
    brief: "随时准备替人登台",
    rarity: "epic",
    effect: "体质 +2，颜值 +1，舞台路线权重上升，心态 +1",
    description: "合照里总有个似曾相识的背影，那多半是你。",
    statDelta: { str: 2, chr: 1, spr: 1 },
    rule: { route: "stage" },
    tags: ["舞台常客"]
  },
  {
    id: "lost-found",
    name: "失物招领之神",
    brief: "拾到的旧物会牵出平行世界",
    rarity: "legendary",
    effect: "全属性 +1，开启跨次元重逢，心态 +1",
    description: "别人来找丢掉的围巾，你替人捡回了一个夏天。",
    statDelta: { chr: 1, int: 1, str: 1, mny: 1, spr: 1 },
    rule: { route: "echo" },
    tags: ["次元共鸣"]
  },
  {
    id: "inn",
    name: "祖屋有十扇门",
    brief: "推开祖屋的门就有遗产线索",
    rarity: "epic",
    effect: "家境 +3，开启豪门荒诞剧，心态 +1",
    description: "亲戚说只留下一间房，房子的门牌从一排到十。",
    statDelta: { mny: 3, spr: 1 },
    rule: { route: "heir" },
    tags: ["豪门"]
  },
  {
    id: "turnip",
    name: "萝卜雕花世家",
    brief: "拿一根萝卜也能走上厨师路",
    rarity: "rare",
    effect: "智力 +2，厨房路线权重上升，心态 +1",
    description: "别人的汤里有块萝卜，你的汤里有座小镇。",
    statDelta: { int: 2, spr: 1 },
    rule: { route: "kitchen" },
    tags: ["摇锅学徒"]
  },
  {
    id: "bells",
    name: "铃铛声控灯",
    brief: "第一次演出的观众就在楼道里",
    rarity: "common",
    effect: "颜值 +1，六岁办第一场演出，心态 +1",
    description: "路灯需要掌声才能亮，你一直以为它是你的观众。",
    statDelta: { chr: 1, spr: 1 },
    rule: { age: 6, event: "对着楼道灯唱完一首歌，邻居真的探出头给你鼓起了掌。" },
    tags: ["乐感敏锐"]
  },
  {
    id: "moon",
    name: "月台尽头寄信人",
    brief: "在月台尽头寻找修仙的入口",
    rarity: "legendary",
    effect: "智力 +3，体质 +1，开启都市修仙，心态 +1、寿元 +3",
    description: "信封上只写着下个满月，邮差却真的替你收走了。",
    statDelta: { int: 3, str: 1, spr: 1, lif: 3 },
    rule: { route: "immortal" },
    tags: ["摸到灵气"]
  },
  {
    id: "mystery-box",
    name: "神秘的小盒子",
    brief: "活到百岁就能开盒续命",
    rarity: "legendary",
    effect: "活到百岁时打开盒子，寿元 +120",
    description: "盒底刻了一百道短横。谁也没看过扣环松开时，最后一道是什么颜色。",
    statDelta: {},
    tags: ["百岁之约"],
    rule: { route: "immortal" }
  },
  {
    id: "cthulhu-whisper",
    name: "不可名状的低语",
    brief: "听见低语，天分与心态一起摇晃",
    rarity: "epic",
    effect: "智力 +3、心态 -2，低语会扭曲心态与能力",
    description: "你听得懂冰箱在抱怨什么；麻烦在于，冰箱也知道你每晚在想什么。",
    statDelta: { int: 3, spr: -2 },
    tags: ["耳畔低语"],
    rule: { route: "echo" }
  },
  {
    id: "magic-wand",
    name: "二手魔法棒",
    brief: "八岁觉醒，二十岁交还魔法棒",
    rarity: "epic",
    effect: "八岁觉醒体质 +8，须应对踢馆，二十岁退役",
    description: "摊主保证这根棒能亮到成年，售后电话接起来却是小卖部。",
    statDelta: {},
    tags: ["未拆魔法棒"],
    rule: { route: "stage" }
  },
  {
    id: "phoenix-ash",
    name: "绝境反杀体质",
    brief: "第一次陷入绝境时有机会翻盘",
    rarity: "legendary",
    effect: "首次家境跌至 -6 或心态归零时绝境翻盘",
    description: "口袋里藏着一撮灰，最糟糕的时候才肯闪起一点像样的火。",
    statDelta: {},
    tags: ["余烬未冷"],
    rule: {}
  },
  {
    id: "glass-cannon",
    name: "燃命卷王",
    brief: "拿寿命换过人的头脑",
    rarity: "rare",
    effect: "智力 +4、寿元 -5，加班可换来高收益",
    description: "你的计划表永远提前两小时，就是没给计划表的主人留下午觉。",
    statDelta: { int: 4, lif: -5 },
    tags: ["996社畜"],
    rule: { route: "business" }
  },
  {
    id: "crypto-yolo",
    name: "梭哈之王",
    brief: "敢押上一切，也可能一把赔光",
    rarity: "rare",
    effect: "家境 +2、心态 -1，解锁高杠杆与爆仓路线",
    description: "交易所的蜡烛图都没你画得直，你惯用的买入键只剩半截字。",
    statDelta: { mny: 2, spr: -1 },
    tags: ["敢押身家"],
    rule: { route: "business" }
  },
  {
    id: "iron-stomach",
    name: "铁胃达人",
    brief: "试吃别人吃不下的东西",
    rarity: "common",
    effect: "体质 +3，能把试吃风波变成机会",
    description: "深夜摊主把你吃完还肯回头的程度，当作新品上市的最后标准。",
    statDelta: { str: 3 },
    tags: ["铁胃"],
    rule: { route: "food" }
  },
  {
    id: "longevity-tea",
    name: "枸杞保温杯",
    brief: "开局多八年寿元",
    rarity: "common",
    effect: "寿元 +8，养生和散步另有收获",
    description: "杯底那几粒枸杞换了多少回没人记得，换班的医生倒都认得你的杯盖。",
    statDelta: { lif: 8 },
    tags: ["温壶在手"],
    rule: { route: "hermit" }
  },
  {
    id: "gossip-magnet",
    name: "热搜体质",
    brief: "一出风头，就容易招来争议",
    rarity: "epic",
    effect: "颜值 +3、心态 -1，争议和声量一同找上门",
    description: "不出声也能贡献表情包，转发最多的那张还是刚睁眼的证件照。",
    statDelta: { chr: 3, spr: -1 },
    tags: ["全网黑红"],
    rule: { route: "masked" }
  },
  {
    id: "born-lucky-fool",
    name: "傻人有傻福",
    brief: "少些聪明，多些好运",
    rarity: "rare",
    effect: "智力 -2、心态 +4，幸运事件更常找上门",
    description: "你一直相信错过一班车会有下一班，下一班偶尔还真是花车。",
    statDelta: { int: -2, spr: 4 },
    tags: ["鸿运当头"],
    rule: { perk: "luck" }
  },
  {
    id: "understudy",
    name: "永远的替角",
    brief: "从替角开始闯舞台",
    rarity: "rare",
    effect: "颜值 +2、心态 +1，提前拿到少年隐藏试镜机会",
    description: "别人盼主角发烧，你连主角的替班作息都一起背熟了。",
    statDelta: { chr: 2, spr: 1 },
    tags: ["舞台常客"],
    rule: { route: "stage" }
  },
  {
    id: "night-nurse",
    name: "急诊家属卡",
    brief: "遭遇病痛时多一份准备",
    rarity: "rare",
    effect: "体质 +1、寿元 +4，长期病痛时多一份准备",
    description: "你记得医院每条近路，连凌晨三点哪架自动柜还有热粥也清楚。",
    statDelta: { str: 1, lif: 4 },
    tags: ["诊室熟客"],
    rule: {}
  },
  {
    id: "seed-bank",
    name: "祖传种子罐",
    brief: "带着祖传种子过田园生活",
    rarity: "common",
    effect: "心态 +2、寿元 +2，暮年可走养生路",
    description: "罐上没有保质期，长辈说能把种子种出来的人，自有下一罐。",
    statDelta: { spr: 2, lif: 2 },
    tags: ["乡土根脉"],
    rule: { route: "hermit" }
  },
  {
    id: "carbon-copy",
    name: "错版出生证",
    brief: "出生证上藏着另一个自己的线索",
    rarity: "epic",
    effect: "智力 +2、寿元 +3，与银幕另一侧发生共鸣",
    description: "证件上多了一张淡淡的重影，你换过三次证，它也换过三次姿势。",
    statDelta: { int: 2, lif: 3 },
    tags: ["次元共鸣"],
    rule: { route: "echo" }
  },
  {
    id: "microcredit",
    name: "空钱包掌柜",
    brief: "背着债也能从头做生意",
    rarity: "rare",
    effect: "家境 -3、智力 +3，负债中可翻身",
    description: "你记的第一本账至今只有借方，贷方那一栏一直写着明天见。",
    statDelta: { mny: -3, int: 3 },
    tags: ["寒门"],
    rule: { route: "business" }
  },
  {
    id: "weather-vane",
    name: "引雷体质",
    brief: "下雨打雷时留意修行机会",
    rarity: "epic",
    effect: "体质 +2、寿元 +3，雷雨时可走修仙分支",
    description: "你出现的地方避雷针总朝同一侧歪，物业解释这是季风。",
    statDelta: { str: 2, lif: 3 },
    tags: ["摸到灵气"],
    rule: { route: "immortal" }
  }
];

// ../data/directions.json
var directions_default = {
  childhood: [
    {
      id: "childhood-mudbank",
      track: "field",
      route: "naturalist",
      direction: "河滩观察员",
      label: "守完一场涨潮，替鸟蛋换个高窝",
      sceneTags: "rubber boots, riverbank, reed nest, rising tide, low morning sun",
      effect: { str: 2, spr: 1 },
      followup: { delay: 2, text: "涨水时垫高的巢又有了新客，你在去年的测线旁添了三双小脚印。", effect: { int: 2 } }
    },
    {
      id: "childhood-bell",
      track: "craft",
      route: "engineering",
      direction: "修铃学徒",
      label: "拆开坏车铃，给校门口的修车摊打下手",
      sceneTags: "bicycle bell, workbench, brass spring, striped awning",
      effect: { int: 2, mny: -1 },
      followup: { delay: 3, text: "小车队的领骑员认出你刻在铃盖里的字，请你给全队调出错开的铃声。", effect: { mny: 2, chr: 1 } }
    },
    {
      id: "childhood-steam",
      track: "kitchen",
      route: "food",
      direction: "灶边传人",
      label: "留下给包子摊捏最后一笼褶子",
      sceneTags: "bamboo steamers, pleated buns, flour on cheeks, street stall",
      effect: { str: 1, spr: 2 },
      followup: { delay: 2, text: "老板开新店时把你捏得歪歪扭扭的那只包子画上了价目表。", effect: { chr: 2 } }
    },
    {
      id: "childhood-puppets",
      track: "stage",
      route: "stage",
      direction: "影戏班童伶",
      label: "把手电架上板凳，给街坊演窗影戏",
      sceneTags: "paper shadow puppets, flashlight, linen curtain, courtyard at dusk",
      effect: { chr: 2, spr: 1 },
      followup: { delay: 1, text: "隔壁街借走幕布演了一晚，回来时多了两只剪给你的纸角色。", effect: { spr: 2, chr: 1 } }
    },
    {
      id: "childhood-quiet-desk",
      track: "care",
      route: "education",
      direction: "手语同桌",
      label: "为听不见铃声的同桌画换课卡",
      sceneTags: "colorful cue cards, wooden school desks, hands signing, classroom window",
      effect: { spr: 2, int: 1 },
      followup: { delay: 3, text: "新同学进班时不用等老师介绍，课桌角上已经贴好了你画的第一套手势。", effect: { chr: 2 } }
    },
    {
      id: "childhood-seed-fair",
      track: "market",
      route: "business",
      direction: "集市小掌柜",
      label: "用一袋花籽开个只许换物的摊",
      sceneTags: "seed envelopes, chalk price board, folding market table, curious children",
      effect: { mny: 2, spr: -1 },
      followup: { delay: 2, text: "你当年换出去的种子开了一条街，来赶集的人带着盆栽来认原来的袋子。", effect: { mny: 2, str: 1 } }
    },
    {
      id: "childhood-names",
      track: "archive",
      route: "journalism",
      direction: "故事收集员",
      label: "替老照相馆找出合影背面没写的人名",
      sceneTags: "contact prints, magnifying glass, handwritten names, photo shop",
      effect: { int: 2, chr: 1 },
      followup: { delay: 3, text: "你认出的那位邮差带来一叠信，答谢的方式是让你给他补拍一张正脸。", effect: { spr: 2 } }
    },
    {
      id: "childhood-crystal",
      track: "veil",
      route: "immortal",
      direction: "灵矿听音人",
      label: "把会响的石头带去见地质老师",
      sceneTags: "glowing geode, school lab, tuning fork, dark blue reflections",
      effect: { int: 3, spr: -1 },
      followup: { delay: 3, text: "石头在地质柜里又响了一次，声音的间隔刚好拼成你童年家的门铃。", effect: { lif: 3 } },
      requires: { talents: ["mystery-box", "magic-wand", "night-cultivator", "moon"] }
    },
    {
      id: "childhood-secret",
      track: "bonds",
      route: "kinship",
      direction: "守约的朋友",
      label: "把本来答应参赛的下午留给要转学的朋友",
      sceneTags: "half-packed bedroom, friendship bracelets, school sports jersey on chair, afternoon light",
      effect: { spr: 3, chr: -1 },
      followup: { delay: 3, text: "一个陌生地址寄来半张合照，朋友还记得那天你们用蓝笔在背面画的秘密暗号。", effect: { spr: 3 } }
    },
    {
      id: "childhood-two-homes",
      track: "journey",
      route: "traveler",
      direction: "两地的小乘客",
      label: "用一整个假期轮流住两家，自己保管往返车票",
      sceneTags: "small suitcase, two front doors, bus ticket, summer roadside",
      effect: { int: 2, spr: -1 },
      followup: { delay: 2, text: "后来再搬家时，你先把两边的地址写进同一本册子。第一页夹的还是那张早已失效的儿童票。", effect: { str: 2, spr: 2 } }
    }
  ],
  school: [
    {
      id: "school-weather",
      track: "field",
      route: "science",
      direction: "屋顶气象员",
      label: "向学校借半个屋顶，架一只手制风标",
      sceneTags: "rooftop weather station, copper wind vane, school uniform, storm horizon",
      effect: { int: 3, str: 1 },
      followup: { delay: 3, text: "你把三年的风向抄给渡口，船工用它决定哪天该多留一根缆绳。", effect: { mny: 2, int: 1 } }
    },
    {
      id: "school-ferry",
      track: "craft",
      route: "navigation",
      direction: "渡口机修生",
      label: "在轮渡厂过暑假，把第一台泵拆给师傅看",
      sceneTags: "engine room, ferry pump, oil-stained overalls, green inspection lamp",
      effect: { str: 3, int: 1 },
      followup: { delay: 4, text: "实习手册里的水泵图被贴上船舱；新学员先学会的，是你在死角补画的那根管。", effect: { int: 2, mny: 2 } }
    },
    {
      id: "school-taste",
      track: "kitchen",
      route: "kitchen",
      direction: "地方菜学徒",
      label: "去食堂接早班，跟师傅认六种高汤",
      sceneTags: "six soup pots, wooden ladle, school kitchen, dawn steam",
      effect: { str: 2, spr: 2 },
      followup: { delay: 2, text: "毕业聚餐的汤凉了也没人走，你认出同学们在等那锅压轴的旧味道。", effect: { chr: 3 } }
    },
    {
      id: "school-sound",
      track: "stage",
      route: "masked",
      direction: "校园调音师",
      label: "接过广播站的夜班，把旧调音台重新接通",
      sceneTags: "mixing console, headphones, school radio booth, red on-air light",
      effect: { chr: 3, int: 1 },
      followup: { delay: 2, text: "运动会突然断电，你当年标过颜色的备用线让全校听到了最后一棒的名字。", effect: { spr: 2, chr: 2 } }
    },
    {
      id: "school-clinic",
      track: "care",
      route: "medicine",
      direction: "基层医学生",
      label: "跟着乡医走一遍最远的出诊路线",
      sceneTags: "canvas medical bag, muddy country lane, wooden medicine cabinet",
      effect: { str: 2, spr: 1, mny: -1 },
      followup: { delay: 4, text: "乡医寄来一本新通讯录，在最难找的三户后面都画了你记下的那棵树。", effect: { lif: 2, int: 2 } }
    },
    {
      id: "school-print",
      track: "market",
      route: "design",
      direction: "独立印刷人",
      label: "包下印刷室午休时段，替社团印第一期刊",
      sceneTags: "letterpress machine, ink roller, fresh school zine, drying racks",
      effect: { mny: 2, int: 2 },
      followup: { delay: 2, text: "当年第一期的错版如今只剩一份，美术社要拿它办展，先得把你的名字补上。", effect: { mny: 3 } }
    },
    {
      id: "school-oral",
      track: "archive",
      route: "journalism",
      direction: "方言记者",
      label: "带着借来的录音机，收齐老街摊主的叫卖声",
      sceneTags: "portable tape recorder, market vendors, microphone, tiled alley",
      effect: { chr: 2, int: 2 },
      followup: { delay: 3, text: "地方台想找拆迁前最后一声叫卖，你捧去三盘磁带，也把摊主们请到了台里。", effect: { chr: 3, spr: 1 } }
    },
    {
      id: "school-resonator",
      track: "veil",
      route: "immortal",
      direction: "观星阵学徒",
      label: "留在实验室校准能听见星光的接收器",
      sceneTags: "antenna array, constellation chart, glowing vacuum tubes, rooftop laboratory",
      effect: { int: 4, spr: -2 },
      followup: { delay: 2, text: "接收器第一次传回双重脉冲，你和老师在天图空白处给它留了一个点。", effect: { lif: 4 } },
      requires: { from: ["field", "veil"] },
      addTags: ["摸到灵气"]
    },
    {
      id: "school-relay",
      track: "stage",
      route: "stage",
      direction: "短跑接棒手",
      label: "换上借来的钉鞋，报名没人肯跑的最后一棒",
      sceneTags: "relay baton, red running track, starting blocks, afternoon grandstand",
      effect: { str: 4, chr: 1 },
      followup: { delay: 3, text: "当年那双钉鞋的主人坐在看台等你，你这次把压箱底的接力棒交还给了对方。", effect: { str: 2, spr: 2 } },
      risk: "高强度训练有受伤风险",
      gamble: { chance: 0.22, text: "决赛前脚踝发肿，你把最后一棒让给了替补。", effect: { str: -2 } }
    },
    {
      id: "school-bench",
      track: "bonds",
      route: "kinship",
      direction: "场边的队友",
      label: "把决赛的替补位让出去，陪受伤的搭档看完比赛",
      sceneTags: "empty bench by running track, crutches, two school pennants, distant finish line",
      effect: { spr: 3, chr: -2 },
      followup: { delay: 2, text: "校队合照背后贴着一张小纸条。搭档写，领奖台旁边的那张空凳子，我一直认得。", effect: { chr: 2, spr: 2 } }
    },
    {
      id: "school-elsewhere",
      track: "journey",
      route: "traveler",
      direction: "异地寄宿生",
      label: "放弃熟悉的班级，去有宿舍的外地学校读书",
      sceneTags: "school dormitory, overnight train, labeled suitcase, unfamiliar city lights",
      effect: { int: 3, mny: -2, spr: -1 },
      followup: { delay: 3, text: "返乡的站台换过了招牌，你却一眼认出栏杆外举着旧饭盒等你的人。盒底还留着当年的筷子。", effect: { spr: 3, str: 1 } }
    },
    {
      id: "school-repair-ties",
      track: "bonds",
      route: "kinship",
      direction: "先开口的人",
      label: "放下面子给闹僵的老朋友写信，允许对方不回",
      sceneTags: "unsealed envelope, erased pencil lines, school corridor mailbox, late sunlight",
      effect: { spr: 2, chr: -1 },
      followup: { delay: 2, text: "两年后才收到一张没署名的书签。上面只画了你们当年约定过、后来都没去的那个车站。", effect: { spr: 2, int: 1 } }
    }
  ],
  youth: [
    {
      id: "youth-estuary",
      track: "field",
      route: "naturalist",
      direction: "河口调查员",
      label: "上测量船画潮汐图，让渔户一起改航标",
      sceneTags: "hydrographic survey boat, tide gauge, wet chart, fishing harbor",
      effect: { int: 3, str: 2, mny: -1 },
      followup: { delay: 3, text: "被你挪过的浮标挡住三次暗礁擦碰，渔队把靠岸后的第一碗鱼汤留给了你。", effect: { str: 2, mny: 3 } }
    },
    {
      id: "youth-prosthesis",
      track: "craft",
      route: "engineering",
      direction: "辅具设计师",
      label: "接用具厂的小单，给孩子做能握画笔的手",
      sceneTags: "custom prosthetic hand, colored pencils, workshop vise, graphite sketches",
      effect: { int: 4, mny: -2, spr: 2 },
      followup: { delay: 2, text: "你收到了第一幅用那只手画出的画，画上最显眼的是当初总拧不紧的小螺丝。", effect: { chr: 3, spr: 2 } }
    },
    {
      id: "youth-counter",
      track: "kitchen",
      route: "food",
      direction: "通宵食堂主理人",
      label: "把车站旧值班室租下，给末班车留一锅饭",
      sceneTags: "station canteen, enamel rice pot, midnight bus, fluorescent window",
      effect: { mny: 3, spr: 2, str: -1 },
      followup: { delay: 3, text: "末班车改线那天，司机们绕回旧总站，替你的食堂签下了一份新线路餐单。", effect: { mny: 4, str: 1 } }
    },
    {
      id: "youth-quartet",
      track: "stage",
      route: "stage",
      direction: "巡演乐手",
      label: "婉拒转正邀请，随四人乐队登上夜车",
      sceneTags: "instrument case, sleeper train, tour posters, platform at midnight",
      effect: { chr: 5, spr: 2, mny: -2 },
      followup: { delay: 3, text: "当年那截车票印上巡演海报，忘记自己城市那晚曲目的观众也认得这段路。", effect: { chr: 3, mny: 2 } },
      risk: "巡演取消时需要自付托运费",
      gamble: { chance: 0.28, text: "中途一站的演出取消，你们凑钱付了整车器材的托运费。", effect: { mny: -4 } }
    },
    {
      id: "youth-classroom",
      track: "care",
      route: "education",
      direction: "流动教师",
      label: "装一辆书车，每周去不同村口上课",
      sceneTags: "mobile library van, folding blackboard, roadside class, mountain village",
      effect: { spr: 4, chr: 2, mny: -2 },
      followup: { delay: 4, text: "第一个从书车借走字典的学生，如今在另一条山路上为你留好了开课的地方。", effect: { int: 2, lif: 2 } }
    },
    {
      id: "youth-co-op",
      track: "market",
      route: "business",
      direction: "合作社采购人",
      label: "同三家小店合开仓库，第一次按进价分货",
      sceneTags: "warehouse ledger, joint purchase order, wooden crates, market sheds",
      effect: { mny: 4, int: 1, spr: -1 },
      followup: { delay: 2, text: "那张三家签名的采购单换来了冷链车，第一箱不再淋雨的蔬菜免费送到街尾。", effect: { mny: 4 } }
    },
    {
      id: "youth-cut-room",
      track: "archive",
      route: "cinema",
      direction: "纪录片剪辑师",
      label: "守在剪辑间，把失访者留下的散片接成片",
      sceneTags: "film editing bench, 16mm splicer, contact sheet, desk lamp",
      effect: { int: 3, chr: 2, spr: -1 },
      followup: { delay: 3, text: "首映时无名背影的家人坐到了头排，散场后把你片尾的空格补上了。", effect: { spr: 3, chr: 2 } }
    },
    {
      id: "youth-moon-post",
      track: "veil",
      route: "echo",
      direction: "月台信差",
      label: "接下无人敢签收的午夜平行邮班",
      sceneTags: "empty platform, sealed mailbag, twin moons, silver postmark",
      effect: { int: 3, lif: 4, spr: -2 },
      followup: { delay: 4, text: "一位乘客隔着两层车窗递回签收单，两次落笔的日期竟差了整整一代人。", effect: { lif: 4, spr: 2 } },
      requires: { from: ["archive", "veil"] },
      addTags: ["次元共鸣"]
    },
    {
      id: "youth-ward",
      track: "care",
      route: "medicine",
      direction: "急诊调度员",
      label: "值守第一班急救台，用乡路图给车组报路",
      sceneTags: "emergency dispatch room, illuminated map, radio headset, flashing ambulance",
      effect: { int: 3, spr: 2, str: -1 },
      followup: { delay: 2, text: "一次山路封闭时你沿着旧图找到下坡捷径，车组把这段新路线编进了交接手册。", effect: { str: 2, chr: 2 } },
      requires: { from: ["care", "field"] }
    },
    {
      id: "youth-debt-stall",
      track: "market",
      route: "food",
      direction: "负债摊主",
      label: "把欠条贴上摊车，靠一份热早餐慢慢还清",
      sceneTags: "steaming breakfast cart, repayment notebook, crowded commuter street",
      effect: { mny: 4, str: 2, spr: -1 },
      followup: { delay: 3, text: "最早来催款的人带着最后一张欠条排队，这次要了两份加蛋，不许你免单。", effect: { mny: 4, spr: 2 } },
      requires: { stat: "mny", max: 2 },
      removeTags: ["996社畜", "待业中"]
    },
    {
      id: "youth-distance",
      track: "bonds",
      route: "kinship",
      direction: "两地相约的人",
      label: "接下异地工作，和恋人约定给这段距离一年",
      sceneTags: "two wall clocks, video call at night, moving boxes, paired railway tickets",
      effect: { mny: 3, spr: -3 },
      followup: { delay: 2, text: "当初约定的一年过完后，你们不再按天数倒计时，合力把一间小屋收拾成周末都想回去的地方。", effect: { spr: 4, mny: -1 } },
      requires: { tags: ["热恋中"] },
      addTags: ["两地有约"]
    },
    {
      id: "youth-flatmates",
      track: "bonds",
      route: "kinship",
      direction: "合住的老友",
      label: "拒掉更便宜的单间，同老朋友续签一份合租约",
      sceneTags: "shared apartment kitchen, two sets of keys, lease renewal, mismatched mugs",
      effect: { spr: 4, mny: -3 },
      followup: { delay: 3, text: "你们分开住的那天，把合写的菜谱复印了两份。以后每逢搬家，厨房里先挂起来的总是它。", effect: { spr: 3, int: 1 } },
      addTags: ["亲友相伴"]
    },
    {
      id: "youth-one-way",
      track: "journey",
      route: "traveler",
      direction: "单程票乘客",
      label: "卖掉带不走的家当，独自搬去从没住过的海边",
      sceneTags: "one-way train ticket, bicycle at coastal station, single suitcase, dawn sea",
      effect: { str: 3, mny: -3, spr: 1 },
      followup: { delay: 3, text: "旧家具都没找回来，海边的邻居却攒够一桌椅子。第一次请家里人来住时，你打开了两扇朝海的窗。", effect: { spr: 3, chr: 2 } },
      addTags: ["行路人"]
    },
    {
      id: "youth-roots",
      track: "bonds",
      route: "kinship",
      direction: "把根留下的人",
      label: "退回外地录用信，把租金省下来给家里添一间房",
      sceneTags: "declined offer letter, fresh wall paint, folding bed, family house",
      effect: { spr: 3, mny: -2, int: -1 },
      followup: { delay: 3, text: "新房间没人常住，却轮流接住了失恋的、失业的和临时回来的亲友；那张折叠床一直没闲过。", effect: { chr: 3, spr: 2 } }
    }
  ],
  debut: [
    {
      id: "debut-forecast",
      track: "field",
      route: "science",
      direction: "预报领班",
      label: "公开未定稿的台风预报，换一次提前转移",
      sceneTags: "storm warning map, coastal radio tower, evacuation bus, rain-swept window",
      effect: { int: 3, spr: -2, chr: 2 },
      followup: { delay: 2, text: "居民把预报墙上的旧图送来装裱，图边的小字写着那晚撤走的最后一户人家。", effect: { chr: 4, spr: 2 } },
      risk: "过早预警可能损害信誉",
      gamble: { chance: 0.24, text: "风暴偏航，你在空荡车站逐户说明这次误报。", effect: { chr: -3 } }
    },
    {
      id: "debut-night-line",
      track: "craft",
      route: "engineering",
      direction: "夜班线路长",
      label: "请缆车公司腾出一夜，由你领班改检修线",
      sceneTags: "cable car depot, suspended carriage, inspection lamps, overhead wires",
      effect: { str: 3, int: 2, mny: 2 },
      followup: { delay: 2, text: "检修线启用以后，第一班车提早了七分钟，一直赶不上早班的清洁工坐上头班。", effect: { mny: 3, str: 2 } }
    },
    {
      id: "debut-recipe",
      track: "kitchen",
      route: "kitchen",
      direction: "食谱编辑",
      label: "和小馆厨师一店一店试写本地人的菜谱",
      sceneTags: "annotated recipe cards, chef tasting spoons, ink-stained cookbook proofs",
      effect: { int: 2, chr: 3, spr: 2 },
      followup: { delay: 3, text: "第一版食谱几乎没人按页码翻，大家最爱的是你收在每道菜后面的摊主来信。", effect: { mny: 3, spr: 2 } }
    },
    {
      id: "debut-subtitles",
      track: "stage",
      route: "stage",
      direction: "字幕导演",
      label: "给露天影展做实时字幕，把方言也带上幕布",
      sceneTags: "outdoor cinema, caption console, handwritten dialect notes, night audience",
      effect: { int: 3, chr: 3, spr: -1 },
      followup: { delay: 2, text: "首届听障观众评的最佳台词奖，颁给了你在雨声里临时补上的那句方言。", effect: { chr: 4 } }
    },
    {
      id: "debut-dispute",
      track: "care",
      route: "civic",
      direction: "邻里调解员",
      label: "把店铺租约摊在长桌上，为住户主持协商",
      sceneTags: "community meeting hall, signed leases, chipped teacups, long wooden table",
      effect: { spr: 3, int: 2, str: -1 },
      followup: { delay: 3, text: "续租日那张长桌又摆在巷口，这次签字的是愿意合开幼托班的两家人。", effect: { lif: 2, chr: 3 } }
    },
    {
      id: "debut-shared-tools",
      track: "market",
      route: "business",
      direction: "共用工具库发起人",
      label: "拿首笔积蓄开工具库，按借用的天数收钱",
      sceneTags: "tool library, labeled drawers, lending slips, pegboard wall",
      effect: { mny: -3, int: 3, spr: 2 },
      followup: { delay: 2, text: "第一笔分红不是钱，是师傅们轮流值守的排班单，你终于休了开业后的第一个周末。", effect: { mny: 4, lif: 1 } }
    },
    {
      id: "debut-negatives",
      track: "archive",
      route: "cinema",
      direction: "底片修复师",
      label: "和暗房签三年约，修完水灾里捞出的底片",
      sceneTags: "water-damaged negatives, restoration bath, cotton gloves, darkroom safelight",
      effect: { int: 4, spr: 2, mny: -2 },
      followup: { delay: 3, text: "影像清晰起来的那一刻，一位来认照片的人认出了另一桩失散几十年的婚礼。", effect: { spr: 3, chr: 2 } }
    },
    {
      id: "debut-double",
      track: "veil",
      route: "echo",
      direction: "双向放映员",
      label: "给倒影里的影院接通第二台放映机",
      sceneTags: "mirrored projection booth, twin film projectors, overlapping light beams",
      effect: { int: 4, spr: -1, lif: 3 },
      followup: { delay: 2, text: "第二台机器放出一格你未曾拍过的街景，两边的观众在同一个笑点笑了。", effect: { lif: 4 } },
      requires: { from: ["archive", "veil"] }
    },
    {
      id: "debut-hometown",
      track: "journey",
      route: "traveler",
      direction: "返乡的旅人",
      label: "离开已熟悉的城市，带着积蓄回故乡试住一年",
      sceneTags: "intercity coach, old courtyard key, returned suitcase, quiet hometown street",
      effect: { mny: -3, str: 2, spr: 2 },
      followup: { delay: 3, text: "试住期限早过了。旧城的朋友第一次来过夜，在门牌背后写了一个只有你们看得懂的新地址。", effect: { spr: 3, str: 1 } },
      addTags: ["回乡"]
    },
    {
      id: "debut-reset",
      track: "bonds",
      route: "kinship",
      direction: "重新划界的人",
      label: "结束一段只剩迁就的相处，把备用钥匙交还",
      sceneTags: "spare key on doorstep, two cups on separate shelves, dawn stairwell",
      effect: { spr: -2, str: 2, int: 1 },
      followup: { delay: 2, text: "很久以后收到对方一句平常问候。你能平静答复，也能在吃晚饭前自然地放下手机。", effect: { spr: 4 } },
      removeTags: ["热恋中", "两地有约"],
      addTags: ["重新出发"]
    },
    {
      id: "debut-backpack",
      track: "journey",
      route: "traveler",
      direction: "间隔年行者",
      label: "推迟第一份长期合约，拿一年时间走完想去的几站",
      sceneTags: "worn backpack, handwritten itinerary, local ferry, early morning harbor",
      effect: { mny: -4, spr: 3, str: 2 },
      followup: { delay: 3, text: "你没留多少旅行照片，只把沿路朋友写的地址装订起来。第一页的旅店后来真的成了你落脚的地方。", effect: { chr: 3, int: 1 } },
      addTags: ["行路人"]
    }
  ],
  prime: [
    {
      id: "prime-wetland",
      track: "field",
      route: "naturalist",
      direction: "湿地守护人",
      label: "推掉度假区的聘书，拿下河口五年的巡护权",
      sceneTags: "wetland watchtower, flock of shorebirds, tide charts, binoculars",
      effect: { str: 3, lif: 4, mny: -3 },
      followup: { delay: 4, text: "度假区撤去最后一排界桩那天，河口回来了消失多年的灰色幼鸟。", effect: { spr: 4, str: 2 } }
    },
    {
      id: "prime-factory",
      track: "craft",
      route: "engineering",
      direction: "工厂接班人",
      label: "把面临停产的老车间改成员工合伙工坊",
      sceneTags: "factory floor, worker-owned workshop, brass nameplate, restored lathe",
      effect: { mny: -4, int: 3, chr: 2 },
      followup: { delay: 3, text: "工坊交第一份年报时，报废清单上的老车床已替三位学徒赚够了开店的押金。", effect: { mny: 7 } },
      risk: "首单退货时需要垫付返工费",
      gamble: { chance: 0.25, text: "首批零件因公差被退回，你卖掉自己的车垫付返工费。", effect: { mny: -5 } }
    },
    {
      id: "prime-supper",
      track: "kitchen",
      route: "food",
      direction: "街区宴席总厨",
      label: "把婚宴大单换成街坊人人负担得起的流水席",
      sceneTags: "shared banquet tables, enamel serving bowls, lantern courtyard, steaming broth",
      effect: { spr: 4, str: 2, mny: -2 },
      followup: { delay: 2, text: "一位当年只买得起半席的家长回来包下一桌，把座位挨个留给邻里。", effect: { chr: 3, mny: 3 } }
    },
    {
      id: "prime-matinee",
      track: "stage",
      route: "stage",
      direction: "剧团团长",
      label: "召回散伙的演员，只排一部他们想演的戏",
      sceneTags: "empty rehearsal stage, taped floor marks, old playbills, spotlight rehearsal",
      effect: { chr: 4, mny: -4, spr: 3 },
      followup: { delay: 4, text: "剧团终于坐满一场，谢幕时幕后的人也上了台，最早散伙的搭档站在你身边。", effect: { mny: 5, chr: 2 } }
    },
    {
      id: "prime-charter",
      track: "care",
      route: "medicine",
      direction: "社区诊所合伙人",
      label: "把空铺改成晚间诊所，让最晚收工的人也能来",
      sceneTags: "evening clinic, rolling shutters, examination lamp, folded work jackets",
      effect: { mny: -4, lif: 4, spr: 3 },
      followup: { delay: 3, text: "末班车司机第一次赶在关门前送同事过来，留给你们的锦旗缝在一块旧座套上。", effect: { str: 3, spr: 2 } }
    },
    {
      id: "prime-buyback",
      track: "market",
      route: "business",
      direction: "破产重组人",
      label: "与债主约在旧店分账，让每份新订单自己还旧债",
      sceneTags: "debt ledger, reopened storefront, stamped invoices, morning shutters",
      effect: { mny: 4, int: 3, spr: 1 },
      followup: { delay: 3, text: "最后一期欠款随货车抵达老店，债主没请你吃饭，却送来一张按市价开的新订单。", effect: { mny: 5, spr: 2 } },
      requires: { stat: "mny", max: 4 },
      removeTags: ["待业中"]
    },
    {
      id: "prime-heirloom",
      track: "archive",
      route: "journalism",
      direction: "地方志主编",
      label: "腾出报纸整面，连载那些没有上过榜的人",
      sceneTags: "newspaper composing room, portrait proofs, red pencil, printing press",
      effect: { chr: 3, int: 2, mny: -2 },
      followup: { delay: 3, text: "第一批剪报被送回编辑部，空白处全是街坊自己补上的人名和街号。", effect: { spr: 4, chr: 2 } }
    },
    {
      id: "prime-counterpart",
      track: "veil",
      route: "echo",
      direction: "跨界译者",
      label: "把最难解释的一句家乡话教给另一个世界",
      sceneTags: "glass threshold, reflected town square, translation notebook, twin silhouettes",
      effect: { int: 4, spr: 3, lif: 2 },
      followup: { delay: 3, text: "第一次有那边的人寄来玩笑，不带译注你也能笑出来。教过的那句话已经有了新口音。", effect: { lif: 5 } },
      requires: { from: ["veil", "archive"] },
      addTags: ["次元共鸣"]
    },
    {
      id: "prime-mobile-therapy",
      track: "care",
      route: "medicine",
      direction: "康复带队人",
      label: "换掉熬夜值班，带病友走一段能随时坐下的路",
      sceneTags: "rehabilitation walk, riverside benches, folded route map, soft morning light",
      effect: { str: 4, lif: 6, mny: -2 },
      followup: { delay: 2, text: "那张标出每一把长椅的小图印出了新版，诊室走廊里终于多了能聊康复以外事情的角落。", effect: { spr: 3, str: 2 } },
      requires: { tags: ["顽疾缠身", "住院经历", "996社畜"] },
      removeTags: ["996社畜"]
    },
    {
      id: "prime-lease",
      track: "market",
      route: "business",
      direction: "集体产权经纪人",
      label: "让租户都认一小股，凑齐留住整条街的首付",
      sceneTags: "shop keys, shareholders at market hall, property deeds, ink pads",
      effect: { mny: 5, chr: 3, spr: -3 },
      followup: { delay: 4, text: "产权登记换成一排小字的那天，不识字的铺主先认出了自己盖歪的指印。", effect: { mny: 5, spr: 2 } },
      risk: "合伙人退股时要先行垫款",
      gamble: { chance: 0.32, text: "一户临时退股，你替他垫了一个季度的付款。", effect: { mny: -6 } }
    },
    {
      id: "prime-care-leave",
      track: "bonds",
      route: "kinship",
      direction: "回家陪诊的人",
      label: "放下正在争取的晋升，把半年留给需要照护的亲人",
      sceneTags: "train home, hospital appointment cards, family meal in thermos, quiet corridor",
      effect: { mny: -5, spr: 3, str: -1 },
      followup: { delay: 3, text: "那半年的陪诊单被你折成小册子，家人翻得最多的一页，其实是检查结束后去哪家吃馄饨。", effect: { spr: 5, int: 1 } },
      addTags: ["回乡"],
      removeTags: ["996社畜"]
    },
    {
      id: "prime-old-station",
      track: "journey",
      route: "traveler",
      direction: "改道回乡的人",
      label: "辞掉安稳工作搬回小城，允许自己一年都没头衔",
      sceneTags: "resignation letter, rural station platform, borrowed van, house keys",
      effect: { mny: -5, lif: 4, spr: 3 },
      followup: { delay: 4, text: "履历空下的那一年没有补写。回乡的朋友登门时带来的，是你当初在陌生城市借出去的最后一把椅子。", effect: { spr: 4, str: 2 } },
      addTags: ["回乡"],
      removeTags: ["996社畜"]
    },
    {
      id: "prime-meet-again",
      track: "bonds",
      route: "kinship",
      direction: "愿意见面的人",
      label: "给疏远多年的亲友留一顿饭的时间，暂时不争输赢",
      sceneTags: "two bowls of noodles, quiet booth, rain on restaurant window, folded letter",
      effect: { spr: 2, mny: -1 },
      followup: { delay: 2, text: "你们没有变回从前那么亲近，却能在同一张长桌上坐下吃饭；有人把缺了多年的那副筷子添上了。", effect: { spr: 3, chr: 2 } }
    }
  ],
  midlife: [
    {
      id: "midlife-seed-vault",
      track: "field",
      route: "naturalist",
      direction: "种质库保管员",
      label: "把菜场最后几份老品种藏进恒温库",
      sceneTags: "seed vault, handwritten specimen labels, dewar flasks, cold storage",
      effect: { int: 3, lif: 3, mny: -1 },
      followup: { delay: 3, text: "倒春寒后最早抽芽的，正是你留在恒温库最底层的那一小包。", effect: { mny: 3, str: 2 } }
    },
    {
      id: "midlife-floodgate",
      track: "craft",
      route: "engineering",
      direction: "防汛工程师",
      label: "把明年的订单让给同行，赶在汛前修完一座闸",
      sceneTags: "floodgate, concrete spillway, steel wheel, cresting river",
      effect: { str: 3, int: 4, mny: -2 },
      followup: { delay: 2, text: "闸口第一次满负荷泄洪时，守闸人打来电话，一句话没说，只让你听水声。", effect: { chr: 4, spr: 2 } }
    },
    {
      id: "midlife-breakfast",
      track: "kitchen",
      route: "food",
      direction: "学校供餐师",
      label: "重回学校食堂，替整个年级订一季早餐",
      sceneTags: "school breakfast counter, porridge vat, trays of steamed bread, dawn windows",
      effect: { str: 2, spr: 3, mny: 2 },
      followup: { delay: 2, text: "那季早餐的最后一天，孩子们把空盘叠成一座塔，最小的那位踩着凳子放上塔顶。", effect: { chr: 2, spr: 3 } }
    },
    {
      id: "midlife-second-cast",
      track: "stage",
      route: "stage",
      direction: "替补演员导师",
      label: "排一场全由替补站主位的周末演出",
      sceneTags: "understudy rehearsal, costumes on rails, stage chalk, velvet curtains",
      effect: { chr: 3, spr: 3, mny: -2 },
      followup: { delay: 3, text: "原先总替别人报幕的学员得了头奖，上台只说了一句话，今晚这场我自己演。", effect: { chr: 4 } }
    },
    {
      id: "midlife-council",
      track: "care",
      route: "civic",
      direction: "街区议事主持",
      label: "搁下自己的竞选，把无障碍电梯方案带进议事厅",
      sceneTags: "public hearing, ramp model, wheelchair-height microphone, city hall",
      effect: { spr: 3, chr: 3, int: 1 },
      followup: { delay: 3, text: "楼梯口第一块踏板被拆下来留作纪念，你把它交给最早在议事厅举手的孩子。", effect: { str: 2, lif: 3 } }
    },
    {
      id: "midlife-bridge-fund",
      track: "market",
      route: "business",
      direction: "互助基金掌柜",
      label: "把剩下一半的红利交给小店主合办周转金",
      sceneTags: "cashbook, shared fund box, market stall receipts, brass pen",
      effect: { mny: -4, spr: 3, chr: 2 },
      followup: { delay: 2, text: "最早借钱修冷柜的店主回来填表，这次填的是愿意再借给别人的数目。", effect: { mny: 6, spr: 2 } }
    },
    {
      id: "midlife-hearings",
      track: "archive",
      route: "journalism",
      direction: "调查编辑",
      label: "用半年核实一张老名单，实名发表勘误",
      sceneTags: "reporter desk, archive folders, marked-up proofs, desk telephone",
      effect: { int: 4, spr: -2, chr: 3 },
      followup: { delay: 2, text: "报馆收到一封只写谢谢的信，寄信人的名字正是那张名单上更正的最后一个。", effect: { spr: 4, chr: 2 } }
    },
    {
      id: "midlife-lens",
      track: "veil",
      route: "immortal",
      direction: "夜空测绘师",
      label: "将多年观测合成一片能看见过去时辰的镜片",
      sceneTags: "celestial lens, star atlas, observatory slit, blue starlight",
      effect: { int: 4, lif: 5, mny: -2 },
      followup: { delay: 4, text: "镜片在一个没月亮的晚上照出了你第一次抬头的角度，后来的学生据此校准了整架望远镜。", effect: { lif: 4, int: 2 } },
      requires: { from: ["field", "veil"] },
      addTags: ["摸到灵气"]
    },
    {
      id: "midlife-far-care",
      track: "journey",
      route: "traveler",
      direction: "保留两座城的人",
      label: "维持异地生活，和家人商量交替陪护的日历",
      sceneTags: "two city maps, shared care calendar, packed overnight bag, station clock",
      effect: { mny: -3, spr: -2, int: 2 },
      followup: { delay: 3, text: "日历翻过三轮，终于有人肯替你接下一次往返。那天你不赶车，坐在家里慢慢吃完了一碗饭。", effect: { lif: 3, spr: 3 } }
    },
    {
      id: "midlife-return-key",
      track: "bonds",
      route: "kinship",
      direction: "收回时间的人",
      label: "拒绝替总失约的旧友收拾残局，约一次当面说清",
      sceneTags: "returned keys, empty cafe table, handwritten boundaries, winter afternoon",
      effect: { spr: -2, lif: 3, int: 1 },
      followup: { delay: 2, text: "旧友第一次自己处理完麻烦再打来电话，约你见面只为分享一小件好事。你们这次都准时。", effect: { spr: 4 } }
    }
  ],
  twilight: [
    {
      id: "twilight-pilgrim",
      track: "field",
      route: "naturalist",
      direction: "自然步道领路人",
      label: "把药盒和望远镜一起装好，带新退休的人认鸟",
      sceneTags: "binoculars, walking poles, reedbed boardwalk, migratory birds",
      effect: { str: 2, lif: 8, spr: 2 },
      followup: { delay: 3, text: "步道入口多了一块“今天哪种鸟会来”的翻牌，每块背后都是学员给你留的一句话。", effect: { str: 2, lif: 3 } }
    },
    {
      id: "twilight-clockshop",
      track: "craft",
      route: "engineering",
      direction: "钟表修复人",
      label: "接下快关门的钟表铺，只修值得等的旧时钟",
      sceneTags: "clockmaker bench, loupe, pendulum clocks, amber task lamp",
      effect: { int: 3, lif: 4, spr: 3 },
      followup: { delay: 3, text: "那台停过整整一代人的座钟重新报时时，你陪老客人坐在门口，把第一声从头听到了尾。", effect: { spr: 3, lif: 3 } }
    },
    {
      id: "twilight-community-oven",
      track: "kitchen",
      route: "food",
      direction: "社区炉主",
      label: "退休后每周只开炉一天，让街坊轮流烤自己的面包",
      sceneTags: "neighborhood brick oven, floury hands, braided loaves, shared courtyard",
      effect: { lif: 6, spr: 4, mny: -2 },
      followup: { delay: 2, text: "炉门第一次由别人独立开启，你坐在小椅上尝到了与自己口味完全不同的头炉。", effect: { str: 2, spr: 3 } }
    },
    {
      id: "twilight-late-show",
      track: "stage",
      route: "stage",
      direction: "银龄演员",
      label: "把退休演出排成午场，带老朋友一起登台",
      sceneTags: "matinee theater, silver-haired cast, vintage stage shoes, golden footlights",
      effect: { chr: 4, str: 2, spr: 3 },
      followup: { delay: 2, text: "首次午场演出卖完了票，你们把加场时间定在午睡之后，给每位演员留够下台的时间。", effect: { spr: 3, str: 2 } }
    },
    {
      id: "twilight-respite",
      track: "care",
      route: "medicine",
      direction: "喘息服务发起人",
      label: "把旧院子交给照护者轮班，留出半天只属于自己",
      sceneTags: "respite garden, shaded chairs, community care roster, teapot",
      effect: { spr: 4, lif: 7, mny: -2 },
      followup: { delay: 3, text: "轮班表换过许多字迹，第一位来歇脚的家属如今专程开门给新来的人泡茶。", effect: { str: 2, lif: 3 } },
      removeTags: ["996社畜"]
    },
    {
      id: "twilight-fair-rent",
      track: "market",
      route: "heir",
      direction: "公益房东",
      label: "把两间铺面低租给学徒，合同写明不许熬夜还钱",
      sceneTags: "key handover, handwritten lease, tiny workshop fronts, evening sunlight",
      effect: { mny: -3, lif: 4, spr: 4 },
      followup: { delay: 3, text: "两家小铺没撑成连锁店，却给了下一届学徒两把钥匙，房租照旧价续了一年。", effect: { mny: 4, spr: 2 } }
    },
    {
      id: "twilight-memoirs",
      track: "archive",
      route: "journalism",
      direction: "口述史作者",
      label: "把日记铺上长桌，请旧对手也来讲同一段往事",
      sceneTags: "oral history table, dual microphones, diaries, afternoon blinds",
      effect: { int: 3, spr: 3, lif: 3 },
      followup: { delay: 3, text: "成书的那晚你才看见，旧对手把两段争议的叙述一起留下了，谁也没替另一个人删词。", effect: { chr: 3, spr: 2 } }
    },
    {
      id: "twilight-box-vigil",
      track: "veil",
      route: "immortal",
      direction: "百岁守约人",
      label: "放下手里的急事，给未拆的约定多攒十五年",
      sceneTags: "sealed wooden box, observation calendar, rooftop chair, moonlit teacup",
      effect: { lif: 15, spr: 2, int: 2 },
      followup: { delay: 4, text: "等候的日子被装订成册。离约定还有些年头，你发觉自己已经认识每一季的第一声鸟鸣。", effect: { lif: 6 } },
      requires: { talents: ["mystery-box", "night-cultivator", "old-watch", "echo"] },
      addTags: ["百岁之约"]
    },
    {
      id: "twilight-solo-trip",
      track: "journey",
      route: "traveler",
      direction: "晚年独旅行者",
      label: "把退休金拨出一小份，独自订一张慢船票",
      sceneTags: "single ferry berth, silver hair, canvas travel bag, open estuary",
      effect: { mny: -3, spr: 4, lif: 5 },
      followup: { delay: 2, text: "家人总问独自旅行怕不怕，你寄回一张船票背面画的小地图，圈出的全是沿途愿意替你指路的人。", effect: { str: 2, spr: 3 } },
      addTags: ["行路人"]
    },
    {
      id: "twilight-adopt-family",
      track: "bonds",
      route: "kinship",
      direction: "自选家人",
      label: "把空屋变成朋友们轮流来吃晚饭的家，门口多配几把钥匙",
      sceneTags: "several house keys, long dinner table, steaming dishes, warmly lit doorway",
      effect: { mny: -2, spr: 5, lif: 3 },
      followup: { delay: 3, text: "有人晚到了两个钟头，照样凭自己的钥匙推门，锅里那份饭从今往后再也不必叫“给客人留的”。", effect: { spr: 4, lif: 2 } },
      addTags: ["亲友相伴"]
    },
    {
      id: "twilight-separate",
      track: "bonds",
      route: "kinship",
      direction: "有各自房间的人",
      label: "和恋人商量各住一间近屋，把相见留给真心想见的时候",
      sceneTags: "two nearby apartment windows, shared courtyard gate, separate reading lamps",
      effect: { mny: -3, spr: 3, lif: 3 },
      followup: { delay: 3, text: "一场大雪封住小巷，隔壁窗台亮起原先约好的灯号。你发现隔着一段路，也可以一起过完一个夜晚。", effect: { spr: 4 } },
      requires: { tags: ["热恋中"] },
      addTags: ["两地有约"]
    }
  ],
  retirement: [
    {
      id: "retirement-star-count",
      track: "field",
      route: "science",
      direction: "民间观星师",
      label: "重开废弃观测点，让孩子来数第一次流星雨",
      sceneTags: "old observatory, folding chairs, meteor trails, blanket under stars",
      effect: { int: 2, lif: 5, spr: 2 },
      followup: { delay: 2, text: "前来观测的孩子在你的旧星图边补画了新点，天亮前还给你留了最厚的那条毛毯。", effect: { spr: 3, lif: 2 } }
    },
    {
      id: "retirement-handbook",
      track: "craft",
      route: "engineering",
      direction: "老手艺记录人",
      label: "把最后一道靠手感的工序拆成学徒能看懂的图",
      sceneTags: "technical drawings, leather calipers, apprentice desk, daylight workshop",
      effect: { int: 3, chr: 2, lif: 3 },
      followup: { delay: 3, text: "学徒按图做的第一个成品少了一道刀痕；你看得出，他已经找到了自己的下刀角度。", effect: { spr: 3, mny: 2 } }
    },
    {
      id: "retirement-last-course",
      track: "kitchen",
      route: "kitchen",
      direction: "家宴传菜人",
      label: "教三代人各做一道菜，由最小的那位掌勺",
      sceneTags: "three generations, low stove, family table, battered wok",
      effect: { spr: 4, str: 2, lif: 3 },
      followup: { delay: 2, text: "今年那桌菜少放了一味盐，人人都说吃得明白，因为终于尝得出每个人负责哪一道。", effect: { spr: 3, lif: 2 } }
    },
    {
      id: "retirement-small-stage",
      track: "stage",
      route: "stage",
      direction: "乡镇剧场守门人",
      label: "把巡演箱留下，给新剧团管一季后台",
      sceneTags: "backstage keys, costume trunk, village theater, bare bulbs",
      effect: { chr: 2, spr: 3, lif: 3 },
      followup: { delay: 2, text: "新剧团第一次单独返场时你站在门口，谢幕声比从台中央听来要多绕一圈。", effect: { chr: 3, spr: 2 } }
    },
    {
      id: "retirement-letters",
      track: "care",
      route: "education",
      direction: "晚年通信导师",
      label: "每个月回一封学生来信，只讨论一个真难题",
      sceneTags: "writing desk, handwritten letters, fountain pen, quiet afternoon",
      effect: { int: 2, spr: 4, lif: 3 },
      followup: { delay: 3, text: "最早总问你怎么办的人，在新来信里夹了一封自己写给学生的回信。", effect: { spr: 3, lif: 2 } }
    },
    {
      id: "retirement-last-market",
      track: "market",
      route: "business",
      direction: "周末市集监秤人",
      label: "领下集市公秤钥匙，让每家摊位都能校秤",
      sceneTags: "public weighing scale, brass weights, morning market, old ledger",
      effect: { str: 2, int: 2, lif: 4 },
      followup: { delay: 2, text: "换掉全部旧砝码时，你发现磨损最厉害的是最大的一枚，街坊笑说终于买得起大份了。", effect: { mny: 3, spr: 2 } }
    },
    {
      id: "retirement-home-museum",
      track: "archive",
      route: "cinema",
      direction: "客厅博物馆馆员",
      label: "挂出每周开放的门牌，把旧物的故事讲给陌生人",
      sceneTags: "front room museum, family photographs, handwritten object labels, open door",
      effect: { spr: 4, chr: 2, lif: 3 },
      followup: { delay: 2, text: "你的客厅里多了第一件寄存展品，来访的人第一次在门口问起别人的故事。", effect: { spr: 3, chr: 2 } }
    },
    {
      id: "retirement-orbit",
      track: "veil",
      route: "echo",
      direction: "星图归档人",
      label: "照着梦里的信标，把老家编进新一代星图",
      sceneTags: "holographic star map, hometown beacon, old brass compass, darkened study",
      effect: { int: 2, lif: 8, spr: 2 },
      followup: { delay: 3, text: "星图定位成功时，熟悉的灯号从屏幕那面闪了三次，和你年轻时约下的暗号丝毫不差。", effect: { lif: 4 } },
      requires: { from: ["field", "veil", "archive"] }
    },
    {
      id: "retirement-address-book",
      track: "bonds",
      route: "kinship",
      direction: "旧友来访人",
      label: "照着褪色的地址簿去见旧朋友，把空椅子也留在照片里",
      sceneTags: "faded address book, group photo, empty chair, teahouse reunion",
      effect: { mny: -2, spr: 3, lif: 3 },
      followup: { delay: 2, text: "照片轮流寄过几座城市，背后的签名越来越多；最后回来时，就连空椅子也被认真写下了名字。", effect: { spr: 4 } }
    },
    {
      id: "retirement-pilgrim-rail",
      track: "journey",
      route: "traveler",
      direction: "慢车常客",
      label: "拒绝一趟排满景点的旅行，自己乘慢车逐站停留",
      sceneTags: "slow local train, small country platforms, walking stick, mountain sunset",
      effect: { mny: -2, str: 2, lif: 3 },
      followup: { delay: 3, text: "路线图上没打几个勾，你却能叫出五位车站值班员的名字。最后一趟返程，他们都来开门相送。", effect: { spr: 3, chr: 2 } },
      addTags: ["行路人"]
    }
  ],
  ascension: [
    {
      id: "ascension-reseed",
      track: "field",
      route: "naturalist",
      direction: "星球播种者",
      label: "带着故土的种子，替第一颗冷星造一座温室",
      sceneTags: "orbital greenhouse, frost-covered seedlings, copper sun mirrors, distant planet",
      effect: { lif: 18, str: 4, int: 3 },
      followup: { delay: 5, text: "温室的第一批种子落到舱外。第一位不用温室照看就能扎根的生命，偏偏是旧院里的杂草。", effect: { lif: 10, spr: 3 } }
    },
    {
      id: "ascension-sky-dock",
      track: "craft",
      route: "engineering",
      direction: "云港工匠",
      label: "拆下最后一段天梯，在云上开一座修船厂",
      sceneTags: "cloud shipyard, suspended gantry, copper hull, luminous cloud sea",
      effect: { lif: 15, int: 5, str: 2 },
      followup: { delay: 4, text: "第一艘靠自己的龙骨穿过星河的船返港时，船员给船厂送了一只走得极慢的地球钟。", effect: { lif: 8, mny: 4 } }
    },
    {
      id: "ascension-comet-table",
      track: "kitchen",
      route: "kitchen",
      direction: "彗尾食堂掌勺人",
      label: "在彗星尾支一把铁锅，收下一份宇宙送餐单",
      sceneTags: "comet tail diner, cast iron wok, nebula steam, orbital counter",
      effect: { lif: 17, str: 4, spr: 3 },
      followup: { delay: 3, text: "第一位跨星系来回访的客人要了白水面，他说当初就是这个味道告诉他能回家。", effect: { lif: 8, spr: 4 } }
    },
    {
      id: "ascension-aurora-conductor",
      track: "stage",
      route: "stage",
      direction: "极光指挥",
      label: "站进磁暴的正中，把极光编成能看见的合奏",
      sceneTags: "aurora orchestra, magnetic storm, conductor silhouette, polar sky",
      effect: { lif: 18, chr: 5, spr: -3 },
      followup: { delay: 4, text: "八光年外送来第一排观众的返场请求，只有三下小小的闪烁，却准得和当时的拍子一样。", effect: { lif: 8, chr: 4 } },
      risk: "磁暴有提前终结本次人生的危险",
      gamble: { chance: 0.14, text: "磁暴击穿了指挥台的护罩，生命胶片在一道白光里断开。", effect: {}, fatal: true }
    },
    {
      id: "ascension-time-clinic",
      track: "care",
      route: "medicine",
      direction: "时隙照护人",
      label: "沿时间裂隙回诊，陪每个独自候诊的人等一班车",
      sceneTags: "time-lapse clinic corridor, lantern, parallel waiting rooms, comet light",
      effect: { lif: 16, spr: 5, str: 2 },
      followup: { delay: 4, text: "那些你陪过的人把路灯一盏盏打开，你终于可以沿着它们，走回属于自己的那一天。", effect: { lif: 9, str: 3 } },
      addTags: ["时隙来客"]
    },
    {
      id: "ascension-bridge-deed",
      track: "market",
      route: "business",
      direction: "星港契约人",
      label: "用空白契约换下一座星桥，免掉两端第一班路费",
      sceneTags: "spaceport bridge, translucent contracts, orbital customs hall, star trails",
      effect: { lif: 16, mny: 6, int: 2 },
      followup: { delay: 3, text: "星桥第一季结账亏得彻底，却有两地的孩子在同一天学会了对岸的问好方式。", effect: { spr: 5, lif: 7 } }
    },
    {
      id: "ascension-long-cut",
      track: "archive",
      route: "echo",
      direction: "人生底片保管员",
      label: "留在两重银幕之间，接住那些来不及冲洗的结尾",
      sceneTags: "parallel projection rooms, endless film strips, double exposure, silver doorway",
      effect: { lif: 20, int: 4, spr: 3 },
      followup: { delay: 4, text: "片库里多出一段从没拍过的结尾。你放完才认出，那是观众替你留下的最后一次返场。", effect: { lif: 10, spr: 3 } },
      addTags: ["次元共鸣", "击穿银幕"]
    },
    {
      id: "ascension-lightning",
      track: "veil",
      route: "immortal",
      direction: "九劫引路人",
      label: "重上屋顶，在九重雷声中给后来人留一道路",
      sceneTags: "rooftop spirit formation, nine lightning arcs, rain-soaked robes, glowing talisman",
      effect: { str: 6, lif: 20, int: 4 },
      followup: { delay: 3, text: "雷云散开后，第一位后来者踩着你点亮的阵眼走出雨幕，手里还拎着给师父留的热茶。", effect: { lif: 10, int: 3 } },
      requires: { from: ["veil", "field"] },
      addTags: ["凝气筑基"]
    },
    {
      id: "ascension-goodbye",
      track: "bonds",
      route: "kinship",
      direction: "跨时空送行人",
      label: "借一次穿越时间的机会，只为给来不及告别的人送行",
      sceneTags: "platform between eras, familiar silhouette, lantern, silver farewell train",
      effect: { spr: 5, lif: 14, int: -2 },
      followup: { delay: 3, text: "时隙合上以后，你的桌上多了一杯早已泡凉的茶。你一口喝完，这一次没有留下想说却没说的话。", effect: { spr: 4, lif: 8 } }
    },
    {
      id: "ascension-nomad",
      track: "journey",
      route: "traveler",
      direction: "星际游民",
      label: "把永生者的固定居所退掉，成为星系间的普通过客",
      sceneTags: "interstellar sleeper berth, small luggage, drifting space station, open star field",
      effect: { mny: -5, lif: 20, str: 4 },
      followup: { delay: 4, text: "第一封寄给流浪星港的信辗转追上你时，信封上盖满了沿途居民替你转寄的邮戳。", effect: { spr: 4, chr: 3 } },
      addTags: ["行路人"]
    }
  ]
};

// lifeBranches.js
var after = (delay, eventId) => ({ delay, eventId });
function school(life) {
  const { stats, tags, talentIds } = life;
  return [
    {
      label: "拿修好的收音机敲少年实验班的门",
      effect: { int: 3, spr: -1 },
      addTags: ["少年实验班"],
      next: after(4, "evt_science_offer")
    },
    {
      label: "背着书包去夜市争压轴那首歌",
      effect: { chr: 4, spr: 2, mny: -2 },
      addTags: ["街头艺人"],
      next: after(3, "evt_street_invite"),
      risk: "演砸会赔掉摊主的音响押金",
      gamble: { chance: 0.25, text: "安可时音箱冒烟，你连唱四场才补回押金。", effect: { mny: -3, spr: -2 } }
    },
    (stats.int >= 10 || tags.includes("摸到灵气") || talentIds.includes("magic-wand")) && {
      label: "借走实验室的雨量尺，到天台画阵",
      effect: { int: 3, str: 2, spr: -2 },
      route: "immortal",
      addTags: ["摸到灵气"],
      next: after(2, "evt_rooftop")
    }
  ];
}
function youth(life) {
  const { stats, tags, talentIds } = life;
  const withPartner = tags.includes("热恋中");
  return [
    {
      label: withPartner ? "和恋人合租小铺，给彼此发第一份工资" : "承下街角老铺，把第一年客人写进账本",
      effect: { mny: 3, spr: 2 },
      route: "business",
      addTags: ["自营摊主"],
      removeTags: ["待业中", "996社畜"],
      next: after(3, "evt_shop_order")
    },
    {
      label: "押上存款，接下三个月无人敢碰的委托",
      effect: { mny: 6, int: 2, spr: -3 },
      addTags: ["合伙创业"],
      removeTags: ["待业中"],
      next: after(3, "evt_venture"),
      risk: "约三成机会垫款落空，还会透支身体",
      gamble: { chance: 0.32, text: "合伙人带走预付款，催款函倒是一封没少。", effect: { mny: -12, str: -2, lif: -3 } }
    },
    (stats.mny >= 13 || stats.int >= 15 || talentIds.includes("crypto-yolo") || tags.includes("豪门")) && {
      label: "买下全城寄存柜的空置时段做对冲",
      effect: { mny: 10, int: 2, spr: -3 },
      route: "heir",
      addTags: ["柜仓经纪人"],
      next: after(2, "evt_lever_call"),
      risk: "两年后需要追加保证金"
    }
  ];
}
function prime(life) {
  const { stats, tags, talentIds } = life;
  const debts = stats.mny < 0 || tags.includes("负债累累");
  const illness = stats.str <= 4 || stats.lif - life.age <= 8 || tags.includes("顽疾缠身");
  const steady = illness ? {
    label: "交出工作钥匙，亲自安排下一次复诊",
    effect: { mny: -3, str: 4, lif: 6, spr: 2 },
    addTags: ["按时复诊"],
    removeTags: ["996社畜"],
    next: after(4, "evt_garden")
  } : debts ? {
    label: "和债主摊开账本，靠旧招牌重新开张",
    effect: { mny: 5, spr: 3, chr: 1 },
    addTags: ["自营摊主"],
    removeTags: ["待业中"],
    next: after(2, "evt_comeback")
  } : {
    label: "把招牌和账本交给徒弟，留一股分红",
    effect: { mny: 4, spr: 3, lif: 2 },
    addTags: ["幕后掌柜"],
    removeTags: ["996社畜"],
    next: after(5, "evt_shop_order")
  };
  const bold = illness ? {
    label: "顶着病假条，带乐队完成最后一站",
    effect: { chr: 7, spr: 3, lif: -3 },
    route: "stage",
    addTags: ["带伤返场"],
    next: after(2, "evt_street_invite"),
    risk: "有猝然退场的危险",
    gamble: { chance: 0.18, text: "谢幕后幕布落得很慢，你再没能走上返场的台阶。", fatal: true }
  } : {
    label: debts ? "租下黄金档，把欠条当成复业广告" : "撤掉保底条款，押注这一季的首演",
    effect: { mny: 8, chr: 3, spr: -3 },
    addTags: ["押注首演"],
    next: after(3, "evt_venture"),
    risk: "约四成机会票房落空，倒赔十二点家境",
    gamble: { chance: 0.4, text: "首演遇上全城停电，赔付名单比观众席还长。", effect: { mny: -12, spr: -4 } }
  };
  const hidden = (tags.includes("全网黑红") || stats.chr >= 16 || talentIds.includes("masked-star")) && {
    label: "戴上纸袋，把自己的危机直播成首映礼",
    effect: { chr: 5, mny: 6, spr: 3 },
    route: "masked",
    addTags: ["蒙面顶流"],
    removeTags: ["全网黑红"],
    next: after(2, "evt_street_invite")
  };
  return [steady, bold, hidden];
}
function twilight(life) {
  const { stats, tags, talentIds } = life;
  return [
    {
      label: "退掉晨会，把后院改成四季菜园",
      effect: { mny: -2, str: 4, spr: 3, lif: 10 },
      route: "hermit",
      addTags: ["园中养老"],
      removeTags: ["996社畜"],
      next: after(4, "evt_garden")
    },
    {
      label: "开一场跨城义演，把退休金压在头场",
      effect: { chr: 5, spr: 5, mny: -3 },
      route: "stage",
      addTags: ["银发巡演"],
      next: after(2, "evt_street_invite"),
      risk: "旅途劳顿，可能损失五年寿元",
      gamble: { chance: 0.3, text: "唱过四座城市，返程票随身放着，身边却多了一张病床。", effect: { lif: -5, str: -2 } }
    },
    (talentIds.includes("mystery-box") || life.route === "immortal" || tags.includes("次元共鸣") || stats.spr >= 17) && {
      label: "押下百岁之约，把封存的谜题带回天台",
      effect: { lif: 15, spr: 3, int: 2 },
      route: "immortal",
      addTags: ["百岁之约"],
      next: after(3, "evt_box_clue")
    }
  ];
}
function ascension(life) {
  const { stats, tags, talentIds } = life;
  return [
    {
      label: "开门收徒，把百年脉息抄给下一代",
      effect: { int: 4, str: 3, lif: 12 },
      route: "immortal",
      addTags: ["凝气筑基"],
      next: after(5, "evt_initiate")
    },
    {
      label: "迎着九重雷声，在天台上再踏一步",
      effect: { str: 7, int: 4, lif: 20, spr: -4 },
      route: "immortal",
      addTags: ["九劫已渡"],
      next: after(2, "evt_initiate"),
      risk: "渡劫可能当场退场",
      gamble: { chance: 0.23, text: "最后一道雷停在檐前，你的拂尘落在了第一百零一级台阶。", fatal: true, removeTags: ["九劫已渡"] }
    },
    (life.route === "echo" || talentIds.includes("echo") || tags.includes("次元共鸣") || stats.int >= 18) && {
      label: "走进自己百年前留下的第一格底片",
      effect: { int: 6, spr: 5, lif: 22 },
      route: "echo",
      addTags: ["击穿银幕"],
      next: after(1, "evt_digitize_gate")
    }
  ];
}
var stages = { school, youth, prime, twilight, ascension };
var ids = ["A", "B", "C"];
var biases = ["steady", "chaotic", "hidden"];
var legacyScenes = {
  school: ["repaired radio, school science lab", "guitar case, night market stage", "rain gauge, rooftop formation"],
  youth: ["shop counter, ledger, brass keys", "signed contract, packed suitcase", "city lockers, trading ledger"],
  prime: ["old ledger, local shop", "rehearsal stage, theater lights", "paper mask, live broadcast camera"],
  twilight: ["vegetable garden, wooden gate", "charity concert, tour bus", "sealed box, rooftop under stars"],
  ascension: ["cultivation scroll, mountain school", "thundercloud, rooftop talisman", "silver screen portal, double exposure"]
};
function legacyChoices(life, stage) {
  const choices = stages[stage]?.(life) || [];
  return choices.filter(Boolean).map((rule2, i) => ({
    id: ids[i],
    routeBias: biases[i],
    hidden: i === 2,
    direction: rule2.label,
    sceneTags: legacyScenes[stage][i],
    ...rule2
  }));
}
var trackStats = {
  field: "str",
  craft: "int",
  kitchen: "str",
  stage: "chr",
  care: "spr",
  market: "mny",
  archive: "int",
  veil: "int",
  bonds: "spr",
  journey: "str"
};
var startingTracks = {
  hermit: "field",
  kitchen: "kitchen",
  food: "kitchen",
  stage: "stage",
  masked: "stage",
  business: "market",
  heir: "market",
  immortal: "veil",
  echo: "archive"
};
var directionEchoes = Object.values(directions_default).flat().map((action) => ({
  id: "echo-" + action.id,
  text: action.followup.text,
  effect: action.followup.effect,
  mood: "twist"
}));
function sample(seed, key) {
  let h = seed >>> 0;
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619);
  h = Math.imul(h ^ h >>> 16, 569420461);
  h = Math.imul(h ^ h >>> 15, 1935289751);
  return (((h ^ h >>> 15) >>> 0) + 1) / 4294967297;
}
function eligible(action, life, path) {
  const gate = action.requires;
  if (!gate) return true;
  if (gate.from) return path.some((track) => gate.from.includes(track));
  if (gate.tags) return gate.tags.some((tag) => life.tags.includes(tag));
  if (gate.talents) return gate.talents.some((id) => life.talentIds.includes(id));
  return gate.max !== void 0 ? life.stats[gate.stat] <= gate.max : life.stats[gate.stat] >= gate.min;
}
function rule(action) {
  const { followup, requires, ...choice } = action;
  return {
    ...choice,
    hidden: !!requires,
    routeBias: requires ? "hidden" : choice.gamble ? "chaotic" : "steady",
    next: after(followup.delay, "echo-" + action.id)
  };
}
function branchChoices(life, stage = life.pending) {
  if (life.legacyChoiceStage === stage) return legacyChoices(life, stage);
  const deck = Object.hasOwn(directions_default, stage) ? directions_default[stage] : [];
  if (!deck.length) return [];
  const previous = Object.values(life.choices || {});
  const path = [startingTracks[life.route], ...previous.map((choice) => choice.track)].filter(Boolean);
  const lastTrack = previous.at(-1)?.track;
  const key = [stage, ...previous.map((choice) => choice.id)].join("/");
  const candidates = deck.filter((action) => eligible(action, life, path)).map((action) => {
    const ability = Math.max(0, Math.min(life.stats[trackStats[action.track]], 25));
    const weight = 1 + ability / 16 + (path.includes(action.track) ? 0.7 : 0) + (action.requires ? 1.5 : 0);
    return { action, order: -Math.log(sample(life.seed, key + "/" + action.id)) / weight };
  }).sort((a, b) => a.order - b.order);
  const continuing = candidates.find(({ action }) => action.track === lastTrack)?.action;
  const personal = ({ track }) => track === "bonds" || track === "journey";
  const privateLife = candidates.find(({ action }) => personal(action)).action;
  const chosen = continuing ? [continuing] : [];
  if (!chosen.some(personal)) chosen.push(privateLife);
  const count = sample(life.seed, key + "/length") < 0.66 ? 3 : 2;
  for (const { action } of candidates) {
    if (chosen.length === count) break;
    if (chosen.length === count - 1 && chosen.every(personal) && personal(action)) continue;
    if (!chosen.some((other) => other.track === action.track)) chosen.push(action);
  }
  return chosen.sort((a, b) => sample(life.seed, key + "/slot/" + a.id) - sample(life.seed, key + "/slot/" + b.id)).map(rule);
}

// engine.js
var STATS = { chr: "颜值", int: "智力", str: "体质", mny: "家境" };
var OPENING_POINTS = 10;
var TALENT_DRAW_SIZE = 10;
var TALENT_PICK_COUNT = 3;
var LIFE_STATS = { ...STATS, spr: "心态", lif: "寿元" };
var RANKS = {
  SSR: "载入史册的传奇",
  SR: "耀眼又离谱的精彩一生",
  R: "笑泪交织的烟火日常",
  N: "剧情急刹车的荒诞速通"
};
var STAGES = {
  opening: "定签开演",
  childhood: "童年志趣",
  school: "少年分岔",
  youth: "青年十字路",
  debut: "初次独当一面",
  prime: "巅峰与大劫",
  midlife: "半程来信",
  twilight: "暮年抉择",
  retirement: "余生新约",
  ascension: "百岁破限",
  final: "终局画卷"
};
var RARITIES = { common: "凡品 · 白签", rare: "奇遇 · 青签", epic: "秘闻 · 紫签", legendary: "天命 · 金签" };
var routes = {
  business: "商界传奇",
  hermit: "小镇隐士",
  food: "深夜美食家",
  kitchen: "厨房毁灭者 · 黑暗料理界",
  masked: "社恐顶流 · 蒙面之夜",
  immortal: "异界修仙 · 都市轻修仙",
  echo: "跨次元重逢",
  heir: "豪门荒诞剧",
  stage: "世界巡演巨星",
  naturalist: "山河博物志",
  science: "观测者手记",
  engineering: "人间造物师",
  medicine: "灯下行医人",
  education: "三尺讲台",
  civic: "街坊议事录",
  cinema: "银幕拾光人",
  journalism: "街巷著书人",
  navigation: "渡口航行史",
  design: "纸上设计室",
  kinship: "亲友之间",
  traveler: "往来山海间"
};
var routeLabel = (key) => routes[key] || "尚未定签";
var eventById = new Map([...events_default, ...directionEchoes].map((event) => [event.id, event]));
var talentById = new Map(talents_default.map((talent) => [talent.id, talent]));
var ageEvents = Array.from(
  { length: 221 },
  (_, age) => events_default.filter((event) => !event.queuedOnly && age >= event.age[0] && age <= event.age[1])
);
var clamp = (number, min, max) => Math.max(min, Math.min(max, number));
var limits = { chr: [0, 99], int: [0, 99], str: [0, 99], mny: [-99, 99], spr: [0, 25], lif: [1, 220] };
var baseLifespan = (stats) => clamp(64 + Math.round(stats.str * 1.15 + stats.mny * 0.35), 55, 92);
var include = (list, item) => {
  if (!list.includes(item)) list.push(item);
};
function noise(seed, age, lane) {
  let n = (seed ^ Math.imul(age + 1, 2654435761) ^ Math.imul(lane + 1, 2246822507)) >>> 0;
  n = Math.imul(n ^ n >>> 16, 569420461);
  n = Math.imul(n ^ n >>> 15, 1935289751);
  return ((n ^ n >>> 15) >>> 0) / 4294967296;
}
function add(stats, effect = {}) {
  for (const [key, delta] of Object.entries(effect)) stats[key] = clamp(stats[key] + delta, ...limits[key]);
}
function stageAges(seed) {
  return {
    schoolAge: 14 + Math.floor(noise(seed, 1, 0) * 3),
    youthAge: 21 + Math.floor(noise(seed, 1, 1) * 4),
    primeAge: 34 + Math.floor(noise(seed, 1, 2) * 11),
    twilightAge: 60 + Math.floor(noise(seed, 1, 3) * 13),
    childhoodAge: 8 + Math.floor(noise(seed, 1, 4) * 3),
    debutAge: 26 + Math.floor(noise(seed, 1, 5) * 5),
    midlifeAge: 46 + Math.floor(noise(seed, 1, 6) * 8),
    retirementAge: 76 + Math.floor(noise(seed, 1, 7) * 10)
  };
}
function validAllocation(value) {
  const keys = Object.keys(STATS);
  return !!value && Object.keys(value).length === keys.length && keys.every((key) => Object.hasOwn(value, key) && Number.isInteger(value[key]) && value[key] >= 0 && value[key] <= OPENING_POINTS) && keys.reduce((total, key) => total + value[key], 0) === OPENING_POINTS;
}
function chooseRoute(life, talents) {
  const candidates = talents.map((t) => t.rule?.route).filter((key) => key in routes);
  if (!candidates.length) return life.stats.mny > life.stats.str ? "business" : "hermit";
  return candidates[Math.floor(noise(life.seed, 0, 11) * candidates.length)];
}
function registerStage(life, stage) {
  life.pending = stage;
  if (!life.history.some((entry) => entry.stage === stage)) life.history.push({ stage, age: life.age });
}
function migrateLife(life, talents = []) {
  if (!life || life.rulesVersion >= 3) return life;
  const currentTalents = talents.map((t) => talentById.get(t.id) || t);
  const ages = stageAges(life.seed);
  for (const [field, age] of Object.entries(ages)) life[field] ??= age;
  if (life.schoolAge === life.youthAge) life.schoolAge -= 1;
  if (life.pending && !["opening", "final"].includes(life.pending)) life.legacyChoiceStage = life.pending;
  if (life.rulesVersion === 2) {
    life.rulesVersion = 3;
    return life;
  }
  const lifespan = clamp(Math.max(life.age + (life.result ? 0 : 1), life.endAge || baseLifespan(life.stats)), 1, 220);
  life.stats.spr ??= 10;
  life.stats.lif ??= lifespan;
  life.tags ??= [...new Set(currentTalents.flatMap((t) => t.tags || []))];
  life.talentIds ??= currentTalents.map((t) => t.id);
  life.perks ??= currentTalents.map((t) => t.rule?.perk).filter(Boolean);
  life.triggered ??= [];
  life.queue ??= [];
  life.choices ??= {};
  if (life.choice) life.choices.youth ??= { ...life.choice, age: life.youthAge };
  life.logs ??= [];
  let previous = null;
  for (const log of life.logs) {
    log.stats = { spr: 10, lif: lifespan, ...log.stats };
    log.deltas ??= previous ? differences(previous, log.stats) : {};
    log.tagsAdded ??= [];
    log.tagsRemoved ??= [];
    log.mood ??= log.highlight ? "twist" : "normal";
    previous = log.stats;
  }
  if (!life.history) {
    life.history = [{ stage: "opening", age: 0 }];
    for (const stage of ["youth", "prime"]) {
      if (life[stage + "Age"] <= life.age) life.history.push({ stage, age: life[stage + "Age"] });
    }
    if (life.result || life.pending === "final") registerStage(life, "final");
  }
  life.rulesVersion = 3;
  return life;
}
function startLife(seed, talents, allocation) {
  if (!validAllocation(allocation) || talents.length !== TALENT_PICK_COUNT || new Set(talents.map((t) => t.id)).size !== TALENT_PICK_COUNT)
    throw new Error("起手签或初始属性有误");
  const cards = talents.map((t) => talentById.get(t.id) || t);
  const stats = { ...allocation, spr: 10, lif: 1 };
  for (const key of [...Object.keys(STATS), "spr"])
    add(stats, { [key]: cards.reduce((sum, t) => sum + (t.statDelta[key] || 0), 0) });
  stats.lif = clamp(baseLifespan(stats) + cards.reduce((sum, t) => sum + (t.statDelta.lif || 0), 0), 1, 220);
  const life = {
    rulesVersion: 3,
    seed,
    age: 0,
    stats,
    ...stageAges(seed),
    talentIds: cards.map((t) => t.id),
    perks: cards.map((t) => t.rule?.perk).filter(Boolean),
    tags: [...new Set(cards.flatMap((t) => t.tags || []))],
    triggered: [],
    queue: [],
    choices: {},
    history: [],
    logs: [],
    choice: null,
    highlights: 0,
    ending: ""
  };
  life.route = chooseRoute(life, cards);
  const year = beginYear(life);
  applyEvent(life, year, drawEvent(life));
  if (stats.mny <= 3) include(life.tags, "寒门");
  if (stats.mny >= 12) include(life.tags, "豪门");
  if (life.talentIds.includes("magic-wand")) {
    schedule(life, { eventId: "evt_market_magic", delay: 8 });
    schedule(life, { eventId: "evt_wand_retire", delay: 20 });
  }
  registerStage(life, "opening");
  year.highlight = true;
  record(life, year);
  return life;
}
function matches(life, rule2) {
  if (!rule2) return true;
  return Object.entries(rule2.minStats || {}).every(([k, n]) => life.stats[k] >= n) && Object.entries(rule2.maxStats || {}).every(([k, n]) => life.stats[k] <= n) && (rule2.hasTags || []).every((tag) => life.tags.includes(tag)) && (rule2.notTags || []).every((tag) => !life.tags.includes(tag)) && (rule2.hasEvents || []).every((id) => life.triggered.includes(id)) && (!rule2.anyTalents || rule2.anyTalents.some((id) => life.talentIds.includes(id)));
}
function drawEvent(life) {
  const track = Object.values(life.choices).at(-1)?.track;
  const candidates = ageEvents[life.age].filter(
    (event) => (!event.track || event.track === track) && matches(life, event.include) && !(event.exclude && matches(life, event.exclude))
  );
  const fresh = candidates.filter((event) => !life.triggered.includes(event.id));
  const recent = new Set(life.logs.slice(-9).flatMap((log) => log.events || []));
  const rested = candidates.filter((event) => !recent.has(event.id));
  let pool = fresh.length ? fresh : rested.length ? rested : candidates;
  if (life.perks.includes("detour") && noise(life.seed, life.age, 28) < 0.15) {
    const detours = pool.filter((event) => event.mood === "lucky" || !life.perks.includes("luck") && event.mood === "twist");
    if (detours.length) pool = detours;
  }
  const weights = pool.map((event) => {
    let weight = event.weight * (event.routes?.includes(life.route) ? 4 : event.routes ? 0.45 : 1);
    if (event.mood === "lucky" && life.perks.includes("luck")) weight *= 2.5;
    if (event.mood === "lucky" && life.perks.includes("observer") && ["business", "heir"].includes(life.route)) weight *= 1.6;
    if (event.include?.hasTags || event.include?.anyTalents) weight *= 1.8;
    if (event.track) weight *= 2.5;
    return weight;
  });
  let ticket = noise(life.seed, life.age, 29) * weights.reduce((a, b) => a + b, 0);
  return pool.find((_, i) => (ticket -= weights[i]) < 0) || pool[0];
}
function quietScene(life, year) {
  const chapter = quietYears_default.find(({ age }) => life.age >= age[0] && life.age <= age[1]);
  const recent = new Set(life.logs.slice(-18).map((log) => log.quietScene));
  const available = chapter.scenes.map((text, i) => ({ text, id: chapter.age[0] + "/" + i }));
  const fresh = available.filter((scene2) => !recent.has(scene2.id));
  const pool = fresh.length ? fresh : available;
  const scene = pool[Math.floor(noise(life.seed, life.age, 91) * pool.length)];
  year.quietScene = scene.id;
  year.notes.push(scene.text);
}
function schedule(life, next) {
  if (next && life.age + next.delay <= 220) life.queue.push({ age: life.age + next.delay, eventId: next.eventId });
}
function beginYear(life) {
  return { before: { ...life.stats }, tags: [...life.tags], notes: [], events: [], mood: "normal", highlight: false, fatal: false };
}
var emphasis = { normal: 0, lucky: 1, twist: 2, crisis: 3, legend: 4 };
function accent(year, mood, highlight = false) {
  if (emphasis[mood] >= emphasis[year.mood]) year.mood = mood;
  if (highlight) year.highlight = true;
}
function apply(life, year, change) {
  if (change.text) year.notes.push(change.text);
  const effect = { ...change.effect };
  if (effect.chr < 0 && life.perks.includes("shield")) effect.chr = Math.ceil(effect.chr / 2);
  if (effect.spr < 0 && life.age >= 12 && life.age <= 25 && life.perks.includes("calm")) effect.spr = 0;
  add(life.stats, effect);
  if (change.removeTags) life.tags = life.tags.filter((tag) => !change.removeTags.includes(tag));
  for (const tag of change.addTags || []) include(life.tags, tag);
  schedule(life, change.next);
  if (change.fatal) year.fatal = true;
}
function applyEvent(life, year, event) {
  if (!event) return;
  apply(life, year, event);
  include(life.triggered, event.id);
  year.events.push(event.id);
  const branch = event.branch?.find((item) => matches(life, item.when));
  if (branch) apply(life, year, branch);
  accent(year, event.mood, event.mood === "legend" || event.mood === "crisis" || Math.max(...Object.values(event.effect).map(Math.abs)) >= 4);
}
function differences(before, after2) {
  return Object.fromEntries(Object.keys(LIFE_STATS).filter((k) => before[k] !== after2[k]).map((k) => [k, after2[k] - before[k]]));
}
function record(life, year) {
  if (life.stats.mny < 0) include(life.tags, "负债累累");
  else life.tags = life.tags.filter((tag) => tag !== "负债累累");
  const log = {
    age: life.age,
    text: year.notes.join(" "),
    deltas: differences(year.before, life.stats),
    tagsAdded: life.tags.filter((tag) => !year.tags.includes(tag)),
    tagsRemoved: year.tags.filter((tag) => !life.tags.includes(tag)),
    highlight: year.highlight,
    mood: year.mood,
    stats: { ...life.stats },
    events: year.events
  };
  if (year.quietScene) log.quietScene = year.quietScene;
  if (year.highlight) life.highlights++;
  life.logs.push(log);
}
function outcome(life) {
  const { age, stats } = life;
  const core = Object.keys(STATS).reduce((sum, key) => sum + clamp(stats[key], 0, 28), 0);
  const score = clamp(Math.round(age * 0.32 + core * 0.42 + stats.spr * 0.5 + Math.min(12, life.highlights * 0.4) + (age >= 100 ? 10 : 0)), 0, 100);
  const rank = age < 30 || score < 38 ? "N" : score < 64 ? "R" : score < 85 ? "SR" : "SSR";
  return { rank, score, title: RANKS[rank], type: life.ending };
}
function finish(life, year, cause) {
  const ascended = life.choices.ascension && life.age > 100;
  if (ascended) {
    life.ending = "超凡飞升";
    year.notes.push("最后一卷胶片在星光里放完。你的座位空了，银幕那头有人笑着替下一位观众掀开门帘。");
  } else if (life.age >= 100) {
    life.ending = "百岁收卷";
    year.notes.push("放映机在百年之后停稳。你把一生的票根一张张摊开，给最后一张也盖上了章。");
  } else if (cause === "collapse") {
    life.ending = "心力耗尽";
    year.notes.push("这一年的风波压过了最后一点余力。你向镜头做了个暂停的手势，这段平行人生在此落幕。");
  } else if (cause === "accident") {
    life.ending = life.age < 30 ? "意外早退" : "人生戛止";
    year.notes.push("原定明年的戏来不及拍了；放映员留下这格突然失焦的底片，你的故事定格在此刻。");
  } else {
    life.ending = Math.max(...Object.keys(STATS).map((key) => life.stats[key])) >= 40 ? "传奇谢幕" : "寿终正寝";
    year.notes.push("胶片走到最后一格。门外还亮着你熟悉的灯，放映台安静地收起了这一卷人生。");
  }
  accent(year, ascended ? "legend" : cause === "age" ? "twist" : "crisis", true);
  registerStage(life, "final");
}
function resolveCrisis(life, year) {
  const s = life.stats;
  if ((s.spr === 0 || s.mny <= -6) && life.talentIds.includes("phoenix-ash") && !life.phoenixUsed) {
    life.phoenixUsed = true;
    add(s, { spr: 9, mny: Math.max(9, 4 - s.mny), str: 2, lif: 4 });
    include(life.tags, "绝地翻盘");
    schedule(life, { delay: 2, eventId: "evt_phoenix_note" });
    year.notes.push("余烬在手心亮起。你拿最低谷那份无人肯接的订单赌了一回，第一笔预付款给你和小店都续上了气。");
    accent(year, "legend", true);
  }
  const centuryChoice = life.age === 100 && s.lif === 100 && !life.choices.ascension && nextStage(life) === "ascension";
  const cause = year.fatal ? "accident" : s.spr === 0 ? "collapse" : life.age >= s.lif && !centuryChoice ? "age" : null;
  if (!cause) return false;
  if (life.age < 220 && life.talentIds.includes("old-watch") && !life.watchUsed) {
    life.watchUsed = true;
    s.lif = clamp(Math.max(s.lif, life.age) + 12, 1, 220);
    add(s, { spr: 4, str: Math.max(0, 2 - s.str) });
    year.notes.push("怀表在掌心倒转三格。你重新睁开眼，指针从此不再移动，多出的十二年都归你自己。");
    accent(year, "legend", true);
    year.fatal = false;
    return false;
  }
  if (life.age < 220 && s.mny >= 14 && !life.medicalUsed) {
    life.medicalUsed = true;
    add(s, { mny: -10, str: 4, spr: 5 });
    s.lif = clamp(Math.max(s.lif, life.age) + 8, 1, 220);
    year.notes.push("积蓄终于派上用场。专程赶来的医疗团队把这一页翻了回去，家人带着你重新办好出院手续。");
    accent(year, "twist", true);
    year.fatal = false;
    return false;
  }
  finish(life, year, cause);
  return true;
}
function talentYear(life, year, talents) {
  for (const talent of talents) {
    const rule2 = talent.rule;
    if (rule2?.age === life.age && rule2.event) {
      apply(life, year, { text: rule2.event, effect: rule2.bonus || { spr: 1 } });
      accent(year, "lucky", true);
    }
  }
  if (life.age % 10 === 0 && life.perks.includes("thrift") && noise(life.seed, life.age, 12) < 0.72)
    apply(life, year, { text: "旧摊主熟悉你的眼光，留下一件错标价的真品，够你赚回整季摊位费。", effect: { mny: 2 } });
  if (life.age % 10 === 0 && life.perks.includes("mayor"))
    apply(life, year, { text: "街坊又推你主持议事会；这回各家的诉求都当场写进了决议。", effect: { chr: 1, spr: 1 } });
  if (life.age % 9 === 0 && life.perks.includes("cats"))
    apply(life, year, { text: "巷口猫群领你找回一件失物，失主给你留了份热饭。", effect: { chr: 1 } });
  if (life.age % 3 === 0 && life.perks.includes("joy")) add(life.stats, { spr: 1 });
}
function openCentury(life, year) {
  if (life.age !== 100) return;
  if (life.talentIds.includes("mystery-box")) {
    add(life.stats, { lif: 120 });
    include(life.tags, "百岁开匣");
    year.notes.push("百岁那天，小盒子自己弹开。里面装着一卷一百二十年的空白胶片，第一格正等你来拍。");
    accent(year, "legend", true);
  }
}
function nextStage(life) {
  const early = noise(life.seed, 0, 85) < 0.51 ? "childhood" : "debut";
  const late = life.lateInvitation || (noise(life.seed, 0, 86) < 0.5 ? "midlife" : "retirement");
  for (const stage of ["school", "youth", "prime", "twilight", early, late])
    if (life.age === life[stage + "Age"] && !life.history.some((entry) => entry.stage === stage)) return stage;
  if (life.age === 100 && (life.talentIds.includes("mystery-box") || ["immortal", "echo"].includes(life.route) || life.tags.includes("摸到灵气") || life.tags.includes("次元共鸣") || life.stats.int >= 22 || life.stats.lif >= 105))
    return "ascension";
  return null;
}
function stepYear(life, talents = []) {
  migrateLife(life, talents);
  if (life.pending || life.result) return;
  ++life.age;
  const year = beginYear(life);
  const due = life.queue.filter((item) => item.age <= life.age);
  life.queue = life.queue.filter((item) => item.age > life.age);
  for (const item of due) {
    const event = eventById.get(item.eventId);
    if (event && matches(life, event.include)) applyEvent(life, year, event);
  }
  openCentury(life, year);
  if (life.stats.str === 0 && noise(life.seed, life.age, 38) < 0.24) {
    year.notes.push("一次原以为寻常的小病让身体再也撑不住，诊室外的灯亮了整夜。");
    year.fatal = true;
  }
  if (!resolveCrisis(life, year)) {
    if (!year.notes.length) {
      const quietChance = life.stats.spr <= 3 || life.tags.includes("顽疾缠身") ? 0.32 : 0.54;
      if (noise(life.seed, life.age, 90) < quietChance) quietScene(life, year);
      else applyEvent(life, year, drawEvent(life));
    }
    talentYear(life, year, talents);
    if (life.age >= 45 && life.age % 5 === 0 && noise(life.seed, life.age, 37) < (life.age > 75 ? 0.88 : 0.65)) {
      add(life.stats, { str: -1, chr: -1 });
      year.notes.push("旧照片上又添了一层岁月，走完从前的那段路也比往日费力。");
    }
    if (life.age >= 18 && life.age % 3 === 0 && life.tags.includes("996社畜")) add(life.stats, { mny: 1, spr: -1, lif: -1 });
    if (!resolveCrisis(life, year)) {
      const stage = nextStage(life);
      if (stage) {
        registerStage(life, stage);
        accent(year, stage === "ascension" ? "legend" : "twist", true);
      }
    }
  }
  record(life, year);
  if (life.pending === "final") life.result = outcome(life);
}
function acknowledge(life, stage, choice) {
  if (life.pending !== stage || stage === "final") throw new Error("人生拐点已变化");
  if (stage === "opening") {
    life.pending = null;
    return;
  }
  let option = branchChoices(life, stage).find((item) => item.id === choice?.id);
  if (life.legacyChoiceStage === stage && ["A", "B", "C"].includes(choice?.id)) {
    if (choice.effect) option = { ...option, ...choice };
  }
  if (!option) throw new Error("请选择已经解锁的分岔");
  const existing = life.logs.at(-1);
  const year = beginYear(life);
  if (existing?.age === life.age) {
    life.logs.pop();
    year.notes.push(existing.text);
    for (const [key, delta] of Object.entries(existing.deltas)) year.before[key] -= delta;
    year.tags = year.tags.filter((tag) => !existing.tagsAdded.includes(tag)).concat(existing.tagsRemoved);
    year.events.push(...existing.events || []);
    year.quietScene = existing.quietScene;
    year.mood = existing.mood;
    if (existing.highlight) life.highlights--;
  }
  const selected = {
    id: option.id,
    label: choice.label || option.label,
    routeBias: option.routeBias,
    age: life.age
  };
  for (const key of ["direction", "sceneTags", "track"]) if (option[key]) selected[key] = option[key];
  life.choices[stage] = selected;
  if (stage === "youth") {
    life.choice = selected;
    const earlyVisit = ["market", "stage", "craft"].includes(selected.track) ? 0.72 : 0.4;
    life.lateInvitation = noise(life.seed, life.age, 86) < earlyVisit ? "midlife" : "retirement";
  }
  delete life.legacyChoiceStage;
  life.pending = null;
  if (option.route) life.route = option.route;
  year.notes.push("你选了「" + selected.label + "」。");
  apply(life, year, option);
  if (option.gamble && noise(life.seed, life.age, 51) < option.gamble.chance) {
    apply(life, year, option.gamble);
    accent(year, "crisis", true);
  }
  accent(year, option.hidden ? "legend" : "twist", true);
  resolveCrisis(life, year);
  record(life, year);
  if (life.pending === "final") life.result = outcome(life);
}
function toCheckpoint(life, talents) {
  migrateLife(life, talents);
  while (!life.pending && !life.result) stepYear(life, talents);
  return life.pending;
}

// film.js
var FILMS = { youth: "青春定格", prime: "巅峰大劫", final: "终局底片" };
function choiceFrame(state, stage, choice) {
  const { life, profile } = state;
  const picked = life.choices[stage];
  const age = picked.age;
  const log = life.logs.findLast((row) => row.age === age);
  const scene = picked.direction || choice.direction || choice.label;
  const action = picked.sceneTags || choice.sceneTags;
  const years = age < 13 ? "child" : age < 18 ? "teenager" : age < 30 ? "young adult" : age < 55 ? "mature adult" : age < 65 ? "middle aged" : "elderly adult";
  const reaction = state.reactions[stage];
  const prompt = [
    "solo",
    years,
    age + " years old",
    action || scene,
    "candid cinematic still, analog film",
    "人物：" + state.characterName,
    profile.appearance?.slice(0, 2400),
    "入镜行动：" + picked.label
  ].filter(Boolean).join(", ");
  return {
    stage,
    choiceId: picked.id,
    choiceLabel: picked.label,
    track: picked.track || choice.track,
    scene,
    age,
    text: log?.text || "",
    deltas: { ...log?.deltas },
    tags: [...life.tags || []],
    caption: picked.label,
    portrait: profile.expressions.find((e) => e.key === reaction.emotion)?.url || profile.portrait,
    prompt,
    status: "pending",
    url: ""
  };
}

// story.js
var forgeExample = {
  exclusiveTalents: [
    {
      id: "custom_1",
      name: "夜班点心师",
      rarity: "epic",
      description: "别人半夜找灵感，你在锅里捞出了会哼歌的小汤圆。",
      statDelta: { chr: 1, int: 1, str: 0, mny: 0 },
      triggerAge: 19,
      triggerEventText: "末班车司机尝了你捏的点心，请你把小摊开到终点站。候车亭头一次有人愿意多等一班车。",
      branchHint: "夜班点心铺"
    },
    {
      id: "custom_2",
      name: "别针收藏家",
      rarity: "epic",
      description: "别人捡到零用钱，你每次弯腰都能捡起一颗星星。",
      statDelta: { chr: 0, int: 2, str: 0, mny: 1 },
      triggerAge: 26,
      triggerEventText: "一枚旧别针替你修好了首映礼的银幕，散场时放映员送来一张永远有效的电影票。",
      branchHint: "银幕修补匠"
    },
    {
      id: "custom_3",
      name: "茶烟掌灯人",
      rarity: "legendary",
      description: "你泡的晚茶一冒热气，整条巷子的灯就次第亮了。",
      statDelta: { chr: 2, int: 1, str: 1, mny: 0 },
      triggerAge: 35,
      triggerEventText: "全镇停电的黄昏，你端着一杯茶走过老街，屋檐下的纸灯笼一盏一盏照亮回家的路。",
      branchHint: "老街掌灯人"
    }
  ]
};
var watchExample = {
  watchPartyReaction: "我就借了一把旧吉他，怎么连安可都排上了？快看看台下，那位修音箱的师傅还举着我的欠条呢。",
  emotion: "惊讶",
  milestoneCaption: "旧吉他响起来的时候"
};
var forgeRules = "你是《平行人生重开录》的专属命运签铸造师。依据角色完整人格、口癖和近期生活，写三件熟人一看就能认出来的反差小事。只返回一个合法的顶层 JSON 对象，严格使用示例的全部字段与结构，禁止代码围栏、解释及额外字段。exclusiveTalents 必须正好三项，按顺序两紫一金。id 依次为 custom_1、custom_2、custom_3。name 是不重复的4至8字签名，description 是15至30字幽默签语。rarity 前两项 epic，第三项 legendary。statDelta 的 chr、int、str、mny 全为非负整数，紫签总和2至3，金签3至5。triggerAge 为1至85的整数。triggerEventText 为30至50字、在该年龄发生的具体事件。branchHint 为2至12字的发展方向。每个字段均必填。完整示例如下。\n" + JSON.stringify(forgeExample, null, 2);
var watchRules = "你是和玩家坐在放映台前的角色本体，正观看另一段人生。按自己的人格、口癖和眼前发生的事件说话。\n看见另一个自己，可以直接认同、觉得别扭、替当时的自己担心，也可以不以为然。按你的性格和眼前这件事反应。只说这时会对身旁玩家说出口的话，有时一句认同就够了，不用每次都吐槽、煽情或向玩家追问。\n只返回一个合法 JSON 对象，顶层用 {}，严格使用示例的三个字段，全部必填，禁止代码围栏、解释和额外字段。watchPartyReaction 是12至65字的简体中文现场台词，挑出本段一件具体的事，用人物自己的情绪回应。emotion 是可用表情名，没有匹配填正常。milestoneCaption 是4至20字的简体中文场景批注，不重复年龄。已经发生的行动、损益和结局必须保持准确，候选行动不得叙述为已发生。完整示例为：\n" + JSON.stringify(watchExample, null, 2);
var sized = (v, min, max) => typeof v === "string" && [...v.trim()].length >= min && [...v.trim()].length <= max;
function object(text) {
  if (typeof text !== "string") return null;
  const source = text.trim().replace(/^\s*```(?:json)?\s*|\s*```\s*$/gi, "");
  for (const candidate of [source, source.slice(source.indexOf("{"), source.lastIndexOf("}") + 1)]) {
    try {
      const parsed = JSON.parse(candidate);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return parsed;
    } catch {
    }
  }
  return null;
}
function statText(values) {
  return Object.entries(LIFE_STATS).filter(([k]) => Number.isFinite(values[k])).map(([k, v]) => v + " " + values[k]).join(" · ");
}
function exclusive(t, index) {
  const rarity = index === 2 ? "legendary" : "epic";
  if (t?.rarity !== rarity || t.id !== "custom_" + (index + 1) || !sized(t.name, 4, 8) || !sized(t.description, 15, 30) || !sized(t.triggerEventText, 30, 50) || !sized(t.branchHint, 2, 12) || !Number.isInteger(t.triggerAge) || t.triggerAge < 1 || t.triggerAge > 85 || !t.statDelta || !Object.keys(STATS).every(
    (k) => Number.isInteger(t.statDelta[k]) && t.statDelta[k] >= 0 && t.statDelta[k] <= 5
  ))
    return null;
  const delta = Object.fromEntries(Object.keys(STATS).map((k) => [k, t.statDelta[k]]));
  const total = Object.values(delta).reduce((a, b) => a + b, 0);
  if (total < (index === 2 ? 3 : 2) || total > (index === 2 ? 5 : 3)) return null;
  return {
    id: t.id,
    name: t.name.trim(),
    description: t.description.trim(),
    rarity,
    exclusive: true,
    statDelta: delta,
    effect: Object.entries(delta).filter(([, n]) => n).map(([k, n]) => STATS[k] + " +" + n).join("，") + " · " + t.triggerAge + "岁触发「" + t.branchHint + "」",
    rule: { age: t.triggerAge, event: t.triggerEventText.trim(), branchHint: t.branchHint.trim() }
  };
}
function fallbackTalents(name) {
  return forgeExample.exclusiveTalents.map((t, i) => {
    const nickname = [...name].slice(0, 2).join("");
    return { ...exclusive(t, i), name: nickname + ["的夜宵摊", "的放映室", "的掌灯夜"][i] };
  });
}
async function forge(ctx, name, profile, signal) {
  const raw = await ctx.llm.complete(
    {
      rules: forgeRules,
      personas: [profile.persona],
      characterName: name,
      scope: "forge",
      data: profile.recent,
      task: "为「" + name + "」铸造两枚紫签和一枚金签。把人物特点与近期真实小事写进签语和触发事件，返回约定的 JSON 对象。"
    },
    { signal, responseFormat: "json" }
  );
  const rows = object(raw)?.exclusiveTalents;
  const ts = Array.isArray(rows) && rows.length === 3 ? rows.map(exclusive) : [];
  if (ts.length !== 3 || ts.some((t) => !t) || new Set(ts.map((t) => t.name)).size !== 3)
    throw new Error("专属签格式无效");
  return ts;
}
function deltaText(values = {}) {
  return Object.entries(values).filter(([k, n]) => LIFE_STATS[k] && n).map(([k, n]) => LIFE_STATS[k] + (n > 0 ? "+" : "") + n).join("、");
}
function localReaction(state, stage) {
  const { life, profile, characterName } = state;
  const last = life.logs.at(-1);
  const final = stage === "final";
  const latestChoice = Object.values(life.choices || {}).at(-1);
  const voice = {
    opening: "让我看看，「" + state.talents.map((t) => t.name).join("」「") + "」？好，这一局我陪你看。",
    childhood: "先把书包放下。这个年纪的我，怎么就轮到自己拿主意了？",
    school: "成绩单下面还夹着报名表？把那张纸翻过来，我要看清楚再签。",
    youth: "换我坐在那里，估计也得把这笔账算三遍。你会挑哪条路？",
    debut: "名片上头回印了我的名字。可这份差事，光看名片还真猜不出来。",
    prime: last?.mood === "crisis" ? "这一下可够疼的。先让我看看手里还剩什么。" : "当年要是告诉我会走到这儿，我可得让你拿出票根作证。",
    midlife: "说好过几年再来商量的事，居然已经轮到今天了。",
    twilight: "退休申请背面还写着个愿望。让我瞧瞧，到底放没放下。",
    retirement: "钥匙还在这儿。开老地方的门，还是去没走过的地方？",
    ascension: "第一百根蜡烛刚吹完，放映机居然又送进来一卷。快，别关灯。",
    final: "灯亮了。" + (latestChoice ? "我还记得那次「" + latestChoice.label + "」。" : "开头那一幕我还记得。") + "这格我想留着。"
  };
  const emotion = last?.mood === "crisis" ? "担心" : final ? "比心" : stage === "opening" ? "无语" : "惊讶";
  return {
    watchPartyReaction: voice[stage] || "我看见这段了。这一回，你打算怎么选？",
    emotion: profile.expressions.find((e) => e.key === emotion)?.key || profile.expressions[0]?.key || "正常",
    milestoneCaption: final ? life.result.type : STAGES[stage],
    crossroadChoices: branchChoices(life, stage),
    finalVerdictTitle: final ? routeLabel(life.route).split(" · ")[0] + "纪事" : "",
    finalChronicleSummary: final ? characterName + "陪你看过了这" + life.age + "年。" + (latestChoice ? "那年选的「" + latestChoice.label + "」，如今也成了旧镜头。" : "") + "放映机停在「" + life.result.type + "」，那张票根还在手里。" : ""
  };
}
function stageCue(s, stage, reaction) {
  const { life } = s;
  const chunk = life.logs.filter((log) => log.age >= (s.lastAge ?? 0));
  const keyYears = chunk.filter((log) => log.highlight).slice(-4);
  const lines = [.../* @__PURE__ */ new Set([...keyYears, ...chunk.slice(-5)])].sort((a, b) => a.age - b.age);
  return [
    "此刻是「" + STAGES[stage] + "」，" + life.age + "岁，" + routeLabel(life.route) + "。",
    ...lines.map((log) => log.age + "岁，" + log.text + (deltaText(log.deltas) ? " 变化：" + deltaText(log.deltas) + "。" : "")),
    "此刻的属性：" + statText(life.stats) + "。当前状态：" + (life.tags.join("、") || "无") + "。",
    Object.values(life.choices || {}).map((c) => "曾选择「" + c.label + "」。").join(""),
    reaction.crossroadChoices.length && "接下来可能采取的行动：" + reaction.crossroadChoices.map((c) => c.label).join("；") + "。",
    life.result && "这一生的终局是「" + life.result.type + "」，得分" + life.result.score + "，评级" + life.result.rank + "。"
  ].filter(Boolean).join("\n");
}
async function react(ctx, s, stage, cue, signal) {
  const { profile } = s;
  const background = [
    profile.appearance && "本局外观参考：" + profile.appearance,
    "可用表情：" + profile.expressions.map((e) => e.key).join("、"),
    profile.recent && "近况：\n" + profile.recent,
    "开局天赋：" + s.talents.map((t) => t.name + "（" + RARITIES[t.rarity] + "，" + t.effect + "）").join("；") + "。初始属性：" + statText(s.allocation) + "。"
  ].filter(Boolean).join("\n\n");
  const raw = await ctx.llm.complete({
    rules: watchRules,
    personas: [profile.persona],
    data: background,
    turnData: cue,
    scope: "watch",
    characterName: s.characterName,
    worldSnapshot: profile.world,
    task: "根据「" + STAGES[stage] + "」这一刻的真实经历，以本体口吻写下旁白、表情和镜头批注。只返回约定的 JSON 对象。"
  }, { signal, responseFormat: "json" });
  const row = object(raw);
  if (!sized(row?.watchPartyReaction, 12, 65) || !sized(row?.milestoneCaption, 4, 20)) return null;
  return {
    watchPartyReaction: row.watchPartyReaction.trim(),
    milestoneCaption: row.milestoneCaption.trim(),
    ...profile.expressions.some((e) => e.key === row.emotion) && { emotion: row.emotion }
  };
}

// plugin.js
var common = JSON.parse(readFileSync(new URL("../data/talents.json", import.meta.url), "utf8"));
var fail = (message, status = 400) => Object.assign(new Error(message), { status });
function deal(custom, kept = []) {
  const pool = common.concat(custom);
  const hand = [...kept];
  if (!hand.length && custom.length) hand.push(custom[randomInt(custom.length)]);
  const weights = { common: 5, rare: 4, epic: 2, legendary: 1 };
  while (hand.length < TALENT_DRAW_SIZE) {
    const remaining = pool.filter((t) => !hand.some((other) => other.id === t.id || other.name === t.name));
    let draw = randomInt(remaining.reduce((s, t) => s + weights[t.rarity], 0));
    hand.push(remaining.find((t) => (draw -= weights[t.rarity]) < 0));
  }
  for (let i = hand.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [hand[i], hand[j]] = [hand[j], hand[i]];
  }
  return hand;
}
function present(saved) {
  const { profile, media, reactions, coins, remembered, ...state } = saved.state;
  return {
    ...state,
    sessionId: saved.sessionId,
    portrait: profile.portrait,
    expressions: profile.expressions,
    media: Object.fromEntries(Object.entries(media).map(([key, { prompt, ...frame }]) => [key, frame])),
    reactions: Object.fromEntries(
      Object.entries(reactions).map(([key, { imagePromptTags, cue, ...reaction }]) => [key, reaction])
    )
  };
}
function register(ctx) {
  const host = ctx.parallelLife;
  const locks = /* @__PURE__ */ new Map(), jobs = /* @__PURE__ */ new Map(), lifetime = new AbortController();
  function serial(key, fn) {
    const next = (locks.get(key) || Promise.resolve()).catch(() => {
    }).then(() => {
      lifetime.signal.throwIfAborted();
      return fn();
    });
    locks.set(key, next);
    return next.finally(() => {
      if (locks.get(key) === next) locks.delete(key);
    });
  }
  function load(id) {
    const save = ctx.db.load(id);
    if (!save) throw fail("这局人生已被删除", 404);
    save.state.media ||= {};
    save.state.reactions ||= {};
    if (save.state.life) migrateLife(save.state.life, save.state.talents);
    return save;
  }
  function write(id, state) {
    lifetime.signal.throwIfAborted();
    const current = load(id);
    return ctx.db.write(id, current.title, state, current.revision);
  }
  function runFilm(id, stage) {
    const key = id + "|film|" + stage;
    if (jobs.has(key) || lifetime.signal.aborted) return;
    const job = (async () => {
      let update;
      try {
        const result = await ctx.imageService.generateParallelLife({ sessionId: id, stage });
        update = { status: "ready", url: result.url };
      } catch {
        update = { status: "fallback", url: "" };
      }
      if (lifetime.signal.aborted) return;
      await serial(id, () => {
        const { state } = load(id);
        if (state.media[stage]?.status !== "pending") return;
        Object.assign(state.media[stage], update);
        write(id, state);
        ctx.events.emit("parallel-life-film", { sessionId: id, stage, frameKey: stage });
      });
    })().catch(() => {
    }).finally(() => jobs.delete(key));
    jobs.set(key, job);
  }
  function runReactions(id) {
    const key = id + "|voice";
    if (jobs.has(key) || lifetime.signal.aborted) return;
    const job = (async () => {
      while (!lifetime.signal.aborted) {
        const snapshot = load(id).state;
        const pending = Object.entries(snapshot.reactions).findLast(([, r]) => r.cue);
        if (!pending) return;
        const [stage, { cue }] = pending;
        const result = await react(ctx, snapshot, stage, cue, timeout()).catch(() => null);
        await serial(id, () => {
          const { state } = load(id);
          const reaction = state.reactions[stage];
          if (reaction?.cue !== cue) return;
          delete reaction.cue;
          reaction.voiceStatus = result ? "ready" : "local";
          if (result) Object.assign(reaction, result);
          write(id, state);
          ctx.events.emit("parallel-life-reaction", { sessionId: id, stage });
        });
      }
    })().catch(() => {
    }).finally(() => jobs.delete(key));
    jobs.set(key, job);
  }
  function resumeJobs(id, state) {
    for (const [key, frame] of Object.entries(state.media)) if (frame.status === "pending") runFilm(id, key);
    if (Object.values(state.reactions).some((r) => r.cue)) runReactions(id);
  }
  function restore(id) {
    let s = load(id);
    if (s.state.stage === "draw" && s.state.offered.length < TALENT_DRAW_SIZE) {
      s.state.offered = deal([], s.state.offered);
      s = write(id, s.state);
    }
    resumeJobs(id, s.state);
    return present(s);
  }
  function persistStage(id, state, stage) {
    const reaction = localReaction(state, stage);
    reaction.cue = stageCue(state, stage, reaction);
    reaction.voiceStatus = "pending";
    state.reactions[stage] = reaction;
    state.stage = stage;
    state.lastAge = state.life.age;
    if (stage === "opening") acknowledge(state.life, stage);
    if (stage === "final") {
      state.ended = true;
      host.settle(id, state, () => write(id, state));
    } else write(id, state);
    resumeJobs(id, state);
    return present(load(id));
  }
  const timeout = () => AbortSignal.any([lifetime.signal, AbortSignal.timeout(3e4)]);
  async function forgedHand(name, profile, reforge = false) {
    const characterId = profile.characterId ?? host.profile(name).characterId;
    return serial("forge:" + characterId, async () => {
      const old = host.talents(characterId);
      if (old && !reforge) return old;
      let talents;
      try {
        talents = await forge(ctx, name, profile, timeout());
      } catch {
        lifetime.signal.throwIfAborted();
        if (old) return { ...old, reforgeFailed: true };
        talents = fallbackTalents(name);
        host.cacheTalents(characterId, talents, false);
        return { talents, forged: false };
      }
      lifetime.signal.throwIfAborted();
      host.cacheTalents(characterId, talents, true);
      return { talents, forged: true };
    });
  }
  ctx.router.get(
    "/lobby",
    (_req, res) => res.json({ guests: host.roster(), saves: ctx.db.list(), collection: host.collection() })
  );
  ctx.router.get("/state", (req, res) => {
    res.json(restore(req.query.sessionId));
  });
  ctx.router.get(
    "/film",
    async (req, res) => res.json({ src: await host.filmData(req.query.sessionId, req.query.stage) })
  );
  function post(path, fn) {
    ctx.router.post(path, async (req, res) => {
      const body = req.body || {}, id = body.sessionId;
      if (typeof id !== "string" || !/^[a-z0-9][a-z0-9_-]{7,79}$/i.test(id)) throw fail("无效的局号");
      res.json(await serial(id, () => fn(id, body)));
    });
  }
  post("/draw", (id, { characterName }) => {
    if (typeof characterName !== "string" || !characterName.trim()) throw fail("请选择邻舍");
    const previous = ctx.db.load(id);
    if (previous) {
      if (previous.state.characterName !== characterName) throw fail("这一局已选定其他邻舍", 409);
      return restore(id);
    }
    const profile = host.profile(characterName);
    const custom = host.talents(profile.characterId);
    const state = {
      version: 3,
      characterName,
      profile,
      stage: "draw",
      offered: deal(custom?.talents || []),
      forged: !!custom?.forged,
      seed: randomBytes(4).readUInt32LE(),
      talents: [],
      allocation: null,
      life: null,
      reactions: {},
      media: {},
      ended: false
    };
    return present(ctx.db.write(id, characterName + " · 平行人生", state, 0));
  });
  post("/reforge", async (id, { operationId }) => {
    const { state } = load(id);
    if (state.stage !== "draw") throw fail("定签后请在下一局重铸", 409);
    if (typeof operationId !== "string" || !/^[a-z0-9_-]{8,80}$/i.test(operationId)) throw fail("无效的重铸编号");
    if (state.lastReforge === operationId) return present(load(id));
    const custom = await forgedHand(state.characterName, state.profile, true);
    if (!custom.reforgeFailed) {
      state.offered = deal(custom.talents);
      state.forged = custom.forged;
    }
    state.lastReforge = operationId;
    state.reforgeFailed = !!custom.reforgeFailed;
    return present(write(id, state));
  });
  post("/start", (id, { talentIds, allocation }) => {
    const { state } = load(id);
    if (state.stage !== "draw") return restore(id);
    if (!Array.isArray(talentIds) || talentIds.length !== TALENT_PICK_COUNT || new Set(talentIds).size !== TALENT_PICK_COUNT) throw fail("请选择三项不同的天赋");
    if (!validAllocation(allocation)) throw fail("请分完 " + OPENING_POINTS + " 点初始属性");
    state.talents = talentIds.map((key) => state.offered.find((t) => t.id === key));
    if (state.talents.some((t) => !t)) throw fail("只能选择本局摇出的签");
    state.allocation = allocation;
    state.profile.world = host.captureWorld();
    state.life = startLife(state.seed, state.talents, allocation);
    return persistStage(id, state, "opening");
  });
  post("/milestone", (id, { stage }) => {
    if (!Object.hasOwn(STAGES, stage) || stage === "opening") throw fail("未知的人生拐点");
    const { state } = load(id);
    if (state.reactions[stage]) return restore(id);
    if (!state.life || toCheckpoint(state.life, state.talents) !== stage)
      throw fail("请先完成上一个拐点", 409);
    return persistStage(id, state, stage);
  });
  post("/choice", (id, { stage = "youth", choiceId }) => {
    const { state } = load(id);
    if (!Object.hasOwn(STAGES, stage)) throw fail("未知的人生拐点");
    if (typeof choiceId !== "string" || !choiceId) throw fail("请选择本局给出的分岔");
    const picked = state.life?.choices?.[stage];
    const frameKey = "choice-" + stage;
    if (picked && (picked.id === choiceId || state.media[frameKey]?.submittedId === choiceId)) return restore(id);
    if (state.life?.pending !== stage) throw fail("本次分岔已关闭", 409);
    const choice = state.reactions[stage]?.crossroadChoices.find((c) => c.id === choiceId);
    if (!choice) throw fail("请选择本局给出的分岔");
    acknowledge(state.life, stage, choice);
    state.media[frameKey] = choiceFrame(state, stage, choice);
    state.media[frameKey].submittedId = choiceId;
    const saved = write(id, state);
    runFilm(id, frameKey);
    return present(saved);
  });
  post("/retry-film", (id, { stage }) => {
    const { state } = load(id);
    if (!Object.hasOwn(state.media, stage) || !(Object.hasOwn(FILMS, stage) || stage === "choice-" + state.media[stage].stage && state.life?.choices?.[state.media[stage].stage]))
      throw fail("胶片未曝光", 409);
    if (state.media[stage].status === "fallback") {
      state.media[stage].status = "pending";
      write(id, state);
    }
    resumeJobs(id, state);
    return present(load(id));
  });
  post("/archive", async (id, { png }) => {
    const { state } = load(id);
    if (!state.ended) throw fail("请先完成这一局", 409);
    if (!state.albumUrl) {
      await host.album(id, png);
    }
    return present(load(id));
  });
  return {
    onUnload() {
      lifetime.abort();
      locks.clear();
    }
  };
}
export {
  register as default
};
