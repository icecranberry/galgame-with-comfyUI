// A published series owns an append-only card manifest. Character changes never
// re-roll its contents; a later expansion appends a new batch with stable IDs.
export const DEFAULT_SERIES_SIZE = 100
export const SERIES_COLORS = ['#f5b800', '#e6324b', '#2b66ff', '#e62e8a', '#168a7b', '#794cd6']
const SYSTEM_SERIES = [
  { id: 5, name: '始发站', coverUrl: './assets/street/first-light.webp' },
  { id: 6, name: '航向标', coverUrl: './assets/street/journey-prologue.webp' },
]
const tiers = ['UR', 'SSR', 'SR', 'R', 'N']
const weights = [5, 10, 20, 30, 35]
const fail = message => { throw Object.assign(new Error(message), { status: 400 }) }
const text = (value, max) => typeof value === 'string' ? value.trim().slice(0, max) : ''
export const seriesList = state => state.series || []
export const seriesSize = series => series?.cards?.length || 0
export const rewardSeriesId = state => seriesList(state).find(s => s.id === state.collectingSeriesId && seriesSize(s))?.id
  ?? seriesList(state).find(s => seriesSize(s))?.id

export function raritySlots(size = DEFAULT_SERIES_SIZE) {
  const counts = weights.map(w => Math.floor(size * w / 100))
  for (let left = size - counts.reduce((a, b) => a + b, 0), i = 4; left > 0; left--, i = (i + 4) % 5) counts[i]++
  return tiers.flatMap((rarity, i) => Array(counts[i]).fill(rarity))
}

export function appendSeriesCards(series, count, actors, drawCard) {
  const offset = series.cards.length
  const seen = new Map()
  for (const card of series.cards) { const key = `${card.characterId}/${card.rarity}`; seen.set(key, (seen.get(key) || 0) + 1) }
  for (const rarity of raritySlots(count)) {
    const actor = drawCard ? actors[Math.floor(Math.random() * actors.length)] : actors[series.cards.length % actors.length]
    const key = `${actor.id}/${rarity}`, variant = seen.get(key) || 0
    seen.set(key, variant + 1)
    const slot = series.cards.length + 1
    series.cards.push({ id: `s${series.id}-c${slot}`, characterId: actor.id, rarity,
      variant, characterName: actor.name, ...drawCard?.(rarity) })
  }
  series.revision = (series.revision || 0) + 1
  series.expansions ||= []
  series.expansions.push({ from: offset + 1, count, revision: series.revision })
}

export function validateSeriesInput(body, roster) {
  const name = text(body.name, 32), theme = text(body.theme, 1200)
  if (!name || !theme) fail('请填写系列名称与主题')
  const randomCharacters = body.randomCharacters === true
  const active = roster.filter(actor => actor.active !== false)
  const ids = randomCharacters ? active.map(actor => actor.id) : [...new Set(Array.isArray(body.characterIds) ? body.characterIds : [])]
  if (!ids.length) fail(randomCharacters ? '没有可用角色' : '请至少选择一位角色')
  if (!randomCharacters && ids.length > DEFAULT_SERIES_SIZE) fail('一套初始系列最多选择 100 位角色')
  const actors = randomCharacters ? active : ids.map(id => active.find(a => a.id === id))
  if (actors.some(a => !a)) fail('所选角色已变化，请重新选择')
  const accent = /^#[0-9a-f]{6}$/i.test(body.accent || '') ? body.accent : SERIES_COLORS[0]
  const coverUrl = text(body.coverUrl, 512)
  const coverCharacterId = ids.includes(body.coverCharacterId) ? body.coverCharacterId : null
  return { name, theme, characterIds: ids, randomCharacters, coverCharacterId, accent, coverUrl, actors }
}

export function validateCover(url, currentUrl) {
  if (typeof url !== 'string' || !url || (url !== currentUrl &&
      !/^\/(?:game-media\/holo-card-arena\/holo-card-arena-collection\/series-cover-[a-f0-9]{64}|images\/game\/\d+_[a-f0-9-]{36})\.png$/i.test(url))) {
    fail('请先上传或生成封面')
  }
}

