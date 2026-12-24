// NPC 货架：本地补货保留原有特色货品和图片，只有服务管理中的主动设计使用图文生成。
import { createHash } from 'node:crypto';
import { getDb } from '../../db/index.js';
import { townBoundSetting, townWorldMessages, townLorebook, worldReminder } from './townBehaviorPrompt.js';
import { config } from '../../config.js';
import { chatSync } from '../lorebook/runtime.js';
import { extractFirstJson, parseJsonWithRepair } from '../../utils/llmJson.js';
import { generateImageRaw } from '../imageSkill.js';
import { saveBase64Image } from '../imagePaths.js';
import { broadcast } from '../unifiedStreamBus.js';
import { broadcastTownStateUpdated } from './townBus.js';
import { townError } from './townEventService.js';
import { townCapabilities } from './townCapabilities.js';
import { percentFromProgress } from './progressPercent.js';


export const STOCK_ROLL_MS = 3 * 24 * 3600 * 1000; // 货架 3 天换一批
export const STOCK_MIN_ITEMS = 1;
export const STOCK_MAX_ITEMS = 5;
export const STOCK_PRICE_RANGE = Object.freeze([10, 120]);
export const STOCK_FAVOR_RANGE = Object.freeze([1, 6]);
export const STOCK_IMAGE_PROGRESS_EVENT = 'town_npc_stock_progress';
export const STOCK_IMAGE_READY_EVENT = 'town_npc_stock_ready';
export const STOCK_ROLLED_EVENT = 'town_npc_stock_rolled';
export const STOCK_IMAGE_MAX_ATTEMPTS = 1;
const STOCK_SCENE = 'items';

export const CHEST_GOODS = Object.freeze([
  { effectKey: 'favor_candy', name: '好感糖果', hint: '吃下后想对某个人更亲近一点的小糖果' },
  { effectKey: 'mood_fix', name: '心情修复贴', hint: '把糟糕心情一键修好的小贴纸' },
  { effectKey: 'energy', name: '元气符咒', hint: '让人瞬间元气满满的护符' },
  { effectKey: 'tsundere', name: '傲娇药水', hint: '喝下后变得口是心非的药水' },
  { effectKey: 'tipsy', name: '微醺糖果', hint: '吃下后脸颊微红、话变多的糖果' },
  { effectKey: 'twin_tails', name: '双马尾发型卡', hint: '活力高双马尾造型卡' },
  { effectKey: 'bob_cut', name: '波波头发型卡', hint: '利落波波头造型卡' },
  { effectKey: 'high_ponytail', name: '高马尾发型卡', hint: '清爽高马尾造型卡' },
  { effectKey: 'skyward_braids', name: '朝天辫发型卡', hint: '俏皮朝天辫造型卡' },
  { effectKey: 'yukata', name: '浴衣卡', hint: '夏日印花浴衣造型卡' },
  { effectKey: 'maid_outfit', name: '女仆装卡', hint: '黑白经典女仆装造型卡' },
  { effectKey: 'miko', name: '巫女服卡', hint: '传统巫女服造型卡' },
  { effectKey: 'transform', name: '变身形态卡', hint: '变成另一种拟人形态的卡片' },
]);
const CHEST_KEYS = new Set(CHEST_GOODS.map(item => item.effectKey));

function hashSeed(value) {
  return parseInt(createHash('sha256').update(String(value)).digest('hex').slice(0, 8), 16);
}

function stripFence(content) {
  return String(content || '')
    .replace(/^\s*```(?:[a-z]+)?\s*/i, '')
    .replace(/\s*```\s*$/i, '')
    .trim();
}

export function clampStockPrice(value) {
  const [min, max] = STOCK_PRICE_RANGE;
  let n = Number(value);
  if (!Number.isFinite(n)) n = Math.round((min + max) / 2);
  n = Math.round(n);
  return Math.min(max, Math.max(min, n));
}

export function clampFavorDelta(value) {
  const [min, max] = STOCK_FAVOR_RANGE;
  let n = Number(value);
  if (!Number.isFinite(n)) n = Math.round((min + max) / 2);
  n = Math.round(n);
  return Math.min(max, Math.max(min, n));
}

export function pickStockCount(seed) {
  const span = STOCK_MAX_ITEMS - STOCK_MIN_ITEMS + 1;
  return STOCK_MIN_ITEMS + (hashSeed(`count:${seed}`) % span);
}

