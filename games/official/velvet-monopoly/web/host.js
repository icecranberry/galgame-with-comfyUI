/* The host injects LinSheGameSDK before this classic script. Direct previews
   keep a separate, browser-local game and never spend model or image credits. */
;(() => {
  'use strict'
  const sdk = window.LinSheGameSDK
  sdk?.on('velvet-insets', (values) => {
    const sides = ['top', 'right', 'bottom', 'left']
    if (!Array.isArray(values) || values.length !== sides.length ||
        !values.every((value) => Number.isFinite(value) && value >= 0)) return
    sides.forEach((side, i) => document.documentElement.style.setProperty('--safe-' + side, values[i] + 'px'))
  })
  const localKey = 'linshe.velvet.local.v1'
  const gameKey = 'local-'
  const versions = new Map()
  const writes = new Map()
  const uuid = () =>
    globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2)
  const isLocal = (id) => typeof id === 'string' && id.startsWith(gameKey)
  let volatileSaves = []
  let memoryOnly = false
  let connected = Boolean(sdk) && window.parent !== window

  async function call(path, body = {}) {
    await sdk.ready
    return sdk.ext.request('/' + path, { method: 'POST', body })
  }
  function localRead() {
    if (memoryOnly) return volatileSaves
    try {
      const data = JSON.parse(window.localStorage.getItem(localKey))
      // Early previews stored one game directly under this key.
      return Array.isArray(data) ? data : data?.sessionId ? [data] : []
    } catch {
      return volatileSaves
    }
  }
  function localWrite(value) {
    volatileSaves = [value, ...localRead().filter((item) => item.sessionId !== value.sessionId)]
    try {
      window.localStorage.setItem(localKey, JSON.stringify(volatileSaves))
    } catch {
      memoryOnly = true /* Opaque sandboxes only retain this tab's games. */
    }
  }
  function track(item) {
    if (item?.sessionId) versions.set(item.sessionId, item.turnVersion || 0)
    return item
  }

  async function roster() {
    const offline = {
      connected: false,
      player: { name: '你', portrait: '', avatar: '', expressions: [] },
      characters: [],
      townCoins: null,
    }
    if (!connected) return offline
    try {
      return { connected: true, ...(await call('roster')) }
    } catch (error) {
      connected = false
      return { ...offline, reason: error.message }
    }
  }

  async function open(seats) {
    const guests = seats.map((g) =>
      typeof g === 'string'
        ? { name: g }
        : { name: g.name, description: g.persona || g.description || g.detail || '' },
    )
    if (guests.length !== 3 || new Set(guests.map((g) => g.name)).size !== 3)
      throw new Error('请选择三位不同的来客')
    if (connected) return track(await call('open', { sessionId: uuid(), guests }))
    const item = {
      sessionId: gameKey + uuid(),
      source: 'local',
      reason: '本地牌谱',
      aiProfiles: null,
      boardThemes: null,
      player: { name: '你' },
      guests: seats.map((g) => (typeof g === 'string' ? { name: g } : g)),
      gameState: null,
      turnVersion: 0,
    }
    localWrite(item)
    return track(item)
  }

  async function resume() {
    if (connected) return track(await call('resume'))
    const available = localRead().filter(
      (item) => item.gameState && item.gameState.version >= 2 && item.gameState.tiles?.length === 28,
    )
    const saved = available.find((item) => item.gameState.phase !== 'finale') || available[0]
    return saved ? track({ ...saved, ended: saved.gameState.phase === 'finale' }) : null
  }
  async function wardrobe(sessionId) {
    if (isLocal(sessionId) || !connected) return null
    try {
      return await call('wardrobe', { sessionId })
    } catch {
      return null
    }
  }
  function retryStanding(sessionId, name, level) {
    return call('wardrobe-retry', { sessionId, name, level })
  }

  function save(sessionId, gameState) {
    // Snapshot at invocation. Click bursts can enqueue several moves before the
    // first acknowledgement; preserve that order and share the confirmed version.
    const snapshot = JSON.parse(JSON.stringify(gameState))
    if (isLocal(sessionId)) {
      const saved = localRead().find((item) => item.sessionId === sessionId)
      if (!saved || saved.turnVersion !== versions.get(sessionId))
        return Promise.reject(new Error('本局已在另一个窗口更新，请回大厅重新载入'))
      localWrite({ ...saved, gameState: snapshot, turnVersion: saved.turnVersion + 1 })
      versions.set(sessionId, saved.turnVersion + 1)
      return Promise.resolve()
    }
    const active = (writes.get(sessionId) || Promise.resolve())
      .catch(() => {})
      .then(async () => {
        const result = await call('save', {
          sessionId,
          gameState: snapshot,
          turnVersion: versions.get(sessionId) || 0,
        })
        versions.set(sessionId, result.turnVersion)
      })
    writes.set(sessionId, active)
    active
      .finally(() => {
        if (writes.get(sessionId) === active) writes.delete(sessionId)
      })
      .catch(() => {})
    return active
  }

  const localDialogue = (input) => {
    const n = input.name || '来客'
    const phrase = String(input.offer || '')
      .trim()
      .slice(0, 48)
    const attire = input.attireLevel ?? 4
    const shame = input.shame ?? 0
    const priorOffer = input.history?.findLast((entry) => entry.speaker !== n)?.dialogue
    const follow = priorOffer ? '刚才谈的是「' + priorOffer.slice(0, 28) + '」，现在换这条？' : ''
    const line = input.accepted === false
      ? follow + '这笔账我可没点头。把条件写清楚，再把契纸递过来。'
      : input.role === '房主'
        ? follow + `「${phrase}」，我记下了。等你的印落在这儿，我就划掉这笔租金。`
        : follow + (attire <= 1 || shame >= 65
          ? `「${phrase}」……好。你把账本拿近些，我想亲眼看着你划掉那一行。`
          : `「${phrase}」？成交。这张签过字的契纸，我要留一份。`)
    return {
      source: 'local',
      emotion: shame >= 35 || attire <= 2 ? 'shy' : 'normal',
      narration: input.reaction || `${n}指尖微颤地按在契纸边缘，肩头微沉，视线落回你手边的筹码上。`,
      dialogue: line,
      suggestedReplies: ['用一张双人合照抵租', '请替我扣上丝绒项圈'],
    }
  }
  // 玩家仍可结账或继续回合。模型超时只影响当次演出或判词。
  async function dialogueCall(path, sessionId, body, fallback, timeout = 15000) {
    if (isLocal(sessionId)) return fallback()
    let timer
    try {
      const request = async () => {
        await writes.get(sessionId)
        return call(path, { ...body, sessionId })
      }
      return await Promise.race([request(), new Promise((resolve) => {
        timer = setTimeout(() => resolve(fallback()), timeout)
      })])
    } catch {
      return fallback()
    } finally {
      clearTimeout(timer)
    }
  }
  async function negotiate(sessionId, input) {
    return dialogueCall('negotiate', sessionId, input, () => localDialogue(input))
  }
  function appraise(sessionId, input) {
    return dialogueCall('appraise', sessionId, input, () => null, 10000)
  }
  function fulfill(sessionId, input) {
    return dialogueCall('fulfill', sessionId, input, () => null)
  }
  async function finale(sessionId, input) {
    const fallback = {
      source: 'local',
      emotion: 'normal',
      narration: '最后一枚筹码落定。喷泉边的彩旗迎风扬起，冠军收起了金边地契。',
      dialogue: '地契和筹码都已点清。今晚的冠军是' + input.name + '，来留张纪念照吧。',
      suggestedReplies: ['留下终局纪念照'],
    }
    if (isLocal(sessionId)) return fallback
    try {
      await writes.get(sessionId)
      return await call('finale', { ...input, sessionId })
    } catch (error) {
      return { ...fallback, reason: error.message }
    }
  }
  async function finaleSettle(sessionId, input) {
    if (!isLocal(sessionId)) {
      await writes.get(sessionId)
      return call('finale-settle', { ...input, sessionId })
    }
    const saved = localRead().find((entry) => entry.sessionId === sessionId)
    const ranking = saved?.gameState?.ranking
    if (saved?.gameState?.phase !== 'finale' || ranking[0]?.player !== 0 || !ranking.slice(1).some((r) => r.name === input.targetName))
      throw new Error('仅玩家冠军可向本局其他席位提出清算')
    const history = saved.finaleTalks || []
    const count = history.filter((entry) => entry.targetName === input.targetName).length
    if (count >= 8) throw new Error(input.targetName + ' 的 8 轮清算已结束')
    if (input.round !== count + 1) throw new Error('清算记录已更新，请重新载入本局')
    const t = input.targetName || '败者'
    const demand = String(input.text || '').trim().slice(0, 48)
    const attire = input.attireLevel ?? 4
    const shame = input.shame ?? 0
    const fallback = {
      source: 'local',
      emotion: shame >= 40 || attire <= 2 ? 'shy' : 'normal',
      narration: `${t}指节攥紧那纸卖身债契，肩线轻颤，眼尾泛着一抹藏不住的绯色。`,
      dialogue:
        attire <= 1 || shame >= 60
          ? `都输到这步田地了，还要我亲自念出「${demand}」……好，今夜整个人都按你的规矩清算。`
          : `真是步步紧逼的霸主呢……既然债条落你手里，「${demand}」我也只能咬牙认了。`,
      suggestedReplies: ['上前替她扣上金边从属项圈', '按刚才的姿势拍下终局限定 CG'],
      cgSceneHint: `${t}在红丝绒套房边半褪礼服屈膝攥着金色债契，双颊绯红地迎向镜头。`,
    }
    localWrite({ ...saved, finaleTalks: [...history, { round: count + 1, targetName: t, demand: input.text, reply: fallback }] })
    return fallback
  }
  async function photo(sessionId, input) {
    if (isLocal(sessionId)) throw new Error('请在邻舍游戏馆打开本作，使用已配置的生图服务留影')
    await writes.get(sessionId)
    return call('photo', { ...input, sessionId, turnVersion: versions.get(sessionId) })
  }
  async function album(sessionId) {
    return isLocal(sessionId) ? [] : call('album', { sessionId })
  }
  async function remember(sessionId, input) {
    if (isLocal(sessionId)) throw new Error('请在邻舍游戏馆与已招募角色完成一局，再写入共同记忆')
    await writes.get(sessionId)
    return call('remember', { ...input, sessionId })
  }
  async function exit() {
    await Promise.allSettled(writes.values())
    if (sdk && window.parent !== window) return sdk.ui.exit()
    if (document.referrer && history.length > 1) history.back()
    else window.location.reload()
  }
  window.VelvetHost = Object.freeze({
    roster,
    open,
    resume,
    wardrobe,
    retryStanding,
    save,
    negotiate,
    appraise,
    fulfill,
    finale,
    finaleSettle,
    photo,
    album,
    remember,
    exit,
  })
})()
