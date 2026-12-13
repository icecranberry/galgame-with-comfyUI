import { isLegacyCard, needsGeneratedArt } from './collection.mjs';
import { classNames } from '../classes.mjs';

const CONCEPTS = ['动作最有张力的一瞬', '有前因后果的电影镜头', '把角色的标志物化成视觉隐喻', '流露真实情绪的日常瞬间', '打破现实规律的幻想', '用意外的视角重新认识角色'];

const CAST_RULES = String.raw`你是《嘶啦！闪卡对决》的日系游戏主视觉插画师。为一张值得收藏的竖版卡写英文原画描述。缩到卡牌大小，仍要一眼认出主角，看懂此刻的情绪，记住一个独属于这个角色的画面。

【构思】在心中从六个方向各想一个不同的瞬间：${CONCEPTS.join('、')}。改变事件、姿态和镜头，避免只换颜色或道具。优先满足用户要求、系列主题、卡型和已完成图层，选最贴合角色、轮廓最清楚、最有感染力的一案。只描绘选中的瞬间，不输出过程、候选或拼图。职阶与技能仅供联想，可以完全不画战斗或装备，禁止把结算文字或数值画上去。

【辨识度】人物字段用角色资料里的 Name \(Series\) 开头，沿用已有英文身份标签和拼写，JSON 字符串中用双反斜杠保留转义。原创或作品未知时只用英文名或罗马字，不编造 IP。紧接着点出少数关键特征，保留年龄感、发型轮廓、瞳色、标志配饰和主色。第一型保持原设服装。换装时以本次卡型为准，保留指定英文服装短语，将中文要求转化为具体剪裁、材质与配色。让服装参与动作，避免罗列全身装备。

【画面】用自然英文描述一个可见的瞬间。由情绪决定景别与视角，视线、姿态与发丝或衣摆的走向共同引向一个焦点。手势简洁，交代手与物体的接触，避免遮脸。选有来源的主光，让它的颜色落在眼睛、头发和衣料上，用冷暖或明暗分出层次。写出精准线稿、丰富赛璐璐明暗与轮廓反光。单一主角占画面大部，脸和眼睛清楚、在上三分之一附近，发梢与头饰完整入镜，头顶有余量。上方两角和下四分之一安静，关键动作避开排版区。画面无文字、标志、水印、边框或界面。示例只示范写法，切勿套用示例的角色、道具或构图。`;

const OUTPUT_RULE = '【输出格式】只返回一个合法 JSON 对象。严格使用本档示例的全部字段，禁止额外字段、代码围栏、解释或其他文字。每个字段为 30–220 词、最多 1800 字符的单段英文字符串。';
const CUTOUT_RULE = '白底人物须明确写出 large isolated character cutout on pure white，轮廓分明、发丝边缘干净，无场景、地面、背板、投影或漂浮杂点。明暗、反光与色彩只落在主体上。';
const SINGLE_IMAGE_OUTPUT = `${OUTPUT_RULE}
imagePrompt 是唯一字段。只采用本次稀有度的规格。
- N 白底近景。用一个微表情、眼神或轻微转头体现性格，简洁干净，保留最醒目的轮廓。
- R 白底半身。用一个生活化动作或与一件随身物的小互动讲出性格，让眼神有落点。
- SR 白底大半身。用鲜明的动态轮廓、姿势与衣料走势表现张力，可用一处贴近主体的标志性效果。
以上三档共用白底要求。环境或系列氛围转为服饰、动作和反射色。${CUTOUT_RULE}
- SSR 单人全幅场景插画。让角色与环境共同构成一个事件。用近处的形状引导视线，中景放大人物，远景交代空间与光源。环境铺满四边，底部自然压暗。明确写出 full bleed environment、上方清晰的脸、头顶留白和安静的下四分之一，禁止白底、分屏或画框。

完整示例（SSR）：
{"imagePrompt":"Mara Vale, copper braid, gray eyes, a brass swallow pin on an indigo coat. The last train has just left. Seen from inside the carriage, she runs alongside the rain-streaked window, breaking into a breathless smile as her raised palm nearly touches the glass. Her braid and coat stream back along the curve of the platform. A passing amber lamp catches her eyes and the wet brass pin against deep teal evening haze. Blurred droplets lead past her face toward distant rails. Intimate vertical portrait, clear face in the upper third, all hair in frame with room above. Full bleed environment to every edge, quiet dark lower quarter. Fine anime linework, layered cel shading, warm rim light, no text or borders."}

完整示例（R）：
{"imagePrompt":"Ivo Reed, dark curls, green eyes and round glasses. He suppresses a laugh as he peers over a folded letter held against his red sweater. Soft window light grazes his curls and bounces off the paper onto his chin. Waist up, clear eyes, full hair in frame with space above. Precise lines and rich cel shading. Large isolated character cutout on pure white, no scenery, cast shadow or text."}`;