function systemSeriesCover(id, origin) {
  const coverUrl = origin === 'system' && SYSTEM_SERIES.find(series => series.id === id)?.coverUrl
  return coverUrl ? { coverUrl, coverRevision: 2 } : undefined
}

export function makeSeries(id, input, origin = 'custom', drawCard) {
  const { actors, ...fields } = input
  const hero = actors.find(a => a.id === input.coverCharacterId) || actors[0]
  const series = { ...fields, id, origin, price: 40, cards: [], revision: 0,
    createdAt: Date.now(), coverRevision: 1, coverUrl: input.coverUrl || hero.standingUrl || hero.artUrl || '',
    ...systemSeriesCover(id, origin),
    fallbackArt: `./assets/series-${(id - 1) % 4 + 1}.webp`, lineage: 'daily' }
  appendSeriesCards(series, DEFAULT_SERIES_SIZE, actors, drawCard)
  return series
}

export function initializeSeries(state, legacySeries, drawSystemCard) {
  if (state.series?.length) {
    let renamed = false
    for (const { id, name } of SYSTEM_SERIES) {
      const series = state.series.find(item => item.id === id && item.origin === 'system')
      if (series && series.name !== name) {
        series.name = name
        renamed = true
      }
    }
    return renamed
  }
  const actors = state.roster.filter(a => a.active !== false)
  if (!actors.length) return false
  const old = state.version !== 2 || Object.keys(state.cards || {}).some(id => /^s[1-4]-/.test(id)) ||
    (state.packs || []).some(pack => pack.seriesId >= 1 && pack.seriesId <= 4)
  state.series = old ? legacySeries.map((item, i) => {
    const quotas = raritySlots()
    const series = { ...item, origin: 'custom', legacy: true, theme: item.name,
      accent: SERIES_COLORS[i], characterIds: actors.map(a => a.id), coverCharacterId: actors[0].id,
      coverUrl: `./assets/street/series-${item.id}.png`, fallbackArt: `./assets/series-${item.id}.webp`,
      coverRevision: 1, revision: 1, createdAt: 0, cards: [] }
    const used = {}
    for (let index = 0; index < DEFAULT_SERIES_SIZE; index++) {
      const rarity = quotas[index]
      const n = used[rarity] || 0
      used[rarity] = n + 1
      const actor = actors[n % actors.length]
      const legacyId = state.editions?.[item.id]?.[index] ||
        (n < actors.length ? `s${item.id}-${actor.id}-${['N','R','SR','SSR','UR'].indexOf(rarity)}` : null)
      series.cards.push(legacyId ? { id: legacyId, rarity, legacy: true } :
        { id: `s${item.id}-c${index + 1}`, characterId: actor.id, characterName: actor.name, rarity, variant: Math.floor(n / actors.length) })
    }
    return series
  }) : []
  for (const { id, name } of SYSTEM_SERIES) {
    const hero = actors[(id - 5) % actors.length]
    state.series.push(makeSeries(id, { name, theme: '', characterIds: actors.map(a => a.id),
      coverCharacterId: hero.id, accent: SERIES_COLORS[id - 1], coverUrl: '', actors }, 'system', drawSystemCard))
  }
  state.nextSeriesId = 7
  state.collectingSeriesId = 5
  state.version = 2
  return true
}

export function refreshManifests(state) {
  state.editions = Object.fromEntries(seriesList(state).map(s => [s.id, s.cards.map(card => card.id)]))
}

export function publicSeries(series, state) {
  const { cards, ...fields } = series
  // Resolve bundled covers for existing saves that still carry a default character portrait.
  return { ...fields, ...systemSeriesCover(series.id, series.origin),
    theme: series.origin === 'system' ? '' : series.theme,
    size: cards.length, owned: cards.filter(c => state.cards[c.id]).length,
    rarities: Object.fromEntries(tiers.map(r => [r, cards.filter(c => c.rarity === r).length])),
    characterNames: series.characterIds.map(id => state.roster.find(a => a.id === id)?.name || '已归档角色') }
}
