;(() => {
  'use strict'
  const E = window.VelvetEngine,
    H = window.VelvetHost
  let audio = new window.VelvetAudio()
  const $ = (id) => document.getElementById(id)
  const asset = (name) => './assets/ui/' + name
  const money = (n) => '¥' + Number(n || 0).toLocaleString('zh-CN')
  const esc = (x) =>
    String(x ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    )
  const attr = (k, v) => ' data-' + k + '="' + esc(v) + '"'
  const safeUrl = (raw) => {
    if (typeof raw !== 'string' || !raw) return ''
    try {
      const u = new URL(raw, location.href)
      // Older saves can still point at the retired built-in portraits.
      if (/\/assets\/ui\/guest-[0-3]\.webp$/.test(u.pathname)) return ''
      return (u.origin === location.origin && ['file:', 'https:', 'http:'].includes(u.protocol)) ||
        /^data:image\/(?:png|webp|jpeg|gif);base64,/i.test(raw) ||
        u.protocol === 'blob:'
        ? raw
        : ''
    } catch {
      return ''
    }
  }
  const guestImage = (p) => safeUrl(p?.avatar) || safeUrl(p?.portrait)
  const portrait = (p, i) => guestImage(p) || fallbackPortrait(p, i)
  const face = (p, i, mood) => safeUrl(p?.portraits?.[mood]) || safeUrl(p?.portrait) || portrait(p, i)
  const icons = {
    exit: '<path d="m13 5-7 7 7 7M6 12h14"/>',
    back: '<path d="m13 5-7 7 7 7M6 12h14"/>',
    sound: '<path d="M4 9h4l5-4v14l-5-4H4zM16 9q3 3 0 6m2-9q6 6 0 12"/>',
    muted: '<path d="M4 9h4l5-4v14l-5-4H4zM16 9l5 6m0-6-5 6"/>',
    album:
      '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="m8 6 2-3h4l2 3"/><circle cx="12" cy="13" r="4"/>',
    rules: '<path d="M3 5q5-1 9 2 4-3 9-2v14q-5-1-9 2-4-3-9-2zM12 7v14"/>',
    zoom: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5m-14-11h7m-3.5-3.5v7"/>',
    overview: '<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
  }
  const icon = (id) => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + icons[id] + '</svg>'
  document.querySelectorAll('button[data-action]').forEach((el) => {
    if (icons[el.dataset.action]) el.innerHTML = icon(el.dataset.action)
  })
  const colors = ['#229ddd', '#fa668c', '#9468da', '#11ac87']
  // The board and standing frames need image URLs. Keep the four seat
  // initials in memory only, never in the game ledger.
  const seatIcons = []
  function fallbackPortrait(p, i) {
    const glyph = [...p.name][0] || String(i + 1)
    if (seatIcons[i]?.glyph === glyph) return seatIcons[i].url
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 128
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#fffefa'
    ctx.fillRect(0, 0, 128, 128)
    ctx.fillStyle = colors[i]
    ctx.font = 'bold 80px system-ui'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(glyph, 64, 66, 104)
    const url = canvas.toDataURL()
    seatIcons[i] = { glyph, url }
    return url
  }
  // Match the host's A–Z character order inside this standalone game.
  const byName = new Intl.Collator('zh-CN-u-co-pinyin', { sensitivity: 'base', numeric: true })
  const pinyinInitials = [...'ABCDEFGHJKLMNOPQRSTWXYZ'].reverse()
  function initial(name) {
    const [first = ''] = name.trim()
    if (/\p{Script=Han}/u.test(first))
      return pinyinInitials.find((letter) => byName.compare(first, '\uFDD0' + letter) >= 0) || '#'
    return first.normalize('NFKD').toUpperCase().match(/^[A-Z]/)?.[0] || '#'
  }
  function sortGuests(guests) {
    const order = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#'
    return guests
      .map((guest) => ({ guest, rank: order.indexOf(initial(guest.name)) }))
      .sort((a, b) => a.rank - b.rank || byName.compare(a.guest.name, b.guest.name))
      .map(({ guest }) => guest)
  }
  let cast = [],
    candidates = [],
    rosterNotice = '',
    connected = false,
    townCoins = null,
    session = null,
    state = null,
    saved = null,
    scene = null
  let epoch = 0,
    timer,
    toastTimer,
    speechTimer,
    dialogToken = 0,
    panel = '',
    lastFocus,
    switching = false,
    compiling = false,
    busy = false
  let inspecting = false
  let aiFast = false
  const compactBoard = matchMedia('(max-width: 820px) and (orientation: portrait), (max-height: 540px) and (orientation: landscape)')
  let drag = null,
    charge = null,
    suppressClick = false,
    photoWork = null,
    saveIssue = '',
    summaryText = '',
    remembered = false
  let talk = null,
    talkKey = '',
    talkBusy = false,
    appraising = null,
    offerDraft = '',
    photoParent = '',
    dossierSeat = null,
    roomPhotos = [],
    finaleArt = '',
    finaleTalks = [],
    settleTargetSeat = null,
    settleBusy = false,
    settleDraft = '',
    closeJob = null,
    speechSeq = -1,
    warpTargetKey = '',
    wardrobe = null,
    wardrobeTimer = null,
    lastStageSig = '',
    lastSnapshot = null
  const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  const modalWait = () => (reduced() ? 0 : 300)
  function photoCue(developed = false) {
    audio.play('camera', developed ? 0.48 : 0.85)
    if (reduced() || document.hidden || document.querySelector('.magnesium-flash')) return
    const flash = document.createElement('span')
    flash.className = 'magnesium-flash' + (developed ? ' developed' : '')
    flash.setAttribute('aria-hidden', 'true')
    document.body.append(flash)
    setTimeout(() => flash.remove(), 320)
  }
  function toast(text) {
    clearTimeout(toastTimer)
    $('toast').textContent = text
    $('toast').hidden = false
    toastTimer = setTimeout(() => {
      $('toast').hidden = true
    }, 3600)
  }
  const chipIcons = {
    accessory:
      '<svg viewBox="0 0 24 24"><path d="M8 4 4 8l3 2 1-2v11h8V8l1 2 3-2-4-4-2.2 1.8a3 3 0 0 1-3.6 0Z"/></svg>',
    portrait:
      '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="3"/><circle cx="12" cy="12.5" r="3.4"/><path d="m8.5 6 1.5-2.5h4L15.5 6"/></svg>',
    performance:
      '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7-4.5-9-8.8C1.5 8.5 3.6 5 7 5c2 0 3.7 1.1 5 2.8C13.3 6.1 15 5 17 5c3.4 0 5.5 3.5 4 6.7-2 4.3-9 8.8-9 8.8Z"/></svg>',
    patron:
      '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="10.5" rx="7.5" ry="4.5"/><circle cx="12" cy="17.5" r="2.6"/><path d="M12 15v-1"/></svg>',
    custom:
      '<svg viewBox="0 0 24 24"><path d="M4 17.5V20h2.5L17.8 8.7l-2.5-2.5L4 17.5Zm14.7-9.8 1.5-1.5a1.5 1.5 0 0 0 0-2.1l-.4-.4a1.5 1.5 0 0 0-2.1 0l-1.5 1.5 2.5 2.5Z"/></svg>',
    cash: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M9 9.5h6M9 12.5h6M12 9.5v7"/></svg>',
    loan: '<svg viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><circle cx="12.5" cy="14.5" r="2.8"/></svg>',
    negotiate:
      '<svg viewBox="0 0 24 24"><path d="M4 6h16v10H8l-4 4V6Z"/></svg>',
    accept:
      '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    counter:
      '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 13.7-5.7L20 8.5M20 12a8 8 0 0 1-13.7 5.7L4 15.5"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="m14 6-6 6 6 6"/></svg>',
    veil_free:
      '<svg viewBox="0 0 24 24"><path d="M12 3 5 6v6c0 5 3.1 8.3 7 9 3.9-.7 7-4 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
    strip_tax:
      '<svg viewBox="0 0 24 24"><path d="M8 4 4 8l3 2 1-2v11h8V8l1 2 3-2-4-4-2.2 1.8a3 3 0 0 1-3.6 0Z"/></svg>',
    strip_dare:
      '<svg viewBox="0 0 24 24"><path d="M8 4 4 8l3 2 1-2v11h8V8l1 2 3-2-4-4-2.2 1.8a3 3 0 0 1-3.6 0Z"/></svg>',
    strip:
      '<svg viewBox="0 0 24 24"><path d="M8 4 4 8l3 2 1-2v11h8V8l1 2 3-2-4-4-2.2 1.8a3 3 0 0 1-3.6 0Z"/></svg>',
    buy: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M9 9.5h6M9 12.5h6M12 9.5v7"/></svg>',
    bid: '<svg viewBox="0 0 24 24"><path d="m14 4 6 6-4 4-6-6 4-4Zm-6 8-4 4 2 2 4-4m-4 6h12"/></svg>',
    bribe:
      '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="11" rx="2"/><circle cx="12" cy="12.5" r="2.5"/></svg>',
    mend: '<svg viewBox="0 0 24 24"><path d="M12 3v18M3 12h18"/></svg>',
    tempt:
      '<svg viewBox="0 0 24 24"><path d="M12 20.5s-7-4.5-9-8.8C1.5 8.5 3.6 5 7 5c2 0 3.7 1.1 5 2.8C13.3 6.1 15 5 17 5c3.4 0 5.5 3.5 4 6.7-2 4.3-9 8.8-9 8.8Z"/></svg>',
    pose: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="3"/><circle cx="12" cy="12.5" r="3.4"/><path d="m8.5 6 1.5-2.5h4L15.5 6"/></svg>',
    pose_dare:
      '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="3"/><circle cx="12" cy="12.5" r="3.4"/><path d="m8.5 6 1.5-2.5h4L15.5 6"/></svg>',
    pay_dare:
      '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M9 9.5h6M9 12.5h6M12 9.5v7"/></svg>',
    headline:
      '<svg viewBox="0 0 24 24"><path d="M4 5h16v14H4z"/><path d="M8 9h8M8 13h5"/></svg>',
    draw_chaos:
      '<svg viewBox="0 0 24 24"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>',
    swap: '<svg viewBox="0 0 24 24"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5"/></svg>',
    rival: '<svg viewBox="0 0 24 24"><path d="m12 3 8 4v6c0 4.5-3.3 7.6-8 8-4.7-.4-8-3.5-8-8V7l8-4Z"/></svg>',
    collect:
      '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M9 9.5h6M9 12.5h6M12 9.5v7"/></svg>',
    pass: '<svg viewBox="0 0 24 24"><path d="m14 6-6 6 6 6"/></svg>',
    hush: '<svg viewBox="0 0 24 24"><path d="m14 6-6 6 6 6"/></svg>',
  }
  const chipBadges = {
    performance: '免除 100%',
    patron: '免租 · 3轮顺从',
    loan: '卖身契抵押',
    custom: '自由开价',
    veil_free: '披肩免单',
    strip_tax: '褪衣消灾',
    strip_dare: '当众褪衣',
    bribe: '私下塞钱',
    mend: '补回防线',
    tempt: '挑逗撩拨',
    pose: '留影挣钱',
    pose_dare: '羞耻罚拍',
    headline: '桃色风波',
    draw_chaos: '洗牌重洗',
  }
  function button(action, label, id, detail = '', disabled = false, primary = false, badge = '') {
    const key = String(id || '')
    const prefix = key.split('_')[0]
    const ic = chipIcons[key] || chipIcons[prefix] || chipIcons[action]
    const tag = badge || chipBadges[key] || ''
    return (
      '<button class="choice' +
      (primary ? ' primary' : '') +
      (ic ? ' has-icon' : '') +
      '" data-action="' +
      action +
      '"' +
      attr('id', id) +
      (disabled ? ' disabled' : '') +
      '>' +
      (ic ? '<span class="choice-ic" aria-hidden="true">' + ic + '</span>' : '') +
      '<span class="choice-copy">' +
      (tag ? '<em class="choice-tag">' + esc(tag) + '</em>' : '') +
      '<strong>' +
      esc(label) +
      '</strong>' +
      (detail ? '<small>' + esc(detail) + '</small>' : '') +
      '</span></button>'
    )
  }
  function showPanel(kind, title, tag, content, { locked = false, wide = false } = {}) {
    const overlay = $('overlay'),
      dialog = $('dialog')
    const replacing = !overlay.hidden && panel !== kind
    const previousFrame = !replacing && !overlay.hidden ? dialog.querySelector('[data-standing-seat]') : null
    const viewKey = kind === 'decision' ? [kind, state.decision.kind, state.decision.turns].join('|') :
      kind === 'finale' ? kind + '|' + settleTargetSeat : kind
    const sectionChanged = !replacing && !overlay.hidden && viewKey !== dialog.dataset.viewKey
    const scrollArea = kind === 'finale' ? '.victory-ledger' : '.dialog-body'
    const samePage = !overlay.hidden && !replacing && (!sectionChanged || kind === 'finale')
    const scrollTop = samePage ? dialog.querySelector(scrollArea)?.scrollTop : 0
    if (overlay.hidden) lastFocus = document.activeElement
    ++dialogToken
    clearTimeout(timer)
    panel = kind
    if (kind !== 'decision') audio.heartbeat = false
    scene?.setOccluded(true)
    overlay.classList.remove('closing')
    overlay.hidden = false
    const active = document.activeElement
    dialog.className = wide ? 'wide' : ''
    dialog.dataset.kind = kind
    dialog.dataset.viewKey = viewKey
    dialog.innerHTML =
      (locked
        ? ''
        : '<button class="close-btn" data-action="close" aria-label="关闭">' + icon('close') + '</button>') +
      '<header class="dialog-head"><div class="kicker">' +
      esc(tag) +
      '</div><h2 id="dialog-title">' +
      esc(title) +
      '</h2></header><div class="dialog-body">' +
      content +
      '</div>'
    if (scrollTop) dialog.querySelector(scrollArea).scrollTop = scrollTop
    if (!samePage) dialog.scrollTop = 0
    const frame = dialog.querySelector('[data-standing-seat]')
    if (frame) {
      if (previousFrame?.dataset.standingSeat === frame.dataset.standingSeat)
        frame.querySelector('.standing-photo').replaceWith(previousFrame.querySelector('.standing-photo'))
      refreshPanelStanding(frame)
    }
    if (replacing && !reduced()) dialog.querySelector('.dialog-body').animate([{ opacity: 0 }, { opacity: 1 }], 300)
    else if (sectionChanged && !reduced())
      dialog.querySelector('.deal-script, .liquidation-box')?.animate([{ opacity: 0 }, { opacity: 1 }], 300)
    if (
      active?.dataset?.action &&
      dialog.querySelector('[data-action="' + CSS.escape(active.dataset.action) + '"]')
    )
      dialog
        .querySelector('[data-action="' + CSS.escape(active.dataset.action) + '"]')
        .focus({ preventScroll: true })
    else dialog.focus({ preventScroll: true })
    $('lobby').inert = true
    $('game').inert = true
  }
  async function closePanel(force = false) {
    if (!panel || (!force && ['decision', 'finale'].includes(panel))) return
    if (!force && panel === 'standing-preview') return showSeat(dossierSeat)
    if (!force && panel === 'photo') return returnFromPhoto()
    if (!force && panel === 'print') return showAlbum()
    if (!force && panel === 'album' && state?.phase === 'finale') return showFinale()
    if (closeJob && $('overlay').classList.contains('closing')) return closeJob
    const token = ++dialogToken,
      current = panel
    audio.heartbeat = false
    $('overlay').classList.add('closing')
    closeJob = pause(modalWait()).then(() => {
      if (token !== dialogToken) return
      panel = ''
      $('overlay').hidden = true
      scene?.setOccluded(false)
      $('overlay').classList.remove('closing')
      $('game').inert = false
      $('lobby').inert = false
      if (lastFocus?.isConnected) lastFocus.focus({ preventScroll: true })
      if (current === 'decision') scene?.focus(null)
      closeJob = null
      if (!switching) pump()
    })
    return closeJob
  }
  async function switchScreen(from, to) {
    const a = $(from),
      b = $(to)
    a.classList.add('leaving')
    a.inert = true
    b.hidden = false
    b.classList.add('entering')
    b.inert = false
    await pause(modalWait())
    a.hidden = true
    a.classList.remove('leaving')
    b.classList.remove('entering')
  }
  function makeGuest(p, i) {
    const expressions = Object.fromEntries(
      (p.expressions || []).filter((e) => e.id && safeUrl(e.url)).map((e) => [e.id, e.url]),
    )
    return {
      ...p,
      avatar: guestImage(p),
      portrait: safeUrl(p.portrait) || safeUrl(p.avatar),
      portraits: { ...p.portraits, ...expressions },
      color: colors[i],
    }
  }
  function guestCard(p, i, action, label, idx) {
    const src = guestImage(p)
    const name = p?.name || '待入席'
    const avatar = src
      ? '<img src="' + esc(src) + '" alt=""' + (p.avatar ? '' : ' class="from-portrait"') + '>'
      : esc(p ? [...name][0] : '–')
    return (
      '<button class="guest-card" style="--seat-color:' +
      colors[i] +
      '" ' +
      (action ? 'data-action="' + action + '"' + attr('id', idx) : 'disabled') +
      ' title="' + esc(name) + '"><span class="guest-avatar" aria-hidden="true">' +
      avatar +
      '</span><span><small>' +
      esc(label) +
      '</small><strong>' +
      esc(name) +
      '</strong></span>' +
      (action ? '<i aria-hidden="true" class="edit">↗</i>' : '') +
      '</button>'
    )
  }
  function drawLobby() {
    $('lineup').innerHTML = colors
      .map((_, i) => guestCard(cast[i], i, i && cast[i] ? 'pick' : '', i ? '第 ' + (i + 1) + ' 席' : '玩家 · 我', i))
      .join('')
    if (!compiling) $('lobby-status').textContent = rosterNotice
    $('resume').hidden = !saved
    $('resume').textContent = saved?.gameState?.phase === 'finale' ? '回看终局 ↗' : '接续上局 ↗'
    $('start').disabled = compiling || switching || cast.length !== 4
    $('resume').disabled = compiling || switching
    $('round-limit').disabled = compiling || switching
  }
  function picker(i) {
    const cards = candidates
      .map((p, index) =>
        guestCard(p, i, 'guest', cast.some((s) => s.name === p.name) ? '已入席' : '可邀约', index),
      )
      .join('')
    showPanel(
      'picker',
      '邀请入席',
      'GUEST LIST',
      '<p>选择第 ' +
        (i + 1) +
        ' 席的来客。已入席的来客可交换座位。</p><div class="roster-list">' +
        cards +
        '</div>',
      { wide: true },
    )
    $('dialog').dataset.seat = String(i)
  }
  async function init() {
    const data = await H.roster()
    connected = data.connected
    townCoins = data.townCoins
    document.getElementById('exit-game').hidden = window.parent === window
    const me = data.player?.name ? data.player : { name: '你' }
    const seen = new Set([me.name])
    const guests = (data.characters || []).filter(
      (c) => c?.name && !seen.has(c.name) && seen.add(c.name),
    )
    cast = [me, ...guests.slice(0, 3)]
    candidates = sortGuests(guests)
    if (!connected) rosterNotice = data.reason ? '角色读取失败，请重新进入游戏' : '请从游戏馆进入以读取角色'
    else if (guests.length < 3) rosterNotice = '还需添加 ' + (3 - guests.length) + ' 位角色才能开局'
    try {
      saved = await H.resume()
      if (saved?.gameState) {
        try {
          E.restoreGame(saved.gameState)
        } catch {
          saved = null
        }
      }
    } catch (error) {
      toast('读档失败 · ' + error.message)
    }
    drawLobby()
  }
  function persist() {
    if (!session || !state) return
    const current = session.sessionId
    H.save(current, state)
      .then((unlocked) => {
        if (session?.sessionId !== current) return
        saveIssue = ''
        if (unlocked) {
          applyWardrobe(unlocked)
          if (saved?.sessionId === current) saved.wardrobe = wardrobe
        }
      })
      .catch((error) => {
        if (session?.sessionId !== current) return
        const msg = '存档失败 · ' + error.message
        if (msg !== saveIssue) toast(msg)
        saveIssue = msg
      })
  }
  async function enter(resume = false) {
    if (compiling || switching || (!resume && cast.length !== 4)) return
    compiling = true
    switching = true
    drawLobby()
    $('lobby-status').textContent = resume
      ? '正在铺开上局地契…'
      : connected
        ? '正在为三位来客编写本局牌谱…'
        : '正在布置棋桌…'
    try {
      const players = cast.map(makeGuest)
      const item = resume ? saved : await H.open(players.slice(1))
      if (!item) throw new Error('没有可接续的牌局')
      const next = resume
        ? E.restoreGame(item.gameState)
        : E.createGame({
            players,
            boardThemes: item.boardThemes,
            aiProfiles: item.aiProfiles,
            roundLimit: Number($('round-limit').querySelector('input:checked').value),
          })
      session = item
      state = next
      inspecting = false
      setZoomLabel()
      ++epoch
      talk = null
      talkKey = ''
      talkBusy = false
      appraising = null
      offerDraft = ''
      photoParent = ''
      roomPhotos = []
      finaleArt = ''
      finaleTalks = Array.isArray(item.finaleTalks) ? [...item.finaleTalks] : []
      settleTargetSeat = null
      settleBusy = false
      settleDraft = ''
      remembered = Boolean(item.remembered)
      summaryText = ''
      warpTargetKey = ''
      wardrobe = item.wardrobe || null
      lastStageSig = ''
      clearTimeout(wardrobeTimer)
      speechSeq = resume ? (next.log.at(-1)?.seq ?? -1) : -1
      closeTarget()
      await closePanel(true)
      await switchScreen('lobby', 'game')
      scene = new window.VelvetMonopolyScene($('scene'), {
        onHover: hover,
        onPick: pick,
        canNavigate: () => !busy && !panel && !drag && !charge && !switching,
        onNavigate: (zoomed) => {
          if (inspecting === zoomed) return
          inspecting = zoomed
          setZoomLabel()
        },
        onImpact: (s) => audio.play('dice', s),
        onStep: () => audio.play('step'),
      })
      draw()
      if (!resume) persist()
      // New games start their queue in /open. Resuming can reuse a local
      // snapshot, so explicitly restart missing work on entry only.
      if (connected && !session.sessionId.startsWith('local-') && (resume || !wardrobe?.done)) {
        pollWardrobe(session.sessionId, epoch, resume)
      }
      if (resume && state.phase === 'finale' && !session.sessionId.startsWith('local-')) {
        const activeId = session.sessionId
        H.album(activeId)
          .then((items) => {
            if (session?.sessionId !== activeId) return
            finaleArt = safeUrl(items.findLast((p) => ['finale', 'finale-settle'].includes(p.kind) && safeUrl(p.url))?.url)
            if (panel === 'finale') showFinale()
          })
          .catch((error) => toast(error.message))
      }
      if (!resume && item.reason && connected) toast('本局使用本地牌谱 · ' + item.reason)
      else if (!resume) say(1, state.players[1].profile.introTaunt)
      if (!audio.closed) audio.mood(false)
    } catch (error) {
      toast('无法入席 · ' + error.message)
      if (!$('game').hidden) {
        scene?.dispose()
        scene = null
        await switchScreen('game', 'lobby')
      }
      state = null
      session = null
    } finally {
      compiling = false
      switching = false
      drawLobby()
      pump()
    }
  }
  function setZoomLabel() {
    const button = document.querySelector('[data-action="zoom"]')
    button.setAttribute('aria-pressed', String(inspecting))
    button.title = inspecting ? '返回棋盘全景' : '近看我的地块'
    button.setAttribute('aria-label', button.title)
    button.innerHTML = icon(inspecting ? 'overview' : 'zoom')
  }
  function seatMood(p) {
    if (p.portraits?.[p.emotion]) return p.emotion
    const keys = Object.keys(p.portraits || {})
    const list =
      p.shame > 66
        ? ['shy', 'embarrassed', 'shocked', 'blush']
        : p.attireLevel < 3
          ? ['surprised', 'shy', 'awkward']
          : ['normal', 'smile', 'neutral']
    return list.find((k) => keys.includes(k)) || keys[0] || 'normal'
  }
  const districtColors = ['#e6447c', '#1393b6', '#df7f15', '#8246cb']
  function scoreCard(p, i) {
    const shirts = Array.from(
      { length: 4 },
      (_, tier) => '<i class="' + (tier < p.attireLevel ? 'on' : 'off') + '"></i>',
    ).join('')
    const name = esc(p.name)
    const square = esc(state.tiles[p.position].name)
    const ownedCount = state.tiles.filter((t) => t.type === 'property' && t.owner === i).length
    const collared = Boolean(p.patron && p.patron.through >= p.turns)
    const flags =
      (p.debt > 0 ? '<em class="debt-tag">欠' + money(p.debt) + '</em>' : '') +
      (collared ? '<em class="collar-tag">项圈</em>' : '')
    return `<button class="score${state.turn === i ? ' active' : ''}${i === 0 ? ' is-me' : ''}" style="--seat-color:${colors[i]}" data-action="seat" data-id="${i}" aria-current="${i === state.turn}" aria-label="${name}，位于${square}，现金 ${money(p.cash)}，地契 ${ownedCount} 处，总资产 ${money(E.netWorth(state, i) + p.debt)}，衣着防线 ${p.attireLevel} 层，羞耻度 ${p.shame}%">
      <span class="headshot"><img src="${esc(portrait(p, i))}" alt="">${i === 0 ? '<i>我</i>' : ''}</span>
      <span class="identity"><span class="seat-heading"><strong>${name}</strong><span class="where" title="当前所在格">${square}</span></span><span class="balance">${money(p.cash)}</span><small class="estate"><span class="estate-total">产 ${money(E.netWorth(state, i) + p.debt)} · ${ownedCount}契</span>${flags ? ' <span class="seat-flags">' + flags + '</span>' : ''}</small>
      <span class="tracks" title="衣着防线 ${p.attireLevel}/4 · 羞耻度 ${p.shame}%"><span class="clothes">${shirts}</span><span class="defense-count">防 ${p.attireLevel}/4</span><i class="track-icon heart" aria-hidden="true"></i><span class="pressure" style="--shame:${p.shame}%"><i></i></span><small>${p.shame}%</small></span></span></button>`
  }
  function myDistrictHoldings() {
    const allProps = state.tiles.filter((t) => t.type === 'property')
    const groups = E.GROUPS.map((gName, g) => {
      const grp = allProps.filter((t) => t.group === g)
      const myCount = grp.filter((t) => t.owner === 0).length
      const stateTag =
        myCount === 3 ? '<em class="monopoly">★成组</em>' : myCount === 2 ? '<em class="near">差1</em>' : ''
      const lots = grp
        .map((t) => {
          if (t.owner === 0)
            return (
              '<button type="button" class="lot-chip owned" data-action="focus-tile"' +
              attr('id', t.id) +
              ' title="我方持有 · 点击放大查看：' +
              esc(t.name) +
              ' Lv.' +
              t.level +
              '（租金 ' +
              money(E.rentFor(state, t)) +
              '）">' +
              esc(t.name) +
              '<b>L' +
              t.level +
              '</b><em>' +
              money(E.rentFor(state, t)) +
              '</em></button>'
            )
          if (t.owner != null)
            return (
              '<button type="button" class="lot-chip rival" data-action="focus-tile"' +
              attr('id', t.id) +
              ' title="' +
              esc(state.players[t.owner].name) +
              ' 持有 · 租金 ' +
              money(E.rentFor(state, t)) +
              ' · 点击查看">' +
              esc(t.name) +
              '</button>'
            )
          return (
            '<button type="button" class="lot-chip free" data-action="focus-tile"' +
            attr('id', t.id) +
            ' title="无主空地 ' +
            money(t.price) +
            ' · 点击查看">' +
            esc(t.name) +
            '</button>'
          )
        })
        .join('')
      return (
        '<div class="asset-grp" style="--grp-color:' +
        districtColors[g] +
        '"><span class="grp-head"><b>' +
        esc(gName) +
        '</b><small>' +
        myCount +
        '/3</small>' +
        stateTag +
        '</span><div class="grp-lots">' +
        lots +
        '</div></div>'
      )
    }).join('')
    return '<div class="assets-districts">' + groups + '</div>'
  }
  function standingChoices(p, i, mood) {
    const level = Math.max(0, Math.min(4, p?.attireLevel ?? 4))
    const seatTiers = wardrobe?.seats?.[p?.name]?.tiers
    const choices = []
    function add(raw, stage, fullBody) {
      const url = safeUrl(raw)
      if (url && !choices.some((entry) => entry.url === url))
        choices.push({ url, level: stage, fullBody: fullBody && (stage < 4 || url !== p?.avatar) })
    }
    for (let stage = level; stage < 4; stage++) add(seatTiers?.[stage]?.url, stage, true)
    add(p?.portraits?.[mood], 4, true)
    add(p?.portraits?.normal, 4, true)
    add(p?.expressions?.find((e) => e.id === 'normal')?.url, 4, true)
    add(p?.portrait, 4, p?.portrait !== p?.avatar)
    add(p?.avatar, 4, false)
    add(fallbackPortrait(p, i), 4, false)
    return choices
  }
  function standingFor(p, i) {
    return standingChoices(p, i)[0]
  }
  function standingFrame(p, i, mood, skin, showName = false) {
    const owner = p.patron && p.patron.through >= p.turns ? state.players[p.patron.owner] : null
    const heat = p.shame >= 65 ? 'high' : p.shame >= 30 ? 'warm' : 'none'
    const collar = owner
      ? '<span class="standing-collar" title="' + esc(owner.name) + ' 的从属项圈">' +
        chipIcons.patron + '<span>从属项圈</span></span>'
      : ''
    const preview = skin === 'contract-face'
      ? '<button class="standing-open" data-action="view-standing" aria-label="查看当前立绘">' + icon('zoom') + '</button>'
      : ''
    return '<div class="standing-frame ' + skin + '" data-standing-seat="' + i +
      '" data-mood="' + esc(mood) + '" data-heat="' + heat + '"><span class="standing-photo"></span>' +
      (showName ? '<strong>' + esc(p.name) + '</strong>' : '') + collar + preview + '</div>'
  }
  function refreshPanelStanding(frame) {
    const seat = Number(frame.dataset.standingSeat)
    const player = state.players[seat]
    const slot = frame.querySelector('.standing-photo')
    const choices = standingChoices(player, seat, frame.dataset.mood)
    // Keep the previous picture visible until the replacement has actually loaded.
    if (slot.choices?.length === choices.length && choices.every((c, i) => slot.choices[i].url === c.url)) return
    slot.choices = choices
    if (!slot.firstChild && choices.length > 1) {
      const base = new Image()
      base.alt = player.name
      base.src = portrait(player, seat)
      slot.append(base)
    }
    function load(index) {
      if (slot.choices !== choices || !slot.isConnected) return
      if (!choices[index]) {
        slot.choices = null
        return
      }
      const choice = choices[index]
      const current = slot.lastElementChild
      if (current?.getAttribute('src') === choice.url && current.complete && current.naturalWidth) {
        current.classList.toggle('full-standing', choice.fullBody)
        if (index > 0) slot.choices = null
        return
      }
      const img = new Image()
      img.alt = player.name + ' · ' + (E.ATTIRE_NAMES[choice.level] || '立绘')
      img.classList.toggle('full-standing', choice.fullBody)
      img.onerror = () => load(index + 1)
      img.onload = () => {
        if (slot.choices !== choices || !slot.isConnected) return
        const previous = Array.from(slot.children)
        slot.append(img)
        if (previous.length && !reduced()) {
          img.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 })
          previous.forEach((item) =>
            item.animate([{ opacity: getComputedStyle(item).opacity }, { opacity: 0 }], { duration: 300, fill: 'forwards' }),
          )
          setTimeout(() => previous.forEach((item) => item.remove()), 300)
        } else previous.forEach((item) => item.remove())
        if (index > 0) slot.choices = null
      }
      img.src = choice.url
    }
    load(0)
  }
  function applyWardrobe(next) {
    // A poll sent before a save may arrive after its unlock notification.
    if (next.turnVersion < wardrobe?.turnVersion) return
    wardrobe = next
    drawTurnStage()
    const frame = $('dialog').querySelector('[data-standing-seat]')
    if (panel && frame) refreshPanelStanding(frame)
    if (panel === 'seat') refreshWardrobeStrip(dossierSeat)
  }
  function pollWardrobe(sid, at, enter = false) {
    clearTimeout(wardrobeTimer)
    if (!connected || at !== epoch || session?.sessionId !== sid) return
    wardrobeTimer = setTimeout(async () => {
      if (at !== epoch || session?.sessionId !== sid) return
      const next = await H.wardrobe(sid, enter)
      if (at !== epoch || session?.sessionId !== sid) return
      if (!next) return pollWardrobe(sid, at)
      applyWardrobe(next)
      const stillPending =
        next.running ||
        Object.values(next.seats || {}).some((s) =>
          Object.values(s.tiers || {}).some((t) => !t.url && t.status !== 'failed'),
        )
      if (stillPending && !next.done) pollWardrobe(sid, at)
    }, enter ? 0 : 2800)
  }
  function drawTurnStage() {
    const el = $('turn-stage')
    if (!el) return
    if (!state || state.phase === 'finale') {
      el.hidden = true
      return
    }
    el.hidden = false
    const seat = state.turn
    const p = state.players[seat]
    const info = standingFor(p, seat)
    const sig = `${seat}|${info.url}`
    const stageChanged = sig !== lastStageSig
    el.style.setProperty('--seat-color', colors[seat])
    const subLabel =
      p.attireLevel +
      '/4 ' +
      esc(E.ATTIRE_NAMES[p.attireLevel] || '') +
      ' · 羞耻' +
      p.shame +
      '%'
    const existingWrap = el.querySelector('.stage-figure-wrap')
    const existingImg = existingWrap?.querySelector('img.stage-figure:not(.outgoing)')
    if (existingWrap && existingImg && !stageChanged) {
      const meta = el.querySelector('.stage-meta-copy')
      if (meta) {
        meta.innerHTML = '<strong>' + esc(p.name) + '</strong><small>' + subLabel + '</small>'
      }
      const plate = el.querySelector('.stage-plate')
      if (plate) plate.dataset.id = String(seat)
      return
    }
    const prevSrc = existingImg?.getAttribute('src')
    const prevWasCard = existingImg?.classList.contains('card-crop')
    const outgoingHtml =
      stageChanged && prevSrc && !reduced()
        ? '<img class="stage-figure outgoing' + (prevWasCard ? ' card-crop' : '') + '" src="' + esc(prevSrc) + '" alt="" aria-hidden="true">'
        : ''
    lastStageSig = sig
    el.innerHTML =
      '<div class="stage-figure-wrap">' +
      outgoingHtml +
      '<img class="stage-figure' +
      (info.fullBody ? '' : ' card-crop') +
      (stageChanged && !reduced() ? ' entering' : '') +
      '" src="' +
      esc(info.url) +
      '" alt="' +
      esc(p.name) +
      ' 当前立绘"></div>' +
      '<button type="button" class="stage-plate" data-action="seat"' +
      attr('id', seat) +
      '><span class="stage-compact-label">▸ 立绘</span><span class="stage-turn-dot"></span><span class="stage-meta-copy"><strong>' +
      esc(p.name) +
      '</strong><small>' +
      subLabel +
      '</small></span></button>'
    const oldOut = el.querySelector('img.stage-figure.outgoing')
    if (oldOut) setTimeout(() => oldOut.remove(), 310)
  }
  function draw() {
    if (!state || !scene) return
    const snapshot = state.decision?.kind === 'snapshot' ? state.decision : null
    if (snapshot && snapshot !== lastSnapshot) photoCue()
    lastSnapshot = snapshot
    const p = state.players[state.turn],
      mine = state.turn === 0 && state.phase === 'ready'
    scene.update({
      tiles: state.tiles.map((t) => ({ ...t, rent: E.rentFor(state, t) })),
      players: state.players.map((p, i) => {
        const emotion = seatMood(p)
        return {
          ...p,
          avatar: portrait(p, i),
          portrait: safeUrl(p.portrait),
          portraits: { [emotion]: safeUrl(p.portraits?.[emotion]) },
          emotion,
        }
      }),
      active: state.turn,
    })
    $('round').textContent = '第 ' + state.round + ' / ' + state.roundLimit + ' 轮'
    $('scores').innerHTML = state.players.map(scoreCard).join('')
    drawTurnStage()
    if (inspecting && !scene.manualAim) scene.inspect(state.players[0].position)
    const hand = state.players[0].hand
    $('hand').innerHTML = hand
      .map((id, i) => {
        const fogged = id !== 'veil' && state.players[0].fogThrough >= state.players[0].turns
        const status = fogged ? '迷雾封锁' : state.turn === 0 && state.cardPlayed ? '本轮已出牌' : ''
        const disabled = !mine || busy || status || !E.cardTargets(state, id).length
        const name = esc(E.CARDS[id].name)
        const hint = esc([status, E.CARDS[id].description].filter(Boolean).join(' · '))
        const tilt = (i - (hand.length - 1) / 2) * 8
        return `<button class="hand-card" data-action="card"${attr('id', id)} style="--tilt:${tilt}deg" title="${hint}" aria-label="${name}，${hint}"${disabled ? ' disabled' : ''}><img alt="" src="${asset('card-' + id + '.webp')}"><b>${name}</b>${status ? '<small class="card-status">' + status + '</small>' : ''}</button>`
      })
      .join('')
    $('roll').disabled = !mine || busy
    $('roll-caption').textContent = mine
      ? p.jailTurns
        ? '处理候场'
        : compactBoard.matches ? '按住蓄力' : '长按蓄力 · 松手掷骰'
      : state.phase === 'finale'
        ? '本局已结算'
        : state.phase === 'rolling'
          ? '骰子落定中'
          : state.phase === 'moving'
            ? '前进 ' + state.move.steps + ' 格'
            : p.name + '的回合'
    $('roll').querySelector('b').textContent = p.jailTurns && mine ? '候场' : '掷骰'
    const last = state.log.at(-1)
    $('turn-note').textContent = last?.text || ''
    for (const entry of state.log) {
      if (entry.seq <= speechSeq) continue
      speechSeq = entry.seq
      const guest = state.players[entry.player]
      const quote = entry.text.match(/“([^”]+)”/)?.[1]
      if (quote) say(entry.player, quote)
      else if (guest && entry.kind === 'brooch') say(entry.player, guest.profile.stripReactions[entry.seq % 2])
      if (logSounds[entry.kind]) audio.play(logSounds[entry.kind])
    }
  }
  const logSounds = {
    purchase: 'build', upgrade: 'build', loan: 'seal', contract: 'seal', deed: 'seal',
    portrait: 'camera', collar: 'lock', jail: 'lock', rent: 'cash', salary: 'cash', cash: 'cash',
    brooch: 'silk', silk: 'silk', incense: 'setback', liquidate: 'setback', draw: 'card', card: 'card',
  }
  function setState(next) {
    state = next
    draw()
    persist()
  }
  async function applyBoardAction(next) {
    const moved = state.players.flatMap((p, seat) =>
      p.position === next.players[seat].position ? [] : [{ seat, from: p.position, to: next.players[seat].position }],
    )
    if (!moved.length) {
      setState(next)
      return
    }
    const at = epoch
    busy = true
    state = next
    persist()
    try {
      if (panel) await closePanel(true)
      if (at !== epoch) return
      const speed = aiFast && next.turn ? 2 : 1
      // A swap moves two pawns together, but only one can steer the camera.
      const lead = moved.find(({ seat }) => seat === next.turn) || moved[0]
      await Promise.all(moved.map(({ seat, from, to }) =>
        scene.transfer(seat, from, to, { fast: !!next.turn, speed, follow: seat === lead.seat }),
      ))
    } finally {
      if (at === epoch) {
        busy = false
        draw()
      }
    }
  }
  function say(i, line) {
    if (!line || !state?.players[i] || !scene) return
    const point = scene.project('player', i)
    if (!point) return
    const el = $('speech'),
      p = state.players[i]
    el.innerHTML = '<img alt="" src="' + esc(portrait(p, i)) + '"><span>' + esc(line.slice(0, 56)) + '</span>'
    el.hidden = false
    const board = $('scene').getBoundingClientRect()
    el.style.left = Math.max(board.left + 5, Math.min(board.right - el.offsetWidth - 8, point.x + 10)) + 'px'
    el.style.top = Math.max(board.top + (compactBoard.matches ? 6 : 95),
      Math.min(board.bottom - el.offsetHeight - 8, point.y - el.offsetHeight - 17)) + 'px'
    clearTimeout(speechTimer)
    speechTimer = setTimeout(() => {
      el.hidden = true
    }, 1850)
  }
  function tileLine(i) {
    const t = state.tiles[i]
    if (!t) return ''
    if (t.type === 'property')
      return t.owner == null
        ? '待售 · ' + money(t.price)
        : state.players[t.owner].name + ' · Lv.' + t.level + ' · 租金 ' + money(E.rentFor(state, t))
    return (
      {
        start: '经过时领 ¥1,500 并补 1 张牌；落在此格另领 ¥1,500',
        shop: '用现金或衣着防线换购道具',
        news: '触发影响全桌的随机头条事件',
        bonus: '领 ¥1,800，或领 ¥900 并抽牌（手牌已满再领 ¥700）',
        jail: '候场两轮，可保释、抵押一层防线或递交私笺',
        tax: '每层防线缴 ¥450，或减一层免税并领 ¥500；仅剩 0–1 层时直接领 ¥800',
        heal: '补一层防线并降羞耻 18 点，或留影赚 ¥1,100',
        dare: '点名一位对手选择交款、卸下一层防线或留影',
        wheel: '转动轮盘，领取随机奖惩',
        fate: '抽取随机奇遇或补给',
        robin: '取首富现金的 18%（至少 ¥1,200，以其现金为限）；若自己是首富则向其余每家收 ¥500',
        snapshot: '摆拍赚 ¥1,200、羞耻 +16，或花 ¥600 销毁底片',
        warp: '将自己或一位对手传送到另一格，立即触发落地事件',
        ticket: '缴 ¥1,800、交一张牌（羞耻 +12）或用披肩免罚。也可退 3 格、羞耻 +18，有防线时再减一层',
        auction: '全桌暗标竞拍无主套房；地产售罄后改拍道具奖励',
        chaos: '与指定对手换位并摸牌（满手不补），或摸牌并使其余玩家羞耻 +8（满手改领 ¥650）',
      }[t.type] || ''
    )
  }
  function hover(hit) {
    const tip = $('tile-tip')
    if (!state || !hit || panel) {
      tip.hidden = true
      return
    }
    const i = hit.kind === 'player' ? state.players[hit.index].position : hit.index
    const t = state.tiles[i]
    if (!t) return
    const subject = hit.kind === 'player' ? state.players[hit.index].name + ' · ' : ''
    tip.innerHTML = '<b>' + esc(subject + t.name) + '</b><small>' + esc(tileLine(i)) + '</small>'
    tip.hidden = false
    tip.style.left = Math.max(5, Math.min(innerWidth - tip.offsetWidth - 6, hit.clientX + 12)) + 'px'
    tip.style.top =
      Math.max(5, Math.min(innerHeight - tip.offsetHeight - 8, hit.clientY - tip.offsetHeight - 10)) + 'px'
  }
  function pick(hit) {
    if (!hit || panel || !state || busy || drag) return
    if (hit.kind === 'player') {
      showSeat(hit.index)
      return
    }
    const t = state.tiles[hit.index]
    const groupHint =
      t.type === 'property' ? '<p>所属街区：<b>' + esc(E.GROUPS[t.group]) + '区</b> · 成组享 1.5 倍租金</p>' : ''
    showPanel(
      'tile',
      t.name,
      'TITLE DEED · ' + String(t.id).padStart(2, '0'),
      groupHint +
        '<p>' +
        esc(tileLine(t.id)) +
        '</p>' +
        (t.trap ? '<p>此处已布置迷雾香炉。</p>' : '') +
        '<div class="dialog-foot"><button type="button" class="text-button" data-action="focus-tile"' +
        attr('id', t.id) +
        '>在棋盘居中放大 ⌖</button></div>',
    )
  }
  function later(fn, ms) {
    clearTimeout(timer)
    const at = epoch,
      current = state
    timer = setTimeout(() => {
      if (at === epoch && current === state && !panel && !switching) run(fn)
    }, aiFast && state.turn ? ms / 2 : ms)
  }
  function run(fn) {
    Promise.resolve()
      .then(fn)
      .catch((error) => {
        toast(error.message || '操作未完成')
        busy = false
        if (state) draw()
      })
  }
  function pump() {
    clearTimeout(timer)
    if (!state || !scene || switching || panel || busy || document.hidden) return
    switch (state.phase) {
      case 'ready':
        if (state.turn)
          later(
            async () => {
              const a = E.aiDecision(state)
              if (a.type === 'card') {
                await applyBoardAction(E.useCard(state, a.card, a.target))
                pump()
              } else await roll(0.42)
            },
            reduced() ? 50 : 390,
          )
        break
      case 'rolling':
        later(() => roll(0.48, true), 0)
        break
      case 'moving':
        later(move, 0)
        break
      case 'choice':
        if (state.decision.human) {
          decision()
          break
        }
        later(
          async () => {
            await applyBoardAction(E.choose(state, E.aiDecision(state).id))
            pump()
          },
          reduced() ? 40 : 370,
        )
        break
      case 'endTurn':
        later(
          () => {
            setState(E.advance(state))
            pump()
          },
          reduced() ? 60 : 550,
        )
        break
      case 'finale':
        showFinale()
        break
    }
  }
  async function roll(power, restoring = false) {
    if (busy || panel || switching || !state || (!restoring && state.phase !== 'ready')) return
    if (inspecting && (compactBoard.matches || scene.manualAim)) {
      inspecting = false
      setZoomLabel()
      scene.inspect(null)
    }
    busy = true
    const at = epoch
    try {
      if (!restoring) setState(E.advance(state))
      if (state.phase === 'rolling') {
        const dice = await scene.roll(power, state.controlledSteps, { fast: aiFast && !!state.turn })
        if (at !== epoch) return
        setState(E.advance(state, { dice }))
      }
    } finally {
      if (at === epoch) {
        busy = false
        draw()
        pump()
      }
    }
  }
  async function move() {
    const at = epoch,
      m = state.move
    busy = true
    try {
      const next = E.advance(state),
        destination = next.players[m.player].position
      await scene.move(m.player, m.from, m.steps, {
        fast: state.turn !== 0 || reduced(),
        speed: aiFast && state.turn ? 2 : 1,
        transferTo: destination === m.to ? null : destination,
      })
      if (at === epoch) setState(next)
    } finally {
      if (at === epoch) {
        busy = false
        draw()
        pump()
      }
    }
  }
  function choiceButtons() {
    const d = state.decision
    const choices = E.legalChoices(state)
    if (d?.kind === 'warp') {
      const groups = new Map(),
        rest = []
      for (const c of choices) {
        const m = String(c.id).match(/^warp_([^_]+)_(\d+)$/)
        if (m) {
          if (!groups.has(m[1])) groups.set(m[1], [])
          groups.get(m[1]).push({ c, dest: Number(m[2]) })
        } else rest.push(c)
      }
      const keys = [...groups.keys()]
      if (keys.length) {
        if (!keys.includes(warpTargetKey)) warpTargetKey = keys[0]
        const tabs = keys
          .map((k) => {
            const label = k === 'self' ? '传送自己' : '传走 ' + (state.players[Number(k)]?.name || k)
            return (
              '<button type="button" class="warp-tab' +
              (k === warpTargetKey ? ' active' : '') +
              '" data-action="warp-who"' +
              attr('id', k) +
              '>' +
              esc(label) +
              '</button>'
            )
          })
          .join('')
        const cells = (groups.get(warpTargetKey) || [])
          .map(({ c, dest }) => {
            const t = state.tiles[dest]
            const grpTint = t?.type === 'property' ? districtColors[t.group] : '#2c7e93'
            const benefit = { start: '落地领 ¥1,500', heal: '可补防线 / 赚小费', bonus: '领取筹码', snapshot: '可摆拍领 ¥1,200' }[t.type]
            const roleTag =
              t?.type === 'property'
                ? t.owner == null
                  ? '待售 ' + money(t.price)
                  : (t.owner === 0 ? '★我方 ' : state.players[t.owner].name + ' ') + '租' + money(E.rentFor(state, t))
                : benefit || '触发落地事件'
            return (
              '<button type="button" class="warp-cell' +
              (t?.owner === 0 ? ' is-mine' : t?.owner != null ? ' is-rival' : '') +
              (benefit ? ' is-benefit' : '') +
              '" title="' + esc(tileLine(dest)) + '" style="--warp-dot:' +
              grpTint +
              '" data-action="choice"' +
              attr('id', c.id) +
              (c.disabled ? ' disabled' : '') +
              '><b>' +
              esc(t?.name || c.label) +
              '</b><small>' +
              esc(roleTag) +
              '</small></button>'
            )
          })
          .join('')
        return (
          '<div class="warp-console"><div class="warp-tabs">' +
          tabs +
          '</div><div class="warp-grid">' +
          cells +
          '</div></div>' +
          (rest.length
            ? '<div class="choice-grid">' +
              rest.map((c) => button('choice', c.label, c.id, c.detail, c.disabled, false)).join('') +
              '</div>'
            : '')
        )
      }
    }
    if (d?.kind === 'shop') {
      const slots = new Map(),
        extras = []
      for (const c of choices) {
        const m = String(c.id).match(/^(buy|strip)_(\d+)$/)
        if (m) {
          const idx = Number(m[2])
          if (!slots.has(idx)) slots.set(idx, [])
          slots.get(idx).push({ kind: m[1], c })
        } else extras.push(c)
      }
      if (slots.size) {
        const cards = [...slots.entries()]
          .map(([idx, items]) => {
            const firstLabel = items[0].c.label || ''
            const offerRaw = d.offers?.[idx]
            const offerId = typeof offerRaw === 'string' ? offerRaw : offerRaw?.id || offerRaw?.card
            const card = E.CARDS[offerId] || Object.values(E.CARDS).find((x) => firstLabel.includes(x.name))
            const head = card
              ? '<div class="shop-card-head"><img src="' +
                asset('card-' + card.id + '.webp') +
                '" alt=""><div><strong>' +
                esc(card.name) +
                '</strong><small>' +
                esc(card.description) +
                '</small></div></div>'
              : '<div class="shop-card-head"><div><strong>黑市商品 #' + (idx + 1) + '</strong></div></div>'
            const actions =
              '<div class="shop-card-actions">' +
              items
                .map(({ kind, c }) => {
                  const compactDetail =
                    kind === 'buy' && card ? '消耗 ' + money(card.price) + ' 现金直接购入' : c.detail
                  return button('choice', c.label, c.id, compactDetail, c.disabled, kind === 'buy' && !c.disabled)
                })
                .join('') +
              '</div>'
            return '<div class="shop-offer-card">' + head + actions + '</div>'
          })
          .join('')
        return (
          '<div class="shop-offers">' +
          cards +
          '</div>' +
          (extras.length
            ? '<div class="choice-grid">' +
              extras.map((c) => button('choice', c.label, c.id, c.detail, c.disabled, false)).join('') +
              '</div>'
            : '')
        )
      }
    }
    return (
      '<div class="choice-grid">' +
      choices
        .filter((c) => c.id !== 'custom' && c.id !== 'counter')
        .map((c) =>
          button(
            'choice',
            c.label,
            c.id,
            c.detail,
            c.disabled || (c.id === 'favor' && !offerDraft.trim()),
            c.id === 'accept' || c.id === 'accept_opening' || c.id === 'veil_free' || (choices[0]?.id === c.id && c.id !== 'back'),
          ),
        )
        .join('') +
      '</div>'
    )
  }
  function statusStrip(p, label = '当前对象') {
    const layers = Array.from({ length: 4 }, (_, idx) => {
      const intact = idx < p.attireLevel
      return (
        '<span class="attire-pip ' +
        (intact ? 'on' : 'off') +
        '" title="' +
        (intact ? '完好防线' : '已褪去') +
        '"><i aria-hidden="true"></i></span>'
      )
    }).join('')
    const collared = p.patron && p.patron.through >= p.turns
    const remain = collared ? Math.max(1, p.patron.through - p.turns + 1) : 0
    return (
      '<div class="deal-status-bar">' +
      '<div class="status-pill attire-pill"><span class="pill-k">' +
      esc(label) +
      '防线</span><span class="attire-pips">' +
      layers +
      '</span><b>' +
      p.attireLevel +
      '/4 · ' +
      esc(E.ATTIRE_NAMES[p.attireLevel] || '') +
      '</b></div>' +
      '<div class="status-pill shame-pill"><span class="pill-k">羞耻度</span><span class="shame-track" style="--shame:' +
      p.shame +
      '%"><i></i></span><b>' +
      p.shame +
      '%</b></div>' +
      (collared
        ? '<div class="status-pill collar-pill">✦ 从属项圈 · 剩 ' + remain + ' 轮</div>'
        : '') +
      '</div>'
    )
  }
  function counterparty(d) {
    return Number.isInteger(d.owner) ? (d.owner === 0 ? d.player : d.owner) : d.player
  }
  function offerKey(d) {
    return [
      session.sessionId,
      d.kind,
      d.dealId || [state.round, d.tile, d.player, d.owner].join('-'),
      d.turns,
      d.lastOffer?.text,
    ].join('|')
  }
  function conversationFeed(d) {
    const past = d.kind === 'offer' ? d.history.slice(0, -2) : d.history || []
    if (!past.length) return ''
    return '<div class="exchange-feed" aria-label="此前交锋">' + past.map((entry) =>
      '<div class="exchange-line' + (entry.speaker === 0 ? ' mine' : '') + '"><b>' +
      esc(state.players[entry.speaker]?.name) + '</b><span>' + esc(entry.text) + '</span>' +
      (entry.narration ? '<small>' + esc(entry.narration) + '</small>' : '') + '</div>',
    ).join('') + '</div>'
  }
  function decision() {
    const d = state.decision,
      idx = counterparty(d),
      p = state.players[idx],
      tenant = state.players[d.player],
      deal = ['rent', 'negotiation', 'offer', 'jail'].includes(d.kind),
      dareActor = d.kind === 'dare_reply'
    const photo = d.kind === 'photo',
      input = d.kind === 'jail' || (['negotiation', 'offer'].includes(d.kind) && d.turns < 3)
    const subjectForTrack = tenant
    const trackLabel = subjectForTrack === state.players[0] ? '你的' : subjectForTrack.name
    const faceSeat = d.kind === 'moment' ? d.player : dareActor && Number.isInteger(d.owner) ? d.owner : idx
    const facePlayer = state.players[faceSeat] || p
    const account =
      deal && d.amount
        ? '<div class="facts-row"><span>应付租金 <b>' +
          money(d.amount) +
          '</b></span><span>' +
          esc(tenant.name) +
          '现金 <b>' +
          money(tenant.cash) +
          '</b></span>' +
          (tenant.debt > 0 ? '<span class="debt-chip">欠债 ' + money(tenant.debt) + '</span>' : '') +
          '</div>'
        : ''
    const last = d.history?.at(-1)
    const recorded = d.kind === 'offer' && last?.generated
      ? { dialogue: last.text, narration: last.narration, emotion: last.emotion, suggestedReplies: last.suggestedReplies }
      : null
    const performing = d.kind === 'moment'
    const needsReply = !recorded && talkKey !== offerKey(d) &&
      (d.kind === 'offer' || (performing && d.source === 'contract' && !session.sessionId.startsWith('local-')))
    if (needsReply) talkBusy = true
    const line = recorded || (talkKey === offerKey(d) && talk) ||
      (d.kind === 'rent' && d.opening ? { dialogue: d.opening.dialogue } :
        (performing || dareActor) && d.dialogue ? { dialogue: d.dialogue } : null)
    const faceArt = deal || photo || dareActor || performing
      ? standingFrame(facePlayer, faceSeat, line?.emotion || seatMood(facePlayer), 'portrait-window', true) : ''
    const quote = line
      ? '<div class="talk"><b>' + esc(line.dialogue) + '</b><span>' + esc(line.narration) + '</span></div>'
      : d.kind === 'offer' && talkBusy
        ? '<p class="reply-pending" role="status">' + esc(p.name) + ' 正在权衡并回应这份约定…</p>'
        : ''
    const suggestions = line?.suggestedReplies?.length
      ? '<div class="suggestions">' +
        line.suggestedReplies
          .map((t) => '<button type="button" data-action="suggest"' + attr('id', t) + '>' + esc(t) + '</button>')
          .join('') +
        '</div>'
      : ''
    const submitInputBtn =
      d.kind === 'negotiation' || d.kind === 'offer'
        ? '<button type="button" class="slot-send-btn" data-action="choice" data-id="' +
          (d.kind === 'offer' ? 'counter' : 'custom') +
          '"' +
          (appraising === d || (d.kind === 'offer' && (talkBusy || d.turns >= 3)) ? ' disabled' : '') +
          '>' + (appraising === d ? '正在衡量条款…' : '以此条件议价 ➜') + '</button>'
        : ''
    const offer = input
      ? '<div class="offer-slot"><textarea id="offer" class="offer-input" rows="2" maxlength="' + (d.kind === 'jail' ? 120 : 240) + '" aria-label="' + (d.kind === 'jail' ? '私笺正文' : '自拟抵租要求') + '" placeholder="' +
        (d.kind === 'jail'
          ? '写下私笺后，可递交出狱…'
          : '自由输入你的大尺度抵租要求或具体玩法（指定褪去衣物、羞耻姿势或亲密互动）…') +
        '">' + esc(offerDraft) + '</textarea><div class="offer-slot-foot">' +
        suggestions +
        submitInputBtn +
        '</div></div>'
      : ''
    const invitePhoto =
      (deal && !(d.lastOffer?.id === 'portrait' && d.lastOffer.acceptable === false)) ||
        performing || d.kind === 'snapshot' || dareActor
        ? '<button type="button" class="polaroid-btn" data-action="ask-photo"' +
          attr('id', performing || d.kind === 'snapshot' ? d.player : idx) +
          '><img src="' +
          asset('steal-photo-stamp.png') +
          '" alt=""><span><b>定格这一幕</b><small>生成私密战利品 CG</small></span></button>'
        : ''
    const tag = deal
      ? 'PRIVATE CONTRACT'
      : photo || d.kind === 'snapshot'
        ? 'PRIVATE PORTRAIT'
        : d.kind === 'shop'
          ? 'BLACK MARKET'
          : d.kind === 'warp'
            ? 'WARP ELEVATOR'
            : d.kind === 'auction'
              ? 'VELVET AUCTION'
              : 'TOWN SQUARE'
    if (!compactBoard.matches) scene.focus(Number.isInteger(d.tile) ? d.tile : null)
    audio.mood(deal || dareActor)
    audio.heartbeat = (deal || dareActor || photo || d.kind === 'moment') &&
      [tenant, facePlayer].some((actor) => actor && (actor.attireLevel <= 1 || actor.shame >= 75))
    showPanel(
      'decision',
      d.title,
      tag,
      (faceArt ? '<div class="contract-spread">' : '<div>') +
        faceArt +
        '<div class="deal-script' + (audio.heartbeat ? ' under-pressure' : '') + '">' +
        (deal || dareActor || performing ? statusStrip(subjectForTrack, trackLabel) : '') +
        (d.kind === 'offer' ? '' : '<p class="deal-desc">' +
        (d.kind === 'auction' && d.host !== 0 ? esc(state.players[d.host].name) + ' 发起拍卖。请选择你的暗标或放弃。' : '') +
        esc(d.description) +
        '</p>') +
        account +
        (d.lastOffer && d.kind === 'offer'
          ? '<div class="offer-banner"><b>当前条款</b>「' +
            esc(d.lastOffer.text) +
            '」<em>减租 ' +
            d.lastOffer.discount +
            '%</em></div>'
          : '') +
        '<div class="deal-controls">' +
        (deal && !performing ? conversationFeed(d) : '') + quote +
        offer +
        choiceButtons() +
        (invitePhoto ? '<div class="dialog-foot">' + invitePhoto + '</div>' : '') +
        '</div></div></div>',
      { locked: true, wide: deal || performing || ['photo', 'shop', 'warp', 'dare_reply'].includes(d.kind) },
    )
    const feed = $('dialog').querySelector('.exchange-feed')
    if (feed) feed.scrollTop = feed.scrollHeight
    if (needsReply)
      fetchTalk(d, idx).catch((error) => {
        if (state?.decision === d) {
          talkBusy = false
          toast('对白暂不可用 · ' + error.message)
          if (panel === 'decision') decision()
        }
      })
  }
  async function fetchTalk(d, idx) {
    const key = offerKey(d),
      at = epoch,
      p = state.players[d.kind === 'moment' ? d.player : idx]
    talkKey = key
    talk = null
    talkBusy = true
    const result = d.kind === 'moment'
      ? await H.fulfill(session.sessionId, { name: p.name, dealId: d.dealId })
      : await H.negotiate(session.sessionId, {
          name: p.name,
          dealId: d.dealId,
          accepted: d.lastOffer?.acceptable,
          role: d.owner === idx ? '房主' : '来客',
          attireLevel: p.attireLevel,
          shame: p.shame,
          offer: d.lastOffer?.text || '',
          reaction: d.lastOffer?.appraisal?.reaction,
          history: d.history.slice(0, -2).map((h) => ({
            speaker: state.players[h.speaker].name, dialogue: h.text, narration: h.narration,
          })),
        })
    if (at !== epoch || key !== talkKey || state?.decision !== d) return
    talkBusy = false
    talk = result
    if (d.kind === 'offer' && result?.dialogue) setState(E.recordOfferReply(state, result))
    if (panel === 'decision') {
      const editor = $('offer')
      const editing = editor && document.activeElement === editor
      const selection = editing && [editor.selectionStart, editor.selectionEnd]
      decision()
      if (editing && $('offer')) {
        $('offer').focus({ preventScroll: true })
        $('offer').setSelectionRange(...selection)
      }
    }
  }
  async function decide(id) {
    if (busy || !state?.decision || panel !== 'decision' || $('overlay').classList.contains('closing')) return
    const d = state.decision
    const free = id === 'custom' || id === 'counter'
    const text = free || id === 'favor' ? $('offer')?.value.trim() || '' : ''
    let appraisal
    if (free) {
      if (appraising === d || talkBusy) return
      if (!text) return toast('先写下你想用来抵租的具体条件')
      appraising = d
      decision()
      try {
        appraisal = await H.appraise(session.sessionId, { dealId: d.dealId, text })
      } finally {
        if (appraising === d) appraising = null
      }
      if (state?.decision !== d || switching) return
      if (panel !== 'decision') return
    }
    const next = E.choose(state, id, { text, appraisal })
    if (next.decision?.dealId !== d.dealId || !['rent', 'negotiation', 'offer'].includes(next.decision?.kind) ||
        (free && offerDraft.trim() === text)) offerDraft = ''
    talk = null
    talkKey = ''
    talkBusy = false
    const at = epoch
    await applyBoardAction(next)
    if (epoch !== at) return
    if (state.phase === 'choice' && state.decision.human && (!panel || panel === 'decision')) {
      decision()
      return
    }
    audio.mood(false)
    if (panel === 'decision') await closePanel(true)
    else pump()
  }

  function showSeat(i) {
    dossierSeat = i
    const p = state.players[i],
      holdings = state.tiles.filter((t) => t.type === 'property' && t.owner === i),
      totalRent = holdings.reduce((s, t) => s + E.rentFor(state, t), 0)
    const stats =
      '<div class="facts-row"><span>现金 ' +
      money(p.cash) +
      '</span><span>地契 ' +
      holdings.length +
      ' 张</span><span>收租力 ' +
      money(totalRent) +
      '</span><span>负债 ' +
      money(p.debt) +
      '</span><span>净资产 ' +
      money(E.netWorth(state, i)) +
        '</span>' +
        (compactBoard.matches ? '<span>位置 ' + esc(state.tiles[p.position].name) + '</span>' : '') +
        '</div>'
    const track =
      '<div class="track-stats"><span class="track-icon gem" aria-hidden="true"></span>衣着防线 ' +
      p.attireLevel +
      '/4 <span class="track-icon heart" aria-hidden="true"></span>羞耻度 ' +
      p.shame +
      '%</div>'
    const list = holdings
      .map(
        (t) =>
          '<li><b>' +
          esc(E.GROUPS[t.group]) +
          ' · ' +
          esc(t.name) +
          '</b><span>Lv.' +
          t.level +
          ' · 租金 ' +
          money(E.rentFor(state, t)) +
          ' <button type="button" class="mini-focus-btn" data-action="focus-tile"' +
          attr('id', t.id) +
          '>定位</button></span></li>',
      )
      .join('')
    showPanel(
      'seat',
      p.name,
      'PLAYER DOSSIER',
      standingFrame(p, i, seatMood(p), 'contract-face') + '<div class="contract-copy">' +
        stats +
        track +
        (i === 0 && townCoins != null ? '<p>小镇钱包 ' + esc(townCoins) + ' 金币</p>' : '') +
        '<span class="wardrobe-hint" hidden>待解锁更多立绘<span>❤</span>~</span>' +
        '</div><div class="deal-controls">' +
        (i === 0 ? myDistrictHoldings() : list ? '<ul class="ledger">' + list + '</ul>' : '<p>尚未持有地契</p>') +
        '<div class="wardrobe-strip" hidden></div>' +
        (p.attireLevel <= 2
          ? '<div class="dialog-foot"><button class="text-button" data-action="ask-photo"' +
            attr('id', i) +
            '>邀请留影 ↗</button></div>'
          : '') +
        '</div>',
    )
    refreshWardrobeStrip(i)
  }
  function refreshWardrobeStrip(seat) {
    const strip = $('dialog').querySelector('.wardrobe-strip')
    if (!strip) return
    const player = state.players[seat]
    const record = wardrobe?.seats?.[player.name]
    const lowest = Math.min(player.attireLevel, record?.lowest ?? 4)
    $('dialog').querySelector('.wardrobe-hint').hidden = !record || lowest === 0
    const current = standingChoices(player, seat, seatMood(player))[0]
    const cards = [4, 3, 2, 1, 0]
      .filter((level) => level >= lowest && level !== current.level)
      .map((level) => {
        const tier = level === 4
          ? { label: E.ATTIRE_NAMES[4], url: player.portraits?.normal || player.portrait }
          : record?.tiers[level]
        if (!tier) return ''
        const label = esc(tier.label)
        if (!safeUrl(tier.url) || tier.url === current.url) return ''
        return `<button class="wardrobe-thumb" data-action="view-standing" aria-label="查看${label}立绘">
          <img src="${esc(tier.url)}" alt=""><small>${label}</small></button>`
      })
      .join('')
    if (strip.wardrobeCards !== cards) {
      strip.wardrobeCards = cards
      strip.innerHTML = cards
      strip.hidden = !cards
    }
  }
  function viewStanding(button) {
    if (panel !== 'seat') return
    const image = button.querySelector('img') || button.closest('.standing-frame')?.querySelector('.standing-photo img:last-child')
    const url = safeUrl(image?.getAttribute('src'))
    if (!url) return
    const name = state.players[dossierSeat].name
    showPanel(
      'standing-preview', name, '',
      `<div class="photo-viewer"><button class="photo-zoom" data-action="zoom-print" aria-label="放大立绘" aria-pressed="false">
        <img class="photo-print" src="${esc(url)}" alt="${esc(image.alt || name)}"></button></div>`,
      { wide: true },
    )
  }
  function showRules() {
    showPanel(
      'rules',
      '棋桌规则',
      'HOUSE RULES',
      '<ol class="rules-list"><li><b>28 格环岛。</b> 快捷局 10 轮，标准局 18 轮。每个街区有 3 张地契，集齐后租金按 1.5 倍收取。点击自己的铭牌可查看各街区的持有进度。</li>' +
        (compactBoard.matches ? '<li><b>查看棋盘。</b>双指缩放，放大后用一根手指拖动。轻点地块查看详情，点工具栏的全景按钮复位。</li>' : '') +
        '<li><b>道具与补牌。</b> 每回合掷骰前可主动打一张。经过起点可补牌。每隔三轮，轮到自己行动时若手牌不足两张，再补一张。迷雾封牌期间可用免单披肩解除封锁。</li>' +
        '<li><b>关门议价。</b> 房主可主动开价。你可以接约、反议价或照价结账，每笔最多谈三轮。预设条款在羞耻达到 70 时额外减租 10 个百分点。自拟条款按具体动作与双方状态裁定，最高减租 85%，落印后才结算。</li>' +
        '<li><b>防线与追光。</b> 防线归零后无法继续用衣物抵债，高租金可改用留影、亲密互动或项圈。自己回合开始时若羞耻满格，道具暂封一轮并回落至 80%，仍可掷骰或用披肩。</li>' +
        '<li><b>候场与借贷。</b> 候场可等待、保释或递交私笺。私笺增加 24 点羞耻，本轮结束后脱身。无现金且无地产时，从剩余额度中最多借 ¥1,500 周转。债务每次经过起点计 25% 复利，额度用尽仍可继续。</li>' +
        '<li><b>终局。</b> 打满所选轮数后，以现金加地产估值、扣除负债排名。玩家夺冠可与每位败者分别进行最多 8 轮清算；来客夺冠时可回看排名、听冠军感言并拍摄冠军纪念图。</li></ol>',
    )
  }
  function showSound() {
    showPanel(
      'sound',
      '声音设置',
      'SOUND STUDIO',
      [
        ['music', '小镇嘉年华配乐'],
        ['effects', '骰子与街区拟音'],
      ]
        .map(
          ([k, v]) =>
            '<button class="toggle-line" role="switch" aria-checked="' +
            audio[k] +
            '" data-action="toggle"' +
            attr('id', k) +
            '><span>' +
            v +
            '</span><b>' +
            (audio[k] ? '已开启' : '已关闭') +
            '</b></button>',
        )
        .join(''),
    )
  }
  function updateSoundButtons() {
    const muted = !audio.music && !audio.effects
    const label = '声音设置 · ' + (muted ? '已静音' : [audio.music && '音乐', audio.effects && '音效'].filter(Boolean).join('和') + '已开启')
    document.querySelectorAll('[data-action="sound"]').forEach((button) => {
      button.classList.toggle('is-muted', muted)
      button.innerHTML = icon(muted ? 'muted' : 'sound')
      button.title = label
      button.setAttribute('aria-label', label)
    })
  }
  function showJournal() {
    const rows = state.log
      .slice()
      .reverse()
      .map((l) => '<li><span>第 ' + l.round + ' 轮</span>' + esc(l.text) + '</li>')
      .join('')
    showPanel('journal', '牌局手记', 'TABLE JOURNAL', '<ul class="ledger">' + rows + '</ul>')
  }
  async function showAlbum() {
    const at = epoch
    showPanel('album', '纪念相册', 'PRIVATE COLLECTION', '<p class="empty">正在整理照片…</p>')
    const token = dialogToken
    try {
      const photos = await H.album(session.sessionId)
      if (token !== dialogToken || at !== epoch) return
      roomPhotos = (Array.isArray(photos) ? photos : []).filter((p) => safeUrl(p.url))
      showPanel(
        'album',
        '纪念相册',
        'PRIVATE COLLECTION',
        roomPhotos.length
          ? '<div class="album-grid">' +
              roomPhotos
                .map(
                  (p, i) =>
                    '<button data-action="print"' +
                    attr('id', i) +
                    '><img src="' +
                    esc(p.url) +
                    '" alt="' +
                    esc(p.name) +
                    '的纪念照"><span>' +
                    esc(p.name) +
                    '</span><small class="photo-caption">' + esc(photoCaption(p)) + '</small></button>',
                )
                .join('') +
              '</div>'
          : '<p class="empty">这场牌局还没有成片。达成约定、配饰减少或终局时，可邀请同桌留影。</p>',
      )
    } catch (error) {
      if (token === dialogToken)
        showPanel(
          'album',
          '纪念相册',
          'PRIVATE COLLECTION',
          '<p>' + esc(error.message) + '</p>' + button('album', '重新读取', ''),
        )
    }
  }
  function photoCaption(item) {
    return [item.mode === 'duo' && '与' + item.partnerName + '同框', item.round && '第 ' + item.round + ' 轮', item.tile].filter(Boolean).join(' · ')
  }
  function showPrint(i) {
    const item = roomPhotos[i]
    if (!item) return
    const nav = (idx, label) =>
      `<button class="text-button" data-action="print"${attr('id', idx)}${roomPhotos[idx] ? '' : ' disabled'}>${label}</button>`
    showPanel(
      'print', item.name + '的纪念照', 'PRIVATE COLLECTION',
      `<div class="photo-viewer"><button class="photo-zoom" data-action="zoom-print" aria-label="放大照片" aria-pressed="false">
        <img class="photo-print" src="${esc(item.url)}" alt="${esc(item.name)}的纪念照"></button></div>
        <p class="photo-caption">${esc(photoCaption(item))}</p><nav class="print-controls">${nav(i - 1, '上一张')}
        <button class="text-button" data-action="album">返回相册</button>${nav(i + 1, '下一张')}</nav>`,
      { wide: true },
    )
  }
  let photoSetup = null
  function returnFromPhoto() {
    photoSetup = null
    if (photoParent === 'decision' && state?.phase === 'choice') return decision()
    if (photoParent === 'finale' && state?.phase === 'finale') return showFinale()
    if (photoParent === 'seat') return showSeat(dossierSeat)
    return closePanel(true)
  }
  function askPhoto(i, customScene = '') {
    if (!state.players[i]) return
    photoParent = panel
    if ($('offer')) offerDraft = $('offer').value
    const d = panel === 'decision' ? state.decision : null
    const finale = panel === 'finale'
    const kind = finale ? (customScene ? 'finale-settle' : 'finale') : 'moment'
    const pair = finale ? [i, i === 0 ? state.ranking[1].player : 0]
      : Number.isInteger(d?.owner) ? [d.player, d.owner] : [i]
    const other = pair.find((seat) => seat !== i)
    const interactive = kind === 'finale-settle' || d?.source === 'dare_reply' ||
      ['performance', 'patron'].includes((d?.lastOffer || d?.opening)?.id) ||
      Boolean(d?.lastOffer?.appraisal?.intimacy || d?.lastOffer?.appraisal?.collar)
    const stage = d?.kind === 'moment' ? [d.description, talk?.narration || d.dialogue].filter(Boolean).join(' ') : ''
    photoSetup = {
      seats: Number.isInteger(other) ? [i, other] : [i],
      subject: i,
      mode: interactive && Number.isInteger(other) ? 'duo' : 'solo',
      kind,
      sceneText: String(customScene || stage || (d && $('offer')?.value.trim()) ||
        d?.lastOffer?.text || d?.opening?.dialogue || d?.description || '').trim().slice(0, 240),
    }
    showPhotoSetup()
  }
  function showPhotoSetup() {
    const { seats, subject, mode, kind, sceneText } = photoSetup
    const offline = session.sessionId.startsWith('local-')
    const other = seats.find((seat) => seat !== subject)
    const p = state.players[subject]
    const sitters = mode === 'duo' ? [p, state.players[other]] : [p]
    const options = []
    if (seats.length === 2) {
      for (const seat of kind === 'finale-settle' ? [seats[0]] : seats) {
        options.push({ id: String(seat), label: '单人特写 · ' + state.players[seat].name, selected: mode === 'solo' && seat === subject })
      }
      options.push({ id: 'duo', label: '双人同框', selected: mode === 'duo' })
    }
    const framing = options.length ? '<div class="warp-tabs photo-framing" role="group" aria-label="拍摄构图">' +
      options.map((opt) => '<button type="button" data-action="frame-photo" class="warp-tab' +
        (opt.selected ? ' active' : '') + '"' + attr('id', opt.id) + ' aria-pressed="' + opt.selected + '">' +
        esc(opt.label) + '</button>').join('') + '</div>' : ''
    showPanel(
      'photo',
      kind === 'moment' ? '定格这一幕' : '拍摄终局纪念 CG',
      'PRIVATE PORTRAIT',
      framing + '<div class="photo-confirm"><img class="seal" src="' +
        asset('steal-photo-stamp.png') +
        '" alt=""><div>' + sitters.map((actor) =>
          '<p><b>' + esc(actor.name) + '</b> · 防线 ' + actor.attireLevel + '/4 · 羞耻 ' + actor.shame +
          '%' + (actor.patron && actor.patron.through >= actor.turns ? ' · 丝绒项圈' : '') + '</p>').join('') +
        (sceneText
          ? '<p class="scene-preview">' + esc(sceneText) + '</p>'
          : '') +
        (offline ? '<p>在邻舍游戏馆打开本作并连接生图服务，即可将成片收入相册。</p>' : '') +
        '</div></div><div class="choice-grid">' +
        button(
          'capture',
          '同意并生成 CG',
          subject,
          '后台显影，不中断牌局',
          offline || Boolean(photoWork),
          true,
        ) +
        button('close', '返回上一界面', '') +
        '</div>',
    )
  }
  async function capture() {
    if (photoWork || !photoSetup || panel !== 'photo' || session.sessionId.startsWith('local-')) return
    const { kind, mode, subject, seats, sceneText } = photoSetup
    const p = state.players[subject], at = epoch
    const args = {
      name: p.name,
      mode,
      ...(mode === 'duo' ? { partnerName: state.players[seats.find((seat) => seat !== subject)].name } : {}),
      kind,
      consent: true,
      tile: state.tiles[state.decision?.tile ?? p.position]?.name || '午夜套房',
      round: state.round,
      attireLevel: p.attireLevel,
      shame: p.shame,
      sceneText,
    }
    photoCue()
    photoWork = H.photo(session.sessionId, args)
    const work = photoWork
    work.catch(() => {})
    await returnFromPhoto()
    toast('已提交显影，战利品 CG 将收入相册')
    try {
      const result = await work
      if (at !== epoch) return
      if (!safeUrl(result?.url)) throw new Error('未收到可显示的成片')
      if (kind === 'finale' || kind === 'finale-settle') finaleArt = result.url
      toast('私密 CG 已收入纪念相册')
      photoCue(true)
    } catch (error) {
      if (at === epoch) toast('显影失败，可再次留影 · ' + error.message)
    } finally {
      if (photoWork === work) {
        photoWork = null
        if (panel === 'finale') showFinale()
      }
    }
  }
  function summary() {
    return state.ranking
      .map((r, i) => '第' + (i + 1) + '名 ' + r.name + '，净资产 ' + money(r.netWorth))
      .join('；')
  }
  const settlePresets = [
    { id: 'strip', label: '卸下剩余防线', detail: '交出残余衣物 · 彻底坦诚抵债', tag: '全部褪去' },
    { id: 'pose', label: '指定羞耻姿势定格 CG', detail: '由霸主亲自摆布姿势拍下战利品', tag: '限定留影' },
    { id: 'collar', label: '戴上金边从属项圈', detail: '签下今夜绝对支配与顺从契约', tag: '终局支配' },
    { id: 'punish', label: '清点卖身债契贴身清算', detail: '连本带息以身体侍奉折抵全额欠债', tag: '彻底清算' },
  ]
  async function runFinaleSettle(demandText) {
    if (panel !== 'finale' || state?.phase !== 'finale' || state.ranking[0].player !== 0 || settleBusy) return
    const text = String(demandText || $('settle-input')?.value || '').trim().slice(0, 240)
    if (!text) {
      toast('请先点选清算条款或输入具体的终局清算要求')
      return
    }
    const champion = state.ranking[0]
    const targetRank = state.ranking.slice(1).find((r) => r.player === settleTargetSeat)
    if (!targetRank) return
    const targetPlayer = state.players[targetRank.player]
    const round = finaleTalks.filter((entry) => entry.targetName === targetPlayer.name).length + 1
    if (round > 8) return toast(targetPlayer.name + ' 的 8 轮清算已结束')
    settleBusy = true
    const at = epoch
    showFinale()
    try {
      const reply = await H.finaleSettle(session.sessionId, {
        winnerName: champion.name,
        targetName: targetPlayer.name,
        attireLevel: targetPlayer.attireLevel,
        shame: targetPlayer.shame,
        debt: targetRank.debt,
        round,
        text,
      })
      if (at !== epoch) return
      finaleTalks.push({
        round,
        targetName: targetPlayer.name,
        demand: text,
        reply,
      })
      settleDraft = ''
    } catch (error) {
      if (at === epoch) toast('清算回应暂不可用 · ' + error.message)
    } finally {
      if (at === epoch) {
        settleBusy = false
        if (panel === 'finale') showFinale()
      }
    }
  }
  function showFinale() {
    const champion = state.ranking[0]
    const playerWon = champion.player === 0
    const maxWorth = Math.max(1, ...state.ranking.map((r) => Math.max(0, r.netWorth)))
    const losers = state.ranking.slice(1)
    const defaultTarget = playerWon
      ? losers.find((r) => r.player === settleTargetSeat) || losers.find((r) => r.player === state.bankrupt) || losers.at(-1)
      : champion
    settleTargetSeat = defaultTarget.player
    const targetPlayer = state.players[settleTargetSeat]

    const hero =
      '<div class="winner' +
      (finaleArt ? ' captured' : '') +
      '"><img class="finale-art" src="' +
      esc(finaleArt || asset('finale-suite.webp')) +
      '" alt="终局纪念画">' +
      (finaleArt ? '<span class="cg-badge">✦ 终局限定 CG</span>' : '') +
      '<div class="award"><img src="' +
      esc(portrait(state.players[champion.player], champion.player)) +
      '" alt=""><small>本局街区霸主</small><b>' +
      esc(champion.name) +
      '</b><span>净资产 ' +
      money(champion.netWorth) +
      '</span></div></div>'

    const medalLabels = ['♛ 01', '✦ 02', '◆ 03', '04']
    const rows = state.ranking
      .map((r, i) => {
        const gp = state.players[r.player]
        const pct = Math.max(6, Math.round((Math.max(0, r.netWorth) / maxWorth) * 100))
        const isBankrupt = r.player === state.bankrupt
        const hasDebt = r.debt > 0
        return (
          '<div class="rank-card tier-' +
          (i + 1) +
          (r.player === settleTargetSeat ? ' is-target' : '') +
          '" style="--seat-color:' +
          colors[r.player] +
          '">' +
          '<div class="rank-top">' +
          '<span class="medal-badge">' +
          medalLabels[i] +
          '</span>' +
          '<img class="rank-avatar" src="' +
          esc(portrait(gp, r.player)) +
          '" alt="">' +
          '<div class="rank-meta"><strong>' +
          esc(r.name) +
          '</strong><small>防线 ' +
          gp.attireLevel +
          '/4 · 羞耻 ' +
          gp.shame +
          '%' +
          (hasDebt ? ' · 欠款 ' + money(r.debt) : '') +
          '</small></div>' +
          (isBankrupt
            ? '<span class="red-stamp">破产清算</span>'
            : hasDebt
              ? '<span class="red-stamp">高息负债</span>'
              : '') +
          '<b class="rank-worth">' +
          money(r.netWorth) +
          '</b></div>' +
          '<div class="asset-bar"><i style="width:' +
          pct +
          '%"></i></div></div>'
        )
      })
      .join('')

    const debtorTabs = state.ranking
      .slice(1)
      .map(
        (r) =>
          '<button type="button" class="debtor-tab' +
          (r.player === settleTargetSeat ? ' active' : '') +
          '"' + (settleBusy ? ' disabled' : '') + ' data-action="settle-target" data-id="' +
          r.player +
          '">' +
          esc(r.name) +
          (r.player === state.bankrupt ? ' · 破产' : r.debt ? ' · 负债' : '') +
          '</button>',
      )
      .join('')

    const targetTalks = finaleTalks.filter((t) => t.targetName === targetPlayer.name)
    const capped = targetTalks.length >= 8
    const lastReply = targetTalks.at(-1)?.reply
    const settleFeed = targetTalks.length
      ? '<div class="settle-feed">' +
        targetTalks
          .map(
            (t) =>
              '<div class="settle-turn">' +
              '<div class="settle-ask"><b>' +
              esc(champion.name) +
              '：</b>' +
              esc(t.demand) +
              '</div>' +
              '<div class="settle-ans"><img src="' +
              esc(face(targetPlayer, settleTargetSeat, t.reply?.emotion || seatMood(targetPlayer))) +
              '" alt=""><div><b>' +
              esc(t.reply?.dialogue || '') +
              '</b><small>' +
              esc(t.reply?.narration || '') +
              '</small></div></div></div>',
          )
          .join('') +
        '</div>'
      : ''

    const settleSuggestions = lastReply?.suggestedReplies?.length
      ? '<div class="suggestions">' +
        lastReply.suggestedReplies
          .map((t) => '<button type="button" data-action="settle-suggest"' + attr('id', t) + '>' + esc(t) + '</button>')
          .join('') +
        '</div>'
      : ''

    const presetsHtml =
      '<div class="settle-presets">' +
      settlePresets
        .map(
          (p) =>
            '<button type="button" class="settle-chip" data-action="settle-preset"' +
            attr('id', p.id) +
            (settleBusy ? ' disabled' : '') +
            '><em>' +
            esc(p.tag) +
            '</em><strong>' +
            esc(p.label) +
            '</strong><small>' +
            esc(p.detail) +
            '</small></button>',
        )
        .join('') +
      '</div>'

    const settleInput = capped
      ? '<p class="reply-pending">' + esc(targetPlayer.name) + ' 的 8 轮清算已结束。</p>'
      : `<div class="offer-slot settle-slot"><textarea id="settle-input" class="offer-input" rows="1" maxlength="240"
          aria-label="输入终局抵债清算要求" placeholder="向${esc(targetPlayer.name)}提出你的清算条件…"${settleBusy ? ' disabled' : ''}>${esc(settleDraft)}</textarea>
          <div class="offer-slot-foot"><span class="slot-hint">已清算 ${targetTalks.length} / 8 轮</span>${settleBusy ? '' : settleSuggestions}
          <button type="button" class="slot-send-btn" data-action="settle-send"${settleBusy ? ' disabled' : ''}>发送清算指令 ➜</button></div></div>`
    const liquidationPanel =
      '<section class="liquidation-box">' +
      '<div class="liq-head"><div><span class="liq-kicker">街区霸主 · 彻底清算</span><h4>' +
      esc(champion.name) +
      ' 裁决 ' +
      esc(targetPlayer.name) +
      '</h4></div><div class="debtor-tabs">' +
      debtorTabs +
      '</div></div>' +
      '<div class="liq-subject">' +
      standingFrame(targetPlayer, settleTargetSeat, lastReply?.emotion || seatMood(targetPlayer), 'liquidation-portrait') +
      statusStrip(targetPlayer, targetPlayer.name) +
      '</div>' +
      (capped ? '' : presetsHtml) +
      settleFeed +
      (settleBusy ? '<p class="reply-pending" role="status">' + esc(targetPlayer.name) + ' 正在回应清算条款…</p>' : '') +
      settleInput + '</section>'

    const hasMemory = !session.sessionId.startsWith('local-')
    const cgPromptHint = playerWon ? lastReply?.cgSceneHint || targetTalks.at(-1)?.demand || '' : ''
    showPanel(
      'finale',
      document.title + ' · 终局清算',
      'THE FINAL SETTLEMENT',
      hero +
        '<section class="victory-ledger"><div class="victory-top"><h3>本局排名</h3><p class="end-reason">' +
        (state.finishReason === 'bankruptcy' ? '破产清算' : state.roundLimit + ' 轮已毕') +
        ' · 按净资产结算</p></div>' +
        '<div class="rank-list">' +
        rows +
        '</div>' +
        (summaryText ? '<p class="farewell-bubble">' + esc(summaryText) + '</p>' : '') +
        (playerWon ? liquidationPanel : '<p class="farewell-bubble">你获得第 ' + (state.ranking.findIndex((r) => r.player === 0) + 1) +
          ' 名。' + esc(champion.name) + ' 拿下本局冠军，可为冠军留下纪念照。</p>') +
        '<div class="victory-actions">' +
        '<button type="button" class="polaroid-btn primary-cg" data-action="finale-cg"' +
        attr('id', cgPromptHint) +
        (Boolean(photoWork) ? ' disabled' : '') +
        '><img src="' +
        asset('steal-photo-stamp.png') +
        '" alt=""><span><b>拍摄' + esc(targetPlayer.name) + (playerWon ? '的清算 CG' : '的冠军纪念图') + '</b><small>' +
        (session.sessionId.startsWith('local-') ? '需连接生图服务' : '一键存入纪念相册') +
        '</small></span></button>' +
        '<div class="choice-grid">' +
        (hasMemory
          ? button('remember', remembered ? '已写入共同记忆' : '写入共同记忆', 'accept', '', remembered || settleBusy)
          : '') +
        (hasMemory ? button('album', '查看纪念相册', 'portrait') : '') +
        button('lobby', '返回大厅', 'back', '', settleBusy) +
        '</div></div></section>',
      { locked: true, wide: true },
    )
    audio.mood(true)
    if (summaryText || session.closingRequested) return
    session.closingRequested = true
    const at = epoch
    H.finale(session.sessionId, { name: champion.name, round: state.round, summary: summary() })
      .then((line) => {
        if (at !== epoch) return
        summaryText = [line.narration, line.dialogue].filter(Boolean).join(' ')
        if (panel === 'finale') showFinale()
      })
      .catch((error) => toast(error.message))
  }
  async function toLobby() {
    if (switching || !state) return
    switching = true
    ++epoch
    clearTimeout(timer)
    clearTimeout(speechTimer)
    clearTimeout(wardrobeTimer)
    closeTarget()
    cancelCharge()
    busy = false
    saved = { ...session, gameState: state, remembered, finaleTalks: [...finaleTalks], wardrobe, closingRequested: false }
    drawLobby()
    await closePanel(true)
    await switchScreen('game', 'lobby')
    if ($('turn-stage')) $('turn-stage').hidden = true
    wardrobe = null
    lastStageSig = ''
    scene?.dispose()
    scene = null
    $('scene').replaceChildren()
    $('speech').hidden = true
    $('tile-tip').hidden = true
    const preferences = { music: audio.music, effects: audio.effects }
    audio.mood(false)
    await audio.dispose()
    audio = Object.assign(new window.VelvetAudio(), preferences)
    updateSoundButtons()
    state = null
    session = null
    photoWork = null
    switching = false
    drawLobby()
    const nextFocus = $('resume').hidden ? $('start') : $('resume')
    nextFocus.focus({ preventScroll: true })
  }
  function closeTarget() {
    drag?.ghost?.remove()
    drag = null
    scene?.target(null)
    $('tile-tip').hidden = true
    document.querySelectorAll('.hand-card.selected').forEach((el) => el.classList.remove('selected'))
  }
  function targetCard(id) {
    if (!state || state.phase !== 'ready' || state.turn || busy) return
    const options = E.cardTargets(state, id)
    showPanel(
      'target',
      E.CARDS[id].name,
      'PLAY A CARD',
      '<div class="target-card-hero"><img src="' +
        asset('card-' + id + '.webp') +
        '" alt=""><p>' +
        esc(E.CARDS[id].description) +
        '</p></div>' +
        (options.length
          ? '<div class="choice-grid">' +
            options.map((t) => compactBoard.matches && t.kind === 'steps'
              ? button('cast-card', t.value + ' 格', t.value, state.tiles[(state.players[0].position + t.value) % state.tiles.length].name)
              : button('cast-card', t.label, t.value)).join('') +
            '</div>'
          : '<p class="empty">本轮没有符合条件的目标，可保留此牌。</p>'),
    )
    $('dialog').dataset.card = id
  }
  async function playCard(id, value) {
    if (busy || !state) return
    const target = E.cardTargets(state, id).find((t) => t.value === Number(value))
    if (!target) return
    closeTarget()
    await applyBoardAction(E.useCard(state, id, target))
    if (panel === 'target') await closePanel(true)
    else pump()
  }
  function cancelCharge() {
    if (!charge) return
    cancelAnimationFrame(charge.frame)
    charge = null
    $('roll').style.removeProperty('--charge')
  }
  function beginCharge(e) {
    if (charge || busy || panel || !state || state.turn || state.phase !== 'ready' || e.button > 0) return
    if (e.type === 'pointerdown') e.currentTarget.setPointerCapture(e.pointerId)
    audio.unlock().catch(() => {})
    charge = { at: performance.now(), frame: 0 }
    const tick = () => {
      if (charge) {
        $('roll').style.setProperty('--charge', Math.min(100, (performance.now() - charge.at) / 9) + '%')
        charge.frame = requestAnimationFrame(tick)
      }
    }
    tick()
  }
  function finishCharge() {
    if (!charge) return
    const power = Math.max(0.16, Math.min(1, (performance.now() - charge.at) / 900))
    cancelCharge()
    run(() => roll(power))
  }
  $('roll').addEventListener('pointerdown', beginCharge)
  $('roll').addEventListener('pointerup', finishCharge)
  $('roll').addEventListener('pointercancel', cancelCharge)
  $('roll').addEventListener('keydown', (e) => {
    if (['Enter', ' '].includes(e.key) && !e.repeat) {
      e.preventDefault()
      beginCharge(e)
    }
  })
  $('roll').addEventListener('keyup', (e) => {
    if (['Enter', ' '].includes(e.key)) {
      e.preventDefault()
      finishCharge()
    }
  })
  $('roll').addEventListener('click', (e) => {
    if (!e.detail && !charge && state?.turn === 0 && state.phase === 'ready') run(() => roll(0.45))
  })
  $('hand').addEventListener('pointerdown', (e) => {
    const el = e.target.closest('[data-action="card"]')
    if (!el || el.disabled || busy || panel || e.button > 0) return
    const id = el.dataset.id,
      targets = E.cardTargets(state, id)
    drag = { id, x: e.clientX, y: e.clientY, pointer: e.pointerId, moved: false, targets, el }
    el.setPointerCapture(e.pointerId)
  })
  $('hand').addEventListener('pointermove', (e) => {
    if (!drag || drag.pointer !== e.pointerId) return
    if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8) return
    if (!drag.moved) {
      audio.play('card')
      drag.moved = true
      drag.el.classList.add('selected')
      drag.ghost = drag.el.cloneNode(true)
      drag.ghost.className = 'hand-card drag-ghost'
      drag.ghost.removeAttribute('data-action')
      drag.ghost.setAttribute('aria-hidden', 'true')
      drag.ghost.tabIndex = -1
      $('game').append(drag.ghost)
      if (drag.targets[0] && drag.targets[0].kind !== 'steps')
        scene.target(
          drag.targets[0].kind,
          drag.targets.map((t) => t.value),
        )
    }
    drag.ghost.style.left = e.clientX + 'px'
    drag.ghost.style.top = e.clientY + 'px'
    if (drag.targets[0]?.kind === 'steps') return
    hover(scene.pick(e.clientX, e.clientY))
  })
  $('hand').addEventListener('pointerup', (e) => {
    if (!drag || drag.pointer !== e.pointerId) return
    const { id, moved, targets } = drag
    if (!moved) {
      closeTarget()
      return
    }
    suppressClick = true
    setTimeout(() => {
      suppressClick = false
    }, 250)
    const hit = scene.pick(e.clientX, e.clientY)
    closeTarget()
    if (targets[0]?.kind === 'steps') {
      targetCard(id)
      return
    }
    const target = targets.find((t) => t.kind === hit?.kind && t.value === hit.index)
    if (target) run(() => playCard(id, target.value))
    else toast('请投向发光的目标，或轻点卡牌选择')
  })
  $('hand').addEventListener('pointercancel', closeTarget)
  function showBack() {
    showPanel(
      'back',
      '暂离棋桌',
      'TOWN SQUARE',
      '<p>' +
        esc(saveIssue || '当前棋局可从大厅接续。') +
        '</p><div class="choice-grid">' +
        button('lobby', '返回大厅', '', '', false, true) +
        button('close', '继续本局', '') +
        '</div>',
    )
  }
  async function handle(action, id, source) {
    switch (action) {
      case 'start':
        return enter()
      case 'resume':
        return enter(true)
      case 'pick':
        if (!compiling && !switching) picker(Number(id))
        break
      case 'guest': {
        const i = Number($('dialog').dataset.seat),
          p = candidates[Number(id)],
          other = cast.findIndex((c) => c.name === p.name)
        if (other > 0) cast[other] = cast[i]
        cast[i] = p
        drawLobby()
        return closePanel()
      }
      case 'zoom': {
        if (!state || !scene || (busy && compactBoard.matches)) break
        inspecting = !inspecting
        setZoomLabel()
        scene.inspect(inspecting ? state.players[0].position : null)
        break
      }
      case 'sound':
        return showSound()
      case 'toggle':
        audio.toggle(id)
        updateSoundButtons()
        return showSound()
      case 'speed':
        aiFast = !aiFast
        document.querySelector('[data-action="speed"]').setAttribute('aria-pressed', String(aiFast))
        pump()
        break
      case 'rules':
        return showRules()
      case 'seat':
        return showSeat(Number(id))
      case 'view-standing':
        return viewStanding(source)
      case 'back':
        return showBack()
      case 'lobby':
        return toLobby()
      case 'journal':
        return showJournal()
      case 'album':
        return showAlbum()
      case 'print':
        return showPrint(Number(id))
      case 'zoom-print': {
        const imageButton = $('dialog').querySelector('.photo-zoom')
        const zoom = imageButton.getAttribute('aria-pressed') !== 'true'
        imageButton.setAttribute('aria-pressed', String(zoom))
        imageButton.setAttribute('aria-label', (zoom ? '缩回' : '放大') + (panel === 'standing-preview' ? '立绘' : '照片'))
        break
      }
      case 'card':
        if (!suppressClick) targetCard(id)
        break
      case 'cast-card':
        return playCard($('dialog').dataset.card, Number(id))
      case 'choice':
        return decide(id)
      case 'warp-who':
        warpTargetKey = id
        if (panel === 'decision') decision()
        break
      case 'focus-tile': {
        if (scene?.followAim) break
        const tid = Number(id)
        if (panel && !['decision', 'finale'].includes(panel)) await closePanel(true)
        if (scene && Number.isInteger(tid)) {
          inspecting = true
          setZoomLabel()
          scene.focus(null)
          scene.inspect(tid)
        }
        break
      }
      case 'suggest':
        if ($('offer')) {
          $('offer').value = id
          offerDraft = id
          $('offer').focus()
        }
        break
      case 'ask-photo':
        return askPhoto(Number(id))
      case 'frame-photo':
        if (panel !== 'photo' || !photoSetup || photoSetup.seats.length < 2) break
        if (id === 'duo') {
          photoSetup.mode = 'duo'
          photoSetup.subject = photoSetup.seats[0]
        } else if (photoSetup.seats.includes(Number(id))) {
          photoSetup.mode = 'solo'
          photoSetup.subject = Number(id)
        }
        return showPhotoSetup()
      case 'finale-cg':
        return askPhoto(settleTargetSeat, id || '')
      case 'settle-target':
        if (settleBusy || state.ranking[0].player !== 0 || !state.ranking.slice(1).some((r) => r.player === Number(id))) break
        if (settleTargetSeat !== Number(id)) settleDraft = ''
        settleTargetSeat = Number(id)
        if (panel === 'finale') showFinale()
        break
      case 'settle-preset': {
        const preset = settlePresets.find((p) => p.id === id)
        if (preset) return runFinaleSettle(preset.label + '：' + preset.detail)
        break
      }
      case 'settle-suggest':
        if ($('settle-input')) {
          $('settle-input').value = id
          settleDraft = id
          $('settle-input').focus()
        }
        break
      case 'settle-send':
        return runFinaleSettle($('settle-input')?.value)
      case 'capture':
        return capture()
      case 'remember': {
        const at = epoch
        await H.remember(session.sessionId, { summary: summary() })
        if (at !== epoch) return
        remembered = true
        if (panel === 'finale') showFinale()
        toast('本局已写入共同记忆')
        break
      }
      case 'close':
        return closePanel()
      case 'exit':
        await audio.dispose()
        return H.exit()
    }
  }
  document.addEventListener('input', (e) => {
    if (e.target?.id === 'settle-input') settleDraft = e.target.value
    if (e.target?.id === 'offer') {
      offerDraft = e.target.value
      const favor = $('dialog').querySelector('[data-id="favor"]')
      if (favor) favor.disabled = !offerDraft.trim()
    }
  })
  compactBoard.addEventListener('change', () => {
    if (state) draw()
  })
  window.addEventListener('resize', () => {
    $('speech').hidden = true
    $('tile-tip').hidden = true
  })
  document.addEventListener('click', (e) => {
    const el = e.target.closest('button[data-action]')
    if (el && !el.disabled && !el.closest('.closing')) {
      audio.unlock().catch(() => {})
      run(() => handle(el.dataset.action, el.dataset.id, el))
    }
  })
  $('overlay').addEventListener('click', (e) => {
    if (e.target === $('overlay')) run(() => closePanel())
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel) {
      e.preventDefault()
      run(() => closePanel())
    }
    if (e.key === 'Tab' && panel) {
      const nodes = [...$('dialog').querySelectorAll('button:not(:disabled),textarea:not(:disabled)')]
      if (!nodes.length) return
      if (e.shiftKey && [nodes[0], $('dialog')].includes(document.activeElement)) {
        e.preventDefault()
        nodes.at(-1).focus()
      } else if (!e.shiftKey && document.activeElement === nodes.at(-1)) {
        e.preventDefault()
        nodes[0].focus()
      }
    }
  })
  document.addEventListener('visibilitychange', () => {
    cancelCharge()
    if (document.hidden) clearTimeout(timer)
    else pump()
  })
  window.addEventListener(
    'pagehide',
    () => {
      ++epoch
      switching = true
      clearTimeout(timer)
      clearTimeout(toastTimer)
      clearTimeout(speechTimer)
      clearTimeout(wardrobeTimer)
      cancelCharge()
      scene?.dispose()
      audio.dispose()
    },
    { once: true },
  )
  $('start').disabled = true
  updateSoundButtons()
  init().catch((error) => {
    $('lobby-status').textContent = '无法读取来客 · ' + error.message
  })
})()
