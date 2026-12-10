import { rewardSeriesId } from './series.mjs'
import { isTeamMode, maxStamina, teamBonds } from '../bonds.mjs'

const winPacks = { duel: 1, relay: 2 }
const royaleRankRewards = [
  { packs: 5, tickets: 0 },
  { packs: 0, tickets: 100 },
  { packs: 0, tickets: 60 },
  { packs: 0, tickets: 40 },
  { packs: 0, tickets: 20 },
]
const relayExtraPackChance = .20
const streakTiers = [{ wins: 3, tickets: 20 }, { wins: 5, tickets: 40 }, { wins: 8, tickets: 60 }]

const trends = [
  ['festival', '特辑·华彩盛典', '带至少 1 张盛典系卡获胜', '单挑和车轮战的胜利奖券 +40%', '盛典系卡本场攻击和生命 +15%'],
  ['upset', '爆冷赏金赛', '带至少 1 张 N 卡获胜', '额外获得 30 闪粉'],
  ['light', '轻装上阵', '出战卡全部为 SR 或以下稀有度', '单挑和车轮战的奖券 ×2'],
  ['bonds', '羁绊狂欢', '在 3v3 车轮战中激活至少 2 条羁绊并获胜', '卡包进度 +1，集满 3 格获得 1 包'],
]
export function seasonView(state) {
  const matches = state.matches || 0
  const cycle = Math.floor(matches / 3)
  const refreshed = state.trendRefreshCycle === cycle
  const [id, name, objective, reward, modifier] = trends[(cycle + (state.trendOffset || 0)) % trends.length]
  const description = [modifier, objective, reward].filter(Boolean).join('，')
  return { matches, trend: { id, name, description, objective, reward, modifier, left: 3 - matches % 3, refreshed },
    relayStreak: state.relayStreak || 0, packProgress: state.packProgress || 0,
    rewards: { winPacks, royaleRankRewards, relayExtraPackChance, streakTiers } }
}
export function refreshTrend(state) {
  state.trendRefreshCycle = Math.floor((state.matches || 0) / 3)
  state.trendOffset = (state.trendOffset || 0) + 1
}
export function battlePrizes(state, battle, dealPack, random = Math.random) {
  const team = battle.fighters.filter(c => c.side === 'player')
  const { won, score } = battle.result
  const relay = isTeamMode(battle.mode)
  const royale = battle.mode === 'royale'
  const rankReward = royale ? royaleRankRewards[battle.result.rank - 1] : null
  const winStreak = won ? (state.wallet?.streak ?? 0) + 1 : 0
  const streakTickets = streakTiers.findLast(tier => winStreak >= tier.wins)?.tickets ?? 0
  const { bonds, bonusPercent } = teamBonds(relay ? team : [])
  const base = (won ? 16 : 7) + Math.min(20, Math.floor(score / 12))
  const trend = battle.trend
  let tickets = royale ? (rankReward?.tickets ?? 0) : base * (relay ? 2 : 1) * (1 + bonusPercent / 100) * 1.35
  let dust = relay ? Math.round((won ? 8 : 4) * (1 + bonusPercent / 100)) : 0
  if (!royale && trend === 'festival' && won && team.some(c => c.lineage === 'festival')) tickets *= 1.4
  if (trend === 'upset' && won && team.some(c => c.rarity === 'N')) dust += 30
  if (!royale && trend === 'light' && team.every(c => ['N','R','SR'].includes(c.rarity))) tickets *= 2
  let packCount = royale
    ? (rankReward?.packs ?? 0)
    : (won ? winPacks[battle.mode] : 0)
  if (won && battle.mode === 'duel' && battle.result.close) packCount++
  let packProgress = state.packProgress || 0
  if (trend === 'bonds' && won && bonds.length >= 2) {
    packProgress++
    if (packProgress >= 3) {
      packProgress -= 3
      packCount++
    }
  }
  if (relay && won && random() < relayExtraPackChance) packCount++
  const seriesId = battle.rewardSeriesId || rewardSeriesId(state)
  const packs = Array.from({ length: packCount }, () => dealPack(state, seriesId, 'standard'))
  const relayStreak = relay ? (won ? (state.relayStreak || 0) + 1 : 0) : state.relayStreak || 0
  return { tickets: Math.round(tickets) + streakTickets, streakTickets, dust, packs, bonusPercent, packProgress, relayStreak }
}

export function advanceSeason(state, battle, catalog) {
  const team = battle.fighters.filter(c => c.side === 'player')
  const { packProgress, relayStreak } = battle.prizes
  state.packProgress = packProgress
  state.relayStreak = relayStreak
  state.matches = (state.matches || 0) + 1
  const used = new Set(team.map(c => c.id))
  for (const [id, owned] of Object.entries(state.cards)) {
    const card = catalog.get(id)
    if (!card) continue
    const max = maxStamina(card.rarity), played = used.has(id)
    owned.stamina = Math.min(max, Math.max(0, (owned.stamina ?? max) + (played ? -1 : 1)))
  }
}
