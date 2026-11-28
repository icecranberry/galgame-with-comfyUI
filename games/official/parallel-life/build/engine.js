// Browser playback and authoritative replay share this seeded ruleset.
import events from '../data/events.json' with { type: 'json' }
import quietYears from '../data/quietYears.json' with { type: 'json' }
import standardTalents from '../data/talents.json' with { type: 'json' }
import { branchChoices, directionEchoes } from './lifeBranches.js'
export { branchChoices, stageQuestion } from './lifeBranches.js'

export const STATS = { chr: '颜值', int: '智力', str: '体质', mny: '家境' }
export const OPENING_POINTS = 10
export const TALENT_DRAW_SIZE = 10
export const TALENT_PICK_COUNT = 3
export const LIFE_STATS = { ...STATS, spr: '心态', lif: '寿元' }
export const RANKS = {
  SSR: '载入史册的传奇', SR: '耀眼又离谱的精彩一生', R: '笑泪交织的烟火日常', N: '剧情急刹车的荒诞速通'
}
export const STAGES = {
  opening: '定签开演', childhood: '童年志趣', school: '少年分岔', youth: '青年十字路',
  debut: '初次独当一面', prime: '巅峰与大劫', midlife: '半程来信', twilight: '暮年抉择',
  retirement: '余生新约', ascension: '百岁破限', final: '终局画卷'
}
export const RARITIES = { common: '凡品 · 白签', rare: '奇遇 · 青签', epic: '秘闻 · 紫签', legendary: '天命 · 金签' }

const routes = {
  business: '商界传奇', hermit: '小镇隐士', food: '深夜美食家', kitchen: '厨房毁灭者 · 黑暗料理界',
  masked: '社恐顶流 · 蒙面之夜', immortal: '异界修仙 · 都市轻修仙', echo: '跨次元重逢',
  heir: '豪门荒诞剧', stage: '世界巡演巨星', naturalist: '山河博物志', science: '观测者手记',
  engineering: '人间造物师', medicine: '灯下行医人', education: '三尺讲台', civic: '街坊议事录',
  cinema: '银幕拾光人', journalism: '街巷著书人', navigation: '渡口航行史', design: '纸上设计室',
  kinship: '亲友之间', traveler: '往来山海间'
}
export const routeLabel = key => routes[key] || '尚未定签'
const eventById = new Map([...events, ...directionEchoes].map(event => [event.id, event]))
const talentById = new Map(standardTalents.map(talent => [talent.id, talent]))
export function talentBrief(talent) {
  return talent.brief || talentById.get(talent.id)?.brief || talent.rule?.branchHint || talent.description
}
const ageEvents = Array.from({ length: 221 }, (_, age) =>
  events.filter(event => !event.queuedOnly && age >= event.age[0] && age <= event.age[1])
)
const clamp = (number, min, max) => Math.max(min, Math.min(max, number))
const limits = { chr: [0, 99], int: [0, 99], str: [0, 99], mny: [-99, 99], spr: [0, 25], lif: [1, 220] }
const baseLifespan = stats => clamp(64 + Math.round(stats.str * 1.15 + stats.mny * 0.35), 55, 92)
const include = (list, item) => { if (!list.includes(item)) list.push(item) }

