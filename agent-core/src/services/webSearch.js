/** 角色资料按作品优先查智慧宫，再依次查萌娘百科主站、镜像和 Bing。 */
import { config } from '../config.js';
import { chatSync } from '../llm/llm-client.js';
import { getWebSearchDispatcher } from './webSearchTransport.js';
import { akashaWorld, fetchAkashaReference } from './akashaReference.js';
import { findBaikePortrait, findRecruitPortrait } from './recruitPortrait.js';

const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const FETCH_TIMEOUT = 5000; // 萌娘百科/通用单次请求 5s 超时
const BING_TIMEOUT = 8000;  // Bing 抓取（含 HTML 解析，给更长时间）

const MOEGIRL_MAIN = { label: '萌娘百科主站', api: 'https://mzh.moegirl.org.cn/api.php', origin: 'https://zh.moegirl.org.cn' };
const MOEGIRL_MIRROR = { label: '萌娘百科镜像', api: 'https://moegirl.uk/api.php', origin: 'https://moegirl.uk' };

// 从 Bing 结果 HTML 里提取的链接也可能回流到抓取入口，必须统一校验，
// 防止任何用户输入间接把请求引向内网地址（SSRF）。
const ALLOWED_FETCH_HOSTS = /^(?:(?:[a-z0-9-]+\.)*(?:moegirl\.org\.cn|bing\.com)|moegirl\.uk)$/;

function assertAllowedOutboundUrl(url) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error(`[webSearch] blocked malformed outbound url: ${url}`);
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    throw new Error(`[webSearch] blocked outbound protocol: ${parsed.protocol}`);
  }
  if (!ALLOWED_FETCH_HOSTS.test(parsed.hostname)) {
    throw new Error(`[webSearch] blocked outbound host: ${parsed.hostname}`);
  }
  return url;
}

// 交给本地爬虫前的最后一道清洗：只保留路径/查询，主机用字面量硬重建。
// 这样即使 URL 取自远程 HTML（Bing 结果等），实际请求目标也固定是萌娘百科，
// 远程内容无法把抓取引向其他主机（含内网）。
function toSafeMoegirlScrapeUrl(rawUrl) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return null;
  }
  if (!/^([a-z0-9-]+\.)*moegirl\.org\.cn$/.test(parsed.hostname)
    || !['http:', 'https:'].includes(parsed.protocol) || parsed.username || parsed.password
    || (parsed.port && !['80', '443'].includes(parsed.port))) return null;
  return `https://zh.moegirl.org.cn${parsed.pathname}${parsed.search}`;
}

async function fetchWithTimeout(url, opts = {}, timeoutMs = FETCH_TIMEOUT) {
  assertAllowedOutboundUrl(url);
  const dispatcher = await getWebSearchDispatcher(url);
  const host = new URL(url).host;
  let response;
  try {
    response = await fetch(url, { ...opts, dispatcher, signal: AbortSignal.timeout(timeoutMs) });
  } catch (error) {
    throw new Error(`${host} 请求失败（${error.cause?.code || error.message}）`, { cause: error });
  }
  if (!response.ok) {
    await response.body?.cancel();
    throw new Error(`${host} HTTP ${response.status}`);
  }
  return response;
}

async function fetchMoegirlJson(url, timeoutMs) {
  const response = await fetchWithTimeout(url, {
    headers: { 'User-Agent': UA, Accept: 'application/json' },
  }, timeoutMs);
  const data = await response.json();
  if (data?.error) throw new Error(`萌娘百科 API：${data.error.code || data.error.info}`);
  return data;
}

/**
 * 用默认模型从用户输入中提取核心角色名称和作品上下文
 * 例如 "绝区零里的千夏" → { name: "千夏", context: "绝区零" }
 * 作品上下文用于在萌娘百科多结果排序时优先匹配
 * @param {string} rawQuery - 用户原始输入
 * @returns {Promise<{name: string, context: string}>} 提取结果，失败时 name 返回原 query
 */
