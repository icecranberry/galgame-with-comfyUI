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
    cupIcon,
    rewardSummaryText,
    claimResultItemsHtml,
    claimAchievementRowsHtml,
    achievementBannerHtml,
    achievementsSheet,
  } = window.HoloViews
  const $ = (id) => document.getElementById(id)
  const game = $('game')
  game.classList.toggle('graphics-paused', document.hidden)
  const showcase = $('showcase')
  const inspectArrows = [...showcase.querySelectorAll('.inspect-arrow')]
  const arenaModes = $('arena-modes')
  arenaModes.innerHTML = Object.entries(window.HoloViews.modes)
    .map(([id, [label]]) => button('mode', label, { value: id, pressed: false })).join('')
  const sceneHeading = $('scene-heading')
  const sceneTitle = sceneHeading.querySelector('h1')
  const sdk = window.LinSheGameSDK,
    audio = window.HoloAudio.createAudio(sdk?.holoAudio?.preferences, sdk?.holoAudio?.load),
    dialog = $('sheet')
  const compactCards = matchMedia('(max-width: 700px) and (orientation: portrait), (max-height: 520px) and (pointer: coarse)')
  const touchStage = matchMedia('(pointer: coarse), (max-width: 700px)')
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
    step: 0,
    reward: null,
    replay: false,
  }
  const tray = new Map(),
    subscriptions = []
  const reduced = matchMedia('(prefers-reduced-motion:reduce)')
  const activeHealthAnimations = new Set()
  const inspectionPrints = new Map()
  let working = false,
    disposed = false,
    sheet = '',
    teamDraft = [],
    teamSeat = 0,
    teamFormat = 'relay',
    teamForBattle = false,
    quickTeam = false,
    catalogSeries = 1,
    noticeTimer,
    combatTimer,
    currentStrike = null,
    readUntil = 0,
    settling = false,
    polling = false,
    pollTimer,
    closePromise,
    artTimer,
    revealShow,
    queuedReveal = false,
    deferredStage = false,
    inspectionLoad,
    inspectionVoice,
    inspectionVoiceTimer,
    inspectionClassPending = false,
    inspectionPreloadFrame,
    tiltRequested = false,
    healthLayer,
    impactBadge,
    stage
  const call = (path, body) =>
    sdk.ext.request(
      path,
      body === undefined ? {} : { method: 'POST', body: { ...body, cardsVersion: p.s?.cardsVersion } },
    )
  let catalogPage = null,
    catalogError = '',
    catalogLoad = 0,
    cardLoadObserver,
    thumbnailVisibility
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
  const { classNames: classes, casterDescription, casterSpecialistDescription, curseDescription, curseSpecialistWeaken } = window.HoloStage
  const teamPageSize = 24
  let teamWrite = Promise.resolve()
  let quickStatus = ''
  const catalogScroll = new Map()
  const catalogPages = new Map()
  const catalogFreshMs = 30_000
  const thumbnails = new Map()
  // Reuse decoded mobile images across the three managers, with a bounded idle
  // pool (~18 MiB at 320 x 448). Live DOM images are never shared between slots.
  const idleThumbnails = new Map()
  function takeIdleThumbnail(url) {
    const image = idleThumbnails.get(url)
    idleThumbnails.delete(url)
    return image
  }
  function disposeThumbnail(image) {
    if (image?.dataset.blobUrl) URL.revokeObjectURL(image.dataset.blobUrl)
  }
  // Keep detached prints intact: their artwork can finish loading and foil animation
  // resumes on reattachment. High rarities retain several drawing surfaces per print.
  const idlePrints = new Map()
  let idlePixels = 0
  function takeIdlePrint(key) {
    const entry = idlePrints.get(key)
    if (!entry) return null
    idlePrints.delete(key)
    idlePixels -= entry.pixels
    return entry.print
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
    const surfaces = ['SSR', 'UR'].includes(item.card.rarity) ? 8 : item.card.isFoil ? 3 : 1
    const pixels = print.canvas.width * print.canvas.height * surfaces
    idlePrints.set(key, { print, pixels })
    idlePixels += pixels
    const budget = 12 * 1024 * 1024
    while (idlePixels > budget) takeIdlePrint(idlePrints.keys().next().value).dispose()
  }
  // Only values used by a printed front belong here. Wallet, stamina, wins and
  // collection order do not invalidate the locally printed card.
  const printFields = ['id','name','characterName','formPrefix','rarity','seriesId','number','classId',
    'skillName','skillEffect','atk','hp','breaks','isFoil','owned','artLayout','artStatus',
    'artUrl','cutoutUrl','sceneSubjectUrl','fallbackPortrait']
  const cachedPrintWidth = 384
  const printJobs = Array.from({ length: 4 }, () => Promise.resolve())
  const pendingPrintWrites = new Set()
  let nextPrintJob = 0
  let printPaint = Promise.resolve()
  let printWrite = Promise.resolve()
  function queuePrintJob(task) {
    const slot = nextPrintJob++ % printJobs.length
    printJobs[slot] = printJobs[slot].then(task).catch(() => {})
    return printJobs[slot]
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
      thumbnails.get(target) === item && item.ticket === ticket && item.nearby
    if (!current()) return
    let stored
    const images = {}
    const releaseImages = () => {
      for (const image of Object.values(images)) image.close?.()
    }
    if (signature) {
      try {
        const record = await sdk.catalogPrints.read(card.id, signature)
        if (current() && record) {
          const layers = await Promise.allSettled(Object.entries(record.images).map(async ([key, blob]) => {
            images[key] = await decodeLayer(blob)
          }))
          if (layers.every(layer => layer.status === 'fulfilled')) stored = { meta: record.meta, images }
        }
      } catch { /* Cached prints are optional. */ }
    }
    if (!current()) {
      releaseImages()
      return
    }
    const paint = printPaint.then(async () => {
      // Leave a frame for the drawer or a scroll gesture between card prints.
      if (current()) await new Promise(resolve => requestAnimationFrame(resolve))
      if (!current()) {
        releaseImages()
        return
      }
      let print
      if (stored) {
        try { print = stage.thumbnail(card, width, stored) } catch { /* Reprint invalid cached layers. */ }
      }
      if (print) {
        item.print = { ...print, dispose() { print.dispose(); releaseImages() } }
      } else {
        releaseImages()
        item.print = stage.thumbnail(card, width)
      }
      target.replaceChildren(item.print.canvas)
      if (print || !signature) return
      void item.print.snapshot().then(snapshot => {
        if (!snapshot || disposed) return
        const write = printWrite.then(() => saveCatalogPrint(card, signature, snapshot)).catch(() => {})
        printWrite = write
        pendingPrintWrites.add(write)
        void write.finally(() => pendingPrintWrites.delete(write))
      }).catch(() => {})
    })
    printPaint = paint.catch(() => {})
    await paint
  }
  function requestCachedPrint(target, item) {
    if (item.mobile) {
      const url = item.card.thumbnailUrl
      if (item.image || item.ticket || !url || closePromise) return
      const cached = takeIdleThumbnail(url)
      if (cached) {
        item.image = cached
        target.replaceChildren(cached)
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
        target.replaceChildren(image)
      })
      return
    }
    if (item.print || item.ticket || closePromise) return
    const card = { ...item.card }
    const stable = card.artStatus !== 'pending' && !card.previewUrl
    const revision = window.HoloStage.catalogPrintRevision
    const key = stable ? JSON.stringify([revision, cachedPrintWidth, ...printFields.map(field => card[field])]) : null
    const signature = sdk?.catalogPrints && revision ? key : null
    item.key = key
    item.print = takeIdlePrint(item.key)
    if (item.print) {
      target.replaceChildren(item.print.canvas)
      return
    }
    const ticket = item.ticket = {}
    void queuePrintJob(() => mountCachedPrint(target, item, card, cachedPrintWidth, signature, ticket))
  }
  const thumbSizes = new ResizeObserver(entries => {
    for (const { target } of entries) {
      const item = thumbnails.get(target)
      if (!item?.nearby || !target.clientWidth) continue
      const pixels = target.clientWidth * (devicePixelRatio || 1) * 1.25
      const width = Math.min(1024, Math.max(item.minWidth, Math.ceil(pixels / 64) * 64))
      if (item.print?.canvas.width === width) continue
      releasePrint(item)
      // Capture the card before rendering: forge updates can mutate it in place.
      // Pending previews are short-lived and may contain a large inline image.
      const card = { ...item.card }
      const stable = card.artStatus !== 'pending' && !card.previewUrl
      item.key = stable ? JSON.stringify([width, card]) : null
      item.print = takeIdlePrint(item.key) ?? stage.thumbnail(card, width)
      target.replaceChildren(item.print.canvas)
    }
  })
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
  function trackThumbnail(cell, card, minWidth = null) {
    const nearby = !thumbnailVisibility
    const tile = cell.closest('.bag-card, .formation-tile, .catalog-tile')
    const item = { card, minWidth, nearby, mobile: touchStage.matches, tile }
    tile?.toggleAttribute('data-thumbnail-away', !nearby)
    thumbnails.set(cell, item)
    if (item.mobile) {
      const cached = takeIdleThumbnail(card.thumbnailUrl)
      if (cached) { item.image = cached; cell.replaceChildren(cached) }
    }
    if (nearby && item.mobile) requestCachedPrint(cell, item)
    else if (nearby) thumbSizes.observe(cell)
    else thumbnailVisibility.observe(cell)
  }
  function clearThumbnail(cell, item) {
    thumbSizes.unobserve(cell)
    if (item) {
      item.ticket = null
      if (item.image) {
        item.image.remove()
        const url = item.image.dataset.thumbnailUrl
        if (disposed || !url) disposeThumbnail(item.image)
        else {
          disposeThumbnail(takeIdleThumbnail(url))
          idleThumbnails.set(url, item.image)
          while (idleThumbnails.size > 32) disposeThumbnail(takeIdleThumbnail(idleThumbnails.keys().next().value))
        }
      }
      item.image = null
    }
    releasePrint(item)
  }
  function releaseThumbnails() {
    cardLoadObserver?.disconnect()
    cardLoadObserver = null
    thumbnailVisibility?.disconnect()
    thumbnailVisibility = null
    thumbSizes.disconnect()
    bagNameSizes.disconnect()
    for (const [cell, item] of thumbnails) clearThumbnail(cell, item)
    thumbnails.clear()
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
    if (!s.cardsDelta || s.cards.length || s.cardsVersion !== p.s?.cardsVersion) catalogPages.clear()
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
    p.s = s
    syncTray(s.tray)
    if (!s.packs.some((pack) => pack.id === p.packId)) p.packId = s.packs[0]?.id || null

    if (p.inspect) p.inspect = s.cards.find((c) => c.id === p.inspect.id) || p.inspect
    hud()
    enqueueAchievements(s.achievements?.pending)
    if (sheet === 'achievements' && !closePromise) drawSheet()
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
    if (reduced.matches) banner.querySelector('.ach-cup.is-rainbow')?.pauseAnimations()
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
    $('shuffle').disabled = $('plinth-shuffle').disabled = p.s.cards.length <= 5
    $('plinth-shuffle').hidden = !p.s.cards.length
    $('tray-count').hidden = tray.size === 0
    $('tray-count').textContent = tray.size
    const pending = [...tray.values()].filter((s) => s === 'pending').length
    const label = `显影槽，${pending} 张显影中，${tray.size - pending} 张可检视`
    $('tray').setAttribute('aria-label', label)
    $('tray').title = label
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
    game.style.setProperty('--pack-accent', sheet === 'catalog' ? seriesInk[catalogSeries - 1] : stageAccent)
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
  function panel(transition = false) {
    if (disposed || !p.s) return
    const openArenaDetails = game.dataset.view === 'arena' && p.v === 'arena'
      ? [...$('panel').querySelectorAll('details[open]')].map(details => details.classList[0]) : []
    game.dataset.view = p.v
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
    sceneTitle.innerHTML = view.heading
    fitCardTitle()
    $('panel').innerHTML = view.body
    for (const className of openArenaDetails) {
      const details = $('panel').querySelector('details.' + className)
      if (details) details.open = true
    }
    if (classTipTrigger && !classTipTrigger.isConnected) hideClassTip({ immediate: true })
    const duelDock = $('inspect-duel-dock')
    duelDock.hidden = !view.panelAction
    duelDock.innerHTML = view.panelAction || ''
    if (combatLog) $('combat-log').replaceWith(combatLog)
    $('primary-dock').innerHTML = view.command
    $('inspect-actions').innerHTML = p.v === 'inspect' && !p.phonePortrait ? inspectActions(p) : ''
    const meters = $('battle-energy')
    if (meters.contains(tipTrigger)) hideSkillTip()
    meters.innerHTML = p.v === 'fight' ? energyMeters(p.battle, p.energy) : ''
    meters.hidden = !meters.firstElementChild
    finishHealthAnimations()
    healthLayer?.remove()
    impactBadge?.remove()
    $('stage-tools').innerHTML = stageTools(p)
    healthLayer = $('stage-tools').querySelector('.card-health-layer')
    impactBadge = $('impact')
    if (healthLayer) $('stage').append(healthLayer)
    if (impactBadge) $('stage').append(impactBadge)
    if (p.v === 'fight') paintMatchup()
    const inspecting = p.v === 'inspect'
    const revealing = p.v === 'reveal' && p.revealedSlots.length < p.opened.length
    const opening = (p.v === 'packs' || p.v === 'result') && Boolean(stagedPack(p))
    const resultCard = p.v === 'result' && !opening
    syncInspectionArrows()
    showcase.setAttribute('aria-label', inspecting ? `${p.inspect.name}，可点按翻转或拖动旋转`
      : revealing ? '互动展示台，按回车或空格翻牌'
      : opening ? '拆包台，按回车或空格拆包'
      : resultCard ? '结算卡片，点击或按回车检视' : '互动展示台')
    if (inspecting || revealing || opening || resultCard) {
      showcase.tabIndex = 0
      showcase.setAttribute('aria-keyshortcuts', inspecting ? 'Enter Space ArrowLeft ArrowRight' : 'Enter Space')
    } else {
      showcase.removeAttribute('tabindex')
      showcase.removeAttribute('aria-keyshortcuts')
    }
    $('nav').innerHTML = Object.entries(sections)
      .map(
        ([key, [icon, label]]) =>
          `<button class="tcg-foil-edge" data-do="${key}"${currentTab() === key ? ' aria-current="page"' : ''}><small aria-hidden="true">${icon}</small><span>${label}</span></button>`,
      )
      .join('')
    if (transition && !reduced.matches)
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
  function chooseExhibit(shuffle = false) {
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
    p.exhibitIds = placeFeaturedCard(batch.slice(0, 5))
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
    if (p.v !== 'reveal' || !p.compact || working || dialog.open || p.foilPresentation ||
        p.revealedSlots.length !== p.opened.length) return
    const next = p.activeRevealIndex + direction
    if (next < 0 || next >= p.opened.length) return
    p.revealIndex = next
    stage.selectReveal(next)
    panel()
    audio.play('page')
  }
  function syncCardTilt() {
    const active = Boolean(!disposed && !document.hidden && !dialog.open && !reduced.matches &&
      (p.v === 'inspect' || (p.v === 'binder' && p.compact && p.exhibitIds.length)))
    if (tiltRequested === active) return
    tiltRequested = active
    if (!active) stage?.setTilt(0, 0)
    void sdk?.ui.cardTilt?.(active).catch(() => {})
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
      stage.revealPack(p.opened, p.revealedSlots, p.compact, p.activeRevealIndex)
    } else if (p.v === 'inspect') stage.showInspect(inspectWithNewBadge(p.inspect), p.foilPresentation?.sweep ?? 1, p.compact, inspectDirection, frontSheet)
    else if (p.v === 'binder') {
      if (p.compact && p.exhibitIds.length) stage.showCarousel(exhibitCards(), p.exhibitIndex)
      else stage.showBinder(exhibitCards(), p.exhibitRound)
    }
    else if (p.v === 'arena') {
      const cards = p.s.team.map((id) => p.s.cards.find((c) => c.id === id)).filter(Boolean)
      const count = window.HoloStage.isTeamMode(p.mode) ? 3 : 1
      stage.showArena(
        cards.slice(0, count).map((c, i) => ({ ...c, key: `p${i + 1}`, side: 'player' })),
        { preview: true, mode: p.mode, homePreview: touchStage.matches, portraitPreview: p.phonePortrait },
      )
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
    queuedReveal = false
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
    audio.setScene(sceneForView(v))
    if (v === 'binder' && p.v !== 'binder' && !returningToExhibit) chooseExhibit()
    if (v === 'inspect' && p.inspectSource.kind === p.v)
      stage.captureInspectionOrigin(p.inspect.id, p.v === 'reveal' ? p.inspectSource.entries[p.inspectSource.index] : undefined)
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
    const switching = dialog.open && sheet !== id
    hideClassTip({ immediate: true })
    cancelInspectionVoice()
    cancelInspectionLoad()
    if (sheet === 'bag' && id !== 'bag') newBagCards.clear()
    sheet = id
    quickTeam = false
    teamForBattle = id === 'team' && forBattle
    if (id === 'team') {
      const next = [0, 1, 2].find(index => !teamDraft[index] || sealedTeamCard(teamDraft[index]))
      teamSeat = teamFormat === 'duel' ? 0 : next ?? 0
    }
    updatePackAccent()
    stage?.setCatalogOverlay(touchStage.matches || id === 'catalog')
    releaseThumbnails()
    drawSheet()
    if (!dialog.open) dialog.showModal()
    // Keep the opaque drawer and its backdrop in place when changing tabs.
    // Cancel the previous content animation on rapid taps instead of stacking fades.
    if (switching) {
      const body = $('sheet-body')
      for (const animation of body.getAnimations()) animation.cancel()
      body.animate([{ opacity: .65 }, { opacity: 1 }], { duration: 300 })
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
    if (touchStage.matches || sheet === 'catalog') stage?.setCatalogOverlay(true, true)
    // Wait for the actual CSS exit, including slow frames; a wall-clock timer
    // can remove a drawer before the compositor has shown its final frame.
    closePromise = Promise.allSettled(dialog.getAnimations().map(animation => animation.finished)).then(() => {
      dialog.close()
      if (sheet === 'bag') newBagCards.clear()
      releaseThumbnails()
      $('sheet-body').replaceChildren()
      dialog.classList.remove('closing')
      sheet = ''
      closePromise = null
      stage?.setCatalogOverlay(false)
      updatePackAccent()
      syncCardTilt()
      if (restoreAttributesFocus && p.compact && document.activeElement === document.body) {
        $('primary-dock').querySelector('[data-do="attributes"]')?.focus({ preventScroll: true })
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
  function filterControls(scope, compact = false, open = false) {
    const sortOptions = scope === 'bag' ? bagSortOptions : scope === 'team' ? teamSortOptions : null
    const sort = scope === 'bag' ? bagSort : teamSort
    const choices = {
      seriesId: ['卡包系列', seriesNames.map((name, i) => [i + 1, name])],
      rarity: ['稀有度', [...ranks].reverse().map(rank => [rank, rank])],
      classId: ['职阶', Object.entries(classes)],
    }
    const search = `<label class="card-search"><input type="search" data-card-search="${scope}" aria-label="搜索卡片" placeholder="搜索卡名、角色或编号" enterkeyhint="search" value="${escape(searchQueries[scope])}"></label>`
    const options = Object.entries(filters[scope])
        .map(([key, value]) => {
          const [name, options] = choices[key]
          return `<label><span>${name}</span><select data-filter="${key}" aria-label="${name}"><option value="">全部</option>${options.map(([id, text]) => `<option value="${id}"${String(id) === value ? ' selected' : ''}>${text}</option>`).join('')}</select></label>`
        })
        .join('') +
      foilFilter(foilOnly[scope]) +
      (sortOptions ? `<label><span>排序</span><select id="${scope}-sort" aria-label="排序">${Object.entries(sortOptions)
        .map(([id, option]) => `<option value="${id}"${sort === id ? ' selected' : ''}>${option.label}</option>`).join('')}</select></label>` : '')
    if (!compact) return `<div class="filter-controls">${search}${options}</div>`
    const filtered = foilOnly[scope] || Object.values(filters[scope]).some(Boolean)
    return `<div class="filter-controls formation-toolbar">${search}
      <details class="formation-filters"${open ? ' open' : ''}><summary class="plain"${filtered ? ' data-filtered' : ''}>筛选与排序<i aria-hidden="true"></i></summary>
        <div class="formation-filter-options">${options}${formationPassive(false)}</div>
      </details></div>`
  }
  function moveTeamCard(id, to) {
    const from = teamDraft.indexOf(id)
    if (from < 0 || to < 0 || to >= teamDraft.length || from === to) return
    teamDraft.splice(to, 0, ...teamDraft.splice(from, 1))
    teamChanged()
  }
  function sealedTeamCard(id) {
    return p.mode === 'cup' && p.s.season.cup.locked.includes(id)
  }
  function updateFormationPick(pick) {
    const id = pick.dataset.value
    const order = teamDraft.indexOf(id)
    const selected = order >= 0 && (teamFormat === 'relay' || order === 0)
    const locked = sealedTeamCard(id)
    pick.disabled = locked || (!p.phonePortrait && teamFormat === 'relay' && teamDraft.length >= 3 && !selected)
    pick.setAttribute('aria-pressed', String(selected))
    const mark = pick.querySelector('.formation-mark')
    mark.hidden = !locked && !selected
    mark.textContent = locked ? '已晋级' : selected ? '顺位 0' + (order + 1) : ''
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
      const status = dialog.querySelector('.quick-team-status')
      if (status) status.textContent = text
    }
    void saveFormation(ids).then(() => feedback('已保存'), () => feedback('保存失败，请重试'))
  }
  function drawFormation(body, initialCount = teamPageSize) {
    const filtersOpen = body.querySelector('.formation-filters')?.open
    const bondsOpen = body.querySelector('.bond-summary, .bond-options')?.open
    releaseThumbnails()
    body.innerHTML = `<div class="formation-workspace"><div class="formation-roster"></div>
      <section class="formation-library">${filterControls('team', p.phonePortrait, filtersOpen)}<div class="team-scroll"><div class="formation-grid"></div></div></section></div>
      <div class="formation-actions"></div>`
    observeThumbnailViewport(body.querySelector('.formation-workspace'))
    drawFormationCards(body, initialCount)
    redrawFormation(bondsOpen)
  }
  function drawFormationCards(body, initialCount = teamPageSize) {
    const grid = body.querySelector('.formation-grid')
    cardLoadObserver?.disconnect()
    for (const cell of grid.querySelectorAll('[data-card-print]')) {
      thumbnailVisibility?.unobserve(cell)
      clearThumbnail(cell, thumbnails.get(cell))
      thumbnails.delete(cell)
    }
    grid.replaceChildren()
    const matches = filteredCards(p.s.cards, 'team').sort(teamSortOptions[teamSort].compare)
    let loaded = 0
    function appendCards(count) {
      const batch = matches.slice(loaded, loaded + count)
      grid.insertAdjacentHTML('beforeend', batch.map(formationTile).join(''))
      for (const card of batch) {
        const tile = grid.children[loaded++]
        updateFormationPick(tile.querySelector('.formation-pick'))
        if (stage) trackThumbnail(tile.querySelector('[data-card-print]'), card, 160)
      }
      cardLoadObserver.disconnect()
      if (loaded < matches.length) cardLoadObserver.observe(grid.lastElementChild)
    }
    cardLoadObserver = new IntersectionObserver(entries => {
      if (!grid.isConnected || closePromise || sheet !== 'team') return
      if (entries.some(entry => entry.isIntersecting && entry.target === grid.lastElementChild)) appendCards(teamPageSize)
    })
    if (matches.length) appendCards(initialCount)
    else grid.innerHTML = '<p class="copy">没有符合条件的已收录卡片。</p>'
  }
  function redrawFormation(bondsOpen) {
    const roster = dialog.querySelector('.formation-roster')
    const phone = p.phonePortrait
    const focused = document.activeElement
    const restore = roster.contains(focused) && focused.matches('[data-do]:focus-visible')
    const passive = roster.querySelector('.formation-passive')
    const restorePassive = focused === passive?.firstElementChild
    const scroll = roster.scrollTop
    for (const cell of roster.querySelectorAll('[data-card-print]')) {
      thumbnailVisibility?.unobserve(cell)
      clearThumbnail(cell, thumbnails.get(cell))
      thumbnails.delete(cell)
    }
    const seats = teamDraft.map(id => p.s.cards.find(card => card.id === id))
    const chosen = seats.filter(Boolean)
    const active = teamFormat === 'duel' ? chosen.slice(0, 1) : chosen
    const foilTotal = filters.team.seriesId
      ? p.s.packFoilCount?.[filters.team.seriesId] ?? 0
      : p.s.totalFoilCount ?? p.s.cards.filter(card => card.isFoil).length
    const slots = Array.from({ length: teamFormat === 'duel' ? 1 : 3 }, (_, i) => {
      if (phone) {
        const card = seats[i]
        return `<li>${button('team-seat', lineupSeat(card, i, card && sealedTeamCard(card.id) ? '已晋级' : '', teamFormat === 'duel', true), {
          value: i, style: 'formation-seat', pressed: teamSeat === i,
        })}</li>`
      }
      const card = active[i]
      const order = i ? '顺位 0' + (i + 1) : '01 / 队长'
      if (!card) return `<li data-order="${i}"><small>${order}</small><strong>待选卡片</strong></li>`
      return `<li data-order="${i}" draggable="true" data-member="${escape(card.id)}" data-skill-card>
        <div class="formation-member">${thumbnail(card)}<div><small>${order}${sealedTeamCard(card.id) ? ' · 已晋级' : ''}</small>${formationHeading(card)}${formationStats(card)}</div></div>
        ${formationStamina(card)}${formationSkill(card)}<div>${i ? button('team-earlier', '前移', { value: card.id }) : ''}${button('remove-team', '移出', { value: card.id })}</div></li>`
    }).join('')
    const teamTabs = teamForBattle ? '' : `<div class="mode-tabs">${button('team-format', '1v1 单挑', { value: 'duel', pressed: teamFormat === 'duel' })}${button('team-format', '3v3 车轮', { value: 'relay', pressed: teamFormat === 'relay' })}</div>`
    const confirm = teamForBattle
      ? battleButton('start-selected-team', '开始对战', active, { disabled: active.length !== (teamFormat === 'duel' ? 1 : 3) || active.some(card => sealedTeamCard(card.id)) })
      : primary('save-team', quickTeam ? '完成' : '确定编队', { disabled: quickTeam ? chosen.length !== 3 : !chosen.length })
    const quick = teamFormat === 'relay' ? button('quick-team', quickTeam ? `快速编队 ${chosen.length}/3` : '快速编队', {
      pressed: quickTeam, style: 'plain quick-team', title: '重新点选三张卡，满员自动保存。再点已选卡可换人。',
    }) : ''
    const bondWasOpen = bondsOpen ?? roster.querySelector('.bond-summary, .bond-options')?.open
    const bonds = teamFormat === 'relay' ? bondSummary(chosen, { compact: phone, open: bondWasOpen }) : ''
    roster.innerHTML = phone ? `${teamTabs}<ol class="arena-lineup" data-size="${teamFormat === 'duel' ? 1 : 3}">${slots}</ol>${bonds}`
      : `<div class="formation-header">${teamTabs}${foilCount(foilTotal)}${formationPassive(passive?.open)}</div><ol class="formation">${slots}</ol>${bonds}`
    const selected = seats[teamSeat]
    const seatActions = phone && selected && teamFormat === 'relay'
      ? (teamSeat ? button('team-earlier', '前移', { value: selected.id }) : '') + button('remove-team', '移出', { value: selected.id })
      : ''
    const status = quickTeam ? `<small class="quick-team-status" role="status">${escape(quickStatus)}</small>` : ''
    dialog.querySelector('.formation-actions').innerHTML = quick + status + seatActions + confirm
      + (phone ? '<div class="formation-save-status" role="status"></div>' : '')
    roster.scrollTop = scroll
    if (restore) {
      const value = focused.dataset.value
      roster.querySelector(`[data-do="${CSS.escape(focused.dataset.do)}"]${value ? '[data-value="' + CSS.escape(value) + '"]' : ''}`)?.focus({ preventScroll: true })
    }
    if (restorePassive) roster.querySelector('.formation-passive > summary').focus({ preventScroll: true })
    for (const cell of roster.querySelectorAll('[data-card-print]')) {
      const card = active.find(card => card.id === cell.dataset.cardPrint)
      if (stage && card) trackThumbnail(cell, card, 160)
    }
    for (const pick of dialog.querySelectorAll('.formation-pick')) updateFormationPick(pick)
  }
  function drawCatalog(body) {
    const restoreTabFocus = document.activeElement?.dataset.do === 'catalog-series'
    const tabs = seriesNames.map((name, i) =>
      button('catalog-series', escape(name), { style: 'plain tcg-foil-edge', value: i + 1, pressed: i + 1 === catalogSeries }),
    ).join('')
    body.innerHTML = `<div class="catalog-toolbar"><div class="mode-tabs" aria-label="卡包系列" role="group">${tabs}</div><div class="catalog-options">${filterControls('catalog')}<p class="catalog-count" hidden></p></div><div class="catalog-standing-notice" hidden></div></div>
      <div class="catalog-viewport" role="region" tabindex="0" aria-label="${escape(seriesNames[catalogSeries - 1])}"></div>`
    if (restoreTabFocus) {
      body.querySelector(`[data-do="catalog-series"][data-value="${catalogSeries}"]`)?.focus({ preventScroll: true })
    }
    updateCatalog(body)
  }
  function updateCatalogSummary(body) {
    const count = body.querySelector('.catalog-count')
    count.hidden = !catalogPage
    if (catalogPage) count.innerHTML = `<span>已收录 <b>${catalogPage.owned} / ${catalogPage.total}</b></span>${foilCount(catalogPage.packFoilCount ?? 0)}<span>虹彩闪粉 <b>${p.s.wallet.dust}</b></span>`
    const shortage = catalogPage?.standingShortage
    const standingNotice = body.querySelector('.catalog-standing-notice')
    standingNotice.hidden = !shortage
    if (shortage) standingNotice.innerHTML = `<span>${escape(shortage.count)} 位角色的表情立绘缺少一半或更多，卡面将复用现有素材。</span>${button('manage-standings', '补齐表情立绘', { value: shortage.characterId })}`
  }
  function updateCatalog(body) {
    updateCatalogSummary(body)
    drawCatalogCards(body)
    if (!catalogPage) return
    const viewport = body.querySelector('.catalog-viewport')
    viewport.scrollTop = catalogScroll.get(catalogSeries) ?? 0
  }
  function drawCatalogCards(body) {
    releaseThumbnails()
    const viewport = body.querySelector('.catalog-viewport')
    const busy = !catalogPage && !catalogError
    const cards = catalogPage ? filteredCards(catalogPage.cards, 'catalog') : []
    let content = '<p class="copy" role="status">正在翻阅图鉴…</p>'
    if (catalogPage) {
      content = cards.length ? `<div class="catalog-grid">${cards.map(card => catalogTile(card, p.s.wallet.dust)).join('')}</div>` : '<p class="copy">该筛选条件下没有卡片。</p>'
    } else if (catalogError) {
      content = `<p class="copy" role="status">${escape(catalogError)}</p>${button('catalog', '重新翻阅')}`
    }
    viewport.setAttribute('aria-busy', String(busy))
    viewport.innerHTML = content
    if (!cards.length) return
    observeThumbnailViewport(viewport)
    const byId = new Map(cards.map(card => [card.id, card]))
    for (const cell of viewport.querySelectorAll('[data-card-print]')) {
      const card = byId.get(cell.dataset.cardPrint)
      if (card) trackThumbnail(cell, card)
    }
  }
  function observeThumbnailViewport(viewport) {
    thumbnailVisibility = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        const item = thumbnails.get(target)
        if (!item) continue
        item.nearby = isIntersecting
        item.tile?.toggleAttribute('data-thumbnail-away', !isIntersecting)
        if (isIntersecting && (item.mobile || item.minWidth === null)) requestCachedPrint(target, item)
        else if (isIntersecting) thumbSizes.observe(target)
        else clearThumbnail(target, item)
      }
    }, { root: viewport, rootMargin: '160px 0px' })
  }
  function updateCatalogTile(card) {
    const body = $('sheet-body')
    const selector = `.catalog-tile[data-value="${CSS.escape(card.id)}"]`
    const tile = body.querySelector(selector)
    if (!tile) return
    const cell = tile.querySelector('[data-card-print]')
    if (cell) {
      thumbnailVisibility?.unobserve(cell)
      clearThumbnail(cell, thumbnails.get(cell))
      thumbnails.delete(cell)
    }
    const focused = document.activeElement === tile
    tile.outerHTML = catalogTile(card, p.s.wallet.dust)
    const updatedTile = body.querySelector(selector)
    const updatedCell = updatedTile.querySelector('[data-card-print]')
    if (updatedCell) {
      trackThumbnail(updatedCell, card)
      if (!cell && !reduced.matches) updatedCell.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 })
    }
    if (focused) updatedTile.focus({ preventScroll: true })
  }
  function applyFavorite(ids, { id, selected }) {
    if (!selected) return ids.filter(item => item !== id)
    return ids.includes(id) || ids.length >= 5 ? ids : [...ids, id]
  }
  function selectedFavorites() {
    return favoriteChanges.reduce(applyFavorite, p.s.favorites || [])
  }
  function trackBagTile(tile, card) {
    bagNameSizes.observe(tile.querySelector('.bag-card-name'))
    if (stage) trackThumbnail(tile.querySelector('[data-card-print]'), card)
  }
  function drawBag(body, initialCount = teamPageSize) {
    const favorites = selectedFavorites()
    const packs = p.s.packs.length
    body.innerHTML = `<div class="favorite-summary"><strong>展台最爱 <b aria-live="polite">${favorites.length} / 5</b></strong>
      ${packs ? button('stock', `未拆卡包 <b>${packs}</b>`, { style: 'bag-stock' }) : ''}</div>
      ${filterControls('bag')}<div class="team-scroll bag-scroll" role="region" tabindex="0" aria-label="背包卡片">
        <div class="catalog-grid bag-grid"${favorites.length >= 5 ? ' data-full' : ''}></div></div>`
    drawBagCards(body, initialCount)
  }
  function drawBagCards(body, initialCount = teamPageSize) {
    releaseThumbnails()
    const viewport = body.querySelector('.bag-scroll')
    const grid = viewport.firstElementChild
    grid.replaceChildren()
    const cards = bagCards()
    if (!cards.length) {
      grid.innerHTML = '<p class="copy">没有符合条件的卡片。</p>'
      return
    }
    if (stage) observeThumbnailViewport(viewport)
    let loaded = 0
    function appendCards(count = teamPageSize) {
      const favorites = selectedFavorites()
      const batch = cards.slice(loaded, loaded + count)
      grid.insertAdjacentHTML('beforeend', batch.map(card => bagTile(card, favorites.includes(card.id), newBagCards.has(card.id))).join(''))
      for (const card of batch) trackBagTile(grid.children[loaded++], card)
      cardLoadObserver.disconnect()
      if (loaded < cards.length) cardLoadObserver.observe(grid.lastElementChild)
    }
    cardLoadObserver = new IntersectionObserver(entries => {
      if (!grid.isConnected || closePromise || sheet !== 'bag') return
      if (entries.some(entry => entry.isIntersecting && entry.target === grid.lastElementChild)) appendCards()
    }, { root: viewport, rootMargin: '0px 0px 200px' })
    appendCards(initialCount)
  }
  function updateBagTile(card) {
    const selector = `.bag-print[data-value="${CSS.escape(card.id)}"]`
    const print = dialog.querySelector(selector)
    if (!print) return
    const tile = print.closest('.bag-card')
    const cell = print.querySelector('[data-card-print]')
    const focused = tile.contains(document.activeElement) ? document.activeElement.dataset.do : ''
    bagNameSizes.unobserve(print.querySelector('.bag-card-name'))
    thumbnailVisibility?.unobserve(cell)
    clearThumbnail(cell, thumbnails.get(cell))
    thumbnails.delete(cell)
    tile.outerHTML = bagTile(card, selectedFavorites().includes(card.id), newBagCards.has(card.id))
    const updated = dialog.querySelector(selector).closest('.bag-card')
    trackBagTile(updated, card)
    if (focused) updated.querySelector(`[data-do="${focused}"]`)?.focus({ preventScroll: true })
  }
  function refreshHearts() {
    if (sheet !== 'bag') return
    const ids = selectedFavorites()
    const grid = dialog.querySelector('.bag-grid')
    if (!grid) return
    grid.toggleAttribute('data-full', ids.length >= 5)
    dialog.querySelector('.favorite-summary b').textContent = `${ids.length} / 5`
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
      achievements: '成就奖杯',
      rules: '收藏馆手册',
    }
    $('manager-tabs').hidden = teamForBattle || !['catalog', 'team', 'bag'].includes(sheet)
    for (const tab of $('manager-tabs').children) tab.setAttribute('aria-pressed', String(tab.dataset.do === sheet))
    dialog.dataset.sheet = sheet
    if (sheet === 'attributes') {
      const card = p.v === 'reveal' ? p.opened[p.activeRevealIndex] : p.inspect
      $('sheet-title').innerHTML = cardName({ name:card.name, isFoil:p.foilPresentation?.showFoil ?? card.isFoil })
    } else $('sheet-title').textContent = titles[sheet]
    const body = $('sheet-body')
    if (sheet === 'team') {
      drawFormation(body)
      return
    }
    if (sheet === 'catalog') {
      drawCatalog(body)
      return
    }
    if (sheet === 'bag') {
      drawBag(body)
      return
    }
    let html = ''
    if (sheet === 'more') {
      html = '<div class="phone-menu-actions">' +
        button('audio', '声音设置') + button('rules', '玩法说明') + '</div>'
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
      html = `<h3>撕包与收藏</h3><p>每包一张，拆包时会一起开启最多 ${p.s?.openBatchLimit ?? 5} 包。保底按主题弹累计，5 包内至少出一张 SR 或以上，15 包内至少出一张 SSR 或以上，30 包内至少出一张 UR。抽到某档或更高时，该档重新计数。高阶包至少开出 SR。</p>
      <h3>突破与闪卡</h3><p>同一角色在同一弹的卡，每提升一阶稀有度，基础 ATK 与 HP 增加 15%。同款卡最多突破 ${p.s?.maxBreaks ?? 5} 次，每次增加基础 ATK 与 HP 的 5%。在单卡检视中，可按图鉴合成的原价消耗闪粉，突破一次。卡牌分为普通与闪卡两种，闪卡在突破后的属性上独立乘以 1.1。N、R 的出闪率为 10%，SR 为 8%，SSR 为 6%，UR 为 5%。普通卡抽到同款闪卡可永久升格为闪卡并继承突破，闪粉也可用于在检视台升格闪卡或图鉴合成。</p>
      <h3>名字竞技场</h3><p>${escape(classes.saber)}克制${escape(classes.shielder)}，${escape(classes.shielder)}克制${escape(classes.ranger)}，${escape(classes.ranger)}克制${escape(classes.saber)}；${escape(classes.caster)}与${escape(classes.ex)}互相克制。克制伤害 ×1.25。车轮战按编队顺位登场。谱系、职阶与角色羁绊可触发援护，每条羁绊加成 15% 奖券与闪粉，最多 45%。三张同谱系或同角色异形态解锁合体奥义。五卡乱斗由队长与四名对手自由混战，最后存活的卡牌获胜。</p>
      <p><b>${escape(classes.caster)}</b> · ${escape(casterDescription)} 三张${escape(classes.caster)}同队出战时触发同阶特化，${escape(casterSpecialistDescription)}</p>
      <p><b>${escape(classes.ex)}</b> · ${escape(curseDescription)} 三张${escape(classes.ex)}组成同阶特化，降幅提高到 ${curseSpecialistWeaken}%。</p>
      <h3>技能与奇招</h3><p>连击、破盾、中毒都能单卡生效。毒伤取决于施毒者的攻击，再中毒会刷新时间。弹弓和回马枪另有奇招，全队每场只在首次符合条件时判定一次。</p>
      <p>两张日常系让队内 N、R 的首击增强 15%，三张增强 30%。</p>
      <h3>精力与轮换</h3><p>上阵耗一格，休息恢复一格。零格仍可上场，攻血降低 25%，技能封印。每局结算奖券固定额外 +35%。风向每三局更换，期间可免费刷新一次。</p>
      <p>每局结算奖券，获胜可得卡包。连胜、险胜或乱斗夺冠升级为高阶包。稀有卡画在后台显影，开包进度和胜负都自动保存。</p>
      <h3>成就奖杯</h3><p>拆包、集卡、闪卡升格与竞技场对决均会累计成就进度，达成后可领取奖券、虹彩闪粉或卡包奖励，高难成就会赠送高阶卡包。</p>`
    if (sheet === 'audio') {
      const { muted, music, effects } = audio.settings
      const slider = (key, label, value) => `<label class="volume"><span>${label}</span><input data-volume="${key}" type="range" min="0" max="100" value="${Math.round(value * 100)}"><output>${Math.round(value * 100)}%</output></label>`
      html = button('mute', muted ? '开启声音' : '静音', { pressed: muted }) +
        slider('music', '背景音乐', music) + slider('effects', '音效', effects)
    }
    if (sheet === 'stock')
      html = `<div class="stock-list">${p.s.packs.map((pack) => button('pick-pack', `<img src="${cover(pack.seriesId)}" alt=""><span><b>${seriesNames[pack.seriesId - 1]}</b><small>${{ starter: '新手包', premium: '高阶包', standard: '标准包' }[pack.kind] || '卡包'}</small></span>`, { value: pack.id, style: 'stock-pack' })).join('')}</div>`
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
        const lines = [
          { text: `胜者 ${result.winner} · 败者 ${result.loser || '—'} · 得分 ${result.score} · ${result.kills} 击杀 · 第 ${result.rank} 名` },
          { text: `致命一击　${result.finisher || '—'}` },
          ...battle.events,
        ]
        report.replaceChildren(...lines.filter(line => line.text).map(combatLogEntry))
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
      setTimeout(() => prompt.close(result), reduced.matches ? 0 : 300)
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
    prompt.showModal()
    return new Promise(resolve => prompt.addEventListener('close', () => resolve(prompt.returnValue === 'confirm'), { once: true }))
  }

  let claimResultTimer = 0
  let claimAutoFollow = true
  const closeClaimResult = () => {
    const prompt = $('claim-result')
    if (!prompt?.open || prompt.classList.contains('closing')) return
    prompt.classList.remove('is-revealing')
    const instant = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
    if (instant) {
      prompt.close('ok')
      return
    }
    prompt.classList.add('closing')
    clearTimeout(claimResultTimer)
    claimResultTimer = setTimeout(() => {
      prompt.classList.remove('closing')
      if (prompt.open) prompt.close('ok')
    }, 300)
  }

  const showClaimResult = (claimed) => {
    const prompt = $('claim-result')
    if (!prompt || typeof prompt.showModal !== 'function') return
    const sub = $('claim-result-sub')
    const items = $('claim-result-items')
    const count = Math.max(0, Number(claimed?.count) || 0)
    const entries = Array.isArray(claimed?.entries) ? claimed.entries : []
    const list = $('claim-achievements')
    if (sub) sub.textContent = count > 0 ? `已领取 ${count} 项成就奖励` : '奖励已到账'
    list.innerHTML = claimAchievementRowsHtml(entries)
    if (reduced.matches) list.querySelectorAll('.ach-cup.is-rainbow').forEach(cup => cup.pauseAnimations())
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
    prompt.classList.toggle('is-revealing', !reduced.matches)
    if (!prompt.open) prompt.showModal()
  }
  async function loadCatalog(series, { refresh = false } = {}) {
    const showing = sheet === 'catalog' && series === catalogSeries
    if (closePromise || disposed || (refresh ? !showing : showing && !catalogError)) return
    saveCatalogScroll()
    if (!refresh) {
      catalogSeries = series
      const cached = catalogPages.get(series)
      catalogPage = cached && Date.now() - cached.fetched < catalogFreshMs ? cached.page : null
      catalogError = ''
      openSheet('catalog')
      if (catalogPage) return
    }
    const version = ++catalogLoad
    const cardsVersion = p.s.cardsVersion
    let result = null,
      issue = ''
    try {
      result = await call('/catalog?seriesId=' + series)
    } catch (error) {
      issue = error.message || '图鉴加载失败。'
    }
    if (disposed || closePromise || sheet !== 'catalog' || series !== catalogSeries || version !== catalogLoad) return
    if (refresh && !result) return
    const previous = catalogPage
    catalogPage = result
    if (result && cardsVersion === p.s.cardsVersion) catalogPages.set(series, { page: result, fetched: Date.now() })
    catalogError = issue
    // Revision tracks artwork, not ownership. Compare the actual list before
    // keeping its nodes, including when a refresh returns the same revision.
    const previousVisible = previous ? filteredCards(previous.cards, 'catalog') : []
    const nextVisible = result ? filteredCards(result.cards, 'catalog') : []
    if (refresh && previous && cardsVersion === p.s.cardsVersion &&
        previous.cards.length === result.cards.length &&
        previous.cards.every((card, i) => card.id === result.cards[i]?.id && card.owned === result.cards[i].owned &&
          card.available === result.cards[i].available && card.craftCost === result.cards[i].craftCost) &&
        previousVisible.length === nextVisible.length && previousVisible.every((card, i) => card.id === nextVisible[i].id) &&
        JSON.stringify(previous.standingShortage) === JSON.stringify(result.standingShortage)) {
      updateCatalogSummary($('sheet-body'))
      for (const [i, card] of result.cards.entries()) {
        const old = previous.cards[i]
        if (old.printVisible !== card.printVisible || old.thumbnailUrl !== card.thumbnailUrl || printFields.some(key => old[key] !== card[key])) updateCatalogTile(card)
      }
      return
    }
    updateCatalog($('sheet-body'))
  }
  async function refreshStandingAssets() {
    let state
    try { state = await call('/state') } catch { return }
    if (disposed) return
    setState(state)
    if (p.v !== 'fight') render()
    if (sheet === 'catalog') await loadCatalog(catalogSeries, { refresh: true })
    if (sheet === 'bag' && !closePromise) {
      const scroll = dialog.querySelector('.bag-scroll').scrollTop
      const count = dialog.querySelectorAll('.bag-card').length
      drawBag($('sheet-body'), Math.max(teamPageSize, count))
      dialog.querySelector('.bag-scroll').scrollTop = scroll
    }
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
      .filter(card => card.owned || card.id === key).map(card => card.id)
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
    const card = p.s.cards.find(card => card.id === (result?.id ?? entry)) || result || (source.kind === 'result' ? resultDisplayCard() : null)
    return { card, result }
  }
  function inspectWithNewBadge(card) {
    const source = p.inspectSource
    const receipt = source?.kind === 'reveal' && p.opened[source.entries[source.index]]
    return receipt && window.HoloStage.isNewReveal(receipt) ? {...card,newBadge:true} : card
  }
  function inspectCard(source, index = source.index, direction = 0, frontSheet) {
    const { card, result } = inspectCardAt(source, index)
    if (!card) return
    clearTimeout(artTimer)
    artTimer = null
    source.index = index
    p.inspectSource = source
    p.inspectResult = result
    p.inspect = card
    const resultEntry = p.v === 'result' && source.kind === 'result'
    if (resultEntry) navigate('inspect', 1)
    else if (direction) render(true, direction, frontSheet)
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
    print.sheet.dispose()
    print.invalidate()
    inspectionPrints.delete(index)
  }
  function clearInspectionPreloads() {
    cancelAnimationFrame(inspectionPreloadFrame)
    for (const index of inspectionPrints.keys()) discardInspectionPrint(index)
  }
  function inspectionPrintMatches(print, card) {
    return card && print.renderer === stage.renderer && card.previewUrl === print.card.previewUrl &&
      printFields.every(field => card[field] === print.card[field])
  }
  function inspectionPrintAt(source, index) {
    const { card } = inspectCardAt(source, index)
    if (!card) return null
    const cached = inspectionPrints.get(index)
    if (cached && inspectionPrintMatches(cached, card)) return cached
    discardInspectionPrint(index)
    const snapshot = { ...card }
    const prepared = stage.prepareInspect(snapshot)
    let invalidate
    const expired = new Promise(resolve => { invalidate = resolve })
    const print = { ...prepared, card: snapshot, invalidate, ready: Promise.race([prepared.ready, expired]) }
    inspectionPrints.set(index, print)
    void print.ready.catch(() => {
      if (inspectionPrints.get(index) === print) discardInspectionPrint(index)
    })
    return print
  }
  function scheduleInspectionPreloads() {
    cancelAnimationFrame(inspectionPreloadFrame)
    if (touchStage.matches) {
      for (const index of inspectionPrints.keys()) {
        if (index !== inspectionLoad?.index) discardInspectionPrint(index)
      }
      return
    }
    const source = p.inspectSource
    const adjacent = [source.index - 1, source.index + 1].filter(index => index >= 0 && index < source.entries.length)
    for (const index of inspectionPrints.keys()) {
      if (index !== inspectionLoad?.index && !adjacent.includes(index)) discardInspectionPrint(index)
    }
    if (!adjacent.length) return
    // Let the current card reach the screen before composing the neighboring prints.
    const warmNext = () => {
      const index = adjacent.shift()
      try { inspectionPrintAt(source, index) } catch { /* A direct request can retry. */ }
      if (adjacent.length) inspectionPreloadFrame = requestAnimationFrame(warmNext)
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
    cancelInspectionVoice()
    cancelInspectionLoad()
    if (next === source.index) return cueInspectionClass()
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
      }
    }
  }
  function returnFromInspection() {
    if (p.v !== 'inspect') return
    const { kind, view, series, entries, index } = p.inspectSource
    if (kind === 'reveal' && p.compact) p.revealIndex = entries[index]
    if (kind === 'binder' && p.compact) p.exhibitIndex = Math.max(0, p.exhibitIds.indexOf(entries[index]))
    navigate(view === 'fight' ? 'arena' : view)
    if (kind === 'catalog') void loadCatalog(series)
    else if (kind === 'bag' || kind === 'tray') openSheet(kind)
  }
  function tear() {
    return openPack(stagedPack(p), true)
  }
  async function openPack(pack, animateTear = false) {
    const from = p.v
    if (!pack) return
    const response = await call('/packs/open', { packId: pack.id })
    if (disposed) return
    audio.play('open')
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
      navigate('reveal')
      if (focused) $('showcase').focus({ preventScroll: true })
    }
  }
  const overlay = window.HoloStage.createRevealOverlay($('reveal-layer'), card => {
    if (!touchStage.matches || p.v === 'inspect') return cardArtwork(card)
    return window.HoloStage.smallArtwork(cardArtwork({ ...card, previewUrl: undefined }))
  })
  function setupReveal() {
    const sounds = new Map()
    return new window.HoloStage.PackRevealChoreographer({
      flip(tr, snap) {
        if (!tr.manual) stage.turnSlot(tr.index,snap,tr.ordinaryFlip && !tr.card.overflowDust && !tr.card.drawnIsFoil)
        if (!snap && !tr.manual && window.HoloStage.isNewReveal(tr.card)) {
          p.foilPresentation.newSlots.add(tr.index)
          $('stage-tools').innerHTML = stageTools(p)
        }
        if (!snap && !tr.manual) audio.playCardMaterialFoley(tr.card.rarity, tr.hasFoil, 'reveal', window.HoloAudio.slotPan(tr.index))
      },
      phase(tr,name,timeScale) {
        // Choreography time is independent of loudness, including compact reveals.
        const scale = tr.multiCard ? 0.85 : 1
        overlay.mount(tr,name)
        const now=performance.now()
        if (name==='new' && tr.compact && sounds.has(name)) return
        if (name==='new' && now-(sounds.get(name) ?? -Infinity)<45) return
        sounds.set(name,now)
        if(name==='new') audio.playNewRevealStinger(scale, window.HoloAudio.slotPan(tr.index))
        const pan=window.HoloAudio.slotPan(tr.index)
        if(name==='cutin') {
          audio.duckBgm(-4, .92 * timeScale, .20)
          audio.play('glint')
          audio.playCardClassSelect(tr.card.classId,scale * .62,pan)
        }
        if(name==='double') audio.playDoubleRevealStinger(tr.card.newBreakLevel,tr.card.isMaxBreakNow,scale,pan,timeScale)
        if(name==='foil') audio.playFoilCoatingStinger(scale,pan,timeScale)
        if(name==='ascend') {
          const level=tr.card.newBreakLevel
          audio.playLimitBreakStinger(level,level===5,scale,window.HoloAudio.slotPan(tr.index),timeScale)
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
      done() {
        const focused=document.activeElement?.matches('#primary-dock button:focus-visible')
        p.foilPresentation=null
        sounds.clear()
        audio.stopStingers()
        panel()
        if (deferredStage && !disposed) { deferredStage=false; showStage() }
        if(focused) $('primary-dock').querySelector('button')?.focus({preventScroll:true})
        flushAchievementBanners()
        if (queuedReveal) {
          queuedReveal = false
          revealNext()
        }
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
    revealShow.play(entries,{...options,reduced:reduced.matches})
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
    // Retain one tap during a reveal, without skipping several cards.
    if (p.compact && p.foilPresentation) {
      queuedReveal = true
      return
    }
    const index = p.opened.findIndex((_, i) => !p.revealedSlots.includes(i))
    if (index >= 0) revealSlot(index)
  }
  function skillEffect(card) {
    return card?.skillEffect || (card && p.s.cards.find(c => c.id === card.id)?.skillEffect)
  }
  function combatLogEntry({ text, type = 'intro', actor, lineage, awakening, awakeningProgress }) {
    const entry = document.createElement('p')
    for (const part of text.split(/(✦\s*|[−-]\d+|\d+\s*点伤害|「[^」]+」|\[合体奥义\] [^，。\s]+)/g)) {
      if (part.startsWith('✦')) {
        const star = document.createElement('span')
        star.className = 'combat-foil'
        star.textContent = part
        entry.append(star)
      } else if (part.startsWith('「') || part.startsWith('[合体奥义]')) {
        const name = part.slice(1, -1)
        const fighters = p.battle.fighters
        const effect = name === awakening?.name ? awakening.detail : part.startsWith('[合体奥义]') ? burstHelp(lineage) : skillEffect(
          fighters.find(f => f.key === actor && f.skillName === name) || fighters.find(f => f.skillName === name))
        const mark = document.createElement(effect ? 'button' : 'em')
        if (effect) {
          mark.className = 'log-skill'
          mark.dataset.effect = effect
        }
        mark.textContent = part
        entry.append(mark)
      } else if (/^[−-]?\d/.test(part)) {
        const mark = document.createElement('strong')
        mark.textContent = part
        entry.append(mark)
      } else entry.append(part)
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
    const foot = cardFoot(key) ?? (p.phonePortrait ? healthAnchor(key) : null)
    if (!foot) return
    if (p.phonePortrait) {
      const anchor = healthAnchor(key)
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
  function positionHealthBars(anchorFor, stageWidth, stageHeight) {
    if (!healthLayer) return
    const bars = Array.from(healthLayer.children, bar => ({ bar, anchor: anchorFor(bar.dataset.fighter) }))
    const layeredTeam = p.phonePortrait && window.HoloStage.isTeamMode(p.battle?.mode)
    const silhouettes = layeredTeam ? [] : bars.flatMap(({ anchor }) => anchor?.silhouette ? [anchor.silhouette] : [])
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
      const path = (showInFront ? [] : silhouettes).filter(card => card !== anchor.silhouette && card.depth > anchor.depth &&
        card.right > left && card.left < left + width && card.bottom > top && card.top < top + meterHeight)
        .map(({ corners }) => {
          const [[ax, ay], [bx, by], [cx, cy]] = corners
          // Give all mask holes the same winding so their overlap stays occluded.
          const points = (bx - ax) * (cy - ay) < (by - ay) * (cx - ax) ? [...corners].reverse() : corners
          return 'M' + points.map(([x, y]) => `${(x - left) / width} ${(y - top) / meterHeight}`).join('L') + 'Z'
        }).join('')
      if (path || bar.style.maskImage) {
        const mask = bar.querySelector('mask')
        mask.lastElementChild.setAttribute('d', path)
        bar.style.maskImage = path ? `url(#${mask.id})` : ''
      }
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
    if (!animate || !change || reduced.matches || (p.phonePortrait && hp === 0)) {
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
      const affected = event && (key === event.actor || key === event.target)
      if (affected) {
        const isTarget = key === event.target
        const hp = (isTarget ? event.hp : event.actorHp) ?? slot.hp
        slot.shield = (isTarget ? event.shield : event.actorShield) ?? slot.shield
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
    if (!reduced.matches) {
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
      if (html && p.phonePortrait && !reduced.matches) {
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
  async function prepareCutInArt(card) {
    const artwork = card.cutInArt || card.awakeningArt || {
      generated: card.artStatus === 'ready' ? card : null,
      expression: card.expressionPortrait || (!card.fallbackPortrait && card.artStatus !== 'ready' ? card.cutoutUrl : ''),
      character: card.characterPortrait || card.fallbackPortrait,
    }
    const generated = artwork.generated
    const layered = generated?.artLayout === 'layered'
    const sources = [
      ['generated', layered ? generated.sceneSubjectUrl : generated?.artUrl],
      ['expression', artwork.expression],
      ['character', artwork.character],
      ['series', `./assets/series-${card.seriesId}.webp`],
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
      const scene = type === 'generated' && layered ? await load(generated.artUrl) : null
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
    spotlight.hidden = reduced.matches
    spotlight.style.setProperty('--awake-shade', 0)
    setCastDetails(`<div><strong>${escape(awakening.title)}</strong><small>${escape(card.name)}</small><p>${formatSkillEffect(awakening.detail || awakening.traits)}</p></div>`)
    return (frame, cardFoot) => {
      const onScreen = frame.castEnter > 0 && frame.castExit < 1
      strip.hidden = presentation.hidden = !onScreen
      if (onScreen) drawEdgeDots()
      spotlight.hidden = reduced.matches || frame.after === 1
      if (!reduced.matches) {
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
      const effect = burst ? burstEffect : skillEffect(card)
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
        panel.style.transform = reduced.matches ? 'none' : `translateX(${direction * dx}px)`
        panel.style.opacity = reduced.matches || p.phonePortrait ? 1 : enter * (1 - frame.castExit)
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
  function awakeningMilestone({ remaining, kills, credited }) {
    const milestone = credited ? ['破局 · 1/3', '势如破竹 · 2/3 — 局势扳平！', '逆转 · 3/3'][kills - 1] : ''
    const power = ['绝境落幕', '绝境回落 · ⅓', '绝境回落 · ⅔'][remaining]
    return [milestone, power].filter(Boolean).join(' · ')
  }
  function impact(event, readTime) {
    const badge = impactBadge
    if (!badge) return
    const actor = p.battleSlots.find(slot => slot.f.key === event.actor)
    const labels = { assist: '羁绊援护', burst: '合体奥义', overheat: '过热压制', relay: '灵基换装', reflect: '反震',
      skip: '停手', heal: '回复', critical: '暴击', combo: '连击', poison: '中毒', burn: '灼烧', hit: '命中', dodge: '回避' }
    const bomb = event.bombRounds !== undefined
    const kind = bomb ? 'debuff' : event.ko ? 'dead' : event.shieldBroken ? 'shieldBroken' : event.blocked ? 'blocked' :
      event.critical ? 'critical' : event.cue === 'heal' ? 'heal' : event.type
    badge.dataset.kind = kind
    badge.toggleAttribute('data-critical', Boolean(event.critical || event.type === 'critical'))
    badge.toggleAttribute('data-damage', event.damage > 0)
    badge.dataset.fighter = kind === 'heal' ? event.actor : event.target
    const recipient = p.battleSlots.find(slot => slot.f.key === badge.dataset.fighter).f
    badge.dataset.side = recipient.side
    const label = event.awakeningEffect || event.awakening?.title ||
      (event.dotType === 'curse' ? '厄印' : bomb ? '定时炸弹' : event.dotType === 'mine' ? '延时雷' :
      event.lucky ? '奇招 · ' + actor.f.skillName : event.type === 'skill' ? actor.f.skillName || '技能' : labels[event.type]) || ''
    const skillDamage = event.damage > 0 && Boolean(event.skillId || event.type === 'skill' || event.type === 'burst' || event.dotType || ['poison', 'burn'].includes(event.type))
    badge.toggleAttribute('data-skill-damage', skillDamage)
    const skillLabel = event.type === 'burst' ? '合体奥义' : event.dotType ? label : actor.f.skillName || label
    badge.querySelector('small').textContent = skillDamage ? `技能 · ${skillLabel || '伤害'}`
      : badge.hasAttribute('data-critical') ? '暴击！' : label === '命中' ? '' : label
    badge.querySelector('strong').textContent = kind === 'heal' ? '+' + (event.healed ?? Math.max(0, actor.change)) :
      event.type === 'dodge' ? 'MISS' : event.damage ? '−' + event.damage + (badge.hasAttribute('data-critical') ? '!' : '') : event.shieldBroken ? '破盾' : event.blocked ? '格挡' : ''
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
    if (!p.phonePortrait && event.advantage > 1) marks.push('克制 ×' + (event.advantage + (event.advantageBonus || 0)).toFixed(2))
    if (!marks.length && event.type === 'relay') marks.push(event.text)
    badge.querySelector('.impact-marks').replaceChildren(...marks.map(label => {
      const mark = document.createElement('span')
      mark.textContent = label
      return mark
    }))
    badge.getAnimations({ subtree: true }).forEach(animation => animation.cancel())
    // Keep the source label still; only the number and its ink artwork take the hit.
    // Scale the entrance to the existing battle clock, leaving a readable hold even at 2×.
    const fade = Math.min(120, readTime * .2) / readTime
    const frames = [
      { opacity: reduced.matches ? 0 : 1 },
      { opacity: 1, offset: fade },
      { opacity: 1, offset: 1 - fade },
      { opacity: 0 },
    ]
    if (!reduced.matches) {
      const critical = event.damage > 0 && badge.hasAttribute('data-critical')
      const duration = Math.min(critical ? 340 : 200, readTime * .42)
      const numberFrames = critical ? [
        { scale: '.55', translate: '0 12px', rotate: '-6deg', easing: 'cubic-bezier(.16,1,.3,1)' },
        { scale: '1.18', translate: '0 -5px', rotate: '3deg', offset: .27, easing: 'cubic-bezier(.4,0,.6,1)' },
        { scale: '.96', translate: '0 2px', rotate: '-1deg', offset: .54, easing: 'cubic-bezier(.22,1,.36,1)' },
        { scale: '1.03', translate: '0 -1px', rotate: '0deg', offset: .75 },
        { scale: '1', translate: '0 0', rotate: '0deg' },
      ] : [
        { scale: '.88', translate: '0 5px', easing: 'cubic-bezier(.16,1,.3,1)' },
        { scale: '1.04', translate: '0 -1px', offset: .55, easing: 'cubic-bezier(.22,1,.36,1)' },
        { scale: '1', translate: '0 0' },
      ]
      badge.querySelector('strong').animate(numberFrames, { duration })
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
  function setBattleSpeed(speed) {
    p.speed = speed
    const button = game.querySelector('[data-do="speed"]')
    if (button) button.textContent = `${speed}× 速度`
  }
  function scheduleFight(wait = 0) {
    clearTimeout(combatTimer)
    if (game.inert || document.hidden || p.v !== 'fight' || disposed || currentStrike || settling) return
    combatTimer = setTimeout(() => {
      if (p.step >= p.battle.events.length) {
        if (working) scheduleFight(80)
        else void guarded(finish)
        return
      }
      const events = p.battle.events, raw = events[p.step]
      const actor = p.battleSlots.find(slot => slot.f.key === raw.actor)
      const target = p.battleSlots.find(slot => slot.f.key === raw.target)
      const event = window.HoloStage.battlePresentation(raw, actor.f, target.f, events[p.step-1], events[p.step+1], target.shield)
      event.portraitPresentation = p.phonePortrait
      const speed = p.speed
      const duration = event.duration / speed
      const readTime = Math.max(event.readTime / speed, p.phonePortrait && (event.damage || event.absorbed) ? 580 : 0)
      const strike = currentStrike = { event, duration, speed }
      $('impact').getAnimations({ subtree: true }).forEach(animation => animation.cancel())
      if (event.shieldBefore !== undefined) target.shield = event.shieldBefore
      event.matchupPair = p.matchupPair = matchupPair(actor, target)
      if (raw.casts === undefined) {
        event.casts = legacyCasts(events, p.step, actor.f)
        event.casts = window.HoloStage.battleCasts(event)
      }
      paintMatchup(undefined, event)
      const burstSide = event.type === 'burst' ? actor.f.side : null
      if (burstSide) updateEnergy({ [burstSide]: 100 })
      const audioScale = speed > 1 ? 0.76 : 1
      const playAttackAudio = () => {
        if (currentStrike === strike && !disposed && event.awakening) {
          audio.setScene('arena', true)
          audio.playSkillAudio('signature_burst', actor.f.rarity, actor.f.side, audioScale)
          audio.playSkillAudio('combo_ultimate', actor.f.rarity, actor.f.side, audioScale * .65)
          return
        }
        if (currentStrike !== strike || disposed || event.quiet || event.cue === 'dot' || event.type === 'burst') return
        audio.playClassAttack(event.actorClass, actor.f.side, audioScale, speed)
      }
      if (event.awakening) audio.duckBgm(-16, .22 / speed, .10 / speed)
      const onCastFrame = event.awakening ? showAwakening(event, actor.f) : showCutIn(event)
      const forceFieldCasters = new Set()
      for (const cast of event.awakening ? [] : event.casts || []) {
        const card = p.battleSlots.find(slot => slot.f.key === cast.actor)?.f
        if (!card) continue
        const family = event.type === 'burst' && cast.actor === event.actor && cast.title !== card.skillName ? 'combo_ultimate' :
          window.HoloCues.skillCategory(card.skillId ?? event.skillId, cast, event)
        if (family && audio.playSkillAudio(family, card.rarity, card.side, audioScale) && window.HoloCues.resolveSkillCue(family) === 'skill_buff') {
          forceFieldCasters.add(cast.actor)
        }
      }
      stage.attack(event, { duration, speed, onCastFrame, onLaunch: playAttackAudio, onImpact() {
        if (currentStrike !== strike || disposed) return
        p.step++
        if (burstSide) updateEnergy({ [burstSide]: 0, ...event.energy })
        else if (event.energy) updateEnergy(event.energy)
        audio.combatImpact(event, target.f.side, actor.f.side, audioScale, speed, forceFieldCasters)
        paintMatchup(event)
        const living = p.battleSlots.filter(slot => slot.hp > 0)
        const lastPair = window.HoloStage.isTeamMode(p.battle.mode) && living.length === 2 && living[0].f.side !== living[1].f.side
        audio.setScene('arena', lastPair || living.some(slot => slot.awakening?.remaining || slot.hp < slot.f.hp * .30))
        readUntil = performance.now() + readTime
        impact(event, readTime)
        log(event)
        $('round-num').textContent = String(p.step).padStart(2, '0')
      }, onKnockoutRelease() {
        if (currentStrike === strike && !disposed) audio.playKnockoutRelease(target.f.side, audioScale, speed)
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
        readUntil = Math.max(readUntil, performance.now() + 460)
      }, onComplete() {
        if (currentStrike !== strike) return
        if (event.awakening) {
          clearCutIn()
          setBattleSpeed(2)
        }
        if (p.step === events.length && event.ko) readUntil = Math.max(readUntil, performance.now()) + 400 / speed
        currentStrike = null
        scheduleFight()
      } })
    }, Math.max(wait, readUntil - performance.now()))
  }
  function fight(battle, replay = false) {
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
    scheduleFight(500)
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
    if (working || dialog.open || !p.s) return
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
    else if (p.v === 'shop') void action('series', String(p.s.series[i].id))
    else if (p.v === 'reveal') {
      if (p.revealedSlots.includes(i)) inspectCard(inspectionSource('reveal', i))
    }
  }
  async function action(a, value) {
    if (a === 'exit') {
      await Promise.all(pendingPrintWrites)
      await audio.dispose()
      await sdk?.ui.exit()
      return
    }
    if (a === 'close') {
      await closeSheet()
      return
    }
    if (sheet === 'more' && ['audio', 'rules'].includes(a)) await closeSheet()
    if (a === 'rules' || a === 'audio' || a === 'more') {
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
      if (!reduced.matches) {
        $('sheet-body').querySelector('.ach-list')?.animate(
          [{ opacity: 0, translate: '0 6px' }, { opacity: 1, translate: '0 0' }],
          { duration: 300 },
        )
      }
      const activeTab = dialog.querySelector(`[data-do="achievement-tab"][data-value="${CSS.escape(achievementFilter)}"]`)
      activeTab?.focus({ preventScroll: true })
      if (p.phonePortrait) activeTab?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduced.matches ? 'instant' : 'smooth' })
      return
    }
    if (a === 'mute' || a === 'quick-mute') {
      audio.setMuted(!audio.settings.muted)
      syncMuteButton()
      if (a === 'quick-mute' && !audio.settings.muted) audio.play('button')
      if (sheet === 'audio') {
        drawSheet()
        dialog.querySelector('[data-do=mute]')?.focus({ preventScroll: true })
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
      chooseExhibit(true)
      audio.play('shuffle')
      if (p.compact) {
        stage.showCarousel(exhibitCards(), p.exhibitIndex, 1)
        refreshCarouselControls()
      } else render()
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
    if (a === 'catalog') {
      await loadCatalog(catalogSeries)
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
      dialog.querySelector('[data-do="quick-team"]')?.focus({ preventScroll: true })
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
      if (sealedTeamCard(value)) return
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
    if (a === 'catalog-series') {
      await loadCatalog(Number(value))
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
      if (source.kind === 'catalog' && !reduced.matches) {
        await Promise.race([closing, new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))])
      } else await closing
      if (disposed) return
      inspectCard(source)
      return
    }
    if (a === 'series') {
      const series = Number(value)
      if (series === p.series) return
      const focused = document.activeElement?.dataset.do === 'series'
      p.series = series
      audio.play('series')
      render()
      if (focused) $('panel').querySelector('.series-item[aria-pressed="true"]')?.focus({ preventScroll: true })
      return
    }
    if (a === 'mode') {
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
      returnFromInspection()
      return
    }
    if (a === 'open-another') {
      if (p.v === 'reveal' && !p.foilPresentation && p.revealedSlots.length === p.opened.length) {
        const pack = p.s.packs.find(item => item.id === p.packId) ?? p.s.packs[0]
        if (pack) await guarded(() => openPack(pack))
      }
      return
    }
    if (a === 'last-open') {
      p.opened = p.s.lastOpen.cards
      p.revealedSlots = p.opened.map((_,index) => index)
      p.revealIndex = null
      navigate('reveal')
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
      setBattleSpeed(p.speed === 1 ? 2 : 1)
      return
    }
    if (a === 'replay') {
      audio.playBattleStart()
      fight(p.v === 'result' ? p.battle : p.s.lastBattle, true)
      return
    }
    if (a === 'resume-battle') {
      audio.playBattleStart()
      fight(p.s.activeBattle)
      return
    }
    if (a === 'start' || a === 'start-selected-team') await teamWrite
    let battleCardIds = p.s.team
    if (a === 'rematch' || a === 'swap-rematch') {
      if (p.v !== 'result') return
      p.mode = p.battle.mode
      p.series = p.battle.reward?.pack?.seriesId ?? p.series
      battleCardIds = p.battle.fighters.filter(card => card.side === 'player').map(card => card.id)
      const available = battleCardIds.filter(id => p.s.cards.some(card => card.id === id) &&
        (p.mode !== 'cup' || !p.s.season.cup.locked.includes(id)))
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
        const status = dialog.querySelector('.formation-save-status')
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
        const r = await call('/achievements/claim', { ...(all ? { all: true } : { trackId: value }), requestId })
        if (disposed) return
        setState(r.state)
        if (p.v === 'packs' || p.v === 'shop') render()
        audio.play(r.claimed?.packs?.length ? 'buy' : 'glint')
        if (all) {
          showClaimResult(r.claimed)
        } else {
          const summary = rewardSummaryText(r.claimed)
          note(summary ? `已领取：${summary}` : '成就奖励已领取')
        }
        return
      }
      if (a === 'redraw' && p.v === 'inspect' && p.inspect?.id === value) {
        const card = p.inspect
        if (!card.owned || card.redrawPending || p.s.wallet.tickets < p.s.redrawCost) return
        if (!await confirmSpend('重绘卡面', card.name, p.s.redrawCost, { currency: '奖券' }) || disposed || p.inspect?.id !== value || p.v !== 'inspect') return
        const r = await call('/art/redraw', { cardId: value, requestId })
        if (disposed) return
        setState(r.state)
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
          if (limitBreak && reduced.matches) note(r.reveal.isMaxBreakNow ? '满破达成' : '界限突破成功')
        } else render()
        return
      }
      if (a === 'trend-refresh') {
        setState((await call('/arena/refresh', { requestId })).state)
        render()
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
          const control = $('primary-dock').querySelector('[data-do="buy"]:enabled') ?? $('panel').querySelector('.series-item[aria-pressed="true"]')
          control?.focus({ preventScroll: true })
        }
        if (!r.purchased) {
          note('这笔购买已到账')
          return
        }
        audio.play('buy')
        note(seriesNames[seriesId - 1], { seriesId })
        if (!reduced.matches) $('panel').querySelector('.stats > span:last-child b')?.animate(
          [{ scale: 1 }, { scale: 1.3, color: 'var(--tcg-yellow)' }, { scale: 1 }], { duration: 300 },
        )
        return
      }
      if (a === 'craft') {
        const card = catalogPage?.cards.find(item => item.id === value)
        if (sheet !== 'catalog' || !card || card.owned || card.available === false || p.s.wallet.dust < card.craftCost) return
        if (!await confirmSpend('合成', card.name, card.craftCost) || disposed || sheet !== 'catalog') return
        const source = inspectionSource(sheet === 'catalog' ? 'catalog' : 'binder', value)
        const r = await call('/cards/craft', { cardId: value, requestId })
        setState(r.state)
        await closeSheet()
        audio.play('glint')
        inspectCard(source)
        note('形态已合成')
        return
      }
      if (a === 'start' || a === 'inspect-duel') {
        const fromInspect = a === 'inspect-duel'
        if (fromInspect && (p.v !== 'inspect' || p.inspect?.id !== value || p.foilPresentation || p.s.activeBattle)) return
        const mode = fromInspect ? 'duel' : p.mode
        const cardIds = [...(fromInspect ? [value] : battleCardIds)]
        const participants = cardIds.slice(0, window.HoloStage.isTeamMode(mode) ? 3 : 1)
          .map(id => p.s.cards.find(card => card.id === id)).filter(Boolean)
        const overheated = participants.filter(card => card.stamina === 0)
        if (overheated.length && !await confirmOverheat(overheated)) return
        if (disposed) return
        audio.playBattleStart()
        const r = await call('/battle/start', {
          mode,
          cardIds,
          seriesId: p.series,
          requestId,
        })
        setState(r.state)
        if (sheet === 'team' && teamForBattle) await closeSheet()
        fight(r.battle)
      }
    })
  }
  function forge(data) {
    if (disposed || !p.s) return
    const id = data.cardId || data.id,
      card = p.s.cards.find((c) => c.id === id)
    if (!card) return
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
      'quote',
      'cutoutUrl',
      'sceneSubjectUrl',
      'artLayout',
      'fallbackPortrait',
      'thumbnailUrl',
    ]
    const merge = (c) => {
      for (const key of artFields) if (data[key] !== undefined) c[key] = data[key]
      if (data.artStatus !== 'pending') delete c.previewUrl
    }
    const catalog = catalogPage?.cards.find((c) => c.id === id)
    const searchedCard = sheet === 'catalog' ? catalog : sheet === 'bag' ? card : null
    const terms = searchedCard ? cardSearchTerms(sheet) : []
    const matchedSearch = searchedCard && matchesCardSearch(searchedCard, terms)
    merge(card)
    if (catalog) merge(catalog)
    const cachedPage = catalogPages.get(card.seriesId)?.page
    if (cachedPage && cachedPage !== catalogPage) {
      const cachedCard = cachedPage.cards.find(c => c.id === id)
      if (cachedCard) merge(cachedCard)
    }
    for (const c of p.opened) if (c.id === id) merge(c)
    if (p.inspect?.id === id) merge(p.inspect)
    if (changed && p.v === 'inspect' && [...inspectionPrints.values()].some(print => print.card.id === id))
      scheduleInspectionPreloads()
    if (card.artCleanupOnly) tray.delete(id)
    else if (data.artStatus === 'pending' || tray.has(id) || previous === 'pending') tray.set(id, data.artStatus)
    if (previous === 'pending' && data.redrawFailed) {
      if (Number.isFinite(data.tickets)) p.s.wallet.tickets = data.tickets
      note(`「${card.name}」重绘失败，已退还 ${p.s.redrawCost} 奖券`)
    } else if (!card.artCleanupOnly && previous === 'pending' && data.artStatus === 'ready') {
      audio.play('glint')
      note(`「${card.name}」显影完成`)
    }
    hud()
    if (dialog.open && !closePromise) {
      const body = $('sheet-body')
      if (searchedCard && matchedSearch !== matchesCardSearch(searchedCard, terms)) {
        if (sheet === 'catalog') drawCatalogCards(body)
        else drawBagCards(body, Math.max(teamPageSize, body.querySelector('.bag-grid').childElementCount))
      } else if (sheet === 'catalog' && changed && catalog) updateCatalogTile(catalog)
      else if (sheet === 'bag' && changed) updateBagTile(card)
      else if (changed && sheet === 'team') {
        const workspace = dialog.querySelector('.formation-workspace').scrollTop
        const scroll = dialog.querySelector('.team-scroll').scrollTop
        drawFormationCards(body, Math.max(teamPageSize, body.querySelector('.formation-grid').childElementCount))
        redrawFormation()
        dialog.querySelector('.formation-workspace').scrollTop = workspace
        dialog.querySelector('.team-scroll').scrollTop = scroll
      } else if (sheet === 'tray' || changed && sheet === 'attributes' && p.inspect?.id === id) drawSheet()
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
      const [state] = await Promise.all([
        call('/state'),
        audio.ready,
        document.fonts.load('800 24px "Deck Display"', '闪卡对决 ATK HP'),
      ])
      if (disposed) return
      syncMuteButton()
      setState(state)
      revealShow ??= setupReveal()
      stage ??= window.HoloStage.createStage($('stage'), {
        touchStage,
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
        onTearStart: () => audio.unlock(),
        onTearMotion: audio.updatePackTearAudio,
        onFlip: back => {
          if (p.inspect) audio.playCardMaterialFoley(p.inspect.rarity, p.inspect.isFoil, back ? 'back' : 'front')
        },
        onTear: () => {
          audio.unlock()
          audio.play('snap')
          return guarded(tear)
        },
      })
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
        audio.preload(),
        ...[...game.querySelectorAll('img')].filter(image => image.getAttribute('src')).map(image => image.decode()),
        document.fonts.ready,
      ])
      if (disposed) return
      await window.HoloLoading.finish()
      if (disposed) return
      if (p.s.activeBattle) scheduleFight(500)
      audio.startMusic()
      void poll()
    } catch (error) {
      window.HoloLoading.fail(error)
      $('panel').innerHTML =
        `<h1>收藏馆未连接</h1><p class="copy">${escape(error.message)}</p><div class="actions">${button('retry', '重新连接')}</div>`
    }
  }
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
    skillTip.style.left = Math.max(8, Math.min(anchor.left, innerWidth - box.width - 8)) + 'px'
    skillTip.style.top = (anchor.top >= box.height + 14 ? anchor.top - box.height - 6
      : Math.min(anchor.bottom + 6, innerHeight - box.height - 8)) + 'px'
  }
  const classTip = document.createElement('div')
  classTip.id = 'class-info-popover'
  classTip.setAttribute('role', 'dialog')
  classTip.setAttribute('aria-modal', 'false')
  classTip.setAttribute('aria-labelledby', 'class-tip-title')
  classTip.setAttribute('popover', 'manual')
  let classTipTrigger = null
  let classTipCloseTimer = null
  let classTipDismissedOnPointerDown = false
  function detachClassTip() {
    clearTimeout(classTipCloseTimer)
    classTipCloseTimer = null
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
    if (immediate || reduced.matches) {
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
    const box = classTip.getBoundingClientRect()
    const margin = 10
    const left = Math.max(margin, Math.min(anchor.left, innerWidth - box.width - margin))
    const fitsBelow = anchor.bottom + 8 + box.height <= innerHeight - margin
    const fitsAbove = anchor.top - box.height - 8 >= margin
    const top = fitsBelow
      ? anchor.bottom + 8
      : fitsAbove
        ? anchor.top - box.height - 8
        : Math.max(margin, Math.min(anchor.bottom + 8, innerHeight - box.height - margin))
    classTip.style.left = `${left}px`
    classTip.style.top = `${top}px`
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
    hideSkillTip()
    if (classTipTrigger && e.target instanceof Node && !classTip.contains(e.target)) hideClassTip()
  }, true)
  window.addEventListener('resize', () => {
    hideSkillTip()
    positionClassTip()
  })
  window.addEventListener('resize', fitCardTitle)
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
    if (doAction === 'mode' && control.dataset.value === p.mode) return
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
  dialog.addEventListener('change', event => {
    if (sheet === 'bag' && event.target.id === 'bag-sort') {
      bagSort = event.target.value
      drawSheet()
      $('bag-sort').focus({ preventScroll: true })
      return
    }
    if (sheet === 'team' && event.target.id === 'team-sort') {
      teamSort = event.target.value
      drawSheet()
      $('team-sort').focus({ preventScroll: true })
      if (!reduced.matches) dialog.querySelector('.formation-grid').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 })
      return
    }
    const key = event.target.dataset.filter
    if (!filters[sheet] || !Object.hasOwn(filters[sheet], key)) return
    filters[sheet][key] = event.target.value
    if (sheet === 'catalog') catalogScroll.delete(catalogSeries)
    drawSheet()
    dialog.querySelector(`[data-filter="${key}"]`)?.focus({ preventScroll: true })
  })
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
    if (event.target !== event.currentTarget || dialog.open || (event.key !== 'Enter' && event.key !== ' ')) return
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
      finishHealthAnimations()
      revealShow?.finish()
    }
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
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      impactBadge?.querySelector('strong').getAnimations().forEach(animation => animation.cancel())
      $('claim-result').classList.remove('is-revealing')
      $('claim-result').querySelectorAll('.ach-cup.is-rainbow').forEach(cup => cup.pauseAnimations())
      finishHealthAnimations()
      revealShow?.finish()
    }
    syncCardTilt()
  })
  window.addEventListener(
    'pagehide',
    () => {
      disposed = true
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
      for (const { print } of idlePrints.values()) print.dispose()
      idlePrints.clear()
      stage?.dispose()
    },
    { once: true },
  )
  void boot()
})()