export function buildStockPersonaBlock(npc) {
  const lines = [`【角色】${npc.display_name || '无名居民'}`];
  if (npc.job) lines.push(`【职业】${npc.job}`);
  if (npc.brief) lines.push(`【一句话简介】${npc.brief}`);
  if (npc.appearance_desc) lines.push(`【外观】${npc.appearance_desc}`);
  const persona = String(npc.persona || '').trim();
  lines.push(persona ? `【人格卡】\n${persona}` : '【人格卡】（缺失，请依据职业与简介合理补全其性格与商品风格）');
  return lines.join('\n');
}

// 可选的前台换货。模型只写有限道具的描述，不得修改角色权限或结算规则。
const stockFormat = [
  '请按居民的职业和世界观设计本期特色货品，交代货品的来历。只返回一个合法的 JSON 对象，严格按示例结构和字段输出，禁止代码围栏、解释、其他字段或额外文字。',
  '{"goods":[{"title":"晨露花束","description":"园丁清早剪下的小花，花瓣还带着露水，用旧报纸轻轻包好。","effectKey":"mood_fix","price":30,"favor":3,"imagePrompt":"a game inventory icon showing a small bouquet of wildflowers wrapped in newspaper, dewdrops on petals, floating in the center of the frame, soft glow, simple light background, no humans, no text"}]}',
  '全部字段必填。goods 是货品数组，数量按本次任务。每项 title 为 3 至 8 个汉字，description 为 20 至 60 个汉字。price 为 10 至 120 的整数金币，favor 为 1 至 6 的整数好感度。imagePrompt 为单行英文道具图标描述，20 至 100 词，单件居中、无人物无文字。effectKey 为下列效果之一，必须和货品描述吻合。',
  ...CHEST_GOODS.map(item => item.effectKey + ' 表示' + item.hint),
].join('\n');

export function buildStockMessages(npc, plan, setting) {
  return [...townWorldMessages(setting), { role: 'system', content: stockFormat },
    { role: 'system', content: buildStockPersonaBlock(npc) },
    { role: 'user', content: worldReminder(setting) + '请为这位居民设计 ' + plan.count + ' 件特色货品，只输出包含 goods 的 JSON 对象。' }];
}

export function parseStockPayload(text, plan) {
  const raw = stripFence(text);
  const json = extractFirstJson(raw);
  if (!json) throw townError('STOCK_JSON_MISSING');
  const data = parseJsonWithRepair(json);
  const list = Array.isArray(data?.goods) ? data.goods : [];
  const out = [];
  for (const item of list) {
    const title = String(item?.title || '').trim().slice(0, 24);
    if (!title) continue;
    const effectKey = CHEST_KEYS.has(String(item?.effectKey || '')) ? String(item.effectKey) : 'favor_candy';
    out.push({
      title,
      description: String(item?.description || '').trim().slice(0, 240),
      effectKey,
      price: clampStockPrice(item?.price),
      favor: clampFavorDelta(item?.favor),
      imagePrompt: String(item?.imagePrompt || item?.image_prompt || '').trim(),
    });
  }
  if (!out.length) throw townError('STOCK_EMPTY');
  return out.slice(0, plan.count);
}

//  货架查询 / 生成 

export function getNpcFavor(db, worldId, npcId) {
  const row = db.prepare('SELECT favor FROM town_npc_favor WHERE world_id = ? AND npc_id = ?').get(worldId, npcId);
  return row?.favor ?? 0;
}

function stockDto(row) {
  return {
    id: row.id,
    npcId: row.npc_id,
    title: row.custom_name,
    description: row.custom_desc,
    effectKey: row.effect_key,
    price: row.price,
    favorDelta: row.favor_delta,
    imageUrl: row.image_url || null,
    imageStatus: row.image_status || 'pending',
    imagePrompt: row.image_prompt || '',
    rolledAt: row.rolled_at,
    nextRollAt: row.next_roll_at,
    sold: row.sold_at != null,
  };
}

export function listNpcStock({ worldId = 'default', npcId, includeSold = false } = {}) {
  const db = getDb();
  const rows = db.prepare(`SELECT * FROM town_npc_stock WHERE world_id = ? AND npc_id = ?
    ${includeSold ? '' : 'AND sold_at IS NULL'} ORDER BY id`).all(worldId, Number(npcId));
  return rows.map(stockDto);
}

