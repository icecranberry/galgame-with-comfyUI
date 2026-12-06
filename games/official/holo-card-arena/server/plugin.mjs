// Official game bundle. Rebuild with node games/official/holo-card-arena/server/build.mjs.

// ../bonds.mjs
var isTeamMode = (mode) => mode === "relay" || mode === "cup";
var lowStar = (card) => card.rarity === "N" || card.rarity === "R";
var highStar = (card) => card.rarity === "SSR" || card.rarity === "UR";
var maxStamina = (rarity) => ({ UR: 3, SSR: 4, SR: 5 })[rarity] || 6;
var lineageNames = { daily: "日常的逆袭", festival: "盛典余韵", armored: "火力压制", awakened: "乖离领域" };
function teamBondProgress(cards) {
  const rows = [];
  function add(id, name2, members, level = members.length, required = 2, detail = "") {
    if (level) rows.push({ id, name: name2, members: members.map((c) => c.id), level, required, detail, active: level >= required });
  }
  for (const [id, name2] of Object.entries(lineageNames)) add(id, name2, cards.filter((c) => c.lineage === id));
  if (cards.length <= 3) {
    const classes = new Set(cards.map((c) => c.classId));
    add("balanced", "三色均衡", cards, classes.size, 3);
    let specialists = [];
    for (const id of classes) {
      const members = cards.filter((c) => c.classId === id);
      if (members.length > specialists.length) specialists = members;
    }
    add("specialist", "同阶特化", specialists, specialists.length, 3, specialists[0]?.classId);
    const low = Math.min(2, cards.filter(lowStar).length), high = Number(cards.some(highStar));
    add("ace", "王牌带奇兵", cards, low + high, 3, `N/R ${low}/2 · SSR/UR ${high}/1`);
  }
  for (const id of new Set(cards.map((c) => c.characterId))) {
    const members = cards.filter((c) => c.characterId === id);
    add("parallel", "平行自我", members, new Set(members.map((c) => c.formPrefix)).size, 2, members[0].characterName);
  }
  const partners = /* @__PURE__ */ new Set();
  let partnerLevel = 0;
  let partnerTag = "";
  for (const tag of new Set(cards.flatMap((c) => c.characterTraits || []))) {
    const members = cards.filter((c) => c.characterTraits?.includes(tag));
    const level = new Set(members.map((c) => c.characterId)).size;
    if (level > partnerLevel) {
      partnerLevel = level;
      partnerTag = tag;
    }
    if (level >= 2) for (const member of members) partners.add(member);
  }
  add("partners", "默契搭档", [...partners], partnerLevel, 2, partnerTag);
  return rows;
}
function teamBonds(cards) {
  const bonds = teamBondProgress(cards).filter((row) => row.active).map(({ id, name: name2, level, members }) => ({ id, name: name2, level, members }));
  const burst = bonds.find((b) => b.level === 3 && (b.id in lineageNames || b.id === "parallel"));
  return { bonds, bonusPercent: Math.min(3, bonds.length) * 15, burst: burst?.id || null };
}

// season.mjs
var trends = [
  ["festival", "特辑·华彩盛典", "带至少 1 张盛典系卡获胜", "胜利奖券 +40%", "盛典系卡本场攻击和生命 +15%"],
  ["upset", "爆冷赏金赛", "带至少 1 张 N 卡获胜", "额外获得 30 闪粉"],
  ["light", "轻装上阵", "出战卡全部为 SR 或以下稀有度", "本场奖券 ×2"],
  ["bonds", "羁绊狂欢", "在车轮战或征服杯中激活至少 2 条羁绊并获胜", "卡包进度 +1，集满 3 格获得标准包"]
];
function seasonView(state) {
  const matches = state.matches || 0;
  const cycle = Math.floor(matches / 3);
  const refreshed = state.trendRefreshCycle === cycle;
  const [id, name2, objective, reward, modifier] = trends[(cycle + (state.trendOffset || 0)) % trends.length];
  const description = [modifier, objective, reward].filter(Boolean).join("，");
  return {
    matches,
    trend: { id, name: name2, description, objective, reward, modifier, left: 3 - matches % 3, refreshed },
    cup: state.cup || { stage: 1, locked: [] },
    relayStreak: state.relayStreak || 0,
    packProgress: state.packProgress || 0
  };
}
function refreshTrend(state) {
  state.trendRefreshCycle = Math.floor((state.matches || 0) / 3);
  state.trendOffset = (state.trendOffset || 0) + 1;
}
function battlePrizes(state, battle, dealPack, random = Math.random) {
  const team = battle.fighters.filter((c) => c.side === "player");
  const { won, score } = battle.result;
  const relay = isTeamMode(battle.mode);
  const { bonds, bonusPercent } = teamBonds(relay ? team : []);
  const base = (won ? 16 : 7) + Math.min(20, Math.floor(score / 12));
  const trend = battle.trend;
  let tickets = base * (relay ? 2 : 1) * (1 + bonusPercent / 100) * 1.35;
  let dust = relay ? Math.round((won ? 8 : 4) * (1 + bonusPercent / 100)) : 0;
  if (trend === "festival" && won && team.some((c) => c.lineage === "festival")) tickets *= 1.4;
  if (trend === "upset" && won && team.some((c) => c.rarity === "N")) dust += 30;
  if (trend === "light" && team.every((c) => ["N", "R", "SR"].includes(c.rarity))) tickets *= 2;
  const extraPacks = [];
  const extra = (kind) => extraPacks.push(dealPack(state, 1 + Math.floor(random() * 4), kind));
  let packProgress = state.packProgress || 0;
  if (trend === "bonds" && won && bonds.length >= 2) {
    packProgress++;
    if (packProgress >= 3) {
      packProgress -= 3;
      extra("standard");
    }
  }
  let relayStreak = state.relayStreak || 0;
  if (relay) {
    relayStreak = won ? relayStreak + 1 : 0;
    if (won && random() < 0.2) extra("standard");
    if (won && relayStreak % 3 === 0) extra("premium");
  }
  const cupCleared = battle.mode === "cup" && won && battle.cupStage === 3;
  if (cupCleared) extra("premium");
  return { tickets: Math.round(tickets), dust, extraPacks, cupCleared, bonusPercent, packProgress, relayStreak };
}
function advanceSeason(state, battle, catalog) {
  const team = battle.fighters.filter((c) => c.side === "player");
  const { cupCleared, packProgress, relayStreak } = battle.prizes;
  state.packProgress = packProgress;
  state.relayStreak = relayStreak;
  if (battle.mode === "cup") {
    const cup = seasonView(state).cup;
    state.cup = battle.result.won && !cupCleared ? { stage: cup.stage + 1, locked: [...cup.locked, ...team.map((c) => c.id)] } : { stage: 1, locked: [] };
  }
  state.matches = (state.matches || 0) + 1;
  const used = new Set(team.map((c) => c.id));
  for (const [id, owned] of Object.entries(state.cards)) {
    const card = catalog.get(id);
    if (!card) continue;
    const max = maxStamina(card.rarity), played = used.has(id);
    owned.stamina = Math.min(max, Math.max(0, (owned.stamina ?? max) + (played ? -1 : 2)));
  }
}

// index.mjs
import { randomBytes, randomUUID as randomUUID2 } from "node:crypto";

// ../classes.mjs
var classNames = { saber: "破锋", caster: "魔导", shielder: "重装", ranger: "游侠", ex: "厄咒" };
var strongAgainst = { saber: "caster", caster: "shielder", shielder: "ranger", ranger: "saber" };
function advantage(attacker, defender) {
  return strongAgainst[attacker] === defender ? 1.25 : 1;
}
var curseWeaken = 20;
var curseSpecialistWeaken = 30;
var curseDescription = `第 1、3、5…次出手命中时，使目标下回合攻击降低 ${curseWeaken}%。可净化，与普通衰弱取较强值。`;

// skillsCatalog.mjs
function skill(id, name2, timing, params, description, chance = 1, maxTriggers = Infinity) {
  return {
    id,
    name: name2,
    rarity: id.split("_")[0].toUpperCase(),
    trigger: [timing],
    params,
    description,
    chance,
    maxTriggers,
    cooldown: params.everyNTurns || 0,
    effectType: timing,
    logTemplate: "[技能]「" + name2 + "」"
  };
}
var standardSkills = [
  skill("n_01", "平地摔", "attack", { currentHp: 0.45, trueDamage: true, sure: true }, "攻击时5%摔中要害，扣对手当前生命45%，无视防御与盾。限一次。", 0.05, 1),
  skill("n_02", "五五开", "struck", { swap: true }, "受击后5%互换双方下一回合的攻击力。限一次。", 0.05, 1),
  skill("n_03", "蒙对了", "skillHit", { parry: 1.2 }, "受技能攻击时5%完美弹反，将本次技能伤害的120%返还。限一次。", 0.05, 1),
  skill("n_04", "装死", "lethal", { lock: 0, feign: true, wakeCounter: 1.8 }, "首次致死留1血，本回合余下伤害无效。装死跳过下回合，苏醒反击180%。", 1, 1),
  skill("n_05", "马枪炮", "attack", { everyNTurns: 2, power: 2.5, missChance: 0.5 }, "每2回合轰出250%炮击，50%打偏砸地板。"),
  skill("n_06", "绊马索", "struck", { weaken: 0.35, duration: 1, counter: 0.6 }, "受击后30%偷踢60%，使对手下回合攻击降低35%。限两次。", 0.3, 2),
  skill("n_07", "乱拳", "attack", { everyNTurns: 2, gamble: [{ hits: 3, power: 0.65, flavor: " 闭眼连挥" }, { power: 0.4, flavor: " 转晕了" }] }, "每2回合挥拳，50%连打三次65%，否则转晕只打40%。"),
  skill("n_08", "碰瓷", "struck", { heal: 0.15, doubleOnCrit: true }, "受击后30%回复15%最大生命，挨暴击时回复翻倍。限两次。", 0.3, 2),
  skill("n_09", "乌龙球", "attack", { onTurn: 1, gamble: [{ currentHp: 0.3, flavor: " 炸中了对手" }, { selfCurrentHp: 0.2 }], sure: true, trueDamage: true }, "首回合掷弹，50%炸掉对手30%当前生命，否则炸掉自己20%当前生命。"),
  skill("n_10", "借东风", "attack", { stealShieldOrBuff: true }, "攻击时30%偷走敌方护盾，无盾则复制攻击增益。限一次。", 0.3, 1),
  skill("n_11", "瞎猫撞", "attack", { power: 3, shieldPierce: 1, fixedCrit: true }, "攻击时5%盲挥暴击，造成300%穿盾伤害。限一次。", 0.05, 1),
  skill("n_12", "顺风耳", "basicHit", { evade: true, counter: 0.7 }, "受普攻时30%完全闪避并反击70%。限两次。", 0.3, 2),
  skill("n_13", "掀桌子", "low", { onHpBelow: 0.3, tableFlip: 0.25 }, "首次低于30%生命，清空双方护盾与增益，同时对双方造成自身最大生命25%的真伤。", 1, 1),
  skill("n_14", "同归于尽", "onDeath", { deathFraction: 0.25 }, "阵亡时扣除对手当前生命25%，至少给对手留下1血。", 1, 1),
  skill("r_01", "一击睡死", "attack", { onTurn: 1, everyNTurns: 3, power: 2.45, sleep: 1 }, "首回合及每3回合打出245%重击，随后酣睡一回合。"),
  skill("r_02", "抛硬币", "opening", { gamble: [{ buff: 0.4 }, { buff: -0.18 }] }, "开局抛硬币，50%攻击增加40%，否则降低18%，持续整场。"),
  skill("r_03", "猜拳", "attack", { gamble: [{ stun: 1 }, { sleep: 1 }] }, "攻击时30%猜拳，50%晕眩对手一回合，否则自己跳过下回合。", 0.3),
  skill("r_04", "燃血斩", "attack", { costCurrent: 0.22, power: 2.15 }, "攻击时30%消耗22%当前生命，斩出215%重击。", 0.3),
  skill("r_05", "赌命", "attack", { gamble: [{ power: 2.45, flavor: " 赌中了！" }, { power: 0.4, flavor: " 只擦破点皮" }] }, "攻击时30%赌命，50%打出245%重击，否则仅造成40%伤害。", 0.3),
  skill("r_06", "透支", "attack", { everyNTurns: 3, hits: 2, power: 1.15, sleep: 1 }, "每3回合连打两次115%，下回合力竭停手。"),
  skill("r_07", "顺手牵羊", "attack", { steal: 0.1, stackLimit: 2 }, "攻击时30%偷取敌方10%攻击，持续整场，最多两层。", 0.3),
  skill("r_08", "孤注一掷", "low", { onHpBelow: 0.4, buff: 0.45, vulnerable: 0.3 }, "首次低于40%生命，本场攻击增加45%，受到伤害增加30%。", 1, 1),
  skill("r_09", "借刀", "struck", { borrow: 1.05 }, "受击后30%借对手105%攻击力还击。", 0.3),
  skill("r_10", "连环计", "attack", { onTurn: 2, power: 1.15, mine: 0.95 }, "第2回合造成115%伤害并埋雷，两回合后引爆95%真伤。", 1, 1),
  skill("r_11", "反客为主", "attack", { second: true, power: 1.65, armorPierce: 0.3 }, "当回合后手时30%造成165%伤害，无视30%减伤。", 0.3),
  skill("r_12", "卖血", "turn", { costMax: 0.15, shield: 0.26 }, "回合开始时30%消耗15%最大生命，获得26%最大生命护盾。限两次。", 0.3, 2),
  skill("r_13", "走钢丝", "defend", { gamble: [{ evade: true }, { exposed: 0.25 }] }, "受击时30%走钢丝，50%闪避，否则多受25%伤害。", 0.3),
  skill("r_14", "趁火打劫", "attack", { needsAilment: true, power: 2.05 }, "攻击异常目标时30%造成205%伤害。", 0.3),
  skill("sr_01", "戒律沉默", "attack", { onTurn: 2, everyNTurns: 3, power: 1.25, silence: 1 }, "第2回合及每3回合造成125%伤害，沉默对手一回合。"),
  skill("sr_02", "血怒狂战", "attack", { missingHpScale: 1, power: 1.45 }, "每损失10%生命，伤害增加10%。攻击时30%挥出145%狂斩。", 0.3),
  skill("sr_03", "破甲突刺", "attack", { everyNTurns: 2, power: 1.5, pierce: 0.6 }, "每2回合造成150%伤害，穿透60%护盾与减伤。"),
  skill("sr_04", "先手压制", "attack", { onTurn: 1, priority: true, power: 1.35, weaken: 0.22, duration: 2 }, "首回合抢先造成135%伤害，使对手前两回合攻击降低22%。", 1, 1),
  skill("sr_05", "铁壁反震", "defend", { reduce: 0.32, thorns: 0.1 }, "受击时30%减伤32%，反震自身最大生命10%的真伤。", 0.3),
  skill("sr_06", "追击连斩", "attack", { follow: 0.75, edgeFollow: 1.15 }, "攻击时30%追击75%，职阶克制时追击115%。", 0.3),
  skill("sr_07", "炙热烙印", "attack", { everyNTurns: 2, power: 1.35, burn: 0.08, duration: 2 }, "每2回合造成135%伤害，随后两回合各灼烧目标最大生命8%。"),
  skill("sr_08", "见切反击", "defend", { onTurn: 2, evade: true, counter: 1.45 }, "第2回合见切，必定闪避来袭并反击145%。限一次。", 1, 1),
  skill("sr_09", "弱点狙击", "attack", { sure: true, fixedCrit: true, power: 1.5, healthyBonus: 0.2 }, "攻击时30%打出150%必中暴击，对生命高于60%的目标额外增伤20%。", 0.3),
  skill("sr_10", "战意高昂", "attack", { power: 1.3, buff: 0.1, stackLimit: 3 }, "攻击时30%造成130%伤害，并增加10%攻击，攻击增益最多三层。", 0.3),
  skill("sr_11", "护盾冲击", "attack", { everyNTurns: 2, shield: 0.16, power: 1.3 }, "每2回合获得16%最大生命护盾，造成130%伤害。"),
  skill("sr_12", "精准截击", "skillHit", { reduce: 0.35, counter: 0.85 }, "对手释放技能时30%削弱本次伤害35%，并反击85%。", 0.3),
  skill("sr_13", "连环爆破", "attack", { power: 1.45, detonate: 0.45 }, "攻击时30%造成145%伤害。目标有盾则先碎盾，追加45%伤害。", 0.3),
  skill("sr_14", "稳扎稳打", "attack", { everyNTurns: 2, power: 1.35, heal: 0.12 }, "每2回合造成135%伤害，并回复12%最大生命。"),
  skill("ssr_01", "华彩庇护", "attack", { everyNTurns: 2, power: 1.65, shield: 0.2 }, "每2回合造成165%伤害，并获得20%最大生命护盾。"),
  skill("ssr_02", "星辉贯穿", "attack", { sure: true, power: 1.7, cleanse: true }, "攻击时50%造成170%必中伤害，清除自身所有异常。", 0.5),
  skill("ssr_03", "绝境逢生", "low", { onHpBelow: 0.35, heal: 0.32, cleanse: true, tempBuff: 0.25, duration: 2 }, "首次低于35%生命，回复32%最大生命并净化，接下来两回合攻击增加25%。", 1, 1),
  skill("ssr_04", "霜华凝滞", "attack", { everyNTurns: 2, power: 1.55, frost: 0.22, duration: 2 }, "每2回合造成155%伤害，附加两回合寒霜，使对手攻击降低22%、闪避归零。"),
  skill("ssr_05", "烈阳裁决", "attack", { power: 1.6, burn: 0.09, duration: 2 }, "攻击时50%造成160%伤害，随后两回合各灼烧目标最大生命9%。", 0.5),
  skill("ssr_06", "灵基共鸣", "attack", { everyNTurns: 3, power: 1.95, sure: true, drain: 0.3 }, "每3回合造成195%必中伤害，回复所造成伤害的30%。"),
  skill("ssr_07", "无懈可击", "defend", { openingShield: 0.22, reduce: 0.3, counter: 0.8 }, "开局获得22%护盾，受击时50%减伤30%并反击80%。", 0.5),
  skill("ssr_08", "疾风骤雨", "attack", { hits: 3, power: 0.58, sure: true, independentCrit: true }, "攻击时50%发动三段58%必中连击，各段独立判定暴击。", 0.5),
  skill("ssr_09", "圣光洗礼", "attack", { everyNTurns: 2, power: 1.6, dispel: "one", heal: 0.14 }, "每2回合驱散敌方一个增益或护盾，造成160%伤害并回复14%最大生命。"),
  skill("ssr_10", "镜花水月", "defend", { evade: true, counter: 1.5, counterSure: true }, "受击时50%闪避并发动150%必中反击。限两次。", 0.5, 2),
  skill("ssr_11", "雷霆万钧", "attack", { everyNTurns: 3, power: 1.85, pierce: 0.4, silence: 1 }, "每3回合造成185%破甲伤害，沉默对手一回合。"),
  skill("ssr_12", "破晓之刃", "attack", { guaranteedTurn: 1, power: 1.6, healthyTrue: 0.3 }, "首回合必发，此后攻击时50%造成160%伤害，对生命高于60%的目标追加30%真伤。", 0.5),
  skill("ur_01", "终焉敕令", "attack", { lock: 0.15, everyNTurns: 3, power: 2.1, sure: true, drain: 0.25 }, "首次致死锁至15%生命，每3回合造成210%必中伤害并吸血25%。"),
  skill("ur_02", "乖离压制", "attack", { immunity: ["swap", "stun", "silence"], everyNTurns: 2, power: 1.9, pierce: 0.4, sure: true }, "抵挡一次属性互换、晕眩或沉默。每2回合造成190%必中伤害，穿透40%护盾与减伤。"),
  skill("ur_03", "星穹降临", "attack", { openingShield: 0.25, everyNTurns: 3, power: 2.2, sure: true, refreshShield: 0.15 }, "开局获得25%护盾，每3回合造成220%必中伤害并刷新15%护盾。"),
  skill("ur_04", "绝对领域", "attack", { resistance: 0.12, everyNTurns: 2, power: 1.2, sure: true, cleanse: true }, "常驻减伤12%，每2回合造成120%必中伤害并净化自身。"),
  skill("ur_05", "万象归零", "attack", { immunity: ["reflect", "steal"], everyNTurns: 3, power: 2.15, sure: true, dispel: "all" }, "抵挡一次反弹或偷攻，每3回合清空对手护盾与增益，造成215%必中伤害。"),
  skill("ur_06", "永恒守护", "attack", { rescue: { onHpBelow: 0.3, heal: 0.1, shield: 0.1 }, everyNTurns: 2, power: 1.4, sure: true, heal: 0.1 }, "首次低于30%生命，回复10%生命并获得10%护盾。每2回合造成140%必中伤害并回复10%生命。"),
  skill("ur_07", "苍穹斩断", "attack", { neverMiss: true, everyNTurns: 2, power: 1.215, crit: true }, "普攻与技能必中，每2回合发动121.5%必暴击斩击。"),
  skill("ur_08", "因果律动", "attack", { growth: { buff: 0.06, resistance: 0.05 }, everyNTurns: 3, power: 2.05, sure: true }, "每回合叠加6%攻击与5%减伤，每3回合造成205%必中伤害。"),
  skill("ur_09", "圣杯加护", "attack", { teamShield: 0.15, everyNTurns: 2, power: 1.85, sure: true }, "开局全队获得各自最大生命15%的护盾，每2回合造成185%必中伤害。"),
  skill("ur_10", "世界线收束", "attack", { lock: 0, lastCounter: 0.5, everyNTurns: 3, power: 0.95, pierce: 0.3, sure: true }, "首次致死留1血并反击50%，每3回合造成95%必中伤害，其中30%无视防御。")
];
var curseSkills = {
  N: skill("n_15", "乌鸦嘴", "attack", { needsAilment: true, sure: true, power: 1.8 }, "攻击异常目标时45%说中倒霉事，造成180%必中伤害。", 0.45),
  R: skill("r_15", "扯后腿", "attack", { sure: true, power: 1.6, weaken: 0.25, duration: 1 }, "攻击时30%绊住对手，造成160%必中伤害，使其下回合攻击降低25%。", 0.3),
  SR: skill("sr_15", "缚影咒", "attack", { everyNTurns: 2, sure: true, power: 1.6, frost: 0.08, duration: 2 }, "每2回合缚住敌影，造成160%必中伤害，附加两回合寒霜，使对手攻击降低8%、闪避归零。"),
  SSR: skill("ssr_13", "厄印回响", "attack", { everyNTurns: 2, sure: true, power: 1.85, dispel: "one", drain: 0.25 }, "每2回合驱散对手一个增益或护盾，造成185%必中伤害并吸血25%。"),
  UR: skill("ur_11", "灾厄敕令", "attack", { neverMiss: true, everyNTurns: 2, power: 1.7, silence: 1 }, "普攻与技能必中，每2回合降下敕令，造成170%伤害并沉默对手一回合。")
};
var skillsCatalog = [...standardSkills, ...Object.values(curseSkills)];
var skillById = new Map(skillsCatalog.map((skill2) => [skill2.id, skill2]));

