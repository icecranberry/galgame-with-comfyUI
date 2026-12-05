// Slot order is part of the saved card-to-skill assignment.
// 单挑抽样记录：居民 ID 0–99，四弹全卡池。第 i 场用 seeded(i+1024)
// 依次等概率抽 N、UR，战斗种子 i=0…999，双方满精力。对五破普通 UR，
// 零破白板 N、五破白板 N、五破双镀层闪 N 分别胜 2、2、10 场。
function skill(id, name, timing, params, description, chance = 1, maxTriggers = Infinity) {
  return { id, name, rarity: id.split('_')[0].toUpperCase(), trigger: [timing], params, description,
    chance, maxTriggers, cooldown: params.everyNTurns || 0, effectType: timing, logTemplate: '[技能]「' + name + '」' }
}
export const standardSkills = [
  skill('n_01', '平地摔', 'attack', { currentHp: .45, trueDamage: true, sure: true }, '攻击时5%摔中要害，扣对手当前生命45%，无视防御与盾。限一次。', .05, 1),
  skill('n_02', '五五开', 'struck', { swap: true }, '受击后5%互换双方下一回合的攻击力。限一次。', .05, 1),
  skill('n_03', '蒙对了', 'skillHit', { parry: 1.2 }, '受技能攻击时5%完美弹反，将本次技能伤害的120%返还。限一次。', .05, 1),
  skill('n_04', '装死', 'lethal', { lock: 0, feign: true, wakeCounter: 1.8 }, '首次致死留1血，本回合余下伤害无效。装死跳过下回合，苏醒反击180%。', 1, 1),
  skill('n_05', '马枪炮', 'attack', { everyNTurns: 2, power: 2.5, missChance: .5 }, '每2回合轰出250%炮击，50%打偏砸地板。'),
  skill('n_06', '绊马索', 'struck', { weaken: .35, duration: 1, counter: .6 }, '受击后30%偷踢60%，使对手下回合攻击降低35%。限两次。', .3, 2),
  skill('n_07', '乱拳', 'attack', { everyNTurns: 2, gamble: [{ hits: 3, power: .65, flavor: ' 闭眼连挥' }, { power: .4, flavor: ' 转晕了' }] }, '每2回合挥拳，50%连打三次65%，否则转晕只打40%。'),
  skill('n_08', '碰瓷', 'struck', { heal: .15, doubleOnCrit: true }, '受击后30%回复15%最大生命，挨暴击时回复翻倍。限两次。', .3, 2),
  skill('n_09', '乌龙球', 'attack', { onTurn: 1, gamble: [{ currentHp: .3, flavor: ' 炸中了对手' }, { selfCurrentHp: .2 }], sure: true, trueDamage: true }, '首回合掷弹，50%炸掉对手30%当前生命，否则炸掉自己20%当前生命。'),
  skill('n_10', '借东风', 'attack', { stealShieldOrBuff: true }, '攻击时30%偷走敌方护盾，无盾则复制攻击增益。限一次。', .3, 1),
  skill('n_11', '瞎猫撞', 'attack', { power: 3, shieldPierce: 1, fixedCrit: true }, '攻击时5%盲挥暴击，造成300%穿盾伤害。限一次。', .05, 1),
  skill('n_12', '顺风耳', 'basicHit', { evade: true, counter: .7 }, '受普攻时30%完全闪避并反击70%。限两次。', .3, 2),
  skill('n_13', '掀桌子', 'low', { onHpBelow: .3, tableFlip: .25 }, '首次低于30%生命，清空双方护盾与增益，同时对双方造成自身最大生命25%的真伤。', 1, 1),
  skill('n_14', '同归于尽', 'onDeath', { deathFraction: .25 }, '阵亡时扣除对手当前生命25%，至少给对手留下1血。', 1, 1),

  skill('r_01', '一击睡死', 'attack', { onTurn: 1, everyNTurns: 3, power: 2.45, sleep: 1 }, '首回合及每3回合打出245%重击，随后酣睡一回合。'),
  skill('r_02', '抛硬币', 'opening', { gamble: [{ buff: .4 }, { buff: -.18 }] }, '开局抛硬币，50%攻击增加40%，否则降低18%，持续整场。'),
  skill('r_03', '猜拳', 'attack', { gamble: [{ stun: 1 }, { sleep: 1 }] }, '攻击时30%猜拳，50%晕眩对手一回合，否则自己跳过下回合。', .3),
  skill('r_04', '燃血斩', 'attack', { costCurrent: .22, power: 2.15 }, '攻击时30%消耗22%当前生命，斩出215%重击。', .3),
  skill('r_05', '赌命', 'attack', { gamble: [{ power: 2.45, flavor: ' 赌中了！' }, { power: .4, flavor: ' 只擦破点皮' }] }, '攻击时30%赌命，50%打出245%重击，否则仅造成40%伤害。', .3),
  skill('r_06', '透支', 'attack', { everyNTurns: 3, hits: 2, power: 1.15, sleep: 1 }, '每3回合连打两次115%，下回合力竭停手。'),
  skill('r_07', '顺手牵羊', 'attack', { steal: .1, stackLimit: 2 }, '攻击时30%偷取敌方10%攻击，持续整场，最多两层。', .3),
  skill('r_08', '孤注一掷', 'low', { onHpBelow: .4, buff: .45, vulnerable: .3 }, '首次低于40%生命，本场攻击增加45%，受到伤害增加30%。', 1, 1),
  skill('r_09', '借刀', 'struck', { borrow: 1.05 }, '受击后30%借对手105%攻击力还击。', .3),
  skill('r_10', '连环计', 'attack', { onTurn: 2, power: 1.15, mine: .95 }, '第2回合造成115%伤害并埋雷，两回合后引爆95%真伤。', 1, 1),
  skill('r_11', '反客为主', 'attack', { second: true, power: 1.65, armorPierce: .3 }, '当回合后手时30%造成165%伤害，无视30%减伤。', .3),
  skill('r_12', '卖血', 'turn', { costMax: .15, shield: .26 }, '回合开始时30%消耗15%最大生命，获得26%最大生命护盾。限两次。', .3, 2),
  skill('r_13', '走钢丝', 'defend', { gamble: [{ evade: true }, { exposed: .25 }] }, '受击时30%走钢丝，50%闪避，否则多受25%伤害。', .3),
  skill('r_14', '趁火打劫', 'attack', { needsAilment: true, power: 2.05 }, '攻击异常目标时30%造成205%伤害。', .3),

  skill('sr_01', '戒律沉默', 'attack', { onTurn: 2, everyNTurns: 3, power: 1.25, silence: 1 }, '第2回合及每3回合造成125%伤害，沉默对手一回合。'),
  skill('sr_02', '血怒狂战', 'attack', { missingHpScale: 1, power: 1.45 }, '每损失10%生命，伤害增加10%。攻击时30%挥出145%狂斩。', .3),
  skill('sr_03', '破甲突刺', 'attack', { everyNTurns: 2, power: 1.5, pierce: .6 }, '每2回合造成150%伤害，穿透60%护盾与减伤。'),
  skill('sr_04', '先手压制', 'attack', { onTurn: 1, priority: true, power: 1.35, weaken: .22, duration: 2 }, '首回合抢先造成135%伤害，使对手前两回合攻击降低22%。', 1, 1),
  skill('sr_05', '铁壁反震', 'defend', { reduce: .32, thorns: .1 }, '受击时30%减伤32%，反震自身最大生命10%的真伤。', .3),
  skill('sr_06', '追击连斩', 'attack', { follow: .75, edgeFollow: 1.15 }, '攻击时30%追击75%，职阶克制时追击115%。', .3),
  skill('sr_07', '炙热烙印', 'attack', { everyNTurns: 2, power: 1.35, burn: .08, duration: 2 }, '每2回合造成135%伤害，随后两回合各灼烧目标最大生命8%。'),
  skill('sr_08', '见切反击', 'defend', { onTurn: 2, evade: true, counter: 1.45 }, '第2回合见切，必定闪避来袭并反击145%。限一次。', 1, 1),
  skill('sr_09', '弱点狙击', 'attack', { sure: true, fixedCrit: true, power: 1.5, healthyBonus: .2 }, '攻击时30%打出150%必中暴击，对生命高于60%的目标额外增伤20%。', .3),
  skill('sr_10', '战意高昂', 'attack', { power: 1.3, buff: .1, stackLimit: 3 }, '攻击时30%造成130%伤害，并增加10%攻击，攻击增益最多三层。', .3),
  skill('sr_11', '护盾冲击', 'attack', { everyNTurns: 2, shield: .16, power: 1.3 }, '每2回合获得16%最大生命护盾，造成130%伤害。'),
  skill('sr_12', '精准截击', 'skillHit', { reduce: .35, counter: .85 }, '对手释放技能时30%削弱本次伤害35%，并反击85%。', .3),
  skill('sr_13', '连环爆破', 'attack', { power: 1.45, detonate: .45 }, '攻击时30%造成145%伤害。目标有盾则先碎盾，追加45%伤害。', .3),
  skill('sr_14', '稳扎稳打', 'attack', { everyNTurns: 2, power: 1.35, heal: .12 }, '每2回合造成135%伤害，并回复12%最大生命。'),

  skill('ssr_01', '华彩庇护', 'attack', { everyNTurns: 2, power: 1.65, shield: .2 }, '每2回合造成165%伤害，并获得20%最大生命护盾。'),
  skill('ssr_02', '星辉贯穿', 'attack', { sure: true, power: 1.7, cleanse: true }, '攻击时50%造成170%必中伤害，清除自身所有异常。', .5),
  skill('ssr_03', '绝境逢生', 'low', { onHpBelow: .35, heal: .32, cleanse: true, tempBuff: .25, duration: 2 }, '首次低于35%生命，回复32%最大生命并净化，接下来两回合攻击增加25%。', 1, 1),
  skill('ssr_04', '霜华凝滞', 'attack', { everyNTurns: 2, power: 1.55, frost: .22, duration: 2 }, '每2回合造成155%伤害，附加两回合寒霜，使对手攻击降低22%、闪避归零。'),
  skill('ssr_05', '烈阳裁决', 'attack', { power: 1.6, burn: .09, duration: 2 }, '攻击时50%造成160%伤害，随后两回合各灼烧目标最大生命9%。', .5),
  skill('ssr_06', '灵基共鸣', 'attack', { everyNTurns: 3, power: 1.95, sure: true, drain: .3 }, '每3回合造成195%必中伤害，回复所造成伤害的30%。'),
  skill('ssr_07', '无懈可击', 'defend', { openingShield: .22, reduce: .3, counter: .8 }, '开局获得22%护盾，受击时50%减伤30%并反击80%。', .5),
  skill('ssr_08', '疾风骤雨', 'attack', { hits: 3, power: .58, sure: true, independentCrit: true }, '攻击时50%发动三段58%必中连击，各段独立判定暴击。', .5),
  skill('ssr_09', '圣光洗礼', 'attack', { everyNTurns: 2, power: 1.6, dispel: 'one', heal: .14 }, '每2回合驱散敌方一个增益或护盾，造成160%伤害并回复14%最大生命。'),
  skill('ssr_10', '镜花水月', 'defend', { evade: true, counter: 1.5, counterSure: true }, '受击时50%闪避并发动150%必中反击。限两次。', .5, 2),
  skill('ssr_11', '雷霆万钧', 'attack', { everyNTurns: 3, power: 1.85, pierce: .4, silence: 1 }, '每3回合造成185%破甲伤害，沉默对手一回合。'),
  skill('ssr_12', '破晓之刃', 'attack', { guaranteedTurn: 1, power: 1.6, healthyTrue: .3 }, '首回合必发，此后攻击时50%造成160%伤害，对生命高于60%的目标追加30%真伤。', .5),

  skill('ur_01', '终焉敕令', 'attack', { lock: .15, everyNTurns: 3, power: 2.1, sure: true, drain: .25 }, '首次致死锁至15%生命，每3回合造成210%必中伤害并吸血25%。'),
  skill('ur_02', '乖离压制', 'attack', { immunity: ['swap', 'stun', 'silence'], everyNTurns: 2, power: 1.9, pierce: .4, sure: true }, '抵挡一次属性互换、晕眩或沉默。每2回合造成190%必中伤害，穿透40%护盾与减伤。'),
  skill('ur_03', '星穹降临', 'attack', { openingShield: .25, everyNTurns: 3, power: 2.2, sure: true, refreshShield: .15 }, '开局获得25%护盾，每3回合造成220%必中伤害并刷新15%护盾。'),
  skill('ur_04', '绝对领域', 'attack', { resistance: .12, everyNTurns: 2, power: 1.2, sure: true, cleanse: true }, '常驻减伤12%，每2回合造成120%必中伤害并净化自身。'),
  skill('ur_05', '万象归零', 'attack', { immunity: ['reflect', 'steal'], everyNTurns: 3, power: 2.15, sure: true, dispel: 'all' }, '抵挡一次反弹或偷攻，每3回合清空对手护盾与增益，造成215%必中伤害。'),
  skill('ur_06', '永恒守护', 'attack', { rescue: { onHpBelow: .3, heal: .1, shield: .1 }, everyNTurns: 2, power: 1.4, sure: true, heal: .1 }, '首次低于30%生命，回复10%生命并获得10%护盾。每2回合造成140%必中伤害并回复10%生命。'),
  skill('ur_07', '苍穹斩断', 'attack', { neverMiss: true, everyNTurns: 2, power: 1.215, crit: true }, '普攻与技能必中，每2回合发动121.5%必暴击斩击。'),
  skill('ur_08', '因果律动', 'attack', { growth: { buff: .06, resistance: .05 }, everyNTurns: 3, power: 2.05, sure: true }, '每回合叠加6%攻击与5%减伤，每3回合造成205%必中伤害。'),
  skill('ur_09', '圣杯加护', 'attack', { teamShield: .15, everyNTurns: 2, power: 1.85, sure: true }, '开局全队获得各自最大生命15%的护盾，每2回合造成185%必中伤害。'),
  skill('ur_10', '世界线收束', 'attack', { lock: 0, lastCounter: .5, everyNTurns: 3, power: .95, pierce: .3, sure: true }, '首次致死留1血并反击50%，每3回合造成95%必中伤害，其中30%无视防御。'),
]

