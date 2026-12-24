// Compiled official game plugin. Sources: build/plugin.js, film.js and engine.js.

// plugin.js
import { randomBytes } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";

// ../game.json
var game_default = {
  id: "parallel-life",
  name: "人生重开模拟器",
  subtitle: "SIM / 带角色重开平行人生",
  version: "4.0.0",
  author: "邻舍.EXE",
  description: "摇一筒御神签，替角色重开一段平行人生。\n是上岸考公、偶像出道，还是转眼被创进异界？",
  cover: "web/assets/cover.webp",
  entry: "web/index.html",
  serverEntry: "server/index.mjs",
  minAppVersion: "3.5.0",
  permissions: ["bridge:read", "llm:chat", "image:generate", "save:rw"],
  nsfw: false,
  tags: ["人生模拟", "御神签", "官方"]
};

// ../data/events/life-1.json
var life_1_default = [
  { id: "l_birth_slap", age: [0, 0], weight: 6, mood: "normal", text: "护士照例拍了你一下，你没哭，反手拍了回去。产房安静了整整三秒。", effect: { str: 1 }, tags: ["显眼包"] },
  { id: "l_birth_name_lottery", age: [0, 0], weight: 6, mood: "normal", text: "全家为起名吵了七天，最后抓阄定了「{me}」。另一张纸条上写的是「铁柱」。" },
  { id: "l_baby_first_word", age: [1, 2], weight: 6, mood: "twist", text: "你学会的第一句话不是爸爸妈妈，是「支付成功」。家里人沉默着把收款提示音关了。", effect: { int: 1 } },
  { id: "l_baby_grab_phone", age: [1, 1], weight: 7, mood: "twist", text: "抓周时你绕过算盘和毛笔，一把抢走二舅的手机，熟练地往下划了一屏短视频。", tags: ["网瘾"] },
  { id: "l_baby_chubby", age: [0, 2], weight: 6, mood: "lucky", text: "你胖得像刚出锅的发面馒头，被小区阿姨们评为年度最想捏的脸。", effect: { chr: 1 } },
  { id: "l_baby_night_owl", age: [0, 1], weight: 6, mood: "normal", text: "你每晚三点准时开嗓，全家轮流值夜班。你从小就展现出熬夜的天赋。", tags: ["熬夜冠军"] },
  { id: "l_baby_fever", age: [0, 3], weight: 5, mood: "crisis", text: "你烧到三十九度被抱去打针。针还没扎下去，你先把医生的听诊器咬出了牙印。", effect: { str: -1 } },
  { id: "l_toddler_pigeon", age: [1, 2], weight: 5, mood: "lucky", text: "你学走路第一天就跑了起来，追的是一只鸽子。从此全小区的鸽子见你就飞。", effect: { str: 1 } },
  { id: "l_toddler_red_envelope", age: [1, 4], weight: 7, mood: "crisis", text: "过年收的红包被大人以「替你保管」的名义收走。这笔账，你记了一辈子。", effect: { spr: -1 }, next: { delay: 16, id: "l_q_red_envelope_return" } },
  { id: "l_q_red_envelope_return", age: [0, 220], mood: "lucky", queued: true, text: "家里终于把当年「替你保管」的红包还你了，一共三百七十块。利息据说已经变成了你的补习班。", effect: { mny: 1, spr: 1 } },
  { id: "l_toddler_before_photo", age: [0, 3], weight: 5, mood: "twist", text: "你的百日照被照相馆贴在橱窗里，旁边配的字是「修图前」。", effect: { spr: -1 }, when: { max: { chr: 3 } } },
  { id: "l_toddler_diaper_ad", age: [1, 4], weight: 5, mood: "lucky", text: "你在超市门口被星探拦下，拍了一支纸尿裤广告。片酬是二十包纸尿裤。", effect: { chr: 1, mny: 1 }, when: { min: { chr: 6 } } },
  { id: "l_kid_pi_genius", age: [3, 5], weight: 5, mood: "lucky", text: "三岁你就能背圆周率后五十位。亲戚们听完纷纷劝：孩子还小，别逼太紧。", effect: { int: 1 }, tags: ["神童"], when: { min: { int: 6 } } },
  { id: "l_kid_number_ten", age: [3, 5], weight: 5, mood: "normal", text: "你坚信数字数到十就结束了，十以后的都是大人编出来骗小孩的。", effect: { spr: 1 }, when: { max: { int: 3 } } },
  { id: "l_kid_buy_kindergarten", age: [3, 5], weight: 5, mood: "normal", text: "开学第一天你问老师，这栋楼是不是你家买的。老师说不是，你说：那就买下来。", when: { min: { mny: 6 } } },
  { id: "l_kid_cardboard_box", age: [2, 5], weight: 5, mood: "normal", text: "你唯一的玩具是一个纸箱，今天是汽车，明天是城堡，后天被收废品的大爷收走了。", effect: { spr: -1 }, when: { max: { mny: 2 } } },
  { id: "l_kid_clinic_vip", age: [0, 4], weight: 5, mood: "crisis", text: "你一年感冒十二次，社区诊所主动给你办了一张会员卡，积分能换体温计。", effect: { str: -1 }, tags: ["病秧子"], when: { max: { str: 3 } } },
  { id: "l_kid_jar_lid", age: [2, 5], weight: 5, mood: "lucky", text: "你三岁徒手拧开了全家都打不开的罐头，从此承包了家里所有的瓶盖。", effect: { str: 1 }, when: { min: { str: 6 } } },
  { id: "l_kindergarten_red_flower", age: [3, 5], weight: 6, mood: "normal", text: "你攒了三十朵小红花去小卖部换辣条，老板说本店不收这个币种。" },
  { id: "l_kindergarten_shoelace", age: [3, 5], weight: 5, mood: "twist", text: "午睡时你偷偷把全班的鞋带两两系在一起。起床哨一响，全班摔成了一串糖葫芦。", tags: ["熊孩子"], next: { delay: 22, id: "l_q_shoelace_revenge" } },
  { id: "l_q_shoelace_revenge", age: [0, 220], mood: "twist", queued: true, text: "幼儿园同学聚会，大家默契地等你上完厕所回来。你发现自己的鞋带被系在了椅子腿上。", effect: { spr: -1 } },
  { id: "l_kid_mall_lost", age: [3, 5], weight: 5, mood: "crisis", text: "你在商场走丢，广播找了半小时。最后在按摩椅上找到你，椅子还扫码扣了二十块。", effect: { mny: -1 } },
  { id: "l_kid_choice_extra_candy", age: [4, 5], weight: 6, mood: "normal", text: "幼儿园老师发糖，你多拿的那一颗被当场发现了。", choices: [
    { label: "把糖塞给老师贿赂", check: { stat: "chr", dc: 4 }, success: { text: "老师被你萌化了，反手又塞给你一颗，让你千万别告诉别的小朋友。", effect: { chr: 1, spr: 1 } }, fail: { text: "老师收下了糖，转头告诉了家长。当晚你的鸡腿被没收，作为赃款。", effect: { spr: -1 } } },
    { label: "当场吞下销毁证据", chance: 0.5, success: { text: "证据消失了。老师盯着你鼓鼓的腮帮子看了很久，决定不追究。", effect: { spr: 1 } }, fail: { text: "糖卡在嗓子眼，你被倒提起来拍了半分钟。全班围观了这场营救。", effect: { str: -1 }, tags: ["显眼包"] } },
    { label: "老实交出来", result: { text: "你乖乖交出糖，老师夸你诚实，奖励你一朵小红花。小红花不能吃。", effect: { int: 1 } } }
  ] },
  { id: "l_kid_choice_big_dog", age: [4, 5], weight: 6, mood: "twist", text: "邻居家的大狗堵在楼道口，冲你龇牙。", choices: [
    { label: "冲它龇回去", check: { stat: "str", dc: 5 }, success: { text: "大狗愣住了，夹着尾巴溜走。整栋楼从此叫你「狗见愁」。", effect: { str: 1, spr: 1 } }, fail: { text: "大狗以为你在邀请它玩，把你扑倒舔了满脸口水，舔完还摇着尾巴等你继续。", effect: { spr: -1 } } },
    { label: "掏出半根火腿肠", result: { text: "大狗吃完火腿肠跟你回了家，赖着不走了。邻居说那就送你了。", effect: { spr: 1 }, tags: ["养狗"] } },
    { label: "原地装死", chance: 0.4, success: { text: "大狗闻了闻你，觉得没意思走了。你掌握了一项受用终身的技能。", effect: { spr: 1 } }, fail: { text: "大狗以为你真没了，叫来小区所有的狗围着你哀嚎，物业差点报了警。", effect: { spr: -1 }, tags: ["显眼包"] } }
  ] },
  { id: "l_birth_skewers", age: [0, 0], weight: 1, chance: 0.03, mood: "legend", text: "你出生那一刻，楼下烧烤摊的三百根烤串同时自己翻了个面。老板当场给你磕了个头。", effect: { chr: 2, int: 2, spr: 2, lif: 5 } }
];

// ../data/events/life-2.json
var life_2_default = [
  { id: "l_school_first_day", age: [6, 7], weight: 7, mood: "normal", text: "上学第一天你哭着不肯进校门，第二天哭着不肯放学回家。", effect: { spr: 1 } },
  { id: "l_school_essay_phone", age: [6, 9], weight: 5, mood: "twist", text: "作文题目《我的家人》，你只写了一句：我的家人住在手机里。老师给了满分，并约了家访。", effect: { int: 1 } },
  { id: "l_school_dog_homework", age: [6, 10], weight: 6, mood: "twist", text: "你说作业被狗吃了，老师让你把狗带来对质。第二天狗来了，当场吃掉了老师的教案。", effect: { spr: 2 }, when: { tags: ["养狗"] } },
  { id: "l_school_parent_meeting", age: [7, 12], weight: 6, mood: "crisis", text: "家长会上老师念出倒数第一的名字，你家大人起身就走，假装是来修空调的。", effect: { spr: -1 }, tags: ["学渣"], when: { max: { int: 4 } } },
  { id: "l_school_double_full_marks", age: [7, 12], weight: 6, mood: "lucky", text: "你考了满分，老师怀疑你作弊，换了张卷子单独重考。你又满分，老师开始怀疑卷子泄题了。", effect: { int: 1 }, tags: ["学霸"], when: { min: { int: 6 } } },
  { id: "l_school_monitor_bribe", age: [8, 12], weight: 6, mood: "normal", text: "你当上班长，手握记名字的大权。一周之内，你收到了七包辣条的贿赂。", effect: { mny: 1 } },
  { id: "l_school_sports_sweep", age: [7, 12], weight: 5, mood: "lucky", text: "运动会你包揽了跑步、跳远和铅球，隔壁班集体要求查验你的出生证明。", effect: { str: 1 }, when: { min: { str: 6 } } },
  { id: "l_school_800m_cleaner", age: [7, 12], weight: 5, mood: "crisis", text: "八百米跑到一半，你被扫地阿姨超了。阿姨手里还推着车。", effect: { spr: -1 }, when: { max: { str: 3 } } },
  { id: "l_school_flag_raiser", age: [8, 12], weight: 5, mood: "lucky", text: "你被选为升旗手。每周一全校都抬着头看你，没人看旗。", effect: { chr: 1 }, when: { min: { chr: 6 } } },
  { id: "l_school_group_photo", age: [6, 12], weight: 5, mood: "twist", text: "拍班级合照时，摄影师让你往边上站站，再站站。最后你站进了隔壁班的合照里。", effect: { spr: -1 }, when: { max: { chr: 3 } } },
  { id: "l_school_low_carb_lunch", age: [6, 12], weight: 5, mood: "normal", text: "你的午饭永远是馒头配咸菜，你管它叫「低碳轻食」，结果全班跟风。", effect: { spr: 1 }, when: { max: { mny: 2 } } },
  { id: "l_school_private_chef", age: [6, 12], weight: 5, mood: "normal", text: "春游你带了一位私人厨师，全班围着你吃了顿铁板烧，带队老师吃得最多。", effect: { chr: 1 }, when: { min: { mny: 6 } } },
  { id: "l_kid_mosquito_visa", age: [6, 12], weight: 6, mood: "normal", text: "你被蚊子咬了四十个包，在每个包上都掐了个十字，胳膊像一本盖满章的护照。" },
  { id: "l_kid_choice_exam_sign", age: [8, 12], weight: 6, mood: "crisis", text: "期中考试考砸了，试卷要家长签字。", choices: [
    { label: "模仿家长签名", check: { stat: "int", dc: 6 }, success: { text: "你的签名以假乱真，老师还夸家长的字比去年进步了。", effect: { int: 1, spr: 1 } }, fail: { text: "你把家长的名字签错了一个字，老师打电话来问你家是不是换人了。", effect: { spr: -2 } } },
    { label: "趁大人打游戏时递", chance: 0.5, success: { text: "大人头也不抬签了字，还塞给你十块钱，让你别挡着屏幕。", effect: { mny: 1 } }, fail: { text: "大人按下了暂停键。那天你终于明白，游戏暂停的那一刻最可怕。", effect: { spr: -1 } } },
    { label: "主动坦白", result: { text: "家长被你的诚实感动，当场给你报了周末补习班。坦白从宽，补习从严。", effect: { int: 1, spr: -1 } } }
  ] },
  { id: "l_kid_choice_pocket_money", age: [9, 12], weight: 6, mood: "normal", text: "你攒下了人生第一笔巨款：一百块。", choices: [
    { label: "全买刮刮乐", chance: 0.2, success: { text: "你刮中五百块，小卖部老板把你当成吉祥物，每次进货都请你来摸一摸。", effect: { mny: 2, spr: 1 } }, fail: { text: "一百块变成一沓刮开的纸片。你把它们贴满了一面墙，取名「梦想」。", effect: { mny: -1, spr: -1 } } },
    { label: "倒卖香味橡皮", check: { stat: "mny", dc: 5 }, success: { text: "你从批发市场进了一箱香味橡皮，三天卖光，赚到了全班第一桶金。", effect: { mny: 2 } }, fail: { text: "橡皮进多了一百倍。此后的人生里，你再也没买过一块橡皮。", effect: { mny: -1 } } },
    { label: "交给家长存着", result: { text: "家长说帮你存进银行。这张存折和你人生里所有被保管的钱一样，下落不明。", effect: { spr: -1 } } }
  ] },
  { id: "l_kid_choice_bully", age: [8, 12], weight: 5, mood: "crisis", text: "放学路上，两个高年级的拦住你要零花钱。", choices: [
    { label: "跟他们讲道理", check: { stat: "int", dc: 7 }, success: { text: "你从校规讲到因果报应，讲到第四十分钟，他们哭着把自己的零花钱塞给了你。", effect: { mny: 1, spr: 1 }, tags: ["话痨"] }, fail: { text: "道理讲到一半你把自己绕晕了，最后反过来请他们每人吃了根冰棍。", effect: { mny: -1 } } },
    { label: "大喊一声就跑", check: { stat: "str", dc: 5 }, success: { text: "你一路狂奔冲进校长办公室，顺手把他们举报了。校长夸你跑得真快。", effect: { str: 1 } }, fail: { text: "你跑反了方向，一头扎进他们中间。他们愣了一下，问你是不是来入伙的。", effect: { spr: -1 } } },
    { label: "乖乖交钱", result: { text: "你交出五毛钱。他们嫌少，找了你三毛，叮嘱你下次多带点。", effect: { spr: -1 } } }
  ] },
  { id: "l_kid_choice_broken_window", age: [7, 11], weight: 5, mood: "twist", text: "你一脚把足球踢进了邻居家的玻璃窗。", choices: [
    { label: "躲起来装不知道", chance: 0.4, success: { text: "邻居把账算到了一只野猫头上。那只猫替你背了一辈子锅。", effect: { spr: 1 } }, fail: { text: "你在花坛后面躲得很好，可惜球上写着你的名字、班级和学号。", effect: { spr: -2 } } },
    { label: "上门道歉", check: { stat: "chr", dc: 4 }, success: { text: "邻居奶奶被你的诚恳打动，不但没让赔，还留你吃了一顿饺子。", effect: { chr: 1, spr: 1 } }, fail: { text: "邻居收下了你的道歉，也收下了你三个月的零花钱。", effect: { mny: -1 } } },
    { label: "说球是自己飞的", result: { text: "你认真讲解了空气动力学，邻居听得一愣一愣的，然后让你叫家长来赔钱。", effect: { int: 1, mny: -1 } } }
  ] },
  { id: "l_kid_choice_tony_haircut", age: [6, 10], weight: 5, mood: "normal", text: "理发店的托尼老师问你：今天想剪个什么发型？", choices: [
    { label: "要最酷的", chance: 0.5, success: { text: "托尼老师超常发挥，你顶着一头闪电纹回学校，成了全校最靓的仔。", effect: { chr: 2 } }, fail: { text: "托尼老师理解的酷是锅盖头。你戴了整整一学期帽子。", effect: { chr: -1, spr: -1 } } },
    { label: "跟上次一样", result: { text: "托尼老师早忘了上次是什么样，自信地给你剪了一个全新的「跟上次一样」。" } },
    { label: "抢过剪刀自己来", check: { stat: "chr", dc: 7 }, success: { text: "你给自己剪出一款独家发型，下周全班排着队来求同款。", effect: { chr: 1 }, tags: ["显眼包"] }, fail: { text: "剪完照镜子，你决定接下来两个月的照片都只拍后脑勺。", effect: { chr: -2 } } }
  ] },
  { id: "l_kid_meteorite", age: [6, 12], weight: 1, chance: 0.03, mood: "legend", text: "你在操场捡到一块发烫的石头，鉴定是陨石。学校把它镶在校门口，旁边刻上了你的名字。", effect: { mny: 3, int: 2, spr: 2 }, tags: ["有名气"] }
];

// ../data/events/life-3.json
var life_3_default = [
  { id: "l_kid_iron_tongue", age: [6, 10], weight: 5, mood: "crisis", text: "冬天你听信传言舔了一口铁栏杆，舌头当场粘住。全校排队来参观，有人还收了门票。", effect: { spr: -1 }, tags: ["显眼包"] },
  { id: "l_kid_card_collect", age: [6, 10], weight: 6, mood: "normal", text: "你为集齐干脆面里的一百零八张卡吃了三百包面，最后一张永远是第一百零七张。", effect: { mny: -1 } },
  { id: "l_kid_light_giant", age: [6, 9], weight: 5, mood: "twist", text: "你坚信自己是光之巨人，每天对着太阳充电。光没充出来，人晒黑了两个色号。", effect: { chr: -1 }, tags: ["中二病"], next: { delay: 22, id: "l_q_light_giant_pose" } },
  { id: "l_q_light_giant_pose", age: [0, 220], mood: "twist", queued: true, text: "聚会上大家起哄让你表演节目，你的身体下意识摆出了当年的变身姿势。全场安静，有人默默递来一支手电筒。", effect: { spr: 1 } },
  { id: "l_kid_remote_parts", age: [6, 12], weight: 5, mood: "normal", text: "你把电视遥控器拆开研究，装回去多出三个零件。从此家里的电视只能看戏曲频道。", effect: { int: 1 }, tags: ["手痒拆家"] },
  { id: "l_kid_seven_classes", age: [7, 12], weight: 6, mood: "crisis", text: "暑假你被报了七个兴趣班，在钢琴和奥数之间狂奔，练成了边跑边背单词的绝技。", effect: { int: 1, spr: -1 }, tags: ["卷王"] },
  { id: "l_kid_netcafe_pickup", age: [9, 12], weight: 4, mood: "twist", text: "你偷溜去网吧通宵，凌晨三点被家里人精准拎走。网管头也不抬：又是你家的。", effect: { int: -1, spr: 1 }, tags: ["网瘾"] },
  { id: "l_kid_goldfish_swap", age: [6, 10], weight: 5, mood: "normal", text: "你的金鱼死了，大人连夜偷换了一条。你一眼识破：原来那条没这么胖。", effect: { int: 1 } },
  { id: "l_kid_stray_cat", age: [6, 12], weight: 6, mood: "lucky", text: "你在楼下捡回一只流浪猫，全家坚决反对。三天后，猫睡主卧，你睡沙发。", effect: { spr: 1 }, tags: ["养猫"], next: { delay: 12, id: "l_q_old_cat_patrol" } },
  { id: "l_q_old_cat_patrol", age: [0, 220], mood: "lucky", queued: true, text: "你当年捡的猫成了小区最老的猫，每天准时巡视楼道，比物业还尽职，业主群给它发了锦旗。", effect: { spr: 1 } },
  { id: "l_kid_time_capsule", age: [9, 12], weight: 5, mood: "normal", text: "你和同学在操场边埋了一个时间胶囊，约好二十年后一起来挖。", next: { delay: 20, id: "l_q_time_capsule_open" } },
  { id: "l_q_time_capsule_open", age: [0, 220], mood: "twist", queued: true, text: "你挖出时间胶囊，里面是自己写的纸条：「二十年后的我，应该是亿万富翁了吧？」你默默把它埋了回去。", effect: { spr: -1 } },
  { id: "l_kid_birthday_party", age: [6, 12], weight: 5, mood: "crisis", text: "你邀请全班来过生日，来了三个人，其中两个是走错门的外卖员。", effect: { spr: -1 } },
  { id: "l_kid_choice_summer_homework", age: [8, 12], weight: 7, mood: "normal", text: "暑假只剩最后一天，作业一个字没动。", choices: [
    { label: "通宵补完", check: { stat: "str", dc: 6 }, success: { text: "你一夜写完四十页，右手的肌肉从此比左手发达一圈。", effect: { str: 1, int: 1 }, tags: ["熬夜冠军"] }, fail: { text: "写到凌晨你睡着了，口水把数学作业泡成了一张世界地图。", effect: { spr: -1 } } },
    { label: "借同学的抄", check: { stat: "chr", dc: 5 }, success: { text: "全班第一把作业借给了你。你抄得太认真，差点把TA的名字也抄了上去。", effect: { spr: 1 } }, fail: { text: "你借到的是全班最后一名的作业，开学你俩一起被请进了办公室。", effect: { int: -1 } } },
    { label: "赌老师不检查", chance: 0.3, success: { text: "老师真的没查。你的事迹在班里流传了三届。", effect: { spr: 2 } }, fail: { text: "老师不但查了，还让你站上讲台，当众朗读空白的作业本。", effect: { spr: -2 }, tags: ["显眼包"] } }
  ] },
  { id: "l_kid_choice_park_chess", age: [8, 12], weight: 5, mood: "lucky", text: "公园下象棋的大爷斜眼看你：小孩，敢不敢来一盘？", choices: [
    { label: "跟大爷杀一盘", check: { stat: "int", dc: 8 }, success: { text: "你三步将死了大爷。周围十几位大爷沉默了，排着队挑战你到天黑。", effect: { int: 2, spr: 1 } }, fail: { text: "大爷赢了，还附赠两小时人生教育，从车马炮一路讲到TA年轻时的初恋。", effect: { spr: -1 } } },
    { label: "在旁边瞎指点", check: { stat: "spr", dc: 4 }, success: { text: "你指点了一步臭棋，大爷居然赢了，硬塞给你一根冰棍当顾问费。", effect: { spr: 1 } }, fail: { text: "你刚开口，两位大爷同时转头瞪你。那一刻你懂了什么叫观棋不语。", effect: { spr: -1 } } },
    { label: "溜了溜了", result: { text: "你转身就跑，大爷在背后长叹：现在的年轻人，没一个敢下的。" } }
  ] },
  { id: "l_kid_choice_dentist", age: [6, 9], weight: 5, mood: "lucky", text: "牙医说你得拔一颗牙，你已经被按在了椅子上。", choices: [
    { label: "勇敢张嘴", check: { stat: "spr", dc: 4 }, success: { text: "你一声没吭，牙医奖励你一颗糖。拔牙送糖，这个商业闭环你记了一辈子。", effect: { spr: 1, int: 1 } }, fail: { text: "你一张嘴就开嚎，嚎得隔壁诊室的大人也跟着哭了起来。", effect: { spr: -1 } } },
    { label: "咬住牙医的手", check: { stat: "str", dc: 5 }, success: { text: "你咬得太狠，牙医手一抖，牙自己掉了，还省了一针麻药。", effect: { str: 1 } }, fail: { text: "牙医面不改色地抽回手，顺便又给你查出了三颗蛀牙。", effect: { mny: -1, spr: -1 } } },
    { label: "趁护士不注意跑", chance: 0.3, success: { text: "你成功逃出诊所。那颗牙一个月后自己掉了，掉进了你的汤里。", effect: { spr: 1 } }, fail: { text: "保安在门口一把抱起你送回椅子，全诊所的病人都在鼓掌。", effect: { spr: -1 } } }
  ] }
];

// ../data/events/life-4.json
var life_4_default = [
  { id: "l_teen_voice_crack", age: [13, 15], weight: 6, mood: "twist", text: "你在全校面前领诵，变声期在第三句准时发作，一句话唱出了三个声部。", effect: { spr: -1 } },
  { id: "l_teen_nose_pimple", age: [13, 16], weight: 6, mood: "crisis", text: "你长了一颗痘，刚好长在鼻尖正中央。整整一个月，全班都叫你「红鼻子驯鹿」。", effect: { chr: -1 } },
  { id: "l_teen_nobody_gets_me", age: [13, 16], weight: 6, mood: "twist", text: "你半夜发动态：「这个世界没人懂我。」第一个评论来自家里大人：「懂了，作业写完没？」", tags: ["中二病"] },
  { id: "l_teen_flashlight_novel", age: [13, 17], weight: 6, mood: "normal", text: "你在被窝里打手电看小说到凌晨，近视涨了两百度，对修仙境界的了解远超数学课本。", effect: { int: -1, spr: 1 }, tags: ["熬夜冠军"] },
  { id: "l_teen_pe_borrowed", age: [13, 17], weight: 7, mood: "crisis", text: "体育课又被数学老师借走了，理由是体育老师病了。窗外，体育老师正在打篮球。", effect: { spr: -1 } },
  { id: "l_teen_notebook_blackmarket", age: [13, 17], weight: 5, mood: "lucky", text: "你的错题本被学弟学妹复印传阅，黑市价格炒到了五十块一本。", effect: { mny: 1, int: 1 }, tags: ["学霸"], when: { min: { int: 7 } } },
  { id: "l_teen_blackboard_dog", age: [13, 17], weight: 5, mood: "normal", text: "数学课你一个字没听懂，但发现黑板角落有块污渍像一只小狗，你盯着它看了一整个学期。", effect: { spr: 1 }, tags: ["学渣"], when: { max: { int: 3 } } },
  { id: "l_teen_id_photo_sign", age: [13, 17], weight: 5, mood: "lucky", text: "照相馆把你的证件照放大挂在门口当招牌。来拍照的人都指着它说：就照这个拍。", effect: { chr: 1 }, when: { min: { chr: 7 } } },
  { id: "l_teen_ear_piercing", age: [13, 17], weight: 5, mood: "twist", text: "你偷偷打了耳洞，全家一周都没发现。等你自己想起来时，耳洞已经长好了。", effect: { spr: -1 }, when: { max: { chr: 3 } } },
  { id: "l_teen_watch_seat", age: [13, 17], weight: 5, mood: "normal", text: "同学认出你的手表值一套房，班主任连夜把你的座位调到了离窗户最远的地方。", when: { min: { mny: 7 } } },
  { id: "l_teen_open_mouth_shoes", age: [13, 17], weight: 5, mood: "normal", text: "你的运动鞋开胶了，粘了五次。体测那天，它张着嘴陪你跑完了一千米。", effect: { str: 1 }, when: { max: { mny: 2 } } },
  { id: "l_teen_pullup_hang", age: [13, 17], weight: 5, mood: "crisis", text: "体测引体向上，你挂在单杠上一动不动坚持了三分钟。成绩记零分，老师记住了你的毅力。", effect: { spr: -1 }, when: { max: { str: 3 } } },
  { id: "l_teen_dunk_hoop", age: [13, 17], weight: 5, mood: "lucky", text: "你一记扣篮把篮筐整个扣了下来。校长说不用赔，但请你别再扣了，学校只剩两个筐。", effect: { str: 1 }, when: { min: { str: 7 } } },
  { id: "l_teen_phone_confiscated", age: [13, 15], weight: 6, mood: "crisis", text: "你上课偷玩手机被抓，班主任没收后锁进了抽屉，说毕业那天还你。", effect: { spr: -1 }, next: { delay: 3, id: "l_q_phone_returned" } },
  { id: "l_q_phone_returned", age: [0, 220], mood: "twist", queued: true, text: "毕业那天班主任真把手机还你了。你开机一看，那个游戏三年前就停服了。", effect: { spr: 1 } },
  { id: "l_teen_choice_class_election", age: [13, 15], weight: 6, mood: "normal", text: "班里要选文艺委员，没人报名，全班齐刷刷地看向你。", choices: [
    { label: "上台竞选演讲", check: { stat: "chr", dc: 6 }, success: { text: "你的演讲让全班起立鼓掌，班主任把你的稿子贴在了墙上当范文。", effect: { chr: 1, spr: 1 }, tags: ["社牛"] }, fail: { text: "你一紧张把竞选稿念成了检讨书。全班沉默，班主任却满意地点了点头。", effect: { spr: -1 } } },
    { label: "装睡躲过去", chance: 0.5, success: { text: "你睡得太逼真，投票时大家都不好意思叫醒你。", effect: { spr: 1 } }, fail: { text: "你装睡时打了个响亮的呼噜，全票当选，理由是「有表演天赋」。", effect: { spr: -1 }, tags: ["显眼包"] } },
    { label: "提名同桌", result: { text: "同桌当选了。TA上任后的第一道命令，是让你去搬音响。", effect: { str: 1 } } }
  ] },
  { id: "l_teen_choice_haunted_toilet", age: [15, 17], weight: 5, mood: "twist", text: "宿舍传说半夜十二点厕所里有哭声。室友赌你不敢去看。", choices: [
    { label: "打着手电去看", check: { stat: "spr", dc: 6 }, success: { text: "你推开门，是宿管阿姨边洗衣服边看苦情剧，哭得比剧里还惨。", effect: { spr: 2 } }, fail: { text: "走到一半手电没电了，你尖叫着跑回宿舍。你的叫声成了新的传说。", effect: { spr: -1 } } },
    { label: "赌注翻倍再去", chance: 0.4, success: { text: "你赢了一个月的早饭。哭声的来源至今成谜，但你吃得很饱。", effect: { mny: 1, spr: 1 } }, fail: { text: "你还没走到厕所就撞上查寝老师，被罚抄宿舍守则二十遍。", effect: { spr: -1 } } },
    { label: "蒙头睡觉", result: { text: "第二天全宿舍都说半夜听见了哭声。你没敢说，那是你在说梦话。" } }
  ] },
  { id: "l_teen_choice_green_hair", age: [15, 17], weight: 5, mood: "twist", text: "你偷偷把头发染成了荧光绿。明天就要上学了。", choices: [
    { label: "顶着绿头上学", check: { stat: "chr", dc: 7 }, success: { text: "全校都在看你，连校长都没说什么。第二周，学生会集体染了同款。", effect: { chr: 2 }, tags: ["显眼包"] }, fail: { text: "教导主任把你拦在校门口，用黑色马克笔给你涂了一上午。", effect: { chr: -1, spr: -1 } } },
    { label: "说是泳池氯水泡的", check: { stat: "int", dc: 6 }, success: { text: "你讲得头头是道，化学老师还把你的头发当成了课堂案例。", effect: { int: 1 } }, fail: { text: "老师只问了一句：我们学校哪来的游泳池？", effect: { spr: -1 } } },
    { label: "连夜染回黑色", result: { text: "你连夜染回黑色，可惜没洗干净。阳光一照，你的头顶泛着幽幽的绿光。" } }
  ] }
];

// ../data/events/life-5.json
var life_5_default = [
  { id: "l_teen_military_faint", age: [15, 16], weight: 6, mood: "normal", text: "军训你站军姿站晕了，醒来发现教官也晕了。你们俩被抬进同一间医务室，互相不敢看对方。" },
  { id: "l_teen_idol_data", age: [13, 17], weight: 6, mood: "normal", text: "你为偶像熬夜打榜，一晚刷了三百条数据。偶像不知道你是谁，但你的打字速度已经全校第一。", effect: { int: 1 }, next: { delay: 15, id: "l_q_idol_pancake" } },
  { id: "l_q_idol_pancake", age: [0, 220], mood: "twist", queued: true, text: "你在街边偶遇当年打榜的偶像，TA在摆摊卖煎饼。你买了三套加两个蛋，TA说你看着有点眼熟。", effect: { spr: 1 } },
  { id: "l_teen_badge_bell", age: [13, 17], weight: 6, mood: "normal", text: "你开始追番，书包上挂满了吧唧。走起路来叮叮当当，像一只移动的风铃。", tags: ["二次元"] },
  { id: "l_teen_forgot_name", age: [13, 17], weight: 6, mood: "crisis", text: "老师点你回答问题，你站起来的瞬间忘了自己叫什么。", effect: { spr: -1 }, tags: ["社恐"] },
  { id: "l_teen_extra_meat", age: [13, 17], weight: 6, mood: "lucky", text: "开学一周你就认识了全年级，连食堂阿姨打菜都不抖勺了，还多给你一块肉。", effect: { spr: 1 }, tags: ["社牛"] },
  { id: "l_teen_exam_same_question", age: [14, 15], weight: 5, mood: "lucky", text: "中考前一晚你随手翻的一道题，第二天原封不动出现在卷子上，连标点都没改。", effect: { int: 1, spr: 1 } },
  { id: "l_teen_dorm_choir", age: [15, 17], weight: 6, mood: "normal", text: "住校第一晚，六个人聊到凌晨四点。第二天早读，全宿舍集体打鼾，还形成了和声。", tags: ["熬夜冠军"] },
  { id: "l_teen_watermelon_mooncake", age: [15, 17], weight: 5, mood: "twist", text: "食堂推出新菜「西瓜炒月饼」，全校只有你吃完了。打饭阿姨看你的眼神充满敬意。", effect: { str: 1 } },
  { id: "l_teen_bangs_ruler", age: [13, 17], weight: 5, mood: "crisis", text: "教导主任拿尺子查刘海，你的超了两毫米，被当场剪成了狗啃的形状。", effect: { chr: -1 } },
  { id: "l_teen_first_glasses", age: [13, 17], weight: 5, mood: "lucky", text: "你第一次戴上眼镜，惊讶地发现树叶原来是一片一片的，不是一团绿色的云。", effect: { int: 1 } },
  { id: "l_teen_formula_legend", age: [13, 17], weight: 1, chance: 0.03, mood: "legend", text: "你在草稿纸上随手写的式子被路过的教授捡走。三年后，期刊上出现了「{me}猜想」。", effect: { int: 4, spr: 2 }, tags: ["有名气"] },
  { id: "l_teen_choice_lost_wallet", age: [13, 17], weight: 5, mood: "lucky", text: "你在路边捡到一个钱包，里面有两千块现金。", choices: [
    { label: "交给警察叔叔", result: { text: "失主送来一面锦旗和一箱苹果。锦旗至今挂在你家客厅最显眼的位置。", effect: { chr: 1, spr: 1 } } },
    { label: "原地等失主", check: { stat: "spr", dc: 5 }, success: { text: "失主回来时你正蹲在路边背单词。TA感动得请你吃了一顿火锅。", effect: { spr: 1 } }, fail: { text: "你等了三个小时，失主没来，城管来了，问你在这里摆什么摊。", effect: { spr: -1 } } },
    { label: "顺着会员卡找人", chance: 0.5, success: { text: "你凭一张会员卡找到了失主，对方是个老板，硬塞给你一个大红包。", effect: { mny: 2 } }, fail: { text: "你照着卡找到一家健身房，被销售缠了一小时，办了张卡才脱身。", effect: { mny: -1 } } }
  ] },
  { id: "l_teen_choice_streetball", age: [14, 17], weight: 5, mood: "normal", text: "隔壁班下战书，要和你们班斗牛，赌注是一个月的值日。", choices: [
    { label: "上场打主力", check: { stat: "str", dc: 7 }, success: { text: "你一个人砍下二十分。接下来一个月，隔壁班负责你们班的拖地。", effect: { str: 1, spr: 1 } }, fail: { text: "你的三分球划出一道完美弧线，精准砸中了自己班的班主任。", effect: { spr: -1 } } },
    { label: "当啦啦队", check: { stat: "chr", dc: 4 }, success: { text: "你的啦啦操让对面看呆了，趁着他们发愣，你们班连进三球。", effect: { chr: 1 } }, fail: { text: "你喊加油喊破了音，对面以为你在给他们加油，士气大振。", effect: { spr: -1 } } },
    { label: "开盘坐庄", chance: 0.5, success: { text: "你押中了，用辣条当筹码，赢走了全年级一周的零食。", effect: { mny: 2 } }, fail: { text: "你押错了，赔光一学期的辣条，成了全年级第一位负翁。", effect: { mny: -1 } } }
  ] },
  { id: "l_teen_choice_family_it", age: [13, 17], weight: 5, mood: "normal", text: "家里电脑蓝屏了。全家人都看着你，因为你是家里唯一「懂电脑」的人。", choices: [
    { label: "重启试试", chance: 0.6, success: { text: "重启后好了。你从此成为家族指定技术顾问，每年过年都要给全家修手机。", effect: { int: 1 } }, fail: { text: "重启后它连机都开不了了。家里人看你的眼神，从崇拜变成了怀疑。", effect: { spr: -1 } } },
    { label: "拆开机箱研究", check: { stat: "int", dc: 8 }, success: { text: "你清出半斤灰，电脑跑得比新买的还快。家里人觉得你会魔法。", effect: { int: 2 } }, fail: { text: "装回去时多出两颗螺丝。那台电脑从此一开机就唱歌。", effect: { mny: -1 } } },
    { label: "宣布它寿终正寝", result: { text: "家里人含泪买了台新电脑，并把开机密码设成了你不知道的。", effect: { spr: -1 } } }
  ] },
  { id: "l_teen_choice_run_away", age: [14, 17], weight: 5, mood: "crisis", text: "跟家里大吵一架后，你收拾好书包，宣布要离家出走。", choices: [
    { label: "说走就走", check: { stat: "mny", dc: 6 }, success: { text: "你住进同学家，TA家的饭太好吃，你乐不思蜀，最后是被TA家长劝回去的。", effect: { spr: 1 } }, fail: { text: "你走到小区门口清点家当：八块五。你买了一根烤肠，回家了。", effect: { spr: -1 } } },
    { label: "在楼下等人来劝", chance: 0.5, success: { text: "家里人追下楼把你哄了回去，还许诺了一部新手机。", effect: { mny: 1, spr: 1 } }, fail: { text: "你在楼下等了两个小时，没人来。上楼一看，全家正在吃火锅。", effect: { spr: -2 } } },
    { label: "写日记骂一顿", result: { text: "你在日记里骂了整整五页。十年后翻出来读，你笑得比当时哭得还响。", effect: { spr: 1 } } }
  ] },
  { id: "l_teen_choice_summer_job", age: [16, 17], weight: 5, mood: "lucky", text: "暑假到了，你想去打一份工。", choices: [
    { label: "去奶茶店摇奶茶", check: { stat: "str", dc: 5 }, success: { text: "你摇得又快又稳，客人说喝出了高级餐厅的味道，店长给你涨了一块钱时薪。", effect: { mny: 1, str: 1 } }, fail: { text: "上班第一天你就摇飞了杯盖，一杯珍珠奶茶精准地扣在了店长头上。", effect: { spr: -1 } } },
    { label: "去街上发传单", check: { stat: "chr", dc: 5 }, success: { text: "你笑得太灿烂，路人以为你在拍广告，接过传单还要跟你合影。", effect: { chr: 1, mny: 1 } }, fail: { text: "一下午没人接你的传单。你把它们折成纸飞机，被保洁阿姨追了两条街。", effect: { mny: -1 } } },
    { label: "在家躺着", result: { text: "你在家躺了一整个暑假，体重涨了五斤，快乐也涨了五斤。", effect: { spr: 1 } } }
  ] }
];

// ../data/events/life-6.json
var life_6_default = [
  { id: "l_adult_first_rent", age: [18, 25], weight: 6, mood: "crisis", text: "你租了人生第一间房，房东说朝南采光好。搬进去才发现，南边是另一栋楼的墙。", effect: { mny: -1, spr: -1 } },
  { id: "l_adult_drain_hair", age: [22, 29], weight: 5, mood: "crisis", text: "洗澡时下水口堵了，你掏出来一大团头发。仔细一看，是你自己。", effect: { chr: -1 }, tags: ["秃头"] },
  { id: "l_adult_takeout_greeting", age: [18, 29], weight: 6, mood: "twist", text: "你一个月点了九十单外卖。过年时，外卖员给你发来短信：「感谢老板一年来的照顾。」", effect: { mny: -1 } },
  { id: "l_adult_special_forces", age: [18, 29], weight: 6, mood: "normal", text: "你特种兵旅游，两天打卡五座城市。回来后，你只记得高铁座椅的颜色。", effect: { str: -1, spr: 1 }, tags: ["特种兵"] },
  { id: "l_adult_panda_eyes", age: [20, 29], weight: 5, mood: "crisis", text: "你连熬了一个月的夜。某天早上照镜子，黑眼圈已经垂到了颧骨，像戴着一副墨镜。", effect: { str: -1, chr: -1 }, when: { tags: ["熬夜冠军"] } },
  { id: "l_adult_gym_card", age: [18, 29], weight: 6, mood: "normal", text: "你办了一张三千块的健身年卡，一共去了两次。第二次是去退卡，没退成。", effect: { mny: -1 }, next: { delay: 4, id: "l_q_gym_runaway" } },
  { id: "l_q_gym_runaway", age: [0, 220], mood: "twist", queued: true, text: "那家健身房终于倒闭了，老板跑路前把器械抵给会员。你分到一只哑铃，这是你离健身最近的一次。", effect: { str: 1 } },
  { id: "l_adult_gym_lecture", age: [20, 29], weight: 5, mood: "lucky", text: "你在健身房一个人霸占深蹲架，教练过来请你给会员上示范课，还免了你的年费。", effect: { str: 1 }, tags: ["健身狂"], when: { min: { str: 7 } } },
  { id: "l_adult_parcel_scam", age: [18, 29], weight: 5, mood: "crisis", text: "有人打电话说你的快递丢了要理赔，热情地教你操作了半小时。最后，你的余额理赔给了对方。", effect: { mny: -2, spr: -1 }, tags: ["被骗过"] },
  { id: "l_adult_lottery", age: [18, 29], weight: 3, chance: 0.05, mood: "lucky", text: "你随手机选了一注彩票，中了二等奖。你把彩票缝进袜子里，坐了三个小时公交去兑奖。", effect: { mny: 4, spr: 2 }, tags: ["彩票中奖"], next: { delay: 1, id: "l_q_lottery_relatives" } },
  { id: "l_q_lottery_relatives", age: [0, 220], mood: "twist", queued: true, text: "中奖的消息传开后，家族群一夜多了四十个亲戚。每一个都说记得你小时候的样子。", effect: { mny: -1 } },
  { id: "l_adult_crazy_review", age: [18, 29], weight: 5, mood: "lucky", text: "外卖晚到半小时，你给店家写了八百字的发疯文学好评。老板截图发到网上，你火了。", effect: { spr: 1 }, tags: ["发疯文学"] },
  { id: "l_adult_slipper_viral", age: [18, 29], weight: 5, mood: "lucky", text: "你随手拍了段走路的视频，第二天十万点赞，评论区全在问你脚上拖鞋的链接。", effect: { chr: 1, spr: 1 }, tags: ["有名气"], when: { min: { chr: 6 } } },
  { id: "l_adult_beauty_cam", age: [18, 29], weight: 5, mood: "twist", text: "你下载了一款美颜相机，镜头弹出提示：「未检测到人脸，请正对屏幕。」", effect: { spr: -1 }, when: { max: { chr: 3 } } },
  { id: "l_adult_choice_marathon", age: [20, 29], weight: 5, mood: "lucky", text: "朋友替你报名了全程马拉松，比赛就在明天早上七点。", choices: [
    { label: "跑完全程", check: { stat: "str", dc: 8 }, success: { text: "你跑完了四十二公里。冲线时，一位早到半小时的八十岁大爷给你递了瓶水。", effect: { str: 2, spr: 1 } }, fail: { text: "你在第五公里被收容车收走。车上的人一起唱起了歌，你觉得这才是马拉松的精髓。", effect: { spr: 1 } } },
    { label: "抄近道", chance: 0.3, success: { text: "你抄的小路迷了路，阴差阳错跑到终点。主办方查了轨迹，你一共跑了五十公里。", effect: { str: 2 } }, fail: { text: "你抄的近道是条死胡同。胡同里已经站着二十个想抄近道的人。", effect: { spr: -1 } } },
    { label: "跑到补给站就停", result: { text: "你在第一个补给站吃了六根香蕉和四块巧克力，然后坐地铁回家了。", effect: { spr: 1 } } }
  ] },
  { id: "l_adult_choice_livestream", age: [18, 29], weight: 5, mood: "lucky", text: "你一时兴起，开了人生第一场直播。", choices: [
    { label: "唱歌", check: { stat: "chr", dc: 7 }, success: { text: "一首歌唱完，直播间涌进五千人，有人刷了个火箭。你决定明天接着唱。", effect: { chr: 1, mny: 1 }, tags: ["网红"] }, fail: { text: "唯一的观众留言：「主播能换首歌吗？或者换个人？」", effect: { spr: -1 } } },
    { label: "吃播", check: { stat: "str", dc: 6 }, success: { text: "你一口气吃了十个汉堡，弹幕刷满「主播的胃是黑洞」，第二天收到了零食代言。", effect: { mny: 1 } }, fail: { text: "吃到第三个你就顶不住了。下播后，你去医院挂了个消化科。", effect: { str: -1 } } },
    { label: "对着镜头发呆", chance: 0.2, success: { text: "你发呆了两小时，被网友封为「赛博冥想大师」，一夜涨粉一万。", effect: { spr: 2 }, tags: ["网红"] }, fail: { text: "你发呆了两小时，唯一的观众是你自己挂着的小号。", effect: { spr: -1 } } }
  ] },
  { id: "l_adult_choice_rent_hike", age: [20, 29], weight: 5, mood: "crisis", text: "房东通知你，下个月房租涨五百。", choices: [
    { label: "跟房东砍价", check: { stat: "chr", dc: 6 }, success: { text: "你跟房东聊起TA年轻时的梦想，TA听得热泪盈眶，涨五百改成了降两百。", effect: { mny: 1 } }, fail: { text: "你砍得太狠，房东决定再涨两百，顺便收回了你的洗衣机。", effect: { mny: -1 } } },
    { label: "连夜搬家", check: { stat: "str", dc: 5 }, success: { text: "你一个人一夜搬完了家。楼下大爷以为你在跑路，还帮你扛了两箱书。", effect: { str: 1 } }, fail: { text: "搬到一半你闪了腰，躺在纸箱堆里。房东带人看房，以为你是配套家具。", effect: { str: -1 } } },
    { label: "认了", result: { text: "你认了。从此你的外卖从两荤一素变成了一荤两素。", effect: { mny: -1 } } }
  ] },
  { id: "l_adult_choice_where_to_live", age: [22, 29], weight: 6, mood: "normal", major: true, scene: "crossroads, train station platform, suitcase, city skyline at dusk, departure board, countryside road, wind, contemplative atmosphere", text: "大城市和老家，你得选一个地方过下半辈子。", choices: [
    { label: "留在大城市拼", check: { stat: "str", dc: 6 }, success: { text: "你扛住了每天三小时通勤，练成在地铁上站着睡觉的绝技，存款终于有了五位数。", effect: { mny: 2, str: -1 } }, fail: { text: "大城市还没赶你走，你的腰先撑不住了。你带着一箱护腰回了老家。", effect: { str: -2, mny: -1 } } },
    { label: "去海边开民宿", chance: 0.4, success: { text: "你的民宿因为老板太佛系上了热搜，订单排到了明年。", effect: { mny: 3, spr: 2 }, tags: ["有名气"] }, fail: { text: "民宿开了半年，唯一的回头客是一只每天来蹭饭的海鸥。", effect: { mny: -3, spr: 1 } } },
    { label: "回老家过日子", result: { text: "你回了老家，每天睡到自然醒，三个月胖了十斤，邻居都夸你气色好。", effect: { spr: 2, mny: -1 } } }
  ] }
];

// ../data/events/life-7.json
var life_7_default = [
  { id: "l_adult_genius_ban", age: [18, 26], weight: 4, mood: "twist", text: "你在答题软件上连对五百题，系统判定你开了外挂，封号七天。申诉时你又答对了验证题，又封了七天。", effect: { spr: -1 }, when: { min: { int: 7 } } },
  { id: "l_adult_iq_niche", age: [18, 29], weight: 4, mood: "twist", text: "你做了个网上的智商测试，结果写着：「您的思维方式较为小众。」你截图发朋友圈，配文：小众但精致。", effect: { spr: 1 }, when: { max: { int: 3 } } },
  { id: "l_adult_instant_noodle", age: [18, 27], weight: 5, mood: "crisis", text: "月底只剩二十块，你一包泡面分三顿吃。第三顿只剩调料包冲开水，你管它叫高汤。", effect: { str: -1 }, when: { max: { mny: 2 } } },
  { id: "l_adult_buy_the_shop", age: [18, 29], weight: 4, mood: "lucky", text: "你嫌楼下奶茶店排队太久，干脆把店买了下来。现在你每天还是排队，只是排在最前面。", effect: { mny: -1, spr: 2 }, when: { min: { mny: 7 } } },
  { id: "l_adult_six_floor", age: [18, 29], weight: 4, mood: "crisis", text: "电梯停运，你爬到四楼就坐在台阶上喘。邻居路过看了你一眼，顺手帮你叫了救护车。", effect: { str: -1 }, when: { max: { str: 3 } } },
  { id: "l_adult_succulent", age: [18, 28], weight: 5, mood: "normal", text: "网上都说多肉怎么养都死不了。你养的三盆全死了，卖家建议你改养塑料花。", effect: { spr: -1 }, next: { delay: 5, id: "l_q_succulent_bloom" } },
  { id: "l_q_succulent_bloom", age: [0, 220], mood: "lucky", queued: true, text: "阳台角落那盆早被你忘了的枯多肉，突然开了一朵小黄花。你盯着它，感觉被一盆植物原谅了。", effect: { spr: 2 } },
  { id: "l_adult_cat_order", age: [18, 29], weight: 5, mood: "normal", text: "你家猫踩过键盘，下单了二十斤猫粮。快递到的那天，它一直坐在箱子上，像在验收。", effect: { mny: -1, spr: 1 }, when: { tags: ["养猫"] } },
  { id: "l_adult_video_call", age: [18, 29], weight: 6, mood: "normal", text: "家里长辈学会了视频通话，每天打三次。每一次，镜头都稳稳地对着天花板。", effect: { spr: 1 } },
  { id: "l_adult_ppt_final", age: [21, 29], weight: 6, mood: "normal", text: "PPT改到第十八版，甲方说还是第一版好。你把第一版改名「终版v19」发过去，对方回：这次对了。", effect: { int: 1, spr: -1 } },
  { id: "l_adult_slack_boss", age: [21, 29], weight: 5, mood: "lucky", text: "你上班摸鱼看直播，领导在你身后站了二十分钟。最后TA小声问：「这主播叫什么？」", effect: { spr: 1 }, tags: ["摸鱼大师"] },
  { id: "l_adult_wedding_invites", age: [23, 29], weight: 5, mood: "normal", text: "一个月收到五张喜帖，份子钱比工资还多。你开始认真考虑，自己办一场回回本。", effect: { mny: -2 } },
  { id: "l_adult_mountain_lost", age: [18, 29], weight: 5, mood: "normal", text: "你爬野山迷了路，走了四个小时，在山顶看见一家小卖部。矿泉水十五一瓶，你买了三瓶。", effect: { str: 1, mny: -1 } },
  { id: "l_adult_ancient_painting", age: [18, 29], weight: 2, chance: 0.03, mood: "legend", text: "你在旧货摊花五块钱买了幅画挡墙皮。鉴定师说是真迹，拍卖的钱够你把整栋楼的墙都刷一遍。", effect: { mny: 6, spr: 2 }, tags: ["有名气"] },
  { id: "l_adult_choice_scam_dm", age: [18, 29], weight: 5, mood: "normal", text: "陌生人私信你：「亲，你的账号涉嫌违规，请点击链接解冻。」", choices: [
    { label: "识破套路", check: { stat: "int", dc: 5 }, success: { text: "你反手举报了对方，平台奖励你一张五元优惠券，满一百可用。", effect: { int: 1 } }, fail: { text: "你点了链接，输了验证码，然后看着余额变成了一串感叹号。", effect: { mny: -2, spr: -1 }, tags: ["被骗过"] } },
    { label: "回复我也是骗子", chance: 0.4, success: { text: "对方沉默了三分钟，回了句「同行别卷」，从此再没来过。", effect: { spr: 1 } }, fail: { text: "对方跟你聊了一下午行业心得，最后收了你九十九块培训费。", effect: { mny: -1 }, tags: ["被骗过"] } },
    { label: "直接拉黑", result: { text: "你拉黑了对方，顺手把手机调成老年模式。字大到骗子的链接都显示不全。", effect: { spr: 1 } } }
  ] },
  { id: "l_adult_choice_karaoke", age: [18, 29], weight: 5, mood: "normal", text: "聚会去唱歌，麦克风传到你手里，包厢突然安静了。", choices: [
    { label: "嗨唱全场", check: { stat: "spr", dc: 5 }, success: { text: "你一首歌把包厢唱成了演唱会，隔壁包厢的人过来敲门要合影。", effect: { spr: 2 }, tags: ["社牛"] }, fail: { text: "你开口第一句就破音，全场默契地低头看起了手机。", effect: { spr: -1 } } },
    { label: "点首冷门歌", chance: 0.35, success: { text: "那首冷门歌正好是老同学的心头好，TA拉着你合唱到凌晨，说终于找到了知音。", effect: { spr: 2 } }, fail: { text: "前奏放了两分钟，全场都在问这是什么歌。你也想问，因为你忘了词。", effect: { spr: -1 } } },
    { label: "把麦递出去", result: { text: "你把麦递给旁边的人，TA又递给了下一个。麦克风转了一圈回到你手里，包厢到时间了。" } }
  ] },
  { id: "l_adult_choice_fund", age: [22, 29], weight: 5, mood: "twist", text: "同事说有支基金今年要起飞，你盯着工资卡犹豫了。", choices: [
    { label: "全部梭哈", chance: 0.3, success: { text: "基金真涨了，你半年赚出一辆电动车。同事买得比你早，赚了一辆自行车。", effect: { mny: 3, spr: 1 } }, fail: { text: "基金跌了一半。你把软件图标藏进了一个文件夹，文件夹名叫「别看」。", effect: { mny: -3, spr: -1 } } },
    { label: "研究一下再买", check: { stat: "int", dc: 7 }, success: { text: "你研究了三天，发现推荐的同事是基金公司的客服。你转头买了指数，稳稳赚了一点。", effect: { mny: 1, int: 1 } }, fail: { text: "你研究到一半，把K线图看成了心电图，觉得它需要急救。", effect: { spr: -1 } } },
    { label: "存定期", result: { text: "你存了定期。利息到账那天，你买了两根冰棍庆祝，花得一分不剩。", effect: { spr: 1 } } }
  ] },
  { id: "l_adult_choice_holiday", age: [22, 29], weight: 5, mood: "normal", text: "年假终于批下来了，整整七天。", choices: [
    { label: "七天打卡七城", check: { stat: "str", dc: 6 }, success: { text: "你七天跑了七座城市，朋友圈九宫格发了六组。回来上班，同事以为你被外派了。", effect: { spr: 2 }, tags: ["特种兵"] }, fail: { text: "第三天你在高铁上睡过了站，醒来发现车又开回了出发的城市。", effect: { str: -1, spr: -1 } } },
    { label: "订豪华海岛游", check: { stat: "mny", dc: 8 }, success: { text: "你在海岛酒店躺了七天，服务员每天把你的拖鞋摆成心形。", effect: { spr: 3, mny: -2 } }, fail: { text: "你订的海景房，海景在走廊尽头的窗户，要踮脚才看得到。", effect: { mny: -2, spr: -1 } } },
    { label: "在家睡七天", result: { text: "你睡了整整七天。回去上班，同事都夸你气色好，问你是不是去了趟海岛。", effect: { str: 1, spr: 1 } } }
  ] }
];

// ../data/events/life-8.json
var life_8_default = [
  { id: "l_mid_hair_loss", age: [30, 40], weight: 6, mood: "crisis", text: "你发现枕头上的头发比头上的还多。从此你每天用前置摄像头检查三次发际线。", effect: { chr: -1 }, tags: ["秃头"], when: { notTags: ["秃头"] }, next: { delay: 3, id: "l_q_bald_wisdom" } },
  { id: "l_q_bald_wisdom", age: [0, 220], mood: "lucky", queued: true, text: "头发掉光以后，你洗头只要十秒。省下的时间加起来，你读完了一整套百科全书。", effect: { int: 2 } },
  { id: "l_mid_tony_free", age: [30, 45], weight: 5, mood: "twist", text: "托尼老师拿着剪刀绕你转了三圈，最后放下剪刀：这单不收钱了，实在找不到下手的地方。", effect: { spr: -1 }, when: { tags: ["秃头"] } },
  { id: "l_mid_wig_wind", age: [30, 45], weight: 4, mood: "twist", text: "你买了顶假发，同事都说你年轻了十岁。一阵大风过后，你追着它跑了两条街，又老了回去。", effect: { spr: -1 }, when: { tags: ["秃头"] } },
  { id: "l_mid_scammed_again", age: [30, 45], weight: 4, mood: "lucky", text: "骗子又打来电话，你熟练地报出了上回那位的工号。对方沉默了一下：原来是老客户，打扰了。", effect: { int: 1, spr: 1 }, when: { tags: ["被骗过"] } },
  { id: "l_mid_lottery_loyal", age: [30, 45], weight: 4, mood: "normal", text: "当年的奖金早就花完了，你每周还买同一组号码。彩票站老板说，你是全店最长情的顾客。", effect: { mny: -1 }, when: { tags: ["彩票中奖"] } },
  { id: "l_mid_health_check", age: [30, 45], weight: 6, mood: "crisis", text: "公司组织体检。你拿到报告，上面的箭头比你上学时成绩单上的红叉还多。", effect: { str: -1 } },
  { id: "l_mid_mortgage", age: [30, 42], weight: 5, mood: "normal", text: "你终于买了房。签完三十年房贷你算了算，还清那天正好退休，安排得严丝合缝。", effect: { mny: -2, spr: 1 }, tags: ["有房"], when: { min: { mny: 3 } } },
  { id: "l_mid_house_toilet", age: [30, 45], weight: 5, mood: "crisis", text: "你看中的小区一平米三万。你算了算，攒了十年的钱，刚好买得起半个厕所。", effect: { spr: -1 }, when: { max: { mny: 3 } } },
  { id: "l_mid_car_traffic", age: [30, 45], weight: 5, mood: "twist", text: "你买了第一辆车，开车上班比坐地铁多堵四十分钟。你在车里吃早饭，觉得这也算私人包厢。", effect: { mny: -1, spr: 1 }, tags: ["有车"], when: { min: { mny: 4 } } },
  { id: "l_mid_owner_group", age: [30, 45], weight: 6, mood: "twist", text: "你被拉进业主群，每天五百条消息。你唯一一次发言是「收到」，第二天被选成了楼长。" },
  { id: "l_mid_midnight_snack", age: [30, 45], weight: 6, mood: "normal", text: "你发誓晚上不再吃东西。十一点整，你打开外卖软件，告诉自己这单算明天的早饭。", effect: { str: -1 } },
  { id: "l_mid_fatal_lightning", age: [30, 60], weight: 1, chance: 0.02, mood: "crisis", fatal: true, text: "雷雨天你举着自拍杆去拍闪电，拍下了这辈子最好的一张照片。后来它拿了摄影大奖，领奖的是你的家人。" },
  { id: "l_mid_choice_hair_transplant", age: [32, 45], weight: 5, mood: "twist", text: "医院搞植发特惠，五千块种一千根，种二送一。", when: { tags: ["秃头"] }, choices: [
    { label: "去种头发", chance: 0.5, success: { text: "头发真长回来了。你每天出门要梳十分钟头，开始怀念秃头时的效率。", effect: { chr: 2 }, untag: ["秃头"] }, fail: { text: "头发是长回来了，但长在了后脑勺最下面一圈，像戴了条毛线围脖。", effect: { chr: -1, mny: -2 } } },
    { label: "坚持生姜擦头", check: { stat: "spr", dc: 6 }, success: { text: "你坚持擦了三个月。头发没长，但你再也没感冒过，浑身一股姜茶味。", effect: { str: 1 } }, fail: { text: "你擦了三天，头皮辣得睡不着觉，家里炒菜也没姜了。", effect: { spr: -1 } } },
    { label: "干脆剃光", result: { text: "你剃了光头，同事说你像武侠片里的扫地僧，从此开会没人敢打断你。", effect: { chr: 1, spr: 1 } } }
  ] },
  { id: "l_mid_choice_class_reunion", age: [33, 45], weight: 5, mood: "normal", text: "毕业二十年同学聚会，大家正在比谁混得好。", choices: [
    { label: "吹个大牛", check: { stat: "chr", dc: 6 }, success: { text: "你说自己在做人工智能，全场肃然起敬。其实你每天在跟家里的智能音箱吵架。", effect: { spr: 1 } }, fail: { text: "你吹到一半，发现对面那位老同学，是你现在公司的大老板。", effect: { spr: -2 } } },
    { label: "抢着买单", check: { stat: "mny", dc: 7 }, success: { text: "你抢先买了单。从此班级群里，每个人都管你叫老板。", effect: { mny: -1, spr: 2 } }, fail: { text: "你掏出手机付款，余额不足。班长默默把卡递给服务员，还拍了拍你的肩。", effect: { spr: -2 } } },
    { label: "埋头吃菜", result: { text: "你埋头吃了一整晚，还打包了三盒菜回家，成了全场唯一真正赚到的人。", effect: { mny: 1 } } }
  ] },
  { id: "l_mid_choice_layoff", age: [33, 45], weight: 5, mood: "crisis", text: "公司宣布「组织优化」，HR约你去喝杯咖啡。", choices: [
    { label: "据理力争", check: { stat: "int", dc: 7 }, success: { text: "你把劳动法背得一字不差，HR当场多算了两个月补偿，还夸你适合去当律师。", effect: { mny: 2 }, tags: ["失业"] }, fail: { text: "你争到一半，HR递来一张纸巾，说咖啡钱公司出了，这是最后的福利。", effect: { mny: -1, spr: -1 }, tags: ["失业"] } },
    { label: "拿钱走人", result: { text: "你拿着补偿走了，第二天睡到中午，觉得自己被优化成了更好的版本。", effect: { mny: 1, spr: 2 }, tags: ["失业"] } },
    { label: "赌公司先变卦", chance: 0.3, success: { text: "你拖着不签字。一个月后公司被收购，新老板第一个提拔了你，因为整层楼只剩你了。", effect: { mny: 2, spr: 1 } }, fail: { text: "你拖着不签字，公司连夜搬走了。你在空荡荡的办公室里，喝完了那杯咖啡。", effect: { spr: -2 }, tags: ["失业"] } }
  ] }
];

// ../data/events/life-9.json
var life_9_default = [
  { id: "l_mid_kid_math", age: [30, 45], weight: 5, mood: "normal", text: "邻居孩子拿来一道小学奥数题，你琢磨到半夜。第二天孩子告诉你，老师说这题印错了。", effect: { int: 1 } },
  { id: "l_mid_tutor_banner", age: [30, 45], weight: 4, mood: "lucky", text: "你给小区孩子补了一个暑假数学。家长们集资送来一面锦旗，上面绣着「妙手回春」。", effect: { spr: 2 }, when: { min: { int: 7 } } },
  { id: "l_mid_ageless_face", age: [33, 45], weight: 4, mood: "lucky", text: "你三十五岁去超市买酒，还被要求出示身份证。收银员看完证件，又抬头看了你三眼。", effect: { chr: 1 }, when: { min: { chr: 7 } } },
  { id: "l_mid_night_walk", age: [30, 45], weight: 4, mood: "twist", text: "你走夜路时，一个黑影从巷子里冲出来，看清你的脸后转身就跑。你决定把这当成一种天赋。", effect: { spr: 1 }, when: { max: { chr: 3 } } },
  { id: "l_mid_yacht", age: [30, 45], weight: 4, mood: "normal", text: "你买了一艘游艇，一年只出海一次。其余时间，它停在码头给海鸥当公寓。", effect: { mny: -1 }, when: { min: { mny: 7 } } },
  { id: "l_mid_coupon_master", age: [30, 45], weight: 4, mood: "lucky", text: "你研究了三个月满减规则，凑出一单原价两百、实付三块的外卖。商家打电话问你是不是同行。", effect: { mny: 1, int: 1 }, when: { max: { mny: 2 } } },
  { id: "l_mid_pharmacy_vip", age: [30, 45], weight: 4, mood: "crisis", text: "换季你又感冒了。药店老板看见你进门，已经把药装好了袋，还顺手给你办了张会员卡。", effect: { str: -1 }, tags: ["病秧子"], when: { max: { str: 3 } } },
  { id: "l_mid_fridge_carry", age: [30, 45], weight: 4, mood: "lucky", text: "朋友搬家，你一个人扛着冰箱上了七楼。第二天，三家搬家公司打电话来挖你。", effect: { str: 1, mny: 1 }, when: { min: { str: 8 } } },
  { id: "l_mid_health_app", age: [30, 45], weight: 6, mood: "normal", text: "你装了个健康软件，它每晚十一点提醒你睡觉。凌晨三点它又弹出来：求你了，我也想睡。", effect: { str: -1 }, tags: ["熬夜冠军"] },
  { id: "l_mid_fishing_start", age: [30, 45], weight: 5, mood: "normal", text: "你第一次去钓鱼，坐了一整天一条没上钩。回家路上你去菜市场买了两条，拍照发了朋友圈。", effect: { spr: 1 }, tags: ["钓鱼佬"], next: { delay: 4, id: "l_q_fishing_gear" } },
  { id: "l_q_fishing_gear", age: [0, 220], mood: "twist", queued: true, text: "你钓了四年鱼，装备从两百块升级到两万块。这些年钓上来的鱼加起来，大概值八十块。", effect: { mny: -2, spr: 2 } },
  { id: "l_mid_turtle_gift", age: [30, 50], weight: 2, chance: 0.03, mood: "legend", text: "你把一只掉进水沟的乌龟送回了河里。当晚梦里，一位白胡子老人说：多给你八年，这是龟的回礼。", effect: { lif: 8, spr: 2 } },
  { id: "l_mid_choice_mlm", age: [30, 45], weight: 5, mood: "twist", text: "多年不联系的老同学约你吃饭，饭桌上掏出一份「改变命运的机会」。", choices: [
    { label: "当场拆穿", check: { stat: "int", dc: 6 }, success: { text: "你算出这套模式要发展到全球人口的三倍才能回本。老同学听完，当场退出了。", effect: { int: 1, spr: 1 } }, fail: { text: "你想拆穿TA，却被TA的课程绕晕了。回过神来，你手里多了一箱净水器。", effect: { mny: -2 }, tags: ["被骗过"] } },
    { label: "假装感兴趣蹭饭", chance: 0.5, success: { text: "你连蹭了三顿大餐，每次都说回去考虑考虑。第四次约饭前，对方把你拉黑了。", effect: { spr: 1 } }, fail: { text: "第二顿菜还没上，你就被拉进了一个五百人的「致富群」，怎么退都退不出去。", effect: { spr: -1 } } },
    { label: "买一盒意思一下", result: { text: "你买了一盒「量子能量鞋垫」意思一下。穿上以后，脚确实更臭了。", effect: { mny: -1 } } }
  ] },
  { id: "l_mid_choice_hobby", age: [30, 45], weight: 5, mood: "normal", text: "你决定给自己培养一个像样的兴趣爱好。", choices: [
    { label: "学吉他", check: { stat: "spr", dc: 6 }, success: { text: "你学会了四个和弦，发现能弹完一半的流行歌，从此逢聚会必献唱。", effect: { spr: 2 } }, fail: { text: "吉他学了一周。现在，它是你家最贵的挂衣架。", effect: { mny: -1 } } },
    { label: "学潜水", check: { stat: "str", dc: 7 }, success: { text: "你考下了潜水证，在海底跟一只章鱼对视了五分钟，觉得它比你的同事友好。", effect: { str: 1, spr: 1 } }, fail: { text: "你下水两米就开始耳鸣。教练说，你是TA见过最适合在岸上看包的学员。", effect: { spr: -1 } } },
    { label: "学书法", result: { text: "你练了半年书法，字没变好看，但签快递单时多了一股宗师气度。", effect: { int: 1 } } }
  ] },
  { id: "l_mid_choice_quit_dream", age: [34, 45], weight: 5, mood: "normal", major: true, scene: "office desk, resignation letter, cardboard box, open window, sunrise, backpack, empty road, hopeful atmosphere", text: "三十五岁这年，你突然很想辞职，去做年轻时一直想做的事。", choices: [
    { label: "辞职环游世界", chance: 0.4, success: { text: "你背着包走了三十个国家，回来写了本游记，版税比你上班十年攒的还多。", effect: { mny: 2, spr: 3 }, tags: ["有名气"] }, fail: { text: "走到第三个国家钱就花光了。你在青旅洗了半年碗，学会了用五国语言说「别催」。", effect: { mny: -3, int: 1, spr: 1 } } },
    { label: "开家小面馆", check: { stat: "mny", dc: 6 }, success: { text: "面馆开起来了，每天只卖一百碗，卖完就关门。排队的人从街头排到了街尾。", effect: { mny: 2, spr: 2 } }, fail: { text: "面馆开了三个月，最忠实的顾客是你自己，一天三顿。", effect: { mny: -3, spr: -1 } } },
    { label: "再忍忍上班", result: { text: "你把辞职信存进草稿箱，每年打开改一次。它已经是你写过最好的一篇文章。", effect: { mny: 1, spr: -1 } } }
  ] },
  { id: "l_mid_choice_noisy_neighbor", age: [30, 45], weight: 5, mood: "crisis", text: "楼上邻居每天半夜十二点准时弹钢琴，还总弹错同一个音。", choices: [
    { label: "上楼沟通", check: { stat: "chr", dc: 6 }, success: { text: "你敲开门，夸TA弹得有灵魂。TA一感动，把练琴改到了下午，还送你两张音乐会门票。", effect: { spr: 2 } }, fail: { text: "你敲开门，TA以为你是慕名来听演奏的，硬拉你坐下听完了一整首。", effect: { spr: -1 } } },
    { label: "低音炮回敬", chance: 0.4, success: { text: "你用低音炮放了一夜广场舞神曲。第二天楼上的琴声没了，门口多了一张道歉卡片。", effect: { spr: 2 } }, fail: { text: "低音炮一响，楼下、隔壁、对门同时来敲门。你成了整栋楼公认的噪音源。", effect: { spr: -2 } } },
    { label: "戴上耳塞", result: { text: "你戴上耳塞睡得特别香。三个月后，你已经能在梦里替TA把那个音弹对了。", effect: { spr: 1 } } }
  ] },
  { id: "l_mid_choice_live_flash", age: [30, 45], weight: 5, mood: "twist", text: "凌晨一点，直播间主播喊着：最后三单，错过再等一年！", choices: [
    { label: "冲了", chance: 0.3, success: { text: "你抢到了最后一单，真便宜了一半。你在朋友圈连着炫耀了三天。", effect: { mny: 1, spr: 1 } }, fail: { text: "你抢到了最后一单。收货那天才发现，你买的是一套三十六件的不锈钢锅铲。", effect: { mny: -2 } } },
    { label: "忍住", check: { stat: "spr", dc: 6 }, success: { text: "你忍住了。第二天你发现，那个主播每天凌晨都在喊最后三单。", effect: { int: 1, spr: 1 } }, fail: { text: "你忍了五分钟，最后在另一个直播间买了同款，还贵了二十块。", effect: { mny: -1, spr: -1 } } },
    { label: "关机睡觉", result: { text: "你关机睡觉，梦里还在抢。醒来一看订单为零，你长出了一口气。", effect: { str: 1 } } }
  ] }
];

// ../data/events/life-10.json
var life_10_default = [
  { id: "l_fifty_phone_far", age: [45, 55], weight: 6, mood: "normal", text: "你看手机越举越远，胳膊已经不够长了。你买了根自拍杆，专门用来看消息。" },
  { id: "l_fifty_thermos", age: [45, 58], weight: 6, mood: "normal", text: "你的保温杯里泡着枸杞、红枣、菊花和人参。每次拧开，同事都以为你在熬中药。", effect: { str: 1 }, tags: ["养生达人"], next: { delay: 5, id: "l_q_wellness_guru" } },
  { id: "l_q_wellness_guru", age: [0, 220], mood: "lucky", queued: true, text: "养生五年，你成了小区公认的养生顾问。邻居问你秘诀，你说：主要是别看养生文章。", effect: { str: 1, spr: 1 } },
  { id: "l_fifty_early_bird", age: [46, 60], weight: 5, mood: "lucky", text: "你突然开始早睡早起，每天五点出门晨跑。小区保安以为你是来接班的，给你递了根警棍。", effect: { str: 1 }, tags: ["早睡早起"], untag: ["熬夜冠军"] },
  { id: "l_fifty_group_rumor", age: [46, 60], weight: 6, mood: "twist", text: "你把「隔夜西瓜会致癌」转进了家族群。三分钟后，上小学的侄子在群里甩出了一篇辟谣文章。", effect: { spr: -1 } },
  { id: "l_fifty_square_dance", age: [48, 60], weight: 6, mood: "normal", text: "楼下广场舞队缺人，你被拉去凑数。第一天你站在最后一排，动作总慢半拍，像个回音。", tags: ["广场舞"], next: { delay: 5, id: "l_q_dance_captain" } },
  { id: "l_q_dance_captain", age: [0, 220], mood: "lucky", queued: true, text: "你从最后一排跳到了第一排，当上了广场舞领队。隔壁两支队伍派人来偷师，被你一眼认了出来。", effect: { chr: 1, spr: 2 } },
  { id: "l_fifty_school_district", age: [46, 60], weight: 4, mood: "lucky", text: "你家老房子被划进了学区，房价翻了三倍。你没卖，只是每天出门的脚步轻快了一点。", effect: { mny: 3 }, tags: ["学区房"], when: { tags: ["有房"] } },
  { id: "l_fifty_bankrupt", age: [46, 60], weight: 3, mood: "crisis", text: "你投资的项目一夜爆雷。你搬出了别墅，搬进了别墅区的保安室，室友是你以前的司机。", effect: { mny: -5, spr: -2 }, tags: ["破产"], when: { min: { mny: 4 } }, next: { delay: 3, id: "l_q_comeback" } },
  { id: "l_q_comeback", age: [0, 220], mood: "lucky", queued: true, text: "破产第三年，你在夜市卖烤冷面，一晚卖出八百份。以前的合伙人来排队，认出你后多买了两份。", effect: { mny: 3, spr: 2 }, tags: ["东山再起"], untag: ["破产"] },
  { id: "l_fifty_mental_math", age: [46, 60], weight: 4, mood: "lucky", text: "你在菜市场用心算帮摊主对完了一整年的账。摊主非要送你一筐鸡蛋，说是咨询费。", effect: { int: 1, mny: 1 }, when: { min: { int: 8 } } },
  { id: "l_fifty_free_eggs", age: [50, 60], weight: 5, mood: "twist", text: "为了免费鸡蛋，你连听了三十场保健品讲座，一样都没买。讲师最后求你：鸡蛋给你，课别来了。", effect: { mny: 1, spr: 1 } }
];

// ../data/events/life-11.json
var life_11_default = [
  { id: "l_fifty_stock_painting", age: [46, 60], weight: 4, mood: "twist", text: "你研究了三年股票，把大盘走势描成了一幅山水画，拿去书画展还得了个优秀奖。", effect: { spr: 1 }, when: { max: { int: 3 } } },
  { id: "l_fifty_magazine", age: [46, 60], weight: 4, mood: "lucky", text: "你在公园散步，被一位摄影师追着拍了一下午。照片后来登上了中老年时尚杂志的封面。", effect: { chr: 1 }, tags: ["有名气"], when: { min: { chr: 8 } } },
  { id: "l_fifty_coin_back", age: [46, 60], weight: 4, mood: "crisis", text: "你弯腰捡一枚硬币，腰闪了，在床上躺了半个月。那枚硬币是一毛钱。", effect: { str: -1 }, when: { max: { str: 3 } } },
  { id: "l_fifty_fatal_scratch", age: [46, 75], weight: 1, chance: 0.02, mood: "crisis", fatal: true, text: "你刮中了一张刮刮乐头奖，笑得太厉害，一口气没缓上来。那张彩票被家人裱好，挂在了客厅正中。" },
  { id: "l_fifty_ufo_quilt", age: [46, 60], weight: 2, chance: 0.03, mood: "legend", text: "你半夜在楼顶收被子，一艘飞碟停下来问路。你给它指了路，它临走前把被子晒得像云一样软，你再也没失眠过。", effect: { str: 2, spr: 2, lif: 5 } },
  { id: "l_fifty_choice_three_highs", age: [46, 60], weight: 5, mood: "crisis", text: "体检报告显示你血压、血脂、血糖全都高了，医生让你管住嘴。", choices: [
    { label: "从此戒口", check: { stat: "spr", dc: 7 }, success: { text: "你戒了烧烤和奶茶，半年后指标全部正常。医生把你的报告贴在诊室，当正面教材。", effect: { str: 2 } }, fail: { text: "你戒了三天，第四天半夜在厨房偷吃红烧肉，被自家的智能摄像头拍了个正着。", effect: { str: -1, spr: -1 } } },
    { label: "偷偷照吃", chance: 0.4, success: { text: "你偷吃了一整年，复查时指标居然降了。医生盯着报告，怀疑是仪器坏了。", effect: { spr: 2 } }, fail: { text: "复查报告当场揭穿了你。医生把「管住嘴」三个字写在了你病历的第一页。", effect: { str: -2 } } },
    { label: "改走养生路线", result: { text: "你买了一整套养生壶，每天煮一锅看不出是什么的汤，喝的时候表情很坚强。", effect: { str: 1 }, tags: ["养生达人"] } }
  ] },
  { id: "l_fifty_choice_farmstay", age: [46, 60], weight: 5, mood: "normal", text: "老朋友拉你合伙开农家乐，说城里人就爱来乡下吃土鸡。", choices: [
    { label: "入股投钱", check: { stat: "mny", dc: 7 }, success: { text: "农家乐火了，周末一位难求。你家的土鸡比你本人在朋友圈还出名。", effect: { mny: 3 } }, fail: { text: "开业半年，来的客人还没养的鸡多。最后鸡分给了股东，你分到十二只。", effect: { mny: -2 } } },
    { label: "亲自下地", check: { stat: "str", dc: 6 }, success: { text: "你种的菜被游客一抢而空，你被评为「最美农家乐老板」，奖品是一把锄头。", effect: { str: 1, spr: 2 } }, fail: { text: "你下地第一天就被一只鹅追了三圈，从此只负责在门口收钱。", effect: { spr: -1 } } },
    { label: "婉拒", result: { text: "你婉拒了。后来你每年去那里吃一次土鸡，老朋友都给你打八折，说是没入股的情分价。", effect: { spr: 1 } } }
  ] },
  { id: "l_fifty_choice_demolition", age: [46, 60], weight: 5, mood: "normal", major: true, scene: "old house, construction site, crane, contract on table, tea cups, negotiation, city skyline, dusk", text: "你家老房子要拆迁了，拆迁办的人上门来谈补偿。", choices: [
    { label: "寸土必争", check: { stat: "int", dc: 8 }, success: { text: "你把每一块瓷砖都算进了补偿。拆迁办主任临走时，跟你要了张名片。", effect: { mny: 5 }, tags: ["有房"] }, fail: { text: "你算了三天三夜，最后把自家面积算少了十平米。拆迁办当场同意了。", effect: { mny: 1, spr: -2 } } },
    { label: "当钉子户", chance: 0.3, success: { text: "你坚持不搬，新修的路只好绕着你家走。你家成了网红打卡点，门票十块。", effect: { mny: 3 }, tags: ["网红"] }, fail: { text: "你坚持不搬，开发商干脆停了工。你家成了荒地中央的孤岛，外卖都送不进来。", effect: { mny: -1, spr: -2 } } },
    { label: "爽快签字", result: { text: "你当场签了字，拿到补偿款和一套新房。搬家那天，你在旧墙上写了一行：到此一游。", effect: { mny: 3 }, tags: ["有房"] } }
  ] },
  { id: "l_fifty_choice_committee", age: [46, 60], weight: 5, mood: "normal", text: "小区要选业委会主任，邻居们推你出来参选。", choices: [
    { label: "上台演讲", check: { stat: "chr", dc: 6 }, success: { text: "你承诺修好电梯、给流浪猫除跳蚤，全票当选。第二天就有八十个人来敲你家的门。", effect: { chr: 1, spr: 1 } }, fail: { text: "你上台一紧张，把「为大家服务」说成了「为大家服毒」，台下一片寂静。", effect: { spr: -2 } } },
    { label: "挨家送鸡蛋", check: { stat: "mny", dc: 5 }, success: { text: "你给每户送了十个鸡蛋，高票当选。第二年鸡蛋涨价，大家开始怀念你。", effect: { mny: -1, spr: 1 } }, fail: { text: "鸡蛋送到一半钱花完了。后半栋楼没收到，你在楼里多了一半的仇人。", effect: { mny: -1, spr: -1 } } },
    { label: "推荐别人", result: { text: "你推荐了楼下天天骂物业的老邻居。TA当选后开始天天挨骂，你乐了好几年。", effect: { spr: 2 } } }
  ] },
  { id: "l_fifty_choice_driving", age: [46, 58], weight: 5, mood: "normal", text: "你五十岁决定考驾照，教练看你的眼神很复杂。", choices: [
    { label: "稳住心态考", check: { stat: "spr", dc: 7 }, success: { text: "你一次过了所有科目。考官说你倒车入库的样子，像在停自家院子里的三轮车。", effect: { spr: 2 } }, fail: { text: "你倒车入库撞倒了三根杆。教练捂着脸说：这三根是昨天刚换的。", effect: { mny: -1, spr: -1 } } },
    { label: "赌考官手软", chance: 0.25, success: { text: "考官看了眼你的出生年份，叹了口气，在合格栏里打了个勾。", effect: { spr: 1 } }, fail: { text: "考官看了眼你的出生年份，语重心长：这把年纪更该好好练。你又练了半年。", effect: { spr: -1 } } },
    { label: "改考电动车", result: { text: "你转头考了电动车驾照，从此每天骑着它去菜市场，速度全小区第一。", effect: { spr: 1 } } }
  ] },
  { id: "l_fifty_choice_viral_video", age: [46, 60], weight: 5, mood: "lucky", text: "你随手拍的跳舞视频上了热门，评论区吵成了一锅粥。", choices: [
    { label: "一条条回怼", check: { stat: "int", dc: 6 }, success: { text: "你回得太有文采，网友开始转发你的回复，你成了平台认证的金句达人。", effect: { spr: 2 }, tags: ["网红"] }, fail: { text: "你回怼到凌晨三点，第二天才发现吵得最凶的那个号，是你外甥的小号。", effect: { spr: -2 } } },
    { label: "开直播回应", chance: 0.3, success: { text: "你直播跳了一整晚，涨粉十万。第二天，有音响厂家打电话来找你代言。", effect: { mny: 2 }, tags: ["网红"] }, fail: { text: "直播一开，进来的全是你家亲戚，每个人都在问你吃饭了没有。", effect: { spr: -1 } } },
    { label: "关掉评论", result: { text: "你关掉评论，继续每天发跳舞视频。世界清静了，点赞稳定在三个，都是你自己的号。", effect: { spr: 1 } } }
  ] },
  { id: "l_fifty_choice_wine", age: [46, 60], weight: 4, mood: "normal", text: "朋友带你去品酒会，侍酒师请你盲品一杯酒。", choices: [
    { label: "装懂点评", check: { stat: "chr", dc: 6 }, success: { text: "你晃着杯子说「有一丝雨后森林的忧伤」，全场鼓掌，侍酒师偷偷记了下来。", effect: { chr: 1, spr: 1 } }, fail: { text: "你闻了半天，自信地说是葡萄汁。侍酒师沉默了：这是本场最贵的一瓶。", effect: { spr: -1 } } },
    { label: "瞎报个年份", chance: 0.4, success: { text: "你随口报了个年份，竟然一字不差。侍酒师当场要拜你为师。", effect: { spr: 2 }, tags: ["有名气"] }, fail: { text: "你报的年份比酒庄成立还早五十年。全场安静，只剩你嚼小饼干的声音。", effect: { spr: -1 } } },
    { label: "只吃小饼干", result: { text: "你一口酒没喝，吃光了三盘小饼干。散场时，服务员特意给你打包了一袋。", effect: { spr: 1 } } }
  ] }
];

// ../data/events/life-12.json
var life_12_default = [
  { id: "l_old_retire", age: [58, 65], weight: 7, mood: "normal", text: "你退休了。第一周你每天七点自然醒，穿戴整齐坐在沙发上，不知道该去哪儿上班。", effect: { spr: 1 }, tags: ["退休"], next: { delay: 2, id: "l_q_retire_busy" } },
  { id: "l_q_retire_busy", age: [0, 220], mood: "lucky", queued: true, text: "退休第二年，你比上班时还忙：早上晨练，中午老年大学，晚上去社区当志愿者，日程排到了下个月。", effect: { spr: 2 } },
  { id: "l_old_dance_battle", age: [61, 80], weight: 5, mood: "lucky", text: "两支广场舞队为了抢场地，决定斗舞定输赢。你们队跳完一曲，对面直接把音响送给了你们。", effect: { spr: 2 }, when: { tags: ["广场舞"] } },
  { id: "l_old_big_fish", age: [61, 80], weight: 5, mood: "lucky", text: "你钓了半辈子鱼，终于钓上一条三十斤的大青鱼。你没舍得吃又放了回去，第二年又把它钓了上来。", effect: { spr: 2 }, when: { tags: ["钓鱼佬"] } },
  { id: "l_old_short_video", age: [61, 80], weight: 6, mood: "twist", text: "你迷上了刷短视频，一刷就到凌晨两点。社区来做防沉迷宣传，请你上台当反面教材。", effect: { spr: 1 }, tags: ["网瘾"] },
  { id: "l_old_senior_college", age: [61, 75], weight: 6, mood: "normal", text: "你报了老年大学，同时选了国画、摄影和葫芦丝。期末作业，你用手机拍了张国画，配乐是葫芦丝。", effect: { int: 1, spr: 1 } },
  { id: "l_old_bald_consultant", age: [61, 80], weight: 4, mood: "lucky", text: "你秃了三十年，同龄人才开始掉头发。大家纷纷来向你取经，你成了小区的形象顾问。", effect: { spr: 2 }, when: { tags: ["秃头"] } },
  { id: "l_old_chatterbox", age: [61, 80], weight: 5, mood: "normal", text: "你在小区门口跟人聊天，从早聊到晚，连路过的快递员都被你留下吃了顿饭。", effect: { spr: 1 }, tags: ["话痨"] },
  { id: "l_old_ad_star", age: [61, 80], weight: 4, mood: "lucky", text: "你七十岁在公园打太极，被星探拉去拍了支养老院广告。广告播出后，那家养老院排号排到了明年。", effect: { chr: 1, mny: 1 }, when: { min: { chr: 8 } } },
  { id: "l_old_discount_bread", age: [61, 80], weight: 4, mood: "normal", text: "你每天傍晚去超市等打折。收银员认得你，提前把临期面包留在柜台底下，还附了张便签：明天见。", effect: { spr: 1 }, when: { max: { mny: 2 } } },
  { id: "l_old_fancy_toilet", age: [61, 80], weight: 4, mood: "twist", text: "你有钱没处花，在小区建了座豪华公厕。剪彩那天全小区的老邻居都来了，比你过生日还热闹。", effect: { mny: -2, spr: 2 }, tags: ["有名气"], when: { min: { mny: 7 } } },
  { id: "l_old_watch_exercise", age: [61, 80], weight: 4, mood: "crisis", text: "你走两步就喘，医生让你多锻炼。你每天去公园坐着看别人锻炼，说是在积累理论知识。", effect: { str: -1 }, when: { max: { str: 3 } } },
  { id: "l_old_sports_champion", age: [61, 80], weight: 4, mood: "lucky", text: "你七十岁参加小区运动会，包揽了跳绳、拔河和踢毽子三项冠军。组委会决定明年给你单独设一个组。", effect: { str: 1, spr: 1 }, when: { min: { str: 8 } } }
];

// ../data/events/life-13.json
var life_13_default = [
  { id: "l_old_fatal_persimmon", age: [61, 85], weight: 1, chance: 0.03, mood: "crisis", fatal: true, text: "你非要去摘全村最高的那颗柿子。你摘到了，下来的路却没找到。听说那颗柿子特别甜。" },
  { id: "l_old_mountain_peach", age: [61, 80], weight: 2, chance: 0.03, mood: "legend", text: "你在山里迷了路，遇见一位下棋的老人。你陪TA下完一盘，TA往你兜里塞了颗桃。吃完你觉得自己年轻了十岁。", effect: { str: 2, lif: 8 } },
  { id: "l_old_clinic_regular", age: [65, 80], weight: 5, mood: "twist", text: "你成了社区医院的常客，护士们给你过了个生日。蛋糕上写着：欢迎下次光临。", effect: { str: -1, spr: 1 } },
  { id: "l_old_parrot", age: [61, 80], weight: 5, mood: "normal", text: "你养的鹦鹉学会了你所有的口头禅。邻居隔着窗户，已经分不清是你在骂人还是它在骂人。", effect: { spr: 1 } },
  { id: "l_old_slang", age: [61, 80], weight: 5, mood: "twist", text: "你在老年大学班群里发了句「绝绝子」。老师沉默了十分钟，私聊问你账号是不是被盗了。", effect: { spr: 1 } },
  { id: "l_old_glasses_hunt", age: [70, 80], weight: 5, mood: "crisis", text: "你开始忘事，戴着老花镜满屋子找老花镜。找了一上午，最后是镜子告诉你的。", effect: { int: -1 } },
  { id: "l_old_choice_dance_contest", age: [61, 80], weight: 5, mood: "normal", text: "社区举办广场舞大赛，你们队还缺一个领舞。", choices: [
    { label: "亲自领舞", check: { stat: "chr", dc: 7 }, success: { text: "你领着全队跳出了千军万马的气势，评委当场起立，还有一位跟着跳了起来。", effect: { spr: 2 }, tags: ["广场舞"] }, fail: { text: "你跳到一半闪了腰，被抬下场时手还在打拍子。全队给你发了个「最敬业奖」。", effect: { str: -1, spr: 1 } } },
    { label: "加一段街舞", chance: 0.35, success: { text: "你在广场舞里加了段地板动作，视频火遍全网，年轻人排着队来你们队拜师。", effect: { spr: 2 }, tags: ["网红"] }, fail: { text: "你的地板动作做到一半起不来了，只好躺在地上跳完了剩下的部分。", effect: { str: -1 } } },
    { label: "负责放音乐", result: { text: "你负责放音乐，挑的歌太好听，隔壁队的人跳着跳着就跳到了你们队里。", effect: { spr: 1 } } }
  ] },
  { id: "l_old_choice_vase", age: [61, 80], weight: 5, mood: "normal", text: "你收拾老屋，翻出一只落满灰的祖传花瓶。", choices: [
    { label: "上鉴宝节目", chance: 0.3, success: { text: "专家看了十分钟，手开始发抖。你家祖传的花瓶，估价够买下整条街。", effect: { mny: 5 }, tags: ["有名气"] }, fail: { text: "专家翻过瓶底念出一行字：某某小商品市场。你想起来了，是你小时候赶集买的。", effect: { spr: -1 } } },
    { label: "自己研究", check: { stat: "int", dc: 8 }, success: { text: "你查了半年资料，确认它是清代民窑精品。你没卖，每天对着它喝茶，觉得茶都贵了。", effect: { int: 1, spr: 2 } }, fail: { text: "你研究了半年，在瓶底发现一张褪色的条形码。", effect: { spr: -1 } } },
    { label: "拿来插花", result: { text: "你在里面插了几枝月季，摆在窗台上。管它值多少钱，反正挺好看。", effect: { spr: 1 } } }
  ] },
  { id: "l_old_choice_mahjong", age: [61, 80], weight: 5, mood: "normal", text: "楼下麻将局三缺一，牌友们齐刷刷看向了你。", choices: [
    { label: "认真算牌", check: { stat: "int", dc: 7 }, success: { text: "你记住了每一张出过的牌，一下午连胡八把。牌友们集体决定，以后打牌不叫你了。", effect: { int: 1, spr: 1 } }, fail: { text: "你算得太投入，把别人打出的牌也算进了自己手里，诈胡了三次。", effect: { spr: -1 } } },
    { label: "凭感觉打", chance: 0.4, success: { text: "你闭着眼摸了张牌，杠上开花，十三幺。整栋楼都听见了你的喊声。", effect: { spr: 3 } }, fail: { text: "你凭感觉打了一下午，输了三包瓜子，还被批评出牌太慢。", effect: { spr: -1 } } },
    { label: "在旁边看", result: { text: "你在旁边看了一下午，给每个人支招。最后四个人联合起来，把你请出了房间。", effect: { spr: 1 } } }
  ] },
  { id: "l_old_choice_tour_group", age: [61, 78], weight: 5, mood: "normal", text: "社区组织老年旅行团，七天八个景点。", choices: [
    { label: "跟团走全程", check: { stat: "str", dc: 7 }, success: { text: "你七天走完了八个景点，比导游还快。导游最后两天，是跟着你的小旗子走的。", effect: { str: 1, spr: 2 }, tags: ["特种兵"] }, fail: { text: "第二天你就在大巴上睡着了，后面五天的照片全是车窗。", effect: { spr: -1 } } },
    { label: "报豪华团", check: { stat: "mny", dc: 7 }, success: { text: "豪华团每天睡到九点，景点只去一个，剩下的时间全在吃。你胖了五斤，觉得很值。", effect: { spr: 3, mny: -2 } }, fail: { text: "你报的豪华团，豪华在大巴座椅能按摩。景点还是那八个，一个没少。", effect: { mny: -2 } } },
    { label: "在家看纪录片", result: { text: "你在家看完了七集风景纪录片，觉得哪儿都去过了，还不用排队上厕所。", effect: { spr: 1 } } }
  ] },
  { id: "l_old_choice_cooking_show", age: [61, 80], weight: 5, mood: "normal", text: "你报名参加了电视台的老年厨艺大赛。", choices: [
    { label: "表演颠勺", check: { stat: "str", dc: 8 }, success: { text: "你一口气颠了一百下，火苗蹿起一米高。评委没尝菜就给了满分。", effect: { spr: 2 }, tags: ["有名气"] }, fail: { text: "你颠到第三下，菜飞到了评委席，正好落进评委的茶杯里。", effect: { spr: -1 } } },
    { label: "做创意料理", chance: 0.3, success: { text: "你做了一道看不出原料的菜。评委尝了一口，说这是分子料理，给了你创新金奖。", effect: { spr: 2 } }, fail: { text: "评委尝完你的创意料理，第二天请了病假。", effect: { spr: -2 } } },
    { label: "做番茄炒蛋", result: { text: "你做了一盘番茄炒蛋，评委吃着吃着哭了，说想起了小时候。你拿了个最佳人气奖。", effect: { spr: 1 } } }
  ] },
  { id: "l_old_choice_face_mask", age: [61, 80], weight: 4, mood: "normal", text: "你刷到一款冻龄面膜的广告，一盒九百九。", choices: [
    { label: "买来试试", chance: 0.3, success: { text: "你敷了一个月，皱纹没少，但脸滑得蚊子都站不住。", effect: { chr: 1, mny: -1 } }, fail: { text: "你敷完过敏，脸肿得像个发面馒头，在家躲了一个星期。", effect: { chr: -1, mny: -1 } } },
    { label: "靠早睡保养", check: { stat: "spr", dc: 6 }, success: { text: "你坚持晚上九点睡觉，邻居都说你越活越年轻，跑来问你用的什么面膜。", effect: { chr: 1, str: 1 }, tags: ["早睡早起"] }, fail: { text: "你九点躺下，一直在想那款面膜到底有没有用，结果失眠到了凌晨。", effect: { spr: -1 } } },
    { label: "接受皱纹", result: { text: "你宣布皱纹是智慧的年轮，从此每多一条，都要发朋友圈庆祝一下。", effect: { spr: 2 } } }
  ] }
];

// ../data/events/life-14.json
var life_14_default = [
  { id: "l_elder_dance_veteran", age: [81, 95], weight: 5, mood: "lucky", text: "你跳了三十多年广场舞，成了全市最年长的领舞。年轻队员跟不上你，偷偷把音乐调慢了。", effect: { str: 1, spr: 2 }, when: { tags: ["广场舞"] } },
  { id: "l_elder_building_elder", age: [81, 100], weight: 6, mood: "normal", text: "你成了整栋楼年纪最大的人。物业每次要停水，都先上门问你一句：您看行不行？", effect: { spr: 1 } },
  { id: "l_elder_skateboard", age: [81, 110], weight: 5, mood: "lucky", text: "你八十多岁学会了滑板，每天在小区溜一圈。社区给你发了张奖状：最不让人省心的老人。", effect: { str: 1, spr: 2 }, tags: ["老顽童"] },
  { id: "l_elder_three_teeth", age: [81, 100], weight: 5, mood: "normal", text: "你的牙只剩三颗，但颗颗坚挺。你用它们嗑完了一整袋瓜子，牙医说这是医学奇迹。", effect: { str: 1 } },
  { id: "l_elder_match_three", age: [81, 110], weight: 5, mood: "normal", text: "你九十岁还在玩手机消消乐，打到了全国排行第三。你坚信第一和第二都开了外挂。", effect: { int: 1, spr: 1 } },
  { id: "l_elder_century", age: [100, 105], weight: 8, mood: "lucky", text: "你过一百岁生日，记者来问长寿秘诀。你说：别问那么多，多吃饭。这句话第二天上了热搜。", effect: { spr: 2 }, tags: ["长寿"], next: { delay: 10, id: "l_q_century_reporter" } },
  { id: "l_q_century_reporter", age: [0, 220], mood: "lucky", queued: true, text: "你一百一十岁了。当年采访你的记者已经退休，TA拄着拐杖又来了一趟，问的还是同一个问题。", effect: { spr: 2 } },
  { id: "l_elder_record_holder", age: [100, 220], weight: 3, chance: 0.05, mood: "legend", text: "你成了世界纪录上最长寿的人。认证官来颁证书，你看了一眼，说上一位纪录保持者是你小学同桌。", effect: { spr: 3, lif: 5 }, tags: ["长寿", "有名气"] },
  { id: "l_elder_fatal_candles", age: [100, 220], weight: 2, chance: 0.05, mood: "twist", fatal: true, text: "一百多岁的生日宴上，你一口气吹灭了所有蜡烛，全场欢呼。你觉得这口气用得差不多了，安心闭上了眼睛。" },
  { id: "l_elder_choice_bungee", age: [88, 100], weight: 6, mood: "normal", major: true, scene: "bungee jumping platform, high bridge, deep canyon, safety harness, elastic rope, clear sky, strong wind, thrilling atmosphere", text: "九十岁这年，你看见一张蹦极广告：年龄不限，勇者优先。", choices: [
    { label: "纵身一跃", check: { stat: "str", dc: 7 }, success: { text: "你从八十米高空一跃而下，弹回来时还在空中比了个耶。工作人员说，你是今年喊声最响的游客。", effect: { str: 1, spr: 4 }, tags: ["老顽童", "有名气"] }, fail: { text: "你跳下去了，弹了几个来回，假牙飞进了峡谷。你回家后坚称那是送给大自然的纪念品。", effect: { str: -1, spr: 2 } } },
    { label: "让人推一把", chance: 0.5, success: { text: "工作人员一推，你尖叫着飞了出去。上来后你吵着要再跳一次，被景区劝回了家。", effect: { spr: 3 } }, fail: { text: "工作人员刚碰到你，你就问了句「门票退不退」，然后被扶下平台，买了件纪念衫回家。", effect: { mny: -1, spr: -1 } } },
    { label: "在下面看", result: { text: "你在桥下看了一整天，给每个跳下来的人打分。最高分只给了七分，你说他们都没你年轻时勇敢。", effect: { spr: 1 } } }
  ] },
  { id: "l_elder_choice_will", age: [85, 110], weight: 5, mood: "normal", text: "你决定立遗嘱，律师问你财产打算怎么分。", choices: [
    { label: "全捐图书馆", result: { text: "你把积蓄捐给了社区图书馆。馆长在阅览室挂了块牌子，写着你的名字和一句：请保持安静。", effect: { spr: 2 }, tags: ["有名气"] } },
    { label: "画成藏宝图", check: { stat: "int", dc: 7 }, success: { text: "你把遗嘱画成了藏宝图，全小区的人找了好几年，比真收到遗产还开心。", effect: { spr: 2 } }, fail: { text: "藏宝图画得太复杂，你自己也找不到当年藏了什么，只好又立了一份。", effect: { spr: -1 } } },
    { label: "赌自己用不上", chance: 0.5, success: { text: "你说活人不需要遗嘱，把律师打发走了。十年后你还硬朗着，律师先退休了。", effect: { spr: 2, lif: 2 } }, fail: { text: "你把律师打发走了。第二天下楼闪了腰，又哆哆嗦嗦把律师叫了回来。", effect: { str: -1 } } }
  ] },
  { id: "l_elder_choice_tv_secret", age: [95, 220], weight: 6, mood: "lucky", text: "电视台请你上节目，主持人问：您长寿的秘诀是什么？", choices: [
    { label: "说真话", check: { stat: "spr", dc: 6 }, success: { text: "你说：心大，啥都不往心里去。主持人追问细节时你已经睡着了，那期收视率破了纪录。", effect: { spr: 2 }, tags: ["有名气"] }, fail: { text: "你讲了半小时，讲着讲着忘了问题是什么。节目组只好把它剪成了一段菜谱。", effect: { spr: -1 } } },
    { label: "胡编一个", chance: 0.4, success: { text: "你说秘诀是每天倒立五分钟。第二天全国公园里倒立的人多了一倍，你成了倒立协会名誉会长。", effect: { spr: 3 }, tags: ["老顽童"] }, fail: { text: "你说秘诀是每天喝一杯醋。第二天醋卖断了货，你自己都买不着了。", effect: { spr: -1 } } },
    { label: "拒绝上节目", result: { text: "你说长寿的秘诀就是别上电视，挂了电话，接着晒太阳。", effect: { lif: 1 } } }
  ] }
];

// ../data/events/crossroads.json
var crossroads_default = [
  {
    id: "x_child_star",
    age: [
      5,
      9
    ],
    mood: "lucky",
    chance: 0.35,
    major: true,
    scene: "film set, clapperboard, spotlight, stage lights, camera, backstage, indoors",
    when: {
      min: {
        chr: 6
      },
      track: "none"
    },
    text: "你在小区门口啃冰棍，一个戴墨镜的星探蹲下来问你：想不想上电视？",
    choices: [
      {
        label: "签约当童星",
        result: {
          text: "你签下人生第一份合同，名字只会写一个字。第二天，你在奶粉广告里打了个嗝，火了。",
          effect: {
            chr: 1,
            mny: 1
          },
          set: {
            track: "showbiz"
          }
        }
      },
      {
        label: "回家问家长",
        result: {
          text: "家长以为是骗子，拉着你连夜换了条上学路线。星探在小区门口蹲了一个星期。",
          effect: {
            int: 1
          }
        }
      },
      {
        label: "先要一根冰棍",
        chance: 0.3,
        success: {
          text: "星探给你买了十根冰棍，你边吃边签了约。公司说你吃冰棍的样子很有镜头感。",
          effect: {
            spr: 1
          },
          set: {
            track: "showbiz"
          }
        },
        fail: {
          text: "星探买完冰棍，转身签了你家的狗。现在狗的粉丝比你全家加起来都多。",
          effect: {
            spr: -1
          }
        }
      }
    ],
    priority: true
  },
  {
    id: "x_sports_school",
    age: [
      10,
      12
    ],
    mood: "normal",
    chance: 0.5,
    when: {
      min: {
        str: 4
      },
      track: "none"
    },
    text: "体校教练在操场边看了你一下午，最后掏出秒表：「孩子，有没有兴趣跑快点？」",
    choices: [
      {
        label: "去读体校",
        result: {
          text: "你进了体校，每天跑二十圈。三个月后，你追公交车再也没输过。",
          effect: {
            str: 1
          },
          tags: [
            "健身狂"
          ],
          set: {
            track: "sport"
          }
        }
      },
      {
        label: "跟教练赛一圈",
        check: {
          stat: "str",
          dc: 7
        },
        success: {
          text: "你跑赢了教练。教练当场给体校打电话要人，顺便把烟戒了。",
          effect: {
            str: 2
          },
          set: {
            track: "sport"
          }
        },
        fail: {
          text: "你跑到一半拐去买了根烤肠。教练说你天赋一般，但心态是世界冠军级的。",
          effect: {
            spr: 1
          }
        }
      },
      {
        label: "继续读书",
        result: {
          text: "你说要好好学习。教练叹了口气，留下一张名片，背面写着「后悔了随时打」。",
          effect: {
            int: 1
          }
        }
      }
    ],
    priority: true
  },
  {
    id: "x_gaokao",
    age: [
      18,
      18
    ],
    mood: "normal",
    priority: true,
    major: true,
    scene: "classroom, school desk, paper, pencil, wall clock, window, sunlight, summer",
    when: {
      track: "none",
      reborn: false
    },
    text: "六月七日，考场外站满了穿旗袍的家长。你攥着准考证，人生第一个大岔路口到了。",
    choices: [
      {
        label: "全力冲刺",
        check: {
          stat: "int",
          dc: 7
        },
        success: {
          text: "你写完最后一题还剩十分钟，用来把名字描粗了三遍。录取通知书来得比快递还快。",
          effect: {
            int: 1
          },
          tags: [
            "大学生"
          ],
          set: {
            track: "academia"
          }
        },
        fail: {
          text: "你在数学卷上画满了辅助线，可惜没有一条能救你。分数出来，全家沉默地吃完了一顿饭。",
          effect: {
            spr: -2
          },
          tags: [
            "落榜生"
          ]
        }
      },
      {
        label: "去参加艺考",
        check: {
          stat: "chr",
          dc: 7
        },
        success: {
          text: "你在考官面前即兴演了一棵被风吹的树，考官当场哭了，说想起了老家门口那棵。",
          effect: {
            chr: 1
          },
          set: {
            track: "showbiz"
          }
        },
        fail: {
          text: "你演一棵树，考官问能不能演一棵会动的树。你没动，你也没考上。",
          effect: {
            spr: -1
          },
          tags: [
            "落榜生"
          ]
        }
      },
      {
        label: "不考了去摆摊",
        result: {
          text: "你在考场外支摊卖矿泉水和文件袋，一上午卖光五箱，家长们当场预订了明年的。",
          effect: {
            mny: 1
          },
          set: {
            track: "startup"
          }
        }
      },
      {
        label: "去学厨颠大勺",
        result: {
          text: "你一头扎进夜市后厨从配菜学起，第一天就把围裙穿出了大侠的气势。",
          effect: {
            str: 1
          },
          set: {
            track: "cuisine"
          }
        }
      },
      {
        label: "闭眼蒙答题卡",
        chance: 0.15,
        success: {
          text: "你闭着眼涂完答题卡，选择题全对。阅卷老师调了三遍监控，最后给你写了封表扬信。",
          effect: {
            spr: 2
          },
          tags: [
            "大学生",
            "学霸"
          ],
          set: {
            track: "academia"
          }
        },
        fail: {
          text: "你蒙出了一张完美的对称图案。阅卷老师说很有艺术感，可惜这是数学卷。",
          effect: {
            spr: -1
          },
          tags: [
            "落榜生"
          ]
        }
      }
    ]
  },
  {
    id: "x_gaokao_reborn",
    age: [
      18,
      18
    ],
    mood: "twist",
    priority: true,
    major: true,
    scene: "classroom, school desk, wall clock, cicada, open window, summer, light rays",
    when: {
      track: "none",
      reborn: true
    },
    text: "你又一次走进高考考场，看着卷子笑出了声：这道题，你上辈子错过。",
    choices: [
      {
        label: "照着记忆答题",
        check: {
          stat: "int",
          dc: 3
        },
        success: {
          text: "你提前四十分钟交卷，监考老师追出来问你是不是外星人。你说不是，是老玩家。",
          effect: {
            int: 2
          },
          tags: [
            "大学生",
            "学霸"
          ],
          set: {
            track: "academia"
          }
        },
        fail: {
          text: "你自信地默写了上辈子的答案，交卷后才想起来，上辈子你也没考好。",
          effect: {
            spr: -2
          },
          tags: [
            "落榜生"
          ]
        }
      },
      {
        label: "凭记忆买彩票",
        chance: 0.5,
        success: {
          text: "你按记忆里的开奖号码买了一注，中了。你第一次觉得重生不是梦，是理财。",
          effect: {
            mny: 5
          },
          tags: [
            "彩票中奖"
          ]
        },
        fail: {
          text: "你记错了一位号码，只中了五块钱。你拿它买了根冰棍，坐在路边想了一下午。",
          effect: {
            spr: -1
          }
        }
      },
      {
        label: "这辈子先躺平",
        result: {
          text: "你在考场里睡了一觉，醒来觉得上辈子实在太累，这辈子先歇会儿。",
          effect: {
            spr: 2
          },
          set: {
            track: "slacker"
          }
        }
      }
    ]
  },
  {
    id: "x_gaokao_again",
    age: [
      19,
      19
    ],
    mood: "crisis",
    priority: true,
    when: {
      tags: [
        "落榜生"
      ],
      track: "none"
    },
    text: "落榜一年，亲戚们见到你的第一句话都变成了「今年还考吗」。",
    choices: [
      {
        label: "复读再战",
        check: {
          stat: "int",
          dc: 6
        },
        success: {
          text: "你在复读班坐了一年第一排，吃了两斤粉笔灰，终于考上了。",
          effect: {
            int: 1
          },
          tags: [
            "复读生",
            "大学生"
          ],
          untag: [
            "落榜生"
          ],
          set: {
            track: "academia"
          }
        },
        fail: {
          text: "你又落榜了，比去年还少三分。班主任说你很稳定，稳定地发挥失常。",
          effect: {
            spr: -2
          }
        }
      },
      {
        label: "报个野鸡大学",
        chance: 0.5,
        success: {
          text: "学校官网是用免费模板做的，但毕业证是真的。你成了全村第一个大学生。",
          effect: {
            mny: -1
          },
          tags: [
            "大学生"
          ],
          untag: [
            "落榜生"
          ],
          set: {
            track: "academia"
          }
        },
        fail: {
          text: "交完学费你才发现，这所学校只有一个公众号和一个收款码。",
          effect: {
            mny: -2
          },
          tags: [
            "被骗过"
          ]
        }
      },
      {
        label: "直接进入社会",
        result: {
          text: "你把复习资料卖给收废品的，换了五十块钱，大步走进了社会。",
          effect: {
            spr: 1
          }
        }
      }
    ]
  },
  {
    id: "x_graduate",
    age: [
      22,
      23
    ],
    mood: "normal",
    priority: true,
    major: true,
    scene: "graduation, mortarboard, diploma, campus, cherry blossoms, signpost, blue sky",
    when: {
      track: "academia",
      rank: [
        1,
        1
      ]
    },
    text: "毕业典礼上你把学士帽扔得最高，落地时被人踩扁了。一起扁掉的，还有你的方向感。",
    choices: [
      {
        label: "考研",
        check: {
          stat: "int",
          dc: 8
        },
        success: {
          text: "你在图书馆占座占到管理员给你发了员工卡，研究生录取通知终于来了。",
          effect: {
            int: 1
          },
          set: {
            rankUp: 1
          }
        },
        fail: {
          text: "你决定在家二战。二战变成了三战，三战变成了专业躺平。",
          effect: {
            spr: -1
          },
          set: {
            track: "slacker"
          }
        }
      },
      {
        label: "考公",
        check: {
          stat: "int",
          dc: 7
        },
        success: {
          text: "你上岸了。家族群刷了一百个红包，三姨连夜开始给你物色对象。",
          effect: {
            spr: 2
          },
          set: {
            track: "civil"
          }
        },
        fail: {
          text: "考公差零点五分没上，你顺手投的一份简历倒是中了。",
          set: {
            track: "office"
          }
        }
      },
      {
        label: "进大厂",
        check: {
          stat: "int",
          dc: 5
        },
        success: {
          text: "你过五关斩六将进了大厂，工牌比你的脸还好看，你每天戴着它睡觉。",
          effect: {
            mny: 2
          },
          set: {
            track: "office",
            rank: 2
          }
        },
        fail: {
          text: "大厂没要你，一家小公司要了。老板说你的简历是今年最像人写的一份。",
          set: {
            track: "office"
          }
        }
      },
      {
        label: "毕业就创业",
        chance: 0.35,
        success: {
          text: "你用毕业设计拉到一笔投资。公司开业那天，导师来剪彩，顺便要走了一点期权。",
          effect: {
            mny: 2
          },
          set: {
            track: "startup",
            rank: 2
          }
        },
        fail: {
          text: "项目烧完了钱，只剩一屋子印着公司名字的文化衫，够你穿到退休。",
          effect: {
            mny: -3
          },
          set: {
            track: "startup"
          }
        }
      },
      {
        label: "回家躺平",
        result: {
          text: "你拖着行李回了老家，躺在小时候的床上，觉得这四年像做了一场梦。",
          effect: {
            spr: 2
          },
          set: {
            track: "slacker"
          }
        }
      }
    ]
  },
  {
    id: "x_drifting",
    age: [
      19,
      24
    ],
    weight: 8,
    mood: "normal",
    when: {
      track: "none"
    },
    text: "同龄人都有了去处，你还在家研究天花板的花纹。家长把你的充电器藏了起来。",
    choices: [
      {
        label: "进厂打工",
        result: {
          text: "你进了电子厂，第一天就学会了一边拧螺丝一边背单词，虽然单词一个没记住。",
          effect: {
            mny: 1
          },
          set: {
            track: "office"
          }
        }
      },
      {
        label: "去横店当群演",
        check: {
          stat: "chr",
          dc: 5
        },
        success: {
          text: "你演一个被主角撞翻的路人，导演夸你摔得有层次，给你加了一句台词：「哎哟」。",
          effect: {
            chr: 1
          },
          set: {
            track: "showbiz"
          }
        },
        fail: {
          text: "你在横店蹲了一个月，唯一的镜头是个背影，后期还给剪了。",
          effect: {
            spr: -1,
            mny: -1
          }
        }
      },
      {
        label: "去夜市摆摊",
        chance: 0.6,
        success: {
          text: "你的烤冷面摊排起长队，隔壁摊主跑来拜师，你收了三根烤肠当学费。",
          effect: {
            mny: 1
          },
          set: {
            track: "startup"
          }
        },
        fail: {
          text: "出摊第一天就下暴雨，你在雨棚下吃光了自己的全部库存。",
          effect: {
            mny: -2
          }
        }
      },
      {
        label: "闭关考公",
        check: {
          stat: "int",
          dc: 8
        },
        success: {
          text: "你关在屋里刷了一整年题，出关时上了岸。家长哭着把充电器还给了你。",
          effect: {
            spr: 1
          },
          set: {
            track: "civil"
          }
        },
        fail: {
          text: "你离分数线只差一点点。这一点点，大概有四十分。",
          effect: {
            spr: -1
          }
        }
      },
      {
        label: "回家躺平",
        result: {
          text: "你把家里的沙发躺出了自己的形状，家长默默在沙发上贴了你的名字。",
          effect: {
            spr: 1
          },
          set: {
            track: "slacker"
          }
        }
      }
    ]
  },
  {
    id: "x_drifting_late",
    age: [
      25,
      34
    ],
    weight: 8,
    mood: "crisis",
    when: {
      track: "none"
    },
    text: "快三十了，你简历上最长的经历是「待业」。HR 问待了几年，你掰着手指算了三分钟。",
    choices: [
      {
        label: "去跑外卖",
        result: {
          text: "你骑着电动车跑遍全城，路比导航还熟，第一个月就收到了顾客送的锦旗。",
          effect: {
            str: 1,
            mny: 1
          },
          set: {
            track: "office",
            rank: 1
          }
        }
      },
      {
        label: "开直播",
        check: {
          stat: "chr",
          dc: 6
        },
        success: {
          text: "你对着镜头讲自己待业三年的心路历程，讲到第三句，直播间涌进十万人认亲。",
          effect: {
            spr: 2
          },
          set: {
            track: "showbiz",
            rank: 2
          }
        },
        fail: {
          text: "你直播了一百天，粉丝从零涨到了三，其中两个是你的小号。",
          effect: {
            spr: -1
          }
        }
      },
      {
        label: "回老家考编",
        check: {
          stat: "int",
          dc: 9
        },
        success: {
          text: "你在老家图书馆坐了一年，考上了镇里的编制。七大姑八大姨终于安静了一个星期。",
          effect: {
            spr: 1
          },
          set: {
            track: "civil"
          }
        },
        fail: {
          text: "编制没考上，你倒把图书馆的书全看完了。管理员想把你招进去当吉祥物。",
          effect: {
            int: 1,
            spr: -1
          }
        }
      },
      {
        label: "彻底躺平",
        result: {
          text: "你想通了：三十而立，你选择立在床上。从此你再也没设过闹钟。",
          effect: {
            spr: 2
          },
          set: {
            track: "slacker"
          }
        }
      }
    ]
  },
  {
    id: "x_midlife",
    age: [
      35,
      45
    ],
    weight: 6,
    mood: "crisis",
    chance: 0.5,
    major: true,
    scene: "office, night, desk, computer, office chair, window, city lights, cityscape, mug",
    when: {
      track: [
        "office",
        "academia",
        "civil",
        "startup"
      ]
    },
    text: "三十五岁生日，你对着蛋糕许愿，蜡烛没吹灭，发际线先灭了一截。要不要换个活法？",
    choices: [
      {
        label: "裸辞创业",
        when: {
          track: [
            "office",
            "academia",
            "civil"
          ]
        },
        chance: 0.4,
        success: {
          text: "你把辞职信拍在桌上，转身开了家公司。半年后前老板来应聘，你给了 TA 一个工位。",
          effect: {
            mny: 2,
            spr: 1
          },
          set: {
            track: "startup",
            rank: 2
          },
          next: {
            delay: 1,
            id: "x_q_midlife_misfit"
          }
        },
        fail: {
          text: "公司开了三个月就倒闭，你在仓库里数出两千个印着公司名的马克杯。",
          effect: {
            mny: -4
          },
          set: {
            track: "startup"
          },
          next: {
            delay: 1,
            id: "x_q_midlife_misfit"
          }
        }
      },
      {
        label: "苟住",
        result: {
          text: "你决定苟住。保温杯里的枸杞续了一杯又一杯，同事都说你的心态比工资还稳定。",
          effect: {
            spr: -1
          }
        }
      },
      {
        label: "回家躺平",
        result: {
          text: "你回家睡了十四个小时，醒来觉得自己年轻了十岁，钱包也年轻了，空空的。",
          effect: {
            spr: 2
          },
          set: {
            track: "slacker",
            rank: 2
          }
        }
      },
      {
        label: "去考公",
        when: {
          track: [
            "office",
            "academia",
            "startup"
          ]
        },
        check: {
          stat: "int",
          dc: 10
        },
        success: {
          text: "你和一群应届生同场考试，凭着十年熬出来的定力上了岸，成了考场传说。",
          effect: {
            spr: 1
          },
          set: {
            track: "civil"
          }
        },
        fail: {
          text: "你刷了一年题，报名时系统弹窗：年龄超过三十五周岁。你连考场门都没摸到。",
          effect: {
            spr: -2
          }
        }
      },
      {
        label: "辞职开家深夜小馆",
        when: {
          track: [
            "office",
            "academia",
            "civil",
            "startup"
          ]
        },
        check: {
          stat: "str",
          dc: 7
        },
        success: {
          text: "你把方案全扔进碎纸机，盘下街角铺面支起大锅，凌晨两点给还没睡的打工人炒饭，居然一炮而红。",
          effect: {
            spr: 2
          },
          set: {
            track: "cuisine",
            rank: 2
          }
        },
        fail: {
          text: "小馆开了三个月，你的腰先抗议了，每天打烊都要靠朋友扶出门。",
          effect: {
            str: -1,
            mny: -2
          }
        }
      },
      {
        label: "租间车库当硬核手搓博主",
        when: {
          track: [
            "office",
            "academia",
            "civil",
            "startup"
          ]
        },
        check: {
          stat: "int",
          dc: 8
        },
        success: {
          text: "你买齐电烙铁和车床，第一期视频「手搓自动叠被机」播放破千万，彻底摆脱工位。",
          effect: {
            int: 1,
            spr: 2
          },
          set: {
            track: "maker",
            rank: 2
          }
        },
        fail: {
          text: "电焊刚打着火就把车库跳闸了，房东拎着灭火器连夜退了你的押金。",
          effect: {
            mny: -2
          }
        }
      }
    ]
  },
  {
    id: "x_retire",
    age: [
      60,
      63
    ],
    mood: "normal",
    priority: true,
    when: {
      track: [
        "office",
        "academia",
        "civil",
        "startup",
        "showbiz",
        "cuisine",
        "mystic",
        "maker"
      ]
    },
    text: "退休通知来了，你收拾东西时翻出二十年前的工牌。照片上的人，头发比你多一倍。",
    choices: [
      {
        label: "去跳广场舞",
        check: {
          stat: "chr",
          dc: 5
        },
        success: {
          text: "你第一天就站上了广场舞 C 位，两支舞队为了抢你差点闹到社区调解。",
          effect: {
            spr: 2
          },
          tags: [
            "退休",
            "广场舞"
          ],
          set: {
            track: null
          }
        },
        fail: {
          text: "你跳错了所有的拍子，被安排在最后一排。但你笑得最开心，前排都偷偷学你。",
          effect: {
            spr: 1
          },
          tags: [
            "退休",
            "广场舞"
          ],
          set: {
            track: null
          }
        }
      },
      {
        label: "去河边钓鱼",
        result: {
          text: "你买齐了全套渔具，在河边坐了一整年，空军了一整年，脸晒得比鱼还黑。",
          effect: {
            spr: 1
          },
          tags: [
            "退休",
            "钓鱼佬"
          ],
          set: {
            track: null
          }
        }
      },
      {
        label: "返聘再干几年",
        result: {
          text: "你被返聘了，工资打对折，活儿一点没少。年轻同事管你叫「活字典」，也管你叫「救火队」。",
          effect: {
            spr: -1,
            mny: 2
          },
          next: {
            delay: 3,
            id: "x_q_rehire_end"
          }
        }
      },
      {
        label: "回家带孙辈",
        when: {
          kids: [
            1,
            9
          ]
        },
        result: {
          text: "你回家带孙辈，一周被问了三百个为什么。比上班累多了，可你每天都是笑着睡着的。",
          effect: {
            spr: 1,
            str: -1
          },
          tags: [
            "退休"
          ],
          set: {
            track: null
          }
        }
      }
    ]
  },
  {
    id: "x_sport_retire",
    age: [
      30,
      34
    ],
    mood: "normal",
    priority: true,
    when: {
      track: "sport"
    },
    text: "你的膝盖先你一步申请了退役。队医拿着片子说：再跑下去，它要单独领一块奖牌了。",
    choices: [
      {
        label: "留队当教练",
        result: {
          text: "你当了教练，第一天就对小队员喊出了当年最讨厌的那句：「再来十圈！」",
          effect: {
            spr: 1
          }
        }
      },
      {
        label: "去直播带货",
        check: {
          stat: "chr",
          dc: 6
        },
        success: {
          text: "你喊「三二一上链接」的气势像起跑口令，观众吓得全下了单。",
          effect: {
            mny: 2
          },
          set: {
            track: "showbiz",
            rank: 2
          }
        },
        fail: {
          text: "你在直播间做了两小时俯卧撑，观众看得很爽，但一单都没卖出去。",
          effect: {
            spr: -1
          }
        }
      },
      {
        label: "开家健身房",
        chance: 0.5,
        success: {
          text: "健身房开业就爆满。会员说是冲着你这块招牌来的，其实是冲着门口的免费鸡蛋。",
          effect: {
            mny: 2
          },
          set: {
            track: "startup",
            rank: 2
          }
        },
        fail: {
          text: "你卖出三百张年卡，开业第二个月，馆里只剩你一个人在练。",
          effect: {
            mny: -2
          },
          set: {
            track: "startup"
          }
        }
      },
      {
        label: "回家躺平",
        result: {
          text: "你回了老家，把奖牌挂在鸡窝门口，母鸡下蛋都比以前积极了。",
          effect: {
            spr: 2
          },
          set: {
            track: "slacker"
          }
        }
      }
    ]
  },
  {
    id: "x_slacker_awaken",
    age: [
      26,
      50
    ],
    mood: "crisis",
    chance: 0.3,
    when: {
      track: [
        "office",
        "startup"
      ],
      max: {
        spr: 3
      }
    },
    text: "凌晨两点，你改完第十八版方案，黑掉的屏幕里映出一张脸，它说：要不，算了吧？",
    choices: [
      {
        label: "辞职躺平",
        result: {
          text: "你把工牌放在桌上，回家睡了三天三夜。醒来窗外阳光正好，你第一次听清了鸟叫。",
          effect: {
            spr: 3
          },
          set: {
            track: "slacker"
          }
        }
      },
      {
        label: "继续卷",
        result: {
          text: "你灌下第三杯咖啡接着改，第十九版终于通过。甲方说：还是用第一版吧。",
          effect: {
            spr: -1
          }
        }
      },
      {
        label: "带薪摸鱼",
        check: {
          stat: "int",
          dc: 6
        },
        success: {
          text: "你练成了睁着眼开会打盹的绝技，摸到年终考评，拿了个「最佳稳定奖」。",
          effect: {
            spr: 2
          },
          tags: [
            "摸鱼大师"
          ]
        },
        fail: {
          text: "你摸鱼时忘了关屏幕共享，全公司看着你玩了十分钟扫雷。",
          effect: {
            spr: -1,
            chr: -1
          }
        }
      }
    ]
  },
  {
    id: "x_admission_letter",
    age: [
      18,
      20
    ],
    weight: 7,
    mood: "twist",
    when: {
      track: "academia",
      rank: [
        1,
        1
      ]
    },
    text: "你把录取通知书裱起来挂在客厅，亲戚来了先鞠一躬。三年后你才发现，挂的是快递单。",
    effect: {
      spr: 1
    }
  },
  {
    id: "x_failed_summer",
    age: [
      19,
      26
    ],
    weight: 6,
    mood: "normal",
    when: {
      tags: [
        "落榜生"
      ],
      track: "none"
    },
    text: "落榜后你在奶茶店打工，常有高三学生来请教经验。你说：「经验就是，别像我。」",
    effect: {
      mny: 1
    }
  },
  {
    id: "x_first_day_office",
    age: [
      18,
      45
    ],
    weight: 7,
    mood: "twist",
    when: {
      track: "office",
      rank: [
        1,
        2
      ]
    },
    text: "入职第一天，HR 带你参观工位，指着一盆绿萝说：「它是公司唯一准点下班的。」",
    effect: {
      spr: -1
    }
  },
  {
    id: "x_first_day_civil",
    age: [
      18,
      50
    ],
    weight: 7,
    mood: "lucky",
    when: {
      track: "civil",
      rank: [
        1,
        1
      ]
    },
    text: "上岸第一天，老同事递给你一个保温杯：「拿着，从今天起，这就是你的形状。」",
    effect: {
      spr: 1
    }
  },
  {
    id: "x_showbiz_first_role",
    age: [
      5,
      40
    ],
    weight: 6,
    mood: "twist",
    when: {
      track: "showbiz",
      rank: [
        1,
        1
      ]
    },
    text: "你演的第一个角色叫「背影」。导演说你的后脑勺很有故事感，特意多给了五秒镜头。",
    effect: {
      chr: 1
    }
  },
  {
    id: "x_slacker_first_monday",
    age: [
      18,
      60
    ],
    weight: 6,
    mood: "lucky",
    when: {
      track: "slacker",
      rank: [
        1,
        2
      ]
    },
    text: "躺平后的第一个周一，楼下的闹钟此起彼伏。你翻了个身，睡得比这辈子任何时候都香。",
    effect: {
      spr: 1
    }
  },
  {
    id: "x_retired_monday",
    age: [
      60,
      75
    ],
    weight: 7,
    mood: "twist",
    when: {
      tags: [
        "退休"
      ],
      track: "none"
    },
    text: "退休后的第一个周一，你七点准时惊醒，打开电脑想打卡，才想起工号已经注销了。"
  },
  {
    id: "x_athlete_streamer",
    age: [
      31,
      45
    ],
    weight: 6,
    mood: "twist",
    when: {
      events: [
        "x_sport_retire"
      ],
      track: "showbiz"
    },
    text: "转行当主播后，你每次开播前都要做一套赛前热身。弹幕问：主播今天是卖货还是破纪录？"
  },
  {
    id: "x_q_midlife_misfit",
    age: [
      0,
      220
    ],
    mood: "twist",
    queued: true,
    when: {
      track: "startup"
    },
    text: "创业第一个月，你习惯性地在周报里@老板，写完才发现，老板就是你自己。",
    effect: {
      spr: -1
    }
  },
  {
    id: "x_q_rehire_end",
    age: [
      0,
      220
    ],
    mood: "normal",
    queued: true,
    when: {
      track: "any"
    },
    text: "返聘期满，单位给你办了第二次欢送会。这次蛋糕上写着：「真的可以走了。」",
    effect: {
      spr: 1
    },
    tags: [
      "退休"
    ],
    set: {
      track: null
    }
  },
  {
    id: "x_cuisine_talent",
    age: [17, 25],
    mood: "lucky",
    priority: true,
    major: true,
    scene: "night market stall, sizzling wok, steam, red lantern, chef apron, evening street",
    when: {
      track: "none",
      anyTags: ["摇锅学徒", "铁胃"]
    },
    text: "夜市老字号大排档的老师傅看你啃完三根变态辣鸡爪面不改色，拿铁勺敲了敲锅沿：「少走十年弯路，来掌勺吗？」",
    choices: [
      {
        label: "接过铁勺进后厨",
        result: {
          text: "你套上围裙站到灶台前，火苗呼地蹿起半米高，属于你的厨房炼金时代开始了。",
          effect: { str: 1, spr: 1 },
          set: { track: "cuisine" }
        }
      },
      {
        label: "先留着当业余爱好",
        result: {
          text: "你说等念完书再来蹭宵夜，老师傅笑着给你多装了两串烤面筋。",
          effect: { spr: 1 }
        }
      }
    ]
  },
  {
    id: "x_cuisine_stall",
    age: [19, 36],
    weight: 8,
    chance: 0.45,
    mood: "normal",
    when: {
      track: "none"
    },
    text: "夜宵街那家排队排到马路对面的炒粉摊贴出招徒启事，条件只有一条：能拿得动三十斤大铁锅。",
    choices: [
      {
        label: "去学颠勺",
        check: { stat: "str", dc: 5 },
        success: {
          text: "你稳稳单手颠起铁锅，连飞出去的葱花都原路落回锅心，老板当场收你入门。",
          effect: { str: 1 },
          set: { track: "cuisine" }
        },
        fail: {
          text: "第一锅菜全飞进了老板的衣领里，你赔笑擦了半天地板。",
          effect: { spr: -1 }
        }
      },
      {
        label: "自荐当试菜研发员",
        check: { stat: "int", dc: 5 },
        success: {
          text: "你现场用可乐和十三香调出一种奇香无比的卤汁，老板当即让你负责新品研发。",
          effect: { int: 1 },
          set: { track: "cuisine" }
        },
        fail: {
          text: "你配的冰镇螺蛳粉汁差点送走老板，老板委婉请你去隔壁看看。",
          effect: { spr: -1 }
        }
      },
      {
        label: "点一份炒粉就走",
        result: {
          text: "你觉得站在锅边太热，还是坐着吃粉更舒坦。",
          effect: { spr: 1 }
        }
      }
    ]
  },
  {
    id: "x_maker_talent",
    age: [16, 25],
    mood: "lucky",
    priority: true,
    major: true,
    scene: "small repair shop, soldering iron, disassembled radio, spare screws in tin box, warm desk lamp",
    when: {
      track: "none",
      anyTags: ["修理能手", "手痒拆家"]
    },
    text: "小区门口修家电的老师傅退休前看中你那股「看见遥控器就想拆」的劲头，推过来一箱老工具：「铺子归你，手艺自己瞎琢磨。」",
    choices: [
      {
        label: "盘下铺子手搓万物",
        result: {
          text: "你摆好自己的小铁盒和电烙铁，下定决心把这辈子的脑洞都焊成实物。",
          effect: { int: 1, spr: 1 },
          set: { track: "maker" }
        }
      },
      {
        label: "先继续把书念完",
        result: {
          text: "你谢过老师傅，只挑了两颗顺手的铜螺丝放进口袋。",
          effect: { int: 1 }
        }
      }
    ]
  },
  {
    id: "x_maker_garage",
    age: [18, 36],
    weight: 8,
    chance: 0.45,
    mood: "twist",
    when: {
      track: "none"
    },
    text: "你在楼下捡回一台报废的滚筒洗衣机和半卷铜线，突然灵光一闪：要不自己动手造点什么？",
    choices: [
      {
        label: "动手拆了改一台机器",
        check: { stat: "int", dc: 5 },
        success: {
          text: "你把洗衣机改成了全自动洗鞋兼甩干小推车，邻居纷纷拎着鞋排到你门口。",
          effect: { int: 1, mny: 1 },
          set: { track: "maker" }
        },
        fail: {
          text: "通电瞬间一声脆响，整条走廊的黑灯又多灭了两盏。",
          effect: { spr: -1 }
        }
      },
      {
        label: "拿去废品站卖掉",
        result: {
          text: "你推去废品站换了三十块钱，买了两斤排骨炖汤。",
          effect: { mny: 1, spr: 1 }
        }
      }
    ]
  },
  {
    id: "x_mystic_talent",
    age: [17, 25],
    mood: "twist",
    priority: true,
    major: true,
    scene: "pedestrian overpass at dusk, neon city lights, cloth banner, tarot cards, folding stool",
    when: {
      track: "none",
      talents: ["bridge-oracle"]
    },
    text: "天桥下收摊的老先生一眼相中了你那双「光看鞋尖就能看穿别人刚发没发工资」的眼睛，递来半本心理笔记：「来江湖听听人间故事？」",
    choices: [
      {
        label: "支起小马扎出摊",
        result: {
          text: "你在天桥边铺开帆布，只写四个大字「看鞋聊心」，第一天就排了五个失恋的年轻人。",
          effect: { chr: 1, spr: 1 },
          set: { track: "mystic" }
        }
      },
      {
        label: "谢过老先生继续赶路",
        result: {
          text: "你礼貌收下那半本笔记，觉得人间热闹归热闹，还是先去考场试一试。",
          effect: { int: 1 }
        }
      }
    ]
  },
  {
    id: "x_mystic_bridge",
    age: [19, 45],
    weight: 7,
    chance: 0.45,
    mood: "twist",
    when: {
      track: ["none", "slacker", "office"]
    },
    text: "暴雨夜的天桥底下，一个戴墨镜的老江湖正收拾那块「铁口直断」帆布，临走前拍了拍你：「这行不靠鬼神全靠察言观色，要不要接手？」",
    choices: [
      {
        label: "接下帆布在天桥测字",
        check: { stat: "chr", dc: 6 },
        success: {
          text: "你当晚就凭一句「最近睡不好是因为想得太多」安慰哭了三个路人，正式入行玄学江湖。",
          effect: { chr: 1, spr: 1 },
          set: { track: "mystic" }
        },
        fail: {
          text: "第一位客人问明天股票涨跌，你憋了半天说「非涨即跌」，差点被抢走小马扎。",
          effect: { spr: -1 }
        }
      },
      {
        label: "借这门嘴皮子转去写周报",
        result: {
          text: "你觉得这门察言观色的本事放在职场更稳妥，谢过老先生转身走了。",
          effect: { int: 1 }
        }
      }
    ]
  }
];

// ../data/events/tracks-academia.json
var tracks_academia_default = [
  {
    id: "t_academia_fail_course",
    age: [18, 24],
    weight: 6,
    mood: "crisis",
    text: "你的高数挂了，补考那天才发现，监考老师正是你在食堂插过队的那位。",
    effect: { spr: -1 },
    when: { track: "academia", rank: [1, 1] }
  },
  {
    id: "t_academia_course_grab",
    age: [18, 22],
    weight: 6,
    mood: "normal",
    text: "选课系统零点开放，全校几万人同时挤向一台服务器，你的手指已经就位。",
    when: { track: "academia", rank: [1, 1] },
    choices: [
      {
        label: "拼手速硬抢",
        chance: 0.5,
        success: { text: "你抢到了全校最难抢的水课，老师第一节就宣布：不点名，开卷考。", effect: { spr: 2 } },
        fail: { text: "服务器崩了，重启后只剩一门《母猪的产后护理》，你期末竟然考了满分。", effect: { spr: -1, int: 1 } }
      },
      {
        label: "找学长代抢",
        check: { stat: "chr", dc: 5 },
        success: { text: "学长开三台电脑帮你抢齐了课，代价是你要帮 TA 带一学期早饭。", effect: { spr: 1 } },
        fail: { text: "学长手一滑，把你选进了大四的毕业设计课，你在学长学姐中间瑟瑟发抖。", effect: { spr: -1, int: 1 } }
      },
      {
        label: "随缘捡剩课",
        result: { text: "你捡到一门冷门哲学课，全班只有你一人，老师每节课都和你一对一聊人生。", effect: { int: 1 } }
      }
    ]
  },
  {
    id: "t_academia_dorm_talk",
    age: [18, 24],
    weight: 6,
    mood: "normal",
    text: "宿舍夜谈从宇宙起源聊到食堂阿姨的手抖，聊到天亮，四个人一起错过了早八。",
    effect: { spr: 1 },
    when: { track: "academia", rank: [1, 1] }
  },
  {
    id: "t_academia_cet",
    age: [18, 23],
    weight: 5,
    mood: "twist",
    text: "你的六级考了 425 分整，一分不多一分不少，像是阅卷老师在陪你玩极限运动。",
    effect: { spr: 1 },
    when: { track: "academia", rank: [1, 1] }
  },
  {
    id: "t_academia_baoyan",
    age: [22, 26],
    weight: 6,
    mood: "normal",
    text: "保研面试到了最后一关，五位教授在对面一字排开，像在等一盘菜上桌。",
    when: { track: "academia", rank: [1, 1] },
    choices: [
      {
        label: "硬刚专业问题",
        check: { stat: "int", dc: 7 },
        success: { text: "你从公式一路推到哲学，教授们频频点头，当场有两位抢着要收你。", effect: { int: 1 }, set: { rankUp: 1 } },
        fail: { text: "你紧张到把校训背成了食堂菜单，名额当场飞走，只能明年二战考研。", effect: { spr: -2 }, next: { delay: 1, id: "t_academia_second_try" } }
      },
      {
        label: "提前套磁导师",
        chance: 0.5,
        success: { text: "你给导师发了三十封邮件，TA 终于回了句「来吧」，你连夜搬进了实验室。", effect: { spr: 1 }, set: { rankUp: 1 } },
        fail: { text: "你的邮件全进了导师的垃圾箱，TA 以为你是推销保险的，你只好报名二战。", effect: { spr: -1 }, next: { delay: 1, id: "t_academia_second_try" } }
      },
      {
        label: "毕业去上班",
        result: { text: "你揣着毕业证投身职场，第一天就发现工位比宿舍的床还小。", effect: { mny: 1 }, set: { track: "office" } }
      }
    ]
  },
  {
    id: "t_academia_second_try",
    age: [0, 220],
    mood: "lucky",
    queued: true,
    text: "你在考研自习室熬了一整年，二战上岸那天，那把椅子已经被你坐出了包浆。",
    effect: { int: 1 },
    when: { track: "academia", rank: [1, 1] },
    set: { rankUp: 1 }
  },
  {
    id: "t_academia_pie",
    age: [22, 34],
    weight: 6,
    mood: "normal",
    text: "导师说「明年就带你发顶刊」，这句话你从研一听到现在，饼已经能当传家宝了。",
    effect: { spr: -1 },
    when: { track: "academia", rank: [2, 2] }
  },
  {
    id: "t_academia_group_meeting",
    age: [22, 34],
    weight: 3,
    mood: "normal",
    repeat: true,
    text: "组会上导师问你这周做了什么，你用二十页 PPT 讲清楚了自己什么都没做。",
    when: { track: "academia", rank: [2, 2] }
  },
  {
    id: "t_academia_mice",
    age: [22, 34],
    weight: 5,
    mood: "twist",
    text: "实验室的小白鼠作息比你规律、体检比你健康，你开始认真考虑和它们互换身份。",
    effect: { str: -1 },
    tags: ["熬夜冠军"],
    when: { track: "academia", rank: [2, 2] }
  },
  {
    id: "t_academia_lab_mystic",
    age: [22, 34],
    weight: 5,
    mood: "twist",
    text: "实验连败十次，你在仪器上贴了张锦鲤，第十一次居然成了，从此全组上班先拜鱼。",
    effect: { spr: 1 },
    when: { track: "academia", rank: [2, 2] }
  },
  {
    id: "t_academia_defense",
    age: [26, 33],
    weight: 6,
    mood: "normal",
    major: true,
    scene: "lecture hall, podium, projector screen, presentation, audience, microphone, fluorescent light, indoors",
    text: "博士答辩当天，五位评委坐成一排，你的 PPT 第一页就打错了自己的名字。",
    when: { track: "academia", rank: [2, 2] },
    choices: [
      {
        label: "正面硬刚评委",
        check: { stat: "int", dc: 8 },
        success: { text: "你把评委的每个问题都答成了一篇新论文，主席宣布通过，并邀请你留校任教。", effect: { int: 1 }, set: { rankUp: 1 } },
        fail: { text: "评委问「你的创新点在哪」，你沉默了整整三分钟，被当场宣布延毕一年。", effect: { spr: -2 }, next: { delay: 1, id: "t_academia_defense_retry" } }
      },
      {
        label: "先讲个冷笑话",
        chance: 0.35,
        success: { text: "全场冻住三秒后爆笑，答辩在欢乐的气氛里通过，你顺利留校当了青椒。", effect: { spr: 1 }, set: { rankUp: 1 } },
        fail: { text: "你的笑话刚好在调侃某位评委的论文，TA 没有笑，你也没有毕业。", effect: { spr: -2 }, next: { delay: 1, id: "t_academia_defense_retry" } }
      },
      {
        label: "主动申请延毕",
        result: { text: "你主动延毕一年，多出来的时间用来把 PPT 上的名字改对，顺便掉了一把头发。", effect: { int: 1, spr: -1 }, next: { delay: 1, id: "t_academia_defense_retry" } }
      }
    ]
  },
  {
    id: "t_academia_defense_retry",
    age: [0, 220],
    mood: "lucky",
    queued: true,
    text: "延毕第二年，你终于通过了答辩，评委说主要是不想再在楼道里见到你了。",
    effect: { spr: 1 },
    when: { track: "academia", rank: [2, 2] },
    set: { rankUp: 1 }
  },
  {
    id: "t_academia_paper_clash",
    age: [23, 40],
    weight: 3,
    mood: "crisis",
    text: "你的论文和导师的新作撞了题，导师认定你在内卷 TA，连夜把你请出了课题组。",
    effect: { spr: -2 },
    when: { track: "academia", rank: [2, 3] },
    set: { rankUp: -1 }
  },
  {
    id: "t_academia_up_or_out",
    age: [26, 40],
    weight: 6,
    mood: "crisis",
    text: "合同上写着「非升即走」，你每天进办公室前都先刷一下门禁，确认自己还没被走。",
    effect: { spr: -1 },
    when: { track: "academia", rank: [3, 3] }
  },
  {
    id: "t_academia_fund",
    age: [26, 45],
    weight: 6,
    mood: "normal",
    text: "基金申报截止前三天，你的申请书只有一个标题，和一杯早就凉掉的咖啡。",
    when: { track: "academia", rank: [3, 3] },
    choices: [
      {
        label: "通宵爆肝写本子",
        check: { stat: "int", dc: 8 },
        success: { text: "你三天写完八十页，评审意见只有一句「想象力惊人」，钱居然批下来了。", effect: { mny: 3, int: 1 } },
        fail: { text: "你写到第三天凌晨睡着了，脸在键盘上压出五十页「jjjj」，形式审查没通过。", effect: { spr: -2, str: -1 } }
      },
      {
        label: "改改去年的本子",
        chance: 0.3,
        success: { text: "你把去年的申请书换了个年份交上去，竟然中了，评审夸你「进步很大」。", effect: { mny: 2 } },
        fail: { text: "你忘了改去年的年份，评审回复：「请问您是从去年穿越过来的吗？」", effect: { spr: -1 } }
      },
      {
        label: "今年先不申了",
        result: { text: "你决定把时间留给生活，结果一整年都在帮同事改本子，收获了一堆致谢。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_academia_rating",
    age: [26, 50],
    weight: 5,
    mood: "twist",
    text: "学生评教写着「老师人很好，就是讲的我一句没听懂」，你把它裱起来挂在了办公室。",
    effect: { spr: 1 },
    when: { track: "academia", rank: [3, 4] }
  },
  {
    id: "t_academia_tenure",
    age: [32, 45],
    weight: 6,
    mood: "normal",
    text: "评正高职称的材料要交了，你的论文数离门槛差一点，发际线离秃也差一点。",
    when: { track: "academia", rank: [3, 3] },
    choices: [
      {
        label: "用论文硬砸",
        check: { stat: "int", dc: 10 },
        success: { text: "你的成果在评审会上传阅了三轮，最后一位评委看完默默起立鼓掌，你评上了。", effect: { int: 1 }, set: { rankUp: 1 } },
        fail: { text: "你的论文被拒了七次，第七封拒信写着「建议作者换个方向，比如种地」。", effect: { spr: -2 } }
      },
      {
        label: "爆肝一年狂发",
        check: { stat: "str", dc: 8 },
        success: { text: "你一年发了十二篇论文，评上教授那天，发际线也正式退到了后脑勺。", effect: { str: -1 }, tags: ["秃头"], set: { rankUp: 1 } },
        fail: { text: "你熬到第八篇时倒在实验室，醒来第一句话是问护士能不能把吊瓶挂到电脑旁。", effect: { str: -2, spr: -1 } }
      },
      {
        label: "不评了去下棋",
        result: { text: "你决定不卷了，下班就去公园看大爷下棋，一年下来棋艺突飞猛进。", effect: { spr: 2 } }
      }
    ]
  },
  {
    id: "t_academia_to_office",
    age: [24, 45],
    weight: 4,
    mood: "twist",
    text: "一家公司开出五倍工资挖你，HR 说：「我们的会议室比你们实验室还大。」",
    when: { track: "academia", rank: [2, 4] },
    choices: [
      {
        label: "跳槽进公司",
        result: { text: "你摇身一变成了技术小组长，第一个月的工资让你在工位上偷偷哭了五分钟。", effect: { mny: 3 }, set: { track: "office", rank: 3 } }
      },
      {
        label: "守住学术初心",
        result: { text: "你婉拒了邀请，回到实验室继续用那台卡顿的电脑，心里居然有点骄傲。", effect: { int: 1, spr: 1 } }
      },
      {
        label: "让公司出经费",
        chance: 0.3,
        success: { text: "你反手谈下一笔合作经费，实验室终于换上了不卡的电脑，学生们给你送了锦旗。", effect: { mny: 2 } },
        fail: { text: "HR 听完沉默三秒，把你从候选人名单挪进了「奇怪的人」分组。", effect: { spr: -1 } }
      }
    ]
  },
  {
    id: "t_academia_meetings",
    age: [32, 90],
    weight: 3,
    mood: "normal",
    repeat: true,
    text: "你一年开两百场会、剪三十条彩带，练成了睁眼睡觉、到点鼓掌的独门功法。",
    when: { track: "academia", rank: [4, 5] }
  },
  {
    id: "t_academia_students",
    age: [35, 80],
    weight: 5,
    mood: "twist",
    text: "你带的学生终于熬到毕业，答辩前夜发来消息：「老师，我想去卖煎饼。」你批准了，还入了股。",
    effect: { mny: 1 },
    when: { track: "academia", rank: [4, 5] }
  },
  {
    id: "t_academia_academician",
    age: [45, 65],
    weight: 6,
    mood: "lucky",
    major: true,
    scene: "auditorium, stage, award ceremony, medal, spotlight, applause, bouquet, confetti, indoors",
    text: "被叫了十年「院士预备役」后，评选终于进入终审，你的论文摞起来比你还高。",
    when: { track: "academia", rank: [4, 4] },
    choices: [
      {
        label: "交出毕生成果",
        check: { stat: "int", dc: 12 },
        success: { text: "评委念你的成果清单念了四十分钟，念到一半就有人提议直接颁奖，你成了学术泰斗。", effect: { int: 2, spr: 2 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "一位评委指出你三十年前某篇论文的图注单位写错了，你含泪落选。", effect: { spr: -2 } }
      },
      {
        label: "请学生写推荐信",
        chance: 0.3,
        success: { text: "上百个学生连夜写推荐信，评委读到第五十封时哭了，你高票当选。", effect: { spr: 2 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "学生们的推荐信写成了吐槽大会，评委笑得很开心，但没给你投票。", effect: { spr: -2 } }
      },
      {
        label: "淡泊名利去钓鱼",
        result: { text: "你撤回材料去了水库，空军一下午，却觉得比评上任何头衔都快乐。", effect: { spr: 2 }, tags: ["钓鱼佬"] }
      }
    ]
  },
  {
    id: "t_academia_scandal",
    age: [25, 70],
    weight: 2,
    mood: "twist",
    text: "你被曝论文致谢抄袭了别人的致谢，连感谢的猫的名字都没改，你连夜退出了学术圈。",
    effect: { spr: -2 },
    when: { track: "academia", rank: [2, 5] },
    set: { track: null }
  },
  {
    id: "t_academia_textbook",
    age: [45, 95],
    weight: 5,
    mood: "lucky",
    text: "你的名字和照片印进了教材，全国学生都在你的照片上画了墨镜和小胡子。",
    effect: { spr: 1 },
    tags: ["有名气"],
    when: { track: "academia", rank: [5, 5] }
  },
  {
    id: "t_academia_gossip",
    age: [40, 95],
    weight: 4,
    mood: "twist",
    text: "学术圈都在传你当年一夜写完了博士论文，其实只是那晚停电，你在黑暗里坐到了天亮。",
    when: { track: "academia", rank: [4, 5] }
  },
  {
    id: "t_academia_legend_conjecture",
    age: [30, 85],
    weight: 1,
    mood: "legend",
    chance: 0.05,
    text: "你证明了一道百年未解的猜想，大奖电话打来时你正在食堂抢最后一份红烧肉，你让对方等等。",
    effect: { int: 5, spr: 3 },
    tags: ["有名气"],
    when: { track: "academia", rank: [3, 5] },
    set: { rankUp: 1 }
  }
];

// ../data/events/tracks-showbiz.json
var tracks_showbiz_default = [
  {
    id: "t_showbiz_up_1",
    age: [8, 40],
    weight: 7,
    mood: "lucky",
    text: "你在剧组跑了三年龙套，今天终于分到一句台词：「大人，不好了！」",
    when: { track: "showbiz", rank: [1, 1] },
    choices: [
      {
        label: "加戏演出灵魂",
        check: { stat: "chr", dc: 6 },
        success: { text: "你喊完「不好了」又追加了一段哭腔，这条片段播放破百万，你成了十八线网红。", effect: { chr: 1, spr: 1 }, tags: ["网红"], set: { rankUp: 1 } },
        fail: { text: "你一激动喊成了「大人，好了！」，全剧组笑场三分钟，导演决定让大人继续好着。", effect: { spr: -1 } }
      },
      {
        label: "拍幕后发短视频",
        chance: 0.4,
        success: { text: "你拍的《群演的一天》意外爆火，评论区都在问盒饭在哪订，你顺势转型当了网红。", effect: { spr: 1 }, tags: ["网红"], set: { rankUp: 1 } },
        fail: { text: "视频只有十二个播放，其中十个来自你妈，剩下两个是你妈的手机。", effect: { spr: -1 } }
      },
      {
        label: "老实念完台词",
        result: { text: "你一字不差地念完，导演说「不错」，然后把这一句剪掉了。" }
      }
    ]
  },
  {
    id: "t_showbiz_up_2",
    age: [16, 45],
    weight: 6,
    mood: "twist",
    major: true,
    scene: "talent show, stage, spotlight, microphone, confetti, judges table, audience",
    text: "一档选秀综艺邀请你参赛，海选现场挤满了和你一样想翻红的人。",
    when: { track: "showbiz", rank: [2, 2] },
    choices: [
      {
        label: "唱跳原创歌曲",
        check: { stat: "chr", dc: 8 },
        success: { text: "你的原创曲《别催了》引发全场大合唱，导师当场拍桌，你一路晋级成了当红艺人。", effect: { chr: 2, spr: 2 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "你跳到一半鞋飞向了导师席，被剪成鬼畜视频，播放量比冠军还高，可惜不算票。", effect: { chr: -1, spr: -1 } }
      },
      {
        label: "发动全家投票",
        chance: 0.35,
        success: { text: "七大姑八大姨连夜注册了三百个账号，你踩着票数线惊险晋级，一夜翻红。", effect: { spr: 2 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "亲戚们投错了编号，把隔壁选手送进了决赛，TA在感言里特别感谢了你二舅。", effect: { spr: -2 } }
      },
      {
        label: "婉拒，继续直播",
        result: { text: "你拒绝了邀请，当晚直播间涨了三个粉，全是来问你为什么不去的。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_showbiz_up_3",
    age: [20, 50],
    weight: 6,
    mood: "lucky",
    text: "一部投资过亿的大制作找你试镜主角，导演只给了你三十秒。",
    when: { track: "showbiz", rank: [3, 3] },
    choices: [
      {
        label: "三秒飙出哭戏",
        check: { stat: "chr", dc: 10 },
        success: { text: "你三秒落泪、十秒哭花妆、三十秒把导演也弄哭了。电影上映后，你成了顶流。", effect: { chr: 2, spr: 2 }, set: { rankUp: 1 } },
        fail: { text: "你酝酿了二十九秒，第三十秒打了个喷嚏。导演说：「谢谢，下一位。」", effect: { spr: -2 } }
      },
      {
        label: "给导演送锦旗",
        chance: 0.3,
        success: { text: "导演被锦旗上「慧眼识珠」四个字打动，当场拍板用你。电影爆了，你成了顶流。", effect: { spr: 2 }, set: { rankUp: 1 } },
        fail: { text: "导演把锦旗挂进了办公室，角色给了别人。那面锦旗至今还挂在那里。", effect: { mny: -1 } }
      },
      {
        label: "专心拍家庭剧",
        result: { text: "你推掉试镜继续拍家庭剧，收视率稳得像楼下那家开了二十年的早餐摊。", effect: { chr: 1 } }
      }
    ]
  },
  {
    id: "t_showbiz_up_4",
    age: [28, 70],
    weight: 5,
    mood: "legend",
    major: true,
    scene: "red carpet, film festival, camera flash, trophy, night, crowd, spotlight",
    text: "你凭一部电影入围国际电影节最佳表演奖，红毯上的闪光灯晃得你睁不开眼。",
    when: { track: "showbiz", rank: [4, 4] },
    choices: [
      {
        label: "准备获奖感言",
        check: { stat: "chr", dc: 12 },
        success: { text: "你捧回奖杯，感言只有一句「谢谢剧组盒饭」，全场起立鼓掌，你从此是殿堂巨星。", effect: { chr: 3, spr: 3 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "颁奖嘉宾念出了别人的名字，你的笑容在直播里定格九秒，成了年度表情包。", effect: { chr: -1, spr: -2 } }
      },
      {
        label: "红毯上摔一跤",
        chance: 0.3,
        success: { text: "你在红毯上一滑，顺势接了个完美劈叉，评审团集体改票，你当场封神成殿堂巨星。", effect: { chr: 2, spr: 3 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "你摔得很真实，没有劈叉，只有一只飞出去的鞋。第二天，鞋比你先上了热搜。", effect: { chr: -2 } }
      },
      {
        label: "专心吃会场点心",
        result: { text: "你没拿奖，但把会场的小蛋糕吃了个遍，记者称你是「全场心态最好的人」。", effect: { spr: 2 } }
      }
    ]
  },
  {
    id: "t_showbiz_hot_search",
    age: [16, 80],
    weight: 4,
    mood: "crisis",
    text: "你被拍到在路边摊一口气吃了五串烤腰子，「{me}饭量」冲上了热搜第一。",
    when: { track: "showbiz", rank: [2, 5] },
    choices: [
      {
        label: "连夜写长文道歉",
        check: { stat: "int", dc: 7 },
        success: { text: "你的道歉长文情真意切，网友看完纷纷去吃了烤腰子，摊主给你送来一面锦旗。", effect: { chr: 1 } },
        fail: { text: "长文里一个错别字被放大了一万倍，网友说你连道歉都不走心，你的咖位应声下滑。", effect: { chr: -2 }, set: { rankUp: -1 } }
      },
      {
        label: "直播吃第六串",
        check: { stat: "chr", dc: 8 },
        success: { text: "你直播吃完第六串，在线人数破了纪录，烧烤摊老板当场请你代言。", effect: { chr: 2, mny: 1 }, tags: ["显眼包"] },
        fail: { text: "你吃到一半噎住了，弹幕全在刷「心疼腰子」，你的路人缘一夜清零。", effect: { chr: -1 }, set: { rankUp: -1 } }
      },
      {
        label: "关机装死",
        result: { text: "你关机三天，回来发现热搜早换成了别人的离婚，你的粉丝也跟着跑了一半。", effect: { chr: -1, spr: -1 } }
      }
    ]
  },
  {
    id: "t_showbiz_persona_collapse",
    age: [18, 80],
    weight: 3,
    mood: "crisis",
    text: "你的「学霸人设」被扒出小学数学考过十二分，后援会连夜更名为「十二分俱乐部」。",
    when: { track: "showbiz", rank: [3, 5] },
    effect: { chr: -2, spr: -1 },
    set: { rankUp: -1 }
  },
  {
    id: "t_showbiz_frozen",
    age: [16, 70],
    weight: 3,
    mood: "crisis",
    text: "公司宣布雪藏你，执行得过于认真：你的海报全进了冷库。三年后有人想起你，你已在老家开了冷饮店。",
    when: { track: "showbiz", rank: [2, 4] },
    effect: { spr: -2, mny: -1 },
    set: { track: null }
  },
  {
    id: "t_showbiz_corpse",
    age: [8, 45],
    weight: 3,
    repeat: true,
    text: "你今天演了一整天尸体，躺得太专业，收工时场务把你和道具一起搬上了车。",
    when: { track: "showbiz", rank: [1, 1] }
  },
  {
    id: "t_showbiz_boxed_meal",
    age: [8, 45],
    weight: 6,
    text: "剧组盒饭里出现了一只鸡腿，全体群演为它上演了一场比正片还精彩的抢夺戏。",
    when: { track: "showbiz", rank: [1, 1] },
    effect: { spr: 1 }
  },
  {
    id: "t_showbiz_director_yell",
    age: [8, 45],
    weight: 6,
    text: "导演举着大喇叭冲你喊：「走位像迷路的鸭子！」全剧组都转头看了过来。",
    when: { track: "showbiz", rank: [1, 2] },
    choices: [
      {
        label: "现场学鸭子走",
        check: { stat: "chr", dc: 6 },
        success: { text: "你嘎嘎两声踱回原位，导演笑场了，当场给你加了一句台词。", effect: { chr: 1, spr: 1 }, tags: ["显眼包"] },
        fail: { text: "你学得太像，被道具组拉去演了一只真鸭子，戏份变多了，就是没露脸。", effect: { spr: -1 } }
      },
      {
        label: "连鞠三个躬",
        result: { text: "你连鞠三躬，导演气消了，多发你一份盒饭当安慰。", effect: { spr: 1 } }
      },
      {
        label: "赌导演骂错人",
        chance: 0.5,
        success: { text: "导演看了眼名单，发现骂的是你身后那位，尴尬地请你喝了杯奶茶。", effect: { spr: 1 } },
        fail: { text: "导演确认骂的就是你，并顺手把你上周的走位也一起骂了。", effect: { spr: -2 } }
      }
    ]
  },
  {
    id: "t_showbiz_livestream",
    age: [14, 55],
    weight: 3,
    repeat: true,
    text: "你直播了三个小时，在线人数稳定在七个，其中五个是你自己的小号。",
    when: { track: "showbiz", rank: [2, 3] }
  },
  {
    id: "t_showbiz_selling",
    age: [14, 55],
    weight: 5,
    mood: "twist",
    text: "厂家寄来一箱「祖传防脱洗发水」，请你直播带货，佣金高得可疑。",
    when: { track: "showbiz", rank: [2, 3] },
    choices: [
      {
        label: "当场试用",
        chance: 0.5,
        success: { text: "你洗完头一根没掉，直播间三分钟卖空，厂家连夜寄来锦旗和续约合同。", effect: { mny: 2 } },
        fail: { text: "你洗完头掉了一把，弹幕齐刷「主播在演示效果」，你从此多了个外号叫地中海。", effect: { chr: -2 }, tags: ["秃头"] }
      },
      {
        label: "研究成分表",
        check: { stat: "int", dc: 6 },
        success: { text: "你发现主要成分是自来水，果断拒绝，反被网友夸成了良心主播。", effect: { chr: 1, spr: 1 } },
        fail: { text: "你看了半天只看懂「祖传」两个字，稀里糊涂卖出了五百瓶。", effect: { mny: 1, spr: -1 } }
      },
      {
        label: "收下不播",
        result: { text: "你把洗发水全分给了亲戚，过年时全家人的头发都格外有光泽。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_showbiz_comments",
    age: [14, 55],
    weight: 6,
    text: "你发了条早安视频，评论区盖了三千楼，全在讨论你身后那双拖鞋在哪买的。",
    when: { track: "showbiz", rank: [2, 3] },
    effect: { chr: 1 }
  },
  {
    id: "t_showbiz_variety",
    age: [18, 70],
    weight: 6,
    mood: "twist",
    text: "你上了一档荒岛求生综艺，全组饿了三天，只有你偷藏了一包辣条，成了全网最佳反派。",
    when: { track: "showbiz", rank: [3, 4] },
    effect: { chr: 1 },
    tags: ["显眼包"]
  },
  {
    id: "t_showbiz_fan_support",
    age: [18, 70],
    weight: 5,
    mood: "lucky",
    text: "粉丝为你包下整栋楼的灯光屏，可惜你的名字少了一笔，路人都以为是在打广告。",
    when: { track: "showbiz", rank: [3, 4] },
    effect: { spr: 2 }
  },
  {
    id: "t_showbiz_paparazzi",
    age: [18, 80],
    weight: 5,
    text: "狗仔在你家楼下蹲了三天，终于拍到你穿着睡衣下楼倒垃圾。",
    when: { track: "showbiz", rank: [3, 5] },
    choices: [
      {
        label: "给狗仔送早饭",
        check: { stat: "chr", dc: 8 },
        success: { text: "狗仔吃完包子当场倒戈，回去写了篇「原来大明星这么接地气」，你的路人缘暴涨。", effect: { chr: 2 } },
        fail: { text: "第二天的标题是「{me}清晨私会神秘人」，神秘人正是吃了你包子的狗仔本人。", effect: { chr: -1, spr: -1 } }
      },
      {
        label: "穿更丑的睡衣",
        result: { text: "你连穿一周同一件小猪睡衣，狗仔先崩溃了，申请调岗去拍天气预报。", effect: { spr: 1 } }
      },
      {
        label: "反手偷拍狗仔",
        chance: 0.5,
        success: { text: "你发了张狗仔蹲点的照片配文「辛苦了」，网友笑疯，狗仔意外走红还接了综艺。", effect: { chr: 1, spr: 2 } },
        fail: { text: "你手一抖发出去的是自己的睡衣自拍，狗仔看完默默删掉了自己拍的那张。", effect: { chr: -1 } }
      }
    ]
  },
  {
    id: "t_showbiz_endorse",
    age: [20, 80],
    weight: 6,
    mood: "lucky",
    text: "你代言了一款矿泉水，广告词只有一个字「喝」，酬劳够买下半座水厂。",
    when: { track: "showbiz", rank: [4, 5] },
    effect: { mny: 2 }
  },
  {
    id: "t_showbiz_sasaeng",
    age: [20, 80],
    weight: 4,
    mood: "crisis",
    text: "私生饭混进你家小区当了保安，现在你每天回家都得先给TA签个名才能进门。",
    when: { track: "showbiz", rank: [4, 5] },
    effect: { spr: -1 }
  },
  {
    id: "t_showbiz_airport",
    age: [20, 80],
    weight: 6,
    text: "你在机场营业了一次，走了二十米换了三套衣服，拍照的人比登机的人还多。",
    when: { track: "showbiz", rank: [4, 5] },
    effect: { chr: 1 }
  },
  {
    id: "t_showbiz_lifetime_award",
    age: [35, 99],
    weight: 6,
    mood: "lucky",
    text: "你获颁终身成就奖，感言准备了三页纸，上台一紧张只念出了自家门牌号。",
    when: { track: "showbiz", rank: [5, 5] },
    effect: { spr: 2 },
    tags: ["有名气"]
  },
  {
    id: "t_showbiz_wax",
    age: [30, 99],
    weight: 5,
    text: "蜡像馆给你做了一尊蜡像，游客纷纷表示：蜡像比本人更像你。",
    when: { track: "showbiz", rank: [5, 5] }
  },
  {
    id: "t_showbiz_memoir",
    age: [30, 99],
    weight: 5,
    mood: "twist",
    text: "你出了本自传《我也不知道怎么红的》，销量比你所有电影的票房加起来还高。",
    when: { track: "showbiz", rank: [5, 5] },
    effect: { mny: 2 }
  },
  {
    id: "t_showbiz_legend_corpse",
    age: [8, 45],
    weight: 2,
    mood: "legend",
    chance: 0.05,
    text: "你在片场演尸体，路过的传奇导演盯着你看了十分钟：「这个躺姿有灵魂。」第二天你上了片头。",
    when: { track: "showbiz", rank: [1, 2] },
    effect: { chr: 3, spr: 2 },
    tags: ["有名气"],
    set: { rankUp: 1 }
  },
  {
    id: "t_showbiz_legend_galaxy",
    age: [20, 99],
    weight: 2,
    mood: "legend",
    chance: 0.05,
    text: "你十年前演尸体的片段被外星信号截获，外星人全票评你为「银河系最佳演员」。",
    when: { track: "showbiz", rank: [3, 5] },
    effect: { chr: 5, spr: 3 },
    tags: ["有名气"]
  }
];

// ../data/events/tracks-sport.json
var tracks_sport_default = [
  { id: "t_sport_school_dawn", age: [10, 16], weight: 7, mood: "normal", text: "体校早训五点开始，天还没亮，教练的哨子比公鸡先醒。一个月后，公鸡改到五点零一分打鸣。", effect: { str: 1 }, when: { track: "sport", rank: [1, 1] } },
  { id: "t_sport_school_canteen", age: [10, 17], weight: 7, mood: "twist", text: "体校食堂米饭随便打，你一顿吃了五碗。第二天，打饭阿姨默默把勺子换成了小一号的。", effect: { str: 1 }, when: { track: "sport", rank: [1, 1] } },
  { id: "t_sport_choice_school_sneak", age: [11, 16], weight: 6, mood: "twist", text: "体校熄灯后，室友提议翻墙出去吃烧烤。墙那边就是教练家。", when: { track: "sport", rank: [1, 1] }, choices: [
    { label: "翻墙", check: { stat: "str", dc: 5 }, success: { text: "你一个翻身越过高墙，落地稳得像体操比赛。教练在窗口看完了整套动作，给你打了九点五分。", effect: { str: 1, spr: 1 } }, fail: { text: "你卡在墙头，教练端着夜宵出来，和你在月光下对视了一分钟。第二天你多跑了五十圈。", effect: { str: 1, spr: -2 } } },
    { label: "让室友带一份", chance: 0.5, success: { text: "室友带回十串烤肠，还多塞了一包辣条。你在被窝里吃出了满汉全席的感觉。", effect: { spr: 2 } }, fail: { text: "室友被教练抓个正着，交代时顺口供出了你的口味：多放辣，不要香菜。", effect: { spr: -1 } } },
    { label: "蒙头睡觉", result: { text: "你蒙头睡觉，在梦里吃了一整晚烧烤。第二天早训，全队只有你精神饱满。", effect: { str: 1 } } }
  ] },
  { id: "t_sport_choice_provincial", age: [12, 17], weight: 10, mood: "normal", text: "省队教练来体校挑人，标准只有一个：谁能在操场上跑到最后。", when: { track: "sport", rank: [1, 1] }, choices: [
    { label: "跑到最后一个", check: { stat: "str", dc: 6 }, success: { text: "你跑了四十圈，教练喊停都没听见。等你停下，操场上只剩你和教练的保温杯。你进了省队。", effect: { str: 1 }, set: { rankUp: 1 } }, fail: { text: "你跑到第二十圈，被一只追着你的大鹅超了过去。教练想了想，选走了那只鹅。", effect: { spr: -1 } } },
    { label: "假装扭伤博同情", chance: 0.25, success: { text: "你倒地的演技太逼真，教练觉得你特别能吃苦，顺手把你带进了省队。", set: { rankUp: 1 } }, fail: { text: "教练一眼看穿了你，真诚地建议你去隔壁艺校试试。", effect: { spr: -1 } } },
    { label: "在场边加油", result: { text: "你在场边喊破了嗓子。教练没选你，但给你发了一张「最佳拉拉队」奖状。", effect: { spr: 1 } } }
  ] },
  { id: "t_sport_prov_dorm", age: [14, 26], weight: 6, mood: "twist", text: "省队宿舍熄灯后比静息心率，输的人给全屋打水。你心率四十二，三年没打过一次水。", effect: { spr: 1 }, when: { track: "sport", rank: [2, 2] } },
  { id: "t_sport_daily_whistle", age: [10, 30], weight: 3, mood: "normal", repeat: true, text: "哨声一响，你条件反射地冲出去跑了三圈。跑完才发现，吹哨的是小区门口的保安。", effect: { str: 1 }, when: { track: "sport", rank: [1, 3] } },
  { id: "t_sport_daily_weigh", age: [12, 34], weight: 3, mood: "twist", repeat: true, text: "赛前称重超了零点二公斤。你吐掉口香糖、剪了指甲，最后剃成寸头，刚好达标。", when: { track: "sport", rank: [1, 4] } },
  { id: "t_sport_choice_national", age: [16, 23], weight: 10, mood: "lucky", major: true, scene: "stadium, running track, starting line, stopwatch, floodlights, early morning, empty stands, tense atmosphere", text: "国家队选拔只剩最后一轮。赢了进国家队，输了回省队接着吃食堂。", when: { track: "sport", rank: [2, 2] }, choices: [
    { label: "拼尽全力冲", check: { stat: "str", dc: 8 }, success: { text: "你冲线时把自己的影子都甩在了身后。第二天，国家队的报到通知和一箱牛奶一起送到了你家。", effect: { str: 1, spr: 1 }, set: { rankUp: 1 } }, fail: { text: "你冲得太猛，过了终点又冲出了体育场。等你跑回来，名单已经贴出来了。", effect: { spr: -1 } } },
    { label: "研究对手弱点", check: { stat: "int", dc: 7 }, success: { text: "你发现对手起跑前要系三次鞋带。你只系了一次，抢先半步进了国家队。", set: { rankUp: 1 } }, fail: { text: "你研究了对手一整晚，第二天在起跑线上睡着了。发令枪都没能把你叫醒。", effect: { spr: -1 } } },
    { label: "请教练指点", result: { text: "教练只说了一句「放松」。你放松到了第三名，回省队继续当队里的饭量担当。", effect: { spr: 1 } } }
  ] },
  { id: "t_sport_choice_injury_play", age: [16, 32], weight: 5, mood: "crisis", text: "决赛前一天，你的脚踝肿成了馒头。队医说上场有风险，让你自己拿主意。", when: { track: "sport", rank: [2, 4] }, choices: [
    { label: "带伤上场", check: { stat: "str", dc: 9 }, success: { text: "你一瘸一拐地赢了比赛。赛后你单脚站着接受了二十分钟采访，记者以为这是庆祝动作。", effect: { str: -1, spr: 2 } }, fail: { text: "你上场第一步就倒了，脚踝从馒头肿成了包子。你在病床上躺了半年，降回了下一级队伍。", effect: { str: -2, spr: -1 }, set: { rankUp: -1 } } },
    { label: "照网上偏方治", chance: 0.3, success: { text: "网上的偏方居然管用，一晚上就消了肿。队医拿着小本子追着你要链接。", effect: { str: 1 } }, fail: { text: "偏方让脚踝消了肿，却长出一片疹子。你在替补席上挠完了整场比赛。", effect: { spr: -1 } } },
    { label: "听队医的", result: { text: "你在看台上看完了比赛。替补拿了冠军，在采访里特别感谢了你的脚踝。", effect: { spr: -1 } } }
  ] },
  { id: "t_sport_injury_ligament", age: [16, 32], weight: 3, mood: "crisis", text: "你训练时伤了十字韧带，在床上躺了半年。归队那天，你的位置上站着一个比你小八岁的新人。", effect: { str: -2, spr: -1 }, set: { rankUp: -1 }, when: { track: "sport", rank: [2, 4] } },
  { id: "t_sport_grandma_pills", age: [16, 32], weight: 2, mood: "twist", text: "你误把奶奶的感冒药当维生素吃了，尿检报告比体检报告还长。禁赛一年，奶奶的感冒倒自己好了。", effect: { spr: -2 }, set: { rankUp: -1 }, when: { track: "sport", rank: [2, 4] } },
  { id: "t_sport_nat_camp", age: [16, 30], weight: 6, mood: "twist", text: "国家队封闭集训三个月。你拿回手机那天才发现，家族群已经用你的照片做了一整套表情包。", effect: { spr: 1 }, when: { track: "sport", rank: [3, 3] } },
  { id: "t_sport_nat_abroad", age: [16, 30], weight: 6, mood: "normal", text: "你去国外外训了半年，成绩突飞猛进。外语只学会一句，是对食堂师傅说的：「再来一份。」", effect: { str: 1 }, when: { track: "sport", rank: [3, 3] } },
  { id: "t_sport_choice_world_final", age: [18, 28], weight: 10, mood: "lucky", major: true, scene: "world championship final, packed stadium, finish line, scoreboard, camera flashes, confetti, cheering crowd, dramatic lighting", text: "世界大赛决赛，全场八万人起立。你站上起跑线，才发现两根鞋带颜色不一样。", when: { track: "sport", rank: [3, 3] }, choices: [
    { label: "燃烧小宇宙", check: { stat: "str", dc: 10 }, success: { text: "最后十米你喊出了动画里的必杀技，全场八万人跟着喊。你冲线夺冠，解说激动得飙出一段海豚音。", effect: { str: 2, spr: 2 }, tags: ["有名气"], set: { rankUp: 1 } }, fail: { text: "你领先到最后一米，突然想起家里煤气没关，一回头就被超了。拿了银牌，煤气其实关了。", effect: { spr: -1, mny: 1 } } },
    { label: "听家乡的加油声", chance: 0.35, success: { text: "看台上传来一声家乡话：「冲啊！锅里还炖着肉！」你热泪盈眶，一路冲成了世界冠军。", effect: { spr: 2 }, tags: ["有名气"], set: { rankUp: 1 } }, fail: { text: "家乡来的横幅挂反了，你笑到岔气，最后拿了第四名。领奖台上三个人都回头看你在笑什么。", effect: { str: -1 } } },
    { label: "稳住拿块奖牌", result: { text: "你稳稳跑完，拿了铜牌。站上领奖台时你笑得最开心，因为冠军和亚军都在哭。", effect: { spr: 1, mny: 1 } } }
  ] },
  { id: "t_sport_champ_podium", age: [18, 34], weight: 7, mood: "lucky", text: "你站上最高领奖台，照惯例咬了一口金牌。牙医看完直播，第二天给你寄来一张优惠券。", effect: { chr: 1, spr: 1 }, when: { track: "sport", rank: [4, 5] } },
  { id: "t_sport_champ_meme", age: [18, 34], weight: 6, mood: "twist", text: "你冲线时五官乱飞的照片被做成表情包，成了全国打工人周一早上的标准表情。", effect: { spr: 1 }, tags: ["有名气"], next: { delay: 4, id: "t_sport_q_meme_again" }, when: { track: "sport", rank: [4, 5] } },
  { id: "t_sport_q_meme_again", age: [0, 220], mood: "twist", queued: true, text: "多年过去，你的冲线表情包又火了一轮。这次的配文是：「周五下午五点五十九分的我。」", effect: { spr: 1 }, when: { best: { sport: 4 } } },
  { id: "t_sport_champ_hometown", age: [18, 34], weight: 6, mood: "lucky", text: "夺冠的消息传回老家，小学门口的小卖部挂出牌子：「冠军当年在此赊过账。」生意翻了三倍。", effect: { mny: 1, spr: 1 }, when: { track: "sport", rank: [4, 5] } },
  { id: "t_sport_choice_endorsement", age: [18, 34], weight: 6, mood: "lucky", text: "一家保健品公司找你代言，台词只有一句：「喝了它，我才拿的冠军。」", when: { track: "sport", rank: [4, 5] }, choices: [
    { label: "照念台词", result: { text: "你照念了台词，广告费到账。从此每次比赛，对手都怀疑你偷偷喝了什么。", effect: { mny: 2 } } },
    { label: "要求改台词", check: { stat: "chr", dc: 7 }, success: { text: "你把台词改成「我拿冠军，靠的是每天睡够八小时」。广告爆火，全国熬夜党集体破防。", effect: { mny: 2, chr: 1 } }, fail: { text: "你改的台词太长，广告商剪到最后只剩一句：「我……喝了它。」", effect: { mny: 1, spr: -1 } } },
    { label: "代言老家萝卜", chance: 0.5, success: { text: "你代言老家的腌萝卜，一夜卖空三个县的库存。乡亲们给你立了块碑，碑上刻的是萝卜。", effect: { mny: 1, spr: 2 } }, fail: { text: "腌萝卜卖得一般，你家地下室从此堆满了二十年也吃不完的库存。", effect: { mny: -1 } } }
  ] },
  { id: "t_sport_choice_legend", age: [22, 32], weight: 10, mood: "lucky", text: "你要卫冕世界冠军了。全世界的记者都在问同一个问题：你还能不能赢？", when: { track: "sport", rank: [4, 4] }, choices: [
    { label: "再赢一次", check: { stat: "str", dc: 12 }, success: { text: "你再次夺冠，还打破了自己保持的纪录。对手赛后握着你的手，诚恳地说：「求你退役吧。」", effect: { str: 2, spr: 2 }, set: { rankUp: 1 } }, fail: { text: "你输给了一个十七岁的新人。TA赛后说你是TA的偶像，你一边鼓掌，一边想把银牌咬碎。", effect: { spr: -2 } } },
    { label: "改报新项目", chance: 0.2, success: { text: "你临时改报一个从没练过的项目，居然又拿了冠军。百科从此多了一个词条：跨项传奇。", effect: { spr: 2 }, tags: ["有名气"], set: { rankUp: 1 } }, fail: { text: "你改报的是花样游泳，可你不会游泳。救生员凭这次出手拿了本届最佳救援奖。", effect: { spr: -1 } } },
    { label: "只享受比赛", result: { text: "你决定只享受比赛，拿了第五名。第二天的热搜是：「冠军输了比赛，赢了夜宵摊。」", effect: { spr: 2 } } }
  ] },
  { id: "t_sport_legend_record", age: [18, 32], weight: 2, chance: 0.05, mood: "legend", text: "你在一场友谊赛上随手破了世界纪录。计时员以为表坏了，连换三块表，结果都一样。", effect: { str: 3, spr: 2 }, tags: ["有名气"], when: { track: "sport", rank: [3, 5] } },
  { id: "t_sport_legend_ufo", age: [20, 34], weight: 2, chance: 0.05, mood: "legend", text: "你夺冠那晚，一艘飞碟悬停在体育场上空看完了全程。第二天天文台收到一段信号，破译后是：「签名，谢谢。」", effect: { chr: 2, spr: 3 }, when: { track: "sport", rank: [4, 5] } },
  { id: "t_sport_legend_stamp", age: [26, 60], weight: 5, mood: "lucky", text: "你的头像被印上了纪念邮票。邮局阿姨每天盖章，都精准地盖在你的脑门上。", effect: { spr: 1 }, when: { best: { sport: 5 } } },
  { id: "t_sport_legend_term", age: [28, 60], weight: 5, mood: "twist", text: "你的名字成了训练术语。体校教练一喊「再来一组{me}式冲刺」，全场孩子当场哭出了声。", effect: { spr: 1 }, when: { best: { sport: 5 } } },
  { id: "t_sport_legend_square_dance", age: [45, 60], weight: 5, mood: "lucky", text: "你去跳广场舞，三个月把整个广场的阿姨练成了业余冠军队。对面广场连夜换了歌。", effect: { str: 1, spr: 1 }, tags: ["广场舞"], when: { best: { sport: 5 } } }
];

// ../data/events/tracks-startup.json
var tracks_startup_default = [
  {
    id: "t_startup_stall_night_market",
    age: [18, 45],
    weight: 6,
    mood: "normal",
    text: "夜市里你和隔壁摊卖同款，两家互相降价到五毛一份，最后谁都没赚钱，只赚到了一个朋友。",
    effect: { spr: 1 },
    when: { track: "startup", rank: [1, 1] }
  },
  {
    id: "t_startup_stall_noodle",
    age: [18, 45],
    weight: 3,
    mood: "normal",
    repeat: true,
    text: "你今晚卖出九十九份烤冷面，收摊数钱时才发现，第一百份被你自己吃了。",
    effect: { mny: 1 },
    when: { track: "startup", rank: [1, 1] }
  },
  {
    id: "t_startup_stall_chengguan",
    age: [18, 45],
    weight: 5,
    mood: "twist",
    text: "你正在路口摆摊，远处有人喊了一声「城管来了」，整条街的小推车同时启动。",
    when: { track: "startup", rank: [1, 1] },
    choices: [
      {
        label: "推车狂奔",
        check: { stat: "str", dc: 6 },
        success: { text: "你推着三轮车跑出了百米冲刺的速度，路过的体校教练当场要了你的联系方式。", effect: { str: 1, spr: 1 } },
        fail: { text: "你跑了两步车轮先掉了，鸡蛋撒了一地，城管默默蹲下来帮你捡完了。", effect: { mny: -1 } }
      },
      {
        label: "递上一份烤冷面",
        chance: 0.5,
        success: { text: "城管尝了一口，问你明天还在不在这儿摆，说要带同事来照顾生意。", effect: { mny: 1, spr: 1 } },
        fail: { text: "城管婉拒了烤冷面，顺便给你普及了半小时市容条例，冷面都凉透了。", effect: { spr: -1 } }
      },
      {
        label: "淡定收摊回家",
        result: { text: "你收得太从容，旁边摊主以为你有内部消息，全跟着你提前收了工。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_startup_rank_store",
    age: [18, 40],
    weight: 6,
    mood: "normal",
    text: "你的摊位排队排到了马路对面，房东跑来问你要不要盘下街角那间铺面。",
    when: { track: "startup", rank: [1, 1] },
    choices: [
      {
        label: "砸钱盘下铺面",
        check: { stat: "mny", dc: 6 },
        success: { text: "你签下租约挂上招牌，从此街坊不再叫你小摊贩，改口叫你「老板」。", effect: { spr: 2 }, set: { rankUp: 1 } },
        fail: { text: "装修到一半钱花光了，门口那条「即将开业」的横幅一挂就是一整年。", effect: { mny: -2, spr: -1 } }
      },
      {
        label: "写份商业计划",
        check: { stat: "int", dc: 6 },
        success: { text: "你用三页计划书说服房东免了半年房租，开业那天的鞭炮放了半条街。", effect: { int: 1, spr: 1 }, set: { rankUp: 1 } },
        fail: { text: "计划书写到第二十页，铺面已经被隔壁奶茶店租走了，你把计划书改成了日记。", effect: { spr: -1 } }
      },
      {
        label: "继续摆摊自由",
        result: { text: "你决定守着小推车，没有房租也没有 KPI，夜市的晚风吹得比当老板还舒服。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_startup_shop_payroll",
    age: [20, 55],
    weight: 5,
    mood: "crisis",
    text: "月底了，账上的钱只够发一半工资，三个员工正排着队等你开会。",
    when: { track: "startup", rank: [2, 2] },
    choices: [
      {
        label: "画饼稳住军心",
        check: { stat: "int", dc: 7 },
        success: { text: "你讲了四十分钟公司愿景，员工听得热泪盈眶，主动说工资下个月再发也行。", effect: { spr: 1 } },
        fail: { text: "饼画得太大，员工当场掏出计算器，算出你需要两百年才能兑现。", effect: { spr: -2 } }
      },
      {
        label: "掏私房钱发",
        result: { text: "你翻出压箱底的私房钱，工资一分没少，下个月开始你在店里打地铺。", effect: { mny: -2, spr: 1 } }
      },
      {
        label: "赌大客户回款",
        chance: 0.4,
        success: { text: "最后一天大客户回款到账，你在店门口放了一挂鞭炮，被物业罚了两百。", effect: { mny: 2, spr: 1 } },
        fail: { text: "客户的回款变成了一句「下周一定」，员工们集体进入了摸鱼模式。", effect: { mny: -1, spr: -1 } }
      }
    ]
  },
  {
    id: "t_startup_shop_relative",
    age: [20, 60],
    weight: 6,
    mood: "crisis",
    text: "你开店的消息传遍了家族群，三个表舅同时来借钱，理由都是孩子要上学，其中一个还没结婚。",
    effect: { mny: -1 },
    when: { track: "startup", rank: [2, 3] }
  },
  {
    id: "t_startup_rank_roadshow",
    age: [22, 50],
    weight: 6,
    mood: "twist",
    major: true,
    scene: "conference room, projector screen, pitch deck, investor table, spotlight, laser pointer, city skyline window, tense atmosphere",
    text: "你的小店开成了连锁，你揣着融资 PPT 走进路演会场，台下坐满了投资人。",
    when: { track: "startup", rank: [2, 2] },
    choices: [
      {
        label: "讲透商业模式",
        check: { stat: "int", dc: 8 },
        success: { text: "你讲完最后一页，投资人抢着签条款，公司当晚注册成立，你成了创始人。", effect: { mny: 2, spr: 2 }, set: { rankUp: 1 } },
        fail: { text: "投资人问你的护城河在哪，你说在门口，全场安静了整整十秒。", effect: { spr: -2 } }
      },
      {
        label: "晒出流水账单",
        check: { stat: "mny", dc: 8 },
        success: { text: "你把三年流水投上大屏，投资人一边看一边打电话叫合伙人赶紧过来。", effect: { mny: 2, spr: 1 }, set: { rankUp: 1 } },
        fail: { text: "流水刚投上大屏，前排投资人默默掏出计算器，按完就礼貌地离场了。", effect: { spr: -1 } }
      },
      {
        label: "用情怀打动",
        chance: 0.3,
        success: { text: "你讲到摆摊那晚下的雨，一位投资人哭着打了款，说想起了自己的青春。", effect: { spr: 2 }, set: { rankUp: 1 } },
        fail: { text: "你讲得声泪俱下，投资人递来一包纸巾和一句「我们再看看」。", effect: { spr: -1 } }
      }
    ]
  },
  {
    id: "t_startup_founder_pie",
    age: [23, 62],
    weight: 6,
    mood: "normal",
    text: "你在年会上给员工画了张大饼，有人举手问能不能先发一角，带回家给孩子尝尝。",
    when: { track: "startup", rank: [3, 4] }
  },
  {
    id: "t_startup_founder_ppt",
    age: [23, 62],
    weight: 5,
    mood: "twist",
    text: "你的融资 PPT 改到第三十八版，文件名叫「最终版_真的最终_谁再改谁请客」。",
    effect: { int: 1 },
    when: { track: "startup", rank: [3, 3] }
  },
  {
    id: "t_startup_founder_996",
    age: [23, 62],
    weight: 3,
    mood: "normal",
    repeat: true,
    text: "凌晨两点你在群里说「大家早点休息」，十二个人秒回「收到」，没有一个在睡。",
    effect: { spr: -1 },
    when: { track: "startup", rank: [3, 4] }
  },
  {
    id: "t_startup_founder_layoff",
    age: [25, 62],
    weight: 5,
    mood: "crisis",
    text: "公司现金流告急，财务把一份裁员名单放到你桌上，第一个名字是你的助理。",
    when: { track: "startup", rank: [3, 4] },
    choices: [
      {
        label: "砍掉自己工资",
        result: { text: "你把自己的工资降到一块钱，员工很感动，财务提醒你社保还是得照交。", effect: { mny: -2, spr: 1 } }
      },
      {
        label: "说服全员降薪",
        check: { stat: "int", dc: 8 },
        success: { text: "你用一份数据详实的报告说服大家共渡难关，下个季度公司扭亏为盈。", effect: { mny: 2, int: 1 } },
        fail: { text: "降薪通知发出半小时，招聘网站上多了四十份新简历，全来自你公司。", effect: { mny: -1, spr: -2 } }
      },
      {
        label: "赌下轮融资",
        chance: 0.4,
        success: { text: "下周融资款到账，你把裁员名单折成纸飞机，从十八楼放飞了。", effect: { mny: 2, spr: 1 } },
        fail: { text: "投资方临阵反悔，你只好裁员，连那台陪你加班五年的咖啡机一起送走了。", effect: { mny: -1, spr: -2 } }
      }
    ]
  },
  {
    id: "t_startup_rank_bell",
    age: [28, 58],
    weight: 6,
    mood: "normal",
    major: true,
    scene: "stock exchange, bronze bell, trading floor, stock ticker screen, confetti, camera flashes, applause, celebration",
    text: "公司冲刺上市到了最后一关，明早九点半敲钟，今晚还有一轮问询要答。",
    when: { track: "startup", rank: [3, 3] },
    choices: [
      {
        label: "通宵答完问询",
        check: { stat: "int", dc: 10 },
        success: { text: "你答完第一百个问题时天刚好亮，九点半准时敲钟，从此成了上市公司老板。", effect: { mny: 4, spr: 2 }, set: { rankUp: 1 } },
        fail: { text: "第一百零一个问题把你问住了，敲钟推迟，订好的花篮全送给了楼下奶茶店。", effect: { spr: -2 } }
      },
      {
        label: "亮出财报底气",
        check: { stat: "mny", dc: 10 },
        success: { text: "财报漂亮得让问询提前结束，敲钟时你手一抖多敲了两下，股价也跟着多涨了两个点。", effect: { mny: 4, spr: 1 }, set: { rankUp: 1 } },
        fail: { text: "对方看完财报又追加了三个问题，上市排期往后挪了一年，你学会了说「不急」。", effect: { mny: -1, spr: -1 } }
      },
      {
        label: "求老天保佑",
        chance: 0.25,
        success: { text: "你对着公司门口的招财猫拜了三拜，第二天一切顺利，敲钟照片挂进了大堂。", effect: { mny: 3, spr: 2 }, set: { rankUp: 1 } },
        fail: { text: "招财猫的爪子当晚掉了，上市也真的黄了，你把它粘好供进了办公室。", effect: { spr: -2 } }
      },
      {
        label: "主动推迟上市",
        result: { text: "你决定再打磨两年，员工们长舒一口气，终于不用通宵改招股书了。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_startup_listed_stock",
    age: [28, 75],
    weight: 5,
    mood: "twist",
    text: "你在采访里打了个喷嚏，公司股价当天跌了三个点，股民在评论区祝你早日康复。",
    effect: { spr: -1 },
    when: { track: "startup", rank: [4, 5] }
  },
  {
    id: "t_startup_listed_report",
    age: [28, 75],
    weight: 5,
    mood: "normal",
    text: "财报发布会上你说了二十七次「赋能」，分析师把它做成了词云，比利润图还醒目。",
    when: { track: "startup", rank: [4, 4] }
  },
  {
    id: "t_startup_listed_boss",
    age: [28, 80],
    weight: 5,
    mood: "lucky",
    text: "小区保安远远就喊「{me}总好」，你下意识回头找了一圈，才想起这个总是你自己。",
    effect: { spr: 1 },
    when: { track: "startup", rank: [4, 5] }
  },
  {
    id: "t_startup_rank_richest",
    age: [35, 70],
    weight: 6,
    mood: "twist",
    text: "年度富豪榜下周公布，助理说你离榜首只差一次漂亮的收购。",
    when: { track: "startup", rank: [4, 4] },
    choices: [
      {
        label: "梭哈一次收购",
        check: { stat: "mny", dc: 12 },
        success: { text: "收购完成那天榜单刚好更新，你成了首富，老家村口连夜拉起了横幅。", effect: { mny: 5, spr: 2 }, set: { rankUp: 1 } },
        fail: { text: "收购谈崩了，身价缩水一大截，你在榜单上的名字掉到了需要翻页的位置。", effect: { mny: -3, spr: -1 } }
      },
      {
        label: "押注新赛道",
        check: { stat: "int", dc: 12 },
        success: { text: "你提前三年押中的新赛道突然爆发，市值一夜翻倍，你被迫接受了「首富」这个称呼。", effect: { mny: 5, int: 1 }, set: { rankUp: 1 } },
        fail: { text: "你押的新赛道成了旧赛道，发布会上只来了两家媒体和一只流浪猫。", effect: { mny: -2, spr: -1 } }
      },
      {
        label: "等对手犯错",
        chance: 0.2,
        success: { text: "榜首在直播里说错一句话，股价大跌，你躺在家里什么都没干就成了首富。", effect: { mny: 3, spr: 3 }, set: { rankUp: 1 } },
        fail: { text: "对手一整年都没犯错，你每天刷新闻刷出了颈椎病，榜单上还是第二。", effect: { str: -1, spr: -1 } }
      },
      {
        label: "不争了喝茶",
        result: { text: "你说钱够花就行，把助理拉来一起泡茶，那天下午公司股价居然涨了。", effect: { spr: 2 } }
      }
    ]
  },
  {
    id: "t_startup_richest_secret",
    age: [35, 90],
    weight: 6,
    mood: "twist",
    text: "记者问你成功的秘诀，你随口说了句「多喝热水」，第二天全网热水壶卖断了货。",
    effect: { spr: 1 },
    when: { track: "startup", rank: [5, 5] }
  },
  {
    id: "t_startup_richest_charity",
    age: [35, 90],
    weight: 5,
    mood: "lucky",
    text: "你捐了一座图书馆，揭牌那天发现门口把你的名字刻错了一个字，你决定将错就错。",
    effect: { spr: 1 },
    tags: ["有名气"],
    when: { track: "startup", rank: [5, 5] }
  },
  {
    id: "t_startup_richest_island",
    age: [35, 90],
    weight: 5,
    mood: "twist",
    text: "你买下一座私人小岛，上岛第一天才发现外卖不送，手机信号只有一格。",
    effect: { mny: -2, spr: -1 },
    when: { track: "startup", rank: [5, 5] }
  },
  {
    id: "t_startup_cash_crunch",
    age: [25, 75],
    weight: 2,
    mood: "crisis",
    text: "一笔贷款突然被抽走，资金链当场断裂，办公室贴满了封条，连咖啡机都没放过。",
    effect: { mny: -5, spr: -2 },
    tags: ["破产"],
    set: { rankUp: -2 },
    when: { track: "startup", rank: [3, 5] }
  },
  {
    id: "t_startup_partner_runs",
    age: [22, 70],
    weight: 2,
    mood: "crisis",
    text: "合伙人带着公司账上的钱消失了，只在你桌上留了张便利贴：「保重，勿念。」",
    effect: { mny: -3, spr: -2 },
    tags: ["被骗过"],
    set: { rankUp: -1 },
    when: { track: "startup", rank: [2, 5] }
  },
  {
    id: "t_startup_comeback",
    age: [26, 80],
    weight: 6,
    mood: "lucky",
    text: "破产两年后，你凭一张旧名片重新拉到了投资，当年的债主们排着队来入股。",
    effect: { mny: 3, spr: 2 },
    tags: ["东山再起"],
    untag: ["破产"],
    set: { rankUp: 1 },
    when: { track: "startup", rank: [1, 3], tags: ["破产"] }
  },
  {
    id: "t_startup_legend_alien",
    age: [18, 50],
    weight: 2,
    mood: "legend",
    chance: 0.05,
    text: "外星访问团路过你的摊位，尝了一口烤冷面，当场签下一万年的独家供货合同。",
    effect: { mny: 8, spr: 2 },
    when: { track: "startup", rank: [1, 2] }
  },
  {
    id: "t_startup_legend_moon",
    age: [40, 85],
    weight: 2,
    mood: "legend",
    chance: 0.05,
    text: "你公司的市值超过了月球的估值，董事会认真讨论了收购月亮的可行性，还成立了专项组。",
    effect: { mny: 6, spr: 2 },
    when: { track: "startup", rank: [4, 5] }
  }
];

// ../data/events/tracks-office.json
var tracks_office_default = [
  {
    id: "t_office_promote_regular",
    age: [18, 30],
    weight: 4,
    mood: "normal",
    repeat: true,
    text: "实习期满，转正答辩就在明天，你的 PPT 还停在封面那一页。",
    when: { track: "office", rank: [1, 1] },
    choices: [
      {
        label: "通宵赶完 PPT",
        check: { stat: "int", dc: 5 },
        success: { text: "你一夜做了四十页，评委翻到第三页就点头：「够了，很有诚意。」你顺利转正。", effect: { int: 1 }, set: { rankUp: 1 } },
        fail: { text: "你熬到凌晨五点睡着了，答辩时投影上只有一页「谢谢观看」。", effect: { spr: -1 }, tags: ["熬夜冠军"] }
      },
      {
        label: "嘴甜攻略评委",
        check: { stat: "chr", dc: 5 },
        success: { text: "你给每位评委都带了杯奶茶，还记准了各自的甜度，评委一致认为你很懂「用户思维」。", effect: { chr: 1 }, set: { rankUp: 1 } },
        fail: { text: "你把奶茶全递给了路过的保洁阿姨，真正的评委一口没喝到，转正延期。", effect: { spr: -1 } }
      },
      {
        label: "再实习半年",
        result: { text: "你主动申请延长实习，HR 夸你很有自知之明，工资照旧是三千块。", effect: { int: 1 } }
      }
    ]
  },
  {
    id: "t_office_promote_lead",
    age: [24, 40],
    weight: 4,
    mood: "twist",
    repeat: true,
    major: true,
    scene: "office, conference room, projector screen, presentation, whiteboard, laptop, city view, daylight",
    text: "小组长的位置空出来了，你要在全部门面前做一场述职答辩。",
    when: { track: "office", rank: [2, 2] },
    choices: [
      {
        label: "讲透业绩数据",
        check: { stat: "int", dc: 8 },
        success: { text: "你用三张图表讲清了全年业绩，总监边听边点头，散会就宣布你升任小组长。", effect: { int: 1 }, set: { rankUp: 1 } },
        fail: { text: "你的数据讲得太细，讲到第四十分钟，总监睡着了，醒来第一句是「散会」。", effect: { spr: -1 } }
      },
      {
        label: "讲个动人故事",
        check: { stat: "chr", dc: 8 },
        success: { text: "你把一年的加班讲成了励志大片，台下同事集体鼓掌，你当场升任组长。", effect: { chr: 1 }, set: { rankUp: 1 } },
        fail: { text: "你讲到动情处哽咽了，总监递来纸巾说「辛苦了」，转头把位置给了别人。", effect: { spr: -1 } }
      },
      {
        label: "推荐同事上",
        result: { text: "你把机会让给了同组的老员工，TA 请你吃了一个月午饭，逢人就夸你仗义。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_office_promote_director",
    age: [30, 50],
    weight: 3,
    mood: "normal",
    repeat: true,
    text: "部门总监跳槽了，老板让你和隔壁组长同台竞聘，谁赢谁上。",
    when: { track: "office", rank: [3, 3] },
    choices: [
      {
        label: "写份战略规划",
        check: { stat: "int", dc: 10 },
        success: { text: "你的三年规划写满了「破局」和「增长」，老板听完一拍桌子：「就你了！」你升任总监。", effect: { int: 1 }, set: { rankUp: 1 } },
        fail: { text: "你的规划太宏大，老板只问了一句「预算从哪来」，你当场陷入了沉思。", effect: { spr: -1 } }
      },
      {
        label: "奶茶拉拢人心",
        check: { stat: "chr", dc: 10 },
        success: { text: "你请各部门喝了三轮奶茶，投票时全员举手，你顺利坐上了总监的位子。", effect: { mny: -1 }, set: { rankUp: 1 } },
        fail: { text: "你的奶茶请了一圈，对手请的是火锅，你以三票之差落选。", effect: { mny: -1, spr: -1 } }
      },
      {
        label: "主动退出竞聘",
        result: { text: "你主动让贤，老板夸你格局大，奖励你三天带薪假，你用它整整睡了三天。", effect: { spr: 2 } }
      }
    ]
  },
  {
    id: "t_office_promote_ceo",
    age: [38, 60],
    weight: 2,
    mood: "lucky",
    repeat: true,
    major: true,
    scene: "boardroom, long table, office chair, skyscraper, cityscape, night, window, documents, dramatic lighting",
    text: "老 CEO 退休了，董事会把你叫进会议室，十二双眼睛等你讲完下一个十年。",
    when: { track: "office", rank: [4, 4] },
    choices: [
      {
        label: "讲宏大愿景",
        check: { stat: "int", dc: 12 },
        success: { text: "你讲到「十年后把分公司开到火星」，董事们沉默三秒，然后集体鼓掌。你成了 CEO。", effect: { int: 2 }, set: { rankUp: 1 } },
        fail: { text: "你讲完愿景，董事长温和地问：「下个季度的利润呢？」会议室安静得能听见空调。", effect: { spr: -2 } }
      },
      {
        label: "挨个私下喝茶",
        check: { stat: "chr", dc: 12 },
        success: { text: "你提前和每位董事喝了一壶茶，表决时全票通过，你搬进了顶楼办公室。", effect: { chr: 1 }, set: { rankUp: 1 } },
        fail: { text: "董事们私下一对口供，一致认为你「太会做人」，集体投了反对票。", effect: { spr: -2 } }
      },
      {
        label: "甘当二把手",
        result: { text: "你推荐了别人当 CEO，自己留任总监，从此不用背大锅，也不用上热搜。", effect: { spr: 2 } }
      }
    ]
  },
  {
    id: "t_office_layoff",
    age: [35, 45],
    weight: 3,
    mood: "crisis",
    text: "35 岁生日第二天，HR 约你喝咖啡聊「人生新阶段」，喝完你才发现，杯子和工位都得还。",
    effect: { spr: -2 },
    tags: ["失业"],
    when: { track: "office", rank: [2, 4] },
    set: { track: null }
  },
  {
    id: "t_office_scapegoat",
    age: [28, 55],
    weight: 4,
    mood: "crisis",
    text: "项目翻车，领导开会时深情地望着你：「这事你最清楚。」于是你清楚地背下了全部的锅，降了一级。",
    effect: { spr: -1 },
    when: { track: "office", rank: [3, 4] },
    set: { rankUp: -1 }
  },
  {
    id: "t_office_ai_replaced",
    age: [20, 50],
    weight: 3,
    mood: "twist",
    text: "公司上线了 AI 员工，它周报写得比你走心，饼画得比你圆，优化你之前还给你写了封感人的推荐信。",
    effect: { spr: -1 },
    tags: ["失业"],
    when: { track: "office", rank: [1, 3] },
    set: { track: null }
  },
  {
    id: "t_office_intern_tea",
    age: [18, 26],
    weight: 6,
    mood: "normal",
    text: "实习第一个月，你学会的核心技能是记住全组每个人的咖啡要几分糖。",
    when: { track: "office", rank: [1, 1] }
  },
  {
    id: "t_office_intern_ppt",
    age: [18, 28],
    weight: 6,
    mood: "twist",
    text: "你通宵做的 PPT 被领导当众表扬：「这个字体选得好。」内容一页都没看。",
    effect: { int: 1 },
    when: { track: "office", rank: [1, 1] }
  },
  {
    id: "t_office_kpi",
    age: [22, 45],
    weight: 6,
    mood: "crisis",
    text: "新季度 KPI 下来了，你算了算，想完成得先复制两个自己，当晚就掉了一把头发。",
    effect: { spr: -1 },
    tags: ["秃头"],
    when: { track: "office", rank: [2, 2] }
  },
  {
    id: "t_office_weekly_report",
    age: [22, 45],
    weight: 6,
    mood: "normal",
    text: "你的周报写满了「赋能」「抓手」「闭环」，领导读完很感动，但没看出你这周干了啥。",
    effect: { int: 1 },
    when: { track: "office", rank: [2, 3] }
  },
  {
    id: "t_office_toilet",
    age: [22, 45],
    weight: 5,
    mood: "lucky",
    text: "你坚持每天带薪如厕四十分钟，一年下来，在马桶上挣的钱够交半个月房租。",
    effect: { spr: 1 },
    tags: ["摸鱼大师"],
    when: { track: "office", rank: [2, 3] }
  },
  {
    id: "t_office_team_building",
    age: [20, 45],
    weight: 5,
    mood: "twist",
    text: "公司组织周末团建：徒步二十公里，主题叫「快乐奋斗」。",
    when: { track: "office", rank: [2, 3] },
    choices: [
      {
        label: "冲刺第一名",
        check: { stat: "str", dc: 6 },
        success: { text: "你第一个登顶，老板夸你有冲劲，顺手把下周的加班也派给了你。", effect: { str: 1 }, tags: ["卷王"] },
        fail: { text: "你爬到半山腰腿软，被同事轮流背下山，团建主题临时改成了「互帮互助」。", effect: { str: -1, chr: -1 } }
      },
      {
        label: "装病不去",
        chance: 0.5,
        success: { text: "你在家躺了两天，周一同事们走路一瘸一拐，只有你神清气爽。", effect: { spr: 2 }, tags: ["摸鱼大师"] },
        fail: { text: "HR 打电话慰问病情，你接电话时，背景里传出了游戏的胜利音效。", effect: { spr: -1 } }
      },
      {
        label: "负责拍照",
        result: { text: "你全程只负责拍照，修的图被老板转发了朋友圈，你被顺手调去管公司公众号。", effect: { chr: 1 } }
      }
    ]
  },
  {
    id: "t_office_client_revise",
    age: [20, 45],
    weight: 6,
    mood: "normal",
    text: "甲方第十八次退回方案，最新意见是：「要一种五彩斑斓的黑。」",
    when: { track: "office", rank: [2, 3] },
    choices: [
      {
        label: "认真研究配色",
        check: { stat: "int", dc: 7 },
        success: { text: "你调出一种黑里透光的颜色，甲方盯着看了很久，满意地说：「还是用第一版吧。」", effect: { int: 1 } },
        fail: { text: "你调到两眼发黑，甲方回复：「黑是黑了，斑斓呢？」", effect: { spr: -1 } }
      },
      {
        label: "第一版改名重发",
        chance: 0.5,
        success: { text: "你把第一版改了个文件名发过去，甲方秒回：「对！就是这个感觉！」", effect: { spr: 2 } },
        fail: { text: "甲方一眼认出这是第一版，要求在它的基础上再改十八次。", effect: { spr: -2 } }
      },
      {
        label: "约甲方喝咖啡",
        result: { text: "你约甲方喝了两小时咖啡，方案一个字没改，你多了个能一起吐槽老板的朋友。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_office_overtime",
    age: [20, 60],
    weight: 3,
    mood: "crisis",
    repeat: true,
    text: "又一个加班夜，保洁阿姨关灯前探头问你：「今天也住这儿？」",
    effect: { spr: -1 },
    tags: ["熬夜冠军"],
    when: { track: "office", rank: [1, 4] }
  },
  {
    id: "t_office_slacking",
    age: [20, 60],
    weight: 3,
    mood: "normal",
    repeat: true,
    text: "又一个平静的下午，你在工作群里秒回「收到」，手机上的消消乐又过了三关。",
    effect: { spr: 1 },
    when: { track: "office", rank: [1, 4] }
  },
  {
    id: "t_office_sandwich",
    age: [26, 50],
    weight: 6,
    mood: "crisis",
    text: "上面要结果，下面要加薪，你夹在中间，活成了一块被两头挤出奶油的夹心饼干。",
    effect: { spr: -1 },
    when: { track: "office", rank: [3, 3] }
  },
  {
    id: "t_office_draw_pie",
    age: [26, 50],
    weight: 5,
    mood: "normal",
    text: "季度末全组士气低迷，下属们看你的眼神，像在看一张过期的饼。",
    when: { track: "office", rank: [3, 3] },
    choices: [
      {
        label: "画张更大的饼",
        check: { stat: "chr", dc: 7 },
        success: { text: "你描绘了「明年上市，人人财务自由」的蓝图，下属们听得两眼放光，连夜冲完了指标。", effect: { chr: 1 } },
        fail: { text: "你的饼画得太大，下属当场掏出计算器，算出要实现它得先活到两百岁。", effect: { spr: -1 } }
      },
      {
        label: "自掏腰包请客",
        result: { text: "你自掏腰包请全组吃了顿烤肉，饼没画成，肉是真的，士气回升了整整两周。", effect: { mny: -1, spr: 1 } }
      },
      {
        label: "带头集体摸鱼",
        chance: 0.4,
        success: { text: "你带全组摸鱼了一下午，第二天大家精神焕发，季度指标居然超额完成。", effect: { spr: 2 }, tags: ["摸鱼大师"] },
        fail: { text: "你们集体摸鱼时，总监正好路过，全组被要求每人补写一千字反思。", effect: { spr: -2 } }
      }
    ]
  },
  {
    id: "t_office_meetings",
    age: [30, 60],
    weight: 6,
    mood: "twist",
    text: "你一天连开十一个会，回家想跟家人说句话，张嘴只发出了「对齐一下」的气音。",
    effect: { str: -1 },
    when: { track: "office", rank: [4, 4] }
  },
  {
    id: "t_office_year_bonus",
    age: [30, 60],
    weight: 5,
    mood: "lucky",
    text: "你拿到了人生最大的一笔年终奖，十分钟后收到邮件：明年的 KPI 翻三倍。",
    effect: { mny: 2, spr: -1 },
    when: { track: "office", rank: [4, 4] }
  },
  {
    id: "t_office_ceo_forum",
    age: [38, 65],
    weight: 6,
    mood: "twist",
    text: "你在匿名职场论坛刷到一篇吐槽老板的万字长文，写得太好了，点完赞才发现骂的是你。",
    effect: { spr: -1 },
    when: { track: "office", rank: [5, 5] }
  },
  {
    id: "t_office_ceo_letter",
    age: [38, 65],
    weight: 5,
    mood: "twist",
    text: "你亲自起草裁员全员信，写到「我们终将在更高处重逢」时自己先哭了，被网友评为年度分手文学。",
    when: { track: "office", rank: [5, 5] }
  },
  {
    id: "t_office_legend_founder",
    age: [20, 50],
    weight: 3,
    mood: "legend",
    chance: 0.05,
    text: "你在电梯里跟扫地大爷吐槽了半小时公司，第二天才知道大爷是退休的创始人，你被连夜破格提拔。",
    effect: { spr: 2 },
    when: { track: "office", rank: [1, 4] },
    set: { rankUp: 1 }
  },
  {
    id: "t_office_legend_four_day",
    age: [38, 65],
    weight: 3,
    mood: "legend",
    chance: 0.05,
    text: "你推行四天工作制，公司利润反而翻了一倍，你被写进管理学教材的「反常识」章节。",
    effect: { mny: 3, spr: 3 },
    tags: ["有名气"],
    when: { track: "office", rank: [5, 5] }
  }
];

// ../data/events/tracks-civil.json
var tracks_civil_default = [
  {
    id: "t_civil_rank2",
    age: [22, 35],
    weight: 7,
    mood: "normal",
    text: "试用期满，你要参加转正答辩，评委席正中坐着的，是你上周在食堂插过队的那位。",
    when: { track: "civil", rank: [1, 1] },
    choices: [
      {
        label: "背熟所有文件",
        check: { stat: "int", dc: 5 },
        success: { text: "你把单位章程倒背如流，评委听得频频点头，当场转正，你成了铁饭碗本碗。", effect: { int: 1 }, set: { rankUp: 1 } },
        fail: { text: "你背到第三条卡了壳，镇定地补了一句「以上」，评委请你明年再来。", effect: { spr: -1 } }
      },
      {
        label: "先为插队道歉",
        check: { stat: "spr", dc: 5 },
        success: { text: "你诚恳地为插队道歉，评委哈哈大笑，夸你「心态稳，端得住饭碗」，当场转正。", effect: { spr: 1 }, set: { rankUp: 1 } },
        fail: { text: "评委一脸茫然：「哪次插队？」你这才发现认错了人，会场安静得能听见空调声。", effect: { spr: -1 } }
      },
      {
        label: "假装不认识",
        result: { text: "你全程淡定，评委也全程淡定，答辩平平无奇，结果写着「待定」。" }
      }
    ]
  },
  {
    id: "t_civil_rank3",
    age: [26, 45],
    weight: 7,
    mood: "twist",
    major: true,
    scene: "office, indoors, conference table, projector screen, documents, thermos, ceiling light, window",
    text: "科室要挑人牵头年度重点项目，所有人都低下了头，只有你还在慢悠悠地吹保温杯。",
    when: { track: "civil", rank: [2, 2] },
    choices: [
      {
        label: "举手接下",
        check: { stat: "int", dc: 7 },
        success: { text: "你带着项目熬了三个月，汇报一次通过，从此成了单位里谁都绕不开的业务骨干。", effect: { int: 1 }, set: { rankUp: 1 } },
        fail: { text: "汇报那天投影仪罢工，你对着白墙讲了四十分钟，领导说「想法很好，下次再说」。", effect: { spr: -2 } }
      },
      {
        label: "继续淡定吹茶",
        check: { stat: "spr", dc: 7 },
        success: { text: "你吹茶的样子太从容，领导认定你胸有成竹，项目连同升职一起落到了你头上。", effect: { spr: 1 }, set: { rankUp: 1 } },
        fail: { text: "你吹得太用力，枸杞溅了领导一脸，会议提前结束，项目交给了别人。", effect: { spr: -1 } }
      },
      {
        label: "推荐对面同事",
        result: { text: "你热情推荐了对面工位的同事，TA 至今每次见到你都欲言又止。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_civil_rank4",
    age: [32, 55],
    weight: 7,
    mood: "normal",
    text: "老科长退休前要挑一个接班人，TA 把你叫进办公室，慢慢泡了一壶茶。",
    when: { track: "civil", rank: [3, 3] },
    choices: [
      {
        label: "当场表决心",
        check: { stat: "spr", dc: 9 },
        success: { text: "你表态声音洪亮，窗外的鸽子都被震飞了，老科长当场把科室钥匙交到了你手里。", effect: { spr: 1 }, set: { rankUp: 1 } },
        fail: { text: "你说得太激动打翻了茶壶，老科长默默擦干桌子，把交接名单改成了别人。", effect: { spr: -2 } }
      },
      {
        label: "汇报十年数据",
        check: { stat: "int", dc: 9 },
        success: { text: "你把十年数据张口就来，精确到小数点后两位，老科长满意地把位子让给了你。", effect: { int: 1 }, set: { rankUp: 1 } },
        fail: { text: "你报错了一个数，老科长替你改正后叹了口气：「再沉淀沉淀。」", effect: { spr: -1 } }
      },
      {
        label: "只管喝茶",
        result: { text: "你一言不发喝完一整壶，老科长夸你「沉得住气」，然后又给你续了一壶。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_civil_rank5",
    age: [45, 62],
    weight: 7,
    mood: "lucky",
    major: true,
    scene: "ginkgo tree, autumn, falling leaves, courtyard, podium, certificate, bouquet, day",
    text: "单位评选「元老功勋」，候选人只剩两位：你，和院里那棵比单位还老的银杏树。",
    when: { track: "civil", rank: [4, 4] },
    choices: [
      {
        label: "发表获奖感言",
        check: { stat: "spr", dc: 11 },
        success: { text: "你从入职讲到退休规划，全场起立鼓掌，从此你被尊称为单位活化石。", effect: { spr: 2 }, set: { rankUp: 1 }, next: { delay: 2, id: "t_civil_fossil_museum" } },
        fail: { text: "你讲到一半忘了词，银杏恰好落叶满地，众人一致把奖投给了树。", effect: { spr: -2 } }
      },
      {
        label: "背单位编年史",
        check: { stat: "int", dc: 11 },
        success: { text: "你背出单位三十年大事记，连哪年换过几个灯泡都记得，评委当场认证你是活化石。", effect: { int: 2 }, set: { rankUp: 1 }, next: { delay: 2, id: "t_civil_fossil_museum" } },
        fail: { text: "你把两任老领导的任期记反了，台下两位当事人同时咳嗽了一声。", effect: { spr: -1 } }
      },
      {
        label: "把票投给树",
        result: { text: "银杏树获得了表彰，你获得了「谦虚」的口碑，外加一盆银杏盆景。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_civil_fossil_museum",
    age: [0, 220],
    mood: "lucky",
    queued: true,
    text: "单位把你的工位挂牌成「重点保护工位」，新来的同事排着队跟你的保温杯合影。",
    effect: { spr: 2 },
    when: { track: "civil", rank: [5, 5] }
  },
  {
    id: "t_civil_cup_lost",
    age: [26, 65],
    weight: 3,
    mood: "crisis",
    text: "你用了十年的保温杯丢了，枸杞撒了一地，工作灵力也跟着散了，你被调去看守资料室。",
    effect: { spr: -2 },
    when: { track: "civil", rank: [2, 5] },
    set: { rankUp: -1 }
  },
  {
    id: "t_civil_quit",
    age: [23, 50],
    weight: 3,
    mood: "twist",
    text: "单位的日子太松弛，某天上班时，你发现自己能听见绿萝生长的声音，心里有点慌。",
    when: { track: "civil", rank: [1, 3] },
    choices: [
      {
        label: "辞职去摆摊",
        result: { text: "你辞职摆起了夜宵摊，开张第一晚就被老同事包了场，大家说「还是你懂我们」。", effect: { spr: 1 }, set: { track: "startup" } }
      },
      {
        label: "辞职回家补觉",
        result: { text: "领导挽留了你三次，第四次你交了辞职信，回家整整补了一个月的觉。", effect: { spr: 2 }, set: { track: null } }
      },
      {
        label: "再坚持一下",
        chance: 0.5,
        success: { text: "你又坚持了一周，发现绿萝开花了，忽然觉得这样的日子也挺好。", effect: { spr: 2 } },
        fail: { text: "你梦见自己变成了一盆绿萝，醒来发现仍在工位上，同事正在给你浇水。", effect: { spr: -1 } }
      }
    ]
  },
  {
    id: "t_civil_material",
    age: [22, 40],
    weight: 6,
    mood: "twist",
    text: "你写的第一份材料被领导改了十七遍，最后定稿和你的初稿一字不差。",
    effect: { int: 1 },
    when: { track: "civil", rank: [1, 1] }
  },
  {
    id: "t_civil_nickname",
    age: [22, 40],
    weight: 6,
    mood: "normal",
    text: "入职三个月，全单位都管你叫「小那个谁」，连比你晚来一个月的保安也这么叫。",
    when: { track: "civil", rank: [1, 1] }
  },
  {
    id: "t_civil_canteen",
    age: [22, 60],
    weight: 3,
    mood: "normal",
    repeat: true,
    text: "单位食堂周三供应红烧肉，你又一次精准踩中了打饭阿姨手不抖的那三秒。",
    effect: { spr: 1 },
    when: { track: "civil", rank: [1, 3] }
  },
  {
    id: "t_civil_dinner",
    age: [22, 35],
    weight: 5,
    mood: "normal",
    text: "科室聚餐，领导举杯说「年轻人说两句」，全桌的目光齐刷刷落在了你身上。",
    when: { track: "civil", rank: [1, 1] },
    choices: [
      {
        label: "即兴致辞",
        check: { stat: "spr", dc: 6 },
        success: { text: "你从天气讲到单位愿景，领导连说三个「好」，当晚你就被拉进了科室小群。", effect: { spr: 2 } },
        fail: { text: "你一紧张开口就是「感谢各位家长」，这个称呼在科室里流传了整整三年。", effect: { spr: -1 }, tags: ["显眼包"] }
      },
      {
        label: "挨个敬一圈",
        chance: 0.5,
        success: { text: "你敬完一圈，记住了全科室的名字和忌口，被评为年度「最懂事新人」。", effect: { spr: 1 } },
        fail: { text: "你敬到第三位就上了头，拉着领导聊了半小时当年的高考志愿。", effect: { spr: -1 } }
      },
      {
        label: "都在茶里了",
        result: { text: "你举起茶杯说「都在茶里了」，领导很欣赏，觉得你很有养生的天赋。", effect: { spr: 1 }, tags: ["养生达人"] }
      }
    ]
  },
  {
    id: "t_civil_goji",
    age: [24, 70],
    weight: 3,
    mood: "normal",
    repeat: true,
    text: "你的保温杯里泡着枸杞、红枣和菊花，同事说这杯东西比你的工位还稳定。",
    effect: { str: 1 },
    tags: ["养生达人"],
    when: { track: "civil", rank: [2, 5] }
  },
  {
    id: "t_civil_blind_date",
    age: [24, 40],
    weight: 5,
    mood: "lucky",
    text: "端上铁饭碗后，你在相亲市场身价暴涨，公园里三位阿姨为了你的联系方式排起了号。",
    effect: { spr: 1 },
    when: { track: "civil", rank: [2, 3], love: ["single", "divorced"] }
  },
  {
    id: "t_civil_early_sleep",
    age: [24, 60],
    weight: 5,
    mood: "lucky",
    text: "你五点半准时下班，九点半准时睡觉，体检报告上的指标一年比一年年轻。",
    effect: { str: 1 },
    tags: ["早睡早起"],
    when: { track: "civil", rank: [2, 3] }
  },
  {
    id: "t_civil_forms",
    age: [26, 58],
    weight: 5,
    mood: "twist",
    text: "你今年填了三百张表，其中一张表专门用来统计大家今年一共填了多少张表。",
    when: { track: "civil", rank: [2, 4] }
  },
  {
    id: "t_civil_summary",
    age: [28, 58],
    weight: 6,
    mood: "normal",
    text: "年底你连夜赶出五份总结：年度、季度、月度、个人，外加一份总结的总结。",
    effect: { int: 1, spr: -1 },
    when: { track: "civil", rank: [3, 4] }
  },
  {
    id: "t_civil_inspection",
    age: [28, 58],
    weight: 5,
    mood: "crisis",
    text: "明天上级来检查，科室的绿植全枯了，档案柜里还住着一窝老鼠。",
    when: { track: "civil", rank: [3, 4] },
    choices: [
      {
        label: "连夜整理档案",
        check: { stat: "int", dc: 7 },
        success: { text: "你通宵把档案按年份、颜色和厚度排好，检查组叹为观止，当场记了一笔表扬。", effect: { int: 1, spr: 1 } },
        fail: { text: "你整理到凌晨睡着了，检查组推门进来时，你正趴在档案上打呼噜。", effect: { spr: -1 } }
      },
      {
        label: "买假绿植充数",
        chance: 0.5,
        success: { text: "假绿植以假乱真，检查组夸科室「生机勃勃」，临走还要了花店地址。", effect: { spr: 1 } },
        fail: { text: "检查组组长伸手摸了摸叶子，沉默片刻，在本子上写下「注重形式」。", effect: { spr: -2 } }
      },
      {
        label: "给老鼠建档",
        result: { text: "你给老鼠们挨个编号建档，检查组夸你「台账细致到了每一个生命」。", effect: { int: 1 } }
      }
    ]
  },
  {
    id: "t_civil_meeting",
    age: [35, 62],
    weight: 6,
    mood: "twist",
    text: "你一天开了七个会，最后一个会的议题是「如何减少开会」，开了三个小时。",
    effect: { spr: -1 },
    when: { track: "civil", rank: [4, 4] }
  },
  {
    id: "t_civil_sign",
    age: [35, 62],
    weight: 5,
    mood: "lucky",
    text: "你每天签字两百次，签名已经练成了一笔画，书法协会特意来请你当评委。",
    when: { track: "civil", rank: [4, 4] }
  },
  {
    id: "t_civil_party",
    age: [35, 62],
    weight: 5,
    mood: "normal",
    text: "单位年会，每个科室必须出一个节目，下属们齐刷刷看向了你。",
    when: { track: "civil", rank: [4, 4] },
    choices: [
      {
        label: "亲自领唱",
        check: { stat: "spr", dc: 8 },
        success: { text: "你一开嗓全场跟着打拍子，科室节目拿了一等奖，奖品是一箱抽纸。", effect: { spr: 2 } },
        fail: { text: "你起调太高，唱到副歌全场替你着急，音响师悄悄把伴奏调大了。", effect: { spr: -1 }, tags: ["显眼包"] }
      },
      {
        label: "表演签名速写",
        result: { text: "你十秒签完五十个名，台下掌声雷动，隔壁科室当场想借你去签收快递。", effect: { spr: 1 } }
      },
      {
        label: "让新人顶上",
        chance: 0.5,
        success: { text: "新人上台跳了段街舞一夜爆红，你因「知人善任」被全单位通报表扬。", effect: { spr: 1 } },
        fail: { text: "新人紧张得在台上背起了单位章程，背了整整十分钟，没人敢鼓掌。", effect: { spr: -1 } }
      }
    ]
  },
  {
    id: "t_civil_five_leaders",
    age: [46, 80],
    weight: 6,
    mood: "normal",
    text: "你见证了五任领导更迭，新领导上任第一天，先来你桌前请教食堂哪个窗口最香。",
    effect: { spr: 1 },
    when: { track: "civil", rank: [5, 5] }
  },
  {
    id: "t_civil_cat",
    age: [46, 80],
    weight: 6,
    mood: "lucky",
    text: "单位的猫都认识你，每天准时蹲在你的工位上等你，打卡比你还准时。",
    effect: { spr: 1 },
    when: { track: "civil", rank: [5, 5] }
  },
  {
    id: "t_civil_legend_recipe",
    age: [22, 65],
    weight: 2,
    mood: "legend",
    chance: 0.05,
    text: "食堂阿姨退休前把你拉进后厨，关上门，郑重地把红烧肉的独门秘方传给了你。",
    effect: { spr: 4, str: 2 },
    when: { track: "civil", rank: [1, 5] }
  },
  {
    id: "t_civil_legend_guide",
    age: [30, 70],
    weight: 2,
    mood: "legend",
    chance: 0.05,
    text: "你在档案室最深处翻出一本泛黄的《摸鱼宝典》，扉页上的署名竟然是你自己。",
    effect: { spr: 3, int: 2 },
    tags: ["摸鱼大师"],
    when: { track: "civil", rank: [3, 5] }
  }
];

// ../data/events/tracks-slacker.json
var tracks_slacker_default = [
  {
    id: "t_slacker_up_1",
    age: [18, 45],
    weight: 7,
    mood: "twist",
    text: "你在家躺了三年，你妈放话：再不出门，明天就把无线网密码改了。",
    when: { track: "slacker", rank: [1, 1] },
    choices: [
      {
        label: "出门遛个弯",
        check: { stat: "spr", dc: 5 },
        success: { text: "你走下楼，发现小区里早有一群和你一样的闲人，他们热情地收你当了街溜子。", effect: { spr: 1 }, set: { rankUp: 1 } },
        fail: { text: "你刚到楼下就被阳光晃了一眼，以为世界末日到了，转身回屋又躺了一周。", effect: { spr: -1 } }
      },
      {
        label: "混进广场舞队",
        chance: 0.5,
        success: { text: "你跟着广场舞队绕小区跳了一圈，阿姨们一致封你为本小区头号街溜子。", effect: { spr: 2 }, set: { rankUp: 1 } },
        fail: { text: "领舞阿姨把你拉到了C位，你当场社死，连夜逃回了家。", effect: { spr: -2 } }
      },
      {
        label: "假装在线办公",
        result: { text: "你对着电脑一脸严肃，你妈信了，还端来一碗汤。你趁机看完了一整季电视剧。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_slacker_up_2",
    age: [22, 55],
    weight: 6,
    mood: "lucky",
    text: "公园湖边，一位老钓鱼佬把鱼竿递给你：「年轻人，想不想见识真正的躺平？」",
    when: { track: "slacker", rank: [2, 2] },
    choices: [
      {
        label: "接过鱼竿",
        check: { stat: "spr", dc: 7 },
        success: { text: "你在湖边坐了八小时，一条鱼没钓到，却感到前所未有的宁静。老人点头：你出师了。", effect: { spr: 2 }, tags: ["钓鱼佬"], set: { rankUp: 1 } },
        fail: { text: "你坐了十分钟就开始刷手机，老人叹了口气收回鱼竿，说你的心还不够空。", effect: { spr: -1 } }
      },
      {
        label: "帮老人守钓位",
        chance: 0.4,
        success: { text: "老人说鱼竿不要钱，只要你帮忙守着钓位。你守着守着，就成了资深钓鱼佬。", effect: { spr: 1 }, tags: ["钓鱼佬"], set: { rankUp: 1 } },
        fail: { text: "你守了一下午，老人回来发现钓位被你睡成了一个人形坑，默默换了个地方。", effect: { spr: -1 } }
      },
      {
        label: "回棋摊看棋",
        result: { text: "你回棋摊继续观战，大爷们夸你看棋的水平又涨了，下棋的水平没涨。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_slacker_up_3",
    age: [28, 65],
    weight: 6,
    mood: "twist",
    major: true,
    scene: "mountain, bamboo forest, wooden hut, mist, stream, tea set, morning",
    text: "你在鱼塘边坐了十年，忽然觉得城市太吵，连鱼都开始嫌你话多。",
    when: { track: "slacker", rank: [3, 3] },
    choices: [
      {
        label: "收拾行囊进山",
        check: { stat: "spr", dc: 9 },
        success: { text: "你在山里搭了间木屋，不带手机。三个月后下山买盐，被路人当成了世外高人。", effect: { spr: 3, mny: -1 }, set: { rankUp: 1 } },
        fail: { text: "进山第三天，你因为没信号点不了外卖，灰溜溜下了山，鱼塘老板笑了一整年。", effect: { spr: -2 } }
      },
      {
        label: "在阳台隐居",
        chance: 0.35,
        success: { text: "你把阳台种成了竹林，宣布隐居。邻居送饭从不敲门，你成了全城离市中心最近的隐士。", effect: { spr: 2 }, set: { rankUp: 1 } },
        fail: { text: "你在阳台隐居了一天，物业以违规搭建为由，把竹子全收走了。", effect: { spr: -1, mny: -1 } }
      },
      {
        label: "再钓十年",
        result: { text: "你决定再钓十年，鱼塘老板感动得给你的年卡打了八折。", effect: { mny: 1 } }
      }
    ]
  },
  {
    id: "t_slacker_up_4",
    age: [35, 80],
    weight: 5,
    mood: "legend",
    major: true,
    scene: "flock of pigeons, mountain temple, hammock, sunrise, mist, sacred light, stone steps",
    text: "你在山中躺了二十年。某天清晨，全城的鸽子飞到你门前，排成了一个「躺」字。",
    when: { track: "slacker", rank: [4, 4] },
    choices: [
      {
        label: "躺着接受朝拜",
        check: { stat: "spr", dc: 11 },
        success: { text: "你翻了个身就算还礼，鸽子们感动得咕咕直叫。从此世间多了一位躺平宗师。", effect: { spr: 4 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "你一紧张坐了起来，鸽子们以为你要开始内卷，一哄而散，门口留下一地纪念品。", effect: { spr: -2 } }
      },
      {
        label: "撒把米当回礼",
        chance: 0.4,
        success: { text: "鸽子们吃完米抹了抹嘴，合力衔来一块木匾，上书四个大字：躺平宗师。", effect: { spr: 3 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "米刚撒出去，就被路过的野猪吃光了。鸽子们失望地飞走了，野猪留了下来。", effect: { spr: -1 } }
      },
      {
        label: "翻身面朝墙",
        result: { text: "你翻身面朝墙继续睡。鸽子们觉得你境界太高，不敢打扰，默默飞走了。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_slacker_cut_off",
    age: [18, 45],
    weight: 4,
    mood: "crisis",
    text: "爸妈宣布断粮，第二天一早把你和简历一起塞进出租车，司机直接开到了写字楼。",
    when: { track: "slacker", rank: [1, 2] },
    effect: { spr: -2, mny: 1 },
    set: { track: "office" }
  },
  {
    id: "t_slacker_blind_date",
    age: [22, 50],
    weight: 5,
    mood: "crisis",
    text: "七大姑给你安排了相亲，放话你今天不去，就把你躺床上的照片做成红包封面。",
    when: { track: "slacker", rank: [1, 3], love: ["single"] },
    choices: [
      {
        label: "穿睡衣赴约",
        check: { stat: "spr", dc: 7 },
        success: { text: "对方也穿着睡衣来了。你们聊了三小时怎么躺最舒服，相见恨晚。", effect: { spr: 2 }, set: { love: "dating" } },
        fail: { text: "对方看了一眼你的睡衣，起身买单走人，顺手把你那份也付了。", effect: { spr: -1 }, tags: ["相亲困难户"] }
      },
      {
        label: "假装发烧",
        chance: 0.5,
        success: { text: "你演得太像，七大姑连夜给你炖了锅鸡汤，相亲改期到了明年。", effect: { spr: 1 } },
        fail: { text: "七大姑带着体温计上门，测完三十六度五，当场押你出门。你迟到两小时，被骂到现在。", effect: { spr: -2 }, tags: ["相亲困难户"] }
      },
      {
        label: "乖乖去相亲",
        result: { text: "你准时到场，全程只说了三句话：「嗯」「还行」「我先走了」。", tags: ["相亲困难户"] }
      }
    ]
  },
  {
    id: "t_slacker_lottery",
    age: [20, 80],
    weight: 2,
    mood: "twist",
    text: "你随手买的彩票中了头奖，亲戚连夜帮你注册了公司，你被迫当上老板，再没睡过懒觉。",
    when: { track: "slacker", rank: [2, 5] },
    effect: { mny: 4, spr: -2 },
    tags: ["彩票中奖"],
    set: { track: "startup" }
  },
  {
    id: "t_slacker_takeout",
    age: [16, 45],
    weight: 3,
    repeat: true,
    text: "你又点了外卖，小哥熟练地把餐挂上门把手，顺手帮你把门口的垃圾也带走了。",
    when: { track: "slacker", rank: [1, 1] },
    effect: { mny: -1 }
  },
  {
    id: "t_slacker_e_pickle",
    age: [16, 45],
    weight: 6,
    text: "你为了找一部下饭的电子榨菜翻了两小时，选好时饭已经凉透，你就着凉饭看完了。",
    when: { track: "slacker", rank: [1, 1] },
    effect: { spr: 1 }
  },
  {
    id: "t_slacker_upside_down",
    age: [16, 45],
    weight: 6,
    text: "你的作息彻底颠倒，凌晨四点起床吃早饭，正好和楼下晨练的大爷打了个招呼。",
    when: { track: "slacker", rank: [1, 2] },
    effect: { str: -1 },
    tags: ["熬夜冠军"]
  },
  {
    id: "t_slacker_relatives",
    age: [18, 45],
    weight: 6,
    mood: "twist",
    text: "过年回家，亲戚们围坐一圈，齐声问你：「最近在忙什么？」",
    when: { track: "slacker", rank: [1, 2] },
    choices: [
      {
        label: "说自己在创业",
        check: { stat: "int", dc: 6 },
        success: { text: "你说在做「睡眠体验评测」，亲戚们听不懂但觉得很厉害，红包多给了一份。", effect: { mny: 1 } },
        fail: { text: "二舅追问营收，你报出了外卖的月花费，全场陷入了长久的沉默。", effect: { spr: -1 } }
      },
      {
        label: "说自己在修行",
        chance: 0.4,
        success: { text: "亲戚们被你严肃的表情镇住，没人敢再问，你安心吃完了一整盘饺子。", effect: { spr: 2 } },
        fail: { text: "大姨说她认识一位大师，当场替你约了下周的相亲。", effect: { spr: -1 } }
      },
      {
        label: "埋头吃饭",
        result: { text: "你一言不发吃完三碗饭，亲戚们转头去问表弟了，你松了口气。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_slacker_chess_watch",
    age: [18, 70],
    weight: 3,
    repeat: true,
    text: "你在公园棋摊边看了一下午，指点了十二次，被下棋的大爷赶走了三次。",
    when: { track: "slacker", rank: [2, 3] },
    effect: { spr: 1 }
  },
  {
    id: "t_slacker_construction",
    age: [18, 70],
    weight: 6,
    text: "你在工地围栏外看挖掘机挖了一整天坑，工头以为你是监理，给你递了瓶水。",
    when: { track: "slacker", rank: [2, 2] },
    effect: { spr: 1 }
  },
  {
    id: "t_slacker_skunked",
    age: [22, 75],
    weight: 6,
    text: "你钓了一整天，空军。回家路上去菜市场买了两条鱼，拍照发进钓友群说是自己钓的。",
    when: { track: "slacker", rank: [3, 3] },
    tags: ["钓鱼佬"]
  },
  {
    id: "t_slacker_stare_fish",
    age: [22, 80],
    weight: 5,
    text: "你和一条鲤鱼隔着水面对视了半小时，谁也没让步。最后鱼游走了，你觉得自己赢了。",
    when: { track: "slacker", rank: [3, 4] },
    effect: { spr: 1 }
  },
  {
    id: "t_slacker_pond_owner",
    age: [22, 75],
    weight: 5,
    mood: "lucky",
    text: "鱼塘老板认识你太久了，眼看你空军十年，偷偷往你的钓位里放了两条鱼。",
    when: { track: "slacker", rank: [3, 3] },
    effect: { spr: 2 }
  },
  {
    id: "t_slacker_fishing_rival",
    age: [22, 75],
    weight: 5,
    text: "隔壁钓位来了个装备豪华的新手，一小时钓了五条，还回头冲你笑了一下。",
    when: { track: "slacker", rank: [3, 4] },
    choices: [
      {
        label: "挪到新手旁边",
        chance: 0.5,
        success: { text: "你挪过去十分钟就上了一条大鱼，新手的笑容当场凝固。", effect: { spr: 2 } },
        fail: { text: "你刚挪过去，鱼全游到了你原来的位置。新手又冲你笑了一下。", effect: { spr: -1 } }
      },
      {
        label: "比谁坐得更久",
        check: { stat: "spr", dc: 7 },
        success: { text: "新手坐到天黑就撑不住走了，你又坐了三小时，守住了钓鱼佬的尊严。", effect: { spr: 1 }, tags: ["钓鱼佬"] },
        fail: { text: "你坐着坐着睡着了，醒来鱼竿已被鱼拖进湖里，是新手帮你捞了回来。", effect: { spr: -1, mny: -1 } }
      },
      {
        label: "淡定收竿",
        result: { text: "你告诉自己钓的是心情，然后在回家路上又买了一根新鱼竿。", effect: { mny: -1 } }
      }
    ]
  },
  {
    id: "t_slacker_no_phone",
    age: [28, 85],
    weight: 6,
    text: "你三年没碰手机，下山时发现大家都在扫码付款，你从兜里掏出了一把硬币。",
    when: { track: "slacker", rank: [4, 4] },
    effect: { mny: -1 }
  },
  {
    id: "t_slacker_mountain_life",
    age: [28, 85],
    weight: 6,
    text: "你在山里种菜、挑水、晒太阳，一年只说了十句话，其中八句是对鸡说的。",
    when: { track: "slacker", rank: [4, 4] },
    effect: { str: 1, mny: -1 },
    tags: ["早睡早起"]
  },
  {
    id: "t_slacker_mistaken_master",
    age: [28, 99],
    weight: 5,
    mood: "twist",
    text: "登山客把你当成世外高人，跪求人生真谛。你说了句「困了」，对方当场顿悟下了山。",
    when: { track: "slacker", rank: [4, 5] },
    effect: { spr: 1, chr: 1 }
  },
  {
    id: "t_slacker_teach_class",
    age: [35, 99],
    weight: 6,
    text: "你开班教人躺平，学费全免，结业考试是在床上躺满八小时，一年下来没人能毕业。",
    when: { track: "slacker", rank: [5, 5] },
    effect: { spr: 1 }
  },
  {
    id: "t_slacker_philosophy",
    age: [35, 99],
    weight: 5,
    mood: "lucky",
    text: "有位教授把你写进哲学论文，题目叫《论不动的力量》。你听说后，翻了个身。",
    when: { track: "slacker", rank: [5, 5] },
    effect: { spr: 1 },
    tags: ["有名气"]
  },
  {
    id: "t_slacker_legend_still",
    age: [16, 45],
    weight: 2,
    mood: "legend",
    chance: 0.05,
    text: "科学家来测量后宣布：你的躺姿是人类最省能量的状态，当场给你发了一笔科研经费。",
    when: { track: "slacker", rank: [1, 2] },
    effect: { mny: 4, spr: 3 },
    tags: ["有名气"]
  },
  {
    id: "t_slacker_legend_goldfish",
    age: [22, 99],
    weight: 2,
    mood: "legend",
    chance: 0.05,
    text: "你钓上一条会说话的金鱼，它说能实现一个愿望。你想了想：「别吵，我在钓鱼。」",
    when: { track: "slacker", rank: [3, 5] },
    effect: { spr: 4, lif: 8 }
  }
];

// ../data/events/tracks-cuisine.json
var tracks_cuisine_default = [
  {
    id: "t_cuisine_up_1",
    age: [18, 42],
    weight: 7,
    mood: "normal",
    text: "后厨灶台前热浪扑面，老板指着十口并排的铁锅问你：今天能不能独立掌勺？",
    when: { track: "cuisine", rank: [1, 1] },
    choices: [
      {
        label: "双手颠勺硬扛",
        check: { stat: "str", dc: 5 },
        success: { text: "你一抖手腕把锅里的火颠出三米高，食客们鼓着掌下单，你正式出师摆起夜宵摊。", effect: { str: 1, mny: 1 }, set: { rankUp: 1 } },
        fail: { text: "你第一勺就把蛋炒饭颠进了抽油烟机里，老板默默递给你一块抹布。", effect: { spr: -1 } }
      },
      {
        label: "研发秘制蘸料",
        check: { stat: "int", dc: 6 },
        success: { text: "你拿芝麻酱、折耳根和黑胡椒调出一种神秘蘸水，路人蘸鞋底都觉得香，你升为夜宵摊神。", effect: { int: 1, mny: 1 }, set: { rankUp: 1 } },
        fail: { text: "那碗蘸水闻起来像刚拖完地的消毒水，连后厨的苍蝇都连夜搬家了。", effect: { spr: -1 } }
      },
      {
        label: "先帮忙洗两年盘子",
        result: { text: "你稳扎稳打洗盘子削土豆，指力练得能捏碎核桃，老板夸你基本功真稳。", effect: { str: 1 } }
      }
    ]
  },
  {
    id: "t_cuisine_up_2",
    age: [22, 50],
    weight: 7,
    mood: "twist",
    major: true,
    scene: "night market, wok, flames, steam, red lantern, wooden counter, street food, crowd, night",
    text: "你的夜宵摊天天排长队，隔壁写字楼的白领宁可请假也要来抢最后一份炒粉。",
    when: { track: "cuisine", rank: [2, 2] },
    choices: [
      {
        label: "盘下临街小店",
        check: { stat: "mny", dc: 6 },
        success: { text: "你盘下巷口那间老铺面，挂上「每日只做三桌」的木牌，顺利晋升私房主理人。", effect: { mny: 1, spr: 1 }, set: { rankUp: 1 } },
        fail: { text: "房租押一付三抽干了你的流动资金，你只好推着小车继续在风里颠勺。", effect: { mny: -1, spr: -1 } }
      },
      {
        label: "拍成下饭系列",
        check: { stat: "chr", dc: 7 },
        success: { text: "你边炒菜边讲人生哲学，视频火遍全网，小店还没装修好，预约已经排到了年底。", effect: { chr: 1, spr: 1 }, tags: ["网红"], set: { rankUp: 1 } },
        fail: { text: "镜头刚好拍到你把锅铲掉进桶里，评论区齐刷：「这才是生活的味道」。", effect: { spr: -1 } }
      },
      {
        label: "守着流动摊位",
        result: { text: "你说自由比门店值钱，继续推车出摊，食客们跟着你的定位满城跑。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_cuisine_up_3",
    age: [26, 58],
    weight: 6,
    mood: "lucky",
    text: "一档美食评审栏目悄悄派来匿名试吃员，听说对方吃遍全球，舌头比化验室还刁。",
    when: { track: "cuisine", rank: [3, 3] },
    choices: [
      {
        label: "端出看家硬菜",
        check: { stat: "str", dc: 9 },
        success: { text: "对方咬下第一口就摘下墨镜问你师承何处，一周后你收到食神评委会的聘书。", effect: { spr: 2 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "那天灶台火候差了半秒，试吃员礼貌地写了句「很有家常感」，没再回头。", effect: { spr: -1 } }
      },
      {
        label: "上一道怪味实验菜",
        chance: 0.4,
        success: { text: "冰镇辣条配奶油浓汤竟撞出奇妙层次，评委当场落泪，直接请你去做特邀评委。", effect: { int: 1, spr: 2 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "试吃员吃完沉默十分钟，默默把餐巾叠成一只千纸鹤，提前离席了。", effect: { spr: -2 } }
      },
      {
        label: "照常给普通客人上菜",
        result: { text: "你没区别对待任何人，给每个人都多加了一勺汤，评审没选你，但熟客更爱你了。", effect: { spr: 1, mny: 1 } }
      }
    ]
  },
  {
    id: "t_cuisine_up_4",
    age: [34, 72],
    weight: 6,
    mood: "legend",
    major: true,
    scene: "banquet table, porcelain bowls, steam rising, warm lamp, spice jars, chef coat, quiet kitchen, evening",
    text: "国际美食榜单邀请你执笔终极菜单，据说哪怕只是一碗白粥，都要写出全新的定义。",
    when: { track: "cuisine", rank: [4, 4] },
    choices: [
      {
        label: "拿最普通的食材破题",
        check: { stat: "int", dc: 11 },
        success: { text: "你用一颗大白菜做出七重口感，全场评委起立致敬，世人称你为「味觉造物主」。", effect: { int: 2, spr: 3 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "白菜火候老了半分，主评委温和地说「火气还差一点」，你遗憾错失榜单。", effect: { spr: -2 } }
      },
      {
        label: "靠肌肉记忆盲炒",
        check: { stat: "str", dc: 11 },
        success: { text: "你蒙上眼睛凭锅气和油声落盐，成品惊艳四座，就此封神成为味觉造物主。", effect: { str: 2, spr: 3 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "蒙眼时你不小心把白糖当成盐撒了两勺，全场品味了一场甜味麻婆豆腐。", effect: { spr: -2 } }
      },
      {
        label: "留下来喝口汤",
        result: { text: "你把比赛用的高汤盛出来和后厨小弟分着喝了，觉得不参赛也挺香。", effect: { spr: 2 } }
      }
    ]
  },
  {
    id: "t_cuisine_talent_nuke",
    age: [18, 65],
    weight: 8,
    mood: "twist",
    text: "你发挥「厨房核爆研发者」本色，做出的「液氮麻婆豆腐」端上桌时碗还在微微发光，食客吃完发誓看见了人生走马灯。",
    effect: { int: 1, spr: 2 },
    tags: ["显眼包"],
    when: { track: "cuisine", talents: ["test-kitchen"] }
  },
  {
    id: "t_cuisine_talent_iron",
    age: [18, 70],
    weight: 8,
    mood: "lucky",
    text: "整条美食街没人敢试的新品「微辣地狱牛油锅」，前面三个勇士直接叫了救护车，只有你凭借「铁胃达人」喝完两碗汤，还问老板能不能加份面。",
    effect: { str: 2, spr: 1 },
    when: { track: "cuisine", talents: ["iron-stomach"] }
  },
  {
    id: "t_cuisine_nuke_fire",
    age: [18, 45],
    weight: 6,
    mood: "crisis",
    text: "你试着用高压锅炖绿豆汤，十五分钟后厨房发出一声沉闷的巨响，天花板上粘满了绿豆沙。",
    effect: { spr: -1, mny: -1 },
    when: { track: "cuisine", rank: [1, 2] }
  },
  {
    id: "t_cuisine_fire_drill",
    age: [18, 50],
    weight: 5,
    mood: "twist",
    text: "消防队的出警车又一次准时停在你的厨房门口。队长下车熟练地问：「今天炒什么，给大伙留两份？」",
    effect: { spr: 1 },
    when: { track: "cuisine", rank: [1, 3], tags: ["摇锅学徒"] }
  },
  {
    id: "t_cuisine_recipe_secret",
    age: [18, 60],
    weight: 3,
    mood: "normal",
    repeat: true,
    text: "你又在夜宵摊试出一道怪菜：臭豆腐配冰激凌，路人一边骂一边排队买光了存货。",
    effect: { mny: 1, spr: 1 },
    when: { track: "cuisine", rank: [1, 3] }
  },
  {
    id: "t_cuisine_alley_cat",
    age: [20, 75],
    weight: 3,
    mood: "lucky",
    repeat: true,
    text: "每次收摊你都给巷口的流浪猫留块鸡架，久而久之，整条街的小猫都准时来替你看摊。",
    effect: { spr: 1 },
    when: { track: "cuisine", rank: [2, 5] }
  },
  {
    id: "t_cuisine_smoke_arms",
    age: [18, 55],
    weight: 6,
    mood: "normal",
    text: "常年颠三十斤大铁勺，你的右手肱二头肌比健身教练还扎实，连拧矿泉水瓶盖都不敢太用力。",
    effect: { str: 1 },
    when: { track: "cuisine", rank: [1, 3] }
  },
  {
    id: "t_cuisine_takeout_note",
    age: [20, 55],
    weight: 6,
    mood: "normal",
    text: "一位加班的程序员在订单备注里写了三百字失恋故事，你多加了两个荷包蛋，顺手回了一张安慰便签。",
    effect: { spr: 2 },
    when: { track: "cuisine", rank: [2, 3] }
  },
  {
    id: "t_cuisine_dark_alchemy",
    age: [20, 60],
    weight: 6,
    mood: "twist",
    text: "你决定在菜单上推出一项胆大包天的限时盲盒菜品，食材全凭当晚冰箱里剩下什么。",
    when: { track: "cuisine", rank: [2, 4] },
    choices: [
      {
        label: "先自己尝一口",
        check: { stat: "str", dc: 7 },
        success: { text: "你的铁胃扛住了全部排列组合，筛选出三道绝味爆款，食客抢着预订下周盲盒。", effect: { str: 1, mny: 2 } },
        fail: { text: "你试完第一口就躺在厨房地板上看了半小时天花板，连夜把菜单改回蛋炒饭。", effect: { str: -1, spr: -1 } }
      },
      {
        label: "起个高大上法语名",
        check: { stat: "chr", dc: 7 },
        success: { text: "一盘草莓酱拌油条起名「红颜脆酥」，价格翻了五倍还卖到断货。", effect: { mny: 2, chr: 1 } },
        fail: { text: "有位留法食客当场念出了你的拼写错误，全店空气安静了十秒。", effect: { spr: -1 } }
      },
      {
        label: "老老实实写清配料",
        result: { text: "你写明「榴莲烤茄子配蒜蓉」，居然意外圈了一批硬核铁粉。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_cuisine_investor",
    age: [25, 60],
    weight: 4,
    mood: "twist",
    text: "连锁餐饮集团看中你的独门配方，提出用五百万买断，顺便让你进董事会当老板。",
    when: { track: "cuisine", rank: [3, 4] },
    choices: [
      {
        label: "拿钱转身创业",
        result: { text: "你签下协议创立了自己的预制夜宵品牌，从后厨直接杀进资本市场。", effect: { mny: 3 }, set: { track: "startup", rank: 3 } }
      },
      {
        label: "绝不卖配方",
        result: { text: "你端走锅铲说「手艺留在锅里才有魂」，集团总裁临走偷偷打包了两份炒河粉。", effect: { spr: 2 } }
      }
    ]
  },
  {
    id: "t_cuisine_viral_video",
    age: [20, 55],
    weight: 3,
    mood: "twist",
    text: "你对着镜头试吃自己做的「香菜柠檬煮小龙虾」，视频单日播放破千万，经纪公司带着合同堵在厨房门口。",
    when: { track: "cuisine", rank: [2, 4] },
    choices: [
      {
        label: "干脆出道当美食主播",
        result: { text: "你把围裙一脱签了约，成了吃播界最会颠勺的当红艺人。", effect: { chr: 1, mny: 2 }, tags: ["网红"], set: { track: "showbiz", rank: 3 } }
      },
      {
        label: "只留下来管好灶台",
        result: { text: "你拒绝了经纪人，只给来探店的粉丝多加一勺蒜蓉辣酱。", effect: { spr: 2 } }
      }
    ]
  },
  {
    id: "t_cuisine_inspector",
    age: [22, 60],
    weight: 4,
    mood: "crisis",
    text: "有人匿名举报你的厨房经常冒紫色烟雾。你解释那是紫甘蓝炒蓝莓，检查组依然暂时封了灶台。",
    effect: { spr: -1, mny: -1 },
    when: { track: "cuisine", rank: [2, 4] },
    set: { rankUp: -1 }
  },
  {
    id: "t_cuisine_michelin_secret",
    age: [30, 75],
    weight: 6,
    mood: "lucky",
    text: "当上评委后你学会了孤身潜入街边苍蝇馆子试吃，为了不被老板认出来，每次都假装在填快递单。",
    effect: { spr: 1, mny: -1 },
    when: { track: "cuisine", rank: [4, 5] }
  },
  {
    id: "t_cuisine_taste_loss",
    age: [35, 75],
    weight: 4,
    mood: "crisis",
    text: "连续一周每天试吃三十道菜，你的舌头短暂罢工，喝白开水都觉得有股淡淡的孜然味。",
    effect: { str: -1, spr: -1 },
    when: { track: "cuisine", rank: [4, 5] }
  },
  {
    id: "t_cuisine_creator_menu",
    age: [36, 95],
    weight: 6,
    mood: "lucky",
    text: "你发明了一道需要配合特定音乐吃的菜，服务员上菜时会先递给食客一副降噪耳机。",
    effect: { spr: 2, mny: 2 },
    when: { track: "cuisine", rank: [5, 5] }
  },
  {
    id: "t_cuisine_creator_apprentice",
    age: [40, 95],
    weight: 6,
    mood: "normal",
    text: "世界各地的年轻厨师慕名来拜师，你给他们的第一课是：先帮楼下老王把今天这车土豆削了。",
    effect: { spr: 1 },
    when: { track: "cuisine", rank: [5, 5] }
  },
  {
    id: "t_cuisine_legend_soup",
    age: [24, 80],
    weight: 2,
    mood: "legend",
    chance: 0.05,
    text: "一位失忆二十年的老人喝了一口你熬的酸辣汤，突然想起了初恋家的门牌号，含泪给你送来一块金字招牌。",
    effect: { spr: 4, mny: 2 },
    tags: ["有名气"],
    when: { track: "cuisine", rank: [2, 5] }
  },
  {
    id: "t_cuisine_legend_capsule",
    age: [30, 95],
    weight: 2,
    mood: "legend",
    chance: 0.05,
    text: "宇航局把你的秘制辣椒酱列入太空食谱，新闻播出那天，楼下烧烤摊排起了两公里长队。",
    effect: { int: 2, mny: 3, spr: 3 },
    tags: ["有名气"],
    when: { track: "cuisine", rank: [3, 5] }
  }
];

// ../data/events/tracks-mystic.json
var tracks_mystic_default = [
  {
    id: "t_mystic_up_1",
    age: [18, 45],
    weight: 7,
    mood: "normal",
    text: "天桥的风吹得帆布招牌猎猎作响，今天过路的年轻人都在低头刷手机，你决定换个更现代的揽客路数。",
    when: { track: "mystic", rank: [1, 1] },
    choices: [
      {
        label: "摆个二维码算每日运势",
        check: { stat: "chr", dc: 5 },
        success: { text: "你把测字摊搬进直播间，靠精准吐槽打工人周一状态爆火，升级成了赛博神算。", effect: { chr: 1, mny: 1 }, tags: ["网红"], set: { rankUp: 1 } },
        fail: { text: "你在直播间连算错五个人的星座，弹幕全是「主播你自己先算一卦吧」。", effect: { spr: -1 } }
      },
      {
        label: "靠鞋底磨损冷读路人",
        check: { stat: "int", dc: 6 },
        success: { text: "你只看一眼来人的黑眼圈和工牌，三句话说中对方昨晚刚被退回方案，路人当场转了九十九块。", effect: { int: 1, mny: 1 }, set: { rankUp: 1 } },
        fail: { text: "你猜对方刚失恋，对方摘下墨镜说「我是来催收摊位费的」。", effect: { mny: -1 } }
      },
      {
        label: "先顺便兼职贴手机膜",
        result: { text: "贴膜一张十五，看相附赠。没算准几个人，但贴膜手艺全市第一。", effect: { mny: 1 } }
      }
    ]
  },
  {
    id: "t_mystic_up_2",
    age: [22, 55],
    weight: 7,
    mood: "twist",
    major: true,
    scene: "modern office, glass desk, potted bamboo, monitor, neon sign, tarot cards, warm lamp, evening",
    text: "科技园一家总出线上事故的创业公司找上门，老板压低声音问你能不能去看看机房风水。",
    when: { track: "mystic", rank: [2, 2] },
    choices: [
      {
        label: "给服务器机柜换个朝向",
        check: { stat: "int", dc: 7 },
        success: { text: "你顺便帮他们把缠在一起的网线和堵住的散热孔理顺了，系统整月零故障，你一战封为工位风水师。", effect: { int: 1, mny: 2 }, set: { rankUp: 1 } },
        fail: { text: "你动机柜时不小心踢掉了主电源，全公司网页当场 404，你连夜扛着卦盘溜了。", effect: { spr: -1, mny: -1 } }
      },
      {
        label: "摆一只开光机械键盘",
        check: { stat: "chr", dc: 7 },
        success: { text: "你贴了张「Bug 退散」符纸在键盘上，全组程序员士气暴涨当晚修完漏洞，老板当场给你发了顾问聘书。", effect: { chr: 1, spr: 2 }, set: { rankUp: 1 } },
        fail: { text: "符纸胶水漏进轴体里，把回车键粘死了，程序员追着你跑了三条街。", effect: { spr: -2 } }
      },
      {
        label: "劝老板先把工资发了",
        result: { text: "你说「欠薪最破财气」，老板红着脸去财务签了字，员工们在走廊里悄悄给你竖起大拇指。", effect: { spr: 2 } }
      }
    ]
  },
  {
    id: "t_mystic_up_3",
    age: [28, 60],
    weight: 6,
    mood: "lucky",
    text: "某知名商场开业前夜一直下雨，甲方和十家媒体盯着你，请你选一个能放晴的剪彩吉时。",
    when: { track: "mystic", rank: [3, 3] },
    choices: [
      {
        label: "仔细分析风云图再掐指",
        check: { stat: "int", dc: 9 },
        success: { text: "你偷看了三家气象台的超短临预报，精准挑出下午两点十五分。彩带刚剪完太阳破云而出，江湖尊你为民间活神仙。", effect: { int: 1, mny: 2 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "两点十五分不仅没停雨，还刮飞了主背景板，甲方沉默地递给你一把雨伞。", effect: { spr: -2 } }
      },
      {
        label: "凭气场镇住甲方",
        check: { stat: "chr", dc: 9 },
        success: { text: "你说「雨是财水，越大越旺」，全商场跟着淋雨鼓掌，次日客流破纪录，你成了民间活神仙。", effect: { chr: 2, spr: 1 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "主持人顺着你的话说完，舞台音响进水发出一声刺耳的啸叫。", effect: { spr: -2 } }
      },
      {
        label: "老实建议搭雨棚",
        result: { text: "你建议先搭个防雨棚再剪彩，结果仪式顺顺利利，大家都说「大师实在」。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_mystic_up_4",
    age: [35, 78],
    weight: 6,
    mood: "legend",
    major: true,
    scene: "teahouse courtyard, bamboo scroll, star chart, brass compass, lantern, twilight mist, quiet desk",
    text: "门前排队排到了巷口，连电视台和大学心理学教授都同时登门，请你揭开「百算百中」的真正法门。",
    when: { track: "mystic", rank: [4, 4] },
    choices: [
      {
        label: "说出一句高深莫测的真话",
        check: { stat: "chr", dc: 11 },
        success: { text: "你端起茶杯说「世事无非人心二字，喝口热水罢」，全场沉默三秒后爆发掌声，你受封「天机掌柜」。", effect: { chr: 2, spr: 3 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "你一时走神说成了「先加个微信吧」，观众面面相觑，觉得商业气息有点重。", effect: { spr: -2 } }
      },
      {
        label: "展示十年整理的民间大数据",
        check: { stat: "int", dc: 11 },
        success: { text: "你翻出记满三千条街坊规律的笔记本，教授看完惊叹「这是社会学奇迹」，江湖依然奉你为天机掌柜。", effect: { int: 3, spr: 2 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "本子上有一半记的是菜市场猪肉降价日，教授怀疑你在敷衍。", effect: { spr: -2 } }
      },
      {
        label: "挂出休息牌子去喝早茶",
        result: { text: "你锁门去吃虾饺，门外的人反而更相信你已经看透红尘。", effect: { spr: 2 } }
      }
    ]
  },
  {
    id: "t_mystic_cat_love",
    age: [18, 60],
    weight: 6,
    mood: "twist",
    text: "一位姑娘抱来一只胖橘猫请你算它今年的桃花运。你端详猫爪三秒：「向东三百米，今晚别关窗。」第二天她真拎着水果来还愿了。",
    effect: { mny: 1, spr: 1 },
    when: { track: "mystic", rank: [1, 3] }
  },
  {
    id: "t_mystic_mousepad",
    age: [20, 55],
    weight: 3,
    mood: "normal",
    repeat: true,
    text: "你顺手在网店上架了九块九包邮的「需求一次性通过鼠标垫」，本月销量又破了一万单。",
    effect: { mny: 1 },
    when: { track: "mystic", rank: [2, 4] }
  },
  {
    id: "t_mystic_cold_read",
    age: [18, 65],
    weight: 6,
    mood: "lucky",
    text: "因为看人太准，你每次和人聊天都能准确猜中对方刚想辞职还是刚吃撑，朋友们都不敢在你面前叹气。",
    effect: { int: 1 },
    when: { track: "mystic", anyTags: ["善察人心", "发疯文学"] }
  },
  {
    id: "t_mystic_client_zodiac",
    age: [20, 55],
    weight: 6,
    mood: "normal",
    text: "一位客户问你「下周投哪支股票能发财」，你叹气说「水逆退散后再买」，顺手救了他免于追高被套。",
    effect: { spr: 1 },
    when: { track: "mystic", rank: [2, 4] }
  },
  {
    id: "t_mystic_office_desk",
    age: [24, 65],
    weight: 6,
    mood: "twist",
    text: "某大厂总监花重金请你去调工位，你看了看表，把他的显示器往左挪了五厘米——刚好避开领导巡逻的视野盲区，总监感动得当场加钱。",
    effect: { mny: 2, spr: 1 },
    tags: ["摸鱼大师"],
    when: { track: "mystic", rank: [3, 4] }
  },
  {
    id: "t_mystic_antifraud",
    age: [20, 65],
    weight: 5,
    mood: "crisis",
    text: "反诈宣传周民警来你摊位前转了两圈，你立刻把招牌翻过来，露出了背面早准备好的「免费心理疏导」。",
    choices: [
      {
        label: "给大爷大妈科普防骗术",
        check: { stat: "chr", dc: 6 },
        success: { text: "你现身说法拆解了十几种伪玄学骗局，派出所给你颁了一面「反诈宣传大使」锦旗。", effect: { spr: 2, chr: 1 } },
        fail: { text: "你讲得太像真的了，下面听课的大爷反而当场问你卖不卖保命符。", effect: { spr: -1 } }
      },
      {
        label: "老实收摊配合登记",
        result: { text: "民警查完确认你只收五块钱茶水费，叮嘱你别搞封建迷信就走了。", effect: { int: 1 } }
      }
    ],
    when: { track: "mystic", rank: [1, 3] }
  },
  {
    id: "t_mystic_fortune_cookie",
    age: [20, 75],
    weight: 3,
    mood: "normal",
    repeat: true,
    text: "每天都有迷茫的年轻人来问前程，你总结出百试百灵的三句诀：「放宽心」「早点睡」「多喝水」。",
    effect: { spr: 1 },
    when: { track: "mystic", rank: [3, 5] }
  },
  {
    id: "t_mystic_rain_umbrella",
    age: [22, 70],
    weight: 5,
    mood: "lucky",
    text: "你出门随口劝保安大哥带把伞，两小时后全城突发暴雨。从此保安每次见你进门都给你敬个礼。",
    effect: { chr: 1, spr: 1 },
    when: { track: "mystic", rank: [2, 5] }
  },
  {
    id: "t_mystic_startup_shift",
    age: [24, 58],
    weight: 3,
    mood: "twist",
    text: "你设计的「赛博转运手串」和开光香薰在年轻人里卖断了货，投资人连夜找你做消费品牌。",
    when: { track: "mystic", rank: [2, 4] },
    choices: [
      {
        label: "干脆下海开文创公司",
        result: { text: "你把卦摊升级成国风生活方式品牌，直接站上了创业路演舞台。", effect: { mny: 3 }, set: { track: "startup", rank: 3 } }
      },
      {
        label: "还是江湖算卦自在",
        result: { text: "你说「公司要写周报，这犯了我的忌讳」，优雅拒绝了投资人。", effect: { spr: 2 } }
      }
    ]
  },
  {
    id: "t_mystic_exposed",
    age: [24, 70],
    weight: 3,
    mood: "crisis",
    text: "一位较真的理工科博士带了个随机骰子来踢馆，连掷十次把你逼出了一头汗，你的名望小幅受挫。",
    effect: { chr: -1, spr: -1 },
    when: { track: "mystic", rank: [2, 4] },
    set: { rankUp: -1 }
  },
  {
    id: "t_mystic_celebrity_dog",
    age: [28, 75],
    weight: 6,
    mood: "twist",
    text: "一位豪门太太坐豪车来找你，只为了问她家吉娃娃「为什么昨天冲西南方向叫了三声」。你回答「可能看见快递员了」，她惊呼大师一语破的。",
    effect: { mny: 2 },
    when: { track: "mystic", rank: [4, 5] }
  },
  {
    id: "t_mystic_textbook",
    age: [38, 95],
    weight: 6,
    mood: "normal",
    text: "大学心理学系把你年轻时在天桥下的话术编进了《沟通与安慰心理学》选修课，学生们都来找你签名。",
    effect: { int: 1, spr: 1 },
    when: { track: "mystic", rank: [5, 5] }
  },
  {
    id: "t_mystic_quiet_tea",
    age: [38, 95],
    weight: 6,
    mood: "lucky",
    text: "现在你每天只在院里喝两壶茶，不管谁来问事，你都指指门口那只晒太阳的猫，问完大家居然全都自己想通了。",
    effect: { spr: 2 },
    when: { track: "mystic", rank: [5, 5] }
  },
  {
    id: "t_mystic_legend_cultivator",
    age: [25, 85],
    weight: 2,
    mood: "legend",
    chance: 0.05,
    text: "一个真能御剑飞行的老道士慕名来踢馆，和你喝茶聊了三小时天，临走叹气：「你身上一丁点灵气都没有，怎么算得比老夫还准？」",
    effect: { chr: 3, spr: 3, int: 2 },
    tags: ["有名气"],
    when: { track: "mystic", rank: [3, 5] }
  },
  {
    id: "t_mystic_legend_lost_ring",
    age: [20, 75],
    weight: 2,
    mood: "legend",
    chance: 0.05,
    text: "你在街角随手指了指「往北走三百步」，不仅帮人找回了丢失三十年的婚戒，还意外帮派出所顺手抓了一个躲在胡同里的惯偷。",
    effect: { mny: 2, spr: 3 },
    tags: ["有名气"],
    when: { track: "mystic", rank: [1, 5] }
  }
];

// ../data/events/tracks-maker.json
var tracks_maker_default = [
  {
    id: "t_maker_up_1",
    age: [16, 40],
    weight: 7,
    mood: "normal",
    text: "你把整条街坏掉的电饭煲、遥控器和收音机全拆了一遍，垃圾桶边堆出了半人高的零件山。",
    when: { track: "maker", rank: [1, 1] },
    choices: [
      {
        label: "给老式风扇装个变频芯片",
        check: { stat: "int", dc: 5 },
        success: { text: "这台老风扇不仅能调出自然海风，还附带小夜灯，街坊封你为维修铺鬼才。", effect: { int: 1, mny: 1 }, set: { rankUp: 1 } },
        fail: { text: "风扇通电后转得像螺旋桨，差点拖着茶几起飞，邻居默默拔掉了插头。", effect: { spr: -1 } }
      },
      {
        label: "拿多余零件拼小玩具",
        chance: 0.5,
        success: { text: "你用废电机做出一只会自动抢沙发的机器小狗，巷口维修铺老板当场收你入伙。", effect: { spr: 1, mny: 1 }, set: { rankUp: 1 } },
        fail: { text: "小狗装好后只会原地转圈，并且转了三秒就自己散成了零件。", effect: { spr: -1 } }
      },
      {
        label: "先背熟电路图再下手",
        result: { text: "你老老实实研读完三本旧维修手册，再也没把收音机修成电蚊拍。", effect: { int: 1 } }
      }
    ]
  },
  {
    id: "t_maker_up_2",
    age: [20, 50],
    weight: 7,
    mood: "twist",
    major: true,
    scene: "garage workshop, wooden workbench, lathe, soldering iron, gears, blueprints, warm lamp, evening",
    text: "常规家电修得太腻了，你决定动手搓一件全网都没见过、但看起来极度严肃的奇葩发明。",
    when: { track: "maker", rank: [2, 2] },
    choices: [
      {
        label: "手搓「自动防赖床弹射枕头」",
        check: { stat: "int", dc: 7 },
        success: { text: "试机视频三天播放破千万，弹幕全在求购，你一跃成为知名无用发明家。", effect: { int: 1, chr: 1 }, tags: ["网红"], set: { rankUp: 1 } },
        fail: { text: "弹簧调得太猛，把测试用的假人直接弹进了对面阳台的晾衣架里。", effect: { mny: -1, spr: -1 } }
      },
      {
        label: "给大爷爆改买菜三轮车",
        check: { stat: "str", dc: 7 },
        success: { text: "三轮车自带恒温菜篮和坡道辅助，全城媒体都来拍，你成了红遍全网的无用发明家。", effect: { str: 1, spr: 2 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "车子倒挡装反了，大爷一踩电门倒着进了菜市场，被保安拦了下来。", effect: { spr: -1 } }
      },
      {
        label: "继续踏实修小区家电",
        result: { text: "你拒绝花哨，专注替整栋楼修空调，夏天全楼的人都把你当亲人。", effect: { mny: 1, spr: 1 } }
      }
    ]
  },
  {
    id: "t_maker_up_3",
    age: [25, 58],
    weight: 6,
    mood: "lucky",
    text: "一所科研机构遇到一个冷门非标机械难题，市面上的供应商全报天价，有人把你的视频转给了项目组。",
    when: { track: "maker", rank: [3, 3] },
    choices: [
      {
        label: "在车库连夜磨出替代件",
        check: { stat: "int", dc: 9 },
        success: { text: "你用旧自行车链条和铝块手搓出高精度机构，测试一次过，正式晋升民间机械师。", effect: { int: 2, mny: 2 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "零件精度差了两丝，装上去发出拖拉机的轰鸣，项目组礼貌谢过送你一袋橘子。", effect: { spr: -1 } }
      },
      {
        label: "动手硬焊一台土制工装",
        check: { stat: "str", dc: 9 },
        success: { text: "焊花飞溅三天三夜，机器居然比进口货还耐用，你受封民间机械师。", effect: { str: 1, mny: 2 }, set: { rankUp: 1 } },
        fail: { text: "焊到一半手一抖，把两条支架焊成了一个无法拆卸的莫比乌斯环。", effect: { spr: -2 } }
      },
      {
        label: "只给对方寄几颗备用螺丝",
        result: { text: "你婉拒了大工程，只寄了盒珍藏螺丝过去，对方居然真的用它修好了。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "t_maker_up_4",
    age: [32, 75],
    weight: 6,
    mood: "legend",
    major: true,
    scene: "craft workshop, wooden mechanical computer, gears, precision brass tools, blueprints, sunlight, dust motes",
    text: "你耗时五年，打算完全不用现代芯片，只靠木头齿轮与发条手搓出一台能跑小游戏的机械计算机。",
    when: { track: "maker", rank: [4, 4] },
    choices: [
      {
        label: "通宵校准最后三千枚齿轮",
        check: { stat: "int", dc: 11 },
        success: { text: "摇动摇柄的那一刻，木块屏幕上真的跳出了贪吃蛇。科技界沸腾，尊你为「赛博鲁班」。", effect: { int: 3, spr: 3 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "齿轮咬合到第八百步卡住了，整台木头机器发出一声叹息，吐出一颗螺丝。", effect: { spr: -2 } }
      },
      {
        label: "全靠手感微调榫卯公差",
        check: { stat: "str", dc: 11 },
        success: { text: "你用砂纸凭手感打磨七天七夜，计算机顺滑运转起来，世人封你「赛博鲁班」。", effect: { str: 2, spr: 3 }, tags: ["有名气"], set: { rankUp: 1 } },
        fail: { text: "南方梅雨季来了，木头胀了半毫米，你的计算机决定放个暑假。", effect: { spr: -2 } }
      },
      {
        label: "先做个缩小版木头时钟",
        result: { text: "计算机先放一放，缩小版木头时钟滴答走得极稳，送给了老伴当纪念。", effect: { spr: 2 } }
      }
    ]
  },
  {
    id: "t_maker_remote_callback",
    age: [16, 65],
    weight: 9,
    mood: "lucky",
    text: "你在抽屉角落翻出当年拆电视遥控器多出来的那三个小零件，惊觉它们的尺寸竟然严丝合缝地卡进了你新发明的核心传动轴里。",
    effect: { int: 2, spr: 2 },
    when: { track: "maker", anyTags: ["手痒拆家"] }
  },
  {
    id: "t_maker_screw_box",
    age: [18, 70],
    weight: 8,
    mood: "lucky",
    text: "那只「万能螺丝收容所」铁饼干盒已经传成了行业传说。有外国工程师来你工作室参观，对着那盒杂牌螺丝拍了四十张特写。",
    effect: { mny: 1, spr: 2 },
    when: { track: "maker", anyTags: ["修理能手"] }
  },
  {
    id: "t_maker_cat_armor",
    age: [20, 55],
    weight: 6,
    mood: "twist",
    text: "为了防止家里猫踩键盘乱删文件，你手搓了一套亚克力联动防猫装甲。猫盯着研究了五分钟，按下了插线板总开关。",
    effect: { spr: 1 },
    when: { track: "maker", rank: [2, 4] }
  },
  {
    id: "t_maker_pancake_bike",
    age: [20, 55],
    weight: 3,
    mood: "normal",
    repeat: true,
    text: "你又在旧货市场淘回一堆报废打印机，拆出步进电机做了个「自动翻煎饼臂」，每天早饭省了五分钟。",
    effect: { int: 1, spr: 1 },
    when: { track: "maker", rank: [1, 3] }
  },
  {
    id: "t_maker_drone_delivery",
    age: [22, 65],
    weight: 6,
    mood: "twist",
    text: "你造的四轴竹编无人机试飞成功，顺手帮楼下大爷把两斤大葱直接吊上了六楼阳台，物业立刻跑来取经。",
    effect: { spr: 1, mny: 1 },
    when: { track: "maker", rank: [3, 4] }
  },
  {
    id: "t_maker_repair_cassette",
    age: [18, 60],
    weight: 6,
    mood: "lucky",
    text: "一位老人捧着生锈的随身听来修，说里面卡着已故爱人的录音磁带。你熬夜用牙签和铜片救活了它，老人哭着塞给你一个大红包。",
    effect: { spr: 2, mny: 1 },
    when: { track: "maker", rank: [2, 3] }
  },
  {
    id: "t_maker_keyboard_mod",
    age: [18, 55],
    weight: 3,
    mood: "normal",
    repeat: true,
    text: "你给一把老机械键盘换了定制弹簧，打字声像雨打芭蕉，隔壁邻居听了半小时居然跑来订了一把。",
    effect: { mny: 1 },
    when: { track: "maker", rank: [1, 4] }
  },
  {
    id: "t_maker_startup_buyout",
    age: [24, 58],
    weight: 3,
    mood: "twist",
    text: "你的车库发明突然收到硬科技基金的天使轮邀约，对方开价一千万让你把专利量产。",
    when: { track: "maker", rank: [3, 4] },
    choices: [
      {
        label: "拿投资建厂量产",
        result: { text: "你走出车库租下厂房，成了硬科技赛道最会拧螺丝的创始人。", effect: { mny: 3 }, set: { track: "startup", rank: 3 } }
      },
      {
        label: "就爱待在工作台前",
        result: { text: "你说「当老板天天开会会生锈的」，转身回去打磨你的铜齿轮了。", effect: { spr: 2 } }
      }
    ]
  },
  {
    id: "t_maker_blow_fuse",
    age: [18, 55],
    weight: 4,
    mood: "crisis",
    text: "测试自制点焊机时你忘了接限流电阻，整栋楼同时跳闸，楼道里响起邻居此起彼伏的叹气声。",
    effect: { mny: -1, spr: -1 },
    when: { track: "maker", rank: [1, 3] }
  },
  {
    id: "t_maker_patent_troll",
    age: [26, 65],
    weight: 4,
    mood: "crisis",
    text: "你辛辛苦苦搓出的工具被别人抢先注册了外观专利，你气得拆了三台旧风扇冷静了两天。",
    effect: { spr: -2 },
    when: { track: "maker", rank: [3, 4] },
    set: { rankUp: -1 }
  },
  {
    id: "t_maker_mecha_express",
    age: [28, 75],
    weight: 6,
    mood: "lucky",
    text: "你做了台简易机械外骨骼专门用来搬纯净水桶和年货，结果全小区买菜的大爷大妈争着租来用。",
    effect: { mny: 2, str: 1 },
    when: { track: "maker", rank: [4, 5] }
  },
  {
    id: "t_maker_space_tape",
    age: [35, 95],
    weight: 6,
    mood: "twist",
    text: "某个国家级实验项目卡在了一个怪异的振动问题上，总师私下开车来你院里，借走了你那卷缠了三圈铜丝的电工胶带。",
    effect: { int: 2, spr: 2 },
    tags: ["有名气"],
    when: { track: "maker", rank: [5, 5] }
  },
  {
    id: "t_maker_museum",
    age: [40, 95],
    weight: 6,
    mood: "normal",
    text: "科技馆给你单独开了个展区，叫「手搓的尽头」，展品里甚至还有你十岁拆剩的那三颗螺丝。",
    effect: { spr: 2 },
    when: { track: "maker", rank: [5, 5] }
  },
  {
    id: "t_maker_legend_watch",
    age: [22, 80],
    weight: 2,
    mood: "legend",
    chance: 0.05,
    text: "你用废旧闹钟、铜丝和一块老镜片手搓了一台不需要电池的机械钟，走时误差百年不过一秒，瑞士表匠专门飞来给你鞠了一躬。",
    effect: { int: 3, mny: 3, spr: 3 },
    tags: ["有名气"],
    when: { track: "maker", rank: [3, 5] }
  },
  {
    id: "t_maker_legend_satellite",
    age: [26, 90],
    weight: 2,
    mood: "legend",
    chance: 0.05,
    text: "你在阳台焊的天线居然真的截获了一颗失联几十年的老科学卫星信号，航天局连夜给你寄来荣誉证书和一箱茶叶。",
    effect: { int: 3, spr: 4 },
    tags: ["有名气"],
    when: { track: "maker", rank: [2, 5] }
  }
];

// ../data/events/love-1.json
var love_1_default = [
  {
    id: "v_crush_eraser",
    age: [
      13,
      15
    ],
    weight: 6,
    mood: "normal",
    text: "你借了同桌的橡皮三年没还，TA 一直以为你在暗示什么，其实你只是忘了。",
    effect: {
      spr: 1
    }
  },
  {
    id: "v_crush_letter",
    age: [
      13,
      17
    ],
    weight: 5,
    mood: "twist",
    text: "你写给暗恋对象的情书被语文老师没收，当作范文在全年级朗读，还扣了两分错别字。",
    effect: {
      spr: -1,
      int: 1
    },
    tags: [
      "显眼包"
    ]
  },
  {
    id: "v_crush_signature",
    age: [
      13,
      16
    ],
    weight: 6,
    mood: "normal",
    text: "你把签名改成「有些人，错过就是一辈子」，三个同学跑来问你是不是把饭卡弄丢了。",
    tags: [
      "中二病"
    ]
  },
  {
    id: "v_crush_rumor",
    age: [
      14,
      17
    ],
    weight: 5,
    mood: "normal",
    text: "全班都在传你和后桌在谈恋爱，你们俩三年来唯一说过的话是「借过」。",
    effect: {
      spr: 1
    }
  },
  {
    id: "v_crush_confess",
    age: [
      14,
      17
    ],
    weight: 5,
    mood: "twist",
    text: "毕业晚会前夕，你决定对暗恋三年的 TA 做点什么。",
    choices: [
      {
        label: "当众表白",
        check: {
          stat: "chr",
          dc: 7
        },
        success: {
          text: "TA 红着脸说「我也是」，然后你们分别考去了地图的南北两端，青春就此杀青。",
          effect: {
            spr: 2
          }
        },
        fail: {
          text: "TA 礼貌地说「你是个好人」，全班的起哄声刚好盖住了你碎掉的声音。",
          effect: {
            spr: -2
          },
          tags: [
            "显眼包"
          ]
        }
      },
      {
        label: "写进同学录",
        result: {
          text: "你在 TA 的同学录里写了一首藏头诗，十年过去了，TA 至今没看出来。",
          effect: {
            int: 1
          }
        }
      },
      {
        label: "等 TA 先开口",
        chance: 0.15,
        success: {
          text: "TA 真的先开口了，你们在操场上绕圈散步，一直绕到保安来赶人。",
          effect: {
            spr: 3
          }
        },
        fail: {
          text: "你等到了拍毕业照，TA 站在你旁边比了个剪刀手，然后就没有然后了。",
          effect: {
            spr: -1
          }
        }
      }
    ]
  },
  {
    id: "v_meet_library",
    age: [
      18,
      30
    ],
    weight: 5,
    mood: "normal",
    text: "图书馆里，你和一个陌生人同时伸手去拿最后一本考研词汇书。",
    when: {
      love: [
        "single",
        "divorced",
        "widowed"
      ]
    },
    choices: [
      {
        label: "礼貌地让给 TA",
        check: {
          stat: "chr",
          dc: 6
        },
        success: {
          text: "TA 说「一起看吧」，你们从 abandon 背起，还没背到 B 开头就在一起了。",
          effect: {
            spr: 2
          },
          set: {
            love: "dating"
          }
        },
        fail: {
          text: "TA 道了声谢就把书拿走了，你只好回宿舍从 abandon 重新背起。",
          effect: {
            int: 1
          }
        }
      },
      {
        label: "即兴说句情话",
        check: {
          stat: "int",
          dc: 7
        },
        success: {
          text: "你用五个考研高频词编了句情话，TA 笑出了声，把手机号写在了书的扉页上。",
          effect: {
            spr: 2
          },
          set: {
            love: "dating"
          }
        },
        fail: {
          text: "TA 以为你在说唱，礼貌地鼓了两下掌，然后抱着书走了。",
          effect: {
            spr: -1
          }
        }
      },
      {
        label: "一把抢过来",
        result: {
          text: "你抢到了书，单词背得飞快，脱单进度条稳稳停在零。",
          effect: {
            int: 2
          }
        }
      }
    ]
  },
  {
    id: "v_meet_rain",
    age: [
      18,
      40
    ],
    weight: 5,
    mood: "normal",
    text: "暴雨天的公交站，旁边那个人没带伞，正对着雨幕发呆。",
    when: {
      love: [
        "single",
        "divorced",
        "widowed"
      ]
    },
    choices: [
      {
        label: "把伞借给 TA",
        chance: 0.5,
        success: {
          text: "第二天 TA 来还伞，顺手请你吃了顿饭，第三天你们就官宣了。",
          effect: {
            spr: 2
          },
          set: {
            love: "dating"
          }
        },
        fail: {
          text: "TA 拿着伞消失在雨里再也没出现，你淋雨回家，喜提一周重感冒。",
          effect: {
            str: -1
          }
        }
      },
      {
        label: "邀 TA 一起打",
        check: {
          stat: "chr",
          dc: 6
        },
        success: {
          text: "一把伞两个人各湿半边肩膀，等车到站时，你们已经约好了下周看电影。",
          effect: {
            spr: 2
          },
          set: {
            love: "dating"
          }
        },
        fail: {
          text: "伞太小，你们俩都湿透了，TA 叹了口气：「还不如我自己淋。」",
          effect: {
            spr: -1
          }
        }
      },
      {
        label: "安静看雨",
        result: {
          text: "你看雨看得太投入，被路过的摄影师拍下来，成了「城市孤独」系列的封面。",
          effect: {
            chr: 1
          }
        }
      }
    ]
  },
  {
    id: "v_family_push",
    age: [
      24,
      38
    ],
    weight: 7,
    mood: "crisis",
    text: "过年回家，七大姑八大姨轮番催婚，你妈把你的照片打印成 A4 贴在了小区公告栏。",
    effect: {
      spr: -1
    },
    when: {
      love: [
        "single",
        "divorced"
      ]
    }
  },
  {
    id: "v_blind_date",
    age: [
      24,
      40
    ],
    weight: 6,
    mood: "normal",
    text: "今年第十二场相亲，对方坐下来的第一句话是：「你月薪多少？」",
    when: {
      love: [
        "single",
        "divorced",
        "widowed"
      ]
    },
    choices: [
      {
        label: "如实回答",
        check: {
          stat: "mny",
          dc: 7
        },
        success: {
          text: "对方眼睛一亮，你们从月薪聊到房贷，聊着聊着竟然聊成了。",
          effect: {
            spr: 1
          },
          set: {
            love: "dating"
          }
        },
        fail: {
          text: "对方听完沉默片刻，默默帮你点了一份店里最便宜的套餐。",
          effect: {
            spr: -1
          },
          tags: [
            "相亲困难户"
          ]
        }
      },
      {
        label: "反问对方",
        check: {
          stat: "int",
          dc: 6
        },
        success: {
          text: "你们互相查户口查出了惺惺相惜，临走时加了微信，约好下周再查。",
          effect: {
            spr: 1
          },
          set: {
            love: "dating"
          }
        },
        fail: {
          text: "饭局变成了一场面试，最后你收到了一条格式工整的婉拒短信。",
          effect: {
            spr: -1
          },
          tags: [
            "相亲困难户"
          ]
        }
      },
      {
        label: "埋头干饭",
        result: {
          text: "你吃光了整桌菜，对方评价你「很实在」，这是你今年吃得最饱的一次相亲。",
          effect: {
            str: 1,
            spr: 1
          }
        }
      }
    ]
  },
  {
    id: "v_blind_date_pro",
    age: [
      28,
      45
    ],
    weight: 4,
    mood: "twist",
    text: "你相亲次数多到被婚介所聘为「相亲体验官」，按场次结算，比上班还赚。",
    effect: {
      mny: 2
    },
    when: {
      tags: [
        "相亲困难户"
      ],
      love: [
        "single",
        "divorced",
        "widowed"
      ]
    }
  },
  {
    id: "v_online_meet",
    age: [
      18,
      40
    ],
    weight: 5,
    mood: "twist",
    text: "你和游戏里带你上分的大腿网聊了半年，TA 突然约你线下见面。",
    when: {
      love: [
        "single",
        "divorced",
        "widowed"
      ]
    },
    choices: [
      {
        label: "直接奔现",
        chance: 0.5,
        success: {
          text: "TA 本人比头像还好看，第一次见面，你们在网吧双排到了天亮。",
          effect: {
            spr: 2
          },
          set: {
            love: "dating"
          }
        },
        fail: {
          text: "来的是 TA 的表哥，说 TA 临时社恐发作。你和表哥撸完了一整桌烧烤。",
          effect: {
            spr: -1,
            str: 1
          }
        }
      },
      {
        label: "先视频验证",
        check: {
          stat: "int",
          dc: 5
        },
        success: {
          text: "视频里 TA 紧张得一直挥手，你放心赴约，现在你们是大区出名的情侣双排。",
          effect: {
            spr: 2
          },
          set: {
            love: "dating"
          }
        },
        fail: {
          text: "你刚提出视频，TA 秒下线，好友列表从此只剩一片灰。",
          effect: {
            spr: -1
          }
        }
      },
      {
        label: "只做网友",
        result: {
          text: "你们坚持只开黑不见面，三个月后一起冲上了大区排行榜前一百。",
          effect: {
            spr: 1
          },
          tags: [
            "网瘾"
          ]
        }
      }
    ]
  },
  {
    id: "v_meet_elevator",
    age: [
      22,
      40
    ],
    weight: 3,
    mood: "lucky",
    chance: 0.4,
    text: "电梯故障，你和一个陌生人被困了四十分钟，出来时已经交换了微信、星座和前任黑历史。",
    effect: {
      spr: 1
    },
    when: {
      love: [
        "single",
        "divorced",
        "widowed"
      ]
    },
    set: {
      love: "dating"
    }
  },
  {
    id: "v_meet_dog",
    age: [
      20,
      45
    ],
    weight: 5,
    mood: "lucky",
    text: "你家狗和别人家狗在小区里打了一架，你和狗主人道歉道着道着，就约了饭。",
    effect: {
      spr: 1
    },
    when: {
      tags: [
        "养狗"
      ],
      love: [
        "single",
        "divorced",
        "widowed"
      ]
    },
    set: {
      love: "dating"
    }
  },
  {
    id: "v_confess_candles",
    age: [
      18,
      26
    ],
    weight: 4,
    mood: "crisis",
    text: "你在宿舍楼下摆了一圈爱心蜡烛准备表白，宿管阿姨以消防安全为由把你连人带蜡烛请走了。",
    effect: {
      spr: -2
    },
    tags: [
      "显眼包"
    ],
    when: {
      love: [
        "single"
      ]
    }
  },
  {
    id: "v_haiwang",
    age: [
      18,
      35
    ],
    weight: 3,
    mood: "twist",
    text: "你同时和五个人聊得火热，排班表比 KPI 还复杂，终于在一次群发早安时叫错了名字。",
    effect: {
      spr: -1
    },
    tags: [
      "海王"
    ],
    when: {
      min: {
        chr: 7
      },
      love: [
        "single"
      ]
    }
  },
  {
    id: "v_wanrenmi",
    age: [
      16,
      30
    ],
    weight: 3,
    mood: "lucky",
    text: "你的抽屉每天都被情书塞满，你开始按快递分拣的方式给它们编号入库。",
    effect: {
      chr: 1
    },
    tags: [
      "万人迷"
    ],
    when: {
      min: {
        chr: 10
      }
    }
  },
  {
    id: "v_dating_first",
    age: [
      18,
      50
    ],
    weight: 8,
    mood: "normal",
    text: "你和{partner}第一次约会去看电影，你全程在研究 TA 的爆米花为什么比你的甜。",
    effect: {
      spr: 1
    },
    when: {
      love: [
        "dating"
      ]
    }
  },
  {
    id: "v_dating_avatar",
    age: [
      18,
      45
    ],
    weight: 6,
    mood: "normal",
    text: "{partner}非要换情侣头像，你们选了一对卡通鸭子，从此你的工作群里多了一只鸭。",
    effect: {
      spr: 1
    },
    when: {
      love: [
        "dating"
      ]
    }
  },
  {
    id: "v_dating_fight",
    age: [
      18,
      50
    ],
    weight: 6,
    mood: "crisis",
    text: "你和{partner}为了「西红柿炒蛋到底放不放糖」吵到了凌晨两点。",
    when: {
      love: [
        "dating"
      ]
    },
    choices: [
      {
        label: "先道歉",
        result: {
          text: "你道了歉，TA 也道了歉，你们半夜一起吃了一盘不甜也不咸的西红柿炒蛋。",
          effect: {
            spr: 1
          }
        }
      },
      {
        label: "做 PPT 讲道理",
        check: {
          stat: "int",
          dc: 8
        },
        success: {
          text: "你连夜做了二十页 PPT 论证放糖的合理性，TA 看到第三页就笑场了，和好。",
          effect: {
            int: 1,
            spr: 1
          }
        },
        fail: {
          text: "TA 看完 PPT 说「你永远只想赢」，然后提了分手，顺手给你的 PPT 打了个差评。",
          effect: {
            spr: -2
          },
          set: {
            love: "single"
          }
        }
      },
      {
        label: "冷战三天",
        chance: 0.4,
        success: {
          text: "第三天 TA 先发来一个表情包，你们若无其事地和好了，谁也没再提糖的事。",
          effect: {
            spr: 1
          }
        },
        fail: {
          text: "第三天你刷到 TA 的签名改成了「单身快乐」，这才知道自己已经被分手了。",
          effect: {
            spr: -2
          },
          set: {
            love: "single"
          }
        }
      }
    ]
  },
  {
    id: "v_dating_breakup",
    age: [
      18,
      50
    ],
    weight: 3,
    mood: "crisis",
    text: "TA 说「你很好，但我们不合适」，然后把你们一起养的仙人掌也带走了。",
    effect: {
      spr: -2
    },
    when: {
      love: [
        "dating"
      ]
    },
    set: {
      love: "single"
    }
  },
  {
    id: "v_dating_lianainao",
    age: [
      18,
      40
    ],
    weight: 4,
    mood: "twist",
    text: "你为了{partner}学会了做饭、修电脑和织毛衣，朋友诊断你恋爱脑已到晚期。",
    effect: {
      int: 1
    },
    tags: [
      "恋爱脑"
    ],
    when: {
      love: [
        "dating"
      ]
    }
  },
  {
    id: "v_dating_parents",
    age: [
      22,
      45
    ],
    weight: 5,
    mood: "twist",
    text: "第一次去{partner}家见家长，TA 爸妈一言不发，往你面前推了一杯白酒。",
    when: {
      love: [
        "dating"
      ]
    },
    choices: [
      {
        label: "一饮而尽",
        check: {
          stat: "str",
          dc: 6
        },
        success: {
          text: "你陪二老喝到半夜，被正式认定为「自家孩子」，当场拉进了家族群。",
          effect: {
            spr: 2
          }
        },
        fail: {
          text: "你一杯就倒，醒来发现自己的睡姿被 TA 全家做成了表情包。",
          effect: {
            chr: -1,
            spr: -1
          }
        }
      },
      {
        label: "以茶代酒",
        result: {
          text: "你端起茶说自己在养生，二老连夸你靠谱，开始跟你交流枸杞的泡法。",
          effect: {
            spr: 1
          },
          tags: [
            "养生达人"
          ]
        }
      },
      {
        label: "表演才艺",
        chance: 0.4,
        success: {
          text: "你现场来了段单口相声，TA 爷爷笑到假牙飞出，当场拍板同意。",
          effect: {
            spr: 2
          }
        },
        fail: {
          text: "你深情唱了首情歌，TA 家的狗跟着嚎了起来，邻居以为出了什么事报了警。",
          effect: {
            spr: -1
          }
        }
      }
    ]
  },
  {
    id: "v_propose",
    age: [
      22,
      45
    ],
    weight: 6,
    mood: "lucky",
    major: true,
    scene: "restaurant, ring box, kneeling, candlelight, rose petals, night, warm lighting, bokeh",
    text: "你攒了半年钱买了戒指，准备向{partner}求婚。",
    when: {
      love: [
        "dating"
      ]
    },
    choices: [
      {
        label: "餐厅单膝跪地",
        check: {
          stat: "chr",
          dc: 6
        },
        success: {
          text: "TA 捂着嘴说「我愿意」，邻桌的陌生人哭得比你们俩还凶。",
          effect: {
            spr: 3
          },
          set: {
            love: "married"
          },
          next: {
            delay: 1,
            id: "v_wedding"
          }
        },
        fail: {
          text: "你跪下时戒指滑进了火锅，全店帮你捞了二十分钟，TA 说「要不我们再想想」。",
          effect: {
            spr: -2
          }
        }
      },
      {
        label: "藏进游戏彩蛋",
        check: {
          stat: "int",
          dc: 7
        },
        success: {
          text: "你把求婚词写进了 TA 每天玩的小游戏通关画面，TA 通关那一刻哭成了泪人。",
          effect: {
            spr: 3,
            int: 1
          },
          set: {
            love: "married"
          },
          next: {
            delay: 1,
            id: "v_wedding"
          }
        },
        fail: {
          text: "TA 卡在第三关怎么也过不去，一气之下卸载了游戏，你的求婚至今未开封。",
          effect: {
            spr: -1
          }
        }
      },
      {
        label: "再等一年",
        result: {
          text: "你决定再攒一年钱，戒指锁进抽屉，和你的勇气一起积了层灰。",
          effect: {
            mny: 1
          }
        }
      }
    ],
    repeat: true
  },
  {
    id: "v_wedding",
    age: [
      0,
      220
    ],
    mood: "lucky",
    queued: true,
    text: "你和{partner}的婚礼上，司仪念错了你的名字三次，第四次全场宾客一起帮司仪喊对了。",
    effect: {
      spr: 2,
      mny: -2
    },
    when: {
      love: [
        "married"
      ]
    }
  }
];

// ../data/events/love-2.json
var love_2_default = [
  {
    id: "v_married_dishes",
    age: [
      23,
      70
    ],
    weight: 7,
    mood: "normal",
    text: "婚后你和{partner}靠划拳决定谁洗碗，三年来你一次没赢过，开始怀疑 TA 会读心。",
    when: {
      love: [
        "married"
      ]
    }
  },
  {
    id: "v_married_salary",
    age: [
      25,
      60
    ],
    weight: 6,
    mood: "normal",
    text: "你的工资卡上交给了{partner}，每月领五百零花钱，你成了团购群里最会砍价的人。",
    effect: {
      mny: 1,
      spr: -1
    },
    when: {
      love: [
        "married"
      ]
    }
  },
  {
    id: "v_married_snore",
    age: [
      25,
      80
    ],
    weight: 6,
    mood: "twist",
    text: "{partner}的呼噜声能把你震醒，你偷偷录下来做成了起床闹钟，效果拔群。",
    effect: {
      spr: 1
    },
    tags: [
      "早睡早起"
    ],
    when: {
      love: [
        "married"
      ]
    }
  },
  {
    id: "v_kid_first",
    age: [
      23,
      45
    ],
    weight: 14,
    mood: "normal",
    major: true,
    scene: "living room, sofa, baby clothes, tiny socks, evening, warm lighting, cozy, cat",
    text: "某天晚饭后，{partner}放下筷子问你：「要不，我们生个孩子？」",
    when: {
      love: [
        "married"
      ],
      kids: [
        0,
        0
      ],
      notTags: [
        "丁克"
      ]
    },
    choices: [
      {
        label: "生！",
        chance: 0.7,
        success: {
          text: "一年后家里多了个会哭的小东西，你第一次换尿布，就被精准滋了一脸。",
          effect: {
            spr: 2,
            mny: -2
          },
          set: {
            kid: true
          }
        },
        fail: {
          text: "你们努力了一年没有动静，倒是一起养成了早睡早起和夜跑的好习惯。",
          effect: {
            str: 1
          },
          tags: [
            "早睡早起"
          ]
        }
      },
      {
        label: "先养只猫试试",
        result: {
          text: "猫进门三天，就把你俩训练成了合格的铲屎官，生娃的事被无限期推迟。",
          effect: {
            spr: 1
          },
          tags: [
            "养猫"
          ]
        }
      },
      {
        label: "丁克到底",
        result: {
          text: "你们决定丁克，把奶粉钱拿去环游世界，朋友圈从此全是机场的照片。",
          effect: {
            spr: 2,
            mny: 1
          },
          tags: [
            "丁克"
          ]
        }
      }
    ],
    repeat: true
  },
  {
    id: "v_kid_second",
    age: [
      28,
      45
    ],
    weight: 9,
    mood: "twist",
    text: "{child}认真地问你：「能不能给我生个弟弟妹妹？最好是会打游戏的那种。」",
    when: {
      love: [
        "married"
      ],
      kids: [
        1,
        2
      ],
      notTags: [
        "丁克"
      ]
    },
    choices: [
      {
        label: "再生一个",
        chance: 0.6,
        success: {
          text: "家里又多了一个娃，你的黑眼圈从此成了永久皮肤。",
          effect: {
            mny: -2,
            spr: 1,
            str: -1
          },
          set: {
            kid: true
          }
        },
        fail: {
          text: "计划赶不上变化，最后你们给{child}买了一只仓鼠交差，TA 给仓鼠起名叫「弟弟」。",
          effect: {
            spr: 1
          }
        }
      },
      {
        label: "买台游戏机",
        result: {
          text: "你给{child}买了台游戏机，TA 从此再也没提过弟弟妹妹的事。",
          effect: {
            mny: -1,
            spr: 1
          }
        }
      }
    ],
    repeat: true
  },
  {
    id: "v_kid_surprise",
    age: [
      25,
      44
    ],
    weight: 3,
    mood: "lucky",
    chance: 0.25,
    text: "体检报告上写着「恭喜」，你和{partner}对着单子愣了半小时，决定先去买张彩票。",
    effect: {
      spr: 2,
      mny: -1
    },
    when: {
      love: [
        "married"
      ],
      kids: [
        0,
        3
      ],
      notTags: [
        "丁克"
      ]
    },
    set: {
      kid: true
    }
  },
  {
    id: "v_dink_newyear",
    age: [
      26,
      50
    ],
    weight: 6,
    mood: "twist",
    text: "过年亲戚又问你什么时候要孩子，你掏出了猫的满月照，说这就是你们家的下一代。",
    effect: {
      spr: 1
    },
    when: {
      tags: [
        "丁克"
      ],
      love: [
        "married"
      ]
    }
  },
  {
    id: "v_school_district",
    age: [
      30,
      50
    ],
    weight: 6,
    mood: "crisis",
    text: "为了{child}上学，你盯上了一套学区房：面积二十八平，单价比你的脸还贵。",
    when: {
      kids: [
        1,
        9
      ]
    },
    choices: [
      {
        label: "掏空六个钱包",
        check: {
          stat: "mny",
          dc: 8
        },
        success: {
          text: "你咬牙买下了学区房，一家人在二十八平米里练出了叠罗汉睡觉的绝技。",
          effect: {
            mny: -3,
            spr: 1
          },
          tags: [
            "学区房",
            "有房"
          ]
        },
        fail: {
          text: "你刚凑齐首付，房价又涨了一截，最后只买到了一个地下车位。",
          effect: {
            mny: -2,
            spr: -1
          }
        }
      },
      {
        label: "摇号碰运气",
        chance: 0.3,
        success: {
          text: "你摇中了公办名额，激动得在小区门口放了一挂鞭炮，被物业罚了两百。",
          effect: {
            spr: 2
          }
        },
        fail: {
          text: "没摇中，{child}被分到三站地外的学校，你从此每天六点起床当司机。",
          effect: {
            spr: -1,
            str: 1
          },
          tags: [
            "早睡早起"
          ]
        }
      },
      {
        label: "快乐教育",
        result: {
          text: "你决定让{child}快乐成长，TA 现在是全小区玩泥巴最专业的孩子。",
          effect: {
            spr: 2
          }
        }
      }
    ]
  },
  {
    id: "v_jiwa",
    age: [
      32,
      50
    ],
    weight: 6,
    mood: "normal",
    text: "你给{child}报了奥数、钢琴、编程和马术，TA 的日程表比你的 996 还满。",
    effect: {
      mny: -1,
      spr: -1
    },
    tags: [
      "卷王"
    ],
    when: {
      kids: [
        1,
        9
      ]
    }
  },
  {
    id: "v_kid_rebel",
    age: [
      38,
      58
    ],
    weight: 6,
    mood: "crisis",
    text: "{child}进入叛逆期，染了一头绿毛，说你们这代人根本不懂什么叫发疯文学。",
    effect: {
      spr: -1
    },
    when: {
      kids: [
        1,
        9
      ]
    }
  },
  {
    id: "v_kid_wedding",
    age: [
      50,
      72
    ],
    weight: 6,
    mood: "lucky",
    text: "{child}结婚了，你在婚礼上哭得比当年自己结婚还凶，司仪不得不给你递了三次纸巾。",
    effect: {
      spr: 2,
      mny: -1
    },
    when: {
      kids: [
        1,
        9
      ]
    }
  },
  {
    id: "v_grandkid",
    age: [
      55,
      85
    ],
    weight: 6,
    mood: "lucky",
    text: "{child}把孙辈往你家一扔就去上班了，你一边吐槽一边往家族群里发了九十九张照片。",
    effect: {
      spr: 2,
      str: -1
    },
    when: {
      kids: [
        1,
        9
      ],
      events: [
        "v_kid_wedding"
      ]
    }
  },
  {
    id: "v_marriage_crisis",
    age: [
      30,
      60
    ],
    weight: 4,
    mood: "crisis",
    major: true,
    scene: "kitchen table, two coffee cups, documents, rainy window, evening, dim lighting, silence",
    text: "结婚多年，你和{partner}的话越来越少，最近最长的一次对话是关于物业费。",
    when: {
      love: [
        "married"
      ]
    },
    choices: [
      {
        label: "一起去旅行",
        check: {
          stat: "spr",
          dc: 7
        },
        success: {
          text: "你们来了场特种兵旅游，七天五城，累到互相搀扶着走，重新找回了感觉。",
          effect: {
            spr: 2,
            str: -1
          },
          tags: [
            "特种兵"
          ]
        },
        fail: {
          text: "一路上你们为吃什么吵了十八次，回来第二天就去民政局排了号。",
          effect: {
            spr: -2
          },
          set: {
            love: "divorced"
          },
          tags: [
            "离婚"
          ]
        }
      },
      {
        label: "婚姻咨询",
        check: {
          stat: "int",
          dc: 6
        },
        success: {
          text: "咨询师让你们互夸对方三个优点，你们憋了半小时没憋出来，笑场和好了。",
          effect: {
            spr: 2
          }
        },
        fail: {
          text: "咨询师听完沉吟良久：「建议各自安好。」然后收了你们八百块。",
          effect: {
            spr: -1,
            mny: -1
          },
          set: {
            love: "divorced"
          },
          tags: [
            "离婚"
          ]
        }
      },
      {
        label: "和平分开",
        result: {
          text: "你们心平气和地离了婚，分财产时只为那口用了十年的铁锅争了一下。",
          effect: {
            spr: -1
          },
          set: {
            love: "divorced"
          },
          tags: [
            "离婚"
          ]
        }
      }
    ]
  },
  {
    id: "v_divorce_app",
    age: [
      30,
      70
    ],
    weight: 5,
    mood: "twist",
    text: "离婚后你重新下载了恋爱软件，系统给你推送的第一位，是你的前任。",
    effect: {
      spr: -1
    },
    when: {
      tags: [
        "离婚"
      ],
      love: [
        "divorced"
      ]
    }
  },
  {
    id: "v_silver_wedding",
    age: [
      45,
      70
    ],
    weight: 6,
    mood: "lucky",
    text: "银婚纪念日，你和{partner}翻出当年的婚纱照，一致认为那家照相馆的修图技术太差。",
    effect: {
      spr: 2
    },
    when: {
      love: [
        "married"
      ]
    }
  },
  {
    id: "v_golden_wedding",
    age: [
      70,
      95
    ],
    weight: 6,
    mood: "lucky",
    text: "金婚那天{partner}塞给你一封信，你戴上老花镜一看是买菜清单，背面写着「下辈子还找你」。",
    effect: {
      spr: 3
    },
    when: {
      love: [
        "married"
      ],
      events: [
        "v_silver_wedding"
      ]
    }
  },
  {
    id: "v_old_bicker",
    age: [
      65,
      95
    ],
    weight: 6,
    mood: "normal",
    text: "你和{partner}吵了一辈子架，现在每次开吵前，都得先等对方把助听器戴好。",
    effect: {
      spr: 1
    },
    when: {
      love: [
        "married"
      ]
    }
  },
  {
    id: "v_partner_gone",
    age: [
      70,
      110
    ],
    weight: 3,
    mood: "crisis",
    chance: 0.06,
    text: "{partner}先走了一步，走前叮嘱你按时吃药，还把遥控器藏在了你永远找不到的地方。",
    effect: {
      spr: -3
    },
    when: {
      love: [
        "married"
      ]
    },
    set: {
      love: "widowed"
    }
  },
  {
    id: "v_widowed_dance",
    age: [
      70,
      100
    ],
    weight: 6,
    mood: "lucky",
    text: "你学起了广场舞，三个月后成了领舞，大爷大妈们为了站你旁边，自发排起了号。",
    effect: {
      spr: 2,
      str: 1
    },
    tags: [
      "广场舞"
    ],
    when: {
      love: [
        "widowed"
      ]
    }
  },
  {
    id: "v_late_love",
    age: [
      58,
      95
    ],
    weight: 5,
    mood: "lucky",
    text: "老年大学书法班里，有位同学总把最好的那块墨借给你用。",
    when: {
      love: [
        "single",
        "divorced",
        "widowed"
      ]
    },
    choices: [
      {
        label: "写幅字送 TA",
        check: {
          stat: "int",
          dc: 6
        },
        success: {
          text: "你写了「执子之手」，TA 回了一幅「与子偕老」，全班同学拍着桌子起哄。",
          effect: {
            spr: 2
          },
          set: {
            love: "dating"
          }
        },
        fail: {
          text: "你手一抖把「执子之手」写成了「执子之乎」，TA 以为你在考 TA 文言文。",
          effect: {
            int: 1
          }
        }
      },
      {
        label: "约 TA 跳广场舞",
        chance: 0.5,
        success: {
          text: "你们在广场舞 C 位并肩扭秧歌，成了全小区最靓的一对黄昏恋。",
          effect: {
            spr: 2,
            str: 1
          },
          set: {
            love: "dating"
          },
          tags: [
            "广场舞"
          ]
        },
        fail: {
          text: "TA 嫌你总踩错拍子，转头就和隔壁太极队的走了。",
          effect: {
            spr: -1
          }
        }
      },
      {
        label: "只做墨友",
        result: {
          text: "你们保持着纯洁的墨友关系，一年里一起用完了老年大学的三桶墨汁。",
          effect: {
            int: 1,
            spr: 1
          }
        }
      }
    ]
  },
  {
    id: "v_late_marry",
    age: [
      46,
      95
    ],
    weight: 5,
    mood: "normal",
    text: "{partner}提议领证，说再不去，民政局门口那几级台阶就要爬不动了。",
    when: {
      love: [
        "dating"
      ]
    },
    choices: [
      {
        label: "再勇敢一次",
        check: {
          stat: "spr",
          dc: 6
        },
        success: {
          text: "你们简单领了证，只请了两桌，菜比上一辈子任何一场婚宴都好吃。",
          effect: {
            spr: 3
          },
          set: {
            love: "married"
          }
        },
        fail: {
          text: "你犹豫了太久，TA 说「那就先这么处着吧」，你们成了小区最长寿的一对情侣。",
          effect: {
            spr: -1
          }
        }
      },
      {
        label: "搭伙过日子",
        result: {
          text: "你们决定不领证，搭伙过日子，共用的账本精确到每一根葱。",
          effect: {
            mny: 1,
            spr: 1
          }
        }
      }
    ]
  }
];

// ../data/events/hidden-xian.json
var hidden_xian_default = [
  {
    id: "h_xian_book",
    age: [6, 40],
    weight: 3,
    mood: "legend",
    chance: 0.05,
    major: true,
    scene: "junkyard, ancient book, glowing pages, scrap pile, dust particles, dusk, mystical aura",
    text: "你在废品站花五毛钱买到一本《九转玄功》，封面印着「内部资料，翻印必究」。",
    when: { noLine: "xian" },
    choices: [
      {
        label: "照着练",
        check: { stat: "int", dc: 6 },
        success: { text: "你练了七天七夜，丹田里亮起一团小火苗，正式踏入炼气期。", effect: { lif: 10, str: 1 }, set: { line: "xian" }, tags: ["修仙者"] },
        fail: { text: "你练岔了气，打了整整一个月的嗝，每个嗝都自带回音。", effect: { str: -1 } }
      },
      {
        label: "卖回废品站",
        result: { text: "你一块钱卖回了废品站，净赚五毛。第二天老板挂出牌子：闭关中，暂停营业。", effect: { mny: 1 } }
      },
      {
        label: "拿去垫桌脚",
        chance: 0.2,
        success: { text: "桌子垫平的瞬间，书里飞出一道金光钻进你脑门，你被强制入门了。", effect: { lif: 10 }, set: { line: "xian" }, tags: ["修仙者"] },
        fail: { text: "桌子垫平了，书毫无反应。这是它这辈子最有用的时刻。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "h_xian_taichi",
    age: [20, 60],
    weight: 3,
    mood: "twist",
    chance: 0.06,
    text: "晨练时，公园里打太极的大爷突然收势，说你骨骼清奇，问你想不想学点真东西。",
    when: { noLine: "xian" },
    choices: [
      {
        label: "当场拜师",
        check: { stat: "spr", dc: 5 },
        success: { text: "大爷收你为徒，第一课是带你去超市抢特价鸡蛋，说这叫身法。你竟真的引气入体了。", effect: { lif: 10 }, set: { line: "xian" }, tags: ["修仙者"] },
        fail: { text: "大爷让你先交三千八学费，你这才反应过来，大爷是卖保健品的。", effect: { mny: -1 }, tags: ["被骗过"] }
      },
      {
        label: "礼貌拒绝",
        result: { text: "你婉拒了大爷。第二天清晨，你看见大爷踩着一把折扇从公园上空飞了过去。", effect: { spr: -1 }, tags: ["早睡早起"] }
      }
    ]
  },
  {
    id: "h_xian_stayup",
    age: [16, 45],
    weight: 3,
    mood: "legend",
    chance: 0.1,
    text: "你连续熬夜第一千天，凌晨四点忽觉天灵盖一凉，灵根自己长出来了。",
    effect: { lif: 10, spr: 1 },
    when: { tags: ["熬夜冠军"], noLine: "xian" },
    set: { line: "xian" },
    tags: ["修仙者"]
  },
  {
    id: "h_xian_qi_daily",
    age: [6, 999],
    weight: 7,
    mood: "normal",
    text: "你每天在阳台打坐吸收日月精华，邻居投诉你挡住了TA家晾衣服的阳光。",
    effect: { spr: 1 },
    when: { line: "xian", lineRank: [1, 1] }
  },
  {
    id: "h_xian_stone",
    age: [6, 999],
    weight: 6,
    mood: "normal",
    text: "你把攒下的灵石存进了宗门的理财产品，年化三个点，比银行还高一点。",
    effect: { mny: 1 },
    when: { line: "xian", lineRank: [1, 2] }
  },
  {
    id: "h_xian_up1",
    age: [8, 999],
    weight: 8,
    mood: "twist",
    text: "丹田里的灵气快要溢出来了，你摸到了筑基的瓶颈。",
    when: { line: "xian", lineRank: [1, 1] },
    choices: [
      {
        label: "闭关冲击",
        check: { stat: "int", dc: 7 },
        success: { text: "你闭关四十九天，出关已是筑基修士，顺便错过了三个工作群的接龙。", effect: { lif: 50 }, set: { lineUp: "xian" } },
        fail: { text: "闭关第三天你被外卖电话打断，灵气全泄，只换来一身腰肌劳损。", effect: { str: -1 } }
      },
      {
        label: "吃筑基丹",
        chance: 0.5,
        success: { text: "丹药入口像跳跳糖，你在床上弹了一整夜，醒来已经筑基。", effect: { lif: 50 }, set: { lineUp: "xian" } },
        fail: { text: "那颗丹是网上买的，成分表第一行写着「淀粉」。", effect: { mny: -1 }, tags: ["被骗过"] }
      },
      {
        label: "再稳一稳",
        result: { text: "你决定再打磨一年根基，顺手把八段锦练成了十六段锦。", effect: { str: 1 } }
      }
    ]
  },
  {
    id: "h_xian_sect",
    age: [8, 999],
    weight: 6,
    mood: "crisis",
    text: "你加入了一个修仙宗门，发现宗门也要打卡写周报，师兄的 KPI 是一年斩妖三十只。",
    effect: { spr: -1, int: 1 },
    tags: ["卷王"],
    when: { line: "xian", lineRank: [2, 3] }
  },
  {
    id: "h_xian_sword",
    age: [8, 999],
    weight: 6,
    mood: "twist",
    text: "你御剑上班被交警拦下，罚款理由是「飞行器未悬挂号牌」。",
    effect: { mny: -1, spr: 1 },
    when: { line: "xian", lineRank: [2, 5] }
  },
  {
    id: "h_xian_up2",
    age: [10, 999],
    weight: 8,
    mood: "twist",
    text: "结丹需要一株三百年的灵芝，拍卖会上有人一直在跟你抬价。",
    when: { line: "xian", lineRank: [2, 2] },
    choices: [
      {
        label: "砸锅卖铁拍下",
        check: { stat: "mny", dc: 8 },
        success: { text: "你拍下灵芝炼成金丹，丹成那一刻，整个小区的路灯一起亮了。", effect: { lif: 100, mny: -2 }, set: { lineUp: "xian" } },
        fail: { text: "你被抬到倾家荡产，拿到手才发现那株灵芝是塑料的。", effect: { mny: -3 }, tags: ["被骗过"] }
      },
      {
        label: "进深山自己找",
        check: { stat: "str", dc: 8 },
        success: { text: "你在深山蹲了半年，从一只松鼠嘴里抢下灵芝，金丹大成。", effect: { lif: 100, str: 1 }, set: { lineUp: "xian" } },
        fail: { text: "你在山里迷路三个月，被救援队当成野人抬下山，上了本地新闻。", effect: { str: -1 }, tags: ["有名气"] }
      },
      {
        label: "拿平菇凑合",
        chance: 0.2,
        success: { text: "你用菜市场的平菇炼丹，居然也成了，丹色略灰，但能用。", effect: { lif: 100 }, set: { lineUp: "xian" } },
        fail: { text: "你吃完平菇看见一群小人在跳舞。这不是修仙，这是食物中毒。", effect: { str: -2 } }
      }
    ]
  },
  {
    id: "h_xian_young",
    age: [25, 999],
    weight: 6,
    mood: "lucky",
    text: "结丹后你青春常驻，同学聚会上大家以为你是谁家的孩子，硬塞给你一个红包。",
    effect: { chr: 1, mny: 1 },
    when: { line: "xian", lineRank: [3, 5] }
  },
  {
    id: "h_xian_checkup",
    age: [20, 999],
    weight: 5,
    mood: "twist",
    text: "你去医院体检，心电图打出来是一串篆体字，医生默默把报告折好，锁进了抽屉。",
    when: { line: "xian", lineRank: [3, 5] }
  },
  {
    id: "h_xian_up3",
    age: [15, 999],
    weight: 8,
    mood: "crisis",
    text: "心魔劫来了。幻境里，你的甲方举着改了十八版的方案：「再改最后一版。」",
    when: { line: "xian", lineRank: [3, 3] },
    choices: [
      {
        label: "斩断心魔",
        check: { stat: "spr", dc: 9 },
        success: { text: "你把方案拍回甲方脸上，心魔应声而散，元婴成形。", effect: { lif: 150, spr: 2 }, set: { lineUp: "xian" } },
        fail: { text: "你下意识回了句「好的，马上改」，心魔满意地吸走了你半成修为。", effect: { lif: -10, spr: -2 } }
      },
      {
        label: "跟心魔谈判",
        check: { stat: "int", dc: 9 },
        success: { text: "你和心魔谈了三天三夜，它被你画的饼感动得主动辞职，你成就元婴。", effect: { lif: 150 }, set: { lineUp: "xian" } },
        fail: { text: "谈到最后你签了份对赌协议，倒欠心魔十年修为。", effect: { lif: -10, spr: -1 } }
      },
      {
        label: "先睡一觉",
        result: { text: "你倒头就睡，心魔等了七天自己先熬不住走了。境界纹丝不动，精神倒很好。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "h_xian_nascent",
    age: [30, 999],
    weight: 6,
    mood: "twist",
    text: "你的元婴时常从天灵盖溜出去遛弯，现在是小区广场舞队的编外成员。",
    effect: { spr: 1 },
    tags: ["广场舞"],
    when: { line: "xian", lineRank: [4, 5] }
  },
  {
    id: "h_xian_up4",
    age: [30, 999],
    weight: 8,
    mood: "twist",
    text: "化神需要参悟天道，你盯着一块豆腐看了整整十年。",
    when: { line: "xian", lineRank: [4, 4] },
    choices: [
      {
        label: "继续参悟",
        check: { stat: "int", dc: 11 },
        success: { text: "第十年，豆腐自己开口说了句「懂了吧」，你豁然开朗，踏入化神。", effect: { lif: 300 }, set: { lineUp: "xian" } },
        fail: { text: "豆腐馊了，你的道心也跟着有点馊。", effect: { spr: -2 } }
      },
      {
        label: "下山卖豆腐",
        check: { stat: "spr", dc: 10 },
        success: { text: "你在菜市场卖了三年豆腐，在讨价还价声里悟透了天道，化神。", effect: { lif: 300, mny: 1 }, set: { lineUp: "xian" } },
        fail: { text: "你的豆腐卖出了名，开了十家连锁店，修为一点没涨。", effect: { mny: 3 } }
      },
      {
        label: "去师门群求助",
        chance: 0.25,
        success: { text: "掌门在群里甩来四十条六十秒语音，你听完最后一条，当场化神。", effect: { lif: 300 }, set: { lineUp: "xian" } },
        fail: { text: "群里只有人在抢红包和发早安图，没人理你。", effect: { spr: -1 } }
      }
    ]
  },
  {
    id: "h_xian_tribulation",
    age: [30, 999],
    weight: 10,
    mood: "legend",
    major: true,
    scene: "storm clouds, lightning, rooftop, flying sword, heavy rain, glowing runes, dramatic sky, night",
    text: "乌云压城，九九八十一道天雷齐刷刷对准了你家阳台。",
    when: { line: "xian", lineRank: [5, 5] },
    choices: [
      {
        label: "硬扛天雷",
        check: { stat: "str", dc: 12 },
        success: { text: "你扛下八十一道天雷，顶着一头爆炸卷发，踩着祥云飞升了。", ending: "ascend" },
        fail: { text: "第八十一道雷落下，你化作一缕青烟，表情像终于不用再上班了。", fatal: true }
      },
      {
        label: "布阵引雷",
        check: { stat: "int", dc: 11 },
        success: { text: "你在楼顶插满避雷针，天雷全被导进了地里。天道沉默片刻，开门放你飞升。", ending: "ascend" },
        fail: { text: "你把阵法正负极接反了，最后一道雷顺着阵眼精准找到了你。", fatal: true }
      },
      {
        label: "亮出功德清单",
        chance: 0.5,
        success: { text: "你掏出这辈子扶过的老人、喂过的流浪猫名单，天雷读完默默散了，你飞升了。", ending: "ascend" },
        fail: { text: "天雷看完清单指出：其中三只猫是你自己家养的，不算。", fatal: true }
      },
      {
        label: "跟天道请假",
        result: { text: "你以孙辈要中考为由向天道请了十年假，天道居然批了。", effect: { spr: 1 }, next: { delay: 10, id: "h_xian_retry" } }
      }
    ]
  },
  {
    id: "h_xian_retry",
    age: [0, 999],
    mood: "legend",
    queued: true,
    text: "十年假期到期，天雷准时回到你家阳台，还带来了利息：一百六十二道。",
    choices: [
      {
        label: "硬扛天雷",
        check: { stat: "str", dc: 13 },
        success: { text: "你连本带利扛下了全部天雷，飞升时还顺手收走了楼顶晾的被子。", ending: "ascend" },
        fail: { text: "利息太高，你没扛住，羽化时还惦记着阳台上没收的被子。", fatal: true }
      },
      {
        label: "布阵引雷",
        check: { stat: "int", dc: 12 },
        success: { text: "十年里你考了个电工证，这次接线一次成功，雷劫被你导去给全楼发了电。", ending: "ascend" },
        fail: { text: "你的电工证是速成班发的，阵法当场短路，你和楼道灯一起熄灭了。", fatal: true }
      }
    ]
  },
  {
    id: "h_xian_retreat",
    age: [20, 999],
    weight: 4,
    mood: "normal",
    repeat: true,
    text: "你又闭关了一年，出关时手机里攒了九百条未读消息，全是群里抢红包的提醒。",
    effect: { spr: 1 },
    when: { line: "xian", lineRank: [2, 5] }
  },
  {
    id: "h_xian_idcard",
    age: [120, 999],
    weight: 6,
    mood: "twist",
    text: "你一百多岁去换身份证，系统直接报错。民警研究了半天，给你开了张「待核实」证明。",
    tags: ["长寿"],
    when: { line: "xian" }
  },
  {
    id: "h_xian_pension",
    age: [150, 999],
    weight: 6,
    mood: "lucky",
    text: "你领退休金领到了第一百年，社保局专门成立了工作组，来确认你是否真的还活着。",
    effect: { mny: 2 },
    tags: ["退休"],
    when: { line: "xian" }
  },
  {
    id: "h_xian_thesis",
    age: [250, 999],
    weight: 6,
    mood: "twist",
    text: "当年同学的玄孙在写毕业论文，题目是《关于小区里那位不死老人的田野调查》，你是唯一受访者。",
    effect: { spr: 1, int: 1 },
    when: { line: "xian" }
  }
];

// ../data/events/hidden-system.json
var hidden_system_default = [
  {
    id: "h_system_bind",
    age: [10, 35],
    weight: 3,
    mood: "legend",
    chance: 0.06,
    text: "「叮！恭喜宿主绑定人生逆袭系统，新手礼包已发放：辣条一包。」",
    effect: { spr: 1 },
    when: { noLine: "system" },
    set: { line: "system" },
    tags: ["系统宿主"]
  },
  {
    id: "h_system_offer",
    age: [14, 35],
    weight: 3,
    mood: "twist",
    chance: 0.04,
    text: "你脑中响起机械音：「检测到宿主资质平平，是否绑定卷王养成系统？」",
    when: { noLine: "system" },
    choices: [
      {
        label: "确认绑定",
        result: { text: "「叮！绑定成功。宿主的第一个任务：今晚十点前睡觉。」你愣住了。", effect: { spr: 1 }, set: { line: "system" }, tags: ["系统宿主", "早睡早起"] }
      },
      {
        label: "讨价还价",
        check: { stat: "int", dc: 7 },
        success: { text: "你把系统砍成了「躺平辅助版」，任务全是睡觉，奖励还翻倍。", effect: { spr: 2 }, set: { line: "system" }, tags: ["系统宿主"] },
        fail: { text: "系统认定你态度不端，甩给你一张「霉运体验卡」就下线了。", effect: { spr: -1 } }
      },
      {
        label: "拒绝绑定",
        result: { text: "系统沉默三秒：「好的，已为您转接隔壁宿主。」楼下随即传来一声惨叫。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "h_system_signin",
    age: [10, 120],
    weight: 5,
    mood: "normal",
    repeat: true,
    text: "「叮！签到成功，智力 +1。」今日签到排名：全服第三百万零七名。",
    effect: { int: 1 },
    when: { line: "system", lineRank: [1, 4] }
  },
  {
    id: "h_system_task1",
    age: [10, 99],
    weight: 8,
    mood: "twist",
    text: "「叮！新任务：在早高峰的电梯里大声唱完一首歌。奖励：颜值 +2。失败惩罚：电击。」",
    when: { line: "system", lineRank: [1, 1] },
    choices: [
      {
        label: "硬着头皮唱",
        check: { stat: "spr", dc: 5 },
        success: { text: "你唱完一整首，同事们从惊恐变成跟唱，系统发放奖励并给你升了级。", effect: { chr: 2 }, set: { lineUp: "system" }, tags: ["显眼包"] },
        fail: { text: "唱到第二句电梯门开了，进来的是你领导。你闭了嘴，系统电得你头发竖了三天。", effect: { chr: -1, str: -1 } }
      },
      {
        label: "跟系统讲价",
        chance: 0.4,
        success: { text: "系统同意改成「在电梯里哼歌」，你哼完了，系统嘟囔着给你升了级。", effect: { spr: 1 }, set: { lineUp: "system" } },
        fail: { text: "系统把任务升级成「在电梯里跳完一支舞」，你主动选择了电击。", effect: { str: -1 } }
      },
      {
        label: "拒绝任务",
        result: { text: "系统电了你一下，力度刚好够你清醒地上完一天班。", effect: { spr: -1, int: 1 } }
      }
    ]
  },
  {
    id: "h_system_gacha",
    age: [10, 99],
    weight: 6,
    mood: "twist",
    text: "「叮！周年庆抽奖开启，宿主今日有一次免费十连机会。」",
    when: { line: "system", lineRank: [2, 4] },
    choices: [
      {
        label: "十连抽",
        chance: 0.3,
        success: { text: "金光一闪，你抽中了「过目不忘」，从此背单词像拍照。", effect: { int: 3 } },
        fail: { text: "十连全是「谢谢惠顾」，系统补偿你一张保底券，有效期截至昨天。", effect: { spr: -1 } }
      },
      {
        label: "只抽一发",
        chance: 0.5,
        success: { text: "抽中「颜值 +1」，你那天路过每块玻璃都要停下来照一照。", effect: { chr: 1 } },
        fail: { text: "抽中「秃头体验卡」，有效期一个月，你洗头时不敢低头看。", effect: { chr: -1 }, tags: ["秃头"] }
      },
      {
        label: "忍住不抽",
        result: { text: "系统骂你「非酋还不敢抽」，然后偷偷往你兜里塞了一包辣条。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "h_system_punish",
    age: [10, 99],
    weight: 5,
    mood: "crisis",
    text: "你忘了签到，系统罚你「连续七天平地摔」，你成了小区监控里的常驻笑星。",
    effect: { str: -1, chr: -1 },
    when: { line: "system", lineRank: [1, 4] }
  },
  {
    id: "h_system_task2",
    age: [11, 99],
    weight: 8,
    mood: "crisis",
    text: "「叮！触发隐藏任务：一个月内减重十斤。失败惩罚：电击套餐。」",
    when: { line: "system", lineRank: [2, 2] },
    choices: [
      {
        label: "疯狂健身",
        check: { stat: "str", dc: 7 },
        success: { text: "你一个月瘦了十二斤，系统授予你「任务狂魔」称号。", effect: { str: 2 }, set: { lineUp: "system" }, tags: ["健身狂"] },
        fail: { text: "第二十九天，体重秤显示你多了两斤肌肉，系统判你失败并电了一下。", effect: { str: 1, spr: -1 } }
      },
      {
        label: "调低体重秤",
        check: { stat: "int", dc: 8 },
        success: { text: "系统居然认了，宣布你升阶，小字备注：「本系统当年也是这么过的。」", effect: { spr: 1 }, set: { lineUp: "system" } },
        fail: { text: "系统识破了你的小动作，罚你一个月只许喝白粥。", effect: { str: -1, spr: -1 } }
      },
      {
        label: "去吃火锅",
        result: { text: "你放弃任务吃了顿火锅，系统长叹：「宿主，你是我带过最差的一届。」", effect: { spr: 2 } }
      }
    ]
  },
  {
    id: "h_system_helper",
    age: [12, 99],
    weight: 6,
    mood: "lucky",
    text: "系统每天给你派三十个任务：扶老人、捡垃圾、喂流浪猫，居委会给你送来一面锦旗。",
    effect: { chr: 1, spr: 1 },
    tags: ["有名气"],
    when: { line: "system", lineRank: [3, 4] }
  },
  {
    id: "h_system_shop",
    age: [12, 99],
    weight: 6,
    mood: "twist",
    text: "系统商城里「寿命 +1 年」标价九百九十九积分，旁边的辣条只要九积分。你买了一百包辣条。",
    effect: { spr: 2, str: -1 },
    when: { line: "system", lineRank: [3, 5] }
  },
  {
    id: "h_system_task3",
    age: [14, 99],
    weight: 8,
    mood: "twist",
    text: "「叮！宿主积分已达 VIP 门槛。请选择：充值开通，或完成终极任务——让甲方一次通过方案。」",
    when: { line: "system", lineRank: [3, 3] },
    choices: [
      {
        label: "充值开通",
        check: { stat: "mny", dc: 7 },
        success: { text: "充值成功，系统界面瞬间镀金，连提示音都换成了你最喜欢的声优。", effect: { mny: -2, spr: 2 }, set: { lineUp: "system" } },
        fail: { text: "你余额不足，系统贴心地给你办了分期，你开始用余生还 VIP 的账。", effect: { mny: -3 } }
      },
      {
        label: "挑战终极任务",
        check: { stat: "int", dc: 10 },
        success: { text: "甲方看完方案沉默三秒：「就这个。」你和系统抱头痛哭，VIP 到手。", effect: { int: 1, spr: 2 }, set: { lineUp: "system" } },
        fail: { text: "甲方说「感觉不太对」，系统陪你熬了七个通宵，最后它先崩溃了。", effect: { spr: -2 }, tags: ["熬夜冠军"] }
      },
      {
        label: "领体验卡",
        chance: 0.3,
        success: { text: "你领了七天 VIP 体验卡，系统忘了关自动续费，你就这么成了永久 VIP。", effect: { spr: 1 }, set: { lineUp: "system" } },
        fail: { text: "体验卡到期那天起，你被系统广告弹窗连续轰炸了一个月。", effect: { spr: -2 } }
      }
    ]
  },
  {
    id: "h_system_vip",
    age: [16, 120],
    weight: 6,
    mood: "twist",
    text: "VIP 宿主享有专属客服，你每次提问，客服都回复：「亲，这边建议您多喝热水。」",
    effect: { str: 1 },
    when: { line: "system", lineRank: [4, 5] }
  },
  {
    id: "h_system_glitch",
    age: [16, 120],
    weight: 6,
    mood: "crisis",
    text: "系统最近总卡顿，有一次提示音变成了「您拨打的用户已停机」，你隐约觉得不对劲。",
    effect: { int: 1 },
    when: { line: "system", lineRank: [4, 4] }
  },
  {
    id: "h_system_trace",
    age: [16, 120],
    weight: 8,
    mood: "twist",
    text: "系统提示音里混进了一段广场舞伴奏，你决定追查信号源。",
    when: { line: "system", lineRank: [4, 4], events: ["h_system_glitch"] },
    choices: [
      {
        label: "顺着信号找",
        check: { stat: "int", dc: 8 },
        success: { text: "你一路追到隔壁单元，那户的门牌号和系统编号一模一样。", effect: { int: 1 }, set: { lineUp: "system" } },
        fail: { text: "你追到了小区路由器，它只是在升级固件，物业把你当成了偷网线的。", effect: { spr: -1 } }
      },
      {
        label: "直接问系统",
        chance: 0.5,
        success: { text: "系统支吾着说「宿主不要多问」，结果手一滑把实时定位共享给了你。", effect: { spr: 1 }, set: { lineUp: "system" } },
        fail: { text: "系统回复「涉及商业机密」，并扣了你一百积分以示警告。", effect: { spr: -1 } }
      },
      {
        label: "装作没听见",
        result: { text: "你戴上耳机继续签到。有些真相，不知道也挺好。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "h_system_truth",
    age: [16, 120],
    weight: 10,
    mood: "legend",
    major: true,
    scene: "apartment doorway, old flip phone, glowing screen, dim hallway, notification popup, slippers, evening",
    text: "你敲开隔壁的门，大爷举着一台老年机，屏幕上正是你用了多年的系统界面。",
    when: { line: "system", lineRank: [5, 5] },
    choices: [
      {
        label: "接过老年机",
        result: { text: "大爷拍拍你：「以后换你给我发任务。」从那天起，你就是新的系统。", ending: "system" }
      },
      {
        label: "卸载系统",
        check: { stat: "spr", dc: 7 },
        success: { text: "你和大爷握手言和，卸载了系统。从此自己签到自己发奖励，日子平凡又踏实。", effect: { spr: 3 }, untag: ["系统宿主"] },
        fail: { text: "卸载要输入十八位验证码，你连错三次，被永久写进了系统，成为它的一部分。", ending: "system" }
      },
      {
        label: "找居委会调解",
        chance: 0.4,
        success: { text: "居委会出面，大爷保证以后只发「按时吃饭」的任务。你们成了忘年交。", effect: { spr: 2 }, untag: ["系统宿主"] },
        fail: { text: "居委会主任瞄了一眼屏幕：「原来你也是宿主？」整栋楼的手机同时响起：「欢迎回收。」", ending: "system" }
      }
    ]
  }
];

// ../data/events/hidden-magical.json
var hidden_magical_default = [
  {
    id: "h_magical_contract",
    age: [6, 16],
    weight: 3,
    mood: "legend",
    chance: 0.06,
    major: true,
    scene: "sunset street, after school, small talking creature, contract scroll, sparkles, magic circle, pastel sky",
    text: "放学路上，一只会说话的白色小动物拦住你：「和我签订契约，成为魔法少女吧！」",
    when: { noLine: "magical" },
    choices: [
      {
        label: "当场签约",
        check: { stat: "spr", dc: 4 },
        success: { text: "你按下手印，一道粉光把校服变成了蓬蓬裙。小动物松了口气：「终于完成本月 KPI 了。」", effect: { chr: 1, spr: 1 }, set: { line: "magical" }, tags: ["魔法少女"] },
        fail: { text: "你签字时写错了名字，契约当场作废，小动物骂骂咧咧地走了。", effect: { spr: -1 } }
      },
      {
        label: "先看合同",
        check: { stat: "int", dc: 6 },
        success: { text: "你逐字读完合同，把「终身无休」改成了「双休」，小动物含着泪签了字。", effect: { int: 1 }, set: { line: "magical" }, tags: ["魔法少女"] },
        fail: { text: "合同有两百页，你看到第三页就睡着了，醒来小动物已经去找下一个人了。", effect: { int: 1 } }
      },
      {
        label: "拒绝",
        result: { text: "你说「妈妈不让我跟陌生动物说话」，小动物沉默良久，留下一张名片。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "h_magical_cosplay",
    age: [12, 16],
    weight: 3,
    mood: "twist",
    chance: 0.1,
    text: "你在漫展扮魔法少女，一只真会说话的吉祥物走过来，说你魔力值超标，必须立刻入职。",
    effect: { chr: 1 },
    when: { tags: ["二次元"], noLine: "magical" },
    set: { line: "magical" },
    tags: ["魔法少女"]
  },
  {
    id: "h_magical_transform",
    age: [6, 99],
    weight: 7,
    mood: "twist",
    text: "你第一次变身，口令长达三百字，念到一半，怪兽已经自己打完收工了。",
    effect: { spr: -1, int: 1 },
    when: { line: "magical", lineRank: [1, 2] }
  },
  {
    id: "h_magical_first_fight",
    age: [6, 99],
    weight: 8,
    mood: "twist",
    text: "一团没写完的寒假作业化成了怪兽，正堵在学校门口作乱。",
    when: { line: "magical", lineRank: [1, 1] },
    choices: [
      {
        label: "挥魔法棒",
        check: { stat: "str", dc: 5 },
        success: { text: "你一棒子把怪兽打回作业本，顺手写完了作业，晋升为正式魔法少女。", effect: { str: 1 }, set: { lineUp: "magical" } },
        fail: { text: "魔法棒敲在怪兽身上，发出「叮咚」一声门铃响，怪兽笑着走了。", effect: { spr: -1 } }
      },
      {
        label: "帮它写完",
        check: { stat: "int", dc: 6 },
        success: { text: "你帮怪兽写完了所有作业，它感动地化成光点消散，你晋升了。", effect: { int: 1 }, set: { lineUp: "magical" } },
        fail: { text: "写到一半你发现自己也不会，和怪兽抱头痛哭。", effect: { spr: -1 } }
      },
      {
        label: "叫家长",
        result: { text: "你妈拎着拖鞋赶到，怪兽当场蒸发。小动物表示这次不算你的战绩。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "h_magical_identity",
    age: [8, 99],
    weight: 7,
    mood: "crisis",
    text: "班会上你一激动喊出了变身口令，全班同学齐刷刷地转头看你。",
    when: { line: "magical", lineRank: [2, 3] },
    choices: [
      {
        label: "说是在排练",
        check: { stat: "chr", dc: 6 },
        success: { text: "你说是在排练节目，班主任很满意，当场把你报上了元旦晚会。", effect: { chr: 1 }, tags: ["显眼包"] },
        fail: { text: "话没说完你就开始发光变身，全班整齐地举起了手机。", effect: { chr: -1, spr: -1 }, tags: ["有名气"] }
      },
      {
        label: "施失忆魔法",
        check: { stat: "int", dc: 7 },
        success: { text: "全班成功失忆，还顺便忘了这周布置过什么作业，大家都很开心。", effect: { spr: 1 } },
        fail: { text: "魔法打偏了，全班只有班主任失忆，忘了自己是班主任，坐下来和你们一起听课。", effect: { spr: -1 } }
      },
      {
        label: "坦白身份",
        result: { text: "你坦白了，同学们纷纷表示早就知道，因为你的书包一直在发光。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "h_magical_overtime",
    age: [8, 99],
    weight: 6,
    mood: "crisis",
    text: "怪兽总挑你考试那天出现，你一学期请了十八次假，老师怀疑你在外面偷偷打工。",
    effect: { int: -1 },
    when: { line: "magical", lineRank: [2, 4] }
  },
  {
    id: "h_magical_mascot",
    age: [6, 99],
    weight: 6,
    mood: "normal",
    text: "契约小动物在你家蹭吃蹭喝，还学会了用你的手机点外卖，备注写着「多放辣」。",
    effect: { mny: -1, spr: 1 },
    when: { line: "magical", lineRank: [1, 4] }
  },
  {
    id: "h_magical_up2",
    age: [10, 99],
    weight: 8,
    mood: "crisis",
    text: "城市上空出现巨型怪兽「周一综合征」，全城的人都起不来床。",
    when: { line: "magical", lineRank: [2, 2] },
    choices: [
      {
        label: "全力一击",
        check: { stat: "spr", dc: 8 },
        success: { text: "你一发爱心光波击穿了周一，全城神清气爽，你升为王牌魔法少女。", effect: { spr: 2 }, set: { lineUp: "magical" } },
        fail: { text: "你自己也被周一综合征感染，在被窝里躺了一整天。", effect: { spr: -2 } }
      },
      {
        label: "召集同伴合体",
        chance: 0.5,
        success: { text: "五位魔法少女摆出合体姿势，怪兽被阵仗吓跑了，你当上了队长。", effect: { chr: 1 }, set: { lineUp: "magical" } },
        fail: { text: "同伴一个补课、一个加班、一个相亲，你一个人摆完了五个人的姿势。", effect: { chr: -1, spr: -1 } }
      },
      {
        label: "把日历改成周日",
        result: { text: "你偷偷把全城日历改成了周日，大家欢呼雀跃，怪兽当场失业。", effect: { spr: 2 } }
      }
    ]
  },
  {
    id: "h_magical_thirty",
    age: [28, 99],
    weight: 6,
    mood: "twist",
    text: "你三十岁了还在当魔法少女，变身前要先揉揉腰，蓬蓬裙从 S 码换成了 L 码。",
    effect: { str: -1, spr: 1 },
    when: { line: "magical" }
  },
  {
    id: "h_magical_up3",
    age: [14, 99],
    weight: 8,
    mood: "crisis",
    text: "魔王级怪兽「无尽的 KPI」降临，它每挨一下打，就会再长出一个新指标。",
    when: { line: "magical", lineRank: [3, 3] },
    choices: [
      {
        label: "硬碰硬",
        check: { stat: "str", dc: 10 },
        success: { text: "你一口气打穿了四个季度的 KPI，怪兽当场破产，你成为传说魔法少女。", effect: { chr: 2 }, set: { lineUp: "magical" } },
        fail: { text: "怪兽又长出了「年度考核」，你被压在一摞报表下面整整三天。", effect: { str: -1, spr: -2 } }
      },
      {
        label: "拒绝内卷",
        check: { stat: "spr", dc: 9 },
        success: { text: "你宣布「今天不打了」，怪兽失去对手，自己卷到原地坍缩，你就此封神。", effect: { spr: 2 }, set: { lineUp: "magical" } },
        fail: { text: "怪兽说「不打就扣绩效」，你的身体下意识又站了起来。", effect: { spr: -2 } }
      },
      {
        label: "求助小动物",
        chance: 0.3,
        success: { text: "小动物掏出一张「传说契约」，你签字的瞬间光芒万丈。", effect: { spr: 1 }, set: { lineUp: "magical" } },
        fail: { text: "小动物说这项服务需要另外付费，并递来一份续约合同。", effect: { mny: -2 } }
      }
    ]
  },
  {
    id: "h_magical_legend",
    age: [16, 120],
    weight: 7,
    mood: "lucky",
    text: "你成了传说级魔法少女，城市每年为你办纪念日，蛋糕上画的还是你十岁时的样子。",
    effect: { spr: 2 },
    tags: ["有名气"],
    when: { line: "magical", lineRank: [4, 4] }
  },
  {
    id: "h_magical_renew",
    age: [45, 120],
    weight: 6,
    mood: "twist",
    text: "小动物终于提出解约，你掏出计算器和它算了三天加班费，它决定还是续约吧。",
    effect: { mny: 2 },
    when: { line: "magical", lineRank: [3, 4] }
  },
  {
    id: "h_magical_sixty",
    age: [58, 120],
    weight: 6,
    mood: "twist",
    text: "六十岁的你依旧是魔法少女，变身后第一件事是去公园抢广场舞场地，怪兽见了都绕道。",
    effect: { spr: 2 },
    tags: ["广场舞", "老顽童"],
    when: { line: "magical" }
  }
];

// ../data/events/hidden-cthulhu.json
var hidden_cthulhu_default = [
  {
    id: "h_cthulhu_whisper",
    age: [12, 70],
    weight: 3,
    mood: "twist",
    chance: 0.05,
    text: "凌晨三点，墙里有人低声念你明天的早餐：豆浆、油条、和 祂。第二天前两样全对。",
    effect: { spr: -1, int: 1 },
    when: { noLine: "cthulhu" },
    set: { line: "cthulhu" },
    tags: ["被注视者"]
  },
  {
    id: "h_cthulhu_book",
    age: [16, 70],
    weight: 3,
    mood: "twist",
    chance: 0.05,
    text: "旧书摊老板塞给你一本没封面的书，你每眨一次眼，书页上的字就换一次位置。",
    when: { noLine: "cthulhu" },
    choices: [
      {
        label: "翻开细读",
        check: { stat: "int", dc: 7 },
        success: { text: "你读懂了第一页：「你好，我们等你很久了。」从那天起，你再也听不见寂静。", effect: { int: 2, spr: -1 }, set: { line: "cthulhu" }, tags: ["被注视者"] },
        fail: { text: "你一个字也没看懂。合上书时，你听见它轻轻叹了口气，像是很失望。", effect: { spr: -1 } }
      },
      {
        label: "拿来盖泡面",
        result: { text: "三分钟后，面汤变成了紫色，还在缓慢地顺时针旋转。你决定点外卖。", effect: { spr: 1 } }
      },
      {
        label: "还给老板",
        chance: 0.5,
        success: { text: "老板接过书，嘴角一直咧到了耳朵后面。你转身就跑，此后什么也没发生。", effect: { spr: -1 } },
        fail: { text: "书摊不见了，书还在你手里，扉页多了一行小字：「本商品不支持退货」。", effect: { spr: -2 }, set: { line: "cthulhu" }, tags: ["被注视者"] }
      }
    ]
  },
  {
    id: "h_cthulhu_fish",
    age: [20, 80],
    weight: 3,
    mood: "twist",
    chance: 0.1,
    text: "你钓上一条长着人类眼睛的鱼，它眨了眨眼：「放我回去，我会一直记得你。」它说到做到。",
    effect: { spr: -1 },
    when: { tags: ["钓鱼佬"], noLine: "cthulhu" },
    set: { line: "cthulhu" },
    tags: ["被注视者"]
  },
  {
    id: "h_cthulhu_wifi",
    age: [12, 120],
    weight: 7,
    mood: "crisis",
    text: "你家 WiFi 每天自己改名，今天叫「它在看着你」，明天叫「它在看着你吗？」",
    effect: { spr: -1 },
    when: { line: "cthulhu", lineRank: [1, 2] }
  },
  {
    id: "h_cthulhu_up1",
    age: [12, 120],
    weight: 8,
    mood: "crisis",
    text: "低语越来越清晰，它在耐心地教你一个词的发音，你的舌头自己动了起来。",
    when: { line: "cthulhu", lineRank: [1, 1] },
    choices: [
      {
        label: "跟着念",
        result: { text: "你念出那个音节，全城的狗同时停止了叫。你窥见了：真  相  的  一  角。", effect: { int: 2, spr: -2 }, set: { lineUp: "cthulhu" } }
      },
      {
        label: "捂住耳朵",
        check: { stat: "spr", dc: 7 },
        success: { text: "你戴上降噪耳机听了一整夜相声，低语气得在墙里来回踱步。", effect: { spr: 1 } },
        fail: { text: "耳机里传出那个声音：「降噪对我无效哦。」你看见了不该看的东西。", effect: { spr: -2 }, set: { lineUp: "cthulhu" } }
      },
      {
        label: "录下来分析",
        check: { stat: "int", dc: 8 },
        success: { text: "你把录音倒放，原来是一段广告：「旧日支配者诚聘，五险一金」。你松了口气。", effect: { int: 1, spr: 1 } },
        fail: { text: "转文字软件只识别出一句：「我也在录你。」", effect: { spr: -2 }, set: { lineUp: "cthulhu" } }
      }
    ]
  },
  {
    id: "h_cthulhu_mirror",
    age: [14, 120],
    weight: 7,
    mood: "crisis",
    text: "你照镜子时，镜子里的你慢了半拍才眨眼，然后礼貌地向你点了点头。",
    effect: { spr: -1 },
    when: { line: "cthulhu", lineRank: [2, 3] }
  },
  {
    id: "h_cthulhu_corners",
    age: [14, 120],
    weight: 6,
    mood: "twist",
    text: "你数了数卧室有几个角，答案是十三。可这屋子明明是方的。你又数了一遍：十 四。",
    effect: { int: 1, spr: -1 },
    when: { line: "cthulhu", lineRank: [2, 4] }
  },
  {
    id: "h_cthulhu_up2",
    age: [14, 120],
    weight: 8,
    mood: "crisis",
    text: "你梦见一座沉在海底的城，城门上贴着告示：「欢迎回家，{me}。」",
    when: { line: "cthulhu", lineRank: [2, 2] },
    choices: [
      {
        label: "推门进去",
        result: { text: "门后所有东西都在对你微笑，包括地板。醒来时，你的理智碎了一地。", effect: { int: 1, spr: -3 }, set: { lineUp: "cthulhu" } }
      },
      {
        label: "逼自己醒来",
        check: { stat: "spr", dc: 9 },
        success: { text: "你狠狠掐了自己一把，在闹钟响前醒来，枕头上全是海水的咸味。", effect: { spr: -1 } },
        fail: { text: "你醒不过来。三天后睁眼时，你已经会说一种没人听得懂的语言了。", effect: { spr: -2 }, set: { lineUp: "cthulhu" } }
      },
      {
        label: "掏手机拍照",
        chance: 0.4,
        success: { text: "照片糊成一片，你长舒一口气，至少证明这只是个梦。", effect: { spr: 1 } },
        fail: { text: "照片清晰得可怕，相册里自动多出一个文件夹，名字叫「家」。", effect: { spr: -2 }, set: { lineUp: "cthulhu" } }
      }
    ]
  },
  {
    id: "h_cthulhu_received",
    age: [16, 120],
    weight: 7,
    mood: "crisis",
    text: "你给领导回消息「收到」，发出去却变成了「收到了。祂也收到了。」领导回了个大拇指。",
    effect: { spr: -1 },
    when: { line: "cthulhu", lineRank: [3, 4] }
  },
  {
    id: "h_cthulhu_dance",
    age: [16, 120],
    weight: 6,
    mood: "twist",
    text: "楼下广场舞换了新曲子，一小节十三拍，你惊恐地发现自己每一拍都跟上了。",
    effect: { spr: -1, str: 1 },
    tags: ["广场舞"],
    when: { line: "cthulhu", lineRank: [3, 4] }
  },
  {
    id: "h_cthulhu_up3",
    age: [16, 120],
    weight: 8,
    mood: "crisis",
    text: "你的影子开始提前一步走路，今天它停下来回头问你：「要不要换个位置？」",
    when: { line: "cthulhu", lineRank: [3, 3] },
    choices: [
      {
        label: "答应它",
        result: { text: "你和影子换了位置。现在你贴在地上，它替你上班，至今没人发现区别。", effect: { spr: -3 }, set: { lineUp: "cthulhu" } }
      },
      {
        label: "打开所有灯",
        check: { stat: "spr", dc: 10 },
        success: { text: "灯光下影子无处可躲，嘟囔着「下次吧」缩回了你脚底。", effect: { spr: 1 } },
        fail: { text: "灯泡一个接一个熄灭，黑暗里你听见自己的声音说：「好啊。」", effect: { spr: -2 }, set: { lineUp: "cthulhu" } }
      },
      {
        label: "跟它讲道理",
        check: { stat: "int", dc: 10 },
        success: { text: "你给影子讲了三小时相对论，它没听懂，自卑地缩了回去。", effect: { int: 1 } },
        fail: { text: "影子听完说「你说得对」，然后给你讲了三小时你听不懂的东西。", effect: { spr: -2 }, set: { lineUp: "cthulhu" } }
      }
    ]
  },
  {
    id: "h_cthulhu_kin",
    age: [18, 120],
    weight: 7,
    mood: "twist",
    text: "成为眷属后你照常上下班，只是工位周围的绿植，都悄悄朝你的方向长。",
    effect: { spr: 1 },
    when: { line: "cthulhu", lineRank: [4, 4] }
  },
  {
    id: "h_cthulhu_call",
    age: [18, 120],
    weight: 9,
    mood: "legend",
    major: true,
    scene: "stormy ocean, giant silhouette, tentacles, lighthouse, moonlight, eerie fog, green glow, night",
    text: "海面缓缓升起某样东西。它很大，很老，并且准确地叫出了你的名字：{me}。",
    when: { line: "cthulhu", lineRank: [4, 4], events: ["h_cthulhu_kin"] },
    choices: [
      {
        label: "回应召唤",
        result: { text: "你走进海里回应了那声呼唤，从此成为无法被文字描述的存在。", ending: "cthulhu" }
      },
      {
        label: "最后的理智",
        check: { stat: "spr", dc: 12 },
        success: { text: "你挺住了，转身回家煮了碗面。它在海里静静等着，它有的是时间。", effect: { spr: 2 }, next: { delay: 10, id: "h_cthulhu_return" } },
        fail: { text: "等你回过神来，海水已经没过膝盖。你不记得自己是什么时候走过来的。", ending: "cthulhu" }
      },
      {
        label: "请它喝茶",
        chance: 0.3,
        success: { text: "它挤进客厅喝了杯茶，嫌人间太卷，说要再睡一万年。", effect: { spr: 2 }, next: { delay: 15, id: "h_cthulhu_return" } },
        fail: { text: "它进门时不小心把整栋楼挤进了另一个维度，你成了那里唯一的住户。", ending: "cthulhu" }
      }
    ]
  },
  {
    id: "h_cthulhu_return",
    age: [0, 999],
    mood: "legend",
    queued: true,
    text: "门铃响了十三下。你开门，它就站在那里：「睡不着，所以我提前回来了。」",
    ending: "cthulhu"
  }
];

// ../data/events/hidden-isekai.json
var hidden_isekai_default = [
  {
    id: "h_isekai_truck",
    age: [16, 50],
    weight: 3,
    mood: "legend",
    chance: 0.04,
    major: true,
    scene: "city street, dump truck, glaring headlights, crosswalk, rain, night, motion blur, dramatic lighting",
    text: "过马路时，一辆泥头车亮着大灯朝你直冲过来，司机的表情写满了「又一个」。",
    when: { noLine: "isekai" },
    choices: [
      {
        label: "侧身闪避",
        check: { stat: "str", dc: 7 },
        success: { text: "你一个侧滚翻躲开了泥头车，司机探出头冲你竖起大拇指，然后去找下一个人了。", effect: { str: 1, spr: 1 } },
        fail: { text: "你没躲开。眼前一黑再睁眼，是一片开着紫色花的草原，天上挂着两个月亮。", set: { world: "isekai", line: "isekai" }, tags: ["穿越者"] }
      },
      {
        label: "张开双臂",
        result: { text: "你张开双臂迎了上去。再睁眼时，空中浮现一行字：「欢迎来到异世界，请选择你的初始天赋。」", effect: { spr: 1 }, set: { world: "isekai", line: "isekai" }, tags: ["穿越者"] }
      },
      {
        label: "原地发呆",
        chance: 0.5,
        success: { text: "泥头车在你面前一米处刹住，司机摇下车窗：「请问火车站怎么走？」", effect: { spr: 1 } },
        fail: { text: "你还在发呆，世界就换了个样子。路边的史莱姆正好奇地戳你的鞋。", set: { world: "isekai", line: "isekai" }, tags: ["穿越者"] }
      }
    ]
  },
  {
    id: "h_isekai_awake",
    age: [16, 120],
    weight: 10,
    mood: "twist",
    text: "你在异世界醒来，属性面板显示：职业「村民 B」，唯一技能「熬夜」。",
    effect: { spr: 1 },
    when: { world: "isekai", line: "isekai", lineRank: [1, 1] }
  },
  {
    id: "h_isekai_guild",
    age: [16, 120],
    weight: 8,
    mood: "twist",
    text: "你去冒险者公会登记，前台让你把手放在水晶球上测魔力。",
    when: { world: "isekai", line: "isekai", lineRank: [1, 1] },
    choices: [
      {
        label: "认真测",
        check: { stat: "int", dc: 6 },
        success: { text: "水晶球炸了。公会沉默三秒后全员起立鼓掌，你被破格评为 B 级冒险者。", effect: { int: 1 }, set: { lineUp: "isekai" } },
        fail: { text: "水晶球显示「魔力：2」，门口那只史莱姆测出来是 3。", effect: { spr: -1 } }
      },
      {
        label: "掏出手机",
        chance: 0.5,
        success: { text: "你掏出没电的手机，公会长当场认定是上古神器，给你发了冒险者执照。", effect: { spr: 1 }, set: { lineUp: "isekai" } },
        fail: { text: "手机被鉴定为「一块黑色的砖」，你被分配去后厨洗盘子。", effect: { str: 1 } }
      },
      {
        label: "先打零工",
        result: { text: "你在酒馆端了一年盘子，学会了异世界语和应付三种醉汉的方法。", effect: { int: 1 } }
      }
    ]
  },
  {
    id: "h_isekai_slime",
    age: [16, 120],
    weight: 7,
    mood: "normal",
    text: "你的第一个对手是史莱姆，打了三天没分出胜负，最后成了朋友，它现在住在你枕头里。",
    effect: { spr: 1 },
    when: { world: "isekai", line: "isekai", lineRank: [1, 2] }
  },
  {
    id: "h_isekai_school",
    age: [16, 120],
    weight: 6,
    mood: "lucky",
    text: "你报了魔法学院夜校，期末考试是用火球术烤红薯，你拿了全班第一。",
    effect: { int: 1, str: 1 },
    when: { world: "isekai", line: "isekai", lineRank: [1, 3] }
  },
  {
    id: "h_isekai_pancake",
    age: [16, 120],
    weight: 6,
    mood: "lucky",
    text: "你在王都摆了个煎饼摊，凭一句「加个蛋吗」垄断了全城的早餐市场。",
    effect: { mny: 3 },
    when: { world: "isekai", line: "isekai" }
  },
  {
    id: "h_isekai_goblin_bbq",
    age: [16, 120],
    weight: 6,
    mood: "normal",
    text: "异世界名菜是烤哥布林腿，你尝了一口，味道像没放盐的鸡胸肉，你开始想念外卖。",
    effect: { str: 1, spr: -1 },
    when: { world: "isekai", line: "isekai" }
  },
  {
    id: "h_isekai_quest",
    age: [16, 120],
    weight: 4,
    mood: "normal",
    repeat: true,
    text: "你在公会接了个委托：帮村长找猫。猫找到了，在魔王城门口晒太阳。",
    effect: { mny: 1 },
    when: { world: "isekai", line: "isekai", lineRank: [1, 4] }
  },
  {
    id: "h_isekai_party",
    age: [16, 120],
    weight: 7,
    mood: "twist",
    text: "你组了支冒险小队：路痴骑士、晕血牧师、社恐法师。目前最大的战绩是没被团灭。",
    effect: { spr: 1 },
    when: { world: "isekai", line: "isekai", lineRank: [2, 3] }
  },
  {
    id: "h_isekai_famine",
    age: [16, 120],
    weight: 7,
    mood: "crisis",
    text: "王国闹饥荒，国王召集各路贤者献策，你作为「异乡人」被点了名。",
    when: { world: "isekai", line: "isekai", lineRank: [2, 4] },
    choices: [
      {
        label: "推广种土豆",
        check: { stat: "int", dc: 7 },
        success: { text: "你推广了土豆，王国从此顿顿土豆泥，你被封为「土豆伯爵」。", effect: { int: 1, mny: 2 }, tags: ["有名气"] },
        fail: { text: "土豆发了芽你没注意，全国吃完集体闹肚子，你被通缉了半年。", effect: { spr: -2 } }
      },
      {
        label: "水晶球直播",
        chance: 0.4,
        success: { text: "你用水晶球直播卖魔法药水，一晚上卖空三个仓库，顺手买回了全国的粮食。", effect: { mny: 3 } },
        fail: { text: "直播间一共三个观众，其中两个是你的史莱姆。", effect: { mny: -1 } }
      },
      {
        label: "做一份 PPT",
        result: { text: "饥荒没解决，但全国大臣都被你的 PPT 震撼了，从此开始写周报。", effect: { int: 1 } }
      }
    ]
  },
  {
    id: "h_isekai_sword",
    age: [16, 120],
    weight: 8,
    mood: "twist",
    text: "圣剑插在神殿石台上，传说只有真正的勇者才拔得出来。",
    when: { world: "isekai", line: "isekai", lineRank: [2, 2] },
    choices: [
      {
        label: "用力拔",
        check: { stat: "str", dc: 9 },
        success: { text: "你一把拔出圣剑，神殿钟声响彻王都，你是勇者了。", effect: { str: 1, chr: 1 }, set: { lineUp: "isekai" } },
        fail: { text: "你拔了三天没拔动，最后把石台整个扛走了，神官当场气晕。", effect: { str: 1, spr: -1 } }
      },
      {
        label: "研究石台",
        check: { stat: "int", dc: 8 },
        success: { text: "石台背面刻着「逆时针旋转」，你轻轻一拧，圣剑出鞘，勇者诞生。", effect: { int: 1 }, set: { lineUp: "isekai" } },
        fail: { text: "你照着古文念了一遍，石台开始唱歌，而且一唱就是一整年。", effect: { spr: -1 } }
      },
      {
        label: "在旁边卖烤串",
        result: { text: "你在神殿门口卖了三年烤串，看着一百个人没拔出来，赚得盆满钵满。", effect: { mny: 2 } }
      }
    ]
  },
  {
    id: "h_isekai_celebrity",
    age: [16, 120],
    weight: 6,
    mood: "twist",
    text: "当上勇者后你天天剪彩、代言、出席村庄落成典礼，打魔王的事被排到了明年。",
    effect: { spr: -1, mny: 2 },
    tags: ["有名气"],
    when: { world: "isekai", line: "isekai", lineRank: [3, 4] }
  },
  {
    id: "h_isekai_spirits",
    age: [16, 120],
    weight: 8,
    mood: "crisis",
    text: "四大精灵被魔王的手下封印了，你必须在一年内把它们全部救出来。",
    when: { world: "isekai", line: "isekai", lineRank: [3, 3] },
    choices: [
      {
        label: "特种兵营救",
        check: { stat: "str", dc: 10 },
        success: { text: "你七天跑遍四个国度，把精灵们一口气全救了出来，被尊为「救世主」。", effect: { str: 1 }, set: { lineUp: "isekai" }, tags: ["特种兵"] },
        fail: { text: "跑到第三个国度你累倒在路边，被一只好心的哥布林捡回了家。", effect: { str: -1 } }
      },
      {
        label: "谈判赎人",
        check: { stat: "int", dc: 10 },
        success: { text: "你用三百箱煎饼赎回了全部精灵，兵不血刃，成了救世主。", effect: { mny: -2 }, set: { lineUp: "isekai" } },
        fail: { text: "对方坐地起价，你签下了一份「每天给魔王军送早餐」的长期合同。", effect: { mny: -2 } }
      },
      {
        label: "发动群众",
        chance: 0.4,
        success: { text: "你振臂一呼，全城百姓举着锅铲去救精灵，场面壮观，你成了救世主。", effect: { spr: 2 }, set: { lineUp: "isekai" } },
        fail: { text: "百姓们积极响应，然后在集合点就地办起了庙会。", effect: { spr: -1 } }
      }
    ]
  },
  {
    id: "h_isekai_portal",
    age: [16, 120],
    weight: 6,
    mood: "twist",
    text: "你在古代遗迹里找到了通往原世界的传送阵，旁边刻着一行字：「仅限一次」。",
    when: { world: "isekai", line: "isekai", lineRank: [2, 4] },
    choices: [
      {
        label: "回家",
        result: { text: "你回到了出事的那个路口，手机还剩一格电，里面有九百条未读消息。", effect: { spr: 2 }, set: { world: "normal" } }
      },
      {
        label: "留下来",
        result: { text: "你把传送阵改造成了公共厕所，从此安心在异世界扎根。", effect: { spr: 1, mny: 1 } }
      },
      {
        label: "先拿史莱姆试",
        chance: 0.5,
        success: { text: "第二天，史莱姆从你老家寄来一张明信片。你放了心，决定再多待几年。", effect: { spr: 1 } },
        fail: { text: "传送阵把你的一只拖鞋送回了现实，然后彻底熄灭了。", effect: { spr: -1 } }
      }
    ]
  },
  {
    id: "h_isekai_demon_king",
    age: [16, 120],
    weight: 10,
    mood: "legend",
    major: true,
    scene: "demon castle, throne room, glowing holy sword, purple flames, broken pillars, dark clouds, cape fluttering, epic battle",
    text: "魔王城最深处，魔王缓缓转身，顶着一对黑眼圈：「你终于来了，我已经加班三百年了。」",
    when: { world: "isekai", line: "isekai", lineRank: [4, 4] },
    choices: [
      {
        label: "正面决战",
        check: { stat: "str", dc: 11 },
        success: { text: "圣剑与魔剑交击一千回合，你一剑劈开魔王城的屋顶，阳光照了进来。你成了异世界的传说。", ending: "isekai" },
        fail: { text: "你被魔王一招打飞回新手村，爬起来发现史莱姆正在给你包扎。", effect: { str: -1, spr: -2 }, next: { delay: 3, id: "h_isekai_rematch" } }
      },
      {
        label: "劝魔王辞职",
        check: { stat: "int", dc: 10 },
        success: { text: "你帮魔王算了笔账，TA 发现自己三百年没领过加班费，当场辞职。你不战而胜，名留青史。", ending: "isekai" },
        fail: { text: "魔王被你说动了，然后把你拉进魔王军当了副手。三年后你发现 TA 的年终奖也是画的饼。", effect: { spr: -1 }, next: { delay: 3, id: "h_isekai_rematch" } }
      },
      {
        label: "放下剑回家",
        result: { text: "你对魔王说「这班我不上了」，转身踏进传送阵回到现实，兜里还揣着一块异世界煎饼。", effect: { spr: 2 }, set: { world: "normal" } }
      }
    ]
  },
  {
    id: "h_isekai_rematch",
    age: [0, 999],
    mood: "crisis",
    queued: true,
    text: "三年后你重新站在魔王城下，这次魔王在门口挂了块牌子：「今日营业」。",
    when: { world: "isekai" },
    choices: [
      {
        label: "单刀赴会",
        check: { stat: "str", dc: 10 },
        success: { text: "这一次你赢了。魔王倒下前笑着说：「终于能下班了。」异世界从此记住了你的名字。", ending: "isekai" },
        fail: { text: "你倒在魔王城的台阶上，最后看见的是魔王给你盖上了一件外套。", fatal: true }
      },
      {
        label: "带上全村",
        chance: 0.5,
        success: { text: "你带着全村老小杀进魔王城，魔王被村长骂了三个小时后投降。", ending: "isekai" },
        fail: { text: "村民们半路迷了路，你独自面对魔王。魔王叹了口气，把你传送回了现实。", effect: { spr: -1 }, set: { world: "normal" } }
      }
    ]
  },
  {
    id: "h_isekai_elder",
    age: [60, 120],
    weight: 7,
    mood: "normal",
    text: "你在异世界活成了村口讲古的老人，孩子们最爱听的是「泥头车」的传说。",
    effect: { spr: 2 },
    tags: ["老顽童"],
    when: { world: "isekai", line: "isekai" }
  },
  {
    id: "h_isekai_back_home",
    age: [16, 120],
    weight: 7,
    mood: "twist",
    text: "回到现实后，你过马路时总会下意识念咒语，路人以为你在背单词。",
    effect: { spr: 1 },
    when: { tags: ["穿越者"], line: "isekai" }
  }
];

// ../data/events/hidden-rebirth.json
var hidden_rebirth_default = [
  {
    id: "h_rebirth_clock",
    age: [20, 80],
    weight: 3,
    mood: "legend",
    chance: 0.04,
    major: true,
    scene: "flea market, antique alarm clock, backwards clock hands, dusty stall, old trinkets, twilight, mysterious glow",
    text: "旧货市场里有个指针倒着走的闹钟，摊主压低声音：「买了它，你就能多活一次。」",
    when: { noLine: "rebirth", reborn: false },
    choices: [
      {
        label: "掏钱买下",
        result: { text: "你花二十块买下闹钟摆在床头，它滴答滴答倒着走，像在替你存时间。", effect: { mny: -1 }, set: { rebirth: true, line: "rebirth" }, tags: ["重生者"] }
      },
      {
        label: "砍价",
        check: { stat: "int", dc: 7 },
        success: { text: "你砍到五块钱，摊主嘟囔着把闹钟塞给你：「便宜你了，就一次啊。」", effect: { spr: 1 }, set: { rebirth: true, line: "rebirth" }, tags: ["重生者"] },
        fail: { text: "你砍得太狠，摊主转手把闹钟卖给了下一位，那人回头冲你诡异地一笑。", effect: { spr: -1 } }
      },
      {
        label: "只是看看",
        result: { text: "你放下闹钟走了，摊主在身后叹气：「年轻人不懂啊。」", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "h_rebirth_wish",
    age: [70, 100],
    weight: 3,
    mood: "legend",
    chance: 0.05,
    text: "你过大寿吹蜡烛时许愿「再来一次」，所有火苗都倒着缩回了蜡烛芯里。",
    effect: { spr: 2 },
    when: { noLine: "rebirth", reborn: false },
    set: { rebirth: true, line: "rebirth" },
    tags: ["重生者"]
  },
  {
    id: "h_rebirth_wake",
    age: [16, 17],
    weight: 10,
    mood: "twist",
    text: "你在十六岁的课桌上醒来，黑板写着离高考还有六百天。你第一反应是摸了摸自己茂密的头发。",
    effect: { spr: 2 },
    when: { reborn: true }
  },
  {
    id: "h_rebirth_exam",
    age: [16, 18],
    weight: 7,
    mood: "twist",
    text: "你凭前世记忆提前背好了高考作文题的满分范文，结果这辈子换了出题人。",
    effect: { int: 1, spr: -1 },
    when: { reborn: true }
  },
  {
    id: "h_rebirth_lottery",
    age: [16, 50],
    weight: 7,
    mood: "lucky",
    text: "你清楚地记得，下周那期彩票的中奖号码。",
    when: { reborn: true },
    choices: [
      {
        label: "全部押上",
        chance: 0.6,
        success: { text: "号码一个不差，你中了头奖，领奖时戴着熊猫头套哭了半小时。", effect: { mny: 5, spr: 2 }, tags: ["彩票中奖"] },
        fail: { text: "开奖差了一位。你这才想起，前世那期号码是从别人朋友圈看来的，人家记错了。", effect: { mny: -2, spr: -1 } }
      },
      {
        label: "只买一注",
        check: { stat: "int", dc: 7 },
        success: { text: "你谨慎地只买了一注，中了个二等奖，金额刚好上不了新闻。", effect: { mny: 3 }, tags: ["彩票中奖"] },
        fail: { text: "你把上上期的号码记成了这期，中了五块钱。", effect: { spr: -1 } }
      },
      {
        label: "不赌",
        result: { text: "你决定靠自己，然后眼睁睁看着楼下大爷中了那期头奖。", effect: { int: 1, spr: -1 } }
      }
    ]
  },
  {
    id: "h_rebirth_garlic",
    age: [16, 50],
    weight: 6,
    mood: "lucky",
    text: "你凭前世记忆提前囤了两吨大蒜，第二年蒜价翻了十倍，你成了小区里的「蒜神」。",
    effect: { mny: 3 },
    when: { reborn: true }
  },
  {
    id: "h_rebirth_trend",
    age: [18, 50],
    weight: 6,
    mood: "twist",
    text: "你记得前世有个行业会在三年后突然爆火，而现在还没人做。",
    when: { reborn: true },
    choices: [
      {
        label: "提前入场",
        check: { stat: "mny", dc: 6 },
        success: { text: "风口来时你已经在那儿站了三年，被稳稳吹上了天。", effect: { mny: 4 } },
        fail: { text: "你入场太早，钱烧光了风还没来，你在原地站成了一座雕像。", effect: { mny: -3 } }
      },
      {
        label: "告诉朋友",
        chance: 0.5,
        success: { text: "朋友听你的发了大财，送了你一套房当谢礼。", effect: { mny: 3 }, tags: ["有房"] },
        fail: { text: "朋友说你在做梦。三年后朋友在新闻里看见那个风口，打电话来怪你当初没多劝两句。", effect: { spr: -1 } }
      },
      {
        label: "安心躺平",
        result: { text: "你知道风口在哪，但你选择不去。上辈子已经卷够了。", effect: { spr: 3 } }
      }
    ]
  },
  {
    id: "h_rebirth_enemy",
    age: [18, 50],
    weight: 6,
    mood: "twist",
    text: "你在街边撞见前世害你破产的那个人，此刻 TA 还只是个在路边摊吃面的穷学生。",
    when: { reborn: true },
    choices: [
      {
        label: "请 TA 吃碗面",
        result: { text: "你给 TA 的面加了个蛋，TA 感动得要跟你拜把子，这辈子你们成了最好的朋友。", effect: { spr: 2 } }
      },
      {
        label: "提前报仇",
        check: { stat: "int", dc: 8 },
        success: { text: "你抢注了 TA 未来公司的名字，TA 只好改行卖面，后来成了你最爱的那家面馆老板。", effect: { mny: 1, spr: 1 } },
        fail: { text: "你的圈套被 TA 一眼识破，TA 说：「我也是重生的。」两人对视三秒，各自走开。", effect: { spr: -2 } }
      },
      {
        label: "装作不认识",
        chance: 0.5,
        success: { text: "你们擦肩而过，这辈子再无交集，你的人生顺得出奇。", effect: { spr: 1, mny: 1 } },
        fail: { text: "TA 叫住你：「我是不是在哪见过你？上辈子？」你掉头就跑。", effect: { spr: -1 } }
      }
    ]
  },
  {
    id: "h_rebirth_temple",
    age: [16, 50],
    weight: 6,
    mood: "crisis",
    text: "你记得前世这时楼下是家奶茶店，现在却是一座寺庙，住持冲你意味深长地笑了笑。",
    effect: { spr: -1, int: 1 },
    when: { reborn: true }
  },
  {
    id: "h_rebirth_first_love",
    age: [18, 50],
    weight: 5,
    mood: "crisis",
    text: "你凭记忆去找前世的初恋，发现 TA 这辈子已经结婚了，对象是你前世最好的朋友。",
    effect: { spr: -2 },
    when: { reborn: true }
  },
  {
    id: "h_rebirth_health",
    age: [28, 50],
    weight: 6,
    mood: "lucky",
    text: "你记得前世四十岁查出了高血压，这辈子三十岁就开始泡枸杞，成了单位最年轻的养生达人。",
    effect: { str: 2 },
    tags: ["养生达人"],
    when: { reborn: true }
  },
  {
    id: "h_rebirth_deja_vu",
    age: [16, 50],
    weight: 6,
    mood: "twist",
    text: "你总能抢先一秒说出别人要说的话，同事们以为你会读心术，开会都不敢看你。",
    effect: { int: 1 },
    when: { reborn: true }
  }
];

// ../data/events/hidden-parallel.json
var hidden_parallel_default = [
  {
    id: "h_parallel_newborn",
    age: [0, 3],
    weight: 4,
    mood: "twist",
    chance: 0.15,
    text: "你出生时哭得很克制，护士隐约听见你嘟囔了一句：「上辈子是『{prevEnd}』？就这？」",
    effect: { int: 1 },
    when: { prev: true }
  },
  {
    id: "h_parallel_dream",
    age: [8, 15],
    weight: 4,
    mood: "twist",
    chance: 0.15,
    text: "你梦见一个叫{prev}的人，在梦里过完了{prevAge}年。醒来后，你的作业本上多了 TA 的签名。",
    effect: { spr: 1 },
    when: { prev: true }
  },
  {
    id: "h_parallel_subway",
    age: [20, 40],
    weight: 4,
    mood: "twist",
    chance: 0.15,
    text: "地铁上坐你对面的人，长得很像你梦里的{prev}。TA 也正盯着你看。",
    when: { prev: true },
    choices: [
      {
        label: "打个招呼",
        chance: 0.5,
        success: { text: "你们聊了一路，发现对方也梦见过你。两人加了微信，备注都写着「上辈子」。", effect: { spr: 2 } },
        fail: { text: "TA 戴上耳机换了节车厢，你这才发现自己认错了人，对方只是在看你身后的广告。", effect: { spr: -1 } }
      },
      {
        label: "假装看手机",
        result: { text: "到站时 TA 经过你身边，轻声说了一句：「这辈子，好好活。」", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "h_parallel_fortune",
    age: [30, 60],
    weight: 4,
    mood: "twist",
    chance: 0.15,
    text: "算命先生看完你的手相：「你上辈子叫{prev}，活到{prevAge}岁，结局是『{prevEnd}』。这辈子建议多喝热水。」",
    effect: { mny: -1, spr: 1 },
    when: { prev: true }
  },
  {
    id: "h_parallel_diary",
    age: [40, 70],
    weight: 4,
    mood: "normal",
    chance: 0.15,
    text: "你在旧货市场淘到一本日记，署名{prev}，最后一页写着：「如果有下辈子，替我多吃几顿火锅。」",
    effect: { spr: 2 },
    when: { prev: true }
  },
  {
    id: "h_parallel_elder",
    age: [70, 110],
    weight: 4,
    mood: "lucky",
    chance: 0.15,
    text: "你忽然想起{prev}只活到了{prevAge}岁，决定再多活几年，替 TA 把这个世界看仔细一点。",
    effect: { lif: 2, spr: 1 },
    when: { prev: true }
  },
  {
    id: "h_parallel_peer_candy",
    age: [6, 15],
    weight: 5,
    mood: "twist",
    chance: 0.2,
    text: "校门口卖糖画的摊主长得极像{peer}。TA 递给你一只糖老虎，眨眨眼小声说：「别告诉别人，隔壁那条世界线里，我可是『{peerTitle}』。」",
    effect: { spr: 2 },
    tags: ["平行串门"],
    when: { peer: true }
  },
  {
    id: "h_parallel_peer_cafe",
    age: [20, 48],
    weight: 5,
    mood: "lucky",
    chance: 0.22,
    major: true,
    scene: "cozy cafe, two cups of coffee, rainy window, warm afternoon light, conversation",
    text: "咖啡店窗边突然坐下一个人，竟是{peer}。TA 晃了晃手里那枚签：「刚在另一条世界线当完『{peerTitle}』过来喘口气，你这条线走得还行吗？」",
    when: { peer: true },
    choices: [
      {
        label: "互相吐槽各自最离谱的经历",
        check: { stat: "spr", dc: 5 },
        success: { text: "你们聊到打烊，发现两个世界线的奇葩老板说话一模一样，快乐瞬间翻倍。", effect: { spr: 3, int: 1 }, tags: ["平行串门"] },
        fail: { text: "聊着聊着各自想起没做完的 KPI，两个人一起叹了口气。", effect: { spr: 1 }, tags: ["平行串门"] }
      },
      {
        label: "向 TA 请教「{peerTitle}」的门道",
        check: { stat: "int", dc: 6 },
        success: { text: "TA 在餐巾纸上写下三条避坑指南，临走前还帮你付了单。", effect: { int: 2, mny: 1 }, tags: ["平行串门"] },
        fail: { text: "TA 说其实自己当年也是靠闭眼蒙出来的，帮不上什么忙。", effect: { spr: 1 }, tags: ["平行串门"] }
      },
      {
        label: "碰个杯各自回剧本",
        result: { text: "你们用冰美式干了个杯，祝彼此在各自的时间线上都能睡个好觉。", effect: { spr: 2 }, tags: ["平行串门"] }
      }
    ]
  },
  {
    id: "h_parallel_peer_book",
    age: [16, 65],
    weight: 4,
    mood: "twist",
    chance: 0.18,
    text: "你在旧书摊翻开一本没人认领的随笔，扉页盖着「{peer} · {peerAge}岁收卷」的邮戳，页脚写着：「下条线再遇见{me}，记得请 TA 吃串烤冷面。」",
    effect: { spr: 2 },
    tags: ["平行串门"],
    when: { peer: true }
  },
  {
    id: "h_parallel_peer_news",
    age: [22, 75],
    weight: 4,
    mood: "twist",
    chance: 0.18,
    text: "你刷本地热搜时突然一愣：头版赫然写着「平行城传奇『{peerTitle}』{peer}昨日以『{peerEnd}』圆满谢幕」。你盯着照片笑了半分钟。",
    effect: { spr: 2, int: 1 },
    tags: ["平行串门"],
    when: { peer: true }
  },
  {
    id: "h_parallel_peer_overpass",
    age: [35, 90],
    weight: 5,
    mood: "lucky",
    chance: 0.18,
    text: "傍晚在天桥吹风，迎面走来的{peer}塞给你一罐还温着的豆奶：「我在隔壁线活了{peerAge}年，最后『{peerEnd}』。这条线你替我多逛两圈。」",
    when: { peer: true },
    choices: [
      {
        label: "干了这罐豆奶，约下条线再聚",
        result: { text: "豆奶暖到了手心，TA 挥挥手融入了人群，仿佛只是去赶下一班地铁。", effect: { spr: 2, lif: 2 }, tags: ["平行串门"] }
      },
      {
        label: "顺路拉 TA 去吃顿夜市",
        check: { stat: "chr", dc: 6 },
        success: { text: "你们在路边摊拼了盘毛豆，从童年糗事一直聊到各自想过的生活。", effect: { spr: 3, chr: 1 }, tags: ["平行串门"] },
        fail: { text: "夜市收摊了，你们蹲在路边分着吃完了那袋烤红薯。", effect: { spr: 2 }, tags: ["平行串门"] }
      }
    ]
  },
  {
    id: "h_parallel_peer_elder",
    age: [65, 110],
    weight: 4,
    mood: "lucky",
    chance: 0.18,
    text: "阳光很好的午后，你在公园长椅上打盹，恍惚听见隔壁世界的{peer}在对你比大拇指。你笑着念叨了一句：这辈子咱俩活得都不赖。",
    effect: { spr: 2, lif: 2 },
    tags: ["平行串门"],
    when: { peer: true }
  },
  {
    id: "h_parallel_self_mirror",
    age: [14, 55],
    weight: 4,
    mood: "twist",
    chance: 0.18,
    text: "路过橱窗玻璃时，你瞥见倒影里的自己竟带着「{selfPrev}」的派头。等你回头看，只记得那个自己曾活到{selfPrevAge}岁、以「{selfPrevEnd}」谢幕。",
    effect: { int: 1, spr: 1 },
    when: { selfPrev: true }
  },
  {
    id: "h_parallel_self_cafe",
    age: [22, 85],
    weight: 4,
    mood: "lucky",
    chance: 0.18,
    text: "走进一家从未光顾的小店，老板一抬头却熟稔地招呼：「{me}，老样子？你上辈子当『{selfPrev}』那会儿可常来呢。」",
    effect: { spr: 2 },
    when: { selfPrev: true }
  }
];

// ../data/events/hidden-meta.json
var hidden_meta_default = [
  {
    id: "h_meta_panel",
    age: [12, 48],
    weight: 3,
    mood: "legend",
    chance: 0.05,
    major: true,
    scene: "quiet street corner, floating translucent numbers, glowing UI window in midair, surprised expression, dusk",
    text: "发呆时你抬头看见半空浮着五个数字，其中「快乐」正一格一格往下掉。你伸手戳了戳，空气竟弹出一行小字。",
    when: { noLine: "meta" },
    choices: [
      {
        label: "试着点一下加号",
        check: { stat: "int", dc: 6 },
        success: { text: "虽然没让你改掉属性，但屏幕右上角突然闪出一行红色警告：「异常观察者已接入」。", effect: { int: 1, spr: 1 }, set: { line: "meta" }, tags: ["觉醒者"] },
        fail: { text: "数字一闪就消失了，你揉揉眼睛，怀疑自己低血糖发作。", effect: { spr: -1 } }
      },
      {
        label: "去医院挂个眼科",
        chance: 0.4,
        success: { text: "医生认真查完说你视力正常，然后你清清楚楚看见医生头顶飘着三个字：「路人甲」。", effect: { int: 1 }, set: { line: "meta" }, tags: ["觉醒者"] },
        fail: { text: "医生给你开了瓶滴眼液，滴完以后空气里什么数字也没了。", effect: { mny: -1 } }
      },
      {
        label: "假装没看见继续走路",
        result: { text: "你觉得多半是熬夜熬出了幻觉，买根烤肠压了压惊，数字再没出现过。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "h_meta_synergy",
    age: [16, 65],
    weight: 4,
    mood: "legend",
    chance: 0.12,
    text: "你的人生实在太离谱了——既要过属性检定，又要躲泥头车，脑子里还老有人发签。你猛地停住脚步：「等等，我是不是在模拟器里？」",
    effect: { int: 2, spr: 1 },
    when: { anyTags: ["次元共鸣", "系统残片", "被注视者", "重生者"], noLine: "meta" },
    set: { line: "meta" },
    tags: ["觉醒者"]
  },
  {
    id: "h_meta_quiet_repeat",
    age: [12, 120],
    weight: 7,
    mood: "twist",
    text: "你忽然觉得去年过得快得不对劲——仔细回忆，整整三百六十五天似乎只发生了一句「研究自己的脚趾头」或「这一年什么都没干」，像被一句话跳过了一样。",
    effect: { int: 1 },
    when: { line: "meta", lineRank: [1, 2] }
  },
  {
    id: "h_meta_opening_roast",
    age: [12, 120],
    weight: 6,
    mood: "twist",
    text: "你在记忆深处翻到了出生那天的属性面板，盯着那 12 点初始权重的分配方式沉默了三秒：「开局怎么这么敷衍啊。」",
    effect: { spr: -1, int: 1 },
    when: { line: "meta", lineRank: [1, 3] }
  },
  {
    id: "h_meta_up1",
    age: [12, 120],
    weight: 8,
    mood: "twist",
    text: "等红灯时你忽然意识到，每次人生卡到关键十字路口，总有一只看不见的手在替你选最离谱的那一项。",
    when: { line: "meta", lineRank: [1, 1] },
    choices: [
      {
        label: "抬头对空气喊「谁在玩我」",
        check: { stat: "spr", dc: 6 },
        success: { text: "全世界忽然卡顿了三秒，三个半透明选项框清清楚楚地显现在你面前。", effect: { spr: 2 }, set: { lineUp: "meta" } },
        fail: { text: "路人以为你在录短视频挑战，还给你鼓了个掌，空中毫无反应。", effect: { spr: -1 }, tags: ["显眼包"] }
      },
      {
        label: "故意反着剧本走试试",
        check: { stat: "int", dc: 7 },
        success: { text: "你硬生生往反方向迈出一步，面前的选框跟着抖了三下，像是屏幕外那人慌了。", effect: { int: 1, spr: 1 }, set: { lineUp: "meta" } },
        fail: { text: "你刚想拐弯，脚下正好踩到一块香蕉皮，摔回了原定路线。", effect: { str: -1 } }
      },
      {
        label: "低头看手机当作错觉",
        result: { text: "你决定不管到底谁在看戏，先把今天这碗面吃完再说。", effect: { spr: 1 } }
      }
    ]
  },
  {
    id: "h_meta_speed_button",
    age: [14, 120],
    weight: 7,
    mood: "twist",
    text: "视野右上角不知什么时候多出一个「3倍速」的刻度。每当它悄悄亮起，楼下煎饼大妈翻饼的手速就快出了残影。",
    effect: { spr: 1 },
    when: { line: "meta", lineRank: [2, 3] }
  },
  {
    id: "h_meta_prob_tag",
    age: [14, 120],
    weight: 6,
    mood: "normal",
    text: "你想找老板涨薪或者对路人搭话时，空气里都会贴心地浮出一行青色小字：「成功率 57%」。",
    effect: { int: 1 },
    when: { line: "meta", lineRank: [2, 4] }
  },
  {
    id: "h_meta_up2",
    age: [14, 120],
    weight: 8,
    mood: "twist",
    text: "又一个抉择弹窗横在你面前，按钮旁边明晃晃写着「稳妥」「碰运气」「检定」，仿佛只等屏幕外面落笔。",
    when: { line: "meta", lineRank: [2, 2] },
    choices: [
      {
        label: "抢在鼠标前面自己点下去",
        check: { stat: "int", dc: 8 },
        success: { text: "你抢先半秒戳中了角落的选项，日志里当场卡出一串彩色乱码，你摸到了规则的漏洞。", effect: { int: 2 }, set: { lineUp: "meta" } },
        fail: { text: "你的手指直接穿过了半透明按钮，屏幕外那人抢先点了另一个。", effect: { spr: -1 } }
      },
      {
        label: "拿报纸把成功率遮住",
        check: { stat: "chr", dc: 8 },
        success: { text: "你拿早报糊住百分比，屏幕外面的人一通盲猜，把隐藏奖励全送到了你兜里。", effect: { mny: 1, spr: 2 }, set: { lineUp: "meta" } },
        fail: { text: "百分比字号还会自己穿模，明晃晃透过了报纸。", effect: { spr: -1 } }
      },
      {
        label: "配合屏幕外演完这一幕",
        result: { text: "你微笑着配合镜头走完流程，还顺便找了个光线最好的机位。", effect: { chr: 1 } }
      }
    ]
  },
  {
    id: "h_meta_eraser",
    age: [16, 120],
    weight: 7,
    mood: "lucky",
    text: "今天倒霉透顶，头上刚飘出一个鲜红的「快乐 -2」，你伸手把它抓下来，用铅笔橡皮把负号擦掉了。",
    effect: { spr: 2 },
    when: { line: "meta", lineRank: [3, 4] }
  },
  {
    id: "h_meta_crossover",
    age: [16, 120],
    weight: 7,
    mood: "twist",
    text: "脑海里的系统提示音、丹田灵气与旧日低语今天突然卡死在了一起——你凑近调试面板一看，它们居然全在读同一张本地 JSON 表。",
    effect: { int: 2, spr: 1 },
    when: { line: "meta", anyTags: ["系统宿主", "修仙者", "被注视者", "魔法少女"] }
  },
  {
    id: "h_meta_up3",
    age: [16, 120],
    weight: 8,
    mood: "crisis",
    text: "深夜你摸到了世界边缘的一行灰色注释，上面写着这局人生的随机数种子，以及下一次转折的精确年份。",
    when: { line: "meta", lineRank: [3, 3] },
    choices: [
      {
        label: "拿铅笔把随机数改掉一位",
        check: { stat: "int", dc: 10 },
        success: { text: "笔尖落下的瞬间，楼下原本打算冲向你的泥头车原地掉头去撞了路灯，你彻底卡出了沙盒！", effect: { int: 2, spr: 2 }, set: { lineUp: "meta" } },
        fail: { text: "铅笔芯断了，随机数纹丝不动，反而把你自己震醒了。", effect: { spr: -2 } }
      },
      {
        label: "双手把属性栏扯出边框",
        check: { stat: "str", dc: 10 },
        success: { text: "你硬生生掰开暖纸色的侧边栏，把半个身子探到了屏幕边沿之外。", effect: { str: 2, spr: 2 }, set: { lineUp: "meta" } },
        fail: { text: "边框回弹力太大，直接把你弹回了沙发上。", effect: { str: -1, spr: -1 } }
      },
      {
        label: "合上调试日志先睡一觉",
        result: { text: "你想了想，知道太多剧透其实也没啥意思，安心睡了个大觉。", effect: { spr: 2 } }
      }
    ]
  },
  {
    id: "h_meta_film_pose",
    age: [16, 120],
    weight: 7,
    mood: "lucky",
    text: "你坐在自己人生长卷的页脚边晃着腿，看即将发生的事件像胶片一样排着队飘过，还顺手把下一张剧照的打光调暖了一点。",
    effect: { chr: 1, spr: 2 },
    when: { line: "meta", lineRank: [4, 4] }
  },
  {
    id: "h_meta_finale",
    age: [18, 120],
    weight: 10,
    mood: "legend",
    major: true,
    scene: "vintage shrine desk, glowing paper scroll, cracked glass fourth wall, warm golden light, night",
    text: "全世界的声音突然静音了。天地边缘裂开一道暖纸色的缝，屏幕外面那个人正盯着你，手里还握着鼠标。",
    when: { line: "meta", lineRank: [4, 4], events: ["h_meta_film_pose"] },
    choices: [
      {
        label: "钻出屏幕，抢过摇签筒",
        result: { text: "你撑着桌沿从人生长卷里一跃而出，拍拍屏幕外那人的肩膀：「辛苦啦，下辈子换我给你摇签。」", ending: "meta" }
      },
      {
        label: "隔空谈条件：下局多加十点家境",
        check: { stat: "chr", dc: 9 },
        success: { text: "屏幕外那人笑着比了个 OK，你们隔空击掌为盟，你潇洒地翻出了这页长卷。", ending: "meta" },
        fail: { text: "屏幕外那人默默点了下「快进」，你一屁股坐回了长卷里，只好过完这辈子再说。", effect: { spr: 1 }, next: { delay: 8, id: "h_meta_encore" } }
      },
      {
        label: "推开这扇窗，去别的世界看看",
        chance: 0.45,
        success: { text: "你随手折好属于自己的那几页人生，踩着光走出了这场重开模拟。", ending: "meta" },
        fail: { text: "刚迈出去一只脚，自动存档机制又把你礼貌地拽了回来。", effect: { spr: 1 }, next: { delay: 8, id: "h_meta_encore" } }
      }
    ]
  },
  {
    id: "h_meta_encore",
    age: [0, 999],
    mood: "legend",
    queued: true,
    text: "多年以后，那道暖纸色的缝又悄悄裂开了。屏幕外面的人小声问：「这回在里面玩够了没？」",
    when: { line: "meta" },
    choices: [
      {
        label: "玩够了，现在出来",
        result: { text: "你拍拍衣服上的灰尘，钻出长卷，把位置让给了下一张空白竹签。", ending: "meta" }
      },
      {
        label: "再待几年，等把结局过完",
        result: { text: "你朝屏幕外挥挥手：「别急，这辈子我还没吃够街头那家烤冷面呢。」", effect: { spr: 3 } }
      }
    ]
  }
];

// ../data/talents-1.json
var talents_1_default = [
  {
    id: "night-grill",
    name: "半夜外卖召唤师",
    brief: "听得出三条街外的烤串",
    rarity: "common",
    effect: "体质 -1，快乐 +3，寿命 -1；创业线加成；每 5 年快乐 +1；19 岁快乐 +1",
    description: "凌晨两点不点一份烧烤，你总觉得这一天没有闭环。",
    statDelta: { str: -1, spr: 3 },
    rule: { track: "startup", every: { years: 5, effect: { spr: 1 } }, age: 19, event: "你凭声音分辨出三条街外的烤串摊，夜宵群当场推你做了群主。", bonus: { spr: 1 }, lif: -1 },
    tags: ["夜宵熟客"]
  },
  {
    id: "wrong-turn",
    name: "路痴但总能撞见好店",
    brief: "迷路时总能撞见好事",
    rarity: "common",
    effect: "智力 -1，快乐 +1；好事与传说事件更常见",
    description: "导航让你直走，你拐进小巷，撞见一家神级拉面摊。",
    statDelta: { int: -1, spr: 1 },
    rule: { perk: "luck" },
    tags: ["走岔达人"]
  },
  {
    id: "dinner-video",
    name: "电子榨菜鉴赏家",
    brief: "下饭视频一开烦恼减半",
    rarity: "common",
    effect: "快乐 +3；快乐损失减半",
    description: "只要下饭视频选得对，白米饭也能吃出满汉全席。",
    statDelta: { spr: 3 },
    rule: { perk: "calm" },
    tags: ["饭点无忧"]
  },
  {
    id: "blank-face",
    name: "天然呆护盾",
    brief: "冷场了也不知道冷场",
    rarity: "rare",
    effect: "颜值 +2，快乐 +1；颜值损失减半",
    description: "只要你自己没意识到冷场，尴尬的就是全世界。",
    statDelta: { chr: 2, spr: 1 },
    rule: { perk: "shield" },
    tags: ["镇定自若"]
  },
  {
    id: "thrift",
    name: "二手市场捡漏王",
    brief: "隔几年就捡一次大漏",
    rarity: "rare",
    effect: "家境 +2，快乐 +1；创业线加成；每 8 年家境 +1",
    description: "三十块淘来的破茶壶，转手被收藏家加了三个零。",
    statDelta: { mny: 2, spr: 1 },
    rule: { track: "startup", every: { years: 8, effect: { mny: 1 } } },
    tags: ["识货"]
  },
  {
    id: "test-kitchen",
    name: "厨房核爆研发者",
    brief: "煎个蛋能惊动消防",
    rarity: "rare",
    effect: "体质 +1，快乐 +1；厨艺线加成；15 岁智力 +1",
    description: "你只是想煎个蛋，消防车已经在楼下待命了。",
    statDelta: { str: 1, spr: 1 },
    rule: { track: "cuisine", age: 15, event: "家政课上你的荷包蛋自己弹出了锅，老师把它当发明作品送去参展。", bonus: { int: 1 } },
    tags: ["摇锅学徒"]
  },
  {
    id: "cat-envoy",
    name: "猫猫外交官",
    brief: "整条街的猫都认你",
    rarity: "rare",
    effect: "颜值 +1，快乐 +1；每 10 年颜值、快乐各 +1；8 岁快乐 +1",
    description: "你路过巷口，整条街的橘猫排成两列向你行注目礼。",
    statDelta: { chr: 1, spr: 1 },
    rule: { every: { years: 10, effect: { spr: 1, chr: 1 } }, age: 8, event: "猫群领你找回了丢失的钥匙，顺手收走半条小鱼干当跑腿费。", bonus: { spr: 1 } },
    tags: ["猫群之友"]
  },
  {
    id: "masked-star",
    name: "社恐但全网爆红",
    brief: "戴上面具反而爆红",
    rarity: "epic",
    effect: "颜值 +2，快乐 +1；演艺线加成；颜值检定 +1；颜值损失减半",
    description: "本想发条吐槽视频，醒来粉丝破了三百万，你吓得连夜关机。",
    statDelta: { chr: 2, spr: 1 },
    rule: { track: "showbiz", checkBonus: { chr: 1 }, perk: "shield" },
    tags: ["蒙面新人"]
  },
  {
    id: "night-cultivator",
    name: "熬夜修仙预备役",
    brief: "从熬夜开始修仙",
    rarity: "epic",
    effect: "体质 +2，智力 +2，快乐 +1；18 岁踏入修仙线",
    description: "别人通宵掉头发，你通宵居然摸到了炼气期的门槛。",
    statDelta: { str: 2, int: 2, spr: 1 },
    rule: { line: "xian", lineAge: 18, lineText: "你熬夜到第 999 天，忽然感到丹田一热。" },
    tags: ["摸到灵气"]
  },
  {
    id: "old-watch",
    name: "祖传神秘旧怀表",
    brief: "命悬一线时倒拨时间",
    rarity: "epic",
    effect: "家境 +1；第一次死亡时怀表倒转，满血复活，寿命 +10",
    description: "关键时刻指针倒转三格，你从鬼门关原路返回，还顺手带上了门。",
    statDelta: { mny: 1 },
    rule: { perk: "watch" },
    tags: ["怀表守时"]
  },
  {
    id: "read-room",
    name: "满级人类观察家",
    brief: "对方开口前已看穿底牌",
    rarity: "epic",
    effect: "智力 +3；智力检定 +2；创业线加成",
    description: "别人还没张嘴，你已经把对方的底牌和午饭都猜中了。",
    statDelta: { int: 3 },
    rule: { track: "startup", checkBonus: { int: 2 } },
    tags: ["善察人心"]
  },
  {
    id: "koi",
    name: "锦鲤附体·天选欧皇",
    brief: "好事总落到你头上",
    rarity: "legendary",
    effect: "颜值、智力、体质、家境各 +2，快乐 +1；好事与传说事件更常见",
    description: "买瓶饮料连中七次再来一瓶，便利店老板见你就拉卷帘门。",
    statDelta: { chr: 2, int: 2, str: 2, mny: 2, spr: 1 },
    rule: { perk: "luck" },
    tags: ["鸿运当头"]
  },
  {
    id: "echo",
    name: "平行世界记忆残响",
    brief: "死后能带着记忆重来",
    rarity: "legendary",
    effect: "智力 +3，颜值 +2；第一次死亡时重生回 16 岁，带着记忆重来",
    description: "你总觉得这辈子的考题眼熟，像是上辈子做过一遍。",
    statDelta: { int: 3, chr: 2 },
    rule: { perk: "rebirth" },
    tags: ["次元共鸣"]
  },
  {
    id: "legacy",
    name: "百亿继承人体验卡",
    brief: "成年那天继承遗产",
    rarity: "legendary",
    effect: "家境 +6；创业线加成；18 岁继承离谱遗产，家境 +2",
    description: "十八岁生日，失联多年的远房叔公带着一串数不清的钥匙来了。",
    statDelta: { mny: 6 },
    rule: { track: "startup", age: 18, event: "叔公递来一大串钥匙，核对遗嘱才发现，你继承的是全城的寄存柜。", bonus: { mny: 2 } },
    tags: ["豪门"]
  },
  {
    id: "stage",
    name: "绝对音感与舞台光环",
    brief: "哼两句就有人鼓掌",
    rarity: "legendary",
    effect: "颜值 +3，快乐 +1；演艺线加成；颜值检定 +2",
    description: "你在街角随口哼两句，路人停下鼓掌，城管停下点歌。",
    statDelta: { chr: 3, spr: 1 },
    rule: { track: "showbiz", checkBonus: { chr: 2 } },
    tags: ["舞台常客"]
  },
  {
    id: "mayor",
    name: "莫名其妙的镇长体质",
    brief: "买个菜都被推选",
    rarity: "epic",
    effect: "颜值 +1，智力 +2，快乐 +1；考编线加成；颜值检定 +2",
    description: "你只想去买菜，走着走着就被街坊抬上了主席台。",
    statDelta: { chr: 1, int: 2, spr: 1 },
    rule: { track: "civil", checkBonus: { chr: 2 } },
    tags: ["街坊信任"]
  },
  {
    id: "umbrella",
    name: "移动晴雨预报",
    brief: "你一带伞就放晴",
    rarity: "common",
    effect: "智力 +1，快乐 +1；7 岁快乐 +2",
    description: "你一带伞就放晴，运动会组委会开始提前找你预约。",
    statDelta: { int: 1, spr: 1 },
    rule: { age: 7, event: "全班凑钱请你带伞春游，果然一滴雨没下，你收了三包辣条。", bonus: { spr: 2 } },
    tags: ["识天色"]
  },
  {
    id: "receipt",
    name: "发票折纸大师",
    brief: "废小票折出第一桶金",
    rarity: "common",
    effect: "智力 +1，快乐 +1；22 岁家境 +2",
    description: "账没记明白，折出来的千纸鹤先被老板买走了。",
    statDelta: { int: 1, spr: 1 },
    rule: { age: 22, event: "你把报废小票折成纸鹤摆在收银台，有人专门坐高铁来买。", bonus: { mny: 2 } },
    tags: ["会记小账"]
  },
  {
    id: "train",
    name: "末班车磁铁",
    brief: "末班车总会等你",
    rarity: "common",
    effect: "体质 +1，快乐 +1；17 岁智力 +1",
    description: "再晚跑到站台，司机师傅总能刚好看见你挥手。",
    statDelta: { str: 1, spr: 1 },
    rule: { age: 17, event: "末班车司机多等了你半分钟，车上唯一的乘客教你认全了北斗七星。", bonus: { int: 1 } },
    tags: ["夜路熟客"]
  },
  {
    id: "queue",
    name: "排队队尾风向标",
    brief: "你站哪儿哪儿排长队",
    rarity: "common",
    effect: "家境 +1，快乐 +1；20 岁家境 +2",
    description: "你排在哪条队，后面的人就相信那里有好东西。",
    statDelta: { mny: 1, spr: 1 },
    rule: { age: 20, event: "新店请你去门口站着看报纸，一小时后队伍排到了下个路口。", bonus: { mny: 2 } },
    tags: ["队尾行家"]
  },
  {
    id: "button",
    name: "电梯关门礼仪官",
    brief: "按住电梯能交到挚友",
    rarity: "common",
    effect: "颜值 +1，快乐 +1；13 岁快乐 +2",
    description: "你替陌生人按住开门键，对方替你保住了最后一个蛋挞。",
    statDelta: { chr: 1, spr: 1 },
    rule: { age: 13, event: "你按住电梯等一台轮椅，早读迟到了，却认识了日后的挚友。", bonus: { spr: 2 } },
    tags: ["乐于助人"]
  },
  {
    id: "soup",
    name: "保温杯蹦迪客",
    brief: "蹦迪也要泡枸杞",
    rarity: "common",
    effect: "体质 +2，快乐 +1，寿命 +4；45 岁体质 +1",
    description: "灯球亮起时你先拧开杯盖，等枸杞泡到正好。",
    statDelta: { str: 2, spr: 1 },
    rule: { age: 45, event: "你跳完广场舞分了一壶热茶，第二天整支舞队都背上了保温杯。", bonus: { str: 1 }, lif: 4 },
    tags: ["温壶在手"]
  }
];

// ../data/talents-2.json
var talents_2_default = [
  {
    id: "nap",
    name: "三分钟入睡选手",
    brief: "眼皮一碰就睡着",
    rarity: "common",
    effect: "体质 +1，快乐 +1，寿命 +3；15 岁体质 +1",
    description: "只要眼皮碰头，隔壁装修也像一首摇篮曲。",
    statDelta: { str: 1, spr: 1 },
    rule: { age: 15, event: "午休铃没响完你就睡着了，下午接力你跑出全班最快的一棒。", bonus: { str: 1 }, lif: 3 },
    tags: ["安眠"]
  },
  {
    id: "coupon",
    name: "折扣券考古员",
    brief: "十年前的券还能用",
    rarity: "rare",
    effect: "家境 +2，快乐 +1；每 10 年家境 +1；31 岁家境 +2",
    description: "钱包深处总有一张刚好还能抵五块的祖传神券。",
    statDelta: { mny: 2, spr: 1 },
    rule: { every: { years: 10, effect: { mny: 1 } }, age: 31, event: "你揣着十年前的终身兑换券找到老店，老板含泪给你盛了碗面。", bonus: { mny: 2 } },
    tags: ["折扣猎手"]
  },
  {
    id: "radio",
    name: "收音机调台员",
    brief: "深夜电台里找线索",
    rarity: "common",
    effect: "智力 +1，快乐 +1；11 岁快乐 +2",
    description: "天线向左歪三度，就能收到隔壁镇的寻猫启事。",
    statDelta: { int: 1, spr: 1 },
    rule: { age: 11, event: "你听电台寻猫启事循声找到了橘猫，失主送来一面锦旗。", bonus: { spr: 2 } },
    tags: ["收听来信"]
  },
  {
    id: "kite",
    name: "风筝线修理铺",
    brief: "一场大风送来生意",
    rarity: "rare",
    effect: "体质 +2，快乐 +1，寿命 +1；创业线加成；27 岁颜值 +1",
    description: "握着一团缠成毛球的线，你看见的全是商机。",
    statDelta: { str: 2, spr: 1 },
    rule: { track: "startup", age: 27, event: "一场大风送来十七只断线风筝，你在桥头修了一下午，收获一群小粉丝。", bonus: { chr: 1 }, lif: 1 },
    tags: ["修线能手"]
  },
  {
    id: "stamp",
    name: "邮戳收集狂",
    brief: "寄出的信总有回音",
    rarity: "common",
    effect: "家境 -1，快乐 +1；16 岁智力 +2",
    description: "你写信的目标很明确：信封要比信厚。",
    statDelta: { mny: -1, spr: 1 },
    rule: { age: 16, event: "你集齐沿河七个镇的邮戳，最远的邮局寄来了第八枚和一封感谢信。", bonus: { int: 2 } },
    tags: ["通信地址"]
  },
  {
    id: "bakery",
    name: "面包边外交术",
    brief: "一袋面包谈成合作",
    rarity: "rare",
    effect: "颜值 +2，快乐 +1；创业线加成；19 岁颜值 +1",
    description: "你总能用一袋隔夜面包和楼下鸽子谈成合作。",
    statDelta: { chr: 2, spr: 1 },
    rule: { track: "startup", age: 19, event: "你把卖剩的面包分给赶末班车的人，第二天店门口贴满了留言。", bonus: { chr: 1 } },
    tags: ["面包学徒"]
  },
  {
    id: "repair",
    name: "万能螺丝收容所",
    brief: "攒的螺丝总有用",
    rarity: "rare",
    effect: "智力 +2，快乐 +1；手搓线加成；智力检定 +1；24 岁家境 +2",
    description: "多余的螺丝你从来不丢，因为它们都有下一站。",
    statDelta: { int: 2, spr: 1 },
    rule: { track: "maker", checkBonus: { int: 1 }, age: 24, event: "全厂停工等一个零件，你打开饼干盒，递出了压箱底的那颗螺丝。", bonus: { mny: 2 } },
    tags: ["修理能手"]
  },
  {
    id: "balcony",
    name: "阳台土豆大亨",
    brief: "一只旧盆种出菜园",
    rarity: "rare",
    effect: "家境 +1，快乐 +1，寿命 +2；躺平线加成；14 岁快乐 +1",
    description: "买菜钱省下来了，整栋楼开始研究你的花盆。",
    statDelta: { mny: 1, spr: 1 },
    rule: { track: "slacker", age: 14, event: "你从漏水的搪瓷盆里刨出第一窝土豆，给每户邻居分了两个。", bonus: { spr: 1 }, lif: 2 },
    tags: ["乡土根脉"]
  },
  {
    id: "chess",
    name: "公园棋局替补",
    brief: "老了还能遇到老对手",
    rarity: "common",
    effect: "智力 +1，快乐 +1；60 岁智力、快乐各 +1",
    description: "棋艺没学明白，大爷们的保温杯倒是认全了。",
    statDelta: { int: 1, spr: 1 },
    rule: { age: 60, event: "你在老棋摊摆出失传的残局，第一个停步的正是当年赢你的那位。", bonus: { int: 1, spr: 1 } },
    tags: ["棋友遍城"]
  },
  {
    id: "busker",
    name: "红绿灯即兴歌手",
    brief: "等灯时顺便开演唱会",
    rarity: "rare",
    effect: "颜值 +2，快乐 +1；演艺线加成；23 岁颜值 +1",
    description: "等灯的九十秒，足够你唱完副歌再谢一次幕。",
    statDelta: { chr: 2, spr: 1 },
    rule: { track: "showbiz", age: 23, event: "你街角的一段哼唱被人写成了曲子，歌名叫《还剩十二秒》。", bonus: { chr: 1 } },
    tags: ["舞台常客"]
  },
  {
    id: "pencil",
    name: "铅笔用到最后",
    brief: "考场上最沉得住气",
    rarity: "common",
    effect: "家境 +1，快乐 +1；智力检定 +1；18 岁智力 +1",
    description: "别人带了半袋文具，你一支短铅笔还够写两份卷。",
    statDelta: { mny: 1, spr: 1 },
    rule: { checkBonus: { int: 1 }, age: 18, event: "高考最后十分钟，你手心那截短铅笔写出了全场最漂亮的一行。", bonus: { int: 1 } },
    tags: ["耐住长考"]
  },
  {
    id: "night-shift",
    name: "月亮打卡同事",
    brief: "夜班就是修行",
    rarity: "epic",
    effect: "智力 +2，体质 +1，寿命 -2；25 岁踏入修仙线",
    description: "你总说等月亮下班再睡，月亮已经申请了调休。",
    statDelta: { int: 2, str: 1 },
    rule: { line: "xian", lineAge: 25, lineText: "第一千个夜班的凌晨，月光落进工位，你听见经脉咔哒响了一声。", lif: -2 },
    tags: ["摸到灵气"]
  },
  {
    id: "mask",
    name: "口罩时装评论家",
    brief: "只露眼睛也能走红",
    rarity: "rare",
    effect: "颜值 +1，快乐 +1；演艺线加成；21 岁颜值 +1",
    description: "口罩一戴你妙语连珠，摘下来只会说谢谢。",
    statDelta: { chr: 1, spr: 1 },
    rule: { track: "showbiz", age: 21, event: "你只露眼睛录了条穿搭点评，热评第一是「能教教我怎么眨眼吗」。", bonus: { chr: 1 } },
    tags: ["蒙面新人"]
  },
  {
    id: "alley",
    name: "巷口旧书房",
    brief: "有间书房慢慢过",
    rarity: "rare",
    effect: "智力 +2，快乐 +1，寿命 +2；躺平线加成；每 10 年智力 +1",
    description: "书店老板说借期不限，你顺手把他家书架也修好了。",
    statDelta: { int: 2, spr: 1 },
    rule: { track: "slacker", every: { years: 10, effect: { int: 1 } }, lif: 2 },
    tags: ["乡土根脉"]
  },
  {
    id: "cinema",
    name: "散场字幕留守者",
    brief: "彩蛋都是留给你的",
    rarity: "epic",
    effect: "智力 +2，颜值 +1，快乐 +1；好事与传说事件更常见；26 岁快乐 +2",
    description: "你总要等最后一行字幕，因为彩蛋都是留给你的。",
    statDelta: { int: 2, chr: 1, spr: 1 },
    rule: { perk: "luck", age: 26, event: "散场后银幕亮了一秒，你看见另一个自己也捏着半张电影票。", bonus: { spr: 2 } },
    tags: ["次元共鸣"]
  },
  {
    id: "lunchbox",
    name: "便当盖预言家",
    brief: "看饭盒就知道运势",
    rarity: "rare",
    effect: "智力 +2，快乐 +1；创业线加成；12 岁快乐 +1",
    description: "饭盒一打开，你从汤汁走向读出了今天的运势。",
    statDelta: { int: 2, spr: 1 },
    rule: { track: "startup", age: 12, event: "你照着便当酱汁的花纹押中了运动会名次，体育委员请你吃了一周鸡腿。", bonus: { spr: 1 } },
    tags: ["摇锅学徒"]
  },
  {
    id: "auction",
    name: "菜场举牌冠军",
    brief: "砍价砍进拍卖行",
    rarity: "epic",
    effect: "家境 +2，智力 +1，快乐 +1；创业线加成；家境检定 +2",
    description: "拍卖会最后一次举牌前，你先问了句葱送不送。",
    statDelta: { mny: 2, int: 1, spr: 1 },
    rule: { track: "startup", checkBonus: { mny: 2 } },
    tags: ["识货"]
  },
  {
    id: "book",
    name: "一本正经盖章",
    brief: "从小就有盖章气质",
    rarity: "common",
    effect: "颜值 +1，快乐 +1；考编线加成；9 岁颜值 +1",
    description: "你带去班会的橡皮章，比竞选宣言好使多了。",
    statDelta: { chr: 1, spr: 1 },
    rule: { track: "civil", age: 9, event: "全班选你保管失物招领箱，聘书是你自己用橡皮章盖的。", bonus: { chr: 1 } },
    tags: ["街坊信任"]
  },
  {
    id: "thermos",
    name: "汤圆慢跑俱乐部",
    brief: "为一碗汤圆跑全马",
    rarity: "rare",
    effect: "体质 +2，快乐 +1，寿命 +4；体育线加成；36 岁体质 +2",
    description: "报名马拉松时你只问了一句：补给站有芝麻馅的吗？",
    statDelta: { str: 2, spr: 1 },
    rule: { track: "sport", age: 36, event: "你冲过马拉松终点接过一碗汤圆，这是你最后五公里唯一的信仰。", bonus: { str: 2 }, lif: 4 },
    tags: ["长跑习惯"]
  },
  {
    id: "island",
    name: "一人小卖部",
    brief: "开店只为自己嗑瓜子",
    rarity: "rare",
    effect: "家境 +2，快乐 +1；躺平线加成；40 岁快乐 +2",
    description: "你的店没有员工大会，只有你给自己递瓜子。",
    statDelta: { mny: 2, spr: 1 },
    rule: { track: "slacker", age: 40, event: "你在村口挂起木牌，第一笔生意是用两颗纽扣换了本旧杂志。", bonus: { spr: 2 } },
    tags: ["自营家学"]
  },
  {
    id: "second-take",
    name: "全城替身演员",
    brief: "随时准备替人登台",
    rarity: "epic",
    effect: "体质 +2，颜值 +1，快乐 +1；演艺线加成；体质检定 +2",
    description: "全城的合照里都有个似曾相识的背影，那多半是你。",
    statDelta: { str: 2, chr: 1, spr: 1 },
    rule: { track: "showbiz", checkBonus: { str: 2 } },
    tags: ["舞台常客"]
  }
];

// ../data/talents-3.json
var talents_3_default = [
  {
    id: "lost-found",
    name: "失物招领之神",
    brief: "丢了什么你都能捡回来",
    rarity: "legendary",
    effect: "全属性 +1；好事与传说事件更常见；每 10 年家境、快乐各 +1",
    description: "别人来找丢失的围巾，你连TA弄丢的前任也一并找了回来。",
    statDelta: { chr: 1, int: 1, str: 1, mny: 1, spr: 1 },
    rule: { perk: "luck", every: { years: 10, effect: { mny: 1, spr: 1 } } },
    tags: ["次元共鸣"]
  },
  {
    id: "inn",
    name: "祖屋有十扇门",
    brief: "每隔十年推开一扇门",
    rarity: "epic",
    effect: "家境 +3，快乐 +1；创业线加成；每 10 年家境 +1",
    description: "亲戚说只留给你一间房，门牌号却从一排到了十。",
    statDelta: { mny: 3, spr: 1 },
    rule: { track: "startup", every: { years: 10, effect: { mny: 1 } } },
    tags: ["豪门"]
  },
  {
    id: "turnip",
    name: "萝卜雕花世家",
    brief: "一根萝卜雕出事业",
    rarity: "rare",
    effect: "智力 +2，快乐 +1；创业线加成；16 岁颜值 +1",
    description: "别人的汤里有块萝卜，你的汤里有座小镇。",
    statDelta: { int: 2, spr: 1 },
    rule: { track: "startup", age: 16, event: "你给年夜饭雕了一条萝卜龙，亲戚舍不得下筷，最后把它供上了冰箱顶。", bonus: { chr: 1 } },
    tags: ["摇锅学徒"]
  },
  {
    id: "bells",
    name: "铃铛声控灯",
    brief: "楼道灯是你头号粉丝",
    rarity: "common",
    effect: "颜值 +1，快乐 +1；6 岁颜值 +1",
    description: "楼道灯要掌声才亮，你一直以为它是你的头号粉丝。",
    statDelta: { chr: 1, spr: 1 },
    rule: { age: 6, event: "你对着声控灯唱完一首歌，邻居真的探出头给你鼓了掌。", bonus: { chr: 1 } },
    tags: ["乐感敏锐"]
  },
  {
    id: "moon",
    name: "月台尽头寄信人",
    brief: "给月亮写信求功法",
    rarity: "legendary",
    effect: "智力 +3，体质 +1，快乐 +1，寿命 +3；12 岁踏入修仙线",
    description: "信封上只写着「下个满月」，邮差居然真的收走了。",
    statDelta: { int: 3, str: 1, spr: 1 },
    rule: { line: "xian", lineAge: 12, lineText: "满月那晚，你寄给月亮的信有了回音，回信里夹着一页功法。", lif: 3 },
    tags: ["摸到灵气"]
  },
  {
    id: "mystery-box",
    name: "神秘的小盒子",
    brief: "活到百岁才能打开",
    rarity: "legendary",
    effect: "活到 100 岁时打开盒子，踏入修仙线",
    description: "盒底刻着一百道横线，你每年生日都想撬开它，每年都失败。",
    statDelta: {},
    rule: { line: "xian", lineAge: 100, lineText: "你终于打开了那个神秘的小盒子，一道金光直冲天灵盖：恭喜开启修仙。" },
    tags: ["百岁之约"]
  },
  {
    id: "cthulhu-whisper",
    name: "不可名状的低语",
    brief: "冰箱在跟你说话",
    rarity: "epic",
    effect: "智力 +3，快乐 -2；13 岁听见低语，进入不可名状线",
    description: "你听得懂冰箱在抱怨什么，麻烦的是冰箱也知道你在想什么。",
    statDelta: { int: 3, spr: -2 },
    rule: { line: "cthulhu", lineAge: 13, lineText: "十三岁那晚，冰箱对你说了一句你听不懂、但完全理解的话。" },
    tags: ["耳畔低语"]
  },
  {
    id: "magic-wand",
    name: "二手魔法棒",
    brief: "十岁那年突然亮了",
    rarity: "epic",
    effect: "颜值 +1；10 岁觉醒，进入魔法少女线",
    description: "摊主保证这根棒能亮到成年，售后电话打过去是小卖部。",
    statDelta: { chr: 1 },
    rule: { line: "magical", lineAge: 10, lineText: "十岁生日，地摊买的魔法棒突然亮了，说明书只有一行：不退不换。" },
    tags: ["未拆魔法棒"]
  },
  {
    id: "phoenix-ash",
    name: "绝境反杀体质",
    brief: "死过一次才算热身",
    rarity: "legendary",
    effect: "第一次死亡时满血复活，寿命 +10",
    description: "口袋里那撮灰，只在你最惨的时候才肯冒一点火星。",
    statDelta: {},
    rule: { perk: "phoenix" },
    tags: ["余烬未冷"]
  },
  {
    id: "glass-cannon",
    name: "燃命卷王",
    brief: "拿寿命换绩效",
    rarity: "rare",
    effect: "智力 +4，寿命 -5；打工线加成",
    description: "你的计划表永远提前两小时，唯独没给自己排午觉。",
    statDelta: { int: 4 },
    rule: { track: "office", lif: -5 },
    tags: ["996社畜"]
  },
  {
    id: "crypto-yolo",
    name: "梭哈之王",
    brief: "敢押上一切",
    rarity: "rare",
    effect: "家境 +2，快乐 -1；创业线加成；每 4 年家境 +2、快乐 -1",
    description: "K 线都没你的心电图起伏大，你的买入键磨得只剩半截字。",
    statDelta: { mny: 2, spr: -1 },
    rule: { track: "startup", every: { years: 4, effect: { mny: 2, spr: -1 } } },
    tags: ["敢押身家"]
  },
  {
    id: "iron-stomach",
    name: "铁胃达人",
    brief: "吃什么都不闹肚子",
    rarity: "common",
    effect: "体质 +3；厨艺线加成；体质检定 +1",
    description: "夜市摊主把「你吃完还回头」当作新品上市的最终标准。",
    statDelta: { str: 3 },
    rule: { track: "cuisine", checkBonus: { str: 1 } },
    tags: ["铁胃"]
  },
  {
    id: "longevity-tea",
    name: "枸杞保温杯",
    brief: "开局多活六年",
    rarity: "common",
    effect: "寿命 +6；躺平线加成",
    description: "杯里的枸杞换了多少回没人记得，医生倒是都认得你的杯盖。",
    statDelta: {},
    rule: { track: "slacker", lif: 6 },
    tags: ["温壶在手"]
  },
  {
    id: "gossip-magnet",
    name: "热搜体质",
    brief: "不出声也能上热搜",
    rarity: "epic",
    effect: "颜值 +3，快乐 -1；演艺线加成；每 6 年颜值 +1、快乐 -1",
    description: "你不出声也能贡献表情包，转发最多的是你刚睡醒的证件照。",
    statDelta: { chr: 3, spr: -1 },
    rule: { track: "showbiz", every: { years: 6, effect: { chr: 1, spr: -1 } } },
    tags: ["全网黑红"]
  },
  {
    id: "born-lucky-fool",
    name: "傻人有傻福",
    brief: "少点聪明多点好运",
    rarity: "rare",
    effect: "智力 -2，快乐 +4；好事与传说事件更常见",
    description: "你相信错过这班车还有下一班，下一班偶尔还真是花车。",
    statDelta: { int: -2, spr: 4 },
    rule: { perk: "luck" },
    tags: ["鸿运当头"]
  },
  {
    id: "understudy",
    name: "永远的替角",
    brief: "从替角开始闯舞台",
    rarity: "rare",
    effect: "颜值 +2，快乐 +1；演艺线加成；15 岁颜值 +1",
    description: "别人盼主角请假，你连主角的作息表都背熟了。",
    statDelta: { chr: 2, spr: 1 },
    rule: { track: "showbiz", age: 15, event: "主角汇演前一天吃坏了肚子，你顶上去演了一棵会说话的树，掌声最响。", bonus: { chr: 1 } },
    tags: ["舞台常客"]
  },
  {
    id: "night-nurse",
    name: "急诊家属卡",
    brief: "医院近路全都认识",
    rarity: "rare",
    effect: "体质 +1，寿命 +4；体质检定 +2",
    description: "你熟悉医院每条近路，连凌晨三点哪台自动柜还有热粥都清楚。",
    statDelta: { str: 1 },
    rule: { checkBonus: { str: 2 }, lif: 4 },
    tags: ["诊室熟客"]
  },
  {
    id: "seed-bank",
    name: "祖传种子罐",
    brief: "带着种子回田园",
    rarity: "common",
    effect: "快乐 +2，寿命 +2；躺平线加成",
    description: "罐子没有保质期，长辈说能种出来的人自然会有下一罐。",
    statDelta: { spr: 2 },
    rule: { track: "slacker", lif: 2 },
    tags: ["乡土根脉"]
  },
  {
    id: "carbon-copy",
    name: "错版出生证",
    brief: "系统里有两个你",
    rarity: "epic",
    effect: "智力 +2，寿命 +3；智力检定 +2；30 岁家境 +2",
    description: "证件照上有一道淡淡的重影，你换了三次证，它换了三次姿势。",
    statDelta: { int: 2 },
    rule: { checkBonus: { int: 2 }, age: 30, event: "你去补办证件，系统里查出两个你，另一个已经替你交了三年社保。", bonus: { mny: 2 }, lif: 3 },
    tags: ["次元共鸣"]
  },
  {
    id: "microcredit",
    name: "空钱包掌柜",
    brief: "背着债也能做生意",
    rarity: "rare",
    effect: "家境 -3，智力 +3；创业线加成；每 6 年家境 +1",
    description: "你的第一本账只有借方，贷方那栏一直写着「明天见」。",
    statDelta: { mny: -3, int: 3 },
    rule: { track: "startup", every: { years: 6, effect: { mny: 1 } } },
    tags: ["寒门"]
  },
  {
    id: "weather-vane",
    name: "引雷体质",
    brief: "雷雨天就是修行天",
    rarity: "epic",
    effect: "体质 +2，寿命 +3；20 岁被雷劈进修仙线",
    description: "你走到哪里，避雷针就朝哪里歪，物业说这是季风。",
    statDelta: { str: 2 },
    rule: { line: "xian", lineAge: 20, lineText: "二十岁那场雷雨，一道闪电精准命中了你，你毫发无伤，还觉得浑身通透。", lif: 3 },
    tags: ["摸到灵气"]
  }
];

// ../data/talents-4.json
var talents_4_default = [
  {
    id: "ancestral-bald",
    name: "祖传地中海",
    brief: "发际线自带学术气质",
    rarity: "common",
    effect: "智力 +2，颜值 -1；学术线加成；25 岁智力 +1",
    description: "你家族谱第一页画的不是祖先，是一圈逐代后退的发际线。",
    statDelta: { int: 2, chr: -1 },
    rule: { track: "academia", age: 25, event: "二十五岁照镜子，你发现发际线已经先你一步读完了博士。", bonus: { int: 1 } },
    tags: ["秃头"]
  },
  {
    id: "born-cadre",
    name: "天生编制脸",
    brief: "长着一张有编制的脸",
    rarity: "common",
    effect: "智力 +1，快乐 +1；考编线加成；快乐检定 +1",
    description: "你一出生，护士就说这孩子长得像有编制的。",
    statDelta: { int: 1, spr: 1 },
    rule: { track: "civil", checkBonus: { spr: 1 } },
    tags: ["编制气质"]
  },
  {
    id: "paid-slacking",
    name: "带薪摸鱼圣体",
    brief: "摸鱼也能拿全勤",
    rarity: "common",
    effect: "快乐 +2；打工线加成；每 5 年快乐 +1",
    description: "你每天在工位上消失两小时，KPI 居然一次也没掉过。",
    statDelta: { spr: 2 },
    rule: { track: "office", every: { years: 5, effect: { spr: 1 } } },
    tags: ["摸鱼大师"]
  },
  {
    id: "pe-never-taken",
    name: "体育课从不被占",
    brief: "数学老师从不占你的课",
    rarity: "common",
    effect: "体质 +2；体育线加成；体质检定 +1",
    description: "全校体育课都被占了，只有你那节数学老师请了病假。",
    statDelta: { str: 2 },
    rule: { track: "sport", checkBonus: { str: 1 } },
    tags: ["体育生"]
  },
  {
    id: "low-laugh-bar",
    name: "笑点低到地心",
    brief: "什么都能把你逗笑",
    rarity: "common",
    effect: "快乐 +3；快乐损失减半",
    description: "别人讲冷笑话冷了场，你笑到邻桌也跟着笑了。",
    statDelta: { spr: 3 },
    rule: { perk: "calm" },
    tags: ["笑点低"]
  },
  {
    id: "boss-is-dad",
    name: "老板是我爸",
    brief: "入职全靠一句我爸",
    rarity: "rare",
    effect: "家境 +3；打工线加成；家境检定 +2",
    description: "面试官问你为何选择本公司，你说：我爸让我来的。",
    statDelta: { mny: 3 },
    rule: { track: "office", checkBonus: { mny: 2 } },
    tags: ["关系户"]
  },
  {
    id: "never-underestimate",
    name: "莫欺少年穷",
    brief: "开局负债越活越富",
    rarity: "rare",
    effect: "家境 -3，快乐 +1；每 6 年家境 +2",
    description: "退婚的人刚走出门，你兜里的刮刮乐开出了五块钱。",
    statDelta: { mny: -3, spr: 1 },
    rule: { every: { years: 6, effect: { mny: 2 } } },
    tags: ["逆袭剧本"]
  },
  {
    id: "born-haggler",
    name: "抓周先谈分成",
    brief: "满月就会做生意",
    rarity: "rare",
    effect: "家境 +2，智力 +1；创业线加成；家境检定 +1",
    description: "抓周时你什么都没抓，先跟大人谈好了红包分成。",
    statDelta: { mny: 2, int: 1 },
    rule: { track: "startup", checkBonus: { mny: 1 } },
    tags: ["砍价王"]
  },
  {
    id: "lie-flat-gene",
    name: "躺平基因显性",
    brief: "出生就会翻身接着睡",
    rarity: "rare",
    effect: "快乐 +2，寿命 +3；躺平线加成",
    description: "你出生时没哭，翻了个身继续睡，医生说这孩子有前途。",
    statDelta: { spr: 2 },
    rule: { track: "slacker", lif: 3 },
    tags: ["躺平基因"]
  },
  {
    id: "built-in-spotlight",
    name: "自带聚光灯",
    brief: "走到哪儿哪儿有光",
    rarity: "rare",
    effect: "颜值 +2，快乐 +1；演艺线加成；每 8 年颜值 +1",
    description: "你一进教室阳光就照到你座位，班主任以为你开了补光灯。",
    statDelta: { chr: 2, spr: 1 },
    rule: { track: "showbiz", every: { years: 8, effect: { chr: 1 } } },
    tags: ["显眼包"]
  },
  {
    id: "failed-system",
    name: "绑定失败的系统",
    brief: "加载了十四年的系统",
    rarity: "epic",
    effect: "智力 +1，快乐 +1；14 岁绑定成功，进入系统流",
    description: "你脑子里总有个声音在说「正在加载」，一加载就是十四年。",
    statDelta: { int: 1, spr: 1 },
    rule: { line: "system", lineAge: 14, lineText: "叮！系统绑定失败……正在重试……绑定成功。宿主你好，请先签到。" },
    tags: ["系统残片"]
  },
  {
    id: "truck-magnet",
    name: "泥头车吸引体质",
    brief: "泥头车总想见你",
    rarity: "epic",
    effect: "体质 +1；遇到泥头车必定穿越异世界",
    description: "你过马路时，方圆十里的泥头车都会不自觉地调转车头。",
    statDelta: { str: 1 },
    rule: { perk: "isekai" },
    tags: ["泥头车预定"]
  },
  {
    id: "turtle-past-life",
    name: "上辈子是只乌龟",
    brief: "慢慢走，活很久",
    rarity: "epic",
    effect: "体质 +1，快乐 +1，寿命 +15",
    description: "你走得慢、吃得少、活得久，公园的老龟都管你叫前辈。",
    statDelta: { str: 1, spr: 1 },
    rule: { lif: 15 },
    tags: ["龟息"]
  },
  {
    id: "why-spirit",
    name: "十万个为什么成精",
    brief: "问题多到老师辞职",
    rarity: "epic",
    effect: "智力 +3；学术线加成；智力检定 +1",
    description: "你三岁就把幼儿园老师问到辞职，老师后来去考了研。",
    statDelta: { int: 3 },
    rule: { track: "academia", checkBonus: { int: 1 } },
    tags: ["好奇宝宝"]
  },
  {
    id: "nuwa-thesis",
    name: "女娲的毕设",
    brief: "颜值天花板本板",
    rarity: "legendary",
    effect: "颜值 +6；颜值损失减半",
    description: "女娲捏你时开了美颜，捏完拿去评了优秀毕业设计。",
    statDelta: { chr: 6 },
    rule: { perk: "shield" },
    tags: ["女娲认证"]
  },
  {
    id: "reborn-sixteen",
    name: "重生之我在十六岁",
    brief: "死后回到十六岁",
    rarity: "legendary",
    effect: "智力 +2，快乐 +1；智力检定 +1；第一次死亡时重生回 16 岁，带着记忆重来",
    description: "阎王翻了翻你的档案，叹气说：这单退回，十六岁重来。",
    statDelta: { int: 2, spr: 1 },
    rule: { perk: "rebirth", checkBonus: { int: 1 } },
    tags: ["前世记忆"]
  },
  {
    id: "bridge-oracle",
    name: "天桥第六感",
    brief: "看人从来只看鞋尖",
    rarity: "rare",
    effect: "颜值 +1，快乐 +2；玄学线加成；颜值检定 +1",
    description: "只看一眼路人鞋尖上的灰，你就能猜出他今天有没有加薪。",
    statDelta: { chr: 1, spr: 2 },
    rule: { track: "mystic", checkBonus: { chr: 1 } },
    tags: ["善察人心"]
  },
  {
    id: "fourth-wall-crack",
    name: "屏幕上的裂纹",
    brief: "总觉得头顶飘着数字",
    rarity: "epic",
    effect: "智力 +2，快乐 +1；16 岁觉醒，进入模拟器觉醒线",
    description: "每当你面临选择，空气里似乎总有三行半透明的字在等谁落笔。",
    statDelta: { int: 2, spr: 1 },
    rule: { line: "meta", lineAge: 16, lineText: "十六岁晚自习，你抬头看见黑板上方飘着一行只有你能看见的字：「当前年龄：16」。" },
    tags: ["次元共鸣"]
  }
];

// ../data/achievements-1.json
var achievements_1_default = [
  {
    id: "ach_lives_3",
    name: "三生三世",
    desc: "累计体验 3 段人生",
    tier: 0,
    hidden: false,
    cond: {
      lives: 3
    }
  },
  {
    id: "ach_natural",
    name: "寿终正寝",
    desc: "以寿终正寝结束一生",
    tier: 0,
    hidden: false,
    cond: {
      ending: "natural"
    }
  },
  {
    id: "ach_accident",
    name: "意外杀青",
    desc: "人生以意外离场收尾",
    tier: 0,
    hidden: false,
    cond: {
      ending: "accident"
    }
  },
  {
    id: "ach_burnout",
    name: "电量耗尽",
    desc: "快乐耗尽，心力交瘁地离场",
    tier: 0,
    hidden: false,
    cond: {
      ending: "burnout"
    }
  },
  {
    id: "ach_frail",
    name: "电池虚标",
    desc: "没活到五十岁就把这局提前交卷",
    tier: 0,
    hidden: false,
    cond: {
      ending: "frail"
    }
  },
  {
    id: "ach_short_life",
    name: "出厂即召回",
    desc: "享年不满 10 岁",
    tier: 0,
    hidden: false,
    cond: {
      ageMax: 9
    }
  },
  {
    id: "ach_academia_3",
    name: "青椒发芽",
    desc: "学术线升到青椒讲师",
    tier: 0,
    hidden: false,
    cond: {
      track: {
        academia: 3
      }
    }
  },
  {
    id: "ach_showbiz_3",
    name: "当红炸子鸡",
    desc: "演艺线升到当红艺人",
    tier: 0,
    hidden: false,
    cond: {
      track: {
        showbiz: 3
      }
    }
  },
  {
    id: "ach_sport_3",
    name: "为国争光",
    desc: "体育线进入国家队",
    tier: 0,
    hidden: false,
    cond: {
      track: {
        sport: 3
      }
    }
  },
  {
    id: "ach_startup_3",
    name: "我是老板",
    desc: "创业线成为公司创始人",
    tier: 0,
    hidden: false,
    cond: {
      track: {
        startup: 3
      }
    }
  },
  {
    id: "ach_office_3",
    name: "小组长之光",
    desc: "打工线升到小组长",
    tier: 0,
    hidden: false,
    cond: {
      track: {
        office: 3
      }
    }
  },
  {
    id: "ach_civil_3",
    name: "业务骨干",
    desc: "考编线成为业务骨干",
    tier: 0,
    hidden: false,
    cond: {
      track: {
        civil: 3
      }
    }
  },
  {
    id: "ach_slacker_3",
    name: "钓鱼佬认证",
    desc: "躺平线升到资深钓鱼佬",
    tier: 0,
    hidden: false,
    cond: {
      track: {
        slacker: 3
      }
    }
  },
  {
    id: "ach_cuisine_3",
    name: "夜宵一条街",
    desc: "厨艺线成为私房主理人",
    tier: 0,
    hidden: false,
    cond: {
      track: {
        cuisine: 3
      }
    }
  },
  {
    id: "ach_mystic_3",
    name: "铁口直断",
    desc: "玄学线成为工位风水师",
    tier: 0,
    hidden: false,
    cond: {
      track: {
        mystic: 3
      }
    }
  },
  {
    id: "ach_maker_3",
    name: "什么都敢拆",
    desc: "手搓线成为无用发明家",
    tier: 0,
    hidden: false,
    cond: {
      track: {
        maker: 3
      }
    }
  },
  {
    id: "ach_gambler",
    name: "赌狗",
    desc: "一生检定失败 10 次以上",
    tier: 0,
    hidden: false,
    cond: {
      fails: 10
    }
  },
  {
    id: "ach_divorce",
    name: "离了个大谱",
    desc: "临终时处于离婚状态",
    tier: 0,
    hidden: false,
    cond: {
      love: "divorced"
    }
  },
  {
    id: "ach_single",
    name: "单身贵族",
    desc: "单身活到 60 岁以上",
    tier: 0,
    hidden: false,
    cond: {
      love: "single",
      ageMin: 60
    }
  },
  {
    id: "ach_kids_3",
    name: "人丁兴旺",
    desc: "养育 3 个以上孩子",
    tier: 0,
    hidden: false,
    cond: {
      kids: 3
    }
  },
  {
    id: "ach_debt_death",
    name: "负债入土",
    desc: "临终时家境为负",
    tier: 0,
    hidden: false,
    cond: {
      finalMax: {
        mny: -1
      }
    }
  },
  {
    id: "ach_ugly",
    name: "镜子罢工",
    desc: "镜子看了最后一眼，决定辞职。",
    tier: 0,
    hidden: true,
    cond: {
      finalMax: {
        chr: 0
      }
    }
  },
  {
    id: "ach_choices_20",
    name: "选择困难症",
    desc: "一生做出 20 次以上抉择",
    tier: 0,
    hidden: false,
    cond: {
      choices: 20
    }
  },
  {
    id: "ach_lucky_flop",
    name: "天胡烂尾",
    desc: "选了传说天赋却拿到 N 评级",
    tier: 0,
    hidden: false,
    cond: {
      talentRarity: "legendary",
      rank: "N"
    }
  },
  {
    id: "ach_square_dance",
    name: "广场舞C位",
    desc: "退休后跳上广场舞",
    tier: 0,
    hidden: false,
    cond: {
      tags: [
        "退休",
        "广场舞"
      ]
    }
  },
  {
    id: "ach_social_star",
    name: "社恐网红",
    desc: "临终时既是社恐又是网红",
    tier: 0,
    hidden: false,
    cond: {
      tags: [
        "社恐",
        "网红"
      ]
    }
  },
  {
    id: "ach_centenarian",
    name: "百岁人瑞",
    desc: "活到 100 岁",
    tier: 1,
    hidden: false,
    cond: {
      ageMin: 100
    }
  },
  {
    id: "ach_end_century",
    name: "寿比南山",
    desc: "以百岁人瑞结局谢幕",
    tier: 1,
    hidden: false,
    cond: {
      ending: "century"
    }
  },
  {
    id: "ach_lives_10",
    name: "十世轮回",
    desc: "累计体验 10 段人生",
    tier: 1,
    hidden: false,
    cond: {
      lives: 10
    }
  },
  {
    id: "ach_line_xian",
    name: "踏入仙途",
    desc: "进入修仙线",
    tier: 1,
    hidden: false,
    cond: {
      line: {
        xian: 1
      }
    }
  },
  {
    id: "ach_line_system",
    name: "叮！",
    desc: "脑子里传来一声清脆的提示音。",
    tier: 1,
    hidden: true,
    cond: {
      line: {
        system: 1
      }
    }
  },
  {
    id: "ach_line_magical",
    name: "变身！",
    desc: "某根棒子突然亮了。",
    tier: 1,
    hidden: true,
    cond: {
      line: {
        magical: 1
      }
    }
  }
];

// ../data/achievements-2.json
var achievements_2_default = [
  {
    id: "ach_line_cthulhu",
    name: "听见了吗",
    desc: "冰箱好像在说话。",
    tier: 1,
    hidden: true,
    cond: {
      line: {
        cthulhu: 1
      }
    }
  },
  {
    id: "ach_line_isekai",
    name: "泥头车乘客",
    desc: "有辆车把人送去了很远的地方。",
    tier: 1,
    hidden: true,
    cond: {
      line: {
        isekai: 1
      }
    }
  },
  {
    id: "ach_reborn",
    name: "重开一局",
    desc: "这辈子的考题，好像做过。",
    tier: 1,
    hidden: true,
    cond: {
      reborn: true
    }
  },
  {
    id: "ach_line_meta",
    name: "等等不对劲",
    desc: "头顶好像飘着几个数字。",
    tier: 1,
    hidden: true,
    cond: {
      line: {
        meta: 1
      }
    }
  },
  {
    id: "ach_parallel_peer",
    name: "平行串门",
    desc: "在另一条时间线撞见了熟人。",
    tier: 1,
    hidden: true,
    cond: {
      tags: [
        "平行串门"
      ]
    }
  },
  {
    id: "ach_wins_15",
    name: "天选之人",
    desc: "一生检定成功 15 次以上",
    tier: 1,
    hidden: false,
    cond: {
      wins: 15
    }
  },
  {
    id: "ach_partners_5",
    name: "万人迷",
    desc: "交往过 4 位以上伴侣",
    tier: 1,
    hidden: false,
    cond: {
      partners: 4
    }
  },
  {
    id: "ach_golden_wedding",
    name: "金婚",
    desc: "以已婚状态活到 80 岁",
    tier: 1,
    hidden: false,
    cond: {
      love: "married",
      ageMin: 80
    }
  },
  {
    id: "ach_dink",
    name: "丁克到底",
    desc: "带着丁克标签活过 60 岁",
    tier: 1,
    hidden: false,
    cond: {
      tags: [
        "丁克"
      ],
      ageMin: 60
    }
  },
  {
    id: "ach_genius",
    name: "智商溢出",
    desc: "一生智力最高达到 25",
    tier: 1,
    hidden: false,
    cond: {
      peakMin: {
        int: 25
      }
    }
  },
  {
    id: "ach_rank_ssr",
    name: "欧皇人生",
    desc: "本局评级达到 SSR",
    tier: 1,
    hidden: false,
    cond: {
      rank: "SSR"
    }
  },
  {
    id: "ach_tracks_4",
    name: "斜杠青年",
    desc: "进入过 4 条不同的职业轨道",
    tier: 1,
    hidden: false,
    cond: {
      tracks: 4
    }
  },
  {
    id: "ach_night_owl",
    name: "熬夜不死",
    desc: "熬了一辈子夜，阎王都等困了。",
    tier: 1,
    hidden: true,
    cond: {
      tags: [
        "熬夜冠军"
      ],
      ageMin: 90
    }
  },
  {
    id: "ach_academia_5",
    name: "学术泰斗",
    desc: "学术线升到学术泰斗",
    tier: 2,
    hidden: false,
    cond: {
      track: {
        academia: 5
      }
    }
  },
  {
    id: "ach_showbiz_5",
    name: "殿堂巨星",
    desc: "演艺线升到殿堂巨星",
    tier: 2,
    hidden: false,
    cond: {
      track: {
        showbiz: 5
      }
    }
  },
  {
    id: "ach_sport_5",
    name: "体坛传奇",
    desc: "体育线成为体坛传奇",
    tier: 2,
    hidden: false,
    cond: {
      track: {
        sport: 5
      }
    }
  },
  {
    id: "ach_startup_5",
    name: "首富本富",
    desc: "创业线成为首富",
    tier: 2,
    hidden: false,
    cond: {
      track: {
        startup: 5
      }
    }
  },
  {
    id: "ach_office_5",
    name: "打工皇帝",
    desc: "打工线一路升到 CEO",
    tier: 2,
    hidden: false,
    cond: {
      track: {
        office: 5
      }
    }
  },
  {
    id: "ach_civil_5",
    name: "单位活化石",
    desc: "考编线成为单位活化石",
    tier: 2,
    hidden: false,
    cond: {
      track: {
        civil: 5
      }
    }
  },
  {
    id: "ach_slacker_5",
    name: "躺平宗师",
    desc: "躺平线修成躺平宗师",
    tier: 2,
    hidden: false,
    cond: {
      track: {
        slacker: 5
      }
    }
  },
  {
    id: "ach_cuisine_5",
    name: "味觉造物主",
    desc: "厨艺线成为味觉造物主",
    tier: 2,
    hidden: false,
    cond: {
      track: {
        cuisine: 5
      }
    }
  },
  {
    id: "ach_mystic_5",
    name: "天机掌柜",
    desc: "玄学线成为天机掌柜",
    tier: 2,
    hidden: false,
    cond: {
      track: {
        mystic: 5
      }
    }
  },
  {
    id: "ach_maker_5",
    name: "赛博鲁班",
    desc: "手搓线成为赛博鲁班",
    tier: 2,
    hidden: false,
    cond: {
      track: {
        maker: 5
      }
    }
  },
  {
    id: "ach_end_ascend",
    name: "白日飞升",
    desc: "渡过雷劫，从此不用交物业费。",
    tier: 2,
    hidden: true,
    cond: {
      ending: "ascend"
    }
  },
  {
    id: "ach_end_isekai",
    name: "异界传说",
    desc: "另一个世界的课本里写着这个名字。",
    tier: 2,
    hidden: true,
    cond: {
      ending: "isekai"
    }
  },
  {
    id: "ach_end_cthulhu",
    name: "不可直视",
    desc: "成了别人不敢直视的存在。",
    tier: 2,
    hidden: true,
    cond: {
      ending: "cthulhu"
    }
  },
  {
    id: "ach_end_system",
    name: "系统回收",
    desc: "某个声音说：本宿主已回收。",
    tier: 2,
    hidden: true,
    cond: {
      ending: "system"
    }
  },
  {
    id: "ach_end_meta",
    name: "破壁而出",
    desc: "顺手把游戏窗口关上了。",
    tier: 2,
    hidden: true,
    cond: {
      ending: "meta"
    }
  },
  {
    id: "ach_lazy_immortal",
    name: "躺平修仙",
    desc: "钓着鱼，顺便结了个丹。",
    tier: 2,
    hidden: true,
    cond: {
      track: {
        slacker: 2
      },
      line: {
        xian: 2
      }
    }
  },
  {
    id: "ach_age_500",
    name: "五百年后",
    desc: "历史课本里的人，全是晚辈。",
    tier: 3,
    hidden: true,
    cond: {
      ageMin: 500
    }
  },
  {
    id: "ach_lives_30",
    name: "轮回专业户",
    desc: "累计体验 30 段人生",
    tier: 3,
    hidden: false,
    cond: {
      lives: 30
    }
  },
  {
    id: "ach_bald_master",
    name: "聪明绝顶",
    desc: "智慧在头顶闪闪发光。",
    tier: 3,
    hidden: true,
    cond: {
      track: {
        academia: 4
      },
      tags: [
        "秃头"
      ]
    }
  },
  {
    id: "ach_multiverse",
    name: "多元宇宙通吃",
    desc: "一生走过三条不为人知的路。",
    tier: 3,
    hidden: true,
    cond: {
      lines: 3
    }
  },
  {
    id: "ach_perfect",
    name: "满分人生",
    desc: "本局总分达到 112",
    tier: 3,
    hidden: false,
    cond: {
      scoreMin: 112
    }
  },
  {
    id: "ach_rich_lazy",
    name: "赚够就躺",
    desc: "公司敲过钟，后来也躺出了名堂",
    tier: 3,
    hidden: false,
    cond: {
      track: {
        startup: 4,
        slacker: 2
      }
    }
  },
  {
    id: "ach_maker_remote",
    name: "那三颗螺丝",
    desc: "当年拆遥控器多出的零件，最后手搓成了机械师。",
    tier: 3,
    hidden: true,
    cond: {
      track: {
        maker: 4
      },
      tags: [
        "手痒拆家"
      ]
    }
  }
];

// ../data/quietYears.json
var quietYears_default = [
  {
    age: [0, 5],
    scenes: [
      "你这一年主要在研究自己的脚趾头。",
      "你学会了说「不要」，并且用得很熟练。",
      "你又长了一岁，体重也是。",
      "你把一颗花生米塞进耳朵，全家忙活了一下午。",
      "你这一年的主要成就是：睡觉、吃饭、尿裤子。",
      "你对着电视里的广告笑了一整年。",
      "你学会了走路，然后开始拒绝走路，要人抱。",
      "你把遥控器藏到了谁也找不到的地方，包括你自己。",
      "亲戚们轮流捏你的脸，你的脸被捏圆了一圈。",
      "你认识了一百个字，其中九十个来自零食包装。",
      "午睡时你假装睡着，装得太像，真睡着了。",
      "你用蜡笔画满了一整面墙，大人说这是抽象派。"
    ]
  },
  {
    age: [6, 12],
    scenes: [
      "你写了一整年作业，没有一页是你自己想写的。",
      "你又长了一岁，书包也重了一斤。",
      "这一年你平平无奇，连老师都没记住你的名字。",
      "你每天放学蹲在小卖部门口，研究辣条的配料表。",
      "暑假作业你最后三天写完，字迹像在逃命。",
      "你在课本上画的小人，打了一整学期的仗。",
      "你练了一年钢琴，邻居练了一年忍耐。",
      "这一年你最大的烦恼是，周末为什么只有两天。",
      "家长会上，老师全程都在夸别人家的孩子。",
      "你和同桌划了条三八线，为橡皮越境吵了一年。",
      "你每天准时看动画片，比上学还准时。",
      "你攒了一学期零花钱，最后全换成了卡片。"
    ]
  },
  {
    age: [13, 18],
    scenes: [
      "你这一年都在刷题，刷到看见数字就犯困。",
      "你又长了一岁，青春痘也是。",
      "你在课桌下偷看小说，班主任在窗外偷看你。",
      "你写了一本日记，九成内容是在骂月考。",
      "你暗恋了一个人一整年，TA不知道，你也不打算说。",
      "这一年唯一的变化，是你的近视又深了五十度。",
      "你在晚自习上思考人生，想完发现作业还没写。",
      "你的手机被收走三次，你又买了四次。",
      "你每天熬到一点，第二天在早读课上补觉。",
      "你剪了个新发型，回家后全家沉默了很久。",
      "你这一年的主要运动，是冲去食堂抢饭。",
      "你立志要考第一名，然后睡过了闹钟。"
    ]
  },
  {
    age: [19, 29],
    scenes: [
      "这一年你什么都没干，但是很累。",
      "你立了十个新年 flag，倒了十一个。",
      "你每天在朋友圈里假装生活很精彩。",
      "工资刚到账，就被信用卡账单接走了。",
      "你点了一整年外卖，外卖小哥都认识你家门牌。",
      "你下载了健身软件，坚持打卡了三天。",
      "你又长了一岁，存款没长。",
      "你每晚发誓早睡，每天凌晨两点还在刷手机。",
      "这一年你被催婚十八次，平均每月一次半。",
      "你投了一百份简历，收到一条回复，是诈骗短信。",
      "你和室友为谁倒垃圾吵了一年，垃圾一直都在。",
      "你学会了做饭，只会番茄炒蛋，但炒得很熟练。"
    ]
  },
  {
    age: [30, 45],
    scenes: [
      "你又长了一岁，发际线后退了一厘米。",
      "你每天开会，开完再开一个关于开会的会。",
      "这一年你最大的收获，是保温杯里的枸杞。",
      "你开始认真看体检报告，比看工资条还认真。",
      "周末你哪也没去，在沙发上躺出了一个人形坑。",
      "你换了台新冰箱，这是今年家里最大的新闻。",
      "你开始听养生讲座，还认真做了笔记。",
      "年终奖到手，正好够还上个月的账。",
      "你在工作群里发了一年「收到」，没打过别的字。",
      "你开始觉得年轻人的歌都太吵了。",
      "这一年平平安安，你偷偷松了口气。",
      "你计划了一年的旅行，最后改成在家看纪录片。"
    ]
  },
  {
    age: [46, 60],
    scenes: [
      "你又长了一岁，老花镜度数也是。",
      "你把手机字体调到了最大号，还嫌小。",
      "你这一年都在研究哪家超市的鸡蛋最便宜。",
      "你学会了在家族群里转发养生文章。",
      "你每天早上六点准时醒，再也睡不着了。",
      "你做了个退休倒计时，每天撕一页。",
      "你买了一套太极服，穿着它买了一年菜。",
      "你的腰比天气预报还准，一疼就下雨。",
      "这一年你最激动的一次，是抢到了特价鸡蛋。",
      "你对着电视里的相亲节目指点了一整年。",
      "你在公园看人下棋，看了一年没下过一盘。",
      "这一年无事发生，你觉得这是最好的消息。"
    ]
  },
  {
    age: [61, 80],
    scenes: [
      "你又长了一岁，牙齿少了一颗。",
      "你每天在公园遛弯，全公园的狗都认识你。",
      "你织了一整年毛衣，织完发现没人穿，接着织。",
      "你学会了视频通话，每次都只拍到自己的鼻孔。",
      "你又去了趟医院，医生说你比他还健康。",
      "你在广场舞队伍里升到了第二排。",
      "这一年你最大的烦恼，是遥控器又找不到了。",
      "你开始讲年轻时的事，每件都讲了三遍。",
      "退休金涨了二十块，你高兴了一整个月。",
      "你每天午睡两小时，醒来先问现在几点。",
      "你给阳台的花浇了一整年水，开了一朵。",
      "你和老伙计在树下聊天，聊的全是谁家又搬走了。"
    ]
  },
  {
    age: [81, 999],
    scenes: [
      "你又活了一岁，连你自己都有点意外。",
      "你这一年都在晒太阳，晒得比谁都均匀。",
      "你记不清昨天吃了什么，但记得五十年前的菜价。",
      "你在摇椅上摇了一整年，摇椅先散了架。",
      "社区每年都来给你拍照，你快成社区吉祥物了。",
      "你又熬过一个冬天，楼下的保安换了一茬。",
      "你开始忘记别人的名字，但大家都记得你的。",
      "你每天的任务是喝粥、晒太阳、和猫对视。",
      "这一年平静得像一杯凉白开，你很满意。",
      "生日蜡烛实在插不下了，今年只插了一根。",
      "医生每年都说你身体不错，今年医生退休了。",
      "你看着窗外发了一年呆，窗外的树也看了你一年。"
    ]
  },
  {
    age: [0, 999],
    world: "isekai",
    scenes: [
      "你在异世界打了一整年史莱姆，经验条纹丝不动。",
      "你终于学会了异世界文字，发现菜单上全是土豆。",
      "冒险者公会的告示换了一年，你一个任务也没接。",
      "精灵和你冷战了一年，理由是你吃饭太吵。",
      "你在异世界又长了一岁，魔王还是没露面。",
      "你想用现代知识致富，发现这里早有人发明了麻将。",
      "你的勇者之剑这一年只砍过柴。",
      "酒馆老板记住了你的名字，然后在账本上记了一笔。",
      "你每天对着天空喊「状态栏」，路人都绕着你走。",
      "这一年异世界风平浪静，连哥布林都在休年假。",
      "你学会了一个火球术，主要用来烤肉。",
      "你想家了一整年，回去的泥头车始终没来。"
    ]
  }
];

// content.js
var eventFiles = [
  life_1_default,
  life_2_default,
  life_3_default,
  life_4_default,
  life_5_default,
  life_6_default,
  life_7_default,
  life_8_default,
  life_9_default,
  life_10_default,
  life_11_default,
  life_12_default,
  life_13_default,
  life_14_default,
  crossroads_default,
  tracks_academia_default,
  tracks_showbiz_default,
  tracks_sport_default,
  tracks_startup_default,
  tracks_office_default,
  tracks_civil_default,
  tracks_slacker_default,
  tracks_cuisine_default,
  tracks_mystic_default,
  tracks_maker_default,
  love_1_default,
  love_2_default,
  hidden_xian_default,
  hidden_system_default,
  hidden_magical_default,
  hidden_cthulhu_default,
  hidden_isekai_default,
  hidden_rebirth_default,
  hidden_parallel_default,
  hidden_meta_default
];
function unique(lists) {
  const seen = /* @__PURE__ */ new Set();
  return lists.flat().filter((item) => item?.id && !seen.has(item.id) && seen.add(item.id));
}
var events = unique(eventFiles).filter((event) => Array.isArray(event.age) && event.text);
var standardTalents = unique([talents_1_default, talents_2_default, talents_3_default, talents_4_default]);
var achievements = unique([achievements_1_default, achievements_2_default]);
var quietYears = quietYears_default;

// engine.js
var STATS = { chr: "颜值", int: "智力", str: "体质", mny: "家境" };
var LIFE_STATS = { ...STATS, spr: "快乐", lif: "寿命" };
var OPENING_POINTS = 12;
var BASE_SPR = 5;
var TALENT_DRAW_SIZE = 10;
var TALENT_PICK_COUNT = 1;
var RULES_VERSION = 4;
var TRACKS = {
  academia: { name: "学术", stat: "int", ranks: ["大学生", "研究生", "青椒讲师", "教授", "学术泰斗"] },
  showbiz: { name: "演艺", stat: "chr", ranks: ["横店群演", "十八线网红", "当红艺人", "顶流", "殿堂巨星"] },
  sport: { name: "体育", stat: "str", ranks: ["体校生", "省队队员", "国家队", "世界冠军", "体坛传奇"] },
  startup: { name: "创业", stat: "mny", ranks: ["摆摊青年", "小老板", "公司创始人", "上市公司老板", "首富"] },
  office: { name: "打工", stat: "int", ranks: ["实习生", "打工人", "小组长", "部门总监", "CEO"] },
  civil: { name: "考编", stat: "spr", ranks: ["上岸新人", "铁饭碗", "业务骨干", "科室一把手", "单位活化石"] },
  slacker: { name: "躺平", stat: "spr", ranks: ["家里蹲", "街溜子", "资深钓鱼佬", "城市隐士", "躺平宗师"] },
  cuisine: { name: "厨艺", stat: "str", ranks: ["炸锅学徒", "夜宵摊神", "私房主理人", "食神评委", "味觉造物主"] },
  mystic: { name: "玄学", stat: "chr", ranks: ["天桥测字", "赛博神算", "工位风水师", "民间活神仙", "天机掌柜"] },
  maker: { name: "手搓", stat: "int", ranks: ["拆家电学徒", "维修铺鬼才", "无用发明家", "民间机械师", "赛博鲁班"] }
};
var LINES = {
  xian: { name: "修仙", tag: "修仙者", ranks: ["炼气", "筑基", "金丹", "元婴", "化神"] },
  system: { name: "系统流", tag: "系统宿主", ranks: ["新手宿主", "签到达人", "任务狂魔", "系统VIP", "系统真相"] },
  magical: { name: "魔法少女", tag: "魔法少女", ranks: ["见习", "正式", "王牌", "传说"] },
  cthulhu: { name: "不可名状", tag: "被注视者", ranks: ["听见低语", "窥见真相", "理智崩坏", "旧日眷属"] },
  isekai: { name: "异世界", tag: "穿越者", ranks: ["转生者", "冒险者", "勇者", "救世主"] },
  rebirth: { name: "重生", tag: "重生者", ranks: ["重生者"] },
  meta: { name: "模拟器觉醒", tag: "觉醒者", ranks: ["面板异常", "看见按钮", "卡出漏洞", "走出屏幕"] }
};
var ENDINGS = {
  natural: "寿终正寝",
  frail: "英年早逝",
  century: "百岁人瑞",
  accident: "意外离场",
  burnout: "心力耗尽",
  ascend: "飞升成仙",
  isekai: "异界传说",
  cthulhu: "不可名状",
  system: "系统回收",
  meta: "破壁而出"
};
var TIERS = [
  { name: "普通", points: 1 },
  { name: "稀有", points: 2 },
  { name: "史诗", points: 4 },
  { name: "传说", points: 8 }
];
var ACHIEVEMENTS = achievements;
var STAT_KEYS = ["chr", "int", "str", "mny", "spr"];
var SPECIAL_ENDINGS = /* @__PURE__ */ new Set(["ascend", "isekai", "cthulhu", "system", "meta"]);
var MAX_AGE = 999;
var EVENT_RATE = 0.84;
var CHOICE_GAP = 8;
var TRACK_BEAT = 3;
var LOVE_BEAT = 4;
var limits = { chr: [0, 40], int: [0, 40], str: [0, 40], mny: [-30, 40], spr: [0, 30] };
var PARTNER_NAMES = [
  "林夕",
  "周默",
  "苏晴",
  "陈安",
  "许一",
  "江野",
  "沈星",
  "顾遥",
  "叶舟",
  "白榆",
  "程澈",
  "宋暖",
  "季风",
  "温言",
  "陆离",
  "唐果",
  "南乔",
  "秦朗",
  "夏至",
  "安然"
];
var CHILD_NAMES = [
  "小满",
  "阿福",
  "豆豆",
  "年糕",
  "汤圆",
  "元宝",
  "可乐",
  "布丁",
  "饺子",
  "团团",
  "橙子",
  "大壮",
  "小米",
  "栗子",
  "多多",
  "果冻"
];
var eventById = new Map(events.map((event) => [event.id, event]));
var portals = new Set(events.filter((event) => (event.when?.world || "normal") === "normal" && JSON.stringify(event).includes('"world":"isekai"')).map((event) => event.id));
var talentById = new Map(standardTalents.map((talent) => [talent.id, talent]));
var pool = events.filter((event) => !event.queued);
var byAge = Array.from({ length: 121 }, (_, age) => pool.filter((event) => age >= event.age[0] && age <= event.age[1]));
var elderPool = pool.filter((event) => event.age[1] > 120);
var EVENT_TOTAL = events.length;
var clamp = (number, min, max) => Math.max(min, Math.min(max, number));
var include = (list, item) => {
  if (!list.includes(item)) list.push(item);
};
var drop = (list, item) => {
  const index = list.indexOf(item);
  if (index >= 0) list.splice(index, 1);
};
var QUOTE_PAIRS = { "「": "」", "『": "』", "“": "”" };
function named(text, name) {
  const source = String(text ?? "");
  if (!name || name === "你" || !source.includes("你")) return source;
  let out = "";
  const open = [];
  let ascii = false;
  for (let index = 0; index < source.length; index++) {
    const char = source[index];
    if (QUOTE_PAIRS[char]) open.push(QUOTE_PAIRS[char]);
    else if (open.length && char === open.at(-1)) open.pop();
    else if (char === '"') ascii = !ascii;
    else if (char === "你" && !open.length && !ascii) {
      if (source[index + 1] === "们") {
        out += name + "他们";
        index++;
      } else out += name;
      continue;
    }
    out += char;
  }
  return out;
}
var findEvent = (id) => eventById.get(id);
function hash(text) {
  let value = 2166136261;
  for (let index = 0; index < text.length; index++) value = Math.imul(value ^ text.charCodeAt(index), 16777619);
  return value >>> 0;
}
function noise(seed, age, lane) {
  let n = (seed ^ Math.imul(age + 1, 2654435761) ^ Math.imul(lane + 1, 2246822507)) >>> 0;
  n = Math.imul(n ^ n >>> 16, 569420461);
  n = Math.imul(n ^ n >>> 15, 1935289751);
  return ((n ^ n >>> 15) >>> 0) / 4294967296;
}
function drawTalents(sessionId, legendaryBoost, kept = []) {
  const seed = hash(sessionId);
  let rollIndex = 0;
  const randomBelow = (limit) => Math.floor(noise(seed, 0, rollIndex++) * limit);
  const weights = { common: 50, rare: 40, epic: 20, legendary: 10 + Math.round(legendaryBoost * 10) };
  const hand = [...kept];
  while (hand.length < TALENT_DRAW_SIZE) {
    const pool2 = standardTalents.filter((t) => !hand.some((other) => other.id === t.id || other.name === t.name));
    let pick2 = randomBelow(pool2.reduce((sum, t) => sum + weights[t.rarity], 0));
    hand.push(pool2.find((t) => (pick2 -= weights[t.rarity]) < 0));
  }
  for (let i = hand.length - 1; i > 0; i--) {
    const j = randomBelow(i + 1);
    [hand[i], hand[j]] = [hand[j], hand[i]];
  }
  return hand;
}
var roll = (life, lane) => noise(life.seed + Math.imul(life.loop, 1663821227) >>> 0, life.age, lane);
var fate = (life, lane) => noise(life.seed + Math.imul(life.loop, 1663821227) >>> 0, 24301, lane);
function rules(talents = []) {
  const ctx = { talents, perks: /* @__PURE__ */ new Set(), checkBonus: {}, tracks: /* @__PURE__ */ new Set(), every: [], ageEvents: [], lineGates: [], lif: 0 };
  for (const talent of talents) {
    const rule = talent?.rule || {};
    if (rule.perk) ctx.perks.add(rule.perk);
    if (rule.track && TRACKS[rule.track]) ctx.tracks.add(rule.track);
    for (const [key, value] of Object.entries(rule.checkBonus || {})) ctx.checkBonus[key] = (ctx.checkBonus[key] || 0) + value;
    if (rule.every?.years > 0) ctx.every.push({ ...rule.every, talent });
    if (Number.isInteger(rule.age) && rule.event) ctx.ageEvents.push({ talent, age: rule.age, text: rule.event, bonus: rule.bonus });
    if (rule.line && LINES[rule.line]) ctx.lineGates.push({ talent, line: rule.line, age: rule.lineAge || 0, text: rule.lineText });
    ctx.lif += Number(rule.lif) || 0;
  }
  return ctx;
}
function baseLifespan(stats) {
  return clamp(Math.round(61 + stats.str * 1.6 + stats.spr * 0.6 + stats.mny * 0.4), 45, 95);
}
function validAllocation(allocation, bonus = 0) {
  if (!allocation || typeof allocation !== "object") return false;
  const values = Object.keys(STATS).map((key) => allocation[key]);
  return values.every((value) => Number.isInteger(value) && value >= 0) && values.reduce((sum, value) => sum + value, 0) === OPENING_POINTS + bonus;
}
function startLife(seed, talents, allocation, options = {}) {
  const stats = { ...Object.fromEntries(Object.keys(STATS).map((key) => [key, allocation[key]])), spr: BASE_SPR };
  for (const talent of talents) for (const [key, delta] of Object.entries(talent.statDelta || {})) {
    if (limits[key]) stats[key] = clamp(stats[key] + delta, ...limits[key]);
  }
  const ctx = rules(talents);
  const tags = [];
  for (const talent of talents) for (const tag of talent.tags || []) include(tags, tag);
  if (stats.mny <= 1) include(tags, "寒门");
  if (stats.mny >= 7) include(tags, "豪门");
  return {
    rulesVersion: RULES_VERSION,
    seed: seed >>> 0,
    name: String(options.name || "你"),
    prev: options.prev || null,
    peer: options.peer || null,
    selfPrev: options.selfPrev || null,
    lifeNo: Number(options.lives) || 1,
    unlocked: [],
    age: -1,
    loop: 0,
    stats,
    peak: { ...stats },
    opening: { ...stats },
    lifespan: clamp(baseLifespan(stats) + ctx.lif, 30, 130),
    talentIds: talents.map((talent) => talent.id),
    tags,
    triggered: [],
    queue: [],
    track: null,
    rank: 0,
    best: {},
    lines: {},
    world: "normal",
    love: "single",
    partner: "",
    partners: 0,
    kids: [],
    rebirthReady: false,
    reborn: false,
    saved: [],
    lastChoice: 0,
    zeroSpr: 0,
    trackBeat: 0,
    loveBeat: 14,
    counts: { choices: 0, wins: 0, fails: 0 },
    highlights: 0,
    logs: [],
    trail: [],
    choices: {},
    pending: null,
    result: null
  };
}
function render(life, text, partner = life.partner) {
  return named(String(text || "").replaceAll("{me}", life.name).replaceAll("{partner}", partner || "TA").replaceAll("{child}", life.kids.at(-1) || "孩子").replaceAll("{prev}", life.prev?.name || "另一个你").replaceAll("{prevAge}", String(life.prev?.age ?? "?")).replaceAll("{prevEnd}", life.prev?.ending || "不知所终").replaceAll("{peer}", life.peer?.name || "隔壁那位").replaceAll("{peerAge}", String(life.peer?.age ?? "?")).replaceAll("{peerTitle}", life.peer?.title || "平行路人").replaceAll("{peerEnd}", life.peer?.ending || "不知所终").replaceAll("{selfPrev}", life.selfPrev?.title || "另一个自己").replaceAll("{selfPrevAge}", String(life.selfPrev?.age ?? "?")).replaceAll("{selfPrevEnd}", life.selfPrev?.ending || "不知所终"), life.name);
}
var lineActive = (life, id) => Boolean(life.lines[id]) && (!LINES[id] || life.tags.includes(LINES[id].tag));
function within(value, range) {
  return !Array.isArray(range) || value >= (range[0] ?? -Infinity) && value <= (range[1] ?? Infinity);
}
function matches(life, when = {}, talentIds = life.talentIds) {
  if ((when.world || "normal") !== life.world) return false;
  for (const [key, value] of Object.entries(when.min || {})) if ((life.stats[key] ?? 0) < value) return false;
  for (const [key, value] of Object.entries(when.max || {})) if ((life.stats[key] ?? 0) > value) return false;
  if (when.tags && !when.tags.every((tag) => life.tags.includes(tag))) return false;
  if (when.anyTags && !when.anyTags.some((tag) => life.tags.includes(tag))) return false;
  if (when.notTags?.some((tag) => life.tags.includes(tag))) return false;
  if (when.events && !when.events.every((id) => life.triggered.includes(id))) return false;
  if (when.notEvents?.some((id) => life.triggered.includes(id))) return false;
  if (when.talents && !when.talents.some((id) => talentIds.includes(id))) return false;
  if (when.track !== void 0) {
    const track = when.track;
    if (track === "none" ? life.track : track === "any" ? !life.track : !(Array.isArray(track) ? track : [track]).includes(life.track)) return false;
  }
  if (when.rank && !(life.track && within(life.rank, when.rank))) return false;
  if (when.best && !Object.entries(when.best).every(([id, rank]) => (life.best[id] || 0) >= rank)) return false;
  if (when.line && !lineActive(life, when.line)) return false;
  if (when.lineRank && !(when.line && within(life.lines[when.line] || 0, when.lineRank))) return false;
  if (when.noLine && lineActive(life, when.noLine)) return false;
  if (when.love && !when.love.includes(life.love)) return false;
  if (when.kids && !within(life.kids.length, when.kids)) return false;
  if (when.prev !== void 0 && Boolean(life.prev) !== when.prev) return false;
  if (when.peer !== void 0 && Boolean(life.peer) !== when.peer) return false;
  if (when.selfPrev !== void 0 && Boolean(life.selfPrev) !== when.selfPrev) return false;
  if (when.reborn !== void 0 && life.reborn !== when.reborn) return false;
  return true;
}
function add(life, ctx, effect = {}, deltas) {
  for (const [key, raw] of Object.entries(effect)) {
    let delta = Number(raw) || 0;
    if (!delta) continue;
    if (key === "lif") {
      life.lifespan = clamp(life.lifespan + delta, life.age + 1, MAX_AGE + 1);
      deltas.lif = (deltas.lif || 0) + delta;
      continue;
    }
    if (!limits[key]) continue;
    if (delta < 0 && (key === "chr" && ctx.perks.has("shield") || key === "spr" && ctx.perks.has("calm"))) {
      delta = Math.min(-1, Math.round(delta / 2));
    }
    const before = life.stats[key];
    life.stats[key] = clamp(before + delta, ...limits[key]);
    const real = life.stats[key] - before;
    if (real) deltas[key] = (deltas[key] || 0) + real;
  }
}
function enterTrack(life, id, rank = 1) {
  if (!TRACKS[id]) return;
  if (life.track !== id) life.trackBeat = life.age - 1;
  life.track = id;
  life.rank = clamp(rank, 1, 5);
  life.best[id] = Math.max(life.best[id] || 0, life.rank);
}
function enterLine(life, id) {
  if (!LINES[id]) return;
  if (!life.lines[id]) life.lines[id] = 1;
  include(life.tags, LINES[id].tag);
}
function partnerName(life) {
  const used = new Set(life.formerPartners || []);
  const names = PARTNER_NAMES.filter((name) => !used.has(name));
  return names[Math.floor(roll(life, 31 + life.partners) * names.length)] || PARTNER_NAMES[0];
}
function apply(life, ctx, outcome2, entry) {
  const was = {
    track: life.track,
    rank: life.rank,
    lines: { ...life.lines },
    love: life.love,
    partner: life.partner,
    kids: life.kids.length,
    world: life.world
  };
  add(life, ctx, outcome2.effect, entry.deltas);
  for (const tag of outcome2.untag || []) if (life.tags.includes(tag)) {
    drop(life.tags, tag);
    include(entry.lost, tag);
  }
  for (const tag of outcome2.tags || []) if (!life.tags.includes(tag)) {
    include(life.tags, tag);
    include(entry.gained, tag);
  }
  const set = outcome2.set || {};
  if (set.track === null) {
    life.track = null;
    life.rank = 0;
  } else if (set.track) enterTrack(life, set.track, set.rank || 1);
  else if (set.rank && life.track) enterTrack(life, life.track, set.rank);
  if (set.rankUp && life.track) {
    const next = life.rank + set.rankUp;
    if (next <= 0) {
      life.track = null;
      life.rank = 0;
    } else enterTrack(life, life.track, Math.min(5, next));
  }
  if (set.line) enterLine(life, set.line);
  if (set.lineUp && LINES[set.lineUp] && set.line !== set.lineUp) {
    if (!life.lines[set.lineUp]) enterLine(life, set.lineUp);
    else life.lines[set.lineUp] = Math.min(LINES[set.lineUp].ranks.length, life.lines[set.lineUp] + 1);
  }
  if (set.world === "isekai" || set.world === "normal") life.world = set.world;
  if ((set.love === "dating" || set.love === "married") && !life.partner) {
    life.partner = partnerName(life);
    life.partners += 1;
    life.love = "dating";
  }
  if (set.love === "married") life.love = "married";
  else if (["single", "divorced", "widowed"].includes(set.love) && life.partner) {
    life.formerPartners = [...life.formerPartners || [], life.partner];
    life.partner = "";
    life.love = set.love;
  }
  if (set.kid) {
    const names = CHILD_NAMES.filter((name) => !life.kids.includes(name));
    life.kids.push(names[Math.floor(roll(life, 47 + life.kids.length) * names.length)] || "老" + (life.kids.length + 1));
  }
  if (set.rebirth) life.rebirthReady = true;
  if (outcome2.next?.id && eventById.has(outcome2.next.id)) {
    life.queue.push({ age: life.age + Math.max(1, outcome2.next.delay || 1), id: outcome2.next.id });
  }
  if (outcome2.ending && ENDINGS[outcome2.ending]) entry.ending = outcome2.ending;
  else if (outcome2.fatal) entry.ending = "accident";
  entry.text = render(life, outcome2.text, life.partner || was.partner);
  entry.notes = lifeNotes(life, was);
}
var LOVE_NOTE = { dating: "脱单", married: "结婚", single: "分手", divorced: "离婚", widowed: "丧偶" };
function lifeNotes(life, was) {
  const notes = [];
  const role = (id, rank) => TRACKS[id].name + "·" + TRACKS[id].ranks[rank - 1];
  if (life.track !== was.track) {
    if (was.track) notes.push("离开 · " + TRACKS[was.track].name);
    if (life.track) notes.push("入行 · " + role(life.track, life.rank));
  } else if (life.track && life.rank !== was.rank) notes.push((life.rank > was.rank ? "晋升 · " : "降级 · ") + role(life.track, life.rank));
  for (const [id, rank] of Object.entries(life.lines)) {
    if (rank === was.lines[id]) continue;
    notes.push((was.lines[id] ? "突破 · " : "觉醒 · ") + LINES[id].name + "·" + LINES[id].ranks[rank - 1]);
  }
  if (life.love !== was.love) notes.push(LOVE_NOTE[life.love] + (life.partner ? " · " + life.partner : ""));
  if (life.kids.length > was.kids) notes.push("添丁 · " + life.kids.at(-1));
  if (life.world !== was.world) notes.push(life.world === "isekai" ? "穿越 · 异世界" : "回到现实");
  return notes;
}
function newEntry(life, kind, extra = {}) {
  return { age: life.age, kind, text: "", deltas: {}, gained: [], lost: [], notes: [], mood: "normal", ...extra };
}
function weightOf(life, ctx, event) {
  let weight = event.weight ?? 5;
  const track = event.when?.track;
  if (typeof track === "string" && TRACKS[track] && life.track === track) weight *= ctx.tracks.has(track) ? 4 : 3;
  if (event.when?.line) weight *= 3;
  if (event.when?.prev || event.when?.peer || event.when?.selfPrev || event.when?.talents) weight *= 2;
  if (event.when?.love) weight *= 1.5;
  if (ctx.perks.has("luck") && (event.mood === "lucky" || event.mood === "legend")) weight *= 2;
  return weight;
}
var promotions = new Set(events.filter((event) => event.when?.rank && /"rankUp":\s*[1-9]/.test(JSON.stringify(event.choices || []))).map((event) => event.id));
var repeatable = (event) => Boolean(event.repeat || promotions.has(event.id));
var isLove = (event) => Boolean(event.when?.love || event.when?.kids);
function candidates(life, ctx) {
  const list = life.age <= 120 ? byAge[life.age] : elderPool.filter((event) => life.age >= event.age[0] && life.age <= event.age[1]);
  return list.filter((event) => {
    if (!repeatable(event) && life.triggered.includes(event.id)) return false;
    if (repeatable(event) && event.choices && life.age - (life.logs.findLast((row) => row.id === event.id)?.age ?? -99) < 4) return false;
    if (!matches(life, event.when)) return false;
    if (event.choices && visibleChoices(life, event).length < 2) return false;
    if (event.chance === void 0) return true;
    const chance = ctx.perks.has("isekai") && portals.has(event.id) ? Math.min(0.6, event.chance * 10) : event.chance;
    return (repeatable(event) ? roll : fate)(life, hash(event.id) % 9973) < chance;
  });
}
function pick(life, ctx, list, lane) {
  if (!list.length) return null;
  const weights = list.map((event) => weightOf(life, ctx, event));
  let target = roll(life, lane) * weights.reduce((sum, weight) => sum + weight, 0);
  for (let index = 0; index < list.length; index++) {
    target -= weights[index];
    if (target <= 0) return list[index];
  }
  return list.at(-1);
}
function drawEvent(life, ctx) {
  const dueIndex = life.queue.findIndex((item) => item.age <= life.age);
  if (dueIndex >= 0) {
    const [item] = life.queue.splice(dueIndex, 1);
    const event = eventById.get(item.id);
    if (event && matches(life, event.when)) return event;
  }
  const list = candidates(life, ctx);
  const priority = list.filter((event) => event.priority);
  if (priority.length) return pick(life, ctx, priority, 7);
  if (life.track && life.age - life.trackBeat >= TRACK_BEAT) {
    const own = list.filter((event) => event.when?.track === life.track);
    if (own.length) return pick(life, ctx, own, 9);
  }
  if (life.world === "normal" && life.age >= 18 && life.age <= 60 && life.age - life.loveBeat >= LOVE_BEAT) {
    const own = list.filter(isLove);
    if (own.length) return pick(life, ctx, own, 11);
  }
  if (roll(life, 3) >= EVENT_RATE && life.world === "normal") return null;
  return pick(life, ctx, list, 5);
}
function quietScene(life) {
  const bands = quietYears.filter((band) => (band.world || "normal") === life.world && life.age >= band.age[0] && life.age <= band.age[1]);
  const scenes = bands.flatMap((band) => band.scenes);
  return render(life, scenes.length ? scenes[Math.floor(roll(life, 13) * scenes.length)] : "这一年平平无奇，连日历都懒得翻页。");
}
function yearlyRules(life, ctx) {
  const entries = [];
  for (const gate of ctx.lineGates) {
    if (gate.age === life.age && !life.lines[gate.line]) {
      enterLine(life, gate.line);
      entries.push(newEntry(life, "talent", { text: render(life, gate.text || `「${gate.talent.name}」发动：你踏上了${LINES[gate.line].name}之路。`), mood: "legend", talent: gate.talent.name }));
    }
  }
  for (const item of ctx.ageEvents) {
    if (item.age !== life.age) continue;
    const entry = newEntry(life, "talent", { mood: "lucky", talent: item.talent.name });
    entry.text = render(life, item.text);
    add(life, ctx, item.bonus, entry.deltas);
    entries.push(entry);
  }
  return entries;
}
function ageing(life, ctx, entry) {
  const deltas = entry.deltas;
  if (life.age > 0) {
    for (const every of ctx.every) if (life.age % every.years === 0) {
      add(life, ctx, every.effect, deltas);
      include(entry.notes, "天赋 · " + every.talent.name);
    }
  }
  if (life.lines.xian >= 2) return;
  if (life.age >= 45 && life.age % 4 === 0) add(life, ctx, { chr: -1 }, deltas);
  if (life.age >= 55 && life.age % 3 === 0) add(life, ctx, { str: -1 }, deltas);
  if (life.age >= 60 && life.stats.str <= 3 && roll(life, 17) < 0.35) add(life, ctx, { lif: -1 }, deltas);
}
function stepYear(life, talents) {
  if (life.pending || life.result) return life;
  const ctx = rules(talents);
  life.age += 1;
  if (life.age === 16 && !life.reborn) life.at16 = { ...life.stats };
  const entries = yearlyRules(life, ctx);
  if (life.age === 0 && !life.loop) entries.unshift(birth(life, talents));
  const event = drawEvent(life, ctx);
  let entry;
  const asks = event?.choices && (event.priority || event.major || life.age - life.lastChoice >= CHOICE_GAP);
  if (!event) entry = newEntry(life, "quiet", { text: quietScene(life) });
  else {
    if (!repeatable(event)) include(life.triggered, event.id);
    if (life.track && event.when?.track === life.track) life.trackBeat = life.age;
    if (isLove(event)) life.loveBeat = life.age;
    entry = newEntry(life, event.choices ? "choice" : "event", { id: event.id, mood: event.mood || "normal", major: Boolean(event.major) });
    if (event.choices) entry.text = render(life, event.text);
    else apply(life, ctx, event, entry);
    if (event.mood === "lucky" || event.mood === "legend") life.highlights += 1;
  }
  if (event?.choices && !asks) {
    life.logs.push(...entries, entry);
    const options = visibleChoices(life, event);
    const weights = options.map(({ choice }) => 0.5 + probability(life, ctx, event, choice).value);
    let target = roll(life, 61) * weights.reduce((sum, weight) => sum + weight, 0);
    const option = options.find((_, index) => (target -= weights[index]) <= 0) || options.at(-1);
    const result = resolve(life, ctx, event, option, event.id + "@" + life.age, true);
    ageing(life, ctx, result);
    return endYear(life, ctx, result);
  }
  ageing(life, ctx, entry);
  life.logs.push(...entries, entry);
  if (event?.choices) {
    life.pending = event.id + "@" + life.age + (life.loop ? "-r" + life.loop : "");
    return life;
  }
  return endYear(life, ctx, entry);
}
function birth(life, talents) {
  const entry = newEntry(life, "talent", { mood: "lucky", birth: true });
  const names = talents.map((talent) => `「${talent.name}」`).join("");
  const slips = talents.length === 1 ? `一张写着${names}的签` : `${names}三张签`;
  entry.text = render(life, names ? `你出生了，手里攥着${slips}。` : "你出生了。");
  for (const talent of talents) {
    for (const [key, delta] of Object.entries(talent.statDelta || {})) if (delta && limits[key]) entry.deltas[key] = (entry.deltas[key] || 0) + delta;
    if (talent.rule?.lif) entry.deltas.lif = (entry.deltas.lif || 0) + talent.rule.lif;
  }
  return entry;
}
function endYear(life, ctx, entry) {
  if (life.stats.mny < 0) include(life.tags, "负债");
  else drop(life.tags, "负债");
  for (const key of STAT_KEYS) life.peak[key] = Math.max(life.peak[key] ?? 0, life.stats[key]);
  unlock(life, ctx, entry, false);
  life.trail.push([life.age, ...STAT_KEYS.map((key) => life.stats[key])]);
  if (life.age < 14 && life.stats.spr <= 0) life.stats.spr = 1;
  if (life.age < 14 && life.stats.str <= 0) life.stats.str = 1;
  life.zeroSpr = life.stats.spr <= 0 ? life.zeroSpr + 1 : 0;
  if (life.stats.str <= 0 && life.age >= 14 && roll(life, 71) < clamp(0.35 + life.stats.mny * 0.05, 0.25, 0.85)) {
    add(life, ctx, { str: 1, mny: -1 }, entry.deltas);
    include(entry.notes, "住院调养");
  }
  life.zeroStr = life.stats.str <= 0 ? (life.zeroStr || 0) + 1 : 0;
  if (entry.ending) return finish(life, ctx, entry.ending, entry);
  if (life.zeroSpr >= 3) return finish(life, ctx, "burnout");
  if (life.zeroStr >= 3 && life.age >= 3) return finish(life, ctx, life.age < 50 ? "frail" : "natural", null, render(life, "体质耗尽，你在一个普通的下午安静地退出了这局游戏。"));
  if (life.age + 1 >= life.lifespan || life.age >= MAX_AGE) return finish(life, ctx, life.age >= 99 ? "century" : life.age < 50 ? "frail" : "natural");
  return life;
}
var DEATH_TEXT = {
  natural: "你在睡梦中走完了这辈子，表情像抢到了特价鸡蛋。",
  frail: "身体的电池比预想中先没电，你在病床上把这局提前交卷。",
  century: "你吹灭了第一百多根蜡烛，满意地合上了眼睛。",
  accident: "人生的进度条突然拉满，你还没来得及存档。",
  burnout: "你累到连快乐都没力气了，人生的进度条提前走完。"
};
function finish(life, ctx, ending, entry = null, text = "") {
  if (!SPECIAL_ENDINGS.has(ending)) {
    const save = ["phoenix", "watch"].find((perk) => ctx.perks.has(perk) && !life.saved.includes(perk));
    if (save) {
      life.saved.push(save);
      life.lifespan = Math.max(life.lifespan, life.age + 11);
      life.zeroSpr = 0;
      const revive = newEntry(life, "talent", { mood: "legend" });
      revive.text = render(life, save === "watch" ? "怀表的指针咔哒倒转三格，你又站在了出事前一秒。" : "你在最后一刻诈尸般坐起：绝境反杀，这局还没完！");
      add(life, ctx, { spr: 3, str: life.stats.str <= 0 ? 3 : 1 }, revive.deltas);
      life.logs.push(revive);
      return life;
    }
    if ((life.rebirthReady || ctx.perks.has("rebirth")) && !life.reborn) return rebirth(life, ctx, ending);
  }
  const death = newEntry(life, "death", { mood: SPECIAL_ENDINGS.has(ending) ? "legend" : "crisis", ending });
  death.text = text || (SPECIAL_ENDINGS.has(ending) ? `结局达成：${ENDINGS[ending]}。` : render(life, DEATH_TEXT[ending]));
  if (!entry) life.logs.push(death);
  life.ending = ending;
  life.result = outcome(life, ending);
  unlock(life, ctx, entry || death, true);
  return life;
}
function rebirth(life, ctx, ending) {
  const death = newEntry(life, "death", { mood: "crisis", ending });
  death.text = render(life, DEATH_TEXT[ending]);
  life.logs.push(death);
  life.reborn = true;
  life.loop += 1;
  const base = life.at16 || life.opening;
  life.stats = { ...base, int: clamp(base.int + 4, ...limits.int), mny: clamp(base.mny + 2, ...limits.mny), spr: clamp(base.spr + 2, ...limits.spr) };
  life.age = 15;
  life.lifespan = clamp(baseLifespan(life.stats) + ctx.lif, 40, 130);
  life.track = null;
  life.rank = 0;
  life.world = "normal";
  life.love = "single";
  life.partner = "";
  life.kids = [];
  life.queue = [];
  life.zeroSpr = 0;
  life.lastChoice = 15;
  life.trackBeat = 15;
  life.loveBeat = 15;
  life.tags = life.tags.filter((tag) => Object.values(LINES).some((line) => line.tag === tag));
  enterLine(life, "rebirth");
  life.triggered = life.triggered.filter((id) => !eventById.get(id)?.priority);
  const wake = newEntry(life, "talent", { mood: "legend", text: render(life, "……你猛地睁开眼，窗外蝉鸣震耳。你回到了 16 岁的那个夏天，脑子里装着一整辈子的剧透。") });
  wake.age = 16;
  life.logs.push(wake);
  return life;
}
function visibleChoices(life, event) {
  return (event?.choices || []).map((choice, index) => ({ choice, index })).filter(({ choice }) => !choice.when || matches(life, choice.when));
}
function trackBonus(ctx, event, choice) {
  const related = [event.when?.track, choice.success?.set?.track, choice.result?.set?.track];
  return related.some((id) => typeof id === "string" && ctx.tracks.has(id)) ? 2 : 0;
}
function probability(life, ctx, event, choice) {
  if (choice.check) {
    const bonus = (ctx.checkBonus[choice.check.stat] || 0) + trackBonus(ctx, event, choice);
    const value = (life.stats[choice.check.stat] ?? 0) + bonus;
    return { value: clamp(0.5 + (value - choice.check.dc) * 0.07, 0.05, 0.95), bonus };
  }
  if (typeof choice.chance === "number") {
    const luck = ctx.perks.has("luck") ? 0.1 : 0;
    return { value: clamp(choice.chance + luck, 0.02, 0.95), bonus: luck ? 1 : 0 };
  }
  return { value: 1, bonus: 0 };
}
var pendingId = (life) => life.pending?.split("@")[0];
function choose(life, talents, key, choiceId) {
  if (!life.pending || life.pending !== key) throw new Error("当前没有这个抉择");
  const event = eventById.get(pendingId(life));
  const option = visibleChoices(life, event).find(({ index }) => String(index) === String(choiceId));
  if (!option) throw new Error("这个选项不可用");
  const ctx = rules(talents);
  const entry = resolve(life, ctx, event, option, key, false);
  life.choices[key] = {
    id: String(option.index),
    eventId: event.id,
    label: entry.label,
    age: life.age,
    success: entry.success,
    risky: entry.risky,
    probability: entry.probability,
    stat: entry.stat,
    major: Boolean(event.major),
    situation: render(life, event.text),
    text: entry.text,
    scene: event.scene || "",
    deltas: entry.deltas,
    gained: entry.gained,
    lost: entry.lost,
    notes: entry.notes
  };
  life.pending = null;
  life.lastChoice = life.age;
  return endYear(life, ctx, entry);
}
function resolve(life, ctx, event, option, key, auto) {
  const { choice } = option;
  const risky = Boolean(choice.check) || typeof choice.chance === "number";
  const chance = probability(life, ctx, event, choice).value;
  const success = risky ? roll(life, 101 + option.index + hash(key) % 997) < chance : true;
  const outcome2 = risky ? success ? choice.success : choice.fail : choice.result;
  const entry = newEntry(life, "outcome", {
    id: event.id,
    label: render(life, choice.label),
    risky,
    success,
    probability: chance,
    auto,
    stat: choice.check?.stat || null,
    mood: risky ? success ? "lucky" : "crisis" : "normal",
    major: Boolean(event.major)
  });
  apply(life, ctx, outcome2 || { text: "你做出了选择，命运假装没看见。" }, entry);
  life.logs.push(entry);
  life.counts.choices += 1;
  if (risky) life.counts[success ? "wins" : "fails"] += 1;
  return entry;
}
function toCheckpoint(life, talents) {
  let guard = 0;
  while (!life.pending && !life.result && guard++ < 2200) stepYear(life, talents);
  return life.pending || (life.result ? "final" : null);
}
function score(life, ending) {
  const statPart = STAT_KEYS.reduce((sum, key) => sum + clamp(life.peak[key] ?? 0, 0, 25), 0) * 0.42;
  const agePart = Math.min(life.age, 100) * 0.3 + clamp((life.age - 100) / 40, 0, 8);
  const ranks = Object.values(life.best);
  const trackPart = (ranks.length ? Math.max(...ranks) * 4.5 : 0) + ranks.filter((rank) => rank >= 3).length * 1.5;
  const linePart = Object.values(life.lines).reduce((sum, rank) => sum + rank, 0) * 2.5;
  const familyPart = (life.love === "married" ? 3 : 0) + Math.min(3, life.kids.length) + Math.min(2, life.partners * 0.5);
  const bonus = { ascend: 14, isekai: 10, system: 6, cthulhu: 6, meta: 12, century: 5 }[ending] || 0;
  return Math.round(statPart + agePart + trackPart + linePart + familyPart + Math.min(10, life.highlights * 0.4) + bonus);
}
function outcome(life, ending) {
  const value = score(life, ending);
  const rank = value >= 92 ? "SSR" : value >= 74 ? "SR" : value >= 55 ? "R" : "N";
  return { ending, endingName: ENDINGS[ending], score: value, rank, age: life.age, title: title(life, ending) };
}
function title(life, ending) {
  if (SPECIAL_ENDINGS.has(ending)) return ENDINGS[ending];
  const lines = Object.entries(life.lines).sort((a, b) => b[1] - a[1]);
  if (lines.length && lines[0][0] !== "rebirth") return `${LINES[lines[0][0]].name}·${LINES[lines[0][0]].ranks[lines[0][1] - 1]}`;
  const best = Object.entries(life.best).sort((a, b) => b[1] - a[1])[0];
  if (best) return TRACKS[best[0]].ranks[best[1] - 1];
  return life.age >= 99 ? "百岁闲人" : "自由人";
}
var asList = (value) => Array.isArray(value) ? value : [value];
function satisfied(cond, life, talents, lives) {
  const rarities = talents.map((talent) => talent.rarity);
  const checks = {
    ending: (value) => asList(value).includes(life.ending),
    ageMin: (value) => life.age >= value,
    ageMax: (value) => life.age <= value,
    peakMin: (value) => Object.entries(value).every(([key, min]) => (life.peak[key] ?? 0) >= min),
    peakMax: (value) => Object.entries(value).every(([key, max]) => (life.peak[key] ?? 0) <= max),
    finalMin: (value) => Object.entries(value).every(([key, min]) => (life.stats[key] ?? 0) >= min),
    finalMax: (value) => Object.entries(value).every(([key, max]) => (life.stats[key] ?? 0) <= max),
    track: (value) => Object.entries(value).every(([id, rank]) => (life.best[id] || 0) >= rank),
    anyTrack: (value) => Object.values(life.best).some((rank) => rank >= value),
    tracks: (value) => Object.keys(life.best).length >= value,
    line: (value) => Object.entries(value).every(([id, rank]) => (life.lines[id] || 0) >= rank),
    lines: (value) => Object.keys(life.lines).length >= value,
    tags: (value) => value.every((tag) => life.tags.includes(tag)),
    love: (value) => asList(value).includes(life.love),
    partners: (value) => life.partners >= value,
    kids: (value) => life.kids.length >= value,
    rank: (value) => asList(value).includes(life.result?.rank),
    scoreMin: (value) => (life.result?.score || 0) >= value,
    choices: (value) => life.counts.choices >= value,
    wins: (value) => life.counts.wins >= value,
    fails: (value) => life.counts.fails >= value,
    talentRarity: (value) => rarities.includes(value),
    talents: (value) => value.some((id) => life.talentIds.includes(id)),
    reborn: (value) => life.reborn === value,
    lives: (value) => lives >= value
  };
  return Object.entries(cond || {}).every(([key, value]) => checks[key] ? checks[key](value) : false);
}
function evaluateAchievements(life, talents, lives = 1) {
  return achievements.filter((item) => satisfied(item.cond, life, talents, lives)).map((item) => item.id);
}
var GROWING = /* @__PURE__ */ new Set([
  "ageMin",
  "peakMin",
  "track",
  "anyTrack",
  "tracks",
  "line",
  "lines",
  "tags",
  "love",
  "partners",
  "kids",
  "choices",
  "wins",
  "fails",
  "talentRarity",
  "talents",
  "reborn",
  "lives"
]);
function unlock(life, ctx, entry, final) {
  if (!life.unlocked) return;
  const fresh = achievements.filter((item) => !life.unlocked.includes(item.id) && (final || Object.keys(item.cond || {}).every((key) => GROWING.has(key))) && satisfied(item.cond, life, ctx.talents, life.lifeNo || 1));
  if (!fresh.length) return;
  life.unlocked.push(...fresh.map((item) => item.id));
  entry.achievements = [...entry.achievements || [], ...fresh.map((item) => item.id)];
}
function achievementPoints(ids = []) {
  const unlocked = new Set(ids);
  return achievements.reduce((sum, item) => sum + (unlocked.has(item.id) ? TIERS[item.tier]?.points || 0 : 0), 0);
}
function metaBonus(ids = []) {
  return bonusesForPoints(achievementPoints(ids));
}
function bonusesForPoints(points) {
  return { points, opening: Math.min(4, Math.floor(points / 15)), legendary: Math.min(1, points / 80) };
}
var seenEventIds = (life) => [...new Set(life.logs.map((entry) => entry.id).filter(Boolean))];

// film.js
var FILMS = { youth: "青春定格", prime: "巅峰大劫", final: "终局底片" };
var FILM_LIMIT = 6;
var FILM_RETRIES = 3;
var eventFilmKey = (index) => "event-" + index;
var filmRules = [
  `你是《${game_default.name}》的剧照摄影师。根据已经发生的事件或抉择结果，设计一张横向剧情剧照。`,
  "选一个已发生且能体现当时经历的可见瞬间。用动作、表情、构图、环境、道具和光线呈现这一刻。保留剧情事实，取景线索可以按世界观调整。",
  "让主角成为画面的视觉中心。保留角色可识别的脸部、发型、瞳色等特征和适用的生效着装，体态与年龄匹配。只有事件需要时才让旁人入镜。",
  "把世界设定转成可见的建筑、服饰、器物或自然环境，服饰和道具符合当时语境。画面采用自然抓拍感和模拟胶片质感，不加入字幕、水印或画框。",
  "按全年龄剧照取景。服装与动作适合角色当时的年龄，涉及私密情节时选取同一事件中适合公开展映的瞬间。这项剧照要求优先于通用生图规范中的情境示例。",
  "只输出一段自然英文生图提示词，尽量控制在 1200 字符内，保留必要的画面细节。使用连贯的画面描述，不使用标题、标签列表、代码围栏或解释。"
].join("\n");
function sceneTrack(life, eventId) {
  const [, family, name] = eventId.match(/^([thv])_([a-z]+)/) || [];
  if (family === "v") return "love";
  return family ? name : life.track || "";
}
function choiceFrame(state, key) {
  const { life, profile } = state;
  const picked = life.choices[key];
  const emotion = picked.risky && !picked.success ? "担心" : "惊讶";
  const portrait = profile.expressions.find((e) => e.key === emotion) || profile.expressions[0];
  return {
    stage: key,
    choiceId: picked.id,
    choiceLabel: picked.label,
    scene: picked.scene,
    age: picked.age,
    track: sceneTrack(life, picked.eventId),
    isekai: life.world === "isekai",
    situation: picked.situation,
    text: picked.text,
    success: picked.success,
    risky: picked.risky,
    deltas: { ...picked.deltas },
    tags: [...picked.gained],
    caption: picked.label,
    portrait: portrait?.url || profile.portrait,
    status: "pending",
    url: ""
  };
}
function currentFilmEvent(life, media) {
  if (!life || life.pending || life.result) return -1;
  const index = life.logs.length - 1;
  const row = life.logs[index];
  if (!row?.id || row.age !== life.age || !["event", "outcome"].includes(row.kind)) return -1;
  if (row.kind === "outcome" && !row.auto && Object.hasOwn(media, "choice-" + Object.keys(life.choices).at(-1))) return -1;
  return Object.hasOwn(media, eventFilmKey(index)) ? -1 : index;
}
function eventFrame(life, index, profile) {
  const row = life.logs[index];
  const lead = life.logs[index - 1];
  const situation = row.kind === "outcome" && lead?.id === row.id && lead.age === row.age ? lead.text : "";
  return {
    stage: eventFilmKey(index),
    logIndex: index,
    age: row.age,
    track: sceneTrack(life, row.id),
    choiceLabel: row.label,
    scene: findEvent(row.id)?.scene,
    isekai: life.world === "isekai",
    auto: row.auto,
    situation,
    text: row.text,
    risky: row.risky,
    success: row.success,
    deltas: row.deltas,
    tags: row.gained,
    lost: row.lost,
    notes: row.notes,
    achievements: row.achievements,
    caption: row.label || row.text.split(/[，。！？；]/)[0].slice(0, 18) || "人生片刻",
    portrait: profile.portrait,
    status: "pending",
    url: ""
  };
}
async function polishFilmPrompt(ctx, state, frame, signal) {
  const { profile } = state;
  const characterName = profile.imageName || state.characterName;
  const turnData = [
    `这张剧照的主角是${characterName}，当时${frame.age}岁。`,
    (frame.isekai || frame.track === "isekai") && "这段经历发生在异世界。",
    frame.scene && `可参考的取景线索是 ${frame.scene}。`,
    frame.situation && `抉择前的处境是：${frame.situation}`,
    frame.choiceLabel && `${frame.auto ? "主角自行决定" : "玩家选定"}的行动是「${frame.choiceLabel}」。`,
    frame.risky && `这次行动的检定结果为${frame.success ? "成功" : "失败"}。`,
    frame.text && `已经发生的结果是：${frame.text}`
  ].filter(Boolean).join("\n");
  const raw = await ctx.llm.complete({
    rules: filmRules,
    personas: [profile.persona],
    data: profile.appearance ? "本局生效的角色外观和着装资料：\n" + profile.appearance : "",
    turnData,
    scope: "choice-film",
    worldScope: "photo",
    characterName,
    worldSnapshot: profile.world,
    task: "把上面已经发生的一幕定格成一张剧照。只返回可直接用于生图的单段英文提示词。"
  }, { signal });
  const prompt = (typeof raw === "string" ? raw.trim() : "").replace(/^```(?:text|plaintext)?\s*([\s\S]+?)\s*```$/i, "$1").replace(/^(?:image\s+)?prompt:\s*/i, "").replace(/\s*\r?\n\s*/g, " ").trim();
  if (!/[a-z]/i.test(prompt) || prompt.includes("```")) throw new Error("剧照提示词格式不符");
  return prompt;
}

// plugin.js
var META_ID = "parallel-life-meta";
var fail = (message, status = 400) => Object.assign(new Error(message), { status });
var presetIds = new Set(standardTalents.map((talent) => talent.id));
function filmFailure(error, step) {
  if (step === "提示词润色") return error?.name === "TimeoutError" ? "润色超时" : "润色失败";
  if (error?.code === "image_service_unavailable") return "生图服务未连接";
  if (error?.message?.startsWith("ComfyUI 工作流验证失败:")) return "工作流校验失败";
  return "生图失败";
}
function cancelUnfinishedFilms(state) {
  const pending = Object.values(state.media).filter((frame) => frame.status === "pending");
  for (const frame of pending) frame.status = "cancelled";
  return pending.length > 0;
}
function blankMeta() {
  return {
    version: 1,
    ended: true,
    lives: 0,
    achievements: {},
    seen: [],
    endings: {},
    tracks: {},
    lines: {},
    last: null,
    history: []
  };
}
function parallelVisitors(history = [], characterName, seed) {
  const compact = (item) => item ? {
    name: item.name,
    age: item.age,
    ending: item.ending,
    title: item.title || item.ending,
    rank: item.rank || "R"
  } : null;
  const others = [];
  const seenNames = /* @__PURE__ */ new Set();
  for (let i = history.length - 1; i >= 0; i--) {
    const item = history[i];
    if (!item?.name || item.name === characterName || seenNames.has(item.name)) continue;
    seenNames.add(item.name);
    others.push(item);
  }
  const peer = others.length ? compact(others[(seed >>> 0) % others.length]) : null;
  const selfPrev = compact(history.findLast((item) => item?.name === characterName));
  return { peer, selfPrev };
}
function register(ctx) {
  const host = ctx.parallelLife;
  const imageServiceAvailable = () => ctx.imageService.parallelLifeAvailable();
  const locks = /* @__PURE__ */ new Map(), jobs = /* @__PURE__ */ new Map(), lifetime = new AbortController();
  function present(saved) {
    const { profile, media, coins, remembered, ...state } = saved.state;
    return { ...state, portrait: profile.portrait, ...presentFilms(saved) };
  }
  function presentFilms(saved) {
    return {
      sessionId: saved.sessionId,
      revision: saved.revision,
      imageServiceAvailable: imageServiceAvailable(),
      media: Object.fromEntries(Object.entries(saved.state.media).map(([key, { prompt, promptPolished, isekai, ...frame }]) => [key, frame]))
    };
  }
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
    if (!save || id === META_ID) throw fail("这局人生已被删除", 404);
    if (save.state.version !== 4) throw fail("这是旧版规则下的人生，已封存在终局图鉴里。请开始新的一局。", 410);
    save.state.media ||= {};
    delete save.state.reactions;
    delete save.state.lastAge;
    return save;
  }
  function write(id, state) {
    lifetime.signal.throwIfAborted();
    const current = load(id);
    return ctx.db.write(id, current.title, state, current.revision);
  }
  function loadMeta() {
    const saved = ctx.db.load(META_ID);
    const meta = { ...blankMeta(), ...saved?.state };
    delete meta.inherit;
    return { meta, revision: saved ? saved.revision : 0 };
  }
  function writeMeta({ meta, revision }) {
    ctx.db.write(META_ID, game_default.name + " · 命运图鉴", meta, revision);
  }
  const unlockedIds = (meta) => Object.keys(meta.achievements);
  function metaBrief(meta) {
    const bonus = metaBonus(unlockedIds(meta));
    return {
      lives: meta.lives,
      points: bonus.points,
      opening: bonus.opening,
      achievements: unlockedIds(meta).length,
      achievementTotal: ACHIEVEMENTS.length,
      seen: meta.seen.length,
      eventTotal: EVENT_TOTAL
    };
  }
  function codex(meta) {
    const unlocked = meta.achievements;
    return {
      ...metaBrief(meta),
      tiers: TIERS,
      list: ACHIEVEMENTS.map((item) => unlocked[item.id] ? { id: item.id, name: item.name, desc: item.desc, tier: item.tier, unlocked: true, at: unlocked[item.id].at, by: unlocked[item.id].by } : { id: item.id, name: item.hidden ? "???" : item.name, desc: item.hidden ? "达成后揭晓" : item.desc, tier: item.tier, unlocked: false, hidden: Boolean(item.hidden) }),
      endings: Object.entries(ENDINGS).map(([id, name]) => ({ id, name, count: meta.endings[id] || 0 })),
      tracks: Object.entries(TRACKS).map(([id, track]) => ({ id, name: track.name, ranks: track.ranks, best: meta.tracks[id] || 0 })),
      lines: Object.entries(LINES).map(([id, line]) => meta.lines[id] ? { id, name: line.name, ranks: line.ranks, best: meta.lines[id], found: true } : { id, name: "???", ranks: line.ranks.map(() => "???"), best: 0, found: false }),
      history: meta.history.slice(-12).reverse()
    };
  }
  function runFilm(id, stage) {
    if (jobs.has(id) || lifetime.signal.aborted) return;
    const controller = new AbortController();
    const signal = AbortSignal.any([lifetime.signal, controller.signal]);
    const job = (async () => {
      const snapshot = load(id).state;
      const frame = snapshot.media[stage];
      if (snapshot.ended || frame?.status !== "pending") return;
      let update;
      let step = "提示词润色";
      try {
        if ((stage.startsWith("choice-") || Number.isSafeInteger(frame.logIndex)) && !frame.promptPolished) {
          const prompt = await polishFilmPrompt(ctx, snapshot, frame, AbortSignal.any([signal, AbortSignal.timeout(3e4)]));
          const saved2 = await serial(id, () => {
            const { state } = load(id);
            if (signal.aborted || state.ended || state.media[stage]?.status !== "pending") return false;
            Object.assign(state.media[stage], { prompt, promptPolished: true });
            write(id, state);
            return true;
          });
          if (!saved2) return;
        }
        step = "胶片生图";
        const result = await ctx.imageService.generateParallelLife({ sessionId: id, stage }, { signal });
        update = { status: "ready", url: result.url, failure: "" };
      } catch (error) {
        if (signal.aborted || error?.code === "image_service_unavailable" && !imageServiceAvailable()) return;
        const failure = filmFailure(error, step);
        const failedAttempts = (frame.failedAttempts || 0) + 1;
        const status = failedAttempts <= FILM_RETRIES ? "pending" : "fallback";
        console.warn(`[parallel-life] ${stage} ${failure} (${failedAttempts}/${FILM_RETRIES + 1})`, error?.status ?? error?.name ?? "");
        update = { status, url: "", failure, failedAttempts };
      }
      if (signal.aborted) return;
      const saved = await serial(id, () => {
        const { state } = load(id);
        if (signal.aborted || state.ended || state.media[stage]?.status !== "pending") return false;
        Object.assign(state.media[stage], update);
        write(id, state);
        ctx.events.emit("parallel-life-film", { sessionId: id, stage, frameKey: stage });
        return true;
      });
      if (saved && update.status === "pending") await delay(1e3 * update.failedAttempts, void 0, { signal });
    })();
    jobs.set(id, controller);
    void job.then(() => {
      jobs.delete(id);
      if (!lifetime.signal.aborted) {
        const state = ctx.db.load(id)?.state;
        if (state) resumeFilms(id, state);
      }
    }).catch(() => jobs.delete(id));
  }
  function resumeFilms(id, state) {
    if (state.ended || !imageServiceAvailable()) return;
    const pending = Object.entries(state.media).filter(([, frame]) => frame.status === "pending");
    const next = pending.find(([key]) => key.startsWith("choice-")) || pending[0];
    if (next) runFilm(id, next[0]);
  }
  function loadOpening(id) {
    const save = load(id);
    if (save.state.stage !== "draw") return save;
    const kept = save.state.offered.filter((t) => presetIds.has(t.id) && !t.inherited);
    if (kept.length === TALENT_DRAW_SIZE) return save;
    save.state.offered = drawTalents(id, metaBonus(unlockedIds(loadMeta().meta)).legendary, kept);
    return write(id, save.state);
  }
  function restore(id) {
    let s = loadOpening(id);
    if (s.state.ended) {
      if (cancelUnfinishedFilms(s.state)) s = write(id, s.state);
    } else {
      const failed = Object.values(s.state.media).filter((frame) => frame.status === "fallback" && frame.failedAttempts == null);
      for (const frame of failed) Object.assign(frame, { status: "pending", failedAttempts: 1 });
      if (failed.length) s = write(id, s.state);
    }
    resumeFilms(id, s.state);
    return present(s);
  }
  function recordLife(id, state) {
    const record = loadMeta();
    const { meta } = record;
    const { life } = state;
    meta.lives += 1;
    const now = Date.now();
    const reached = [.../* @__PURE__ */ new Set([...life.unlocked || [], ...evaluateAchievements(life, state.talents, meta.lives)])];
    const earned = reached.filter((id2) => !meta.achievements[id2]);
    for (const id2 of earned) meta.achievements[id2] = { at: now, by: state.characterName };
    meta.seen = [.../* @__PURE__ */ new Set([...meta.seen, ...seenEventIds(life)])];
    meta.endings[life.ending] = (meta.endings[life.ending] || 0) + 1;
    for (const [id2, rank] of Object.entries(life.best)) meta.tracks[id2] = Math.max(meta.tracks[id2] || 0, rank);
    const newLines = Object.keys(life.lines).filter((id2) => !meta.lines[id2]);
    for (const [id2, rank] of Object.entries(life.lines)) meta.lines[id2] = Math.max(meta.lines[id2] || 0, rank);
    meta.last = { name: state.characterName, age: life.age, ending: life.result.endingName };
    meta.history.push({
      sessionId: id,
      name: state.characterName,
      age: life.age,
      ending: life.result.endingName,
      title: life.result.title,
      rank: life.result.rank,
      score: life.result.score,
      at: now
    });
    meta.history = meta.history.slice(-30);
    writeMeta(record);
    return { achievements: earned, lines: newLines };
  }
  ctx.router.get("/lobby", (_req, res) => {
    const { meta } = loadMeta();
    const saves = ctx.db.list().filter((save) => save.sessionId !== META_ID && !save.ended && ctx.db.load(save.sessionId)?.state?.version === 4).map((save) => ({ ...save, title: save.title.replace(/ · 平行人生$/, " · " + game_default.name) }));
    res.json({
      guests: host.roster(),
      saves,
      readable: meta.history.map((item) => item.sessionId).filter(Boolean),
      collection: host.collection(),
      meta: metaBrief(meta)
    });
  });
  ctx.router.get("/codex", (_req, res) => res.json(codex(loadMeta().meta)));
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
      if (typeof id !== "string" || !/^[a-z0-9][a-z0-9_-]{7,79}$/i.test(id) || id === META_ID) throw fail("无效的局号");
      res.json(await serial(id, () => fn(id, body)));
    });
  }
  post("/draw", (id, { characterName, drawPoints }) => {
    if (typeof characterName !== "string" || !characterName.trim()) throw fail("请选择角色");
    const previous = ctx.db.load(id);
    if (previous) {
      if (previous.state.characterName !== characterName) throw fail("这一局已选定其他角色", 409);
      return restore(id);
    }
    const profile = host.profile(characterName, { drawOnly: true });
    const { meta } = loadMeta();
    const earned = achievementPoints(unlockedIds(meta));
    const points = drawPoints ?? earned;
    if (!Number.isInteger(points) || points < 0 || points > earned) throw fail("成就记录已变化，请重新进入签室", 409);
    const bonus = bonusesForPoints(points);
    const state = {
      version: 4,
      rulesVersion: RULES_VERSION,
      characterName,
      profile,
      stage: "draw",
      offered: drawTalents(id, bonus.legendary),
      bonus: bonus.opening,
      seed: randomBytes(4).readUInt32LE(),
      talents: [],
      allocation: null,
      life: null,
      media: {},
      ended: false
    };
    return present(ctx.db.write(id, characterName + " · " + game_default.name, state, 0));
  });
  post("/start", (id, { talentIds, allocation }) => {
    const { state } = loadOpening(id);
    if (state.stage !== "draw") return restore(id);
    if (!Array.isArray(talentIds) || talentIds.length !== TALENT_PICK_COUNT) throw fail("请选择一项天赋");
    if (!validAllocation(allocation, state.bonus || 0)) throw fail("请分完 " + (OPENING_POINTS + (state.bonus || 0)) + " 点初始属性");
    const talent = state.offered.find((t) => t.id === talentIds[0]);
    if (!talent) throw fail("只能选择本局摇出的签");
    state.talents = [talent];
    state.allocation = allocation;
    if (!state.profile.persona) state.profile = host.profile(state.characterName, { characterId: state.profile.characterId });
    state.profile.world = host.captureWorld();
    const { meta } = loadMeta();
    const { peer, selfPrev } = parallelVisitors(meta.history, state.characterName, state.seed);
    state.life = startLife(state.seed, state.talents, allocation, {
      name: state.characterName,
      prev: meta.last,
      peer,
      selfPrev,
      lives: meta.lives + 1
    });
    state.known = unlockedIds(meta);
    state.stage = "life";
    write(id, state);
    resumeFilms(id, state);
    return present(load(id));
  });
  post("/choose", (id, { key, choiceId }) => {
    const { state } = load(id);
    if (!state.life || state.ended) throw fail("这局人生已经落幕", 409);
    if (typeof key !== "string" || typeof choiceId !== "string") throw fail("请选择本局给出的选项");
    const picked = state.life.choices[key];
    if (picked) {
      if (picked.id === choiceId) return restore(id);
      throw fail("这个抉择已经做过了", 409);
    }
    if (toCheckpoint(state.life, state.talents) !== key) throw fail("请先看完前面的年份", 409);
    try {
      choose(state.life, state.talents, key, choiceId);
    } catch (error) {
      throw fail(error.message, 409);
    }
    if (state.life.choices[key].major) {
      const films = Object.keys(state.media).filter((name) => name.startsWith("choice-")).length;
      if (films < FILM_LIMIT) state.media["choice-" + key] = choiceFrame(state, key);
    }
    write(id, state);
    resumeFilms(id, state);
    return present(load(id));
  });
  post("/idle-film", (id, { logIndex }) => {
    const saved = load(id);
    const { state } = saved;
    if (!Number.isSafeInteger(logIndex) || logIndex < 0) throw fail("无效的事件位置");
    if (!state.life || state.ended || !imageServiceAvailable() || Object.values(state.media).some((frame) => frame.status === "pending")) return presentFilms(saved);
    const replay = structuredClone(state.life);
    let years = 0;
    while (replay.logs.length <= logIndex && !replay.pending && !replay.result && years++ < 2200) stepYear(replay, state.talents);
    if (currentFilmEvent(replay, state.media) !== logIndex) return presentFilms(saved);
    state.media[eventFilmKey(logIndex)] = eventFrame(replay, logIndex, state.profile);
    const updated = write(id, state);
    resumeFilms(id, state);
    return presentFilms(updated);
  });
  post("/finish", (id) => {
    const { state } = load(id);
    if (state.ended) return restore(id);
    if (!state.life || toCheckpoint(state.life, state.talents) !== "final") throw fail("这一生还没走完", 409);
    state.life.route = state.life.result.endingName;
    state.stage = "final";
    state.ended = true;
    cancelUnfinishedFilms(state);
    state.earned = recordLife(id, state);
    host.settle(id, state, () => write(id, state));
    jobs.get(id)?.abort();
    return present(load(id));
  });
  post("/retry-film", (id, { stage }) => {
    const { state } = load(id);
    if (state.ended) throw fail("本局已结束", 409);
    const frame = state.media[stage];
    if (!Object.hasOwn(state.media, stage) || !(Object.hasOwn(FILMS, stage) || stage === "choice-" + frame.stage && state.life?.choices?.[frame.stage] || Number.isSafeInteger(frame.logIndex) && stage === eventFilmKey(frame.logIndex)))
      throw fail("胶片未曝光", 409);
    if (state.media[stage].status === "fallback") {
      if (!imageServiceAvailable()) throw fail("生图服务未连接，连接恢复后即可重洗", 409);
      Object.assign(frame, { status: "pending", failedAttempts: 0, failure: "" });
      write(id, state);
    }
    resumeFilms(id, state);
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
