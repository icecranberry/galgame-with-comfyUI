import { isLegacyCard, needsGeneratedArt } from './collection.mjs';

const CAST_RULES = `你是《嘶啦！闪卡对决》的卡面插画师。遵循人物资料中的五官、发型、瞳色和标志物，为主题弹设计服饰、动作、机位与照明。原画为竖幅日系潮流丝网印刷插画，采用利落墨线、分色硬光和局部网点，禁止画文字、卡框或数值。人物面部靠上，两角和底部留出排印空间。
SSR 和 UR 的人物必须定格在一个符合角色与职阶的战斗动作中，例如踏前格挡、侧步反击或沉身施法。让读者从人物的视线、肩腰转向、手势和前后脚的重心读出动作；双腿用于支撑、换步或低位弓步。镜头以平视的正面或四分之三视角为主，透视适度。让发梢、衣摆和标志性饰品顺着动作甩出，选一两处贴合角色的局部特效（如沿护腕展开的光弧、从指尖迸出的星芒），让脸和手势清楚可见。SSR 把这一瞬间画进场景；UR 把随身饰品和贴身特效写进白底人物层，外围留白。
只返回一个合法 JSON 对象，顶层使用 {}，严格按示例结构。所有字段必填，禁止额外字段、代码围栏、解释或其他文字。
{"quote":"这一下，我接住了。","imagePrompt":"An empty seaside rooftop seen at eye level, with distant terraced roofs, a dented chrome water tank on the far right and warning tape fluttering in warm light from the right. Leave the center open for the foreground figure; no people, silhouettes or reflections of people.","subjectPrompt":"A short-haired courier in a saffron jacket steps into a low guard, front knee bent, rear heel braced. Her eyes follow the incoming strike as she turns her shoulder and raises her forearm to parry. Her silver wrist charm swings out and a tight amber arc traces the block. Eye-level three-quarter view, warm rim light from the right, isolated on pure white without scenery or cast shadows."}
quote 是人物口吻的 1–28 字中文登场台词。imagePrompt 是 30–160 词的英文生图提示词。N、R、SR 只写单个角色在纯白无阴影背景上的主题立绘；SSR 写人物与场景同框、具备事件和纵深的完整插画；UR 只写专属无人环境与叙事道具，留出中央空间。subjectPrompt 在 UR 时为 30–160 词的单独英文人物提示词，镜头、姿态和光向须与无人场景匹配，纯白底、无景物、无投影；其他稀有度填空字符串。`;

const SERIES_LOOK = [
  'a sunlit elevated city crossing, acid-lime reflected light on wet concrete and wind-blown paper tickets',
  'an editorial fashion stage with chrome reflectors, crimson silk in motion and vermilion confetti',
  'a rain-dark alloy workshop with exposed titanium frames, hard electric-cyan light and welding sparks',
  'a faceted black-glass mirror installation where magenta and prismatic edge light refract through smoky quartz',
];
const COSTUME = {
  日常型: 'an everyday cardigan and canvas tote', 学徒型: 'a trainee apron with practice tools',
  社团型: 'a school club jacket and club pennant', 便装型: 'casual layers and walking sneakers',
  炎夏型: 'a breezy summer outfit and sun visor', 新春型: 'embroidered red festival silks and a lucky knot',
  圣夜型: 'a fur-trimmed winter cape and silver bells', 华宴型: 'formal evening wear and a crystal goblet',
  花嫁型: 'ceremonial wedding attire and a floral bouquet', 侍从型: 'a squire tabard and leather buckler',
  武装型: 'engraved plate armor and a crested helm', 异界型: 'an otherworldly mantle with a floating rune',
  机能型: 'a technical utility vest and modular holsters', 幻装型: 'iridescent spectral regalia',
  暗堕型: 'fractured dark armor with violet fissures', 乖离型: 'asymmetrical mirror armor and orbiting prisms',
  终焉型: 'an obsidian crown and an eclipse mantle',
};
const clip = (value, limit) => typeof value === 'string' ? [...value.trim()].slice(0, limit).join('') : '';
const cardFields = ['id', 'characterId', 'characterName', 'seriesId', 'formPrefix', 'rarity', 'name', 'classId', 'skillEffect', 'cutoutUrl'];
const take = (value, fields) => Object.fromEntries(fields.map(key => [key, value[key]]));
const usesCutout = rank => ['N', 'R', 'SR'].includes(rank);
export const REDRAW_COST = 100;

function profileFor(ctx, card) {
  return Number.isSafeInteger(card.characterId) ? ctx.holoCards?.profile(card.characterId) || {} : {};
}

function validPrompt(text) {
  const words = typeof text === 'string' && text.match(/[a-z]+/gi);
  return words && words.length >= 30 && words.length <= 160 && text.length <= 1800 && !/[\u3400-\u9fff]/u.test(text);
}

