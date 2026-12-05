import { isTeamMode, maxStamina, teamBonds } from '../bonds.mjs'

const trends = [
  ['festival', '特辑·华彩盛典', '带至少 1 张盛典系卡获胜', '胜利奖券 +40%', '盛典系卡本场攻击和生命 +15%'],
  ['upset', '爆冷赏金赛', '带至少 1 张 N 卡获胜', '额外获得 30 闪粉'],
  ['light', '轻装上阵', '出战卡全部为 SR 或以下稀有度', '本场奖券 ×2'],
  ['bonds', '羁绊狂欢', '在车轮战或征服杯中激活至少 2 条羁绊并获胜', '卡包进度 +1，集满 3 格获得标准包'],
]
export function seasonView(state) {
  const matches = state.matches || 0
  const cycle = Math.floor(matches / 3)
  const refreshed = state.trendRefreshCycle === cycle
  const [id, name, objective, reward, modifier] = trends[(cycle + (state.trendOffset || 0)) % trends.length]
  const description = [modifier, objective, reward].filter(Boolean).join('，')
  return { matches, trend: { id, name, description, objective, reward, modifier, left: 3 - matches % 3, refreshed },
    cup: state.cup || { stage: 1, locked: [] }, relayStreak: state.relayStreak || 0, packProgress: state.packProgress || 0 }
}
export function refreshTrend(state) {
  state.trendRefreshCycle = Math.floor((state.matches || 0) / 3)
  state.trendOffset = (state.trendOffset || 0) + 1
}
export function battlePrizes(state, battle, dealPack, random = Math.random) {
  const team = battle.fighters.filter(c => c.side === 'player')
  const { won, score } = battle.result
  const relay = isTeamMode(battle.mode)
  const { bonds, bonusPercent } = teamBonds(relay ? team : [])
  const base = (won ? 16 : 7) + Math.min(20, Math.floor(score / 12))
  const highlighted = team.filter(c => (c.highlightMatchesLeft ?? 2) > 0).length
  const trend = battle.trend
  let tickets = base * (relay ? 2 : 1) * (1 + bonusPercent / 100) * (1 + .35 * highlighted / team.length)
  let dust = relay ? Math.round((won ? 8 : 4) * (1 + bonusPercent / 100)) : 0
  if (trend === 'festival' && won && team.some(c => c.lineage === 'festival')) tickets *= 1.4
  if (trend === 'upset' && won && team.some(c => c.rarity === 'N')) dust += 30
  if (trend === 'light' && team.every(c => ['N','R','SR'].includes(c.rarity))) tickets *= 2
  const extraPacks = []
  const extra = kind => extraPacks.push(dealPack(state, 1 + Math.floor(random() * 4), kind))
  let packProgress = state.packProgress || 0
  if (trend === 'bonds' && won && bonds.length >= 2) {
    packProgress++
    if (packProgress >= 3) { packProgress -= 3; extra('standard') }
  }
  let relayStreak = state.relayStreak || 0
  if (relay) {
    relayStreak = won ? relayStreak + 1 : 0
    if (won && random() < .20) extra('standard')
    if (won && relayStreak % 3 === 0) extra('premium')
  }
  const cupCleared = battle.mode === 'cup' && won && battle.cupStage === 3
  if (cupCleared) extra('premium')
  return { tickets: Math.round(tickets), dust, extraPacks, cupCleared, bonusPercent, packProgress, relayStreak }
}

export function advanceSeason(state, battle, catalog) {
  const team = battle.fighters.filter(c => c.side === 'player')
  const { cupCleared, packProgress, relayStreak } = battle.prizes
  state.packProgress = packProgress
  state.relayStreak = relayStreak
  if (battle.mode === 'cup') {
    const cup = seasonView(state).cup
    state.cup = battle.result.won && !cupCleared ? { stage: cup.stage + 1, locked: [...cup.locked, ...team.map(c => c.id)] } : { stage: 1, locked: [] }
  }
  state.matches = (state.matches || 0) + 1
  const used = new Set(team.map(c => c.id))
  for (const [id, owned] of Object.entries(state.cards)) {
    const card = catalog.get(id)
    if (!card) continue
    const max = maxStamina(card.rarity), played = used.has(id)
    owned.stamina = Math.min(max, Math.max(0, (owned.stamina ?? max) + (played ? -1 : 2)))
    owned.highlightMatchesLeft = state.matches % 10 ? Math.max(0, (owned.highlightMatchesLeft ?? 2) - Number(played)) : 2
  }
}