async function extractNameForSearch(rawQuery, llmOptions) {
  if (!rawQuery || rawQuery.length < 2) return { name: rawQuery, context: '' };
  try {
    const result = await chatSync([
      { role: 'system', content: '你是一个动漫游戏角色搜索关键词提取器和纠错器。从用户输入中提取核心角色名称和所属作品。\n如果角色名有错别字（如输入"芙宁哪"→纠正为"芙宁娜"），请自动纠正为正确的官方名称。\n输出格式：角色名|作品名\n如果没有作品名，只输出角色名，|后面留空。\n\n示例：\n输入：绝区零里的千夏\n输出：千夏|绝区零\n输入：芙宁娜（原神）\n输出：芙宁娜|原神\n输入：帮我看一下雷电将军的背景故事\n输出：雷电将军|\n输入：一个金发双马尾的傲娇角色\n输出：金发双马尾傲娇角色|\n输入：芙宁哪\n输出：芙宁娜|原神\n输入：我想要钟离\n输出：钟离|原神' },
      { role: 'user', content: rawQuery },
    ], { featureId: 'tools.search', ...llmOptions, temperature: 0, label: '网络搜索', thinking: { type: 'disabled' }, forceDisableThinking: true });
    const trimmed = (result || '').trim();
    const pipeIdx = trimmed.indexOf('|');
    if (pipeIdx !== -1) {
      const name = trimmed.slice(0, pipeIdx).trim();
      const context = trimmed.slice(pipeIdx + 1).trim();
      if (name && name.length > 0 && name.length <= 30) {
        console.log(`[webSearch] extractNameForSearch: "${rawQuery}" → name="${name}", context="${context}"`);
        return { name, context };
      }
    }
  } catch (err) {
    console.warn(`[webSearch] extractNameForSearch failed, using raw query: ${err.message}`);
  }
  return { name: rawQuery, context: '' };
}

/**
 * 搜索角色相关信息
 * @param {string} query - 搜索词，如 "芙宁娜 原神"
 * @returns {Promise<string>} 格式化后的搜索结果文本
 */
export async function searchCharacterInfo(query) {
  return (await searchCharacterReference(query)).text;
}