// collection.mjs
import { randomUUID } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
var SERIES = [
  { id: 1, name: "日常与微光", price: 40 },
  { id: 2, name: "华彩礼装", price: 40 },
  { id: 3, name: "异界武装", price: 40 },
  { id: 4, name: "乖离与秘藏", price: 40 }
];
var RARITIES = ["N", "R", "SR", "SSR", "UR"];
var STARTER_SERIES = SERIES.slice(0, 2);
var needsGeneratedArt = (rarity) => rarity === "SSR" || rarity === "UR";
var PACK_SIZE = 5;
var [urWeight, ssrWeight, srWeight] = [6, 10, 20];
var urChance = urWeight / 1e3;
var ssrOrHigherChance = (urWeight + ssrWeight) / 1e3;
var srOrHigherChance = (urWeight + ssrWeight + srWeight) / 1e3;
var rOrHigherChance = srOrHigherChance + (1 - srOrHigherChance) * (23.4 / 95.4);
var EDITION_QUOTAS = { UR: 5, SSR: 10, SR: 20, R: 30, N: 35 };
var EDITION_RARITIES = Object.entries(EDITION_QUOTAS).flatMap(([rarity, count]) => Array(count).fill(rarity));
var EDITION_SIZE = EDITION_RARITIES.length;
var MAX_BREAKS = 5;
var DUST = [4, 8, 24, 55, 110];
var FOIL_RATE = { N: 0.1, R: 0.1, SR: 0.08, SSR: 0.06, UR: 0.05 };
var FOIL_DUST_MULTIPLIER = 5;
var FOIL_REVERSAL_RATE = 0.4;
var FOIL_UPGRADE_REVERSAL_RATE = 0.8;
var CRAFT_COST = [16, 28, 80, 180, 400];
var CLASS = ["saber", "caster", "shielder", "ranger"];
var FORMS = {
  daily: ["日常型", "学徒型", "社团型", "便装型"],
  festival: ["炎夏型", "新春型", "圣夜型", "华宴型", "花嫁型"],
  armored: ["侍从型", "武装型", "异界型", "机能型"],
  awakened: ["幻装型", "暗堕型", "乖离型", "终焉型"]
};
var THEMES = Object.keys(FORMS);
var TIER_THEMES = ["daily", "daily", "armored", "festival", "awakened"];
var QUOTES = ["这一线亮光，会记得我的名字。", "让星光在下一拍落下。", "这一次，我会守住。", "等你回头，我已经赢啦。"];
var weightedSlots = {
  daily: "n_02 n_04 n_05 n_10 n_13 n_14 r_04 r_05 r_08 r_13 r_14 sr_06 ssr_03 ssr_07 ssr_10",
  festival: "n_08 r_09 sr_02 sr_10 sr_14 ssr_01 ssr_03 ssr_04 ssr_05 ssr_09 ur_06 ur_09",
  armored: "n_01 n_06 n_11 r_01 r_07 r_10 r_11 r_12 sr_01 sr_03 sr_11 ssr_02 ssr_06 ssr_08 ssr_11 ur_01 ur_02 ur_03 ur_04 ur_05 ur_07 ur_08 ur_09 ur_10",
  awakened: "n_01 n_06 sr_05 sr_08 sr_11 ssr_01 ssr_02 ssr_03 ssr_06 ssr_08 ssr_09 ur_01 ur_02 ur_03 ur_04 ur_05 ur_06 ur_07 ur_08 ur_09 ur_10"
};
var skillPools = Object.fromEntries(THEMES.map((theme) => {
  const preferred = new Set(weightedSlots[theme].split(" "));
  const byRarity = RARITIES.map((rarity) => {
    const pool = standardSkills.filter((skill2) => skill2.rarity === rarity);
    return [rarity, [...pool, ...pool.filter((skill2) => preferred.has(skill2.id))]];
  });
  return [theme, Object.fromEntries(byRarity)];
}));
var isLegacyActor = (id) => /^house-[0-3]$/.test(id);
var isLegacyCard = (id) => /^s[1-4]-house-[0-3]-[0-4]$/.test(id);
var fault = (message, status2 = 400) => Object.assign(new Error(message), { status: status2 });
var cardId = (seriesId, actorId, tier) => `s${seriesId}-${actorId}-${tier}`;
var editionNumber = (index) => `${String(index + 1).padStart(3, "0")}/${EDITION_SIZE}`;
var classSeed = (seriesId, actorId, rarity) => hash(`${actorId}/${seriesId}/${rarity}`);
var originalClass = (tier, seed, roll) => tier === 4 && seed % 7 === 0 ? "ex" : CLASS[roll % CLASS.length];
function initialState() {
  return {
    version: 1,
    actionToken: randomUUID(),
    wallet: { tickets: 0, dust: 0, streak: 0 },
    roster: [],
    editions: {},
    cards: {},
    forge: {},
    pool: [],
    packs: [],
    pity: {},
    team: [],
    favorites: [],
    starterGranted: false,
    activeBattle: null,
    lastBattle: null,
    lastOpen: null,
    receipts: []
  };
}
function syncRoster(state, residents = []) {
  const rows = residents.filter((row) => row?.name && row.id != null && !isLegacyActor(row.id));
  const active2 = new Set(rows.map((row) => row.id));
  const previous = new Map(state.roster.map((actor) => [actor.id, actor]));
  let changed = false;
  for (const actor of state.roster) {
    if (!active2.has(actor.id) && actor.active !== false) {
      actor.active = false;
      changed = true;
    }
  }
  for (const row of rows) {
    const prior = previous.get(row.id);
    const next = {
      id: row.id,
      name: row.name,
      active: true,
      artUrl: row.artUrl || "",
      characterTraits: [...new Set(row.characterTraits || [])],
      standingUrl: row.standingUrl || "",
      expressions: (row.expressions || []).map((slot) => typeof slot === "string" ? slot : slot.url).filter(Boolean).slice(0, 16),
      expressionSlots: row.expressionSlots || 0,
      artIndex: prior?.artIndex ?? row.artIndex ?? state.roster.length % 4
    };
    if (!prior) {
      state.roster.push(next);
      changed = true;
    } else if (!isDeepStrictEqual(prior, next)) {
      Object.assign(prior, next);
      changed = true;
    }
  }
  if (state.team.some(isLegacyCard)) {
    state.team = state.team.filter((id) => !isLegacyCard(id));
    changed = true;
  }
  if (syncEditions(state)) changed = true;
  if ((changed || !state.curseCards?.ids) && syncCurseCards(state)) changed = true;
  if (changed) {
    state.rosterVersion = (state.rosterVersion || 0) + 1;
    state.cardsVersion = (state.cardsVersion || 0) + 1;
  }
  return changed;
}
function getSeries(id) {
  const series = SERIES.find((series2) => series2.id === Number(id));
  if (!series) throw fault("没有找到这套主题弹");
  return series;
}
function hash(text) {
  let h = 2166136261;
  for (const ch of String(text)) h = Math.imul(h ^ ch.codePointAt(0), 16777619);
  return h >>> 0;
}
function battlePacks(battle) {
  if (!battle?.result.won) return [];
  return [battle.drop, ...battle.prizes?.extraPacks || []].filter(Boolean);
}
function pendingPacks(state) {
  return [...state.packs, ...battlePacks(state.activeBattle)].filter(Boolean);
}
function syncEditions(state) {
  const active2 = state.roster.filter((actor) => actor.active !== false && !isLegacyActor(actor.id));
  const outstanding = new Set(pendingPacks(state).flatMap((pack) => pack?.cardIds || []));
  const priority = (id) => Object.hasOwn(state.cards, id) ? 2 : outstanding.has(id) ? 1 : 0;
  const editions = {};
  for (const series of SERIES) {
    const prior = state.editions?.[series.id] || [];
    const slots = [];
    for (const [rarity, count] of Object.entries(EDITION_QUOTAS)) {
      const tier = RARITIES.indexOf(rarity);
      const candidates = active2.map((actor) => cardId(series.id, actor.id, tier));
      const remaining = new Set(candidates);
      const group = Array.from({ length: count }, (_, i) => {
        const id = prior[slots.length + i];
        return remaining.delete(id) ? id : null;
      });
      const additions = [...remaining].sort((a, b) => priority(b) - priority(a) || hash(a) - hash(b));
      let next = 0;
      slots.push(...group.map((id) => id || additions[next++] || null));
    }
    editions[series.id] = slots;
  }
  if (isDeepStrictEqual(state.editions, editions)) return false;
  state.editions = editions;
  return true;
}
function fillCurseSlots(cards, target, selected) {
  const groups = Object.fromEntries(CLASS.map((classId) => [classId, []]));
  let curseCount = 0;
  for (const card of cards) {
    if (card.classId === "ex") curseCount++;
    else groups[card.classId].push(card);
  }
  const donors = Object.values(groups);
  for (const group of donors) group.sort((a, b) => b.order - a.order);
  while (curseCount < target) {
    const largest = donors.reduce((best, group) => group.length > best.length ? group : best);
    if (!largest.length) break;
    selected.add(largest.pop().id);
    curseCount++;
  }
  return curseCount;
}
function syncCurseCards(state) {
  const previous = state.curseCards?.ids;
  const selected = new Set(previous);
  const previousCount = selected.size;
  const active2 = state.roster.filter((actor) => actor.active !== false && !isLegacyActor(actor.id));
  for (const series of SERIES) {
    const numberedIds = new Set(state.editions[series.id]);
    for (const [tier, rarity] of RARITIES.entries()) {
      const numbered = [], reserve = [];
      for (const actor of active2) {
        const id = cardId(series.id, actor.id, tier);
        const classId = selected.has(id) ? "ex" : originalClass(tier, hash(id), classSeed(series.id, actor.id, rarity));
        const group = numberedIds.has(id) ? numbered : reserve;
        group.push({ id, classId, order: hash(actor.id + "/curse") });
      }
      const numberedCurses = fillCurseSlots(numbered, Math.round(numbered.length / 5), selected);
      fillCurseSlots(reserve, Math.round(active2.length / 5) - numberedCurses, selected);
    }
  }
  if (previous && selected.size === previousCount) return false;
  state.curseCards = { ids: [...selected] };
  return true;
}
function editionEntries(state, catalog, seriesId) {
  const slots = state.editions?.[seriesId] || [];
  return EDITION_RARITIES.map((rarity, index) => catalog.get(slots[index]) || {
    id: `slot-${seriesId}-${index + 1}`,
    name: "待发行",
    rarity,
    number: editionNumber(index),
    available: false
  });
}
function buildCatalog(state) {
  const result = /* @__PURE__ */ new Map();
  const curseCards = new Set(state.curseCards?.ids);
  for (const series of SERIES) {
    const editionNumbers = new Map((state.editions?.[series.id] || []).map((id, index) => [id, index + 1]));
    state.roster.forEach((actor, index) => {
      if (isLegacyActor(actor.id)) return;
      const baseSeed = hash(cardId(series.id, actor.id, 0));
      const baseClass = CLASS[classSeed(series.id, actor.id, "N") % CLASS.length];
      const baseAtk = 118 + baseSeed % 16 + (baseClass === "saber" ? 17 : 0);
      const baseHp = 640 + baseSeed % 73 + (baseClass === "shielder" ? 135 : 0);
      RARITIES.forEach((rarity, tier) => {
        const id = cardId(series.id, actor.id, tier);
        const editionSlot = editionNumbers.get(id) || 0;
        const seed = hash(id), skillSeed = classSeed(series.id, actor.id, rarity);
        const classId = curseCards.has(id) ? "ex" : originalClass(tier, seed, skillSeed);
        const rarityPercent = 115 ** tier, rarityBase = 100 ** tier;
        const lineage = hash(id + "/theme") % 3 ? TIER_THEMES[tier] : THEMES[series.id - 1];
        const forms = FORMS[lineage];
        const formPrefix = forms[hash(id + "/form") % forms.length];
        const pool = skillPools[lineage][rarity];
        const skill2 = classId === "ex" ? curseSkills[rarity] : pool[hash(id + "/skill") % pool.length];
        const collectionOrder = index * RARITIES.length + tier + 1;
        const serial = String(collectionOrder).padStart(3, "0");
        const total = String(state.roster.length * RARITIES.length).padStart(3, "0");
        const expressions = actor.expressions || [];
        const expression = expressions.length ? expressions[skillSeed % expressions.length] : "";
        const fallbackPortrait = expression ? "" : actor.standingUrl || actor.artUrl || "";
        const cutoutUrl = expression || fallbackPortrait;
        const scene = `./assets/series-${series.id}.webp`;
        const layered = tier >= 3 && Boolean(cutoutUrl);
        result.set(id, {
          id,
          characterId: actor.id,
          characterName: actor.name,
          retired: actor.active === false,
          classId,
          rarity,
          formKey: rarity,
          formPrefix,
          lineage,
          characterTraits: actor.characterTraits || [],
          seriesId: series.id,
          seriesName: series.name,
          editionSlot,
          collectionOrder,
          number: editionSlot ? editionNumber(editionSlot - 1) : serial + "/" + total,
          name: formPrefix + actor.name,
          atk: Math.round(baseAtk * rarityPercent / rarityBase * ({ festival: 0.97, armored: 1.05, awakened: 1.04 }[lineage] || 1)),
          hp: Math.round(baseHp * rarityPercent / rarityBase * ({ festival: 1.05, armored: 0.97 }[lineage] || 1)),
          skillId: skill2.id,
          skillName: skill2.name,
          skillEffect: skill2.description,
          quote: QUOTES[seed % QUOTES.length],
          cutoutUrl,
          fallbackPortrait,
          artLayout: tier < 3 ? "cutout" : layered ? "layered" : "scene",
          artUrl: layered ? scene : cutoutUrl || actor.artUrl || scene,
          sceneSubjectUrl: layered ? cutoutUrl : "",
          artIndex: actor.artIndex,
          artStatus: "fallback",
          craftCost: CRAFT_COST[tier]
        });
      });
    });
  }
  return result;
}
function cardView(base, owned, forge) {
  const card = forge ? forge.decorate({ ...base }) : { ...base };
  const { breaks = 0, coating = 0, wins = 0, kills = 0 } = owned || {};
  const winRate = owned?.battles ? (wins - (owned.winsBeforeTracking ?? 0)) / owned.battles : null;
  const isFoil = owned?.isFoil === true;
  const coatCost = ["N", "R", "SR"].includes(base.rarity) && coating < 2 ? [32, 80][coating] : 0;
  const foilCost = owned && !isFoil ? baseDust(base.rarity) * FOIL_DUST_MULTIPLIER : 0;
  const normalAtk = finalStat(base.atk, breaks, false, coating);
  const normalHp = finalStat(base.hp, breaks, false, coating);
  const foilAtk = finalStat(base.atk, breaks, true, coating);
  const foilHp = finalStat(base.hp, breaks, true, coating);
  return {
    ...card,
    stamina: owned?.stamina ?? maxStamina(card.rarity),
    maxStamina: maxStamina(card.rarity),
    breaks,
    maxBreaks: MAX_BREAKS,
    coating,
    wins,
    kills,
    winRate,
    owned: Boolean(owned),
    coatCost,
    isFoil,
    foilCost,
    normalAtk,
    normalHp,
    foilAtk,
    foilHp,
    atk: isFoil ? foilAtk : normalAtk,
    hp: isFoil ? foilHp : normalHp
  };
}
var baseDust = (rarity) => DUST[RARITIES.indexOf(rarity)];
function finalStat(baseStat, breakLevel, isFoil, coating = 0) {
  const breaks = Math.min(MAX_BREAKS, Math.max(0, breakLevel));
  const breakMultiplier = 1 + 0.05 * breaks;
  const foilMultiplier = isFoil ? 1.1 : 1;
  const beforeFoil = coating ? baseStat * (100 + breaks * 5 + coating * 10) / 100 : baseStat * breakMultiplier;
  return Math.round(beforeFoil * foilMultiplier);
}
var choose = (items, random) => items[Math.floor(random() * items.length)];
var isDrawable = (card) => Boolean(card?.editionSlot && !card.retired);
function replaceLegacyCards(pack, catalog) {
  if (!pack.cardIds.some(isLegacyCard)) return pack;
  const pool = [...catalog.values()].filter((card) => card.seriesId === pack.seriesId && isDrawable(card));
  if (!pool.length) throw fault("请先在邻舍招募角色，再拆开卡包", 409);
  const cardIds = pack.cardIds.map((id) => {
    if (!isLegacyCard(id)) return id;
    const rarity = RARITIES[Number(id.at(-1))];
    return choose(pool.filter((card) => card.rarity === rarity), Math.random).id;
  });
  return { ...pack, cardIds, refineId: pack.refineId ? cardIds.at(-1) : null };
}
function rollPack(state, catalog, seriesId, kind = "standard", random = Math.random, isReady = (id) => state.forge?.[id]?.status === "ready") {
  const series = getSeries(seriesId);
  const pool = [...catalog.values()].filter((card) => card.seriesId === series.id && isDrawable(card));
  if (!pool.length) throw fault("当前主题弹没有可用卡片", 409);
  const counter = state.pity[series.id] ||= { SR: 0, SSR: 0, UR: 0 };
  const tiers = Array.from({ length: PACK_SIZE }, () => {
    const roll = random();
    return roll < urChance ? 4 : roll < ssrOrHigherChance ? 3 : roll < srOrHigherChance ? 2 : roll < rOrHigherChance ? 1 : 0;
  });
  let guaranteedTier = 0;
  if (kind === "premium" || counter.SR >= 4) guaranteedTier = 2;
  if (counter.SSR >= 14) guaranteedTier = 3;
  if (counter.UR >= 29) guaranteedTier = 4;
  if (Math.max(...tiers) < guaranteedTier) {
    const lowestTier = Math.min(...tiers);
    const eligible = tiers.flatMap((tier, index) => tier === lowestTier ? [index] : []);
    tiers[choose(eligible, random)] = guaranteedTier;
  }
  const bestTier = Math.max(...tiers);
  for (const [tier, rarity] of RARITIES.entries()) {
    if (tier >= 2) counter[rarity] = bestTier >= tier ? 0 : counter[rarity] + 1;
  }
  const poolByTier = RARITIES.map((rarity) => pool.filter((card) => card.rarity === rarity));
  const reserved = new Set(state.pool);
  const cardIds = tiers.map((tier) => {
    const choices = poolByTier[tier];
    if (tier < 2) return choose(choices, random).id;
    const prepared = choices.filter((card2) => reserved.has(card2.id) && !state.cards[card2.id]);
    const ready = prepared.filter((card2) => isReady(card2.id));
    const card = choose(ready.length ? ready : prepared.length ? prepared : choices, random);
    reserved.delete(card.id);
    return card.id;
  });
  state.pool = [...reserved];
  const foilSlots = cardIds.map((id) => random() < FOIL_RATE[catalog.get(id).rarity]);
  return { id: randomUUID(), seriesId: series.id, kind, cardIds, foilSlots };
}
function revealDelta(card, prev, next, gain, dustGain = 0) {
  const prevBreakLevel = prev.breaks, newBreakLevel = next.breaks;
  const didLimitBreak = newBreakLevel > prevBreakLevel;
  const stats = (level, foil) => ["atk", "hp"].map((key) => finalStat(card[key], level, foil, next.coating));
  const [beforeAtk, beforeHp] = stats(prevBreakLevel, prev.isFoil);
  const [afterBreakAtk, afterBreakHp] = stats(newBreakLevel, prev.isFoil);
  const [finalAtk, finalHp] = stats(newBreakLevel, next.isFoil);
  return {
    isNew: gain === "new",
    didLimitBreak,
    prevBreakLevel,
    newBreakLevel,
    isMaxBreakNow: didLimitBreak && newBreakLevel === MAX_BREAKS,
    isFoil: next.isFoil,
    didFoilUpgrade: gain !== "new" && !prev.isFoil && next.isFoil,
    overflowDust: dustGain,
    dustMultiplier: dustGain / baseDust(card.rarity),
    statStages: { beforeAtk, beforeHp, afterBreakAtk, afterBreakHp, finalAtk, finalHp }
  };
}
function addCard(state, card, { isFoil = false, random = Math.random } = {}) {
  state.cardsVersion = (state.cardsVersion || 0) + 1;
  let gain = "new", dustMultiplier = 0;
  const existing = state.cards[card.id];
  const wasFoil = existing?.isFoil === true;
  const previous = { breaks: existing?.breaks ?? 0, isFoil: wasFoil };
  const foilUpgradeFromNormal = Boolean(existing && !wasFoil && isFoil);
  if (!existing) state.cards[card.id] = { breaks: 0, coating: 0, wins: 0, kills: 0, isFoil };
  else if (existing.breaks < MAX_BREAKS) {
    existing.breaks++;
    gain = "break";
    if (wasFoil && isFoil) dustMultiplier = 1;
  } else {
    dustMultiplier = !isFoil ? 1 : foilUpgradeFromNormal ? 2 : 3;
    gain = "dust";
  }
  const owned = state.cards[card.id];
  owned.isFoil = wasFoil || isFoil;
  const dustGain = dustMultiplier * baseDust(card.rarity);
  state.wallet.dust += dustGain;
  let foilRevealMode = "none";
  if (isFoil) {
    const reversalRate = foilUpgradeFromNormal ? FOIL_UPGRADE_REVERSAL_RATE : FOIL_REVERSAL_RATE;
    foilRevealMode = random() < reversalRate ? "reversal" : "direct";
  }
  if (state.team.length < 3 && !state.team.includes(card.id)) state.team.push(card.id);
  return {
    id: card.id,
    gain,
    dustGain,
    breaks: owned.breaks,
    coating: owned.coating,
    drawnIsFoil: isFoil,
    foilUpgradeFromNormal,
    foilRevealMode,
    ...revealDelta(card, previous, owned, gain, dustGain)
  };
}

