;(function viewLibrary() {
  const escape = (value) =>
    String(value ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    )
  const { meetsTrendLineup, seriesNumber, classNames: classes, strongAgainst, advantage, casterDescription, casterSpecialistDescription, curseDescription, curseSpecialistWeaken } = window.HoloStage
  const classCounterCycle = ['caster', strongAgainst.caster, strongAgainst[strongAgainst.caster]]
  const lineages = { daily: '日常系', festival: '盛典系', armored: '武装系', awakened: '乖离系' }
  const seriesNames = ['日常与微光', '华彩礼装', '异界武装', '乖离与秘藏']
  const seriesInk = ['#f5b800', '#e6324b', '#2b66ff', '#e62e8a']
  let editions = []
  const configureSeries = items => {
    editions = items
    seriesNames.length = 0; seriesInk.length = 0
    for (const s of items) { seriesNames[s.id - 1] = s.name; seriesInk[s.id - 1] = s.accent }
    window.HoloStage.configureSeries(items)
  }
  const sections = {
    packs: ['OPEN', '拆包台'],
    binder: ['CASE', '卡牌册'],
    arena: ['VS', '竞技场'],
    shop: ['SHOP', '陈列架'],
  }
  const modes = {
    duel: '1v1 单挑',
    relay: '3v3 车轮',
    royale: '五卡乱斗',
  }
  const setNo = (id) => String(id).padStart(2, '0')
  const battleTitle = battle => battle.mode === 'royale' && battle.fighters.length === 8 ? '八卡乱斗' : modes[battle.mode]
  const cover = (id) => editions.find(s => s.id === id)?.coverUrl || `./assets/street/series-${(id - 1) % 4 + 1}.png`
  const img = (name, css = '', alt = '') =>
    `<img class="${css}" src="./assets/street/${escape(name)}.png" alt="${escape(alt)}">`
  const seriesArt = (id) => `./assets/series-${(id - 1) % 4 + 1}.webp`
  const cardArtwork = (c) => (c.artLayout === 'layered' && c.sceneSubjectUrl) || (c.artLayout === 'cutout' && c.cutoutUrl) || c.previewUrl || c.artUrl || seriesArt(c.seriesId)
  const compactArt = matchMedia('(pointer: coarse), (max-width: 700px)')
  const cardArt = (c) => escape(compactArt.matches
    ? window.HoloStage.smallArtwork(cardArtwork({ ...c, previewUrl: undefined }))
    : cardArtwork(c))
  const thumbnail = (c) => `<span class="printed-thumb" data-card-print="${escape(c.id)}" aria-hidden="true"></span>`
  const pendingPrint = card => card?.artStatus === 'pending' && !card.artCleanupOnly
  function button(action, content, { value, style = 'plain', disabled = false, foilLock = false, pressed, title, label, describedBy } = {}) {
    const attributes = [`class="${escape(style)}"`, `data-do="${escape(action)}"`]
    if (value !== undefined) attributes.push(`data-value="${escape(value)}"`)
    if (pressed !== undefined) attributes.push(`aria-pressed="${!!pressed}"`)
    if (disabled || foilLock) attributes.push('disabled')
    if (foilLock) attributes.push('data-foil-lock')
    if (title) attributes.push(`title="${escape(title)}"`)
    if (label) attributes.push(`aria-label="${escape(label)}"`)
    if (describedBy) attributes.push(`aria-describedby="${escape(describedBy)}"`)
    return `<button ${attributes.join(' ')}>${content}</button>`
  }
  const primary = (action, text, { currencyIcon, ...options } = {}) =>
    button(action, `<span>${escape(text)}${currencyIcon ? img(currencyIcon, `primary-currency-icon currency-icon--${currencyIcon}`) : ''}</span><i class="chevrons" aria-hidden="true"></i>`, {
      style: 'primary tcg-foil-edge',
      ...options,
    })
  const description = (text) => `<p class="copy">${escape(text)}</p>`
  function formatSkillEffect(text) {
    return escape(text).replace(/[+−＋－-]?\p{Nd}+(?:[.．]\p{Nd}+)?[ \t\u00a0\u202f]*[%％]/gu,
      (value) => `<span class="skill-percent">${value}</span>`)
  }
  function battleButton(action, label, cards, { disabled = false, secondary = false } = {}) {
    const exhausted = cards.filter(card => card.stamina === 0)
    const describedBy = !disabled && exhausted.length ? `overheat-${action}` : undefined
    const options = { disabled, describedBy }
    const control = secondary ? button(action, `<span>${escape(label)}</span>`, options) : primary(action, label, options)
    if (!describedBy) return control
    const names = exhausted.map(card => escape(card.name)).join('、')
    return `<span class="overheat-tip" id="${describedBy}" role="tooltip">${names}精力已耗尽。继续出战时，攻击和生命降低 25%，技能封印。</span>${control}`
  }
  const noResidents = '请先在邻舍招募角色。'
  const actionRow = (...items) => `<div class="secondary-actions">${items.filter(Boolean).join('')}</div>`
  const stats = (entries) =>
    `<div class="stats">${entries.map(([label, n]) => `<span><small>${escape(label)}</small><b>${escape(n)}</b></span>`).join('')}</div>`
  const nameSegments = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('zh', { granularity: 'grapheme' }) : null
  const foilNameMark = '<i class="foil-name-mark" role="img" aria-label="闪卡"></i>'
  function cardName(c, { showMark = true } = {}) {
    const name = String(c.name ?? '')
    if (!c.isFoil || !name) return escape(name)
    if (!showMark) return `<span class="foil-name">${escape(name)}</span>`
    const last = nameSegments?.segment(name).containing(name.length - 1).segment ?? Array.from(name).at(-1)
    return `<span class="foil-name">${escape(name.slice(0, -last.length))}<span class="foil-name-ending">${escape(last)}${foilNameMark}</span></span>`
  }
  const foilFilter = (pressed) => button('foil-filter', '只看闪卡', { style: 'plain foil-filter', pressed })
  const foilCount = (count) => `<span class="foil-count">✦ 闪卡 <b>${escape(count)}</b></span>`
  function staminaWarning(current) {
    return current === 0 ? '过热 · 攻击和生命 −25%，技能封印' : current === 1 ? '微热 · 仅剩 1 格' : ''
  }
  function stamina(c, { compact = false } = {}) {
    if (!Number.isInteger(c.stamina) || !Number.isInteger(c.maxStamina)) return ''
    const warning = staminaWarning(c.stamina)
    if (compact) return `<small class="result-energy" data-heat="${c.stamina}" aria-label="剩余精力 ${c.stamina}/${c.maxStamina}${warning ? '，' + warning : ''}" title="休息一局恢复一格"><i aria-hidden="true">${'▮'.repeat(c.stamina)}<em>${'▮'.repeat(c.maxStamina - c.stamina)}</em></i><strong>${c.stamina}/${c.maxStamina}</strong>${warning ? `<span>${c.stamina === 0 ? '过热' : '微热'}</span>` : ''}</small>`
    return `<small class="arena-stamina" data-heat="${c.stamina}" title="休息一局恢复一格"><strong>当前精力 ${c.stamina}/${c.maxStamina}</strong><i aria-hidden="true">${'▮'.repeat(c.stamina)}<em>${'▮'.repeat(c.maxStamina - c.stamina)}</em></i>${warning ? '<span class="heat-warning">' + warning + '</span>' : ''}</small>`
  }
  const specialistEffects = {
    saber: '破锋暴击率 +15 个百分点', caster: casterSpecialistDescription,
    shielder: '重装反弹所受攻击伤害的 15%', ranger: '游侠首回合闪避率 +15 个百分点',
    ex: `${classes.ex}使目标攻击降低 ${curseSpecialistWeaken}%`,
  }
  const classGuides = {
    saber: {
      role: '高暴击输出',
      summary: '基础暴击率为 22%（常规职阶为 10%），默认暴击伤害 1.65 倍，擅长高爆发斩击。',
    },
    caster: {
      role: '持续输出',
      summary: casterDescription,
    },
    shielder: {
      role: '减伤承伤',
      summary: '受到非真实伤害时常驻减免 15%，擅长正面抗压与持久战。',
    },
    ranger: {
      role: '先手闪避',
      summary: '开局抢先且出手间隔更短，基础闪避率 24%（常规 7%），未带其他追击的攻击命中后有 16% 概率追加 62% 折返追击。',
    },
    ex: {
      role: '特殊灾厄',
      summary: `${curseDescription} 各稀有度固定配备专属厄咒技能。`,
    },
  }
  function classMatchupHtml(current) {
    const badge = (id) => `<span class="class-matchup-badge"${id === current ? ' aria-current="true"' : ''}>${img(id)}${escape(classes[id])}</span>`
    const [first, second] = classCounterCycle
    const edge = advantage(first, second)
    const cycle = classCounterCycle.map(id => `${classes[id]}克制${classes[strongAgainst[id]]}`).join('，')
    return `<div class="class-matchup">
      <div class="class-matchup-cycle" role="img" aria-label="${escape(cycle)}，沿箭头攻击的伤害为 ${edge} 倍。当前职阶 ${escape(classes[current])}。">
        ${classCounterCycle.map(badge).join('')}
        <span class="class-matchup-arrow" aria-hidden="true">↘</span>
        <span class="class-matchup-arrow" aria-hidden="true">←</span>
        <span class="class-matchup-arrow" aria-hidden="true">↗</span>
        <span class="class-matchup-edge">克制伤害 <b>×${edge}</b></span>
      </div>
      <div class="class-matchup-rule">${badge('saber')}<span>中立 · 通常 ×${advantage('saber', 'saber').toFixed(1)}</span></div>
      <div class="class-matchup-rule">${badge('ex')}<span>对任意职阶 · 双方 ×${advantage('ex', 'ex')}（含内战）</span></div>
    </div>`
  }
  function classInfoHtml(classId) {
    const info = classGuides[classId]
    const label = classes[classId]
    if (!info || !label) return ''
    return `<div class="class-tip-head">
      <strong id="class-tip-title" class="class-tip-title">职阶克制</strong>
      <button type="button" class="class-tip-close" data-class-info-close aria-label="关闭职阶克制图">×</button>
    </div>
    <div class="class-tip-body">
      ${classMatchupHtml(classId)}
      <details class="class-tip-details">
        <summary>职阶说明与组队效果<i aria-hidden="true"></i></summary>
        <div class="class-tip-description">
          <p class="class-tip-summary"><strong>${escape(info.role)}</strong>${escape(info.summary)}</p>
          <div class="class-tip-specialist"><b>3v3 组队</b><span>3 张${escape(label)}同队出战时：${escape(specialistEffects[classId])}</span></div>
        </div>
      </details>
    </div>`
  }
  function bondText({ id, detail, level }, { allLevels = false } = {}) {
    const full = level === 3
    switch (id) {
      case 'daily': return ['上阵至少 2 张日常系卡', `${allLevels ? '2/3 张：' : ''}队内 N、R 卡首次攻击伤害 ${allLevels ? '+15%/+30%' : '+' + (full ? 30 : 15) + '%'}`]
      case 'festival': return ['上阵至少 2 张盛典系卡', allLevels ? '2/3 张：全队生命 +8%/+15%；3 张时换人，接棒者额外回复 15% 生命' : full ? '全队生命 +15%，换人时接棒者回复 15% 生命' : '全队生命 +8%']
      case 'armored': return ['上阵至少 2 张武装系卡', allLevels ? '2/3 张：全队攻击 +8%/+15%；3 张时队长在全队首回合命中必暴击' : full ? '全队攻击 +15%，队长在全队首回合命中必暴击' : '全队攻击 +8%']
      case 'awakened': return ['上阵至少 2 张乖离系卡', `${allLevels ? '2/3 张：' : ''}全队每行动一回合，攻击伤害再提高 ${allLevels ? '4%/5%' : (full ? 5 : 4) + '%'}`]
      case 'balanced': return ['上阵 3 种不同职阶', '全员开场获得 12% 生命护盾，三角克制倍率由 ×1.25 提升至 ×1.35；厄咒双向增伤仍为 ×1.1']
      case 'specialist': return [`上阵 3 张${classes[detail]}卡`, specialistEffects[detail]]
      case 'ace': return [`2 张 N/R 搭配 1 张 SSR/UR${detail ? '（' + detail + '）' : ''}`, '每张 N/R 退场时，存活的王牌攻击 +12%，获得 15% 生命护盾']
      case 'parallel': return [`同一角色至少 2 种不同形态${detail ? '（' + detail + '）' : ''}`, `${allLevels ? '2/3 种形态：' : ''}同角色异形态接棒时，继承 ${allLevels ? '50%/100%' : (full ? 100 : 50) + '%'} 剩余护盾与净攻击加成`]
      case 'partners': return [`至少 2 名不同角色有相同作品或性格标签${detail ? '（' + detail + '）' : ''}`, `${allLevels ? '2/3 人：' : ''}全队攻击和生命${allLevels ? ' +5%/+10%；' : ' +' + (full ? 10 : 5) + '%，'}援护触发率由 25% 提至 35%`]
    }
  }
  const tieredBonds = new Set(['daily', 'festival', 'armored', 'awakened', 'parallel', 'partners'])
  function bondUnit(row) {
    return row.id === 'partners' ? '人' : row.id === 'parallel' ? '种形态' : row.id === 'balanced' ? '种职阶' : '张'
  }
  function bondProgressLabel(row, { showUpgradeGap = false } = {}) {
    if (!row.active) return '未激活'
    if (!tieredBonds.has(row.id)) return '已激活'
    if (row.level >= 3) return '已满阶'
    return showUpgradeGap ? `已激活 · 差 ${3 - row.level} ${bondUnit(row)}升级` : '已激活'
  }
  function closestBondRows(cards) {
    const seen = new Set()
    return window.HoloStage.teamBondProgress(cards).sort((a, b) =>
      Number(b.active) - Number(a.active) || (a.required - a.level) - (b.required - b.level) || b.level / b.required - a.level / a.required
    ).filter(row => {
      if (seen.has(row.id)) return false
      seen.add(row.id)
      return true
    })
  }
  function bondGap(row, cards) {
    const missing = row.required - row.level
    const lineage = { daily: '日常', festival: '盛典', armored: '武装', awakened: '乖离' }[row.id]
    if (lineage) return `还需 ${missing} 张${lineage}系卡`
    if (row.id === 'specialist') return `还需 ${missing} 张${classes[row.detail]}卡`
    if (row.id === 'balanced') return `还需 ${missing} 种不同职阶`
    if (row.id === 'parallel') return `还需「${row.detail}」的另一种形态`
    if (row.id === 'partners') return `还需 ${missing} 名具有「${row.detail}」标签的不同角色`
    const low = cards.filter(c => c.rarity === 'N' || c.rarity === 'R').length
    const high = cards.some(c => c.rarity === 'SSR' || c.rarity === 'UR')
    return [low < 2 && `还需 ${2 - low} 张 N/R`, !high && '还需 1 张 SSR/UR'].filter(Boolean).join('，')
  }
  function bondDetails(cards) {
    const { bonds, bonusPercent } = window.HoloStage.teamBonds(cards)
    const rows = window.HoloStage.teamBondProgress(cards).filter(row => row.level > 0)
    for (const classId of Object.keys(classes)) {
      if (rows.some(row => row.id === 'specialist' && row.detail === classId)) continue
      const level = cards.filter(card => card.classId === classId).length
      if (!level) continue
      rows.push({ id: 'specialist', name: '同阶特化', required: 3, level, active: level >= 3, detail: classId })
    }
    rows.sort((a, b) => Number(b.active) - Number(a.active) || b.level / b.required - a.level / a.required)
    const items = rows.map(row => {
      const [condition, effect] = bondText(row, { allLevels: true })
      const noTarget = row.active && row.id === 'daily' && !cards.some(c => c.rarity === 'N' || c.rarity === 'R')
      const name = row.name + (row.id === 'specialist' ? ` · ${classes[row.detail]}` : row.id === 'parallel' && row.detail ? ` · ${row.detail}` : '')
      return `<li class="bond-entry${row.active ? ' is-active' : ''}">
        <header class="bond-entry-head"><div class="bond-entry-title"><h3>${escape(name)}</h3><span class="bond-entry-state">${escape(bondProgressLabel(row))}</span></div><div class="bond-entry-count" aria-label="当前符合条件：${row.level} ${bondUnit(row)}"><small>当前</small><span><b>${row.level}</b> ${bondUnit(row)}</span></div></header>
        <section class="bond-entry-condition"><h4>触发条件</h4><p>${escape(condition)}</p>${row.active ? '' : `<p>${escape(bondGap(row, cards))}</p>`}</section>
        <section class="bond-entry-effects"><h4>效果</h4><p>${formatSkillEffect(effect)}</p></section>
        ${['daily', 'festival', 'armored', 'awakened', 'parallel'].includes(row.id) ? '<p class="bond-entry-note">合体奥义 · 3 张达成时解锁</p>' : ''}
        ${noTarget ? '<p class="bond-entry-note bond-no-target">当前队伍无 N/R 卡，战斗效果不生效。</p>' : ''}</li>`
    }).join('')
    return `<section class="arena-bonds bond-catalog"><div class="bond-catalog-status"><strong>已激活 ${bonds.length} 条</strong><span>奖券与闪粉 <b>+${bonusPercent}%</b></span></div>
      <p class="bond-rules">每条羁绊增加 15% 奖券与闪粉，最多 45%。共享羁绊的队友可援护。以下为当前编队的条件进度，换卡可能失去已有加成。</p><ul>${items}</ul></section>`
  }
  function bondSummary(cards, { compact = false } = {}) {
    const { bonds, bonusPercent, burst } = window.HoloStage.teamBonds(cards)
    // Phone surfaces reserve their height for cards; the full effects use the shared dialog.
    if (compact) return button('bond-details', `羁绊 <b>+${bonusPercent}%</b> ↗`, {
      value: JSON.stringify(cards.map(card => card.id)),
      style: 'plain bond-shortcut',
      label: `查看组队羁绊，已激活 ${bonds.length} 条，奖券与闪粉加成 ${bonusPercent}%`,
    })
    const rows = closestBondRows(cards)
    const effects = rows.filter(row => row.active).map(row => {
      const noTarget = row.id === 'daily' && !cards.some(c => c.rarity === 'N' || c.rarity === 'R')
      const effect = noTarget ? '当前队伍无 N/R 卡，战斗效果不生效' : formatSkillEffect(bondText(row)[1])
        .replace(/(由\s*)<span class="skill-percent">([^<]+)<\/span>(\s*提至)/g, '$1$2$3')
        .replace(/(\+0\.\d+)/g, '<span class="skill-percent">$1</span>')
      return `<span class="bond-effect"><small><span>${escape(row.name)}</span><b>${escape(bondProgressLabel(row, { showUpgradeGap: true }))}</b></small><strong>${effect}</strong></span>`
    })
    if (burst) effects.push(`<span class="bond-effect bond-burst"><small><span>${escape(bonds.find(b => b.id === burst)?.name || '')} · 合体奥义</span></small><strong>已解锁</strong></span>`)
    const reward = `<strong class="bond-reward"><span>奖券与闪粉</span> <b>+${bonusPercent}%</b></strong>`
    const details = button('bond-details', '全部羁绊 ↗', { value: JSON.stringify(cards.map(card => card.id)), label: '查看全部羁绊的条件与效果' })
    return `<section class="arena-bonds"><header><h3>组队加成</h3>${reward}${details}</header>
      <div class="bond-active-effects">${effects.join('') || '<span class="bond-empty">暂无生效效果</span>'}</div></section>`
  }
  function trendLineupStatus(trend, mode, cards) {
    if (trend.id === 'bonds' && mode !== 'relay') return '需切换至车轮战'
    if (cards.length < (mode === 'relay' ? 3 : 1)) return '待补齐出战卡'
    if (!meetsTrendLineup(trend.id, mode, cards)) {
      return { festival: '缺少盛典系卡', upset: '缺少 N 卡', light: '含 SSR 或 UR 卡', bonds: '羁绊不足 2 条' }[trend.id]
    }
    if (mode === 'royale' && ['festival', 'light'].includes(trend.id)) return '阵容达标 · 乱斗无奖券加成'
    return trend.id === 'light' ? '条件已达成' : '阵容达标 · 待获胜'
  }
  function trendMission({ trend, packProgress }, activeBattle, compact, mode, cards) {
    const status = escape(trendLineupStatus(trend, mode, cards))
    const refresh = button('trend-refresh', trend.refreshed ? '已换风向' : '换风向', { disabled: trend.refreshed || !!activeBattle })
    const details = `${trend.objective ? `<dl><dt>目标</dt><dd>${escape(trend.objective)}</dd><dt>奖励</dt><dd>${escape(trend.reward)}</dd></dl>` : escape(trend.description)}
      ${trend.modifier ? '<div class="mission-extra">' + escape(trend.modifier) + '</div>' : ''}
      ${trend.id === 'bonds' ? `<div class="mission-extra">卡包进度 <progress aria-label="卡包进度" value="${escape(packProgress)}" max="3"></progress> ${escape(packProgress)}/3</div>` : ''}`
    if (compact) return `<details class="arena-trend arena-trend-compact">
      <summary><b>风向任务</b><strong>${escape(trend.name)}<span class="mission-status">${status}</span></strong><small>剩 ${escape(trend.left)} 局</small><i aria-hidden="true"></i></summary>
      <div class="trend-content">${details}<div class="mission-title">${refresh}</div></div></details>`
    return `<section class="arena-trend"><header><b>风向任务</b><small>剩余 ${escape(trend.left)} 局</small></header>
      <div class="mission-title"><h3>${escape(trend.name)}</h3>${refresh}</div><strong class="mission-status">${status}</strong>${details}</section>`
  }
  function modeRewardCopy(mode, { winPacks, royaleRankRewards, relayExtraPackChance }) {
    if (mode === 'royale') {
      const [champion, ...others] = royaleRankRewards
      return `第 1 名得 ${champion.packs} 包。第 2–${royaleRankRewards.length} 名依次得 ${others.map(reward => reward.tickets).join('、')} 张奖券。`
    }
    const prize = `获胜得 ${winPacks[mode]} 包`
    if (mode === 'duel') return `${prize}，险胜再送 1 包。`
    return `${prize}，${Math.round(relayExtraPackChance * 100)}% 概率再送 1 包。基础奖券翻倍。`
  }
  const streakRetentionCopy = '三种模式共用。乱斗第 2 名保留原连胜数，其余败局归零。'
  function streakRewardCopy({ streakTiers }) {
    return streakTiers.map(({ wins, tickets }, index) => {
      const next = streakTiers[index + 1]
      const range = next ? `${wins}–${next.wins - 1} 连胜` : `${wins} 连胜起`
      return `${range} +${tickets}`
    }).join('，')
  }
  function arenaStreakReward(streak, { streakTiers }) {
    const tiers = [{ wins: 0, tickets: 0 }, ...streakTiers]
    const current = tiers.findLast(tier => streak >= tier.wins) ?? tiers[0]
    const rows = tiers.map(({ wins, tickets }, index) => {
      const next = tiers[index + 1]
      const range = next ? `${wins}–${next.wins - 1} 场` : `${wins} 场及以上`
      return `<tr${wins === current.wins ? ' aria-current="true"' : ''}>
        <th scope="row">${escape(range)}</th><td>+${escape(tickets)}</td>
      </tr>`
    }).join('')
    return `<div class="arena-streak">
      <div class="arena-streak-label">连胜奖励 <small>${escape(streak)} 连胜</small></div>
      <span class="arena-streak-value"><strong>+${escape(current.tickets)}</strong> 奖券</span>
      <button type="button" class="arena-streak-info" popovertarget="arena-streak-table" aria-label="查看连胜奖励档位"><span aria-hidden="true">i</span></button>
      <div id="arena-streak-table" popover="auto">
        <table><caption>连胜奖券</caption>
          <thead><tr><th scope="col">连续获胜</th><th scope="col">每场额外奖券</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
        <p>按本场获胜后的连胜数发放。${streakRetentionCopy}</p>
      </div>
    </div>`
  }
  function arenaRewardRules(rewards) {
    if (!rewards) return ''
    const packs = Object.entries(modes).map(([mode, name]) =>
      `<p><b>${escape(name)}</b>　${escape(modeRewardCopy(mode, rewards))}</p>`).join('')
    return `<h3>对战奖励</h3>${packs}
      <p>1v1 以 23% 或更少生命值获胜算险胜。</p>
      <p><b>连胜奖券</b>　${escape(streakRewardCopy(rewards))}。达到对应档位后每场胜利都发放，按最高档计。${streakRetentionCopy}</p>`
  }
  function breakStars(breaks, maxBreaks = breaks) {
    return Array.from({ length: maxBreaks }, (_, index) =>
      `<i class="break-star"${index < breaks ? ' data-filled' : ''}></i>`).join('')
  }
  function formationHeading(c) {
    const breaks = c.breaks ?? 0
    const maxBreaks = c.maxBreaks ?? 5
    const label = `突破 ${escape(breaks)}/${escape(maxBreaks)}`
    return `<strong>${cardName(c)}</strong><span class="formation-break" role="img" aria-label="${label}" title="${label}">${breakStars(breaks, maxBreaks)}</span>`
  }
  function formationStamina({ stamina, maxStamina }) {
    if (!Number.isInteger(stamina) || !Number.isInteger(maxStamina)) return ''
    const warning = staminaWarning(stamina)
    const label = `精力 ${stamina}/${maxStamina}${warning ? ' · ' + warning : ''}`
    const segments = Array.from({ length: maxStamina }, (_, index) =>
      `<i class="formation-energy-segment"${index < stamina ? ' data-filled' : ''}></i>`).join('')
    return `<span class="formation-energy" data-heat="${stamina}" role="img" aria-label="${label}" title="${label}">${segments}</span>`
  }
  function formationStats(c) {
    return `<small class="formation-numbers">ATK ${escape(c.atk)} · HP ${escape(c.hp)}</small>`
  }
  function formationSkill(c) {
    return `<details class="formation-skill"><summary aria-label="查看${escape(c.name)}的技能">查看技能</summary>
      <div><b class="formation-skill-name">${escape(c.skillName || '技能')}</b>${formatSkillEffect(c.skillEffect || '暂无技能说明。')}</div></details>`
  }
  function formationPassive(open) {
    return `<details class="formation-passive"${open ? ' open' : ''}>
      <summary>职阶被动</summary>
      <p><strong>${escape(classes.caster)}</strong>${escape(casterDescription)}</p>
      <p><strong>${escape(classes.ex)}</strong>${escape(curseDescription)}</p>
    </details>`
  }
  function formationTile(c) {
    const face = button('choose-team',
      `<span class="formation-face">${thumbnail(c)}<b class="formation-mark" hidden></b></span>
       <span class="formation-caption">${formationHeading(c)}<small>${escape([c.rarity, classes[c.classId], lineages[c.lineage]].filter(Boolean).join(' / '))}</small>${formationStats(c)}</span>${formationStamina(c)}`,
      { value: c.id, style: 'formation-pick' })
    return `<div class="formation-tile" data-skill-card>${face}${formationSkill(c)}</div>`
  }
  const visibleFoil = (c, presentation) => presentation?.showFoil ?? c.isFoil
  function cardStats(c, presentation) {
    const fields = ['atk', 'hp'].map((field) =>
      `<span><small>${field.toUpperCase()}</small><b><i class="foil-stat-mark" aria-hidden="true">✦</i><span data-card-stat="${field}">${escape(presentation?.[field] ?? c[field])}</span></b></span>`,
    )
    return `<div class="stats card-stats${visibleFoil(c, presentation) ? ' foil-stats' : ''}">${fields.join('')}</div>`
  }
  const nameplate = (c) => {
    const classId = escape(c.classId)
    const className = escape(classes[c.classId] || '')
    return `<div class="card-meta"><span class="card-identity">
      <b class="grade rank-${escape(c.rarity)}"><span>${escape(c.rarity)}</span></b>
      <button type="button" class="card-class card-class-trigger" data-class-info="${classId}" aria-haspopup="dialog" aria-expanded="false" aria-controls="class-info-popover" aria-label="查看${className}的职阶克制">${img(c.classId)}<strong>${className}</strong><span class="class-info-mark" aria-hidden="true">i</span></button>
      </span>
      <small>NO.${escape(c.number)}</small></div>`
  }
  function foilDetails(c, presentation) {
    if (visibleFoil(c, presentation)) return '<div class="foil-edition">✦ KIRA FOIL · 属性 ×1.1</div>'
    return ''
  }
  function dustAward(card, compact = false) {
    const amount = card.dustGain ?? card.overflowDust ?? 0
    if (amount <= 0) return ''
    const multiplier = !compact && card.dustMultiplier > 1 ? ` · ×${card.dustMultiplier}` : ''
    return `+${amount} ${compact ? '闪粉' : '虹彩闪粉'}${multiplier}`
  }
  const skill = (c) => `<div class="skill"><h3>${escape(c.skillName)}</h3><p class="copy">${formatSkillEffect(c.skillEffect)}</p></div>`
  const band = (caption, text) =>
    `<div class="rail-title"><small>${escape(caption)}</small><h2>${escape(text)}</h2></div>`
  function dataCard(c, action, tail = '', enabled = true, pressed) {
    return button(
      action,
      `${thumbnail(c)}<span><b>${cardName(c)}</b><small>${escape(c.rarity)} / ${escape(classes[c.classId])}${tail ? ' · ' + escape(tail) : ''}</small></span>`,
      { value: c.id, style: `list-card${c.isFoil ? ' foil-card' : ''}`, disabled: !enabled, pressed },
    )
  }
  function bagTile(card, selected, fresh) {
    const badge = fresh ? '<span class="bag-new" aria-hidden="true"></span>' : ''
    const breaks = card.breaks ?? 0
    const maxBreaks = card.maxBreaks ?? 5
    const stars = breakStars(breaks, maxBreaks)
    const print = button('pick-card',
      `<span class="tile-image">${thumbnail(card)}${badge}</span><strong class="bag-card-name"><span>${cardName(card)}</span></strong>
       <span class="bag-break" aria-hidden="true">${stars}</span>`, {
        value: card.id, style: `bag-print catalog-tile owned${card.isFoil ? ' foil-card' : ''}`,
        label: `${fresh ? '新收录，' : ''}检视 ${card.name}，突破 ${breaks} 次，上限 ${maxBreaks} 次`,
      })
    const heart = `<svg viewBox="0 0 13 12" shape-rendering="crispEdges" aria-hidden="true">
      <path fill="currentColor" fill-rule="evenodd" d="M1 1h4v1h1v1h1V2h1V1h4v1h1v4h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v-1H5v-1H4V9H3V8H2V7H1V6H0V2h1z M2 2v1H1v2h1v1h1v1h1v1h1v1h1v1h1V9h1V8h1V7h1V6h1V5h1V3h-1V2H9v1H8v1H5V3H4V2z"/>
      <path class="heart-fill" fill="currentColor" d="M2 2v1H1v2h1v1h1v1h1v1h1v1h1v1h1V9h1V8h1V7h1V6h1V5h1V3h-1V2H9v1H8v1H5V3H4V2z"/>
    </svg>`
    const toggle = button('favorite', heart, { value: card.id, style: 'favorite-heart', pressed: selected, label: '展台最爱 · ' + card.name })
    return `<div class="bag-card">${print}${toggle}</div>`
  }
  function catalogTile(c) {
    const available = c.available !== false
    const foil = c.owned && c.isFoil
    const visual = c.printVisible
      ? thumbnail(c)
      : '<i class="unknown-print" aria-hidden="true"></i>'
    const status = c.owned ? '' : `<span class="tile-cost">${c.redrawPending ? '重绘中' : available ? `合成 · ${escape(c.craftCost)} 闪粉` : '待发行'}</span>`
    return button(
      'pick-card',
      `<span class="tile-image">${visual}${c.printVisible ? '' : `<b>${escape(c.rarity)}</b><small>${escape(c.number)}</small>`}</span><strong>${cardName({ name: c.name, isFoil: foil })}</strong>${status}`,
      {
        value: c.id,
        style: `catalog-tile ${c.owned ? 'owned' : 'locked'}${foil ? ' foil-card' : ''}`,
        disabled: !available,
      },
    )
  }
  function skillCutIn(card, title, awakening) {
    const titleLength = Math.max(1, Array.from(String(title ?? '')).length)
    return `<div class="cutin-panel${awakening ? ' is-awakening' : ''}">
      <div class="cutin-portrait">${awakening ? '<canvas class="cutin-edge-dots" aria-hidden="true"></canvas>' : ''}</div>
      <div class="cutin-caption">
        <span>${awakening ? 'LAST STAND // 1V3 绝境觉醒' : cardName(card)}</span>
        <strong style="--cutin-title-length:${titleLength}">${escape(title)}</strong>
        ${awakening ? `<small>${escape(awakening.traits)}</small>` : ''}
      </div>
    </div>`
  }
  function burstEffect(battle) {
    const percent = battle.result?.burstPercent
    return percent == null ? '满 100 点时自动发动并清空能量，以全队平均攻击的 240% 打击目标。'
      : `满 100 点后，下一次可行动时自动释放，替代平 A 或主动技能。造成相当于全队平均攻击力 ${percent}% 的伤害，释放后能量归零。`
  }
  function burstHelp(lineage, battle) {
    const unlock = lineage === 'parallel' ? '编入同一角色的 3 种不同形态。'
      : lineages[lineage] ? `编入 3 张${lineages[lineage]}卡。`
        : '编入 3 张同谱系卡，或同一角色的 3 种不同形态。'
    const actionCharge = battle.result?.burstPercent == null ? '每次出手后 +20' : '常规出手结算后 +20'
    return `解锁｜在 3v3 车轮战中，${unlock}\n蓄能｜全队共用能量。${actionCharge}，受到直接伤害且存活 +15。\n发动｜${burstEffect(battle)} 发动者须有精力，双方仍在场。`
  }
  function energyMeters(battle, values) {
    if (!window.HoloStage.isTeamMode(battle.mode)) return ''
    return ['player', 'enemy'].map(side => {
      const { burst } = window.HoloStage.teamBonds(battle.fighters.filter(c => c.side === side))
      const label = side === 'player' ? '我方连携' : '对方连携'
      const value = escape(values[side] ?? 0)
      return `<div class="burst-energy" data-side="${side}"${burst ? '' : ' data-locked'}>
        <button type="button" class="log-skill" data-effect="${escape(burstHelp(burst, battle))}">${label}</button>
        ${burst ? `<progress aria-label="${label}能量" data-energy="${side}" max="100" value="${value}"></progress>
          <strong data-energy-count aria-hidden="true">${value}/100</strong>` : '<span class="burst-track" aria-hidden="true"></span><strong>未解锁</strong>'}
      </div>`
    }).join('')
  }
  function lineup(cards) {
    return `<ol class="lineup">${cards.map((c, i) => `<li><b>${setNo(i + 1)}</b><span class="lineup-member"><strong>${cardName(c)}</strong><small>${escape([c.rarity, classes[c.classId], lineages[c.lineage]].filter(Boolean).join(' · '))}</small></span>
      <div class="lineup-energy" data-heat="${escape(c.stamina)}"><small>${c.stamina === 0 ? '过热' : '精力'}</small>${formationStamina(c)}</div>
      ${c.stamina === 0 ? '<small class="lineup-heat-warning">过热 · 攻击和生命 −25%，技能封印</small>' : ''}</li>`).join('')}</ol>`
  }
  function lineupSeat(card, index, useTrackedPrint = false, formation = false) {
    const role = index ? `顺位 ${setNo(index + 1)}` : '队长'
    const art = card?.thumbnailUrl ? useTrackedPrint ? thumbnail(card)
      : `<img src="${escape(card.thumbnailUrl)}" alt="" loading="lazy" decoding="async">` : ''
    const readiness = card && staminaWarning(card.stamina)
    return `<span class="lineup-seat-art">${art}</span><span class="lineup-seat-copy">
      <small>${role}</small><strong>${card ? cardName(card) : '待选卡片'}</strong>
      ${card ? `<span class="lineup-seat-class">${escape(classes[card.classId] || '未知职阶')}</span>` : ''}
      ${card && !formation ? formationStamina(card) : card?.stamina === 0 ? `<span class="lineup-seat-stamina" data-heat="0"${readiness ? ` data-warning title="${escape(readiness)}"` : ''}>${escape('过热 0/' + card.maxStamina)}</span>` : ''}
    </span>`
  }
  function inspectAttributes(p) {
    const c = p.inspect
    const presentation = p.foilPresentation?.card?.id === c.id ? p.foilPresentation : null
    const breaks = c.breaks ?? 0
    const maxBreaks = c.maxBreaks ?? 5
    const winRate = c.winRate == null ? '—' : `${Math.round(c.winRate * 100)}%`
    return `<div class="inspect-details"><div class="inspect-meta">${nameplate(c)}
      <div class="inspect-break">突破 <span aria-hidden="true">${breakStars(breaks, maxBreaks)}</span><b>${breaks}/${maxBreaks}</b></div>
      </div>${cardStats(c, presentation)}${foilDetails(c, presentation)}${skill(c)}
      <div class="career"><span>胜率 <b>${winRate}</b></span><span>击杀 <b>${c.kills ?? 0}</b></span></div></div>`
  }
  function inspectActions(p) {
    const { inspect: card, foilPresentation, s } = p
    if (!card.owned && p.inspectSource?.kind !== 'catalog') return ''
    const locked = Boolean(foilPresentation)
    const cost = s.redrawCost
    const label = card.redrawPending ? '重绘中' : `重绘卡面，消耗 ${cost} 张赛场奖券`
    const currency = (icon, amount) =>
      `<span class="inspect-cost" aria-hidden="true">${img(icon, 'currency-icon--' + icon)}<b>${escape(amount)}</b></span>`
    const redraw = button('redraw', card.redrawPending ? '重绘中' : `重绘卡面 ${currency('ticket', cost)}`, {
      value: card.id, style: 'inspect-action', disabled: locked || card.redrawPending || s.wallet.tickets < cost, label, title: label,
    })
    if (!card.owned) return redraw + button('craft', `合成 ${currency('dust', card.craftCost)}`, {
      value: card.id, style: 'inspect-action', disabled: s.wallet.dust < card.craftCost,
      label: `合成卡牌，消耗 ${card.craftCost} 虹彩闪粉`,
    })
    const breakLabel = `界限突破一次，消耗 ${card.craftCost} 虹彩闪粉`
    const limitBreak = card.breaks < card.maxBreaks && card.craftCost > 0
      ? button('limit-break', `界限突破 ${currency('dust', card.craftCost)}`, {
        value: card.id, style: 'inspect-action', disabled: locked || s.wallet.dust < card.craftCost,
        label: breakLabel, title: breakLabel,
      })
      : ''
    if (card.isFoil || !(card.foilCost > 0)) return redraw + limitBreak
    const foilLabel = `升格闪卡，消耗 ${card.foilCost} 虹彩闪粉`
    return redraw + limitBreak + button('foil-upgrade', `升格闪卡 ${currency('dust', card.foilCost)}`, {
      value: card.id, style: 'inspect-action', disabled: locked || s.wallet.dust < card.foilCost,
      label: foilLabel, title: foilLabel,
    })
  }
  function revealAttributes(p) {
    const c = p.opened[p.activeRevealIndex]
    const presentation = p.foilPresentation?.card?.id === c.id ? p.foilPresentation : null
    const gain = {
      new: '首次收录',
      break: `界限突破 · ${c.breaks}/${c.maxBreaks ?? 5}`,
      dust: '满破转化',
    }
    const reward = !presentation && dustAward(c)
    const gainLabel = [gain[c.gain] || '已收录', reward, pendingPrint(c) && '显影中'].filter(Boolean).join(' · ')
    return `${nameplate(c)}<span class="gain">${escape(gainLabel)}</span>${cardStats(c, presentation)}${skill(c)}
      ${actionRow(button('inspect-reveal', '单卡检视 ↗', { value: p.activeRevealIndex, foilLock: !!p.foilPresentation }), pendingPrint(c) && button('stash', '放入显影槽', { value: c.id }))}`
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
  function stagedPack(p) {
    const id = p.v === 'result' ? (p.reward || p.battle.reward)?.pack?.id : p.v === 'packs' ? p.packId : null
    return id ? p.s.packs.find(pack => pack.id === id) : null
  }
  function page(p) {
    const { s, v, series, opened, revealedSlots, inspect, mode, battle } = p
    const team = s.team.map((id) => s.cards.find((c) => c.id === id)).filter(Boolean)
    const pack = stagedPack(p)
    const toOpen = Math.min(s.packs.length, s.openBatchLimit ?? 5)
    const make = (title, tag, mark, body, command, isFoil) => ({
      heading: cardName({ name: title, isFoil }), tag, mark, body, command,
    })
    if (v === 'packs') {
      const id = pack?.seriesId || series
      const stockHeading = pack
        ? `<div class="pack-count">
            <span>待拆 <b>${s.packs.length}</b> 包</span>
            <strong>${toOpen === s.packs.length ? '本次全开' : `本次开 ${toOpen} 包`}</strong>
          </div>
          <div class="series-feature"><h2>${seriesNames[id - 1]}</h2><small>SERIES ${seriesNumber(id)} / ${pack.kind === 'starter' ? '入馆赠包' : '卡包'}</small></div>`
        : '<h2>暂无待拆卡包</h2>'
      const hint = pack
        ? '点包身检视，横拖或轻点黄封条拆包。'
        : s.hasResidents ? '打一场对决赢取卡包，或用奖券到陈列架选购。' : noResidents
      const mobileEmpty = !pack && p.phonePortrait
      const emptyPackActions = mobileEmpty && s.hasResidents
        ? `<div class="pack-get-actions">${primary('arena', '去竞技场')}${button('shop', '<span>去商店</span><i class="chevrons" aria-hidden="true"></i>', { style: 'plain pack-shop-action' })}</div>`
        : ''
      return make(
        '嘶啦！闪卡对决',
        'BOOSTER / 拆包台',
        'OPEN!',
        `${stockHeading}${description(hint)}${emptyPackActions}`,
        pack
          ? ''
          : !s.hasResidents ? primary('exit', '返回游戏馆')
            : mobileEmpty ? '' : primary(s.cards.length ? 'arena' : 'shop', s.cards.length ? '前往竞技场' : '前往陈列架'),
      )
    }
    if (v === 'binder') {
      return make(
        '卡牌册', 'PRISM / COLLECTION', 'ARCHIVE',
        s.cards.length ? '' : description(s.hasResidents ? '拆开第一包，即可开始陈列。' : noResidents),
        s.cards.length ? (p.compact ? carouselControls(p) : '') + primary('team', '调整编队')
          : s.hasResidents ? primary('packs', '拆开首包') : primary('exit', '返回游戏馆'),
      )
    }
    if (v === 'shop') {
      const selected = s.series.find(item => item.id === series) || s.series[0]
      if (!selected) return make('卡包陈列架', 'SERIES', 'SHOP', description('请先招募角色，系统会发行两套系列。'), '')
      const retry = p.purchaseRetries.has(selected.id)
      const target = s.collectingSeriesId === selected.id
      return make('卡包陈列架', 'SERIES / ' + seriesNumber(selected.id), 'SHOP',
        `${band((selected.origin === 'system' ? '系统发行' : '自定义') + ' · ' + selected.size + ' 张', escape(selected.name))}
        <div class="price-tag"><i class="barcode" aria-hidden="true"></i><b>${selected.price} <small>奖券 / 包</small></b></div>
        ${stats([['收集', selected.owned], ['未拆', s.packs.filter(x => x.seriesId === selected.id).length]])}
        <div class="shop-series-tools">${button('series-target', target ? '✓ 正在收集' : '设为收集目标', { value: selected.id, disabled: target })}
        ${button('series-catalog', '图鉴', { value: selected.id })}
        ${selected.origin === 'custom' ? '<button class="plain" data-series-action="edit-cover">封面</button>' : ''}</div>`,
        primary('buy', retry ? '重试购买' : `购入 · ${selected.price}`, {
          currencyIcon: retry ? undefined : 'ticket',
          label: retry ? undefined : `购入，消耗 ${selected.price} 张赛场奖券`,
          disabled: !retry && (!s.hasResidents || s.wallet.tickets < selected.price),
        }))
    }
    if (v === 'reveal') {
      const c = opened[p.activeRevealIndex]
      if (!c)
        return make(
          `${opened.length} 张待揭晓`,
          'REVEAL / 新卡开封',
          'FLIP',
          opened.length === 1 ? '' : description(p.compact ? '点卡片揭晓下一张。' : '点一张卡背翻开，或按住鼠标划过多张。'),
          '',
        )
      const presentation = p.foilPresentation?.card?.id === c.id ? p.foilPresentation : null
      const next = revealedSlots.length === opened.length && toOpen
        ? primary('open-another', `再开 ${toOpen} 包`, { disabled: Boolean(p.foilPresentation) }) : ''
      return make(
        c.name,
        `REVEAL / ${setNo(p.compact ? p.activeRevealIndex + 1 : revealedSlots.length)} OF ${setNo(opened.length)}`,
        'FLIP',
        p.compact ? '' : revealAttributes(p),
        p.compact && !p.foilPresentation ? next + button('attributes', '属性', { label: '查看属性' }) : next,
        visibleFoil(c, presentation),
      )
    }
    if (v === 'inspect') {
      const c = inspect
      const presentation = p.foilPresentation?.card?.id === c.id ? p.foilPresentation : null
      const stash = c.owned && pendingPrint(c) && button('stash', '收入显影槽', { value: c.id })
      const duel = presentation || !c.owned ? '' : primary('inspect-duel', '开一把！', {
        value: c.id,
        disabled: !!s.activeBattle || !s.hasResidents,
        title: s.activeBattle ? '请先完成当前对战' : !s.hasResidents ? noResidents : '用这张卡进行 1V1 单挑',
      })
      return { ...make(
        c.name,
        `CARD DETAIL / SERIES ${seriesNumber(c.seriesId)}`,
        'PRINT',
        p.compact ? '' : inspectAttributes(p) + (stash ? actionRow(stash) : ''),
        p.compact ? duel + button('attributes', '属性', { label: '查看属性' }) : '',
        visibleFoil(c, presentation),
      ), panelAction: p.compact ? '' : duel }
    }
    if (v === 'arena') {
      const lineupHint = s.hasResidents ? '拆开卡包后即可编队。' : noResidents
      const grouped = window.HoloStage.isTeamMode(mode)
      const participants = team.slice(0, grouped ? 3 : 1)
      const compact = p.phonePortrait
      const edit = (s.cards.length || s.hasResidents) && button(s.cards.length ? 'team' : 'packs', s.cards.length ? '调整编队' : '去拆卡包')
      const replay = !s.activeBattle && s.lastBattle ? button('replay', '回看战报') : ''
      const hint = (!team.length || !s.hasResidents) ? description(lineupHint) : ''
      const bonds = grouped ? bondSummary(participants, { compact }) : ''
      const rewards = s.season.rewards
      const streakReward = rewards ? arenaStreakReward(s.wallet.streak ?? 0, rewards) : ''
      const ready = compact ? `<section class="arena-ready">
        <div class="arena-ready-actions">${edit || ''}${bonds}${button('arena-info', '风向与奖励 ↗')}</div>
        <ol class="arena-lineup" data-size="${grouped ? 3 : 1}">${Array.from({ length: grouped ? 3 : 1 }, (_, i) =>
          `<li>${lineupSeat(participants[i], i)}</li>`).join('')}</ol>
        ${hint}${streakReward}
      </section>` : `<section class="arena-ready">
        <div class="arena-ready-head"><h2>出战编队</h2><div class="arena-ready-actions">${edit || ''}${replay}</div></div>
        ${hint}${participants.length ? lineup(participants) : ''}${bonds}
         ${streakReward}${trendMission(s.season, s.activeBattle, true, mode, participants)}</section>`
      return make(
        '名字竞技场',
        'MATCH / 出战准备',
        'DUEL',
        ready,
        s.activeBattle
          ? primary('resume-battle', '接续对战')
          : battleButton('start', '开始对战', participants, { disabled: !s.hasResidents || team.length < (grouped ? 3 : 1) }),
      )
    }
    if (v === 'fight') {
      const speed = button('speed', `${p.speed}× 速度`)
      const skip = p.phonePortrait ? button('skip', '瞬结') : primary('skip', '瞬结')
      return make(
        battleTitle(battle),
        'LIVE / 名字竞技场',
        'CLASH',
        `<div class="live-head"><h2>战报</h2><span><b id="round-num">${setNo(p.step)}</b> / ${setNo(battle.events.length)}</span>${p.compact ? '' : speed}</div>
         <div id="combat-log" role="log" aria-label="战斗记录" aria-live="off" tabindex="0"></div>`,
        p.compact ? button('battle-report', '战报') + speed + skip : skip,
      )
    }
    const r = battle.result,
      reward = battle.reward || p.reward
    const resultTitle = battle.mode === 'royale' && battle.fighters.length === 5 && r.rank >= 1 && r.rank <= 5
      ? `第 ${r.rank} 名`
      : r.won ? '胜利！' : '惜败'
    const loot = reward?.pack
    const rematchCards = battle.fighters.filter(card => card.side === 'player')
      .map(fighter => s.cards.find(card => card.id === fighter.id)).filter(Boolean)
    const staminaRows = rematchCards.map(card => {
      if (!Number.isFinite(card.stamina) || !Number.isFinite(card.maxStamina)) return ''
      return `<div class="result-stamina"><b>${cardName(card)}</b>${stamina(card, { compact: true })}</div>`
    }).join('')
    const overheated = rematchCards.some(card => card.stamina === 0)
    const streakGain = reward?.streakTickets ? `（含连胜 +${escape(reward.streakTickets)}）` : ''
    const gains = []
    if (reward?.tickets) gains.push(`奖券 <b>+${escape(reward.tickets)}</b>${streakGain}`)
    if (reward?.dust) gains.push(`闪粉 <b>+${escape(reward.dust)}</b>`)
    const packCount = Number(Boolean(loot)) + (reward?.extraPacks?.length ?? 0)
    if (packCount) gains.push(`卡包 <b>×${escape(packCount)}</b>`)
    const openedLoot = loot && (s.lastOpen?.packIds ?? [s.lastOpen?.packId]).includes(loot.id)
    const lootAction = pack ? primary('loot', toOpen === 1 ? '拆开战利包' : `开启 ${toOpen} 包`) : openedLoot ? primary('loot', '查看已拆卡牌') : ''
    const again = battleButton('rematch', '再来一场', rematchCards, { secondary: !!lootAction })
    // Phone results keep rewards and the next match's readiness ahead of optional battle detail.
    if (p.phonePortrait) {
      const readiness = rematchCards.map(card => {
        if (!Number.isFinite(card.stamina) || !Number.isFinite(card.maxStamina)) return ''
        return `<li><strong>${cardName(card)}</strong><span data-heat="${escape(card.stamina)}">${card.stamina === 0 ? '过热' : '精力'} <b>${escape(card.stamina)}/${escape(card.maxStamina)}</b></span></li>`
      }).join('')
      return make(
        resultTitle, `RESULT / ${battleTitle(battle)}`, r.won ? 'WIN' : 'END',
        `<div class="phone-result">
          <div class="result-gains" aria-label="本场收益">${gains.map(gain => `<span>${gain}</span>`).join('')}</div>
          <div class="result-ready-row"><details class="result-details"${overheated ? ' data-overheated' : ''}><summary>出战精力<span>${overheated ? '有卡过热' : rematchCards.map(card => `${card.stamina}/${card.maxStamina}`).join(' · ')}</span></summary>
            <div><ul class="result-readiness">${readiness}</ul>${overheated ? '<p class="result-heat-warning">过热卡继续出战：攻血 −25%，技能封印。</p>' : ''}</div>
          </details>${s.hasResidents ? button('swap-rematch', '换卡再战') : ''}</div>
        </div>`,
        (s.hasResidents ? again : '') + lootAction,
      )
    }
    return make(
      resultTitle,
      `RESULT / ${battleTitle(battle)}`,
      r.won ? 'WIN' : 'END',
      `${r.won ? img('seal', 'winner-seal', '胜者印章') : ''}${band('WINNER', r.winner)}<p class="match-line">败者　${escape(r.loser || '—')}</p>
       <div class="gain" aria-label="本场收益">${gains.map(gain => `<span>${gain}</span>`).join('')}</div>
       <section class="result-rotation"><header><h3>出战角色<small>剩余精力</small></h3>${s.hasResidents ? button('swap-rematch', '换卡再战') : ''}</header><div>${staminaRows}</div>${overheated ? '<p class="result-heat-warning">过热卡继续出战：攻血 −25%，技能封印。</p>' : ''}</section>`,
      (s.hasResidents ? again : '') + lootAction,
    )
  }
  function revealResult(card, compact = false) {
    if (!card) return ''
    const breakthrough = card.didLimitBreak
    const foil = card.drawnIsFoil && !card.didFoilUpgrade
    const conversion = card.gain === 'dust'
    const reward = dustAward(card, compact)
    const short = compact && foil && (breakthrough || conversion)
    const marks = []
    if (conversion) marks.push(`<b class="dust-result">${short ? '转化' : '满破转化'}</b>`)
    if (breakthrough) {
      const text = card.isMaxBreakNow ? (short ? '满破' : '满破达成') : (short ? '突破' : '界限突破')
      marks.push(`<b class="break-result">${text}</b>`)
    }
    if (foil) {
      const text = reward ? (short ? '重复' : '闪卡重复') : (short ? '闪卡' : '抽中闪卡')
      marks.push(`<b class="foil-result">${text}</b>`)
    }
    if (!marks.length && !reward) return ''
    return `<span class="reveal-result"><span class="reveal-result-marks">${marks.join('')}</span>${reward ? `<strong class="reveal-reward">${escape(reward)}</strong>` : ''}</span>`
  }
  function stageTools(p) {
    if (p.v === 'binder') {
      if (p.compact) return ''
      return `<div class="exhibit-links" aria-label="巡展卡片">${p.exhibitIds.map(id => button('pick-card', escape(p.s.cards.find(c => c.id === id)?.name || ''), {value:id})).join('')}</div>`

    }
    if (p.v === 'reveal') {
      const numbers=p.opened.map((card,i)=>{
        const open=p.revealedSlots.includes(i)
        const settled=open && !p.foilPresentation?.pendingSlots.has(i)
        const fresh=open && window.HoloStage.isNewReveal(card) &&
          (settled || p.foilPresentation.newSlots.has(i))
        const title = open ? [fresh && '首次收录', card.name, settled && card.gain === 'dust' && '满破转化',
          settled && dustAward(card)].filter(Boolean).join(' · ') : '待揭晓'
        const number=setNo(i+1)
        const heading='<span>'+number+(fresh ? '<span class="new-slot-mark">NEW!</span>' : '')+'</span>'
        return button('inspect-reveal',heading+(settled ? revealResult(card,true) : ''),{value:i,disabled:!open,foilLock:!!p.foilPresentation && open,
          pressed:i===p.activeRevealIndex,title})
      })
      return `<div class="turn-count">${numbers.join('')}</div>`
    }
    if (p.v === 'inspect') {
      const result = !p.foilPresentation && revealResult(p.inspectResult)
      if (result) return result
    }
    if (p.v === 'fight') {
      const slots = p.battleSlots
      const anchored = slots.length > 2 || p.phonePortrait
      const cardMask = id => `<svg class="health-masks" width="0" height="0" aria-hidden="true">
        <mask id="${id}" maskContentUnits="objectBoundingBox">
          <rect width="1" height="1" fill="white"/><path fill="black"/>
        </mask>
      </svg>`
      const bars = slots.map(({ f }, i) => {
        const breaks = f.breaks ?? 0
        const nameLabel = `${f.name}${f.isFoil ? '，闪卡' : ''}，突破 ${breaks} 阶`
        return `<div class="fighter-health" data-fighter="${escape(f.key)}" data-side="${escape(f.side)}"
          role="meter" aria-label="${escape(nameLabel + '，生命值')}" aria-valuemin="0" aria-valuemax="${escape(f.hp)}" aria-valuenow="${escape(f.hp)}">
          <div class="health-heading"><span class="health-title" title="${escape(nameLabel)}">
            <b class="health-name">${cardName(f, { showMark: false })}</b>
            ${f.isFoil ? foilNameMark : ''}
            ${breaks ? `<span class="health-breaks" aria-hidden="true">${breakStars(breaks)}</span><span class="health-break-count" aria-hidden="true">${escape(breaks)}破</span>` : ''}
          </span><span class="health-role"></span><button type="button" class="awakening-badge log-skill" hidden></button><span class="health-delta"></span></div>
          <span class="health-track"><i class="health-trail"></i><i></i><i class="shield-track"></i></span>
          <span class="health-count"><b class="health-shield"></b><strong>${escape(f.hp)}</strong><span class="health-max"> / ${escape(f.hp)}</span></span>
          ${anchored ? cardMask('fighter-health-mask-' + i) : ''}</div>`
      })
      return `<div id="matchup"><b></b><span></span>${p.compact ? '' : cardMask('matchup-mask')}</div>`
        + `<div id="fight-health" class="${anchored ? 'card-health-layer' : ''}">${bars.join('')}</div>`
        + '<div id="impact" aria-hidden="true"><small></small><strong></strong>'
        + '<div class="impact-echo" hidden><small>奥术回响</small><strong></strong></div>'
        + '<div class="impact-marks"></div></div>'
    }
    return ''
  }
  const trophyGrades = [
    { fill: '#f6f8fb', line: '#8d98ac' },
    { fill: '#6aa8ff', line: '#1d4fc0' },
    { fill: '#b98cff', line: '#5a2ac0' },
    { fill: '#ffb347', line: '#c96a08' },
    { fill: '#ffffff', line: '#8a63d2' },
  ]
  const achievementCategories = [
    { id: 'all', label: '全部' },
    { id: 'ready', label: '待领取' },
    { id: 'pack', label: '拆包与欧非' },
    { id: 'collection', label: '收集与养成' },
    { id: 'arena', label: '竞技场征战' },
    { id: 'tactics', label: '奇招与秘闻' },
    { id: 'done', label: '已达成' },
  ]
  function rewardSummaryParts(reward) {
    if (!reward) return []
    const parts = []
    if (reward.tickets > 0) parts.push(['奖券', `+${reward.tickets}`])
    if (reward.dust > 0) parts.push(['闪粉', `+${reward.dust}`])
    if (reward.packs?.length) parts.push(['卡包', `×${reward.packs.length}`])
    return parts
  }
  function rewardSummaryText(reward) {
    return rewardSummaryParts(reward).map(([label, amount]) => `${label} ${amount}`).join(' · ')
  }
  function rewardChips(reward) {
    if (!reward) return ''
    const chips = []
    if (reward.tickets > 0) {
      chips.push(`<span class="ach-reward-chip">${img('ticket', 'currency-icon--ticket')}<b>+${escape(reward.tickets)}</b></span>`)
    }
    if (reward.dust > 0) {
      chips.push(`<span class="ach-reward-chip">${img('dust', 'currency-icon--dust')}<b>+${escape(reward.dust)}</b></span>`)
    }
    if (reward.packs?.length) chips.push(`<span class="ach-reward-chip is-pack">卡包 ×${escape(reward.packs.length)}</span>`)
    return chips.length ? `<span class="ach-reward-chips">${chips.join('')}</span>` : ''
  }
  function claimResultItemsHtml(claimed) {
    if (!claimed) return ''
    const items = []
    if (claimed.tickets > 0) {
      items.push(`<div class="claim-item">${img('ticket', 'currency-icon--ticket')}<span>赛场奖券</span><strong>+${escape(claimed.tickets)}</strong></div>`)
    }
    if (claimed.dust > 0) {
      items.push(`<div class="claim-item">${img('dust', 'currency-icon--dust')}<span>虹彩闪粉</span><strong>+${escape(claimed.dust)}</strong></div>`)
    }
    if (claimed.packs?.length) {
      items.push(`<div class="claim-item is-pack"><img src="${escape(cover(claimed.packs[0].seriesId))}" alt=""><span>卡包</span><strong>×${escape(claimed.packs.length)}</strong></div>`)
    }
    return items.join('')
  }
  function claimAchievementRowsHtml(entries) {
    const interval = entries.length > 1 ? Math.min(80, 1200 / (entries.length - 1)) : 0
    return entries.map((item, index) => `<li class="claim-achievement" style="--claim-delay:${Math.round(index * interval)}ms">
      ${cupIcon(item.grade)}<div><strong>${escape(item.name)}</strong><p>${escape(item.goal)}</p></div>
      <span class="claim-achievement-tier">${item.totalSteps > 1 ? `${escape(item.level)} / ${escape(item.totalSteps)}` : '达成'}<i aria-hidden="true">✓</i></span>
    </li>`).join('')
  }
  let cupSeq = 0
  function cupIcon(grade) {
    const unlocked = grade >= 0
    const g = unlocked ? Math.min(grade, trophyGrades.length - 1) : 0
    const rainbow = unlocked && g === 4
    const id = 'ach-cup-' + (++cupSeq)
    const spec = trophyGrades[g]
    const fill = !unlocked ? '#36304f' : rainbow ? `url(#${id})` : spec.fill
    const line = !unlocked ? '#726a90' : rainbow ? '#8a63d2' : spec.line
    const defs = rainbow
      ? `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0" spreadMethod="repeat">${['#ff3d7f', '#ff9f0a', '#f5c400', '#18c98f', '#2f9bff', '#a855f7', '#ff3d7f']
        .map((c, i) => `<stop offset="${(i / 6).toFixed(3)}" stop-color="${c}"/>`).join('')}<animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="-1 0" dur="2.6s" repeatCount="indefinite"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="0"><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".46" stop-color="#fff" stop-opacity=".75"/><stop offset=".52" stop-color="#fff" stop-opacity=".28"/><stop offset=".66" stop-color="#fff" stop-opacity="0"/><animateTransform attributeName="gradientTransform" type="translate" values="-1 0;1.2 0;1.2 0" keyTimes="0;.6;1" dur="2.6s" repeatCount="indefinite"/></linearGradient></defs>`
      : ''
    const bowl = 'M9 5h14v7a7 7 0 0 1-14 0z'
    const base = 'M11.2 23h9.6a1.2 1.2 0 0 1 1.2 1.2v1.2a1.2 1.2 0 0 1-1.2 1.2h-9.6a1.2 1.2 0 0 1-1.2-1.2v-1.2a1.2 1.2 0 0 1 1.2-1.2z'
    const shine = rainbow ? `<path d="${bowl}" fill="url(#${id}s)"/><path d="${base}" fill="url(#${id}s)"/>` : ''
    return `<svg class="ach-cup${rainbow ? ' is-rainbow' : ''}" viewBox="0 0 32 32" aria-hidden="true">${defs}<path d="M9 7H5.5c0 4 1.6 6.4 4.6 6.9M23 7h3.5c0 4-1.6 6.4-4.6 6.9" fill="none" stroke="${line}" stroke-width="2" stroke-linecap="round"/><path d="${bowl}" fill="${fill}" stroke="${line}" stroke-width="1"/><path d="M14.2 18.5h3.6l.7 4.5h-5z" fill="${line}"/><path d="${base}" fill="${fill}" stroke="${line}" stroke-width="1"/>${shine}<path d="M12 7.5V12a4 4 0 0 0 1.6 3.2" fill="none" stroke="#ffffffb8" stroke-width="1.4" stroke-linecap="round"/></svg>`
  }
  function achievementBannerHtml(item) {
    const grade = Math.max(0, Math.min(4, item.grade ?? 0))
    const stepTag = item.totalLevels > 1 ? ` · ${item.level + 1}/${item.totalLevels}` : ''
    const rewards = rewardSummaryParts(item.reward)
    const rewardHtml = rewardChips(item.reward)
    return `
      <span class="ab-stub">${cupIcon(grade)}</span>
      <span class="ab-body${rewards.length > 1 ? ' ab-body--multiple' : ''}">
        <small class="ab-status">成就解锁${escape(stepTag)}</small>
        <b class="ab-title">${escape(item.name)}</b>
        <span class="ab-goal">${escape(item.goal)}</span>
        ${rewardHtml ? `<span class="ab-reward">${rewardHtml}</span>` : ''}
        <span class="ab-go" aria-hidden="true">↗</span>
      </span>`
  }
  function achievementsSheet(achievements, filter = 'all') {
    if (!achievements?.tracks) return '<p class="copy" role="status">正在加载成就数据…</p>'
    const {
      unlockedCount, totalCount, masteredCount, trackCount,
      claimableCount = 0, claimableSummary = null, tracks,
    } = achievements
    const overallPct = totalCount ? Math.round((unlockedCount / totalCount) * 100) : 0
    const countFor = id => id === 'all' ? tracks.length
      : id === 'ready' ? tracks.filter(t => t.claimable).length
      : id === 'done' ? tracks.filter(t => t.done).length
      : tracks.filter(t => t.category === id).length
    const visible = tracks.filter(t => filter === 'all' ? true
      : filter === 'ready' ? t.claimable
      : filter === 'done' ? t.done
      : t.category === filter)
    const claimAllBar = claimableCount > 0
      ? `<div class="ach-claim-bar"><div class="ach-claim-info"><strong>待领取 ${escape(claimableCount)} 项奖励</strong>${rewardChips(claimableSummary)}</div>${button('claim-all-achievements', '一键领取', { style: 'ach-claim-all tcg-foil-edge' })}</div>`
      : ''
    const tabs = achievementCategories.map(cat =>
      button('achievement-tab', `<span>${escape(cat.label)} <b>${countFor(cat.id)}</b></span>`, {
        value: cat.id, style: 'plain tcg-foil-edge', pressed: filter === cat.id,
      }),
    ).join('')
    const rows = visible.length
      ? visible.map((t, idx) => {
        const displayGrade = t.currentGrade >= 0 ? t.currentGrade : -1
        const stepTag = t.totalSteps > 1 ? `<span class="ach-step-tag">(${escape(t.reached)}/${escape(t.totalSteps)})</span>` : ''
        const bar = t.done ? '' : `<div class="ach-bar" data-target-grade="${t.targetGrade}"><i style="width:${Math.round(t.ratio * 100)}%"></i></div>`
        const rewardRow = t.claimable
          ? `<div class="ach-next-reward is-claimable"><span>待领奖励</span>${rewardChips(t.claimableReward)}</div>`
          : !t.done && t.nextReward
            ? `<div class="ach-next-reward"><span>目标奖励</span>${rewardChips(t.nextReward)}</div>`
            : ''
        const right = t.claimable
          ? button('claim-achievement', `领取${t.claimableCount > 1 ? ` ×${t.claimableCount}` : ''}`, { value: t.id, style: 'ach-claim-btn tcg-foil-edge' })
          : t.done
            ? '<span class="ach-max-tag">已达成</span>'
            : t.target > 1
              ? `<span class="ach-num"><b>${escape(t.value)}</b> / ${escape(t.target)}</span>`
              : '<span class="ach-num is-pending">未达成</span>'
        return `<div class="ach-row${t.claimable ? ' is-ready' : ''}${t.done ? ' is-done' : ''}${t.reached === 0 ? ' is-none' : ''}" data-grade="${displayGrade}" style="--ach-i:${Math.min(idx, 18)}">
          ${cupIcon(t.currentGrade)}
          <div class="ach-main">
            <div class="ach-head"><b>${escape(t.name)}</b>${stepTag}</div>
            <p class="ach-goal">${escape(t.goal)}</p>
            ${rewardRow}
            ${bar}
          </div>
          ${right}
        </div>`
      }).join('')
      : `<p class="copy ach-empty">${filter === 'ready' ? '当前没有待领取的成就奖励。' : '该分类下暂未解锁成就，去拆几包或打一场对决吧！'}</p>`
    return `<div class="ach-summary">
        <div class="ach-summary-main">
          <div class="ach-counter"><strong><b>${escape(unlockedCount)}</b><i>/</i>${escape(totalCount)}</strong><span>奖杯 · 完成 ${escape(masteredCount)} / ${escape(trackCount)} 项成就</span></div>
        </div>
        <div class="ach-overall-bar" aria-label="总成就进度 ${overallPct}%"><i style="width:${overallPct}%"></i></div>
        ${claimAllBar}
      </div>
      <div class="ach-tabs" role="group" aria-label="成就分类">${tabs}</div>
      <div class="ach-list">${rows}</div>`
  }
  window.HoloViews = {
    arenaRewardRules,
    pendingPrint,
    escape,
    formatSkillEffect,
    seriesInk,
    seriesNames, configureSeries,
    setNo,
    sections,
    modes,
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
    cardName,
    lineupSeat,
    foilCount,
    formationHeading,
    foilFilter,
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
  }
})()