export function stockNeedsRoll(db, worldId, npcId, now = Date.now()) {
  const row = db.prepare(`SELECT COUNT(*) AS total, MAX(next_roll_at) AS next FROM town_npc_stock
    WHERE world_id = ? AND npc_id = ?`).get(worldId, npcId);
  if (!row?.total) return true;
  const alive = db.prepare(`SELECT COUNT(*) AS n FROM town_npc_stock WHERE world_id = ? AND npc_id = ? AND sold_at IS NULL`)
    .get(worldId, npcId).n;
  if (!alive) return true;
  return (row.next ?? 0) <= now;
}

function loadNpc(db, npcId) {
  const npc = db.prepare('SELECT * FROM town_npcs WHERE id = ?').get(Number(npcId));
  if (!npc) throw townError('NPC_NOT_FOUND');
  return npc;
}

async function requestStock(npc, plan) {
  const map = getDb().prepare('SELECT world_setting_id FROM town_maps WHERE id=?').get(npc.map_id);
  const setting = townBoundSetting(map?.world_setting_id);
  const messages = buildStockMessages(npc, plan, setting);
  const text = await chatSync(messages, {
    temperature: 0.95, featureId: 'town.npcStock', label: '小镇货架生成',
    // low：短道具文案，价格与效果由本地目录限制。
    response_format: { type: 'json_object' }, lorebook: townLorebook(messages, setting, messages.length - 2, [messages.at(-2).content]),
  });
  return parseStockPayload(text, plan);
}

/** 特色货品售罄后沿用原有设计并发新库存号。普通货品在原道具池中轮换。 */
function localStock(db, worldId, npc, seed, count) {
  const originals = db.prepare(`SELECT custom_name AS title,custom_desc AS description,effect_key AS effectKey,
    price,favor_delta AS favor,image_url AS imageUrl,image_prompt AS imagePrompt,source
    FROM town_npc_stock WHERE world_id=? AND npc_id=? AND (source='llm' OR image_url IS NOT NULL)
    ORDER BY id`).all(worldId, npc.id);
  if (originals.length) return originals;
  const kind = db.prepare('SELECT business_kind FROM town_locations WHERE map_id=? AND key=?').get(npc.map_id, npc.workplace_key)?.business_kind;
  const main = { cafe: 'favor_candy', tavern: 'tipsy', salon: 'bob_cut', clothing_shop: 'yukata', inn: 'energy',
    massage: 'mood_fix', workshop: 'transform' }[kind];
  return CHEST_GOODS.map(g => ({ ...g, order: hashSeed(seed + g.effectKey) }))
    .sort((a, b) => Number(b.effectKey === main) - Number(a.effectKey === main) || a.order - b.order)
    .slice(0, count).map(g => ({ title: g.name, description: g.hint, effectKey: g.effectKey, price: 10 + g.order % 111,
      favor: 1 + g.order % 6, imagePrompt: '', source: 'local' }));
}

export async function rollNpcStock({ worldId = 'default', npcId, force = false, design = false } = {}) {
  const db = getDb();
  const npc = loadNpc(db, npcId);
  const now = Date.now();
  if (!force && !stockNeedsRoll(db, worldId, npc.id, now)) return listNpcStock({ worldId, npcId: npc.id });
  const count = pickStockCount(worldId + ':' + npc.id + ':' + now);
  const parsed = design ? await requestStock(npc, { count }) : localStock(db, worldId, npc, now, count);
  const illustrate = design && config.town.aiImages;
  const inserted = db.transaction(() => {
    if (design && (!townCapabilities(loadNpc(db, npcId)).includes('trade')
      || db.prepare('SELECT world_id FROM town_world_state WHERE singleton=1').get()?.world_id !== worldId)) throw townError('STALE_EPOCH');
    db.prepare('DELETE FROM town_npc_stock WHERE world_id = ? AND npc_id = ?').run(worldId, npc.id);
    const insert = db.prepare(`INSERT INTO town_npc_stock
      (world_id, npc_id, template_id, template_version, effect_key, price, custom_name, custom_desc, image_prompt,
       image_url, image_status, favor_delta, source, rolled_at, next_roll_at, sold_at)
      VALUES (?, ?, '', 1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL)`);
    return parsed.map(good => Number(insert.run(worldId, npc.id, good.effectKey, good.price, good.title, good.description,
      good.imagePrompt, good.imageUrl || null, good.imageUrl ? 'ready' : illustrate ? 'pending' : 'local',
      good.favor, good.source || 'llm', now, now + STOCK_ROLL_MS).lastInsertRowid));
  }).immediate();
  broadcastTownStateUpdated({ reason: 'npc_stock_rolled' });
  broadcast(STOCK_ROLLED_EVENT, { worldId, npcId: npc.id, count: inserted.length });
  if (illustrate) for (const id of inserted) await generateStockImageAsync(id);
  return listNpcStock({ worldId, npcId: npc.id });
}