// ../battleCue.mjs
var classCue = { saber: "melee", shielder: "melee", ranger: "ranged", caster: "magic", ex: "phase" };
function battleCue(e) {
  if (e.type === "reflect") return "reflect";
  if (e.cue) return e.cue;
  if (["heal", "relay", "skip"].includes(e.type)) return e.type;
  if (["burn", "mine", "poison"].includes(e.type) || e.type === "skill" && e.text?.includes("延时雷引爆")) return "dot";
  if (e.type === "overheat" || !(e.damage || e.absorbed || e.type === "dodge")) return "status";
  if (e.actor === e.target) return "dot";
  if (e.type === "burst") return "magic";
  return classCue[e.actorClass] || "melee";
}

// combat.mjs
var burstNames = { daily: "日常大暴走", festival: "盛夏三重奏", armored: "武装齐射", awakened: "乖离终章", parallel: "全灵基解放" };
var name = (f) => (f.card.isFoil ? "✦ " : "") + f.card.name;
var heal = (f, ratio) => {
  f.hp = Math.min(f.card.hp, f.hp + Math.round(f.card.hp * ratio));
};
var shield = (f, ratio) => {
  f.shield += Math.round(f.card.hp * ratio);
};
var active = (f, key) => f.status[key]?.value || 0;
function status(f, key, value, turns) {
  f.status[key] = { value, until: f.turn + turns };
}
function attackBonus(f) {
  return f.buffs.reduce((sum, bonus) => sum + bonus, 0) + active(f, "inspired");
}
function attackStat(f) {
  const curse = active(f, "curse");
  const swapped = active(f, "swappedAtk");
  if (swapped) return swapped * (1 - curse);
  return f.card.atk * Math.max(
    0.1,
    1 + attackBonus(f) - f.penalty - Math.max(active(f, "weak"), curse) - active(f, "frost")
  );
}
function clearBuff(f, one = false) {
  if (f.shield) {
    f.shield = 0;
    if (one) return;
  }
  if (one && f.buffs.length) {
    f.buffs.pop();
    return;
  }
  f.buffs = [];
  if (active(f, "inspired")) {
    delete f.status.inspired;
    if (one) return;
  }
  f.bonusResistance = one ? Math.max(0, f.bonusResistance - (f.passive.growth?.resistance || 0)) : 0;
}
function cleanse(f) {
  for (const key of ["weak", "curse", "frost", "silence", "swappedAtk"]) delete f.status[key];
  f.dots = [];
  f.penalty = f.vulnerable = f.skip = 0;
  f.skipReason = "";
}
function hasAilment(f) {
  return f.dots.length || f.skip || f.penalty || f.vulnerable || ["weak", "curse", "frost", "silence"].some((key) => active(f, key));
}
function markEffect(effects, fighter, kind) {
  const target = fighter.card.key;
  if (!effects.some((effect) => effect.target === target && effect.kind === kind)) effects.push({ target, kind });
}
function combat(mode, fighters, random, advantage2) {
  const relay = isTeamMode(mode);
  const board = fighters.map((card) => {
    const skill2 = card.stamina === 0 ? null : skillById.get(card.skillId);
    const p = skill2?.params || {};
    return {
      card,
      skill: skill2,
      passive: p,
      hp: card.hp,
      shield: 0,
      dots: [],
      kills: 0,
      damage: 0,
      next: random() - (card.classId === "ranger" ? 0.42 : 0),
      turn: 0,
      actions: 0,
      uses: 0,
      skip: 0,
      buffs: [],
      penalty: 0,
      vulnerable: 0,
      status: {},
      maxMissingHp: 0,
      stacks: 0,
      bonusResistance: 0,
      immune: !!p.immunity,
      immuneTick: -1,
      lock: p.lock,
      fought: false
    };
  });
  const firstSlot = Math.min(...board.map((f) => f.next));
  for (const f of board) if (f.passive.priority) f.next = firstSlot - 0.01 + f.next * 1e-3;
  let tick = 0;
  const events = [], fallen = [];
  const pendingCasts = [];
  const pendingEffects = [];
  function announce(f, title = f.skill.name, timing = f.skill?.trigger[0]) {
    if (pendingCasts.some((cast) => cast.actor === f.card.key && cast.title === title)) return;
    pendingCasts.push({ actor: f.card.key, title, timing });
  }
  const teams = {};
  for (const side of ["player", "enemy"]) {
    const members = board.filter((f) => f.card.side === side);
    const synergy = teamBonds(relay ? members.map((f) => f.card) : []);
    const team = { ...synergy, members, energy: 0, turns: 0, levels: Object.fromEntries(synergy.bonds.map((b) => [b.id, b.level])) };
    teams[side] = team;
    for (const f of members) f.team = team;
  }
  const players = teams.player.members;
  const living = () => board.filter((f) => f.hp > 0);
  const opponents = (f) => living().filter((t) => t !== f && (mode === "royale" || t.team !== f.team));
  function event(f, t, type, text, damage = 0, extra = {}) {
    const lucky = !!extra.skillId && f.skill?.chance === 0.05;
    const snapshot = {
      actor: f.card.key,
      target: t.card.key,
      type,
      damage,
      hp: t.hp,
      actorHp: f.hp,
      shield: t.shield,
      lucky,
      actorShield: f.shield,
      turn: f.turn,
      targetTurn: t.turn,
      dead: !t.hp,
      text,
      actorClass: f.card.classId,
      targetClass: t.card.classId,
      advantage: 1,
      absorbed: 0,
      shieldBroken: false,
      blocked: false,
      ...extra
    };
    if (type === "burst") announce(f, burstNames[extra.lineage]);
    snapshot.casts = pendingCasts.length ? pendingCasts.splice(0) : null;
    if (pendingEffects.length) snapshot.statusEffects = pendingEffects.splice(0);
    snapshot.cue = battleCue(snapshot);
    events.push(snapshot);
    return snapshot;
  }
  function skillEvent(f, t, detail = "", presentation = {}) {
    return event(f, t, "skill", name(f) + " " + f.skill.logTemplate + detail, 0, { skillId: f.skill.id, ...presentation });
  }
  function resist(f, kind) {
    if (!f.immune || !f.passive.immunity.includes(kind)) return false;
    f.immune = false;
    announce(f);
    skillEvent(f, f, " 抵消了这次效果。");
    return true;
  }
  function choose2(p, f) {
    if (!p.gamble) return p;
    const won2 = random() < 0.5;
    const cast = pendingCasts.find((item) => item.actor === f.card.key && item.title === f.skill.name);
    if (cast) cast.gambleWon = won2;
    return { ...p, ...p.gamble[won2 ? 0 : 1] };
  }
  function roll(f, t, timing, turn = f.turn) {
    const s = f.skill;
    if (!s?.trigger.includes(timing) || f.uses >= s.maxTriggers) return null;
    const p = s.params;
    if ((timing === "turn" || timing === "attack" || p.onTurn) && active(f, "silence")) return null;
    if ((p.everyNTurns || p.onTurn) && turn !== p.onTurn && !(p.everyNTurns && turn % p.everyNTurns === 0)) return null;
    if (p.second && t.turn < turn || p.needsAilment && !hasAilment(t)) return null;
    if (p.stealShieldOrBuff && !t.shield && !attackBonus(t)) return null;
    if (p.steal && f.stacks >= p.stackLimit) return null;
    if (turn !== p.guaranteedTurn && s.chance < 1 && random() >= s.chance) return null;
    f.uses++;
    announce(f, s.name, timing);
    return choose2(p, f);
  }
  function empower(f, p) {
    const before = f.hp;
    const oldShield = f.shield;
    if (p.cleanse) cleanse(f);
    if (p.heal) heal(f, p.heal);
    if (p.shield) shield(f, p.shield);
    if (p.refreshShield) f.shield = Math.max(f.shield, Math.round(f.card.hp * p.refreshShield));
    if (p.buff < 0) {
      f.penalty -= p.buff;
      markEffect(pendingEffects, f, "debuff");
    }
    if (p.buff > 0 && (!p.stackLimit || f.stacks < p.stackLimit)) {
      f.buffs.push(p.buff);
      markEffect(pendingEffects, f, "buff");
      if (p.stackLimit) f.stacks++;
    }
    if (p.tempBuff) status(f, "inspired", p.tempBuff, p.duration);
    if (p.vulnerable) {
      f.vulnerable = p.vulnerable;
      markEffect(pendingEffects, f, "debuff");
    }
    if (p.tempBuff || f.shield > oldShield) markEffect(pendingEffects, f, "buff");
    if (f.hp > before) return { cue: "heal", healed: f.hp - before };
    if (p.shield || p.refreshShield) return { ward: true };
  }
  function onContact(f, t, p, contact) {
    const effects = contact ? contact.statusEffects || [] : pendingEffects;
    if (contact && f.card.classId === "ex" && f.actions % 2 === 1) {
      const percent = f.team.levels.specialist ? curseSpecialistWeaken : curseWeaken;
      status(t, "curse", percent / 100, 1);
      markEffect(effects, t, "debuff");
      contact.text += ` [${classNames.ex}] ${name(t)}下回合攻击降低 ${percent}%。`;
    }
    if (p.weaken) status(t, "weak", p.weaken, p.duration);
    if (p.frost) status(t, "frost", p.frost, p.duration);
    if (p.silence && !resist(t, "silence")) {
      status(t, "silence", 1, p.silence);
      markEffect(pendingEffects, t, "debuff");
      skillEvent(f, t, " 🟣 [沉默] 封锁了对手的技能！");
    }
    if (p.steal && !resist(t, "steal")) {
      const stolen = attackStat(t) * p.steal;
      t.penalty += stolen / t.card.atk;
      f.buffs.push(stolen / f.card.atk);
      f.stacks++;
      markEffect(effects, f, "buff");
      markEffect(effects, t, "debuff");
    }
    if (p.burn) {
      t.dots = t.dots.filter((dot) => dot.type !== "burn" || dot.source !== f);
      t.dots.push({ type: "burn", source: f, turns: p.duration, power: t.card.hp * p.burn });
    }
    if (p.mine) {
      const sameRoundPending = t.turn < f.turn;
      t.dots.push({ type: "mine", source: f, turns: sameRoundPending ? 3 : 2, power: attackStat(f) * p.mine });
    }
    if (p.weaken || p.frost || p.burn || p.mine) markEffect(effects, t, "debuff");
    if (contact && effects.length) contact.statusEffects = effects;
  }
  function relayDeath(f) {
    if (!relay) return;
    const next = f.team.members.find((x) => x.hp > 0);
    if (!next) return;
    if (lowStar(f.card) && f.team.levels.ace) {
      const ace = f.team.members.find((x) => highStar(x.card) && x.hp);
      if (ace) {
        ace.buffs.push(0.12);
        shield(ace, 0.15);
      }
    }
    if (f.team.levels.festival === 3) heal(next, 0.15);
    if (f.team.levels.parallel && f.card.characterId === next.card.characterId && f.card.formPrefix !== next.card.formPrefix) {
      const share = f.team.levels.parallel === 3 ? 1 : 0.5;
      next.shield += Math.round(f.shield * share);
      next.buffs.push(Math.max(0, attackBonus(f) - f.penalty) * share);
      event(next, next, "relay", name(next) + "「另一个我，这次换我上！」");
    }
  }
  function applyHit(f, t, power, type, label, pierce = 0, extra = {}, shieldPierce = pierce, reduction = 0) {
    if (!t.hp || t.immuneTick === tick) return null;
    const armor = (t.card.classId === "shielder" ? 0.85 : 1) * Math.max(0, 1 - (t.passive.resistance || 0) - t.bonusResistance);
    const direct = power * pierce;
    const normal = power * (1 - pierce) * (1 + t.vulnerable) * armor * (1 - reduction);
    const raw = Math.max(1, Math.round(direct + normal));
    const bypass = Math.min(raw, Math.round(power * shieldPierce));
    const shieldBefore = t.shield;
    const absorbed = Math.min(t.shield, raw - bypass);
    t.shield -= absorbed;
    const before = t.hp;
    t.hp = Math.max(extra.nonlethal ? 1 : 0, t.hp - raw + absorbed);
    let locked = false;
    if (!t.hp && t.lock !== void 0) {
      locked = true;
      announce(t);
      t.hp = Math.max(1, Math.round(t.card.hp * t.lock));
      t.lock = void 0;
      label += " 🟡 [锁血]「" + t.skill.name + "」";
      if (t.passive.feign) {
        t.immuneTick = tick;
        t.skip++;
        t.feigning = true;
        label += " 💤 [装死] 趴下躲过余波";
      }
    }
    const missingHp = 1 - t.hp / t.card.hp;
    if (t.hp && t.passive.missingHpScale && missingHp > t.maxMissingHp) markEffect(pendingEffects, t, "buff");
    t.maxMissingHp = Math.max(t.maxMissingHp, missingHp);
    const damage = Math.max(0, before - t.hp);
    if (f !== t) f.damage += damage;
    const snapshot = event(f, t, type, name(f) + " " + label + "，" + name(t) + " −" + damage + (t.hp ? "。" : "，退场！"), damage, {
      shieldBefore,
      ...extra,
      absorbed,
      shieldBroken: !!extra.shieldBroken || absorbed > 0 && !t.shield,
      blocked: absorbed === raw,
      ...reduction > 0 ? { reduced: true } : {}
    });
    return { f, t, before, damage, locked, type, snapshot };
  }
  function threshold(f, foe, before) {
    const p = f.passive.rescue || f.passive;
    const line = f.card.hp * p.onHpBelow;
    if (f.rescued || !(before >= line && f.hp > 0 && f.hp < line)) return;
    f.rescued = true;
    announce(f);
    const presentation = empower(f, p);
    skillEvent(f, f, " 🟡 [绝境] 血线触发！", presentation);
    if (p.tableFlip && foe) {
      clearBuff(f);
      clearBuff(foe);
      const power = f.card.hp * p.tableFlip;
      const hits = [foe, f].map((target) => applyHit(f, target, power, "skill", "[绝境] 掀桌子", 1, { skillId: f.skill.id }));
      hits.forEach(settle);
    }
  }
  function settle(result) {
    if (!result) return;
    const { f, t, before, damage, locked, type } = result;
    const foe = f !== t && f.hp ? f : opponents(t)[0];
    if (!t.hp) {
      if (t.retired) return;
      t.retired = true;
      fallen.push(t);
      if (f !== t) f.kills++;
      if (t.passive.deathFraction && foe) {
        announce(t);
        hit(
          t,
          foe,
          foe.hp * t.passive.deathFraction,
          "skill",
          "🔴 [亡语]「" + t.skill.name + "」",
          1,
          { skillId: t.skill.id, nonlethal: true }
        );
      }
      relayDeath(t);
    } else {
      if (locked && t.passive.lastCounter && foe) {
        hit(t, foe, attackStat(t) * t.passive.lastCounter, "skill", t.skill.logTemplate, 0, { skillId: t.skill.id });
      }
      threshold(t, foe, before);
    }
    if (damage && f !== t && t.hp && ["hit", "critical", "skill", "combo", "assist"].includes(type)) charge(t, f, 15);
  }
  function hit(...args) {
    const result = applyHit(...args);
    settle(result);
    return result?.damage || 0;
  }
  function assist(activeFighter, enemy, defense) {
    if (!relay || !activeFighter.hp || !enemy.hp) return;
    const { team } = activeFighter;
    const allies = team.members.filter((f) => f !== activeFighter && f.hp && f.card.stamina !== 0 && team.bonds.some((b) => b.members.includes(f.card.id) && b.members.includes(activeFighter.card.id) && (b.id !== "partners" || f.card.characterId !== activeFighter.card.characterId && f.card.characterTraits.some((tag) => activeFighter.card.characterTraits.includes(tag)))));
    if (!allies.length || random() >= (team.levels.partners ? 0.35 : 0.25)) return;
    const helper = allies[Math.floor(random() * allies.length)];
    helper.fought = true;
    if (defense) {
      shield(activeFighter, 0.12);
      markEffect(pendingEffects, activeFighter, "buff");
      event(helper, activeFighter, "assist", "★ [羁绊援护] " + name(helper) + " 展开护盾。", 0, { ward: true });
    } else hit(helper, enemy, attackStat(helper) * 0.6, "assist", "★ [羁绊援护] 追击");
  }
  function charge(f, t, amount) {
    const team = f.team;
    if (!team.burst) return;
    team.energy = Math.min(100, team.energy + amount);
    if (team.energy < 100 || !f.hp || !t.hp || f.card.stamina === 0) return;
    team.energy = 0;
    const power = team.members.reduce((sum, x) => sum + attackStat(x), 0) / team.members.length * 2.4;
    hit(
      f,
      t,
      power,
      "burst",
      "[合体奥义] " + burstNames[team.burst],
      0,
      { members: team.members.map((x) => x.card.key), lineage: team.burst }
    );
  }
  function dodge(t) {
    if (active(t, "frost")) return 0;
    return (t.card.classId === "ranger" ? 0.24 : 0.07) + (t.team.levels.specialist && t.card.classId === "ranger" && t.turn <= 1 ? 0.15 : 0);
  }
  function counter(f, t, power, sure = false, pierce = 0) {
    if (!t.hp || !f.hp) return;
    if (!sure && !f.passive.neverMiss && random() < dodge(t)) {
      event(f, t, "dodge", name(t) + " 闪过「" + f.skill.name + "」的反击。");
      return;
    }
    hit(f, t, power, "skill", f.skill.logTemplate + " 反击", pierce, { skillId: f.skill.id });
  }
  function afterStruck(t, f, critical) {
    const p = roll(t, f, "struck");
    if (!p) return;
    if (p.swap && !resist(f, "swap")) {
      const previous = attackStat(f);
      const received = attackStat(t);
      status(f, "swappedAtk", received, 1);
      status(t, "swappedAtk", previous, 1);
      if (previous !== received) {
        markEffect(pendingEffects, f, received > previous ? "buff" : "debuff");
        markEffect(pendingEffects, t, previous > received ? "buff" : "debuff");
      }
    }
    const before = t.hp;
    if (p.heal) heal(t, p.heal * (critical && p.doubleOnCrit ? 2 : 1));
    const contact = skillEvent(t, f, "", p.heal ? { cue: "heal", healed: t.hp - before } : {});
    onContact(t, f, p, contact);
    if (p.counter) counter(t, f, attackStat(t) * p.counter);
    if (p.borrow) counter(t, f, attackStat(f) * p.borrow);
  }
  function swing(f, t, p, skill2) {
    if (p.selfCurrentHp) {
      hit(f, f, f.hp * p.selfCurrentHp, "skill", f.skill.logTemplate + " 炸到了自己", 1, { skillId: f.skill.id });
      return;
    }
    if (p.missChance && random() < p.missChance) {
      event(f, t, "dodge", name(f) + " 🟠 [打偏!]「" + f.skill.name + "」擦着头皮飞过，把地板炸了个坑！", 0, { skillId: f.skill.id });
      return;
    }
    if (p.stealShieldOrBuff) {
      if (t.shield) {
        f.shield += t.shield;
        t.shield = 0;
        markEffect(pendingEffects, t, "debuff");
      } else f.buffs.push(attackBonus(t) * t.card.atk / f.card.atk);
      markEffect(pendingEffects, f, "buff");
    }
    const edge = advantage2(f.card.classId, t.card.classId);
    const daily = lowStar(f.card) && f.actions === 1 ? f.team.levels.daily : 0;
    const firstHit = daily === 3 ? 1.3 : daily ? 1.15 : 1;
    const caster = skill2 && f.team.levels.specialist && f.card.classId === "caster" ? 1.1 : 1;
    const rage = 1 + (f.passive.missingHpScale || 0) * f.maxMissingHp;
    const power = attackStat(f) * (edge + (edge > 1 && f.team.levels.balanced ? 0.1 : 0)) * (0.9 + random() * 0.2) * firstHit * caster * rage * (1 + f.team.turns * (f.team.levels.awakened === 3 ? 0.07 : f.team.levels.awakened ? 0.04 : 0));
    const sure = p.sure || f.passive.neverMiss;
    const cannotEvade = sure || active(t, "frost");
    const defendingTurn = Math.max(1, Math.min(t.turn + 1, Math.max(f.turn, t.turn)));
    const timing = skill2 ? "skillHit" : "basicHit";
    const def = cannotEvade && t.passive.evade ? {} : roll(t, f, timing, defendingTurn) || roll(t, f, "defend", defendingTurn) || {};
    if (def.parry || def.reduce || def.evade || def.exposed) skillEvent(t, f);
    if (!def.parry && !cannotEvade && (def.evade || random() < dodge(t))) {
      event(
        f,
        t,
        "dodge",
        name(t) + " 闪过 " + name(f) + (skill2 ? " 的「" + f.skill.name + "」。" : " 的普攻。"),
        0,
        skill2 ? { skillId: f.skill.id } : {}
      );
      if (def.evade && def.counter) counter(t, f, attackStat(t) * def.counter, def.counterSure);
      return;
    }
    const healthy = t.hp > t.card.hp * 0.6;
    const beforeDispel = t.shield;
    const detonate = p.detonate && t.shield;
    if (detonate) t.shield = 0;
    if (p.dispel) clearBuff(t, p.dispel === "one");
    const dispelledShield = beforeDispel > 0 && t.shield === 0;
    const pierce = p.trueDamage ? 1 : p.armorPierce ?? p.pierce ?? 0;
    const shieldPierce = p.trueDamage ? 1 : p.shieldPierce ?? p.pierce ?? 0;
    const reduction = def.reduce || -(def.exposed || 0);
    const critChance = f.card.classId === "saber" ? 0.22 + (f.team.levels.specialist ? 0.15 : 0) : 0.1;
    const bondCrit = f.team.levels.armored === 3 && f.team.turns === 1 && f === f.team.members[0];
    const multiplier = (p.power || 1) * (healthy ? 1 + (p.healthyBonus || 0) : 1);
    const extra = { advantage: edge, advantageBonus: edge > 1 && f.team.levels.balanced ? 0.1 : 0, ...skill2 ? { skillId: f.skill.id } : {} };
    let dealt = 0, biggestHit = 0, anyCritical = false;
    let reflectedPower = 0, contact;
    for (let i = 0; i < (p.hits || 1) && f.hp && t.hp; i++) {
      const critical = !!(p.crit || p.fixedCrit || bondCrit || (!skill2 || p.independentCrit) && random() < critChance);
      anyCritical ||= critical;
      const raw = p.currentHp ? t.hp * p.currentHp : power * multiplier * (critical && !p.fixedCrit ? 1.65 : 1);
      if (def.parry) {
        reflectedPower += raw;
        continue;
      }
      const type = skill2 ? "skill" : critical ? "critical" : "hit";
      const label = skill2 ? f.skill.logTemplate + (p.flavor || "") + (critical ? " 暴击" : "") : critical ? "暴击" : "普攻";
      const presentation = { ...extra, critical, hitIndex: i };
      if (p.currentHp) Object.assign(presentation, { advantage: 1, advantageBonus: 0 });
      if (dispelledShield && i === 0) Object.assign(presentation, { shieldBroken: true, shieldBefore: beforeDispel });
      const result = applyHit(f, t, raw, type, label, pierce, presentation, shieldPierce, reduction);
      settle(result);
      const damage = result?.damage || 0;
      if (result) contact = result.snapshot;
      dealt += damage;
      biggestHit = Math.max(biggestHit, damage);
    }
    let follow = detonate ? p.detonate : edge > 1 && p.edgeFollow ? p.edgeFollow : p.follow;
    if (def.parry) {
      reflectedPower += power * ((follow || 0) + (healthy ? p.healthyTrue || 0 : 0));
      if (!resist(f, "reflect")) counter(t, f, reflectedPower * def.parry, true, 1);
      return;
    }
    if (f.hp && t.hp) onContact(f, t, p, contact);
    if (!follow && !p.currentHp && f.card.classId === "ranger" && random() < 0.16) follow = 0.62;
    if (follow && f.hp && t.hp) {
      const damage = hit(f, t, power * follow, "combo", "折返追击", 0, { ...extra, hitIndex: p.hits || 1 }, 0, reduction);
      dealt += damage;
      biggestHit = Math.max(biggestHit, damage);
    }
    if (healthy && p.healthyTrue && t.hp && f.hp) dealt += hit(f, t, power * p.healthyTrue, "skill", f.skill.logTemplate + " 追加真伤", 1, extra);
    if (p.drain && dealt && f.hp) {
      const previousHp = f.hp;
      heal(f, dealt * p.drain / f.card.hp);
      event(f, t, "heal", name(f) + " 汲取生命。", 0, { healed: f.hp - previousHp });
    }
    if (t.hp && f.hp) {
      afterStruck(t, f, anyCritical);
      if (def.reduce && def.counter) counter(t, f, attackStat(t) * def.counter, def.counterSure);
      if (def.thorns && !resist(f, "reflect")) counter(t, f, t.card.hp * def.thorns, true, 1);
    }
    if (t.team.levels.specialist && t.card.classId === "shielder" && dealt) hit(t, f, dealt * 0.15, "reflect", "重装反震", 1);
    if (anyCritical) assist(f, t, false);
    if (biggestHit > t.card.hp * 0.25) assist(t, f, true);
  }
  for (const f of board) {
    const p = f.passive;
    if (p.openingShield) shield(f, p.openingShield);
    if (p.openingShield || p.resistance || p.neverMiss || p.immunity) markEffect(pendingEffects, f, "buff");
    if (f.team.levels.balanced) shield(f, 0.12);
    if (p.teamShield) for (const ally of relay ? f.team.members : [f]) {
      shield(ally, p.teamShield);
      markEffect(pendingEffects, ally, "buff");
    }
    const t = opponents(f)[0];
    if (!t) continue;
    if (f.skill?.trigger.includes("opening")) {
      announce(f);
      const opening = choose2(p, f);
      empower(f, opening);
      skillEvent(f, f, opening.buff > 0 ? " 正面，攻击增加40%。" : " 反面，攻击降低18%。");
    }
    if (!f.skill && f.card.stamina === 0) event(f, t, "overheat", "[过热压制] " + name(f) + " 攻血降低 25%，技能封印。");
    else if (f.skill && (p.lock !== void 0 || p.teamShield || p.openingShield || p.resistance || p.neverMiss || p.immunity || p.growth)) {
      if (p.teamShield || p.openingShield || p.resistance || p.neverMiss || p.growth) announce(f);
      skillEvent(f, f, "", { ward: !!(p.teamShield || p.openingShield) });
    }
  }
  for (tick = 1; tick <= 900; tick++) {
    pendingCasts.length = 0;
    const standing = living();
    if (standing.length < 2 || mode !== "royale" && standing.every((f2) => f2.team === standing[0].team)) break;
    const lineup = relay ? Object.values(teams).map((team) => team.members.find((f2) => f2.hp)) : standing;
    const f = [...lineup].sort((a, b) => a.next - b.next)[0];
    for (const bench of standing.filter((x) => !lineup.includes(x))) bench.next = Math.max(bench.next, f.next + 0.65);
    const targets = lineup.filter((t2) => t2 !== f && (mode === "royale" || t2.team !== f.team));
    const t = targets[Math.floor(random() * targets.length)];
    f.next += (f.card.classId === "ranger" ? 0.87 : 1) + random() * 0.2;
    f.fought = t.fought = true;
    f.turn++;
    for (const [key, s] of Object.entries(f.status)) if (s.until < f.turn) delete f.status[key];
    if (f.passive.growth) {
      f.buffs.push(f.passive.growth.buff);
      f.bonusResistance += f.passive.growth.resistance;
      markEffect(pendingEffects, f, "buff");
    }
    for (const dot of [...f.dots]) {
      if (!f.hp || !f.dots.includes(dot)) continue;
      dot.turns--;
      if (dot.type !== "mine" || !dot.turns) {
        const label = dot.type === "mine" ? "延时雷引爆" : "留下的火种灼烧";
        hit(dot.source, f, dot.power, dot.type === "mine" ? "skill" : dot.type, label, 1, { cue: "dot", dotType: dot.type });
      }
    }
    f.dots = f.dots.filter((d) => d.turns > 0);
    if (!f.hp || !t.hp) continue;
    if (f.skip) {
      f.skip--;
      event(f, t, "skip", name(f) + (f.feigning ? " 💤 [装死]" : " " + f.skipReason) + " 跳过本回合。");
      continue;
    }
    f.actions++;
    f.team.turns++;
    const atTurn = roll(f, t, "turn");
    if (atTurn) {
      if (atTurn.costMax) hit(f, f, f.card.hp * atTurn.costMax, "skill", f.skill.logTemplate + " 消耗生命", 1);
      if (!f.hp || !t.hp) continue;
      const presentation = empower(f, atTurn);
      skillEvent(f, f, "", presentation);
    }
    let attack = roll(f, t, "attack");
    if (f.feigning) {
      announce(f);
      f.feigning = false;
      attack = { power: f.passive.wakeCounter };
      skillEvent(f, t, " 💤 [装死] 苏醒反击！");
    }
    if (attack) {
      if (attack.costCurrent) hit(f, f, f.hp * attack.costCurrent, "skill", f.skill.logTemplate + " 消耗生命", 1);
      if (!f.hp || !t.hp) continue;
      empower(f, attack);
      if (attack.stun && !resist(t, "stun")) {
        t.skip += attack.stun;
        t.skipReason = "[晕眩]";
        markEffect(pendingEffects, t, "debuff");
        skillEvent(f, t, " 猜拳获胜，对手晕眩。");
      }
      if (attack.sleep) {
        f.skipReason = "💤 [酣睡]";
        f.skip += attack.sleep;
        markEffect(pendingEffects, f, "debuff");
        skillEvent(f, f, " 💤 [酣睡] 将跳过下一回合。");
      }
    }
    swing(f, t, attack || {}, !!attack);
    charge(f, t, 20);
    const last = events.at(-1);
    if (last) last.energy = Object.fromEntries(Object.entries(teams).filter(([, s]) => s.burst).map(([side, s]) => [side, s.energy]));
  }
  const victor = living().sort((a, b) => b.hp / b.card.hp - a.hp / a.card.hp)[0] || fallen.at(-1);
  const won = victor.card.side === "player";
  const rank = won ? 1 : mode === "royale" ? board.length - fallen.indexOf(players[0]) : 2;
  const kills = players.reduce((sum, f) => sum + f.kills, 0);
  const score = Math.round(players.reduce((sum, f) => sum + f.damage, 0) / 25) + kills * 20 + (won ? 60 : 10);
  return { events, result: {
    won,
    winnerKey: victor.card.key,
    winner: victor.card.name,
    loser: fallen.at(-1)?.card.name || "",
    rank,
    score,
    kills,
    finisher: events.findLast((e) => e.dead)?.text || "",
    close: won && victor.hp <= victor.card.hp * 0.23,
    careers: players.filter((f) => f.fought).map((f) => ({ id: f.card.id, wins: Number(won), kills: f.kills }))
  } };
}