/** 图片独立于文本传递，避免 base64 进入人格生成提示词及搜索缓存。 */
export async function searchCharacterReference(query, { name, ip, includeImage = true, preferAkasha = false, signal, onStage, llmOptions } = {}) {
  // 先用 LLM 提取核心角色名 + 作品上下文，提升萌娘百科搜索命中率
  const identity = name || (ip && /^[\p{L}\p{N}· ._-]{1,40}$/u.test(query))
    ? { name: name || query, context: '' }
    : await extractNameForSearch(query, llmOptions);
  const searchName = identity.name;
  const context = ip ?? identity.context;

  // 没有作品上下文 → 原创角色描述 → 跳过搜索，让 LLM 自行发挥
  if (!context) {
    console.log(`[webSearch] no work context, skipping search (original character): "${searchName}"`);
    return { text: '', referenceImage: '' };
  }

  const world = preferAkasha && akashaWorld(context);
  if (world) {
    onStage?.('search-akasha');
    const portraitController = new AbortController();
    const portraitSignal = signal ? AbortSignal.any([signal, portraitController.signal]) : portraitController.signal;
    const portrait = includeImage ? findRecruitPortrait(searchName, world, portraitSignal) : null;
    try {
      const text = await fetchAkashaReference(searchName, context, signal);
      if (text) {
        if (includeImage) onStage?.('reference-status', { source: 'akasha' });
        const image = await portrait;
        signal?.throwIfAborted();
        return { text, name: searchName, ip: context, referenceImage: '', ...image };
      }
    } catch (error) {
      signal?.throwIfAborted();
      console.warn('[webSearch] 智慧宫查询失败：', error.message);
    } finally {
      portraitController.abort();
    }
    onStage?.('search-fallback');
  }

  const matchesIdentity = result => {
    const text = (result.title + ' ' + result.content).toLowerCase();
    return text.includes(context.toLowerCase()) && text.includes(searchName.toLowerCase());
  };
  const allResults = [];

  for (const site of [MOEGIRL_MAIN, MOEGIRL_MIRROR]) {
    signal?.throwIfAborted();
    try {
      const candidates = await searchMoegirl(site, searchName, context);
      // 角色简称可经 Wiki 重定向为全名，沿用检索结果并核对所属作品。
      const best = candidates.find(r => r.content.trim() && (r.title + ' ' + r.content).toLowerCase().includes(context.toLowerCase()));
      if (!best) {
        console.log(`[webSearch] ${site.label}未取得匹配「${searchName}」和「${context}」的正文`);
        continue;
      }
      if (includeImage) onStage?.('reference-status', { source: 'network' });
      if (site === MOEGIRL_MAIN && includeImage) {
        try {
          const page = await scrapeMoegirlPage(toSafeMoegirlScrapeUrl(best.source));
          if (page?.reference_image) best.reference_image = page.reference_image;
          if (page?.reference_image_info) best.reference_image_info = page.reference_image_info;
          const body = page?.content?.trim();
          if (body && (page.infobox?.length || body.length >= 600)) best.content = body;
        } catch (err) {
          console.warn(`[webSearch] infobox scrape failed: ${err.message}`);
        }
      }
      if (site === MOEGIRL_MIRROR || !includeImage || best.content.length < 600) {
        const full = await fetchFullPageExtract(site, best.title);
        if (full) Object.assign(best, full);
      }
      allResults.push(best);
      console.log(`[webSearch] 已获取${site.label}正文「${best.title}」`);
      break;
    } catch (err) {
      console.warn(`[webSearch] ${site.label}查询失败：`, err.message);
    }
  }

  if (allResults.length === 0) {
    signal?.throwIfAborted();
    console.log('[webSearch] 主站和镜像均无可用正文，改查 Bing');
    try {
      const bing = await searchBing([searchName, context].join(" "), { deepScrape: includeImage });
      allResults.push(...bing.filter(matchesIdentity));
    } catch (err) {
      console.warn('[webSearch] Bing failed:', err.message);
    }
    const foundBeforeSamples = allResults.some(r => r.content);
    if (includeImage && foundBeforeSamples) onStage?.('reference-status', { source: 'network' });
    // 仅在 Bing 兜底时补搜语音和对话摘要。
    try {
      const samples = await searchBing([searchName, context, '角色语音 台词 称呼 喜好'].join(' '), { deepScrape: false });
      allResults.push(...samples.filter(matchesIdentity).slice(0, 3));
    } catch (err) {
      console.warn('[webSearch] voice text search failed:', err.message);
    }
    if (includeImage && !foundBeforeSamples) {
      onStage?.('reference-status', { source: allResults.some(r => r.content) ? 'network' : 'not-found' });
    }
  }

  const text = allResults.filter(r => r.content)
    .map((r, i) => `[${i + 1}] ${r.title}\n${r.content}\n来源: ${r.source}`)
    .join('\n\n');
  let image = { reference_image: '' };
  if (includeImage) {
    const reference = allResults.find(r => r.reference_image) || allResults.find(r => r.reference_image_info);
    image = await completeMoegirlPortrait(reference, searchName, context, signal);
  }
  return { text, name: searchName, ip: context, referenceImage: image.reference_image,
    ...(image.reference_image_info ? { referenceImageInfo: image.reference_image_info } : {}) };
}

/**
 * 尝试将查询词作为页面标题直接解析（跟随 Wiki 重定向）
 *
 * 萌娘百科有很多角色简称/别名的重定向页，如"丽娜"→"亚历山德丽娜·莎芭丝缇安"。
 * opensearch 不会跟随重定向，需要先用 action=query&redirects=1 尝试直接解析。
 *
 * @param {object} site - 要查询的百科站点
 * @param {string} query - 页面标题（角色名）
 * @returns {Promise<object|null>} 解析成功返回 { title, content, source }，失败返回 null
 */
