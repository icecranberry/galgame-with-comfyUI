import { isLegacyCard, needsGeneratedArt } from './collection.mjs';
import { classNames } from '../classes.mjs';

const CAST_RULES = String.raw`你是《嘶啦！闪卡对决》的卡面插画师。为本次卡牌写英文原画描述。原画以角色为视觉主体，采用竖幅日系潮流丝网印刷风格、利落墨线、分色硬光和局部网点。面部靠上，两角和底部留出排印空间，画面禁止出现文字、卡框和数值。

【人物提示词】凡是有人物的英文段落，第一句必须以该角色的 IP 标签 Name \(Series\) 开头。姓名和原作取自角色资料，已有英文身份标签时沿用其中的姓名和作品拼写，保留作品括号的反斜杠转义。标签必须实际写进生图字段。原创角色或资料未提供作品时，以角色英文名或罗马字姓名开头，省略作品括号，禁止杜撰 IP 或沿用示例的角色。身份之后，用完整句子依次写辨识度高的五官、瞳色、头发与标志物，本卡的服装与配饰，表情、动作与重心，最后写镜头和光线。

【服装与动作】根据角色和本次卡型设计画面，有指定系列主题时融入主题。卡型服装优先于冲突的原设服装，保留角色面容、发型与身份特征。围绕指定的卡型风格自由设计，结合角色气质与职阶自行丰富配色、剪裁与配饰变化以避免同质化；有英文风格要求时保留该短语并在此基础上延展具体服饰，中文自定义卡型转写成具体英文画面。自定义卡型只决定美术，职阶与技能效果以本轮资料为准。SSR 和 UR 定格一个能看出职阶和技能的战斗动作，用视线、肩腰转动、手势与步法表现重心，加入贴合角色的少量道具或局部特效。优先用平视正面或四分之三视角，保持适度透视，确保脸和手势清楚。

【素材规格】白底立绘在身份标签后明确写纯白空景，结尾确认纯白留白、无景物和无投影。英文描述只写可见画面，不加标题、列表或中文。同一段内写清人物、服饰、动作与画面中其他元素的关系。`;

const OUTPUT_RULE = '【输出格式】只返回一个合法 JSON 对象，顶层使用 {}，严格使用本档示例的字段和结构。所有指定字段必填，禁止额外字段、代码围栏、解释或其他文字。每个字段为 30–160 词、最多 1800 字符的单段英文字符串。';
const SINGLE_IMAGE_OUTPUT = `${OUTPUT_RULE}
- imagePrompt 为唯一字段。SSR 写人物与场景同框的完整战斗插画，用简洁的地点、光色与纵深托出人物。N、R、SR 写单人白底立绘。

完整示例（SSR）：
{"imagePrompt":"Mara Vale has copper hair in a braid, gray eyes and a brass star pin. She lunges down the rain slick steps of an empty station, her indigo coat sweeping sideways as she drives a short spear into a bright arc. A warm overhead lamp illuminates her face against the receding blue platforms."}

完整示例（N、R、SR）：
{"imagePrompt":"Mara Vale stands against a pure white background, with copper hair in a braid, gray eyes and a brass star pin. She wears an indigo travel coat and carries a folded map at her hip. Shown from the front in soft light, isolated on pure white without scenery or cast shadows."}`;

const LAYERED_IMAGE_OUTPUT = `${OUTPUT_RULE}
- imagePrompt 写单人白底立绘，包含服装、战斗动作、随身道具与贴身特效。
- subjectPrompt 写与立绘匹配的独立无人背景，描述环境、光线和少量环境道具。画面中央留出人物空间，禁止写入角色、角色标签、剪影或人的倒影。
- 两层保持相同镜头和光向。单独重做一层时，原样返回另一层的已有描述，仅改动目标层，并匹配已有素材的镜头和光向。

完整示例（UR）：
{"imagePrompt":"Mara Vale stands against a pure white background, with copper hair in a braid, gray eyes and a brass star pin. In an indigo coat over silver armor, she pivots on her rear foot and cuts a tight amber arc with her spear. An eye level three quarter view and hard light from the upper right show her face and grip. Isolated on pure white without scenery or cast shadows.","subjectPrompt":"An empty hilltop colonnade under a violet twilight sky, seen at eye level from a three quarter angle. Broken pale arches and drifting blue motes frame an open center, with distant mountains in cool haze and a clean band of amber light entering from the upper right. The stone steps are empty."}`;

