import { randomBytes } from 'node:crypto'
import { setTimeout as delay } from 'node:timers/promises'
import manifest from '../game.json' with { type: 'json' }
import { ACHIEVEMENTS, achievementPoints, bonusesForPoints, choose, drawTalents, ENDINGS, evaluateAchievements, EVENT_TOTAL, LINES, metaBonus, OPENING_POINTS,
  RULES_VERSION, seenEventIds, standardTalents, startLife, stepYear, TALENT_DRAW_SIZE, TALENT_PICK_COUNT, TIERS, toCheckpoint,
  TRACKS, validAllocation } from './engine.js'
import { choiceFrame, currentFilmEvent, eventFilmKey, eventFrame, FILM_LIMIT, FILM_RETRIES, FILMS, polishFilmPrompt } from './film.js'

const META_ID = 'parallel-life-meta'
const fail = (message, status = 400) => Object.assign(new Error(message), { status })
const presetIds = new Set(standardTalents.map(talent => talent.id))

function filmFailure(error, step) {
  if (step === '提示词润色') return error?.name === 'TimeoutError' ? '润色超时' : '润色失败'
  if (error?.code === 'image_service_unavailable') return '生图服务未连接'
  if (error?.message?.startsWith('ComfyUI 工作流验证失败:')) return '工作流校验失败'
  return '生图失败'
}
function cancelUnfinishedFilms(state) {
  const pending = Object.values(state.media).filter(frame => frame.status === 'pending')
  for (const frame of pending) frame.status = 'cancelled'
  return pending.length > 0
}
function blankMeta() {
  return { version: 1, ended: true, lives: 0, achievements: {}, seen: [], endings: {}, tracks: {}, lines: {},
    last: null, history: [] }
}
function parallelVisitors(history = [], characterName, seed) {
  const compact = item => item ? {
    name: item.name, age: item.age, ending: item.ending, title: item.title || item.ending, rank: item.rank || 'R'
  } : null
  const others = []
  const seenNames = new Set()
  for (let i = history.length - 1; i >= 0; i--) {
    const item = history[i]
    if (!item?.name || item.name === characterName || seenNames.has(item.name)) continue
    seenNames.add(item.name)
    others.push(item)
  }
  const peer = others.length ? compact(others[(seed >>> 0) % others.length]) : null
  const selfPrev = compact(history.findLast(item => item?.name === characterName))
  return { peer, selfPrev }
}