function noise(seed, age, lane) {
  let n = (seed ^ Math.imul(age + 1, 0x9e3779b1) ^ Math.imul(lane + 1, 0x85ebca6b)) >>> 0
  n = Math.imul(n ^ (n >>> 16), 0x21f0aaad)
  n = Math.imul(n ^ (n >>> 15), 0x735a2d97)
  return ((n ^ (n >>> 15)) >>> 0) / 4294967296
}
function add(stats, effect = {}) {
  for (const [key, delta] of Object.entries(effect)) stats[key] = clamp(stats[key] + delta, ...limits[key])
}
function stageAges(seed) {
  return {
    schoolAge: 14 + Math.floor(noise(seed, 1, 0) * 3),
    youthAge: 21 + Math.floor(noise(seed, 1, 1) * 4),
    primeAge: 34 + Math.floor(noise(seed, 1, 2) * 11),
    twilightAge: 60 + Math.floor(noise(seed, 1, 3) * 13),
    childhoodAge: 8 + Math.floor(noise(seed, 1, 4) * 3),
    debutAge: 26 + Math.floor(noise(seed, 1, 5) * 5),
    midlifeAge: 46 + Math.floor(noise(seed, 1, 6) * 8),
    retirementAge: 76 + Math.floor(noise(seed, 1, 7) * 10)
  }
}
export function validAllocation(value) {
  const keys = Object.keys(STATS)
  return !!value && Object.keys(value).length === keys.length &&
    keys.every(key => Object.hasOwn(value, key) && Number.isInteger(value[key]) &&
      value[key] >= 0 && value[key] <= OPENING_POINTS) &&
    keys.reduce((total, key) => total + value[key], 0) === OPENING_POINTS
}
function chooseRoute(life, talents) {
  const candidates = talents.map(t => t.rule?.route).filter(key => key in routes)
  if (!candidates.length) return life.stats.mny > life.stats.str ? 'business' : 'hermit'
  return candidates[Math.floor(noise(life.seed, 0, 11) * candidates.length)]
}
function registerStage(life, stage) {
  life.pending = stage
  if (!life.history.some(entry => entry.stage === stage)) life.history.push({ stage, age: life.age })
}

// v1 checkpoints contain snapshots of the hand and previously played years. Keep their ages,
// captions and outcomes; enrich missing rule fields and never retroactively award a talent.
export function migrateLife(life, talents = []) {
  if (!life || life.rulesVersion >= 3) return life
  const currentTalents = talents.map(t => talentById.get(t.id) || t)
  const ages = stageAges(life.seed)
  for (const [field, age] of Object.entries(ages)) life[field] ??= age
  if (life.schoolAge === life.youthAge) life.schoolAge -= 1
  if (life.pending && !['opening', 'final'].includes(life.pending)) life.legacyChoiceStage = life.pending
  if (life.rulesVersion === 2) {
    life.rulesVersion = 3
    return life
  }
  const lifespan = clamp(Math.max(life.age + (life.result ? 0 : 1), life.endAge || baseLifespan(life.stats)), 1, 220)
  life.stats.spr ??= 10
  life.stats.lif ??= lifespan
  life.tags ??= [...new Set(currentTalents.flatMap(t => t.tags || []))]
  life.talentIds ??= currentTalents.map(t => t.id)
  life.perks ??= currentTalents.map(t => t.rule?.perk).filter(Boolean)
  life.triggered ??= []
  life.queue ??= []
  life.choices ??= {}
  if (life.choice) life.choices.youth ??= { ...life.choice, age: life.youthAge }
  life.logs ??= []
  let previous = null
  for (const log of life.logs) {
    log.stats = { spr: 10, lif: lifespan, ...log.stats }
    log.deltas ??= previous ? differences(previous, log.stats) : {}
    log.tagsAdded ??= []
    log.tagsRemoved ??= []
    log.mood ??= log.highlight ? 'twist' : 'normal'
    previous = log.stats
  }
  if (!life.history) {
    life.history = [{ stage: 'opening', age: 0 }]
    for (const stage of ['youth', 'prime']) {
      if (life[stage + 'Age'] <= life.age) life.history.push({ stage, age: life[stage + 'Age'] })
    }
    if (life.result || life.pending === 'final') registerStage(life, 'final')
  }
  life.rulesVersion = 3
  return life
}

export function startLife(seed, talents, allocation) {
  if (!validAllocation(allocation) || talents.length !== TALENT_PICK_COUNT ||
    new Set(talents.map(t => t.id)).size !== TALENT_PICK_COUNT)
    throw new Error('起手签或初始属性有误')
  // An unplayed v1 hand still has the original id; exclusive cards retain their exact saved rules.
  const cards = talents.map(t => talentById.get(t.id) || t)
  const stats = { ...allocation, spr: 10, lif: 1 }
  for (const key of [...Object.keys(STATS), 'spr'])
    add(stats, { [key]: cards.reduce((sum, t) => sum + (t.statDelta[key] || 0), 0) })
  stats.lif = clamp(baseLifespan(stats) + cards.reduce((sum, t) => sum + (t.statDelta.lif || 0), 0), 1, 220)
  const life = {
    rulesVersion: 3, seed, age: 0, stats, ...stageAges(seed), talentIds: cards.map(t => t.id),
    perks: cards.map(t => t.rule?.perk).filter(Boolean), tags: [...new Set(cards.flatMap(t => t.tags || []))],
    triggered: [], queue: [], choices: {}, history: [], logs: [], choice: null, highlights: 0, ending: ''
  }
  life.route = chooseRoute(life, cards)
  const year = beginYear(life)
  applyEvent(life, year, drawEvent(life))
  if (stats.mny <= 3) include(life.tags, '寒门')
  if (stats.mny >= 12) include(life.tags, '豪门')
  if (life.talentIds.includes('magic-wand')) {
    schedule(life, { eventId: 'evt_market_magic', delay: 8 })
    schedule(life, { eventId: 'evt_wand_retire', delay: 20 })
  }
  registerStage(life, 'opening')
  year.highlight = true
  record(life, year)
  return life
}