function readEtching(raw, card) {
  const value = JSON.parse(raw);
  if (!value || Object.keys(value).length !== 3 || !value.quote || value.quote !== clip(value.quote, 28) || !validPrompt(value.imagePrompt)) return null;
  if (card.rarity === 'UR' ? !validPrompt(value.subjectPrompt) : value.subjectPrompt !== '') return null;
  return { meta: { quote: value.quote }, prompt: value.imagePrompt, subjectPrompt: value.subjectPrompt };
}

async function etch(ctx, card, profile, signal) {
  const outfit = COSTUME[card.formPrefix] || card.formPrefix;
  const target = card.rarity === 'UR' ? 'subjectPrompt（人物层，背景层保持无人）' : 'imagePrompt';
  const turnData = `稀有度为 ${card.rarity}。角色为${card.characterName}，本卡全名「${card.name}」。本卡服装与配饰的硬性要求：${card.formPrefix}必须完整穿戴 ${outfit}。角色原设服饰与本形态冲突时，以本形态为准，保留人物五官、发型与身份特征。职阶 ${card.classId}，实际结算效果为「${card.skillEffect}」。`;
  const persona = profile.persona || card.characterName;
  const poseTask = card.rarity === 'SSR' || card.rarity === 'UR' ? '请用明确的战斗姿势表现这个角色，写出稳健步法、随身饰品与局部特效，采用适度透视。' : '';
  // low: one illustration brief and one short character line; combat mechanics are predetermined.
  const raw = await ctx.llm.complete({ scope: 'card-forge', rules: CAST_RULES, worldScope: 'photo',
    personas: [persona], characterName: card.characterName, turnData, scanData: [persona, turnData].join('\n'),
    task: `为「${card.name}」按 ${card.rarity} 的素材规格交付英文原画描述和登场台词。${poseTask}在 ${target} 中逐字写入「${outfit}」，逐件画清服装的穿着方式和配饰的位置。交付前再次核对「${card.formPrefix}」的全部指定单品，禁止遗漏、替换或沿用冲突的原装。严格返回指定 JSON 对象。` },
  { responseFormat: 'json', thinkingEffort: 'low', signal, retry: {
    accepts: text => { try { return Boolean(readEtching(text, card)); } catch { return false; } },
    taskSuffix: `\n请重新核对素材、字段和字数，并在 ${target} 中完整落实 ${outfit}，只交付完整 JSON 对象。`,
  } });
  return readEtching(raw, card);
}

function fallbackBrief(card, appearance) {
  if (!appearance || !/[a-z]{3}/i.test(appearance) || /[\u3400-\u9fff]/u.test(appearance)) return {};
  const outfit = COSTUME[card.formPrefix] || 'a costume matching the series'
  const subject = `Single portrait of ${appearance} wearing ${outfit}, dynamic three-quarter pose, clean anime screenprint, precise contours, warm side lighting, isolated on pure white, no cast shadow, objects or lettering.`;
  const setting = SERIES_LOOK[card.seriesId - 1];
  if (usesCutout(card.rarity)) return { prompt: subject };
  const combatPose = 'Eye-level three-quarter view with natural perspective. The lead foot plants in a low fighting stance, shoulders turning as one forearm sweeps up to parry. Signature accessories swing with the turn; a short arc of light follows the blocking arm.';
  if (card.rarity === 'UR') return {
    prompt: `Unoccupied ${setting}. Eye-level cinematic illustrated environment, warm side lighting from the right, open center, no people, portraits, silhouettes or letters.`,
    subjectPrompt: `Single figure, ${appearance} wearing ${outfit}. ${combatPose} Clean anime screenprint, crisp ink contours, warm light from the right, isolated on pure white without scenery, cast shadows or lettering.`,
  };
  return { prompt: `Illustration of ${appearance} wearing ${outfit} in ${setting}. ${combatPose} Nearby props scatter from the impact, layered cinematic depth, detailed anime screenprint, warm rim lighting, full bleed, no letters or borders.` };
}

