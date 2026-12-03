import { isLegacyCard } from './collection.mjs';

const CAST_RULES = `你是《嘶啦！闪卡对决》的卡面插画师与刻字师。设计一张真实存在于该人物世界中的限定闪卡。认真读人物资料，保留本人姓名、五官、发型、瞳色和标志物。为本弹另行设计服饰、动作、机位、照明与背景。请把日系潮流丝网印刷的利落墨线、分色硬光、局部网点与斜向动势写入英文原画描述。系列印色取自酸绿、朱红、电光青或棱镜洋红，保留人物固有配色。主角在竖图上半部清晰可辨，画面有前后层次。画面不印文字、边框或数值。
只返回一个合法 JSON 对象，顶层使用 {}。所有字段必填，严格按示例结构，禁止额外字段、代码围栏、解释或其他文字。
{"name":"炎夏型·林澄","classId":"caster","skillName":"汽水彗星","skillEffect":"造成155%伤害，附加两次灼烧","skillType":"burn","multiplier":1.55,"quote":"这瓶汽水，可要接稳啦。","bio":"送信人沿着屋脊追赶日落。迟到的夏天藏在她摇晃的汽水瓶里。","imagePrompt":"A teal-haired courier with a mustard scarf vaults over the rail of a seaside rooftop, a glass soda bottle flashing like a comet in the afternoon sun. Low-angle three-quarter portrait, salt spray, hard cobalt shadows and fine saffron rim light, highly detailed painted anime key visual."}
name 是任务指定的完整冠名，不改字。classId 是任务指定的 saber、caster、shielder、ranger、ex 之一。skillName 是 2–12 字的专属宝具名。skillEffect 是 1–36 字的简体中文效果，准确改写本轮给定规则，保留全部数字。skillType 只使用给定的 strike（斩击）、burn（灼烧）、shield（护盾）、combo（追击）或 drain（汲取）。multiplier 是本轮指定的数值倍率。quote 是 1–28 字的角色口语登场台词。bio 是 1–2 句、最多 80 字的形态小传。imagePrompt 为 30–160 个英文词的精绘提示词，写主体识别特征、服饰、构图、动作、质地和现场光线，禁止要求把卡框或字印在画上。`;

const BANTER_RULES = `以卡中人物的口吻说一句赛场短台词，体现这次形态的性格和正在发生的事情。只返回一句简体中文对话，1–28 字，无引号，无舞台说明。`;
const SERIES_LOOK = [
  'a sunlit elevated city crossing, acid-lime reflected light on wet concrete and wind-blown paper tickets',
  'an editorial fashion stage with chrome reflectors, crimson silk in motion and vermilion confetti',
  'a rain-dark alloy workshop with exposed titanium frames, hard electric-cyan light and welding sparks',
  'a faceted black-glass mirror installation where magenta and prismatic edge light refract through smoky quartz',
];
const clip = (value, limit) => typeof value === 'string' ? [...value.trim()].slice(0, limit).join('') : '';
const publicMeta = ['name', 'classId', 'skillName', 'skillEffect', 'skillType', 'multiplier', 'quote', 'bio'];
const cardFields = ['id', 'characterId', 'characterName', 'seriesId', 'seriesName', 'formPrefix', 'rarity', ...publicMeta];
const take = (value, fields) => Object.fromEntries(fields.map(key => [key, value[key]]));

function profileFor(ctx, card) {
  return Number.isSafeInteger(card.characterId) ? ctx.holoCards?.profile(card.characterId) || {} : {};
}

function readEtching(raw, card) {
  const value = JSON.parse(raw);
  if (!value || Array.isArray(value) || typeof value !== 'object' ||
      value.name !== card.name || value.classId !== card.classId || value.skillType !== card.skillType || value.multiplier !== card.multiplier) return null;
  const limits = { skillName: 12, skillEffect: 36, quote: 28, bio: 80, imagePrompt: 1800 };
  for (const [key, limit] of Object.entries(limits)) {
    if (!value[key] || value[key] !== clip(value[key], limit)) return null;
  }
  const words = value.imagePrompt.match(/[a-z]+/gi) || [];
  if (words.length < 30 || words.length > 160 || /[\u3400-\u9fff]/u.test(value.imagePrompt)) return null;
  // Keep the printed rule consistent with the engine even if the writer invents a status or a magnitude.
  return { meta: take(value, ['skillName', 'quote', 'bio']), prompt: value.imagePrompt };
}

