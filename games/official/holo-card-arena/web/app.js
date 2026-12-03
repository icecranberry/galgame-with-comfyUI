;(function gameApp() {
  const {
    escape,
    seriesNames,
    sections,
    cover,
    button,
    primary,
    page,
    stageTools,
    dataCard,
    catalogTile,
  } = window.HoloViews
  const $ = (id) => document.getElementById(id)
  const sdk = window.LinSheGameSDK,
    audio = window.HoloAudio.createAudio(),
    dialog = $('sheet')
  const p = {
    s: null,
    v: 'packs',
    series: 1,
    packId: null,
    opened: [],
    revealed: 0,
    page: 0,
    mode: 'duel',
    inspect: null,
    inspectFrom: 'binder',
    battle: null,
    speed: 1,
    step: 0,
    reward: null,
    replay: false,
  }
  const tray = new Map(),
    subscriptions = []
  const reduced = matchMedia('(prefers-reduced-motion:reduce)')
  let working = false,
    disposed = false,
    sheet = '',
    teamDraft = [],
    catalogSeries = 1,
    noticeTimer,
    combatTimer,
    idleTimer,
    pollTimer,
    closePromise,
    artTimer,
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
    p.page = Math.min(p.page, Math.max(0, Math.ceil(s.cards.length / 9) - 1))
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
  function panel(transition = false) {
    if (disposed || !p.s) return
    $('game').dataset.view = p.v
    const view = page(p)
    $('wall-type').textContent = view.mark
    $('scene-heading').innerHTML =
      `<span class="section-tag">${escape(view.tag)}</span><h1>${escape(view.title)}</h1>`
    $('panel').innerHTML = view.body
    $('primary-dock').innerHTML = view.command
    $('stage-tools').innerHTML = stageTools(p)
    $('nav').innerHTML = Object.entries(sections)
      .map(
        ([key, [icon, label]]) =>
          `<button data-do="${key}"${currentTab() === key ? ' aria-current="page"' : ''}><small aria-hidden="true">${icon}</small><span>${label}</span></button>`,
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
    } else if (p.v === 'shop') stage.showPack(p.series)
    else if (p.v === 'reveal') stage.revealPack(p.opened, p.revealed)
    else if (p.v === 'inspect') stage.showInspect(p.inspect)
    else if (p.v === 'binder') stage.showBinder(p.s.cards.slice(p.page * 9, p.page * 9 + 9), p.page)
    else if (p.v === 'arena') {
      const cards = p.s.team.map((id) => p.s.cards.find((c) => c.id === id)).filter(Boolean)
      const count = p.mode === 'relay' ? 3 : 1
      stage.showArena(
        cards.slice(0, count).map((c, i) => ({ ...c, key: `p${i + 1}`, side: 'player' })),
        { preview: true, mode: p.mode },
      )
    } else if (p.v === 'fight') stage.showArena(p.battle.fighters, { mode: p.battle.mode })
    else if (p.v === 'result') {
      const pack = p.reward?.pack || p.battle.reward?.pack
      if (pack) stage.showPack(pack.seriesId)
      else
        stage.showInspect(
          p.battle.fighters.find((c) => c.name === p.battle.result.winner) || p.battle.fighters[0],
        )
    }
  }
  function render(transition = false) {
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
    clearTimeout(combatTimer)
    audio.setBattle(v === 'fight')
    p.v = v
    render(true)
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
    drawSheet()
    if (!dialog.open) dialog.showModal()
  }
  function closeSheet() {
    if (!dialog.open) return Promise.resolve()
    if (closePromise) return closePromise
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
  function drawCatalog(body) {
    const restoreTabFocus = document.activeElement?.dataset.do === 'catalog-series'
    const tabs = seriesNames.map((name, i) =>
      button('catalog-series', escape(name), { value: i + 1, pressed: i + 1 === catalogSeries }),
    ).join('')
    const count = catalogPage
      ? `<p class="catalog-count"><span>已收录 <b>${catalogPage.owned} / ${catalogPage.total}</b></span><span>虹彩闪粉 <b>${p.s.wallet.dust}</b></span></p>`
      : ''
    const busy = !catalogPage && !catalogError
    let content = '<p class="copy" role="status">正在翻阅图鉴…</p>'
    if (catalogPage) {
      content = `<div class="catalog-grid">${catalogPage.cards.map(card => catalogTile(card, p.s.wallet.dust)).join('')}</div>`
    } else if (catalogError) {
      content = `<p class="copy" role="status">${escape(catalogError)}</p>${button('catalog', '重新翻阅')}`
    }
    body.innerHTML = `<div class="catalog-toolbar"><div class="mode-tabs" aria-label="卡包系列" role="group">${tabs}</div>${count}</div>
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
  function drawSheet() {
    const titles = {
      stock: '未拆卡包',
      team: '出战顺位',
      catalog: '形态图鉴',
      list: '本页闪卡',
      tray: '灵基显影槽',
      audio: '声音设置',
      rules: '收藏馆手册',
    }
    dialog.dataset.sheet = sheet
    $('sheet-title').textContent = titles[sheet]
    const body = $('sheet-body')
    if (sheet === 'catalog') {
      releaseThumbnails()
      drawCatalog(body)
      return
    }
    let html = ''
    if (sheet === 'rules')
      html = `<h3>撕包与收藏</h3><p>每包五张。前四张为 N 或 R，第五张有机会出高阶闪卡。每弹单独计数，10 包内至少 SR，40 包内至少 SSR，100 包内至少 UR。高阶包的压轴位至少 SR。</p>
      <h3>突破与闪粉</h3><p>同一角色在同一弹的卡，从 N 起每提升一阶稀有度，基础 ATK 与 HP 比上一阶增加 15%。同款卡最多突破 ${p.s?.maxBreaks ?? 5} 次，每次增加基础 ATK 与 HP 的 5%。满破后再抽中会化作闪粉，可在检视台镀膜，或在形态图鉴定向合成。</p>
      <h3>名字竞技场</h3><p>剑刃克制魔导，魔导克制重装，重装克制游侠，游侠克制剑刃。克制伤害 ×1.25，乖离对各职阶 ×1.10。车轮战按编队顺位登场，八卡乱斗由队长参赛。</p>
      <p>完成一局即可得到奖券与卡包。连胜、险胜或乱斗夺冠升级为高阶包。稀有卡画在后台显影，开包进度和胜负都自动保存。</p>`
    if (sheet === 'audio')
      html = `${button('mute', audio.muted ? '开启声音' : '静音', { pressed: audio.muted })}<label class="volume">总音量 <input id="volume" type="range" min="0" max="100" value="${Math.round(audio.volume * 100)}"><output>${Math.round(audio.volume * 100)}%</output></label>`
    if (sheet === 'stock')
      html = `<div class="stock-list">${p.s.packs.map((pack) => button('pick-pack', `<img src="${cover(pack.seriesId)}" alt=""><span><b>${seriesNames[pack.seriesId - 1]}</b><small>${{ starter: '新手包', premium: '高阶包', standard: '标准包' }[pack.kind] || '卡包'} · 5 张</small></span>`, { value: pack.id, style: 'stock-pack' })).join('')}</div>`
    if (sheet === 'list')
      html = `<div class="card-list">${p.s.cards
        .slice(p.page * 9, p.page * 9 + 9)
        .map((c) => dataCard(c, 'pick-card'))
        .join('')}</div>`
    if (sheet === 'tray') {
      const cards = [...tray.keys()].map((id) => p.s.cards.find((c) => c.id === id)).filter(Boolean)
      html = cards.length
        ? `<div class="card-list">${cards.map((c) => dataCard(c, 'pick-tray', c.artStatus === 'pending' ? `显影 ${Math.round((c.artProgress || 0) * 100)}%` : c.artStatus === 'ready' ? '显影完成' : '原画已装裱')).join('')}</div>`
        : '<p>显影槽空闲。等待出图的闪卡会自动出现在这里。</p>'
    }
    if (sheet === 'team') {
      const chosen = teamDraft.map((id) => p.s.cards.find((c) => c.id === id)).filter(Boolean)
      const cards = p.s.cards.slice(teamPage * teamPageSize, (teamPage + 1) * teamPageSize)
      html = `<p>依次点选最多三张闪卡。第一张担任队长。点击已选卡可移出，再次选择会排到末位。</p><div class="team-slots">${chosen.map((c, i) => button('choose-team', `${i + 1}　${escape(c.name)} ×`, { value: c.id })).join('')}</div><div class="card-list">${cards.map((c) => dataCard(c, 'choose-team', chosen.some((x) => x.id === c.id) ? `顺位 ${teamDraft.indexOf(c.id) + 1}` : '', chosen.length < 3 || teamDraft.includes(c.id))).join('')}</div>
        ${p.s.cards.length > teamPageSize ? `<div class="actions">${button('team-prev', '上一页', { disabled: !teamPage })}${teamPage + 1} / ${Math.ceil(p.s.cards.length / teamPageSize)}${button('team-next', '下一页', { disabled: (teamPage + 1) * teamPageSize >= p.s.cards.length })}</div>` : ''}
        <div class="actions">${primary('save-team', '确定编队', { disabled: !chosen.length })}</div>`
    }
    releaseThumbnails()
    body.innerHTML = html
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
    p.inspect = c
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
    p.opened = response.cards
    p.revealed = 0
    setState(response.state)
    await stage.tearPack(p.opened, () => audio.play('tear'))
    if (!disposed && p.v === 'packs') navigate('reveal')
  }
  function next() {
    if (p.revealed >= p.opened.length) return
    const card = p.opened[p.revealed++]
    audio.play('flip')
    audio.play('reveal', card.rarity)
    if (card.breaks === (p.s.maxBreaks ?? 5) && card.gain === 'break') audio.play('glint')
    stage.reveal(p.revealed)
    panel(true)
  }
  function log(line, type = 'intro') {
    if (!$('combat-log') || !line) return
    const entry = document.createElement('p')
    for (const part of line.split(/([−-]\d+|\d+\s*点伤害|「[^」]+」)/g)) {
      if (part.startsWith('「') || /^[−-]?\d/.test(part)) {
        const mark = document.createElement(part.startsWith('「') ? 'em' : 'strong')
        mark.textContent = part
        entry.append(mark)
      } else entry.append(part)
    }
    entry.dataset.type = type
    $('combat-log').appendChild(entry)
    $('combat-log').scrollTop = $('combat-log').scrollHeight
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
    const labels = { critical: '暴击', combo: '连击', burn: '灼烧', hit: '命中', dodge: '回避' }
    badge.dataset.kind = event.type
    badge.querySelector('small').textContent = event.type === 'skill' ? actor.skillName : labels[event.type]
    badge.querySelector('strong').textContent =
      event.type === 'dodge' ? 'MISS' : event.damage ? '−' + event.damage : '格挡'
    badge.querySelector('span').textContent = target.name + '　' + (event.dead ? '退场' : 'HP ' + event.hp)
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
      audio.play(event.type)
      impact(event)
      log(event.text, event.type)
      $('round-num').textContent = String(p.step).padStart(2, '0')
      scheduleFight()
    }, wait)
  }
  function fight(battle, replay = false) {
    p.battle = battle
    p.reward = battle.reward || null
    p.step = 0
    p.replay = replay
    navigate('fight')
    log(battle.intro || battle.fighters[0]?.quote)
    scheduleFight(500)
  }
  async function finish() {
    clearTimeout(combatTimer)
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
    if (working || dialog.open || !p.s) return
    audio.unlock()
    if (p.v === 'binder') inspectCard(p.s.cards[p.page * 9 + i])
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
    if (a === 'catalog') {
      await loadCatalog(catalogSeries)
      return
    }
    if (['stock', 'tray'].includes(a)) {
      openSheet(a)
      return
    }
    if (a === 'card-list') {
      openSheet('list')
      return
    }
    if (a === 'team') {
      teamDraft = [...p.s.team]
      teamPage = 0
      openSheet('team')
      return
    }
    if (a === 'team-next' || a === 'team-prev') {
      teamPage += a === 'team-next' ? 1 : -1
      drawSheet()
      return
    }
    if (a === 'choose-team') {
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
      p.series = Number(value)
      render(true)
      scheduleIdle()
      return
    }
    if (a === 'mode') {
      p.mode = value
      render(true)
      return
    }
    if (a === 'prev-page' || a === 'next-page') {
      p.page += a === 'next-page' ? 1 : -1
      audio.play('page')
      render(true)
      return
    }
    if (a === 'next') {
      next()
      return
    }
    if (a === 'inspect-reveal') {
      if (Number(value) < p.revealed) inspectCard(p.opened[Number(value)], 'reveal')
      return
    }
    if (a === 'flip') {
      stage.flip()
      audio.play('flip')
      return
    }
    if (a === 'back') {
      navigate(p.inspectFrom)
      return
    }
    if (a === 'done') {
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
        p.revealed = 5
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
      else if (sheet === 'tray' || (changed && ['list', 'team'].includes(sheet))) drawSheet()
    }
    if (
      changed &&
      ((p.v === 'inspect' && p.inspect?.id === id) ||
        (p.v === 'reveal' && p.opened.some((c) => c.id === id)) ||
        p.v === 'binder') &&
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
      stage ??= window.HoloStage.createStage($('stage'), {
        onCard: callbacks,
        onTear: () => {
          if (p.v === 'packs' && p.packId) {
            audio.unlock()
            void guarded(tear)
          } else if (p.v === 'result') {
            void action('loot')
          }
        },
      })
      if (p.s.activeBattle) fight(p.s.activeBattle)
      else navigate(!p.s.packs.length && p.s.cards.length ? 'binder' : 'packs')
      if (!subscriptions.length) {
        subscriptions.push(
          sdk.on('holo-forge', forge),
          sdk.on('holo-banter', (event) => {
            if (event.battleId !== p.battle?.id) return
            if (event.phase === 'before' && p.v === 'fight' && !p.step) log(event.line)
            if (event.phase === 'after' && p.v === 'result') note(event.line)
          }),
        )
        pollTimer = setInterval(poll, 6500)
      }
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
    if (!control || control.disabled) return
    audio.unlock()
    if (control.dataset.do !== 'tear') audio.play('button')
    void action(control.dataset.do, control.dataset.value).catch((error) => note(error.message))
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
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !dialog.open && p.v === 'inspect') navigate(p.inspectFrom)
  })
  document.addEventListener('visibilitychange', () => {
    scheduleIdle()
    if (p.v === 'fight') scheduleFight()
    if (!document.hidden) void poll()
  })
  window.addEventListener(
    'pagehide',
    () => {
      disposed = true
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
