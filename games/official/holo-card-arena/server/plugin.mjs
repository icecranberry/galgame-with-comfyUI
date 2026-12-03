// Official game bundle. Rebuild with node games/official/holo-card-arena/server/build.mjs.

// index.mjs
import { randomBytes, randomUUID as randomUUID2 } from "node:crypto";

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
var MULTIPLIERS = [1, 1.15, 1.32, 1.52, 1.75];
var DUST = [4, 8, 24, 55, 110];
var CRAFT_COST = [16, 28, 80, 180, 400];
var FORMS = [
  ["日常型", "社团型", "晨光型", "星愿型", "破晓型"],
  ["学徒型", "便装型", "炎夏型", "华宴型", "圣夜型"],
  ["侦察型", "侍从型", "机装型", "异界型", "终焉型"],
  ["镜像型", "幻装型", "秘藏型", "花嫁型", "乖离型"]
];
var SERIES_LORE = [
  "故事始于街角一盏没有熄灭的灯。寻常的清晨也会被收藏家镶进金边。",
  "钟声敲过第十二下，百褶衣摆依旧留着舞池里的星屑。",
  "那道照亮天际的轨迹，曾经只是工坊草图上一笔未干的银墨。",
  "两面镜子之间藏着另一种人生。只有在棱镜转动的那一瞬，才看得见原貌。"
];
var CLASS = ["saber", "caster", "shielder", "ranger"];
var SKILLS = {
  saber: ["折光拔刃", "打出 170% 威力的斩击", "strike", 1.7, "这一线亮光，会记得我的名字。"],
  caster: ["天幕星火", "打出 155% 威力并附加两次灼烧", "burn", 1.55, "让星光在下一拍落下。"],
  shielder: ["不落之环", "打出 120% 威力并获得自身生命上限 16% 的护盾", "shield", 1.2, "这一次，我会守住。"],
  ranger: ["双弧追闪", "以 135% 威力命中，随后追加追击", "combo", 1.35, "等你回头，我已经赢啦。"],
  ex: ["蚀月重构", "打出 180% 威力，汲取命中伤害的 30%", "drain", 1.8, "把另一面的月亮，还给我。"]
};
var isLegacyActor = (id) => /^house-[0-3]$/.test(id);
var isLegacyCard = (id) => /^s[1-4]-house-[0-3]-[0-4]$/.test(id);
var fault = (message, status = 400) => Object.assign(new Error(message), { status });
function initialState() {
  return {
    version: 1,
    actionToken: randomUUID(),
    wallet: { tickets: 0, dust: 0, streak: 0 },
    roster: [],
    cards: {},
    forge: {},
    pool: [],
    packs: [],
    pity: {},
    team: [],
    starterGranted: false,
    activeBattle: null,
    lastBattle: null,
    lastOpen: null,
    receipts: []
  };
}
function syncRoster(state, residents = []) {
  const rows = residents.filter((row) => row?.name && row.id != null && !isLegacyActor(row.id));
  const active = new Set(rows.map((row) => row.id));
  const previous = new Map(state.roster.map((actor) => [actor.id, actor]));
  let changed = false;
  for (const actor of state.roster) {
    if (!active.has(actor.id) && actor.active !== false) {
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
      expressions: (row.expressions || []).map((slot) => typeof slot === "string" ? slot : slot.url).filter(Boolean).slice(0, 16),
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
function buildCatalog(state) {
  const result = /* @__PURE__ */ new Map();
  for (const series of SERIES) {
    state.roster.forEach((actor, index) => {
      if (isLegacyActor(actor.id)) return;
      RARITIES.forEach((rarity, tier) => {
        const formPrefix = FORMS[series.id - 1][tier];
        const id = "s" + series.id + "-" + actor.id + "-" + tier;
        const seed = hash(id), skillSeed = hash(actor.id + "/" + series.id + "/" + rarity);
        const classId = tier === 4 && seed % 7 === 0 ? "ex" : CLASS[skillSeed % 4];
        const [skillName, skillEffect, skillType, multiplier, quote] = SKILLS[classId];
        const serial = String(index * RARITIES.length + tier + 1).padStart(3, "0");
        const total = String(state.roster.length * RARITIES.length).padStart(3, "0");
        const residentArt = actor.expressions.length ? actor.expressions[skillSeed % actor.expressions.length] : actor.artUrl;
        result.set(id, {
          id,
          characterId: actor.id,
          characterName: actor.name,
          retired: actor.active === false,
          classId,
          rarity,
          formKey: rarity,
          formPrefix,
          seriesId: series.id,
          seriesName: series.name,
          number: serial + "/" + total,
          name: formPrefix + "·" + actor.name,
          atk: Math.round((118 + seed % 16 + (classId === "saber" ? 17 : 0)) * MULTIPLIERS[tier]),
          hp: Math.round((640 + seed % 73 + (classId === "shielder" ? 135 : 0)) * MULTIPLIERS[tier]),
          skillName,
          skillEffect,
          skillType,
          multiplier,
          quote,
          bio: SERIES_LORE[series.id - 1],
          artUrl: residentArt || `./assets/series-${series.id}.webp`,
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
  const bonus = 1 + breaks * 0.06 + coating * 0.1;
  const coatCost = ["N", "R", "SR"].includes(base.rarity) && coating < 2 ? [32, 80][coating] : 0;
  return {
    ...card,
    breaks,
    coating,
    wins,
    kills,
    owned: Boolean(owned),
    coatCost,
    atk: Math.round(base.atk * bonus),
    hp: Math.round(base.hp * bonus)
  };
}
var choose = (items, random) => items[Math.floor(random() * items.length)];
function replaceLegacyCards(pack, catalog) {
  if (!pack.cardIds.some(isLegacyCard)) return pack;
  const pool = [...catalog.values()].filter((card) => card.seriesId === pack.seriesId && !card.retired);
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
  const pool = [...catalog.values()].filter((card) => card.seriesId === series.id && !card.retired);
  if (!pool.length) throw fault("当前主题弹没有可用卡片", 409);
  const counter = state.pity[series.id] ||= { SR: 0, SSR: 0, UR: 0 };
  const normalTier = () => random() < 23.4 / 95.4 ? 1 : 0;
  const roll = random();
  let tier = roll < 0.0139 ? 4 : roll < 0.0766 ? 3 : roll < 0.1997 ? 2 : normalTier();
  if (kind === "premium" || counter.SR >= 9) tier = Math.max(tier, 2);
  if (counter.SSR >= 39) tier = Math.max(tier, 3);
  if (counter.UR >= 99) tier = 4;
  for (const [i, rarity] of RARITIES.entries()) {
    if (i >= 2) counter[rarity] = tier >= i ? 0 : counter[rarity] + 1;
  }
  const cardIds = Array.from({ length: 4 }, () => {
    const normal = RARITIES[normalTier()];
    return choose(pool.filter((card) => card.rarity === normal), random).id;
  });
  const featured = pool.filter((card) => card.rarity === RARITIES[tier]);
  const prepared = featured.filter((card) => state.pool.includes(card.id) && !state.cards[card.id]);
  const ready = prepared.filter((card) => isReady(card.id));
  const finale = choose(ready.length ? ready : prepared.length ? prepared : featured, random);
  state.pool = state.pool.filter((id) => id !== finale.id);
  cardIds.push(finale.id);
  return { id: randomUUID(), seriesId: series.id, kind, cardIds, refineId: tier > 0 ? finale.id : null };
}
function addCard(state, card) {
  state.cardsVersion = (state.cardsVersion || 0) + 1;
  let gain = "new", dustGain = 0;
  const existing = state.cards[card.id];
  if (!existing) state.cards[card.id] = { breaks: 0, coating: 0, wins: 0, kills: 0 };
  else if (existing.breaks < 4) {
    existing.breaks++;
    gain = "break";
  } else {
    dustGain = DUST[RARITIES.indexOf(card.rarity)];
    state.wallet.dust += dustGain;
    gain = "dust";
  }
  if (state.team.length < 3 && !state.team.includes(card.id)) state.team.push(card.id);
  return { id: card.id, gain, dustGain, breaks: state.cards[card.id].breaks };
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
var STRONG = { saber: "caster", caster: "shielder", shielder: "ranger", ranger: "saber" };
function advantage(attacker, defender) {
  return attacker === "ex" ? 1.1 : STRONG[attacker] === defender ? 1.25 : 1;
}
var pick = (items, random) => items[Math.floor(random() * items.length)];
function makeFighters(mode, team, pool, seed) {
  if (!["duel", "relay", "royale"].includes(mode)) throw fault("请选择一种对战模式");
  const count = mode === "relay" ? 3 : 1;
  if (team.length < count) throw fault(count === 3 ? "车轮战需要三张不同的出战卡" : "请先开包，再选择一张出战卡");
  const players = team.slice(0, count).map((card, i) => ({ ...card, side: "player", key: "p" + (i + 1) }));
  const random = seeded(seed ^ 15090121);
  const enemies = [];
  const countEnemies = mode === "royale" ? 7 : count;
  for (let i = 0; i < countEnemies; i++) {
    const opponent = players[i % count];
    const skillBand = pool.filter((card2) => Math.abs(card2.atk / opponent.atk - 1) < 0.24);
    const band = skillBand.length ? skillBand : pool;
    const unique = band.filter((card2) => ![...players, ...enemies].some((fighter) => fighter.id === card2.id));
    const card = pick(unique.length ? unique : band, random);
    enemies.push({ ...card, key: "e" + (i + 1), side: "enemy" });
  }
  return [...players, ...enemies];
}
function simulate(mode, fighters, seed) {
  const random = seeded(seed);
  const board = fighters.map((card) => ({
    card,
    hp: card.hp,
    shield: 0,
    burns: [],
    kills: 0,
    next: random() + (card.classId === "ranger" ? -0.42 : 0),
    damage: 0,
    fought: false
  }));
  const events = [], fallen = [];
  const live = () => board.filter((f) => f.hp > 0);
  const remaining = () => mode === "royale" ? live().length : new Set(live().map((f) => f.card.side)).size;
  function strike(actor, target, type, power, label) {
    const armor = target.card.classId === "shielder" ? 0.85 : 1;
    const raw = Math.max(1, Math.round(power * armor));
    const absorb = Math.min(target.shield, raw);
    target.shield -= absorb;
    const damage = Math.min(target.hp, raw - absorb);
    target.hp -= damage;
    actor.damage += damage;
    const dead = target.hp === 0;
    if (dead) {
      fallen.push(target);
      actor.kills++;
    }
    const text = actor.card.name + " " + label + "，" + target.card.name + (damage ? " −" + damage : " 以护盾抵消冲击") + (dead ? "，退场！" : "。");
    events.push({
      actor: actor.card.key,
      target: target.card.key,
      type,
      damage,
      hp: target.hp,
      actorHp: actor.hp,
      shield: target.shield,
      dead,
      text
    });
    return damage;
  }
  for (let turn = 0; remaining() > 1 && turn < 900; turn++) {
    const standing = live();
    const lineup = mode === "relay" ? ["player", "enemy"].map((side) => standing.find((f) => f.card.side === side)) : standing;
    const actor = [...lineup].sort((a, b) => a.next - b.next)[0];
    actor.fought = true;
    if (mode === "relay") {
      for (const fighter of standing) {
        if (!lineup.includes(fighter)) fighter.next = Math.max(fighter.next, actor.next + 0.65);
      }
    }
    actor.next += (actor.card.classId === "ranger" ? 0.87 : 1) + random() * 0.2;
    for (const burn of actor.burns) {
      if (!actor.hp) break;
      strike(burn.source, actor, "burn", burn.power, "留下的灼印引爆");
      burn.turns--;
    }
    actor.burns = actor.burns.filter((burn) => burn.turns > 0);
    if (!actor.hp) continue;
    const targets = lineup.filter((f) => f !== actor && f.hp && (mode === "royale" || f.card.side !== actor.card.side));
    const target = pick(targets, random);
    target.fought = true;
    const dodge = target.card.classId === "ranger" ? 0.24 : 0.07;
    if (random() < dodge) {
      events.push({
        actor: actor.card.key,
        target: target.card.key,
        type: "dodge",
        damage: 0,
        hp: target.hp,
        actorHp: actor.hp,
        shield: target.shield,
        dead: false,
        text: target.card.name + " 侧身闪过 " + actor.card.name + " 的追击！"
      });
      continue;
    }
    const skill = random() < (actor.card.classId === "caster" ? 0.38 : 0.21);
    const critical = !skill && random() < (actor.card.classId === "saber" ? 0.22 : 0.1);
    const power = actor.card.atk * advantage(actor.card.classId, target.card.classId) * (0.9 + random() * 0.2);
    const type = skill ? "skill" : critical ? "critical" : "hit";
    const damage = strike(
      actor,
      target,
      type,
      power * (skill ? actor.card.multiplier : critical ? 1.65 : 1),
      skill ? "发动「" + actor.card.skillName + "」" : critical ? "打出致命暴击" : "迅疾突进"
    );
    if (skill) {
      const event = events.at(-1);
      if (actor.card.skillType === "shield") {
        actor.shield = Math.min(Math.round(actor.card.hp * 0.32), actor.shield + Math.round(actor.card.hp * 0.16));
        event.actorShield = actor.shield;
        event.text += " 护盾展开。";
      }
      if (actor.card.skillType === "burn" && target.hp) {
        target.burns.push({ source: actor, turns: 2, power: actor.card.atk * 0.28 });
        event.text += " 灼印附着。";
      }
      if (actor.card.skillType === "drain") {
        actor.hp = Math.min(actor.card.hp, actor.hp + Math.ceil(damage * 0.3));
        event.actorHp = actor.hp;
        event.text += " 汲取生命。";
      }
    }
    if (target.hp > 0 && (skill && actor.card.skillType === "combo" || actor.card.classId === "ranger" && random() < 0.16)) {
      strike(actor, target, "combo", power * 0.62, "折返追击");
    }
  }
  const victor = live()[0];
  const player = board.find((f) => f.card.side === "player");
  const playerSide = board.filter((f) => f.card.side === "player");
  const won = victor.card.side === "player";
  const rank = won ? 1 : mode === "royale" ? board.length - fallen.indexOf(player) : 2;
  const kills = playerSide.reduce((sum, f) => sum + f.kills, 0);
  const playerDamage = playerSide.reduce((sum, f) => sum + f.damage, 0);
  const score = Math.round(playerDamage / 25) + kills * 20 + (won ? 60 : 10);
  const finishingBlow = events.findLast((event) => event.dead);
  return { events, result: {
    won,
    winner: victor.card.name,
    loser: fallen.at(-1)?.card.name || "",
    rank,
    score,
    kills,
    finisher: finishingBlow?.text || "",
    close: won && victor.hp <= victor.card.hp * 0.23,
    careers: playerSide.filter((f) => f.fought).map((f) => ({ id: f.card.id, wins: Number(won), kills: f.kills }))
  } };
}

// forge.mjs
var CAST_RULES = `你是《嘶啦！闪卡对决》的卡面插画师与刻字师。设计一张真实存在于该人物世界中的限定闪卡。认真读人物资料，保留本人姓名、五官、发型、瞳色和标志物。为本弹另行设计服饰、动作、机位、照明与背景。请把日系潮流丝网印刷的利落墨线、分色硬光、局部网点与斜向动势写入英文原画描述。系列印色取自酸绿、朱红、电光青或棱镜洋红，保留人物固有配色。主角在竖图上半部清晰可辨，画面有前后层次。画面不印文字、边框或数值。
只返回一个合法 JSON 对象，顶层使用 {}。所有字段必填，严格按示例结构，禁止额外字段、代码围栏、解释或其他文字。
{"name":"炎夏型·林澄","classId":"caster","skillName":"汽水彗星","skillEffect":"造成155%伤害，附加两次灼烧","skillType":"burn","multiplier":1.55,"quote":"这瓶汽水，可要接稳啦。","bio":"送信人沿着屋脊追赶日落。迟到的夏天藏在她摇晃的汽水瓶里。","imagePrompt":"A teal-haired courier with a mustard scarf vaults over the rail of a seaside rooftop, a glass soda bottle flashing like a comet in the afternoon sun. Low-angle three-quarter portrait, salt spray, hard cobalt shadows and fine saffron rim light, highly detailed painted anime key visual."}
name 是任务指定的完整冠名，不改字。classId 是任务指定的 saber、caster、shielder、ranger、ex 之一。skillName 是 2–12 字的专属宝具名。skillEffect 是 1–36 字的简体中文效果，准确改写本轮给定规则，保留全部数字。skillType 只使用给定的 strike（斩击）、burn（灼烧）、shield（护盾）、combo（追击）或 drain（汲取）。multiplier 是本轮指定的数值倍率。quote 是 1–28 字的角色口语登场台词。bio 是 1–2 句、最多 80 字的形态小传。imagePrompt 为 30–160 个英文词的精绘提示词，写主体识别特征、服饰、构图、动作、质地和现场光线，禁止要求把卡框或字印在画上。`;
var BANTER_RULES = `以卡中人物的口吻说一句赛场短台词，体现这次形态的性格和正在发生的事情。只返回一句简体中文对话，1–28 字，无引号，无舞台说明。`;
var SERIES_LOOK = [
  "a sunlit elevated city crossing, acid-lime reflected light on wet concrete and wind-blown paper tickets",
  "an editorial fashion stage with chrome reflectors, crimson silk in motion and vermilion confetti",
  "a rain-dark alloy workshop with exposed titanium frames, hard electric-cyan light and welding sparks",
  "a faceted black-glass mirror installation where magenta and prismatic edge light refract through smoky quartz"
];
var clip = (value, limit) => typeof value === "string" ? [...value.trim()].slice(0, limit).join("") : "";
var publicMeta = ["name", "classId", "skillName", "skillEffect", "skillType", "multiplier", "quote", "bio"];
var cardFields = ["id", "characterId", "characterName", "seriesId", "seriesName", "formPrefix", "rarity", ...publicMeta];
var take = (value, fields) => Object.fromEntries(fields.map((key) => [key, value[key]]));
function profileFor(ctx, card) {
  return Number.isSafeInteger(card.characterId) ? ctx.holoCards?.profile(card.characterId) || {} : {};
}
function readEtching(raw, card) {
  const value = JSON.parse(raw);
  if (!value || Array.isArray(value) || typeof value !== "object" || value.name !== card.name || value.classId !== card.classId || value.skillType !== card.skillType || value.multiplier !== card.multiplier) return null;
  const limits = { skillName: 12, skillEffect: 36, quote: 28, bio: 80, imagePrompt: 1800 };
  for (const [key, limit] of Object.entries(limits)) {
    if (!value[key] || value[key] !== clip(value[key], limit)) return null;
  }
  const words = value.imagePrompt.match(/[a-z]+/gi) || [];
  if (words.length < 30 || words.length > 160 || /[\u3400-\u9fff]/u.test(value.imagePrompt)) return null;
  return { meta: take(value, ["skillName", "quote", "bio"]), prompt: value.imagePrompt };
}
async function etch(ctx, card, profile, signal) {
  const turnData = `收藏弹为《${card.seriesName}》，稀有度为 ${card.rarity}，形态前缀为「${card.formPrefix}」。角色为${card.characterName}，本卡全名「${card.name}」。职阶 ${card.classId}，固有宝具类型 ${card.skillType}，倍率 ${card.multiplier}。实际结算效果为「${card.skillEffect}」。`;
  const persona = profile.persona || card.characterName;
  const raw = await ctx.llm.complete(
    {
      scope: "card-forge",
      rules: CAST_RULES,
      worldScope: "photo",
      personas: [persona],
      characterName: card.characterName,
      turnData,
      scanData: [persona, turnData].join("\n"),
      task: `为「${card.name}」制作本弹的宝具铭文、小传、登场台词及英文原画描述。使用指定姓名、职阶、规则和倍率，依照格式仅交付一个 JSON 对象。`
    },
    { responseFormat: "json", thinkingEffort: "low", signal, retry: {
      accepts: (text) => {
        try {
          return Boolean(readEtching(text, card));
        } catch {
          return false;
        }
      },
      taskSuffix: "\n请重新检查字段、指定的完整冠名、职阶、倍率与字数，只输出能直接解析的完整 JSON 对象。"
    } }
  );
  return readEtching(raw, card);
}
function fallbackPrompt(card, appearance) {
  if (!appearance || !/[a-z]{3}/i.test(appearance) || /[\u3400-\u9fff]/u.test(appearance)) return "";
  return `Portrait of ${appearance}. Setting: ${SERIES_LOOK[card.seriesId - 1]}. Japanese collectible street-print illustration, incisive ink contours, layered spot colors, crisp halftone shadows and diagonal movement. A single expressive subject in motion with a clear face in the upper half, full bleed. No typography or frames.`.slice(0, 6400);
}
function createForge(ctx, { read, update }) {
  const ledger = ctx.holoCards?.ledger;
  const entries = /* @__PURE__ */ new Map();
  const revealed = /* @__PURE__ */ new Map();
  const live = /* @__PURE__ */ new Map();
  const controller = new AbortController();
  const waiting = /* @__PURE__ */ new Map();
  let active = null;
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
    if (active === id && activeEntry) return activeEntry;
    if (entries.has(id)) return remember(id, entries.get(id));
    const stored = ledger ? ledger.load(id) : read()?.forge?.[id];
    return remember(id, stored ? { ...stored } : null);
  }
  function publicEntry(id, entry) {
    if (!entry) return null;
    return {
      ...entry.meta,
      cardId: id,
      artJobId: id,
      artStatus: entry.textOnly ? "fallback" : entry.status,
      artProgress: entry.status === "ready" ? 1 : 0,
      ...entry.url && { artUrl: entry.url }
    };
  }
  function lookup(id) {
    const view = revealed.has(id) ? revealed.get(id) : publicEntry(id, load(id));
    return view && { ...view, ...live.get(id) };
  }
  function publish(id) {
    if (revealed.has(id)) ctx.events?.emit("holo-forge", lookup(id));
  }
  function store(entry) {
    if (ledger) ledger.save(entry);
    else update((state) => {
      const id = entry.card.id, previous = state.forge?.[id];
      if (!entry.textOnly && entry.status !== "pending" && previous?.status === "pending" && !previous.textOnly && Object.hasOwn(state.cards || {}, id)) {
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
    if (!entry.etched) {
      const profile = profileFor(ctx, card);
      let etched;
      if (ctx.llm && profile.persona) {
        try {
          etched = await etch(ctx, card, profile, AbortSignal.any([signal, AbortSignal.timeout(22e3)]));
        } catch {
          signal.throwIfAborted();
        }
      }
      signal.throwIfAborted();
      entry.meta = etched?.meta;
      entry.prompt = etched?.prompt || fallbackPrompt(card, profile.appearance);
      entry.etched = true;
      store(entry);
      if (!entry.textOnly) progress(card.id, { artProgress: 0.12 });
    }
    if (!entry.textOnly && entry.prompt && ctx.holoCards) {
      entry.url = ctx.holoCards.cached(card.id);
      if (entry.url || !ctx.holoCards.available()) return;
      const generated = await ctx.holoCards.render(card, entry.prompt, {
        signal: AbortSignal.any([signal, AbortSignal.timeout(24e4)]),
        onSubmitted(remote) {
          if (!signal.aborted) {
            entry.remote = remote;
            store(entry);
          }
        },
        onProgress(event) {
          if (Number.isFinite(event.progress)) {
            const pct = 0.16 + Math.min(1, Math.max(0, event.progress)) * 0.81;
            if (pct > (live.get(card.id)?.artProgress || 0) + 0.025) progress(card.id, { artProgress: pct });
          }
        },
        onPreview: (previewUrl) => progress(card.id, { previewUrl })
      });
      signal.throwIfAborted();
      entry.url = generated.url;
    }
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
      const entry = load(id);
      if (!entry) continue;
      active = id;
      activeEntry = entry;
      try {
        await run(entry);
      } catch {
      }
      if (controller.signal.aborted) return;
      entry.status = entry.url ? "ready" : "fallback";
      if (entry.url) {
        delete entry.remote;
        delete entry.prompt;
      }
      if (entry.url || entry.textOnly) {
        if (entry.card.rarity === "N") delete entry.prompt;
        entry.card = { id };
      }
      entry.retryAfter = Date.now() + 5 * 6e4;
      live.delete(id);
      store(entry);
      publish(id);
      active = null;
      activeEntry = null;
    }
  }
  function start() {
    if (worker || controller.signal.aborted || !waiting.size) return;
    worker = Promise.resolve().then(drain).catch((error) => {
      if (!controller.signal.aborted) console.warn("[holo-card-arena] 卡面存档写入失败", error.message);
    }).finally(() => {
      worker = null;
      active = null;
      activeEntry = null;
      start();
    });
  }
  function schedule(id, entry) {
    waiting.set(id, entry.textOnly ? 2 : entry.idle ? 1 : 0);
  }
  function resume() {
    if (hydrated) return;
    if (ledger) {
      ledger.migrate();
      for (const job of ledger.pending()) if (!isLegacyCard(job.id)) schedule(job.id, job);
    } else {
      for (const [id, entry] of Object.entries(read()?.forge || {})) {
        if (!isLegacyCard(id) && entry?.card?.id === id && entry.status === "pending") schedule(id, entry);
      }
    }
    hydrated = true;
    start();
  }
  function queue(card, { idle = false, textOnly = false } = {}) {
    resume();
    if (controller.signal.aborted || !card?.id) return;
    let entry = load(card.id);
    if (entry) {
      const upgrade = entry.textOnly && !textOnly;
      const retry = !textOnly && entry.status === "fallback" && entry.prompt && entry.retryAfter <= Date.now() && ctx.holoCards?.available();
      if (!upgrade && !retry) return lookup(card.id);
      entry.card = take(card, cardFields);
      entry.textOnly = false;
      entry.idle = idle;
      entry.status = "pending";
    } else {
      entry = { card: take(card, cardFields), status: "pending", idle, textOnly };
    }
    store(entry);
    if (active !== card.id) schedule(card.id, entry);
    start();
    return lookup(card.id);
  }
  async function banter(card, { phase, won, battleId } = {}) {
    const fallback = lookup(card.id)?.quote || card.quote;
    try {
      const profile = profileFor(ctx, card);
      if (!profile.persona || !ctx.llm) return fallback;
      const turnData = phase === "before" ? `以「${card.name}」的形态刚刚上场。` : `「${card.name}」刚刚${won ? "赢下" : "结束"}了这场闪卡对决。`;
      const line = clip(await ctx.llm.complete(
        {
          scope: "arena-banter",
          rules: BANTER_RULES,
          worldScope: "interaction",
          characterName: card.characterName,
          personas: [profile.persona],
          turnData,
          scanData: [profile.persona, turnData].join("\n"),
          task: "用本人的口吻说一句此刻的赛场台词，仅输出台词正文。"
        },
        { thinkingEffort: "low", signal: AbortSignal.any([controller.signal, AbortSignal.timeout(4500)]) }
      ), 28);
      if (!line || controller.signal.aborted) return fallback;
      ctx.events?.emit("holo-banter", { battleId, phase, cardId: card.id, line });
      return line;
    } catch {
      return fallback;
    }
  }
  return {
    resume,
    queue,
    lookup,
    banter,
    tray(state) {
      const ids = ledger ? ledger.tray() : [.../* @__PURE__ */ new Set([...state.tray || [], ...Object.entries(state.forge || {}).filter(([, entry]) => !entry.textOnly && entry.status === "pending").map(([id]) => id)])];
      return ids.filter((id) => !isLegacyCard(id) && Object.hasOwn(state.cards || {}, id));
    },
    seen(id, state) {
      if (!Object.hasOwn(state.cards || {}, id)) return;
      if (ledger) ledger.seen(id);
      else if (state.tray?.includes(id) && ["ready", "fallback"].includes(state.forge?.[id]?.status)) {
        update((latest) => {
          latest.tray = (latest.tray || []).filter((cardId) => cardId !== id);
        });
      }
    },
    // The collection engine decorates only revealed cards. The prebake pool stays private on the event channel.
    decorate(card) {
      if (!revealed.has(card.id)) revealed.set(card.id, publicEntry(card.id, load(card.id)));
      return { ...card, ...lookup(card.id) };
    },
    jobs: (ids) => Array.from(ids || [], (id) => lookup(id)).filter(Boolean),
    isIdle: () => !active && !waiting.size && Boolean(ctx.holoCards?.idle()),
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
var packView = ({ id, seriesId, kind }) => ({ id, seriesId, kind });
function register(ctx) {
  let resumed = false;
  let cachedCatalog, rosterVersion, activeCount;
  function buildCatalog2(state) {
    if (!cachedCatalog || rosterVersion !== state.rosterVersion) {
      cachedCatalog = buildCatalog(state);
      rosterVersion = state.rosterVersion;
      activeCount = 0;
      for (const card of cachedCatalog.values()) if (!card.retired) activeCount++;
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
  const forge = createForge(ctx, { sessionId: SESSION_ID, read, update });
  const dealPack = (state, seriesId, kind) => rollPack(
    state,
    buildCatalog2(state),
    seriesId,
    kind,
    Math.random,
    (id) => forge.lookup(id)?.artStatus === "ready"
  );
  const queuePack = (pack, catalog, state) => {
    if (pack.refineId && !state.cards[pack.refineId]) forge.queue(catalog.get(pack.refineId));
    for (const id of new Set(pack.cardIds)) {
      if (id !== pack.refineId && !state.cards[id]) forge.queue(catalog.get(id), { textOnly: true });
    }
  };
  function ensure(refresh = false) {
    let state = read();
    let starterPacks = [];
    if (!state || refresh || !resumed || !state.starterGranted) {
      const rows = ctx.holoCards?.roster?.() || [];
      const next = state || initialState();
      const changed = syncRoster(next, rows);
      if (changed && next.pool.length) {
        const catalog = buildCatalog2(next);
        next.pool = next.pool.filter((id) => catalog.get(id)?.retired === false);
      }
      const grantStarter = !next.starterGranted && next.roster.some((actor) => actor.active);
      if (grantStarter) {
        starterPacks = [1, 2, 3].map((series) => dealPack(next, series, "starter"));
        next.packs.push(...starterPacks);
        next.starterGranted = true;
      }
      if (!state || grantStarter || changed) state = update((current) => Object.assign(current, next));
    }
    if (!resumed) {
      resumed = true;
      forge.resume();
      const catalog = buildCatalog2(state);
      for (const pack of [...state.packs, state.activeBattle?.drop].filter(Boolean)) queuePack(pack, catalog, state);
      for (const id of state.pool) if (catalog.has(id)) forge.queue(catalog.get(id), { idle: true });
    } else if (starterPacks.length) {
      const catalog = buildCatalog2(state);
      for (const pack of starterPacks) queuePack(pack, catalog, state);
    }
    return read();
  }
  function publicBattle(battle) {
    if (!battle) return null;
    const { drop, ...visible } = battle;
    const fighters = battle.fighters.map((card) => isLegacyCard(card.id) && card.artUrl?.startsWith("./assets/") ? { ...card, artUrl: `./assets/series-${card.seriesId}.webp` } : card);
    return { ...visible, fighters };
  }
  function view(state, catalog, id, ownedOnly = false, preview = false) {
    const card = catalog.get(id);
    if (!card || ownedOnly && !state.cards[id]) throw fault("没有找到这张闪卡", 404);
    const shown = cardView(card, state.cards[id], state.cards[id] ? forge : null);
    if (!preview) delete shown.previewUrl;
    return shown;
  }
  function revealRows(receipt, state, catalog, preview = false) {
    return receipt.rows.map(({ id, breaks, gain, dustGain }) => {
      const card = cardView(catalog.get(id), { ...state.cards[id], breaks }, forge);
      if (!preview) delete card.previewUrl;
      return { ...card, gain, dustGain };
    });
  }
  function snapshot(changedIds = null) {
    const state = read(), catalog = buildCatalog2(state);
    const ids = changedIds === null ? [...catalog.keys()].filter((id) => state.cards[id]) : [...new Set(changedIds)].filter((id) => catalog.has(id));
    const catalogCount = activeCount + (activeCount === catalog.size ? 0 : Object.keys(state.cards).filter((id) => catalog.get(id)?.retired).length);
    const lastOpen = state.lastOpen?.rows.some((row) => isLegacyCard(row.id)) ? null : state.lastOpen;
    return {
      actionToken: state.actionToken,
      wallet: { ...state.wallet },
      series: SERIES,
      pity: state.pity,
      cards: ids.map((id) => view(state, catalog, id)),
      cardsVersion: state.cardsVersion || 0,
      cardsDelta: changedIds !== null,
      catalogCount,
      hasResidents: activeCount > 0,
      packs: activeCount ? state.packs.map(packView) : [],
      team: state.team,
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
    const filtered = [...catalog.values()].filter((card) => card.seriesId === series.id && (!card.retired || state.cards[card.id]));
    const offset = Math.min(filtered.length, Math.max(0, Math.trunc(Number(req.query?.offset)) || 0));
    const limit = Math.min(96, Math.max(1, Math.trunc(Number(req.query?.limit)) || 24));
    return {
      seriesId: series.id,
      offset,
      limit,
      total: filtered.length,
      owned: filtered.filter((card) => state.cards[card.id]).length,
      cards: filtered.slice(offset, offset + limit).map((card) => view(state, catalog, card.id))
    };
  });
  get("/art", (req) => {
    const state = read(), catalog = buildCatalog2(state);
    const ids = String(req.query?.ids || "").split(",").slice(0, 100);
    return { cards: [...new Set(ids)].filter((id) => catalog.has(id) && Object.hasOwn(state.cards, id)).map((id) => view(state, catalog, id, true, true)) };
  });
  post("/art/seen", ({ cardId }) => {
    const state = read();
    if (typeof cardId === "string" && Object.hasOwn(state.cards, cardId)) forge.seen(cardId, state);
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
  post("/packs/buy", (body, present) => {
    const series = getSeries(body.seriesId);
    const { value: pack, fresh } = mutateOnce("buy", body, [series.id], (state2) => {
      buildCatalog2(state2);
      if (!activeCount) throw fault("请先在邻舍招募角色，再购入卡包", 409);
      if (state2.wallet.tickets < series.price) throw fault("赛场奖券不足，完成对决即可获得奖券", 409);
      const pack2 = dealPack(state2, series.id);
      state2.wallet.tickets -= series.price;
      state2.packs.push(pack2);
      return packView(pack2);
    });
    const state = read();
    if (fresh) queuePack(state.packs.find((item) => item.id === pack.id), buildCatalog2(state), state);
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
        const rows = pack.cardIds.map((id) => addCard(latest, catalog.get(id)));
        latest.pool = latest.pool.filter((id) => !latest.cards[id]);
        receipt = { packId, rows };
        latest.openHistory ||= [];
        if (latest.lastOpen) latest.openHistory.unshift(latest.lastOpen);
        latest.openHistory.length = Math.min(latest.openHistory.length, 16);
        latest.lastOpen = receipt;
      });
      const newIds = [...new Set(receipt.rows.filter((row) => row.gain === "new").map((row) => row.id))];
      for (const id of newIds) forge.queue(catalog.get(id), { textOnly: id !== pack.refineId });
    }
    return { state: present(receipt.rows.map((row) => row.id)), cards: revealRows(receipt, read(), catalog, true) };
  });
  for (const operation of ["craft", "coat"]) post("/cards/" + operation, (body, present) => {
    const id = body.cardId;
    const catalog = buildCatalog2(read());
    const { fresh } = mutateOnce(operation, body, [id], (state) => {
      const card = view(state, catalog, id, operation === "coat");
      if (operation === "craft" && card.owned) throw fault("这张形态已经收入卡册", 409);
      if (operation === "craft" && card.retired) throw fault("该角色已离开当前卡池", 409);
      const cost = operation === "craft" ? card.craftCost : card.coatCost;
      if (!cost) throw fault("这张卡的镀膜已经到达上限", 409);
      if (state.wallet.dust < cost) throw fault("虹彩闪粉不足，满破后的同卡会化作闪粉", 409);
      state.wallet.dust -= cost;
      if (operation === "craft") {
        addCard(state, catalog.get(id));
        state.pool = state.pool.filter((cardId) => cardId !== id);
      } else {
        state.cards[id].coating++;
        state.cardsVersion = (state.cardsVersion || 0) + 1;
      }
      return id;
    });
    if (fresh && operation === "craft" && catalog.get(id).rarity !== "N") forge.queue(catalog.get(id));
    return { state: present([id]), card: view(read(), catalog, id) };
  });
  post("/prebake", ({ seriesId }) => {
    const series = getSeries(seriesId);
    const state = read(), catalog = buildCatalog2(state);
    const reserved = state.pool.filter((id) => catalog.get(id)?.seriesId === series.id);
    if (reserved.length >= 2 || !forge.isIdle()) return { queued: false };
    const occupied = /* @__PURE__ */ new Set([...state.pool, ...state.packs.flatMap((pack) => pack.cardIds), ...state.activeBattle?.drop?.cardIds || []]);
    const candidates = [...catalog.values()].filter((card2) => !card2.retired && card2.seriesId === series.id && ["SR", "SSR", "UR"].includes(card2.rarity) && !state.cards[card2.id] && !occupied.has(card2.id));
    if (!candidates.length) return { queued: false };
    const card = candidates[Math.floor(Math.random() * candidates.length)];
    update((latest) => {
      latest.pool.push(card.id);
    });
    forge.queue(card, { idle: true });
    return { queued: true };
  });
  post("/battle/start", (body, present) => {
    const series = getSeries(body.seriesId ?? 1);
    const { value: id, fresh } = mutateOnce("battle", body, [body.mode, series.id, body.cardIds || null], (state2) => {
      if (state2.activeBattle) return state2.activeBattle.id;
      const catalog = buildCatalog2(state2), seed = randomBytes(4).readUInt32LE();
      if (!activeCount) throw fault("请先在邻舍招募角色，再开始对战", 409);
      const team = validateTeam(body.cardIds || state2.team, state2);
      const fighters = makeFighters(
        body.mode,
        team.map((id3) => view(state2, catalog, id3, true)),
        [...catalog.values()].filter((card) => !card.retired).map((card) => cardView(card, null, null)),
        seed
      );
      for (const fighter of fighters) delete fighter.previewUrl;
      const { events, result } = simulate(body.mode, fighters, seed);
      const premium = result.won && (body.mode === "royale" || result.close || state2.wallet.streak >= 1);
      const drop = dealPack(state2, series.id, premium ? "premium" : "standard");
      const id2 = randomUUID2();
      state2.activeBattle = {
        id: id2,
        seed,
        mode: body.mode,
        status: "active",
        fighters,
        events,
        result,
        drop,
        intro: fighters[0].quote,
        outro: fighters.find((card) => card.name === result.winner)?.quote || ""
      };
      return id2;
    });
    const state = read(), battle = [state.activeBattle, state.lastBattle].find((item) => item?.id === id);
    if (!battle) throw fault("这场对决已结算并归档", 409);
    if (fresh && battle.drop) {
      queuePack(battle.drop, buildCatalog2(state), state);
      forge.banter(battle.fighters[0], { battleId: id, phase: "before" }).catch(() => {
      });
    }
    return { state: present(), battle: publicBattle(battle) };
  });
  post("/battle/settle", ({ battleId }, present) => {
    let battle = read().lastBattle;
    if (!battle || battle.id !== battleId) {
      update((state) => {
        battle = state.activeBattle;
        if (!battle || battle.id !== battleId) throw fault("没有找到待结算的对决", 404);
        const { result, drop } = battle;
        const tickets = (result.won ? 16 : 7) + Math.min(20, Math.floor(result.score / 12));
        state.wallet.tickets += tickets;
        state.wallet.streak = result.won ? state.wallet.streak + 1 : 0;
        for (const career of result.careers) {
          state.cards[career.id].wins += career.wins;
          state.cards[career.id].kills += career.kills;
        }
        state.cardsVersion = (state.cardsVersion || 0) + 1;
        state.packs.push(drop);
        battle.reward = { tickets, pack: packView(drop) };
        battle.status = "settled";
        delete battle.drop;
        state.lastBattle = battle;
        state.activeBattle = null;
      });
      const winner = battle.fighters.find((card) => card.name === battle.result.winner) || battle.fighters[0];
      forge.banter(winner, { battleId, phase: "after", won: battle.result.won }).catch(() => {
      });
    }
    return { state: present(battle.result.careers.map((career) => career.id)), battle: publicBattle(battle), reward: battle.reward };
  });
  return { onUnload: () => forge.dispose() };
}
export {
  register as default
};
