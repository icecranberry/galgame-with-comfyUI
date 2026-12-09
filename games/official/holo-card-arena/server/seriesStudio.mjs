import { randomUUID } from 'node:crypto'
import { compareCharacterNames, drawCardDetails, fault, FORMS } from './collection.mjs'
import { COSTUME } from './forge.mjs'
import { appendSeriesCards, makeSeries, refreshManifests, SERIES_COLORS, validateCover, validateSeriesInput } from './series.mjs'

const COVER_RULES = `你是角色卡包的封面插画师。为指定系列设计一张无字竖幅主题插画，只有指定主角入镜，人物面部靠上，底部留排印空间。遵循角色五官、发型和标志物，服装、场景、道具体现用户的系列主题。采用日系漫画墨线、分色硬光与少量印刷网点。不要画卡框、包装袋、文字或数值。
只返回一个合法 JSON 对象，顶层为 {}。所有字段必填，严格按示例结构输出，禁止代码围栏、解释或额外字段。
{"imagePrompt":"A silver-haired courier in a blue summer shirt stands beside a seaside kiosk, holding a glass soda bottle. Her familiar star hairpin catches the sunlight. Ocean waves and a striped parasol frame her face in the upper half. Vertical anime screenprint illustration, crisp ink contours, hard separated colors, generous quiet space at the bottom, no text or borders."}
imagePrompt 为 40–180 个英文单词的完整插画提示词，包含主角身份外观、符合指定主题的服饰、动作、场景和光线；不可出现本系列以外的人物。`

const TYPE_RULES = `你负责为角色卡牌系列筛选已有卡型。按系列描述中的题材、服装、活动和场景，从候选中选出所有适合本系列的卡型。没有特别贴合的专门卡型时，可选择最相近且不冲突的通用卡型。
只返回一个合法的 JSON 对象，顶层为 {}，严格使用示例字段。cardTypes 必填，是至少含一个元素且无重复项的字符串数组。每项必须逐字使用候选中的卡型名称。禁止代码围栏、解释或额外字段。
{"cardTypes":["炎夏型","便装型"]}`
const builtInTypes = Object.values(FORMS).flat().map(name => ({ name, description: COSTUME[name] }))
const pick = items => items[Math.floor(Math.random() * items.length)]
const drawFrom = (cardTypes, customForms) => rarity => {
  const name = pick(cardTypes)
  return drawCardDetails(rarity, name, customForms?.find(form => form.name === name))
}

