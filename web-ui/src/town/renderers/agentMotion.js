// Shared Canvas/HD2D motion in projected world pixels.
export function agentBob(agent, pos, nowMs) {
  if (agent.sleeping) return 0
  if (pos.moving) return Math.abs(Math.sin(nowMs / 110)) * 2.2
  // 脚步只跟随实际路径。站定时，心情好会轻快一点，困乏的居民动作更小。
  const mood = agent.life?.feeling?.value
  const tired = agent.life?.lowNeed === 'energy' || mood <= -0.1
  const lively = !tired && mood >= 0.35
  const period = tired ? 1200 : lively ? 740 : 900
  return Math.sin(nowMs / period + (agent.npcId || 0)) * (tired ? 0.55 : lively ? 1.55 : 1.1)
}
