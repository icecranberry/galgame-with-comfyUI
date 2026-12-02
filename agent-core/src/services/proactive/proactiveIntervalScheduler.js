import { randomUUID } from 'node:crypto';
import { config } from '../../config.js';
import { getSetting, setSetting } from '../../db/settings.js';
import { getProactiveIntervalMs } from './proactiveTiming.js';

const KEY = 'proactive_interval_schedule';

function readSchedule() {
  const stored = getSetting(KEY);
  try { return JSON.parse(stored); } catch { return null; }
}

function saveSchedule(state) {
  setSetting(KEY, JSON.stringify(state));
}

export function resetProactiveIntervalSchedule(now = Date.now()) {
  const intervalMs = getProactiveIntervalMs(config.features);
  const state = intervalMs
    ? { revision: randomUUID(), intervalMs, nextAt: now + intervalMs, lastCharacterId: null }
    : null;
  saveSchedule(state);
  return state;
}

export function getProactiveIntervalSchedule(now = Date.now()) {
  const intervalMs = getProactiveIntervalMs(config.features);
  if (!intervalMs) return null;
  const state = readSchedule();
  if (state?.intervalMs === intervalMs && Number.isFinite(state.nextAt) && state.revision) return state;
  return resetProactiveIntervalSchedule(now);
}

/** 调用方按上一位角色筛选候选。只有新消息实际落库才更新上一位角色。 */
export async function runIntervalProactiveTick(sendGreeting) {
  const now = Date.now();
  const state = getProactiveIntervalSchedule(now);
  if (!state || state.nextAt > now) return false;

  // 等待生成前先占用这个时段；离线错过的多个时段合并为这一次。
  const reserved = { ...state, revision: randomUUID(), nextAt: now + state.intervalMs };
  saveSchedule(reserved);
  const characterId = await sendGreeting(state.lastCharacterId);
  if (characterId == null) return false;
  // 切换档位可能已重置排期。旧任务不得覆盖新排期。
  if (readSchedule()?.revision === reserved.revision && getProactiveIntervalMs(config.features) === state.intervalMs) {
    reserved.lastCharacterId = characterId;
    const completedAt = Date.now();
    if (reserved.nextAt <= completedAt) reserved.nextAt = completedAt + state.intervalMs;
    saveSchedule(reserved);
  }
  return true;
}