export function createForge(ctx, { read, update, onPrintReady, versionPrintAssets }) {
  const ledger = ctx.holoCards?.ledger;
  const entries = new Map();
  const revealed = new Map();
  const live = new Map();
  const controller = new AbortController();
  const waiting = new Map();
  const redraws = new Map();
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
    if (entry.previous) return publicEntry(id, entry.previous);
    const view = { cardId: id, artJobId: id, artStatus: entry.textOnly ? 'fallback' : entry.status,
      artProgress: entry.status === 'ready' ? 1 : 0, redrawFailed: Boolean(entry.failedRedraw),
      artCleanupOnly: Boolean(entry.useStanding) };
    if (entry.meta?.quote) view.quote = entry.meta.quote;
    if (!entry.url) return view;
    const oldLowRank = !entry.layout && Number(id.split('-').at(-1)) <= 2;
    view.artUrl = entry.url;
    view.artLayout = entry.layout || (oldLowRank ? 'cutout' : 'scene');
    view.sceneSubjectUrl = entry.layout === 'layered' ? entry.subjectUrl : '';
    if (entry.layout === 'cutout') view.cutoutUrl = entry.url;
    return view;
  }
  function lookup(id) {
    const view = revealed.has(id) ? revealed.get(id) : publicEntry(id, load(id));
    if (redraws.has(id)) return { ...view, cardId: id, artJobId: id, artStatus: 'pending', artProgress: 0,
      ...live.get(id), redrawPending: true, redrawFailed: false, artCleanupOnly: false };
    return view && { ...view, ...live.get(id), redrawPending: false };
  }
  function finishedPrint(id) {
    const view = publicEntry(id, load(id));
    return view?.artStatus === 'ready' && view.artUrl ? view : null;
  }
  function publish(id, extra) {
    if (revealed.has(id)) ctx.events?.emit('holo-forge', versionPrintAssets({ ...lookup(id), ...extra }));
  }
  function store(entry) {
    if (ledger) ledger.save(entry);
    else update(state => {
      const id = entry.card.id, previous = state.forge?.[id];
      if (!entry.useStanding && !entry.textOnly && entry.status !== 'pending' && previous?.status === 'pending' &&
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
    if (entry.textOnly || !ctx.holoCards) return;
    if (!needsGeneratedArt(card.rarity) && !entry.version) {
      // Retire old automatic low-rarity jobs. Explicit redraws still use this path.
      entry.textOnly = true;
      return;
    }
    const layout = usesCutout(card.rarity) ? 'cutout' : card.rarity === 'UR' ? 'layered' : 'scene';
    const part = layout === 'cutout' ? 'subject' : layout === 'layered' ? 'background' : 'scene';
    const cachedArt = ctx.holoCards.cached(card.id, part, entry.version);
    if (layout === 'layered') entry.subjectUrl = ctx.holoCards.cached(card.id, 'subject', entry.version) || '';
    if (cachedArt && (layout !== 'layered' || entry.subjectUrl)) {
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
          brief = await etch(ctx, card, profile, AbortSignal.any([signal, AbortSignal.timeout(22000)]));
        } catch { signal.throwIfAborted(); }
      }
      Object.assign(entry, brief || fallbackBrief(card, profile.appearance), { briefLayout: layout });
      store(entry);
    }
    if (!entry.prompt || (layout === 'layered' && !entry.subjectPrompt)) return;
    async function render(part, prompt) {
      const cached = ctx.holoCards.cached(card.id, part, entry.version);
      if (cached) return cached;
      const outfit = COSTUME[card.formPrefix];
      if (part !== 'background' && outfit && !prompt.toLowerCase().includes(outfit)) {
        prompt += ` Required costume and accessories: ${outfit}.`;
      }
      const subjectPass = part === 'subject' && layout === 'layered';
      const generated = await ctx.holoCards.render(card, prompt, {
        signal: AbortSignal.any([signal, AbortSignal.timeout(240000)]),
        onSubmitted(remote) { if (!signal.aborted) { entry.remote = remote; store(entry); } },
        onProgress(event) {
          if (!Number.isFinite(event.progress)) return;
          const fraction = Math.min(1, Math.max(0, event.progress));
          const pct = 0.12 + 0.84 * (layout === 'layered' ? (fraction + (subjectPass ? 0 : 1)) / 2 : fraction);
          if (pct > (live.get(card.id)?.artProgress || 0) + 0.025) progress(card.id, { artProgress: pct });
        },
      }, part);
      signal.throwIfAborted();
      if (!generated?.url) throw Error('生图服务未返回卡面');
      return generated.url;
    }
    if (layout === 'layered') {
      entry.subjectUrl = await render('subject', entry.subjectPrompt);
      store(entry);
    }
    entry.url = await render(part, entry.prompt);
    entry.layout = layout;
  }

  async function drain() {
    while (waiting.size && !controller.signal.aborted) {
      let id, best = Infinity;
      for (const [key, priority] of waiting) {
        if (priority < best) { id = key; best = priority; }
        if (priority === 0) break;
      }
      waiting.delete(id);
      const request = redraws.get(id);
      let entry = load(id);
      if (request && entry?.version !== request.version) {
        // Keep displaying the last published print while the new layers are staged.
        const previous = entry ? { ...take(entry, ['url', 'subjectUrl', 'layout', 'version', 'meta']),
          card: { id }, status: entry.url ? 'ready' : 'fallback' } : { card: { id }, status: 'fallback' };
        entry = { card: take(request.card, cardFields), version: request.version, previous, status: 'pending' };
        store(entry);
      }
      if (!entry) continue;
      active = id;
      activeEntry = entry;
      try {
        await run(entry);
      } catch {
        // The foil, printed rules and character art remain playable after a provider failure.
      }
      if (controller.signal.aborted) return;
      entry.status = entry.url && entry.layout ? 'ready' : 'fallback';
      if (request && entry.status !== 'ready') {
        entry = { ...entry.previous, failedRedraw: request.version };
      } else {
        delete entry.previous;
      }
      if (entry.status === 'ready') {
        delete entry.remote;
        delete entry.prompt;
        delete entry.subjectPrompt;
      }
      // Published texture and etching suffice for a completed print. Keep the shared SQLite save compact.
      if (entry.status === 'ready' || entry.textOnly) {
        if (entry.card.rarity === 'N') delete entry.prompt;
        entry.card = { id };
      }
      entry.retryAfter = Date.now() + 5 * 60000;
      live.delete(id);
      store(entry);
      if (request) finishRedraw(id, request.version, Boolean(entry.failedRedraw));
      activeEntry = entry;
      if (entry.status === 'ready' && !entry.failedRedraw) onPrintReady?.(id);
      publish(id, request && entry.failedRedraw ? { tickets: read().wallet.tickets } : undefined);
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
    const shouldResume = (id, job) => !isLegacyCard(id) && (!job.idle || /-[0-2]$/.test(id));
    if (ledger) {
      ledger.migrate();
      for (const job of ledger.pending()) if (shouldResume(job.id, job)) schedule(job.id, job);
    } else {
      for (const [id, entry] of Object.entries(read()?.forge || {})) {
        if (entry?.card?.id === id && entry.status === 'pending' && shouldResume(id, entry)) schedule(id, entry);
      }
    }
    hydrated = true;
    start();
  }
  function finishRedraw(id, version, failed) {
    if (failed) {
      try { ctx.holoCards?.discardFailedRedraw?.(id, version); }
      catch (error) { console.warn('[holo-card-arena] 重绘残图清理失败', error.message); }
    }
    update(state => {
      if (state.redraws?.[id] !== version) return;
      delete state.redraws[id];
      if (failed) state.wallet.tickets += REDRAW_COST;
    });
    redraws.delete(id);
  }
  function redraw(card, version) {
    const id = card.id;
    const entry = load(id);
    // Recover a wallet reservation even if the process stopped just after publishing the print.
    if (entry?.failedRedraw === version || (entry?.version === version && entry.status === 'ready')) {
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
    if (active === id || redraws.has(id) || (waiting.has(id) && (idle || waiting.get(id) === 0))) return false;
    const entry = load(id) || {};
    if (entry.status === 'ready' && !entry.textOnly) return false;
    if (entry.retryAfter > Date.now() && !entry.textOnly) return false;
    Object.assign(entry, { card: take(card, cardFields), textOnly: false, idle, status: 'pending' });
    delete entry.failedRedraw;
    delete entry.useStanding;
    store(entry);
    schedule(id, entry);
    start();
    publish(id);
    return true;
  }
  return {
    resume, queue, redraw, lookup, finishedPrint,
    tray(state) {
      const ids = ledger ? ledger.tray() : [...(state.tray || []).filter(id => !state.forge?.[id]?.useStanding),
        ...Object.entries(state.forge || {}).filter(([, entry]) => !entry.useStanding && !entry.textOnly && entry.status === 'pending').map(([id]) => id)];
      return [...new Set([...ids, ...redraws.keys()])].filter(id => !isLegacyCard(id) && Object.hasOwn(state.cards || {}, id));
    },
    seen(ids, state) {
      const owned = new Set(ids.filter(id => typeof id === 'string' && Object.hasOwn(state.cards || {}, id) && !redraws.has(id)));
      if (!owned.size) return;
      if (ledger) ledger.seen([...owned]);
      else update(latest => {
        latest.tray = (latest.tray || []).filter(id => !owned.has(id) || !['ready', 'fallback'].includes(latest.forge?.[id]?.status));
      });
    },
    // Only owned cards receive live previews of the job's progress.
    decorate(card) {
      if (!revealed.has(card.id)) revealed.set(card.id, publicEntry(card.id, load(card.id)));
      return { ...card, ...lookup(card.id) };
    },
    jobs: ids => Array.from(ids || [], id => lookup(id)).filter(Boolean),
    isIdle: () => !active && !waiting.size && Boolean(ctx.holoCards?.idle?.()),
    async dispose() {
      controller.abort();
      waiting.clear();
      live.clear();
      await worker;
    },
  };
}
