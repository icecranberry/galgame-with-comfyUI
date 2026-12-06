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
    owned.stamina = Math.min(max, Math.max(0, (owned.stamina ?? max) + (played ? -1 : 1)));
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
  skill("n_01", "平地摔", "attack", { currentHp: 0.45, trueDamage: true, sure: true }, "攻击时5%摔中要害，扣对手当前生命45%，无视防御与盾。", 0.05),
  skill("n_02", "五五开", "struck", { swap: true }, "受击后5%互换双方下一回合的攻击力。", 0.05),
  skill("n_03", "蒙对了", "skillHit", { parry: 1.2 }, "受技能攻击时5%完美弹反，将本次技能伤害的120%返还。", 0.05),
  skill("n_04", "装死", "lethal", { lock: 0, repeatLock: true, feign: true, wakeCounter: 0.5 }, "受到致死伤害时留1点生命，免疫伤害并跳过下一次行动，随后苏醒反击50%。生命恢复到至少2点后可再次触发。"),
  skill("n_05", "马枪炮", "attack", { everyNTurns: 2, power: 2.5, missChance: 0.5 }, "每2回合轰出250%炮击，50%打偏砸地板。"),
  skill("n_06", "绊马索", "struck", { weaken: 0.35, duration: 1, counter: 0.6 }, "受击后30%偷踢60%，使对手下回合攻击降低35%。", 0.3),
  skill("n_07", "乱拳", "attack", { everyNTurns: 2, gamble: [{ hits: 3, power: 0.65, flavor: " 闭眼连挥" }, { power: 0.4, flavor: " 转晕了" }] }, "每2回合挥拳，50%连打三次65%，否则转晕只打40%。"),
  skill("n_08", "碰瓷", "struck", { heal: 0.15, doubleOnCrit: true }, "受击后30%回复15%最大生命，挨暴击时回复翻倍。", 0.3),
  skill("n_09", "乌龙球", "attack", { onTurn: 1, gamble: [{ currentHp: 0.3, flavor: " 炸中了对手" }, { selfCurrentHp: 0.2 }], sure: true, trueDamage: true }, "首回合掷弹，50%炸掉对手30%当前生命，否则炸掉自己20%当前生命。"),
  skill("n_10", "借东风", "attack", { stealShieldOrBuff: true }, "攻击时30%偷走敌方护盾，无盾则复制攻击增益。", 0.3),
  skill("n_11", "瞎猫撞", "attack", { power: 3, shieldPierce: 1, fixedCrit: true }, "攻击时5%盲挥暴击，造成300%穿盾伤害。", 0.05),
  skill("n_12", "顺风耳", "basicHit", { evade: true, counter: 0.7 }, "受普攻时30%完全闪避并反击70%。", 0.3),
  skill("n_13", "掀桌子", "low", { onHpBelow: 0.3, repeatThreshold: true, tableFlip: 0.25 }, "生命降至30%以下时，清空双方护盾与增益，并对双方造成自身最大生命25%的真伤。"),
  skill("n_14", "同归于尽", "onDeath", { deathFraction: 0.25 }, "阵亡时扣除对手当前生命25%，至少给对手留下1血。"),
  skill("r_01", "一击睡死", "attack", { onTurn: 1, everyNTurns: 3, power: 2.45, sleep: 1 }, "首回合及每3回合打出245%重击，随后酣睡一回合。"),
  skill("r_02", "抛硬币", "opening", { gamble: [{ buff: 0.4 }, { buff: -0.18 }] }, "开局抛硬币，50%攻击增加40%，否则降低18%，持续整场。"),
  skill("r_03", "猜拳", "attack", { gamble: [{ stun: 1 }, { sleep: 1 }] }, "攻击时30%猜拳，50%晕眩对手一回合，否则自己跳过下回合。", 0.3),
  skill("r_04", "燃血斩", "attack", { costCurrent: 0.22, power: 2.15 }, "攻击时30%消耗22%当前生命，斩出215%重击。", 0.3),
  skill("r_05", "赌命", "attack", { gamble: [{ power: 2.45, flavor: " 赌中了！" }, { power: 0.4, flavor: " 只擦破点皮" }] }, "攻击时30%赌命，50%打出245%重击，否则仅造成40%伤害。", 0.3),
  skill("r_06", "透支", "attack", { everyNTurns: 3, hits: 2, power: 1.15, sleep: 1 }, "每3回合连打两次115%，下回合力竭停手。"),
  skill("r_07", "顺手牵羊", "attack", { steal: 0.1 }, "攻击时30%偷取敌方10%攻击，持续整场，可叠加。", 0.3),
  skill("r_08", "孤注一掷", "low", { onHpBelow: 0.4, repeatThreshold: true, buff: 0.45, vulnerable: 0.3 }, "生命降至40%以下时，攻击增加45%（可叠加），本场受到伤害增加30%。"),
  skill("r_09", "借刀", "struck", { borrow: 1.05 }, "受击后30%借对手105%攻击力还击。", 0.3),
  skill("r_10", "连环计", "attack", { onTurn: 2, power: 1.15, mine: 0.95 }, "第2回合造成115%伤害并埋雷，两回合后引爆95%真伤。"),
  skill("r_11", "反客为主", "attack", { second: true, power: 1.65, armorPierce: 0.3 }, "当回合后手时30%造成165%伤害，无视30%减伤。", 0.3),
  skill("r_12", "卖血", "turn", { costMax: 0.15, shield: 0.26 }, "回合开始时30%消耗15%最大生命，获得26%最大生命护盾。", 0.3),
  skill("r_13", "走钢丝", "defend", { gamble: [{ evade: true }, { exposed: 0.25 }] }, "受击时30%走钢丝，50%闪避，否则多受25%伤害。", 0.3),
  skill("r_14", "趁火打劫", "attack", { needsAilment: true, power: 2.05 }, "攻击异常目标时30%造成205%伤害。", 0.3),
  skill("sr_01", "闭嘴打拳", "attack", { sure: true, power: 1.35, silence: 1, silencedCritPower: 2.1 }, "攻击时30%打出135%必中伤害并沉默1回合；若对手已被沉默，改为210%必中暴击。", 0.3),
  skill("sr_02", "回光返照", "lethal", { lock: 0, lastStand: true, lockImmuneTick: true, lockInspired: 0.8, lastStandCrit: true }, "首次致死留1血并免疫本回合余伤，攻击提高80%且下次出手必中暴击，出手后退场。", 1, 1),
  skill("sr_03", "憋大重炮", "attack", { chargeChance: 0.5, chargeBonus: 1.7, maxCharge: 3 }, "每次出手50%忍住蓄力（下次伤害+170%，最多3层），出手时全额必中真伤暴击倾泻。"),
  skill("sr_04", "抢拍连动", "attack", { priority: true, power: 1.25, extraTurn: true }, "首回合抢先出手；攻击时30%造成125%伤害并立刻再行动一回合（最多连抢3次）。", 0.3),
  skill("sr_05", "攻击互换", "struck", { permSwap: true, swapCounter: 1 }, "受击时35%将双方基础攻击力整场互换，并立刻用新攻击力反击100%。", 0.35),
  skill("sr_06", "上头连斩", "attack", { power: 1, chainHits: 5, chainChance: 0.6, chainPower: 0.6, independentCrit: true }, "攻击时30%进入连斩，额外挥出至多5刀60%追击（首刀追击必出，之后每刀60%续斩）。", 0.3),
  skill("sr_07", "火上浇油", "attack", { power: 1.2, burn: 0.09, duration: 2, detonateBurn: 2 }, "攻击时38%造成120%伤害并灼烧9%最大生命2回合；已在烧则立刻双倍引爆。", 0.38),
  skill("sr_08", "同命契约", "struck", { soulLink: 0.85, soulLinkTurns: 2 }, "首次受击后开启2回合同命契约：期间自己每次挨打，对手也承受85%真实伤害。", 1, 1),
  skill("sr_09", "赌命爆头", "attack", { gambleChance: 0.4, gamble: [{ power: 2.6, sure: true, trueDamage: true, crit: true, flavor: " 爆头一击！" }, { power: 0.55, flavor: " 擦偏了…" }] }, "攻击时40%赌命狙击：40%爆头打出260%必中真伤暴击，否则仅造成55%伤害。", 0.4),
  skill("sr_10", "狂欢轮盘", "opening", { wheel: [{ weight: 0.4, buff: 0.95, flavor: " 头奖！攻击+95%" }, { weight: 0.35, buff: 0.15, flavor: " 小奖，攻击+15%" }, { weight: 0.25, buff: -0.2, sleep: 2, flavor: " 大翻车！[酣睡] 昏睡2回合且攻击-20%" }] }, "开局转盘：40%攻击+95%，35%攻击+15%，25%昏睡2回合并攻击-20%。", 1, 1),
  skill("sr_11", "疯狂暴走", "opening", { shatterAllShields: true, selfCritBonus: 0.45, selfCritMult: 2.2, selfVulnerable: 0.15 }, "开局震碎全场护盾，自身暴击率+45%、暴击伤害改为2.2倍，但受到伤害+15%。", 1, 1),
  skill("sr_12", "左轮赌局", "attack", { rouletteGun: 2.6 }, "每次出手转动6格左轮：1/6实弹轰出260%必中真伤暴击，1/6卡壳跳过本回合，其余正常普攻。"),
  skill("sr_13", "击鼓传花", "opening", { hotPotato: { turns: 2, pct: 0.42, passToEnemy: 0.65, passToSelf: 0.35 } }, "开局在对手身上挂2回合后爆42%最大生命真伤的炸弹，自己命中65%甩出，对手命中35%甩回。", 1, 1),
  skill("sr_14", "换血魔术", "low", { onHpBelow: 0.35, swapHpPctChance: 0.28, failCostMax: 0.15 }, "首次低于35%生命时整活：28%概率与对手互换生命百分比，否则反扣自身15%最大生命。", 1, 1),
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
  SR: skill("sr_15", "盲盒诅咒", "attack", { sure: true, power: 1.4, curseBox: true }, "攻击时40%打出140%必中伤害并随机砸1种灾厄：晕眩1回合 / 沉默2回合 / 扣25%当前血真伤 / 偷25%攻击。", 0.4),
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
  return [battle.drop, ...battle.prizes?.extraPacks || []].filter(Boolean).flatMap(splitPack);
}
function splitPack(pack) {
  if (pack.cardIds.length <= 1) return [pack];
  return pack.cardIds.map((id, index) => ({
    id: index ? `${pack.id}-${index + 1}` : pack.id,
    seriesId: pack.seriesId,
    kind: pack.kind,
    cardIds: [id],
    foilSlots: [pack.foilSlots?.[index] === true],
    refineId: pack.refineId && index === pack.cardIds.length - 1 ? id : null
  }));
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
  const { breaks = 0, wins = 0, kills = 0 } = owned || {};
  const winRate = owned?.battles ? (wins - (owned.winsBeforeTracking ?? 0)) / owned.battles : null;
  const isFoil = owned?.isFoil === true;
  const foilCost = owned && !isFoil ? baseDust(base.rarity) * FOIL_DUST_MULTIPLIER : 0;
  const normalAtk = finalStat(base.atk, breaks, false);
  const normalHp = finalStat(base.hp, breaks, false);
  const foilAtk = finalStat(base.atk, breaks, true);
  const foilHp = finalStat(base.hp, breaks, true);
  return {
    ...card,
    stamina: owned?.stamina ?? maxStamina(card.rarity),
    maxStamina: maxStamina(card.rarity),
    breaks,
    maxBreaks: MAX_BREAKS,
    wins,
    kills,
    winRate,
    owned: Boolean(owned),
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
function finalStat(baseStat, breakLevel, isFoil) {
  const breaks = Math.min(MAX_BREAKS, Math.max(0, breakLevel));
  const breakMultiplier = 1 + 0.05 * breaks;
  const foilMultiplier = isFoil ? 1.1 : 1;
  return Math.round(baseStat * breakMultiplier * foilMultiplier);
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
  const pool = [...catalog.values()].filter((card2) => card2.seriesId === series.id && isDrawable(card2));
  if (!pool.length) throw fault("当前主题弹没有可用卡片", 409);
  const counter = state.pity[series.id] ||= { SR: 0, SSR: 0, UR: 0 };
  const roll = random();
  const rolledTier = roll < urChance ? 4 : roll < ssrOrHigherChance ? 3 : roll < srOrHigherChance ? 2 : roll < rOrHigherChance ? 1 : 0;
  let guaranteedTier = 0;
  if (kind === "premium" || counter.SR >= 4) guaranteedTier = 2;
  if (counter.SSR >= 14) guaranteedTier = 3;
  if (counter.UR >= 29) guaranteedTier = 4;
  const tier = Math.max(rolledTier, guaranteedTier);
  for (const [threshold, rarity2] of RARITIES.entries()) {
    if (threshold >= 2) counter[rarity2] = tier >= threshold ? 0 : counter[rarity2] + 1;
  }
  const rarity = RARITIES[tier];
  const choices = pool.filter((card2) => card2.rarity === rarity);
  let drawPool = choices;
  if (tier >= 2) {
    const prepared = choices.filter((card2) => state.pool.includes(card2.id) && !state.cards[card2.id]);
    const ready = prepared.filter((card2) => isReady(card2.id));
    if (ready.length || prepared.length) drawPool = ready.length ? ready : prepared;
  }
  const card = choose(drawPool, random);
  if (tier >= 2) state.pool = state.pool.filter((id) => id !== card.id);
  return { id: randomUUID(), seriesId: series.id, kind, cardIds: [card.id], foilSlots: [random() < FOIL_RATE[rarity]] };
}
function revealDelta(card, prev, next, gain, dustGain = 0) {
  const prevBreakLevel = prev.breaks, newBreakLevel = next.breaks;
  const didLimitBreak = newBreakLevel > prevBreakLevel;
  const stats = (level, foil) => ["atk", "hp"].map((key) => finalStat(card[key], level, foil));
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
  if (!existing) state.cards[card.id] = { breaks: 0, wins: 0, kills: 0, isFoil };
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
var baseAttack = (f) => f.permAtk ?? f.card.atk;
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
  return baseAttack(f) * Math.max(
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
      fought: false,
      permAtk: null,
      chargeStacks: 0,
      lastStandLeft: 0,
      extraStreak: 0
    };
  });
  const firstSlot = Math.min(...board.map((f) => f.next));
  for (const f of board) if (f.passive.priority) f.next = firstSlot - 0.01 + f.next * 1e-3;
  let tick = 0;
  const events = [], fallen = [], hotPotatoes = [];
  const pendingCasts = [];
  const pendingEffects = [];
  function announce(f, title = f.skill.name, timing = f.skill?.trigger[0]) {
    if (pendingCasts.some((cast) => cast.actor === f.card.key && cast.title === title)) return;
    pendingCasts.push({ actor: f.card.key, title, timing });
  }
  function setGamble(f, won2) {
    const cast = pendingCasts.find((item) => item.actor === f.card.key && item.title === f.skill.name);
    if (cast) cast.gambleWon = won2;
  }
  function cancelCast(f) {
    const index = pendingCasts.findIndex((cast) => cast.actor === f.card.key && cast.title === f.skill.name);
    if (index !== -1) pendingCasts.splice(index, 1);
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
    if (p.wheel) {
      let draw = random();
      const index = p.wheel.findIndex((prize2) => (draw -= prize2.weight) < 0);
      const prize = p.wheel[index];
      if (index === 0 || prize.sleep) setGamble(f, index === 0);
      return prize;
    }
    if (!p.gamble) return p;
    const won2 = random() < (p.gambleChance ?? 0.5);
    setGamble(f, won2);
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
  function sleep(f, turns) {
    f.skip += turns;
    f.skipReason = "💤 [酣睡]";
    markEffect(pendingEffects, f, "debuff");
  }
  function stealAttack(f, t, ratio, effects) {
    if (resist(t, "steal")) return;
    const stolen = attackStat(t) * ratio;
    t.penalty += stolen / baseAttack(t);
    f.buffs.push(stolen / baseAttack(f));
    markEffect(effects, f, "buff");
    markEffect(effects, t, "debuff");
  }
  function openCurseBox(f, t) {
    const outcome = Math.floor(random() * 4);
    const label = ["[盲盒] 晕眩1回合", "[盲盒] 沉默2回合", "[盲盒] 扣除25%当前生命", "[盲盒] 偷取25%攻击"][outcome];
    switch (outcome) {
      case 0:
        if (!resist(t, "stun")) {
          t.skip++;
          t.skipReason = "[晕眩]";
          markEffect(pendingEffects, t, "debuff");
        }
        break;
      case 1:
        if (!resist(t, "silence")) {
          status(t, "silence", 1, 2);
          markEffect(pendingEffects, t, "debuff");
        }
        break;
      case 2:
        hit(f, t, t.hp * 0.25, "skill", label, 1, { skillId: f.skill.id });
        return;
      case 3:
        stealAttack(f, t, 0.25, pendingEffects);
        break;
    }
    skillEvent(f, t, " " + label);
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
    if (p.steal) stealAttack(f, t, p.steal, effects);
    if (p.burn) {
      if (p.detonateBurn) {
        const burning = t.dots.filter((dot) => dot.type === "burn");
        const remaining = burning.reduce((sum, dot) => sum + dot.power * dot.turns, 0);
        if (remaining) {
          t.dots = t.dots.filter((dot) => dot.type !== "burn");
          hit(f, t, remaining * p.detonateBurn, "burn", "[灼烧] 火种引爆", 1, { dotType: "burn", skillId: f.skill.id });
          if (!t.hp || !f.hp) return;
        }
      }
      t.dots = t.dots.filter((dot) => dot.type !== "burn" || dot.source !== f);
      t.dots.push({ type: "burn", source: f, turns: p.duration, power: t.card.hp * p.burn });
    }
    if (p.mine) {
      const sameRoundPending = t.turn < f.turn;
      t.dots.push({ type: "mine", source: f, turns: sameRoundPending ? 3 : 2, power: attackStat(f) * p.mine });
    }
    if (p.weaken || p.frost || p.burn || p.mine) markEffect(effects, t, "debuff");
    if (contact && effects.length) contact.statusEffects = effects;
    if (p.curseBox) openCurseBox(f, t);
  }
  function passBomb(bomb, target, detail) {
    bomb.holder = target;
    markEffect(pendingEffects, target, "debuff");
    event(bomb.source, target, "skill", name(target) + " " + detail + "（剩余" + bomb.turns + "回合）。");
  }
  function tickBombs(f) {
    for (const bomb of hotPotatoes.filter((bomb2) => bomb2.holder === f)) {
      if (!f.hp || bomb.holder !== f || --bomb.turns > 0) continue;
      hotPotatoes.splice(hotPotatoes.indexOf(bomb), 1);
      hit(bomb.source, f, f.card.hp * bomb.pct, "skill", "延时雷引爆", 1, { cue: "dot", dotType: "mine" });
    }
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
    if (!t.hp || t.immuneTick === tick || t.feigning) return null;
    const armor = (t.card.classId === "shielder" ? 0.85 : 1) * Math.max(0, 1 - (t.passive.resistance || 0) - t.bonusResistance);
    const direct = power * pierce;
    const normal = power * (1 - pierce) * (1 + t.vulnerable + (t.passive.selfVulnerable || 0)) * armor * (1 - reduction);
    const raw = Math.max(1, Math.round(direct + normal));
    const bypass = Math.min(raw, Math.round(power * shieldPierce));
    const shieldBefore = t.shield;
    const absorbed = Math.min(t.shield, raw - bypass);
    t.shield -= absorbed;
    const before = t.hp;
    if (t.passive.repeatLock && before > 1) t.lock = t.passive.lock;
    t.hp = Math.max(extra.nonlethal ? 1 : 0, t.hp - raw + absorbed);
    let locked = false;
    if (!t.hp && t.lock !== void 0) {
      locked = true;
      announce(t);
      t.hp = Math.max(1, Math.round(t.card.hp * t.lock));
      t.lock = void 0;
      label += " 🟡 [锁血]「" + t.skill.name + "」";
      if (t.passive.lockImmuneTick) t.immuneTick = tick;
      if (t.passive.lastStand) {
        t.lastStandLeft = 1;
        status(t, "inspired", t.passive.lockInspired, 2);
        markEffect(pendingEffects, t, "buff");
      }
      if (t.passive.feign) {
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
    if (!p.repeatThreshold) f.rescued = true;
    announce(f);
    if (p.swapHpPctChance && foe?.hp) {
      const success = random() < p.swapHpPctChance;
      setGamble(f, success);
      if (success) {
        const myRatio = f.hp / f.card.hp;
        const foeRatio = foe.hp / foe.card.hp;
        f.hp = Math.max(1, Math.min(f.card.hp, Math.round(f.card.hp * foeRatio)));
        foe.hp = Math.max(1, Math.min(foe.card.hp, Math.round(foe.card.hp * myRatio)));
        markEffect(pendingEffects, f, "buff");
        markEffect(pendingEffects, foe, "debuff");
        skillEvent(f, foe, " 🟡 [绝境] 血线触发！双方互换生命比例。");
      } else {
        hit(
          f,
          f,
          f.card.hp * p.failCostMax,
          "skill",
          f.skill.logTemplate + " 🟡 [绝境] 血线触发！换血失败",
          1,
          { skillId: f.skill.id, nonlethal: true }
        );
      }
      return;
    }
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
    const link = active(t, "soulLink");
    const opposedHit = damage > 0 && f !== t;
    const foe = f !== t && f.hp && (mode === "royale" || f.team !== t.team) ? f : opponents(t)[0];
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
      for (const bomb of hotPotatoes.filter((bomb2) => bomb2.holder === t)) {
        const next = opponents(t);
        if (next.length && (mode === "royale" ? living().length > 1 : t.team.members.some((ally) => ally.hp))) {
          passBomb(bomb, next.includes(f) ? f : next[0], "接过了退场者的炸弹");
        } else hotPotatoes.splice(hotPotatoes.indexOf(bomb), 1);
      }
      relayDeath(t);
    } else {
      if (locked && t.passive.lastCounter && foe) {
        hit(t, foe, attackStat(t) * t.passive.lastCounter, "skill", t.skill.logTemplate, 0, { skillId: t.skill.id });
      }
      threshold(t, foe, before);
    }
    if (link && opposedHit && type !== "reflect" && f.hp && !resist(f, "reflect")) {
      hit(t, f, damage * link, "reflect", "[同命契约] 反伤", 1, { skillId: t.skill.id });
    } else if (t.hp && f !== t && (damage || result.snapshot.absorbed) && t.passive.soulLink && !t.uses && !result.snapshot.dotType && ["hit", "critical", "skill", "combo", "assist", "burst"].includes(type)) {
      const p = roll(t, f, "struck");
      if (p) {
        status(t, "soulLink", p.soulLink, p.soulLinkTurns);
        markEffect(pendingEffects, t, "buff");
        skillEvent(t, t, " 签下同命契约。");
      }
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
    if (t.passive.soulLink) return;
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
    const swapped = p.permSwap && !resist(f, "swap");
    if (swapped) {
      const attacker = baseAttack(f);
      const defender = baseAttack(t);
      f.permAtk = defender;
      t.permAtk = attacker;
      if (attacker !== defender) {
        markEffect(pendingEffects, f, defender > attacker ? "buff" : "debuff");
        markEffect(pendingEffects, t, attacker > defender ? "buff" : "debuff");
      }
    }
    const before = t.hp;
    if (p.heal) heal(t, p.heal * (critical && p.doubleOnCrit ? 2 : 1));
    const contact = skillEvent(t, f, "", p.heal ? { cue: "heal", healed: t.hp - before } : {});
    onContact(t, f, p, contact);
    if (swapped) counter(t, f, attackStat(t) * p.swapCounter, true);
    if (p.counter) counter(t, f, attackStat(t) * p.counter);
    if (p.borrow) counter(t, f, attackStat(f) * p.borrow);
  }
  function swing(f, t, p, skill2) {
    const carried = hotPotatoes.filter((bomb) => bomb.holder === f);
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
    const critChance = (f.card.classId === "saber" ? 0.22 + (f.team.levels.specialist ? 0.15 : 0) : 0.1) + (f.passive.selfCritBonus || 0);
    const critMultiplier = f.passive.selfCritMult || 1.65;
    const bondCrit = f.team.levels.armored === 3 && f.team.turns === 1 && f === f.team.members[0];
    const multiplier = (p.power || 1) * (healthy ? 1 + (p.healthyBonus || 0) : 1);
    const extra = { advantage: edge, advantageBonus: edge > 1 && f.team.levels.balanced ? 0.1 : 0, ...skill2 ? { skillId: f.skill.id } : {} };
    let dealt = 0, biggestHit = 0, anyCritical = false;
    let reflectedPower = 0, contact;
    for (let i = 0; i < (p.hits || 1) && f.hp && t.hp; i++) {
      const critical = !!(p.crit || p.fixedCrit || bondCrit || (!skill2 || p.independentCrit) && random() < critChance);
      anyCritical ||= critical;
      const raw = p.currentHp ? t.hp * p.currentHp : power * multiplier * (critical && !p.fixedCrit ? critMultiplier : 1);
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
    if (contact && f.hp && t.hp) onContact(f, t, p, contact);
    for (let i = 0; contact && i < p.chainHits && f.hp && t.hp; i++) {
      if (i > 0 && random() >= p.chainChance) break;
      const critical = random() < critChance;
      anyCritical ||= critical;
      const damage = hit(
        f,
        t,
        power * p.chainPower * (critical ? critMultiplier : 1),
        "combo",
        critical ? "上头追斩 暴击" : "上头追斩",
        0,
        { ...extra, critical, hitIndex: i + 1 },
        0,
        reduction
      );
      dealt += damage;
      biggestHit = Math.max(biggestHit, damage);
    }
    if (!follow && !p.chainHits && !p.currentHp && f.card.classId === "ranger" && random() < 0.16) follow = 0.62;
    if (follow && f.hp && t.hp) {
      const damage = hit(f, t, power * follow, "combo", "折返追击", 0, { ...extra, hitIndex: p.hits || 1 }, 0, reduction);
      dealt += damage;
      biggestHit = Math.max(biggestHit, damage);
    }
    if (healthy && p.healthyTrue && t.hp && f.hp) dealt += hit(f, t, power * p.healthyTrue, "skill", f.skill.logTemplate + " 追加真伤", 1, extra);
    if (dealt && f.hp && t.hp) for (const bomb of carried) {
      if (bomb.holder !== f) continue;
      const chance = f === bomb.source ? bomb.passToEnemy : bomb.passToSelf;
      if (random() < chance) passBomb(bomb, t, "接过了甩来的炸弹");
    }
    if (p.drain && dealt && f.hp) {
      const previousHp = f.hp;
      heal(f, dealt * p.drain / f.card.hp);
      event(f, t, "heal", name(f) + " 汲取生命。", 0, { healed: f.hp - previousHp });
    }
    if (contact && t.hp && f.hp) {
      afterStruck(t, f, anyCritical);
      if (def.reduce && def.counter) counter(t, f, attackStat(t) * def.counter, def.counterSure);
      if (def.thorns && !resist(f, "reflect")) counter(t, f, t.card.hp * def.thorns, true, 1);
    }
    if (t.team.levels.specialist && t.card.classId === "shielder" && dealt) hit(t, f, dealt * 0.15, "reflect", "重装反震", 1);
    if (anyCritical) assist(f, t, false);
    if (biggestHit > t.card.hp * 0.25) assist(t, f, true);
  }
  function prepareAttack(f, t, p) {
    if (!p) return p;
    if (p.silencedCritPower && active(t, "silence")) return { ...p, power: p.silencedCritPower, crit: true };
    if (p.chargeChance) {
      if (f.chargeStacks < p.maxCharge && random() < p.chargeChance) {
        f.chargeStacks++;
        markEffect(pendingEffects, f, "buff");
        skillEvent(f, t, " 蓄力 " + f.chargeStacks + "/" + p.maxCharge + "。");
        return false;
      }
      if (f.chargeStacks) {
        const power = 1 + f.chargeStacks * p.chargeBonus;
        f.chargeStacks = 0;
        return { power, sure: true, trueDamage: true, crit: true };
      }
      cancelCast(f);
      return null;
    }
    if (p.rouletteGun) {
      const chamber = Math.floor(random() * 6);
      if (chamber === 0) {
        setGamble(f, true);
        return { power: p.rouletteGun, sure: true, trueDamage: true, crit: true };
      }
      if (chamber === 1) {
        setGamble(f, false);
        event(f, t, "skip", name(f) + " 咔哒！左轮卡壳，跳过本回合攻击。", 0, { cue: "backfire", skillId: f.skill.id });
        return false;
      }
      cancelCast(f);
      return null;
    }
    return p;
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
    if (f.skill?.trigger.includes("opening") && !p.shatterAllShields && !p.hotPotato) {
      announce(f);
      const opening = choose2(p, f);
      empower(f, opening);
      if (opening.sleep) sleep(f, opening.sleep);
      skillEvent(f, f, opening.flavor ?? (opening.buff > 0 ? " 正面，攻击增加40%。" : " 反面，攻击降低18%。"));
    }
    if (!f.skill && f.card.stamina === 0) event(f, t, "overheat", "[过热压制] " + name(f) + " 攻血降低 25%，技能封印。");
    else if (f.skill && (p.lock !== void 0 || p.teamShield || p.openingShield || p.resistance || p.neverMiss || p.immunity || p.growth)) {
      if (p.teamShield || p.openingShield || p.resistance || p.neverMiss || p.growth) announce(f);
      skillEvent(f, f, "", { ward: !!(p.teamShield || p.openingShield) });
    }
  }
  for (const f of board) {
    if (f.passive.shatterAllShields) {
      announce(f);
      markEffect(pendingEffects, f, "buff");
      markEffect(pendingEffects, f, "debuff");
      skillEvent(f, f, " 震碎全场护盾，进入暴走。");
      for (const t of board) {
        if (!t.shield) continue;
        const shieldBefore = t.shield;
        t.shield = 0;
        event(f, t, "skill", name(t) + " 的护盾破碎。", 0, { shieldBefore, shieldBroken: true });
      }
    }
    if (f.passive.hotPotato) {
      const target = opponents(f)[0];
      if (!target) continue;
      announce(f);
      hotPotatoes.push({ ...f.passive.hotPotato, source: f, holder: target });
      markEffect(pendingEffects, target, "debuff");
      skillEvent(f, target, " 给" + name(target) + "挂上定时炸弹。");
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
    f.next = f.regularNext ?? f.next + (f.card.classId === "ranger" ? 0.87 : 1) + random() * 0.2;
    f.regularNext = void 0;
    f.fought = t.fought = true;
    f.turn++;
    for (const [key, s] of Object.entries(f.status)) if (s.until < f.turn) delete f.status[key];
    if (f.passive.growth) {
      f.buffs.push(f.passive.growth.buff);
      f.bonusResistance += f.passive.growth.resistance;
      markEffect(pendingEffects, f, "buff");
    }
    tickBombs(f);
    for (const dot of [...f.dots]) {
      if (!f.hp || !f.dots.includes(dot)) continue;
      dot.turns--;
      if (dot.type !== "mine" || !dot.turns) {
        const label = dot.type === "mine" ? "延时雷引爆" : "留下的火种灼烧";
        hit(dot.source, f, dot.power, dot.type === "mine" ? "skill" : dot.type, label, 1, { cue: "dot", dotType: dot.type });
      }
    }
    f.dots = f.dots.filter((d) => d.turns > 0);
    if (!f.hp || !t.hp) {
      f.extraStreak = 0;
      continue;
    }
    if (f.skip) {
      f.skip--;
      f.extraStreak = 0;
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
    const lastStand = f.lastStandLeft > 0;
    let attack = prepareAttack(f, t, roll(f, t, "attack"));
    if (attack === false) continue;
    if (lastStand) {
      announce(f);
      attack = { sure: true, crit: f.passive.lastStandCrit };
    }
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
        sleep(f, attack.sleep);
        skillEvent(f, f, " 💤 [酣睡] 将跳过下一回合。");
      }
    }
    swing(f, t, attack || {}, !!attack);
    charge(f, t, 20);
    if (lastStand) {
      f.lastStandLeft = 0;
      if (f.hp && opponents(f).length) {
        const before = f.hp;
        f.hp = 0;
        const snapshot = event(f, f, "skill", name(f) + " 力竭退场。", before, { cue: "status", skillId: f.skill.id });
        settle({ f, t: f, before, damage: before, type: "skill", snapshot });
      }
    }
    if (attack?.extraTurn && f.hp && opponents(f).length && f.extraStreak < 3) {
      f.extraStreak++;
      f.regularNext = f.next;
      f.next = Math.min(...living().map((fighter) => fighter.next)) - 0.01;
    } else f.extraStreak = 0;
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

// achievements.mjs
var TW = 0;
var TB = 1;
var TP = 2;
var TO = 3;
var TX = 4;
var rt = (tickets) => ({ tickets, dust: 0 });
var rd = (dust) => ({ tickets: 0, dust });
var rp = () => ({ tickets: 0, dust: 0, pack: "standard" });
var rpp = () => ({ tickets: 0, dust: 0, pack: "premium" });
var ACHIEVEMENT_TRACKS = [
  // ---- 拆包与欧非：长期阶梯 ----
  {
    id: "open",
    category: "pack",
    name: "撕开卡包",
    goal: (n) => `累计拆开 ${n} 包卡包`,
    steps: [[10, TW, rt(20)], [30, TB, rt(40)], [80, TP, rd(60)], [200, TX, rpp()]],
    value: (s) => s.packsOpened
  },
  {
    id: "buy",
    category: "pack",
    name: "卡店熟客",
    goal: (n) => `在陈列架消耗奖券购入 ${n} 包卡包`,
    steps: [[5, TW, rt(20)], [20, TB, rt(40)], [60, TP, rp()], [150, TX, rpp()]],
    value: (s) => s.packsBought
  },
  {
    id: "pullHigh",
    category: "pack",
    name: "高星降临",
    goal: (n) => `从卡包中直接开出 ${n} 次 SSR 或 UR 卡牌`,
    steps: [[1, TB, rd(30)], [5, TP, rd(60)], [15, TO, rp()], [35, TX, rpp()]],
    value: (s) => s.ssrOrUrPulls
  },
  // ---- 拆包与欧非：一次达成 ----
  {
    id: "firstOpen",
    category: "pack",
    name: "第一声嘶啦",
    goal: () => "首次拆开 1 包卡包",
    steps: [[1, TW, rt(20)]],
    value: (s) => s.packsOpened
  },
  {
    id: "batchOpen",
    category: "pack",
    name: "五连喧响",
    goal: () => "首次单次同时满编拆开 5 包卡包",
    steps: [[1, TW, rt(25)]],
    value: (s) => s.batchFiveOpens
  },
  {
    id: "premiumOpen",
    category: "pack",
    name: "高阶鉴赏",
    goal: () => "首次拆开高阶包",
    steps: [[1, TB, rd(30)]],
    value: (s) => s.premiumOpened
  },
  {
    id: "allSeries",
    category: "pack",
    name: "异世巡礼",
    goal: () => "在全部 4 套主题弹中均拆开过卡包",
    steps: [[4, TP, rp()]],
    value: (s) => s.seriesOpenedCount
  },
  {
    id: "foilPull",
    category: "pack",
    name: "闪光卡包",
    goal: () => "首次直接从卡包中开出闪卡",
    steps: [[1, TB, rd(25)]],
    value: (s) => s.foilPulls
  },
  {
    id: "foilReversal",
    category: "pack",
    name: "黄金大反转",
    goal: () => "拆包揭晓时首次触发闪卡逆转升格",
    steps: [[1, TP, rd(50)]],
    value: (s) => s.foilReversals
  },
  {
    id: "foilHighPull",
    category: "pack",
    name: "天选时刻",
    goal: () => "直接从卡包中开出自带闪卡效果的 SSR 或 UR 卡牌",
    steps: [[1, TX, rpp()]],
    value: (s) => s.foilHighPulls
  },
  {
    id: "dustOverflow",
    category: "pack",
    name: "化作星尘",
    goal: () => "首次抽到已满破卡牌并转化为虹彩闪粉",
    steps: [[1, TW, rt(25)]],
    value: (s) => s.dustConversions
  },
  {
    id: "tripleDust",
    category: "pack",
    name: "已经闪到溢出了",
    goal: () => "抽到已 5 破满星的同款闪卡，触发 3 倍虹彩闪粉转化",
    steps: [[1, TP, rd(55)]],
    value: (s) => s.tripleDusts
  },
  {
    id: "dry",
    category: "pack",
    name: "黑到深处自然非",
    goal: (n) => `连续 ${n} 包非保底包只开出 N 卡`,
    steps: [[4, TW, rt(35)]],
    value: (s) => s.dryStreakMax
  },
  {
    id: "hot",
    category: "pack",
    name: "今天的卡包没装 N 卡吗",
    goal: (n) => `连续 ${n} 包开出 R 及以上稀有度卡牌`,
    steps: [[5, TO, rp()]],
    value: (s) => s.hotStreakMax
  },
  {
    id: "doubleHighPull",
    category: "pack",
    name: "双黄蛋！",
    goal: () => "在同一次批量开包中开出至少 2 张 SSR 或 UR 卡牌",
    steps: [[1, TX, rpp()]],
    value: (s) => s.doubleHighOpens
  },
  {
    id: "dupInBatch",
    category: "pack",
    name: "怎么又是你",
    goal: () => "在同一次批量开包中开出至少 2 张完全相同的卡牌",
    steps: [[1, TB, rd(30)]],
    value: (s) => s.batchDuplicates
  },
  // ---- 收集与养成：长期阶梯 ----
  {
    id: "cards",
    category: "collection",
    name: "图鉴收录",
    goal: (n) => `在卡牌册中累计收录 ${n} 张不同卡牌`,
    steps: [[10, TW, rt(20)], [30, TB, rt(40)], [80, TP, rd(60)], [160, TO, rp()], [260, TX, rpp()]],
    value: (s) => s.cardsOwned
  },
  {
    id: "foils",
    category: "collection",
    name: "闪卡藏品",
    goal: (n) => `共持有 ${n} 张闪卡（含抽中与手动升格）`,
    steps: [[3, TW, rt(30)], [12, TB, rd(55)], [35, TO, rp()], [75, TX, rpp()]],
    value: (s) => s.foilsOwned
  },
  {
    id: "maxBreak",
    category: "collection",
    name: "界限突破",
    goal: (n) => `将 ${n} 张卡牌界限突破至 5 破满星`,
    steps: [[1, TW, rd(25)], [5, TB, rd(50)], [20, TO, rp()], [50, TX, rpp()]],
    value: (s) => s.maxBreakCards
  },
  // ---- 收集与养成：一次达成 ----
  {
    id: "rarityN",
    category: "collection",
    name: "平平无奇的日常番",
    goal: (n) => `累计收录 ${n} 张不同款式的 N 卡`,
    steps: [[15, TW, rt(20)]],
    value: (s) => s.rarityN
  },
  {
    id: "rarityR",
    category: "collection",
    name: "有点含金量，但不多",
    goal: (n) => `累计收录 ${n} 张不同款式的 R 卡`,
    steps: [[15, TW, rd(25)]],
    value: (s) => s.rarityR
  },
  {
    id: "raritySR",
    category: "collection",
    name: "紫气东来",
    goal: (n) => `累计收录 ${n} 张不同款式的 SR 卡`,
    steps: [[10, TB, rd(40)]],
    value: (s) => s.raritySR
  },
  {
    id: "raritySSR",
    category: "collection",
    name: "金色传说！",
    goal: (n) => `累计收录 ${n} 张不同款式的 SSR 卡`,
    steps: [[5, TP, rp()]],
    value: (s) => s.raritySSR
  },
  {
    id: "rarityUR",
    category: "collection",
    name: "命运石之门的选择",
    goal: () => "收录第 1 张 UR 稀有度卡牌",
    steps: [[1, TP, rp()]],
    value: (s) => s.rarityUR
  },
  {
    id: "urCollector",
    category: "collection",
    name: "天理的收藏家",
    goal: (n) => `累计收录 ${n} 张不同款式的 UR 卡牌`,
    steps: [[5, TX, rpp()]],
    value: (s) => s.rarityUR
  },
  {
    id: "craft",
    category: "collection",
    name: "等价交换的真理",
    goal: () => "首次在图鉴消耗闪粉合成缺失卡牌",
    steps: [[1, TB, rt(30)]],
    value: (s) => s.cardsCrafted
  },
  {
    id: "foilUpgrade",
    category: "collection",
    name: "卡不闪？我自己加特效",
    goal: () => "首次消耗虹彩闪粉将普通卡手动升格为闪卡",
    steps: [[1, TB, rt(30)]],
    value: (s) => s.foilUpgrades
  },
  {
    id: "redraw",
    category: "collection",
    name: "这张不够帅，麻烦重画",
    goal: () => "首次消耗赛场奖券委托重绘卡面",
    steps: [[1, TB, rt(35)]],
    value: (s) => s.redrawsTriggered
  },
  {
    id: "allRarities",
    category: "collection",
    name: "五阶齐聚",
    goal: () => "同时拥有 N、R、SR、SSR、UR 五种稀有度卡牌",
    steps: [[5, TP, rp()]],
    value: (s) => s.raritiesOwnedCount
  },
  {
    id: "allClasses",
    category: "collection",
    name: "全职高手",
    goal: () => "收录涵盖全部 5 种职阶的卡牌（破锋/魔导/重装/游侠/厄咒）",
    steps: [[5, TP, rp()]],
    value: (s) => s.classesOwnedCount
  },
  {
    id: "allLineages",
    category: "collection",
    name: "四系共鸣",
    goal: () => "收录涵盖全部 4 种谱系的卡牌（日常/盛典/武装/乖离）",
    steps: [[4, TB, rt(40)]],
    value: (s) => s.lineagesOwnedCount
  },
  {
    id: "favorites",
    category: "collection",
    name: "你是我心动的唯一真相",
    goal: () => "在背包首次标记 1 张展台最爱卡牌",
    steps: [[1, TW, rt(20)]],
    value: (s) => s.maxFavorites
  },
  {
    id: "fullFavorites",
    category: "collection",
    name: "今天也是博爱的一天",
    goal: (n) => `在背包标记满 ${n} 张展台最爱卡牌`,
    steps: [[5, TP, rd(40)]],
    value: (s) => s.maxFavorites
  },
  {
    id: "singleOshiFav",
    category: "collection",
    name: "弱水三千，只取一推",
    goal: () => "展台标记满 5 张最爱，且 5 张全部属于同一位角色",
    steps: [[1, TO, rp()]],
    value: (s) => s.singleOshiFav
  },
  {
    id: "sameCharForms",
    category: "collection",
    name: "因为你，即是另一个我",
    goal: (n) => `使任意同一位角色收录至少 ${n} 种不同形态卡牌`,
    steps: [[8, TP, rp()]],
    value: (s) => s.sameCharMax
  },
  {
    id: "charAllSeries",
    category: "collection",
    name: "四弹同框",
    goal: () => "使任意同一位角色在第 1–4 弹均至少收录 1 张卡牌",
    steps: [[1, TP, rp()]],
    value: (s) => s.charAllSeriesCount
  },
  {
    id: "oneCharSeriesAll",
    category: "collection",
    name: "五阶全家桶",
    goal: () => "在任意一套主题弹中收齐同一位角色的 N 到 UR 全部 5 阶卡牌",
    steps: [[1, TO, rpp()]],
    value: (s) => s.oneCharSeriesAll
  },
  {
    id: "ultimateCard",
    category: "collection",
    name: "跨越终焉",
    goal: () => "培养出 1 张 5 破且已升格为闪卡的完全体卡牌",
    steps: [[1, TX, rpp()]],
    value: (s) => s.ultimateCards
  },
  {
    id: "brokeZero",
    category: "collection",
    name: "一滴也没有了",
    goal: () => "累计消费奖券与闪粉后，赛场奖券与虹彩闪粉同时恰好归零",
    steps: [[1, TP, rt(50)]],
    value: (s) => s.brokeZero
  },
  // ---- 竞技场征战：长期阶梯 ----
  {
    id: "battles",
    category: "arena",
    name: "沙场百战",
    goal: (n) => `在名字竞技场完成 ${n} 场对决（无论胜负）`,
    steps: [[5, TW, rt(20)], [25, TB, rt(45)], [80, TP, rd(70)], [200, TX, rpp()]],
    value: (s) => s.battlesPlayed
  },
  {
    id: "wins",
    category: "arena",
    name: "胜场累积",
    goal: (n) => `在名字竞技场累计获胜 ${n} 场`,
    steps: [[5, TW, rt(25)], [25, TB, rt(50)], [75, TP, rp()], [150, TX, rpp()]],
    value: (s) => s.battlesWon
  },
  {
    id: "streak",
    category: "arena",
    name: "连胜纪录",
    goal: (n) => `达成连续 ${n} 场竞技场连胜`,
    steps: [[3, TW, rt(30)], [6, TB, rd(50)], [10, TO, rp()], [16, TX, rpp()]],
    value: (s) => s.winStreakMax
  },
  {
    id: "kills",
    category: "arena",
    name: "战果累累",
    goal: (n) => `我方卡牌在竞技场累计击破 ${n} 名对手`,
    steps: [[10, TW, rt(20)], [50, TB, rd(45)], [150, TO, rp()], [400, TX, rpp()]],
    value: (s) => s.totalKills
  },
  // ---- 竞技场征战：一次达成 ----
  {
    id: "firstWin",
    category: "arena",
    name: "首战告捷",
    goal: () => "在名字竞技场赢下第 1 场对决",
    steps: [[1, TW, rt(25)]],
    value: (s) => s.battlesWon
  },
  {
    id: "relayHatTrick",
    category: "arena",
    name: "三连车轮",
    goal: (n) => `在组队战中达成 ${n} 连胜，赢取车轮高阶包`,
    steps: [[3, TP, rp()]],
    value: (s) => s.relayStreakMax
  },
  {
    id: "trendsDone",
    category: "arena",
    name: "这就是版本答案",
    goal: (n) => `在满足本期风向任务目标的条件下累计获胜 ${n} 场`,
    steps: [[3, TB, rd(35)]],
    value: (s) => s.trendsCompleted
  },
  {
    id: "cupClear",
    category: "arena",
    name: "圣杯加冕",
    goal: () => "首次通关三轮征服杯（击败第 3 关满破 UR 守关队）",
    steps: [[1, TO, rpp()]],
    value: (s) => s.cupClears
  },
  {
    id: "cupMaster",
    category: "arena",
    name: "圣杯都要被搬空了",
    goal: (n) => `累计通关三轮征服杯 ${n} 次`,
    steps: [[5, TX, rpp()]],
    value: (s) => s.cupClears
  },
  {
    id: "royaleWins",
    category: "arena",
    name: "最后的幸存者",
    goal: () => "首次在五卡乱斗模式中夺得第 1 名",
    steps: [[1, TP, rp()]],
    value: (s) => s.royaleWins
  },
  {
    id: "royaleKing",
    category: "arena",
    name: "乱斗之王",
    goal: (n) => `在五卡乱斗模式累计夺冠 ${n} 次`,
    steps: [[10, TX, rpp()]],
    value: (s) => s.royaleWins
  },
  {
    id: "allModesWon",
    category: "arena",
    name: "全线制霸",
    goal: () => "在 1v1 单挑、3v3 车轮、三轮征服杯与五卡乱斗均获胜过",
    steps: [[4, TX, rpp()]],
    value: (s) => s.modesWonCount
  },
  {
    id: "trendRefreshes",
    category: "arena",
    name: "借一场东风",
    goal: () => "在竞技场免费刷新一次本期风向",
    steps: [[1, TW, rt(20)]],
    value: (s) => s.trendRefreshes
  },
  {
    id: "ticketsEarned",
    category: "arena",
    name: "黄金万两",
    goal: (n) => `通过竞技场对决累计赢取 ${n} 张赛场奖券`,
    steps: [[5e3, TO, rpp()]],
    value: (s) => s.ticketsEarned
  },
  // ---- 奇招与秘闻：一次达成 ----
  {
    id: "criticals",
    category: "tactics",
    name: "会心一击",
    goal: (n) => `我方卡牌在战斗中累计打出 ${n} 次暴击`,
    steps: [[15, TW, rt(20)]],
    value: (s) => s.criticals
  },
  {
    id: "dodges",
    category: "tactics",
    name: "身轻如燕",
    goal: (n) => `我方卡牌在战斗中成功闪避对手攻击 ${n} 次`,
    steps: [[10, TW, rt(20)]],
    value: (s) => s.dodges
  },
  {
    id: "shieldBreaks",
    category: "tactics",
    name: "破盾专家",
    goal: (n) => `在对战中由我方击碎或驱散对手护盾 ${n} 次`,
    steps: [[5, TW, rt(25)]],
    value: (s) => s.shieldBreaks
  },
  {
    id: "assists",
    category: "tactics",
    name: "默契援护",
    goal: (n) => `我方队友在组队战中触发羁绊援护追击或护盾 ${n} 次`,
    steps: [[5, TB, rt(30)]],
    value: (s) => s.assists
  },
  {
    id: "bursts",
    category: "tactics",
    name: "全灵基解放",
    goal: () => "我方在组队战中首次发动合体奥义",
    steps: [[1, TP, rp()]],
    value: (s) => s.burstsTriggered
  },
  {
    id: "closeWin",
    category: "tactics",
    name: "向死而生",
    goal: () => "决胜卡以不超过 23% 生命值惊险反杀获胜",
    steps: [[1, TB, rd(45)]],
    value: (s) => s.closeWins
  },
  {
    id: "giantSlayer",
    category: "tactics",
    name: "总有地上的生灵",
    goal: () => "在 1v1 单挑中使用 N 卡正面击败 SR 及以上对手",
    steps: [[1, TP, rp()]],
    value: (s) => s.giantSlayerWins
  },
  {
    id: "soloSweep",
    category: "tactics",
    name: "规则，就是用来打破的",
    goal: () => "在 3v3 车轮战或征服杯中我方无人阵亡一穿三获胜",
    steps: [[1, TX, rpp()]],
    value: (s) => s.soloSweeps
  },
  {
    id: "allFoilTeamWin",
    category: "tactics",
    name: "满船清梦压星河",
    goal: () => "在所有我方上场卡牌均为闪卡的条件下赢下对决",
    steps: [[1, TP, rp()]],
    value: (s) => s.allFoilTeamWins
  },
  {
    id: "allNTeamWin",
    category: "tactics",
    name: "凡人之躯",
    goal: () => "在 3v3 车轮战或征服杯中全队 3 张均用 N 卡并获胜",
    steps: [[1, TO, rpp()]],
    value: (s) => s.allNTeamWins
  },
  {
    id: "overheatWin",
    category: "tactics",
    name: "燃烧殆尽",
    goal: () => "队伍中存在 0 精力过热卡牌时依然赢下对决",
    steps: [[1, TB, rd(45)]],
    value: (s) => s.overheatWins
  },
  {
    id: "maxBonds",
    category: "tactics",
    name: "这就是羁绊的力量啊！",
    goal: () => "在组队战中同时激活至少 3 条羁绊并获胜",
    steps: [[1, TP, rp()]],
    value: (s) => s.threeBondWins
  },
  {
    id: "luckySkills",
    category: "tactics",
    name: "所有，或者一无所有",
    goal: () => "战斗中由我方触发 5% 概率奇招技能",
    steps: [[1, TP, rd(40)]],
    value: (s) => s.luckyTriggers
  },
  {
    id: "comedyFail",
    category: "tactics",
    name: "与垃圾桶的邂逅",
    goal: () => "战斗中我方触发「打偏」「炸到自己」「硬币反面」「转晕了」「酣睡」或「左轮卡壳」",
    steps: [[1, TW, rt(25)]],
    value: (s) => s.comedyFails
  },
  {
    id: "exWins",
    category: "tactics",
    name: "邪王真眼是最强的！",
    goal: () => "携带「厄咒」职阶卡牌出战并赢下对决",
    steps: [[1, TB, rd(40)]],
    value: (s) => s.exWins
  },
  {
    id: "onePunch",
    category: "tactics",
    name: "认真一拳",
    goal: (n) => `我方单次攻击或技能造成至少 ${n} 点伤害`,
    steps: [[1200, TP, rp()]],
    value: (s) => s.maxHitDamage
  },
  {
    id: "miracleSave",
    category: "tactics",
    name: "还不能在这里倒下！",
    goal: () => "我方卡牌在对战中触发锁血、装死或绝境技能",
    steps: [[1, TB, rd(40)]],
    value: (s) => s.miracleSaves
  },
  {
    id: "speedBlitz",
    category: "tactics",
    name: "无念，断绝",
    goal: () => "在 1v1 单挑中于 6 次战斗事件内速胜对手",
    steps: [[1, TP, rp()]],
    value: (s) => s.speedBlitzes
  },
  {
    id: "nightOwl",
    category: "tactics",
    name: "你见过凌晨四点的牌桌吗",
    goal: () => "在凌晨 0:00–5:00 期间拆开卡包或完成对决",
    steps: [[1, TB, rt(30)]],
    value: (s) => s.nightActions
  },
  {
    id: "earlyBird",
    category: "tactics",
    name: "早起的牌佬有包撕",
    goal: () => "在清晨 5:00–8:00 期间拆开卡包或完成对决",
    steps: [[1, TB, rt(30)]],
    value: (s) => s.dawnActions
  },
  // ---- 奇奇怪怪的战斗秘闻（一次达成） ----
  {
    id: "loseStreak3",
    category: "tactics",
    name: "今天不宜出门",
    goal: () => "在名字竞技场连续遭遇 3 场败北",
    steps: [[3, TB, rt(45)]],
    value: (s) => s.loseStreakMax
  },
  {
    id: "royaleFirstOut",
    category: "tactics",
    name: "落地成盒",
    goal: () => "在乱斗模式中全场最早退场，以最末名次结束对决",
    steps: [[1, TB, rt(40)]],
    value: (s) => s.royaleLastPlaces
  },
  {
    id: "upsetLoss",
    category: "tactics",
    name: "到底谁才是高星卡啊",
    goal: () => "在 1v1 单挑中使用 SSR 或 UR 卡却输给了 N 或 R 对手",
    steps: [[1, TB, rt(40)]],
    value: (s) => s.upsetLosses
  },
  {
    id: "untouchedDuel",
    category: "tactics",
    name: "毫发无损",
    goal: () => "在 1v1 单挑中未损失哪怕 1 点生命值赢得胜利",
    steps: [[1, TO, rpp()]],
    value: (s) => s.untouchedDuels
  },
  {
    id: "oneHpSurvivor",
    category: "tactics",
    name: "你的生命已如风中残烛",
    goal: () => "我方卡牌生命值在战斗中一度被打到恰好剩 1 点且最终获胜",
    steps: [[1, TO, rp()]],
    value: (s) => s.oneHpWins
  },
  {
    id: "allOverheatWin",
    category: "tactics",
    name: "冒烟也要赢",
    goal: () => "在 3v3 组队战中全部 3 张出战卡均处于 0 精力过热状态仍赢下对决",
    steps: [[1, TO, rpp()]],
    value: (s) => s.allOverheatWins
  },
  {
    id: "selfCloningTeam",
    category: "tactics",
    name: "影分身之术",
    goal: () => "让同一位角色的 3 种不同形态同时组队出战并赢下对决",
    steps: [[1, TP, rp()]],
    value: (s) => s.selfCloningWins
  },
  {
    id: "allExTeamWin",
    category: "tactics",
    name: "厄咒三重奏",
    goal: () => "在组队战中全队 3 张均携带「厄咒」职阶卡牌出战并获胜",
    steps: [[1, TX, rpp()]],
    value: (s) => s.allExTeamWins
  },
  {
    id: "maxBreakNFoilDuel",
    category: "tactics",
    name: "十里坡剑神",
    goal: () => "用 1 张 5 破满星的闪卡 N 卡在 1v1 单挑中获胜",
    steps: [[1, TO, rp()]],
    value: (s) => s.maxBreakNFoilWins
  },
  {
    id: "tableFlipWin",
    category: "tactics",
    name: "优雅地掀翻牌桌",
    goal: () => "在对决中触发「掀桌子」清空双方护盾并赢下本场对决",
    steps: [[1, TB, rd(40)]],
    value: (s) => s.tableFlipWins
  },
  {
    id: "selfBombWin",
    category: "tactics",
    name: "狠起来连自己都炸",
    goal: () => "在对决中触发「乌龙球」炸伤自己后依然赢下对决",
    steps: [[1, TP, rp()]],
    value: (s) => s.selfBombWins
  },
  {
    id: "coinTailWin",
    category: "tactics",
    name: "硬币已经尽力演你了",
    goal: () => "开局「抛硬币」抛出反面降低攻击后依然赢下对决",
    steps: [[1, TB, rd(35)]],
    value: (s) => s.coinTailWins
  },
  {
    id: "sleepWin",
    category: "tactics",
    name: "打个盹先",
    goal: () => "战斗中我方触发「酣睡」跳过回合却依然赢下对决",
    steps: [[1, TB, rd(35)]],
    value: (s) => s.sleepWins
  },
  {
    id: "feignCounterWin",
    category: "tactics",
    name: "垂死病中惊坐起",
    goal: () => "触发「装死」苏醒反击并赢下该场对决",
    steps: [[1, TP, rd(50)]],
    value: (s) => s.feignCounterWins
  },
  {
    id: "swapAtkWin",
    category: "tactics",
    name: "众生平等",
    goal: () => "触发「五五开」与对手互换攻击力并赢得对决",
    steps: [[1, TP, rp()]],
    value: (s) => s.swapAtkWins
  },
  {
    id: "posthumousHit",
    category: "tactics",
    name: "人走了，伤害还在",
    goal: () => "我方卡牌退场后，留下的亡语、火种或延时雷依然命中对手",
    steps: [[1, TP, rd(45)]],
    value: (s) => s.posthumousHits
  },
  {
    id: "burnFinish",
    category: "tactics",
    name: "星火燎原",
    goal: () => "通过火种灼烧效果直接将对手烧到退场",
    steps: [[1, TB, rd(40)]],
    value: (s) => s.burnFinishes
  },
  {
    id: "mineFinish",
    category: "tactics",
    name: "真男人不回头看爆炸",
    goal: () => "通过「连环计」的延时雷直接引爆终结对手",
    steps: [[1, TP, rp()]],
    value: (s) => s.mineFinishes
  },
  {
    id: "parryFinish",
    category: "tactics",
    name: "反手一巴掌",
    goal: () => "通过技能反击或完美弹反直接终结对手",
    steps: [[1, TP, rd(45)]],
    value: (s) => s.parryFinishes
  },
  {
    id: "shieldTank3",
    category: "tactics",
    name: "根本不痛",
    goal: () => "单场对决中我方护盾完全抵挡对手攻击（0 伤害）至少 3 次",
    steps: [[1, TB, rt(35)]],
    value: (s) => s.shieldTankBattles
  },
  {
    id: "marathonBattle",
    category: "tactics",
    name: "世纪拉锯战",
    goal: () => "单场对决累计产生至少 45 条战斗事件",
    steps: [[1, TB, rd(40)]],
    value: (s) => s.marathonBattles
  },
  {
    id: "rpsWin",
    category: "tactics",
    name: "剪刀石头布",
    goal: () => "在对决中发动「猜拳」猜赢并晕眩对手",
    steps: [[1, TB, rt(35)]],
    value: (s) => s.rpsWins
  },
  {
    id: "stealWin",
    category: "tactics",
    name: "拿来吧你",
    goal: () => "发动「借东风」或「顺手牵羊」窃取对手护盾、增益或攻击力",
    steps: [[1, TB, rd(35)]],
    value: (s) => s.stealsTriggered
  },
  {
    id: "immuneBlock",
    category: "tactics",
    name: "无效宣言",
    goal: () => "触发免疫效果抵消对手的互换、晕眩、沉默、偷攻或反弹",
    steps: [[1, TP, rd(45)]],
    value: (s) => s.immuneBlocks
  },
  {
    id: "aceAnchor",
    category: "tactics",
    name: "压轴王牌",
    goal: () => "在「王牌压阵」羁绊下，两位低星队友退场后由存活王牌获胜",
    steps: [[1, TP, rp()]],
    value: (s) => s.aceAnchorWins
  },
  {
    id: "relayPass",
    category: "tactics",
    name: "拜托了，另一个我",
    goal: () => "在组队战中触发同角色异形态接棒并继承增益或护盾",
    steps: [[1, TB, rd(40)]],
    value: (s) => s.relayPasses
  },
  // ---- 总览：多阶 ----
  {
    id: "total",
    category: "meta",
    name: "愿此行，终抵群星",
    goal: (n) => `累计点亮 ${n} 阶成就奖杯`,
    steps: [[15, TW, rt(35)], [40, TB, rd(60)], [65, TP, rp()], [95, TO, rp()], [120, TX, rpp()]],
    value: (s) => s.total
  }
];
var defaultStats = () => ({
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
  relayPasses: 0
});
function collectMetrics(state, catalog) {
  const stats = state.achievements?.stats || defaultStats();
  const rarityCounts = { N: 0, R: 0, SR: 0, SSR: 0, UR: 0 };
  const classesOwned = /* @__PURE__ */ new Set();
  const lineagesOwned = /* @__PURE__ */ new Set();
  const charCounts = /* @__PURE__ */ new Map();
  const charSeries = /* @__PURE__ */ new Map();
  const charSeriesRarities = /* @__PURE__ */ new Map();
  let cardsOwned = 0;
  let foilsOwned = 0;
  let maxBreakCards = 0;
  let ultimateCards = 0;
  let totalCardWins = 0;
  let totalCardKills = 0;
  for (const [id, owned] of Object.entries(state.cards || {})) {
    if (!owned || isLegacyCard(id)) continue;
    const card = catalog.get(id);
    if (!card) continue;
    cardsOwned++;
    rarityCounts[card.rarity] = (rarityCounts[card.rarity] || 0) + 1;
    if (card.classId) classesOwned.add(card.classId);
    if (card.lineage) lineagesOwned.add(card.lineage);
    if (card.characterId != null) {
      charCounts.set(card.characterId, (charCounts.get(card.characterId) || 0) + 1);
      let set = charSeries.get(card.characterId);
      if (!set) {
        set = /* @__PURE__ */ new Set();
        charSeries.set(card.characterId, set);
      }
      if (card.seriesId) set.add(card.seriesId);
      if (card.seriesId && card.rarity) {
        const key = `${card.seriesId}:${card.characterId}`;
        let rSet = charSeriesRarities.get(key);
        if (!rSet) {
          rSet = /* @__PURE__ */ new Set();
          charSeriesRarities.set(key, rSet);
        }
        rSet.add(card.rarity);
      }
    }
    if (owned.isFoil === true) foilsOwned++;
    if ((owned.breaks ?? 0) >= MAX_BREAKS) maxBreakCards++;
    if ((owned.breaks ?? 0) >= MAX_BREAKS && owned.isFoil === true) {
      ultimateCards++;
    }
    totalCardWins += owned.wins || 0;
    totalCardKills += owned.kills || 0;
  }
  let charAllSeriesCount = 0;
  for (const set of charSeries.values()) if (set.size >= 4) charAllSeriesCount++;
  const oneCharSeriesAll = [...charSeriesRarities.values()].some((set) => set.size >= 5) ? 1 : 0;
  const favCards = (state.favorites || []).filter((id) => !isLegacyCard(id)).map((id) => catalog.get(id)).filter((card) => card && card.characterId != null);
  const singleOshiFav = favCards.length === 5 && new Set(favCards.map((c) => c.characterId)).size === 1 ? 1 : 0;
  const brokeZero = (state.wallet?.tickets ?? 0) === 0 && (state.wallet?.dust ?? 0) === 0 && (stats.ticketsSpent || 0) >= 80 && (stats.cardsCrafted || 0) + (stats.foilUpgrades || 0) > 0 ? 1 : 0;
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
    total: 0
  };
}
function ensureAchievements(state, catalog) {
  if (state.achievements?.stats && state.achievements?.seen && Array.isArray(state.achievements?.pending)) {
    state.achievements.stats = { ...defaultStats(), ...state.achievements.stats };
    delete state.achievements.stats.coatingsDone;
    if (!Array.isArray(state.achievements.stats.seriesOpened)) state.achievements.stats.seriesOpened = [];
    if (!Array.isArray(state.achievements.stats.modesWon)) state.achievements.stats.modesWon = [];
    state.achievements.stats.relayStreakMax = Math.max(
      state.achievements.stats.relayStreakMax || 0,
      state.relayStreak || 0
    );
    const trackById = new Map(ACHIEVEMENT_TRACKS.map((track) => [track.id, track]));
    state.achievements.pending = state.achievements.pending.filter((item) => trackById.has(item?.id)).map((item) => ({ ...item, name: trackById.get(item.id).name }));
    if (!state.achievements.claimed || typeof state.achievements.claimed !== "object") {
      state.achievements.claimed = {};
    }
    return false;
  }
  const stats = defaultStats();
  const cards = Object.entries(state.cards || {}).filter(([id]) => !isLegacyCard(id) && catalog.has(id));
  const series = /* @__PURE__ */ new Set();
  let packsEst = 0;
  let totalCardWins = 0;
  let totalCardKills = 0;
  for (const [id, owned] of cards) {
    const card = catalog.get(id);
    if (card?.seriesId) series.add(card.seriesId);
    packsEst += 1 + (owned?.breaks || 0);
    totalCardWins += owned?.wins || 0;
    totalCardKills += owned?.kills || 0;
  }
  stats.packsOpened = packsEst;
  stats.seriesOpened = [...series];
  stats.maxCardsOwned = cards.length;
  stats.maxFavorites = (state.favorites || []).length;
  stats.battlesPlayed = state.matches || 0;
  stats.battlesWon = Math.max(state.wallet?.streak || 0, Math.min(state.matches || 0, totalCardWins));
  stats.winStreakMax = state.wallet?.streak || 0;
  stats.totalKills = totalCardKills;
  stats.relayWins = state.relayStreak || 0;
  stats.relayStreakMax = state.relayStreak || 0;
  state.achievements = { seen: {}, claimed: {}, pending: [], stats };
  evaluateAchievements(state, catalog, { quiet: true });
  return true;
}
function sumStepRewards(steps) {
  const sum = { tickets: 0, dust: 0, packs: [] };
  for (const [, , reward] of steps) {
    if (!reward) continue;
    sum.tickets += reward.tickets || 0;
    sum.dust += reward.dust || 0;
    if (reward.pack) sum.packs.push(reward.pack);
  }
  return sum;
}
function computeStates(state, catalog) {
  const metrics = collectMetrics(state, catalog);
  const seenMap = state.achievements?.seen || {};
  const claimedMap = state.achievements?.claimed || {};
  const buildState = (track, order) => {
    const value = Math.max(0, Number(track.value(metrics)) || 0);
    let reached = track.steps.filter(([target2]) => value >= target2).length;
    reached = Math.max(reached, Math.min(track.steps.length, seenMap[track.id] ?? 0));
    const claimed = Math.min(reached, Math.max(0, Number(claimedMap[track.id]) || 0));
    const done = reached >= track.steps.length;
    const level = Math.min(reached, track.steps.length - 1);
    const target = track.steps[level][0];
    const currentGrade = reached > 0 ? track.steps[reached - 1][1] : -1;
    const targetGrade = track.steps[level][1];
    const ratio = done ? 1 : Math.min(1, value / target);
    const claimableCount = Math.max(0, reached - claimed);
    const claimableReward = claimableCount > 0 ? sumStepRewards(track.steps.slice(claimed, reached)) : null;
    const nextReward = track.steps[level][2] || null;
    return {
      track,
      order,
      value,
      reached,
      claimed,
      claimableCount,
      claimable: claimableCount > 0,
      claimableReward,
      nextReward,
      done,
      level,
      target,
      currentGrade,
      targetGrade,
      ratio
    };
  };
  const rest = ACHIEVEMENT_TRACKS.filter((track) => track.id !== "total").map((track, i) => buildState(track, i));
  metrics.total = rest.reduce((sum, item) => sum + item.reached, 0);
  const totalTrack = ACHIEVEMENT_TRACKS.find((track) => track.id === "total");
  return [...rest, buildState(totalTrack, rest.length)];
}
function evaluateAchievements(state, catalog, { quiet = false } = {}) {
  ensureAchievements(state, catalog);
  const { seen, pending, stats } = state.achievements;
  const metrics = collectMetrics(state, catalog);
  stats.maxCardsOwned = Math.max(stats.maxCardsOwned || 0, metrics.cardsOwned);
  stats.maxFavorites = Math.max(stats.maxFavorites || 0, (state.favorites || []).length);
  const states = computeStates(state, catalog);
  const unlockedNow = [];
  for (const item of states) {
    const prev = seen[item.track.id] ?? 0;
    if (item.reached > prev) {
      seen[item.track.id] = item.reached;
      if (!quiet) {
        const level = item.reached - 1;
        const [target, grade, reward] = item.track.steps[level];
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
          reward: reward || null
        };
        unlockedNow.push(entry);
        if (!pending.some((existing) => existing.key === entry.key)) pending.push(entry);
      }
    }
  }
  if (pending.length > 60) pending.splice(0, pending.length - 60);
  return unlockedNow;
}
function recordTimeOfDay(stats, now = /* @__PURE__ */ new Date()) {
  const hour = now.getHours();
  if (hour < 5) stats.nightActions = (stats.nightActions || 0) + 1;
  else if (hour < 8) stats.dawnActions = (stats.dawnActions || 0) + 1;
}
function recordPackPurchase(state, catalog, price = 0) {
  ensureAchievements(state, catalog);
  const stats = state.achievements.stats;
  stats.packsBought = (stats.packsBought || 0) + 1;
  stats.ticketsSpent = (stats.ticketsSpent || 0) + (price || 0);
  return evaluateAchievements(state, catalog);
}
function recordPacksOpened(state, catalog, packs, rows, now = /* @__PURE__ */ new Date()) {
  ensureAchievements(state, catalog);
  const stats = state.achievements.stats;
  stats.packsOpened = (stats.packsOpened || 0) + packs.length;
  if (packs.length >= 5) stats.batchFiveOpens = (stats.batchFiveOpens || 0) + 1;
  recordTimeOfDay(stats, now);
  const seriesSet = new Set(stats.seriesOpened || []);
  for (let i = 0; i < packs.length; i++) {
    const pack = packs[i];
    const row = rows[i];
    const card = catalog.get(row?.id || pack?.cardIds?.[0]);
    if (pack?.seriesId) seriesSet.add(pack.seriesId);
    if (pack?.kind === "premium") stats.premiumOpened = (stats.premiumOpened || 0) + 1;
    const isHigh = card?.rarity === "SSR" || card?.rarity === "UR";
    if (isHigh) stats.ssrOrUrPulls = (stats.ssrOrUrPulls || 0) + 1;
    if (row?.drawnIsFoil) {
      stats.foilPulls = (stats.foilPulls || 0) + 1;
      if (isHigh) stats.foilHighPulls = (stats.foilHighPulls || 0) + 1;
    }
    if (row?.foilRevealMode === "reversal") stats.foilReversals = (stats.foilReversals || 0) + 1;
    if (row?.gain === "dust") {
      stats.dustConversions = (stats.dustConversions || 0) + 1;
      if ((row?.dustMultiplier ?? 0) >= 3) stats.tripleDusts = (stats.tripleDusts || 0) + 1;
    }
    if (card?.rarity && card.rarity !== "N") {
      stats.hotStreak = (stats.hotStreak || 0) + 1;
      stats.hotStreakMax = Math.max(stats.hotStreakMax || 0, stats.hotStreak);
    } else if (card) {
      stats.hotStreak = 0;
    }
    if (pack?.kind !== "premium" && card) {
      if (card.rarity === "N") {
        stats.dryStreak = (stats.dryStreak || 0) + 1;
        stats.dryStreakMax = Math.max(stats.dryStreakMax || 0, stats.dryStreak);
      } else {
        stats.dryStreak = 0;
      }
    }
  }
  if (rows.length >= 2) {
    const openedIds = rows.map((row) => row?.id).filter(Boolean);
    if (openedIds.length >= 2 && new Set(openedIds).size < openedIds.length) {
      stats.batchDuplicates = (stats.batchDuplicates || 0) + 1;
    }
    const batchHighs = rows.filter((row) => {
      const rarity = catalog.get(row?.id)?.rarity;
      return rarity === "SSR" || rarity === "UR";
    }).length;
    if (batchHighs >= 2) stats.doubleHighOpens = (stats.doubleHighOpens || 0) + 1;
  }
  stats.seriesOpened = [...seriesSet];
  return evaluateAchievements(state, catalog);
}
function recordCardCraft(state, catalog) {
  ensureAchievements(state, catalog);
  state.achievements.stats.cardsCrafted = (state.achievements.stats.cardsCrafted || 0) + 1;
  return evaluateAchievements(state, catalog);
}
function recordFoilUpgrade(state, catalog) {
  ensureAchievements(state, catalog);
  state.achievements.stats.foilUpgrades = (state.achievements.stats.foilUpgrades || 0) + 1;
  return evaluateAchievements(state, catalog);
}
function recordFavoritesChange(state, catalog) {
  ensureAchievements(state, catalog);
  return evaluateAchievements(state, catalog);
}
function recordArtRedraw(state, catalog, cost = 0) {
  ensureAchievements(state, catalog);
  const stats = state.achievements.stats;
  stats.redrawsTriggered = (stats.redrawsTriggered || 0) + 1;
  stats.ticketsSpent = (stats.ticketsSpent || 0) + (cost || 0);
  return evaluateAchievements(state, catalog);
}
function recordTrendRefresh(state, catalog) {
  ensureAchievements(state, catalog);
  state.achievements.stats.trendRefreshes = (state.achievements.stats.trendRefreshes || 0) + 1;
  return evaluateAchievements(state, catalog);
}
function recordBattleSettled(state, catalog, battle, now = /* @__PURE__ */ new Date()) {
  ensureAchievements(state, catalog);
  if (!battle?.result) return [];
  const stats = state.achievements.stats;
  const { result } = battle;
  const events = battle.events || [];
  const playerCards = (battle.fighters || []).filter((c) => c.side === "player");
  const enemyCards = (battle.fighters || []).filter((c) => c.side === "enemy");
  const playerKeys = new Set(playerCards.map((c) => c.key));
  const relay = isTeamMode(battle.mode);
  const { bonds } = teamBonds(relay ? playerCards : []);
  const earnedTickets = battle.reward?.tickets ?? battle.prizes?.tickets ?? 0;
  stats.battlesPlayed = Math.max((stats.battlesPlayed || 0) + 1, state.matches || 0);
  stats.totalKills = (stats.totalKills || 0) + (result.kills || 0);
  stats.ticketsEarned = (stats.ticketsEarned || 0) + (earnedTickets || 0);
  recordTimeOfDay(stats, now);
  if (result.won) {
    stats.loseStreak = 0;
    stats.battlesWon = (stats.battlesWon || 0) + 1;
    stats.winStreakMax = Math.max(stats.winStreakMax || 0, state.wallet?.streak || 0);
    stats.relayStreakMax = Math.max(stats.relayStreakMax || 0, state.relayStreak || 0);
    const modesWon = new Set(stats.modesWon || []);
    if (battle.mode) modesWon.add(battle.mode);
    stats.modesWon = [...modesWon];
    if (battle.mode === "relay") stats.relayWins = (stats.relayWins || 0) + 1;
    if (battle.mode === "royale") stats.royaleWins = (stats.royaleWins || 0) + 1;
    if (battle.prizes?.cupCleared || battle.reward?.cupCleared) stats.cupClears = (stats.cupClears || 0) + 1;
    if (result.close) stats.closeWins = (stats.closeWins || 0) + 1;
    if (battle.mode === "duel" && playerCards[0]?.rarity === "N" && ["SR", "SSR", "UR"].includes(enemyCards[0]?.rarity)) {
      stats.giantSlayerWins = (stats.giantSlayerWins || 0) + 1;
    }
    if (battle.mode === "duel" && events.length <= 6) {
      stats.speedBlitzes = (stats.speedBlitzes || 0) + 1;
    }
    if (battle.mode === "duel" && !events.some((ev) => playerKeys.has(ev.target) && ev.damage > 0)) {
      stats.untouchedDuels = (stats.untouchedDuels || 0) + 1;
    }
    if (battle.mode === "duel" && playerCards[0]?.rarity === "N" && (playerCards[0]?.breaks ?? 0) >= MAX_BREAKS && playerCards[0]?.isFoil === true) {
      stats.maxBreakNFoilWins = (stats.maxBreakNFoilWins || 0) + 1;
    }
    if (events.some((ev) => playerKeys.has(ev.target) && ev.hp === 1)) {
      stats.oneHpWins = (stats.oneHpWins || 0) + 1;
    }
    if (relay && !events.some((ev) => ev.dead && playerKeys.has(ev.target))) {
      stats.soloSweeps = (stats.soloSweeps || 0) + 1;
    }
    if (playerCards.length > 0 && playerCards.every((c) => c.isFoil === true)) {
      stats.allFoilTeamWins = (stats.allFoilTeamWins || 0) + 1;
    }
    if (relay && playerCards.length === 3 && playerCards.every((c) => c.rarity === "N")) {
      stats.allNTeamWins = (stats.allNTeamWins || 0) + 1;
    }
    if (relay && playerCards.length === 3 && playerCards.every((c) => c.stamina === 0)) {
      stats.allOverheatWins = (stats.allOverheatWins || 0) + 1;
    }
    if (relay && playerCards.length === 3 && playerCards.every((c) => c.characterId != null) && new Set(playerCards.map((c) => c.characterId)).size === 1) {
      stats.selfCloningWins = (stats.selfCloningWins || 0) + 1;
    }
    if (relay && playerCards.length === 3 && playerCards.every((c) => c.classId === "ex")) {
      stats.allExTeamWins = (stats.allExTeamWins || 0) + 1;
    }
    if (playerCards.some((c) => c.stamina === 0)) stats.overheatWins = (stats.overheatWins || 0) + 1;
    if (playerCards.some((c) => c.classId === "ex")) stats.exWins = (stats.exWins || 0) + 1;
    if (relay && bonds.length >= 3) stats.threeBondWins = (stats.threeBondWins || 0) + 1;
    if (relay && bonds.some((b) => b.id === "ace") && events.filter((ev) => ev.dead && playerKeys.has(ev.target)).length >= 2) {
      stats.aceAnchorWins = (stats.aceAnchorWins || 0) + 1;
    }
    if (events.some((ev) => playerKeys.has(ev.actor) && ev.text?.includes("[绝境] 掀桌子"))) {
      stats.tableFlipWins = (stats.tableFlipWins || 0) + 1;
    }
    if (events.some((ev) => playerKeys.has(ev.actor) && ev.text?.includes("炸到了自己"))) {
      stats.selfBombWins = (stats.selfBombWins || 0) + 1;
    }
    if (events.some((ev) => playerKeys.has(ev.actor) && ev.text?.includes("反面，攻击降低"))) {
      stats.coinTailWins = (stats.coinTailWins || 0) + 1;
    }
    if (events.some((ev) => playerKeys.has(ev.actor) && ev.type === "skip" && ev.text?.includes("[酣睡]"))) {
      stats.sleepWins = (stats.sleepWins || 0) + 1;
    }
    if (events.some((ev) => playerKeys.has(ev.actor) && ev.text?.includes("[装死] 苏醒反击"))) {
      stats.feignCounterWins = (stats.feignCounterWins || 0) + 1;
    }
    if (events.some((ev, idx) => playerKeys.has(ev.actor) && ev.skillId === "n_02" && ev.type === "skill" && !events[idx - 1]?.text?.includes("抵消了这次效果"))) {
      stats.swapAtkWins = (stats.swapAtkWins || 0) + 1;
    }
    const trend = battle.trend;
    const trendHit = trend === "festival" && playerCards.some((c) => c.lineage === "festival") || trend === "upset" && playerCards.some((c) => c.rarity === "N") || trend === "light" && playerCards.every((c) => ["N", "R", "SR"].includes(c.rarity)) || trend === "bonds" && relay && bonds.length >= 2;
    if (trendHit) stats.trendsCompleted = (stats.trendsCompleted || 0) + 1;
  } else {
    stats.loseStreak = (stats.loseStreak || 0) + 1;
    stats.loseStreakMax = Math.max(stats.loseStreakMax || 0, stats.loseStreak);
    if (battle.mode === "royale" && result.rank >= (battle.fighters?.length || 5)) {
      stats.royaleLastPlaces = (stats.royaleLastPlaces || 0) + 1;
    }
    if (battle.mode === "duel" && ["SSR", "UR"].includes(playerCards[0]?.rarity) && ["N", "R"].includes(enemyCards[0]?.rarity)) {
      stats.upsetLosses = (stats.upsetLosses || 0) + 1;
    }
  }
  let shieldBlocks = 0;
  for (const ev of events) {
    if (playerKeys.has(ev.actor)) {
      if (Number.isFinite(ev.damage) && ev.damage > (stats.maxHitDamage || 0)) stats.maxHitDamage = ev.damage;
      if (ev.critical === true) stats.criticals = (stats.criticals || 0) + 1;
      if (ev.type === "assist") stats.assists = (stats.assists || 0) + 1;
      if (ev.type === "burst") stats.burstsTriggered = (stats.burstsTriggered || 0) + 1;
      if (ev.type === "relay") stats.relayPasses = (stats.relayPasses || 0) + 1;
      if (ev.lucky) stats.luckyTriggers = (stats.luckyTriggers || 0) + 1;
      if (ev.shieldBroken) stats.shieldBreaks = (stats.shieldBreaks || 0) + 1;
      if (ev.text?.includes("[绝境] 血线触发")) stats.miracleSaves = (stats.miracleSaves || 0) + 1;
      if (ev.text?.includes("猜拳获胜")) stats.rpsWins = (stats.rpsWins || 0) + 1;
      if (ev.text?.includes("抵消了这次效果")) stats.immuneBlocks = (stats.immuneBlocks || 0) + 1;
      if (ev.type !== "dodge" && ["n_10", "r_07"].includes(ev.skillId)) {
        stats.stealsTriggered = (stats.stealsTriggered || 0) + 1;
      }
      if (!playerKeys.has(ev.target) && ev.actorHp === 0 && ev.damage > 0) {
        stats.posthumousHits = (stats.posthumousHits || 0) + 1;
      }
      if (ev.type === "burn" && ev.dead) stats.burnFinishes = (stats.burnFinishes || 0) + 1;
      if (ev.type === "skill" && ev.dead && ev.text?.includes("延时雷引爆")) {
        stats.mineFinishes = (stats.mineFinishes || 0) + 1;
      }
      if (!playerKeys.has(ev.target) && ev.dead && ev.text?.includes("反击")) {
        stats.parryFinishes = (stats.parryFinishes || 0) + 1;
      }
      if (ev.cue === "backfire" && ev.skillId === "sr_12" || ev.text?.includes("[打偏!]") || ev.text?.includes("炸到了自己") || ev.text?.includes("反面，攻击降低") || ev.text?.includes("转晕了") || ev.type !== "skip" && ev.text?.includes("[酣睡]")) {
        stats.comedyFails = (stats.comedyFails || 0) + 1;
      }
    }
    if (playerKeys.has(ev.target)) {
      if (ev.type === "dodge" && !ev.text?.includes("[打偏!]")) stats.dodges = (stats.dodges || 0) + 1;
      if (ev.text?.includes("[锁血]")) stats.miracleSaves = (stats.miracleSaves || 0) + 1;
      if (ev.blocked === true && ev.damage === 0) shieldBlocks++;
    }
  }
  if (shieldBlocks >= 3) stats.shieldTankBattles = (stats.shieldTankBattles || 0) + 1;
  if (events.length >= 45) stats.marathonBattles = (stats.marathonBattles || 0) + 1;
  return evaluateAchievements(state, catalog);
}
function claimAchievements(state, catalog, { trackId = null, all = false } = {}, dealPack, random = Math.random) {
  ensureAchievements(state, catalog);
  const states = computeStates(state, catalog);
  const targets = all ? states.filter((item) => item.claimable) : states.filter((item) => item.track.id === trackId && item.claimable);
  if (!targets.length) throw fault("当前没有可领取的成就奖励", 409);
  const total = { tickets: 0, dust: 0, packs: [] };
  for (const item of targets) {
    const reward = item.claimableReward;
    if (!reward) continue;
    total.tickets += reward.tickets || 0;
    total.dust += reward.dust || 0;
    if (reward.packs?.length) total.packs.push(...reward.packs);
  }
  const dealtPacks = [];
  if (total.packs.length) {
    const hasDrawable = [...catalog.values()].some(isDrawable);
    if (!hasDrawable) throw fault("请先招募角色后再领取卡包奖励", 409);
    for (const kind of total.packs) {
      const seriesId = 1 + Math.floor(random() * 4);
      dealtPacks.push(dealPack(state, seriesId, kind));
    }
  }
  state.wallet.tickets += total.tickets;
  state.wallet.dust += total.dust;
  if (dealtPacks.length) state.packs.push(...dealtPacks);
  let claimedRungs = 0;
  for (const item of targets) {
    claimedRungs += item.claimableCount;
    state.achievements.claimed[item.track.id] = item.reached;
  }
  return { tickets: total.tickets, dust: total.dust, packs: dealtPacks, count: claimedRungs };
}
function ackAchievements(state, keys) {
  if (!state.achievements?.pending?.length) return;
  if (!Array.isArray(keys) || !keys.length) {
    state.achievements.pending = [];
    return;
  }
  const acked = new Set(keys);
  state.achievements.pending = state.achievements.pending.filter((item) => !acked.has(item.key));
}
function publicAchievements(state, catalog) {
  const states = computeStates(state, catalog);
  const unlockedCount = states.reduce((sum, item) => sum + item.reached, 0);
  const totalCount = states.reduce((sum, item) => sum + item.track.steps.length, 0);
  const masteredCount = states.filter((item) => item.done).length;
  const claimableTracks = states.filter((item) => item.claimable);
  const claimableTotal = sumStepRewards(
    claimableTracks.flatMap((item) => item.track.steps.slice(item.claimed, item.reached))
  );
  const sorted = [...states].sort(
    (a, b) => Number(b.claimable) - Number(a.claimable) || Number(a.done) - Number(b.done) || b.ratio - a.ratio || b.reached - a.reached || a.order - b.order
  );
  return {
    unlockedCount,
    totalCount,
    masteredCount,
    trackCount: states.length,
    claimableTrackCount: claimableTracks.length,
    claimableCount: claimableTracks.reduce((sum, item) => sum + item.claimableCount, 0),
    claimableSummary: claimableTotal,
    pending: [...state.achievements?.pending || []],
    tracks: sorted.map((item) => ({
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
      ratio: item.ratio
    }))
  };
}

// index.mjs
var SESSION_ID = "holo-card-arena-collection";
var TITLE = "嘶啦！闪卡对决";
var legacyCurseTag = "[咒缚]";
var MAX_OPEN_PACKS = 5;
var packView = ({ id, seriesId, kind }) => ({ id, seriesId, kind });
var receiptPacks = (receipt) => receipt.packIds ?? [receipt.packId];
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
    const splitInventory = state?.packs.some((pack) => pack.cardIds.length > 1);
    if (splitInventory) state = update((current) => {
      current.packs = current.packs.flatMap(splitPack);
    });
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
    if (!state?.achievements) {
      state = update((current) => {
        ensureAchievements(current, buildCatalog2(current));
      });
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
        { breaks, isFoil },
        gain,
        dustGain
      );
      const card = cardView(base, { ...owned, breaks, isFoil }, forge);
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
      openBatchLimit: MAX_OPEN_PACKS,
      hasResidents: activeCount > 0,
      packs: activeCount ? state.packs.map((pack) => {
        const id = pack.cardIds[0];
        const glowRank = isLegacyCard(id) ? Number(id.at(-1)) : Math.max(0, RARITIES.indexOf(catalog.get(id)?.rarity));
        return { ...packView(pack), glowRank };
      }) : [],
      team: state.team,
      favorites: state.favorites || [],
      redrawCost: REDRAW_COST,
      tray: forge.tray(state),
      activeBattle: publicBattle(state.activeBattle),
      lastBattle: publicBattle(state.lastBattle),
      lastOpen: lastOpen ? { packId: lastOpen.packId, packIds: receiptPacks(lastOpen), cards: revealRows(lastOpen, state, catalog) } : null,
      achievements: publicAchievements(state, catalog)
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
      recordArtRedraw(state2, buildCatalog2(state2), REDRAW_COST);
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
      recordFavoritesChange(state, buildCatalog2(state));
    });
    return { state: present() };
  });
  post("/packs/buy", (body, present) => {
    const series = getSeries(body.seriesId);
    const { value: pack } = mutateOnce("buy", body, [series.id], (state) => {
      const catalog = buildCatalog2(state);
      if (!activeCount) throw fault("请先在邻舍招募角色，再购入卡包", 409);
      if (state.wallet.tickets < series.price) throw fault("赛场奖券不足，完成对决即可获得奖券", 409);
      const pack2 = dealPack(state, series.id);
      state.wallet.tickets -= series.price;
      state.packs.push(pack2);
      recordPackPurchase(state, catalog, series.price);
      return packView(pack2);
    });
    return { state: present(), pack };
  });
  post("/packs/open", ({ packId }, present) => {
    const state = read(), catalog = buildCatalog2(state);
    let receipt = [state.lastOpen, ...state.openHistory || []].find((item) => item && receiptPacks(item).includes(packId));
    if (receipt?.rows.some((row) => isLegacyCard(row.id))) throw fault("该卡包的旧版开封记录已归档", 404);
    if (!receipt) {
      if (!activeCount) throw fault("请先在邻舍招募角色，再拆开卡包", 409);
      update((latest) => {
        const selected = latest.packs.find((pack) => pack.id === packId);
        if (!selected) throw fault("该卡包已拆开或不存在", 404);
        const packs = [selected, ...latest.packs.filter((pack) => pack.id !== packId).slice(0, MAX_OPEN_PACKS - 1)];
        const packIds = packs.map((pack) => pack.id);
        const rows = packs.map((saved) => {
          const pack = replaceLegacyCards(saved, catalog);
          return addCard(latest, catalog.get(pack.cardIds[0]), { isFoil: pack.foilSlots?.[0] === true });
        });
        latest.packs = latest.packs.filter((pack) => !packIds.includes(pack.id));
        latest.pool = latest.pool.filter((id) => !latest.cards[id]);
        receipt = { packId, packIds, rows };
        latest.openHistory ||= [];
        if (latest.lastOpen) latest.openHistory.unshift(latest.lastOpen);
        latest.openHistory.length = Math.min(latest.openHistory.length, 16);
        latest.lastOpen = receipt;
        recordPacksOpened(latest, catalog, packs, rows);
      });
      const newIds = [...new Set(receipt.rows.filter((row) => row.gain === "new").map((row) => row.id))];
      for (const id of newIds) forge.queue(catalog.get(id));
    }
    return { state: present(receipt.rows.map((row) => row.id)), cards: revealRows(receipt, read(), catalog, true) };
  });
  post("/cards/craft", (body, present) => {
    const id = body.cardId;
    const catalog = buildCatalog2(read());
    const { fresh } = mutateOnce("craft", body, [id], (state) => {
      const card = view(state, catalog, id, false);
      if (card.owned) throw fault("这张形态已经收入卡册", 409);
      if (!isDrawable(card)) throw fault("这张卡不在当前主题弹图鉴中", 409);
      const cost = card.craftCost;
      if (!cost) throw fault("无法合成这张形态", 409);
      if (state.wallet.dust < cost) throw fault("虹彩闪粉不足，满破后的同卡会化作闪粉", 409);
      state.wallet.dust -= cost;
      addCard(state, catalog.get(id));
      state.pool = state.pool.filter((cardId2) => cardId2 !== id);
      recordCardCraft(state, catalog);
      return id;
    });
    if (fresh) forge.queue(catalog.get(id));
    return { state: present([id]), card: view(read(), catalog, id) };
  });
  post("/cards/limit-break", (body, present) => {
    const id = body.cardId;
    const catalog = buildCatalog2(read());
    const receipt = mutateOnce("limit-break", body, [id], (state) => {
      const card = view(state, catalog, id, true);
      if (card.breaks >= MAX_BREAKS) throw fault("这张卡已达界限突破上限", 409);
      if (!(card.craftCost > 0)) throw fault("这张卡没有图鉴合成价格", 409);
      if (state.wallet.dust < card.craftCost) throw fault("虹彩闪粉不足", 409);
      state.wallet.dust -= card.craftCost;
      const breaks = card.breaks + 1;
      state.cards[id].breaks = breaks;
      state.cardsVersion = (state.cardsVersion || 0) + 1;
      if (breaks === MAX_BREAKS) evaluateAchievements(state, catalog);
      return revealDelta(catalog.get(id), card, { breaks, isFoil: card.isFoil }, "break");
    });
    return { state: present([id]), card: versionPrintAssets(view(read(), catalog, id, true, true)), reveal: receipt.value };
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
      recordFoilUpgrade(state2, catalog);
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
      recordTrendRefresh(state, buildCatalog2(state));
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
        recordBattleSettled(state, buildCatalog2(state), battle);
        delete battle.prizes;
        delete battle.drop;
        state.lastBattle = battle;
        state.activeBattle = null;
      });
    }
    return { state: present(null), battle: publicBattle(battle), reward: battle.reward };
  });
  post("/achievements/ack", ({ keys }, present) => {
    update((state) => {
      ackAchievements(state, keys);
    });
    return { state: present([]) };
  });
  post("/achievements/claim", (body, present) => {
    const all = Boolean(body.all);
    const trackId = all ? null : String(body.trackId || "");
    const { value: claimed } = mutateOnce("achievement-claim", body, [all, trackId], (state) => {
      const reward = claimAchievements(state, buildCatalog2(state), { trackId, all }, dealPack);
      return { ...reward, packs: reward.packs.map(packView) };
    });
    return { state: present([]), claimed };
  });
  return { onUnload: () => forge.dispose() };
}
export {
  register as default
};
