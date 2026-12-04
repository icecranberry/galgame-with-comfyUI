import { seasonView, refreshTrend, battlePrizes, advanceSeason } from './season.mjs'
import { randomBytes, randomUUID } from 'node:crypto'
import {
  addCard, buildCatalog as createCatalog, cardView, editionEntries, EDITION_SIZE, fault, getSeries,
  initialState, isDrawable, isLegacyCard, MAX_BREAKS, pendingPacks, replaceLegacyCards, revealDelta, rollPack, SERIES, syncRoster,
} from './collection.mjs'
import { makeFighters, simulate } from './arena.mjs'
import { createForge } from './forge.mjs'

const SESSION_ID = 'holo-card-arena-collection'
const TITLE = '嘶啦！闪卡对决'
const packView = ({ id, seriesId, kind }) => ({ id, seriesId, kind })

export default function register(ctx) {
  let resumed = false
  let cachedCatalog, rosterVersion, activeCount
  function buildCatalog(state) {
    if (!cachedCatalog || rosterVersion !== state.rosterVersion) {
      cachedCatalog = createCatalog(state)
      rosterVersion = state.rosterVersion
      activeCount = 0
      for (const card of cachedCatalog.values()) if (isDrawable(card)) activeCount++
    }
    return cachedCatalog
  }
  const read = () => ctx.db.load(SESSION_ID)?.state || null
  function update(change) {
    const saved = ctx.db.load(SESSION_ID)
    const state = saved?.state || initialState()
    change(state)
    ctx.db.write(SESSION_ID, TITLE, state, saved?.revision ?? 0)
    return state
  }
  const forge = createForge(ctx, { sessionId: SESSION_ID, read, update })
  const dealPack = (state, seriesId, kind) => rollPack(state, buildCatalog(state), seriesId, kind,
    Math.random, id => forge.lookup(id)?.artStatus === 'ready')
  const queuePack = (pack, catalog, state) => {
    const ids = new Set(pack.cardIds.filter(id => ['SR', 'SSR', 'UR'].includes(catalog.get(id)?.rarity)))
    if (pack.refineId) ids.add(pack.refineId)
    for (const id of ids) if (!state.cards[id]) forge.queue(catalog.get(id))
  }

  function ensure(refresh = false) {
    let state = read()
    let starterPacks = []
    if (!state || refresh || !resumed || !state.starterGranted) {
      const rows = ctx.holoCards?.roster?.() || []
      const next = state || initialState()
      const changed = syncRoster(next, rows)
      if (changed && next.pool.length) {
        const catalog = buildCatalog(next)
        next.pool = next.pool.filter(id => isDrawable(catalog.get(id)))
      }
      const grantStarter = !next.starterGranted && next.roster.some(actor => actor.active)
      if (grantStarter) {
        starterPacks = [1, 2, 3].map(series => dealPack(next, series, 'starter'))
        next.packs.push(...starterPacks)
        next.starterGranted = true
      }
      // No await between checking the revision and writing all rewards / pity changes.
      if (!state || grantStarter || changed) state = update(current => Object.assign(current, next))
    }
    if (!resumed) {
      resumed = true
      forge.resume()
      // A crash between a wallet commit and enqueue must not strand its illustration.
      const catalog = buildCatalog(state)
      for (const pack of pendingPacks(state)) queuePack(pack, catalog, state)
      for (const id of state.pool) if (isDrawable(catalog.get(id))) forge.queue(catalog.get(id), { idle: true })
    } else if (starterPacks.length) {
      const catalog = buildCatalog(state)
      for (const pack of starterPacks) queuePack(pack, catalog, state)
    }
    return read()
  }
  function publicBattle(battle) {
    if (!battle) return null
    const { drop, prizes, ...visible } = battle
    const oldNames = new Map()
    const fighters = battle.fighters.map(original => {
      const card = { ...original, isFoil: original.isFoil === true }
      const name = card.formPrefix && card.characterName
        ? card.formPrefix + card.characterName
        : card.name?.replace(/^([^·]+型)·/, '$1')
      if (name !== card.name) oldNames.set(card.name, name)
      card.name = name
      if (isLegacyCard(card.id) && card.artUrl?.startsWith('./assets/')) card.artUrl = `./assets/series-${card.seriesId}.webp`
      return card
    })
    if (!oldNames.size) return { ...visible, fighters }
    // Older replays keep their original battle data. Update only the names shown to the player.
    const legacyNames = [...oldNames.keys()].sort((a, b) => b.length - a.length)
      .map(name => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    const matcher = new RegExp(legacyNames.join('|'), 'g')
    const updateText = text => text?.replace(matcher, name => oldNames.get(name))
    const { result } = battle
    return { ...visible, fighters, intro: updateText(battle.intro), outro: updateText(battle.outro),
      events: battle.events.map(event => ({ ...event, text: updateText(event.text) })),
      result: { ...result, winner: oldNames.get(result.winner) ?? result.winner,
        loser: oldNames.get(result.loser) ?? result.loser, finisher: updateText(result.finisher) } }
  }
  function view(state, catalog, id, ownedOnly = false, preview = false) {
    const card = catalog.get(id)
    if (!card || (ownedOnly && !state.cards[id])) throw fault('没有找到这张闪卡', 404)
    const shown = cardView(card, state.cards[id], state.cards[id] ? forge : null)
    if (!preview) delete shown.previewUrl
    return shown
  }
  function revealRows(receipt, state, catalog, preview = false) {
    return receipt.rows.map(row => {
      const { id, breaks, gain, dustGain, coating = 0, isFoil = false,
        foilUpgradeFromNormal = false, foilRevealMode = 'none' } = row
      const owned = state.cards[id]
      const ownedIsFoil = owned?.isFoil === true
      const base = catalog.get(id)
      // Older receipts recorded the drawn edition only. Keep their historical display edition.
      const delta = row.statStages ? row : revealDelta(base,
        { breaks: gain === 'break' ? Math.max(0, breaks - 1) : breaks, isFoil: isFoil && gain !== 'new' && !foilUpgradeFromNormal },
        { breaks, coating, isFoil }, gain, dustGain)
      const card = cardView(base, { ...owned, breaks, coating, isFoil }, forge)
      if (ownedIsFoil) card.foilCost = 0
      if (!preview) delete card.previewUrl
      return { ...card, ...delta, atk: delta.statStages.finalAtk, hp: delta.statStages.finalHp,
        gain, dustGain, ownedIsFoil, drawnIsFoil: row.drawnIsFoil ?? isFoil, foilUpgradeFromNormal, foilRevealMode }
    })
  }
  function snapshot(changedIds = null) {
    const state = read(), catalog = buildCatalog(state)
    const ids = changedIds === null ? [...catalog.keys()].filter(id => state.cards[id]) : [...new Set(changedIds)].filter(id => catalog.has(id))
    const catalogOwned = Object.keys(state.cards).filter(id => catalog.get(id)?.editionSlot).length
    const lastOpen = state.lastOpen?.rows.some(row => isLegacyCard(row.id)) ? null : state.lastOpen
    const packFoilCount = Object.fromEntries(SERIES.map(series => [series.id, 0]))
    let totalFoilCount = 0
    for (const card of catalog.values()) {
      if (state.cards[card.id]?.isFoil !== true) continue
      totalFoilCount++
      if (card.editionSlot) packFoilCount[card.seriesId]++
    }
    return {
      season: seasonView(state), actionToken: state.actionToken, wallet: { ...state.wallet }, series: SERIES, pity: state.pity,
      cards: ids.map(id => view(state, catalog, id)), cardsVersion: state.cardsVersion || 0, cardsDelta: changedIds !== null,
      catalogCount: EDITION_SIZE * SERIES.length, catalogOwned, totalFoilCount, packFoilCount, maxBreaks: MAX_BREAKS,
      hasResidents: activeCount > 0, packs: activeCount ? state.packs.map(packView) : [], team: state.team,
      favorites: state.favorites || [],
      tray: forge.tray(state), activeBattle: publicBattle(state.activeBattle),
      lastBattle: publicBattle(state.lastBattle),
      lastOpen: lastOpen ? { packId: lastOpen.packId, cards: revealRows(lastOpen, state, catalog) } : null,
    }
  }
  const get = (path, handler) => ctx.router.get(path, (req, res) => {
    ensure(path === '/state')
    res.json(handler(req))
  })
  const post = (path, handler) => ctx.router.post(path, (req, res) => {
    const state = ensure(), body = req.body || {}
    // A stale window or retried response gets a complete collection. In the ordinary
    // case a purchase, settlement or opening sends only the cards the operation touched.
    const canPatch = body.cardsVersion === (state.cardsVersion || 0)
    res.json(handler(body, (changed = []) => snapshot(canPatch ? changed : null)))
  })
  function validateTeam(ids, state) {
    if (!Array.isArray(ids) || ids.length < 1 || ids.length > 3 || new Set(ids).size !== ids.length ||
      !ids.every(id => typeof id === 'string' && !isLegacyCard(id) && Object.hasOwn(state.cards, id))) throw fault('编队需选择一至三张不同的已收集闪卡')
    return [...ids]
  }
  // Financial operations keep their request receipts in the same committed save.
  // An interrupted open/settlement also has a natural key (pack / battle ID).
  function mutateOnce(scope, body, args, action) {
    const token = body.requestId
    if (typeof token !== 'string' || !/^[\w-]{1,80}$/.test(token)) throw fault('缺少有效的操作编号')
    const signature = JSON.stringify([scope, ...args])
    const prior = read().receipts.find(item => item.token === token)
    if (prior) {
      if (prior.signature !== signature) throw fault('该操作编号已用于其他操作', 409)
      return { value: prior.value, fresh: false }
    }
    let value
    update(state => {
      if (token !== state.actionToken) throw fault('收藏已在其他窗口更新，请重新载入', 409)
      value = action(state)
      state.actionToken = randomUUID()
      state.receipts.push({ token, signature, value })
      if (state.receipts.length > 250) state.receipts.shift()
    })
    return { value, fresh: true }
  }

  get('/state', () => snapshot())
  get('/catalog', req => {
    const series = getSeries(req.query?.seriesId ?? 1)
    const state = read(), catalog = buildCatalog(state)
    const entries = editionEntries(state, catalog, series.id)
    const offset = Math.min(EDITION_SIZE, Math.max(0, Math.trunc(Number(req.query?.offset)) || 0))
    const limit = Math.min(EDITION_SIZE, Math.max(1, Math.trunc(Number(req.query?.limit)) || EDITION_SIZE))
    return { seriesId: series.id, offset, limit, total: EDITION_SIZE,
      owned: entries.filter(card => Object.hasOwn(state.cards, card.id)).length,
      packFoilCount: entries.filter(card => state.cards[card.id]?.isFoil === true).length,
      cards: entries.slice(offset, offset + limit).map(card => card.available === false ? card : view(state, catalog, card.id)) }
  })
  get('/art', req => {
    const state = read(), catalog = buildCatalog(state)
    const ids = String(req.query?.ids || '').split(',').slice(0, 100)
    return { cards: [...new Set(ids)].filter(id => catalog.has(id) && Object.hasOwn(state.cards, id)).map(id => view(state, catalog, id, true, true)) }
  })
  post('/art/prepare', ({ cardId, replaceCutout }) => {
    const state = read(), catalog = buildCatalog(state)
    if (!catalog.has(cardId) || !Object.hasOwn(state.cards, cardId)) throw fault('没有找到这张闪卡', 404)
    forge.queue(catalog.get(cardId), { replaceCutout: replaceCutout === true })
    return view(state, catalog, cardId, true, true)
  })
  post('/art/seen', ({ cardId }) => {
    const state = read()
    if (typeof cardId === 'string' && Object.hasOwn(state.cards, cardId)) forge.seen(cardId, state)
    return { tray: forge.tray(read()) }
  })
  get('/battle/:id', req => {
    const state = read()
    const battle = [state.activeBattle, state.lastBattle].find(battle => battle?.id === req.params.id)
    if (!battle) throw fault('这份战报已归档', 404)
    return { battle: publicBattle(battle) }
  })
  post('/team', ({ cardIds }, present) => {
    update(state => { state.team = validateTeam(cardIds, state) })
    return { state: present() }
  })
  post('/favorites', ({ cardIds, previous }, present) => {
    update(state => {
      if (!Array.isArray(cardIds) || cardIds.length > 5 || new Set(cardIds).size !== cardIds.length ||
        !cardIds.every(id => typeof id === 'string' && Object.hasOwn(state.cards, id) && buildCatalog(state).has(id))) {
        throw fault('最多可选择五张不同的已收录卡片')
      }
      const saved = state.favorites || []
      if (JSON.stringify(saved) !== JSON.stringify(cardIds) && JSON.stringify(saved) !== JSON.stringify(previous)) {
        throw fault('最爱已在其他窗口更改，请重新打开背包后选择', 409)
      }
      state.favorites = [...cardIds]
    })
    return { state: present() }
  })
  post('/packs/buy', (body, present) => {
    const series = getSeries(body.seriesId)
    const { value: pack, fresh } = mutateOnce('buy', body, [series.id], state => {
      buildCatalog(state)
      if (!activeCount) throw fault('请先在邻舍招募角色，再购入卡包', 409)
      if (state.wallet.tickets < series.price) throw fault('赛场奖券不足，完成对决即可获得奖券', 409)
      const pack = dealPack(state, series.id)
      state.wallet.tickets -= series.price
      state.packs.push(pack)
      return packView(pack)
    })
    const state = read()
    if (fresh) queuePack(state.packs.find(item => item.id === pack.id), buildCatalog(state), state)
    return { state: present(), pack }
  })
  post('/packs/open', ({ packId }, present) => {
    const state = read(), catalog = buildCatalog(state)
    let receipt = state.lastOpen?.packId === packId ? state.lastOpen : state.openHistory?.find(item => item.packId === packId)
    if (receipt?.rows.some(row => isLegacyCard(row.id))) throw fault('该卡包的旧版开封记录已归档', 404)
    if (!receipt) {
      const savedPack = state.packs.find(item => item.id === packId)
      if (!savedPack) throw fault('该卡包已拆开或不存在', 404)
      if (!activeCount) throw fault('请先在邻舍招募角色，再拆开卡包', 409)
      const pack = replaceLegacyCards(savedPack, catalog)
      update(latest => {
        const index = latest.packs.findIndex(item => item.id === packId)
        if (index < 0) throw fault('卡包已在另一个窗口拆开', 409)
        latest.packs.splice(index, 1)
        const rows = pack.cardIds.map((id, index) => addCard(latest, catalog.get(id), { isFoil: pack.foilSlots?.[index] === true }))
        latest.pool = latest.pool.filter(id => !latest.cards[id])
        receipt = { packId, rows }
        latest.openHistory ||= []
        if (latest.lastOpen) latest.openHistory.unshift(latest.lastOpen)
        latest.openHistory.length = Math.min(latest.openHistory.length, 16)
        latest.lastOpen = receipt
      })
      const newIds = [...new Set(receipt.rows.filter(row => row.gain === 'new').map(row => row.id))]
      for (const id of newIds) forge.queue(catalog.get(id))
    }
    return { state: present(receipt.rows.map(row => row.id)), cards: revealRows(receipt, read(), catalog, true) }
  })
  for (const operation of ['craft', 'coat']) post('/cards/' + operation, (body, present) => {
    const id = body.cardId
    const catalog = buildCatalog(read())
    const { fresh } = mutateOnce(operation, body, [id], state => {
      const card = view(state, catalog, id, operation === 'coat')
      if (operation === 'craft' && card.owned) throw fault('这张形态已经收入卡册', 409)
      if (operation === 'craft' && !isDrawable(card)) throw fault('这张卡不在当前主题弹图鉴中', 409)
      const cost = operation === 'craft' ? card.craftCost : card.coatCost
      if (!cost) throw fault('这张卡的镀膜已经到达上限', 409)
      if (state.wallet.dust < cost) throw fault('虹彩闪粉不足，满破后的同卡会化作闪粉', 409)
      state.wallet.dust -= cost
      if (operation === 'craft') {
        addCard(state, catalog.get(id))
        state.pool = state.pool.filter(cardId => cardId !== id)
      } else {
        state.cards[id].coating++
        state.cardsVersion = (state.cardsVersion || 0) + 1
      }
      return id
    })
    if (fresh && operation === 'craft') forge.queue(catalog.get(id))
    return { state: present([id]), card: view(read(), catalog, id) }
  })
  post('/foil-upgrade', (body, present) => {
    const id = body.cardId
    const catalog = buildCatalog(read())
    const receipt = mutateOnce('foil-upgrade', body, [id], state => {
      const card = view(state, catalog, id, true)
      if (card.isFoil) throw fault('这张卡已经升格为闪卡', 409)
      if (state.wallet.dust < card.foilCost) throw fault('虹彩闪粉不足', 409)
      state.wallet.dust -= card.foilCost
      state.cards[id].isFoil = true
      state.cardsVersion = (state.cardsVersion || 0) + 1
      return revealDelta(catalog.get(id), card, state.cards[id], 'upgrade')
    })
    const state = read()
    const card = view(state, catalog, id, true, true)
    const delta = receipt.value?.statStages ? receipt.value : revealDelta(catalog.get(id), { ...card, isFoil: false }, card, 'upgrade')
    return { state: present([id]), card, reveal: delta, dust: state.wallet.dust }
  })
  post('/prebake', ({ seriesId }) => {
    const series = getSeries(seriesId)
    const state = read(), catalog = buildCatalog(state)
    const reserved = state.pool.filter(id => catalog.get(id)?.seriesId === series.id && isDrawable(catalog.get(id)))
    if (reserved.length >= 2 || !forge.isIdle()) return { queued: false }
    const occupied = new Set([...state.pool, ...pendingPacks(state).flatMap(pack => pack.cardIds)])
    const candidates = [...catalog.values()].filter(card => isDrawable(card) && card.seriesId === series.id && (['SSR', 'UR'].includes(card.rarity) || card.rarity === 'SR' && !card.cutoutUrl) &&
      !state.cards[card.id] && !occupied.has(card.id))
    if (!candidates.length) return { queued: false }
    const card = candidates[Math.floor(Math.random() * candidates.length)]
    update(latest => { latest.pool.push(card.id) })
    forge.queue(card, { idle: true })
    return { queued: true }
  })
  post('/arena/refresh', (body, present) => {
    mutateOnce('refresh', body, [], state => {
      if (state.activeBattle || seasonView(state).trend.refreshed) throw fault('本期风向暂不可刷新', 409)
      refreshTrend(state)
    })
    return { state: present() }
  })
  post('/battle/start', (body, present) => {
    const series = getSeries(body.seriesId ?? 1)
    const { value: id, fresh } = mutateOnce('battle', body, [body.mode, series.id, body.cardIds || null], state => {
      if (state.activeBattle) return state.activeBattle.id
      const catalog = buildCatalog(state), seed = randomBytes(4).readUInt32LE()
      if (!activeCount) throw fault('请先在邻舍招募角色，再开始对战', 409)
      const team = validateTeam(body.cardIds || state.team, state)
      const { trend, cup } = seasonView(state)
      if (body.mode === 'cup' && team.some(id => cup.locked.includes(id))) throw fault('已晋级的闪卡无法重复上场', 409)
      const fighters = makeFighters(body.mode, team.map(id => view(state, catalog, id, true)),
        [...catalog.values()].filter(isDrawable).map(card => cardView(card, null, null)), seed, { stage: cup.stage, trend: trend.id })
      // Latent previews may be large data URLs; replay snapshots use permanent art only.
      for (const fighter of fighters) delete fighter.previewUrl
      const { events, result } = simulate(body.mode, fighters, seed)
      const premium = result.won && (body.mode === 'royale' || result.close || state.wallet.streak >= 1)
      const drop = dealPack(state, series.id, premium ? 'premium' : 'standard')
      const id = randomUUID()
      state.activeBattle = { id, seed, trend: trend.id, cupStage: body.mode === 'cup' ? cup.stage : null, mode: body.mode, status: 'active', fighters, events, result, drop,
        intro: fighters[0].quote, outro: fighters.find(card => card.key === result.winnerKey)?.quote || '' }
      state.activeBattle.prizes = battlePrizes(state, state.activeBattle, dealPack)
      return id
    })
    const state = read(), battle = [state.activeBattle, state.lastBattle].find(item => item?.id === id)
    if (!battle) throw fault('这场对决已结算并归档', 409)
    if (fresh && battle.drop) {
      for (const pack of [battle.drop, ...(battle.prizes?.extraPacks || [])]) queuePack(pack, buildCatalog(state), state)
      forge.banter(battle.fighters[0], { battleId: id, phase: 'before' }).catch(() => {})
    }
    return { state: present(), battle: publicBattle(battle) }
  })
  post('/battle/settle', ({ battleId }, present) => {
    let battle = read().lastBattle
    if (!battle || battle.id !== battleId) {
      update(state => {
        battle = state.activeBattle
        if (!battle || battle.id !== battleId) throw fault('没有找到待结算的对决', 404)
        const { result, drop } = battle
        // Battles already in progress at upgrade retain the settlement printed at start.
        const { tickets, dust, extraPacks, bonusPercent, cupCleared } = battle.prizes || { tickets: (result.won ? 16 : 7) + Math.min(20, Math.floor(result.score / 12)), dust: 0, extraPacks: [] }
        if (battle.prizes) advanceSeason(state, battle, buildCatalog(state))
        state.wallet.dust += dust
        state.wallet.tickets += tickets
        state.wallet.streak = result.won ? state.wallet.streak + 1 : 0
        for (const career of result.careers) {
          state.cards[career.id].wins += career.wins
          state.cards[career.id].kills += career.kills
        }
        state.cardsVersion = (state.cardsVersion || 0) + 1
        state.packs.push(drop, ...extraPacks)
        battle.reward = { tickets, dust, bonusPercent, cupCleared, extraPacks: extraPacks.map(packView), pack: packView(drop) }
        battle.status = 'settled'
        delete battle.prizes
        delete battle.drop
        state.lastBattle = battle
        state.activeBattle = null
      })
      const winner = battle.fighters.find(card => battle.result.winnerKey ? card.key === battle.result.winnerKey : card.name === battle.result.winner) || battle.fighters[0]
      forge.banter(winner, { battleId, phase: 'after', won: battle.result.won }).catch(() => {})
    }
    return { state: present(null), battle: publicBattle(battle), reward: battle.reward }
  })
  return { onUnload: () => forge.dispose() }
}
