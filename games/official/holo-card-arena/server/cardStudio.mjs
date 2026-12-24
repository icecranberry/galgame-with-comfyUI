import { buildCatalog, compareCharacterNames, createAuthoredEntry, fault, FORMS, RARITIES } from './collection.mjs'
import { etch } from './forge.mjs'
import { refreshManifests } from './series.mjs'

const extra = value => {
  if (value == null) return ''
  if (typeof value !== 'string' || value.length > 1200) throw fault('额外要求请控制在 1200 字以内')
  return value.trim()
}
const DRAFT_ID = 'holo-card-arena-card-draft'
const validId = id => typeof id === 'string' && /^[a-f0-9]{32}$/.test(id)
const matches = (work, selection) => work && ['characterId', 'seriesId', 'rarity', 'formPrefix'].every(key => work.card[key] === selection[key])

export function registerCardStudio({ ctx, get, post, read, mutateOnce, forge }) {
  let running
  function saveDraft(state) {
    const old = ctx.db.load(DRAFT_ID)
    ctx.db.write(DRAFT_ID, '卡牌制作草稿', state, old?.revision ?? 0)
  }
  function readDraft() {
    const state = ctx.db.load(DRAFT_ID)?.state ?? {}
    const job = state.work?.job
    if (job?.status === 'pending' && running?.id !== job.id) {
      Object.assign(job, { status: 'failed', phase: '', error: '生成服务已重启，请重新生成。' })
      saveDraft(state)
    }
    return state
  }
  function visibleDraft(state = readDraft()) {
    if (!state.work) return { selection: state.selection ?? null, work: null }
    const { subjectPrompt, backgroundPrompt, entry, ...work } = state.work
    return { selection: state.selection, work }
  }
  const selection = (body, state) => {
    const series = state.series.find(s => s.id === body.seriesId)
    const actor = body.characterId === 'user'
      ? { id: 'user', name: '我', artUrl: ctx.holoCards.profile('user')?.portrait || '' }
      : state.roster.find(a => a.id === body.characterId && a.active !== false)
    if (!series || series.cards.length >= 1000) throw fault('请选择未满 1000 张的系列')
    if (!actor) throw fault('请选择可用角色')
    const customForm = state.customForms?.find(form => form.name === body.formPrefix)
    if (!RARITIES.includes(body.rarity) || (!Object.values(FORMS).flat().includes(body.formPrefix) && !customForm)) throw fault('请选择有效的卡型和等级')
    return { series, actor, customForm }
  }
  function draft(body, prior) {
    if (matches(prior, body)) return prior
    const state = read()
    const { series, actor, customForm } = selection(body, state)
    const entry = createAuthoredEntry(series.id, actor, body.rarity, body.formPrefix, customForm)
    if (actor.id === 'user') entry.userPortrait = actor.artUrl
    const draftSeries = { ...series, cards: [...series.cards, entry] }
    const card = buildCatalog({ ...state, series: [draftSeries] }).get(entry.id)
    return { id: entry.id, entry, card, subjectUrl: '', backgroundUrl: '' }
  }
  const editing = body => ({ characterId: body.characterId, seriesId: body.seriesId, rarity: body.rarity,
    formPrefix: body.formPrefix, subjectExtra: extra(body.subjectExtra), backgroundExtra: body.rarity === 'UR' ? extra(body.backgroundExtra) : '' })
  const forms = state => [...new Set([...Object.values(FORMS).flat(), ...(state.customForms || []).map(form => form.name)])]
  get('/card-studio', () => ({
    actors: [{ id: 'user', name: '我' }, ...read().roster.filter(a => a.active !== false).map(({ id, name }) => ({ id, name }))
      .sort(compareCharacterNames)],
    forms: forms(read()), customForms: read().customForms || [], rarities: RARITIES, ...visibleDraft(),
  }))
  get('/card-studio/work', () => visibleDraft())
  post('/card-studio/draft', body => {
    const saved = readDraft()
    if (running || (saved.work?.id ?? null) !== body.cardId) throw fault('草稿已更新，请重新打开制作器', 409)
    selection(body, read())
    saveDraft({ ...saved, selection: editing(body) })
    return {}
  })
  post('/card-studio/clear', body => {
    const work = readDraft().work
    if ((work?.id ?? null) !== body.cardId) throw fault('草稿已更新，请重新打开制作器', 409)
    saveDraft({})
    running?.controller.abort()
    running = null
    return visibleDraft({})
  })
  post('/card-studio/preview', body => {
    if (running) throw fault('图片正在制作，请等待完成', 409)
    const state = { selection: editing(body), work: draft(body, readDraft().work) }
    saveDraft(state)
    return visibleDraft(state)
  })
  post('/card-studio/forms', (body, present) => {
    let name = typeof body.name === 'string' ? body.name.normalize('NFKC').trim() : ''
    const description = typeof body.description === 'string' ? body.description.trim() : ''
    if (name && !name.endsWith('型')) name += '型'
    if (name.length < 2 || name.length > 16 || /[\s\p{Cc}<>]/u.test(name)) throw fault('卡型名称需为 2–16 字，以「型」结尾，不含空格或特殊控制字符')
    if (!description || description.length > 1200) throw fault('请填写卡型描述，最多 1200 字')
    const { value: form } = mutateOnce('card-studio-form', body, [name, description], state => {
      if (forms(state).some(value => value.toLocaleLowerCase() === name.toLocaleLowerCase())) throw fault('这个卡型已存在，请换一个名称', 409)
      const form = { name, description }
      ;(state.customForms ||= []).push(form)
      return form
    })
    return { state: present(), form, forms: forms(read()), customForms: read().customForms || [] }
  })
  post('/card-studio/generate', body => {
    if (!validId(body.generationId)) throw fault('制作任务无效，请重试')
    const layered = body.rarity === 'UR'
    if (!(layered ? ['card', 'subject', 'background'] : ['card', 'subject']).includes(body.part)) throw fault('请选择要生成的素材')
    const saved = readDraft()
    const prior = saved.work
    if (prior?.job?.id === body.generationId) return visibleDraft(saved)
    if (running) throw fault('图片正在制作，请等待完成', 409)
    if (!ctx.holoCards?.available() || !ctx.holoCards.ledger || !ctx.llm) throw fault('生图服务暂不可用，请检查生图与模型设置')
    if (body.part === 'background' && (!matches(prior, body) || !(prior.subjectUrl || prior.backgroundUrl))) {
      throw fault('请先生成 UR 卡面')
    }
    const settings = editing(body)
    const work = draft(body, prior)
    const part = layered && (body.part === 'card' || !work.subjectUrl && !work.backgroundUrl) ? 'both' : body.part === 'background' ? 'background' : 'subject'
    work.job = { id: body.generationId, part, status: 'pending', phase: '正在编写画面描述' }
    const state = { selection: settings, work }
    saveDraft(state)
    const task = { id: body.generationId, controller: new AbortController() }
    running = task
    void generate(state, task).catch(error => console.error('[holo-card-arena] 制卡草稿保存失败', error.message))
    return visibleDraft(state)
  })

  async function generate(state, task) {
    const { work, selection: { subjectExtra, backgroundExtra } } = state
    const signal = AbortSignal.any([task.controller.signal, AbortSignal.timeout(300000)])
    const job = work.job
    const ledger = ctx.holoCards.ledger
    const layered = work.card.rarity === 'UR'
    try {
      const profile = ctx.holoCards.profile(work.card.characterId)
      // low: reuse the shared illustration brief; all mechanics were rolled and
      // frozen above. Host adapter supplies persona/static/cache/history boundaries.
      const brief = await etch(ctx, work.card, profile || {}, signal, {
        backgroundOnly: job.part === 'background',
        subject: job.part !== 'background' ? subjectExtra : '',
        background: job.part !== 'subject' ? backgroundExtra : '',
        currentSubject: job.part === 'background' ? work.subjectPrompt : '',
        currentBackground: layered && job.part === 'subject' ? work.backgroundPrompt : '',
      })
      signal.throwIfAborted()
      if (!brief) throw fault('画面描述未通过校验，请重试')
      const layers = []
      if (job.part !== 'background') layers.push({ slot: 'subject', part: work.card.rarity === 'SSR' ? 'scene' : 'subject',
        prompt: layered ? brief.subjectPrompt : brief.prompt })
      if (job.part !== 'subject') layers.push({ slot: 'background', part: 'background', prompt: brief.prompt })
      ledger.save({ card: { id: work.id }, version: job.id, status: 'pending', idle: true, studio: true })
      job.phase = job.part === 'both' ? '正在生成立绘与背景' : job.part === 'background' ? '正在生成背景' : '正在生成立绘并处理图片'
      saveDraft(state)
      const results = await Promise.allSettled(layers.map(async ({ slot, part, prompt }) => {
        const result = await ctx.holoCards.render(work.card, prompt, { signal }, part)
        if (!result?.url) throw fault('生图服务未返回图片，请重试')
        return { slot, prompt, url: result.url }
      }))
      signal.throwIfAborted()
      const failed = results.find(result => result.status === 'rejected')
      // Keep a completed pair on a failed reroll, or keep the usable layer on first generation.
      if (!failed || !(work.subjectUrl && work.backgroundUrl)) {
        for (const result of results) {
          if (result.status !== 'fulfilled') continue
          const { slot, prompt, url } = result.value
          Object.assign(work, { [slot + 'Prompt']: prompt, [slot + 'Url']: url })
        }
      }
      if (failed) throw failed.reason
      ledger.save({ card: { id: work.id }, status: 'fallback', idle: true, studio: true })
      Object.assign(job, { status: 'ready', phase: '' })
    } catch (error) {
      try { ledger.save({ card: { id: work.id }, status: 'fallback', idle: true, studio: true }) } catch {}
      const message = error.name === 'TimeoutError' ? '图片制作超时，请重试' :
        error.status >= 400 && error.status < 500 ? error.message :
          error.gameMessage || '图片制作失败，请检查模型和生图服务后重试'
      Object.assign(job, { status: 'failed', error: String(message).slice(0, 240) })
    } finally {
      if (running === task) {
        running = null
        saveDraft(state)
      }
    }
  }

  post('/card-studio/publish', (body, present) => {
    const { value: cardId } = mutateOnce('card-studio-publish', body, [body.cardId], state => {
      const work = readDraft().work
      if (!work || work.id !== body.cardId) throw fault('本次制作已结束，请重新打开制作器', 409)
      if (work.job?.status === 'pending') throw fault('请等待图片制作完成')
      if (!work.subjectUrl || (work.card.rarity === 'UR' && !work.backgroundUrl)) throw fault('请先完成所需图片')
      const { series } = selection(work.card, state)
      const layered = work.card.rarity === 'UR'
      // Install the immutable images before exposing the card in the manifest.
      // If the save fails, retrying installs the same print and never adds twice.
      forge.installPrint({ card: { id: work.id }, status: 'ready', version: work.id,
        layout: layered ? 'layered' : work.card.rarity === 'SSR' ? 'scene' : 'cutout',
        url: layered ? work.backgroundUrl : work.subjectUrl,
        subjectUrl: layered ? work.subjectUrl : '' })
      series.cards.push(work.entry)
      if (work.entry.characterId !== 'user' && !series.characterIds.includes(work.entry.characterId)) series.characterIds.push(work.entry.characterId)
      series.revision = (series.revision || 0) + 1
      refreshManifests(state)
      state.rosterVersion = (state.rosterVersion || 0) + 1
      state.cardsVersion = (state.cardsVersion || 0) + 1
      return work.id
    })
    if (readDraft().work?.id === cardId) saveDraft({})
    return { state: present(null), cardId }
  })
  return { dispose: () => {
    running?.controller.abort()
    running = null
  } }
}
