import { seasonView, refreshTrend, battlePrizes, advanceSeason } from './season.mjs'
import { randomBytes, randomUUID } from 'node:crypto'
import { classNames } from '../classes.mjs'
import {
  addCard, battlePacks, buildCatalog as createCatalog, cardView, editionEntries, EDITION_SIZE, fault, getSeries,
  initialState, isDrawable, isLegacyCard, MAX_BREAKS, needsGeneratedArt, pendingPacks, replaceLegacyCards, revealDelta, rollPack,
  RARITIES, SERIES, STARTER_SERIES, splitPack, syncRoster,
} from './collection.mjs'
import { makeFighters, simulate } from './arena.mjs'
import { skillById, skillsCatalog } from './skillsCatalog.mjs'
import { createForge, REDRAW_COST } from './forge.mjs'
import { renderThumbnail, thumbnailSignature } from './thumbnails.mjs'
import {
  ackAchievements, claimAchievements, ensureAchievements, evaluateAchievements, publicAchievements, recordArtRedraw,
  recordBattleSettled, recordCardCraft, recordFavoritesChange, recordFoilUpgrade,
  recordPackPurchase, recordPacksOpened, recordTrendRefresh,
} from './achievements.mjs'

const SESSION_ID = 'holo-card-arena-collection'
const TITLE = '嘶啦！闪卡对决'
const legacyCurseTag = '[咒缚]'
const MAX_OPEN_PACKS = 5
const packView = ({ id, seriesId, kind }) => ({ id, seriesId, kind })
const receiptPacks = receipt => receipt.packIds ?? [receipt.packId]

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
  function versionPrintAssets(card, assets = new Map()) {
    if (!ctx.holoCards?.printAssetUrl) return card
    for (const field of ['artUrl', 'cutoutUrl', 'sceneSubjectUrl', 'fallbackPortrait']) {
      const url = card[field]
      if (!url?.startsWith('/')) continue
      if (!assets.has(url)) assets.set(url, ctx.holoCards.printAssetUrl(url))
      card[field] = assets.get(url)
    }
    return card
  }
  function withThumbnail(card, assets) {
    versionPrintAssets(card, assets)
    if (ctx.holoCards?.cardThumbnail) {
      card.thumbnailUrl = '/api/games/holo-card-arena/ext/card-thumbnail/' +
        encodeURIComponent(card.id) + '/' + thumbnailSignature(card) + '.webp'
    }
    return card
  }
  function catalogPrint(state, catalog, id, assets) {
    if (!catalog.has(id)) return null
    const card = view(state, catalog, id)
    if (!card.owned) {
      const finished = forge.finishedPrint(id)
      card.printVisible = !needsGeneratedArt(card.rarity) || Boolean(finished)
      if (!card.printVisible) return card
      if (finished) Object.assign(card, finished)
    }
    return withThumbnail(card, assets)
  }
  const catalogRevisions = new Map()
  const catalogRevision = seriesId => catalogRevisions.get(seriesId) || ''
  const forge = createForge(ctx, { read, update, versionPrintAssets(card) {
    const state = read()
    const thumbnail = state && catalogPrint(state, buildCatalog(state), card.cardId ?? card.id)
    return { ...versionPrintAssets(card), thumbnailUrl: thumbnail?.thumbnailUrl }
  }, onPrintReady(id) {
    catalogRevisions.set(Number(id[1]), randomUUID())
  } })
  const dealPack = (state, seriesId, kind) => rollPack(state, buildCatalog(state), seriesId, kind,
    Math.random, id => forge.lookup(id)?.artStatus === 'ready')

  function ensure(refresh = false) {
    let state = read()
    const splitInventory = state?.packs.some(pack => pack.cardIds.length > 1)
    if (splitInventory) state = update(current => { current.packs = current.packs.flatMap(splitPack) })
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
        next.packs.push(...STARTER_SERIES.map(series => dealPack(next, series.id, 'starter')))
        next.starterGranted = true
      }
      // No await between checking the revision and writing all rewards / pity changes.
      if (!state || grantStarter || changed) state = update(current => Object.assign(current, next))
    }
    if (!state?.achievements) {
      state = update(current => { ensureAchievements(current, buildCatalog(current)) })
    }
    if (!resumed) {
      resumed = true
      forge.resume()
      const catalog = buildCatalog(state)
      // Resume paid redraws even if the server stopped between charging and enqueueing.
      for (const [id, version] of Object.entries(state.redraws || {})) forge.redraw(catalog.get(id), version)
    }
    return read()
  }
  function publicBattle(battle, catalog) {
    if (!battle) return null
    const { drop, prizes, ...visible } = battle
    const oldNames = new Map()
    const assets = new Map()
    catalog ??= buildCatalog(read())
    const fighters = battle.fighters.map(original => {
      const card = { ...original, isFoil: original.isFoil === true }
      if (!card.skillEffect) {
        const skill = skillById.get(card.skillId) || skillsCatalog.find(item => item.name === card.skillName)
        if (skill) card.skillEffect = skill.description
      }
      const name = card.formPrefix && card.characterName
        ? card.formPrefix + card.characterName
        : card.name?.replace(/^([^·]+型)·/, '$1')
      if (name !== card.name) oldNames.set(card.name, name)
      card.name = name
      if (isLegacyCard(card.id) && card.artUrl?.startsWith('./assets/')) card.artUrl = `./assets/series-${card.seriesId}.webp`
      const current = catalog.get(card.id)
      const generated = forge.finishedPrint(card.id) || (card.artStatus === 'ready' && card.artUrl ? card : null)
      const portraits = versionPrintAssets({
        artUrl: current?.expressionPortrait || card.expressionPortrait || '',
        fallbackPortrait: current?.characterPortrait || card.characterPortrait || card.fallbackPortrait || '',
      }, assets)
      card.cutInArt = {
        generated: generated ? versionPrintAssets({
          artUrl: generated.artUrl, artLayout: generated.artLayout, sceneSubjectUrl: generated.sceneSubjectUrl,
        }, assets) : null,
        expression: portraits.artUrl,
        character: portraits.fallbackPortrait,
      }
      return card
    })
    if (!oldNames.size && !battle.events.some(event => event.text?.includes(legacyCurseTag))) {
      return { ...visible, fighters }
    }
    // Older replays keep their original battle data. Update only the names shown to the player.
    const legacyNames = [...oldNames.keys()].sort((a, b) => b.length - a.length)
      .map(name => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    const matcher = legacyNames.length ? new RegExp(legacyNames.join('|'), 'g') : null
    const updateText = text => {
      const relabeled = text?.replaceAll(legacyCurseTag, `[${classNames.ex}]`)
      return matcher ? relabeled?.replace(matcher, name => oldNames.get(name)) : relabeled
    }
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
      const { id, breaks, gain, dustGain, isFoil = false,
        foilUpgradeFromNormal = false, foilRevealMode = 'none' } = row
      const owned = state.cards[id]
      const ownedIsFoil = owned?.isFoil === true
      const base = catalog.get(id)
      // Older receipts recorded the drawn edition only. Keep their historical display edition.
      const delta = row.statStages ? row : revealDelta(base,
        { breaks: gain === 'break' ? Math.max(0, breaks - 1) : breaks, isFoil: isFoil && gain !== 'new' && !foilUpgradeFromNormal },
        { breaks, isFoil }, gain, dustGain)
      const card = cardView(base, { ...owned, breaks, isFoil }, forge)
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
    const assets = new Map()
    return {
      season: seasonView(state), actionToken: state.actionToken, wallet: { ...state.wallet }, series: SERIES, pity: state.pity,
      cards: ids.map(id => withThumbnail(view(state, catalog, id), assets)), cardsVersion: state.cardsVersion || 0, cardsDelta: changedIds !== null,
      catalogCount: EDITION_SIZE * SERIES.length, catalogOwned, totalFoilCount, packFoilCount, maxBreaks: MAX_BREAKS,
      openBatchLimit: MAX_OPEN_PACKS,
      hasResidents: activeCount > 0, packs: activeCount ? state.packs.map(pack => {
        const id = pack.cardIds[0]
        const glowRank = isLegacyCard(id) ? Number(id.at(-1)) : Math.max(0, RARITIES.indexOf(catalog.get(id)?.rarity))
        return { ...packView(pack), glowRank }
      }) : [], team: state.team,
      favorites: state.favorites || [], redrawCost: REDRAW_COST,
      tray: forge.tray(state), activeBattle: publicBattle(state.activeBattle, catalog),
      lastBattle: publicBattle(state.lastBattle, catalog),
      lastOpen: lastOpen ? { packId: lastOpen.packId, packIds: receiptPacks(lastOpen), cards: revealRows(lastOpen, state, catalog) } : null,
      achievements: publicAchievements(state, catalog),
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
    const independentPurchase = scope === 'buy' && /^buy-[a-f0-9]{32}$/.test(token)
    const signature = JSON.stringify([scope, ...args])
    const saved = read()
    const prior = independentPurchase ? saved.purchaseReceipts?.[token] : saved.receipts.find(item => item.token === token)
    if (prior) {
      if (prior.signature !== signature) throw fault('该操作编号已用于其他操作', 409)
      return { value: prior.value, fresh: false }
    }
    let value
    update(state => {
      if (!independentPurchase && token !== state.actionToken) throw fault('收藏已在其他窗口更新，请重新载入', 409)
      value = action(state)
      state.actionToken = randomUUID()
      if (independentPurchase) {
        // A delayed retry must never become a new purchase after older receipts are trimmed.
        state.purchaseReceipts ??= {}
        state.purchaseReceipts[token] = { signature, value }
      } else {
        state.receipts.push({ token, signature, value })
        if (state.receipts.length > 250) state.receipts.shift()
      }
    })
    return { value, fresh: true }
  }

  get('/state', () => snapshot())
  ctx.router.get('/card-thumbnail/:cardId/:revision.webp', async (req, res) => {
    const state = read()
    const card = state && catalogPrint(state, buildCatalog(state), req.params.cardId)
    const revision = req.params.revision
    if (!card?.thumbnailUrl || revision !== thumbnailSignature(card)) throw fault('缩略卡面已更新', 404)
    const bytes = await ctx.holoCards.cardThumbnail(revision, canvas => renderThumbnail(card, canvas))
    res.set('Cache-Control', 'private, max-age=31536000, immutable').type('webp').send(bytes)
  })
  ctx.router.get('/thumbnail-art', async (req, res) => {
    const asset = await ctx.holoCards?.thumbnailArtwork(req.query.source, req.query.display)
    if (!asset?.bytes) throw fault('缩略原画不存在', 404)
    res.set('Cache-Control', asset.versioned ? 'private, max-age=31536000, immutable' : 'private, no-cache')
      .type('webp').send(asset.bytes)
  })
  get('/catalog', req => {
    const series = getSeries(req.query?.seriesId ?? 1)
    const state = read(), catalog = buildCatalog(state)
    const entries = editionEntries(state, catalog, series.id)
    const offset = Math.min(EDITION_SIZE, Math.max(0, Math.trunc(Number(req.query?.offset)) || 0))
    const limit = Math.min(EDITION_SIZE, Math.max(1, Math.trunc(Number(req.query?.limit)) || EDITION_SIZE))
    const assets = new Map()
    function catalogCard(card) {
      if (card.available === false) return card
      const shown = catalogPrint(state, catalog, card.id, assets)
      if (shown.printVisible === undefined) shown.printVisible = !needsGeneratedArt(shown.rarity) || Boolean(forge.finishedPrint(card.id))
      return shown
    }
    const residentIds = new Set(entries.filter(card => card.available !== false).map(card => card.characterId))
    const missing = state.roster.filter(actor => residentIds.has(actor.id) && actor.expressionSlots > 0 &&
      (actor.expressionSlots - actor.expressions.length) * 2 >= actor.expressionSlots)
      .sort((a, b) => a.expressions.length - b.expressions.length)
    return { seriesId: series.id, offset, limit, total: EDITION_SIZE, revision: catalogRevision(series.id),
      standingShortage: missing.length ? { count: missing.length, characterId: missing[0].id } : null,
      owned: entries.filter(card => Object.hasOwn(state.cards, card.id)).length,
      packFoilCount: entries.filter(card => state.cards[card.id]?.isFoil === true).length,
      cards: entries.slice(offset, offset + limit).map(catalogCard) }
  })
  get('/art', req => {
    const state = read(), catalog = buildCatalog(state)
    const ids = String(req.query?.ids || '').split(',').slice(0, 100)
    const assets = new Map()
    const cards = [...new Set(ids)].filter(id => catalog.has(id) && Object.hasOwn(state.cards, id))
      .map(id => versionPrintAssets(view(state, catalog, id, true, true), assets))
    return { tickets: state.wallet.tickets, cards }
  })
  // Older open clients still call this on inspection. Return the existing print.
  post('/art/prepare', ({ cardId }) => {
    const state = read()
    return view(state, buildCatalog(state), cardId, true, true)
  })
  post('/art/redraw', (body, present) => {
    const { cardId, requestId } = body
    mutateOnce('redraw', body, [cardId], state => {
      if (!buildCatalog(state).has(cardId) || !Object.hasOwn(state.cards, cardId)) throw fault('请先收录这张闪卡', 404)
      if (state.redraws?.[cardId]) throw fault('这张闪卡已在重绘队列中', 409)
      if (state.wallet.tickets < REDRAW_COST) throw fault('重绘需要 ' + REDRAW_COST + ' 奖券', 409)
      if (!ctx.holoCards?.available()) throw fault('生图服务暂不可用', 503)
      // The reservation, debit and request receipt share the same wallet commit.
      state.redraws ||= {}
      state.redraws[cardId] = requestId
      state.wallet.tickets -= REDRAW_COST
      recordArtRedraw(state, buildCatalog(state), REDRAW_COST)
      return cardId
    })
    const state = read()
    if (state.redraws?.[cardId] === requestId) forge.redraw(buildCatalog(state).get(cardId), requestId)
    return { state: present([cardId]) }
  })
  post('/art/seen', ({ cardId, cardIds }) => {
    const state = read()
    forge.seen(Array.isArray(cardIds) ? cardIds : [cardId], state)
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
      recordFavoritesChange(state, buildCatalog(state))
    })
    return { state: present() }
  })
  post('/packs/buy', (body, present) => {
    const series = getSeries(body.seriesId)
    const { value: pack, fresh } = mutateOnce('buy', body, [series.id], state => {
      const catalog = buildCatalog(state)
      if (!activeCount) throw fault('请先在邻舍招募角色，再购入卡包', 409)
      if (state.wallet.tickets < series.price) throw fault('赛场奖券不足，完成对决即可获得奖券', 409)
      const pack = dealPack(state, series.id)
      state.wallet.tickets -= series.price
      state.packs.push(pack)
      recordPackPurchase(state, catalog, series.price)
      return packView(pack)
    })
    return { state: present(), pack, purchased: fresh }
  })
  post('/packs/open', ({ packId }, present) => {
    const state = read(), catalog = buildCatalog(state)
    let receipt = [state.lastOpen, ...(state.openHistory || [])].find(item => item && receiptPacks(item).includes(packId))
    if (receipt?.rows.some(row => isLegacyCard(row.id))) throw fault('该卡包的旧版开封记录已归档', 404)
    if (!receipt) {
      if (!activeCount) throw fault('请先在邻舍招募角色，再拆开卡包', 409)
      update(latest => {
        const selected = latest.packs.find(pack => pack.id === packId)
        if (!selected) throw fault('该卡包已拆开或不存在', 404)
        const packs = [selected, ...latest.packs.filter(pack => pack.id !== packId).slice(0, MAX_OPEN_PACKS - 1)]
        const packIds = packs.map(pack => pack.id)
        const rows = packs.map(saved => {
          const pack = replaceLegacyCards(saved, catalog)
          return addCard(latest, catalog.get(pack.cardIds[0]), { isFoil: pack.foilSlots?.[0] === true })
        })
        latest.packs = latest.packs.filter(pack => !packIds.includes(pack.id))
        latest.pool = latest.pool.filter(id => !latest.cards[id])
        receipt = { packId, packIds, rows }
        latest.openHistory ||= []
        if (latest.lastOpen) latest.openHistory.unshift(latest.lastOpen)
        latest.openHistory.length = Math.min(latest.openHistory.length, 16)
        latest.lastOpen = receipt
        recordPacksOpened(latest, catalog, packs, rows)
      })
      const newIds = [...new Set(receipt.rows.filter(row => row.gain === 'new').map(row => row.id))]
      for (const id of newIds) forge.queue(catalog.get(id))
    }
    return { state: present(receipt.rows.map(row => row.id)), cards: revealRows(receipt, read(), catalog, true) }
  })
  post('/cards/craft', (body, present) => {
    const id = body.cardId
    const catalog = buildCatalog(read())
    const { fresh } = mutateOnce('craft', body, [id], state => {
      const card = view(state, catalog, id, false)
      if (card.owned) throw fault('这张形态已经收入卡册', 409)
      if (!isDrawable(card)) throw fault('这张卡不在当前主题弹图鉴中', 409)
      const cost = card.craftCost
      if (!cost) throw fault('无法合成这张形态', 409)
      if (state.wallet.dust < cost) throw fault('虹彩闪粉不足，满破后的同卡会化作闪粉', 409)
      state.wallet.dust -= cost
      addCard(state, catalog.get(id))
      state.pool = state.pool.filter(cardId => cardId !== id)
      recordCardCraft(state, catalog)
      return id
    })
    if (fresh) forge.queue(catalog.get(id))
    return { state: present([id]), card: view(read(), catalog, id) }
  })
  post('/cards/limit-break', (body, present) => {
    const id = body.cardId
    const catalog = buildCatalog(read())
    const receipt = mutateOnce('limit-break', body, [id], state => {
      const card = view(state, catalog, id, true)
      if (card.breaks >= MAX_BREAKS) throw fault('这张卡已达界限突破上限', 409)
      if (!(card.craftCost > 0)) throw fault('这张卡没有图鉴合成价格', 409)
      if (state.wallet.dust < card.craftCost) throw fault('虹彩闪粉不足', 409)
      state.wallet.dust -= card.craftCost
      const breaks = card.breaks + 1
      state.cards[id].breaks = breaks
      state.cardsVersion = (state.cardsVersion || 0) + 1
      if (breaks === MAX_BREAKS) evaluateAchievements(state, catalog)
      return revealDelta(catalog.get(id), card, { breaks, isFoil: card.isFoil }, 'break')
    })
    return { state: present([id]), card: versionPrintAssets(view(read(), catalog, id, true, true)), reveal: receipt.value }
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
      recordFoilUpgrade(state, catalog)
      return revealDelta(catalog.get(id), card, state.cards[id], 'upgrade')
    })
    const state = read()
    const card = view(state, catalog, id, true, true)
    const delta = receipt.value?.statStages ? receipt.value : revealDelta(catalog.get(id), { ...card, isFoil: false }, card, 'upgrade')
    return { state: present([id]), card, reveal: delta, dust: state.wallet.dust }
  })
  post('/prebake', ({ seriesId = 1 }) => {
    const revision = catalogRevision(getSeries(seriesId).id)
    if (!activeCount || !forge.isIdle()) return { queued: false, revision }
    const state = read(), catalog = buildCatalog(state)
    const packs = pendingPacks(state)
    const owned = Object.keys(state.cards).map(id => catalog.get(id)).filter(Boolean)
    // Pity is recorded when a pack is issued. Owned cards also cover older saves and crafting.
    const series = new Set([...STARTER_SERIES.map(item => item.id), ...Object.keys(state.pity).map(Number),
      ...packs.map(pack => pack.seriesId), ...owned.map(card => card.seriesId)])
    const editions = [...series].flatMap(id => editionEntries(state, catalog, id)).filter(isDrawable)
      .sort((a, b) => a.editionSlot - b.editionSlot)
    const ids = new Set([...packs.flatMap(pack => pack.cardIds), ...owned.map(card => card.id), ...editions.map(card => card.id)])
    for (const id of ids) {
      const card = catalog.get(id)
      if (card && !card.retired && forge.queue(card, { idle: true })) return { queued: true, revision }
    }
    return { queued: false, revision }
  })
  post('/arena/refresh', (body, present) => {
    mutateOnce('refresh', body, [], state => {
      if (state.activeBattle || seasonView(state).trend.refreshed) throw fault('本期风向暂不可刷新', 409)
      refreshTrend(state)
      recordTrendRefresh(state, buildCatalog(state))
    })
    return { state: present() }
  })
  post('/battle/start', (body, present) => {
    const series = getSeries(body.seriesId ?? 1)
    const { value: id } = mutateOnce('battle', body, [body.mode, series.id, body.cardIds || null], state => {
      if (state.activeBattle) return state.activeBattle.id
      const catalog = buildCatalog(state), seed = randomBytes(4).readUInt32LE()
      if (!activeCount) throw fault('请先在邻舍招募角色，再开始对战', 409)
      const team = validateTeam(body.cardIds || state.team, state)
      const { trend, cup } = seasonView(state)
      if (body.mode === 'cup' && team.some(id => cup.locked.includes(id))) throw fault('已晋级的闪卡无法重复上场', 409)
      const fighters = makeFighters(body.mode, team.map(id => view(state, catalog, id, true)),
        [...catalog.values()].filter(isDrawable).map(card => cardView(card, null, null)), seed, { stage: cup.stage, trend: trend.id })
      // Latent previews may be large data URLs; replay snapshots use permanent art only.
      for (const fighter of fighters) {
        if (fighter.side === 'enemy') Object.assign(fighter, forge.finishedPrint(fighter.id))
        delete fighter.previewUrl
      }
      const { events, result } = simulate(body.mode, fighters, seed)
      const premium = body.mode === 'royale' || result.close || state.wallet.streak >= 1
      const drop = result.won ? dealPack(state, series.id, premium ? 'premium' : 'standard') : null
      const id = randomUUID()
      state.activeBattle = { id, seed, trend: trend.id, cupStage: body.mode === 'cup' ? cup.stage : null, mode: body.mode, status: 'active', fighters, events, result, drop,
        intro: fighters[0].quote, outro: fighters.find(card => card.key === result.winnerKey)?.quote || '' }
      state.activeBattle.prizes = battlePrizes(state, state.activeBattle, dealPack)
      return id
    })
    const state = read(), battle = [state.activeBattle, state.lastBattle].find(item => item?.id === id)
    if (!battle) throw fault('这场对决已结算并归档', 409)
    return { state: present(), battle: publicBattle(battle) }
  })
  post('/battle/settle', ({ battleId }, present) => {
    let battle = read().lastBattle
    if (!battle || battle.id !== battleId) {
      update(state => {
        battle = state.activeBattle
        if (!battle || battle.id !== battleId) throw fault('没有找到待结算的对决', 404)
        const { result } = battle
        const { tickets, dust, bonusPercent, cupCleared } = battle.prizes || { tickets: (result.won ? 16 : 7) + Math.min(20, Math.floor(result.score / 12)), dust: 0 }
        if (battle.prizes) advanceSeason(state, battle, buildCatalog(state))
        state.wallet.dust += dust
        state.wallet.tickets += tickets
        state.wallet.streak = result.won ? state.wallet.streak + 1 : 0
        for (const career of result.careers) {
          const card = state.cards[career.id]
          // Older saves kept wins without recording total battles.
          card.winsBeforeTracking ??= card.wins
          card.battles = (card.battles ?? 0) + 1
          card.wins += career.wins
          card.kills += career.kills
        }
        state.cardsVersion = (state.cardsVersion || 0) + 1
        const packs = battlePacks(battle)
        state.packs.push(...packs)
        const [pack = null, ...extraPacks] = packs.map(packView)
        battle.reward = { tickets, dust, bonusPercent, cupCleared, extraPacks, pack }
        battle.status = 'settled'
        recordBattleSettled(state, buildCatalog(state), battle)
        delete battle.prizes
        delete battle.drop
        state.lastBattle = battle
        state.activeBattle = null
      })
    }
    return { state: present(null), battle: publicBattle(battle), reward: battle.reward }
  })
  post('/achievements/ack', ({ keys }, present) => {
    update(state => { ackAchievements(state, keys) })
    return { state: present([]) }
  })
  post('/achievements/claim', (body, present) => {
    const all = Boolean(body.all)
    const trackId = all ? null : String(body.trackId || '')
    const { value: claimed } = mutateOnce('achievement-claim', body, [all, trackId], state => {
      const reward = claimAchievements(state, buildCatalog(state), { trackId, all }, dealPack)
      return { ...reward, packs: reward.packs.map(packView) }
    })
    return { state: present([]), claimed }
  })
  return { onUnload: () => forge.dispose() }
}