function matches(life, rule) {
  if (!rule) return true
  return Object.entries(rule.minStats || {}).every(([k, n]) => life.stats[k] >= n) &&
    Object.entries(rule.maxStats || {}).every(([k, n]) => life.stats[k] <= n) &&
    (rule.hasTags || []).every(tag => life.tags.includes(tag)) &&
    (rule.notTags || []).every(tag => !life.tags.includes(tag)) &&
    (rule.hasEvents || []).every(id => life.triggered.includes(id)) &&
    (!rule.anyTalents || rule.anyTalents.some(id => life.talentIds.includes(id)))
}
function drawEvent(life) {
  const track = Object.values(life.choices).at(-1)?.track
  const candidates = ageEvents[life.age].filter(event =>
    (!event.track || event.track === track) && matches(life, event.include) && !(event.exclude && matches(life, event.exclude))
  )
  const fresh = candidates.filter(event => !life.triggered.includes(event.id))
  // After a long phase exhausts its eligible deck, keep recent material out of circulation.
  const recent = new Set(life.logs.slice(-9).flatMap(log => log.events || []))
  const rested = candidates.filter(event => !recent.has(event.id))
  let pool = fresh.length ? fresh : rested.length ? rested : candidates
  if (life.perks.includes('detour') && noise(life.seed, life.age, 28) < 0.15) {
    const detours = pool.filter(event => event.mood === 'lucky' || (!life.perks.includes('luck') && event.mood === 'twist'))
    if (detours.length) pool = detours
  }
  const weights = pool.map(event => {
    let weight = event.weight * (event.routes?.includes(life.route) ? 4 : event.routes ? 0.45 : 1)
    if (event.mood === 'lucky' && life.perks.includes('luck')) weight *= 2.5
    if (event.mood === 'lucky' && life.perks.includes('observer') && ['business','heir'].includes(life.route)) weight *= 1.6
    if (event.include?.hasTags || event.include?.anyTalents) weight *= 1.8
    if (event.track) weight *= 2.5
    return weight
  })
  let ticket = noise(life.seed, life.age, 29) * weights.reduce((a, b) => a + b, 0)
  return pool.find((_, i) => (ticket -= weights[i]) < 0) || pool[0]
}
function quietScene(life, year) {
  const chapter = quietYears.find(({ age }) => life.age >= age[0] && life.age <= age[1])
  const recent = new Set(life.logs.slice(-18).map(log => log.quietScene))
  const available = chapter.scenes.map((text, i) => ({ text, id: chapter.age[0] + '/' + i }))
  const fresh = available.filter(scene => !recent.has(scene.id))
  const pool = fresh.length ? fresh : available
  const scene = pool[Math.floor(noise(life.seed, life.age, 91) * pool.length)]
  year.quietScene = scene.id
  year.notes.push(scene.text)
}
function schedule(life, next) {
  if (next && life.age + next.delay <= 220) life.queue.push({ age: life.age + next.delay, eventId: next.eventId })
}
function beginYear(life) {
  return { before: { ...life.stats }, tags: [...life.tags], notes: [], events: [], mood: 'normal', highlight: false, fatal: false }
}
const emphasis = { normal: 0, lucky: 1, twist: 2, crisis: 3, legend: 4 }
function accent(year, mood, highlight = false) {
  if (emphasis[mood] >= emphasis[year.mood]) year.mood = mood
  if (highlight) year.highlight = true
}
function apply(life, year, change) {
  if (change.text) year.notes.push(change.text)
  const effect = { ...change.effect }
  if (effect.chr < 0 && life.perks.includes('shield')) effect.chr = Math.ceil(effect.chr / 2)
  if (effect.spr < 0 && life.age >= 12 && life.age <= 25 && life.perks.includes('calm')) effect.spr = 0
  add(life.stats, effect)
  if (change.removeTags) life.tags = life.tags.filter(tag => !change.removeTags.includes(tag))
  for (const tag of change.addTags || []) include(life.tags, tag)
  schedule(life, change.next)
  if (change.fatal) year.fatal = true
}
function applyEvent(life, year, event) {
  if (!event) return
  apply(life, year, event)
  include(life.triggered, event.id)
  year.events.push(event.id)
  const branch = event.branch?.find(item => matches(life, item.when))
  if (branch) apply(life, year, branch)
  accent(year, event.mood, event.mood === 'legend' || event.mood === 'crisis' ||
    Math.max(...Object.values(event.effect).map(Math.abs)) >= 4)
}
function differences(before, after) {
  return Object.fromEntries(Object.keys(LIFE_STATS).filter(k => before[k] !== after[k]).map(k => [k, after[k] - before[k]]))
}
function record(life, year) {
  if (life.stats.mny < 0) include(life.tags, '负债累累')
  else life.tags = life.tags.filter(tag => tag !== '负债累累')
  const log = {
    age: life.age, text: year.notes.join(' '), deltas: differences(year.before, life.stats),
    tagsAdded: life.tags.filter(tag => !year.tags.includes(tag)), tagsRemoved: year.tags.filter(tag => !life.tags.includes(tag)),
    highlight: year.highlight, mood: year.mood, stats: { ...life.stats }, events: year.events
  }
  if (year.quietScene) log.quietScene = year.quietScene
  if (year.highlight) life.highlights++
  life.logs.push(log)
}
function outcome(life) {
  const { age, stats } = life
  const core = Object.keys(STATS).reduce((sum, key) => sum + clamp(stats[key], 0, 28), 0)
  const score = clamp(Math.round(age * 0.32 + core * 0.42 + stats.spr * 0.5 +
    Math.min(12, life.highlights * 0.4) + (age >= 100 ? 10 : 0)), 0, 100)
  const rank = age < 30 || score < 38 ? 'N' : score < 64 ? 'R' : score < 85 ? 'SR' : 'SSR'
  return { rank, score, title: RANKS[rank], type: life.ending }
}
function finish(life, year, cause) {
  const ascended = life.choices.ascension && life.age > 100
  if (ascended) {
    life.ending = '超凡飞升'
    year.notes.push('最后一卷胶片在星光里放完。你的座位空了，银幕那头有人笑着替下一位观众掀开门帘。')
  } else if (life.age >= 100) {
    life.ending = '百岁收卷'
    year.notes.push('放映机在百年之后停稳。你把一生的票根一张张摊开，给最后一张也盖上了章。')
  } else if (cause === 'collapse') {
    life.ending = '心力耗尽'
    year.notes.push('这一年的风波压过了最后一点余力。你向镜头做了个暂停的手势，这段平行人生在此落幕。')
  } else if (cause === 'accident') {
    life.ending = life.age < 30 ? '意外早退' : '人生戛止'
    year.notes.push('原定明年的戏来不及拍了；放映员留下这格突然失焦的底片，你的故事定格在此刻。')
  } else {
    life.ending = Math.max(...Object.keys(STATS).map(key => life.stats[key])) >= 40 ? '传奇谢幕' : '寿终正寝'
    year.notes.push('胶片走到最后一格。门外还亮着你熟悉的灯，放映台安静地收起了这一卷人生。')
  }
  accent(year, ascended ? 'legend' : cause === 'age' ? 'twist' : 'crisis', true)
  registerStage(life, 'final')
}

