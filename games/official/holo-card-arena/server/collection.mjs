import { randomUUID } from 'node:crypto'
import { isDeepStrictEqual } from 'node:util'

export const SERIES = [
  { id: 1, name: '日常与微光', price: 40 },
  { id: 2, name: '华彩礼装', price: 40 },
  { id: 3, name: '异界武装', price: 40 },
  { id: 4, name: '乖离与秘藏', price: 40 },
]
export const RARITIES = ['N', 'R', 'SR', 'SSR', 'UR']
const EDITION_QUOTAS = { UR: 5, SSR: 10, SR: 20, R: 30, N: 35 }
const EDITION_RARITIES = Object.entries(EDITION_QUOTAS).flatMap(([rarity, count]) => Array(count).fill(rarity))
export const EDITION_SIZE = EDITION_RARITIES.length
export const MAX_BREAKS = 5
const DUST = [4, 8, 24, 55, 110]
const FOIL_RATE = { N: 0.1, R: 0.1, SR: 0.08, SSR: 0.06, UR: 0.05 }
const FOIL_DUST_MULTIPLIER = 5
const FOIL_REVERSAL_RATE = 0.4
const FOIL_UPGRADE_REVERSAL_RATE = 0.8
const CRAFT_COST = [16, 28, 80, 180, 400]
const FORMS = [
  ['日常型', '社团型', '晨光型', '星愿型', '破晓型'],
  ['学徒型', '便装型', '炎夏型', '华宴型', '圣夜型'],
  ['侦察型', '侍从型', '机装型', '异界型', '终焉型'],
  ['镜像型', '幻装型', '秘藏型', '花嫁型', '乖离型'],
]
const CLASS = ['saber', 'caster', 'shielder', 'ranger']
const SKILLS = {
  saber: ['折光拔刃', '打出 170% 威力的斩击', 'strike', 1.7, '这一线亮光，会记得我的名字。'],
  caster: ['天幕星火', '打出 155% 威力并附加两次灼烧', 'burn', 1.55, '让星光在下一拍落下。'],
  shielder: ['不落之环', '打出 120% 威力并获得自身生命上限 16% 的护盾', 'shield', 1.2, '这一次，我会守住。'],
  ranger: ['双弧追闪', '以 135% 威力命中，随后追加追击', 'combo', 1.35, '等你回头，我已经赢啦。'],
  ex: ['蚀月重构', '打出 180% 威力，汲取命中伤害的 30%', 'drain', 1.8, '把另一面的月亮，还给我。'],
}
const isLegacyActor = id => /^house-[0-3]$/.test(id)
export const isLegacyCard = id => /^s[1-4]-house-[0-3]-[0-4]$/.test(id)
export const fault = (message, status = 400) => Object.assign(new Error(message), { status })
const cardId = (seriesId, actorId, tier) => `s${seriesId}-${actorId}-${tier}`
const editionNumber = index => `${String(index + 1).padStart(3, '0')}/${EDITION_SIZE}`

export function initialState() {
  return {
    version: 1, actionToken: randomUUID(), wallet: { tickets: 0, dust: 0, streak: 0 }, roster: [], editions: {}, cards: {}, forge: {}, pool: [],
    packs: [], pity: {}, team: [], starterGranted: false, activeBattle: null, lastBattle: null,
    lastOpen: null, receipts: [],
  }
}

// Keep card IDs stable. Archived cards stay available to owners and previously issued packs.
export function syncRoster(state, residents = []) {
  const rows = residents.filter(row => row?.name && row.id != null && !isLegacyActor(row.id))
  const active = new Set(rows.map(row => row.id))
  const previous = new Map(state.roster.map(actor => [actor.id, actor]))
  let changed = false
  for (const actor of state.roster) {
    if (!active.has(actor.id) && actor.active !== false) {
      actor.active = false
      changed = true
    }
  }
  for (const row of rows) {
    const prior = previous.get(row.id)
    const next = {
      id: row.id, name: row.name, active: true, artUrl: row.artUrl || '',
      standingUrl: row.standingUrl || '',
      expressions: (row.expressions || []).map(slot => typeof slot === 'string' ? slot : slot.url).filter(Boolean).slice(0, 16),
      artIndex: prior?.artIndex ?? row.artIndex ?? state.roster.length % 4,
    }
    if (!prior) {
      state.roster.push(next)
      changed = true
    } else if (!isDeepStrictEqual(prior, next)) {
      Object.assign(prior, next)
      changed = true
    }
  }
  if (state.team.some(isLegacyCard)) {
    state.team = state.team.filter(id => !isLegacyCard(id))
    changed = true
  }
  if (syncEditions(state)) changed = true
  if (changed) {
    state.rosterVersion = (state.rosterVersion || 0) + 1
    state.cardsVersion = (state.cardsVersion || 0) + 1
  }
  return changed
}

