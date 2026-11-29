import { randomBytes, randomInt } from 'node:crypto'
import { ACHIEVEMENTS, choose, ENDINGS, evaluateAchievements, EVENT_TOTAL, LINES, metaBonus, OPENING_POINTS,
  RULES_VERSION, seenEventIds, standardTalents, startLife, TALENT_DRAW_SIZE, TALENT_PICK_COUNT, TIERS, toCheckpoint,
  TRACKS, validAllocation } from './engine.js'
import { choiceFrame, FILM_LIMIT, FILMS } from './film.js'
import { forge, fallbackTalents, localReaction, react, stageCue } from './story.js'

const META_ID = 'parallel-life-meta'
const fail = (message, status = 400) => Object.assign(new Error(message), { status })
const standardById = new Map(standardTalents.map(talent => [talent.id, talent]))

function deal(custom, kept = [], legendaryBoost = 0) {
  const pool = standardTalents.concat(custom)
  const hand = [...kept]
  if (custom.length && !hand.some(t => t.exclusive)) hand.push(custom[randomInt(custom.length)])
  // Integer weights keep randomInt exact; achievement points add up to one extra share for gold slips.
  const weights = { common: 50, rare: 40, epic: 20, legendary: 10 + Math.round(legendaryBoost * 10) }
  while (hand.length < TALENT_DRAW_SIZE) {
    const remaining = pool.filter(t => !hand.some(other => other.id === t.id || other.name === t.name))
    let draw = randomInt(remaining.reduce((s, t) => s + weights[t.rarity], 0))
    hand.push(remaining.find((t) => (draw -= weights[t.rarity]) < 0))
  }
  for (let i = hand.length - 1; i > 0; i--) {
    const j = randomInt(i + 1)
    ;[hand[i], hand[j]] = [hand[j], hand[i]]
  }
  return hand
}
function present(saved) {
  const { profile, media, reactions, coins, remembered, ...state } = saved.state
  return {
    ...state,
    sessionId: saved.sessionId,
    portrait: profile.portrait,
    expressions: profile.expressions,
    media: Object.fromEntries(Object.entries(media).map(([key, { prompt, ...frame }]) => [key, frame])),
    reactions: Object.fromEntries(
      Object.entries(reactions).map(([key, { imagePromptTags, cue, ...reaction }]) => [key, reaction])
    )
  }
}
function blankMeta() {
  return { version: 1, ended: true, lives: 0, achievements: {}, seen: [], endings: {}, tracks: {}, lines: {},
    inherit: null, last: null, history: [] }
}