async function etch(ctx, card, profile, signal) {
  const turnData = `收藏弹为《${card.seriesName}》，稀有度为 ${card.rarity}，形态前缀为「${card.formPrefix}」。角色为${card.characterName}，本卡全名「${card.name}」。职阶 ${card.classId}，固有宝具类型 ${card.skillType}，倍率 ${card.multiplier}。实际结算效果为「${card.skillEffect}」。`;
  const persona = profile.persona || card.characterName;
  // low: a single card's voice and illustration, with all game mechanics already determined.
  const raw = await ctx.llm.complete({ scope: 'card-forge', rules: CAST_RULES, worldScope: 'photo',
    personas: [persona], characterName: card.characterName, turnData, scanData: [persona, turnData].join('\n'),
    task: `为「${card.name}」制作本弹的宝具铭文、小传、登场台词及英文原画描述。使用指定姓名、职阶、规则和倍率，依照格式仅交付一个 JSON 对象。` },
  { responseFormat: 'json', thinkingEffort: 'low', signal, retry: {
    accepts: text => { try { return Boolean(readEtching(text, card)); } catch { return false; } },
    taskSuffix: '\n请重新检查字段、指定的完整冠名、职阶、倍率与字数，只输出能直接解析的完整 JSON 对象。',
  } });
  return readEtching(raw, card);
}

function fallbackPrompt(card, appearance) {
  // The collection already has the resident's published portrait. Never replace it with an invented stranger.
  if (!appearance || !/[a-z]{3}/i.test(appearance) || /[\u3400-\u9fff]/u.test(appearance)) return '';
  return `Portrait of ${appearance}. Setting: ${SERIES_LOOK[card.seriesId - 1]}. Japanese collectible street-print illustration, incisive ink contours, layered spot colors, crisp halftone shadows and diagonal movement. A single expressive subject in motion with a clear face in the upper half, full bleed. No typography or frames.`.slice(0, 6400);
}