export function getSeries(id) {
  const series = SERIES.find(series => series.id === Number(id))
  if (!series) throw fault('没有找到这套主题弹')
  return series
}

export function hash(text) {
  let h = 2166136261
  for (const ch of String(text)) h = Math.imul(h ^ ch.codePointAt(0), 16777619)
  return h >>> 0
}

function syncEditions(state) {
  const active = state.roster.filter(actor => actor.active !== false && !isLegacyActor(actor.id))
  const outstanding = new Set([...state.packs, state.activeBattle?.drop].flatMap(pack => pack?.cardIds || []))
  const priority = id => Object.hasOwn(state.cards, id) ? 2 : outstanding.has(id) ? 1 : 0
  const editions = {}
  for (const series of SERIES) {
    const prior = state.editions?.[series.id] || []
    const slots = []
    for (const [rarity, count] of Object.entries(EDITION_QUOTAS)) {
      const tier = RARITIES.indexOf(rarity)
      const candidates = active.map(actor => cardId(series.id, actor.id, tier))
      const remaining = new Set(candidates)
      const group = Array.from({ length: count }, (_, i) => {
        const id = prior[slots.length + i]
        return remaining.delete(id) ? id : null
      })
      const additions = [...remaining].sort((a, b) => priority(b) - priority(a) || hash(a) - hash(b))
      let next = 0
      slots.push(...group.map(id => id || additions[next++] || null))
    }
    editions[series.id] = slots
  }
  if (isDeepStrictEqual(state.editions, editions)) return false
  state.editions = editions
  return true
}

export function editionEntries(state, catalog, seriesId) {
  const slots = state.editions?.[seriesId] || []
  return EDITION_RARITIES.map((rarity, index) => catalog.get(slots[index]) || {
    id: `slot-${seriesId}-${index + 1}`, name: '待发行', rarity, number: editionNumber(index), available: false,
  })
}

export function buildCatalog(state) {
  const result = new Map()
  for (const series of SERIES) {
    const editionNumbers = new Map((state.editions?.[series.id] || []).map((id, index) => [id, index + 1]))
    state.roster.forEach((actor, index) => {
      if (isLegacyActor(actor.id)) return
      const baseSeed = hash(cardId(series.id, actor.id, 0))
      const baseClass = CLASS[hash(actor.id + '/' + series.id + '/N') % 4]
      const baseAtk = 118 + (baseSeed % 16) + (baseClass === 'saber' ? 17 : 0)
      const baseHp = 640 + (baseSeed % 73) + (baseClass === 'shielder' ? 135 : 0)
      RARITIES.forEach((rarity, tier) => {
        const formPrefix = FORMS[series.id - 1][tier]
        const id = cardId(series.id, actor.id, tier)
        const editionSlot = editionNumbers.get(id) || 0
        const seed = hash(id), skillSeed = hash(actor.id + '/' + series.id + '/' + rarity)
        const classId = tier === 4 && seed % 7 === 0 ? 'ex' : CLASS[skillSeed % 4]
        const rarityPercent = 115 ** tier, rarityBase = 100 ** tier
        const [skillName, skillEffect, skillType, multiplier, quote] = SKILLS[classId]
        const collectionOrder = index * RARITIES.length + tier + 1
        const serial = String(collectionOrder).padStart(3, '0')
        const total = String(state.roster.length * RARITIES.length).padStart(3, '0')
        const cutoutUrl = actor.expressions[skillSeed % actor.expressions.length] || actor.standingUrl || ''
        const scene = `./assets/series-${series.id}.webp`
        const layered = tier >= 3 && Boolean(cutoutUrl)
        result.set(id, {
          id, characterId: actor.id, characterName: actor.name, retired: actor.active === false, classId, rarity, formKey: rarity, formPrefix,
          seriesId: series.id, seriesName: series.name, editionSlot, collectionOrder,
          number: editionSlot ? editionNumber(editionSlot - 1) : serial + '/' + total, name: formPrefix + actor.name,
          atk: Math.round(baseAtk * rarityPercent / rarityBase),
          hp: Math.round(baseHp * rarityPercent / rarityBase),
          skillName, skillEffect, skillType, multiplier, quote,
          cutoutUrl, artLayout: tier < 3 ? 'cutout' : layered ? 'layered' : 'scene',
          artUrl: layered ? scene : cutoutUrl || actor.artUrl || scene, sceneSubjectUrl: layered ? cutoutUrl : '',
          artIndex: actor.artIndex, artStatus: 'fallback', craftCost: CRAFT_COST[tier],
        })
      })
    })
  }
  return result
}