const LAYERED_IMAGE_OUTPUT = `${OUTPUT_RULE}
UR 用同一瞬间设计两张可独立使用的素材。两段分别写明相同的机位、光源方向、主色和运动方向，不能用“同上”代替。只重做一层时原样返回已完成的另一段，按已有构图配合。
- imagePrompt 写白底人物。让角色独有的意象与姿态组成强烈的大轮廓，可让一件标志物沿动作形成局部前景。材质、边缘光与反射光细腻，意象靠近人物、边界清楚，脱离背景也能独立成立。${CUTOUT_RULE}
- subjectPrompt 写铺满四边的无人环境。用远景和两侧景物呼应意象，中央留给人物，底部安静偏暗。禁止人物、姓名、IP 标签、人影、人物倒影或重复绘制前景道具。

完整示例（UR）：
{"imagePrompt":"Neri, short ink blue hair, amber eyes and pearl earrings. A sudden gust lifts her ivory sleeves as she turns to follow a single long translucent silk carp curling up around her from left to right. Her delighted eyes meet its golden eye. Low angle, warm lantern light from the lower left glows through the fins and reflects on her cheeks against cool indigo folds. Precise anime linework, luminous rim light, layered cel shading. Large isolated character cutout on pure white, face high in frame, hair fully visible with space above, no scenery, cast shadows or text.","subjectPrompt":"An empty riverside festival at blue hour, seen from a low angle. Amber lanterns at the lower left cast warm light across deep indigo roof tiles. Long pennants along the outer eaves stream from left to right toward distant misty hills. Full bleed vertical anime environment, softly lit open center, quiet dark lower quarter, no figures, silhouettes or text."}`;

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
  return words && words.length >= 30 && words.length <= 220 && text.length <= 1800 && !/[\u3400-\u9fff]/u.test(text);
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
    `仅供灵感，允许略过：${classNames[card.classId] || card.classId}，技能「${card.skillName || ''}」。`,
  ].filter(Boolean).join('\n');
  // Pick once per brief so a format retry keeps the same direction and the shared rules stay cacheable.
  const hasDirection = requirements.subject || (layered && (requirements.background || requirements.currentSubject || requirements.currentBackground));
  const customTask = [
    hasDirection ? '' : `若多个构思同样合适，本次可优先考虑「${CONCEPTS[Math.floor(Math.random() * CONCEPTS.length)]}」。`,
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
  const portrait = `${appearance}${wearing}. Large vertical portrait, clear eyes in the upper third, all hair in frame with room above. Fine anime linework, rich cel shading, luminous rim light.`;
  const cutout = 'Isolated on pure white, crisp contours, no scenery, cast shadow or text.';
  const poses = {
    N: 'Close portrait, a hint of recognition in the eyes, gentle side light across the cheek.',
    R: 'Waist up, turning toward a familiar voice with a half smile, warm light catching the eyes.',
    SR: 'A sudden turn into the wind, a sweeping diagonal silhouette traced by a narrow arc of amber light.',
  };
  if (usesCutout(card.rarity)) return { prompt: `${portrait} ${poses[card.rarity]} ${cutout}` };
  const setting = SERIES_LOOK[(card.seriesId - 1) % SERIES_LOOK.length] || SERIES_LOOK[0];
  const lighting = 'Slight low angle, amber backlight from the upper right, cool reflected light from below.';
  if (card.rarity === 'UR') return {
    prompt: `Empty panoramic view of ${setting}. ${lighting} Full bleed vertical anime environment, open center, subdued dark lower quarter, no people, silhouettes, reflections of people or text.`,
    subjectPrompt: `${portrait} Suspended mid-turn, eyes following a single translucent ribbon of light curling around the shoulders and lifting toward the upper right. ${lighting} ${cutout}`,
  };
  return { prompt: `${portrait} A fleeting glance back in ${setting}. A gust sweeps across the foreground and lifts strands of hair into the light. ${lighting} Deep atmospheric perspective, full bleed environment to all edges, quiet dark lower quarter, no text or borders.` };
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
