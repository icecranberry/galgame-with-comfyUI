import { publicSeries, rewardSeriesId, seriesList } from './series.mjs'
import { registerSeriesStudio } from './seriesStudio.mjs'
import { registerCardStudio } from './cardStudio.mjs'
import { seasonView, refreshTrend, battlePrizes, advanceSeason } from './season.mjs'
import { randomBytes, randomUUID } from 'node:crypto'
import { classNames } from '../classes.mjs'
import {
  addCard, battlePacks, buildCatalog as createCatalog, cardView, editionEntries, fault, getSeries,
  initialState, isDrawable, isLegacyCard, MAX_BREAKS, needsGeneratedArt, pendingPacks, replaceLegacyCards, revealDelta, rollPack,
  RARITIES, splitPack, syncRoster,
} from './collection.mjs'
import { isBattleMode, makeFighters, simulate } from './arena.mjs'
import { matchingProfile, recordMatchResult } from './matchmaking.mjs'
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
const ALL_CATALOG_SERIES = 'all'
const packView = ({ id, seriesId, kind }) => ({ id, seriesId, kind })
const receiptPacks = receipt => receipt.packIds ?? [receipt.packId]
const isLegacyStudioReceipt = receipt => /^\["(?:series-draft|series-cover-generate|card-studio-generate)",/.test(receipt.signature)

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
    for (const field of ['artUrl', 'cutoutUrl', 'sceneSubjectUrl', 'fallbackPortrait', 'seriesArt']) {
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
      const job = forge.lookup(id)
      if (finished) Object.assign(card, finished)
      if (job?.redrawPending || job?.redrawFailed) Object.assign(card, job)
      card.printVisible = !needsGeneratedArt(card.rarity) || Boolean(finished)
      if (!card.printVisible) return card
    }
    return withThumbnail(card, assets)
  }
  const catalogRevisions = new Map()
  const catalogRevision = seriesId => catalogRevisions.get(seriesId) || ''
  const forge = createForge(ctx, { read, update, versionPrintAssets(card) {
    const state = read()
    const thumbnail = state && catalogPrint(state, buildCatalog(state), card.cardId ?? card.id)
    return { ...versionPrintAssets(card), thumbnailUrl: thumbnail?.thumbnailUrl, printVisible: thumbnail?.printVisible }
  }, onPrintReady(id) {
    const revision = randomUUID()
    catalogRevisions.set(Number(/^s(\d+)-/.exec(id)?.[1]), revision)
    catalogRevisions.set(ALL_CATALOG_SERIES, revision)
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
        next.packs.push(...seriesList(next).filter(s => s.origin === 'system').map(series => dealPack(next, series.id, 'starter')))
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
      const retiredBattles = ['activeBattle', 'lastBattle'].filter(key => state[key]?.mode === 'cup')
      if (retiredBattles.length || Object.hasOwn(state, 'cup') || state.matchmaking?.cup) {
        state = update(current => {
          for (const key of retiredBattles) current[key] = null
          delete current.cup
          if (current.matchmaking) delete current.matchmaking.cup
        })
      }
      if (state.seriesDrafts || state.cardStudio || state.receipts?.some(isLegacyStudioReceipt)) {
        state = update(current => {
          delete current.seriesDrafts
          delete current.cardStudio
          current.receipts = (current.receipts || []).filter(receipt => !isLegacyStudioReceipt(receipt))
        })
      }
      forge.resume()
      const catalog = buildCatalog(state)
      // Resume paid redraws even if the server stopped between charging and enqueueing.
      for (const [id, version] of Object.entries(state.redraws || {})) forge.redraw(catalog.get(id), version)
    }
    return read()
  }
  function publicBattle(battle, catalog) {
    if (!battle) return null
    const { drop, prizes, intro, outro, ...visible } = battle
    const oldNames = new Map()
    const assets = new Map()
    catalog ??= buildCatalog(read())
    const fighters = battle.fighters.map(original => {
      const { quote, ...card } = original
      card.isFoil = original.isFoil === true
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
      // Resolve the published artwork when opening a match or replay. The saved
      // fighter still supplies its combat stats and the fallback for older prints.
      Object.assign(card, forge.finishedPrint(card.id))
      versionPrintAssets(card, assets)
      const portraits = versionPrintAssets({
        artUrl: current?.expressionPortrait || card.expressionPortrait || '',
        fallbackPortrait: current?.characterPortrait || card.characterPortrait || card.fallbackPortrait || '',
      }, assets)
      card.cutInArt = {
        generated: card.artStatus === 'ready' && card.artUrl ? {
          artUrl: card.artUrl, artLayout: card.artLayout, sceneSubjectUrl: card.sceneSubjectUrl,
        } : null,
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
    return { ...visible, fighters,
      events: battle.events.map(event => ({ ...event, text: updateText(event.text) })),
      result: { ...result, winner: oldNames.get(result.winner) ?? result.winner,
        loser: oldNames.get(result.loser) ?? result.loser, finisher: updateText(result.finisher) } }
  }
  function view(state, catalog, id, ownedOnly = false, preview = false) {
    const card = catalog.get(id)
    if (!card || (ownedOnly && !state.cards[id])) throw fault('没有找到这张闪卡', 404)
    const shown = cardView(card, state.cards[id], state.cards[id] ? forge : null)
    // Server-rendered previews cannot use the browser's per-player series registry.
    const position = seriesList(state).findIndex(item => item.id === card.seriesId)
    if (position >= 0) shown.seriesNumber = String(position + 1).padStart(2, '0')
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
    const packFoilCount = Object.fromEntries(seriesList(state).map(series => [series.id, 0]))
    let totalFoilCount = 0
    for (const card of catalog.values()) {
      if (state.cards[card.id]?.isFoil !== true) continue
      totalFoilCount++
      if (card.editionSlot) packFoilCount[card.seriesId]++
    }
    const assets = new Map()
    return {
      season: seasonView(state), actionToken: state.actionToken, wallet: { ...state.wallet }, series: seriesList(state).map(series => publicSeries(series, state)), collectingSeriesId: rewardSeriesId(state), pity: state.pity,
      cards: ids.map(id => withThumbnail(view(state, catalog, id), assets)), cardsVersion: state.cardsVersion || 0, cardsDelta: changedIds !== null,
      catalogCount: seriesList(state).reduce((sum, series) => sum + series.cards.length, 0), catalogOwned, totalFoilCount, packFoilCount, maxBreaks: MAX_BREAKS,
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
  const post = (path, handler) => ctx.router.post(path, async (req, res) => {
    const state = ensure(), body = req.body || {}
    // A stale window or retried response gets a complete collection. In the ordinary
    // case a purchase, settlement or opening sends only the cards the operation touched.
    const canPatch = body.cardsVersion === (state.cardsVersion || 0)
    res.json(await handler(body, (changed = []) => snapshot(canPatch ? changed : null)))
  })
  function validateTeam(ids, state) {
    if (!Array.isArray(ids) || ids.length < 1 || ids.length > 3 || new Set(ids).size !== ids.length ||
      !ids.every(id => typeof id === 'string' && !isLegacyCard(id) && Object.hasOwn(state.cards, id))) throw fault('编队需选择一至三张不同的已收集闪卡')
    return [...ids]
  }
  // Financial operations keep their request receipts in the same committed save.
  // An interrupted open/settlement also has a natural key (pack / battle ID).
  function checkMutation(scope, body, args) {
    const token = body.requestId
    if (typeof token !== 'string' || !/^[\w-]{1,80}$/.test(token)) throw fault('缺少有效的操作编号')
    const independentPurchase = scope === 'buy' && /^buy-[a-f0-9]{32}$/.test(token)
    const signature = JSON.stringify([scope, ...args])
    const saved = read()
    const prior = independentPurchase ? saved.purchaseReceipts?.[token] : saved.receipts.find(item => item.token === token)
    if (prior) {
      if (prior.signature !== signature) throw fault('该操作编号已用于其他操作', 409)
    } else if (!independentPurchase && token !== saved.actionToken) {
      throw fault('收藏已在其他窗口更新，请重新载入', 409)
    }
    return { token, signature, independentPurchase, prior }
  }
  function mutateOnce(scope, body, args, action) {
    const { token, signature, independentPurchase, prior } = checkMutation(scope, body, args)
    if (prior) return { value: prior.value, fresh: false }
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

  const seriesStudio = registerSeriesStudio({ ctx, get, post, read, ensure, checkMutation, mutateOnce })
  const cardStudio = registerCardStudio({ ctx, get, post, read, mutateOnce, forge })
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
    const state = read(), catalog = buildCatalog(state)
    const selection = req.query?.seriesId ?? rewardSeriesId(state)
    const series = selection === ALL_CATALOG_SERIES ? seriesList(state) : [getSeries(selection, state)]
    const seriesId = selection === ALL_CATALOG_SERIES ? selection : series[0].id
    const entries = series.flatMap(item => editionEntries(state, catalog, item.id))
      .sort((a, b) => RARITIES.indexOf(b.rarity) - RARITIES.indexOf(a.rarity))
    const total = series.reduce((count, item) => count + item.cards.length, 0)
    const offset = Math.min(total, Math.max(0, Math.trunc(Number(req.query?.offset)) || 0))
    const limit = Math.min(total, Math.max(1, Math.trunc(Number(req.query?.limit)) || total))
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
    return { seriesId, offset, limit, total, revision: catalogRevision(seriesId),
      standingShortage: missing.length ? { count: missing.length, characterId: missing[0].id } : null,
      owned: entries.filter(card => Object.hasOwn(state.cards, card.id)).length,
      packFoilCount: entries.filter(card => state.cards[card.id]?.isFoil === true).length,
      cards: entries.slice(offset, offset + limit).map(catalogCard) }
  })
  get('/art', req => {
    const state = read(), catalog = buildCatalog(state)
    const ids = String(req.query?.ids || '').split(',').slice(0, 100)
    const assets = new Map()
    const cards = [...new Set(ids)].filter(id => catalog.has(id)).map(id => Object.hasOwn(state.cards, id)
      ? versionPrintAssets(view(state, catalog, id, true, true), assets)
      : catalogPrint(state, catalog, id, assets))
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
      const catalog = buildCatalog(state)
      if (!catalog.has(cardId) || (!Object.hasOwn(state.cards, cardId) && !isDrawable(catalog.get(cardId)))) {
        throw fault('没有找到可重绘的闪卡', 404)
      }
      if (state.redraws?.[cardId]) throw fault('这张闪卡已在重绘队列中', 409)
      if (state.wallet.tickets < REDRAW_COST) throw fault('重绘需要 ' + REDRAW_COST + ' 奖券', 409)
      if (!ctx.holoCards?.available()) throw fault('生图服务暂不可用', 503)
      // The reservation, debit and request receipt share the same wallet commit.
      state.redraws ||= {}
      state.redraws[cardId] = requestId
      ;(state.redrawCosts ||= {})[cardId] = REDRAW_COST
      state.wallet.tickets -= REDRAW_COST
      recordArtRedraw(state, catalog, REDRAW_COST)
      return cardId
    })
    const state = read()
    const catalog = buildCatalog(state)
    if (state.redraws?.[cardId] === requestId) forge.redraw(catalog.get(cardId), requestId)
    if (Object.hasOwn(state.cards, cardId)) return { state: present([cardId]) }
    return { state: present(), card: catalogPrint(state, catalog, cardId) }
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
    const series = getSeries(body.seriesId, read())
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
  function prebake(state) {
    if (!activeCount || !forge.isIdle()) return false
    const catalog = buildCatalog(state)
    const packs = pendingPacks(state)
    const owned = Object.keys(state.cards).map(id => catalog.get(id)).filter(Boolean)
    const published = seriesList(state).filter(series => series.origin === 'custom' && !series.legacy)
    // Pity is recorded when a pack is issued. Owned cards also cover older saves and crafting.
    const series = new Set([rewardSeriesId(state), ...Object.keys(state.pity).map(Number),
      ...packs.map(pack => pack.seriesId), ...owned.map(card => card.seriesId), ...published.map(item => item.id)])
    const editions = [...series].flatMap(id => editionEntries(state, catalog, id)).filter(isDrawable)
      .sort((a, b) => a.editionSlot - b.editionSlot)
    const ids = new Set([...packs.flatMap(pack => pack.cardIds), ...owned.map(card => card.id), ...editions.map(card => card.id)])
    for (const id of ids) {
      const card = catalog.get(id)
      if (card && !card.retired && forge.queue(card, { idle: true })) return true
    }
    return false
  }
  // The player's event stream stays connected when the browser tab is hidden.
  const prebakeTimer = ctx.events?.hasPlayers ? setInterval(() => {
    if (!resumed || !ctx.events.hasPlayers()) return
    try { prebake(read()) }
    catch (error) { console.warn('[holo-card-arena] 图鉴补图调度失败', error.name) }
  }, 6500) : null
  prebakeTimer?.unref()
  post('/prebake', ({ seriesId }) => {
    const state = read()
    const selection = seriesId ?? rewardSeriesId(state)
    const revision = catalogRevision(selection === ALL_CATALOG_SERIES ? selection : getSeries(selection, state).id)
    return { queued: ctx.events?.hasPlayers?.() !== false && prebake(state), revision }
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
    if (!isBattleMode(body.mode)) throw fault('请选择一种对战模式')
    const series = getSeries(rewardSeriesId(read()), read())
    const { value: id } = mutateOnce('battle', body, [body.mode, series.id, body.cardIds || null], state => {
      if (state.activeBattle) return state.activeBattle.id
      const catalog = buildCatalog(state), seed = randomBytes(4).readUInt32LE()
      if (!activeCount) throw fault('请先在邻舍招募角色，再开始对战', 409)
      const team = validateTeam(body.cardIds || state.team, state)
      const { trend } = seasonView(state)
      const fighters = makeFighters(body.mode, team.map(id => view(state, catalog, id, true)),
        [...catalog.values()].filter(isDrawable), seed, { trend: trend.id, matching: matchingProfile(state, body.mode) })
      // Latent previews may be large data URLs; replay snapshots use permanent art only.
      for (const fighter of fighters) {
        if (fighter.side === 'enemy') Object.assign(fighter, forge.finishedPrint(fighter.id))
        delete fighter.previewUrl
      }
      const { events, result } = simulate(body.mode, fighters, seed)
      const id = randomUUID()
      state.activeBattle = { id, rewardSeriesId: series.id, seed, trend: trend.id, mode: body.mode, status: 'active', fighters, events, result }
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
        const { tickets, dust, bonusPercent, streakTickets = 0 } = battle.prizes || { tickets: (result.won ? 16 : 7) + Math.min(20, Math.floor(result.score / 12)), dust: 0 }
        if (battle.prizes) advanceSeason(state, battle, buildCatalog(state))
        recordMatchResult(state, battle)
        state.wallet.dust += dust
        state.wallet.tickets += tickets
        if (result.won) state.wallet.streak = (state.wallet.streak ?? 0) + 1
        else if (battle.mode !== 'royale' || result.rank !== 2) state.wallet.streak = 0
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
        battle.reward = { tickets, dust, bonusPercent, streakTickets, extraPacks, pack }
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
  return { onUnload: () => {
    clearInterval(prebakeTimer)
    cardStudio.dispose()
    seriesStudio.dispose()
    return forge.dispose()
  } }
}
