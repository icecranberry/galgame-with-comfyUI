import { randomUUID } from 'node:crypto'
import { isDeepStrictEqual } from 'node:util'

export const SERIES = [
  { id: 1, name: '日常与微光', price: 40 },
  { id: 2, name: '华彩礼装', price: 40 },
  { id: 3, name: '异界武装', price: 40 },
  { id: 4, name: '乖离与秘藏', price: 40 },
]
export const RARITIES = ['N', 'R', 'SR', 'SSR', 'UR']
const MULTIPLIERS = [1, 1.15, 1.32, 1.52, 1.75]
const DUST = [4, 8, 24, 55, 110]
const CRAFT_COST = [16, 28, 80, 180, 400]
const FORMS = [
  ['日常型', '社团型', '晨光型', '星愿型', '破晓型'],
  ['学徒型', '便装型', '炎夏型', '华宴型', '圣夜型'],
  ['侦察型', '侍从型', '机装型', '异界型', '终焉型'],
  ['镜像型', '幻装型', '秘藏型', '花嫁型', '乖离型'],
]
const SERIES_LORE = [
  '故事始于街角一盏没有熄灭的灯。寻常的清晨也会被收藏家镶进金边。',
  '钟声敲过第十二下，百褶衣摆依旧留着舞池里的星屑。',
  '那道照亮天际的轨迹，曾经只是工坊草图上一笔未干的银墨。',
  '两面镜子之间藏着另一种人生。只有在棱镜转动的那一瞬，才看得见原貌。',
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

export function initialState() {
  return {
    version: 1, actionToken: randomUUID(), wallet: { tickets: 0, dust: 0, streak: 0 }, roster: [], cards: {}, forge: {}, pool: [],
    packs: [], pity: {}, team: [], starterGranted: false, activeBattle: null, lastBattle: null,
    lastOpen: null, receipts: [],
  }
}

// Never renumber published forms. Residents leaving the host keep their collected editions.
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

export function buildCatalog(state) {
  const result = new Map()
  for (const series of SERIES) {
    state.roster.forEach((actor, index) => {
      if (isLegacyActor(actor.id)) return
      RARITIES.forEach((rarity, tier) => {
        const formPrefix = FORMS[series.id - 1][tier]
        const id = 's' + series.id + '-' + actor.id + '-' + tier
        const seed = hash(id), skillSeed = hash(actor.id + '/' + series.id + '/' + rarity)
        const classId = tier === 4 && seed % 7 === 0 ? 'ex' : CLASS[skillSeed % 4]
        const [skillName, skillEffect, skillType, multiplier, quote] = SKILLS[classId]
        const serial = String(index * RARITIES.length + tier + 1).padStart(3, '0')
        const total = String(state.roster.length * RARITIES.length).padStart(3, '0')
        const residentArt = actor.expressions.length ? actor.expressions[skillSeed % actor.expressions.length] : actor.artUrl
        result.set(id, {
          id, characterId: actor.id, characterName: actor.name, retired: actor.active === false, classId, rarity, formKey: rarity, formPrefix,
          seriesId: series.id, seriesName: series.name, number: serial + '/' + total, name: formPrefix + '·' + actor.name,
          atk: Math.round((118 + (seed % 16) + (classId === 'saber' ? 17 : 0)) * MULTIPLIERS[tier]),
          hp: Math.round((640 + (seed % 73) + (classId === 'shielder' ? 135 : 0)) * MULTIPLIERS[tier]),
          skillName, skillEffect, skillType, multiplier, quote, bio: SERIES_LORE[series.id - 1],
          artUrl: residentArt || `./assets/series-${series.id}.webp`,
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
  const bonus = 1 + breaks * 0.06 + coating * 0.10
  const coatCost = ['N', 'R', 'SR'].includes(base.rarity) && coating < 2 ? [32, 80][coating] : 0
  return { ...card, breaks, coating, wins, kills, owned: Boolean(owned), coatCost,
    atk: Math.round(base.atk * bonus), hp: Math.round(base.hp * bonus) }
}

const choose = (items, random) => items[Math.floor(random() * items.length)]

export function replaceLegacyCards(pack, catalog) {
  if (!pack.cardIds.some(isLegacyCard)) return pack
  // The original draw already advanced pity. Substitute only the character at each rolled rarity.
  const pool = [...catalog.values()].filter(card => card.seriesId === pack.seriesId && !card.retired)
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
// allows exactly one illustration job per pack without redrawing or swapping any roll.
// Natural finale rates account for the 10/40/100 pack guarantees (per-card totals are
// approximately 2.9%, 1.3%, 0.37%); N:R splits the remaining mass in a 72:23.4 ratio.
export function rollPack(state, catalog, seriesId, kind = 'standard', random = Math.random,
  isReady = id => state.forge?.[id]?.status === 'ready') {
  const series = getSeries(seriesId)
  const pool = [...catalog.values()].filter(card => card.seriesId === series.id && !card.retired)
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
  return { id: randomUUID(), seriesId: series.id, kind, cardIds, refineId: tier > 0 ? finale.id : null }
}

export function addCard(state, card) {
  state.cardsVersion = (state.cardsVersion || 0) + 1
  let gain = 'new', dustGain = 0
  const existing = state.cards[card.id]
  if (!existing) state.cards[card.id] = { breaks: 0, coating: 0, wins: 0, kills: 0 }
  else if (existing.breaks < 4) {
    existing.breaks++
    gain = 'break'
  } else {
    dustGain = DUST[RARITIES.indexOf(card.rarity)]
    state.wallet.dust += dustGain
    gain = 'dust'
  }
  if (state.team.length < 3 && !state.team.includes(card.id)) state.team.push(card.id)
  return { id: card.id, gain, dustGain, breaks: state.cards[card.id].breaks }
}
