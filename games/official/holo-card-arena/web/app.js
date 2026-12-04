;(function gameApp() {
  const {
    escape,
    seriesInk,
    seriesNames,
    sections,
    cover,
    button,
    primary,
    page,
    stageTools,
    inspectAttributes,
    revealAttributes,
    carouselControls,
    dataCard,
    catalogTile,
    bagTile,
    foilFilter,
    foilCount,
    cardName,
    formationStats,
    bondSummary,
  } = window.HoloViews
  const $ = (id) => document.getElementById(id)
  const game = $('game')
  const sceneHeading = $('scene-heading')
  const sdk = window.LinSheGameSDK,
    audio = window.HoloAudio.createAudio(),
    dialog = $('sheet')
  const compactCards = matchMedia('(max-width: 700px) and (orientation: portrait), (max-height: 520px) and (pointer: coarse)')
  const p = {
    s: null,
    v: 'packs',
    series: 1,
    packId: null,
    opened: [],
    revealed: 0,
    exhibitIds: [],
    exhibitRound: 0,
    exhibitIndex: 0,
    compact: compactCards.matches,
    mode: 'duel',
    inspect: null,
    inspectFrom: 'binder',
    foilPresentation: null,
    battle: null,
    battleSlots: [],
    speed: 1,
    step: 0,
    reward: null,
    replay: false,
  }
  const tray = new Map(),
    subscriptions = []
  const reduced = matchMedia('(prefers-reduced-motion:reduce)')
  const activeHealthAnimations = new Set()
  let working = false,
    disposed = false,
    sheet = '',
    teamDraft = [],
    teamFormat = 'relay',
    catalogSeries = 1,
    noticeTimer,
    combatTimer,
    idleTimer,
    pollTimer,
    closePromise,
    artTimer,
    revealShow,
    deferredStage = false,
    tiltRequested = false,
    stage
  const call = (path, body) =>
    sdk.ext.request(
      path,
      body === undefined ? {} : { method: 'POST', body: { ...body, cardsVersion: p.s?.cardsVersion } },
    )
  let catalogPage = null,
    catalogError = '',
    catalogLoad = 0,
    teamPage = 0,
    catalogVisibility
  const filters = {
    catalog: { rarity: '', classId: '' },
    team: { seriesId: '', rarity: '', classId: '' },
    bag: { seriesId: '', rarity: '', classId: '' },
  }
  const foilOnly = { catalog: false, team: false, bag: false }
  let bagPage = 0
  const favoriteChanges = []
  const ranks = ['N','R','SR','SSR','UR']
  const classes = { saber: '破锋', caster: '魔导', shielder: '重装', ranger: '游侠', ex: '乖离' }
  const teamPageSize = 24
  const catalogScroll = new Map()
  const thumbnails = new Map()
  const thumbSizes = new ResizeObserver(entries => {
    for (const { target } of entries) {
      const item = thumbnails.get(target)
      if (!item?.nearby || !target.clientWidth) continue
      const pixels = target.clientWidth * (devicePixelRatio || 1) * 1.25
      const width = Math.min(1024, Math.max(item.minWidth, Math.ceil(pixels / 64) * 64))
      if (item.print?.canvas.width === width) continue
      item.print?.dispose()
      item.print = stage.thumbnail(item.card, width)
      target.replaceChildren(item.print.canvas)
    }
  })
  function trackThumbnail(cell, card, minWidth) {
    const nearby = !catalogVisibility
    thumbnails.set(cell, { card, minWidth, nearby })
    if (nearby) thumbSizes.observe(cell)
    else catalogVisibility.observe(cell)
  }
  function clearThumbnail(cell, item) {
    thumbSizes.unobserve(cell)
    if (!item?.print) return
    item.print.dispose()
    item.print = null
    cell.replaceChildren()
  }
  function releaseThumbnails() {
    catalogVisibility?.disconnect()
    catalogVisibility = null
    thumbSizes.disconnect()
    for (const { print } of thumbnails.values()) print?.dispose()
    thumbnails.clear()
  }
  const cutoutRepairs = new Map()
  function prepareArt(cardId, replaceCutout = false) {
    void call('/art/prepare', { cardId, replaceCutout }).then(forge).catch(() => {})
  }
  window.addEventListener('holo-cutout-needed', ({ detail }) => {
    if (disposed || !detail?.cardId || !p.s?.cards.some(card => card.id === detail.cardId)) return
    const last = cutoutRepairs.get(detail.cardId) || 0
    if (Date.now() - last < 5 * 60000) return
    cutoutRepairs.set(detail.cardId, Date.now())
    prepareArt(detail.cardId, true)
  })
  function note(message) {
    $('note').textContent = message
    $('note').classList.add('on')
    clearTimeout(noticeTimer)
    noticeTimer = setTimeout(() => $('note').classList.remove('on'), 2700)
  }
  function setState(s) {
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
  }
  function syncTray(ids) {
    const pendingOrUnread = new Set(ids)
    tray.clear()
    for (const card of p.s.cards) {
      if (pendingOrUnread.has(card.id) || card.artStatus === 'pending') tray.set(card.id, card.artStatus)
    }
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
  }
  const currentTab = () =>
    ({
      reveal: 'packs',
      inspect: p.inspectFrom === 'reveal' ? 'packs' : 'binder',
      fight: 'arena',
      result: 'arena',
    })[p.v] || p.v
  function updatePackAccent() {
    const pack = p.v === 'packs' ? p.s?.packs.find(item => item.id === p.packId) : null
    const stageAccent = seriesInk[(pack?.seriesId ?? p.series) - 1] ?? seriesInk[0]
    game.style.setProperty('--stage-accent', stageAccent)
    game.style.setProperty('--pack-accent', sheet === 'catalog' ? seriesInk[catalogSeries - 1] : stageAccent)
  }
  function panel(transition = false) {
    if (disposed || !p.s) return
    game.dataset.view = p.v
    game.querySelector('.empty-wrapper').hidden = p.v !== 'packs' || Boolean(p.packId)
    updatePackAccent()
    const back = $('scene-back')
    back.hidden = p.v !== 'inspect' && p.v !== 'result'
    if (!back.hidden) {
      back.dataset.do = p.v === 'result' ? 'arena' : 'back'
      $('scene-back-label').textContent = p.v === 'result' ? '返回竞技场' : '返回'
    }
    const compactStage = ['inspect', 'reveal', 'fight'].includes(p.v) || p.v === 'binder' && p.s.cards.length > 0
    $('game').classList.toggle('compact-cards', p.compact && compactStage)
    const combatLog = p.v === 'fight' ? $('combat-log') : null
    const view = page(p)
    $('wall-type').textContent = view.mark
    sceneHeading.querySelector('.section-tag').textContent = view.tag
    sceneHeading.querySelector('h1').innerHTML = view.heading
    $('panel').innerHTML = view.body
    if (combatLog) $('combat-log').replaceWith(combatLog)
    $('primary-dock').innerHTML = view.command
    finishHealthAnimations()
    $('stage-tools').innerHTML = stageTools(p)
    if (p.v === 'fight') paintMatchup(p.battle.events[p.step - 1])
    const showcase = $('showcase')
    const inspecting = p.v === 'inspect'
    showcase.setAttribute('aria-label', inspecting ? `${p.inspect.name}，可点按翻转或拖动旋转` : '互动展示台')
    if (inspecting) {
      showcase.tabIndex = 0
      showcase.setAttribute('aria-keyshortcuts', 'Enter Space')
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
  function syncCardTilt() {
    const active = Boolean(!disposed && !document.hidden && !dialog.open && !reduced.matches &&
      (p.v === 'inspect' || (p.v === 'binder' && p.compact && p.exhibitIds.length)))
    if (tiltRequested === active) return
    tiltRequested = active
    if (!active) stage?.setTilt(0, 0)
    void sdk?.ui.cardTilt?.(active).catch(() => {})
  }
  function showStage() {
    if (p.v === 'packs') {
      const pack = p.s.packs.find((x) => x.id === p.packId)
      if (pack)
        stage.showPack(
          pack.seriesId,
          p.s.packs
            .filter((other) => other.id !== pack.id)
            .slice(0, 2)
            .map((other) => other.seriesId),
        )
      else stage.clear()
    } else if (p.v === 'shop') stage.showShop(p.series, p.s.series)
    else if (p.v === 'reveal') {
      stage.revealPack(p.opened, p.revealed, p.compact && !p.batchGrid)
    } else if (p.v === 'inspect') stage.showInspect(p.inspect, p.foilPresentation?.sweep ?? 1, p.compact)
    else if (p.v === 'binder') {
      if (p.compact && p.exhibitIds.length) stage.showCarousel(exhibitCards(), p.exhibitIndex)
      else stage.showBinder(exhibitCards(), p.exhibitRound)
    }
    else if (p.v === 'arena') {
      const cards = p.s.team.map((id) => p.s.cards.find((c) => c.id === id)).filter(Boolean)
      const count = window.HoloStage.isTeamMode(p.mode) ? 3 : 1
      stage.showArena(
        cards.slice(0, count).map((c, i) => ({ ...c, key: `p${i + 1}`, side: 'player' })),
        { preview: true, mode: p.mode },
      )
    } else if (p.v === 'fight') stage.showArena(p.battle.fighters, { mode: p.battle.mode, compact: p.compact })
    else if (p.v === 'result') {
      const pack = p.reward?.pack || p.battle.reward?.pack
      if (pack) stage.showPack(pack.seriesId)
      else
        stage.showInspect(
          p.battle.fighters.find(c => p.battle.result.winnerKey ? c.key === p.battle.result.winnerKey : c.name === p.battle.result.winner) || p.battle.fighters[0],
        )
    }
  }
  function render(transition = false) {
    // An illustration can finish while the card is turning. Reprint once its reveal settles.
    if (revealShow?.active) { deferredStage = true; return }
    panel(transition)
    showStage()
  }
  function scheduleIdle() {
    clearTimeout(idleTimer)
    if (disposed || !p.s?.hasResidents || document.hidden || !['packs', 'binder', 'shop'].includes(p.v)) return
    idleTimer = setTimeout(async () => {
      if (!working && !document.hidden) {
        const seriesId = p.v === 'packs' ? p.s.packs.find((pack) => pack.id === p.packId)?.seriesId : p.series
        await call('/prebake', { seriesId: seriesId || p.series }).catch(() => {})
      }
      scheduleIdle()
    }, 18000)
  }
  function navigate(v) {
    const returningToExhibit = p.v === 'inspect' && p.inspectFrom === 'binder' && p.exhibitIds.length
    clearTimeout(combatTimer)
    revealShow?.finish()
    audio.setBattle(v === 'fight')
    if (v === 'binder' && p.v !== 'binder' && !returningToExhibit) chooseExhibit()
    if (v === 'inspect' && p.v !== 'inspect') stage.captureInspectionOrigin(p.inspect.id)
    p.v = v
    render(true)
    syncCardTilt()
    scheduleIdle()
  }
  async function guarded(fn) {
    if (working || disposed) return
    working = true
    $('game').setAttribute('aria-busy', 'true')
    try {
      await fn()
    } catch (error) {
      note(error.message || '操作未完成。')
      try {
        setState(await call('/state'))
        if (p.v === 'packs') render()
        else if (p.v !== 'fight') panel()
      } catch {}
    } finally {
      working = false
      $('game').removeAttribute('aria-busy')
    }
  }
  function openSheet(id) {
    if (closePromise || disposed) return
    sheet = id
    updatePackAccent()
    drawSheet()
    if (!dialog.open) dialog.showModal()
    syncCardTilt()
  }
  function closeSheet() {
    if (!dialog.open) return Promise.resolve()
    if (closePromise) return closePromise
    const restoreAttributesFocus = sheet === 'attributes'
    saveCatalogScroll()
    dialog.classList.add('closing')
    closePromise = new Promise((resolve) =>
      setTimeout(
        () => {
          dialog.close()
          releaseThumbnails()
          $('sheet-body').replaceChildren()
          dialog.classList.remove('closing')
          sheet = ''
          closePromise = null
          updatePackAccent()
          syncCardTilt()
          if (restoreAttributesFocus && p.compact && document.activeElement === document.body) {
            $('primary-dock').querySelector('[data-do="attributes"]')?.focus({ preventScroll: true })
          }
          resolve()
        },
        reduced.matches ? 0 : 300,
      ),
    )
    return closePromise
  }
  function saveCatalogScroll() {
    if (sheet === 'catalog' && catalogPage) {
      const viewport = $('sheet-body').querySelector('.catalog-viewport')
      if (viewport) catalogScroll.set(catalogSeries, viewport.scrollTop)
    }
  }
  function filteredCards(cards, scope) {
    return cards.filter(card =>
      (!foilOnly[scope] || card.isFoil) &&
      Object.entries(filters[scope]).every(([field, value]) => !value || String(card[field]) === value),
    )
  }
  function filterControls(scope) {
    const choices = {
      seriesId: ['卡包系列', seriesNames.map((name, i) => [i + 1, name])],
      rarity: ['稀有度', [...ranks].reverse().map(rank => [rank, rank])],
      classId: ['职阶', Object.entries(classes)],
    }
    return (
      '<div class="filter-controls">' +
      Object.entries(filters[scope])
        .map(([key, value]) => {
          const [name, options] = choices[key]
          return `<label><span>${name}</span><select data-filter="${key}" aria-label="${name}"><option value="">全部</option>${options.map(([id, text]) => `<option value="${id}"${String(id) === value ? ' selected' : ''}>${text}</option>`).join('')}</select></label>`
        })
        .join('') +
      foilFilter(foilOnly[scope]) +
      '</div>'
    )
  }
  function moveTeamCard(id, to) {
    const from = teamDraft.indexOf(id)
    if (from < 0 || to < 0 || to >= teamDraft.length || from === to) return
    teamDraft.splice(to, 0, ...teamDraft.splice(from, 1))
    drawSheet()
  }
  function drawCatalog(body) {
    const restoreTabFocus = document.activeElement?.dataset.do === 'catalog-series'
    const tabs = seriesNames.map((name, i) =>
      button('catalog-series', escape(name), { style: 'plain tcg-foil-edge', value: i + 1, pressed: i + 1 === catalogSeries }),
    ).join('')
    const count = catalogPage
      ? `<p class="catalog-count"><span>已收录 <b>${catalogPage.owned} / ${catalogPage.total}</b></span>${foilCount(catalogPage.packFoilCount ?? 0)}<span>虹彩闪粉 <b>${p.s.wallet.dust}</b></span></p>`
      : ''
    const busy = !catalogPage && !catalogError
    let content = '<p class="copy" role="status">正在翻阅图鉴…</p>'
    if (catalogPage) {
      const cards = filteredCards(catalogPage.cards, 'catalog')
      content = cards.length ? `<div class="catalog-grid">${cards.map(card => catalogTile(card, p.s.wallet.dust)).join('')}</div>` : '<p class="copy">该筛选条件下没有卡片。</p>'
    } else if (catalogError) {
      content = `<p class="copy" role="status">${escape(catalogError)}</p>${button('catalog', '重新翻阅')}`
    }
    body.innerHTML = `<div class="catalog-toolbar"><div class="mode-tabs" aria-label="卡包系列" role="group">${tabs}</div><div class="catalog-options">${filterControls('catalog')}${count}</div></div>
      <div class="catalog-viewport" role="region" tabindex="0" aria-label="${escape(seriesNames[catalogSeries - 1])}" aria-busy="${busy}">${content}</div>`
    if (restoreTabFocus) {
      body.querySelector(`[data-do="catalog-series"][data-value="${catalogSeries}"]`)?.focus({ preventScroll: true })
    }
    if (!catalogPage) return
    const viewport = body.querySelector('.catalog-viewport')
    viewport.scrollTop = catalogScroll.get(catalogSeries) ?? 0
    if (!reduced.matches) viewport.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 })
    catalogVisibility = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        const item = thumbnails.get(target)
        if (!item) continue
        item.nearby = isIntersecting
        if (isIntersecting) thumbSizes.observe(target)
        else clearThumbnail(target, item)
      }
    }, { root: viewport, rootMargin: '160px 0px' })
    const byId = new Map(catalogPage.cards.map(card => [card.id, card]))
    for (const cell of viewport.querySelectorAll('[data-card-print]')) {
      const card = byId.get(cell.dataset.cardPrint)
      if (card) trackThumbnail(cell, card, 256)
    }
  }
  function updateCatalogTile(card) {
    const body = $('sheet-body')
    const selector = `.catalog-tile[data-value="${CSS.escape(card.id)}"]`
    const tile = body.querySelector(selector)
    if (!tile) return
    const cell = tile.querySelector('[data-card-print]')
    if (cell) {
      catalogVisibility?.unobserve(cell)
      clearThumbnail(cell, thumbnails.get(cell))
      thumbnails.delete(cell)
    }
    const focused = document.activeElement === tile
    tile.outerHTML = catalogTile(card, p.s.wallet.dust)
    const updatedTile = body.querySelector(selector)
    const updatedCell = updatedTile.querySelector('[data-card-print]')
    if (updatedCell) trackThumbnail(updatedCell, card, 256)
    if (focused) updatedTile.focus({ preventScroll: true })
  }
  function applyFavorite(ids, { id, selected }) {
    if (!selected) return ids.filter(item => item !== id)
    return ids.includes(id) || ids.length >= 5 ? ids : [...ids, id]
  }
  function selectedFavorites() {
    return favoriteChanges.reduce(applyFavorite, p.s.favorites || [])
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
      team: '调整编队',
      bag: '我的背包',
      catalog: '全部图鉴',
      'battle-report': '战报',
      tray: '灵基显影槽',
      audio: '声音设置',
      rules: '收藏馆手册',
    }
    $('manager-tabs').hidden = !['catalog', 'team', 'bag'].includes(sheet)
    for (const tab of $('manager-tabs').children) tab.setAttribute('aria-pressed', String(tab.dataset.do === sheet))
    dialog.dataset.sheet = sheet
    if (sheet === 'attributes') {
      const card = p.v === 'reveal' ? p.opened[p.revealed-1] : p.inspect
      $('sheet-title').innerHTML = cardName({ name:card.name, isFoil:p.foilPresentation?.showFoil ?? card.isFoil })
    } else $('sheet-title').textContent = titles[sheet]
    const body = $('sheet-body')
    if (sheet === 'catalog') {
      releaseThumbnails()
      drawCatalog(body)
      return
    }
    let html = ''
    if (sheet === 'bag') {
      const matches = filteredCards(p.s.cards, 'bag')
      const pages = Math.max(1, Math.ceil(matches.length / teamPageSize))
      bagPage = Math.min(bagPage, pages - 1)
      const cards = matches.slice(bagPage * teamPageSize, (bagPage + 1) * teamPageSize)
      const favorites = selectedFavorites()
      const list = cards.map(card => bagTile(card, favorites.includes(card.id))).join('')
      html = `<div class="favorite-summary"><strong>展台最爱 <b aria-live="polite">${favorites.length} / 5</b></strong></div>
        ${filterControls('bag')}<div class="team-scroll"><div class="catalog-grid bag-grid"${favorites.length >= 5 ? ' data-full' : ''}>${list || '<p class="copy">没有符合条件的已收录卡片。</p>'}</div></div>
        ${pages > 1 ? `<div class="formation-actions"><div class="actions">${button('bag-prev', '上一页', { disabled: !bagPage })}${bagPage + 1} / ${pages}${button('bag-next', '下一页', { disabled: bagPage + 1 >= pages })}</div></div>` : ''}`
    }
    if (sheet === 'attributes') {
      if (p.v === 'reveal') html = revealAttributes(p)
      else {
        const stash = p.inspect.artStatus === 'pending' && button('stash', '收入显影槽', { value: p.inspect.id })
        html = inspectAttributes(p) + (stash || '')
      }
    }
    if (sheet === 'battle-report') {
      html = '<div id="sheet-combat-log" role="log" aria-live="off"></div>'
    }
    if (sheet === 'rules')
      html = `<h3>撕包与收藏</h3><p>每包五张，每个卡位都有机会出高稀有度卡。保底按主题弹累计，5 包内至少出一张 SR 或以上，15 包内至少出一张 SSR 或以上，30 包内至少出一张 UR。抽到某档或更高时，该档重新计数。高阶包每包至少一张 SR 或以上。</p>
      <h3>突破与闪卡</h3><p>同一角色在同一弹的卡，每提升一阶稀有度，基础 ATK 与 HP 增加 15%。同款卡最多突破 ${p.s?.maxBreaks ?? 5} 次，每次增加基础 ATK 与 HP 的 5%。闪卡在突破后的属性上独立乘以 1.1。N、R 的出闪率为 10%，SR 为 8%，SSR 为 6%，UR 为 5%。同款闪卡可永久升格并继承突破，闪粉可用于检视台镀闪或图鉴合成。</p>
      <h3>名字竞技场</h3><p>破锋克制魔导，魔导克制重装，重装克制游侠，游侠克制破锋。克制伤害 ×1.25，乖离对各职阶 ×1.10。车轮战按编队顺位登场。谱系、职阶与角色羁绊可触发援护，每条羁绊加成 15% 奖券与闪粉，最多 45%。三张同谱系或同角色异形态解锁合体奥义。八卡乱斗由队长参赛。</p>
      <h3>技能与奇招</h3><p>连击、破盾、中毒都能单卡生效。毒伤取决于施毒者的攻击，再中毒会刷新时间。弹弓和回马枪另有奇招，全队每场只在首次符合条件时判定一次。</p>
      <p>两张日常系让队内 N、R 的首击增强 15%，三张增强 30%。三魔导的主动攻击技能增伤 10%。</p>
      <h3>精力与轮换</h3><p>上阵耗一格，休息恢复两格。零格仍可上场，攻血降低 25%，技能封印。每十局重置高光，每张卡前两次出战奖券 +35%，组队按高光卡占比分配。风向每三局更换，期间可免费刷新一次。</p>
      <p>完成一局即可得到奖券与卡包。连胜、险胜或乱斗夺冠升级为高阶包。稀有卡画在后台显影，开包进度和胜负都自动保存。</p>`
    if (sheet === 'audio')
      html = `${button('mute', audio.muted ? '开启声音' : '静音', { pressed: audio.muted })}<label class="volume">总音量 <input id="volume" type="range" min="0" max="100" value="${Math.round(audio.volume * 100)}"><output>${Math.round(audio.volume * 100)}%</output></label>`
    if (sheet === 'stock')
      html = `<div class="stock-list">${p.s.packs.map((pack) => button('pick-pack', `<img src="${cover(pack.seriesId)}" alt=""><span><b>${seriesNames[pack.seriesId - 1]}</b><small>${{ starter: '新手包', premium: '高阶包', standard: '标准包' }[pack.kind] || '卡包'} · 5 张</small></span>`, { value: pack.id, style: 'stock-pack' })).join('')}</div>`
    if (sheet === 'tray') {
      const cards = [...tray.keys()].map((id) => p.s.cards.find((c) => c.id === id)).filter(Boolean)
      html = cards.length
        ? `<div class="card-list">${cards.map((c) => dataCard(c, 'pick-tray', c.artStatus === 'pending' ? `显影 ${Math.round((c.artProgress || 0) * 100)}%` : c.artStatus === 'ready' ? '显影完成' : '原画已装裱')).join('')}</div>`
        : '<p>显影槽空闲。等待出图的卡片会自动出现在这里。</p>'
    }
    if (sheet === 'team') {
      const chosen = teamDraft.map(id => p.s.cards.find(c => c.id === id)).filter(Boolean)
      const matches = filteredCards(p.s.cards, 'team')
      teamPage = Math.min(teamPage, Math.max(0, Math.ceil(matches.length / teamPageSize) - 1))
      const cards = matches.slice(teamPage * teamPageSize, (teamPage + 1) * teamPageSize)
      const sealed = id => p.mode === 'cup' && p.s.season.cup.locked.includes(id)
      const active = teamFormat === 'duel' ? chosen.slice(0, 1) : chosen
      const foilTotal = filters.team.seriesId
        ? p.s.packFoilCount?.[filters.team.seriesId] ?? 0
        : p.s.totalFoilCount ?? p.s.cards.filter(card => card.isFoil).length
      const slots = Array.from({ length: teamFormat === 'duel' ? 1 : 3 }, (_, i) => {
        const card = active[i]
        return `<li data-order="${i}" ${card ? `draggable="true" data-member="${escape(card.id)}"` : ''}><small>${i ? '顺位 0' + (i + 1) : '01 / 队长'}</small><strong>${card ? cardName(card) : '待选卡片'}</strong>${card ? `${formationStats(card)}${sealed(card.id) ? '<b>已晋级</b>' : ''}<div>${i ? button('team-earlier', '前移', { value: card.id }) : ''}${button('remove-team', '移出', { value: card.id })}</div>` : ''}</li>`
      }).join('')
      html = `<div class="formation-header"><div class="mode-tabs">${button('team-format', '1v1 单挑', { value: 'duel', pressed: teamFormat === 'duel' })}${button('team-format', '3v3 车轮', { value: 'relay', pressed: teamFormat === 'relay' })}</div>${foilCount(foilTotal)}</div><ol class="formation">${slots}</ol>${teamFormat === 'relay' ? bondSummary(chosen) : ''}
            ${filterControls('team')}<div class="team-scroll"><div class="card-list">${cards.map(c => dataCard(c, 'choose-team', sealed(c.id) ? '已晋级' : active.some(x => x.id === c.id) ? '顺位 ' + (teamDraft.indexOf(c.id) + 1) : '', !sealed(c.id) && (teamFormat === 'duel' || chosen.length < 3 || teamDraft.includes(c.id)))).join('') || '<p class="copy">没有符合条件的已收录卡片。</p>'}</div></div>
            <div class="formation-actions">${matches.length > teamPageSize ? `<div class="actions">${button('team-prev', '上一页', { disabled: !teamPage })}${teamPage + 1} / ${Math.ceil(matches.length / teamPageSize)}${button('team-next', '下一页', { disabled: (teamPage + 1) * teamPageSize >= matches.length })}</div>` : ''}${primary('save-team', '确定编队', { disabled: !chosen.length })}</div>`
    }
    releaseThumbnails()
    body.innerHTML = html
    if (sheet === 'battle-report') {
      const report = $('sheet-combat-log')
      report.replaceChildren(...Array.from($('combat-log').children, entry => entry.cloneNode(true)))
      report.scrollTop = report.scrollHeight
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
  async function loadCatalog(series) {
    if (closePromise || disposed || (sheet === 'catalog' && series === catalogSeries && !catalogError)) return
    saveCatalogScroll()
    catalogSeries = series
    catalogPage = null
    catalogError = ''
    const version = ++catalogLoad
    openSheet('catalog')
    let result = null,
      issue = ''
    try {
      result = await call('/catalog?seriesId=' + series)
    } catch (error) {
      issue = error.message || '图鉴加载失败。'
    }
    if (disposed || closePromise || sheet !== 'catalog' || version !== catalogLoad) return
    catalogPage = result
    catalogError = issue
    drawSheet()
  }
  function inspectCard(c, from = p.v) {
    if (!c) return
    p.inspect = from === 'reveal' ? p.s.cards.find(card => card.id === c.id) || c : c
    p.inspectFrom = from === 'inspect' ? 'binder' : from
    navigate('inspect')
    if (c.owned) prepareArt(c.id)
  }
  async function tear() {
    const pack = p.s.packs.find((x) => x.id === p.packId)
    if (!pack) return
    const response = await call('/packs/open', { packId: pack.id })
    if (disposed) return
    p.series = pack.seriesId
    p.batchGrid = false
    p.opened = response.cards
    p.revealed = 0
    setState(response.state)
    await stage.tearPack(p.opened, () => audio.play('tear'))
    if (!disposed && p.v === 'packs') navigate('reveal')
  }
  const overlay = window.HoloStage.createRevealOverlay($('reveal-layer'))
  function setupReveal() {
    const sounds = new Map()
    return new window.HoloStage.PackRevealChoreographer({
      flip(tr, snap) {
        if (!tr.manual) stage.turnSlot(tr.index,snap,tr.ordinaryFlip)
        if (!snap && !tr.manual && window.HoloStage.isNewReveal(tr.card)) {
          p.foilPresentation.newSlots.add(tr.index)
          $('stage-tools').innerHTML = stageTools(p)
        }
        if (!snap && !tr.sequence.length && !sounds.has('ordinary')) {
          audio.play('reveal', tr.card.rarity)
          sounds.set('ordinary',performance.now())
        }
      },
      phase(tr,name,scale) {
        overlay.mount(tr,name)
        const now=performance.now()
        if (name==='new' && tr.compact && sounds.has(name)) return
        if (now-(sounds.get(name) ?? -Infinity)<65) return
        sounds.set(name,now)
        if(name==='new') audio.playNewRevealStinger(scale)
        if(name==='double') audio.playDoubleRevealStinger(scale)
        if(name==='foil') audio.playFoilCoatingStinger(scale)
        if(name==='ascend') {
          const level=Math.max(...revealShow.tracks.filter(x=>x.card.didLimitBreak).map(x=>x.card.newBreakLevel))
          audio.playLimitBreakStinger(level,level===5,scale)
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
        stage.revealFrame(tr.index,null,skip)
      },
      done() {
        const focused=document.activeElement?.matches('#primary-dock button:focus-visible')
        if (p.v==='reveal') stage.reveal(p.revealed)
        p.foilPresentation=null
        sounds.clear()
        audio.stopStingers()
        panel()
        if (deferredStage && !disposed) { deferredStage=false; showStage() }
        if(focused) $('primary-dock').querySelector('button')?.focus({preventScroll:true})
      },
    })
  }
  function playReveal(entries, options) {
    const c=entries.at(-1).card
    const keyboard=document.activeElement?.matches('#primary-dock button:focus-visible')
    p.foilPresentation={card:c,firstSlot:entries[0].index,newSlots:new Set(),sweep:0,showFoil:false,stamp:false,atk:c.statStages.beforeAtk,hp:c.statStages.beforeHp}
    panel()
    if(keyboard) $('primary-dock').querySelector('button')?.focus({preventScroll:true})
    revealShow.play(entries,{...options,reduced:reduced.matches})
  }
  function next(all = false) {
    if (revealShow.active) {
      revealShow.finish()
      if (!all) return
    }
    if (p.revealed >= p.opened.length) return
    const start=p.revealed, end=all ? p.opened.length : start+1
    if (all && p.compact) {
      p.batchGrid=true
      stage.revealPack(p.opened,start,false)
    }
    p.revealed=end
    playReveal(p.opened.slice(start,end).map((card,i)=>({card,index:start+i})),{compact:all})
  }
  function log(line, type = 'intro') {
    if (!$('combat-log') || !line) return
    const entry = document.createElement('p')
    for (const part of line.split(/(✦\s*|[−-]\d+|\d+\s*点伤害|「[^」]+」)/g)) {
      if (part.startsWith('✦')) {
        const star = document.createElement('span')
        star.className = 'combat-foil'
        star.textContent = part
        entry.append(star)
      } else if (part.startsWith('「') || /^[−-]?\d/.test(part)) {
        const mark = document.createElement(part.startsWith('「') ? 'em' : 'strong')
        mark.textContent = part
        entry.append(mark)
      } else entry.append(part)
    }
    entry.dataset.type = type
    $('combat-log').appendChild(entry)
    $('combat-log').scrollTop = $('combat-log').scrollHeight
    const report = $('sheet-combat-log')
    if (report) {
      report.append(entry.cloneNode(true))
      report.scrollTop = report.scrollHeight
    }
  }
  function finishHealthAnimations() {
    for (const finish of activeHealthAnimations) finish()
  }
  function showFighterHealth(bar, slot, animate) {
    const { hp, change, f } = slot
    const count = bar.querySelector('.health-count strong')
    const draw = value => {
      count.textContent = value
      bar.style.setProperty('--health-ratio', value / f.hp)
    }
    const gain = change > 0
    bar.dataset.change = change ? (gain ? 'gain' : 'loss') : ''
    bar.querySelector('.health-delta').textContent = change ? (gain ? '+' : '−') + Math.abs(change) : ''
    bar.setAttribute('aria-valuenow', hp)
    bar.setAttribute('aria-valuetext', `${hp} / ${f.hp}` + (change ? `，${gain ? '恢复' : '损失'} ${Math.abs(change)}` : ''))
    if (!animate || !change || reduced.matches) {
      draw(hp)
      return
    }

    const duration = Math.min(540 / p.speed, timing() * 0.85)
    const shake = !gain && bar.animate([
      { transform: 'translate(0)' }, { transform: 'translate(-6px, 2px)' },
      { transform: 'translate(5px, -2px)' }, { transform: 'translate(-4px, 1px)' },
      { transform: 'translate(3px, -1px)' }, { transform: 'translate(-1px, 0)' },
      { transform: 'translate(0)' },
    ], { duration: Math.min(duration, 330 / p.speed) })
    const previous = hp - change
    draw(previous)
    const start = performance.now()
    let frame
    function finish() {
      cancelAnimationFrame(frame)
      draw(hp)
      if (shake) shake.cancel()
      activeHealthAnimations.delete(finish)
    }
    function tick(now) {
      const progress = Math.max(0, (now - start) / duration)
      if (progress >= 1) {
        finish()
        return
      }
      draw(previous + Math.trunc(change * progress * (2 - progress)))
      frame = requestAnimationFrame(tick)
    }
    activeHealthAnimations.add(finish)
    frame = requestAnimationFrame(tick)
  }
  function paintMatchup(event, playEvent = false) {
    finishHealthAnimations()
    const slots = p.battleSlots
    const actorSlot = slots.find(({ f }) => event ? f.key === event.actor : f.side === 'player')
    const targetSlot = slots.find(({ f }) => event ? f.key === event.target : f.side === 'enemy')
    for (const bar of $('fight-health').children) {
      const key = bar.dataset.fighter
      bar.hidden = key !== actorSlot.f.key && key !== targetSlot.f.key
      if (bar.hidden) continue
      const slot = key === actorSlot.f.key ? actorSlot : targetSlot
      if (playEvent) {
        const hp = (slot === actorSlot ? event.actorHp : event.hp) ?? slot.hp
        slot.change = hp - slot.hp
        slot.hp = hp
      }
      showFighterHealth(bar, slot, playEvent)
    }
    const badge = $('matchup')
    if (!badge) return
    const info = window.HoloStage.matchup(actorSlot, targetSlot)
    const title = badge.querySelector('b')
    const detail = badge.querySelector('span')
    if (title.textContent === info.top && detail.textContent === info.bottom) return
    title.textContent = info.top
    detail.textContent = info.bottom
    badge.classList.toggle('has-advantage', info.active)
    if (!reduced.matches) {
      badge.getAnimations().forEach(animation => animation.cancel())
      badge.animate([{ opacity: 0.65 }, { opacity: 1 }], { duration: 300 })
    }
  }
  function timing() {
    return (
      Math.max(
        180,
        Math.min(3000, (p.battle.mode === 'duel' ? 24000 : 33000) / Math.max(1, p.battle.events.length)),
      ) / p.speed
    )
  }
  function impact(event) {
    const badge = $('impact')
    if (!badge) return
    const actor = p.battle.fighters.find((c) => c.key === event.actor)
    const target = p.battle.fighters.find((c) => c.key === event.target)
    const labels = { assist: '羁绊援护', burst: '合体奥义', overheat: '过热压制', relay: '灵基换装', reflect: '反震', skip: '停手', heal: '回复', critical: '暴击', combo: '连击', poison: '中毒', burn: '灼烧', hit: '命中', dodge: '回避' }
    badge.dataset.kind = event.type
    badge.querySelector('small').textContent = event.lucky ? '奇招 · ' + actor.skillName : event.type === 'skill' ? actor.skillName : labels[event.type]
    badge.querySelector('strong').textContent =
      event.type === 'dodge' ? 'MISS' : event.damage ? '−' + event.damage : ['hit','critical','combo'].includes(event.type) ? '格挡' : ''
    badge.querySelector('span').textContent = event.type === 'relay' ? event.text : event.dead ? target.name + ' 退场' : ''
    badge.getAnimations().forEach((animation) => animation.cancel())
    const frames = reduced.matches
      ? [{ opacity: 1 }, { opacity: 1 }]
      : [
          { opacity: 0, transform: 'translateY(8px) scale(.90)' },
          { opacity: 1, transform: 'translateY(0) scale(1.04)', offset: 0.22 },
          { opacity: 1, transform: 'translateY(0) scale(1)', offset: 0.8 },
          { opacity: 0, transform: 'translateY(-8px) scale(1)' },
        ]
    badge.animate(frames, { duration: Math.min(1200, timing() + 160), delay: reduced.matches ? 0 : 120 })
  }
  function scheduleFight(wait = timing()) {
    clearTimeout(combatTimer)
    if (document.hidden || p.v !== 'fight' || disposed) return
    combatTimer = setTimeout(() => {
      if (p.step >= p.battle.events.length) {
        void guarded(finish)
        return
      }
      const event = p.battle.events[p.step++]
      stage.attack(event)
      if (event.energy) p.energy = event.energy
      for (const bar of document.querySelectorAll('[data-energy]')) {
        if (event.energy?.[bar.dataset.energy] !== undefined) bar.value = event.energy[bar.dataset.energy]
      }
      paintMatchup(event, true)
      audio.play(event.type)
      impact(event)
      log(event.text, event.type)
      $('round-num').textContent = String(p.step).padStart(2, '0')
      scheduleFight()
    }, wait)
  }
  function fight(battle, replay = false) {
    p.battle = battle
    p.energy = {}
    p.battleSlots = window.HoloStage.arenaSlots(battle.fighters).map(slot => ({ ...slot, hp: slot.f.hp, change: 0 }))
    p.reward = battle.reward || null
    p.step = 0
    p.replay = replay
    navigate('fight')
    log(battle.intro || battle.fighters[0]?.quote)
    scheduleFight(500)
  }
  async function finish() {
    clearTimeout(combatTimer)
    if (sheet === 'battle-report') void closeSheet()
    if (!p.replay) {
      const r = await call('/battle/settle', { battleId: p.battle.id })
      p.battle = r.battle
      p.reward = r.reward
      setState(r.state)
    }
    audio.play(p.battle.result.won ? 'win' : 'lose')
    navigate('result')
  }
  function callbacks(i) {
    if (working || dialog.open || !p.s || p.foilPresentation) return
    audio.unlock()
    if (p.v === 'binder') {
      if (p.compact) p.exhibitIndex = i
      inspectCard(exhibitCards()[i])
    }
    else if (p.v === 'shop') void action('series', String(p.s.series[i].id))
    else if (p.v === 'reveal') {
      if (i < p.revealed) inspectCard(p.opened[i], 'reveal')
      else next()
    }
  }
  async function action(a, value) {
    if (a === 'exit') {
      await sdk?.ui.exit()
      return
    }
    if (a === 'close') {
      await closeSheet()
      return
    }
    if (a === 'rules' || a === 'audio') {
      openSheet(a)
      return
    }
    if (a === 'mute') {
      audio.setMuted(!audio.muted)
      drawSheet()
      return
    }
    if (a === 'retry') {
      await boot()
      return
    }
    if (!p.s || working || disposed) return
    if (a in sections) {
      navigate(a)
      return
    }
    if (a === 'shuffle' && p.v === 'binder') {
      chooseExhibit(true)
      audio.play('page')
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
    if (a === 'current-card') {
      callbacks(p.exhibitIndex)
      return
    }
    if (a === 'attributes' && (p.v === 'inspect' || p.v === 'reveal' && p.revealed && !p.foilPresentation)) {
      openSheet(a)
      return
    }
    if (a === 'battle-report' && p.v === 'fight') {
      openSheet(a)
      return
    }
    if (a === 'catalog') {
      await loadCatalog(catalogSeries)
      return
    }
    if (a === 'bag') {
      if (sheet === 'bag') return
      saveCatalogScroll()
      bagPage = 0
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
    if (sheet === 'bag' && (a === 'bag-prev' || a === 'bag-next')) {
      bagPage += a === 'bag-prev' ? -1 : 1
      drawSheet()
      return
    }
    if (['stock', 'tray'].includes(a)) {
      openSheet(a)
      return
    }
    if (a === 'team') {
      if (sheet === 'team') return
      saveCatalogScroll()
      teamFormat = window.HoloStage.isTeamMode(p.mode) || p.v === 'binder' ? 'relay' : 'duel'
      teamDraft = [...p.s.team]
      teamPage = 0
      openSheet('team')
      return
    }
    if (a === 'foil-filter' && Object.hasOwn(foilOnly, sheet)) {
      foilOnly[sheet] = !foilOnly[sheet]
      teamPage = 0
      bagPage = 0
      if (sheet === 'catalog') catalogScroll.delete(catalogSeries)
      drawSheet()
      dialog.querySelector('[data-do="foil-filter"]')?.focus({ preventScroll: true })
      return
    }
    if (a === 'team-next' || a === 'team-prev') {
      teamPage += a === 'team-next' ? 1 : -1
      drawSheet()
      return
    }
    if (a === 'team-format') {
      teamFormat = value
      drawSheet()
      return
    }
    if (a === 'team-earlier') {
      moveTeamCard(value, teamDraft.indexOf(value) - 1)
      return
    }
    if (a === 'remove-team') {
      teamDraft = teamDraft.filter(id => id !== value)
      drawSheet()
      return
    }
    if (a === 'choose-team') {
      if (teamFormat === 'duel') {
        teamDraft = [value, ...teamDraft.filter(id => id !== value)].slice(0,3)
        drawSheet()
        return
      }
      if (teamDraft.includes(value)) teamDraft = teamDraft.filter((id) => id !== value)
      else if (teamDraft.length < 3) teamDraft.push(value)
      drawSheet()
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
      await closeSheet()
      inspectCard(
        p.s.cards.find((c) => c.id === value),
        'binder',
      )
      if (a === 'pick-tray' && tray.get(value) !== 'pending') {
        const receipt = await call('/art/seen', { cardId: value })
        syncTray(receipt.tray)
        hud()
      }
      return
    }
    if (a === 'series') {
      const series = Number(value)
      if (series === p.series) return
      const focused = document.activeElement?.dataset.do === 'series'
      p.series = series
      render()
      if (focused) $('panel').querySelector('.series-item[aria-pressed="true"]')?.focus({ preventScroll: true })
      scheduleIdle()
      return
    }
    if (a === 'mode') {
      p.mode = value
      render(true)
      return
    }
    if (a === 'skip-reveal') { revealShow.finish(); return }
    if (a === 'next' || a === 'reveal-all') {
      next(a === 'reveal-all')
      return
    }
    if (a === 'inspect-reveal') {
      if (!p.foilPresentation && Number(value) < p.revealed) {
        await closeSheet()
        inspectCard(p.opened[Number(value)], 'reveal')
      }
      return
    }
    if (a === 'flip') {
      if (revealShow.finish()) return
      stage.flip()
      audio.play('flip')
      return
    }
    if (a === 'back') {
      navigate(p.inspectFrom)
      return
    }
    if (a === 'done') {
      if (p.foilPresentation) return
      navigate(p.s.packs.length ? 'packs' : 'binder')
      return
    }
    if (a === 'last-open') {
      p.opened = p.s.lastOpen.cards
      p.revealed = p.opened.length
      navigate('reveal')
      return
    }
    if (a === 'stash') {
      await closeSheet()
      tray.set(value, 'pending')
      hud()
      navigate('packs')
      return
    }
    if (a === 'speed') {
      p.speed = p.speed === 1 ? 2 : 1
      document.querySelector('[data-do=speed]').textContent = p.speed + '× 速度'
      scheduleFight()
      return
    }
    if (a === 'resume-battle' || a === 'replay') {
      fight(a === 'replay' ? p.s.lastBattle : p.s.activeBattle, a === 'replay')
      return
    }
    if (a === 'loot') {
      const id = (p.reward || p.battle.reward)?.pack?.id
      if (p.s.packs.some((pack) => pack.id === id)) p.packId = id
      else if (p.s.lastOpen?.packId === id) {
        p.opened = p.s.lastOpen.cards
        p.revealed = p.opened.length
        navigate('reveal')
        return
      }
      navigate('packs')
      return
    }
    await guarded(async () => {
      if (a === 'tear') {
        await tear()
        return
      }
      if (a === 'skip') {
        await finish()
        return
      }
      if (a === 'save-team') {
        setState((await call('/team', { cardIds: teamDraft })).state)
        await closeSheet()
        render()
        return
      }
      const requestId = p.s.actionToken
      if (a === 'foil-upgrade' && p.v === 'inspect' && p.inspect?.id === value && !p.inspect.isFoil) {
        const r = await call('/foil-upgrade', { cardId: value, requestId })
        if (disposed) return
        setState(r.state)
        if (p.v === 'inspect' && p.inspect?.id === value) {
          p.inspect = r.card
          await closeSheet()
          if (disposed || p.v !== 'inspect' || p.inspect?.id !== value) return
          stage.showInspect(r.card, 0, p.compact)
          playReveal([{card:{...r.card,...r.reveal},index:0}],{manual:true})
        } else render()
        return
      }
      if (a === 'trend-refresh') {
        setState((await call('/arena/refresh', { requestId })).state)
        render()
        return
      }
      if (a === 'buy') {
        const r = await call('/packs/buy', { seriesId: p.series, requestId })
        setState(r.state)
        p.packId = r.pack.id
        navigate('packs')
        note('卡包已放上拆包台')
        return
      }
      if (a === 'craft' || a === 'coat') {
        const r = await call('/cards/' + a, { cardId: value, requestId })
        setState(r.state)
        await closeSheet()
        audio.play('glint')
        inspectCard(r.card, 'binder')
        note(a === 'craft' ? '形态已合成' : '新镀膜已完成')
        return
      }
      if (a === 'start') {
        const r = await call('/battle/start', {
          mode: p.mode,
          cardIds: p.s.team,
          seriesId: p.series,
          requestId,
        })
        setState(r.state)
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
        ['artLayout', 'sceneSubjectUrl', 'cutoutUrl'].some(key => data[key] !== undefined && data[key] !== card[key]) ||
        (data.name && data.name !== card.name) ||
        previous !== data.artStatus,
    )
    const artFields = [
      'artJobId',
      'artStatus',
      'artProgress',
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
    ]
    const merge = (c) => {
      for (const key of artFields) if (data[key] !== undefined) c[key] = data[key]
      if (data.artStatus !== 'pending') delete c.previewUrl
    }
    merge(card)
    const catalog = catalogPage?.cards.find((c) => c.id === id)
    if (catalog) merge(catalog)
    for (const c of p.opened) if (c.id === id) merge(c)
    if (p.inspect?.id === id) merge(p.inspect)
    if (data.artStatus === 'pending' || tray.has(id) || previous === 'pending') tray.set(id, data.artStatus)
    if (previous === 'pending' && data.artStatus === 'ready') {
      audio.play('glint')
      note(`「${card.name}」显影完成`)
    }
    hud()
    if (dialog.open && !closePromise) {
      if (sheet === 'catalog' && changed && catalog) updateCatalogTile(catalog)
      else if (sheet === 'tray' || (changed && sheet === 'team')) drawSheet()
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
    if (disposed || document.hidden || !p.s) return
    const ids = [...tray].filter(([, status]) => status === 'pending').map(([id]) => id)
    if (!ids.length) return
    try {
      const { cards } = await call('/art?ids=' + encodeURIComponent(ids.slice(0, 100).join(',')))
      for (const card of cards) forge({ ...card, cardId: card.id })
    } catch {}
  }
  async function boot() {
    try {
      if (!sdk) throw Error('请从邻舍游戏馆打开《嘶啦！闪卡对决》。')
      await sdk.ready
      const [state] = await Promise.all([
        call('/state'),
        document.fonts.load('800 24px "Deck Display"', '闪卡对决 ATK HP').catch(() => {}),
      ])
      if (disposed) return
      setState(state)
      revealShow ??= setupReveal()
      stage ??= window.HoloStage.createStage($('stage'), {
        onCard: callbacks,
        onPlinthPosition(x, y) {
          const plate = $('plinth-shuffle')
          if (plate.style.left !== x + 'px') plate.style.left = x + 'px'
          if (plate.style.top !== y + 'px') plate.style.top = y + 'px'
        },
        onSkip: () => revealShow.finish(),
        onSwipe: browseCards,
        onRevealNext: () => {
          if (working || dialog.open || p.v !== 'reveal' || p.revealed >= p.opened.length) return
          revealShow.finish()
          next()
        },
        onHoverCard: index => {
          if (p.v === 'binder' && !dialog.open && exhibitCards()[index]?.isFoil) audio.play('foil-hover')
        },
        onCase: () => { if (!working && !dialog.open) void action('catalog') },
        onTear: () => {
          if (p.v === 'packs' && p.packId) {
            audio.unlock()
            void guarded(tear)
          } else if (p.v === 'result') {
            void action('loot')
          }
        },
      })
      if (!subscriptions.length) {
        subscriptions.push(
          sdk.on('holo-tilt', ({ x, y }) => {
            if (tiltRequested && Number.isFinite(x) && Number.isFinite(y)) stage.setTilt(x, y)
          }),
          sdk.on('holo-forge', forge),
          sdk.on('holo-banter', (event) => {
            if (event.battleId !== p.battle?.id) return
            if (event.phase === 'before' && p.v === 'fight' && !p.step) log(event.line)
            if (event.phase === 'after' && p.v === 'result') note(event.line)
          }),
        )
        pollTimer = setInterval(poll, 6500)
      }
      if (p.s.activeBattle) fight(p.s.activeBattle)
      else navigate(p.s.cards.length && (p.compact || !p.s.packs.length) ? 'binder' : 'packs')
    } catch (error) {
      $('panel').innerHTML =
        `<h1>收藏馆未连接</h1><p class="copy">${escape(error.message)}</p><div class="actions">${button('retry', '重新连接')}</div>`
    }
  }
  document.addEventListener('pointerdown', () => audio.unlock(), { once: true })
  document.addEventListener('click', (event) => {
    if (event.target === dialog) {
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
    if (!control && !event.target.closest('canvas,dialog')) revealShow?.finish()
    if (!control || control.disabled) return
    audio.unlock()
    if (control.dataset.do !== 'tear') audio.play('button')
    void action(control.dataset.do, control.dataset.value).catch((error) => note(error.message))
  })
  dialog.addEventListener('change', event => {
    const key = event.target.dataset.filter
    if (!filters[sheet] || !Object.hasOwn(filters[sheet], key)) return
    filters[sheet][key] = event.target.value
    teamPage = 0
    bagPage = 0
    if (sheet === 'catalog') catalogScroll.delete(catalogSeries)
    drawSheet()
    dialog.querySelector(`[data-filter="${key}"]`)?.focus({ preventScroll: true })
  })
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
    if (event.target.id === 'volume') {
      audio.setVolume(event.target.value / 100)
      event.target.nextElementSibling.textContent = event.target.value + '%'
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
    void closeSheet()
  })
  $('showcase').addEventListener('keydown', event => {
    if (p.v !== 'inspect' || dialog.open || (event.key !== 'Enter' && event.key !== ' ')) return
    event.preventDefault()
    if (!event.repeat) void action('flip')
  })
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !dialog.open && p.v === 'inspect') navigate(p.inspectFrom)
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      finishHealthAnimations()
      revealShow?.finish()
    }
    syncCardTilt()
    scheduleIdle()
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
    } else if (stage) render()
    syncCardTilt()
  })
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      finishHealthAnimations()
      revealShow?.finish()
    }
    syncCardTilt()
  })
  window.addEventListener(
    'pagehide',
    () => {
      disposed = true
      finishHealthAnimations()
      syncCardTilt()
      revealShow?.finish()
      clearInterval(pollTimer)
      for (const t of [noticeTimer, combatTimer, idleTimer, artTimer]) clearTimeout(t)
      for (const stop of subscriptions) stop()
      audio.dispose()
      releaseThumbnails()
      stage?.dispose()
    },
    { once: true },
  )
  void boot()
})()
