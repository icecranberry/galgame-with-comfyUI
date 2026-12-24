/**
 * 小镇 NPC 货架调度器
 *
 * 有交易权限的居民每 3 天换一批货（1~5 件）。这里在后台周期性检测：
 *   - 货架为空、售罄或到期时从本地道具池换货，不请求文字或图片模型。
 */

import { getDb } from '../../db/index.js';
import { config } from '../../config.js';
import { rollNpcStock, stockNeedsRoll } from './townNpcStockService.js';
import { townCapabilities } from './townCapabilities.js';

const TICK_INTERVAL_MS = 3 * 60 * 1000;
const FIRST_TICK_DELAY_MS = 25 * 1000;
const MAX_ROLLS_PER_TICK = 3;

let timer = null;
let startupTimer = null;
let processing = false;

export function tradeNpcsDue(db, worldId, now) {
  const npcs = db.prepare('SELECT * FROM town_npcs WHERE town_enabled = 1 ORDER BY id').all();
  return npcs.filter(npc => townCapabilities(npc).includes('trade') && stockNeedsRoll(db, worldId, npc.id, now));
}

async function tick() {
  if (processing || !config.features.town) return;
  processing = true;
  try {
    const db = getDb();
    const world = db.prepare('SELECT world_id FROM town_world_state WHERE singleton = 1').get();
    if (!world?.world_id) return;
    const now = Date.now();
    const due = tradeNpcsDue(db, world.world_id, now);
    for (const npc of due.slice(0, MAX_ROLLS_PER_TICK)) {
      try {
        const goods = await rollNpcStock({ worldId: world.world_id, npcId: npc.id, force: true });
        console.log(`[townStock] rolled ${goods.length} goods for ${npc.display_name}`);
      } catch (err) {
        console.error(`[townStock] roll failed for npc ${npc.id}:`, err?.message || err);
      }
    }
  } catch (err) {
    console.error('[townStock] tick error:', err?.message || err);
  } finally {
    processing = false;
  }
}

export function startTownNpcStockScheduler() {
  if (timer) return;
  startupTimer = setTimeout(() => { startupTimer = null; tick().catch(() => {}); }, FIRST_TICK_DELAY_MS);
  timer = setInterval(() => { tick().catch(() => {}); }, TICK_INTERVAL_MS);
  console.log('[townStock] 店家听令，补货巡查开始。每 3 分钟检查一次，货架每 3 天换货');
}

export function stopTownNpcStockScheduler() {
  if (startupTimer) { clearTimeout(startupTimer); startupTimer = null; }
  if (!timer) return;
  clearInterval(timer);
  timer = null;
  console.log('[townStock] scheduler stopped');
}

export function restartTownNpcStockScheduler() {
  stopTownNpcStockScheduler();
  startTownNpcStockScheduler();
}

/** 供测试 / 手动触发使用：跑一轮后台检测。 */
export async function runTownNpcStockTick() {
  await tick();
}