async function tryDirectPageResolve(site, query) {
  // 逐参 encodeURIComponent：查询词只进查询串，不参与主机/路径的构造
  const url = `${site.api}?action=query&titles=${encodeURIComponent(query)}&redirects=1&prop=extracts&exintro=1&explaintext=1&format=json&origin=*`;

  const data = await fetchMoegirlJson(url);

  // 记录重定向信息
  if (data.query?.redirects?.length > 0) {
    const r = data.query.redirects[0];
    console.log(`[webSearch] page redirect resolved: "${r.from}" → "${r.to}"`);
  }

  const pages = data.query?.pages || {};
  const pageData = Object.values(pages)[0];

  // 页面不存在（missing）或无内容 → 返回 null，回退到搜索
  if (!pageData || 'missing' in pageData || !pageData.extract || pageData.extract.trim().length < 10) {
    return null;
  }

  const canonicalTitle = pageData.title;
  const pageUrl = `${site.origin}/${encodeURIComponent(canonicalTitle)}`;

  console.log(`[webSearch] direct page resolve success: "${query}" → "${canonicalTitle}" (${pageData.extract.length} chars)`);

  return {
    title: canonicalTitle,
    content: pageData.extract.trim().slice(0, 2500),
    source: pageUrl,
  };
}

/**
 * 用 MediaWiki extracts API 拉取完整纯文本，Python 爬虫失败时的兜底
 */
async function fetchFullPageExtract(site, query) {
  try {
    // 逐参 encodeURIComponent：查询词只进查询串，不参与主机/路径的构造
    const url = `${site.api}?action=query&titles=${encodeURIComponent(query)}&redirects=1&prop=extracts&explaintext=1&format=json&origin=*`;

    const data = await fetchMoegirlJson(url, 10000);

    const pages = data.query?.pages || {};
    const pageData = Object.values(pages)[0];
    if (!pageData || 'missing' in pageData || !pageData.extract || pageData.extract.trim().length < 100) {
      return null;
    }

    const content = pageData.extract.trim();
    const pageUrl = `${site.origin}/${encodeURIComponent(pageData.title)}`;
    console.log(`[webSearch] full page extract fallback: "${query}" → "${pageData.title}" (${content.length} chars)`);
    return { title: pageData.title, content: content.slice(0, 8000), source: pageUrl };
  } catch (err) {
    console.warn(`[webSearch] full page extract fallback failed for "${query}": ${err.message}`);
    return null;
  }
}

/**
 * 萌娘百科搜索（ACG 角色专业 wiki，MediaWiki API，大陆可直连）
 *
 * 1. 先尝试直接页面解析（跟随 wiki 重定向，如"丽娜"→完整页面）
 * 2. 回退到 opensearch 搜索 → prop=extracts 获取摘要
 *
 * @param {object} site - 要查询的百科站点
 * @param {string} query - 角色名
 * @param {string} context - 作品上下文（可选，用于优化搜索关键词）
 */