// arena.mjs
function seeded(seed) {
  let value = seed >>> 0;
  return () => {
    value = value + 1831565813 >>> 0;
    let n = Math.imul(value ^ value >>> 15, value | 1);
    n ^= n + Math.imul(n ^ n >>> 7, n | 61);
    return ((n ^ n >>> 14) >>> 0) / 4294967296;
  };
}
var pick = (items, random) => items[Math.floor(random() * items.length)];
function makeFighters(mode, team, pool, seed, { stage = 1, trend = null } = {}) {
  if (!["duel", "relay", "royale", "cup"].includes(mode)) throw fault("请选择一种对战模式");
  const count = isTeamMode(mode) ? 3 : 1;
  if (team.length < count) throw fault(count === 3 ? "车轮战需要三张不同的出战卡" : "请先开包，再选择一张出战卡");
  const players = team.slice(0, count).map((card, i) => ({ ...card, side: "player", key: "p" + (i + 1) }));
  const random = seeded(seed ^ 15090121);
  const enemies = [];
  const countEnemies = mode === "royale" ? 4 : count;
  for (let i = 0; i < countEnemies; i++) {
    const opponent = players[i % count];
    const skillBand = pool.filter((card2) => Math.abs(card2.atk / opponent.atk - 1) < 0.24);
    let band = skillBand.length ? skillBand : pool;
    if (mode === "cup") {
      const tiers = [["N", "R"], ["SR", "SSR"], ["UR"]][stage - 1];
      band = pool.filter((card2) => tiers.includes(card2.rarity));
      if (stage >= 2 && enemies.length) {
        const themed = band.filter((card2) => card2.lineage === enemies[0].lineage && !enemies.some((e) => e.id === card2.id));
        if (themed.length) band = themed;
      }
    }
    const unused = band.filter((card2) => !enemies.some((enemy) => enemy.id === card2.id));
    const unique = unused.filter((card2) => !players.some((player) => player.id === card2.id));
    const card = pick(unique.length ? unique : unused.length ? unused : band, random);
    const veteran = mode === "cup" && stage === 3;
    enemies.push({ ...card, ...veteran ? {
      atk: Math.round(card.atk * 1.25 * 1.1),
      hp: Math.round(card.hp * 1.25 * 1.1),
      breaks: 5,
      isFoil: true
    } : {}, key: "e" + (i + 1), side: "enemy" });
  }
  const fighters = [...players, ...enemies];
  for (const side of [players, enemies]) {
    const { bonds } = teamBonds(isTeamMode(mode) ? side : []);
    const factor = (id, two, three) => {
      const bond = bonds.find((b) => b.id === id);
      return bond ? bond.level === 3 ? three : two : 0;
    };
    for (const card of side) {
      card.advantageBonus = factor("balanced", 0.1, 0.1);
      const heat = card.stamina === 0 ? 0.75 : 1;
      const theme = trend === "festival" && card.lineage === "festival" ? 1.15 : 1;
      const partners = 1 + factor("partners", 0.05, 0.1);
      card.atk = Math.round(card.atk * heat * theme * partners * (1 + factor("armored", 0.08, 0.15)));
      card.hp = Math.round(card.hp * heat * theme * partners * (1 + factor("festival", 0.08, 0.15)));
    }
  }
  return fighters;
}
function simulate(mode, fighters, seed) {
  return combat(mode, fighters, seeded(seed), advantage);
}