export async function ensureNpcStock({ worldId = 'default', npcId, force = false, design = false } = {}) {
  return rollNpcStock({ worldId, npcId, force, design });
}

/** 原子抢占一件待画/画失败的货品图标；抢不到（已 ready / 次数用尽）直接返回。 */
async function generateStockImageAsync(stockId, options = {}) {
  const db = getDb();
  const maxAttempts = options.maxAttempts ?? STOCK_IMAGE_MAX_ATTEMPTS;
  const claim = db.prepare(`UPDATE town_npc_stock SET image_attempts = image_attempts + 1
    WHERE id = ? AND image_status <> 'ready' AND image_attempts < ?`).run(stockId, maxAttempts);
  if (claim.changes !== 1) return;
  const row = db.prepare('SELECT * FROM town_npc_stock WHERE id = ?').get(stockId);
  if (!row) return;
  const generate = options.generateImageRaw || generateImageRaw;
  const prompt = row.image_prompt
    || `game item icon, ${row.custom_name}, floating, glowing softly, no humans, simple background, best quality`;
  const onProgress = p => {
    const percent = percentFromProgress(p);
    if (percent == null) return;
    broadcast(STOCK_IMAGE_PROGRESS_EVENT, { stockId, npcId: row.npc_id, progress: percent });
  };
  try {
    const result = await generate(prompt, {
      scene: STOCK_SCENE,
      disableRAG: true,
      persistPreparation: false,
      width: 512,
      height: 512,
      artist: '@ebora',
      priority: 'low',
      onProgress,
    });
    if (!result?.success || !Array.isArray(result.images) || !result.images.length) throw new Error('image failed');
    const image = result.images[0];
    const url = saveBase64Image(STOCK_SCENE, `npc_stock_${stockId}_${Date.now()}_${image.filename || 'comfy.png'}`, image.base64);
    db.prepare("UPDATE town_npc_stock SET image_url = ?, image_status = 'ready' WHERE id = ?").run(url, stockId);
    broadcast(STOCK_IMAGE_READY_EVENT, { stockId, npcId: row.npc_id, imageUrl: url });
  } catch (error) {
    db.prepare("UPDATE town_npc_stock SET image_status = 'failed' WHERE id = ?").run(stockId);
    broadcast(STOCK_IMAGE_READY_EVENT, { stockId, npcId: row.npc_id, imageUrl: null, error: error?.message || 'STOCK_IMAGE_FAILED' });
  }
}

function insertBackpackItem(db, { worldId, sourceId, effectKey, name, description, imageUrl }) {
  const info = db.prepare(`INSERT INTO backpack_items
    (effect_key, name, description, rarity, image_url, status, payload_json, owner_key, source_type, world_id,
     source_id, source_index, collected_at, acquired_at, version)
    VALUES (?, ?, ?, 'common', ?, 'ready', '{}', 'me', 'trade', ?, ?, 0, datetime('now'), datetime('now'), 1)`)
    .run(effectKey, name, description, imageUrl || null, worldId, sourceId);
  return Number(info.lastInsertRowid);
}

/**
 * 买下货架上的货品：扣金币 -> 进背包 -> 随机提升好感度。
 * 幂等：同一件货的 sourceId 只入包一次，重放请求直接返回同一份收据。
 */