async function searchMoegirl(site, query, context = '') {
  // Step 0: 先尝试将查询词作为页面标题直接解析（跟随 redirects）
  // 处理萌娘百科的角色简称/别名重定向（如"丽娜"→"亚历山德丽娜·莎芭丝缇安"）
  if (query.length >= 2) {
    const directResult = await tryDirectPageResolve(site, query);
    if (directResult) {
      const isDisambig = /消歧义页|可以指|下列[^。]*条目|列出[^。]*同名/.test(directResult.content);

      if (isDisambig) {
        console.log(`[webSearch] direct page "${directResult.title}" is a disambiguation page`);
        // 尝试构造具体页面：重定向标题 + 上下文 → "琪亚娜·卡斯兰娜(崩坏3)"
        // 萌娘百科同一角色跨作品的页面命名规则为 角色名(作品名)
        if (context) {
          const specificTitle = `${directResult.title}(${context})`;
          console.log(`[webSearch] trying specific page: "${specificTitle}"`);
          const specificResult = await tryDirectPageResolve(site, specificTitle);
          if (specificResult) {
            return [specificResult];
          }
          console.log(`[webSearch] specific page not found, falling back to opensearch`);
        }
        // 构造失败，继续走 opensearch
      } else if (context) {
        const ctx = context.toLowerCase();
        const text = `${directResult.title} ${directResult.content}`.toLowerCase();
        if (!text.includes(ctx)) {
          console.log(`[webSearch] direct page "${directResult.title}" doesn't match context "${context}", falling back to search`);
        } else {
          return [directResult];
        }
      } else {
        return [directResult];
      }
    }
  }

  // Step 1: 直接解析失败/消歧义页/context 不匹配 → opensearch 搜索
  // 最多两次尝试：先拼 context 搜（精确），无结果时去掉 context 重试（宽泛）
  const searchQueries = context
    ? [`${query} ${context}`, query]
    : [query];

  let titles = [];

  for (const q of searchQueries) {
    // 逐参 encodeURIComponent：查询词只进查询串，不参与主机/路径的构造
    const searchUrl = `${site.api}?action=opensearch&search=${encodeURIComponent(q)}&format=json&limit=5`;

    const searchData = await fetchMoegirlJson(searchUrl);
    titles = Array.isArray(searchData?.[1]) ? searchData[1] : [];
    console.log(`[webSearch] opensearch "${q}" → ${titles.length} results`);
    if (titles.length > 0) break;
  }

  // Step 2: 获取前 3 条摘要
  const extracts = [];
  for (let i = 0; i < Math.min(titles.length, 3); i++) {
    const title = titles[i];
    try {
      const article = await tryDirectPageResolve(site, title);
      if (article && !/消歧义页|可以指|下列[^。]{0,20}(条目|角色|人物|用语|作品)/.test(article.content)) extracts.push(article);
    } catch (error) {
      console.warn(`[webSearch] 萌娘百科摘要读取失败 "${title}": ${error.message}`);
    }
  }

  return extracts;
}

/**
 * Bing 搜索结果抓取（免注册、免 API Key，大陆可直连）
 * 搜到萌娘百科链接时，跟踪进去抓「基本资料」栏的结构化字段
 */
async function searchBing(query, { deepScrape }) {
  const url = `https://www.bing.com/search?q=${encodeURIComponent(query + ' 萌娘百科')}&setlang=zh-hans`;
  const res = await fetchWithTimeout(url, {
    headers: {
      'User-Agent': UA,
      'Accept': 'text/html,application/xhtml+xml',
      'Accept-Language': 'zh-CN,zh;q=0.9',
    },
  }, BING_TIMEOUT);
  const html = await res.text();

  const results = [];

  // 先检查是否有萌娘百科结果，有则深度抓取
  const moegirlMatch = /<a[^>]*href="(https?:\/\/[a-z]*\.?moegirl\.org\.cn\/[^"]*?)"/i.exec(html);
  if (deepScrape && moegirlMatch) {
    const moegirlUrl = toSafeMoegirlScrapeUrl(moegirlMatch[1].replace(/&amp;/g, '&'));
    if (!moegirlUrl) {
      console.warn('[webSearch] blocked non-moegirl link extracted from Bing HTML');
    }
    console.log(`[webSearch] Found moegirl link: ${moegirlUrl}`);
    try {
      if (moegirlUrl) {
        const moegirlData = await scrapeMoegirlPage(moegirlUrl);
        if (moegirlData) results.push(moegirlData);
      }
    } catch (err) {
      console.warn('[webSearch] Moegirl scrape failed:', err.message);
    }
  }

  // 再取普通 Bing 结果（补充非萌娘来源）
  const BLOCK_RE = /<li class="b_algo"[^>]*>([\s\S]*?)<\/li>/gi;
  let blockMatch;

  while ((blockMatch = BLOCK_RE.exec(html)) !== null) {
    const block = blockMatch[1];
    const titleMatch = /<h2[^>]*>[\s\S]*?<a[^>]*>([\s\S]*?)<\/a>/i.exec(block);
    const urlMatch = /<a[^>]*href="(https?:\/\/[^"]+)"/i.exec(block);
    const snippetMatch = /<p[^>]*>([\s\S]*?)<\/p>/i.exec(block);

    if (titleMatch) {
      const title = titleMatch[1].replace(/<[^>]+>/g, '').trim();
      const snippet = snippetMatch
        ? snippetMatch[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").trim()
        : '';
      const sourceUrl = urlMatch ? urlMatch[1].replace(/&amp;/g, '&') : '';

      // 跳过萌娘百科结果（已深度抓取，不重复）
      if (deepScrape && sourceUrl.includes('moegirl.org.cn')) continue;

      if (title && (snippet || sourceUrl)) {
        results.push({
          title,
          content: snippet || title,
          source: sourceUrl || 'Bing',
        });
      }
    }

    if (results.length >= 5) break;
  }

  return results;
}

