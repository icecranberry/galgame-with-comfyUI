;(function viewLibrary() {
  const escape = (value) =>
    String(value ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    )
  const classes = { saber: '破锋', caster: '魔导', shielder: '重装', ranger: '游侠', ex: '乖离' }
  const seriesNames = ['日常与微光', '华彩礼装', '异界武装', '乖离与秘藏']
  const seriesInk = ['#f5b800', '#e6324b', '#2b66ff', '#e62e8a']
  const sections = {
    packs: ['RIP', '拆包台'],
    binder: ['CASE', '闪卡册'],
    arena: ['VS', '竞技场'],
    shop: ['SHOP', '陈列架'],
  }
  const modes = {
    duel: ['1v1 单挑', '由队长迎战一名对手。'],
    relay: ['3v3 车轮', '三卡依次登场，基础奖券翻倍。三连胜加赠高阶包。'],
    cup: ['三轮征服杯', '三队接力闯关。已晋级的卡本届封存，通关获保底 SR 卡包。'],
    royale: ['八卡乱斗', '队长迎战七名对手，夺冠必掉高阶包。'],
  }
  const setNo = (id) => String(id).padStart(2, '0')
  const cover = (id) => `./assets/street/series-${id}.png`
  const img = (name, css = '', alt = '') =>
    `<img class="${css}" src="./assets/street/${escape(name)}.png" alt="${escape(alt)}">`
  const seriesArt = (id) => `./assets/series-${id}.webp`
  const cardArt = (c) => escape((c.artLayout === 'layered' && c.sceneSubjectUrl) || (c.artLayout === 'cutout' && c.cutoutUrl) || c.previewUrl || c.artUrl || seriesArt(c.seriesId))
  const thumbnail = (c) => `<span class="printed-thumb" data-card-print="${escape(c.id)}" aria-hidden="true"></span>`
  function button(action, content, { value, style = 'plain', disabled = false, foilLock = false, pressed, title, label } = {}) {
    const attributes = [`class="${escape(style)}"`, `data-do="${escape(action)}"`]
    if (value !== undefined) attributes.push(`data-value="${escape(value)}"`)
    if (pressed !== undefined) attributes.push(`aria-pressed="${!!pressed}"`)
    if (disabled || foilLock) attributes.push('disabled')
    if (foilLock) attributes.push('data-foil-lock')
    if (title) attributes.push(`title="${escape(title)}"`)
    if (label) attributes.push(`aria-label="${escape(label)}"`)
    return `<button ${attributes.join(' ')}>${content}</button>`
  }
  const primary = (action, text, options = {}) =>
    button(action, `<span>${escape(text)}</span><i class="chevrons" aria-hidden="true"></i>`, {
      style: 'primary tcg-foil-edge',
      ...options,
    })
  const description = (text) => `<p class="copy">${escape(text)}</p>`
  const noResidents = '请先在邻舍招募角色。'
  const actionRow = (...items) => `<div class="secondary-actions">${items.filter(Boolean).join('')}</div>`
  const stats = (entries) =>
    `<div class="stats">${entries.map(([label, n]) => `<span><small>${escape(label)}</small><b>${escape(n)}</b></span>`).join('')}</div>`
  const nameSegments = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('zh', { granularity: 'grapheme' }) : null
  function cardName(c) {
    const name = String(c.name ?? '')
    if (!c.isFoil || !name) return escape(name)
    const last = nameSegments?.segment(name).containing(name.length - 1).segment ?? Array.from(name).at(-1)
    return `<span class="foil-name">${escape(name.slice(0, -last.length))}<span class="foil-name-ending">${escape(last)}<i class="foil-name-mark" role="img" aria-label="闪卡"></i></span></span>`
  }
  const foilFilter = (pressed) => button('foil-filter', '只看闪卡', { style: 'plain foil-filter', pressed })
  const foilCount = (count) => `<span class="foil-count">✦ 闪卡 <b>${escape(count)}</b></span>`
  function stamina(c) {
    const label = c.stamina === 0 ? '过热 · 攻血 −25%，技能封印' : c.stamina === 1 ? '微热' : '精力'
    return `<small class="arena-stamina" data-heat="${c.stamina}" title="${label} · 休息一局恢复两格"><i aria-hidden="true">${'▮'.repeat(c.stamina)}<em>${'▮'.repeat(c.maxStamina - c.stamina)}</em></i> ${label} ${c.stamina}/${c.maxStamina}${c.highlightMatchesLeft ? ' · 高光 ×' + c.highlightMatchesLeft : ''}</small>`
  }
  function bondSummary(cards) {
    const { bonds, bonusPercent, burst } = window.HoloStage.teamBonds(cards)
    return `<div class="arena-bonds">${bonds.map(b => '<b>' + escape(b.name) + ' ×' + b.level + '</b>').join('')}<span>羁绊赏金 +${bonusPercent}%</span><span>${burst ? '合体奥义已解锁' : '合体奥义未解锁'}</span></div>`
  }
  const formationStats = (c) =>
    `<small class="formation-stats" title="${escape(c.skillEffect)}"><b>${escape(c.skillName)}</b> · ATK <b>${escape(c.atk)}</b> · HP <b>${escape(c.hp)}</b>${c.isFoil ? '<i>闪卡 ×1.1</i>' : ''}</small>${stamina(c)}`
  const visibleFoil = (c, presentation) => presentation?.showFoil ?? c.isFoil
  function cardStats(c, presentation) {
    const fields = ['atk', 'hp'].map((field) =>
      `<span><small>${field.toUpperCase()}</small><b><i class="foil-stat-mark" aria-hidden="true">✦</i><span data-card-stat="${field}">${escape(presentation?.[field] ?? c[field])}</span></b></span>`,
    )
    return `<div class="stats card-stats${visibleFoil(c, presentation) ? ' foil-stats' : ''}">${fields.join('')}</div>`
  }
  const nameplate = (c) =>
    `<div class="card-meta"><b class="grade rank-${escape(c.rarity)}">${escape(c.rarity)}</b>${img(c.classId)}<span>${escape(classes[c.classId])}</span><small>NO.${escape(c.number)}</small></div>`
  function foilControl(c, wallet, presentation) {
    if (visibleFoil(c, presentation)) return '<div class="foil-edition">✦ KIRA FOIL · 属性 ×1.1</div>'
    if (!c.owned || !(c.foilCost > 0) || presentation) return ''
    return `<div class="foil-control">${button('foil-upgrade',
      `<b>✦ 镀闪升格</b><small>${escape(c.foilCost)} 闪粉</small>`,
      { value: c.id, style: 'foil-upgrade', disabled: wallet.dust < c.foilCost },
    )}<small class="foil-preview">ATK ${escape(c.atk)} → ${escape(c.foilAtk)} · HP ${escape(c.hp)} → ${escape(c.foilHp)}</small></div>`
  }
  function foilStamp(c, presentation) {
    if (!(presentation?.stamp ?? c.foilUpgradeFromNormal)) return ''
    const dust = presentation?.dustGain ?? c.dustGain
    return `<div class="foil-reveal-gain"${presentation ? ' data-swept' : ''} role="status"><b class="foil-stamp" data-foil-stamp>✦ 闪卡升格！</b>${dust > 0 ? `<span class="foil-dust">+${escape(dust)} 闪粉 · 双倍</span>` : ''}</div>`
  }
  const skill = (c) => `<div class="skill"><h3>${escape(c.skillName)}</h3>${description(c.skillEffect)}</div>`
  const band = (caption, text) =>
    `<div class="rail-title"><small>${escape(caption)}</small><h2>${escape(text)}</h2></div>`
  function dataCard(c, action, tail = '', enabled = true, pressed) {
    return button(
      action,
      `${thumbnail(c)}<span><b>${cardName(c)}</b><small>${escape(c.rarity)} / ${escape(classes[c.classId])}${tail ? ' · ' + escape(tail) : ''}</small>${action === 'choose-team' ? formationStats(c) : ''}</span>`,
      { value: c.id, style: `list-card${c.isFoil ? ' foil-card' : ''}`, disabled: !enabled, pressed },
    )
  }
  function bagTile(card, selected) {
    const print = button('pick-card', thumbnail(card), { value: card.id, style: 'bag-print', label: '检视' + card.name })
    const heart = `<svg viewBox="0 0 13 12" shape-rendering="crispEdges" aria-hidden="true">
      <path fill="currentColor" fill-rule="evenodd" d="M1 1h4v1h1v1h1V2h1V1h4v1h1v4h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v-1H5v-1H4V9H3V8H2V7H1V6H0V2h1z M2 2v1H1v2h1v1h1v1h1v1h1v1h1v1h1V9h1V8h1V7h1V6h1V5h1V3h-1V2H9v1H8v1H5V3H4V2z"/>
      <path class="heart-fill" fill="currentColor" d="M2 2v1H1v2h1v1h1v1h1v1h1v1h1v1h1V9h1V8h1V7h1V6h1V5h1V3h-1V2H9v1H8v1H5V3H4V2z"/>
    </svg>`
    const toggle = button('favorite', heart, { value: card.id, style: 'favorite-heart', pressed: selected, label: '展台最爱 · ' + card.name })
    return `<div class="bag-card">${print}${toggle}</div>`
  }
  function catalogTile(c, dust) {
    const available = c.available !== false
    const foil = c.owned && c.isFoil
    const visual = c.owned
      ? thumbnail(c)
      : '<i class="unknown-print" aria-hidden="true"></i>'
    const status = c.owned ? '已收录' : available ? `合成 · ${c.craftCost} 闪粉` : '待发行'
    return button(
      c.owned ? 'pick-card' : 'craft',
      `<span class="tile-image">${visual}${c.owned ? '' : `<b>${escape(c.rarity)}</b><small>${escape(c.number)}</small>`}</span><strong>${cardName({ name: c.name, isFoil: foil })}</strong><span class="tile-cost">${escape(status)}</span>`,
      {
        value: c.id,
        style: `catalog-tile ${c.owned ? 'owned' : 'locked'}${foil ? ' foil-card' : ''}`,
        disabled: !available || (!c.owned && dust < c.craftCost),
      },
    )
  }
  function energyMeters(battle, values) {
    const burstSide = side => window.HoloStage.isTeamMode(battle.mode) && window.HoloStage.teamBonds(battle.fighters.filter(c => c.side === side)).burst
    return ['player', 'enemy'].filter(burstSide).map(side => `<label class="burst-energy">${side === 'player' ? '我方' : '对方'}连携 <progress data-energy="${side}" max="100" value="${values?.[side] || 0}"></progress></label>`).join('')
  }
  function lineup(cards) {
    return `<ol class="lineup">${cards.map((c, i) => `<li><b>${setNo(i + 1)}</b><img src="${cardArt(c)}" data-fallback="${seriesArt(c.seriesId)}" alt=""><span>${cardName(c)}${formationStats(c)}</span><small>${escape(c.rarity)}</small></li>`).join('')}</ol>`
  }
  function inspectAttributes(p) {
    const c = p.inspect
    const presentation = p.foilPresentation?.card?.id === c.id ? p.foilPresentation : null
    return `${nameplate(c)}${cardStats(c, presentation)}${foilControl(c, p.s.wallet, presentation)}${skill(c)}
      <div class="career"><span>突破 <b>${c.breaks}/${c.maxBreaks ?? 5}</b></span>${c.coating > 0 ? `<span>镀膜 <b>${c.coating}</b></span>` : ''}<span>胜 / 击杀 <b>${c.wins || 0}/${c.kills || 0}</b></span></div>`
  }
  function revealAttributes(p) {
    const c = p.opened[p.revealed - 1]
    const presentation = p.foilPresentation?.card?.id === c.id ? p.foilPresentation : null
    const gain = {
      new: '首次收录',
      break: `界限突破 · ${c.breaks}/${c.maxBreaks ?? 5}`,
      dust: `满破转化 · +${c.overflowDust || 0} 虹彩闪粉${c.dustMultiplier > 1 ? ' ×' + c.dustMultiplier : ''}`,
    }
    const gainLabel = c.foilUpgradeFromNormal && c.gain === 'dust' ? '保留满破' : gain[c.gain] || '已收录'
    const bonusDust = c.gain === 'break' && c.dustGain > 0 && (!presentation || presentation.showFoil)
      ? ` · +${c.dustGain} 闪粉` : ''
    return `${p.compact ? '' : foilStamp(c, presentation)}${nameplate(c)}<span class="gain">${escape(gainLabel + bonusDust)}${c.artStatus === 'pending' ? ' / 显影中' : ''}</span>${cardStats(c, presentation)}${skill(c)}
      ${actionRow(button('inspect-reveal', '单卡检视 ↗', { value: p.revealed - 1, foilLock: !!presentation }), c.artStatus === 'pending' && button('stash', '放入显影槽', { value: c.id }))}`
  }
  function carouselControls(p) {
    const { exhibitIndex: index, exhibitIds: ids } = p
    const card = p.s.cards.find(c => c.id === ids[index])
    return `<div class="carousel-controls" role="group" aria-label="翻阅闪卡">
      ${button('previous-card', '‹', { label: '上一张', disabled: index === 0 })}
      ${button('current-card', `${index + 1} / ${ids.length}`, { label: `检视 ${card?.name || ''}，第 ${index + 1} 张，共 ${ids.length} 张` })}
      ${button('next-card', '›', { label: index === ids.length - 1 ? '下一组' : '下一张', disabled: p.s.cards.length <= 1 })}
    </div>`
  }
  function page(p) {
    const { s, v, series, opened, revealed, inspect, mode, battle } = p
    const team = s.team.map((id) => s.cards.find((c) => c.id === id)).filter(Boolean)
    const pack = s.packs.find((item) => item.id === p.packId)
    const make = (title, tag, mark, body, command, isFoil) => ({
      heading: cardName({ name: title, isFoil }), tag, mark, body, command,
    })
    if (v === 'packs') {
      const id = pack?.seriesId || series
      const stockHeading = pack
        ? `<div class="series-feature"><span class="big-number">${setNo(id)}</span><div><small>SERIES / ${pack.kind === 'premium' ? '高阶包' : pack.kind === 'starter' ? '入馆赠包' : '标准包'} · 5 张装</small><h2>${seriesNames[id - 1]}</h2></div></div>`
        : '<h2>暂无待拆卡包</h2>'
      const hint = pack
        ? s.cards.length
          ? '沿亮黄封条横划，或按下撕包键。'
          : '三包入馆礼已就位。横划封条，拆开你的第一包。'
        : s.hasResidents ? '打一场对决赢取卡包，或用奖券到陈列架选购。' : noResidents
      return make(
        '嘶啦！闪卡对决',
        'BOOSTER / 拆包台',
        'RIP!',
        `${stockHeading}
         ${description(hint)}${actionRow(s.packs.length > 1 && button('stock', `换一包 <b>${s.packs.length}</b>`), s.lastOpen && button('last-open', '回看上包'))}`,
        pack
          ? primary('tear', '立刻撕包')
          : !s.hasResidents ? primary('exit', '返回游戏馆')
            : primary(s.cards.length ? 'arena' : 'shop', s.cards.length ? '前往竞技场' : '前往陈列架'),
      )
    }
    if (v === 'binder') {
      return make(
        '闪卡册', 'PRISM / COLLECTION', 'ARCHIVE',
        s.cards.length ? '' : description(s.hasResidents ? '拆开第一包，即可开始陈列。' : noResidents),
        s.cards.length ? (p.compact ? carouselControls(p) : '') + primary('team', '调整编队')
          : s.hasResidents ? primary('packs', '拆开首包') : primary('exit', '返回游戏馆'),
      )
    }
    if (v === 'shop') {
      const selected = s.series.find((item) => item.id === series)
      const choices = s.series
        .map((item) =>
          button('series', `<img src="${cover(item.id)}" alt=""><b>${setNo(item.id)}</b>`, {
            value: item.id,
            style: 'series-item tcg-foil-edge',
            pressed: item.id === series,
            title: item.name,
          }),
        )
        .join('')
      return make(
        '卡包陈列架',
        'SUPPLY / 主题弹',
        'SUPPLY',
        `${band('SERIES ' + setNo(series), selected.name)}<div class="price-tag"><i class="barcode" aria-hidden="true"></i><b>${selected.price} <small>奖券 / 包</small></b></div><div class="series-choices">${choices}</div>${stats(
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
          primary('next', p.compact ? '横滑或点此翻牌' : '翻开第一张') + button('reveal-all', '一键全翻'),
        )
      const presentation = p.foilPresentation?.card?.id === c.id ? p.foilPresentation : null
      const next = (presentation ? primary('skip-reveal','跳过演出') : primary(revealed < opened.length ? 'next' : 'done', revealed < opened.length ? '翻开下一张' : '收好闪卡')) + (revealed < opened.length ? button('reveal-all','一键全翻') : '')
      return make(
        c.name,
        `REVEAL / ${setNo(revealed)} OF 05`,
        'FLIP',
        p.compact ? '' : revealAttributes(p),
        p.compact ? next + button('attributes', '属性', { label: '查看属性', foilLock: !!presentation }) : next,
        visibleFoil(c, presentation),
      )
    }
    if (v === 'inspect') {
      const c = inspect
      const presentation = p.foilPresentation?.card?.id === c.id ? p.foilPresentation : null
      const stash = c.artStatus === 'pending' && button('stash', '收入显影槽', { value: c.id })
      const skip = presentation ? primary('skip-reveal', '跳过演出') : ''
      return make(
        c.name,
        `CARD DETAIL / SERIES ${setNo(c.seriesId)}`,
        'PRINT',
        p.compact ? '' : inspectAttributes(p) + (stash ? actionRow(stash) : ''),
        p.compact ? skip + button('attributes', '属性', { label: '查看属性' }) : skip,
        visibleFoil(c, presentation),
      )
    }
    if (v === 'arena') {
      const lineupHint = s.hasResidents ? '拆开卡包后即可编队。' : noResidents
      const { trend, cup, packProgress } = s.season
      const grouped = window.HoloStage.isTeamMode(mode)
      const locked = mode === 'cup' && team.some(c => cup.locked.includes(c.id))
      const trendBar = `<div class="arena-trend"><strong>${escape(trend.name)}</strong><small>余 ${trend.left} 局</small>${button('trend-refresh', '换风向', { disabled: trend.refreshed || !!s.activeBattle })}<span>${escape(trend.description)}${trend.id === 'bonds' ? ' · ' + packProgress + '/3' : ''}</span></div>`
      const cupInfo = mode === 'cup' ? description('第 ' + cup.stage + ' / 3 关 · ' + ['普通队', '精锐羁绊队', '满破 UR 守关队'][cup.stage - 1] + (locked ? ' · 请替换已晋级的卡' : '')) : ''
      const choices = Object.entries(modes)
        .map(([id, [label]]) => button('mode', label, { value: id, pressed: id === mode }))
        .join('')
      return make(
        '名字竞技场',
        'MATCH / 出战准备',
        'DUEL',
        `${trendBar}<div class="mode-tabs">${choices}</div>${description(modes[mode][1])}${cupInfo}${team.length ? lineup(team.slice(0, grouped ? 3 : 1)) : ''}${grouped ? bondSummary(team) : ''}${(!team.length || !s.hasResidents) ? description(lineupHint) : ''}${actionRow((s.cards.length || s.hasResidents) && button(s.cards.length ? 'team' : 'packs', s.cards.length ? '调整编队' : '去拆卡包'), !s.activeBattle && s.lastBattle && button('replay', '回看战报'))}`,
        s.activeBattle
          ? primary('resume-battle', '接续对战')
          : primary('start', '开始对战', { disabled: locked || !s.hasResidents || team.length < (grouped ? 3 : 1) }),
      )
    }
    if (v === 'fight') {
      const speed = button('speed', `${p.speed}× 速度`)
      const skip = primary('skip', '瞬结')
      return make(
        modes[battle.mode][0],
        'LIVE / 名字竞技场',
        'CLASH',
        `<div class="live-head"><h2>战报</h2><span><b id="round-num">${setNo(p.step)}</b> / ${setNo(battle.events.length)}</span></div>${p.compact ? '' : energyMeters(battle, p.energy)}<div id="combat-log" role="log" aria-live="off"></div>${p.compact ? '' : actionRow(speed)}`,
        p.compact ? button('battle-report', '战报') + speed + skip : skip,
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
       ${description(`致命一击　${r.finisher || '—'}`)}<div class="gain">奖券 +${reward?.tickets || 0}${loot ? ' / ' + (loot.kind === 'premium' ? '高阶包' : '战利包') + ' ×1' : ''}${reward?.dust ? ' / 闪粉 +' + reward.dust : ''}${reward?.extraPacks?.map(x => ' / ' + (x.kind === 'premium' ? '高阶包' : '主题包') + ' ×1').join('') || ''}${reward?.cupCleared ? ' · 征服杯通关' : ''}</div>`,
      loot && s.hasResidents ? primary('loot', '撕开战利包') : '',
    )
  }
  function stageTools(p) {
    if (p.v === 'binder') {
      if (p.compact) return ''
      return `<div class="exhibit-links" aria-label="巡展卡片">${p.exhibitIds.map(id => button('pick-card', escape(p.s.cards.find(c => c.id === id)?.name || ''), {value:id})).join('')}</div>`

    }
    if (p.v === 'reveal') {
      const c = p.opened[p.revealed - 1]
      const numbers=p.opened.map((card,i)=>{
        const open=i<p.revealed
        const double=open && (!p.foilPresentation || i<p.foilPresentation.firstSlot) && window.HoloStage.isDoubleReveal(card)
        const fresh=open && window.HoloStage.isNewReveal(card) &&
          (!p.foilPresentation || i<p.foilPresentation.firstSlot || p.foilPresentation.newSlots.has(i))
        const title=open ? (fresh ? '首次收录 · ' : double ? '闪卡 × 界限突破 · ' : '') + card.name : '待揭晓'
        const number=setNo(i+1)
        return button('inspect-reveal',number+(fresh ? '<span class="new-slot-mark">NEW</span>' : ''),{value:i,disabled:!open,foilLock:!!p.foilPresentation && open,
          pressed:i===p.revealed-1,title,label:fresh || double ? number+' · '+title : undefined,style:double ? 'plain double-result' : 'plain'})
      })
      return `<div class="turn-count">${numbers.join('')}</div>${p.compact && c ? foilStamp(c, p.foilPresentation) : ''}`
    }
    if (p.v === 'inspect' && !p.compact) return '<span class="stage-hint">↔ 拖动 360° 旋转</span>'
    if (p.v === 'fight') {
      const slots = [...p.battleSlots].sort((a, b) => a.x - b.x || a.y - b.y)
      const bars = slots.map(({ f }) =>
        `<div class="fighter-health" data-fighter="${escape(f.key)}" data-side="${escape(f.side)}" hidden
          role="meter" aria-label="${escape(f.name + ' 生命值')}" aria-valuemin="0" aria-valuemax="${escape(f.hp)}" aria-valuenow="${escape(f.hp)}">
          <div class="health-heading"><b>${cardName(f)}</b><span class="health-delta"></span></div>
          <span class="health-track"><i></i></span>
          <span class="health-count"><strong>${escape(f.hp)}</strong> / ${escape(f.hp)}</span></div>`
      )
      return (p.compact ? '<div id="matchup"><b></b><span></span></div>' : '')
        + (p.compact ? energyMeters(p.battle, p.energy) : '')
        + `<div id="fight-health">${bars.join('')}</div>`
        + '<div id="impact" aria-hidden="true"><small></small><strong></strong><span></span></div>'
    }
    return ''
  }
  window.HoloViews = {
    escape,
    seriesInk,
    seriesNames,
    setNo,
    sections,
    modes,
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
    cardName,
    foilCount,
    foilFilter,
    formationStats,
    bondSummary,
  }
})()