export function createTownNpcStockService({ db, clock, registry, economy, onExchange }) {
  if (!db?.transaction || !clock?.now || !registry?.getWorldEpoch || !economy?.transfer) {
    throw townError('MISSING_DEPENDENCY');
  }
  const now = () => clock.now();
  function epoch(input) {
    if (!Number.isSafeInteger(input?.worldEpoch) || registry.getWorldEpoch(input.worldId) !== input.worldEpoch) {
      throw townError('STALE_EPOCH');
    }
  }
  function ensureFavor(worldId, npcId) {
    const existing = db.prepare('SELECT favor FROM town_npc_favor WHERE world_id = ? AND npc_id = ?').get(worldId, npcId);
    if (existing) return existing.favor;
    db.prepare('INSERT INTO town_npc_favor (world_id, npc_id, favor, updated_at) VALUES (?, ?, 0, ?)')
      .run(worldId, npcId, now());
    return 0;
  }
  function grantFavor(worldId, npcId, delta) {
    const before = ensureFavor(worldId, npcId);
    const after = before + delta;
    db.prepare(`INSERT INTO town_npc_favor (world_id, npc_id, favor, updated_at) VALUES (?, ?, ?, ?)
      ON CONFLICT(world_id, npc_id) DO UPDATE SET favor = excluded.favor, updated_at = excluded.updated_at`)
      .run(worldId, npcId, after, now());
    return { before, after, delta };
  }
  function playerAccount(input) {
    const me = registry.resolveAgentKey('me');
    return economy.ensureAccount({ ...input, ownerKey: `actor:${me.actorId}`, actorId: me.actorId, accountType: 'actor' });
  }
  function receipt(stock, itemRow, favor) {
    return {
      stock: stockDto({ ...stock, sold_at: stock.sold_at ?? now() }),
      money: { delta: -stock.price, amount: stock.price, direction: 'pay' },
      favor,
      item: itemRow ? { id: itemRow.id, name: itemRow.name, description: itemRow.description, imageUrl: itemRow.image_url } : null,
    };
  }
  function buyStock(npcId, stockId, input) {
    epoch(input);
    if (typeof input.idempotencyKey !== 'string' || !input.idempotencyKey.trim()) throw townError('INVALID_IDEMPOTENCY_KEY');
    return db.transaction(() => {
      const npc = db.prepare('SELECT * FROM town_npcs WHERE id = ?').get(Number(npcId));
      if (!npc) throw townError('NPC_NOT_FOUND');
      const stock = db.prepare('SELECT * FROM town_npc_stock WHERE id = ? AND world_id = ? AND npc_id = ?')
        .get(Number(stockId), input.worldId, npc.id);
      if (!stock) throw townError('STOCK_NOT_FOUND');
      const sourceId = `npc-stock:${stock.id}`;
      const existingItem = db.prepare(`SELECT * FROM backpack_items WHERE world_id = ? AND owner_key = 'me'
        AND source_type = 'trade' AND source_id = ?`).get(input.worldId, sourceId);
      if (stock.sold_at != null || existingItem) {
        if (!existingItem) throw townError('STOCK_SOLD');
        // 同一件货只入包一次：重放请求返回同一份收据，不再扣款。
        return { ...receipt(stock, existingItem, null),
          alreadyOwned: true, money: { delta: 0, amount: 0, direction: 'none' } };
      }
      const player = playerAccount(input);
      // 居民不持有钱包：买货的钱直接从玩家账上销毁（离开流通）。
      economy.burn({
        ...input,
        accountId: player.accountId,
        idempotencyKey: `npc-stock:${input.idempotencyKey}`,
        sourceKey: `npc-stock:${stock.id}:${input.idempotencyKey}`,
        reasonCode: 'NPC_STOCK_PURCHASE',
        amount: stock.price,
      });
      // 货品是送给角色的礼物，不再记 NPC 好感（town_npc_favor 表与 favor_delta 列保留，以后另有用途）。
      const itemId = insertBackpackItem(db, {
        worldId: input.worldId,
        sourceId,
        effectKey: stock.effect_key || 'favor_candy',
        name: stock.custom_name,
        description: stock.custom_desc,
        imageUrl: stock.image_url,
      });
      db.prepare('UPDATE town_npc_stock SET sold_at = ? WHERE id = ? AND sold_at IS NULL').run(now(), stock.id);
      const itemRow = db.prepare('SELECT * FROM backpack_items WHERE id = ?').get(itemId);
      onExchange?.(input, npc.id, sourceId, 'purchase', stock.custom_name, now());
      return receipt({ ...stock, sold_at: now() }, itemRow, null);
    }).immediate();
  }
  return { buyStock, getFavor: (worldId, npcId) => getNpcFavor(db, worldId, npcId), grantFavor, ensureFavor };
}

/** 运行时装配：真实 economy 由调用方注入（见 townEconomyRuntime）。 */
export async function getTownNpcStockView({ worldId = 'default', npcId, refresh = false, design = false } = {}) {
  const db = getDb();
  const npc = loadNpc(db, npcId);
  // 只有拥有交易权限的居民才有货架，避免给普通居民误生成货品。
  if (!townCapabilities(npc).includes('trade')) throw townError('NOT_A_TRADER');
  const goods = await ensureNpcStock({ worldId, npcId: npc.id, force: refresh, design: refresh && design });
  return { npcId: npc.id, displayName: npc.display_name, favor: getNpcFavor(db, worldId, npc.id), goods, rolling: false };
}