const SERIES_LOOK = [
  'a sunlit elevated city crossing, acid-lime reflected light on wet concrete and wind-blown paper tickets',
  'an editorial fashion stage with chrome reflectors, crimson silk in motion and vermilion confetti',
  'a rain-dark alloy workshop with exposed titanium frames, hard electric-cyan light and welding sparks',
  'a faceted black-glass mirror installation where magenta and prismatic edge light refract through smoky quartz',
];
export const COSTUME = {
  第一型: "the character's own default appearance",
  日常型: 'relaxed everyday wear with a daily accessory',
  学徒型: 'academy apprentice uniform with a student crest',
  社团型: 'after-school club sportswear with a club emblem',
  便装型: 'off-duty streetwear layers and casual sneakers',
  睡衣型: 'silky off-shoulder sleepwear with delicate lace trim',
  温泉型: 'loosely draped spa robe and bathhouse towel wrap',
  应援型: 'cropped athletic cheerleader outfit with pleated mini skirt',
  炎夏型: 'summer beachwear with a breezy resort cover-up',
  新春型: 'festive new year traditional attire with auspicious motifs',
  圣夜型: 'festive winter holiday coat with plush fur trim',
  华宴型: 'formal gala evening attire with refined jewelry',
  花嫁型: 'ceremonial white wedding attire with floral accents',
  女仆型: 'frilly maid attire with lace apron and thigh-high stockings',
  旗袍型: 'form-fitting high-slit qipao with cutout accents',
  侍从型: 'heraldic squire attire with light armor and buckler',
  武装型: 'engraved knight plate armor with open-faced headgear',
  异界型: 'exotic otherworldly traveler attire with arcane sigils',
  机能型: 'urban tactical techwear with modular straps and gear',
  怪盗型: 'sleek phantom-thief attire with flowing cape and tilted hat',
  狂战型: 'wild strapped leather battle gear with exposed midriff',
  幻装型: 'ethereal translucent fantasy robes with prismatic accents',
  暗堕型: 'revealing dark corrupted battlewear with strap cutouts and glowing fissures',
  乖离型: 'asymmetrical dual-polarity armor with floating prism shards',
  终焉型: 'apocalyptic sovereign cloak and dark crowned regalia',
  魅魔型: 'revealing cutout succubus corset with garter stockings, horns, and bat wings',
  修女型: 'ornate nun habit with sheer veil, high slit, and rosary',
};
const cardFields = ['id', 'characterId', 'characterName', 'seriesId', 'formPrefix', 'formDescription', 'rarity', 'name', 'classId', 'skillName', 'skillEffect', 'cutoutUrl', 'seriesTheme', 'authored'];
const take = (value, fields) => Object.fromEntries(fields.map(key => [key, value[key]]));
const usesCutout = rank => ['N', 'R', 'SR'].includes(rank);
const isDefaultForm = card => card.formPrefix === '第一型';
const presetOutfit = card => card.formDescription || isDefaultForm(card) ? '' : COSTUME[card.formPrefix];
export const REDRAW_COST = 50;
const PREVIOUS_REDRAW_COST = 100;

function profileFor(ctx, card) {
  return Number.isSafeInteger(card.characterId) ? ctx.holoCards?.profile(card.characterId) || {} : {};
}

function validPrompt(text) {
  const words = typeof text === 'string' && text.match(/[a-z]+/gi);
  return words && words.length >= 30 && words.length <= 160 && text.length <= 1800 && !/[\u3400-\u9fff]/u.test(text);
}

function readEtching(raw, card) {
  const value = JSON.parse(raw);
  if (!value || typeof value !== 'object' || Array.isArray(value) ||
      Object.keys(value).some(key => key !== 'imagePrompt' && key !== 'subjectPrompt')) return null;
  const { imagePrompt, subjectPrompt = '' } = value;
  const layered = card.rarity === 'UR';
  if (!validPrompt(imagePrompt) || (layered ? !validPrompt(subjectPrompt) : subjectPrompt !== '')) return null;
  // The forge ledger still stores the UR background in prompt and the cutout in subjectPrompt.
  return layered ? { prompt: subjectPrompt, subjectPrompt: imagePrompt } : { prompt: imagePrompt, subjectPrompt };
}

