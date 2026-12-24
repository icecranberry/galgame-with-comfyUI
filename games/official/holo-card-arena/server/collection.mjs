import { initializeSeries, refreshManifests, seriesList } from './series.mjs'
import { maxStamina } from '../bonds.mjs'
import { curseSkills, standardSkills, skillById } from './skillsCatalog.mjs'
import { randomUUID } from 'node:crypto'
import { isDeepStrictEqual } from 'node:util'

export const SERIES = [
  { id: 1, name: '日常与微光', price: 40 },
  { id: 2, name: '华彩礼装', price: 40 },
  { id: 3, name: '异界武装', price: 40 },
  { id: 4, name: '乖离与秘藏', price: 40 },
]
export const RARITIES = ['N', 'R', 'SR', 'SSR', 'UR']
export const STARTER_SERIES = SERIES.slice(0, 2)
export const needsGeneratedArt = rarity => rarity === 'SSR' || rarity === 'UR'
// Exclusive per-card weights out of 1,000, combined into cumulative roll thresholds.
const [urWeight, ssrWeight, srWeight] = [6, 10, 20]
const urChance = urWeight / 1000
const ssrOrHigherChance = (urWeight + ssrWeight) / 1000
const srOrHigherChance = (urWeight + ssrWeight + srWeight) / 1000
const rOrHigherChance = srOrHigherChance + (1 - srOrHigherChance) * (23.4 / 95.4)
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
const CLASS = ['saber', 'caster', 'shielder', 'ranger']
export const FORMS = {
  daily: ['第一型', '日常型', '学徒型', '社团型', '便装型', '睡衣型', '温泉型', '应援型'],
  festival: ['炎夏型', '新春型', '圣夜型', '华宴型', '花嫁型', '女仆型', '旗袍型'],
  armored: ['侍从型', '武装型', '异界型', '机能型', '怪盗型', '狂战型'],
  awakened: ['幻装型', '暗堕型', '乖离型', '终焉型', '魅魔型', '修女型'],
}
const nameOrder = new Intl.Collator('zh-CN-u-co-pinyin', { sensitivity: 'base', numeric: true })
// Put Latin initials in the same alphabetic groups as Chinese pinyin.
const nameKey = name => name.trim().replace(/^[a-z]/i, letter => '\uFDD0' + letter.toUpperCase() + letter)
export const compareCharacterNames = (a, b) => nameOrder.compare(nameKey(a.name), nameKey(b.name))
const THEMES = Object.keys(FORMS)
const builtInForms = Object.values(FORMS).flat()
const TIER_THEMES = ['daily', 'daily', 'armored', 'festival', 'awakened']
// These slots were weighted in the original editions. Keep the print-to-skill
// assignment independent of the skill's evolving combat parameters.
const weightedSlots = {
  daily: 'n_02 n_04 n_05 n_10 n_13 n_14 r_04 r_05 r_08 r_13 r_14 sr_06 ssr_03 ssr_07 ssr_10',
  festival: 'n_08 r_09 sr_02 sr_10 sr_14 ssr_01 ssr_03 ssr_04 ssr_05 ssr_09 ur_06 ur_09',
  armored: 'n_01 n_06 n_11 r_01 r_07 r_10 r_11 r_12 sr_01 sr_03 sr_11 ssr_02 ssr_06 ssr_08 ssr_11 ur_01 ur_02 ur_03 ur_04 ur_05 ur_07 ur_08 ur_09 ur_10',
  awakened: 'n_01 n_06 sr_05 sr_08 sr_11 ssr_01 ssr_02 ssr_03 ssr_06 ssr_08 ssr_09 ur_01 ur_02 ur_03 ur_04 ur_05 ur_06 ur_07 ur_08 ur_09 ur_10',
}
const skillPools = Object.fromEntries(THEMES.map(theme => {
  const preferred = new Set(weightedSlots[theme].split(' '))
  const byRarity = RARITIES.map(rarity => {
    const pool = standardSkills.filter(skill => skill.rarity === rarity)
    return [rarity, [...pool, ...pool.filter(skill => preferred.has(skill.id))]]
  })
  return [theme, Object.fromEntries(byRarity)]
}))
const isLegacyActor = id => /^house-[0-3]$/.test(id)
export const isLegacyCard = id => /^s[1-4]-house-[0-3]-[0-4]$/.test(id)
export const fault = (message, status = 400) => Object.assign(new Error(message), { status })
const cardId = (seriesId, actorId, tier) => `s${seriesId}-${actorId}-${tier}`
const editionNumber = (index, size = EDITION_SIZE) => `${String(index + 1).padStart(3, '0')}/${size}`
const classSeed = (seriesId, actorId, rarity) => hash(`${actorId}/${seriesId}/${rarity}`)
const originalClass = (tier, seed, roll) => tier === 4 && seed % 7 === 0 ? 'ex' : CLASS[roll % CLASS.length]

