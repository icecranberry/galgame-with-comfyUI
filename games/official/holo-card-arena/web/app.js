;(function gameApp() {
  const {
    escape,
    formatSkillEffect,
    pendingPrint,
    seriesInk,
    seriesNames,
    sections,
    cover,
    button,
    primary,
    battleButton,
    stagedPack,
    page,
    stageTools, skillCutIn,
    burstEffect, burstHelp, energyMeters,
    classInfoHtml,
    inspectAttributes,
    inspectActions,
    revealAttributes,
    carouselControls,
    dataCard,
    cardArtwork,
    catalogTile,
    bagTile,
    foilFilter,
    foilCount,
    cardName,
    lineupSeat,
    formationHeading,
    formationStats,
    formationStamina,
    formationSkill,
    formationPassive,
    formationTile,
    thumbnail,
    bondSummary,
    bondDetails,
    trendMission,
    trendLineupStatus,
    cupIcon,
    rewardSummaryText,
    claimResultItemsHtml,
    claimAchievementRowsHtml,
    achievementBannerHtml,
    achievementsSheet,
    arenaRewardRules,
  } = window.HoloViews
  const $ = (id) => document.getElementById(id)
  const dialogTriggers = new WeakMap()
  const dialogFocusSelector = 'button[value="cancel"], button[value="close"], button[data-do="close"], button[value="ok"]'
  function focusInGame(element, allowed = document.hasFocus() || navigator.userActivation?.isActive) {
    if (!element?.isConnected || element.matches(':disabled') || element.closest('[inert]') ||
        !element.getClientRects().length || !allowed) return
    element.focus({ preventScroll: true })
  }
  function captureDialogTrigger(trigger = document.activeElement) {
    const scope = trigger?.closest('dialog') || document
    // Rendered action buttons can be replaced while an async request is pending.
    const selector = trigger?.id ? `#${CSS.escape(trigger.id)}` : trigger?.dataset.do
      ? `[data-do="${CSS.escape(trigger.dataset.do)}"]${trigger.hasAttribute('data-value') ? `[data-value="${CSS.escape(trigger.dataset.value)}"]` : ''}`
      : null
    return { trigger, scope, selector }
  }
  function showGameDialog(prompt, saved = captureDialogTrigger()) {
    if (prompt.open) return
    dialogTriggers.set(prompt, saved)
    prompt.showModal()
    focusInGame(prompt.querySelector('button[value="cancel"]') || prompt.querySelector(dialogFocusSelector))
  }
  function closeGameDialog(prompt, result) {
    const restore = document.hasFocus() && (prompt.contains(document.activeElement) || document.activeElement === document.body)
    const saved = dialogTriggers.get(prompt)
    dialogTriggers.delete(prompt)
    prompt.close(result)
    if (!restore || !saved) return
    const target = saved.trigger?.isConnected ? saved.trigger : saved.selector && saved.scope.querySelector(saved.selector)
    focusInGame(target, restore)
    if (document.activeElement === document.body || prompt.contains(document.activeElement)) {
      // A removed/disabled trigger falls back to the containing dialog, then the main toolbar.
      focusInGame(saved.scope.open ? saved.scope.querySelector(dialogFocusSelector) : document.querySelector('.utility[data-do="more"], .utility[data-do="audio"]'), restore)
    }
  }
  const game = $('game')
  game.classList.toggle('graphics-paused', document.hidden)
  const showcase = $('showcase')
  const inspectArrows = [...showcase.querySelectorAll('.inspect-arrow')]
  const arenaModes = $('arena-modes')
  arenaModes.innerHTML = Object.entries(window.HoloViews.modes)
    .map(([id, label]) => button('mode', label, { value: id, pressed: false })).join('')
  const sceneHeading = $('scene-heading')
  const sceneTitle = sceneHeading.querySelector('h1')
  const sdk = window.LinSheGameSDK,
    audio = window.HoloAudio.createAudio(sdk?.holoAudio?.preferences),
    dialog = $('sheet'),
    catalogToolbar = $('catalog-toolbar')
  const compactCards = matchMedia('(max-width: 700px) and (orientation: portrait), (max-height: 520px) and (pointer: coarse)')
  const touchStage = matchMedia('(pointer: coarse), (max-width: 700px)')
  const resourceBudget = new window.HoloStage.ResourceBudget((touchStage.matches ? 144 : 256) * 1024 * 1024)
  function syncResourceBudget() {
    resourceBudget.limit = (touchStage.matches ? 144 : 256) * 1024 * 1024
    resourceBudget.trim()
  }
  touchStage.addEventListener('change', syncResourceBudget)
  const phonePortrait = matchMedia('(max-width: 700px) and (orientation: portrait)')
  const p = {
    s: null,
    v: 'packs',
    series: 1,
    purchaseRetries: new Map(),
    packId: null,
    opened: [],
    revealedSlots: [],
    revealIndex: null,
    get activeRevealIndex() { return this.compact ? this.revealIndex ?? this.revealedSlots.at(-1) : this.revealedSlots.at(-1) },
    exhibitIds: [],
    exhibitRound: 0,
    exhibitIndex: 0,
    compact: compactCards.matches,
    get phonePortrait() { return phonePortrait.matches },
    mode: 'duel',
    inspect: null,
    inspectResult: null,
    inspectSource: null,
    foilPresentation: null,
    battle: null,
    battleSlots: [],
    matchupPair: [],
    speed: 1,
    preferredSpeed: 1,
    step: 0,
    reward: null,
    replay: false,
  }
  const tray = new Map(),
    subscriptions = []
  const allCatalogSeries = 'all'
  const activeHealthAnimations = new Set()
  const inspectionPrints = new Map()
  let craftedSeal = null
  let working = false,
    disposed = false,
    sheet = '',
    teamDraft = [],
    teamSeat = 0,
    teamFormat = 'relay',
    teamForBattle = false,
    quickTeam = false,
    catalogSeries = allCatalogSeries,
    noticeTimer,
    combatTimer,
    currentStrike = null,
    readUntil = 0,
    settling = false,
    enteringBattle = false,
    polling = false,
    pollTimer,
    closePromise,
    artTimer,
    revealShow,
    dealOnReveal = false,
    deferredStage = false,
    inspectionLoad,
    inspectionVoice,
    inspectionVoiceTimer,
    inspectionClassPending = false,
    inspectionPreloadFrame,
    inspectionPreloadTimer,
    inspectionPreloadGeneration = 0,
    inspectionBrowseDirection = 1,
    tiltRequested = false,
    healthLayer,
    arenaMatchup,
    impactBadge,
    stage
  const call = (path, body) =>
    sdk.ext.request(
      path,
      body === undefined ? {} : { method: 'POST', body: { ...body, cardsVersion: p.s?.cardsVersion } },
    )
  const seriesShelf = window.HoloSeriesShelf({ state: () => p.s, selected: () => p.series, call,
    accept: setState, select: id => { p.series = id; render() }, refresh: () => render(), notice: note })
  window.HoloCardStudio({ state: () => p.s, selected: () => p.series, call,
    accept: setState, refresh: () => render(), notice: note })
  let catalogPage = null,
    catalogError = '',
    cardLoadObserver,
    thumbnailVisibility,
    thumbnailViews
  const filters = {
    catalog: { rarity: '', classId: '' },
    team: { seriesId: '', rarity: '', classId: '' },
    bag: { seriesId: '', rarity: '', classId: '' },
  }
  const searchQueries = { catalog: '', team: '', bag: '' }
  const foilOnly = { catalog: false, team: false, bag: false }
  const newBagCards = new Set()
  const favoriteChanges = []
  const ranks = ['N','R','SR','SSR','UR']
  const teamSortOptions = {
    atk: { label: 'ATK 从高到低', compare: (a, b) => b.atk - a.atk },
    atkAsc: { label: 'ATK 从低到高', compare: (a, b) => a.atk - b.atk },
    hp: { label: 'HP 从高到低', compare: (a, b) => b.hp - a.hp },
    rarity: { label: '稀有度从高到低', compare: (a, b) => ranks.indexOf(b.rarity) - ranks.indexOf(a.rarity) },
    breaks: { label: '突破从高到低', compare: (a, b) => (b.breaks ?? 0) - (a.breaks ?? 0) },
    stamina: { label: '精力从高到低', compare: (a, b) => (b.stamina ?? 0) - (a.stamina ?? 0) },
  }
  const bagSortOptions = {
    rarity: teamSortOptions.rarity,
    rarityAsc: { label: '稀有度从低到高', compare: (a, b) => teamSortOptions.rarity.compare(b, a) },
    series: { label: '系列编号', compare: (a, b) => a.seriesId - b.seriesId ||
      (a.collectionOrder ?? parseInt(a.number, 10)) - (b.collectionOrder ?? parseInt(b.number, 10)) },
    atk: teamSortOptions.atk,
    hp: teamSortOptions.hp,
    breaks: teamSortOptions.breaks,
  }
  let bagSort = 'rarity'
  let teamSort = 'atk'
  let achievementFilter = 'all'
  let hasUnseenAchievement = false
  let achievementBannerBusy = false
  let achievementBannerTimer = null
  let achievementBannerExitTimer = null
  const achievementBannerQueue = []
  const seenBannerKeys = new Set()
  const { classNames: classes, casterDescription, casterEchoDescription, casterSpecialistDescription, curseDescription, curseSpecialistWeaken } = window.HoloStage
  const teamPageSize = 24
  let teamWrite = Promise.resolve()
  let quickStatus = ''
  const catalogScroll = new Map()
  const catalogPages = new Map()
  const catalogFreshMs = 30_000
  const thumbnails = new Map()
  // Usage follows the artwork when it moves between a page and an idle pool.
  // Only actual viewport visits promote a print above decoded source images.
  const artworkVisits = new WeakMap()
  const readyPrints = new WeakSet()
  function discardThumbnailFrame(item) {
    if (!item?.frame) return
    resourceBudget.delete(item.frame)
    item.frame.remove()
    item.frame.width = item.frame.height = 1
    item.frame = null
  }
  function retainThumbnailFrame(cell, item) {
    const artwork = item.print || item.image
    if (artwork && artworkVisits.has(artwork) && (!item.print || readyPrints.has(item.print))) {
      const source = item.print?.canvas || item.image
      const sourceWidth = source.naturalWidth || source.width
      const sourceHeight = source.naturalHeight || source.height
      const displayWidth = cell.getBoundingClientRect().width
      // Retain the pixels needed at the current display size; the complete
      // static print can be restored from cache when the card is visible.
      const frameWidth = displayWidth > 0 ? Math.ceil(displayWidth * devicePixelRatio)
        : item.frame?.width || sourceWidth
      const frame = item.frame ||= document.createElement('canvas')
      frame.width = Math.min(sourceWidth, frameWidth)
      frame.height = Math.max(1, Math.round(sourceHeight * frame.width / sourceWidth))
      const ink = frame.getContext('2d')
      ink.imageSmoothingQuality = 'high'
      ink.drawImage(source, 0, 0, frame.width, frame.height)
      cell.replaceChildren(frame)
    }
    if (!item.frame) return
    const frame = item.frame
    // Keep the already displayed pixels if the complete static print is evicted.
    // Replace them only after the restored print is ready.
    resourceBudget.set(frame, frame.width * frame.height * 4, () => {
      if (item.frame === frame) discardThumbnailFrame(item)
    }, 4, artworkVisits.get(artwork))
  }
  function displayThumbnailPrint(target, item) {
    const print = item.print
    if (!print) return
    if (item.frame && !readyPrints.has(print)) {
      const ready = typeof print.ready === 'function' ? print.ready() : print.ready
      void Promise.resolve(ready).then(() => {
        readyPrints.add(print)
        if (thumbnails.get(target) === item && item.print === print && item.nearby &&
            target.closest('#sheet-body') && !closePromise) displayThumbnailPrint(target, item)
      }).catch(() => {})
      return
    }
    discardThumbnailFrame(item)
    target.replaceChildren(print.canvas)
  }
  function markArtworkViewed(item) {
    const artwork = item.print || item.image
    if (item.visible && artwork) artworkVisits.set(artwork, resourceBudget.touch(artwork))
  }
  function retainArtwork(key, artwork, bytes, evict) {
    const viewed = artworkVisits.get(artwork)
    resourceBudget.set(key, bytes, evict, viewed ? 3 : 0, viewed)
  }
  // Keep the actual manager bodies (including scroll containers and loaded rows).
  // Only the active body owns #sheet-body; hidden bodies never participate in queries.
  const managerPages = new Map()
  let activeManager = null
  // Reuse decoded mobile images across the three managers, with a bounded idle
  // pool (~18 MiB at 320 x 448). Live DOM images are never shared between slots.
  const idleThumbnails = new Map()
  function takeIdleThumbnail(url) {
    const image = idleThumbnails.get(url)
    idleThumbnails.delete(url)
    resourceBudget.delete(image)
    return image
  }
  function disposeThumbnail(image) {
    resourceBudget.delete(image)
    if (image?.dataset.blobUrl) URL.revokeObjectURL(image.dataset.blobUrl)
  }
  // Retain the static first frame across page switches. No live foil layers or
  // animation remain after composition, so each print owns one drawing surface.
  const idlePrints = new Map()
  // Only one manager is connected at a time. Move its real drawing surface
  // between retained pages instead of retaining one decoded copy per page.
  // Simultaneously visible slots (the roster and its pool) remain independent.
  function takeParkedArtwork(target, matches, field) {
    for (const [cell, owner] of thumbnails) {
      if (cell === target || cell.isConnected || !owner[field] || !matches(owner)) continue
      const artwork = owner[field]
      resourceBudget.delete(owner)
      owner[field] = null
      owner.ticket = null
      return artwork
    }
    return null
  }
  function takeThumbnailFor(target, url) {
    return takeParkedArtwork(target, owner => owner.card.thumbnailUrl === url, 'image') || takeIdleThumbnail(url)
  }
  function takePrintFor(target, key) {
    if (!key) return null
    return takeParkedArtwork(target, owner => owner.key === key, 'print') || takeIdlePrint(key)
  }
  function takeIdlePrint(key) {
    const entry = idlePrints.get(key)
    if (!entry) return null
    idlePrints.delete(key)
    resourceBudget.delete(entry)
    return entry.print
  }
  function printBytes(print, card) {
    return print.bytes ?? print.canvas.width * print.canvas.height * 4 *
      (print.surfaces ?? (['SSR', 'UR'].includes(card.rarity) ? 8 : card.isFoil ? 3 : 1))
  }
  function releasePrint(item) {
    if (!item?.print) return
    const { print, key } = item
    item.print = null
    print.canvas.remove()
    if (disposed || !key) {
      print.dispose()
      return
    }
    takeIdlePrint(key)?.dispose()
    const entry = { print }
    idlePrints.set(key, entry)
    retainArtwork(entry, print, printBytes(print, item.card), () => {
      if (idlePrints.get(key) === entry) idlePrints.delete(key)
      print.dispose()
    })
  }
  // Only values used by a printed front belong here. Wallet, stamina, wins and
  // collection order do not invalidate the locally printed card.
  const printFields = ['id','name','characterName','formPrefix','rarity','seriesId','number','classId',
    'skillName','skillEffect','atk','hp','breaks','isFoil','mystery','artLayout','artStatus',
    'artUrl','cutoutUrl','sceneSubjectUrl','fallbackPortrait','seriesArt','seriesAccent','revealInk']
  const cachedPrintWidth = 384
  const printKey = card => JSON.stringify([window.HoloStage.catalogPrintRevision, cachedPrintWidth, 'first-frame-v1',
    window.HoloStage.seriesNumber(card.seriesId),
    window.HoloStage.cardPrintAssetRevision(card, window.HoloStage.catalogAssetVersions),
    ...printFields.map(field => card[field] ?? null), card.previewUrl ?? null])
  // Layered cards upload several large surfaces per job. Keep two in flight
  // and allow four independent downloads for already-rendered thumbnails.
  const imageJobs = { limit: 4, running: 0, queued: [] }
  const printJobs = { limit: 2, running: 0, queued: [] }
  let printPaint = Promise.resolve()
  function queuePrintJob(task, jobs = printJobs, priority = () => 0) {
    return new Promise(resolve => {
      jobs.queued.push({ task, priority, resolve })
      const drain = () => {
        jobs.queued.sort((a, b) => a.priority() - b.priority())
        while (jobs.running < jobs.limit && jobs.queued.length) {
          const job = jobs.queued.shift()
          jobs.running++
          Promise.resolve().then(job.task).catch(() => {}).finally(() => {
            jobs.running--
            job.resolve()
            drain()
          })
        }
      }
      // Collect one observer batch before prioritizing visible over nearby cards.
      queueMicrotask(drain)
    })
  }
  const pendingPrintWrites = new Set()
  let printWrite = Promise.resolve(), resumeWritesAt = 0
  function schedulePrintWrite(card, signature, print) {
    // Retain a bounded number of references, never a queue of uncompressed snapshots.
    if (pendingPrintWrites.size >= 32 || pendingPrintWrites.has(signature)) return
    pendingPrintWrites.add(signature)
    printWrite = printWrite.then(async () => {
      while (!disposed && performance.now() < resumeWritesAt) {
        await new Promise(resolve => setTimeout(resolve, resumeWritesAt - performance.now()))
      }
      if (disposed) return
      if (window.requestIdleCallback) await new Promise(resolve => requestIdleCallback(resolve, { timeout: 180 }))
      const snapshot = await print.snapshot()
      if (snapshot && !disposed) await saveCatalogPrint(card, signature, snapshot)
    }).catch(() => {}).finally(() => pendingPrintWrites.delete(signature))
  }
  async function decodeLayer(blob) {
    if (typeof createImageBitmap === 'function') return createImageBitmap(blob)
    const image = new Image()
    const url = URL.createObjectURL(blob)
    try {
      image.src = url
      await image.decode()
      return image
    } finally { URL.revokeObjectURL(url) }
  }
  async function saveCatalogPrint(card, signature, snapshot) {
    const layers = await Promise.all(Object.entries(snapshot.images).map(async ([key, canvas]) => {
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'))
      if (!blob) throw Error('卡面编码失败')
      return [key, blob]
    }))
    await sdk.catalogPrints.write(card.id, signature, { meta: snapshot.meta, images: Object.fromEntries(layers) })
  }
  async function mountCachedPrint(target, item, card, width, signature, ticket) {
    const current = () => !disposed && !closePromise &&
      thumbnails.get(target) === item && item.ticket === ticket && item.nearby && target.closest('#sheet-body')
    if (!current()) return
    let stored, mounted, fromCache = false
    const images = {}
    const releaseImages = () => {
      for (const image of Object.values(images)) image.close?.()
    }
    if (signature) {
      try {
        let timeout
        const record = await Promise.race([
          sdk.catalogPrints.read(card.id, signature),
          new Promise(resolve => { timeout = setTimeout(() => resolve(null), 1200) }),
        ]).finally(() => clearTimeout(timeout))
        if (current() && record) {
          const layers = await Promise.allSettled(Object.entries(record.images).map(async ([key, blob]) => {
            images[key] = await decodeLayer(blob)
          }))
          if (images.face && layers.every(layer => layer.status === 'fulfilled')) stored = { images }
        }
      } catch { /* Cached prints are optional. */ }
    }
    if (!current()) {
      releaseImages()
      return
    }
    const paint = printPaint.then(async () => {
      // Leave a frame for the drawer or a scroll gesture between card prints.
      if (current() && !stored) await new Promise(resolve => requestAnimationFrame(resolve))
      if (!current()) {
        releaseImages()
        return
      }
      let print
      if (stored) {
        try { print = stage.thumbnail(card, width, stored) } catch { /* Reprint an invalid cached frame. */ }
      }
      if (print) {
        item.print = print
        fromCache = true
      } else {
        item.print = stage.thumbnail(card, width)
      }
      // Cached bitmaps have been copied into the single retained first-frame canvas.
      releaseImages()
      mounted = item.print
      displayThumbnailPrint(target, item)
      markArtworkViewed(item)
    })
    printPaint = paint.catch(() => {})
    await paint
    if (!mounted) return
    // Let another card start as soon as this face is ready, before PNG encoding or disk I/O.
    await mounted.ready
    readyPrints.add(mounted)
    if (!fromCache && signature && current() && item.print === mounted) schedulePrintWrite(card, signature, mounted)
  }

  function requestCachedPrint(target, item) {
    resourceBudget.delete(item.frame)
    if (item.frame && item.print) displayThumbnailPrint(target, item)
    markArtworkViewed(item)
    if (item.mobile && item.card.thumbnailUrl) {
      const url = item.card.thumbnailUrl
      if (item.image) {
        discardThumbnailFrame(item)
        if (item.image.parentNode !== target) target.replaceChildren(item.image)
        return
      }
      if (item.ticket || closePromise) return
      const cached = takeThumbnailFor(target, url)
      if (cached) {
        item.image = cached
        discardThumbnailFrame(item)
        target.replaceChildren(cached)
        markArtworkViewed(item)
        return
      }
      const ticket = item.ticket = {}
      const current = () => !disposed && !closePromise && item.nearby && thumbnails.get(target) === item && item.ticket === ticket
      void queuePrintJob(async () => {
        if (!current()) return
        const blob = await sdk?.catalogPrints?.thumbnail?.(url).catch(() => null)
        if (!current()) return
        const image = new Image()
        image.alt = ''
        image.decoding = 'async'
        image.dataset.thumbnailUrl = url
        if (blob) image.dataset.blobUrl = URL.createObjectURL(blob)
        image.src = image.dataset.blobUrl || url
        try { await image.decode() } catch {
          disposeThumbnail(image)
          if (current()) item.ticket = null
          return
        }
        if (!current()) { disposeThumbnail(image); return }
        item.image = image
        discardThumbnailFrame(item)
        target.replaceChildren(image)
        markArtworkViewed(item)
      }, imageJobs, () => item.visible ? 0 : 1)
      return
    }
    if (item.print || item.ticket || closePromise) return
    const card = { ...item.card }
    const stable = card.artStatus !== 'pending' && !card.previewUrl
    const revision = window.HoloStage.catalogPrintRevision
    const key = stable ? printKey(card) : null
    const signature = sdk?.catalogPrints && revision ? key : null
    item.key = key
    item.print = takePrintFor(target, item.key)
    if (item.print) {
      displayThumbnailPrint(target, item)
      markArtworkViewed(item)
      return
    }
    const ticket = item.ticket = {}
    void queuePrintJob(() => mountCachedPrint(target, item, card, cachedPrintWidth, signature, ticket), printJobs, () => item.visible ? 0 : 1)
  }
  const bagNameSizes = new ResizeObserver(entries => {
    const names = entries.filter(({ contentRect }) => contentRect.width > 1)
      .map(({ target, contentRect }) => ({ name: target.firstElementChild, available: contentRect.width }))
    for (const { name } of names) name.style.removeProperty('font-size')
    const sizes = names.map(({ name, available }) => {
      const width = name.getBoundingClientRect().width
      return width > available ? (available - 0.5) / width : 1
    })
    for (const [index, { name }] of names.entries()) {
      if (sizes[index] < 1) name.style.fontSize = `${sizes[index]}em`
    }
  })
  function trackThumbnail(cell, card) {
    const nearby = !thumbnailVisibility
    const tile = cell.closest('.bag-card, .formation-tile, .catalog-tile')
    const item = { card: { ...card }, nearby, mobile: touchStage.matches, tile }
    tile?.toggleAttribute('data-thumbnail-away', !nearby)
    thumbnails.set(cell, item)
    if (item.mobile && card.thumbnailUrl) {
      const cached = takeThumbnailFor(cell, card.thumbnailUrl)
      if (cached) { item.image = cached; cell.replaceChildren(cached) }
    } else if (card.artStatus !== 'pending' && !card.previewUrl) {
      item.key = printKey(card)
      item.print = takePrintFor(cell, item.key)
      if (item.print) {
        cell.replaceChildren(item.print.canvas)
      }
    }
    if (nearby) requestCachedPrint(cell, item)
    else thumbnailVisibility.observe(cell)
    thumbnailViews?.observe(cell)
  }
  function clearThumbnail(cell, item, keepFrame = false) {
    if (item) {
      if (keepFrame) retainThumbnailFrame(cell, item)
      else discardThumbnailFrame(item)
      resourceBudget.delete(item)
      item.ticket = null
      if (item.image) {
        item.image.remove()
        const url = item.image.dataset.thumbnailUrl
        if (disposed || !url) disposeThumbnail(item.image)
        else {
          disposeThumbnail(takeIdleThumbnail(url))
          const image = item.image
          idleThumbnails.set(url, image)
          retainArtwork(image, image, image.naturalWidth * image.naturalHeight * 4, () => {
            if (idleThumbnails.get(url) === image) idleThumbnails.delete(url)
            disposeThumbnail(image)
          })
          while (idleThumbnails.size > 32) disposeThumbnail(takeIdleThumbnail(idleThumbnails.keys().next().value))
        }
      }
      item.image = null
    }
    releasePrint(item)
  }
  function releaseThumbnails(body = $('sheet-body')) {
    cardLoadObserver?.disconnect()
    cardLoadObserver = null
    thumbnailVisibility?.disconnect()
    thumbnailVisibility = null
    thumbnailViews?.disconnect()
    thumbnailViews = null
    bagNameSizes.disconnect()
    for (const [cell, item] of thumbnails) if (disposed || body.contains(cell)) {
      clearThumbnail(cell, item)
      thumbnails.delete(cell)
    }
  }
  function managerKey(id) {
    return id === 'catalog' ? `catalog:${catalogSeries}` : id
  }
  function managerScroll(body) {
    return [body, ...body.querySelectorAll('.team-scroll, .formation-workspace, .formation-roster, .catalog-viewport')]
      .map(node => ({ node, top: node.scrollTop, left: node.scrollLeft }))
  }
  function restoreManagerScroll() {
    for (const { node, top, left } of activeManager?.scroll || []) {
      node.scrollTop = top
      node.scrollLeft = left
    }
  }
  function parkManager(scroll) {
    if (!activeManager) return
    const page = activeManager
    page.scroll = scroll ?? managerScroll(page.body)
    page.transition?.cancel()
    page.transition = null
    cardLoadObserver?.disconnect()
    thumbnailVisibility?.disconnect()
    thumbnailViews?.disconnect()
    cardLoadObserver = thumbnailVisibility = thumbnailViews = null
    bagNameSizes.disconnect()
    for (const [cell, item] of thumbnails) if (page.body.contains(cell)) {
      markArtworkViewed(item)
      retainThumbnailFrame(cell, item)
      item.ticket = null
      item.tile?.setAttribute('data-thumbnail-away', '')
    }
    page.body.classList.add('manager-paused')
    for (const animation of page.body.getAnimations()) animation.cancel()
    page.body.removeAttribute('id')
    const placeholder = document.createElement('div')
    placeholder.id = 'sheet-body'
    page.body.replaceWith(placeholder)
    activeManager = null
    // Hidden pages and idle prints share the same budget as decoded artwork.
    // Eviction keeps list/scroll state and releases only the drawing resources.
    for (const [cell, item] of thumbnails) if (page.body.contains(cell) && (item.print || item.image)) {
      const bytes = item.print ? printBytes(item.print, item.card)
        : item.image.naturalWidth * item.image.naturalHeight * 4
      retainArtwork(item, item.print || item.image, bytes, () => {
        item.ticket = null
        item.print?.dispose()
        item.print?.canvas.remove()
        item.print = null
        item.image?.remove()
        disposeThumbnail(item.image)
        item.image = null
      })
    }
  }

  function activateManager(id) {
    const key = managerKey(id)
    if (activeManager?.key === key) return activeManager
    parkManager()
    releaseThumbnails()
    let page = managerPages.get(key)
    if (!page) {
      page = { key, id, body: document.createElement('div'), scroll: [], rows: new Map(), limit: teamPageSize }
      managerPages.set(key, page)
    }
    page.body.id = 'sheet-body'
    page.body.classList.remove('manager-paused')
    $('sheet-body').replaceWith(page.body)
    page.used = performance.now()
    activeManager = page
    return page
  }
  function watchManager() {
    if (!activeManager) return
    const body = activeManager.body
    cardLoadObserver?.disconnect()
    thumbnailVisibility?.disconnect()
    thumbnailViews?.disconnect()
    bagNameSizes.disconnect()
    const viewport = body.querySelector(sheet === 'team' ? '.formation-workspace' : sheet === 'bag' ? '.bag-scroll' : '.catalog-viewport')
    observeThumbnailViewport(viewport)
    for (const [cell, item] of thumbnails) if (body.contains(cell)) {
      resourceBudget.delete(item)
      if (item.mobile !== touchStage.matches) {
        clearThumbnail(cell, item)
        item.mobile = touchStage.matches
      }
      item.tile?.toggleAttribute('data-thumbnail-away', !item.nearby)
      thumbnailVisibility.observe(cell)
      thumbnailViews.observe(cell)
      if (item.nearby) requestCachedPrint(cell, item)
    }
    for (const name of body.querySelectorAll('.bag-card-name')) bagNameSizes.observe(name)
    const page = activeManager
    if (page.rows.size < page.cards?.length) {
      const root = page.id === 'catalog' ? viewport : body.querySelector('.team-scroll')
      const observer = cardLoadObserver = new IntersectionObserver(entries => {
        if (activeManager !== page || !dialog.open || closePromise) return
        if (entries.some(entry => entry.isIntersecting && entry.target === page.grid.lastElementChild)) {
          page.limit += teamPageSize
          reconcileManagerCards()
        }
      }, { root, rootMargin: '0px 0px 200px' })
      observer.observe(page.grid.lastElementChild)
    }
  }
  function forgetCardNode(node) {
    for (const cell of node.querySelectorAll('[data-card-print]')) {
      thumbnailVisibility?.unobserve(cell)
      thumbnailViews?.unobserve(cell)
      clearThumbnail(cell, thumbnails.get(cell))
      thumbnails.delete(cell)
    }
    for (const name of node.querySelectorAll('.bag-card-name')) bagNameSizes.unobserve(name)
  }
  function cardNode(html, card, previous) {
    const template = document.createElement('template')
    template.innerHTML = html
    const node = template.content.firstElementChild
    const nextCell = node.querySelector('[data-card-print]')
    const oldCell = previous?.querySelector('[data-card-print]')
    const oldItem = thumbnails.get(oldCell)
    // Changes to stamina, favorite marks or crafting availability keep the canvas.
    if (nextCell && oldItem && printKey(oldItem.card) === printKey(card) &&
        oldItem.card.thumbnailUrl === card.thumbnailUrl && oldItem.mobile === touchStage.matches) {
      nextCell.replaceWith(oldCell)
      oldItem.card = { ...card }
      oldItem.tile = node
      node.toggleAttribute('data-thumbnail-away', !oldItem.nearby)
    }
    if (previous) {
      const details = [...previous.querySelectorAll('details')].map(detail => detail.open)
      node.querySelectorAll('details').forEach((detail, i) => { detail.open = details[i] ?? detail.open })
      forgetCardNode(previous)
    }
    return node
  }
  function reconcileManagerCards() {
    const page = activeManager
    if (!page) return
    const { body, id } = page
    const grid = page.grid = body.querySelector(id === 'team' ? '.formation-grid' : id === 'bag' ? '.bag-grid' : '.catalog-grid')
    if (!grid) return
    const config = JSON.stringify([filters[id], searchQueries[id], foilOnly[id], id === 'bag' ? bagSort : id === 'team' ? teamSort : null])
    if (page.config !== config) {
      page.config = config
      page.limit = teamPageSize
      const viewport = body.querySelector('.team-scroll, .catalog-viewport')
      viewport.scrollTop = 0
      // A retained series may have been filtered while another series was open.
      // Do not restore its old list position after mounting the filtered content.
      for (const saved of page.scroll) if (saved.node === viewport) saved.top = 0
    }
    const cards = page.cards = id === 'catalog' ? filteredCards(catalogPage?.cards || [], id)
      : id === 'bag' ? bagCards() : filteredCards(p.s.cards, id).sort(teamSortOptions[teamSort].compare)
    const visible = id === 'catalog' && catalogSeries !== allCatalogSeries ? cards : cards.slice(0, page.limit)
    const ids = new Set(visible.map(card => card.id))
    for (const [key, row] of page.rows) if (!ids.has(key)) {
      forgetCardNode(row.node)
      row.node.remove()
      page.rows.delete(key)
    }
    grid.querySelector('.manager-empty')?.remove()
    const favorites = selectedFavorites()
    let cursor = grid.firstElementChild
    for (const card of visible) {
      const html = id === 'team' ? formationTile(card) : id === 'bag'
        ? bagTile(card, favorites.includes(card.id), newBagCards.has(card.id)) : catalogTile(card)
      let row = page.rows.get(card.id)
      if (!row || row.html !== html || row.printKey !== printKey(card) || row.thumbnailUrl !== card.thumbnailUrl) {
        const focused = row?.node.contains(document.activeElement) ? document.activeElement : null
        const node = cardNode(html, card, row?.node)
        if (row) {
          if (cursor === row.node) cursor = node
          row.node.replaceWith(node)
        }
        row = { node, html, printKey: printKey(card), thumbnailUrl: card.thumbnailUrl }
        page.rows.set(card.id, row)
        if (focused) focusInGame(focused.dataset.do
          ? node.matches(`[data-do="${CSS.escape(focused.dataset.do)}"]`) ? node : node.querySelector(`[data-do="${CSS.escape(focused.dataset.do)}"]`)
          : node)
      }
      if (row.node !== cursor) grid.insertBefore(row.node, cursor)
      cursor = row.node.nextElementSibling
      const cell = row.node.querySelector('[data-card-print]')
      if (stage && cell && !thumbnails.has(cell)) trackThumbnail(cell, card)
      if (id === 'team') updateFormationPick(row.node.querySelector('.formation-pick'))
    }
    if (!cards.length) {
      grid.innerHTML = '<p class="copy manager-empty">没有符合条件的卡片。</p>'
    }
    watchManager()
  }
  function refreshManager() {
    if (!activeManager || closePromise) return
    drawSheet()
  }
  function note(message, { seriesId } = {}) {
    const notice = $('note')
    notice.classList.toggle('purchase-note', Boolean(seriesId))
    if (seriesId) {
      notice.innerHTML = `<div class="purchase-receipt"><img src="${cover(seriesId)}" alt=""><div>
        <strong>卡包已放入背包</strong><span>${escape(message)}</span></div><b>+1</b></div>`
    } else notice.textContent = message
    notice.classList.add('on')
    clearTimeout(noticeTimer)
    noticeTimer = setTimeout(() => notice.classList.remove('on'), seriesId ? 3200 : 2700)
  }
  function setState(s) {
    if (!s.cardsDelta || s.cards.length || s.cardsVersion !== p.s?.cardsVersion) {
      // Keep stale content visible while refreshing; do not throw away its nodes.
      for (const cached of catalogPages.values()) cached.fetched = 0
      catalogGeneration++
    }
    if (p.s && s.cards.length) {
      const owned = new Set(p.s.cards.map(card => card.id))
      for (const card of s.cards) if (card.owned && !owned.has(card.id)) newBagCards.add(card.id)
    }
    if (s.cardsDelta && p.s) {
      const merged = new Map(p.s.cards.map((c) => [c.id, c]))
      for (const c of s.cards) merged.set(c.id, c)
      s.cards = [...merged.values()].sort(
        (a, b) => a.seriesId - b.seriesId ||
          (a.collectionOrder ?? Number.parseInt(a.number, 10)) - (b.collectionOrder ?? Number.parseInt(b.number, 10)),
      )
    }
    const firstLoad = !p.s
    p.s = s
    window.HoloViews.configureSeries(s.series)
    if (firstLoad || !s.series.some(item => item.id === p.series)) p.series = s.collectingSeriesId || s.series[0]?.id || 1
    const ownedCards = new Map(s.cards.map(card => [card.id, card]))
    for (const { page } of catalogPages.values()) {
      for (const card of page.cards) {
        const owned = ownedCards.get(card.id)
        if (owned) {
          Object.assign(card, owned)
          if (owned.artStatus !== 'pending' || owned.previewUrl) card.printVisible = true
        }
      }
      page.owned = page.cards.filter(card => card.owned).length
      if (s.packFoilCount) {
        page.packFoilCount = page.seriesId === allCatalogSeries
          ? Object.values(s.packFoilCount).reduce((total, count) => total + count, 0)
          : s.packFoilCount[page.seriesId] ?? page.packFoilCount
      }
    }
    syncTray(s.tray)
    if (!s.packs.some((pack) => pack.id === p.packId)) p.packId = s.packs[0]?.id || null

    if (p.inspect) p.inspect = s.cards.find((c) => c.id === p.inspect.id) || p.inspect
    hud()
    enqueueAchievements(s.achievements?.pending)
    if (sheet === 'achievements' && !closePromise) drawSheet()
    if (sheet === 'catalog' && catalogSeries !== allCatalogSeries && !s.series.some(item => item.id === catalogSeries)) {
      void loadCatalog(allCatalogSeries)
    } else refreshManager()
  }
  function syncAchievementDot() {
    const claimable = p.s?.achievements?.claimableCount || 0
    const badge = $('achievements-badge')
    if (badge) {
      badge.hidden = claimable <= 0
      if (claimable > 0) badge.textContent = claimable > 99 ? '99+' : String(claimable)
    }
    const dot = $('achievements-dot')
    if (dot) dot.hidden = claimable > 0 || !hasUnseenAchievement
  }
  function canShowAchievementBanner() {
    if (disposed || working || p.v === 'fight' || dialog.open) return false
    if (p.v === 'reveal' && (p.revealedSlots.length < p.opened.length || p.foilPresentation)) return false
    return true
  }
  function dismissAchievementBanner() {
    clearTimeout(achievementBannerTimer)
    clearTimeout(achievementBannerExitTimer)
    const banner = $('achievement-banner')
    if (!banner || banner.hidden) return
    banner.classList.remove('in')
    achievementBannerExitTimer = setTimeout(() => {
      banner.hidden = true
      achievementBannerBusy = false
      flushAchievementBanners()
    }, 300)
  }
  function enqueueAchievements(pending) {
    if (!Array.isArray(pending) || !pending.length) return
    let added = false
    for (const item of pending) {
      if (!item?.key || seenBannerKeys.has(item.key)) continue
      seenBannerKeys.add(item.key)
      achievementBannerQueue.push(item)
      added = true
    }
    if (added && sheet !== 'achievements') {
      hasUnseenAchievement = true
      syncAchievementDot()
    }
    flushAchievementBanners()
  }
  function flushAchievementBanners() {
    if (achievementBannerBusy || !achievementBannerQueue.length || !canShowAchievementBanner()) return
    const item = achievementBannerQueue.shift()
    const banner = $('achievement-banner')
    if (!banner) return
    achievementBannerBusy = true
    if (item.key) void call('/achievements/ack', { keys: [item.key] }).catch(() => {})
    banner.dataset.grade = String(item.grade ?? 0)
    banner.innerHTML = achievementBannerHtml(item)
    banner.setAttribute('aria-label', `成就解锁：${item.name}。${item.goal}。${rewardSummaryText(item.reward)}。查看成就`)
    banner.hidden = false

    void banner.offsetWidth
    banner.classList.add('in')
    audio.play(item.grade >= 4 ? 'bond' : 'glint')
    clearTimeout(achievementBannerTimer)
    clearTimeout(achievementBannerExitTimer)
    achievementBannerTimer = setTimeout(dismissAchievementBanner, p.phonePortrait ? 4000 : 2800)
  }
  function syncTray(ids) {
    const pendingOrUnread = new Set(ids)
    tray.clear()
    for (const card of p.s.cards) {
      if (pendingOrUnread.has(card.id)) tray.set(card.id, card.artStatus)
    }
  }
  async function markTrayRead(cardIds) {
    if (!cardIds.length) return
    const receipt = await call('/art/seen', { cardIds })
    const remaining = new Set(receipt.tray)
    for (const id of cardIds) if (!remaining.has(id) && tray.get(id) !== 'pending') tray.delete(id)
    hud()
    if (sheet === 'tray' && !closePromise) drawSheet()
  }
  function syncMuteButton() {
    const muteButton = document.querySelector('[data-do=quick-mute]')
    muteButton.setAttribute('aria-pressed', String(audio.settings.muted))
    muteButton.title = audio.settings.muted ? '开启声音' : '静音'
  }
  function hud() {
    $('tickets').textContent = p.s.wallet.tickets
    $('dust').textContent = p.s.wallet.dust
    $('collected').textContent = p.s.catalogOwned ?? p.s.cards.length
    $('total').textContent = p.s.catalogCount
    $('total-foils').textContent = p.s.totalFoilCount ?? p.s.cards.filter(card => card.isFoil).length
    $('shuffle').disabled = $('plinth-shuffle').disabled = exhibitShufflePending || p.s.cards.length <= 5
    $('plinth-shuffle').hidden = !p.s.cards.length
    $('tray-count').hidden = tray.size === 0
    $('tray-count').textContent = tray.size
    const pending = [...tray.values()].filter((s) => s === 'pending').length
    const label = `显影槽，${pending} 张显影中，${tray.size - pending} 张可检视`
    $('tray').setAttribute('aria-label', label)
    $('tray').title = label
    const menuTray = $('sheet-body').querySelector('[data-do="tray"]')
    if (sheet === 'more' && menuTray) {
      menuTray.innerHTML = `显影槽${tray.size ? ` <b>${tray.size}</b>` : ''}`
      menuTray.setAttribute('aria-label', label)
    }
    syncAchievementDot()
  }
  const currentTab = () => {
    const view = p.v === 'inspect' ? p.inspectSource.view : p.v
    return ({ reveal: 'packs', fight: 'arena', result: 'arena' })[view] || view
  }
  function updatePackAccent() {
    const pack = p.v === 'packs' ? p.s?.packs.find(item => item.id === p.packId) : null
    const stageAccent = seriesInk[(pack?.seriesId ?? p.series) - 1] ?? seriesInk[0]
    game.style.setProperty('--stage-accent', stageAccent)
    const catalogAccent = catalogSeries === allCatalogSeries ? 'var(--tcg-yellow)' : seriesInk[catalogSeries - 1]
    game.style.setProperty('--pack-accent', sheet === 'catalog' ? catalogAccent : stageAccent)
  }
  function fitCardTitle() {
    sceneTitle.style.removeProperty('font-size')
    if (p.v !== 'inspect' && p.v !== 'reveal') return

    const { clientWidth, scrollWidth } = sceneTitle
    if (clientWidth > 0 && scrollWidth > clientWidth) {
      const defaultSize = parseFloat(getComputedStyle(sceneTitle).fontSize)
      sceneTitle.style.fontSize = `${defaultSize * (clientWidth - 1) / scrollWidth}px`
    }
  }
  function dockCastPresentation(banner) {
    const before = p.compact ? $('stage-tools') : game.querySelector('.hud .utilities')
    if (banner.nextElementSibling !== before) before.before(banner)
  }
  function updatePanelHtml(target, html, keepActions = false) {
    const template = document.createElement('template')
    template.innerHTML = html
    // Compare browser-normalized markup; unchanged controls/foil text keep their nodes.
    if (target.innerHTML === template.innerHTML) return
    const next = [...template.content.childNodes]
    if (!keepActions || !next.every(node => node.nodeType === 1 && node.matches('button[data-do]'))) {
      target.replaceChildren(template.content)
      return
    }
    const existing = new Map([...target.children].map(node => [node.dataset.do, node]))
    for (const [index, node] of next.entries()) {
      const current = existing.get(node.dataset.do)
      if (current) {
        for (const attr of [...current.attributes])
          if (!node.hasAttribute(attr.name)) current.removeAttribute(attr.name)
        for (const attr of node.attributes)
          if (current.getAttribute(attr.name) !== attr.value) current.setAttribute(attr.name, attr.value)
        if (current.innerHTML !== node.innerHTML) current.innerHTML = node.innerHTML
      }
      const retained = current || node
      if (target.childNodes[index] !== retained) target.insertBefore(retained, target.childNodes[index] || null)
    }
    while (target.childNodes.length > next.length) target.lastChild.remove()
  }
  function panel(transition = false) {
    if (disposed || !p.s) return
    const sameInspection = game.dataset.view === 'inspect' && p.v === 'inspect'
    const openArenaDetails = game.dataset.view === 'arena' && p.v === 'arena'
      ? [...$('panel').querySelectorAll('details[open]')].map(details => details.classList[0]) : []
    game.dataset.view = p.v
    $('shop-creator-tools').hidden = p.v !== 'shop' || !p.s.hasResidents
    $('phone-replay').hidden = p.v !== 'arena'
    $('phone-replay').disabled = !p.s.lastBattle || Boolean(p.s.activeBattle)
    $('phone-replay').title = p.s.activeBattle ? '请先完成当前对战' : p.s.lastBattle ? '回看战报' : '暂无战报'
    if (p.v === 'result') game.dataset.resultContent = stagedPack(p) ? 'pack' : 'card'
    else delete game.dataset.resultContent
    game.querySelector('.empty-wrapper').hidden = p.v !== 'packs' || Boolean(p.packId)
    updatePackAccent()
    const back = $('scene-back')
    back.hidden = p.v !== 'inspect' && p.v !== 'result'
    if (!back.hidden) {
      back.dataset.do = p.v === 'result' ? 'arena' : 'back'
      $('scene-back-label').textContent = p.v === 'result' ? '返回竞技场' : '返回' + p.inspectSource.label
      back.setAttribute('aria-label', $('scene-back-label').textContent)
      back.title = $('scene-back-label').textContent
    }
    const compactStage = ['inspect', 'reveal', 'fight'].includes(p.v) || p.v === 'binder' && p.s.cards.length > 0
    $('game').classList.toggle('compact-cards', p.compact && compactStage)
    if (p.v === 'fight') {
      const banner = $('cast-presentation')
      if (!banner.classList.contains('is-awakening')) dockCastPresentation(banner)
    }
    const combatLog = p.v === 'fight' ? $('combat-log') : null
    arenaModes.hidden = p.v !== 'arena'
    if (!arenaModes.hidden) for (const tab of arenaModes.children)
      tab.setAttribute('aria-pressed', String(tab.dataset.value === p.mode))
    const view = page(p)
    $('wall-type').textContent = view.mark
    sceneHeading.querySelector('.section-tag').textContent = view.tag
    updatePanelHtml(sceneTitle, view.heading)
    fitCardTitle()
    updatePanelHtml($('panel'), view.body)
    for (const className of openArenaDetails) {
      const details = $('panel').querySelector('details.' + className)
      if (details) details.open = true
    }
    if (classTipTrigger && !classTipTrigger.isConnected) hideClassTip({ immediate: true })
    const duelDock = $('inspect-duel-dock')
    duelDock.hidden = !view.panelAction
    updatePanelHtml(duelDock, view.panelAction || '', sameInspection)
    if (combatLog) $('combat-log').replaceWith(combatLog)
    updatePanelHtml($('primary-dock'), view.command, sameInspection)
    updatePanelHtml($('inspect-actions'), p.v === 'inspect' && !p.phonePortrait ? inspectActions(p) : '', sameInspection)
    const meters = $('battle-energy')
    if (meters.contains(tipTrigger)) hideSkillTip()
    meters.innerHTML = p.v === 'fight' ? energyMeters(p.battle, p.energy) : ''
    meters.hidden = !meters.firstElementChild
    finishHealthAnimations()
    healthLayer?.remove()
    arenaMatchup?.remove()
    impactBadge?.remove()
    $('stage-tools').innerHTML = stageTools(p)
    healthLayer = $('stage-tools').querySelector('.card-health-layer')
    arenaMatchup = p.compact ? null : $('matchup')
    impactBadge = $('impact')
    if (arenaMatchup) $('stage').append(arenaMatchup)
    if (healthLayer) $('stage').append(healthLayer)
    if (impactBadge) $('stage').append(impactBadge)
    if (p.v === 'fight') paintMatchup()
    const inspecting = p.v === 'inspect'
    const revealing = p.v === 'reveal' && p.revealedSlots.length < p.opened.length
    const opening = (p.v === 'packs' || p.v === 'result') && Boolean(stagedPack(p))
    const resultCard = p.v === 'result' && !opening
    const shopping = p.v === 'shop'
    syncInspectionArrows()
    showcase.setAttribute('aria-label', inspecting ? `${p.inspect.name}，可点按翻转或拖动旋转`
      : revealing ? '互动展示台，按回车或空格翻牌'
      : opening ? '拆包台，按回车或空格拆包'
      : resultCard ? '结算卡片，点击或按回车检视'
      : shopping ? `卡包陈列架，当前系列 ${p.s.series.find(item => item.id === p.series)?.name || '无'}` : '互动展示台')
    if (inspecting || revealing || opening || resultCard) {
      showcase.tabIndex = 0
      showcase.setAttribute('aria-keyshortcuts', inspecting ? 'Enter Space ArrowLeft ArrowRight' : 'Enter Space')
    } else if (shopping) {
      showcase.tabIndex = 0
      showcase.setAttribute('aria-keyshortcuts', 'ArrowLeft ArrowRight Home End')
    } else {
      showcase.removeAttribute('tabindex')
      showcase.removeAttribute('aria-keyshortcuts')
    }
    // Keep touch targets and their compositor layers across page/data refreshes.
    // Replacing the skewed buttons restarts hover/foil effects on Android.
    const nav = $('nav')
    if (!nav.firstElementChild) nav.innerHTML = Object.entries(sections)
      .map(([key, [icon, label]]) =>
        `<button class="tcg-foil-edge" data-do="${key}"><small aria-hidden="true">${icon}</small><span>${label}</span></button>`)
      .join('')
    const selectedTab = currentTab()
    for (const tab of nav.children) {
      if (tab.dataset.do === selectedTab) {
        if (!tab.hasAttribute('aria-current')) tab.setAttribute('aria-current', 'page')
      } else tab.removeAttribute('aria-current')
    }
    // An in-place card update must never replay the surrounding page's entrance.
    if (transition && !sameInspection)
      for (const id of ['panel', 'scene-heading', 'primary-dock'])
        $(id).animate(
          [
            { opacity: 0, translate: '0 5px' },
            { opacity: 1, translate: '0 0' },
          ],
          { duration: 300 },
        )
    if (sheet === 'attributes' && !closePromise) drawSheet()
  }
  function exhibitCards() {
    return p.exhibitIds.map(id => p.s.cards.find(card => card.id === id)).filter(Boolean)
  }
  function placeFeaturedCard(batch) {
    if (!batch.length) return []
    // Foil breaks a tie only within the same rarity.
    const priority = card => ranks.indexOf(card.rarity) * 2 + Number(!!card.isFoil)
    const hero = batch.reduce((best, card, i) => priority(card) > priority(batch[best]) ? i : best, 0)
    const center = p.compact ? 0 : Math.floor(batch.length / 2)
    ;[batch[hero], batch[center]] = [batch[center], batch[hero]]
    return batch.map(card => card.id)
  }
  let nextExhibitIds = null, exhibitShufflePending = false, exhibitGeneration = 0
  function pickExhibit(shuffle = false) {
    const old = new Set(p.exhibitIds)
    // Shuffle a copy. When refreshing, use unseen cards first, then fill from the last batch.
    const pool = [...p.s.cards]
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[pool[i], pool[j]] = [pool[j], pool[i]]
    }
    let batch
    if (shuffle) {
      batch = [...pool.filter(card => !old.has(card.id)), ...pool.filter(card => old.has(card.id))]
    } else {
      const saved = selectedFavorites()
      const favorites = saved.map(id => pool.find(card => card.id === id)).filter(Boolean)
      batch = [...favorites, ...pool.filter(card => !saved.includes(card.id))]
    }
    return placeFeaturedCard(batch.slice(0, 5))
  }
  function plannedExhibitCards() {
    if (!nextExhibitIds || nextExhibitIds.some(id => !p.s.cards.some(card => card.id === id)))
      nextExhibitIds = pickExhibit(true)
    return nextExhibitIds.map(id => p.s.cards.find(card => card.id === id))
  }
  function chooseExhibit(shuffle = false) {
    p.exhibitIds = shuffle && nextExhibitIds ? nextExhibitIds : pickExhibit(shuffle)
    nextExhibitIds = null
    exhibitGeneration++
    p.exhibitRound++
    p.exhibitIndex = 0
  }
  function refreshCarouselControls() {
    const controls = document.querySelector('.carousel-controls')
    if (!controls) return
    const focused = controls.contains(document.activeElement) ? document.activeElement.dataset.do : ''
    controls.outerHTML = carouselControls(p)
    if (focused) {
      const replacement = document.querySelector(`.carousel-controls [data-do="${focused}"]:enabled`)
      ;(replacement || document.querySelector('.carousel-controls [data-do="current-card"]'))?.focus({ preventScroll: true })
    }
  }
  function browseCards(direction) {
    if (p.v !== 'binder' || !p.compact || working || dialog.open || p.s.cards.length < 2) return
    const next = p.exhibitIndex + direction
    if (next < 0) return
    if (next >= p.exhibitIds.length) {
      chooseExhibit(true)
      stage.showCarousel(exhibitCards(), p.exhibitIndex, 1)
    } else {
      p.exhibitIndex = next
      stage.selectCarousel(next)
    }
    refreshCarouselControls()
    audio.play('page')
  }
  function browseRevealedCards(direction) {
    if (p.v !== 'reveal' || !p.compact || working || dialog.open) return
    if (skipCompactReveal()) return
    if (p.revealedSlots.length !== p.opened.length) {
      revealNext()
      return
    }
    const next = p.activeRevealIndex + direction
    if (next < 0 || next >= p.opened.length) return
    p.revealIndex = next
    stage.selectReveal(next)
    panel()
    audio.play('page')
  }
  function syncCardTilt() {
    const active = Boolean(!disposed && !document.hidden && !dialog.open &&
      (p.v === 'inspect' || (p.v === 'binder' && p.compact && p.exhibitIds.length)))
    if (tiltRequested === active) return
    tiltRequested = active
    if (!active) stage?.setTilt(0, 0)
    void sdk?.ui.cardTilt?.(active).catch(() => {})
  }
  let arenaModeRequest = 0
  function arenaFighters(mode = p.mode) {
    return p.s.team.map(id => p.s.cards.find(card => card.id === id)).filter(Boolean)
      .slice(0, window.HoloStage.isTeamMode(mode) ? 3 : 1)
      .map((card, index) => ({ ...card, key: `p${index + 1}`, side: 'player' }))
  }
  function showStage(inspectDirection = 0, frontSheet) {
    if (p.v === 'packs' || p.v === 'result') {
      const pack = stagedPack(p)
      if (pack) {
        const rear = p.s.packs.filter(other => other.id !== pack.id).slice(0, (p.s.openBatchLimit ?? 5) - 1)
        stage.showPack(pack.seriesId, rear.map(other => other.seriesId),
          Math.max(pack.glowRank ?? 0, ...rear.map(other => other.glowRank ?? 0)), p.phonePortrait && p.v === 'result')
      } else if (p.v === 'result') {
        const winner = resultDisplayCard()
        if (touchStage.matches) stage.showCarousel([winner], 0)
        else stage.showInspect(winner)
      }
      else stage.clear()
    } else if (p.v === 'shop') stage.showShop(p.series, p.s.series)
    else if (p.v === 'reveal') {
      stage.revealPack(p.opened, p.revealedSlots, p.compact, p.activeRevealIndex, dealOnReveal)
      dealOnReveal = false
    } else if (p.v === 'inspect') stage.showInspect(inspectWithNewBadge(p.inspect), p.foilPresentation?.sweep ?? 1, p.compact, inspectDirection, frontSheet)
    else if (p.v === 'binder') {
      if (p.compact && p.exhibitIds.length) stage.showCarousel(exhibitCards(), p.exhibitIndex)
      else {
        stage.showBinder(exhibitCards(), p.exhibitRound)
        if (p.s.cards.length > 5) void stage.prepareBinder(plannedExhibitCards())
      }
    }
    else if (p.v === 'arena') {
      stage.showArena(arenaFighters(),
        { preview: true, mode: p.mode, homePreview: touchStage.matches, portraitPreview: p.phonePortrait })
      stage.preloadArenaModes(arenaFighters('relay'))
    } else if (p.v === 'fight') stage.showArena(p.battle.fighters, { mode: p.battle.mode, compact: p.compact })
  }
  function render(transition = false, inspectDirection = 0, frontSheet) {
    // An illustration can finish while the card is turning. Reprint once its reveal settles.
    if (revealShow?.active) { deferredStage = true; return }
    panel(transition)
    showStage(inspectDirection, frontSheet)
    if (p.v === 'inspect') scheduleInspectionPreloads()
  }
  const sceneForView = v => v === 'fight' ? 'arena' : 'gallery'
  function navigate(v, inspectDirection = 0) {
    arenaModeRequest++
    if (v === 'arena') void prepareEntrance().catch(() => {})
    cancelInspectionVoice()
    cancelInspectionLoad()
    clearInspectionPreloads()
    hideSkillTip()
    hideClassTip()
    clearCutIn()
    setCastDetails('')
    const returningToExhibit = p.v === 'inspect' && p.inspectSource.view === 'binder' && p.exhibitIds.length
    if (p.v === 'shop' && v !== 'shop' && $('note').classList.contains('purchase-note')) {
      clearTimeout(noticeTimer)
      $('note').classList.remove('on')
    }
    clearTimeout(combatTimer)
    currentStrike = null
    readUntil = 0
    revealShow?.finish()
    if (p.v === 'reveal' || p.v === 'inspect' || (p.v === 'packs' && v !== 'reveal')) audio.stopPackPresentation()
    if (v !== 'fight' || !enteringBattle) audio.setScene(sceneForView(v))
    if (v === 'binder' && p.v !== 'binder' && !returningToExhibit) chooseExhibit()
    if (v === 'inspect' && p.inspectSource.kind === p.v)
      stage.captureInspectionOrigin(p.inspect.id, p.v === 'reveal' ? p.inspectSource.entries[p.inspectSource.index] : undefined)
    if (p.v === 'binder' && v !== 'binder') {
      exhibitGeneration++
      nextExhibitIds = null
      stage.cancelBinderPreparation()
    }
    if (p.v === 'fight' && v !== 'fight') setBattleSpeed(p.preferredSpeed)
    p.v = v
    render(true, inspectDirection)
    syncCardTilt()
    flushAchievementBanners()
  }
  async function guarded(fn) {
    if (working || disposed) return
    cancelInspectionLoad()
    working = true
    $('game').setAttribute('aria-busy', 'true')
    try {
      await fn()
    } catch (error) {
      note(error.message || '操作未完成。')
      try {
        setState(await call('/state'))
        if (p.v !== 'fight') audio.setScene(sceneForView(p.v))
        if (p.v === 'packs' || p.v === 'result') render()
        else if (p.v !== 'fight') panel()
      } catch {}
    } finally {
      working = false
      $('game').removeAttribute('aria-busy')
      flushAchievementBanners()
    }
  }
  function openSheet(id, forBattle = false) {
    if (closePromise || disposed) return
    const trigger = captureDialogTrigger()
    const key = managerKey(id)
    const keepManager = activeManager?.key === key
    const changingSheet = dialog.open && sheet !== id
    const switching = changingSheet || dialog.open && id === 'catalog' && !keepManager
    if (changingSheet && activeManager && ['bag', 'catalog', 'team'].includes(id)) {
      const outgoing = sheet === 'catalog' ? catalogToolbar : activeManager.body
      const incoming = id === 'catalog' ? catalogToolbar : managerPages.get(key)?.body
      for (const page of [outgoing, incoming]) page?.querySelector('.card-filters[open]')?.removeAttribute('open')
    }
    if (!keepManager) {
      if (activeManager) parkManager()
      else releaseThumbnails()
    }
    hideClassTip({ immediate: true })
    cancelInspectionVoice()
    cancelInspectionLoad()
    if (sheet === 'bag' && id !== 'bag') newBagCards.clear()
    sheet = id
    quickTeam = false
    teamForBattle = id === 'team' && forBattle
    if (id === 'team') {
      const next = [0, 1, 2].find(index => !teamDraft[index])
      teamSeat = teamFormat === 'duel' ? 0 : next ?? 0
    }
    updatePackAccent()
    stage?.setCatalogOverlay(touchStage.matches || ['catalog', 'bag', 'team'].includes(id))
    drawSheet()
    if (!dialog.open) showGameDialog(dialog, trigger)
    restoreManagerScroll()
    if (activeManager) watchManager()
    // Only the changing list animates. Fading the entire retained body creates
    // a fresh translucent surface (including native selects) on Android.
    if (switching) {
      const body = $('sheet-body')
      const content = body.querySelector('.catalog-viewport, .formation-grid, .bag-scroll') || body
      for (const animation of content.getAnimations()) animation.cancel()
      const animation = content.animate(
        [{ translate: '0 5px' }, { translate: '0 0' }],
        { duration: 300 },
      )
      if (activeManager) activeManager.transition = animation
    }
    if (id === 'battle-report' && p.v === 'fight') {
      const report = $('sheet-combat-log')
      report.scrollTop = report.scrollHeight
    }
    syncCardTilt()
  }
  function closeSheet() {
    hideSkillTip()
    hideClassTip()
    if (!dialog.open) return Promise.resolve()
    if (closePromise) return closePromise
    const restoreAttributesFocus = sheet === 'attributes'
    saveCatalogScroll()
    dialog.classList.add('closing')
    if (touchStage.matches || ['catalog', 'bag', 'team'].includes(sheet)) stage?.setCatalogOverlay(true, true)
    // Wait for the actual CSS exit, including slow frames; a wall-clock timer
    // can remove a drawer before the compositor has shown its final frame.
    closePromise = Promise.allSettled(dialog.getAnimations().map(animation => animation.finished)).then(() => {
      // Capture before close() removes layout, while leaving focus restoration
      // to closeGameDialog before the retained body is detached.
      const scroll = activeManager ? managerScroll(activeManager.body) : null
      closeGameDialog(dialog)
      if (sheet === 'bag') newBagCards.clear()
      if (activeManager) parkManager(scroll)
      else {
        releaseThumbnails()
        $('sheet-body').replaceChildren()
      }
      dialog.classList.remove('closing')
      sheet = ''
      closePromise = null
      stage?.setCatalogOverlay(false)
      updatePackAccent()
      syncCardTilt()
      if (restoreAttributesFocus && p.compact && document.activeElement === document.body) {
        focusInGame($('primary-dock').querySelector('[data-do="attributes"]'))
      }
      flushAchievementBanners()
    })
    return closePromise
  }
  function saveCatalogScroll() {
    if (sheet === 'catalog' && catalogPage) {
      const viewport = $('sheet-body').querySelector('.catalog-viewport')
      if (viewport) catalogScroll.set(catalogSeries, viewport.scrollTop)
    }
  }
  const normalizeCardSearch = value => String(value ?? '').normalize('NFKC').toLowerCase()
  const cardSearchTerms = scope => normalizeCardSearch(searchQueries[scope]).trim().split(/\s+/).filter(Boolean)
  function matchesCardSearch(card, terms) {
    if (!terms.length) return true
    const fields = [card.name, card.characterName, card.number].map(normalizeCardSearch)
    return terms.every(term => fields.some(field => field.includes(term)))
  }
  function filteredCards(cards, scope) {
    const terms = cardSearchTerms(scope)
    return cards.filter(card =>
      (!foilOnly[scope] || card.isFoil) &&
      Object.entries(filters[scope]).every(([field, value]) => !value || String(card[field]) === value) &&
      matchesCardSearch(card, terms),
    )
  }
  function bagCards() {
    return filteredCards(p.s.cards, 'bag').sort(bagSortOptions[bagSort].compare)
  }
  function trayCards() {
    return [...tray.keys()].map(id => p.s.cards.find(card => card.id === id)).filter(Boolean)
  }
  function filterOptions(scope) {
    const sortOptions = scope === 'bag' ? bagSortOptions : scope === 'team' ? teamSortOptions : null
    const sort = scope === 'bag' ? bagSort : teamSort
    const choices = {
      seriesId: ['系列', p.s.series.map(item => [item.id, item.name])],
      rarity: ['稀有度', [...ranks].reverse().map(rank => [rank, rank])],
      classId: ['职阶', Object.entries(classes)],
    }
    const series = scope === 'catalog' ? '<label class="catalog-series-filter"><span>系列</span><select data-catalog-series></select></label>' : ''
    return series + Object.entries(filters[scope])
        .map(([key, value]) => {
          const [name, options] = choices[key]
          return `<label><span>${name}</span><select data-filter="${key}" aria-label="${name}"><option value="">全部</option>${options.map(([id, text]) => `<option value="${id}"${String(id) === value ? ' selected' : ''}>${escape(text)}</option>`).join('')}</select></label>`
        })
        .join('') +
      foilFilter(foilOnly[scope]) +
      (sortOptions ? `<label><span>排序</span><select data-card-sort="${scope}" aria-label="排序">${Object.entries(sortOptions)
        .map(([id, option]) => `<option value="${id}"${sort === id ? ' selected' : ''}>${option.label}</option>`).join('')}</select></label>` : '')
  }
  function filterControls(scope) {
    const search = `<label class="card-search"><input type="search" data-card-search="${scope}" aria-label="搜索卡片" placeholder="搜索卡名、角色或编号" enterkeyhint="search" value="${escape(searchQueries[scope])}"></label>`
    const options = filterOptions(scope)
    if (!compactCards.matches) return `<div class="filter-controls">${search}${options}</div>`
    return `<div class="filter-controls card-filter-toolbar">${search}
      <details class="card-filters"><summary class="plain">${scope === 'catalog' ? '筛选' : '筛选与排序'}<i aria-hidden="true"></i></summary>
        <div class="card-filter-options">${options}${scope === 'team' ? formationPassive(false) : ''}</div>
      </details></div>`
  }
  function moveTeamCard(id, to) {
    const from = teamDraft.indexOf(id)
    if (from < 0 || to < 0 || to >= teamDraft.length || from === to) return
    teamDraft.splice(to, 0, ...teamDraft.splice(from, 1))
    teamChanged()
  }
  function updateFormationPick(pick) {
    const id = pick.dataset.value
    const order = teamDraft.indexOf(id)
    const selected = order >= 0 && (teamFormat === 'relay' || order === 0)
    pick.disabled = !p.phonePortrait && teamFormat === 'relay' && teamDraft.length >= 3 && !selected
    pick.setAttribute('aria-pressed', String(selected))
    const mark = pick.querySelector('.formation-mark')
    mark.hidden = !selected
    mark.textContent = selected ? '顺位 0' + (order + 1) : ''
  }
  function saveFormation(cardIds) {
    const ids = cardIds.filter(Boolean)
    const write = teamWrite.then(async () => {
      if (ids.length === p.s.team.length && ids.every((id, index) => id === p.s.team[index])) return
      const { state } = await call('/team', { cardIds: ids })
      p.s.team = state.team
      if (p.v === 'arena' && !disposed) render()
    })
    // Each caller handles its own error. A failed write must not block the next complete team.
    teamWrite = write.catch(() => {})
    return write
  }
  function teamChanged() {
    const complete = quickTeam && teamDraft.filter(Boolean).length === 3
    quickStatus = complete ? '保存中…' : '满 3 人自动保存'
    redrawFormation()
    if (!complete) return
    const ids = [...teamDraft]
    const feedback = text => {
      if (!quickTeam || sheet !== 'team' || teamDraft.length !== ids.length || !ids.every((id, i) => teamDraft[i] === id)) return
      quickStatus = text
      const status = $('sheet-body').querySelector('.quick-team-status')
      if (status) status.textContent = text
    }
    void saveFormation(ids).then(() => feedback('已保存'), () => feedback('保存失败，请重试'))
  }
  function drawFormation(body, initialCount = teamPageSize) {
    if (!body.firstElementChild) {
      body.innerHTML = `<div class="formation-workspace"><div class="formation-roster"></div>
        <section class="formation-library">${filterControls('team')}<div class="team-scroll"><div class="formation-grid"></div></div></section></div>
        <div class="formation-actions"></div>`
    }
    drawFormationCards()
    redrawFormation()
  }
  function drawFormationCards() {
    reconcileManagerCards()
  }
  function redrawFormation(bondsOpen) {
    const roster = $('sheet-body').querySelector('.formation-roster')
    const phone = p.phonePortrait
    const focused = document.activeElement
    const restore = roster.contains(focused) && focused.matches('[data-do]:focus-visible')
    const passive = roster.querySelector('.formation-passive')
    const restorePassive = focused === passive?.firstElementChild
    const scroll = roster.scrollTop
    const seats = teamDraft.map(id => p.s.cards.find(card => card.id === id))
    const chosen = seats.filter(Boolean)
    const active = teamFormat === 'duel' ? chosen.slice(0, 1) : chosen
    const foilTotal = filters.team.seriesId
      ? p.s.packFoilCount?.[filters.team.seriesId] ?? 0
      : p.s.totalFoilCount ?? p.s.cards.filter(card => card.isFoil).length
    const slots = Array.from({ length: teamFormat === 'duel' ? 1 : 3 }, (_, i) => {
      if (phone) {
        const card = seats[i]
        return `<li>${button('team-seat', lineupSeat(card, i, teamFormat === 'duel', true), {
          value: i, style: 'formation-seat', pressed: teamSeat === i,
        })}</li>`
      }
      const card = active[i]
      const order = i ? '顺位 0' + (i + 1) : '01 / 队长'
      if (!card) return `<li data-order="${i}"><small>${order}</small><strong>待选卡片</strong></li>`
      return `<li data-order="${i}" draggable="true" data-member="${escape(card.id)}" data-skill-card>
        <div class="formation-member">${thumbnail(card)}<div><small>${order}</small>${formationHeading(card)}<small class="formation-member-class">${escape(classes[card.classId] || '未知职阶')}</small>${formationStats(card)}</div></div>
        ${formationStamina(card)}${formationSkill(card)}<div>${i ? button('team-earlier', '前移', { value: card.id }) : ''}${button('remove-team', '移出', { value: card.id })}</div></li>`
    }).join('')
    const teamTabs = teamForBattle ? '' : `<div class="mode-tabs">${button('team-format', '1v1 单挑', { value: 'duel', pressed: teamFormat === 'duel' })}${button('team-format', '3v3 车轮', { value: 'relay', pressed: teamFormat === 'relay' })}</div>`
    const confirm = teamForBattle
      ? battleButton('start-selected-team', '开始对战', active, { disabled: active.length !== (teamFormat === 'duel' ? 1 : 3) })
      : primary('save-team', quickTeam ? '完成' : '确定编队', { disabled: quickTeam ? chosen.length !== 3 : !chosen.length })
    const quick = teamFormat === 'relay' ? button('quick-team', quickTeam ? `快速编队 ${chosen.length}/3` : '快速编队', {
      pressed: quickTeam, style: 'plain quick-team', title: '重新点选三张卡，满员自动保存。再点已选卡可换人。',
    }) : ''
    const bonds = teamFormat === 'relay' ? bondSummary(chosen, { compact: phone }) : ''
    const trendMode = teamFormat === 'duel' && p.mode === 'royale' && (p.v === 'arena' || teamForBattle) ? 'royale' : teamFormat
    const trend = p.s.season.trend
    const mission = `<div class="formation-trend" title="${escape(trend.objective)}"><b>${escape(trend.name)}</b> · ${escape(trendLineupStatus(trend, trendMode, active))}</div>`
    const rosterHtml = phone ? `<div class="formation-mobile-heading">${teamTabs}${bonds}</div>${mission}<ol class="arena-lineup" data-size="${teamFormat === 'duel' ? 1 : 3}">${slots}</ol>`
      : `<div class="formation-header">${teamTabs}${foilCount(foilTotal)}${formationPassive(passive?.open)}</div>${mission}<ol class="formation">${slots}</ol>${bonds}`
    const rosterKey = JSON.stringify([rosterHtml, active.map(printKey)])
    if (activeManager.rosterKey !== rosterKey) {
      const previousPrints = new Map([...roster.querySelectorAll('[data-card-print]')].map(cell => [cell.dataset.cardPrint, cell]))
      const openBonds = bondsOpen ?? roster.querySelector('.bond-summary, .bond-options')?.open
      // Preserve unchanged card surfaces when the selection/status around them changes.
      for (const cell of previousPrints.values()) cell.remove()
      roster.innerHTML = rosterHtml
      for (const cell of roster.querySelectorAll('[data-card-print]')) {
        const old = previousPrints.get(cell.dataset.cardPrint)
        const card = active.find(card => card.id === cell.dataset.cardPrint)
        const item = thumbnails.get(old)
        if (item && printKey(item.card) === printKey(card) && item.card.thumbnailUrl === card.thumbnailUrl) {
          cell.replaceWith(old)
          previousPrints.delete(card.id)
        }
      }
      for (const cell of previousPrints.values()) {
        thumbnailVisibility?.unobserve(cell)
        thumbnailViews?.unobserve(cell)
        clearThumbnail(cell, thumbnails.get(cell))
        thumbnails.delete(cell)
      }
      const details = roster.querySelector('.bond-summary, .bond-options')
      if (details && openBonds !== undefined) details.open = openBonds
      activeManager.rosterKey = rosterKey
    }
    const selected = seats[teamSeat]
    const seatActions = phone && selected && teamFormat === 'relay'
      ? (teamSeat ? button('team-earlier', '前移', { value: selected.id }) : '') + button('remove-team', '移出', { value: selected.id })
      : ''
    const status = quickTeam ? `<small class="quick-team-status" role="status">${escape(quickStatus)}</small>` : ''
    const seatMenu = seatActions
      ? `<details class="formation-seat-options"><summary class="plain">席位操作</summary><div>${seatActions}</div></details>` : ''
    const actions = quick + status + seatMenu + `<div class="formation-confirm">${confirm}</div>`
      + (phone ? '<div class="formation-save-status" role="status"></div>' : '')
    if (activeManager.actions !== actions) {
      $('sheet-body').querySelector('.formation-actions').innerHTML = actions
      activeManager.actions = actions
    }
    roster.scrollTop = scroll
    if (restore) {
      const value = focused.dataset.value
      roster.querySelector(`[data-do="${CSS.escape(focused.dataset.do)}"]${value ? '[data-value="' + CSS.escape(value) + '"]' : ''}`)?.focus({ preventScroll: true })
    }
    if (restorePassive) roster.querySelector('.formation-passive > summary').focus({ preventScroll: true })
    for (const cell of roster.querySelectorAll('[data-card-print]')) {
      const card = active.find(card => card.id === cell.dataset.cardPrint)
      if (stage && card && !thumbnails.has(cell)) trackThumbnail(cell, card)
    }
    for (const pick of $('sheet-body').querySelectorAll('.formation-pick')) updateFormationPick(pick)
  }
  function drawCatalog(body) {
    // Keep the native select mounted when the cached series list is replaced.
    if (!catalogToolbar.firstElementChild) catalogToolbar.innerHTML = `<div class="catalog-options">${filterControls('catalog')}<p class="catalog-count" hidden></p></div><div class="catalog-standing-notice" hidden></div>`
    if (!body.firstElementChild) body.innerHTML = '<div class="catalog-viewport" role="region" tabindex="0"><div class="catalog-grid"></div></div>'
    body.querySelector('.catalog-viewport').setAttribute('aria-label', seriesNames[catalogSeries - 1] || '图鉴卡片')
    updateCatalog(body)
  }
  function updateCatalogSummary() {
    const count = catalogToolbar.querySelector('.catalog-count')
    count.hidden = !catalogPage
    if (catalogPage) count.innerHTML = `<span>已收录 <b>${catalogPage.owned} / ${catalogPage.total}</b></span>${foilCount(catalogPage.packFoilCount ?? 0)}<span>虹彩闪粉 <b>${p.s.wallet.dust}</b></span>`
    const shortage = catalogPage?.standingShortage
    const standingNotice = catalogToolbar.querySelector('.catalog-standing-notice')
    standingNotice.hidden = !shortage
    if (shortage) standingNotice.innerHTML = `<span>${escape(shortage.count)} 位角色的表情立绘缺少一半或更多，卡面将复用现有素材。</span>${button('manage-standings', '补齐表情立绘', { value: shortage.characterId })}`
  }
  function updateCatalog(body) {
    updateCatalogSummary()
    drawCatalogCards(body)
  }
  function drawCatalogCards(body) {
    const viewport = body.querySelector('.catalog-viewport')
    const busy = !catalogPage && !catalogError
    viewport.setAttribute('aria-busy', String(busy))
    reconcileManagerCards()
    if (!catalogPage) {
      const empty = viewport.querySelector('.manager-empty')
      if (empty) empty.innerHTML = catalogError
        ? `${escape(catalogError)}${button('catalog-retry', '重新翻阅')}` : '正在翻阅图鉴…'
    }
  }
  function observeThumbnailViewport(viewport) {
    const observer = thumbnailVisibility = new IntersectionObserver(entries => {
      if (thumbnailVisibility !== observer || !viewport.isConnected || closePromise) return
      for (const { target, isIntersecting } of entries) {
        const item = thumbnails.get(target)
        if (!item) continue
        item.nearby = isIntersecting
        item.tile?.toggleAttribute('data-thumbnail-away', !isIntersecting)
        if (isIntersecting) requestCachedPrint(target, item)
        else clearThumbnail(target, item, true)
      }
    }, { root: viewport, rootMargin: '160px 0px' })
    // The prefetch observer does not fire again when a nearby card enters the
    // visible area. Track that separately so prefetched cards never outrank
    // cards the player has actually seen.
    const views = thumbnailViews = new IntersectionObserver(entries => {
      if (thumbnailViews !== views || !viewport.isConnected || closePromise) return
      for (const { target, isIntersecting } of entries) {
        const item = thumbnails.get(target)
        if (!item) continue
        item.visible = isIntersecting
        if (isIntersecting) markArtworkViewed(item)
      }
    }, { root: viewport })
  }
  function applyFavorite(ids, { id, selected }) {
    if (!selected) return ids.filter(item => item !== id)
    return ids.includes(id) || ids.length >= 5 ? ids : [...ids, id]
  }
  function selectedFavorites() {
    return favoriteChanges.reduce(applyFavorite, p.s.favorites || [])
  }
  function drawBag(body, initialCount = teamPageSize) {
    const favorites = selectedFavorites()
    const packs = p.s.packs.length
    if (!body.firstElementChild) body.innerHTML = `<div class="favorite-summary"><strong>展台最爱 <b aria-live="polite">${favorites.length} / 5</b></strong>
      <span class="bag-stock-slot"></span></div>
      ${filterControls('bag')}<div class="team-scroll bag-scroll" role="region" tabindex="0" aria-label="背包卡片">
        <div class="catalog-grid bag-grid"${favorites.length >= 5 ? ' data-full' : ''}></div></div>`
    const stock = packs ? button('stock', `未拆卡包 <b>${packs}</b>`, { style: 'bag-stock' }) : ''
    if (activeManager.stock !== stock) {
      body.querySelector('.bag-stock-slot').innerHTML = stock
      activeManager.stock = stock
    }
    drawBagCards(body, initialCount)
    refreshHearts()
  }
  function drawBagCards() {
    reconcileManagerCards()
  }
  function refreshHearts() {
    if (sheet !== 'bag') return
    const ids = selectedFavorites()
    const grid = $('sheet-body').querySelector('.bag-grid')
    if (!grid) return
    grid.toggleAttribute('data-full', ids.length >= 5)
    $('sheet-body').querySelector('.favorite-summary b').textContent = `${ids.length} / 5`
    for (const heart of grid.querySelectorAll('.favorite-heart')) {
      heart.setAttribute('aria-pressed', String(ids.includes(heart.dataset.value)))
    }
  }
  async function saveFavoriteChanges() {
    const roundBeforeSave = p.exhibitRound
    let failed = false
    try {
      while (favoriteChanges.length && !disposed) {
        const previous = p.s.favorites || []
        const cardIds = applyFavorite(previous, favoriteChanges[0])
        const result = await call('/favorites', { cardIds, previous })
        if (disposed) return
        // Other actions may already have refreshed the inventory while this request was in flight.
        p.s.favorites = result.state.favorites
        favoriteChanges.shift()
      }
    } catch (error) {
      if (disposed) return
      try {
        const latest = await call('/state')
        if (!disposed) p.s.favorites = latest.favorites
      } catch {}
      favoriteChanges.length = 0
      failed = true
      note(error.message || '最爱保存失败，请重新选择。')
    }
    if (disposed) return
    refreshHearts()
    // Keep a newer manual shuffle when the save finishes after the player leaves the bag.
    if (!failed && roundBeforeSave !== p.exhibitRound) return
    if (p.v === 'binder') {
      chooseExhibit()
      render()
    } else p.exhibitIds = []
  }
  function syncFilterOptions(container, scope) {
    for (const select of container.querySelectorAll('[data-filter]')) {
      const value = filters[scope][select.dataset.filter]
      if (select.value !== value) select.value = value
    }
    const sort = container.querySelector('[data-card-sort]')
    const sortValue = scope === 'bag' ? bagSort : teamSort
    if (sort && sort.value !== sortValue) sort.value = sortValue
    const series = container.querySelector('[data-catalog-series]')
    if (series) {
      const items = [{ id: allCatalogSeries, name: '全部' }, ...p.s.series]
      if (series.options.length !== items.length || items.some((item, index) =>
        series.options[index].value !== String(item.id) || series.options[index].textContent !== item.name,
      )) series.replaceChildren(...items.map(item => new Option(item.name, item.id)))
      if (series.value !== String(catalogSeries)) series.value = String(catalogSeries)
    }
    container.querySelector('[data-do="foil-filter"]')?.setAttribute('aria-pressed', String(foilOnly[scope]))
    container.querySelector('.card-filters > summary')?.toggleAttribute('data-filtered',
      foilOnly[scope] || Object.values(filters[scope]).some(Boolean) ||
      scope === 'catalog' && catalogSeries !== allCatalogSeries || scope === 'bag' && bagSort !== 'rarity',
    )
  }
  function drawSheet() {
    const titles = {
      stock: '未拆卡包',
      team: teamForBattle ? '换卡再战' : '调整编队',
      bag: '我的背包',
      catalog: '全部图鉴',
      'battle-report': '战报',
      tray: '灵基显影槽',
      audio: '声音设置',
      more: '更多功能',
      'arena-info': '风向与奖励',
      achievements: '成就奖杯',
      rules: '收藏馆手册',
    }
    $('manager-tabs').hidden = teamForBattle || !['catalog', 'team', 'bag'].includes(sheet)
    for (const tab of $('manager-tabs').children) tab.setAttribute('aria-pressed', String(tab.dataset.do === sheet))
    dialog.dataset.sheet = sheet
    catalogToolbar.hidden = sheet !== 'catalog'
    if (sheet === 'attributes') {
      const card = p.v === 'reveal' ? p.opened[p.activeRevealIndex] : p.inspect
      $('sheet-title').innerHTML = cardName({ name:card.name, isFoil:p.foilPresentation?.showFoil ?? card.isFoil })
    } else $('sheet-title').textContent = titles[sheet]
    const manager = ['team', 'bag', 'catalog'].includes(sheet) ? activateManager(sheet) : null
    const body = manager?.body ?? $('sheet-body')
    if (manager) {
      if (sheet === 'team') drawFormation(body)
      else if (sheet === 'catalog') drawCatalog(body)
      else drawBag(body)
      const filterArea = sheet === 'catalog' ? catalogToolbar : body
      const toolbar = filterArea.querySelector('.filter-controls')
      if (toolbar.classList.contains('card-filter-toolbar') !== compactCards.matches) toolbar.outerHTML = filterControls(sheet)
      syncFilterOptions(filterArea, sheet)
      const search = filterArea.querySelector('[data-card-search]')
      if (search && search.value !== searchQueries[sheet]) search.value = searchQueries[sheet]
      return
    }
    let html = ''
    if (sheet === 'more') {
      html = '<div class="phone-menu-actions">' +
        button('tray', `显影槽${tray.size ? ` <b>${tray.size}</b>` : ''}`) +
        button('audio', '声音设置') + button('rules', '玩法说明') + button('exit', '返回游戏馆') + '</div>'
    }
    if (sheet === 'arena-info') {
      html = trendMission(p.s.season, p.s.activeBattle, false, p.mode, arenaFighters()) + arenaRewardRules(p.s.season.rewards)
    }
    if (sheet === 'achievements') {
      html = achievementsSheet(p.s?.achievements, achievementFilter)
    }
    if (sheet === 'attributes') {
      if (p.v === 'reveal') html = revealAttributes(p)
      else {
        const stash = pendingPrint(p.inspect) && button('stash', '收入显影槽', { value: p.inspect.id })
        const actions = p.phonePortrait ? inspectActions(p) : ''
        html = inspectAttributes(p) + (actions ? `<div class="attribute-actions">${actions}</div>` : '') + (stash || '')
      }
    }
    if (sheet === 'battle-report') {
      html = '<div id="sheet-combat-log" role="log" aria-live="off"></div>'
    }
    if (sheet === 'rules')
      html = `<h3>撕包与收藏</h3><p>每包一张，拆包时会一起开启最多 ${p.s?.openBatchLimit ?? 5} 包。保底按主题弹累计，5 包内至少出一张 SR 或以上，15 包内至少出一张 SSR 或以上，30 包内至少出一张 UR。抽到某档或更高时，该档重新计数。</p>
      <h3>突破与闪卡</h3><p>同一角色在同一弹的卡，每提升一阶稀有度，基础 ATK 与 HP 增加 15%。同款卡最多突破 ${p.s?.maxBreaks ?? 5} 次，每次增加基础 ATK 与 HP 的 5%。在单卡检视中，可按图鉴合成的原价消耗闪粉，突破一次。卡牌分为普通与闪卡两种，闪卡在突破后的属性上独立乘以 1.1。N、R 的出闪率为 10%，SR 为 8%，SSR 为 6%，UR 为 5%。普通卡抽到同款闪卡可永久升格为闪卡并继承突破，闪粉也可用于在检视台升格闪卡或图鉴合成。</p>
      <h3>名字竞技场</h3><p>${escape(classes.caster)} → ${escape(classes.shielder)} → ${escape(classes.ranger)} → ${escape(classes.caster)}。职阶克制倍率为 ×1.25；三角反向交战及同职阶交战均为 ×1.0。${escape(classes.saber)}保持中立，含内战均为 ×1.0；任何涉及${escape(classes.ex)}的交战双方均为 ×1.1，包含${escape(classes.saber)}与${escape(classes.ex)}内战。三色均衡将三角克制提高至 ×1.35，${escape(classes.ex)}的 ×1.1 不享受组队克制加成。</p>
      <p>车轮战按编队顺位登场。谱系、职阶与角色羁绊可触发援护，每条羁绊加成 15% 奖券与闪粉，最多 45%。三张同谱系或同角色异形态解锁合体奥义，蓄满后替代下一次出手。五卡乱斗由队长与四名对手自由混战，最后存活的卡牌获胜。</p>
      <p><b>${escape(classes.caster)}</b> · ${escape(casterDescription)} 三张${escape(classes.caster)}同队出战时触发同阶特化，${escape(casterSpecialistDescription)}</p>
      <p><b>${escape(classes.ex)}</b> · ${escape(curseDescription)} 三张${escape(classes.ex)}组成同阶特化，降幅提高到 ${curseSpecialistWeaken}%。</p>
      <h3>技能与奇招</h3><p>连击、破盾、中毒都能单卡生效。毒伤取决于施毒者的攻击，再中毒会刷新时间。弹弓和回马枪另有奇招，全队每场只在首次符合条件时判定一次。</p>
      <p>两张日常系让队内 N、R 的首击增强 15%，三张增强 30%。</p>
      <h3>精力与轮换</h3><p>上阵耗一格，休息恢复一格。零格仍可上场，攻血降低 25%，技能封印。每局结算奖券固定额外 +35%。风向每三局更换，期间可免费刷新一次。</p>
       ${arenaRewardRules(p.s?.season?.rewards)}
       <h3>成就奖杯</h3><p>拆包、集卡、闪卡升格与竞技场对决均会累计成就。达成后可领取奖券、虹彩闪粉或卡包。</p>`
    if (sheet === 'audio') {
      const { muted, music, effects } = audio.settings
      const slider = (key, label, value) => `<label class="volume"><span>${label}</span><input data-volume="${key}" type="range" min="0" max="100" value="${Math.round(value * 100)}"><output>${Math.round(value * 100)}%</output></label>`
      html = button('mute', muted ? '开启声音' : '静音', { pressed: muted }) +
        slider('music', '背景音乐', music) + slider('effects', '音效', effects)
    }
    if (sheet === 'stock')
      html = `<div class="stock-list">${p.s.packs.map((pack) => button('pick-pack', `<img src="${cover(pack.seriesId)}" alt=""><span><b>${seriesNames[pack.seriesId - 1]}</b><small>${pack.kind === 'starter' ? '新手包' : '卡包'}</small></span>`, { value: pack.id, style: 'stock-pack' })).join('')}</div>`
    if (sheet === 'tray') {
      const cards = trayCards()
      html = cards.length
        ? `<div class="actions">${button('tray-seen-all', '一键已读', { disabled: cards.every(c => c.artStatus === 'pending') })}</div><div class="card-list">${cards.map((c) => {
          const progress = Math.round((c.artProgress || 0) * 100)
          const status = c.redrawFailed ? '重绘失败 · 已退券' : c.redrawPending ? (progress ? `重绘 ${progress}%` : '等待重绘')
            : c.artStatus === 'pending' ? `显影 ${progress}%` : c.artStatus === 'ready' ? '显影完成' : '原画已装裱'
          return dataCard(c, 'pick-tray', status)
        }).join('')}</div>`
        : '<p>显影槽空闲。等待出图的卡片会自动出现在这里。</p>'
    }
    releaseThumbnails()
    body.innerHTML = html
    if (classTipTrigger && !classTipTrigger.isConnected) hideClassTip({ immediate: true })
    if (sheet === 'battle-report') {
      const report = $('sheet-combat-log')
      if (p.v === 'result') {
        const battle = p.battle
        const result = battle.result
        const rank = battle.mode === 'royale' && battle.fighters.length === 5 ? ` · 第 ${result.rank} 名` : ''
        const summary = combatLogEntry({ text: `胜者 ${result.winner} · 败者 ${result.loser || '—'} · ${result.kills} 击杀${rank}` })
        const finisher = battle.events.findLast(event => event.dead)
        const entries = battle.events.filter(event => event.text).map(event => {
          const entry = combatLogEntry(event)
          if (event === finisher) entry.prepend('致命一击　')
          return entry
        })
        report.replaceChildren(summary, ...entries)
      } else {
        report.replaceChildren(...Array.from($('combat-log').children, entry => entry.cloneNode(true)))
        const details = $('cast-details').cloneNode(true)
        details.removeAttribute('id')
        report.after(details)
      }
    }
    const cells = body.querySelectorAll('[data-card-print]')
    if (cells.length && stage) {
      const byId = new Map(p.s.cards.map(card => [card.id, card]))
      for (const cell of cells) {
        const card = byId.get(cell.dataset.cardPrint)
        if (card) trackThumbnail(cell, card, 160)
      }
    }
  }
  function confirmSpend(operation, cardName, cost, { currency = '闪粉', foilCard } = {}) {
    const prompt = $('dust-confirm')
    $('dust-card-name').textContent = cardName
    $('dust-cost').textContent = cost
    $('spend-currency').textContent = currency
    $('dust-operation').textContent = operation
    const title = '确认' + operation
    $('dust-title').textContent = title
    prompt.querySelector('[value="confirm"]').textContent = title
    $('spend-foil-stats').hidden = !foilCard
    prompt.setAttribute('aria-describedby', foilCard ? 'dust-message spend-foil-stats' : 'dust-message')
    if (foilCard) {
      $('spend-atk').textContent = foilCard.atk
      $('spend-foil-atk').textContent = foilCard.foilAtk
      $('spend-hp').textContent = foilCard.hp
      $('spend-foil-hp').textContent = foilCard.foilHp
    }
    return confirmDialog(prompt)
  }

  function confirmOverheat(cards) {
    $('overheat-names').textContent = cards.map(card => card.name).join('、')
    return confirmDialog($('overheat-confirm'))
  }

  function confirmDialog(prompt) {
    function finish(result) {
      if (prompt.classList.contains('closing')) return
      prompt.classList.add('closing')
      setTimeout(() => closeGameDialog(prompt, result), 300)
    }
    prompt.oncancel = event => {
      event.preventDefault()
      finish('cancel')
    }
    prompt.onclick = event => {
      const choice = event.target.closest('button[value]')
      if (choice) return finish(choice.value)
      if (event.target !== prompt) return
      const box = prompt.getBoundingClientRect()
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) finish('cancel')
    }
    prompt.classList.remove('closing')
    showGameDialog(prompt)
    return new Promise(resolve => prompt.addEventListener('close', () => resolve(prompt.returnValue === 'confirm'), { once: true }))
  }

  let claimResultTimer = 0
  let claimAutoFollow = true
  const closeClaimResult = () => {
    const prompt = $('claim-result')
    if (!prompt?.open || prompt.classList.contains('closing')) return
    prompt.classList.remove('is-revealing')
    prompt.classList.add('closing')
    clearTimeout(claimResultTimer)
    claimResultTimer = setTimeout(() => {
      prompt.classList.remove('closing')
      if (prompt.open) closeGameDialog(prompt, 'ok')
    }, 300)
  }

  const showClaimResult = (claimed, trigger) => {
    const prompt = $('claim-result')
    if (!prompt || typeof prompt.showModal !== 'function') return
    const sub = $('claim-result-sub')
    const items = $('claim-result-items')
    const count = Math.max(0, Number(claimed?.count) || 0)
    const entries = Array.isArray(claimed?.entries) ? claimed.entries : []
    const list = $('claim-achievements')
    if (sub) sub.textContent = count > 0 ? `已领取 ${count} 项成就奖励` : '奖励已到账'
    list.innerHTML = claimAchievementRowsHtml(entries)

    list.hidden = !entries.length
    list.scrollTop = 0
    claimAutoFollow = true
    prompt.style.setProperty('--claim-reward-delay', `${entries.length ? Math.min(1200, (entries.length - 1) * 80) + 300 : 0}ms`)
    if (items) items.innerHTML = claimResultItemsHtml(claimed) || '<p class="claim-empty">奖励已到账。</p>'
    if (!prompt.dataset.bound) {
      prompt.dataset.bound = '1'
      prompt.addEventListener('click', (event) => {
        if (event.target === prompt || event.target.closest('button[value]')) closeClaimResult()
      })
      prompt.addEventListener('cancel', (event) => {
        event.preventDefault()
        closeClaimResult()
      })
      for (const type of ['wheel', 'pointerdown', 'keydown']) {
        list.addEventListener(type, () => { claimAutoFollow = false }, { passive: true })
      }
      list.addEventListener('animationstart', event => {
        if (event.animationName !== 'claim-achievement-in' || !claimAutoFollow || !prompt.open) return
        const row = event.target
        list.scrollTop = Math.max(0, row.offsetTop + row.offsetHeight - list.clientHeight)
      })
    }
    clearTimeout(claimResultTimer)
    prompt.classList.remove('closing')
    prompt.classList.toggle('is-revealing', true)
    if (!prompt.open) showGameDialog(prompt, trigger)
  }
  const catalogRequests = new Map()
  let catalogGeneration = 0
  async function loadCatalog(series, { refresh = false } = {}) {
    const showing = sheet === 'catalog' && series === catalogSeries
    if (closePromise || disposed || (refresh ? !showing : showing && !catalogError)) return
    saveCatalogScroll()
    const cached = catalogPages.get(series)
    if (!refresh) {
      catalogSeries = series
      catalogPage = cached?.page ?? null
      catalogError = ''
      openSheet('catalog')
      if (cached && Date.now() - cached.fetched < catalogFreshMs) return
    }
    const generation = catalogGeneration
    let request = catalogRequests.get(series)
    if (!request || request.generation !== generation) {
      request = { generation, promise: call('/catalog?seriesId=' + series) }
      catalogRequests.set(series, request)
    }
    let result, issue = ''
    try { result = await request.promise }
    catch (error) { issue = error.message || '图鉴加载失败。' }
    finally { if (catalogRequests.get(series) === request) catalogRequests.delete(series) }
    if (disposed) return
    const active = !closePromise && sheet === 'catalog' && series === catalogSeries
    if (generation !== catalogGeneration) {
      if (active) void loadCatalog(series, { refresh: true })
      return
    }
    if (result) catalogPages.set(series, { page: result, fetched: Date.now() })
    if (!active) return
    catalogError = issue
    // Stale content stays on screen on expiry and on refresh failure.
    if (result) catalogPage = result
    updateCatalog($('sheet-body'))
  }
  async function refreshStandingAssets() {
    let state
    try { state = await call('/state') } catch { return }
    if (disposed) return
    setState(state)
    if (p.v !== 'fight') render()
    if (sheet === 'catalog') await loadCatalog(catalogSeries, { refresh: true })
  }
  function resultDisplayCard() {
    const winner = p.battle.fighters.find(c => p.battle.result.winnerKey ? c.key === p.battle.result.winnerKey : c.name === p.battle.result.winner) || p.battle.fighters[0]
    return p.s.cards.find(card => card.id === winner.id) || { ...winner, owned: false }
  }
  const inspectLabels = { binder: '卡牌册', reveal: '拆包台', bag: '背包', catalog: '图鉴', tray: '显影槽', result: '结算' }
  function inspectionSource(kind, key) {
    let entries
    if (kind === 'reveal') entries = p.revealedSlots.toSorted((a, b) => a - b)
    else if (kind === 'bag') entries = bagCards().map(card => card.id)
    else if (kind === 'catalog') entries = filteredCards(catalogPage?.cards || [], 'catalog')
      .filter(card => card.available !== false).map(card => card.id)
    else if (kind === 'tray') entries = trayCards().map(card => card.id)
    else if (kind === 'result') entries = [key]
    else entries = [...p.exhibitIds]
    if (!entries.includes(key)) entries.push(key)
    return {
      kind, entries, index: entries.indexOf(key), label: inspectLabels[kind],
      view: p.v === 'inspect' ? p.inspectSource.view : p.v,
      series: catalogSeries,
    }
  }
  function inspectCardAt(source, index) {
    const entry = source.entries[index]
    const result = source.kind === 'reveal' ? p.opened[entry] : null
    const catalogCard = source.kind === 'catalog' && catalogPages.get(source.series)?.page.cards.find(card => card.id === entry)
    const card = p.s.cards.find(card => card.id === (result?.id ?? entry)) || result || catalogCard || (source.kind === 'result' ? resultDisplayCard() : null)
    return { card, result }
  }
  function inspectWithNewBadge(card) {
    const source = p.inspectSource
    if (card.owned === false) return { ...card, sealed: true }
    if (source?.kind === 'catalog' && craftedSeal?.id === card.id &&
        performance.now()-craftedSeal.at < window.HoloStage.runeBreakMs)
      return { ...card, sealBrokenAt: craftedSeal.at }
    const receipt = source?.kind === 'reveal' && p.opened[source.entries[source.index]]
    return receipt && window.HoloStage.isNewReveal(receipt) ? {...card,newBadge:true} : card
  }
  function inspectCard(source, index = source.index, direction = 0, frontSheet) {
    const { card, result } = inspectCardAt(source, index)
    if (!card) return
    if (p.v !== 'inspect') inspectionBrowseDirection = 1
    clearTimeout(artTimer)
    artTimer = null
    source.index = index
    p.inspectSource = source
    p.inspectResult = result
    p.inspect = card
    const resultEntry = p.v === 'result' && source.kind === 'result'
    if (resultEntry) navigate('inspect', 1)
    else if (direction) render(false, direction, frontSheet)
    else navigate('inspect')
    inspectionClassPending = true
    cueInspectionClass(direction === 0 && !resultEntry)
    if (source.kind === 'tray' && tray.has(card.id) && tray.get(card.id) !== 'pending') {
      void markTrayRead([card.id]).catch(error => note(error.message))
    }
  }
  function cancelInspectionVoice() {
    clearTimeout(inspectionVoiceTimer)
    inspectionVoice?.abort()
    inspectionVoice = null
  }
  function cueInspectionClass(immediate = false) {
    if (!inspectionClassPending || inspectionVoice || disposed || document.hidden || p.v !== 'inspect') return
    inspectionVoice = new AbortController()
    const { signal } = inspectionVoice
    const play = () => {
      if (signal.aborted) return
      inspectionClassPending = false
      audio.playCardClassSelect(p.inspect.classId, 1, 0, signal)
    }
    if (immediate) return play()
    audio.prepareCardClassSelect(p.inspect.classId)
    const impact = stage.inspectionImpact()
    if (impact) impact.then(reached => { if (reached) play() })
    // Instant transitions still need a quiet interval to coalesce rapid arrow presses.
    else inspectionVoiceTimer = setTimeout(play, 350)
  }
  function syncInspectionArrows() {
    const source = p.v === 'inspect' && p.inspectSource
    const index = inspectionLoad?.index ?? source?.index
    const focused = document.activeElement
    for (const arrow of inspectArrows) {
      arrow.hidden = !source || source.entries.length < 2
      const next = index + Number(arrow.dataset.value)
      arrow.disabled = !source || Boolean(p.foilPresentation) || next < 0 || next >= source.entries.length
    }
    if (source && inspectArrows.includes(focused) && focused.disabled)
      (inspectArrows.find(arrow => !arrow.hidden && !arrow.disabled) || showcase).focus({ preventScroll: true })
  }
  function cancelInspectionLoad() {
    if (!inspectionLoad) return
    const { index } = inspectionLoad
    inspectionLoad.control.removeAttribute('aria-busy')
    inspectionLoad = null
    if (Math.abs(index - p.inspectSource.index) > 1) discardInspectionPrint(index)
    syncInspectionArrows()
  }
  function discardInspectionPrint(index) {
    const print = inspectionPrints.get(index)
    if (!print) return
    resourceBudget.delete(print)
    print.dispose()
    print.invalidate()
    inspectionPrints.delete(index)
  }
  function cancelInspectionWarmup() {
    cancelAnimationFrame(inspectionPreloadFrame)
    clearTimeout(inspectionPreloadTimer)
    inspectionPreloadGeneration++
  }
  function clearInspectionPreloads() {
    cancelInspectionWarmup()
    stage?.prefetchInspectionArtwork([])
    for (const index of inspectionPrints.keys()) discardInspectionPrint(index)
  }
  function inspectionPrintMatches(print, card) {
    return card && print.renderer === stage.renderer && print.width === stage.inspectionWidth && card.previewUrl === print.card.previewUrl &&
      printFields.every(field => card[field] === print.card[field])
  }
  function inspectionPrintAt(source, index, speculative = false) {
    const { card } = inspectCardAt(source, index)
    if (!card) return null
    const cached = inspectionPrints.get(index)
    if (cached && inspectionPrintMatches(cached, card)) {
      if (speculative) resourceBudget.touch(cached)
      else resourceBudget.delete(cached)
      return cached
    }
    discardInspectionPrint(index)
    const snapshot = { ...card }
    const prepared = stage.prepareInspect(snapshot, { speculative })
    if (!prepared) return null
    let invalidate
    const expired = new Promise(resolve => { invalidate = resolve })
    const print = { ...prepared, card: snapshot, invalidate, ready: Promise.race([prepared.ready, expired]) }
    inspectionPrints.set(index, print)
    if (speculative && !resourceBudget.set(print, prepared.estimatedBytes, () => discardInspectionPrint(index), 0)) return null
    void print.ready.catch(() => {
      if (inspectionPrints.get(index) === print) discardInspectionPrint(index)
    })
    return print
  }
  function scheduleInspectionPreloads() {
    cancelInspectionWarmup()
    if (disposed || document.hidden || p.v !== 'inspect') return
    const source = p.inspectSource
    if (touchStage.matches) {
      const next = source.index + inspectionBrowseDirection
      const adjacent = [next, source.index - inspectionBrowseDirection]
        .filter(index => index >= 0 && index < source.entries.length)
      stage.prefetchInspectionArtwork(adjacent.map(index => inspectCardAt(source, index).card).filter(Boolean))
      for (const index of inspectionPrints.keys()) {
        if (index !== next && index !== inspectionLoad?.index) discardInspectionPrint(index)
      }
      const generation = inspectionPreloadGeneration
      let attemptedWidth = null
      const warm = () => {
        if (generation !== inspectionPreloadGeneration || disposed || document.hidden || p.v !== 'inspect') return
        const { ready, pressured } = stage.inspectionWarmupStatus()
        if (pressured) {
          for (const index of inspectionPrints.keys()) {
            if (index !== inspectionLoad?.index) discardInspectionPrint(index)
          }
          // Do not repeatedly compose/discard the same expensive card if the
          // speculative work itself caused the slow frame.
        }
        const card = adjacent.includes(next) ? inspectCardAt(source, next).card : null
        const cached = inspectionPrints.get(next)
        if (cached && !inspectionPrintMatches(cached, card) && next !== inspectionLoad?.index) {
          discardInspectionPrint(next)
          attemptedWidth = null
        }
        if (ready && !working && !inspectionLoad && !dialog.open && !$('dust-confirm').open &&
            !p.foilPresentation && card && attemptedWidth !== stage.inspectionWidth) {
          attemptedWidth = stage.inspectionWidth
          try { inspectionPrintAt(source, next, true) } catch { /* Click-to-load can retry. */ }
        }
        inspectionPreloadTimer = setTimeout(warm, 200)
      }
      inspectionPreloadTimer = setTimeout(warm, 200)
      return
    }
    stage.prefetchInspectionArtwork([])
    const adjacent = [source.index + inspectionBrowseDirection, source.index - inspectionBrowseDirection]
      .filter(index => index >= 0 && index < source.entries.length)
    for (const index of inspectionPrints.keys()) {
      if (index !== inspectionLoad?.index && !adjacent.includes(index)) discardInspectionPrint(index)
    }
    if (!adjacent.length) return
    // Let the current card reach the screen before composing the neighboring prints.
    const generation = inspectionPreloadGeneration
    const warmNext = async () => {
      if (generation !== inspectionPreloadGeneration || disposed || document.hidden || p.v !== 'inspect') return
      const index = adjacent.shift()
      try { await inspectionPrintAt(source, index, true)?.ready } catch { /* A direct request can retry. */ }
      if (generation === inspectionPreloadGeneration && adjacent.length) inspectionPreloadFrame = requestAnimationFrame(warmNext)
    }
    inspectionPreloadFrame = requestAnimationFrame(() => {
      inspectionPreloadFrame = requestAnimationFrame(warmNext)
    })
  }
  async function browseInspection(direction) {
    if (p.v !== 'inspect' || working || dialog.open || $('dust-confirm').open || p.foilPresentation) return
    const source = p.inspectSource
    const next = (inspectionLoad?.index ?? source.index) + direction
    if (next < 0 || next >= source.entries.length) return
    inspectionBrowseDirection = direction
    cancelInspectionWarmup()
    cancelInspectionVoice()
    cancelInspectionLoad()
    if (touchStage.matches) {
      for (const index of inspectionPrints.keys()) if (index !== next) discardInspectionPrint(index)
    }
    if (next === source.index) {
      scheduleInspectionPreloads()
      return cueInspectionClass()
    }
    const control = inspectArrows.find(arrow => Number(arrow.dataset.value) === direction)
    const load = inspectionLoad = { index: next, control }
    control.setAttribute('aria-busy', 'true')
    syncInspectionArrows()
    try {
      // Coalesce input while two cards overlap. Once centered, the current pose can exit immediately.
      await (stage.inspectionCentered() ?? new Promise(resolve => requestAnimationFrame(resolve)))
      while (inspectionLoad === load) {
        const prepared = inspectionPrintAt(source, next)
        if (!prepared) return
        await prepared.ready
        if (inspectionLoad !== load) return
        const { card } = inspectCardAt(source, next)
        if (inspectionPrints.get(next) !== prepared || !inspectionPrintMatches(prepared, card)) continue
        // The stage owns the print from this point on.
        resourceBudget.delete(prepared)
        inspectionPrints.delete(next)
        inspectCard(source, next, direction, prepared.sheet)
        return
      }
    } catch (error) {
      if (inspectionLoad === load) note(error.message || '卡片加载失败，可再次切换。')
    } finally {
      if (inspectionLoad === load) {
        cancelInspectionLoad()
        cueInspectionClass()
        scheduleInspectionPreloads()
      }
    }
  }
  async function returnFromInspection() {
    if (p.v !== 'inspect') return
    const source = p.inspectSource
    const { kind, view, series, entries, index } = source
    if (kind === 'reveal' && p.compact) p.revealIndex = entries[index]
    if (kind === 'binder' && p.compact) p.exhibitIndex = Math.max(0, p.exhibitIds.indexOf(entries[index]))
    if (['catalog', 'bag', 'tray'].includes(kind)) {
      // Inspection can start while the drawer is still leaving. Finish that
      // exit before restoring its cached page, including a quick Back tap.
      if (closePromise) await closePromise
      if (disposed || p.v !== 'inspect' || p.inspectSource !== source) return
      if (kind === 'catalog') void loadCatalog(series)
      else openSheet(kind)
      // Keep the inspection underneath until the drawer is opaque. Rebuilding
      // the bright gallery first flashes it through the drawer's first frame.
      await Promise.allSettled(dialog.getAnimations().map(animation => animation.finished))
      if (disposed || p.v !== 'inspect' || p.inspectSource !== source) return
    }
    navigate(view === 'fight' ? 'arena' : view)
  }
  function tear() {
    return openPack(stagedPack(p), true)
  }
  async function openPack(pack, animateTear = false) {
    const from = p.v
    if (!pack) return
    const response = await call('/packs/open', { packId: pack.id })
    if (disposed) return
    if (animateTear) await stage.tearPack(response.cards)
    if (disposed) return
    p.series = pack.seriesId
    p.opened = response.cards
    p.revealedSlots = []
    p.revealIndex = null
    setState(response.state)
    if (p.v === from) {
      const focused = document.activeElement?.matches('[data-do="open-another"]:focus-visible')
      if (from === 'reveal') stage.clear()
      dealOnReveal = true
      navigate('reveal')
      if (!animateTear) audio.play('open')
      // Keep the input guard until the first reveal frame can be drawn.
      if (stage.compiling) await stage.compiling
      if (focused) $('showcase').focus({ preventScroll: true })
    }
  }
  const overlay = window.HoloStage.createRevealOverlay($('reveal-layer'), card => {
    if (!touchStage.matches || p.v === 'inspect') return cardArtwork(card)
    return window.HoloStage.smallArtwork(cardArtwork({ ...card, previewUrl: undefined }))
  })
  function setupReveal() {
    const sounds = new Map()
    const panFor = tr => tr.manual || p.compact ? 0 : window.HoloAudio.slotPan(tr.index, p.opened.length)
    return new window.HoloStage.PackRevealChoreographer({
      flip(tr, snap) {
        if (!tr.manual) stage.turnSlot(tr.index,snap,tr.ordinaryFlip && !tr.card.overflowDust && !tr.card.drawnIsFoil)
        if (!snap && !tr.manual) audio.playCardMaterialFoley(tr.card.rarity, tr.hasFoil, 'reveal', panFor(tr))
        if (!snap && !tr.manual && window.HoloStage.isNewReveal(tr.card)) {
          p.foilPresentation.newSlots.add(tr.index)
          $('stage-tools').innerHTML = stageTools(p)
        }
      },
      phase(tr,name,timeScale,elapsed) {
        // Choreography time is independent of loudness, including compact reveals.
        const scale = tr.multiCard ? 0.85 : 1
        overlay.mount(tr,name)
        const now=performance.now()
        if (name==='new' && tr.compact && sounds.has(name)) return
        if (name==='new' && now-(sounds.get(name) ?? -Infinity)<45) return
        sounds.set(name,now)
        const pan = panFor(tr)
        if(name==='new') audio.playNewRevealStinger(scale,pan,elapsed)
        if(name==='cutin') audio.playCutInStinger(scale,pan,timeScale,elapsed)
        if(name==='double') audio.playDoubleRevealStinger(tr.card.newBreakLevel,tr.card.isMaxBreakNow,scale,pan,timeScale,elapsed)
        if(name==='foil') audio.playFoilCoatingStinger(scale,pan,timeScale,elapsed)
        if(name==='ascend') {
          const level=tr.card.newBreakLevel
          audio.playLimitBreakStinger(level,level===5,scale,pan,timeScale,elapsed)
        }
      },
      frame(tr,f) {
        stage.revealFrame(tr.index,f)
        overlay.paint(tr,f,stage.location(tr.index))
        if (tr.card !== p.foilPresentation?.card) return
        const changed = p.foilPresentation.showFoil !== f.showFoil
        Object.assign(p.foilPresentation,f)
        if (changed) panel()
        else for(const el of document.querySelectorAll('[data-card-stat]')) el.textContent=f[el.dataset.cardStat]
      },
      settle(tr, skip) {
        overlay.clear(tr.index)
        stage.revealFrame(tr.index,null)
        if (tr.manual) p.inspectResult = tr.card
        else if (!skip) {
          p.foilPresentation.pendingSlots.delete(tr.index)
          if (p.foilPresentation.card === tr.card) {
            p.foilPresentation.card = null
            panel()
          } else $('stage-tools').innerHTML = stageTools(p)
        }
      },
      done(skipped) {
        const focused=document.activeElement?.matches('#primary-dock button:focus-visible')
        p.foilPresentation=null
        sounds.clear()
        if (skipped) audio.stopPackPresentation()
        panel()
        if (deferredStage && !disposed) { deferredStage=false; showStage() }
        if(focused) $('primary-dock').querySelector('button')?.focus({preventScroll:true})
        flushAchievementBanners()
      },
    })
  }
  function playReveal(entries, options) {
    const c=entries.at(-1).card
    const keyboard=document.activeElement?.matches('#primary-dock button:focus-visible')
    p.foilPresentation ??= {pendingSlots:new Set(), newSlots:new Set()}
    for (const entry of entries) p.foilPresentation.pendingSlots.add(entry.index)
    const showFoil=Boolean(c.isFoil && !window.HoloStage.isFoilReveal(c))
    Object.assign(p.foilPresentation,{card:c,sweep:Number(showFoil),showFoil,atk:c.statStages.beforeAtk,hp:c.statStages.beforeHp})
    panel()
    if(keyboard) $('primary-dock').querySelector('button')?.focus({preventScroll:true})
    revealShow.play(entries,{...options,reduced:false})
  }
  function revealSlot(index) {
    if (working || dialog.open || p.v !== 'reveal' || (p.compact && p.foilPresentation) || !p.opened[index] || p.revealedSlots.includes(index)) return false
    p.revealedSlots.push(index)
    p.revealIndex = index
    playReveal([{ card: p.opened[index], index }], { append: true, multiCard: p.opened.length > 1 })
    return true
  }
  function revealNext() {
    if (working || dialog.open || p.v !== 'reveal') return
    if (skipCompactReveal()) return
    const index = p.opened.findIndex((_, i) => !p.revealedSlots.includes(i))
    if (index >= 0) revealSlot(index)
  }
  function skipCompactReveal() {
    if (p.v !== 'reveal' || !p.compact || !p.foilPresentation) return false
    // Settle this card before starting the next so old effects and sound cues
    // cannot clear the new reveal. The final slot stays on its result face.
    revealShow.finish()
    revealNext()
    return true
  }
  function skillEffect(card) {
    return card?.skillEffect || (card && p.s.cards.find(c => c.id === card.id)?.skillEffect)
  }
  function combatLogEntry({ text, type, actor, target, lineage, awakening, awakeningProgress }) {
    const entry = document.createElement('p')
    const fighters = p.battle.fighters
    const source = fighters.find(f => f.key === actor)
    const receiver = fighters.find(f => f.key === target)
    // Dodge lines name the target before the attacker; misfires name the attacker first.
    const ordered = type === 'dodge' && !text.includes('[打偏!]') ? [receiver, source] : [source, receiver]
    const names = [...new Set(fighters.map(f => f.name).filter(Boolean))].sort((a, b) => b.length - a.length)
    const namePattern = names.length ? new RegExp(names.map(name => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g') : null
    const mentions = new Map()
    function appendNames(part) {
      if (!namePattern) { entry.append(part); return }
      let cursor = 0
      for (const match of part.matchAll(namePattern)) {
        entry.append(part.slice(cursor, match.index))
        const candidates = fighters.filter(f => f.name === match[0])
        const occurrence = mentions.get(match[0]) || 0
        mentions.set(match[0], occurrence + 1)
        const participants = ordered.filter((f, i, all) => f?.name === match[0] && all.indexOf(f) === i)
        const fighter = candidates.length === 1 ? candidates[0] : participants[Math.min(occurrence, participants.length - 1)]
        const mark = document.createElement('span')
        mark.className = 'log-name'
        if (fighter?.side) {
          mark.dataset.side = fighter.side
          mark.title = fighter.side === 'player' ? '我方' : '敌方'
        }
        mark.textContent = match[0]
        entry.append(mark)
        cursor = match.index + match[0].length
      }
      entry.append(part.slice(cursor))
    }
    // Hide foil and curse class labels in both current and archived reports.
    const reportText = text
      .replace(/✦\s*|\[(?:厄咒|咒缚)\]\s*/g, '')
      .replace(/ [−-]0（奥术回响）(?=，退场！$|。$|$)/, '')
    const parts = reportText.split(/([−-]\d+|\d+\s*点伤害|（奥术回响）|「[^」]+」|\[合体奥义\] [^，。\s]+|\[[^\[\]\n]+\])/g)
    for (const part of parts) {
      const isCasterEcho = part === '（奥术回响）'
      if (isCasterEcho || part.startsWith('「') || part.startsWith('[合体奥义]')) {
        const name = part.slice(1, -1)
        const isAwakening = !isCasterEcho && name === awakening?.name
        let effect
        if (isCasterEcho) effect = `魔导职阶效果。${casterEchoDescription}`
        else if (isAwakening) effect = awakening.detail
        else if (part.startsWith('[合体奥义]')) effect = burstHelp(lineage, p.battle)
        else effect = skillEffect(
          fighters.find(f => f.key === actor && f.skillName === name) || fighters.find(f => f.skillName === name))
        const mark = document.createElement(effect ? 'button' : 'em')
        if (effect) {
          mark.type = 'button'
          mark.className = 'log-skill'
          mark.dataset.effect = effect
        }
        if (isAwakening) mark.classList.add('log-awakening')
        mark.textContent = part
        entry.append(mark)
      } else if (part.startsWith('[') && part.endsWith(']') && part !== '[技能]' && part !== '[打偏!]') {
        const mark = document.createElement('em')
        mark.className = 'log-status'
        mark.textContent = part
        entry.append(mark)
      } else if (/^[−-]?\d/.test(part)) {
        const mark = document.createElement('strong')
        mark.textContent = part
        entry.append(mark)
      } else appendNames(part)
    }
    if (awakeningProgress) entry.append(' ' + awakeningMilestone(awakeningProgress))
    entry.dataset.type = type
    return entry
  }
  function isCombatLogAtEnd(log) {
    return log.scrollHeight - log.clientHeight - log.scrollTop <= 1
  }
  function appendCombatLog(log, entry) {
    const follow = isCombatLogAtEnd(log)
    log.append(entry)
    if (follow) log.scrollTop = log.scrollHeight
  }
  function log(event) {
    const combatLog = $('combat-log')
    if (!combatLog || !event.text) return
    const entry = combatLogEntry(event)
    appendCombatLog(combatLog, entry)
    const report = $('sheet-combat-log')
    if (report) appendCombatLog(report, entry.cloneNode(true))
  }
  function finishHealthAnimations() {
    for (const finish of activeHealthAnimations) finish()
  }
  function positionArenaOverlays(cardFoot, healthAnchor, stageWidth, stageHeight) {
    positionHealthBars(healthAnchor, stageWidth, stageHeight)
    const key = impactBadge?.dataset.fighter
    if (!key) return
    const hasEcho = impactBadge.hasAttribute('data-echo')
    const anchor = p.phonePortrait || hasEcho ? healthAnchor(key) : null
    const foot = cardFoot(key) ?? anchor
    if (!foot) return
    // Place damage on the contact frame; later frames only reposition the health bars.
    if (impactBadge.hasAttribute('data-damage') || hasEcho) delete impactBadge.dataset.fighter
    if (hasEcho) {
      const echo = impactBadge.querySelector('.impact-echo')
      const bounds = anchor?.silhouette
      const width = anchor?.width ?? Math.min(stageWidth * .45, stageHeight * .35)
      const centerX = anchor?.x ?? foot.x
      const left = bounds?.left ?? centerX - width / 2
      const right = bounds?.right ?? centerX + width / 2
      const centerY = bounds ? (bounds.top + bounds.bottom) / 2 : foot.y - width * .65
      const stagger = Math.max(28, Math.min(55, (right - left) * .2))
      const mainWidth = impactBadge.offsetWidth
      const mainHeight = impactBadge.offsetHeight
      const echoWidth = echo.offsetWidth
      const echoHeight = echo.offsetHeight
      const mainX = Math.max(mainWidth / 2 + 8, Math.min(stageWidth - mainWidth / 2 - 8, left + 16))
      const mainBottom = Math.max(mainHeight + 6, Math.min(stageHeight - 6, centerY - stagger + mainHeight / 2))
      const echoX = Math.max(echoWidth / 2 + 14, Math.min(stageWidth - echoWidth / 2 - 14, right - 16))
      const echoY = Math.max(echoHeight / 2 + 6, Math.min(stageHeight - echoHeight / 2 - 6, centerY + stagger))
      impactBadge.style.left = `${mainX}px`
      impactBadge.style.top = `${mainBottom}px`
      // The echo shares the main badge's fade, so position it relative to that badge.
      echo.style.left = `${echoX - mainX + mainWidth / 2}px`
      echo.style.top = `${echoY - mainBottom + mainHeight}px`
      return
    }
    if (p.phonePortrait) {
      const bounds = anchor?.silhouette
      const halfWidth = impactBadge.offsetWidth / 2
      const height = impactBadge.offsetHeight
      const left = bounds?.left ?? foot.x - (anchor?.width ?? stageWidth * .5) / 2
      const centerY = bounds ? (bounds.top + bounds.bottom) / 2 : foot.y - (anchor?.width ?? stageWidth * .5) * .65
      impactBadge.style.left = `${Math.max(halfWidth + 8, Math.min(stageWidth - halfWidth - 8, left + 8))}px`
      impactBadge.style.top = `${Math.max(height + 6, Math.min(stageHeight - 6, centerY + height / 2))}px`
      return
    }
    const teamLane = p.phonePortrait && p.battle.mode !== 'royale'
    const margin = impactBadge.offsetWidth / 2 + (teamLane ? 12 : 6)
    const x = teamLane ? (impactBadge.dataset.side === 'player' ? margin : stageWidth - margin)
      : Math.max(margin, Math.min(stageWidth - margin, foot.x))
    const meter = teamLane && healthLayer?.querySelector(`[data-fighter="${CSS.escape(key)}"]:not([hidden])`)
    const height = impactBadge.offsetHeight
    let bottom = foot.y
    if (meter) {
      const above = meter.offsetTop - 8
      const below = meter.offsetTop + meter.offsetHeight + 8 + height
      const preferBelow = impactBadge.dataset.side === 'player'
      bottom = (preferBelow && below <= stageHeight - 6) || above < height ? below : above
    }
    const y = Math.max(height, Math.min(stageHeight - 6, bottom))
    impactBadge.style.left = `${x}px`
    impactBadge.style.top = `${y}px`
  }
  // Cut out cards passing in front of the plaque or a meter without rasterizing the text.
  function maskBehindCards(element, silhouettes, depth, left, top, width, height, ownCard) {
    const path = silhouettes.filter(card => card !== ownCard && card.depth > depth &&
      card.right > left && card.left < left + width && card.bottom > top && card.top < top + height)
      .map(({ corners }) => {
        const [[ax, ay], [bx, by], [cx, cy]] = corners
        // Give all mask holes the same winding so their overlap stays occluded.
        const points = (bx - ax) * (cy - ay) < (by - ay) * (cx - ax) ? [...corners].reverse() : corners
        return 'M' + points.map(([x, y]) => `${(x - left) / width} ${(y - top) / height}`).join('L') + 'Z'
      }).join('')
    if (path || element.style.maskImage) {
      const mask = element.querySelector('mask')
      mask.lastElementChild.setAttribute('d', path)
      element.style.maskImage = path ? `url(#${mask.id})` : ''
    }
  }
  function positionHealthBars(anchorFor, stageWidth, stageHeight) {
    if (!healthLayer && !arenaMatchup) return
    const bars = healthLayer
      ? Array.from(healthLayer.children, bar => ({ bar, anchor: anchorFor(bar.dataset.fighter) }))
      : p.battleSlots.map(slot => ({ anchor: anchorFor(slot.f.key) }))
    const layeredTeam = p.phonePortrait && window.HoloStage.isTeamMode(p.battle?.mode)
    const silhouettes = layeredTeam ? [] : bars.flatMap(({ anchor }) => anchor?.silhouette ? [anchor.silhouette] : [])
    if (arenaMatchup) {
      const badge = arenaMatchup
      maskBehindCards(badge, silhouettes, .14, badge.offsetLeft, badge.offsetTop, badge.offsetWidth, badge.offsetHeight)
    }
    if (!healthLayer) return
    const meterStyle = getComputedStyle(healthLayer)
    const meterHeight = parseFloat(meterStyle.getPropertyValue('--meter-height'))
    const meterScale = parseFloat(meterStyle.getPropertyValue('--meter-scale'))
    for (const { bar, anchor } of bars) {
      bar.hidden = !anchor
      if (!anchor) continue
      const width = Math.min(stageWidth - 12, Math.max(p.phonePortrait ? 43 : 12, Math.round(anchor.width * .9 * meterScale)))
      const margin = width / 2 + 6
      const center = Math.round(Math.max(margin, Math.min(stageWidth - margin, anchor.x)))
      const left = center - width / 2
      const top = Math.max(2, Math.min(stageHeight - meterHeight - 2, Math.round(anchor.y) + 2))
      bar.style.left = center + 'px'
      bar.style.top = top + 'px'
      bar.style.width = width + 'px'

      // Overlapping phone team slots keep their meters readable above the cards.
      const showInFront = p.phonePortrait && (bar.dataset.role === '目标' || bar.dataset.role === '退场')
      maskBehindCards(bar, showInFront ? [] : silhouettes, anchor.depth, left, top, width, meterHeight, anchor.silhouette)
    }
    healthLayer.toggleAttribute('data-ready', true)
  }
  function showFighterHealth(bar, slot, animate) {
    const { hp, f, shield } = slot
    const change = animate ? slot.change : 0
    const count = bar.querySelector('.health-count strong')
    const draw = value => {
      count.textContent = value
    }
    bar.style.setProperty('--health-ratio', hp / f.hp)
    bar.style.setProperty('--shield-ratio', Math.min(1, (shield || 0) / f.hp))
    const ward = bar.querySelector('.health-shield')
    ward.textContent = shield > 0 ? '盾 ' + shield : ''
    const gain = change > 0
    bar.dataset.change = change ? (gain ? 'gain' : 'loss') : ''
    bar.querySelector('.health-delta').textContent = change ? (gain ? '+' : '−') + Math.abs(change) : ''
    bar.setAttribute('aria-valuenow', hp)
    bar.setAttribute('aria-valuetext', `${hp} / ${f.hp}` + (change ? `，${gain ? '恢复' : '损失'} ${Math.abs(change)}` : '') + (shield ? `，护盾 ${shield}` : ''))
    if (!animate || !change || (p.phonePortrait && hp === 0)) {
      draw(hp)
      return
    }

    const speed = currentStrike?.speed ?? p.speed
    const duration = Math.min(540 / speed, (currentStrike?.duration ?? 330 / speed) * .56)
    const trail = !gain && bar.querySelector('.health-trail').animate([
      { transform: `scaleX(${(hp-change)/f.hp})`, offset: 0 },
      { transform: `scaleX(${(hp-change)/f.hp})`, offset: .28 },
      { transform: `scaleX(${hp/f.hp})` },
    ], { duration, easing: 'ease-out' })
    const shake = !gain && bar.animate([
      { transform: 'translate(0)' }, { transform: 'translate(-6px, 2px)' },
      { transform: 'translate(5px, -2px)' }, { transform: 'translate(-4px, 1px)' },
      { transform: 'translate(3px, -1px)' }, { transform: 'translate(-1px, 0)' },
      { transform: 'translate(0)' },
    ], { duration: Math.min(duration, 330 / speed) })
    const previous = hp - change
    draw(p.phonePortrait ? hp : previous)
    const start = performance.now()
    let frame
    function finish() {
      cancelAnimationFrame(frame)
      draw(hp)
      if (shake) shake.cancel()
      if (trail) trail.cancel()
      activeHealthAnimations.delete(finish)
    }
    function tick(now) {
      const progress = Math.max(0, (now - start) / duration)
      if (progress >= 1) {
        finish()
        return
      }
      if (!p.phonePortrait) draw(previous + Math.trunc(change * progress * (2 - progress)))
      frame = requestAnimationFrame(tick)
    }
    activeHealthAnimations.add(finish)
    frame = requestAnimationFrame(tick)
  }
  function matchupPair(actor, target) {
    if (actor !== target) return [actor.f.key, target.f.key]
    // A self cast has one recipient, but the board still shows two fighters.
    const rivals = p.battleSlots.filter(slot => slot !== actor &&
      (p.battle.mode === 'royale' || slot.f.side !== actor.f.side))
    const previous = rivals.find(slot => slot.hp > 0 && p.matchupPair.includes(slot.f.key))
    const rival = previous ?? rivals.find(slot => slot.hp > 0) ?? rivals.find(slot => p.matchupPair.includes(slot.f.key)) ?? rivals[0]
    return [actor.f.key, rival.f.key]
  }
  function paintMatchup(event, presentation = event, replacement = null) {
    finishHealthAnimations()
    if (event?.awakening) {
      const awakened = p.battleSlots.find(slot => slot.f.key === event.actor)
      awakened.awakening = { ...event.awakening, remaining: 3, tint: event.tint }
    }
    if (event?.awakeningProgress) {
      const progress = event.awakeningProgress
      const awakened = p.battleSlots.find(slot => slot.f.key === progress.actor)
      if (awakened.awakening) awakened.awakening.remaining = progress.remaining
    }
    const [actorSlot, targetSlot] = p.matchupPair.map(key => p.battleSlots.find(slot => slot.f.key === key))
    for (const bar of $('fight-health').children) {
      const key = bar.dataset.fighter
      const slot = p.battleSlots.find(entry => entry.f.key === key)
      bar.toggleAttribute('data-engaged', p.matchupPair.includes(key))
      const shattered = event?.shieldBreaks?.has(key)
      const affected = event && (key === event.actor || key === event.target || shattered)
      if (affected) {
        const isTarget = key === event.target
        const hp = (isTarget ? event.hp : key === event.actor ? event.actorHp : undefined) ?? slot.hp
        slot.shield = shattered ? 0 : (isTarget ? event.shield : event.actorShield) ?? slot.shield
        slot.change = hp - slot.hp
        slot.hp = hp
      }
      showFighterHealth(bar, slot, affected)
      if (p.phonePortrait) {
        const role = key === replacement ? '补位'
          : key === presentation?.actor ? '出招'
          : key === presentation?.target ? (event?.ko ? '退场' : event?.type === 'dodge' ? '闪避' : '目标') : ''
        bar.dataset.role = role
        bar.querySelector('.health-role').textContent = ['出招', '目标'].includes(role) ? '' : role
      }
      const badge = bar.querySelector('.awakening-badge')
      const awakening = slot.awakening
      badge.hidden = !awakening?.remaining || !slot.hp
      if (!badge.hidden) {
        const remaining = awakening.remaining
        const strength = ['⅓', '⅔', '全效'][remaining - 1]
        badge.textContent = `绝境 · 1v${remaining}`
        badge.dataset.effect = `${awakening.name}｜持续数值 ${strength}\n起始效果｜${awakening.detail}`
        badge.style.setProperty('--awakening-tint', awakening.tint)
      }
      bar.toggleAttribute('data-defeated', slot.hp === 0)
    }
    const badge = $('matchup')
    if (!badge) return
    const vertical = p.phonePortrait
    const info = window.HoloStage.matchup(actorSlot, targetSlot, vertical)
    const title = badge.querySelector('b')
    const detail = badge.querySelector('span')
    if (title.textContent === info.top && detail.textContent === info.bottom) return
    title.textContent = info.top
    detail.textContent = info.bottom
    badge.classList.toggle('has-advantage', Boolean(info.active))
    {
      badge.getAnimations().forEach(animation => animation.cancel())
      badge.animate([{ opacity: 0.65 }, { opacity: 1 }], { duration: 300 })
    }
  }
  function setCastDetails(html) {
    // The skill details can change the log's visible height.
    const following = [$('combat-log'), $('sheet-combat-log')]
      .filter(log => log && isCombatLogAtEnd(log))
    for (const footer of document.querySelectorAll('.cast-details')) {
      footer.innerHTML = html
      footer.hidden = !html
      footer.scrollTop = 0
      if (html && p.phonePortrait && true) {
        footer.getAnimations().forEach(animation => animation.cancel())
        footer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 })
      }
    }
    for (const log of following) log.scrollTop = log.scrollHeight
  }
  function clearCutIn() {
    const strip = $('skill-cutin')
    strip.hidden = true
    strip.replaceChildren()
    $('card-cast-notes').replaceChildren()
    const presentation = $('cast-presentation')
    presentation.hidden = true
    if (presentation.classList.contains('is-awakening')) {
      presentation.classList.remove('is-awakening')
      dockCastPresentation(presentation)
    }
    $('awakening-spotlight').hidden = true
  }
  function awakeningFocusLines(canvas, tint) {
    const ctx = canvas.getContext('2d')
    if (!ctx) return () => {}
    const grain = n => {
      const value = Math.sin(n * 39.31 + .27) * 4375
      return value - Math.floor(value)
    }
    const rays = Array.from({ length: 46 }, (_, i) => {
      const angle = (i + (grain(i) - .5) * .78) * 2 * Math.PI / 46
      return Array.from({ length: i % 3 ? 2 : 3 }, (_, j) => {
        const seed = i * 3 + j
        const heading = angle + [0, .018, -.014][j]
        return { dx: Math.cos(heading), dy: Math.sin(heading), phase: grain(seed + 300) * 2 * Math.PI,
          length: j ? .28 + grain(seed + 160) * .59 : .55 + grain(seed + 160) * .37,
          weight: j ? .42 + grain(seed + 425) * .85 : 1.2 + grain(seed + 425) ** 2 * 3.4,
          faint: j !== 0, accent: j === 0 && i % 7 === 0 }
      })
    }).flat()
    return (width, height, x, y, frame) => {
      const scale = Math.min(devicePixelRatio || 1, 1.5)
      const w = Math.round(width * scale), h = Math.round(height * scale)
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      ctx.clearRect(0, 0, width, height)
      const travel = frame.t * 16 + frame.castProgress * 3
      const lineScale = Math.min(1.2, Math.max(.55, width / 740))
      const gapWidth = Math.min(184, width * .25), gapHeight = Math.min(144, height * .23)
      for (const ray of rays) {
        const { dx, dy } = ray
        const reach = Math.min(dx ? (dx > 0 ? width - x : -x) / dx : Infinity,
          dy ? (dy > 0 ? height - y : -y) / dy : Infinity)
        const gap = 1 / Math.hypot(dx / gapWidth, dy / gapHeight)
        if (reach - gap < 10) continue
        const pulse = Math.sin(travel + ray.phase)
        const tip = reach - (reach - gap) * (ray.length + pulse * .075)
        const weight = Math.max(.63, ray.weight * lineScale * (1 + pulse * .18))
        const point = tip + Math.min(4, (reach - tip) * .35)
        const pointWidth = Math.min(.53, weight * .72)
        // The roots stay beyond the crop even when the tip or line thickness moves.
        const root = reach + 20
        ctx.fillStyle = ray.accent ? tint : '#fff7ed'
        ctx.globalAlpha = (ray.faint ? .43 : ray.accent ? .68 : .84) * (1 + pulse * .12)
        ctx.beginPath()
        ctx.moveTo(x + dx * tip, y + dy * tip)
        ctx.lineTo(x + dx * point - dy * pointWidth, y + dy * point + dx * pointWidth)
        ctx.lineTo(x + dx * root - dy * weight, y + dy * root + dx * weight)
        ctx.lineTo(x + dx * root + dy * weight, y + dy * root - dx * weight)
        ctx.lineTo(x + dx * point + dy * pointWidth, y + dy * point - dx * pointWidth)
        ctx.fill()
      }
    }
  }
  function awakeningEdgeDots(canvas, tint) {
    const ctx = canvas.getContext('2d')
    if (!ctx) return () => {}
    let lastWidth = 0, lastHeight = 0
    return () => {
      const width = canvas.clientWidth, height = canvas.clientHeight
      if (!width || !height || (width === lastWidth && height === lastHeight)) return
      lastWidth = width
      lastHeight = height
      const scale = Math.min(devicePixelRatio || 1, 2)
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      const ink = getComputedStyle(canvas).getPropertyValue('--tcg-ink').trim()
      const phone = p.phonePortrait
      const step = phone ? 6 : width < 300 ? 7 : 9
      const band = width * (phone ? .18 : .29)
      const maxRadius = phone ? 1.5 : step * .43
      const cornerSpread = phone ? width * .47 : 0
      for (let row = 0, y = step / 2; y < height + step / 2; row++, y += step) {
        // Follow the slope of the portrait's jagged crop, which clips the outer dots.
        const progress = y / height
        const rightEdge = width * (1 - .24 * progress)
        const leftBand = band + cornerSpread * Math.max(0, progress - .58)
        const rightBand = band + cornerSpread * Math.max(0, .42 - progress)
        for (let x = (row % 2) * step / 2; x < width + step / 2; x += step) {
          const distance = Math.min(x / leftBand, Math.abs(rightEdge - x) / rightBand)
          if (distance >= 1) continue
          const radius = maxRadius * (1 - distance) ** 1.35
          if (radius < .45) continue
          ctx.fillStyle = tint
          ctx.globalAlpha = .78
          ctx.beginPath()
          ctx.arc(x + radius * .29, y + radius * .29, radius, 0, Math.PI * 2)
          ctx.fill()
          ctx.fillStyle = ink
          ctx.globalAlpha = .84
          ctx.beginPath()
          ctx.arc(x, y, radius, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }
  }
  async function prepareCutInArt(card, { portraitOnly = false } = {}) {
    const artwork = card.cutInArt || card.awakeningArt || {
      generated: card.artStatus === 'ready' ? card : null,
      expression: card.expressionPortrait || (!card.fallbackPortrait && card.artStatus !== 'ready' ? card.cutoutUrl : ''),
      character: card.characterPortrait || card.fallbackPortrait,
    }
    const generated = artwork.generated
    const layered = generated?.artLayout === 'layered'
    let generatedUrl = layered ? generated.sceneSubjectUrl : generated?.artUrl
    if (portraitOnly) {
      generatedUrl = card.rarity === 'SSR' ? generated?.artUrl : generated?.sceneSubjectUrl || generated?.cutoutUrl ||
        (generated?.artLayout === 'cutout' ? generated.artUrl : '')
    }
    const sources = [
      ['generated', generatedUrl],
      ['expression', artwork.expression],
      ['character', artwork.character],
      ['series', card.seriesArt || `./assets/series-${(card.seriesId - 1) % 4 + 1}.webp`],
    ]
    const attempted = new Set()
    const compact = p.compact
    async function load(source) {
      if (!source) return
      const thumbnail = compact && window.HoloStage.smallArtwork(source, true)
      for (const url of [thumbnail, source]) {
        if (!url || attempted.has(url)) continue
        attempted.add(url)
        const image = new Image()
        image.alt = ''
        image.src = url
        try {
          await image.decode()
          return image
        } catch { /* Try the original URL or continue to the next source. */ }
      }
    }
    for (const [type, source] of sources) {
      const image = await load(source)
      if (!image) continue
      const scene = !portraitOnly && type === 'generated' && layered ? await load(generated.artUrl) : null
      const subject = type === 'expression' || type === 'character' ||
        type === 'generated' && (layered || generated.artLayout === 'cutout')
      return { type, image, scene, subject }
    }
  }
  function paintCutInArt(panel, slot) {
    const portrait = panel.querySelector('.cutin-portrait')
    slot.cutInArt ??= prepareCutInArt(slot.f)
    void slot.cutInArt.then(art => {
      if (!art || !portrait.isConnected) return
      portrait.dataset.art = art.type
      portrait.toggleAttribute('data-subject', art.subject)
      if (art.scene) {
        const scene = art.scene.cloneNode()
        scene.className = 'cutin-scene'
        portrait.append(scene)
      }
      const image = art.image.cloneNode()
      image.className = 'cutin-art'
      portrait.append(image)
    })
  }
  function showAwakening(event, card) {
    clearCutIn()
    const strip = $('skill-cutin')
    const spotlight = $('awakening-spotlight')
    const presentation = $('cast-presentation')
    const awakening = event.awakening
    strip.classList.remove('combined', 'opposed')
    strip.innerHTML = skillCutIn(card, awakening.title, awakening)
    const panel = strip.firstElementChild
    const portrait = panel.querySelector('.cutin-portrait')
    const slot = p.battleSlots.find(({ f }) => f.key === card.key)
    paintCutInArt(panel, slot)
    const direction = card.side === 'player' ? 1 : -1
    const drawFocusLines = awakeningFocusLines(spotlight.querySelector('canvas'), event.tint)
    const drawEdgeDots = awakeningEdgeDots(portrait.querySelector('canvas'), event.tint)
    panel.style.setProperty('--awakening-tint', event.tint)
    panel.style.setProperty('--awakening-edge', event.edgeTint)
    spotlight.style.setProperty('--awakening-tint', event.tint)
    presentation.classList.add('is-awakening')
    game.append(presentation)
    spotlight.hidden = false
    spotlight.style.setProperty('--awake-shade', 0)
    setCastDetails(`<div><strong>${escape(awakening.title)}</strong><small>${escape(card.name)}</small><p>${formatSkillEffect(awakening.detail || awakening.traits)}</p></div>`)
    return (frame, cardFoot) => {
      const onScreen = frame.castEnter > 0 && frame.castExit < 1
      strip.hidden = presentation.hidden = !onScreen
      if (onScreen) drawEdgeDots()
      spotlight.hidden = frame.after === 1
      {
        const stage = spotlight.parentElement
        const foot = cardFoot?.(card.key)
        const width = stage.clientWidth, height = stage.clientHeight
        const x = Math.max(20, Math.min(width - 20, foot?.x ?? width * (direction > 0 ? .30 : .70)))
        const y = Math.max(30, Math.min(height - 30, foot ? foot.y - height * .20 : height * .45))
        spotlight.style.setProperty('--awake-x', `${x}px`)
        spotlight.style.setProperty('--awake-y', `${y}px`)
        const shade = Math.min(1, frame.t * 23) * (1 - frame.after)
        spotlight.style.setProperty('--awake-shade', shade)
        if (shade > 0 && width && height) {
          drawFocusLines(width, height, x, y, frame)
        }
        spotlight.style.setProperty('--awake-wave', frame.after)
        if (!onScreen) return
        const enter = (1 - frame.castEnter) ** 4
        const exit = frame.castExit ** 2
        panel.style.transform = `translate(${direction * 110 * (exit - enter)}%, ${17 * (exit - enter)}%)`
        panel.style.opacity = Math.min(1, frame.castEnter * 5) * (1 - frame.castExit)
        const slam = Math.min(1, frame.castEnter / .78)
        const anticipation = (1 - slam) ** 3
        const kick = frame.castEnter < .88 ? 0 : Math.sin(frame.castDrift * 33) * (1 - Math.min(1, frame.castDrift * 8))
        portrait.style.setProperty('--portrait-x', `${direction * (-36 * anticipation + 4 * kick)}%`)
        portrait.style.setProperty('--portrait-angle', `${direction * (-8 * anticipation + 2 * kick)}deg`)
        portrait.style.setProperty('--portrait-scale', 1 + .32 * Math.sin(Math.PI * slam) + .055 * kick)
        portrait.style.setProperty('--portrait-ink', Math.max(0, 1 - Math.abs(slam - .67) * 5))
        panel.style.setProperty('--awake-flow', `${direction * 82 * frame.castProgress}%`)
      }
    }
  }
  function showCutIn(event) {
    clearCutIn()
    const strip = $('skill-cutin')
    const cards = new Map(p.battleSlots.map(({ f }) => [f.key, f]))
    const casts = (event.casts || []).filter(cast => cards.has(cast.actor))
    if (event.type === 'assist') {
      casts.push({ actor: event.actor, title: event.ward ? '加油!' : '揍她!', assist: true })
    }
    if (!casts.length) return
    const pair = p.matchupPair.map(key => p.battleSlots.find(slot => slot.f.key === key))
    const [left] = [...pair].sort((a,b) => a.x-b.x || a.y-b.y)
    const ordered = [...casts].sort((a,b) => Number(b.actor === left.f.key) - Number(a.actor === left.f.key))
    strip.innerHTML = ordered.map(cast => skillCutIn(cards.get(cast.actor), cast.title)).join('')
    const panels = Array.from(strip.children)
    panels.forEach((panel, i) => {
      const cast = ordered[i]
      const onLeft = cast.assist ? cards.get(cast.actor).side === 'player' : cast.actor === left.f.key
      panel.dataset.edge = onLeft ? 'left' : 'right'
      paintCutInArt(panel, p.battleSlots.find(({ f }) => f.key === cast.actor))
    })
    // Portrait keeps the complete PC cut-in, clipped to the caster's own half.
    if (p.phonePortrait) {
      for (const side of ['enemy', 'player']) {
        const half = document.createElement('div')
        half.className = 'cutin-half'
        half.dataset.side = side
        panels.forEach((panel, i) => {
          if (cards.get(ordered[i].actor).side === side) half.append(panel)
        })
        strip.append(half)
      }
    }
    const opposed = panels.length === 2 && panels[0].dataset.edge !== panels[1].dataset.edge
    strip.classList.toggle('combined', panels.length > 1)
    strip.classList.toggle('opposed', opposed)
    strip.hidden = false
    const notes = new Map()
    const layer = $('card-cast-notes')
    const details = ordered.filter(cast => !cast.assist).map(cast => {
      const card = cards.get(cast.actor)
      const burst = event.type === 'burst' && cast.actor === event.actor && cast.title !== card.skillName
      const effect = burst ? burstEffect(p.battle) : skillEffect(card)
      if (!p.phonePortrait) {
        if (!notes.has(cast.actor)) {
          const note = document.createElement('div')
          note.className = 'card-cast-note'
          note.hidden = true
          layer.append(note)
          notes.set(cast.actor, note)
        }
        const line = document.createElement('div')
        const title = document.createElement('strong')
        title.textContent = cast.title
        line.append(title)
        line.insertAdjacentHTML('beforeend', formatSkillEffect(effect))
        notes.get(cast.actor).append(line)
      }
      return `<div><strong>${escape(cast.title)}</strong><small>${escape(card.name)}</small>${effect ? `<p>${formatSkillEffect(effect)}</p>` : ''}</div>`
    })
    if (details.length) setCastDetails(details.join(''))
    $('cast-presentation').hidden = false
    // The stage clock also pauses in the background. Each counter exits toward its own opponent.
    function paint(frame, cardFoot) {
      if (frame.castExit === 1) {
        strip.hidden = true
        $('cast-presentation').hidden = true
        layer.replaceChildren()
        return
      }
      const railWidth = strip.clientWidth
      const panelWidths = panels.map(panel => panel.offsetWidth)
      const driftDistance = p.phonePortrait ? railWidth * .11 : opposed
        ? Math.min(railWidth * .035, Math.max(0, railWidth - panelWidths[0] - panelWidths[1]) * .35)
        : railWidth * .035
      for (const [i, panel] of panels.entries()) {
        const direction = panel.dataset.edge === 'left' ? 1 : -1
        // Full-width phone panels must cross the whole half, rather than fade
        // over the small remainder used by the desktop's two-column rail.
        const enter = frame.castEnter
        const entry = p.phonePortrait
          ? 1 - enter * enter * (3 - 2 * enter)
          : (1 - enter) ** 3
        const drift = frame.castDrift
        const exit = frame.castExit ** 2
        const panelWidth = panelWidths[i]
        const entryDistance = p.phonePortrait ? panelWidth + 12 : panelWidth
        const exitDistance = p.phonePortrait ? railWidth + 12 : railWidth - panelWidth
        const driftOrigin = p.phonePortrait ? -railWidth * .025 : 0
        const dx = driftOrigin - entryDistance * entry + driftDistance * drift + exitDistance * exit
        panel.style.transform = `translateX(${direction * dx}px)`
        panel.style.opacity = p.phonePortrait ? 1 : enter * (1 - frame.castExit)
      }
      let noteSpace = 0
      for (const [key, note] of notes) {
        const foot = cardFoot?.(key)
        note.hidden = !!cardFoot && !foot
        note.style.visibility = foot ? '' : 'hidden'
        noteSpace = Math.max(noteSpace, note.offsetHeight)
        if (!foot) continue
        const x = Math.max(0, Math.min(layer.clientWidth - note.offsetWidth, foot.x - note.offsetWidth / 2))
        const meter = healthLayer?.querySelector(`[data-fighter="${CSS.escape(key)}"]`)
        const belowCard = meter ? meter.offsetTop + meter.offsetHeight : foot.y
        note.style.transform = `translate(${x}px, ${belowCard + 4}px)`
      }
      if (p.compact && notes.size) $('showcase').style.setProperty('--cast-note-space', `${noteSpace + 6}px`)
    }
    paint({castEnter:0, castDrift:0, castExit:0})
    return paint
  }
  // Archived battles predate explicit activation marks. Keep consecutive parts of one cast together.
  function legacyCasts(events, index, card) {
    const e = events[index]
    if (e.type === 'burst') return [{actor:e.actor, title:'合体奥义'}]
    const title = e.text?.match(/\[技能\]\s*「([^」]+)」/)?.[1] || card.skillName
    if (!(e.skillId || e.type === 'skill') || e.dotType || e.text?.includes('延时雷引爆') || !title) return []
    const previous = events[index-1]
    if (previous?.actor === e.actor && previous.turn === e.turn && (previous.skillId || previous.type === 'skill')) return []
    return [{actor:e.actor, title}]
  }
  function openingShieldBreaks(events, index) {
    const cast = events[index]
    if (cast.type !== 'skill' || cast.actor !== cast.target || !cast.text?.includes('震碎全场护盾')) return []
    // Saved reports record each broken shield immediately after this opening cast.
    const breaks = []
    for (let i = index + 1; i < events.length; i++) {
      const hit = events[i]
      if (hit.actor !== cast.actor || hit.turn !== cast.turn || hit.type !== 'skill' || hit.damage ||
        !hit.shieldBroken || !(hit.shieldBefore > 0) || hit.shield !== 0 || hit.casts?.length ||
        !hit.text?.endsWith(' 的护盾破碎。')) break
      breaks.push(hit)
    }
    return breaks
  }
  function awakeningMilestone({ remaining, kills, credited }) {
    const milestone = credited ? ['破局 · 1/3', '势如破竹 · 2/3 — 局势扳平！', '逆转 · 3/3'][kills - 1] : ''
    const power = ['绝境落幕', '绝境回落 · ⅓', '绝境回落 · ⅔'][remaining]
    return [milestone, power].filter(Boolean).join(' · ')
  }
  function impact(event, readTime, speed) {
    const badge = impactBadge
    if (!badge) return
    const source = badge.querySelector(':scope > small')
    const number = badge.querySelector(':scope > strong')
    const echo = badge.querySelector('.impact-echo')
    const echoNumber = echo.querySelector('strong')
    const showEcho = !event.quietDamage && Boolean(event.simultaneousEcho) && event.echoDamage > 0
    const mainDamage = event.simultaneousEcho ? event.normalDamage ?? event.damage : event.damage
    echo.hidden = !showEcho
    echoNumber.textContent = showEcho ? '−' + event.echoDamage : ''
    badge.toggleAttribute('data-echo', showEcho)
    const actor = p.battleSlots.find(slot => slot.f.key === event.actor)
    const labels = { assist: '羁绊援护', burst: '合体奥义', overheat: '过热压制', relay: '灵基换装', reflect: '反震',
      skip: '停手', heal: '回复', critical: '暴击', combo: '连击', poison: '中毒', burn: '灼烧', hit: '命中', dodge: '回避' }
    const bomb = event.bombRounds !== undefined
    const kind = bomb ? 'debuff' : event.ko ? 'dead' : event.shieldBroken || event.shieldBreaks ? 'shieldBroken' : event.blocked ? 'blocked' :
      event.critical ? 'critical' : event.cue === 'heal' ? 'heal' : event.type
    badge.dataset.kind = kind
    badge.toggleAttribute('data-critical', Boolean(event.critical || event.type === 'critical'))
    badge.toggleAttribute('data-damage', mainDamage > 0)
    badge.dataset.fighter = kind === 'heal' ? event.actor : event.target
    const recipient = p.battleSlots.find(slot => slot.f.key === badge.dataset.fighter).f
    badge.dataset.side = recipient.side
    const label = (event.simultaneousEcho ? event.awakening?.title : event.awakeningEffect || event.awakening?.title) ||
      (event.dotType === 'curse' ? '厄印' : bomb ? '定时炸弹' : event.dotType === 'mine' ? '延时雷' :
      event.lucky ? '奇招 · ' + actor.f.skillName : event.type === 'skill' ? actor.f.skillName || '技能' : labels[event.type]) || ''
    if (event.quietDamage) {
      const reason = event.reactiveReason || event.awakeningEffect || event.label || (event.dotType === 'burn' ? '灼烧' :
        event.dotType === 'curse' ? '厄印' : event.dotType === 'mine' ? '延时雷' : event.type === 'reflect' ? '反震' : '持续伤害')
      badge.dataset.kind = event.ko ? 'dead' : 'reactive'
      badge.toggleAttribute('data-critical', false)
      badge.toggleAttribute('data-damage', event.damage > 0)
      badge.dataset.fighter = event.target
      const recipient = p.battleSlots.find(slot => slot.f.key === event.target).f
      badge.dataset.side = recipient.side
      badge.toggleAttribute('data-skill-damage', false)
      source.textContent = reason
      number.textContent = event.damage ? '−' + event.damage : ''
      const marks = event.ko && (event.dotType || event.echoSegment) ? ['KO 退场'] : []
      if (event.absorbed) marks.push('护盾吸收 ' + event.absorbed)
      badge.querySelector('.impact-marks').replaceChildren(...marks.map(text => {
        const mark = document.createElement('span')
        mark.textContent = text
        return mark
      }))
      badge.getAnimations({ subtree: true }).forEach(animation => animation.cancel())
      const duration = event.ko ? readTime : Math.min(readTime, 700)
      badge.animate([{ opacity: 0 }, { opacity: 1, offset: .12 }, { opacity: 1, offset: .82 }, { opacity: 0 }], { duration })
      number.animate([{ scale: '.9', translate: '0 3px' }, { scale: '1', translate: '0 0' }], { duration: 180 })
        .onfinish = () => {}
      return
    }
    const skillDamage = mainDamage > 0 && Boolean(event.skillId || event.type === 'skill' || event.type === 'burst' || event.dotType || ['poison', 'burn'].includes(event.type))
    badge.toggleAttribute('data-skill-damage', skillDamage)
    const skillLabel = event.type === 'burst' ? '合体奥义' : event.dotType ? label : actor.f.skillName || label
    source.textContent = skillDamage ? `技能 · ${skillLabel || '伤害'}`
      : badge.hasAttribute('data-critical') ? '暴击！' : label === '命中' ? '' : label
    number.textContent = kind === 'heal' ? '+' + (event.healed ?? Math.max(0, actor.change)) :
      event.type === 'dodge' ? 'MISS' : mainDamage ? '−' + mainDamage + (badge.hasAttribute('data-critical') ? '!' : '') :
      event.shieldBreaks ? '全场破盾' : event.shieldBroken ? '破盾' : event.blocked ? '格挡' : ''
    const marks = []
    if (skillDamage && badge.hasAttribute('data-critical')) marks.push('暴击！')
    if (bomb) marks.push(event.bombRounds ? `剩余 ${event.bombRounds} 轮` : '即将引爆')
    if (event.ko) marks.push('KO 退场')
    if (event.awakeningProgress) marks.push(awakeningMilestone(event.awakeningProgress))
    if (p.phonePortrait && event.shieldBroken && event.absorbed) marks.push('破盾 · 吸收 ' + event.absorbed)
    else {
      if (event.shieldBroken && event.damage) marks.push('破盾')
      if (event.absorbed) marks.push('护盾吸收 ' + event.absorbed)
    }
    if (!p.phonePortrait && event.advantage !== undefined && event.advantage !== 1) marks.push(
      (event.actorClass === 'ex' || event.targetClass === 'ex' ? '厄咒增伤 ×' : event.advantage < 1 ? '受制 ×' : '克制 ×') +
      (event.advantage + (event.advantageBonus || 0)).toFixed(2))
    if (!marks.length && event.type === 'relay') marks.push(event.text)
    badge.querySelector('.impact-marks').replaceChildren(...marks.map(label => {
      const mark = document.createElement('span')
      mark.textContent = label
      return mark
    }))
    badge.getAnimations({ subtree: true }).forEach(animation => animation.cancel())
    // Keep the source label still; only the number and its ink artwork take the hit.
    // Shorten the hold without speeding up the impact animation.
    const animationReadTime = event.impactAnimationReadTime === undefined ? readTime : event.impactAnimationReadTime / speed
    const fade = Math.min(120, animationReadTime * .2) / readTime
    const frames = [
      { opacity: 1 },
      { opacity: 1, offset: fade },
      { opacity: 1, offset: 1 - fade },
      { opacity: 0 },
    ]
    {
      const critical = mainDamage > 0 && badge.hasAttribute('data-critical')
      const duration = Math.min(critical ? 340 : 200, animationReadTime * .42)
      const normalFrames = [
        { scale: '.88', translate: '0 5px', easing: 'cubic-bezier(.16,1,.3,1)' },
        { scale: '1.04', translate: '0 -1px', offset: .55, easing: 'cubic-bezier(.22,1,.36,1)' },
        { scale: '1', translate: '0 0' },
      ]
      const numberFrames = critical ? [
        { scale: '.55', translate: '0 12px', rotate: '-6deg', easing: 'cubic-bezier(.16,1,.3,1)' },
        { scale: '1.18', translate: '0 -5px', rotate: '3deg', offset: .27, easing: 'cubic-bezier(.4,0,.6,1)' },
        { scale: '.96', translate: '0 2px', rotate: '-1deg', offset: .54, easing: 'cubic-bezier(.22,1,.36,1)' },
        { scale: '1.03', translate: '0 -1px', rotate: '0deg', offset: .75 },
        { scale: '1', translate: '0 0', rotate: '0deg' },
      ] : normalFrames
      number.animate(numberFrames, { duration })
      if (showEcho) echoNumber.animate(normalFrames, { duration: Math.min(200, animationReadTime * .42) })
    }
    badge.animate(frames, { duration: readTime }).onfinish = () => { delete badge.dataset.fighter }
  }
  function updateEnergy(values) {
    Object.assign(p.energy, values)
    for (const bar of $('battle-energy').querySelectorAll('[data-energy]')) {
      const value = values[bar.dataset.energy]
      if (value === undefined) continue
      bar.value = value
      bar.nextElementSibling.textContent = `${value}/100`
    }
  }
  function setBattleSpeed(speed, { remember = false } = {}) {
    // Manual speed is shared across matches; awakening only changes this match.
    if (remember) {
      p.preferredSpeed = speed
      if (currentStrike) currentStrike.speedChanged = true
    }
    p.speed = speed
    const button = game.querySelector('[data-do="speed"]')
    if (button) button.textContent = `${speed}× 速度`
  }
  function scheduleFight(wait = 0) {
    clearTimeout(combatTimer)
    if (enteringBattle || game.inert || document.hidden || p.v !== 'fight' || disposed || currentStrike || settling) return
    combatTimer = setTimeout(() => {
      if (p.step >= p.battle.events.length) {
        if (working) scheduleFight(80)
        else void guarded(finish)
        return
      }
      const events = p.battle.events, raw = events[p.step]
      const breaks = openingShieldBreaks(events, p.step)
      const actor = p.battleSlots.find(slot => slot.f.key === raw.actor)
      const target = p.battleSlots.find(slot => slot.f.key === raw.target)
      const event = window.HoloStage.battlePresentation(raw, actor.f, target.f, events[p.step-1], events[p.step+1+breaks.length], target.shield)
      if (breaks.length) {
        event.shieldBreaks = new Map(breaks.map(hit => [hit.target, hit.shieldBefore]))
        event.ward = false
        for (const slot of p.battleSlots) {
          if (event.shieldBreaks.has(slot.f.key)) slot.shield = event.shieldBreaks.get(slot.f.key)
        }
      }
      event.portraitPresentation = p.phonePortrait
      const speed = p.speed
      const duration = event.duration / speed
      const assist = event.type === 'assist'
      const readTime = Math.max(event.readTime / speed, !assist && p.phonePortrait && (event.damage || event.absorbed) ? 580 : 0)
      const strike = currentStrike = { event, duration, speed }
      $('impact').getAnimations({ subtree: true }).forEach(animation => animation.cancel())
      if (event.shieldBefore !== undefined) target.shield = event.shieldBefore
      event.matchupPair = p.matchupPair = matchupPair(actor, target)
      if (raw.casts === undefined && !event.awakening) {
        event.casts = legacyCasts(events, p.step, actor.f)
        event.casts = window.HoloStage.battleCasts(event)
      }
      paintMatchup(undefined, event)
      const burstSide = event.type === 'burst' ? actor.f.side : null
      if (burstSide) updateEnergy({ [burstSide]: 100 })
      const onCastFrame = event.awakening ? showAwakening(event, actor.f) : showCutIn(event)
      const casts = []
      for (const cast of event.casts || []) {
        const card = p.battleSlots.find(slot => slot.f.key === cast.actor)?.f
        if (!card) continue
        const kind = event.awakening ? 'signature_burst'
          : event.type === 'burst' && cast.actor === event.actor && cast.title !== card.skillName ? 'combo_ultimate'
          : window.HoloCues.skillCategory(card.skillId ?? event.skillId, cast, event)
        casts.push({ kind, actor: cast.actor, side: card.side, rarity: card.rarity })
      }
      if (event.awakening) casts.push({ kind: 'combo_ultimate', side: actor.f.side, actor: actor.f.key })
      if (assist && !casts.length) casts.push({ kind: 'assist', side: actor.f.side, actor: actor.f.key })
      const sounds = audio.prepareStrike(event, { actorSide: actor.f.side, targetSide: target.f.side, speed, casts })
      stage.attack(event, { duration, speed, onCastFrame,
        onWindup: sounds.windup, onLaunch: sounds.launch, onImpact() {
        if (currentStrike !== strike || disposed) return
        sounds.impact()
        p.step += 1 + breaks.length
        if (burstSide) updateEnergy({ [burstSide]: 0, ...event.energy })
        else if (event.energy) updateEnergy(event.energy)
        paintMatchup(event)
        const living = p.battleSlots.filter(slot => slot.hp > 0)
        const lastPair = window.HoloStage.isTeamMode(p.battle.mode) && living.length === 2 && living[0].f.side !== living[1].f.side
        audio.setScene('arena', lastPair || living.some(slot => slot.awakening?.remaining || slot.hp < slot.f.hp * .30))
        readUntil = performance.now() + readTime
        impact(event, readTime, speed)
        log(event)
        for (const hit of breaks) log(hit)
        $('round-num').textContent = String(p.step).padStart(2, '0')
      }, onKnockoutRelease() {
        if (currentStrike === strike && !disposed) sounds.release()
      }, onRelay() {
        if (!p.phonePortrait || currentStrike !== strike || disposed) return
        const next = p.battleSlots.find(slot => slot.f.side === target.f.side && slot.hp > 0)
        if (!next) return
        const opponent = p.battleSlots.find(slot => slot.f.side !== next.f.side && slot.hp > 0)
        if (!opponent) return
        p.matchupPair = [next.f.key, opponent.f.key]
        impactBadge.getAnimations({ subtree: true }).forEach(animation => animation.cancel())
        delete impactBadge.dataset.fighter
        paintMatchup(undefined, undefined, next.f.key)
        if (!assist) readUntil = Math.max(readUntil, performance.now() + 460)
      }, onComplete() {
        if (currentStrike !== strike) return
        if (event.awakening) {
          clearCutIn()
          if (!strike.speedChanged) setBattleSpeed(2)
        }
        if (!assist && p.step === events.length && event.ko) readUntil = Math.max(readUntil, performance.now()) + 400 / speed
        currentStrike = null
        scheduleFight()
      } })
    }, Math.max(wait, readUntil - performance.now()))
  }
  function fight(battle, replay = false) {
    setBattleSpeed(p.preferredSpeed)
    p.battle = battle
    p.energy = {}
    p.battleSlots = window.HoloStage.arenaSlots(battle.fighters, { mode: battle.mode }).map(slot => ({ ...slot, hp: slot.f.hp, shield: 0, change: 0 }))
    p.matchupPair = ['player', 'enemy'].map(side => p.battleSlots.find(slot => slot.f.side === side).f.key)
    p.reward = battle.reward || null
    p.step = 0
    p.replay = replay
    navigate('fight')
    const cutInActors = new Set()
    for (const event of battle.events) {
      if (event.awakening || event.type === 'assist') cutInActors.add(event.actor)
      for (const cast of event.casts || []) cutInActors.add(cast.actor)
    }
    for (const slot of p.battleSlots) {
      if (cutInActors.has(slot.f.key)) slot.cutInArt = prepareCutInArt(slot.f)
    }
  }
  // Classic scripts in the opaque iframe may have about:blank as their import base.
  // Load relative to the game document and allow failed resources to be retried.
  const entranceAssets = new Map()
  function loadEntranceAsset(file, node) {
    if (entranceAssets.has(file)) return entranceAssets.get(file)
    const pending = new Promise((resolve, reject) => {
      node.onload = resolve
      node.onerror = () => {
        node.remove()
        entranceAssets.delete(file)
        reject(Error('战斗入场资源加载失败，请重试。'))
      }
      if (node instanceof HTMLLinkElement) {
        node.rel = 'stylesheet'
        node.href = file
      } else node.src = file
      document.head.append(node)
    })
    entranceAssets.set(file, pending)
    return pending
  }
  function prepareEntrance() {
    return Promise.all([
      loadEntranceAsset('./battleEntrance.css', document.createElement('link')),
      loadEntranceAsset('./battleEntrance.js', document.createElement('script')),
    ])
  }
  async function prepareBattleAssets(portraits, resumeAudio = false) {
    let timeout
    try {
      await Promise.race([
        Promise.all([
          stage.ready(), audio.prepareBattle({ resume: resumeAudio }), document.fonts.ready, portraits,
          ...p.battleSlots.map(slot => slot.cutInArt),
          ...[...game.querySelectorAll('img')].filter(image => image.getAttribute('src')).map(image => image.decode()),
        ]),
        new Promise((_, reject) => { timeout = setTimeout(() => reject(new Error('战斗资源准备超时，请重试。')), 25000) }),
      ])
    } finally { clearTimeout(timeout) }
  }
  async function enterBattle(resolveBattle, replay = false) {
    if (enteringBattle || disposed) return
    enteringBattle = true
    clearTimeout(combatTimer)
    // Resume in the originating click/key gesture, before network or animation awaits.
    audio.unlock()
    let battle, prepared = false
    try {
      if (dialog.open) await closeSheet()
      if (disposed) return
      await prepareEntrance()
      if (disposed) return
      const covered = window.HoloBattleEntrance.open()
      while (!disposed) {
        const opening = new AbortController()
        try {
          const clashReady = audio.prepareBattleStart()
          // Cache the successful response: retrying asset preparation must not start/pay for another match.
          battle ??= await resolveBattle()
          await covered
          if (disposed) return
          fight(battle, replay)
          // A scene change stops old combat voices and can start loading the music.
          // Do it under the cover, before starting the synchronized VS animation.
          void audio.setScene('arena')
          const portraits = window.HoloBattleEntrance.setFighters(
            battle.fighters,
            async fighter => (await prepareCutInArt(fighter, { portraitOnly: true }))?.image,
            peakAfter => {
              if (!disposed && !opening.signal.aborted) audio.playBattleStart(peakAfter, opening.signal)
            },
            clashReady,
          )
          await prepareBattleAssets(portraits, true)
          if (disposed) return
          // Let decoded card textures reach a rendered frame before unveiling the arena.
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
          if (disposed) return
          // Hold the completed VS composition before starting the cover's exit animation.
          await new Promise(resolve => setTimeout(resolve, 500))
          if (disposed) return
          prepared = true
          break
        } catch (error) {
          opening.abort()
          if (disposed) return
          if (!await window.HoloBattleEntrance.fail(error)) break
        }
      }
      if (disposed) return
      if (!prepared) navigate('arena')
      await window.HoloBattleEntrance.close(prepared ? () => audio.playBattleUnveil() : undefined)
    } finally {
      enteringBattle = false
    }
    if (prepared && !disposed) scheduleFight(500)
  }
  async function finish() {
    clearTimeout(combatTimer)
    if (sheet === 'battle-report') void closeSheet()
    if (!p.replay) {
      settling = true
      let r
      try { r = await call('/battle/settle', { battleId: p.battle.id }) }
      finally {
        settling = false
        if (!r && p.step < p.battle.events.length) scheduleFight()
      }
      p.battle = r.battle
      p.reward = r.reward
      setState(r.state)
    }
    audio.play(p.battle.result.won ? 'win' : 'lose')
    navigate('result')
  }
  function callbacks(i) {
    if (working || dialog.open || seriesShelf.isOpen() || !p.s) return
    if (skipCompactReveal()) return
    if (p.v === 'reveal' && p.compact && p.revealedSlots.length < p.opened.length) {
      revealNext()
      return
    }
    if (p.v === 'reveal' && revealSlot(i)) return
    if (p.foilPresentation) return
    audio.unlock()
    if (p.v === 'binder') {
      if (p.compact) p.exhibitIndex = i
      const id = p.exhibitIds[i]
      if (id) inspectCard(inspectionSource('binder', id))
    }
    else if (p.v === 'arena') {
      audio.play('button')
      void action('team').catch(error => note(error.message))
    }
    else if (p.v === 'result' && !stagedPack(p)) {
      const card = resultDisplayCard()
      inspectCard(inspectionSource('result', card.id))
    }
    else if (p.v === 'shop') {
      const series = p.s.series[i]
      if (series) void action('series', series.id)
    }
    else if (p.v === 'reveal') {
      if (p.revealedSlots.includes(i)) inspectCard(inspectionSource('reveal', i))
    }
  }
  async function action(a, value) {
    if (a === 'bond-details') {
      const prompt = $('bond-details')
      if (prompt.open || !p.s) return
      const ids = JSON.parse(value)
      const cards = ids.map(id => p.s.cards.find(card => card.id === id)).filter(Boolean)
      $('bond-details-body').innerHTML = bondDetails(cards)
      hideSkillTip()
      hideClassTip({ immediate: true })
      await confirmDialog(prompt)
      $('bond-details-body').replaceChildren()
      return
    }
    if (a === 'exit') {
      if (sheet === 'more') await closeSheet()
      await audio.dispose()
      await sdk?.ui.exit()
      return
    }
    if (a === 'close') {
      await closeSheet()
      return
    }
    if (sheet === 'more' && ['audio', 'rules', 'tray'].includes(a)) await closeSheet()
    if (a === 'rules' || a === 'audio' || a === 'more' || a === 'arena-info') {
      openSheet(a)
      return
    }
    if (a === 'achievements') {
      if (!p.s || disposed) return
      hasUnseenAchievement = false
      syncAchievementDot()
      if (achievementBannerQueue.length) {
        const keys = achievementBannerQueue.splice(0).map(item => item.key).filter(Boolean)
        if (keys.length) void call('/achievements/ack', { keys }).catch(() => {})
      }
      dismissAchievementBanner()
      openSheet('achievements')
      return
    }
    if (a === 'achievement-tab' && sheet === 'achievements') {
      const nextFilter = value || 'all'
      if (achievementFilter === nextFilter) return
      const tabsScroll = $('sheet-body').querySelector('.ach-tabs')?.scrollLeft || 0
      achievementFilter = nextFilter
      drawSheet()
      $('sheet-body').querySelector('.ach-tabs').scrollLeft = tabsScroll
      {
        $('sheet-body').querySelector('.ach-list')?.animate(
          [{ opacity: 0, translate: '0 6px' }, { opacity: 1, translate: '0 0' }],
          { duration: 300 },
        )
      }
      const activeTab = $('sheet-body').querySelector(`[data-do="achievement-tab"][data-value="${CSS.escape(achievementFilter)}"]`)
      activeTab?.focus({ preventScroll: true })
      if (p.phonePortrait) activeTab?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
      return
    }
    if (a === 'mute' || a === 'quick-mute') {
      audio.setMuted(!audio.settings.muted)
      syncMuteButton()
      if (a === 'quick-mute' && !audio.settings.muted) audio.play('button')
      if (sheet === 'audio') {
        drawSheet()
        $('sheet-body').querySelector('[data-do=mute]')?.focus({ preventScroll: true })
      }
      return
    }
    if (a === 'retry') {
      await boot()
      return
    }
    if (!p.s || working || disposed) return
    if (a in sections) {
      if (a === p.v) return
      audio.play('page')
      navigate(a)
      return
    }
    if (a === 'shuffle' && p.v === 'binder') {
      if (p.compact) {
        chooseExhibit(true)
        audio.play('shuffle')
        stage.showCarousel(exhibitCards(), p.exhibitIndex, 1)
        refreshCarouselControls()
      } else {
        if (exhibitShufflePending || p.s.cards.length <= 5) return
        exhibitShufflePending = true
        const generation = exhibitGeneration
        $('shuffle').disabled = $('plinth-shuffle').disabled = true
        try {
          // Keep the current cards interactive while the next group is prepared.
          // A navigation, resize or illustration update must not install stale prints.
          while (!disposed && p.v === 'binder' && !p.compact && generation === exhibitGeneration) {
            if (!await stage.prepareBinder(plannedExhibitCards(), true)) return
            if (disposed || p.v !== 'binder' || p.compact || generation !== exhibitGeneration) return
            if (!stage.binderPrepared(plannedExhibitCards())) continue
            chooseExhibit(true)
            audio.play('shuffle')
            render()
            return
          }
        } finally {
          exhibitShufflePending = false
          if (!disposed) $('shuffle').disabled = $('plinth-shuffle').disabled = p.s.cards.length <= 5
        }
      }
      return
    }
    if (a === 'previous-card' || a === 'next-card') {
      browseCards(a === 'next-card' ? 1 : -1)
      return
    }
    if (a === 'browse-inspection') {
      await browseInspection(Number(value))
      return
    }
    if (a === 'current-card') {
      callbacks(p.exhibitIndex)
      return
    }
    if (a === 'attributes' && (p.v === 'inspect' || p.v === 'reveal' && p.revealedSlots.length && !p.foilPresentation)) {
      openSheet(a)
      return
    }
    if (a === 'battle-report' && (p.v === 'fight' || p.v === 'result')) {
      openSheet(a)
      return
    }
    if (a === 'series-catalog') {
      await loadCatalog(Number(value))
      return
    }
    if (a === 'series-target') {
      await guarded(async () => {
        const result = await call('/series/target', { seriesId: Number(value), requestId: p.s.actionToken })
        setState(result.state); panel(); note('收集目标已更新')
      })
      return
    }
    if (a === 'catalog' || a === 'catalog-retry') {
      if (a === 'catalog' && sheet === 'catalog') return
      await loadCatalog(a === 'catalog' ? allCatalogSeries : catalogSeries)
      return
    }
    if (a === 'manage-standings') {
      try { await sdk.ui.openStandings({ characterId: Number(value) }) } catch (error) { note(error.message) }
      return
    }
    if (a === 'bag') {
      if (sheet === 'bag') return
      saveCatalogScroll()
      openSheet('bag')
      return
    }
    if (sheet === 'bag' && a === 'favorite') {
      const ids = selectedFavorites()
      const selected = !ids.includes(value)
      if (selected && ids.length >= 5) return
      favoriteChanges.push({ id: value, selected })
      refreshHearts()
      if (favoriteChanges.length === 1) void saveFavoriteChanges()
      return
    }
    if (['stock', 'tray'].includes(a)) {
      openSheet(a)
      return
    }
    if (a === 'tray-seen-all' && sheet === 'tray') {
      await markTrayRead([...tray].filter(([, status]) => status !== 'pending').map(([id]) => id))
      return
    }
    if (a === 'team') {
      if (sheet === 'team') return
      saveCatalogScroll()
      teamFormat = window.HoloStage.isTeamMode(p.mode) || p.v === 'binder' ? 'relay' : 'duel'
      await teamWrite
      teamDraft = [...p.s.team]
      openSheet('team')
      return
    }
    if (a === 'foil-filter' && Object.hasOwn(foilOnly, sheet)) {
      foilOnly[sheet] = !foilOnly[sheet]
      if (sheet === 'catalog') catalogScroll.delete(catalogSeries)
      drawSheet()
      dialog.querySelector('[data-do="foil-filter"]')?.focus({ preventScroll: true })
      return
    }
    if (a === 'quick-team' && sheet === 'team' && teamFormat === 'relay') {
      quickTeam = !quickTeam
      if (quickTeam) {
        teamDraft = []
        teamSeat = 0
        quickStatus = '满 3 人自动保存'
      }
      redrawFormation()
      $('sheet-body').querySelector('[data-do="quick-team"]')?.focus({ preventScroll: true })
      return
    }
    if (a === 'team-format') {
      quickTeam = false
      teamFormat = value
      teamDraft = teamDraft.filter(Boolean)
      teamSeat = value === 'duel' ? 0 : Math.min(teamDraft.length, 2)
      redrawFormation()
      return
    }
    if (a === 'team-seat' && sheet === 'team') {
      teamSeat = Number(value)
      redrawFormation()
      return
    }
    if (a === 'team-earlier') {
      const to = teamDraft.indexOf(value) - 1
      if (p.phonePortrait) teamSeat = Math.max(0, to)
      moveTeamCard(value, to)
      return
    }
    if (a === 'remove-team') {
      audio.play('team-out')
      if (p.phonePortrait && !quickTeam) teamDraft[teamDraft.indexOf(value)] = null
      else teamDraft = teamDraft.filter(id => id !== value)
      teamChanged()
      return
    }
    if (a === 'choose-team') {
      const members = ids => ids.map(id => p.s.cards.find(card => card.id === id)).filter(Boolean)
      const before = teamFormat === 'relay' ? window.HoloStage.teamBonds(members(teamDraft)).bonds : []
      const targeted = p.phonePortrait && teamFormat === 'relay' && !quickTeam
      const previous = teamDraft.indexOf(value)
      if (targeted && previous === teamSeat) return
      const adding = targeted || (teamFormat === 'duel' ? teamDraft[0] !== value : previous < 0)
      const card = p.s.cards.find(c => c.id === value)
      audio.play(adding && card?.stamina === 0 ? 'tired' : adding ? 'team-in' : 'team-out')
      if (teamFormat === 'duel') {
        teamDraft = teamForBattle ? [value] : [value, ...teamDraft.filter(id => id && id !== value)].slice(0,3)
      } else if (targeted) {
        const replaced = teamDraft[teamSeat]
        teamDraft[teamSeat] = value
        if (previous >= 0) teamDraft[previous] = replaced ?? null
        else if (!replaced) teamSeat = [0, 1, 2].find(index => !teamDraft[index]) ?? teamSeat
      } else if (previous >= 0) teamDraft = teamDraft.filter((id) => id !== value)
      else if (teamDraft.length < 3) teamDraft.push(value)
      if (adding && teamFormat === 'relay' && window.HoloStage.teamBonds(members(teamDraft)).bonds.some(
        bond => !before.some(old => old.id === bond.id && old.level >= bond.level))) audio.play('bond')
      teamChanged()
      return
    }
    if (a === 'pick-pack') {
      p.packId = value
      await closeSheet()
      navigate('packs')
      return
    }
    if (a === 'pick-card' || a === 'pick-tray') {
      if (closePromise) return
      const kind = a === 'pick-tray' ? 'tray' : sheet === 'bag' || sheet === 'catalog' ? sheet : 'binder'
      const source = inspectionSource(kind, value)
      const closing = closeSheet()
      // Paint the start of the drawer exit before preparing the inspection behind it.
      if (source.kind === 'catalog' && true) {
        await Promise.race([closing, new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))])
      } else await closing
      if (disposed) return
      inspectCard(source)
      return
    }
    if (a === 'series') {
      const series = Number(value)
      if (series === p.series) return
      p.series = series
      audio.play('series')
      render()
      return
    }
    if (a === 'mode') {
      const request = ++arenaModeRequest
      if (p.v !== 'arena') return
      if (value === p.mode) {
        void stage.prepareArenaMode(arenaFighters(value), value)
        return
      }
      const control = arenaModes.querySelector(`[data-value="${value}"]`)
      control?.setAttribute('aria-busy', 'true')
      // Preparation is optional; a failed warmup falls back to normal rendering.
      try { await stage.prepareArenaMode(arenaFighters(value), value) }
      finally { control?.removeAttribute('aria-busy') }
      if (request !== arenaModeRequest || p.v !== 'arena' || disposed) return
      p.mode = value
      render(true)
      $('panel').scrollTop = 0
      return
    }
    if (a === 'inspect-reveal') {
      if (!p.foilPresentation && p.revealedSlots.includes(Number(value))) {
        await closeSheet()
        inspectCard(inspectionSource('reveal', Number(value)))
      }
      return
    }
    if (a === 'flip') {
      if (!p.foilPresentation) stage.flip()
      return
    }
    if (a === 'back') {
      await returnFromInspection()
      return
    }
    if (a === 'open-another') {
      if (p.v === 'reveal' && !p.foilPresentation && p.revealedSlots.length === p.opened.length) {
        const pack = p.s.packs.find(item => item.id === p.packId) ?? p.s.packs[0]
        if (pack) await guarded(() => openPack(pack))
      }
      return
    }
    if (a === 'stash') {
      await closeSheet()
      if (pendingPrint(p.s.cards.find(card => card.id === value))) tray.set(value, 'pending')
      hud()
      navigate('packs')
      return
    }
    if (a === 'speed') {
      setBattleSpeed(p.speed === 1 ? 2 : 1, { remember: true })
      return
    }
    if (a === 'replay') {
      const battle = p.v === 'result' ? p.battle : p.s.lastBattle
      await guarded(() => enterBattle(() => battle, true))
      return
    }
    if (a === 'resume-battle') {
      await guarded(() => enterBattle(() => p.s.activeBattle))
      return
    }
    if (a === 'start' || a === 'start-selected-team') await teamWrite
    let battleCardIds = p.s.team
    if (a === 'rematch' || a === 'swap-rematch') {
      if (p.v !== 'result') return
      p.mode = p.battle.mode
      p.series = p.battle.reward?.pack?.seriesId ?? p.series
      battleCardIds = p.battle.fighters.filter(card => card.side === 'player').map(card => card.id)
      const available = battleCardIds.filter(id => p.s.cards.some(card => card.id === id))
      if (a === 'swap-rematch' || available.length !== battleCardIds.length) {
        audio.play('button')
        teamFormat = window.HoloStage.isTeamMode(p.mode) ? 'relay' : 'duel'
        teamDraft = available
        openSheet('team', true)
        return
      }
      a = 'start'
    }
    if (a === 'start-selected-team') {
      if (sheet !== 'team' || !teamForBattle || closePromise || p.v !== 'result') return
      battleCardIds = teamDraft.filter(Boolean)
      a = 'start'
    }
    if (a === 'loot' && p.v === 'result') {
      const id = (p.reward || p.battle.reward)?.pack?.id
      if (stagedPack(p)) await stage.openSeal()
      else if (id && (p.s.lastOpen?.packIds ?? [p.s.lastOpen?.packId]).includes(id)) {
        p.opened = p.s.lastOpen.cards
        p.revealedSlots = p.opened.map((_,index) => index)
        p.revealIndex = null
        navigate('reveal')
        return
      }
      return
    }
    await guarded(async () => {
      if (a === 'skip') {
        await finish()
        return
      }
      if (a === 'save-team') {
        const status = $('sheet-body').querySelector('.formation-save-status')
        if (status) status.textContent = ''
        try {
          await saveFormation(teamDraft)
        } catch (error) {
          if (status) status.textContent = error.message || '编队保存失败，请重试'
          throw error
        }
        await closeSheet()
        render()
        return
      }
      const requestId = p.s.actionToken
      if (a === 'claim-achievement' || a === 'claim-all-achievements') {
        const all = a === 'claim-all-achievements'
        const trigger = captureDialogTrigger()
        const r = await call('/achievements/claim', { ...(all ? { all: true } : { trackId: value }), requestId })
        if (disposed) return
        setState(r.state)
        if (p.v === 'packs' || p.v === 'shop') render()
        audio.play(r.claimed?.packs?.length ? 'buy' : 'glint')
        if (all) {
          showClaimResult(r.claimed, trigger)
        } else {
          const summary = rewardSummaryText(r.claimed)
          note(summary ? `已领取：${summary}` : '成就奖励已领取')
        }
        return
      }
      if (a === 'redraw' && p.v === 'inspect' && p.inspect?.id === value) {
        const card = p.inspect
        if (p.foilPresentation || (!card.owned && p.inspectSource?.kind !== 'catalog') || card.redrawPending || p.s.wallet.tickets < p.s.redrawCost) return
        if (!await confirmSpend('重绘卡面', card.name, p.s.redrawCost, { currency: '奖券' }) || disposed || p.inspect?.id !== value || p.v !== 'inspect') return
        const r = await call('/art/redraw', { cardId: value, requestId })
        if (disposed) return
        setState(r.state)
        if (r.card) forge(r.card)
        render()
        if (sheet === 'attributes') drawSheet()
        note('已加入重绘队列，退出游戏馆后会继续绘制')
        return
      }
      if ((a === 'foil-upgrade' || a === 'limit-break') && p.v === 'inspect' && p.inspect?.id === value) {
        const card = p.inspect
        if (!card.owned || p.foilPresentation) return
        const limitBreak = a === 'limit-break'
        if (limitBreak ? card.breaks >= card.maxBreaks : card.isFoil) return
        const cost = limitBreak ? card.craftCost : card.foilCost
        if (!(cost > 0) || p.s.wallet.dust < cost) return
        const operation = limitBreak ? '界限突破' : '升格闪卡'
        if (!await confirmSpend(operation, card.name, cost, limitBreak ? {} : { foilCard: card }) ||
          disposed || p.v !== 'inspect' || p.inspect?.id !== value) return
        const r = await call(limitBreak ? '/cards/limit-break' : '/foil-upgrade', { cardId: value, requestId })
        if (disposed) return
        setState(r.state)
        if (p.v === 'inspect' && p.inspect?.id === value) {
          p.inspect = r.card
          await closeSheet()
          if (disposed || p.v !== 'inspect' || p.inspect?.id !== value) return
          const revealCard = { ...r.card, ...r.reveal }
          stage.showInspect(inspectWithNewBadge({ ...r.card, isMaxBreakNow: r.reveal.isMaxBreakNow }), limitBreak ? 1 : 0, p.compact)
          playReveal([{ card: revealCard, index: 0 }], { manual: true })
          if (limitBreak ) note(r.reveal.isMaxBreakNow ? '满破达成' : '界限突破成功')
        } else render()
        return
      }
      if (a === 'trend-refresh') {
        setState((await call('/arena/refresh', { requestId })).state)
        render()
        if (sheet === 'arena-info') drawSheet()
        return
      }
      if (a === 'buy' && p.v === 'shop') {
        const seriesId = p.series
        const retryId = p.purchaseRetries.get(seriesId)
        const purchaseId = retryId ?? `buy-${Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join('')}`
        let r
        try {
          r = await call('/packs/buy', { seriesId, requestId: purchaseId })
        } catch (error) {
          if (error.status >= 400 && error.status < 500 && error.status !== 408) {
            if (p.purchaseRetries.delete(seriesId) && !disposed) panel()
            throw error
          }
          p.purchaseRetries.set(seriesId, purchaseId)
          if (!disposed) panel()
          throw new Error('购买结果待确认，请点「重试购买」')
        }
        p.purchaseRetries.delete(seriesId)
        if (disposed) return
        const focused = document.activeElement?.matches('[data-do="buy"]:focus-visible')
        setState(r.state)
        panel()
        if (focused) {
          const control = $('primary-dock').querySelector('[data-do="buy"]:enabled') ?? showcase
          control?.focus({ preventScroll: true })
        }
        if (!r.purchased) {
          note('这笔购买已到账')
          return
        }
        audio.play('buy')
        note(seriesNames[seriesId - 1], { seriesId })
        if (true) $('panel').querySelector('.stats > span:last-child b')?.animate(
          [{ scale: 1 }, { scale: 1.3, color: 'var(--tcg-yellow)' }, { scale: 1 }], { duration: 300 },
        )
        return
      }
      if (a === 'craft') {
        const inspecting = p.v === 'inspect' && p.inspectSource?.kind === 'catalog' && p.inspect?.id === value
        const card = inspecting ? p.inspect : sheet === 'catalog' && catalogPage?.cards.find(item => item.id === value)
        if (!card || card.owned || card.available === p.s.wallet.dust < card.craftCost) return
        if (!await confirmSpend('合成', card.name, card.craftCost) || disposed ||
          (inspecting ? p.v !== 'inspect' || p.inspect?.id !== value : sheet !== 'catalog')) return
        const source = inspecting ? p.inspectSource : inspectionSource('catalog', value)
        const r = await call('/cards/craft', { cardId: value, requestId })
        setState(r.state)
        await closeSheet()
        audio.play('glint')
        craftedSeal = { id: value, at: performance.now() }
        inspectCard(source)
        return
      }
      if (a === 'start' || a === 'inspect-duel') {
        const fromInspect = a === 'inspect-duel'
        if (fromInspect && (p.v !== 'inspect' || p.inspect?.id !== value || !p.inspect.owned || p.foilPresentation || p.s.activeBattle)) return
        const mode = fromInspect ? 'duel' : p.mode
        const cardIds = [...(fromInspect ? [value] : battleCardIds)]
        const participants = cardIds.slice(0, window.HoloStage.isTeamMode(mode) ? 3 : 1)
          .map(id => p.s.cards.find(card => card.id === id)).filter(Boolean)
        const overheated = participants.filter(card => card.stamina === 0)
        if (overheated.length && !await confirmOverheat(overheated)) return
        if (disposed) return
        await enterBattle(async () => {
          const r = await call('/battle/start', {
            mode,
            cardIds,
            seriesId: p.series,
            requestId,
          })
          if (!disposed) setState(r.state)
          return r.battle
        })
      }
    })
  }
  function forge(data) {
    if (disposed || !p.s) return
    const id = data.cardId || data.id
    const card = p.s.cards.find((c) => c.id === id) || (p.inspect?.id === id ? p.inspect : catalogPage?.cards.find(c => c.id === id))
    if (Number.isFinite(data.tickets)) p.s.wallet.tickets = data.tickets
    if (!card) {
      if (Number.isFinite(data.tickets)) hud()
      return
    }
    catalogGeneration++
    const previous = card.artStatus
    const changed = Boolean(
      data.previewUrl ||
        (data.artUrl && data.artUrl !== card.artUrl) ||
        (data.thumbnailUrl && data.thumbnailUrl !== card.thumbnailUrl) ||
        ['artLayout', 'sceneSubjectUrl', 'cutoutUrl'].some(key => data[key] !== undefined && data[key] !== card[key]) ||
        (data.name && data.name !== card.name) ||
        previous !== data.artStatus || (data.redrawPending !== undefined && card.redrawPending !== data.redrawPending),
    )
    const artFields = [
      'artJobId',
      'artCleanupOnly',
      'artStatus',
      'artProgress',
      'redrawPending',
      'redrawFailed',
      'previewUrl',
      'artUrl',
      'name',
      'classId',
      'skillName',
      'skillEffect',
      'skillType',
      'multiplier',
      'cutoutUrl',
      'sceneSubjectUrl',
      'artLayout',
      'fallbackPortrait',
      'thumbnailUrl',
      'printVisible',
    ]
    const merge = (c) => {
      for (const key of artFields) if (data[key] !== undefined) c[key] = data[key]
      if (data.artStatus !== 'pending') delete c.previewUrl
    }
    merge(card)
    for (const series of [card.seriesId, allCatalogSeries]) {
      const cachedCard = catalogPages.get(series)?.page.cards.find(c => c.id === id)
      if (cachedCard) merge(cachedCard)
    }
    for (const c of p.opened) if (c.id === id) merge(c)
    if (p.inspect?.id === id) merge(p.inspect)
    if (changed && p.v === 'inspect' && [...inspectionPrints.values()].some(print => print.card.id === id))
      scheduleInspectionPreloads()
    if (card.artCleanupOnly) tray.delete(id)
    else if (card.owned && (data.artStatus === 'pending' || tray.has(id) || previous === 'pending')) tray.set(id, data.artStatus)
    if (previous === 'pending' && data.redrawFailed) {
      note(`「${card.name}」重绘失败，已退还奖券`)
    } else if (!card.artCleanupOnly && previous === 'pending' && data.artStatus === 'ready') {
      audio.play('glint')
      note(`「${card.name}」显影完成`)
    }
    hud()
    if (dialog.open && !closePromise) {
      if (activeManager) refreshManager()
      else if (sheet === 'tray' || changed && sheet === 'attributes' && p.inspect?.id === id) drawSheet()
    }
    if (
      changed &&
      ((p.v === 'inspect' && p.inspect?.id === id) ||
        (p.v === 'reveal' && p.opened.some((c) => c.id === id)) ||
        (p.v === 'binder' && p.exhibitIds.includes(id))) &&
      !artTimer
    ) {
      artTimer = setTimeout(() => {
        artTimer = null
        if (['inspect', 'reveal', 'binder'].includes(p.v)) render()
      }, 180)
    }
  }
  async function poll() {
    if (disposed || document.hidden || polling || !p.s) return
    polling = true
    try {
      const seriesId = catalogSeries
      const work = await call('/prebake', { seriesId }).catch(() => null)
      if (disposed || document.hidden) return
      if (work && sheet === 'catalog' && catalogPage && catalogSeries === seriesId && catalogPage.revision !== work.revision) {
        await loadCatalog(seriesId, { refresh: true })
      }
      const ids = [...tray].filter(([, status]) => status === 'pending').map(([id]) => id)
      for (const card of p.s.cards) if (card.artCleanupOnly && card.artStatus === 'pending') ids.push(card.id)
      if (p.inspect?.owned === false && p.inspect.redrawPending) ids.unshift(p.inspect.id)
      if (ids.length) {
        const { cards, tickets } = await call('/art?ids=' + encodeURIComponent(ids.slice(0, 100).join(',')))
        for (const card of cards) forge({ ...card, cardId: card.id, tickets })
      }
    } catch {} finally { polling = false }
  }
  async function boot() {
    try {
      if (!sdk) throw Error('请从邻舍游戏馆打开《嘶啦！闪卡对决》。')
      await sdk.ready
      const startupAudio = audio.preload()
      const [state] = await Promise.all([
        call('/state'),
        audio.ready,
        document.fonts.load('800 24px "Deck Display"', '闪卡对决 ATK HP'),
      ])
      if (disposed) return
      syncMuteButton()
      setState(state)
      revealShow ??= setupReveal()
      syncResourceBudget()
      stage ??= await window.HoloStage.createStage($('stage'), {
        onRendererError: note,
        touchStage,
        resourceBudget,
        shopScroller: showcase,
        onArenaFrame: positionArenaOverlays,
        onCard: callbacks,
        onPlinthPosition(x, y) {
          const plate = $('plinth-shuffle')
          if (plate.style.left !== x + 'px') plate.style.left = x + 'px'
          if (plate.style.top !== y + 'px') plate.style.top = y + 'px'
        },
        onSwipe: browseCards,
        onRevealSlot: revealSlot,
        onRevealSweep: active => revealShow.setSweeping(active),
        onRevealSwipe: browseRevealedCards,
        onHoverCard: index => {
          const card = exhibitCards()[index]
          if (p.v === 'binder' && !dialog.open && card) audio.playCardMaterialFoley(card.rarity, card.isFoil, 'hover', window.HoloAudio.slotPan(index))
        },
        onCase: () => { if (!working && !dialog.open) void action('catalog') },
        canTear: () => !working && !disposed && !dialog.open && Boolean(stagedPack(p)),
        onTearStart: audio.unlock,
        onTearMotion: audio.updatePackTearAudio,
        onSealOpen: () => audio.play('snap'),
        onPackExit: () => audio.play('open'),
        onDeal: audio.playDeal,
        onFlip: back => {
          if (p.inspect) audio.playCardMaterialFoley(p.inspect.rarity, p.inspect.isFoil, back ? 'back' : 'front')
        },
        onTear: unzipMs => {
          audio.unlock()
          audio.playAutoTear(unzipMs)
          return guarded(tear)
        },
      })
      if (disposed) { stage.dispose(); return }
      if (!subscriptions.length) {
        subscriptions.push(
          sdk.on('holo-tilt', ({ x, y }) => {
            if (tiltRequested && Number.isFinite(x) && Number.isFinite(y)) stage.setTilt(x, y)
          }),
          sdk.on('holo-forge', forge),
          sdk.on('standing-assets', refreshStandingAssets),
        )
        pollTimer = setInterval(poll, 6500)
      }
      if (p.s.activeBattle) fight(p.s.activeBattle)
      else navigate(p.s.cards.length && (p.compact || !p.s.packs.length) ? 'binder' : 'packs')
      // Restored battles must not advance behind the startup cover.
      clearTimeout(combatTimer)
      await Promise.all([
        stage.ready(),
        startupAudio,
        ...(p.s.activeBattle ? [prepareBattleAssets()] : []),
        ...[...game.querySelectorAll('img')].filter(image => image.getAttribute('src')).map(image => image.decode()),
        document.fonts.ready,
      ])
      if (disposed) return
      await window.HoloLoading.finish()
      if (disposed) return
      stage.startPackIdle()
      if (p.s.activeBattle) scheduleFight(500)
      audio.startMusic()
      if (!p.s.activeBattle) void audio.preload({ battle: true, background: true })
      void poll()
    } catch (error) {
      window.HoloLoading.fail(error)
      $('panel').innerHTML =
        `<h1>收藏馆未连接</h1><p class="copy">${escape(error.message)}</p><div class="actions">${button('retry', '重新连接')}</div>`
    }
  }
  const arenaPanel = $('panel')
  // Popovers use viewport coordinates, even when their trigger is in a modal.
  function tipBounds(width, height, margin = 8) {
    const padding = getComputedStyle(game)
    const left = parseFloat(padding.paddingLeft) + margin
    const top = parseFloat(padding.paddingTop) + margin
    const right = game.clientWidth - parseFloat(padding.paddingRight) - margin - width
    const bottom = game.clientHeight - parseFloat(padding.paddingBottom) - margin - height
    return {
      top,
      x: value => Math.max(left, Math.min(value, right)),
      y: value => Math.max(top, Math.min(value, bottom)),
    }
  }
  const streakTipZone = '.arena-streak-info, #arena-streak-table'
  let streakTipCloseTimer
  function positionStreakTip() {
    const tip = $('arena-streak-table')
    if (!tip?.showPopover || !tip.matches(':popover-open')) return
    const anchor = arenaPanel.querySelector('.arena-streak-info').getBoundingClientRect()
    const { width, height } = tip.getBoundingClientRect()
    const bounds = tipBounds(width, height)
    const left = bounds.x(anchor.right - width)
    const above = anchor.top - height - 6
    const top = bounds.y(above >= bounds.top ? above : anchor.bottom + 6)
    arenaPanel.style.setProperty('--streak-tip-left', `${left}px`)
    arenaPanel.style.setProperty('--streak-tip-top', `${top}px`)
  }
  arenaPanel.addEventListener('pointerover', event => {
    if (event.pointerType === 'touch' || !event.target.closest(streakTipZone)) return
    clearTimeout(streakTipCloseTimer)
    const tip = $('arena-streak-table')
    if (tip?.showPopover && !tip.matches(':popover-open')) {
      tip.showPopover()
      positionStreakTip()
    }
  })
  arenaPanel.addEventListener('pointerout', event => {
    if (event.pointerType === 'touch' || !event.target.closest(streakTipZone) ||
        event.relatedTarget?.closest?.(streakTipZone)) return
    const tip = $('arena-streak-table')
    clearTimeout(streakTipCloseTimer)
    streakTipCloseTimer = setTimeout(() => {
      if (tip?.hidePopover && tip.matches(':popover-open')) tip.hidePopover()
    }, 160)
  })
  arenaPanel.addEventListener('toggle', event => {
    if (event.target.id === 'arena-streak-table' && event.newState === 'open') positionStreakTip()
  }, true)
  arenaPanel.addEventListener('scroll', positionStreakTip)
  const skillTip = document.createElement('div')
  skillTip.id = 'log-skill-tip'
  skillTip.setAttribute('role', 'tooltip')
  skillTip.setAttribute('popover', 'manual')
  let tipTrigger = null
  function hideSkillTip() {
    if (!tipTrigger) return
    tipTrigger.removeAttribute('aria-describedby')
    tipTrigger = null
    skillTip.remove()
  }
  function showSkillTip(trigger) {
    if (tipTrigger === trigger) return
    hideSkillTip()
    hideClassTip({ immediate: true })
    tipTrigger = trigger
    trigger.setAttribute('aria-describedby', skillTip.id)
    skillTip.innerHTML = formatSkillEffect(trigger.dataset.effect)
    ;(trigger.closest('dialog') || game).append(skillTip)
    skillTip.showPopover?.()
    const anchor = trigger.getBoundingClientRect()
    const box = skillTip.getBoundingClientRect()
    const bounds = tipBounds(box.width, box.height)
    const above = anchor.top - box.height - 6
    skillTip.style.left = bounds.x(anchor.left) + 'px'
    skillTip.style.top = bounds.y(above >= bounds.top ? above : anchor.bottom + 6) + 'px'
  }
  const classTip = document.createElement('div')
  classTip.id = 'class-info-popover'
  classTip.setAttribute('role', 'dialog')
  classTip.setAttribute('aria-modal', 'false')
  classTip.setAttribute('aria-labelledby', 'class-tip-title')
  classTip.setAttribute('popover', 'manual')
  const classTipResize = new ResizeObserver(positionClassTip)
  let classTipTrigger = null
  let classTipCloseTimer = null
  let classTipPreferredTop = null
  let classTipDismissedOnPointerDown = false
  function detachClassTip() {
    clearTimeout(classTipCloseTimer)
    classTipCloseTimer = null
    classTipPreferredTop = null
    classTipResize.disconnect()
    classTip.classList.remove('closing')
    try { classTip.hidePopover?.() } catch {}
    classTip.remove()
  }
  function hideClassTip({ immediate = false, restoreFocus = false } = {}) {
    const trigger = classTipTrigger
    const focusInside = restoreFocus && classTip.contains(document.activeElement)
    if (trigger) {
      trigger.setAttribute('aria-expanded', 'false')
      classTipTrigger = null
    }
    if (!classTip.isConnected && !classTipCloseTimer) return
    if (immediate || false) {
      detachClassTip()
      if (focusInside && trigger?.isConnected) trigger.focus({ preventScroll: true })
      return
    }
    if (classTip.classList.contains('closing')) return
    classTip.classList.add('closing')
    clearTimeout(classTipCloseTimer)
    classTipCloseTimer = setTimeout(() => {
      detachClassTip()
    }, 300)
    if (focusInside && trigger?.isConnected) trigger.focus({ preventScroll: true })
  }
  function positionClassTip() {
    if (!classTipTrigger || !classTip.isConnected || classTip.classList.contains('closing')) return
    const anchor = classTipTrigger.getBoundingClientRect()
    const height = classTip.offsetHeight
    const bounds = tipBounds(classTip.offsetWidth, height, 10)
    const above = anchor.top - height - 8
    classTipPreferredTop ??= above >= bounds.top ? above : anchor.bottom + 8
    classTip.style.left = bounds.x(anchor.left) + 'px'
    classTip.style.top = bounds.y(classTipPreferredTop) + 'px'
  }
  function showClassTip(trigger) {
    const html = classInfoHtml(trigger?.dataset.classInfo)
    if (!html) return
    if (classTipTrigger === trigger && classTip.isConnected && !classTip.classList.contains('closing')) {
      hideClassTip()
      return
    }
    if (classTipTrigger && classTipTrigger !== trigger) {
      classTipTrigger.setAttribute('aria-expanded', 'false')
    }
    detachClassTip()
    hideSkillTip()
    classTipTrigger = trigger
    trigger.setAttribute('aria-expanded', 'true')
    classTip.innerHTML = html
    ;(trigger.closest('dialog') || game).append(classTip)
    try { classTip.showPopover?.() } catch {}
    positionClassTip()
    classTipResize.observe(classTip)
    classTip.querySelector('[data-class-info-close]').focus({ preventScroll: true })
  }
  document.addEventListener('pointerover', e => {
    if (e.pointerType !== 'touch' && e.target.matches('.log-skill')) showSkillTip(e.target)
  })
  document.addEventListener('pointerout', e => {
    if (e.pointerType !== 'touch' && e.target === tipTrigger) hideSkillTip()
  })
  document.addEventListener('focusin', e => {
    if (e.target.matches('.log-skill')) showSkillTip(e.target)
  })
  document.addEventListener('focusout', e => { if (e.target === tipTrigger) hideSkillTip() })
  document.addEventListener('pointerdown', e => {
    if (e.target !== tipTrigger) hideSkillTip()
    classTipDismissedOnPointerDown = false
    if (classTipTrigger && !classTip.contains(e.target) && !e.target.closest('[data-class-info]')) {
      classTipDismissedOnPointerDown = true
      hideClassTip()
    }
  })
  document.addEventListener('pointercancel', () => { classTipDismissedOnPointerDown = false })
  document.addEventListener('scroll', e => {
    if (e.target instanceof Element && e.target.closest('#sheet-body')) resumeWritesAt = performance.now() + 120
    hideSkillTip()
    if (classTipTrigger && e.target instanceof Node && !classTip.contains(e.target)) hideClassTip()
  }, true)
  function updateViewportLayout() {
    positionStreakTip()
    hideSkillTip()
    classTipPreferredTop = null
    positionClassTip()
    fitCardTitle()
  }
  window.addEventListener('resize', updateViewportLayout)
  window.addEventListener('safeareachange', updateViewportLayout)
  document.addEventListener('keydown', e => {
    if (classTipTrigger && e.key === 'Escape') {
      e.preventDefault()
      e.stopImmediatePropagation()
      hideClassTip({ restoreFocus: true })
      return
    }
    if (tipTrigger && e.key === 'Escape') {
      e.preventDefault()
      hideSkillTip()
    }
  })
  document.addEventListener('click', () => audio.unlock(), { capture: true, once: true })
  document.addEventListener('keydown', () => audio.unlock(), { capture: true, once: true })
  document.addEventListener('pointerover', event => {
    const control = event.target.closest('[data-do]:enabled, [data-class-info]:enabled')
    if (control && !control.contains(event.relatedTarget) && event.pointerType !== 'touch') audio.play('hover')
  })
  document.addEventListener('click', (event) => {
    const dismissedClassTip = classTipDismissedOnPointerDown
    classTipDismissedOnPointerDown = false
    if (event.target.matches('.log-skill')) {
      showSkillTip(event.target)
      return
    }
    const classClose = event.target.closest('[data-class-info-close]')
    if (classClose && classTip.contains(classClose)) {
      audio.unlock()
      audio.play('button')
      hideClassTip({ restoreFocus: true })
      return
    }
    const classTrigger = event.target.closest('[data-class-info]')
    if (classTrigger) {
      audio.unlock()
      audio.play('button')
      showClassTip(classTrigger)
      return
    }
    if (event.target === dialog) {
      if (dismissedClassTip) return
      const r = dialog.getBoundingClientRect()
      if (
        event.clientX < r.left ||
        event.clientX > r.right ||
        event.clientY < r.top ||
        event.clientY > r.bottom
      )
        void closeSheet()
      return
    }
    const control = event.target.closest('[data-do]')
    if (!control || control.disabled) return
    const doAction = control.dataset.do
    audio.unlock()
    if (!(doAction in sections) && !['start', 'inspect-duel', 'rematch', 'start-selected-team', 'resume-battle', 'replay', 'quick-mute', 'shuffle', 'remove-team', 'choose-team', 'series', 'pick-card', 'pick-tray', 'current-card', 'inspect-reveal', 'browse-inspection', 'flip'].includes(doAction)) {
      audio.play('button')
    }
    void action(doAction, control.dataset.value).catch((error) => note(error.message))
  })
  function previewFormationSkill(event, open) {
    if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
    const card = event.target.closest('[data-skill-card]')
    if (!card || card.contains(event.relatedTarget)) return
    if (event.type === 'focusin' && !event.target.matches(':focus-visible')) return
    if (event.type === 'pointerout' && card.querySelector(':focus-visible')) return
    card.querySelector('.formation-skill').open = open
  }
  for (const type of ['pointerover', 'focusin']) {
    dialog.addEventListener(type, event => previewFormationSkill(event, true))
  }
  for (const type of ['pointerout', 'focusout']) {
    dialog.addEventListener(type, event => previewFormationSkill(event, false))
  }
  // A partially visible card can have its skill label outside the scrolling area.
  dialog.addEventListener('toggle', event => {
    const details = event.target
    if (!details.matches('.formation-skill') || !details.open) return
    const tip = details.lastElementChild
    if (getComputedStyle(tip).position !== 'absolute') return
    const workspace = details.closest('.formation-workspace').getBoundingClientRect()
    const list = details.closest('.team-scroll, .formation-roster').getBoundingClientRect()
    const top = Math.max(workspace.top, list.top)
    const bottom = Math.min(workspace.bottom, list.bottom)
    const anchor = details.getBoundingClientRect().top
    const tipBottom = Math.min(bottom, Math.max(top + tip.offsetHeight, anchor))
    tip.style.translate = `0 ${tipBottom - anchor}px`
  }, true)
  function changeCardFilter(event) {
    if (closePromise) return
    if (sheet === 'catalog' && event.target.hasAttribute('data-catalog-series')) {
      const selection = event.target.value
      void loadCatalog(selection === allCatalogSeries ? selection : Number(selection))
      return
    }
    if (sheet === 'bag' && event.target.dataset.cardSort === 'bag') {
      bagSort = event.target.value
      drawSheet()
      return
    }
    if (sheet === 'team' && event.target.dataset.cardSort === 'team') {
      teamSort = event.target.value
      drawSheet()
      if (true) $('sheet-body').querySelector('.formation-grid').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 })
      return
    }
    const key = event.target.dataset.filter
    if (!filters[sheet] || !Object.hasOwn(filters[sheet], key)) return
    filters[sheet][key] = event.target.value
    if (sheet === 'catalog') catalogScroll.delete(catalogSeries)
    drawSheet()
  }
  dialog.addEventListener('change', changeCardFilter)
  function updateCardSearch(event) {
    const { cardSearch } = event.target.dataset
    const query = event.target.value
    if (!cardSearch || cardSearch !== sheet || closePromise || event.isComposing || searchQueries[cardSearch] === query) return
    searchQueries[cardSearch] = query
    const body = $('sheet-body')
    if (sheet === 'catalog') {
      catalogScroll.clear()
      drawCatalogCards(body)
    } else if (sheet === 'bag') drawBagCards(body)
    else drawFormationCards(body)
    body.querySelector('.catalog-viewport, .team-scroll').scrollTop = 0
  }
  dialog.addEventListener('input', updateCardSearch)
  dialog.addEventListener('compositionend', updateCardSearch)
  dialog.addEventListener('dragstart', event => {
    const member = event.target.closest('[data-member]')
    if (member) event.dataTransfer.setData('text/plain', member.dataset.member)
  })
  dialog.addEventListener('dragover', event => {
    if (event.target.closest('[data-member]')) event.preventDefault()
  })
  dialog.addEventListener('drop', event => {
    const member = event.target.closest('[data-member]')
    if (!member || sheet !== 'team') return
    event.preventDefault()
    moveTeamCard(event.dataTransfer.getData('text/plain'), Number(member.dataset.order))
  })
  document.addEventListener('input', (event) => {
    if (event.target.dataset.volume) {
      audio.setVolume(event.target.dataset.volume, event.target.value / 100, false)
      event.target.nextElementSibling.textContent = event.target.value + '%'
    }
  })
  document.addEventListener('change', (event) => {
    if (event.target.dataset.volume) {
      audio.setVolume(event.target.dataset.volume, event.target.value / 100, true)
    }
  })
  document.addEventListener(
    'error',
    (event) => {
      const image = event.target
      if (image instanceof HTMLImageElement && image.dataset.fallback) {
        const replacement = image.dataset.fallback
        delete image.dataset.fallback
        image.src = replacement
      }
    },
    true,
  )
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault()
    if (classTipTrigger) {
      hideClassTip({ restoreFocus: true })
      return
    }
    void closeSheet()
  })
  $('showcase').addEventListener('keydown', event => {
    if (event.target !== event.currentTarget || dialog.open) return
    if (p.v === 'shop' && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
      if (event.altKey || event.ctrlKey || event.metaKey || working) return
      event.preventDefault()
      const index = p.s.series.findIndex(item => item.id === p.series)
      const last = p.s.series.length - 1
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? last : index + (event.key === 'ArrowRight' ? 1 : -1)
      if (p.s.series[next]) void action('series', p.s.series[next].id)
      return
    }
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    if (event.repeat) return
    if (p.v === 'reveal') revealNext()
    if (p.v === 'inspect') void action('flip')
    if (p.v === 'packs') void stage?.openSeal()
    if (p.v === 'result') {
      if (stagedPack(p)) void stage?.openSeal()
      else callbacks(0)
    }
  })
  document.addEventListener('keydown', (event) => {
    if (p.v !== 'inspect' || working || document.querySelector('dialog[open]')) return
    if (event.key === 'Escape') returnFromInspection()
    else if (!event.altKey && !event.ctrlKey && !event.metaKey && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault()
      if (!event.repeat) void browseInspection(event.key === 'ArrowRight' ? 1 : -1)
    }
  })
  document.addEventListener('visibilitychange', () => {
    game.classList.toggle('graphics-paused', document.hidden)
    if (document.hidden) {
      cancelInspectionVoice()
      cancelInspectionLoad()
      clearInspectionPreloads()
      finishHealthAnimations()
      revealShow?.finish()
    } else if (p.v === 'inspect') scheduleInspectionPreloads()
    syncCardTilt()
    if (p.v === 'fight') scheduleFight()
    if (!document.hidden) void poll()
  })
  compactCards.addEventListener('change', ({ matches }) => {
    revealShow?.finish()
    p.compact = matches
    if (p.exhibitIds.length) {
      p.exhibitIds = placeFeaturedCard(exhibitCards())
      p.exhibitIndex = 0
    }
    if (stage && p.v === 'fight') {
      panel()
      stage.setArenaCompact(matches)
    } else if (stage && p.v === 'packs') panel()
    else if (stage) render()
    if (activeManager && !closePromise) drawSheet()
    syncCardTilt()
  })
  phonePortrait.addEventListener('change', ({ matches }) => {
    if (!matches) teamDraft = teamDraft.filter(Boolean)
    if (sheet === 'team' && !closePromise) {
      quickTeam = false
      teamSeat = teamFormat === 'duel' ? 0 : Math.min(teamDraft.filter(Boolean).length, 2)
      drawSheet()
    }
    if (p.v === 'arena') panel()
  })
  window.addEventListener(
    'pagehide',
    () => {
      disposed = true
      touchStage.removeEventListener('change', syncResourceBudget)
      hideClassTip({ immediate: true })
      cancelInspectionVoice()
      cancelInspectionLoad()
      clearInspectionPreloads()
      finishHealthAnimations()
      syncCardTilt()
      revealShow?.finish()
      clearInterval(pollTimer)
      for (const t of [noticeTimer, combatTimer, artTimer, achievementBannerTimer, achievementBannerExitTimer]) clearTimeout(t)
      clearTimeout(claimResultTimer)
      for (const stop of subscriptions) stop()
      audio.dispose(true)
      releaseThumbnails()
      for (const image of idleThumbnails.values()) disposeThumbnail(image)
      idleThumbnails.clear()
      for (const entry of idlePrints.values()) { resourceBudget.delete(entry); entry.print.dispose() }
      idlePrints.clear()
      stage?.dispose()
    },
    { once: true },
  )
  void boot()
})()