export async function etch(ctx, card, profile, signal, requirements = {}) {
  const outfit = presetOutfit(card) || (!isDefaultForm(card) && !card.seriesTheme ? card.formPrefix : '');
  const layered = card.rarity === 'UR';
  const rules = `${CAST_RULES}\n\n${layered ? LAYERED_IMAGE_OUTPUT : SINGLE_IMAGE_OUTPUT}`;
  const turnData = [
    `角色「${card.characterName}」，卡名「${card.name}」，稀有度 ${card.rarity}。`,
    card.seriesTheme ? `用户指定系列主题：${card.seriesTheme}` : '',
    `卡型「${card.formPrefix}」。${card.formDescription ? `用户自定义卡型描述：${card.formDescription}` : isDefaultForm(card) ? `卡型风格要求：${COSTUME[card.formPrefix]}（请直接使用角色自己的默认外观与原设服装，不额外换装）。` : outfit ? `卡型风格要求：${outfit}` : '服装由本次系列主题决定，省略默认卡型服装。'}`,
    `职阶为${classNames[card.classId]}（${card.classId}），技能「${card.skillName || ''}」的实际结算效果为「${card.skillEffect}」。`,
  ].filter(Boolean).join('\n');
  const customTask = [
    requirements.subject ? `用户对${card.rarity === 'SSR' ? '插画' : '立绘'}的额外要求：${requirements.subject}。请落实到 imagePrompt。` : '',
    layered && requirements.background ? `用户对背景的额外要求：${requirements.background}。请落实到 subjectPrompt。` : '',
    layered && requirements.currentSubject ? `已完成的人物层描述：${requirements.currentSubject}。请在 imagePrompt 原样返回，本次只重做背景。` : '',
    layered && requirements.currentBackground ? `已完成的背景层描述：${requirements.currentBackground}。请在 subjectPrompt 原样返回，本次只重做立绘。` : '',
    `为「${card.name}」按 ${card.rarity} 的素材规格交付英文原画描述，按约定 JSON 返回。`,
  ].filter(Boolean).join('\n');
  const persona = profile.persona || card.characterName;
  // low: only illustration descriptions; combat mechanics are predetermined.
  const raw = await ctx.llm.complete({ scope: 'card-forge', rules, worldScope: 'photo',
    personas: [persona], characterName: card.characterName, turnData, scanData: [persona, turnData].join('\n'),
    task: customTask },
  { responseFormat: 'json', thinkingEffort: 'low', signal, retry: {
    accepts: text => { try { return Boolean(readEtching(text, card)); } catch { return false; } },
    taskSuffix: '\n请按素材规格、字段类型和长度约束修正上一份结果。',
  } });
  return readEtching(raw, card);
}

function fallbackBrief(card, appearance) {
  if (card.seriesTheme || card.formDescription) return {}
  if (!appearance || !/[a-z]{3}/i.test(appearance) || /[\u3400-\u9fff]/u.test(appearance)) return {};
  const outfit = isDefaultForm(card) ? '' : COSTUME[card.formPrefix] || 'a costume matching the series';
  const wearing = outfit ? ` wearing ${outfit}` : '';
  const subject = `Single portrait of ${appearance}${wearing}, dynamic three-quarter pose, clean anime screenprint, precise contours, warm side lighting, isolated on pure white, no cast shadow, objects or lettering.`;
  const setting = card.seriesTheme === '' ? 'a quiet arena with scenery suited to the card form' : SERIES_LOOK[(card.seriesId - 1) % 4];
  if (usesCutout(card.rarity)) return { prompt: subject };
  const combatPose = 'Eye-level three-quarter view with natural perspective. The lead foot plants in a low fighting stance, shoulders turning as one forearm sweeps up to parry. Signature accessories swing with the turn; a short arc of light follows the blocking arm.';
  if (card.rarity === 'UR') return {
    prompt: `An unoccupied environment set in ${setting}. Eye-level cinematic illustration, warm side lighting from the right, open center, no people, portraits, silhouettes or letters.`,
    subjectPrompt: `Single figure, ${appearance}${wearing}. ${combatPose} Clean anime screenprint, crisp ink contours, warm light from the right, isolated on pure white without scenery, cast shadows or lettering.`,
  };
  return { prompt: `Illustration of ${appearance}${wearing} in ${setting}. ${combatPose} Nearby props scatter from the impact, layered cinematic depth, detailed anime screenprint, warm rim lighting, full bleed, no letters or borders.` };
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
  function publish(id, extra, paidRedraw = false) {
    if (revealed.has(id) || redraws.has(id) || paidRedraw) {
      ctx.events?.emit('holo-forge', versionPrintAssets({ ...lookup(id), ...extra }));
    }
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
          brief = await etch(ctx, card, profile, AbortSignal.any([signal, AbortSignal.timeout(120000)]));
        } catch { signal.throwIfAborted(); }
      }
      Object.assign(entry, brief || fallbackBrief(card, profile.appearance), { briefLayout: layout });
      store(entry);
    }
    if (!entry.prompt || (layout === 'layered' && !entry.subjectPrompt)) return;
    async function render(part, prompt) {
      const cached = ctx.holoCards.cached(card.id, part, entry.version);
      if (cached) return cached;
      const outfit = presetOutfit(card);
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
        const previous = entry ? { ...take(entry, ['url', 'subjectUrl', 'layout', 'version']),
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
      publish(id, request && entry.failedRedraw ? { tickets: read().wallet.tickets } : undefined, Boolean(request));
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
      if (failed) state.wallet.tickets += state.redrawCosts?.[id] ?? PREVIOUS_REDRAW_COST;
      delete state.redraws[id];
      if (state.redrawCosts) delete state.redrawCosts[id];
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
    publish(id);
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
    installPrint(entry) {
      store(entry);
      onPrintReady?.(entry.card.id);
    },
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