export function cardView(base, owned, forge) {
  const card = forge ? forge.decorate({ ...base }) : { ...base }
  const { breaks = 0, coating = 0, wins = 0, kills = 0 } = owned || {}
  const isFoil = owned?.isFoil === true
  const coatCost = ['N', 'R', 'SR'].includes(base.rarity) && coating < 2 ? [32, 80][coating] : 0
  const foilCost = owned && !isFoil ? baseDust(base.rarity) * FOIL_DUST_MULTIPLIER : 0
  const normalAtk = finalStat(base.atk, breaks, false, coating)
  const normalHp = finalStat(base.hp, breaks, false, coating)
  const foilAtk = finalStat(base.atk, breaks, true, coating)
  const foilHp = finalStat(base.hp, breaks, true, coating)
  return { ...card, breaks, maxBreaks: MAX_BREAKS, coating, wins, kills, owned: Boolean(owned), coatCost, isFoil, foilCost,
    normalAtk, normalHp, foilAtk, foilHp, atk: isFoil ? foilAtk : normalAtk, hp: isFoil ? foilHp : normalHp }
}

const baseDust = rarity => DUST[RARITIES.indexOf(rarity)]

export function finalStat(baseStat, breakLevel, isFoil, coating = 0) {
  const breaks = Math.min(MAX_BREAKS, Math.max(0, breakLevel))
  const breakMultiplier = 1 + 0.05 * breaks
  const foilMultiplier = isFoil ? 1.1 : 1
  // Keep the original additive calculation and operation order for earned legacy coating levels.
  const beforeFoil = coating ? baseStat * (100 + breaks * 5 + coating * 10) / 100 : baseStat * breakMultiplier
  return Math.round(beforeFoil * foilMultiplier)
}

const choose = (items, random) => items[Math.floor(random() * items.length)]
export const isDrawable = card => Boolean(card?.editionSlot && !card.retired)

export function replaceLegacyCards(pack, catalog) {
  if (!pack.cardIds.some(isLegacyCard)) return pack
  // The original draw already advanced pity. Substitute only the character at each rolled rarity.
  const pool = [...catalog.values()].filter(card => card.seriesId === pack.seriesId && isDrawable(card))
  if (!pool.length) throw fault('请先在邻舍招募角色，再拆开卡包', 409)
  const cardIds = pack.cardIds.map(id => {
    if (!isLegacyCard(id)) return id
    const rarity = RARITIES[Number(id.at(-1))]
    return choose(pool.filter(card => card.rarity === rarity), Math.random).id
  })
  // The same original ID can occur on more than one card. Only the finale can be refined.
  return { ...pack, cardIds, refineId: pack.refineId ? cardIds.at(-1) : null }
}

