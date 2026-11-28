import { randomBytes, randomInt } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { acknowledge, migrateLife, OPENING_POINTS, STAGES, startLife, TALENT_DRAW_SIZE, TALENT_PICK_COUNT,
  toCheckpoint, validAllocation } from './engine.js'
import { choiceFrame, FILMS } from './film.js'
import { forge, fallbackTalents, localReaction, react, stageCue } from './story.js'

const common = JSON.parse(readFileSync(new URL('../data/talents.json', import.meta.url), 'utf8'))
const fail = (message, status = 400) => Object.assign(new Error(message), { status })
function deal(custom, kept = []) {
  const pool = common.concat(custom)
  const hand = [...kept]
  if (!hand.length && custom.length) hand.push(custom[randomInt(custom.length)])
  const weights = { common: 5, rare: 4, epic: 2, legendary: 1 }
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
    if (!save) throw fail('这局人生已被删除', 404)
    save.state.media ||= {}
    save.state.reactions ||= {}
    if (save.state.life) migrateLife(save.state.life, save.state.talents)
    return save
  }
  function write(id, state) {
    lifetime.signal.throwIfAborted()
    const current = load(id)
    return ctx.db.write(id, current.title, state, current.revision)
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
    // Keep a fast run from flooding the model. Prioritize the stage currently on screen.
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
  function persistStage(id, state, stage) {
    const reaction = localReaction(state, stage)
    reaction.cue = stageCue(state, stage, reaction)
    reaction.voiceStatus = 'pending'
    state.reactions[stage] = reaction
    state.stage = stage
    state.lastAge = state.life.age
    if (stage === 'opening') acknowledge(state.life, stage)
    if (stage === 'final') {
      state.ended = true
      host.settle(id, state, () => write(id, state))
    } else write(id, state)
    resumeJobs(id, state)
    return present(load(id))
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
  ctx.router.get('/lobby', (_req, res) =>
    res.json({ guests: host.roster(), saves: ctx.db.list(), collection: host.collection() })
  )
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
      if (typeof id !== 'string' || !/^[a-z0-9][a-z0-9_-]{7,79}$/i.test(id)) throw fail('无效的局号')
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
    const state = {
      version: 3,
      characterName,
      profile,
      stage: 'draw',
      offered: deal(custom?.talents || []),
      forged: !!custom?.forged,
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
      state.offered = deal(custom.talents)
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
    if (!validAllocation(allocation)) throw fail('请分完 ' + OPENING_POINTS + ' 点初始属性')
    state.talents = talentIds.map((key) => state.offered.find((t) => t.id === key))
    if (state.talents.some((t) => !t)) throw fail('只能选择本局摇出的签')
    state.allocation = allocation
    state.profile.world = host.captureWorld()
    state.life = startLife(state.seed, state.talents, allocation)
    return persistStage(id, state, 'opening')
  })
  post('/milestone', (id, { stage }) => {
    if (!Object.hasOwn(STAGES, stage) || stage === 'opening') throw fail('未知的人生拐点')
    const { state } = load(id)
    if (state.reactions[stage]) return restore(id)
    if (!state.life || toCheckpoint(state.life, state.talents) !== stage)
      throw fail('请先完成上一个拐点', 409)
    return persistStage(id, state, stage)
  })
  post('/choice', (id, { stage = 'youth', choiceId }) => {
    const { state } = load(id)
    if (!Object.hasOwn(STAGES, stage)) throw fail('未知的人生拐点')
    if (typeof choiceId !== 'string' || !choiceId) throw fail('请选择本局给出的分岔')
    const picked = state.life?.choices?.[stage]
    const frameKey = 'choice-' + stage
    if (picked && (picked.id === choiceId || state.media[frameKey]?.submittedId === choiceId)) return restore(id)
    if (state.life?.pending !== stage) throw fail('本次分岔已关闭', 409)
    const choice = state.reactions[stage]?.crossroadChoices.find((c) => c.id === choiceId)
    if (!choice) throw fail('请选择本局给出的分岔')
    acknowledge(state.life, stage, choice)
    state.media[frameKey] = choiceFrame(state, stage, choice)
    state.media[frameKey].submittedId = choiceId
    const saved = write(id, state)
    runFilm(id, frameKey)
    return present(saved)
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
