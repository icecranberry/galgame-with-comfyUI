export function getActiveTownEffect(db, now = new Date()) {
  const timestamp = now.toISOString();
  return db.prepare(`SELECT * FROM god_world_events
    WHERE kind='town_effect' AND status='active' AND created_at<=? AND expires_at>?
    ORDER BY id DESC LIMIT 1`).get(timestamp, timestamp) || null;
}

export function buildTownEffectBlock(effect) {
  if (!effect) return '';
  return `<town_effect>
当前全镇居民共同受到「${effect.title}」影响，包括你与身边的居民。请在言行中自然体现这个临时状态。
${[effect.fact, effect.appearance].filter(Boolean).join('\n')}
</town_effect>`;
}