export function createForge(ctx, { read, update }) {
  const ledger = ctx.holoCards?.ledger;
  const entries = new Map();
  const revealed = new Map();
  const live = new Map();
  const controller = new AbortController();
  const waiting = new Map();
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
    return { ...entry.meta, cardId: id, artJobId: id,
      artStatus: entry.textOnly ? 'fallback' : entry.status,
      artProgress: entry.status === 'ready' ? 1 : 0,
      ...(entry.url && { artUrl: entry.url }) };
  }
  function lookup(id) {
    const view = revealed.has(id) ? revealed.get(id) : publicEntry(id, load(id));
    return view && { ...view, ...live.get(id) };
  }
  function publish(id) {
    if (revealed.has(id)) ctx.events?.emit('holo-forge', lookup(id));
  }
  function store(entry) {
    if (ledger) ledger.save(entry);
    else update(state => {
      const id = entry.card.id, previous = state.forge?.[id];
      if (!entry.textOnly && entry.status !== 'pending' && previous?.status === 'pending' &&
          !previous.textOnly && Object.hasOwn(state.cards || {}, id)) {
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
          etched = await etch(ctx, card, profile, AbortSignal.any([signal, AbortSignal.timeout(22000)]));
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
        signal: AbortSignal.any([signal, AbortSignal.timeout(240000)]),
        onSubmitted(remote) {
          if (!signal.aborted) { entry.remote = remote; store(entry); }
        },
        onProgress(event) {
          if (Number.isFinite(event.progress)) {
            const pct = 0.16 + Math.min(1, Math.max(0, event.progress)) * 0.81;
            if (pct > (live.get(card.id)?.artProgress || 0) + 0.025) progress(card.id, { artProgress: pct });
          }
        },
        onPreview: previewUrl => progress(card.id, { previewUrl }),
      });
      signal.throwIfAborted();
      entry.url = generated.url;
    }
  }

  async function drain() {
    while (waiting.size && !controller.signal.aborted) {
      let id, best = Infinity;
      for (const [key, priority] of waiting) {
        if (priority < best) { id = key; best = priority; }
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
        // The foil, printed rules and character art remain playable after a provider failure.
      }
      if (controller.signal.aborted) return;
      entry.status = entry.url ? 'ready' : 'fallback';
      if (entry.url) {
        delete entry.remote;
        delete entry.prompt;
      }
      // Published texture and etching suffice for a completed print. Keep the shared SQLite save compact.
      if (entry.url || entry.textOnly) {
        if (entry.card.rarity === 'N') delete entry.prompt;
        entry.card = { id };
      }
      entry.retryAfter = Date.now() + 5 * 60000;
      live.delete(id);
      store(entry);
      publish(id);
      active = null;
      activeEntry = null;
    }
  }
  function start() {
    if (worker || controller.signal.aborted || !waiting.size) return;
    worker = Promise.resolve().then(drain).catch(error => {
      if (!controller.signal.aborted) console.warn('[holo-card-arena] 卡面存档写入失败', error.message);
    }).finally(() => { worker = null; active = null; activeEntry = null; start(); });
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
        if (!isLegacyCard(id) && entry?.card?.id === id && entry.status === 'pending') schedule(id, entry);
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
      const retry = !textOnly && entry.status === 'fallback' && entry.prompt &&
        entry.retryAfter <= Date.now() && ctx.holoCards?.available();
      if (!upgrade && !retry) return lookup(card.id);
      entry.card = take(card, cardFields);
      entry.textOnly = false;
      entry.idle = idle;
      entry.status = 'pending';
    } else {
      entry = { card: take(card, cardFields), status: 'pending', idle, textOnly };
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
      const turnData = phase === 'before' ? `以「${card.name}」的形态刚刚上场。`
        : `「${card.name}」刚刚${won ? '赢下' : '结束'}了这场闪卡对决。`;
      // low: a single, optional spoken line. Battle playback never waits for this request.
      const line = clip(await ctx.llm.complete({ scope: 'arena-banter', rules: BANTER_RULES, worldScope: 'interaction',
        characterName: card.characterName, personas: [profile.persona], turnData, scanData: [profile.persona, turnData].join('\n'),
        task: '用本人的口吻说一句此刻的赛场台词，仅输出台词正文。' },
      { thinkingEffort: 'low', signal: AbortSignal.any([controller.signal, AbortSignal.timeout(4500)]) }), 28);
      if (!line || controller.signal.aborted) return fallback;
      ctx.events?.emit('holo-banter', { battleId, phase, cardId: card.id, line });
      return line;
    } catch { return fallback; }
  }
  return {
    resume, queue, lookup, banter,
    tray(state) {
      const ids = ledger ? ledger.tray() : [...new Set([...(state.tray || []), ...Object.entries(state.forge || {})
        .filter(([, entry]) => !entry.textOnly && entry.status === 'pending').map(([id]) => id)])];
      return ids.filter(id => !isLegacyCard(id) && Object.hasOwn(state.cards || {}, id));
    },
    seen(id, state) {
      if (!Object.hasOwn(state.cards || {}, id)) return;
      if (ledger) ledger.seen(id);
      else if (state.tray?.includes(id) && ['ready', 'fallback'].includes(state.forge?.[id]?.status)) {
        update(latest => { latest.tray = (latest.tray || []).filter(cardId => cardId !== id); });
      }
    },
    // The collection engine decorates only revealed cards. The prebake pool stays private on the event channel.
    decorate(card) {
      if (!revealed.has(card.id)) revealed.set(card.id, publicEntry(card.id, load(card.id)));
      return { ...card, ...lookup(card.id) };
    },
    jobs: ids => Array.from(ids || [], id => lookup(id)).filter(Boolean),
    isIdle: () => !active && !waiting.size && Boolean(ctx.holoCards?.idle()),
    async dispose() {
      controller.abort();
      waiting.clear();
      live.clear();
      await worker;
    },
  };
}
