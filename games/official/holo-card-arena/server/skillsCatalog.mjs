// Slot order is part of the saved card-to-skill assignment.
function skill(id, name, timing, params, description, chance = 1, maxTriggers = Infinity) {
  return { id, name, rarity: id.split('_')[0].toUpperCase(), trigger: [timing], params, description,
    chance, maxTriggers, cooldown: params.everyNTurns || 0, effectType: timing, logTemplate: '[技能]「' + name + '」' }
}
export const standardSkills = [
  skill('n_01', '平地摔', 'attack', { currentHp: .45, trueDamage: true, sure: true }, '攻击时5%摔中要害，扣对手当前生命45%，无视防御与盾。', .05),
  skill('n_02', '五五开', 'struck', { swap: true }, '受击后5%互换双方下一回合的攻击力。', .05),
  skill('n_03', '蒙对了', 'skillHit', { parry: 1.2 }, '受技能攻击时5%完美弹反，将本次技能伤害的120%返还。', .05),
  skill('n_04', '装死', 'lethal', { lock: 0, repeatLock: true, feign: true, wakeCounter: .5 }, '受到致死伤害时留1点生命，免疫伤害并跳过下一次行动，随后苏醒反击50%。生命恢复到至少2点后可再次触发。'),
  skill('n_05', '马枪炮', 'attack', { everyNTurns: 2, power: 2.5, missChance: .5 }, '每2回合轰出250%炮击，50%打偏砸地板。'),
  skill('n_06', '绊马索', 'struck', { weaken: .35, duration: 1, counter: .6 }, '受击后30%偷踢60%，使对手下回合攻击降低35%。', .3),
  skill('n_07', '乱拳', 'attack', { everyNTurns: 2, gamble: [{ hits: 3, power: .65, flavor: ' 闭眼连挥' }, { power: .4, flavor: ' 转晕了' }] }, '每2回合挥拳，50%连打三次65%，否则转晕只打40%。'),
  skill('n_08', '碰瓷', 'struck', { heal: .15, doubleOnCrit: true }, '受击后30%回复15%最大生命，挨暴击时回复翻倍。', .3),
  skill('n_09', '乌龙球', 'attack', { onTurn: 1, gamble: [{ currentHp: .3, flavor: ' 炸中了对手' }, { selfCurrentHp: .2 }], sure: true, trueDamage: true }, '首回合掷弹，50%炸掉对手30%当前生命，否则炸掉自己20%当前生命。'),
  skill('n_10', '借东风', 'attack', { stealShieldOrBuff: true }, '攻击时30%偷走敌方护盾，无盾则复制攻击增益。', .3),
  skill('n_11', '瞎猫撞', 'attack', { power: 3, shieldPierce: 1, fixedCrit: true }, '攻击时5%盲挥暴击，造成300%穿盾伤害。', .05),
  skill('n_12', '顺风耳', 'basicHit', { evade: true, counter: .7 }, '受普攻时30%完全闪避并反击70%。', .3),
  skill('n_13', '掀桌子', 'low', { onHpBelow: .3, repeatThreshold: true, tableFlip: .25 }, '生命降至30%以下时，清空双方护盾与增益，并对双方造成自身最大生命25%的真伤。'),
  skill('n_14', '同归于尽', 'onDeath', { deathFraction: .25 }, '阵亡时扣除对手当前生命25%，至少给对手留下1血。'),

  skill('r_01', '一击睡死', 'attack', { onTurn: 1, everyNTurns: 3, power: 2.45, sleep: 1 }, '首回合及每3回合打出245%重击，随后酣睡一回合。'),
  skill('r_02', '抛硬币', 'opening', { gamble: [{ buff: .4 }, { buff: -.18 }] }, '开局抛硬币，50%攻击增加40%，否则降低18%，持续整场。'),
  skill('r_03', '猜拳', 'attack', { gamble: [{ stun: 1 }, { sleep: 1 }] }, '攻击时30%猜拳，50%晕眩对手一回合，否则自己跳过下回合。', .3),
  skill('r_04', '燃血斩', 'attack', { costCurrent: .22, power: 2.15 }, '攻击时30%消耗22%当前生命，斩出215%重击。', .3),
  skill('r_05', '赌命', 'attack', { gamble: [{ power: 2.45, flavor: ' 赌中了！' }, { power: .4, flavor: ' 只擦破点皮' }] }, '攻击时30%赌命，50%打出245%重击，否则仅造成40%伤害。', .3),
  skill('r_06', '透支', 'attack', { everyNTurns: 3, hits: 2, power: 1.15, sleep: 1 }, '每3回合连打两次115%，下回合力竭停手。'),
  skill('r_07', '顺手牵羊', 'attack', { steal: .1 }, '攻击时30%偷取敌方10%攻击，持续整场，可叠加。', .3),
  skill('r_08', '孤注一掷', 'low', { onHpBelow: .4, repeatThreshold: true, buff: .45, vulnerable: .3 }, '生命降至40%以下时，攻击增加45%（可叠加），本场受到伤害增加30%。'),
  skill('r_09', '借刀', 'struck', { borrow: 1.05 }, '受击后30%借对手105%攻击力还击。', .3),
  skill('r_10', '连环计', 'attack', { onTurn: 2, power: 1.15, mine: .95 }, '第2回合造成115%伤害并埋雷，两回合后引爆95%真伤。'),
  skill('r_11', '反客为主', 'attack', { second: true, power: 1.65, armorPierce: .3 }, '当回合后手时30%造成165%伤害，无视30%减伤。', .3),
  skill('r_12', '卖血', 'turn', { costMax: .15, shield: .26 }, '回合开始时30%消耗15%最大生命，获得26%最大生命护盾。', .3),
  skill('r_13', '走钢丝', 'defend', { gamble: [{ evade: true }, { exposed: .25 }] }, '受击时30%走钢丝，50%闪避，否则多受25%伤害。', .3),
  skill('r_14', '趁火打劫', 'attack', { needsAilment: true, power: 2.05 }, '攻击异常目标时30%造成205%伤害。', .3),

  skill('sr_01', '闭嘴打拳', 'attack', { sure: true, power: 1.35, silence: 1, silencedCritPower: 2.1 }, '攻击时30%打出135%必中伤害并沉默1回合；若对手已被沉默，改为210%必中暴击。', .3),
  skill('sr_02', '回光返照', 'lethal', { lock: 0, lastStand: true, lockImmuneTick: true, lockInspired: .25, lastStandCrit: true }, '首次致死留1血并免疫本回合余伤，攻击提高25%且下次出手必中暴击，出手后退场。', 1, 1),
  skill('sr_03', '憋大重炮', 'attack', { chargeChance: .5, chargeBonus: 1.7, maxCharge: 3 }, '每次出手50%忍住蓄力（下次伤害+170%，最多3层），出手时全额必中真伤暴击倾泻。'),
  skill('sr_04', '抢拍连动', 'attack', { priority: true, power: 1.25, extraTurn: true }, '首回合抢先出手；攻击时30%造成125%伤害并立刻再行动一回合（最多连抢3次）。', .3),
  skill('sr_05', '攻击互换', 'struck', { permSwap: true, swapCounter: 1.0 }, '受击时35%将双方基础攻击力整场互换，并立刻用新攻击力反击100%。', .35),
  skill('sr_06', '上头连斩', 'attack', { power: 1.0, chainHits: 5, chainChance: .6, chainPower: .6, independentCrit: true }, '攻击时30%进入连斩，额外挥出至多5刀60%追击（首刀追击必出，之后每刀60%续斩）。', .3),
  skill('sr_07', '火上浇油', 'attack', { power: 1.2, burn: .09, duration: 2, detonateBurn: 2.0 }, '攻击时38%造成120%伤害并灼烧9%最大生命2回合；已在烧则立刻双倍引爆。', .38),
  skill('sr_08', '同命契约', 'struck', { soulLink: .85, soulLinkTurns: 2 }, '首次受击后开启2回合同命契约：期间自己每次挨打，对手也承受85%真实伤害。', 1, 1),
  skill('sr_09', '赌命爆头', 'attack', { gambleChance: .4, gamble: [{ power: 2.6, sure: true, trueDamage: true, crit: true, flavor: ' 爆头一击！' }, { power: .55, flavor: ' 擦偏了…' }] }, '攻击时40%赌命狙击：40%爆头打出260%必中真伤暴击，否则仅造成55%伤害。', .4),
  skill('sr_10', '狂欢轮盘', 'opening', { wheel: [{ weight: .4, buff: .95, flavor: ' 头奖！攻击+95%' }, { weight: .35, buff: .15, flavor: ' 小奖，攻击+15%' }, { weight: .25, buff: -.3, sleep: 1, flavor: ' 大翻车！[酣睡] 昏睡1回合且攻击-30%' }] }, '开局转盘：40%攻击+95%，35%攻击+15%，25%昏睡1回合并攻击-30%。', 1, 1),
  skill('sr_11', '疯狂暴走', 'opening', { shatterAllShields: true, selfCritBonus: .45, selfCritMult: 2.2, selfVulnerable: .15 }, '开局震碎全场护盾，自身暴击率+45%、暴击伤害改为2.2倍，但受到伤害+15%。', 1, 1),
  skill('sr_12', '左轮赌局', 'attack', { rouletteGun: 2 }, '每次出手转动6格左轮：1/6实弹轰出200%必中真伤暴击，1/6卡壳跳过本回合，其余正常普攻。'),
  skill('sr_13', '击鼓传花', 'opening', { hotPotato: { rounds: 2, pct: .42, passToEnemy: .65, passToSelf: .35 } }, '开局给对手挂上定时炸弹，两轮常规行动结束后对持弹者造成其最大生命42%的真伤。持弹命中可传给目标，自己65%、其他卡35%。', 1, 1),
  skill('sr_14', '换血魔术', 'low', { onHpBelow: .35, swapHpPctChance: .4, failCostMax: .08 }, '首次低于35%生命时整活：40%概率与对手互换生命百分比，否则反扣自身8%最大生命。', 1, 1),

  skill('ssr_01', '华彩庇护', 'passiveTurn', { openingShield: .2, everyNTurns: 2, shield: .2, shieldStrike: .6 }, '开局及每2回合获得20%最大生命护盾，有盾时攻击额外附带当前护盾60%的必中伤害。'),
  skill('ssr_02', '星辉贯穿', 'attack', { sure: true, power: 1.8, armorPierce: .4, cleanseCrit: true }, '攻击时50%造成180%必中穿甲伤害（无视40%减伤），触发时若自身带有异常，先全部净化并必定暴击。', .5),
  skill('ssr_03', '绝境逢生', 'low', { onHpBelow: .4, heal: .3, fullCleanse: true, buff: .25, extraTurn: true }, '首次低于40%生命时回复30%最大生命、净化异常、攻击增加25%至本场结束，并立刻额外行动一回合。', 1, 1),
  skill('ssr_04', '霜华凝滞', 'attack', { everyNTurns: 2, power: 1.6, frost: .22, duration: 2, frozenCritPower: 2.1 }, '每2回合造成160%伤害并附加2回合寒霜（攻击降低22%、闪避归零），目标已有寒霜时改为210%必中暴击。'),
  skill('ssr_05', '烈阳裁决', 'attack', { power: 1.65, burn: .1, duration: 2, burningShieldPierce: true }, '攻击时50%造成165%伤害并灼烧2回合（每回合扣除10%最大生命），攻击已灼烧的目标时无视护盾。', .5),
  skill('ssr_06', '灵基共鸣', 'attack', { everyNTurns: 2, power: 1.7, sure: true, drain: .4, drainOverflow: true }, '每2回合造成170%必中伤害并吸血40%，溢出治疗全部转为护盾。'),
  skill('ssr_07', '无懈可击', 'shielded', { openingShield: .25, shieldGuard: .3, shieldReflect: .35 }, '开局获得25%最大生命护盾，有盾时减伤30%并将来袭攻击伤害的35%以真伤反弹。'),
  skill('ssr_08', '疾风骤雨', 'attack', { hitRange: [3, 5], power: .6, sure: true, independentCrit: true }, '攻击时50%连打3～5段60%必中伤害，每段独立判定暴击。', .5),
  skill('ssr_09', '圣光洗礼', 'attack', { everyNTurns: 2, power: 1.7, sure: true, dispel: 'all', purgeBuffs: true, healAfterHit: .16 }, '每2回合清空敌方所有护盾与增益，造成170%必中伤害并回复16%最大生命。'),
  skill('ssr_10', '镜花水月', 'defend', { evade: true, counter: 1.5, counterSure: true, againstSure: { reduce: .4, counter: 1, counterSure: true } }, '受击时50%闪避并发动150%必中反击，遇必中攻击时改为减伤40%并发动100%必中反击。', .5),
  skill('ssr_11', '雷霆万钧', 'attack', { onTurn: 1, everyNTurns: 3, power: 1.9, sure: true, pierce: .4, silence: 1, stunIfSilenced: 1 }, '首回合及每3回合造成190%必中破甲伤害（穿透40%护盾与减伤）并沉默1回合，目标已沉默时额外晕眩1回合。'),
  skill('ssr_12', '破晓之刃', 'attack', { guaranteedTurn: 1, power: 1.7, halfHpTrue: .35 }, '首回合必发，此后攻击时50%造成170%伤害，目标高于半血时追加35%真伤，低于半血时改为必中暴击。', .5),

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
  SR: skill('sr_15', '盲盒诅咒', 'attack', { sure: true, power: 1.4, curseBox: true }, '攻击时40%打出140%必中伤害并随机砸1种灾厄：晕眩1回合 / 沉默2回合 / 扣25%当前血真伤 / 偷25%攻击。', .4),
  SSR: skill('ssr_13', '厄印回响', 'attack', { everyNTurns: 2, sure: true, power: 1.8, drain: .25, ailmentTrue: .25, maxAilments: 3 }, '每2回合造成180%必中伤害并吸血25%，对手每带1种异常额外追加25%真伤，最多计3种。'),
  UR: skill('ur_11', '灾厄敕令', 'attack', { neverMiss: true, everyNTurns: 2, power: 1.7, silence: 1 }, '普攻与技能必中，每2回合降下敕令，造成170%伤害并沉默对手一回合。'),
}

export const skillsCatalog = [...standardSkills, ...Object.values(curseSkills)]
export const skillById = new Map(skillsCatalog.map(skill => [skill.id, skill]))