/**
 * 从纯文本中提取信息框字段（Node.js 侧安全网，Python 提取失败时兜底）
 * 正文格式：基本资料\n字段名\n值\n字段名\n值\n...简介\n正文
 */
function extractInfoboxFromText(bodyText) {
  const idx = bodyText.indexOf('基本资料');
  if (idx < 0) return { infobox: null, cleanBody: bodyText };

  const end = bodyText.indexOf('简介', idx + 4);
  const block = end >= 0 ? bodyText.slice(idx, end) : bodyText.slice(idx, idx + 3000);

  const FIELD_NAMES = new Set([
    '本名','外文名','别号','昵称','称号',
    '性别','发色','瞳色','身高','体重','三围',
    '生日','年龄','种族','血型','星座',
    '萌点','爱好','喜欢','讨厌',
    '出身地区','出身','活动范围','所属团体','所属组织','组合',
    '个人状态','状态','配音','声优',
    '武器','神之眼','神之心','命之座','始基力','特色料理','相关人士',
  ]);

  const lines = block.split('\n');
  const found = []; // [{ lineIndex, name }]
  for (let i = 0; i < lines.length; i++) {
    const s = lines[i].trim();
    if (FIELD_NAMES.has(s)) {
      found.push({ idx: i, name: s });
    }
  }

  if (found.length === 0) return { infobox: null, cleanBody: bodyText };

  const infoboxLines = ['【萌娘百科 · 基本信息框】'];
  for (let j = 0; j < found.length; j++) {
    const { idx: li, name } = found[j];
    const endLi = j + 1 < found.length ? found[j + 1].idx : lines.length;
    const valLines = lines.slice(li + 1, endLi).filter(l => l.trim());
    const val = valLines.join('\n').trim();
    if (val) {
      infoboxLines.push(`${name}: ${val}`);
    }
  }

  // 从正文中移除已提取的信息框区域
  let cleanBody = bodyText;
  if (end >= 0) {
    cleanBody = bodyText.slice(0, idx).trim() + '\n\n' + bodyText.slice(end).trim();
  }

  return { infobox: infoboxLines.join('\n'), cleanBody };
}

/**
 * 调用 Python 爬虫服务获取萌娘百科页面内容
 */
async function scrapeMoegirlPage(pageUrl) {
  // 汇点兜底：无论调用方来源如何，送进爬虫的必须是萌娘百科页面
  if (!/^https:\/\/([^/]+\.)?moegirl\.org\.cn\//.test(String(pageUrl))) {
    console.warn(`[webSearch] scrapeMoegirlPage blocked non-moegirl url: ${pageUrl}`);
    return null;
  }
  console.log(`[webSearch] scrapeMoegirlPage calling python: ${pageUrl}`);
  try {
    const data = await callMoegirlScraper(pageUrl, false);
    const pyInfoboxLen = data.infobox?.length || 0;
    const bodyLen = data.content?.length || 0;
    console.log(`[webSearch] python scrape done: infobox=${pyInfoboxLen} chars, body=${bodyLen} chars`);

    let infoboxText = data.infobox || '';
    let bodyText = data.content || '';

    // Python 未提取到信息框 → Node.js 侧从正文文本中解析（安全网）
    if (!infoboxText && bodyText.includes('基本资料')) {
      console.log('[webSearch] Python infobox empty, falling back to Node.js text parsing');
      const parsed = extractInfoboxFromText(bodyText);
      if (parsed.infobox) {
        infoboxText = parsed.infobox;
        bodyText = parsed.cleanBody;
        console.log(`[webSearch] Node.js infobox extracted: ${infoboxText.length} chars`);
      }
    }

    // 组装内容：信息框前置，正文置后
    if (infoboxText) {
      data.content = infoboxText + '\n\n【正文描述】\n' + bodyText;
      data.content = data.content.slice(0, 8000);
    }
    return data;
  } catch (err) {
    console.warn(`[webSearch] python scrape call failed: ${err.message}`);
    return referenceFailure(pageUrl, 'service_error', '立绘获取失败，请检查抓取服务后重试');
  }
}

