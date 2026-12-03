;(function viewLibrary() {
  const escape = (value) =>
    String(value ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    )
  const classes = { saber: '剑刃', caster: '魔导', shielder: '重装', ranger: '游侠', ex: '乖离' }
  const seriesNames = ['日常与微光', '华彩礼装', '异界武装', '乖离与秘藏']
  const seriesInk = ['#ccff00', '#ff646e', '#00f0ff', '#fa75d5']
  const sections = {
    packs: ['RIP', '拆包台'],
    binder: ['CASE', '闪卡册'],
    arena: ['VS', '竞技场'],
    shop: ['SHOP', '陈列架'],
  }
  const modes = {
    duel: ['极速单挑', '由队长迎战一名对手。'],
    relay: ['车轮擂台', '三张闪卡依次登场，胜者保留剩余生命。'],
    royale: ['八卡乱斗', '队长迎战七名对手，夺冠必掉高阶包。'],
  }
  const setNo = (id) => String(id).padStart(2, '0')
  const cover = (id) => `./assets/street/series-${id}.png`
  const img = (name, css = '', alt = '') =>
    `<img class="${css}" src="./assets/street/${escape(name)}.png" alt="${escape(alt)}">`
  const seriesArt = (id) => `./assets/series-${id}.webp`
  const cardArt = (c) => escape((c.artLayout === 'layered' && c.sceneSubjectUrl) || (c.artLayout === 'cutout' && c.cutoutUrl) || c.previewUrl || c.artUrl || seriesArt(c.seriesId))
  const thumbnail = (c) => `<span class="printed-thumb" data-card-print="${escape(c.id)}" aria-hidden="true"></span>`
  function button(action, content, { value, style = 'plain', disabled = false, pressed, title } = {}) {
    const attributes = [`class="${escape(style)}"`, `data-do="${escape(action)}"`]
    if (value !== undefined) attributes.push(`data-value="${escape(value)}"`)
    if (pressed !== undefined) attributes.push(`aria-pressed="${!!pressed}"`)
    if (disabled) attributes.push('disabled')
    if (title) attributes.push(`title="${escape(title)}"`)
    return `<button ${attributes.join(' ')}>${content}</button>`
  }
  const primary = (action, text, options = {}) =>
    button(action, `<span>${escape(text)}</span><i class="chevrons" aria-hidden="true"></i>`, {
      style: 'primary',
      ...options,
    })
  const description = (text) => `<p class="copy">${escape(text)}</p>`
  const noResidents = '请先在邻舍招募角色。'
  const actionRow = (...items) => `<div class="secondary-actions">${items.filter(Boolean).join('')}</div>`
  const stats = (entries) =>
    `<div class="stats">${entries.map(([label, n]) => `<span><small>${escape(label)}</small><b>${escape(n)}</b></span>`).join('')}</div>`
  const cardStats = (c) =>
    stats([
      ['ATK', c.atk],
      ['HP', c.hp],
    ])
  const nameplate = (c) =>
    `<div class="card-meta"><b class="grade rank-${escape(c.rarity)}">${escape(c.rarity)}</b>${img(c.classId)}<span>${escape(classes[c.classId])}</span><small>NO.${escape(c.number)}</small></div>`
  const skill = (c) => `<div class="skill"><h3>${escape(c.skillName)}</h3>${description(c.skillEffect)}</div>`
  const band = (caption, text) =>
    `<div class="rail-title"><small>${escape(caption)}</small><h2>${escape(text)}</h2></div>`
  function dataCard(c, action, tail = '', enabled = true) {
    return button(
      action,
      `${thumbnail(c)}<span><b>${escape(c.name)}</b><small>${escape(c.rarity)} / ${escape(classes[c.classId])}${tail ? ' · ' + escape(tail) : ''}</small></span>`,
      { value: c.id, style: 'list-card', disabled: !enabled },
    )
  }
  function catalogTile(c, dust) {
    const available = c.available !== false
    const visual = c.owned
      ? thumbnail(c)
      : '<i class="unknown-print" aria-hidden="true"></i>'
    const status = c.owned ? '已收录' : available ? `合成 · ${c.craftCost} 闪粉` : '尚未开放'
    return button(
      c.owned ? 'pick-card' : 'craft',
      `<span class="tile-image">${visual}${c.owned ? '' : `<b>${escape(c.rarity)}</b><small>${escape(c.number)}</small>`}</span><strong>${escape(c.name)}</strong><span class="tile-cost">${escape(status)}</span>`,
      {
        value: c.id,
        style: 'catalog-tile ' + (c.owned ? 'owned' : 'locked'),
        disabled: !available || (!c.owned && dust < c.craftCost),
      },
    )
  }
  function lineup(cards) {
    return `<ol class="lineup">${cards.map((c, i) => `<li><b>${setNo(i + 1)}</b><img src="${cardArt(c)}" data-fallback="${seriesArt(c.seriesId)}" alt=""><span>${escape(c.name)}</span><small>${escape(c.rarity)}</small></li>`).join('')}</ol>`
  }
  function page(p) {
    const { s, v, series, opened, revealed, inspect, mode, battle } = p
    const team = s.team.map((id) => s.cards.find((c) => c.id === id)).filter(Boolean)
    const pack = s.packs.find((item) => item.id === p.packId)
    const make = (title, tag, mark, body, command) => ({ title, tag, mark, body, command })
    if (v === 'packs') {
      const id = pack?.seriesId || series
      const detail = pack
        ? `${pack.kind === 'premium' ? '高阶包' : pack.kind === 'starter' ? '入馆赠包' : '标准包'} · 5 张装`
        : '当前没有未拆卡包'
      const hint = pack
        ? s.cards.length
          ? '沿荧光封条横划，或按下撕包键。'
          : '三包入馆礼已就位。横划封条，拆开你的第一包。'
        : s.hasResidents ? '打一场对决赢取卡包，或用奖券到陈列架选购。' : noResidents
      return make(
        '嘶啦！闪卡对决',
        'BOOSTER / 拆包台',
        'RIP!',
        `<div class="series-feature" style="--series-ink:${seriesInk[id - 1]}"><span class="big-number">${setNo(id)}</span><div><small>SERIES / ${escape(detail)}</small><h2>${seriesNames[id - 1]}</h2></div></div>
         ${description(hint)}${actionRow(s.packs.length > 1 && button('stock', `换一包 <b>${s.packs.length}</b>`), s.lastOpen && button('last-open', '回看上包'))}`,
        pack
          ? primary('tear', '立刻撕包')
          : !s.hasResidents ? primary('exit', '返回游戏馆')
            : primary(s.cards.length ? 'arena' : 'shop', s.cards.length ? '前往竞技场' : '前往陈列架'),
      )
    }
    if (v === 'binder') {
      const body = team.length
        ? `${band('LINEUP / 03', '出战顺位')}${lineup(team)}`
        : description(s.hasResidents ? '卡盒已就位。拆开五张装卡包，让第一张闪卡入列。' : noResidents)
      return make(
        '闪卡册',
        'COLLECTION / 闪卡盒',
        'DECK',
        body + actionRow(button('catalog', '完整图鉴 ↗')),
        s.cards.length ? primary('team', '调整编队')
          : s.hasResidents ? primary('packs', '拆开首包') : primary('exit', '返回游戏馆'),
      )
    }
    if (v === 'shop') {
      const selected = s.series.find((item) => item.id === series)
      const choices = s.series
        .map((item) =>
          button('series', `<img src="${cover(item.id)}" alt=""><b>${setNo(item.id)}</b>`, {
            value: item.id,
            style: 'series-item',
            pressed: item.id === series,
            title: item.name,
          }),
        )
        .join('')
      return make(
        '卡包陈列架',
        'SUPPLY / 主题弹',
        'SUPPLY',
        `${band('SERIES ' + setNo(series), selected.name)}<div class="series-choices">${choices}</div>${stats(
          [
            ['每包', 5],
            ['未拆', s.packs.filter((x) => x.seriesId === series).length],
          ],
        )}${!s.hasResidents ? description(noResidents) : s.wallet.tickets < selected.price ? actionRow(button('arena', '去赚奖券 ↗')) : ''}`,
        primary('buy', `购入 · ${selected.price} 奖券`, { disabled: !s.hasResidents || s.wallet.tickets < selected.price }),
      )
    }
    if (v === 'reveal') {
      const c = opened[revealed - 1]
      if (!c)
        return make(
          '五张待揭晓',
          'REVEAL / 新卡开封',
          'FLIP',
          description('点击桌上的卡背，从第一张开始。'),
          primary('next', '翻开第一张'),
        )
      const gain = {
        new: '首次收录',
        break: `限界突破 +${c.breaks}`,
        dust: `满破分解 · ${c.dustGain || 0} 闪粉`,
      }
      return make(
        c.name,
        `REVEAL / ${setNo(revealed)} OF 05`,
        'FLIP',
        `${nameplate(c)}<span class="gain">${escape(gain[c.gain] || '已收录')}${c.artStatus === 'pending' ? ' / 显影中' : ''}</span>${cardStats(c)}${skill(c)}${actionRow(button('inspect-reveal', '单卡检视 ↗', { value: revealed - 1 }), c.artStatus === 'pending' && button('stash', '放入显影槽', { value: c.id }))}`,
        primary(revealed < 5 ? 'next' : 'done', revealed < 5 ? '翻开下一张' : '收好闪卡'),
      )
    }
    if (v === 'inspect') {
      const c = inspect
      return make(
        c.name,
        `CARD DETAIL / SERIES ${setNo(c.seriesId)}`,
        'PRINT',
        `${nameplate(c)}${cardStats(c)}${skill(c)}<div class="career"><span>突破 <b>${c.breaks}/${c.maxBreaks ?? 5}</b></span><span>镀膜 <b>${c.coating || 0}</b></span><span>胜 / 击杀 <b>${c.wins || 0}/${c.kills || 0}</b></span></div>
        ${actionRow(button('back', '↩ 返回'), c.coatCost > 0 && c.owned && button('coat', `镀膜 · ${c.coatCost} 闪粉`, { value: c.id, disabled: s.wallet.dust < c.coatCost }), c.artStatus === 'pending' && button('stash', '收入显影槽', { value: c.id }))}`,
        primary('flip', '翻转卡片'),
      )
    }
    if (v === 'arena') {
      const lineupHint = s.hasResidents ? '拆开卡包后即可编队。' : noResidents
      const choices = Object.entries(modes)
        .map(([id, [label]]) => button('mode', label, { value: id, pressed: id === mode }))
        .join('')
      return make(
        '名字竞技场',
        'MATCH / 出战准备',
        'DUEL',
        `<div class="mode-tabs">${choices}</div>${description(modes[mode][1])}${team.length ? lineup(team.slice(0, mode === 'relay' ? 3 : 1)) : ''}${(!team.length || !s.hasResidents) ? description(lineupHint) : ''}${actionRow((s.cards.length || s.hasResidents) && button(s.cards.length ? 'team' : 'packs', s.cards.length ? '调整编队' : '去拆卡包'), !s.activeBattle && s.lastBattle && button('replay', '回看战报'))}`,
        s.activeBattle
          ? primary('resume-battle', '接续对战')
          : primary('start', '开始对战', { disabled: !s.hasResidents || team.length < (mode === 'relay' ? 3 : 1) }),
      )
    }
    if (v === 'fight') {
      return make(
        modes[battle.mode][0],
        'LIVE / 名字竞技场',
        'CLASH',
        `<div class="live-head"><h2>战报</h2><span><b id="round-num">00</b> / ${setNo(battle.events.length)}</span></div><div id="combat-log" role="log" aria-live="off"></div>${actionRow(button('speed', `${p.speed}× 速度`))}`,
        primary('skip', '瞬结'),
      )
    }
    const r = battle.result,
      reward = battle.reward || p.reward
    const loot = reward?.pack
    return make(
      r.won ? '胜利！' : '惜败',
      `RESULT / ${modes[battle.mode][0]}`,
      r.won ? 'WIN' : 'END',
      `${r.won ? img('seal', 'winner-seal', '胜者印章') : ''}${band('WINNER', r.winner)}<p class="match-line">败者　${escape(r.loser || '—')}</p>${stats(
        [
          ['得分', r.score],
          ['击杀', r.kills],
          ['排名', r.rank],
        ],
      )}
       ${description(`致命一击　${r.finisher || '—'}`)}<div class="gain">奖券 +${reward?.tickets || 0}${loot ? ' / ' + (loot.kind === 'premium' ? '高阶包' : '战利包') + ' ×1' : ''}</div>${loot ? actionRow(button('arena', '再战一场')) : ''}`,
      loot && s.hasResidents ? primary('loot', '撕开战利包') : primary('arena', '返回竞技场'),
    )
  }
  function stageTools(p) {
    if (p.v === 'binder') {
      const pages = Math.max(1, Math.ceil(p.s.cards.length / 9))
      return `<div class="page-controls">${button('prev-page', '◀', { disabled: p.page === 0, title: '上一页' })}<span>${setNo(p.page + 1)} / ${setNo(pages)}</span>${button('next-page', '▶', { disabled: p.page + 1 >= pages, title: '下一页' })}${p.s.cards.length ? button('card-list', '选卡') : ''}</div>`
    }
    if (p.v === 'reveal')
      return `<div class="turn-count">${p.opened.map((c, i) => button('inspect-reveal', setNo(i + 1), { value: i, disabled: i >= p.revealed, pressed: i === p.revealed - 1, title: i < p.revealed ? c.name : '待揭晓' })).join('')}</div>`
    if (p.v === 'inspect') return '<span class="stage-hint">↔ 拖动 360° 旋转</span>'
    if (p.v === 'fight')
      return '<div id="impact" aria-hidden="true"><small></small><strong></strong><span></span></div>'
    return ''
  }
  window.HoloViews = {
    escape,
    seriesNames,
    setNo,
    sections,
    modes,
    cover,
    button,
    primary,
    page,
    stageTools,
    dataCard,
    catalogTile,
  }
})()