// forge.mjs
var CAST_RULES = `你是《嘶啦！闪卡对决》的卡面插画师。遵循人物资料中的五官、发型、瞳色和标志物，为主题弹设计服饰、动作、机位与照明。原画为竖幅日系潮流丝网印刷插画，采用利落墨线、分色硬光和局部网点，禁止画文字、卡框或数值。人物面部靠上，两角和底部留出排印空间。
SSR 和 UR 的人物必须定格在一个符合角色与职阶的战斗动作中，例如踏前格挡、侧步反击或沉身施法。让读者从人物的视线、肩腰转向、手势和前后脚的重心读出动作；双腿用于支撑、换步或低位弓步。镜头以平视的正面或四分之三视角为主，透视适度。让发梢、衣摆和标志性饰品顺着动作甩出，选一两处贴合角色的局部特效（如沿护腕展开的光弧、从指尖迸出的星芒），让脸和手势清楚可见。SSR 把这一瞬间画进场景；UR 把随身饰品和贴身特效写进白底人物层，外围留白。
只返回一个合法 JSON 对象，顶层使用 {}，严格按示例结构。所有字段必填，禁止额外字段、代码围栏、解释或其他文字。
{"quote":"这一下，我接住了。","imagePrompt":"An empty seaside rooftop seen at eye level, with distant terraced roofs, a dented chrome water tank on the far right and warning tape fluttering in warm light from the right. Leave the center open for the foreground figure; no people, silhouettes or reflections of people.","subjectPrompt":"A short-haired courier in a saffron jacket steps into a low guard, front knee bent, rear heel braced. Her eyes follow the incoming strike as she turns her shoulder and raises her forearm to parry. Her silver wrist charm swings out and a tight amber arc traces the block. Eye-level three-quarter view, warm rim light from the right, isolated on pure white without scenery or cast shadows."}
quote 是人物口吻的 1–28 字中文登场台词。imagePrompt 是 30–160 词的英文生图提示词。N、R、SR 只写单个角色在纯白无阴影背景上的主题立绘；SSR 写人物与场景同框、具备事件和纵深的完整插画；UR 只写专属无人环境与叙事道具，留出中央空间。subjectPrompt 在 UR 时为 30–160 词的单独英文人物提示词，镜头、姿态和光向须与无人场景匹配，纯白底、无景物、无投影；其他稀有度填空字符串。`;
var SERIES_LOOK = [
  "a sunlit elevated city crossing, acid-lime reflected light on wet concrete and wind-blown paper tickets",
  "an editorial fashion stage with chrome reflectors, crimson silk in motion and vermilion confetti",
  "a rain-dark alloy workshop with exposed titanium frames, hard electric-cyan light and welding sparks",
  "a faceted black-glass mirror installation where magenta and prismatic edge light refract through smoky quartz"
];
var COSTUME = {
  日常型: "an everyday cardigan and canvas tote",
  学徒型: "a trainee apron with practice tools",
  社团型: "a school club jacket and club pennant",
  便装型: "casual layers and walking sneakers",
  炎夏型: "a breezy summer outfit and sun visor",
  新春型: "embroidered red festival silks and a lucky knot",
  圣夜型: "a fur-trimmed winter cape and silver bells",
  华宴型: "formal evening wear and a crystal goblet",
  花嫁型: "ceremonial wedding attire and a floral bouquet",
  侍从型: "a squire tabard and leather buckler",
  武装型: "engraved plate armor and a crested helm",
  异界型: "an otherworldly mantle with a floating rune",
  机能型: "a technical utility vest and modular holsters",
  幻装型: "iridescent spectral regalia",
  暗堕型: "fractured dark armor with violet fissures",
  乖离型: "asymmetrical mirror armor and orbiting prisms",
  终焉型: "an obsidian crown and an eclipse mantle"
};
var clip = (value, limit) => typeof value === "string" ? [...value.trim()].slice(0, limit).join("") : "";
var cardFields = ["id", "characterId", "characterName", "seriesId", "formPrefix", "rarity", "name", "classId", "skillEffect", "cutoutUrl"];
var take = (value, fields) => Object.fromEntries(fields.map((key) => [key, value[key]]));
var usesCutout = (rank) => ["N", "R", "SR"].includes(rank);
var REDRAW_COST = 100;
function profileFor(ctx, card) {
  return Number.isSafeInteger(card.characterId) ? ctx.holoCards?.profile(card.characterId) || {} : {};
}
function validPrompt(text) {
  const words = typeof text === "string" && text.match(/[a-z]+/gi);
  return words && words.length >= 30 && words.length <= 160 && text.length <= 1800 && !/[\u3400-\u9fff]/u.test(text);
}
function readEtching(raw, card) {
  const value = JSON.parse(raw);
  if (!value || Object.keys(value).length !== 3 || !value.quote || value.quote !== clip(value.quote, 28) || !validPrompt(value.imagePrompt)) return null;
  if (card.rarity === "UR" ? !validPrompt(value.subjectPrompt) : value.subjectPrompt !== "") return null;
  return { meta: { quote: value.quote }, prompt: value.imagePrompt, subjectPrompt: value.subjectPrompt };
}
async function etch(ctx, card, profile, signal) {
  const outfit = COSTUME[card.formPrefix] || card.formPrefix;
  const target = card.rarity === "UR" ? "subjectPrompt（人物层，背景层保持无人）" : "imagePrompt";
  const turnData = `稀有度为 ${card.rarity}。角色为${card.characterName}，本卡全名「${card.name}」。本卡服装与配饰的硬性要求：${card.formPrefix}必须完整穿戴 ${outfit}。角色原设服饰与本形态冲突时，以本形态为准，保留人物五官、发型与身份特征。职阶 ${card.classId}，实际结算效果为「${card.skillEffect}」。`;
  const persona = profile.persona || card.characterName;
  const poseTask = card.rarity === "SSR" || card.rarity === "UR" ? "请用明确的战斗姿势表现这个角色，写出稳健步法、随身饰品与局部特效，采用适度透视。" : "";
  const raw = await ctx.llm.complete(
    {
      scope: "card-forge",
      rules: CAST_RULES,
      worldScope: "photo",
      personas: [persona],
      characterName: card.characterName,
      turnData,
      scanData: [persona, turnData].join("\n"),
      task: `为「${card.name}」按 ${card.rarity} 的素材规格交付英文原画描述和登场台词。${poseTask}在 ${target} 中逐字写入「${outfit}」，逐件画清服装的穿着方式和配饰的位置。交付前再次核对「${card.formPrefix}」的全部指定单品，禁止遗漏、替换或沿用冲突的原装。严格返回指定 JSON 对象。`
    },
    { responseFormat: "json", thinkingEffort: "low", signal, retry: {
      accepts: (text) => {
        try {
          return Boolean(readEtching(text, card));
        } catch {
          return false;
        }
      },
      taskSuffix: `
请重新核对素材、字段和字数，并在 ${target} 中完整落实 ${outfit}，只交付完整 JSON 对象。`
    } }
  );
  return readEtching(raw, card);
}
function fallbackBrief(card, appearance) {
  if (!appearance || !/[a-z]{3}/i.test(appearance) || /[\u3400-\u9fff]/u.test(appearance)) return {};
  const outfit = COSTUME[card.formPrefix] || "a costume matching the series";
  const subject = `Single portrait of ${appearance} wearing ${outfit}, dynamic three-quarter pose, clean anime screenprint, precise contours, warm side lighting, isolated on pure white, no cast shadow, objects or lettering.`;
  const setting = SERIES_LOOK[card.seriesId - 1];
  if (usesCutout(card.rarity)) return { prompt: subject };
  const combatPose = "Eye-level three-quarter view with natural perspective. The lead foot plants in a low fighting stance, shoulders turning as one forearm sweeps up to parry. Signature accessories swing with the turn; a short arc of light follows the blocking arm.";
  if (card.rarity === "UR") return {
    prompt: `Unoccupied ${setting}. Eye-level cinematic illustrated environment, warm side lighting from the right, open center, no people, portraits, silhouettes or letters.`,
    subjectPrompt: `Single figure, ${appearance} wearing ${outfit}. ${combatPose} Clean anime screenprint, crisp ink contours, warm light from the right, isolated on pure white without scenery, cast shadows or lettering.`
  };
  return { prompt: `Illustration of ${appearance} wearing ${outfit} in ${setting}. ${combatPose} Nearby props scatter from the impact, layered cinematic depth, detailed anime screenprint, warm rim lighting, full bleed, no letters or borders.` };
}
function createForge(ctx, { read, update, onPrintReady, versionPrintAssets }) {
  const ledger = ctx.holoCards?.ledger;
  const entries = /* @__PURE__ */ new Map();
  const revealed = /* @__PURE__ */ new Map();
  const live = /* @__PURE__ */ new Map();
  const controller = new AbortController();
  const waiting = /* @__PURE__ */ new Map();
  const redraws = /* @__PURE__ */ new Map();
  let active2 = null;
  let activeEntry = null;
  let hydrated = false;
  let worker = null;
  function remember(id, entry) {
    entries.delete(id);
    entries.set(id, entry);
    if (entries.size > 256) entries.delete(entries.keys().next().value);
    return entry;
  }
  function load(id) {
    if (active2 === id && activeEntry) return activeEntry;
    if (entries.has(id)) return remember(id, entries.get(id));
    const stored = ledger ? ledger.load(id) : read()?.forge?.[id];
    return remember(id, stored ? { ...stored } : null);
  }
  function publicEntry(id, entry) {
    if (!entry) return null;
    if (entry.previous) return publicEntry(id, entry.previous);
    const view = {
      cardId: id,
      artJobId: id,
      artStatus: entry.textOnly ? "fallback" : entry.status,
      artProgress: entry.status === "ready" ? 1 : 0,
      redrawFailed: Boolean(entry.failedRedraw),
      artCleanupOnly: Boolean(entry.useStanding)
    };
    if (entry.meta?.quote) view.quote = entry.meta.quote;
    if (!entry.url) return view;
    const oldLowRank = !entry.layout && Number(id.split("-").at(-1)) <= 2;
    view.artUrl = entry.url;
    view.artLayout = entry.layout || (oldLowRank ? "cutout" : "scene");
    view.sceneSubjectUrl = entry.layout === "layered" ? entry.subjectUrl : "";
    if (entry.layout === "cutout") view.cutoutUrl = entry.url;
    return view;
  }
  function lookup(id) {
    const view = revealed.has(id) ? revealed.get(id) : publicEntry(id, load(id));
    if (redraws.has(id)) return {
      ...view,
      cardId: id,
      artJobId: id,
      artStatus: "pending",
      artProgress: 0,
      ...live.get(id),
      redrawPending: true,
      redrawFailed: false,
      artCleanupOnly: false
    };
    return view && { ...view, ...live.get(id), redrawPending: false };
  }
  function finishedPrint(id) {
    const view = publicEntry(id, load(id));
    return view?.artStatus === "ready" && view.artUrl ? view : null;
  }
  function publish(id, extra) {
    if (revealed.has(id)) ctx.events?.emit("holo-forge", versionPrintAssets({ ...lookup(id), ...extra }));
  }
  function store(entry) {
    if (ledger) ledger.save(entry);
    else update((state) => {
      const id = entry.card.id, previous = state.forge?.[id];
      if (!entry.useStanding && !entry.textOnly && entry.status !== "pending" && previous?.status === "pending" && !previous.textOnly && Object.hasOwn(state.cards || {}, id)) {
        const unread = state.tray ||= [];
        if (!unread.includes(id)) unread.push(id);
      }
      (state.forge ||= {})[id] = { ...entry };
    });
    remember(entry.card.id, entry);
    if (revealed.has(entry.card.id)) revealed.set(entry.card.id, publicEntry(entry.card.id, entry));
  }
  function progress(id, change) {
    if (controller.signal.aborted) return;
    live.set(id, { ...live.get(id), ...change });
    publish(id);
  }
  async function run(entry) {
    const { card } = entry;
    const signal = controller.signal;
    if (entry.textOnly || !ctx.holoCards) return;
    if (!needsGeneratedArt(card.rarity) && !entry.version) {
      entry.textOnly = true;
      return;
    }
    const layout = usesCutout(card.rarity) ? "cutout" : card.rarity === "UR" ? "layered" : "scene";
    const part = layout === "cutout" ? "subject" : layout === "layered" ? "background" : "scene";
    const cachedArt = ctx.holoCards.cached(card.id, part, entry.version);
    if (layout === "layered") entry.subjectUrl = ctx.holoCards.cached(card.id, "subject", entry.version) || "";
    if (cachedArt && (layout !== "layered" || entry.subjectUrl)) {
      Object.assign(entry, { url: cachedArt, layout });
      return;
    }
    if (!ctx.holoCards.available?.()) return;
    if (entry.briefLayout !== layout || !entry.prompt) {
      delete entry.prompt;
      delete entry.subjectPrompt;
      const profile = profileFor(ctx, card);
      let brief;
      if (ctx.llm && (profile.persona || entry.previous)) {
        try {
          brief = await etch(ctx, card, profile, AbortSignal.any([signal, AbortSignal.timeout(22e3)]));
        } catch {
          signal.throwIfAborted();
        }
      }
      Object.assign(entry, brief || fallbackBrief(card, profile.appearance), { briefLayout: layout });
      store(entry);
    }
    if (!entry.prompt || layout === "layered" && !entry.subjectPrompt) return;
    async function render(part2, prompt) {
      const cached = ctx.holoCards.cached(card.id, part2, entry.version);
      if (cached) return cached;
      const outfit = COSTUME[card.formPrefix];
      if (part2 !== "background" && outfit && !prompt.toLowerCase().includes(outfit)) {
        prompt += ` Required costume and accessories: ${outfit}.`;
      }
      const subjectPass = part2 === "subject" && layout === "layered";
      const generated = await ctx.holoCards.render(card, prompt, {
        signal: AbortSignal.any([signal, AbortSignal.timeout(24e4)]),
        onSubmitted(remote) {
          if (!signal.aborted) {
            entry.remote = remote;
            store(entry);
          }
        },
        onProgress(event) {
          if (!Number.isFinite(event.progress)) return;
          const fraction = Math.min(1, Math.max(0, event.progress));
          const pct = 0.12 + 0.84 * (layout === "layered" ? (fraction + (subjectPass ? 0 : 1)) / 2 : fraction);
          if (pct > (live.get(card.id)?.artProgress || 0) + 0.025) progress(card.id, { artProgress: pct });
        }
      }, part2);
      signal.throwIfAborted();
      if (!generated?.url) throw Error("生图服务未返回卡面");
      return generated.url;
    }
    if (layout === "layered") {
      entry.subjectUrl = await render("subject", entry.subjectPrompt);
      store(entry);
    }
    entry.url = await render(part, entry.prompt);
    entry.layout = layout;
  }
  async function drain() {
    while (waiting.size && !controller.signal.aborted) {
      let id, best = Infinity;
      for (const [key, priority] of waiting) {
        if (priority < best) {
          id = key;
          best = priority;
        }
        if (priority === 0) break;
      }
      waiting.delete(id);
      const request = redraws.get(id);
      let entry = load(id);
      if (request && entry?.version !== request.version) {
        const previous = entry ? {
          ...take(entry, ["url", "subjectUrl", "layout", "version", "meta"]),
          card: { id },
          status: entry.url ? "ready" : "fallback"
        } : { card: { id }, status: "fallback" };
        entry = { card: take(request.card, cardFields), version: request.version, previous, status: "pending" };
        store(entry);
      }
      if (!entry) continue;
      active2 = id;
      activeEntry = entry;
      try {
        await run(entry);
      } catch {
      }
      if (controller.signal.aborted) return;
      entry.status = entry.url && entry.layout ? "ready" : "fallback";
      if (request && entry.status !== "ready") {
        entry = { ...entry.previous, failedRedraw: request.version };
      } else {
        delete entry.previous;
      }
      if (entry.status === "ready") {
        delete entry.remote;
        delete entry.prompt;
        delete entry.subjectPrompt;
      }
      if (entry.status === "ready" || entry.textOnly) {
        if (entry.card.rarity === "N") delete entry.prompt;
        entry.card = { id };
      }
      entry.retryAfter = Date.now() + 5 * 6e4;
      live.delete(id);
      store(entry);
      if (request) finishRedraw(id, request.version, Boolean(entry.failedRedraw));
      activeEntry = entry;
      if (entry.status === "ready" && !entry.failedRedraw) onPrintReady?.(id);
      publish(id, request && entry.failedRedraw ? { tickets: read().wallet.tickets } : void 0);
      active2 = null;
      activeEntry = null;
    }
  }
  function start() {
    if (worker || controller.signal.aborted || !waiting.size) return;
    worker = Promise.resolve().then(drain).catch((error) => {
      if (!controller.signal.aborted) console.warn("[holo-card-arena] 卡面存档写入失败", error.message);
    }).finally(() => {
      worker = null;
      active2 = null;
      activeEntry = null;
      start();
    });
  }
  function schedule(id, entry) {
    waiting.set(id, entry.textOnly ? 2 : entry.idle ? 1 : 0);
  }
  function resume() {
    if (hydrated) return;
    const shouldResume = (id, job) => !isLegacyCard(id) && (!job.idle || /-[0-2]$/.test(id));
    if (ledger) {
      ledger.migrate();
      for (const job of ledger.pending()) if (shouldResume(job.id, job)) schedule(job.id, job);
    } else {
      for (const [id, entry] of Object.entries(read()?.forge || {})) {
        if (entry?.card?.id === id && entry.status === "pending" && shouldResume(id, entry)) schedule(id, entry);
      }
    }
    hydrated = true;
    start();
  }
  function finishRedraw(id, version, failed) {
    if (failed) {
      try {
        ctx.holoCards?.discardFailedRedraw?.(id, version);
      } catch (error) {
        console.warn("[holo-card-arena] 重绘残图清理失败", error.message);
      }
    }
    update((state) => {
      if (state.redraws?.[id] !== version) return;
      delete state.redraws[id];
      if (failed) state.wallet.tickets += REDRAW_COST;
    });
    redraws.delete(id);
  }
  function redraw(card, version) {
    const id = card.id;
    const entry = load(id);
    if (entry?.failedRedraw === version || entry?.version === version && entry.status === "ready") {
      finishRedraw(id, version, entry.failedRedraw === version);
      return;
    }
    if (redraws.has(id)) return;
    redraws.set(id, { card, version });
    waiting.set(id, 0);
    start();
  }
  function queue(card, { idle = false } = {}) {
    resume();
    if (controller.signal.aborted || !needsGeneratedArt(card?.rarity)) return false;
    const id = card.id;
    if (active2 === id || redraws.has(id) || waiting.has(id) && (idle || waiting.get(id) === 0)) return false;
    const entry = load(id) || {};
    if (entry.status === "ready" && !entry.textOnly) return false;
    if (entry.retryAfter > Date.now() && !entry.textOnly) return false;
    Object.assign(entry, { card: take(card, cardFields), textOnly: false, idle, status: "pending" });
    delete entry.failedRedraw;
    delete entry.useStanding;
    store(entry);
    schedule(id, entry);
    start();
    publish(id);
    return true;
  }
  return {
    resume,
    queue,
    redraw,
    lookup,
    finishedPrint,
    tray(state) {
      const ids = ledger ? ledger.tray() : [
        ...(state.tray || []).filter((id) => !state.forge?.[id]?.useStanding),
        ...Object.entries(state.forge || {}).filter(([, entry]) => !entry.useStanding && !entry.textOnly && entry.status === "pending").map(([id]) => id)
      ];
      return [.../* @__PURE__ */ new Set([...ids, ...redraws.keys()])].filter((id) => !isLegacyCard(id) && Object.hasOwn(state.cards || {}, id));
    },
    seen(ids, state) {
      const owned = new Set(ids.filter((id) => typeof id === "string" && Object.hasOwn(state.cards || {}, id) && !redraws.has(id)));
      if (!owned.size) return;
      if (ledger) ledger.seen([...owned]);
      else update((latest) => {
        latest.tray = (latest.tray || []).filter((id) => !owned.has(id) || !["ready", "fallback"].includes(latest.forge?.[id]?.status));
      });
    },
    // Only owned cards receive live previews of the job's progress.
    decorate(card) {
      if (!revealed.has(card.id)) revealed.set(card.id, publicEntry(card.id, load(card.id)));
      return { ...card, ...lookup(card.id) };
    },
    jobs: (ids) => Array.from(ids || [], (id) => lookup(id)).filter(Boolean),
    isIdle: () => !active2 && !waiting.size && Boolean(ctx.holoCards?.idle?.()),
    async dispose() {
      controller.abort();
      waiting.clear();
      live.clear();
      await worker;
    }
  };
}