export function initialState() {
  return {
    version: 2, actionToken: randomUUID(), wallet: { tickets: 0, dust: 0, streak: 0 }, roster: [], editions: {}, cards: {}, forge: {}, pool: [],
    packs: [], pity: {}, team: [], favorites: [], starterGranted: false, activeBattle: null, lastBattle: null,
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
      characterTraits: [...new Set(row.characterTraits || [])], standingUrl: row.standingUrl || '',
      expressions: (row.expressions || []).map(slot => typeof slot === 'string' ? slot : slot.url).filter(Boolean).slice(0, 16),
      expressionSlots: row.expressionSlots || 0,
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
  if (initializeSeries(state, SERIES, drawSystemCard)) changed = true
  if (syncEditions(state)) changed = true
  if ((changed || !state.curseCards?.ids) && syncCurseCards(state)) changed = true
  if (changed) {
    state.rosterVersion = (state.rosterVersion || 0) + 1
    state.cardsVersion = (state.cardsVersion || 0) + 1
  }
  return changed
}

export function getSeries(id, state) {
  const series = (state?.series || SERIES).find(series => series.id === Number(id))
  if (!series) throw fault('没有找到这套主题弹')
  return series
}

export function hash(text) {
  let h = 2166136261
  for (const ch of String(text)) h = Math.imul(h ^ ch.codePointAt(0), 16777619)
  return h >>> 0
}

export function battlePacks(battle) {
  const packs = battle?.prizes?.packs ??
    (battle?.result.won ? [battle.drop, ...(battle.prizes?.extraPacks || [])] : [])
  return packs.filter(Boolean).flatMap(splitPack)
}
// Older packs already contain committed rolls. Preserve every card, foil and the
// original ID of the first slot for battle rewards and saved opening receipts.
export function splitPack(pack) {
  if (pack.cardIds.length <= 1) return [pack]
  return pack.cardIds.map((id, index) => ({ id: index ? `${pack.id}-${index + 1}` : pack.id,
    seriesId: pack.seriesId, kind: pack.kind, cardIds: [id], foilSlots: [pack.foilSlots?.[index] === true],
    refineId: pack.refineId && index === pack.cardIds.length - 1 ? id : null }))
}
export function pendingPacks(state) {
  return [...state.packs, ...battlePacks(state.activeBattle)].filter(Boolean)
}

function syncEditions(state) {
  const prior = state.editions
  refreshManifests(state)
  return !isDeepStrictEqual(prior, state.editions)
}

function fillCurseSlots(cards, target, selected) {
  const groups = Object.fromEntries(CLASS.map(classId => [classId, []]))
  let curseCount = 0
  for (const card of cards) {
    if (card.classId === 'ex') curseCount++
    else groups[card.classId].push(card)
  }
  const donors = Object.values(groups)
  for (const group of donors) group.sort((a, b) => b.order - a.order)
  while (curseCount < target) {
    const largest = donors.reduce((best, group) => group.length > best.length ? group : best)
    if (!largest.length) break
    selected.add(largest.pop().id)
    curseCount++
  }
  return curseCount
}

function syncCurseCards(state) {
  const previous = state.curseCards?.ids
  const selected = new Set(previous)
  const previousCount = selected.size
  const active = state.roster.filter(actor => actor.active !== false && !isLegacyActor(actor.id))
  for (const series of seriesList(state).filter(s => s.legacy)) {
    const numberedIds = new Set(state.editions[series.id])
    for (const [tier, rarity] of RARITIES.entries()) {
      const numbered = [], reserve = []
      for (const actor of active) {
        const id = cardId(series.id, actor.id, tier)
        const classId = selected.has(id) ? 'ex' : originalClass(tier, hash(id), classSeed(series.id, actor.id, rarity))
        const group = numberedIds.has(id) ? numbered : reserve
        // Prefer the same residents across forms when their original class can spare a slot.
        group.push({ id, classId, order: hash(actor.id + '/curse') })
      }
      // Balance the draw pool first and keep prior conversions when the roster changes.
      const numberedCurses = fillCurseSlots(numbered, Math.round(numbered.length / 5), selected)
      fillCurseSlots(reserve, Math.round(active.length / 5) - numberedCurses, selected)
    }
  }
  if (previous && selected.size === previousCount) return false
  state.curseCards = { ids: [...selected] }
  return true
}

export function editionEntries(state, catalog, seriesId) {
  return (state.editions?.[seriesId] || []).map(id => catalog.get(id)).filter(Boolean)
}

export function buildCatalog(state) {
  const result = new Map()
  const curseCards = new Set(state.curseCards?.ids)
  for (const series of seriesList(state).filter(s => s.legacy)) {
    const editionNumbers = new Map((state.editions?.[series.id] || []).map((id, index) => [id, index + 1]))
    state.roster.forEach((actor, index) => {
      if (isLegacyActor(actor.id)) return
      const baseSeed = hash(cardId(series.id, actor.id, 0))
      const baseClass = CLASS[classSeed(series.id, actor.id, 'N') % CLASS.length]
      const baseAtk = 118 + (baseSeed % 16) + (baseClass === 'saber' ? 17 : 0)
      const baseHp = 640 + (baseSeed % 73) + (baseClass === 'shielder' ? 135 : 0)
      RARITIES.forEach((rarity, tier) => {
        const id = cardId(series.id, actor.id, tier)
        const editionSlot = editionNumbers.get(id) || 0
        const seed = hash(id), skillSeed = classSeed(series.id, actor.id, rarity)
        const classId = curseCards.has(id) ? 'ex' : originalClass(tier, seed, skillSeed)
        const rarityPercent = 115 ** tier, rarityBase = 100 ** tier
        const lineage = hash(id + '/theme') % 3 ? TIER_THEMES[tier] : THEMES[(series.id - 1) % 4]
        const forms = FORMS[lineage]
        const formPrefix = forms[hash(id + '/form') % forms.length]
        const pool = skillPools[lineage][rarity]
        const skill = classId === 'ex' ? curseSkills[rarity] : pool[hash(id + '/skill') % pool.length]
        const collectionOrder = index * RARITIES.length + tier + 1
        const serial = String(collectionOrder).padStart(3, '0')
        const total = String(state.roster.length * RARITIES.length).padStart(3, '0')
        const expressions = actor.expressions || []
        const expression = expressions.length ? expressions[skillSeed % expressions.length] : ''
        const characterPortrait = actor.standingUrl || actor.artUrl || ''
        const fallbackPortrait = expression ? '' : characterPortrait
        const cutoutUrl = expression || fallbackPortrait
        const scene = `./assets/series-${series.id}.webp`
        const layered = tier >= 3 && Boolean(cutoutUrl)
        result.set(id, {
          id, characterId: actor.id, characterName: actor.name, retired: actor.active === false && !editionSlot, classId, rarity, formKey: rarity, formPrefix, lineage, characterTraits: actor.characterTraits || [],
          seriesId: series.id, seriesName: series.name, editionSlot, collectionOrder,
          number: editionSlot ? editionNumber(editionSlot - 1, series.cards.length) : serial + '/' + total, name: formPrefix + actor.name,
          atk: Math.round(baseAtk * rarityPercent / rarityBase * ({ festival: .97, armored: 1.05, awakened: 1.04 }[lineage] || 1)),
          hp: Math.round(baseHp * rarityPercent / rarityBase * ({ festival: 1.05, armored: .97 }[lineage] || 1)),
          skillId: skill.id, skillName: skill.name, skillEffect: skill.description,
          cutoutUrl, fallbackPortrait, expressionPortrait: expression, characterPortrait,
          artLayout: tier < 3 ? 'cutout' : layered ? 'layered' : 'scene',
          artUrl: layered ? scene : cutoutUrl || actor.artUrl || scene, sceneSubjectUrl: layered ? cutoutUrl : '',
          artIndex: actor.artIndex, artStatus: 'fallback', craftCost: CRAFT_COST[tier],
        })
      })
    })
  }
  for (const series of seriesList(state)) {
    const isSystem = series.origin === 'system'
    series.cards.forEach((entry, index) => {
      const existing = result.get(entry.id)
      if (existing) {
        Object.assign(existing, { retired: false, editionSlot: index + 1, number: `${String(index + 1).padStart(3, '0')}/${series.cards.length}` })
        return
      }
      // User prints only enter the catalog through an explicitly authored card.
      const actor = entry.authored && entry.characterId === 'user'
        ? { id: 'user', name: '我', artIndex: 0, artUrl: entry.userPortrait || '' }
        : state.roster.find(a => a.id === entry.characterId)
      if (!actor) return
      const tier = RARITIES.indexOf(entry.rarity), seed = hash(entry.id)
      const classId = entry.classId || (seed % 5 === 4 ? 'ex' : CLASS[seed % 4])
      const lineage = entry.lineage || series.lineage || 'daily'
      const pool = skillPools[lineage][entry.rarity]
      const skill = entry.skillId ? skillById.get(entry.skillId) : classId === 'ex' ? curseSkills[entry.rarity] : pool[hash(entry.id + '/skill') % pool.length]
      const portrait = actor.standingUrl || actor.artUrl || ''
      const expression = actor.expressions?.[seed % (actor.expressions.length || 1)] || portrait
      // Older system manifests omitted the form. Keep their existing lineage and skill.
      const forms = FORMS[lineage]
      const formPrefix = entry.formPrefix || (isSystem
        ? forms[hash(entry.id + '/form') % forms.length]
        : `${series.name}·${['初章','巡游','守望','交锋','回响','远征','誓约'][entry.variant % 7]}${entry.variant >= 7 ? entry.variant + 1 : ''}·`)
      result.set(entry.id, { id: entry.id, characterId: actor.id, characterName: entry.characterName || actor.name,
        retired: false, authored: Boolean(entry.authored), classId, rarity: entry.rarity, formKey: entry.id, formPrefix, lineage,
        formDescription: entry.formDescription || '',
        characterTraits: actor.characterTraits || [], seriesId: series.id, seriesName: series.name,
        seriesTheme: isSystem ? '' : series.theme, seriesAccent: series.accent, seriesArt: series.fallbackArt,
        editionSlot: index + 1, collectionOrder: index + 1,
        number: `${String(index + 1).padStart(3, '0')}/${series.cards.length}`, name: formPrefix + (entry.characterName || actor.name),
        atk: Math.round((118 + seed % 16 + (classId === 'saber' ? 17 : 0)) * 1.15 ** tier),
        hp: Math.round((640 + seed % 73 + (classId === 'shielder' ? 135 : 0)) * 1.15 ** tier),
        skillId: skill.id, skillName: skill.name, skillEffect: skill.description,
        cutoutUrl: expression, fallbackPortrait: portrait, expressionPortrait: expression, characterPortrait: portrait,
        artLayout: tier < 3 ? 'cutout' : 'scene', artUrl: expression || series.fallbackArt, sceneSubjectUrl: '',
        artIndex: actor.artIndex, artStatus: 'fallback', craftCost: CRAFT_COST[tier] })
    })
  }
  return result
}

// Roll from the same rarity/lineage skill pools as ordinary cards, then freeze the
// result before prompting. Only a new card gets a new roll; artwork retries keep it.
export function drawCardDetails(rarity, formPrefix, customForm) {
  const builtInLineage = Object.keys(FORMS).find(key => FORMS[key].includes(formPrefix))
  const isCustom = !builtInLineage && customForm?.name === formPrefix && Boolean(customForm.description)
  const lineage = builtInLineage || (isCustom ? TIER_THEMES[RARITIES.indexOf(rarity)] : null)
  if (!lineage || !RARITIES.includes(rarity)) throw fault('请选择有效的卡型和等级')
  const classId = choose([...CLASS, 'ex'], Math.random)
  const pool = isCustom ? standardSkills.filter(skill => skill.rarity === rarity) : skillPools[lineage][rarity]
  const skill = classId === 'ex' ? curseSkills[rarity] : choose(pool, Math.random)
  return { formPrefix,
    ...(isCustom ? { formDescription: customForm.description } : {}),
    lineage, classId, skillId: skill.id }
}

function drawSystemCard(rarity) {
  return drawCardDetails(rarity, choose(builtInForms, Math.random))
}

export function createAuthoredEntry(seriesId, actor, rarity, formPrefix, customForm) {
  return { id: `s${seriesId}-made-${randomUUID()}`, characterId: actor.id, characterName: actor.name, rarity,
    ...drawCardDetails(rarity, formPrefix, customForm), authored: true, variant: 0 }
}

export function cardView(base, owned, forge) {
  const card = forge ? forge.decorate({ ...base }) : { ...base }
  const { breaks = 0, wins = 0, kills = 0 } = owned || {}
  const winRate = owned?.battles ? (wins - (owned.winsBeforeTracking ?? 0)) / owned.battles : null
  const isFoil = owned?.isFoil === true
  const foilCost = owned && !isFoil ? baseDust(base.rarity) * FOIL_DUST_MULTIPLIER : 0
  const normalAtk = finalStat(base.atk, breaks, false)
  const normalHp = finalStat(base.hp, breaks, false)
  const foilAtk = finalStat(base.atk, breaks, true)
  const foilHp = finalStat(base.hp, breaks, true)
  return { ...card, stamina: owned?.stamina ?? maxStamina(card.rarity), maxStamina: maxStamina(card.rarity),
    breaks, maxBreaks: MAX_BREAKS, wins, kills, winRate, owned: Boolean(owned), isFoil, foilCost,
    normalAtk, normalHp, foilAtk, foilHp, atk: isFoil ? foilAtk : normalAtk, hp: isFoil ? foilHp : normalHp }
}

const baseDust = rarity => DUST[RARITIES.indexOf(rarity)]

export function finalStat(baseStat, breakLevel, isFoil) {
  const breaks = Math.min(MAX_BREAKS, Math.max(0, breakLevel))
  const breakMultiplier = 1 + 0.05 * breaks
  const foilMultiplier = isFoil ? 1.1 : 1
  return Math.round(baseStat * breakMultiplier * foilMultiplier)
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
  // The legacy refinement always points to the last slot, even if its original ID occurs more than once.
  return { ...pack, cardIds, refineId: pack.refineId ? cardIds.at(-1) : null }
}

export function rollPack(state, catalog, seriesId, kind = 'standard', random = Math.random,
  isReady = id => state.forge?.[id]?.status === 'ready') {
  const series = getSeries(seriesId, state)
  const pool = [...catalog.values()].filter(card => card.seriesId === series.id && isDrawable(card))
  if (!pool.length) throw fault('当前主题弹没有可用卡片', 409)
  const counter = state.pity[series.id] ||= { SR: 0, SSR: 0, UR: 0 }
  const roll = random()
  const rolledTier = roll < urChance ? 4 : roll < ssrOrHigherChance ? 3 : roll < srOrHigherChance ? 2 : roll < rOrHigherChance ? 1 : 0
  let guaranteedTier = 0
  if (counter.SR >= 4) guaranteedTier = 2
  if (counter.SSR >= 14) guaranteedTier = 3
  if (counter.UR >= 29) guaranteedTier = 4
  const tier = Math.max(rolledTier, guaranteedTier)
  for (const [threshold, rarity] of RARITIES.entries()) {
    if (threshold >= 2) counter[rarity] = tier >= threshold ? 0 : counter[rarity] + 1
  }

  const rarity = RARITIES[tier]
  const choices = pool.filter(card => card.rarity === rarity)
  let drawPool = choices
  if (tier >= 2) {
    const prepared = choices.filter(card => state.pool.includes(card.id) && !state.cards[card.id])
    const ready = prepared.filter(card => isReady(card.id))
    if (ready.length || prepared.length) drawPool = ready.length ? ready : prepared
  }
  const card = choose(drawPool, random)
  if (tier >= 2) state.pool = state.pool.filter(id => id !== card.id)
  return { id: randomUUID(), seriesId: series.id, kind, cardIds: [card.id], foilSlots: [random() < FOIL_RATE[rarity]] }
}

// Freeze each slot before the next copy of the same card can mutate the inventory.
export function revealDelta(card, prev, next, gain, dustGain = 0) {
  const prevBreakLevel = prev.breaks, newBreakLevel = next.breaks
  const didLimitBreak = newBreakLevel > prevBreakLevel
  const stats = (level, foil) => ['atk', 'hp'].map(key => finalStat(card[key], level, foil))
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
  if (!existing) state.cards[card.id] = { breaks: 0, wins: 0, kills: 0, isFoil }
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
  return { id: card.id, gain, dustGain, breaks: owned.breaks, drawnIsFoil: isFoil,
    foilUpgradeFromNormal, foilRevealMode, ...revealDelta(card, previous, owned, gain, dustGain) }
}