export function registerSeriesStudio({ ctx, get, post, read, ensure, checkMutation, mutateOnce }) {
  const controller = new AbortController()
  const coverJobs = new Map()
  const publishing = new Set()
  ctx.router.post('/series/cover/upload', async (req, res, next) => {
    try {
      ensure()
      const url = await ctx.holoCards.saveSeriesCover(req.body?.data)
      res.json({ url })
    } catch (error) { next(error) }
  })
  const touch = state => {
    refreshManifests(state)
    state.rosterVersion = (state.rosterVersion || 0) + 1
    state.cardsVersion = (state.cardsVersion || 0) + 1
  }
  get('/series/studio', () => {
    const state = ensure(true)
    const actors = state.roster.filter(a => a.active !== false).map(({ id, name }) => ({ id, name })).sort(compareCharacterNames)
    return { actors, nextSeriesId: state.nextSeriesId || 7 }
  })
  post('/series/target', (body, present) => {
    mutateOnce('series-target', body, [body.seriesId], state => {
      if (!state.series.some(s => s.id === body.seriesId && s.cards.length)) throw new Error('系列尚未发行')
      state.collectingSeriesId = body.seriesId
    })
    return { state: present() }
  })
  post('/series/publish', async (body, present) => {
    const args = [body.name, body.theme, body.characterIds, body.coverUrl, body.coverCharacterId, body.accent, body.randomCharacters]
    const { token, prior } = checkMutation('series-publish', body, args)
    if (prior) return { state: present(null), seriesId: prior.value }
    if (publishing.has(token)) throw fault('系列正在发行中，请稍候', 409)
    const saved = ensure(true)
    const input = validateSeriesInput(body, saved.roster)
    validateCover(input.coverUrl)
    publishing.add(token)
    try {
      const customForms = saved.customForms || []
      const cardTypes = await selectCardTypes(input, [...builtInTypes, ...customForms])
      ensure(true)
      const { value: seriesId } = mutateOnce('series-publish', body, args, state => {
        const current = validateSeriesInput(body, state.roster)
        const id = state.nextSeriesId++
        state.series.push(makeSeries(id, { ...current, cardTypes }, 'custom', drawFrom(cardTypes, customForms)))
        touch(state)
        return id
      })
      return { state: present(null), seriesId }
    } finally { publishing.delete(token) }
  })
  async function selectCardTypes({ name, theme }, candidates) {
    const turnData = `系列名称：${name}\n系列描述：${theme}\n可用卡型：\n${candidates.map(({ name, description }) => `- ${name}：${description}`).join('\n')}`
    // low: one classification pass over existing card types; the game rolls the cards.
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(120000)])
    const raw = await ctx.llm.complete({ scope: 'series-types', rules: TYPE_RULES, worldScope: 'photo', turnData,
      scanData: `系列名称：${name}\n系列描述：${theme}`,
      task: `根据用户指定的系列描述「${theme}」筛选适合的卡型，严格返回 cardTypes JSON 对象。` },
    { responseFormat: 'json', thinkingEffort: 'low', signal })
    signal.throwIfAborted()
    let result
    try { result = JSON.parse(raw) } catch {}
    const types = result?.cardTypes
    const names = new Set(candidates.map(type => type.name))
    if (!result || Object.keys(result).length !== 1 || !Array.isArray(types) || !types.length ||
        new Set(types).size !== types.length || types.some(type => !names.has(type))) {
      throw fault('模型未返回有效的卡型列表，请重试发行', 502)
    }
    return types
  }
  // Explicit append-only expansion API. Existing slots, card IDs and committed
  // packs remain intact; the UI can add expansion authoring without a migration.
  post('/series/expand', (body, present) => {
    mutateOnce('series-expand', body, [body.seriesId, body.count], state => {
      const series = state.series.find(s => s.id === body.seriesId && s.origin === 'custom')
      if (!series) throw new Error('请选择自定义系列')
      if (!Number.isInteger(body.count) || body.count < 20 || body.count > 100 || series.cards.length + body.count > 1000) throw new Error('每次可追加 20–100 张，系列最多 1000 张')
      const actors = series.characterIds.map(id => state.roster.find(a => a.id === id)).filter(Boolean)
      if (!actors.length) throw new Error('没有可用角色')
      appendSeriesCards(series, body.count, actors, series.cardTypes?.length ? drawFrom(series.cardTypes, state.customForms) : undefined)
      touch(state)
    })
    return { state: present(null) }
  })
  post('/series/cover', (body, present) => {
    mutateOnce('series-cover', body, [body.seriesId, body.coverUrl, body.accent, body.coverCharacterId], state => {
      const series = state.series.find(s => s.id === body.seriesId && s.origin === 'custom')
      if (!series) throw new Error('请选择自定义系列')
      validateCover(body.coverUrl, series.coverUrl)
      series.coverUrl = body.coverUrl
      series.coverCharacterId = state.roster.some(actor => actor.id === body.coverCharacterId) ? body.coverCharacterId : null
      if (SERIES_COLORS.includes(body.accent)) series.accent = body.accent
      series.coverRevision++
    })
    return { state: present() }
  })

  get('/series/cover/job/:id', req => ({ job: coverJobs.get(req.params.id)?.job || null }))
  post('/series/cover/discard', body => {
    coverJobs.get(body.id)?.controller.abort()
    coverJobs.delete(body.id)
    return {}
  })
  post('/series/cover/generate', body => {
    const state = read()
    const series = state.series?.find(item => item.id === body.seriesId && item.origin === 'custom')
    if (body.seriesId != null && !series) throw fault('请选择自定义系列')
    const input = validateSeriesInput(series ? { ...series, coverCharacterId: body.coverCharacterId, randomCharacters: true } : body, state.roster)
    input.coverCharacterId ??= pick(input.actors).id
    if (!ctx.holoCards?.available()) throw new Error('生图服务暂不可用，可上传封面')
    const job = { id: randomUUID(), status: 'pending' }
    const taskController = new AbortController()
    const signal = AbortSignal.any([controller.signal, taskController.signal, AbortSignal.timeout(300000)])
    coverJobs.set(job.id, { job, controller: taskController })
    void generateCover(input, job, signal).finally(() => {
      if (coverJobs.has(job.id)) setTimeout(() => coverJobs.delete(job.id), 600000).unref()
    })
    return { job }
  })
  async function generateCover(input, job, signal) {
    try {
      const profile = ctx.holoCards.profile(input.coverCharacterId, { variant: 'full' })
      const persona = profile?.persona || ''
      const turnData = `系列名称：${input.name}。用户指定主题：${input.theme}。仅描绘指定主角，其他角色不入镜。`
      // low: one cover illustration; series mechanics and quotas are determined by code.
      const raw = await ctx.llm.complete({ scope: 'series-cover', rules: COVER_RULES, worldScope: 'photo',
        personas: [persona], turnData, scanData: [persona, turnData].join('\n'),
        task: `为「${input.name}」创作封面插画，必须落实用户指定主题：${input.theme}。严格返回 imagePrompt JSON 对象。` },
      { responseFormat: 'json', thinkingEffort: 'low', signal })
      signal.throwIfAborted()
      const parsed = JSON.parse(raw)
      const words = parsed?.imagePrompt?.match(/[a-z]+/gi)?.length || 0
      if (Array.isArray(parsed) || Object.keys(parsed).length !== 1 || words < 40 || words > 180 || /[\u3400-\u9fff]/u.test(parsed.imagePrompt)) throw new Error('封面描述未通过校验，请重试')
      const result = await ctx.holoCards.renderSeriesCover(input.coverCharacterId, parsed.imagePrompt, signal)
      signal.throwIfAborted()
      if (!result?.url) throw new Error('封面生成未返回图片')
      Object.assign(job, { status: 'ready', url: result.url, characterId: input.coverCharacterId })
    } catch (error) {
      Object.assign(job, { status: 'failed', error: error.name === 'TimeoutError' ? '封面制作超时，请重试' : String(error.message).slice(0, 200) })
    }
  }
  return { dispose: () => { controller.abort(); coverJobs.clear() } }
}