function referenceFailure(pageUrl, status, message, retryAfter = 0) {
  return { source: pageUrl, content: '', reference_image: '', reference_image_info: {
    page_url: pageUrl, status, message, retry_after: retryAfter,
  } };
}

async function callMoegirlScraper(pageUrl, imageOnly, signal) {
  try {
    const timeout = AbortSignal.timeout(65000);
    const res = await fetch(`${config.vectorService.url.replace(/\/$/, '')}/${imageOnly ? 'scrape-image' : 'scrape'}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: pageUrl }),
      signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    });
    if (!res.ok) {
      let detail = '';
      try { detail = JSON.stringify((await res.json()).detail || ''); } catch { /* legacy service */ }
      if (res.status === 429 || /\b429\b/.test(detail)) {
        return referenceFailure(pageUrl, 'rate_limited', '萌娘百科请求过于频繁，请稍后重试立绘', 5);
      }
      if (/\b403\b/.test(detail)) return referenceFailure(pageUrl, 'blocked', '萌娘百科要求访问验证，暂时无法获取立绘');
      return referenceFailure(pageUrl, 'service_error', res.status === 404 && imageOnly
        ? '抓取服务尚未更新，请重启向量服务后重试立绘' : '立绘获取失败，请检查抓取服务后重试');
    }
    const data = await res.json();
    const image = typeof data.reference_image === 'string' ? data.reference_image : '';
    const info = data.reference_image_info || {};
    return { ...data, reference_image: image, reference_image_info: {
      page_url: pageUrl,
      status: image ? 'ready' : (info.status || 'service_error'),
      message: image ? '' : (info.message || '抓取服务未返回图片状态，请重启向量服务后重试'),
      retry_after: Math.max(0, Number(info.retry_after) || 0),
    } };
  } catch (error) {
    if (signal?.aborted) throw error;
    return referenceFailure(pageUrl, error.name === 'TimeoutError' ? 'timeout' : 'service_error',
      error.name === 'TimeoutError' ? '获取立绘超时，请重试' : '无法连接抓取服务，请检查服务后重试立绘');
  }
}

async function completeMoegirlPortrait(reference, name, ip, signal) {
  const image = reference?.reference_image || '';
  const info = reference?.reference_image_info;
  if (image || typeof name !== 'string' || typeof ip !== 'string') {
    return { reference_image: image, reference_image_info: info };
  }
  signal?.throwIfAborted();
  const baike = await findBaikePortrait(name, ip, signal);
  signal?.throwIfAborted();
  if (baike.referenceImage) {
    return { reference_image: baike.referenceImage, reference_image_info: baike.referenceImageInfo };
  }
  return { reference_image: '', reference_image_info: info && { ...info, name, ip } };
}

/** 重试选定角色的取图，不重新检索正文。旧客户端只传萌娘百科页面。 */
export async function fetchCharacterReferenceImage(rawPageUrl, { name, ip, signal } = {}) {
  const pageUrl = toSafeMoegirlScrapeUrl(rawPageUrl);
  if (!pageUrl) {
    const error = new Error('请提供有效的萌娘百科页面地址');
    error.status = 400;
    throw error;
  }
  const result = await callMoegirlScraper(pageUrl, true, signal);
  return completeMoegirlPortrait(result, name, ip, signal);
}