// Only curse cards use these skills. Keep the standard pools in their original slot order.
export const curseSkills = {
  N: skill('n_15', '乌鸦嘴', 'attack', { needsAilment: true, sure: true, power: 1.8 }, '攻击异常目标时45%说中倒霉事，造成180%必中伤害。', .45),
  R: skill('r_15', '扯后腿', 'attack', { sure: true, power: 1.6, weaken: .25, duration: 1 }, '攻击时30%绊住对手，造成160%必中伤害，使其下回合攻击降低25%。', .3),
  SR: skill('sr_15', '缚影咒', 'attack', { everyNTurns: 2, sure: true, power: 1.6, frost: .08, duration: 2 }, '每2回合缚住敌影，造成160%必中伤害，附加两回合寒霜，使对手攻击降低8%、闪避归零。'),
  SSR: skill('ssr_13', '厄印回响', 'attack', { everyNTurns: 2, sure: true, power: 1.85, dispel: 'one', drain: .25 }, '每2回合驱散对手一个增益或护盾，造成185%必中伤害并吸血25%。'),
  UR: skill('ur_11', '灾厄敕令', 'attack', { neverMiss: true, everyNTurns: 2, power: 1.7, silence: 1 }, '普攻与技能必中，每2回合降下敕令，造成170%伤害并沉默对手一回合。'),
}

export const skillsCatalog = [...standardSkills, ...Object.values(curseSkills)]
export const skillById = new Map(skillsCatalog.map(skill => [skill.id, skill]))
