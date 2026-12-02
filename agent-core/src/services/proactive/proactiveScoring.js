import { getDb } from '../../db/index.js';
import { loadAffinity, loadOath } from '../emotionEngine.js';
import { getSoulState, isSoulEnabled } from '../soulEngine.js';

const clamp = (value, low, high) => Math.max(low, Math.min(value, high));

export function sigmoid(x, midpoint, steepness) {
  return 1 / (1 + Math.exp(-steepness * (x - midpoint)));
}

export function computeProactiveScore(hoursSince, affinity, compositeVad) {
  const timeScore = sigmoid(hoursSince ?? 999, 6, 0.2);
  const affinityScore = clamp(affinity / 100, 0, 1);
  const { valence, arousal, dominance } = compositeVad;
  const emotionScore = (valence + 1) / 2 * 0.4 + arousal * 0.35 + dominance * 0.25;
  const score = clamp(timeScore * 0.5 + affinityScore * 0.3 + emotionScore * 0.2, 0, 1);
  if (affinity < 20) return score * 0.05;
  if (affinity < 40) return score * 0.35;
  return score;
}

// 单参调用保留原有 1~15 小时映射。调度时传入关系档位，各自使用独立的间隔范围。
export function scoreToIntervalHours(score, { affinity = 50, isOath = false, pace = 1 } = {}) {
  if (affinity < 20) return clamp((72 - 24 * score / 0.05) * pace, 48, 72);
  if (affinity < 40) return clamp((36 - 16 * score / 0.35) * pace, 20, 36);
  const closeness = affinity >= 80 || isOath ? 0.85 : 1;
  return Math.max(1, 15 - score * 14) * closeness * pace;
}

export function updateNextProactiveAt(characterId, score) {
  const desire = isSoulEnabled() ? getSoulState(characterId)?.getValue('ExpressionDesire') : null;
  const soulPace = 1 + (0.5 - (desire ?? 0.5)) * 0.3;
  const hours = scoreToIntervalHours(score, {
    affinity: loadAffinity(characterId),
    isOath: loadOath(characterId),
    pace: soulPace * (0.7 + Math.random() * 0.6),
  });
  getDb().prepare("UPDATE characters SET next_proactive_at = datetime('now', ?) WHERE id = ?")
    .run(`+${Math.round(hours * 3600)} seconds`, characterId);
}