function resolveCrisis(life, year) {
  const s = life.stats
  if ((s.spr === 0 || s.mny <= -6) && life.talentIds.includes('phoenix-ash') && !life.phoenixUsed) {
    life.phoenixUsed = true
    add(s, { spr: 9, mny: Math.max(9, 4 - s.mny), str: 2, lif: 4 })
    include(life.tags, '绝地翻盘')
    schedule(life, { delay: 2, eventId: 'evt_phoenix_note' })
    year.notes.push('余烬在手心亮起。你拿最低谷那份无人肯接的订单赌了一回，第一笔预付款给你和小店都续上了气。')
    accent(year, 'legend', true)
  }
  // Someone arriving on their hundredth birthday gets to spend that life-changing choice.
  const centuryChoice = life.age === 100 && s.lif === 100 && !life.choices.ascension && nextStage(life) === 'ascension'
  const cause = year.fatal ? 'accident' : s.spr === 0 ? 'collapse' : life.age >= s.lif && !centuryChoice ? 'age' : null
  if (!cause) return false
  if (life.age < 220 && life.talentIds.includes('old-watch') && !life.watchUsed) {
    life.watchUsed = true
    s.lif = clamp(Math.max(s.lif, life.age) + 12, 1, 220)
    add(s, { spr: 4, str: Math.max(0, 2 - s.str) })
    year.notes.push('怀表在掌心倒转三格。你重新睁开眼，指针从此不再移动，多出的十二年都归你自己。')
    accent(year, 'legend', true)
    year.fatal = false
    return false
  }
  if (life.age < 220 && s.mny >= 14 && !life.medicalUsed) {
    life.medicalUsed = true
    add(s, { mny: -10, str: 4, spr: 5 })
    s.lif = clamp(Math.max(s.lif, life.age) + 8, 1, 220)
    year.notes.push('积蓄终于派上用场。专程赶来的医疗团队把这一页翻了回去，家人带着你重新办好出院手续。')
    accent(year, 'twist', true)
    year.fatal = false
    return false
  }
  finish(life, year, cause)
  return true
}
function talentYear(life, year, talents) {
  for (const talent of talents) {
    const rule = talent.rule
    if (rule?.age === life.age && rule.event) {
      apply(life, year, { text: rule.event, effect: rule.bonus || { spr: 1 } })
      accent(year, 'lucky', true)
    }
  }
  if (life.age % 10 === 0 && life.perks.includes('thrift') && noise(life.seed, life.age, 12) < 0.72)
    apply(life, year, { text: '旧摊主熟悉你的眼光，留下一件错标价的真品，够你赚回整季摊位费。', effect: { mny: 2 } })
  if (life.age % 10 === 0 && life.perks.includes('mayor'))
    apply(life, year, { text: '街坊又推你主持议事会；这回各家的诉求都当场写进了决议。', effect: { chr: 1, spr: 1 } })
  if (life.age % 9 === 0 && life.perks.includes('cats'))
    apply(life, year, { text: '巷口猫群领你找回一件失物，失主给你留了份热饭。', effect: { chr: 1 } })
  if (life.age % 3 === 0 && life.perks.includes('joy')) add(life.stats, { spr: 1 })
}
function openCentury(life, year) {
  if (life.age !== 100) return
  if (life.talentIds.includes('mystery-box')) {
    add(life.stats, { lif: 120 })
    include(life.tags, '百岁开匣')
    year.notes.push('百岁那天，小盒子自己弹开。里面装着一卷一百二十年的空白胶片，第一格正等你来拍。')
    accent(year, 'legend', true)
  }
}
function nextStage(life) {
  // Offer one early and one later invitation per life, in addition to the four major crossroads.
  const early = noise(life.seed, 0, 85) < 0.51 ? 'childhood' : 'debut'
  const late = life.lateInvitation || (noise(life.seed, 0, 86) < 0.5 ? 'midlife' : 'retirement')
  for (const stage of ['school', 'youth', 'prime', 'twilight', early, late])
    if (life.age === life[stage + 'Age'] && !life.history.some(entry => entry.stage === stage)) return stage
  if (life.age === 100 && (life.talentIds.includes('mystery-box') || ['immortal', 'echo'].includes(life.route) ||
    life.tags.includes('摸到灵气') || life.tags.includes('次元共鸣') || life.stats.int >= 22 || life.stats.lif >= 105))
    return 'ascension'
  return null
}