// Four inexpensive impressions and one finale. Concentrating rare rolls in the finale
// keeps the original draw and pity independent of illustration availability.
// Natural finale rates account for the 10/40/100 pack guarantees (per-card totals are
// approximately 2.9%, 1.3%, 0.37%); N:R splits the remaining mass in a 72:23.4 ratio.
export function rollPack(state, catalog, seriesId, kind = 'standard', random = Math.random,
  isReady = id => state.forge?.[id]?.status === 'ready') {
  const series = getSeries(seriesId)
  const pool = [...catalog.values()].filter(card => card.seriesId === series.id && isDrawable(card))
  if (!pool.length) throw fault('当前主题弹没有可用卡片', 409)
  const counter = state.pity[series.id] ||= { SR: 0, SSR: 0, UR: 0 }
  const normalTier = () => random() < 23.4 / 95.4 ? 1 : 0
  const roll = random()
  let tier = roll < 0.0139 ? 4 : roll < 0.0766 ? 3 : roll < 0.1997 ? 2 : normalTier()
  if (kind === 'premium' || counter.SR >= 9) tier = Math.max(tier, 2)
  if (counter.SSR >= 39) tier = Math.max(tier, 3)
  if (counter.UR >= 99) tier = 4
  for (const [i, rarity] of RARITIES.entries()) {
    if (i >= 2) counter[rarity] = tier >= i ? 0 : counter[rarity] + 1
  }
  const cardIds = Array.from({ length: 4 }, () => {
    const normal = RARITIES[normalTier()]
    return choose(pool.filter(card => card.rarity === normal), random).id
  })
  const featured = pool.filter(card => card.rarity === RARITIES[tier])
  const prepared = featured.filter(card => state.pool.includes(card.id) && !state.cards[card.id])
  const ready = prepared.filter(card => isReady(card.id))
  const finale = choose(ready.length ? ready : prepared.length ? prepared : featured, random)
  state.pool = state.pool.filter(id => id !== finale.id)
  cardIds.push(finale.id)
  const foilSlots = cardIds.map(id => random() < FOIL_RATE[catalog.get(id).rarity])
  return { id: randomUUID(), seriesId: series.id, kind, cardIds, foilSlots, refineId: tier > 0 ? finale.id : null }
}

// Freeze each slot before the next copy of the same card can mutate the inventory.
export function revealDelta(card, prev, next, gain, dustGain = 0) {
  const prevBreakLevel = prev.breaks, newBreakLevel = next.breaks
  const didLimitBreak = newBreakLevel > prevBreakLevel
  const stats = (level, foil) => ['atk', 'hp'].map(key => finalStat(card[key], level, foil, next.coating))
  const [beforeAtk, beforeHp] = stats(prevBreakLevel, prev.isFoil)
  const [afterBreakAtk, afterBreakHp] = stats(newBreakLevel, prev.isFoil)
  const [finalAtk, finalHp] = stats(newBreakLevel, next.isFoil)
  return { isNew: gain === 'new', didLimitBreak, prevBreakLevel, newBreakLevel,
    isMaxBreakNow: didLimitBreak && newBreakLevel === MAX_BREAKS,
    isFoil: next.isFoil, didFoilUpgrade: gain !== 'new' && !prev.isFoil && next.isFoil,
    overflowDust: dustGain, dustMultiplier: dustGain / baseDust(card.rarity),
    statStages: { beforeAtk, beforeHp, afterBreakAtk, afterBreakHp, finalAtk, finalHp } }
}

export function addCard(state, card, { isFoil = false, random = Math.random } = {}) {
  state.cardsVersion = (state.cardsVersion || 0) + 1
  let gain = 'new', dustMultiplier = 0
  const existing = state.cards[card.id]
  const wasFoil = existing?.isFoil === true
  const previous = { breaks: existing?.breaks ?? 0, isFoil: wasFoil }
  const foilUpgradeFromNormal = Boolean(existing && !wasFoil && isFoil)
  if (!existing) state.cards[card.id] = { breaks: 0, coating: 0, wins: 0, kills: 0, isFoil }
  else if (existing.breaks < MAX_BREAKS) {
    existing.breaks++
    gain = 'break'
    if (wasFoil && isFoil) dustMultiplier = 1
  } else {
    dustMultiplier = !isFoil ? 1 : foilUpgradeFromNormal ? 2 : 3
    gain = 'dust'
  }
  const owned = state.cards[card.id]
  owned.isFoil = wasFoil || isFoil
  const dustGain = dustMultiplier * baseDust(card.rarity)
  state.wallet.dust += dustGain
  let foilRevealMode = 'none'
  if (isFoil) {
    const reversalRate = foilUpgradeFromNormal ? FOIL_UPGRADE_REVERSAL_RATE : FOIL_REVERSAL_RATE
    foilRevealMode = random() < reversalRate ? 'reversal' : 'direct'
  }
  if (state.team.length < 3 && !state.team.includes(card.id)) state.team.push(card.id)
  return { id: card.id, gain, dustGain, breaks: owned.breaks, coating: owned.coating, drawnIsFoil: isFoil,
    foilUpgradeFromNormal, foilRevealMode, ...revealDelta(card, previous, owned, gain, dustGain) }
}