export default function register(ctx) {
  const host = ctx.parallelLife
  const locks = new Map(),
    jobs = new Map(),
    lifetime = new AbortController()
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
    save.state.reactions ||= {}
    return save
  }
  function write(id, state) {
    lifetime.signal.throwIfAborted()
    const current = load(id)
    return ctx.db.write(id, current.title, state, current.revision)
  }
  // Cross-life progress lives in one fixed save of this game: achievements, discoveries and the inherited slip.
  function loadMeta() {
    const saved = ctx.db.load(META_ID)
    return { meta: { ...blankMeta(), ...saved?.state }, revision: saved ? saved.revision : 0 }
  }
  function writeMeta({ meta, revision }) {
    ctx.db.write(META_ID, '平行人生 · 命运图鉴', meta, revision)
  }
  const unlockedIds = meta => Object.keys(meta.achievements)
  function metaBrief(meta) {
    const bonus = metaBonus(unlockedIds(meta))
    const inherit = meta.inherit && standardById.get(meta.inherit)
    return {
      lives: meta.lives, points: bonus.points, opening: bonus.opening,
      achievements: unlockedIds(meta).length, achievementTotal: ACHIEVEMENTS.length,
      seen: meta.seen.length, eventTotal: EVENT_TOTAL, inherit: inherit ? { id: inherit.id, name: inherit.name, rarity: inherit.rarity } : null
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
    const key = id + '|film|' + stage
    if (jobs.has(key) || lifetime.signal.aborted) return
    const job = (async () => {
      let update
      try {
        const result = await ctx.imageService.generateParallelLife({ sessionId: id, stage })
        update = { status: 'ready', url: result.url }
      } catch {
        update = { status: 'fallback', url: '' }
      }
      if (lifetime.signal.aborted) return
      await serial(id, () => {
        const { state } = load(id)
        if (state.media[stage]?.status !== 'pending') return
        Object.assign(state.media[stage], update)
        write(id, state)
        ctx.events.emit('parallel-life-film', { sessionId: id, stage, frameKey: stage })
      })
    })()
      .catch(() => {})
      .finally(() => jobs.delete(key))
    jobs.set(key, job)
  }
  function runReactions(id) {
    const key = id + '|voice'
    if (jobs.has(key) || lifetime.signal.aborted) return
    // Keep a fast run from flooding the model. Prioritize the moment currently on screen.
    const job = (async () => {
      while (!lifetime.signal.aborted) {
        const snapshot = load(id).state
        const pending = Object.entries(snapshot.reactions).findLast(([, r]) => r.cue)
        if (!pending) return
        const [stage, { cue }] = pending
        const result = await react(ctx, snapshot, stage, cue, timeout()).catch(() => null)
        await serial(id, () => {
          const { state } = load(id)
          const reaction = state.reactions[stage]
          if (reaction?.cue !== cue) return
          delete reaction.cue
          reaction.voiceStatus = result ? 'ready' : 'local'
          if (result) Object.assign(reaction, result)
          write(id, state)
          ctx.events.emit('parallel-life-reaction', { sessionId: id, stage })
        })
      }
    })().catch(() => {}).finally(() => jobs.delete(key))
    jobs.set(key, job)
  }
  function resumeJobs(id, state) {
    for (const [key, frame] of Object.entries(state.media)) if (frame.status === 'pending') runFilm(id, key)
    if (Object.values(state.reactions).some(r => r.cue)) runReactions(id)
  }
  function restore(id) {
    let s = load(id)
    // Retain the talents already dealt to an unfinished three-slip opening.
    if (s.state.stage === 'draw' && s.state.offered.length < TALENT_DRAW_SIZE) {
      s.state.offered = deal([], s.state.offered)
      s = write(id, s.state)
    }
    resumeJobs(id, s.state)
    return present(s)
  }
  function stageReaction(state, key) {
    const reaction = localReaction(state, key)
    state.reactions[key] = reaction
    reaction.cue = stageCue(state, key)
    reaction.voiceStatus = 'pending'
    state.lastAge = state.life.age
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
    if (meta.inherit && state.talents.some(t => t.id === meta.inherit)) meta.inherit = null
    meta.last = { name: state.characterName, age: life.age, ending: life.result.endingName }
    meta.history.push({ sessionId: id, name: state.characterName, age: life.age, ending: life.result.endingName, title: life.result.title,
      rank: life.result.rank, score: life.result.score, at: now })
    meta.history = meta.history.slice(-30)
    writeMeta(record)
    return { achievements: earned, lines: newLines }
  }
  const timeout = () => AbortSignal.any([lifetime.signal, AbortSignal.timeout(30000)])
  async function forgedHand(name, profile, reforge = false) {
    const characterId = profile.characterId ?? host.profile(name).characterId
    return serial('forge:' + characterId, async () => {
      const old = host.talents(characterId)
      if (old && !reforge) return old
      let talents
      try {
        talents = await forge(ctx, name, profile, timeout())
      } catch {
        lifetime.signal.throwIfAborted()
        if (old) return { ...old, reforgeFailed: true }
        talents = fallbackTalents(name)
        host.cacheTalents(characterId, talents, false)
        return { talents, forged: false }
      }
      lifetime.signal.throwIfAborted()
      host.cacheTalents(characterId, talents, true)
      return { talents, forged: true }
    })
  }
  function inherited(meta) {
    const talent = meta.inherit && standardById.get(meta.inherit)
    return talent ? [{ ...talent, inherited: true }] : []
  }
  ctx.router.get('/lobby', (_req, res) => {
    const { meta } = loadMeta()
    // Only lives under the current rules can be reopened; finished ones are known from the cross-life history.
    const saves = ctx.db.list().filter(save => save.sessionId !== META_ID && !save.ended && ctx.db.load(save.sessionId)?.state?.version === 4)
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
  post('/draw', (id, { characterName }) => {
    if (typeof characterName !== 'string' || !characterName.trim()) throw fail('请选择邻舍')
    const previous = ctx.db.load(id)
    if (previous) {
      if (previous.state.characterName !== characterName) throw fail('这一局已选定其他邻舍', 409)
      return restore(id)
    }
    const profile = host.profile(characterName)
    const custom = host.talents(profile.characterId)
    const { meta } = loadMeta()
    const bonus = metaBonus(unlockedIds(meta))
    const state = {
      version: 4,
      rulesVersion: RULES_VERSION,
      characterName,
      profile,
      stage: 'draw',
      offered: deal(custom?.talents || [], inherited(meta), bonus.legendary),
      forged: !!custom?.forged,
      bonus: bonus.opening,
      seed: randomBytes(4).readUInt32LE(),
      talents: [],
      allocation: null,
      life: null,
      reactions: {},
      media: {},
      ended: false
    }
    return present(ctx.db.write(id, characterName + ' · 平行人生', state, 0))
  })
  post('/reforge', async (id, { operationId }) => {
    const { state } = load(id)
    if (state.stage !== 'draw') throw fail('定签后请在下一局重铸', 409)
    if (typeof operationId !== 'string' || !/^[a-z0-9_-]{8,80}$/i.test(operationId)) throw fail('无效的重铸编号')
    if (state.lastReforge === operationId) return present(load(id))
    const custom = await forgedHand(state.characterName, state.profile, true)
    if (!custom.reforgeFailed) {
      const { meta } = loadMeta()
      state.offered = deal(custom.talents, inherited(meta), metaBonus(unlockedIds(meta)).legendary)
      state.forged = custom.forged
    }
    state.lastReforge = operationId
    state.reforgeFailed = !!custom.reforgeFailed
    return present(write(id, state))
  })
  post('/start', (id, { talentIds, allocation }) => {
    const { state } = load(id)
    if (state.stage !== 'draw') return restore(id)
    if (!Array.isArray(talentIds) || talentIds.length !== TALENT_PICK_COUNT ||
      new Set(talentIds).size !== TALENT_PICK_COUNT) throw fail('请选择三项不同的天赋')
    if (!validAllocation(allocation, state.bonus || 0)) throw fail('请分完 ' + (OPENING_POINTS + (state.bonus || 0)) + ' 点初始属性')
    state.talents = talentIds.map((key) => state.offered.find((t) => t.id === key))
    if (state.talents.some((t) => !t)) throw fail('只能选择本局摇出的签')
    state.allocation = allocation
    state.profile.world = host.captureWorld()
    const { meta } = loadMeta()
    state.life = startLife(state.seed, state.talents, allocation, { name: state.characterName, prev: meta.last, lives: meta.lives + 1 })
    // Achievements already owned before this life, so the player only gets a banner for new ones.
    state.known = unlockedIds(meta)
    state.stage = 'life'
    stageReaction(state, 'opening')
    write(id, state)
    resumeJobs(id, state)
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
      stageReaction(state, key)
      const films = Object.keys(state.media).filter(name => name.startsWith('choice-')).length
      if (films < FILM_LIMIT) state.media['choice-' + key] = choiceFrame(state, key)
    }
    write(id, state)
    resumeJobs(id, state)
    return present(load(id))
  })
  post('/finish', (id) => {
    const { state } = load(id)
    if (state.ended) return restore(id)
    if (!state.life || toCheckpoint(state.life, state.talents) !== 'final') throw fail('这一生还没走完', 409)
    state.life.route = state.life.result.endingName
    stageReaction(state, 'final')
    state.stage = 'final'
    state.ended = true
    state.earned = recordLife(id, state)
    host.settle(id, state, () => write(id, state))
    resumeJobs(id, state)
    return present(load(id))
  })
  post('/inherit', (id, { talentId }) => {
    const { state } = load(id)
    if (!state.ended) throw fail('请先完成这一局', 409)
    if (talentId !== null && !(state.talents.some(t => t.id === talentId) && standardById.has(talentId))) {
      throw fail('只能继承本局选中的通用天赋')
    }
    const record = loadMeta()
    record.meta.inherit = talentId
    writeMeta(record)
    state.inherited = talentId
    return present(write(id, state))
  })
  post('/retry-film', (id, { stage }) => {
    const { state } = load(id)
    if (!Object.hasOwn(state.media, stage) || !(Object.hasOwn(FILMS, stage) ||
        stage === 'choice-' + state.media[stage].stage && state.life?.choices?.[state.media[stage].stage]))
      throw fail('胶片未曝光', 409)
    if (state.media[stage].status === 'fallback') {
      state.media[stage].status = 'pending'
      write(id, state)
    }
    resumeJobs(id, state)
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