export function stepYear(life, talents = []) {
  migrateLife(life, talents)
  if (life.pending || life.result) return
  ++life.age
  const year = beginYear(life)
  const due = life.queue.filter(item => item.age <= life.age)
  life.queue = life.queue.filter(item => item.age > life.age)
  for (const item of due) {
    const event = eventById.get(item.eventId)
    if (event && matches(life, event.include)) applyEvent(life, year, event)
  }
  openCentury(life, year)
  if (life.stats.str === 0 && noise(life.seed, life.age, 38) < 0.24) {
    year.notes.push('一次原以为寻常的小病让身体再也撑不住，诊室外的灯亮了整夜。')
    year.fatal = true
  }
  if (!resolveCrisis(life, year)) {
    // A delayed consequence deserves a year of its own. Ordinary years may contain only a scene.
    // Ageing, low spirit, scheduled talent effects and mortality keep their usual time even on a quiet year.
    if (!year.notes.length) {
      const quietChance = life.stats.spr <= 3 || life.tags.includes('顽疾缠身') ? 0.32 : 0.54
      if (noise(life.seed, life.age, 90) < quietChance) quietScene(life, year)
      else applyEvent(life, year, drawEvent(life))
    }
    talentYear(life, year, talents)
    if (life.age >= 45 && life.age % 5 === 0 && noise(life.seed, life.age, 37) < (life.age > 75 ? 0.88 : 0.65)) {
      add(life.stats, { str: -1, chr: -1 })
      year.notes.push('旧照片上又添了一层岁月，走完从前的那段路也比往日费力。')
    }
    if (life.age >= 18 && life.age % 3 === 0 && life.tags.includes('996社畜')) add(life.stats, { mny: 1, spr: -1, lif: -1 })
    if (!resolveCrisis(life, year)) {
      const stage = nextStage(life)
      if (stage) {
        registerStage(life, stage)
        accent(year, stage === 'ascension' ? 'legend' : 'twist', true)
      }
    }
  }
  record(life, year)
  if (life.pending === 'final') life.result = outcome(life)
}
export function acknowledge(life, stage, choice) {
  if (life.pending !== stage || stage === 'final') throw new Error('人生拐点已变化')
  if (stage === 'opening') {
    life.pending = null
    return
  }
  let option = branchChoices(life, stage).find(item => item.id === choice?.id)
  if (life.legacyChoiceStage === stage && ['A', 'B', 'C'].includes(choice?.id)) {
    // The host supplies its saved reaction, including the precise old terms that were shown.
    if (choice.effect) option = { ...option, ...choice }
  }
  if (!option) throw new Error('请选择已经解锁的分岔')
  // Merge the choice into this year's report, including the net changes from the preceding birthday.
  const existing = life.logs.at(-1)
  const year = beginYear(life)
  if (existing?.age === life.age) {
    life.logs.pop()
    year.notes.push(existing.text)
    for (const [key, delta] of Object.entries(existing.deltas)) year.before[key] -= delta
    year.tags = year.tags.filter(tag => !existing.tagsAdded.includes(tag)).concat(existing.tagsRemoved)
    year.events.push(...(existing.events || []))
    year.quietScene = existing.quietScene
    year.mood = existing.mood
    if (existing.highlight) life.highlights--
  }
  const selected = {
    id: option.id, label: choice.label || option.label, routeBias: option.routeBias, age: life.age
  }
  for (const key of ['direction', 'sceneTags', 'track']) if (option[key]) selected[key] = option[key]
  life.choices[stage] = selected
  if (stage === 'youth') {
    life.choice = selected
    const earlyVisit = ['market', 'stage', 'craft'].includes(selected.track) ? 0.72 : 0.40
    life.lateInvitation = noise(life.seed, life.age, 86) < earlyVisit ? 'midlife' : 'retirement'
  }
  delete life.legacyChoiceStage
  life.pending = null
  if (option.route) life.route = option.route
  year.notes.push('你选了「' + selected.label + '」。')
  apply(life, year, option)
  if (option.gamble && noise(life.seed, life.age, 51) < option.gamble.chance) {
    apply(life, year, option.gamble)
    accent(year, 'crisis', true)
  }
  accent(year, option.hidden ? 'legend' : 'twist', true)
  resolveCrisis(life, year)
  record(life, year)
  if (life.pending === 'final') life.result = outcome(life)
}
export function toCheckpoint(life, talents) {
  migrateLife(life, talents)
  while (!life.pending && !life.result) stepYear(life, talents)
  return life.pending
}
