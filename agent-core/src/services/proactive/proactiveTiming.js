const HOUR_MS = 3_600_000;

export function getProactiveMode(features) {
  if (features.proactiveChat === false || (features.proactiveChatFreq ?? 1) <= 0) return 'off';
  return features.proactiveChatMode === 'interval' ? 'interval' : 'smart';
}

/** 固定档为全局间隔。系数 1 表示 2 小时，范围为 15 分钟至 24 小时。 */
export function getProactiveIntervalMs(features) {
  if (getProactiveMode(features) !== 'interval') return null;
  const frequency = Number(features.proactiveChatFreq ?? 1);
  if (!Number.isFinite(frequency)) return 2 * HOUR_MS;
  return Math.round(2 * HOUR_MS / Math.min(8, Math.max(1 / 12, frequency)));
}