export default function register(ctx) {
  const host = ctx.parallelLife
  const imageServiceAvailable = () => ctx.imageService.parallelLifeAvailable()
  const locks = new Map(),
    jobs = new Map(),
    lifetime = new AbortController()
  function present(saved) {
    const { profile, media, coins, remembered, ...state } = saved.state
    return { ...state, portrait: profile.portrait, ...presentFilms(saved) }
  }
  function presentFilms(saved) {
    return {
      sessionId: saved.sessionId, revision: saved.revision, imageServiceAvailable: imageServiceAvailable(),
      media: Object.fromEntries(Object.entries(saved.state.media).map(([key, { prompt, promptPolished, isekai, ...frame }]) => [key, frame]))
    }
  }
  function serial(key, fn) {
    const next = (locks.get(key) || Promise.resolve())
      .catch(() => {})
      .then(() => {
        lifetime.signal.throwIfAborted()
        return fn()
      })
    locks.set(key, next)
    return next.finally(() => {
      if (locks.get(key) === next) locks.delete(key)
    })
  }
  function load(id) {
    const save = ctx.db.load(id)
    if (!save || id === META_ID) throw fail('这局人生已被删除', 404)
    if (save.state.version !== 4) throw fail('这是旧版规则下的人生，已封存在终局图鉴里。请开始新的一局。', 410)
    save.state.media ||= {}
    // Older saves can contain dialogue and unfinished dialogue jobs.
    delete save.state.reactions
    delete save.state.lastAge
    return save
  }
  function write(id, state) {
    lifetime.signal.throwIfAborted()
    const current = load(id)
    return ctx.db.write(id, current.title, state, current.revision)
  }
  // Cross-life achievements and discoveries live in one fixed save of this game.
  function loadMeta() {
    const saved = ctx.db.load(META_ID)
    const meta = { ...blankMeta(), ...saved?.state }
    delete meta.inherit
    return { meta, revision: saved ? saved.revision : 0 }
  }
  function writeMeta({ meta, revision }) {
    ctx.db.write(META_ID, manifest.name + ' · 命运图鉴', meta, revision)
  }
  const unlockedIds = meta => Object.keys(meta.achievements)
  function metaBrief(meta) {
    const bonus = metaBonus(unlockedIds(meta))
    return {
      lives: meta.lives, points: bonus.points, opening: bonus.opening,
      achievements: unlockedIds(meta).length, achievementTotal: ACHIEVEMENTS.length,
      seen: meta.seen.length, eventTotal: EVENT_TOTAL
    }
  }
  function codex(meta) {
    const unlocked = meta.achievements
    return {
      ...metaBrief(meta),
      tiers: TIERS,
      list: ACHIEVEMENTS.map(item => unlocked[item.id]
        ? { id: item.id, name: item.name, desc: item.desc, tier: item.tier, unlocked: true, at: unlocked[item.id].at, by: unlocked[item.id].by }
        : { id: item.id, name: item.hidden ? '???' : item.name, desc: item.hidden ? '达成后揭晓' : item.desc, tier: item.tier, unlocked: false, hidden: Boolean(item.hidden) }),
      endings: Object.entries(ENDINGS).map(([id, name]) => ({ id, name, count: meta.endings[id] || 0 })),
      tracks: Object.entries(TRACKS).map(([id, track]) => ({ id, name: track.name, ranks: track.ranks, best: meta.tracks[id] || 0 })),
      lines: Object.entries(LINES).map(([id, line]) => meta.lines[id]
        ? { id, name: line.name, ranks: line.ranks, best: meta.lines[id], found: true }
        : { id, name: '???', ranks: line.ranks.map(() => '???'), best: 0, found: false }),
      history: meta.history.slice(-12).reverse()
    }
  }
  function runFilm(id, stage) {
    if (jobs.has(id) || lifetime.signal.aborted) return
    const controller = new AbortController()
    const signal = AbortSignal.any([lifetime.signal, controller.signal])
    const job = (async () => {
      const snapshot = load(id).state
      const frame = snapshot.media[stage]
      if (snapshot.ended || frame?.status !== 'pending') return
      let update
      let step = '提示词润色'
      try {
        if ((stage.startsWith('choice-') || Number.isSafeInteger(frame.logIndex)) && !frame.promptPolished) {
          const prompt = await polishFilmPrompt(ctx, snapshot, frame, AbortSignal.any([signal, AbortSignal.timeout(30000)]))
          const saved = await serial(id, () => {
            const { state } = load(id)
            if (signal.aborted || state.ended || state.media[stage]?.status !== 'pending') return false
            Object.assign(state.media[stage], { prompt, promptPolished: true })
            write(id, state)
            return true
          })
          if (!saved) return
        }
        step = '胶片生图'
        const result = await ctx.imageService.generateParallelLife({ sessionId: id, stage }, { signal })
        update = { status: 'ready', url: result.url, failure: '' }
      } catch (error) {
        if (signal.aborted || error?.code === 'image_service_unavailable' && !imageServiceAvailable()) return
        const failure = filmFailure(error, step)
        const failedAttempts = (frame.failedAttempts || 0) + 1
        const status = failedAttempts <= FILM_RETRIES ? 'pending' : 'fallback'
        console.warn(`[parallel-life] ${stage} ${failure} (${failedAttempts}/${FILM_RETRIES + 1})`, error?.status ?? error?.name ?? '')
        update = { status, url: '', failure, failedAttempts }
      }
      if (signal.aborted) return
      const saved = await serial(id, () => {
        const { state } = load(id)
        if (signal.aborted || state.ended || state.media[stage]?.status !== 'pending') return false
        Object.assign(state.media[stage], update)
        write(id, state)
        ctx.events.emit('parallel-life-film', { sessionId: id, stage, frameKey: stage })
        return true
      })
      if (saved && update.status === 'pending') await delay(1000 * update.failedAttempts, undefined, { signal })
    })()
    jobs.set(id, controller)
    void job.then(() => {
      jobs.delete(id)
      if (!lifetime.signal.aborted) {
        const state = ctx.db.load(id)?.state
        if (state) resumeFilms(id, state)
      }
    }).catch(() => jobs.delete(id))
  }
  function resumeFilms(id, state) {
    if (state.ended || !imageServiceAvailable()) return
    const pending = Object.entries(state.media).filter(([, frame]) => frame.status === 'pending')
    const next = pending.find(([key]) => key.startsWith('choice-')) || pending[0]
    if (next) runFilm(id, next[0])
  }
  function loadOpening(id) {
    const save = load(id)
    if (save.state.stage !== 'draw') return save
    // Preserve the regular slips from older drafts and replace inherited or character-forged entries.
    const kept = save.state.offered.filter(t => presetIds.has(t.id) && !t.inherited)
    if (kept.length === TALENT_DRAW_SIZE) return save
    save.state.offered = drawTalents(id, metaBonus(unlockedIds(loadMeta().meta)).legendary, kept)
    return write(id, save.state)
  }
  function restore(id) {
    let s = loadOpening(id)
    if (s.state.ended) {
      if (cancelUnfinishedFilms(s.state)) s = write(id, s.state)
    } else {
      // Saves made before automatic retries recorded only the initial failure.
      const failed = Object.values(s.state.media).filter(frame => frame.status === 'fallback' && frame.failedAttempts == null)
      for (const frame of failed) Object.assign(frame, { status: 'pending', failedAttempts: 1 })
      if (failed.length) s = write(id, s.state)
    }
    resumeFilms(id, s.state)
    return present(s)
  }
  // Fold one finished life into the cross-life record and report what it newly earned.
  function recordLife(id, state) {
    const record = loadMeta()
    const { meta } = record
    const { life } = state
    meta.lives += 1
    const now = Date.now()
    // Achievements unlock during the life as well; older saves without that record are evaluated once at the end.
    const reached = [...new Set([...(life.unlocked || []), ...evaluateAchievements(life, state.talents, meta.lives)])]
    const earned = reached.filter(id => !meta.achievements[id])
    for (const id of earned) meta.achievements[id] = { at: now, by: state.characterName }
    meta.seen = [...new Set([...meta.seen, ...seenEventIds(life)])]
    meta.endings[life.ending] = (meta.endings[life.ending] || 0) + 1
    for (const [id, rank] of Object.entries(life.best)) meta.tracks[id] = Math.max(meta.tracks[id] || 0, rank)
    const newLines = Object.keys(life.lines).filter(id => !meta.lines[id])
    for (const [id, rank] of Object.entries(life.lines)) meta.lines[id] = Math.max(meta.lines[id] || 0, rank)
    meta.last = { name: state.characterName, age: life.age, ending: life.result.endingName }
    meta.history.push({ sessionId: id, name: state.characterName, age: life.age, ending: life.result.endingName, title: life.result.title,
      rank: life.result.rank, score: life.result.score, at: now })
    meta.history = meta.history.slice(-30)
    writeMeta(record)
    return { achievements: earned, lines: newLines }
  }
  ctx.router.get('/lobby', (_req, res) => {
    const { meta } = loadMeta()
    // Only lives under the current rules can be reopened; finished ones are known from the cross-life history.
    const saves = ctx.db.list().filter(save => save.sessionId !== META_ID && !save.ended && ctx.db.load(save.sessionId)?.state?.version === 4)
      .map(save => ({ ...save, title: save.title.replace(/ · 平行人生$/, ' · ' + manifest.name) }))
    res.json({ guests: host.roster(), saves, readable: meta.history.map(item => item.sessionId).filter(Boolean),
      collection: host.collection(), meta: metaBrief(meta) })
  })
  ctx.router.get('/codex', (_req, res) => res.json(codex(loadMeta().meta)))
  ctx.router.get('/state', (req, res) => {
    res.json(restore(req.query.sessionId))
  })
  ctx.router.get('/film', async (req, res) =>
    res.json({ src: await host.filmData(req.query.sessionId, req.query.stage) })
  )
  function post(path, fn) {
    ctx.router.post(path, async (req, res) => {
      const body = req.body || {},
        id = body.sessionId
      if (typeof id !== 'string' || !/^[a-z0-9][a-z0-9_-]{7,79}$/i.test(id) || id === META_ID) throw fail('无效的局号')
      res.json(await serial(id, () => fn(id, body)))
    })
  }
  post('/draw', (id, { characterName, drawPoints }) => {
    if (typeof characterName !== 'string' || !characterName.trim()) throw fail('请选择角色')
    const previous = ctx.db.load(id)
    if (previous) {
      if (previous.state.characterName !== characterName) throw fail('这一局已选定其他角色', 409)
      return restore(id)
    }
    const profile = host.profile(characterName, { drawOnly: true })
    const { meta } = loadMeta()
    // A second window may have earned more points since this lobby opened.
    const earned = achievementPoints(unlockedIds(meta))
    const points = drawPoints ?? earned
    if (!Number.isInteger(points) || points < 0 || points > earned) throw fail('成就记录已变化，请重新进入签室', 409)
    const bonus = bonusesForPoints(points)
    const state = {
      version: 4,
      rulesVersion: RULES_VERSION,
      characterName,
      profile,
      stage: 'draw',
      offered: drawTalents(id, bonus.legendary),
      bonus: bonus.opening,
      seed: randomBytes(4).readUInt32LE(),
      talents: [],
      allocation: null,
      life: null,
      media: {},
      ended: false
    }
    return present(ctx.db.write(id, characterName + ' · ' + manifest.name, state, 0))
  })
  post('/start', (id, { talentIds, allocation }) => {
    const { state } = loadOpening(id)
    if (state.stage !== 'draw') return restore(id)
    if (!Array.isArray(talentIds) || talentIds.length !== TALENT_PICK_COUNT) throw fail('请选择一项天赋')
    if (!validAllocation(allocation, state.bonus || 0)) throw fail('请分完 ' + (OPENING_POINTS + (state.bonus || 0)) + ' 点初始属性')
    const talent = state.offered.find(t => t.id === talentIds[0])
    if (!talent) throw fail('只能选择本局摇出的签')
    state.talents = [talent]
    state.allocation = allocation
    // Older drafts already contain their full profile, which stays frozen for that life.
    if (!state.profile.persona) state.profile = host.profile(state.characterName, { characterId: state.profile.characterId })
    state.profile.world = host.captureWorld()
    const { meta } = loadMeta()
    const { peer, selfPrev } = parallelVisitors(meta.history, state.characterName, state.seed)
    state.life = startLife(state.seed, state.talents, allocation, {
      name: state.characterName, prev: meta.last, peer, selfPrev, lives: meta.lives + 1
    })
    // Achievements already owned before this life, so the player only gets a banner for new ones.
    state.known = unlockedIds(meta)
    state.stage = 'life'
    write(id, state)
    resumeFilms(id, state)
    return present(load(id))
  })
  post('/choose', (id, { key, choiceId }) => {
    const { state } = load(id)
    if (!state.life || state.ended) throw fail('这局人生已经落幕', 409)
    if (typeof key !== 'string' || typeof choiceId !== 'string') throw fail('请选择本局给出的选项')
    const picked = state.life.choices[key]
    if (picked) {
      if (picked.id === choiceId) return restore(id)
      throw fail('这个抉择已经做过了', 409)
    }
    if (toCheckpoint(state.life, state.talents) !== key) throw fail('请先看完前面的年份', 409)
    try {
      choose(state.life, state.talents, key, choiceId)
    } catch (error) {
      throw fail(error.message, 409)
    }
    if (state.life.choices[key].major) {
      const films = Object.keys(state.media).filter(name => name.startsWith('choice-')).length
      if (films < FILM_LIMIT) state.media['choice-' + key] = choiceFrame(state, key)
    }
    write(id, state)
    resumeFilms(id, state)
    return present(load(id))
  })
  post('/idle-film', (id, { logIndex }) => {
    const saved = load(id)
    const { state } = saved
    if (!Number.isSafeInteger(logIndex) || logIndex < 0) throw fail('无效的事件位置')
    if (!state.life || state.ended || !imageServiceAvailable() || Object.values(state.media).some(frame => frame.status === 'pending')) return presentFilms(saved)

    // The browser can play beyond the last saved choice. Reconstruct the requested year without saving its progress.
    const replay = structuredClone(state.life)
    let years = 0
    while (replay.logs.length <= logIndex && !replay.pending && !replay.result && years++ < 2200) stepYear(replay, state.talents)
    if (currentFilmEvent(replay, state.media) !== logIndex) return presentFilms(saved)

    state.media[eventFilmKey(logIndex)] = eventFrame(replay, logIndex, state.profile)
    const updated = write(id, state)
    resumeFilms(id, state)
    return presentFilms(updated)
  })
  post('/finish', (id) => {
    const { state } = load(id)
    if (state.ended) return restore(id)
    if (!state.life || toCheckpoint(state.life, state.talents) !== 'final') throw fail('这一生还没走完', 409)
    state.life.route = state.life.result.endingName
    state.stage = 'final'
    state.ended = true
    cancelUnfinishedFilms(state)
    state.earned = recordLife(id, state)
    host.settle(id, state, () => write(id, state))
    jobs.get(id)?.abort()
    return present(load(id))
  })
  post('/retry-film', (id, { stage }) => {
    const { state } = load(id)
    if (state.ended) throw fail('本局已结束', 409)
    const frame = state.media[stage]
    if (!Object.hasOwn(state.media, stage) || !(Object.hasOwn(FILMS, stage) ||
        stage === 'choice-' + frame.stage && state.life?.choices?.[frame.stage] ||
        Number.isSafeInteger(frame.logIndex) && stage === eventFilmKey(frame.logIndex)))
      throw fail('胶片未曝光', 409)
    if (state.media[stage].status === 'fallback') {
      if (!imageServiceAvailable()) throw fail('生图服务未连接，连接恢复后即可重洗', 409)
      Object.assign(frame, { status: 'pending', failedAttempts: 0, failure: '' })
      write(id, state)
    }
    resumeFilms(id, state)
    return present(load(id))
  })
  post('/archive', async (id, { png }) => {
    const { state } = load(id)
    if (!state.ended) throw fail('请先完成这一局', 409)
    if (!state.albumUrl) {
      await host.album(id, png)
    }
    return present(load(id))
  })
  return {
    onUnload() {
      lifetime.abort()
      locks.clear()
    }
  }
}