// index.mjs
var SESSION_ID = "holo-card-arena-collection";
var TITLE = "嘶啦！闪卡对决";
var legacyCurseTag = "[咒缚]";
var packView = ({ id, seriesId, kind }) => ({ id, seriesId, kind });
function register(ctx) {
  let resumed = false;
  let cachedCatalog, rosterVersion, activeCount;
  function buildCatalog2(state) {
    if (!cachedCatalog || rosterVersion !== state.rosterVersion) {
      cachedCatalog = buildCatalog(state);
      rosterVersion = state.rosterVersion;
      activeCount = 0;
      for (const card of cachedCatalog.values()) if (isDrawable(card)) activeCount++;
    }
    return cachedCatalog;
  }
  const read = () => ctx.db.load(SESSION_ID)?.state || null;
  function update(change) {
    const saved = ctx.db.load(SESSION_ID);
    const state = saved?.state || initialState();
    change(state);
    ctx.db.write(SESSION_ID, TITLE, state, saved?.revision ?? 0);
    return state;
  }
  function versionPrintAssets(card, assets = /* @__PURE__ */ new Map()) {
    if (!ctx.holoCards?.printAssetUrl) return card;
    for (const field of ["artUrl", "cutoutUrl", "sceneSubjectUrl", "fallbackPortrait"]) {
      const url = card[field];
      if (!url?.startsWith("/")) continue;
      if (!assets.has(url)) assets.set(url, ctx.holoCards.printAssetUrl(url));
      card[field] = assets.get(url);
    }
    return card;
  }
  const catalogRevisions = /* @__PURE__ */ new Map();
  const catalogRevision = (seriesId) => catalogRevisions.get(seriesId) || "";
  const forge = createForge(ctx, { read, update, versionPrintAssets, onPrintReady(id) {
    catalogRevisions.set(Number(id[1]), randomUUID2());
  } });
  const dealPack = (state, seriesId, kind) => rollPack(
    state,
    buildCatalog2(state),
    seriesId,
    kind,
    Math.random,
    (id) => forge.lookup(id)?.artStatus === "ready"
  );
  function ensure(refresh = false) {
    let state = read();
    if (!state || refresh || !resumed || !state.starterGranted) {
      const rows = ctx.holoCards?.roster?.() || [];
      const next = state || initialState();
      const changed = syncRoster(next, rows);
      if (changed && next.pool.length) {
        const catalog = buildCatalog2(next);
        next.pool = next.pool.filter((id) => isDrawable(catalog.get(id)));
      }
      const grantStarter = !next.starterGranted && next.roster.some((actor) => actor.active);
      if (grantStarter) {
        next.packs.push(...STARTER_SERIES.map((series) => dealPack(next, series.id, "starter")));
        next.starterGranted = true;
      }
      if (!state || grantStarter || changed) state = update((current) => Object.assign(current, next));
    }
    if (!resumed) {
      resumed = true;
      forge.resume();
      const catalog = buildCatalog2(state);
      for (const [id, version] of Object.entries(state.redraws || {})) forge.redraw(catalog.get(id), version);
    }
    return read();
  }
  function publicBattle(battle) {
    if (!battle) return null;
    const { drop, prizes, ...visible } = battle;
    const oldNames = /* @__PURE__ */ new Map();
    const fighters = battle.fighters.map((original) => {
      const card = { ...original, isFoil: original.isFoil === true };
      if (!card.skillEffect) {
        const skill2 = skillById.get(card.skillId) || skillsCatalog.find((item) => item.name === card.skillName);
        if (skill2) card.skillEffect = skill2.description;
      }
      const name2 = card.formPrefix && card.characterName ? card.formPrefix + card.characterName : card.name?.replace(/^([^·]+型)·/, "$1");
      if (name2 !== card.name) oldNames.set(card.name, name2);
      card.name = name2;
      if (isLegacyCard(card.id) && card.artUrl?.startsWith("./assets/")) card.artUrl = `./assets/series-${card.seriesId}.webp`;
      return card;
    });
    if (!oldNames.size && !battle.events.some((event) => event.text?.includes(legacyCurseTag))) {
      return { ...visible, fighters };
    }
    const legacyNames = [...oldNames.keys()].sort((a, b) => b.length - a.length).map((name2) => name2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const matcher = legacyNames.length ? new RegExp(legacyNames.join("|"), "g") : null;
    const updateText = (text) => {
      const relabeled = text?.replaceAll(legacyCurseTag, `[${classNames.ex}]`);
      return matcher ? relabeled?.replace(matcher, (name2) => oldNames.get(name2)) : relabeled;
    };
    const { result } = battle;
    return {
      ...visible,
      fighters,
      intro: updateText(battle.intro),
      outro: updateText(battle.outro),
      events: battle.events.map((event) => ({ ...event, text: updateText(event.text) })),
      result: {
        ...result,
        winner: oldNames.get(result.winner) ?? result.winner,
        loser: oldNames.get(result.loser) ?? result.loser,
        finisher: updateText(result.finisher)
      }
    };
  }
  function view(state, catalog, id, ownedOnly = false, preview = false) {
    const card = catalog.get(id);
    if (!card || ownedOnly && !state.cards[id]) throw fault("没有找到这张闪卡", 404);
    const shown = cardView(card, state.cards[id], state.cards[id] ? forge : null);
    if (!preview) delete shown.previewUrl;
    return shown;
  }
  function revealRows(receipt, state, catalog, preview = false) {
    return receipt.rows.map((row) => {
      const {
        id,
        breaks,
        gain,
        dustGain,
        coating = 0,
        isFoil = false,
        foilUpgradeFromNormal = false,
        foilRevealMode = "none"
      } = row;
      const owned = state.cards[id];
      const ownedIsFoil = owned?.isFoil === true;
      const base = catalog.get(id);
      const delta = row.statStages ? row : revealDelta(
        base,
        { breaks: gain === "break" ? Math.max(0, breaks - 1) : breaks, isFoil: isFoil && gain !== "new" && !foilUpgradeFromNormal },
        { breaks, coating, isFoil },
        gain,
        dustGain
      );
      const card = cardView(base, { ...owned, breaks, coating, isFoil }, forge);
      if (ownedIsFoil) card.foilCost = 0;
      if (!preview) delete card.previewUrl;
      return {
        ...card,
        ...delta,
        atk: delta.statStages.finalAtk,
        hp: delta.statStages.finalHp,
        gain,
        dustGain,
        ownedIsFoil,
        drawnIsFoil: row.drawnIsFoil ?? isFoil,
        foilUpgradeFromNormal,
        foilRevealMode
      };
    });
  }
  function snapshot(changedIds = null) {
    const state = read(), catalog = buildCatalog2(state);
    const ids = changedIds === null ? [...catalog.keys()].filter((id) => state.cards[id]) : [...new Set(changedIds)].filter((id) => catalog.has(id));
    const catalogOwned = Object.keys(state.cards).filter((id) => catalog.get(id)?.editionSlot).length;
    const lastOpen = state.lastOpen?.rows.some((row) => isLegacyCard(row.id)) ? null : state.lastOpen;
    const packFoilCount = Object.fromEntries(SERIES.map((series) => [series.id, 0]));
    let totalFoilCount = 0;
    for (const card of catalog.values()) {
      if (state.cards[card.id]?.isFoil !== true) continue;
      totalFoilCount++;
      if (card.editionSlot) packFoilCount[card.seriesId]++;
    }
    const assets = /* @__PURE__ */ new Map();
    return {
      season: seasonView(state),
      actionToken: state.actionToken,
      wallet: { ...state.wallet },
      series: SERIES,
      pity: state.pity,
      cards: ids.map((id) => versionPrintAssets(view(state, catalog, id), assets)),
      cardsVersion: state.cardsVersion || 0,
      cardsDelta: changedIds !== null,
      catalogCount: EDITION_SIZE * SERIES.length,
      catalogOwned,
      totalFoilCount,
      packFoilCount,
      maxBreaks: MAX_BREAKS,
      hasResidents: activeCount > 0,
      packs: activeCount ? state.packs.map(packView) : [],
      team: state.team,
      favorites: state.favorites || [],
      redrawCost: REDRAW_COST,
      tray: forge.tray(state),
      activeBattle: publicBattle(state.activeBattle),
      lastBattle: publicBattle(state.lastBattle),
      lastOpen: lastOpen ? { packId: lastOpen.packId, cards: revealRows(lastOpen, state, catalog) } : null
    };
  }
  const get = (path, handler) => ctx.router.get(path, (req, res) => {
    ensure(path === "/state");
    res.json(handler(req));
  });
  const post = (path, handler) => ctx.router.post(path, (req, res) => {
    const state = ensure(), body = req.body || {};
    const canPatch = body.cardsVersion === (state.cardsVersion || 0);
    res.json(handler(body, (changed = []) => snapshot(canPatch ? changed : null)));
  });
  function validateTeam(ids, state) {
    if (!Array.isArray(ids) || ids.length < 1 || ids.length > 3 || new Set(ids).size !== ids.length || !ids.every((id) => typeof id === "string" && !isLegacyCard(id) && Object.hasOwn(state.cards, id))) throw fault("编队需选择一至三张不同的已收集闪卡");
    return [...ids];
  }
  function mutateOnce(scope, body, args, action) {
    const token = body.requestId;
    if (typeof token !== "string" || !/^[\w-]{1,80}$/.test(token)) throw fault("缺少有效的操作编号");
    const signature = JSON.stringify([scope, ...args]);
    const prior = read().receipts.find((item) => item.token === token);
    if (prior) {
      if (prior.signature !== signature) throw fault("该操作编号已用于其他操作", 409);
      return { value: prior.value, fresh: false };
    }
    let value;
    update((state) => {
      if (token !== state.actionToken) throw fault("收藏已在其他窗口更新，请重新载入", 409);
      value = action(state);
      state.actionToken = randomUUID2();
      state.receipts.push({ token, signature, value });
      if (state.receipts.length > 250) state.receipts.shift();
    });
    return { value, fresh: true };
  }
  get("/state", () => snapshot());
  get("/catalog", (req) => {
    const series = getSeries(req.query?.seriesId ?? 1);
    const state = read(), catalog = buildCatalog2(state);
    const entries = editionEntries(state, catalog, series.id);
    const offset = Math.min(EDITION_SIZE, Math.max(0, Math.trunc(Number(req.query?.offset)) || 0));
    const limit = Math.min(EDITION_SIZE, Math.max(1, Math.trunc(Number(req.query?.limit)) || EDITION_SIZE));
    const assets = /* @__PURE__ */ new Map();
    function catalogCard(card) {
      if (card.available === false) return card;
      const shown = view(state, catalog, card.id);
      const print = forge.finishedPrint(card.id);
      if (!shown.owned && print) Object.assign(shown, print);
      shown.printVisible = !needsGeneratedArt(card.rarity) || Boolean(print);
      return shown.printVisible ? versionPrintAssets(shown, assets) : shown;
    }
    const residentIds = new Set(entries.filter((card) => card.available !== false).map((card) => card.characterId));
    const missing = state.roster.filter((actor) => residentIds.has(actor.id) && actor.expressionSlots > 0 && (actor.expressionSlots - actor.expressions.length) * 2 >= actor.expressionSlots).sort((a, b) => a.expressions.length - b.expressions.length);
    return {
      seriesId: series.id,
      offset,
      limit,
      total: EDITION_SIZE,
      revision: catalogRevision(series.id),
      standingShortage: missing.length ? { count: missing.length, characterId: missing[0].id } : null,
      owned: entries.filter((card) => Object.hasOwn(state.cards, card.id)).length,
      packFoilCount: entries.filter((card) => state.cards[card.id]?.isFoil === true).length,
      cards: entries.slice(offset, offset + limit).map(catalogCard)
    };
  });
  get("/art", (req) => {
    const state = read(), catalog = buildCatalog2(state);
    const ids = String(req.query?.ids || "").split(",").slice(0, 100);
    const assets = /* @__PURE__ */ new Map();
    const cards = [...new Set(ids)].filter((id) => catalog.has(id) && Object.hasOwn(state.cards, id)).map((id) => versionPrintAssets(view(state, catalog, id, true, true), assets));
    return { tickets: state.wallet.tickets, cards };
  });
  post("/art/prepare", ({ cardId: cardId2 }) => {
    const state = read();
    return view(state, buildCatalog2(state), cardId2, true, true);
  });
  post("/art/redraw", (body, present) => {
    const { cardId: cardId2, requestId } = body;
    mutateOnce("redraw", body, [cardId2], (state2) => {
      if (!buildCatalog2(state2).has(cardId2) || !Object.hasOwn(state2.cards, cardId2)) throw fault("请先收录这张闪卡", 404);
      if (state2.redraws?.[cardId2]) throw fault("这张闪卡已在重绘队列中", 409);
      if (state2.wallet.tickets < REDRAW_COST) throw fault("重绘需要 " + REDRAW_COST + " 奖券", 409);
      if (!ctx.holoCards?.available()) throw fault("生图服务暂不可用", 503);
      state2.redraws ||= {};
      state2.redraws[cardId2] = requestId;
      state2.wallet.tickets -= REDRAW_COST;
      return cardId2;
    });
    const state = read();
    if (state.redraws?.[cardId2] === requestId) forge.redraw(buildCatalog2(state).get(cardId2), requestId);
    return { state: present([cardId2]) };
  });
  post("/art/seen", ({ cardId: cardId2, cardIds }) => {
    const state = read();
    forge.seen(Array.isArray(cardIds) ? cardIds : [cardId2], state);
    return { tray: forge.tray(read()) };
  });
  get("/battle/:id", (req) => {
    const state = read();
    const battle = [state.activeBattle, state.lastBattle].find((battle2) => battle2?.id === req.params.id);
    if (!battle) throw fault("这份战报已归档", 404);
    return { battle: publicBattle(battle) };
  });
  post("/team", ({ cardIds }, present) => {
    update((state) => {
      state.team = validateTeam(cardIds, state);
    });
    return { state: present() };
  });
  post("/favorites", ({ cardIds, previous }, present) => {
    update((state) => {
      if (!Array.isArray(cardIds) || cardIds.length > 5 || new Set(cardIds).size !== cardIds.length || !cardIds.every((id) => typeof id === "string" && Object.hasOwn(state.cards, id) && buildCatalog2(state).has(id))) {
        throw fault("最多可选择五张不同的已收录卡片");
      }
      const saved = state.favorites || [];
      if (JSON.stringify(saved) !== JSON.stringify(cardIds) && JSON.stringify(saved) !== JSON.stringify(previous)) {
        throw fault("最爱已在其他窗口更改，请重新打开背包后选择", 409);
      }
      state.favorites = [...cardIds];
    });
    return { state: present() };
  });
  post("/packs/buy", (body, present) => {
    const series = getSeries(body.seriesId);
    const { value: pack } = mutateOnce("buy", body, [series.id], (state) => {
      buildCatalog2(state);
      if (!activeCount) throw fault("请先在邻舍招募角色，再购入卡包", 409);
      if (state.wallet.tickets < series.price) throw fault("赛场奖券不足，完成对决即可获得奖券", 409);
      const pack2 = dealPack(state, series.id);
      state.wallet.tickets -= series.price;
      state.packs.push(pack2);
      return packView(pack2);
    });
    return { state: present(), pack };
  });
  post("/packs/open", ({ packId }, present) => {
    const state = read(), catalog = buildCatalog2(state);
    let receipt = state.lastOpen?.packId === packId ? state.lastOpen : state.openHistory?.find((item) => item.packId === packId);
    if (receipt?.rows.some((row) => isLegacyCard(row.id))) throw fault("该卡包的旧版开封记录已归档", 404);
    if (!receipt) {
      const savedPack = state.packs.find((item) => item.id === packId);
      if (!savedPack) throw fault("该卡包已拆开或不存在", 404);
      if (!activeCount) throw fault("请先在邻舍招募角色，再拆开卡包", 409);
      const pack = replaceLegacyCards(savedPack, catalog);
      update((latest) => {
        const index = latest.packs.findIndex((item) => item.id === packId);
        if (index < 0) throw fault("卡包已在另一个窗口拆开", 409);
        latest.packs.splice(index, 1);
        const rows = pack.cardIds.map((id, index2) => addCard(latest, catalog.get(id), { isFoil: pack.foilSlots?.[index2] === true }));
        latest.pool = latest.pool.filter((id) => !latest.cards[id]);
        receipt = { packId, rows };
        latest.openHistory ||= [];
        if (latest.lastOpen) latest.openHistory.unshift(latest.lastOpen);
        latest.openHistory.length = Math.min(latest.openHistory.length, 16);
        latest.lastOpen = receipt;
      });
      const newIds = [...new Set(receipt.rows.filter((row) => row.gain === "new").map((row) => row.id))];
      for (const id of newIds) forge.queue(catalog.get(id));
    }
    return { state: present(receipt.rows.map((row) => row.id)), cards: revealRows(receipt, read(), catalog, true) };
  });
  for (const operation of ["craft", "coat"]) post("/cards/" + operation, (body, present) => {
    const id = body.cardId;
    const catalog = buildCatalog2(read());
    const { fresh } = mutateOnce(operation, body, [id], (state) => {
      const card = view(state, catalog, id, operation === "coat");
      if (operation === "craft" && card.owned) throw fault("这张形态已经收入卡册", 409);
      if (operation === "craft" && !isDrawable(card)) throw fault("这张卡不在当前主题弹图鉴中", 409);
      const cost = operation === "craft" ? card.craftCost : card.coatCost;
      if (!cost) throw fault("这张卡的镀膜已经到达上限", 409);
      if (state.wallet.dust < cost) throw fault("虹彩闪粉不足，满破后的同卡会化作闪粉", 409);
      state.wallet.dust -= cost;
      if (operation === "craft") {
        addCard(state, catalog.get(id));
        state.pool = state.pool.filter((cardId2) => cardId2 !== id);
      } else {
        state.cards[id].coating++;
        state.cardsVersion = (state.cardsVersion || 0) + 1;
      }
      return id;
    });
    if (fresh && operation === "craft") forge.queue(catalog.get(id));
    return { state: present([id]), card: view(read(), catalog, id) };
  });
  post("/foil-upgrade", (body, present) => {
    const id = body.cardId;
    const catalog = buildCatalog2(read());
    const receipt = mutateOnce("foil-upgrade", body, [id], (state2) => {
      const card2 = view(state2, catalog, id, true);
      if (card2.isFoil) throw fault("这张卡已经升格为闪卡", 409);
      if (state2.wallet.dust < card2.foilCost) throw fault("虹彩闪粉不足", 409);
      state2.wallet.dust -= card2.foilCost;
      state2.cards[id].isFoil = true;
      state2.cardsVersion = (state2.cardsVersion || 0) + 1;
      return revealDelta(catalog.get(id), card2, state2.cards[id], "upgrade");
    });
    const state = read();
    const card = view(state, catalog, id, true, true);
    const delta = receipt.value?.statStages ? receipt.value : revealDelta(catalog.get(id), { ...card, isFoil: false }, card, "upgrade");
    return { state: present([id]), card, reveal: delta, dust: state.wallet.dust };
  });
  post("/prebake", ({ seriesId = 1 }) => {
    const revision = catalogRevision(getSeries(seriesId).id);
    if (!activeCount || !forge.isIdle()) return { queued: false, revision };
    const state = read(), catalog = buildCatalog2(state);
    const packs = pendingPacks(state);
    const owned = Object.keys(state.cards).map((id) => catalog.get(id)).filter(Boolean);
    const series = /* @__PURE__ */ new Set([
      ...STARTER_SERIES.map((item) => item.id),
      ...Object.keys(state.pity).map(Number),
      ...packs.map((pack) => pack.seriesId),
      ...owned.map((card) => card.seriesId)
    ]);
    const editions = [...series].flatMap((id) => editionEntries(state, catalog, id)).filter(isDrawable).sort((a, b) => a.editionSlot - b.editionSlot);
    const ids = /* @__PURE__ */ new Set([...packs.flatMap((pack) => pack.cardIds), ...owned.map((card) => card.id), ...editions.map((card) => card.id)]);
    for (const id of ids) {
      const card = catalog.get(id);
      if (card && !card.retired && forge.queue(card, { idle: true })) return { queued: true, revision };
    }
    return { queued: false, revision };
  });
  post("/arena/refresh", (body, present) => {
    mutateOnce("refresh", body, [], (state) => {
      if (state.activeBattle || seasonView(state).trend.refreshed) throw fault("本期风向暂不可刷新", 409);
      refreshTrend(state);
    });
    return { state: present() };
  });
  post("/battle/start", (body, present) => {
    const series = getSeries(body.seriesId ?? 1);
    const { value: id } = mutateOnce("battle", body, [body.mode, series.id, body.cardIds || null], (state2) => {
      if (state2.activeBattle) return state2.activeBattle.id;
      const catalog = buildCatalog2(state2), seed = randomBytes(4).readUInt32LE();
      if (!activeCount) throw fault("请先在邻舍招募角色，再开始对战", 409);
      const team = validateTeam(body.cardIds || state2.team, state2);
      const { trend, cup } = seasonView(state2);
      if (body.mode === "cup" && team.some((id3) => cup.locked.includes(id3))) throw fault("已晋级的闪卡无法重复上场", 409);
      const fighters = makeFighters(
        body.mode,
        team.map((id3) => view(state2, catalog, id3, true)),
        [...catalog.values()].filter(isDrawable).map((card) => cardView(card, null, null)),
        seed,
        { stage: cup.stage, trend: trend.id }
      );
      for (const fighter of fighters) {
        if (fighter.side === "enemy") Object.assign(fighter, forge.finishedPrint(fighter.id));
        delete fighter.previewUrl;
      }
      const { events, result } = simulate(body.mode, fighters, seed);
      const premium = body.mode === "royale" || result.close || state2.wallet.streak >= 1;
      const drop = result.won ? dealPack(state2, series.id, premium ? "premium" : "standard") : null;
      const id2 = randomUUID2();
      state2.activeBattle = {
        id: id2,
        seed,
        trend: trend.id,
        cupStage: body.mode === "cup" ? cup.stage : null,
        mode: body.mode,
        status: "active",
        fighters,
        events,
        result,
        drop,
        intro: fighters[0].quote,
        outro: fighters.find((card) => card.key === result.winnerKey)?.quote || ""
      };
      state2.activeBattle.prizes = battlePrizes(state2, state2.activeBattle, dealPack);
      return id2;
    });
    const state = read(), battle = [state.activeBattle, state.lastBattle].find((item) => item?.id === id);
    if (!battle) throw fault("这场对决已结算并归档", 409);
    return { state: present(), battle: publicBattle(battle) };
  });
  post("/battle/settle", ({ battleId }, present) => {
    let battle = read().lastBattle;
    if (!battle || battle.id !== battleId) {
      update((state) => {
        battle = state.activeBattle;
        if (!battle || battle.id !== battleId) throw fault("没有找到待结算的对决", 404);
        const { result } = battle;
        const { tickets, dust, bonusPercent, cupCleared } = battle.prizes || { tickets: (result.won ? 16 : 7) + Math.min(20, Math.floor(result.score / 12)), dust: 0 };
        if (battle.prizes) advanceSeason(state, battle, buildCatalog2(state));
        state.wallet.dust += dust;
        state.wallet.tickets += tickets;
        state.wallet.streak = result.won ? state.wallet.streak + 1 : 0;
        for (const career of result.careers) {
          const card = state.cards[career.id];
          card.winsBeforeTracking ??= card.wins;
          card.battles = (card.battles ?? 0) + 1;
          card.wins += career.wins;
          card.kills += career.kills;
        }
        state.cardsVersion = (state.cardsVersion || 0) + 1;
        const packs = battlePacks(battle);
        state.packs.push(...packs);
        const [pack = null, ...extraPacks] = packs.map(packView);
        battle.reward = { tickets, dust, bonusPercent, cupCleared, extraPacks, pack };
        battle.status = "settled";
        delete battle.prizes;
        delete battle.drop;
        state.lastBattle = battle;
        state.activeBattle = null;
      });
    }
    return { state: present(null), battle: publicBattle(battle), reward: battle.reward };
  });
  return { onUnload: () => forge.dispose() };
}
export {
  register as default
};
