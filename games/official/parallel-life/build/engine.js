// 平行人生 v4 规则引擎：浏览器播放与服务端权威重放共用，同一 seed 与同一串抉择必得同一人生。
import { events, quietYears, standardTalents, achievements, summary } from './content.js'

export const STATS = { chr: '颜值', int: '智力', str: '体质', mny: '家境' }
export const LIFE_STATS = { ...STATS, spr: '快乐', lif: '寿命' }
export const OPENING_POINTS = 12
export const BASE_SPR = 5
export const TALENT_DRAW_SIZE = 10
export const TALENT_PICK_COUNT = 1
export const RULES_VERSION = 4
export const RARITIES = { common: '凡品 · 白签', rare: '奇遇 · 绿签', epic: '秘闻 · 紫签', legendary: '天命 · 金签' }
export const RANKS = {
  SSR: '载入史册的传奇', SR: '耀眼又离谱的精彩一生', R: '笑泪交织的烟火日常', N: '剧情急刹车的荒诞速通'
}
export const TRACKS = {
  academia: { name: '学术', stat: 'int', ranks: ['大学生', '研究生', '青椒讲师', '教授', '学术泰斗'] },
  showbiz: { name: '演艺', stat: 'chr', ranks: ['横店群演', '十八线网红', '当红艺人', '顶流', '殿堂巨星'] },
  sport: { name: '体育', stat: 'str', ranks: ['体校生', '省队队员', '国家队', '世界冠军', '体坛传奇'] },
  startup: { name: '创业', stat: 'mny', ranks: ['摆摊青年', '小老板', '公司创始人', '上市公司老板', '首富'] },
  office: { name: '打工', stat: 'int', ranks: ['实习生', '打工人', '小组长', '部门总监', 'CEO'] },
  civil: { name: '考编', stat: 'spr', ranks: ['上岸新人', '铁饭碗', '业务骨干', '科室一把手', '单位活化石'] },
  slacker: { name: '躺平', stat: 'spr', ranks: ['家里蹲', '街溜子', '资深钓鱼佬', '城市隐士', '躺平宗师'] },
  cuisine: { name: '厨艺', stat: 'str', ranks: ['炸锅学徒', '夜宵摊神', '私房主理人', '食神评委', '味觉造物主'] },
  mystic: { name: '玄学', stat: 'chr', ranks: ['天桥测字', '赛博神算', '工位风水师', '民间活神仙', '天机掌柜'] },
  maker: { name: '手搓', stat: 'int', ranks: ['拆家电学徒', '维修铺鬼才', '无用发明家', '民间机械师', '赛博鲁班'] }
}
export const LINES = {
  xian: { name: '修仙', tag: '修仙者', ranks: ['炼气', '筑基', '金丹', '元婴', '化神'] },
  system: { name: '系统流', tag: '系统宿主', ranks: ['新手宿主', '签到达人', '任务狂魔', '系统VIP', '系统真相'] },
  magical: { name: '魔法少女', tag: '魔法少女', ranks: ['见习', '正式', '王牌', '传说'] },
  cthulhu: { name: '不可名状', tag: '被注视者', ranks: ['听见低语', '窥见真相', '理智崩坏', '旧日眷属'] },
  isekai: { name: '异世界', tag: '穿越者', ranks: ['转生者', '冒险者', '勇者', '救世主'] },
  rebirth: { name: '重生', tag: '重生者', ranks: ['重生者'] },
  meta: { name: '模拟器觉醒', tag: '觉醒者', ranks: ['面板异常', '看见按钮', '卡出漏洞', '走出屏幕'] }
}
export const ENDINGS = {
  natural: '寿终正寝', frail: '英年早逝', century: '百岁人瑞', accident: '意外离场', burnout: '心力耗尽',
  ascend: '飞升成仙', isekai: '异界传说', cthulhu: '不可名状', system: '系统回收', meta: '破壁而出'
}
export const LOVE = { single: '单身', dating: '恋爱中', married: '已婚', divorced: '离异', widowed: '丧偶' }
export const TIERS = [
  { name: '普通', points: 1 }, { name: '稀有', points: 2 }, { name: '史诗', points: 4 }, { name: '传说', points: 8 }
]
export const ACHIEVEMENTS = achievements
export { standardTalents }

const STAT_KEYS = ['chr', 'int', 'str', 'mny', 'spr']
const SPECIAL_ENDINGS = new Set(['ascend', 'isekai', 'cthulhu', 'system', 'meta'])
const MAX_AGE = 999
const EVENT_RATE = 0.84
// The player is asked at most about once per this many years; dilemmas in between are settled by the character.
const CHOICE_GAP = 8
// Years a career may stay silent before one of its own events is forced.
const TRACK_BEAT = 3
// Between 18 and 60, the heart gets a say at least this often.
const LOVE_BEAT = 4
const limits = { chr: [0, 40], int: [0, 40], str: [0, 40], mny: [-30, 40], spr: [0, 30] }
const PARTNER_NAMES = ['林夕', '周默', '苏晴', '陈安', '许一', '江野', '沈星', '顾遥', '叶舟', '白榆', '程澈', '宋暖',
  '季风', '温言', '陆离', '唐果', '南乔', '秦朗', '夏至', '安然']
const CHILD_NAMES = ['小满', '阿福', '豆豆', '年糕', '汤圆', '元宝', '可乐', '布丁', '饺子', '团团', '橙子', '大壮',
  '小米', '栗子', '多多', '果冻']

const eventById = new Map(events.map(event => [event.id, event]))
// Portals out of the ordinary world; the truck-magnet perk makes this life far more likely to meet one.
const portals = new Set(events.filter(event => (event.when?.world || 'normal') === 'normal' && JSON.stringify(event).includes('"world":"isekai"')).map(event => event.id))
const talentById = new Map(standardTalents.map(talent => [talent.id, talent]))
const pool = events.filter(event => !event.queued)
const byAge = Array.from({ length: 121 }, (_, age) => pool.filter(event => age >= event.age[0] && age <= event.age[1]))
const elderPool = pool.filter(event => event.age[1] > 120)
export const EVENT_TOTAL = events.length

const clamp = (number, min, max) => Math.max(min, Math.min(max, number))
const include = (list, item) => { if (!list.includes(item)) list.push(item) }
const drop = (list, item) => { const index = list.indexOf(item); if (index >= 0) list.splice(index, 1) }
export const talentBrief = talent => talent.brief || talentById.get(talent.id)?.brief || talent.description

const QUOTE_PAIRS = { '「': '」', '『': '』', '“': '”' }
// Narration names the character instead of addressing the player; dialogue inside quotes keeps its 你.
export function named(text, name) {
  const source = String(text ?? '')
  if (!name || name === '你' || !source.includes('你')) return source
  let out = ''
  const open = []
  let ascii = false
  for (let index = 0; index < source.length; index++) {
    const char = source[index]
    if (QUOTE_PAIRS[char]) open.push(QUOTE_PAIRS[char])
    else if (open.length && char === open.at(-1)) open.pop()
    else if (char === '"') ascii = !ascii
    else if (char === '你' && !open.length && !ascii) {
      if (source[index + 1] === '们') { out += name + '他们'; index++ } else out += name
      continue
    }
    out += char
  }
  return out
}
const signed = value => (value > 0 ? '+' : '') + value
const effectText = effect => Object.entries(effect || {}).filter(([, value]) => value)
  .map(([key, value]) => (LIFE_STATS[key] || key) + signed(value)).join(' ')
const PERK_TEXT = {
  luck: { note: '好运事件权重 ×2', detail: '好运、传说事件的抽取权重翻倍。碰运气成功率增加 10 个百分点，上限为 95%。' },
  shield: { note: '颜值减损 ½', detail: '颜值损失减半' },
  calm: { note: '快乐减损 ½', detail: '快乐损失减半' },
  phoenix: { note: '复活 1 次', detail: '濒死时绝境复活一次' },
  watch: { note: '回溯复活 1 次', detail: '死亡时时间倒转，复活一次' },
  rebirth: { note: '重生 · 16 岁', detail: '死后重生回 16 岁一次' },
  isekai: { note: '异界入口概率 ↑', detail: '被泥头车创进异世界的概率大增' }
}
export function talentOpeningChanges(talent) {
  const changes = { ...talent?.statDelta, lif: talent?.rule?.lif }
  return Object.entries(LIFE_STATS).filter(([key]) => changes[key])
    .map(([key, label]) => ({ label, value: changes[key] }))
}
// On the register, distinguish a later trigger or check from a permanent starting attribute.
// The full reading retains all secondary rules and tags.
export function talentRuleNote(talent) {
  const rule = talent?.rule || {}
  if (LINES[rule.line]) return `${rule.lineAge || 0} 岁 · ${LINES[rule.line].name}线`
  if (PERK_TEXT[rule.perk]) return PERK_TEXT[rule.perk].note
  if (rule.every?.years > 0) return `每 ${rule.every.years} 年 ${effectText(rule.every.effect)}`
  if (Number.isInteger(rule.age) && rule.event) return `${rule.age} 岁 · ${effectText(rule.bonus) || '专属事件'}`
  const checks = Object.entries(rule.checkBonus || {}).filter(([, value]) => value)
  if (checks.length) return checks.map(([key, value]) => `${LIFE_STATS[key] || key}检定 ${signed(value)}`).join(' ')
  if (TRACKS[rule.track]) return `${TRACKS[rule.track].name}检定 +2`
  return ''
}
// Plain statements of what a talent actually does, generated from its rule so the card can never drift from the engine.
export function talentEffects(talent) {
  const rule = talent?.rule || {}
  const lines = []
  const stats = talentOpeningChanges(talent).map(({ label, value }) => label + signed(value)).join(' ')
  if (stats) lines.push('出生时 ' + stats)
  if (rule.track && TRACKS[rule.track]) lines.push(`更容易走上${TRACKS[rule.track].name}路，相关检定 +2`)
  for (const [key, value] of Object.entries(rule.checkBonus || {})) if (value) lines.push(`${LIFE_STATS[key] || key}检定 ${signed(value)}`)
  if (rule.every?.years > 0 && effectText(rule.every.effect)) lines.push(`每 ${rule.every.years} 年 ${effectText(rule.every.effect)}`)
  if (Number.isInteger(rule.age) && rule.event) lines.push(`${rule.age} 岁触发专属事件` + (effectText(rule.bonus) ? `（${effectText(rule.bonus)}）` : ''))
  if (rule.line && LINES[rule.line]) lines.push(`${rule.lineAge || 0} 岁开启隐藏线「${LINES[rule.line].name}」`)
  if (PERK_TEXT[rule.perk]) lines.push(PERK_TEXT[rule.perk].detail)
  if (talent?.tags?.length) lines.push('自带标签 ' + talent.tags.map(tag => `「${tag}」`).join(''))
  if (!lines.length && talent?.effect) lines.push(talent.effect)
  return lines
}
export const findEvent = id => eventById.get(id)

function hash(text) {
  let value = 2166136261
  for (let index = 0; index < text.length; index++) value = Math.imul(value ^ text.charCodeAt(index), 16777619)
  return value >>> 0
}
function noise(seed, age, lane) {
  let n = (seed ^ Math.imul(age + 1, 0x9e3779b1) ^ Math.imul(lane + 1, 0x85ebca6b)) >>> 0
  n = Math.imul(n ^ (n >>> 16), 0x21f0aaad)
  n = Math.imul(n ^ (n >>> 15), 0x735a2d97)
  return ((n ^ (n >>> 15)) >>> 0) / 4294967296
}
// A random session ID fixes the hand on both sides of the SDK, including save retries.
export function drawTalents(sessionId, legendaryBoost, kept = []) {
  const seed = hash(sessionId)
  let rollIndex = 0
  const randomBelow = limit => Math.floor(noise(seed, 0, rollIndex++) * limit)
  const weights = { common: 50, rare: 40, epic: 20, legendary: 10 + Math.round(legendaryBoost * 10) }
  const hand = [...kept]
  while (hand.length < TALENT_DRAW_SIZE) {
    const pool = standardTalents.filter(t => !hand.some(other => other.id === t.id || other.name === t.name))
    let pick = randomBelow(pool.reduce((sum, t) => sum + weights[t.rarity], 0))
    hand.push(pool.find(t => (pick -= weights[t.rarity]) < 0))
  }
  for (let i = hand.length - 1; i > 0; i--) {
    const j = randomBelow(i + 1)
    ;[hand[i], hand[j]] = [hand[j], hand[i]]
  }
  return hand
}
// A rebirth replays the same ages with fresh fortune.
const roll = (life, lane) => noise((life.seed + Math.imul(life.loop, 0x632be5ab)) >>> 0, life.age, lane)
// Fixed for the whole life: a one-off event's chance decides whether this life can meet it at all.
const fate = (life, lane) => noise((life.seed + Math.imul(life.loop, 0x632be5ab)) >>> 0, 0x5eed, lane)

function rules(talents = []) {
  const ctx = { talents, perks: new Set(), checkBonus: {}, tracks: new Set(), every: [], ageEvents: [], lineGates: [], lif: 0 }
  for (const talent of talents) {
    const rule = talent?.rule || {}
    if (rule.perk) ctx.perks.add(rule.perk)
    if (rule.track && TRACKS[rule.track]) ctx.tracks.add(rule.track)
    for (const [key, value] of Object.entries(rule.checkBonus || {})) ctx.checkBonus[key] = (ctx.checkBonus[key] || 0) + value
    if (rule.every?.years > 0) ctx.every.push({ ...rule.every, talent })
    if (Number.isInteger(rule.age) && rule.event) ctx.ageEvents.push({ talent, age: rule.age, text: rule.event, bonus: rule.bonus })
    if (rule.line && LINES[rule.line]) ctx.lineGates.push({ talent, line: rule.line, age: rule.lineAge || 0, text: rule.lineText })
    ctx.lif += Number(rule.lif) || 0
  }
  return ctx
}

export function baseLifespan(stats) {
  return clamp(Math.round(61 + stats.str * 1.6 + stats.spr * 0.6 + stats.mny * 0.4), 45, 95)
}
export function validAllocation(allocation, bonus = 0) {
  if (!allocation || typeof allocation !== 'object') return false
  const values = Object.keys(STATS).map(key => allocation[key])
  return values.every(value => Number.isInteger(value) && value >= 0) &&
    values.reduce((sum, value) => sum + value, 0) === OPENING_POINTS + bonus
}

export function startLife(seed, talents, allocation, options = {}) {
  const stats = { ...Object.fromEntries(Object.keys(STATS).map(key => [key, allocation[key]])), spr: BASE_SPR }
  for (const talent of talents) for (const [key, delta] of Object.entries(talent.statDelta || {})) {
    if (limits[key]) stats[key] = clamp(stats[key] + delta, ...limits[key])
  }
  const ctx = rules(talents)
  const tags = []
  for (const talent of talents) for (const tag of talent.tags || []) include(tags, tag)
  if (stats.mny <= 1) include(tags, '寒门')
  if (stats.mny >= 7) include(tags, '豪门')
  return {
    rulesVersion: RULES_VERSION, seed: seed >>> 0, name: String(options.name || '你'), prev: options.prev || null,
    peer: options.peer || null, selfPrev: options.selfPrev || null,
    lifeNo: Number(options.lives) || 1, unlocked: [],
    age: -1, loop: 0, stats, peak: { ...stats }, opening: { ...stats },
    lifespan: clamp(baseLifespan(stats) + ctx.lif, 30, 130),
    talentIds: talents.map(talent => talent.id), tags, triggered: [], queue: [],
    track: null, rank: 0, best: {}, lines: {}, world: 'normal',
    love: 'single', partner: '', partners: 0, kids: [],
    rebirthReady: false, reborn: false, saved: [], lastChoice: 0, zeroSpr: 0, trackBeat: 0, loveBeat: 14,
    counts: { choices: 0, wins: 0, fails: 0 }, highlights: 0,
    logs: [], trail: [], choices: {}, pending: null, result: null
  }
}

function render(life, text, partner = life.partner) {
  return named(String(text || '')
    .replaceAll('{me}', life.name).replaceAll('{partner}', partner || 'TA')
    .replaceAll('{child}', life.kids.at(-1) || '孩子')
    .replaceAll('{prev}', life.prev?.name || '另一个你').replaceAll('{prevAge}', String(life.prev?.age ?? '?'))
    .replaceAll('{prevEnd}', life.prev?.ending || '不知所终')
    .replaceAll('{peer}', life.peer?.name || '隔壁那位').replaceAll('{peerAge}', String(life.peer?.age ?? '?'))
    .replaceAll('{peerTitle}', life.peer?.title || '平行路人').replaceAll('{peerEnd}', life.peer?.ending || '不知所终')
    .replaceAll('{selfPrev}', life.selfPrev?.title || '另一个自己').replaceAll('{selfPrevAge}', String(life.selfPrev?.age ?? '?'))
    .replaceAll('{selfPrevEnd}', life.selfPrev?.ending || '不知所终'), life.name)
}

// Losing a line's identity tag (the system leaves, the eldritch gaze turns away) ends that line's events; its best rank still scores.
const lineActive = (life, id) => Boolean(life.lines[id]) && (!LINES[id] || life.tags.includes(LINES[id].tag))
function within(value, range) {
  return !Array.isArray(range) || (value >= (range[0] ?? -Infinity) && value <= (range[1] ?? Infinity))
}
export function matches(life, when = {}, talentIds = life.talentIds) {
  if ((when.world || 'normal') !== life.world) return false
  for (const [key, value] of Object.entries(when.min || {})) if ((life.stats[key] ?? 0) < value) return false
  for (const [key, value] of Object.entries(when.max || {})) if ((life.stats[key] ?? 0) > value) return false
  if (when.tags && !when.tags.every(tag => life.tags.includes(tag))) return false
  if (when.anyTags && !when.anyTags.some(tag => life.tags.includes(tag))) return false
  if (when.notTags?.some(tag => life.tags.includes(tag))) return false
  if (when.events && !when.events.every(id => life.triggered.includes(id))) return false
  if (when.notEvents?.some(id => life.triggered.includes(id))) return false
  if (when.talents && !when.talents.some(id => talentIds.includes(id))) return false
  if (when.track !== undefined) {
    const track = when.track
    if (track === 'none' ? life.track : track === 'any' ? !life.track
      : !(Array.isArray(track) ? track : [track]).includes(life.track)) return false
  }
  if (when.rank && !(life.track && within(life.rank, when.rank))) return false
  if (when.best && !Object.entries(when.best).every(([id, rank]) => (life.best[id] || 0) >= rank)) return false
  if (when.line && !lineActive(life, when.line)) return false
  if (when.lineRank && !(when.line && within(life.lines[when.line] || 0, when.lineRank))) return false
  if (when.noLine && lineActive(life, when.noLine)) return false
  if (when.love && !when.love.includes(life.love)) return false
  if (when.kids && !within(life.kids.length, when.kids)) return false
  if (when.prev !== undefined && Boolean(life.prev) !== when.prev) return false
  if (when.peer !== undefined && Boolean(life.peer) !== when.peer) return false
  if (when.selfPrev !== undefined && Boolean(life.selfPrev) !== when.selfPrev) return false
  if (when.reborn !== undefined && life.reborn !== when.reborn) return false
  return true
}

function add(life, ctx, effect = {}, deltas) {
  for (const [key, raw] of Object.entries(effect)) {
    let delta = Number(raw) || 0
    if (!delta) continue
    if (key === 'lif') {
      life.lifespan = clamp(life.lifespan + delta, life.age + 1, MAX_AGE + 1)
      deltas.lif = (deltas.lif || 0) + delta
      continue
    }
    if (!limits[key]) continue
    if (delta < 0 && ((key === 'chr' && ctx.perks.has('shield')) || (key === 'spr' && ctx.perks.has('calm')))) {
      delta = Math.min(-1, Math.round(delta / 2))
    }
    const before = life.stats[key]
    life.stats[key] = clamp(before + delta, ...limits[key])
    const real = life.stats[key] - before
    if (real) deltas[key] = (deltas[key] || 0) + real
  }
}

function enterTrack(life, id, rank = 1) {
  if (!TRACKS[id]) return
  if (life.track !== id) life.trackBeat = life.age - 1
  life.track = id
  life.rank = clamp(rank, 1, 5)
  life.best[id] = Math.max(life.best[id] || 0, life.rank)
}
function enterLine(life, id) {
  if (!LINES[id]) return
  if (!life.lines[id]) life.lines[id] = 1
  include(life.tags, LINES[id].tag)
}
function partnerName(life) {
  const used = new Set(life.formerPartners || [])
  const names = PARTNER_NAMES.filter(name => !used.has(name))
  return names[Math.floor(roll(life, 31 + life.partners) * names.length)] || PARTNER_NAMES[0]
}

// Applies one outcome object; returns the log fields it produced.
function apply(life, ctx, outcome, entry) {
  const was = { track: life.track, rank: life.rank, lines: { ...life.lines }, love: life.love, partner: life.partner,
    kids: life.kids.length, world: life.world }
  add(life, ctx, outcome.effect, entry.deltas)
  for (const tag of outcome.untag || []) if (life.tags.includes(tag)) { drop(life.tags, tag); include(entry.lost, tag) }
  for (const tag of outcome.tags || []) if (!life.tags.includes(tag)) { include(life.tags, tag); include(entry.gained, tag) }
  const set = outcome.set || {}
  if (set.track === null) { life.track = null; life.rank = 0 }
  else if (set.track) enterTrack(life, set.track, set.rank || 1)
  else if (set.rank && life.track) enterTrack(life, life.track, set.rank)
  if (set.rankUp && life.track) {
    const next = life.rank + set.rankUp
    if (next <= 0) { life.track = null; life.rank = 0 } else enterTrack(life, life.track, Math.min(5, next))
  }
  if (set.line) enterLine(life, set.line)
  if (set.lineUp && LINES[set.lineUp] && set.line !== set.lineUp) {
    if (!life.lines[set.lineUp]) enterLine(life, set.lineUp)
    else life.lines[set.lineUp] = Math.min(LINES[set.lineUp].ranks.length, life.lines[set.lineUp] + 1)
  }
  if (set.world === 'isekai' || set.world === 'normal') life.world = set.world
  if ((set.love === 'dating' || set.love === 'married') && !life.partner) {
    life.partner = partnerName(life)
    life.partners += 1
    life.love = 'dating'
  }
  if (set.love === 'married') life.love = 'married'
  else if (['single', 'divorced', 'widowed'].includes(set.love) && life.partner) {
    life.formerPartners = [...(life.formerPartners || []), life.partner]
    life.partner = ''
    life.love = set.love
  }
  if (set.kid) {
    const names = CHILD_NAMES.filter(name => !life.kids.includes(name))
    life.kids.push(names[Math.floor(roll(life, 47 + life.kids.length) * names.length)] || '老' + (life.kids.length + 1))
  }
  if (set.rebirth) life.rebirthReady = true
  if (outcome.next?.id && eventById.has(outcome.next.id)) {
    life.queue.push({ age: life.age + Math.max(1, outcome.next.delay || 1), id: outcome.next.id })
  }
  if (outcome.ending && ENDINGS[outcome.ending]) entry.ending = outcome.ending
  else if (outcome.fatal) entry.ending = 'accident'
  // A breakup line still names the partner who just left; a first date names the new one.
  entry.text = render(life, outcome.text, life.partner || was.partner)
  entry.notes = lifeNotes(life, was)
}
const LOVE_NOTE = { dating: '脱单', married: '结婚', single: '分手', divorced: '离婚', widowed: '丧偶' }
// Short badges for every status change an outcome caused, so a promotion never hides inside the prose.
function lifeNotes(life, was) {
  const notes = []
  const role = (id, rank) => TRACKS[id].name + '·' + TRACKS[id].ranks[rank - 1]
  if (life.track !== was.track) {
    if (was.track) notes.push('离开 · ' + TRACKS[was.track].name)
    if (life.track) notes.push('入行 · ' + role(life.track, life.rank))
  } else if (life.track && life.rank !== was.rank) notes.push((life.rank > was.rank ? '晋升 · ' : '降级 · ') + role(life.track, life.rank))
  for (const [id, rank] of Object.entries(life.lines)) {
    if (rank === was.lines[id]) continue
    notes.push((was.lines[id] ? '突破 · ' : '觉醒 · ') + LINES[id].name + '·' + LINES[id].ranks[rank - 1])
  }
  if (life.love !== was.love) notes.push(LOVE_NOTE[life.love] + (life.partner ? ' · ' + life.partner : ''))
  if (life.kids.length > was.kids) notes.push('添丁 · ' + life.kids.at(-1))
  if (life.world !== was.world) notes.push(life.world === 'isekai' ? '穿越 · 异世界' : '回到现实')
  return notes
}

function newEntry(life, kind, extra = {}) {
  return { age: life.age, kind, text: '', deltas: {}, gained: [], lost: [], notes: [], mood: 'normal', ...extra }
}
function weightOf(life, ctx, event) {
  let weight = event.weight ?? 5
  const track = event.when?.track
  if (typeof track === 'string' && TRACKS[track] && life.track === track) weight *= ctx.tracks.has(track) ? 4 : 3
  if (event.when?.line) weight *= 3
  if (event.when?.prev || event.when?.peer || event.when?.selfPrev || event.when?.talents) weight *= 2
  if (event.when?.love) weight *= 1.5
  if (ctx.perks.has('luck') && (event.mood === 'lucky' || event.mood === 'legend')) weight *= 2
  return weight
}
// A failed promotion can be retried later: promotion dilemmas come back after a cooldown.
const promotions = new Set(events.filter(event => event.when?.rank && /"rankUp":\s*[1-9]/.test(JSON.stringify(event.choices || []))).map(event => event.id))
const repeatable = event => Boolean(event.repeat || promotions.has(event.id))
const isLove = event => Boolean(event.when?.love || event.when?.kids)
function candidates(life, ctx) {
  const list = life.age <= 120 ? byAge[life.age] : elderPool.filter(event => life.age >= event.age[0] && life.age <= event.age[1])
  return list.filter(event => {
    if (!repeatable(event) && life.triggered.includes(event.id)) return false
    if (repeatable(event) && event.choices && life.age - (life.logs.findLast(row => row.id === event.id)?.age ?? -99) < 4) return false
    if (!matches(life, event.when)) return false
    if (event.choices && visibleChoices(life, event).length < 2) return false
    if (event.chance === undefined) return true
    const chance = ctx.perks.has('isekai') && portals.has(event.id) ? Math.min(0.6, event.chance * 10) : event.chance
    return (repeatable(event) ? roll : fate)(life, hash(event.id) % 9973) < chance
  })
}
function pick(life, ctx, list, lane) {
  if (!list.length) return null
  const weights = list.map(event => weightOf(life, ctx, event))
  let target = roll(life, lane) * weights.reduce((sum, weight) => sum + weight, 0)
  for (let index = 0; index < list.length; index++) {
    target -= weights[index]
    if (target <= 0) return list[index]
  }
  return list.at(-1)
}
function drawEvent(life, ctx) {
  const dueIndex = life.queue.findIndex(item => item.age <= life.age)
  if (dueIndex >= 0) {
    const [item] = life.queue.splice(dueIndex, 1)
    const event = eventById.get(item.id)
    // A queued sequel whose premise no longer holds (no longer married, already home) is dropped.
    if (event && matches(life, event.when)) return event
  }
  const list = candidates(life, ctx)
  const priority = list.filter(event => event.priority)
  if (priority.length) return pick(life, ctx, priority, 7)
  // Career beat: a job that has been silent for a while gets the floor.
  if (life.track && life.age - life.trackBeat >= TRACK_BEAT) {
    const own = list.filter(event => event.when?.track === life.track)
    if (own.length) return pick(life, ctx, own, 9)
  }
  if (life.world === 'normal' && life.age >= 18 && life.age <= 60 && life.age - life.loveBeat >= LOVE_BEAT) {
    const own = list.filter(isLove)
    if (own.length) return pick(life, ctx, own, 11)
  }
  // Hidden lines and an empty world (isekai) always produce an event when one is eligible.
  if (roll(life, 3) >= EVENT_RATE && life.world === 'normal') return null
  return pick(life, ctx, list, 5)
}
function quietScene(life) {
  const bands = quietYears.filter(band => (band.world || 'normal') === life.world && life.age >= band.age[0] && life.age <= band.age[1])
  const scenes = bands.flatMap(band => band.scenes)
  return render(life, scenes.length ? scenes[Math.floor(roll(life, 13) * scenes.length)] : '这一年平平无奇，连日历都懒得翻页。')
}

function yearlyRules(life, ctx) {
  const entries = []
  for (const gate of ctx.lineGates) {
    if (gate.age === life.age && !life.lines[gate.line]) {
      enterLine(life, gate.line)
      entries.push(newEntry(life, 'talent', { text: render(life, gate.text || `「${gate.talent.name}」发动：你踏上了${LINES[gate.line].name}之路。`), mood: 'legend', talent: gate.talent.name }))
    }
  }
  for (const item of ctx.ageEvents) {
    if (item.age !== life.age) continue
    const entry = newEntry(life, 'talent', { mood: 'lucky', talent: item.talent.name })
    entry.text = render(life, item.text)
    add(life, ctx, item.bonus, entry.deltas)
    entries.push(entry)
  }
  return entries
}
function ageing(life, ctx, entry) {
  const deltas = entry.deltas
  if (life.age > 0) for (const every of ctx.every) if (life.age % every.years === 0) {
    add(life, ctx, every.effect, deltas)
    include(entry.notes, '天赋 · ' + every.talent.name)
  }
  if (life.lines.xian >= 2) return
  if (life.age >= 45 && life.age % 4 === 0) add(life, ctx, { chr: -1 }, deltas)
  if (life.age >= 55 && life.age % 3 === 0) add(life, ctx, { str: -1 }, deltas)
  if (life.age >= 60 && life.stats.str <= 3 && roll(life, 17) < 0.35) add(life, ctx, { lif: -1 }, deltas)
}

export function stepYear(life, talents) {
  if (life.pending || life.result) return life
  const ctx = rules(talents)
  life.age += 1
  if (life.age === 16 && !life.reborn) life.at16 = { ...life.stats }
  const entries = yearlyRules(life, ctx)
  if (life.age === 0 && !life.loop) entries.unshift(birth(life, talents))
  const event = drawEvent(life, ctx)
  let entry
  // Only turning points, crossroads and the first dilemma after a quiet stretch wait for the player.
  const asks = event?.choices && (event.priority || event.major || life.age - life.lastChoice >= CHOICE_GAP)
  if (!event) entry = newEntry(life, 'quiet', { text: quietScene(life) })
  else {
    if (!repeatable(event)) include(life.triggered, event.id)
    if (life.track && event.when?.track === life.track) life.trackBeat = life.age
    if (isLove(event)) life.loveBeat = life.age
    entry = newEntry(life, event.choices ? 'choice' : 'event', { id: event.id, mood: event.mood || 'normal', major: Boolean(event.major) })
    if (event.choices) entry.text = render(life, event.text)
    else apply(life, ctx, event, entry)
    if (event.mood === 'lucky' || event.mood === 'legend') life.highlights += 1
  }
  if (event?.choices && !asks) {
    // The character settles minor dilemmas alone; the log still shows the option and how the roll went.
    life.logs.push(...entries, entry)
    const options = visibleChoices(life, event)
    const weights = options.map(({ choice }) => 0.5 + probability(life, ctx, event, choice).value)
    let target = roll(life, 61) * weights.reduce((sum, weight) => sum + weight, 0)
    const option = options.find((_, index) => (target -= weights[index]) <= 0) || options.at(-1)
    const result = resolve(life, ctx, event, option, event.id + '@' + life.age, true)
    ageing(life, ctx, result)
    return endYear(life, ctx, result)
  }
  ageing(life, ctx, entry)
  life.logs.push(...entries, entry)
  if (event?.choices) {
    life.pending = event.id + '@' + life.age + (life.loop ? '-r' + life.loop : '')
    return life
  }
  return endYear(life, ctx, entry)
}
function birth(life, talents) {
  const entry = newEntry(life, 'talent', { mood: 'lucky', birth: true })
  const names = talents.map(talent => `「${talent.name}」`).join('')
  const slips = talents.length === 1 ? `一张写着${names}的签` : `${names}三张签`
  entry.text = render(life, names ? `你出生了，手里攥着${slips}。` : '你出生了。')
  for (const talent of talents) {
    for (const [key, delta] of Object.entries(talent.statDelta || {})) if (delta && limits[key]) entry.deltas[key] = (entry.deltas[key] || 0) + delta
    if (talent.rule?.lif) entry.deltas.lif = (entry.deltas.lif || 0) + talent.rule.lif
  }
  return entry
}

function endYear(life, ctx, entry) {
  if (life.stats.mny < 0) include(life.tags, '负债'); else drop(life.tags, '负债')
  for (const key of STAT_KEYS) life.peak[key] = Math.max(life.peak[key] ?? 0, life.stats[key])
  unlock(life, ctx, entry, false)
  // One compact row per lived year feeds the attribute chart without copying stats into every log entry.
  life.trail.push([life.age, ...STAT_KEYS.map(key => life.stats[key])])
  // Children bounce back: despair only counts once the character is old enough to brood.
  if (life.age < 14 && life.stats.spr <= 0) life.stats.spr = 1
  if (life.age < 14 && life.stats.str <= 0) life.stats.str = 1
  life.zeroSpr = life.stats.spr <= 0 ? life.zeroSpr + 1 : 0
  // A body at zero lands in hospital; money buys the odds of walking out again.
  if (life.stats.str <= 0 && life.age >= 14 && roll(life, 71) < clamp(0.35 + life.stats.mny * 0.05, 0.25, 0.85)) {
    add(life, ctx, { str: 1, mny: -1 }, entry.deltas)
    include(entry.notes, '住院调养')
  }
  // Two more years at zero and the body gives out.
  life.zeroStr = life.stats.str <= 0 ? (life.zeroStr || 0) + 1 : 0
  if (entry.ending) return finish(life, ctx, entry.ending, entry)
  if (life.zeroSpr >= 3) return finish(life, ctx, 'burnout')
  if (life.zeroStr >= 3 && life.age >= 3) return finish(life, ctx, life.age < 50 ? 'frail' : 'natural', null, render(life, '体质耗尽，你在一个普通的下午安静地退出了这局游戏。'))
  if (life.age + 1 >= life.lifespan || life.age >= MAX_AGE) return finish(life, ctx, life.age >= 99 ? 'century' : life.age < 50 ? 'frail' : 'natural')
  return life
}

const DEATH_TEXT = {
  natural: '你在睡梦中走完了这辈子，表情像抢到了特价鸡蛋。',
  frail: '身体的电池比预想中先没电，你在病床上把这局提前交卷。',
  century: '你吹灭了第一百多根蜡烛，满意地合上了眼睛。',
  accident: '人生的进度条突然拉满，你还没来得及存档。',
  burnout: '你累到连快乐都没力气了，人生的进度条提前走完。'
}
function finish(life, ctx, ending, entry = null, text = '') {
  if (!SPECIAL_ENDINGS.has(ending)) {
    const save = ['phoenix', 'watch'].find(perk => ctx.perks.has(perk) && !life.saved.includes(perk))
    if (save) {
      life.saved.push(save)
      life.lifespan = Math.max(life.lifespan, life.age + 11)
      life.zeroSpr = 0
      const revive = newEntry(life, 'talent', { mood: 'legend' })
      revive.text = render(life, save === 'watch' ? '怀表的指针咔哒倒转三格，你又站在了出事前一秒。' : '你在最后一刻诈尸般坐起：绝境反杀，这局还没完！')
      add(life, ctx, { spr: 3, str: life.stats.str <= 0 ? 3 : 1 }, revive.deltas)
      life.logs.push(revive)
      return life
    }
    if ((life.rebirthReady || ctx.perks.has('rebirth')) && !life.reborn) return rebirth(life, ctx, ending)
  }
  const death = newEntry(life, 'death', { mood: SPECIAL_ENDINGS.has(ending) ? 'legend' : 'crisis', ending })
  death.text = text || (SPECIAL_ENDINGS.has(ending) ? `结局达成：${ENDINGS[ending]}。` : render(life, DEATH_TEXT[ending]))
  if (!entry) life.logs.push(death)
  life.ending = ending
  life.result = outcome(life, ending)
  unlock(life, ctx, entry || death, true)
  return life
}
function rebirth(life, ctx, ending) {
  const death = newEntry(life, 'death', { mood: 'crisis', ending })
  death.text = render(life, DEATH_TEXT[ending])
  life.logs.push(death)
  life.reborn = true
  life.loop += 1
  const base = life.at16 || life.opening
  life.stats = { ...base, int: clamp(base.int + 4, ...limits.int), mny: clamp(base.mny + 2, ...limits.mny), spr: clamp(base.spr + 2, ...limits.spr) }
  life.age = 15
  life.lifespan = clamp(baseLifespan(life.stats) + ctx.lif, 40, 130)
  life.track = null
  life.rank = 0
  life.world = 'normal'
  life.love = 'single'
  life.partner = ''
  life.kids = []
  life.queue = []
  life.zeroSpr = 0
  life.lastChoice = 15
  life.trackBeat = 15
  life.loveBeat = 15
  life.tags = life.tags.filter(tag => Object.values(LINES).some(line => line.tag === tag))
  enterLine(life, 'rebirth')
  life.triggered = life.triggered.filter(id => !eventById.get(id)?.priority)
  const wake = newEntry(life, 'talent', { mood: 'legend', text: render(life, '……你猛地睁开眼，窗外蝉鸣震耳。你回到了 16 岁的那个夏天，脑子里装着一整辈子的剧透。') })
  wake.age = 16
  life.logs.push(wake)
  return life
}

export function visibleChoices(life, event) {
  return (event?.choices || []).map((choice, index) => ({ choice, index })).filter(({ choice }) => !choice.when || matches(life, choice.when))
}
function trackBonus(ctx, event, choice) {
  const related = [event.when?.track, choice.success?.set?.track, choice.result?.set?.track]
  return related.some(id => typeof id === 'string' && ctx.tracks.has(id)) ? 2 : 0
}
// Success rate plus the part of it that the talents contributed, so the card can credit them.
function probability(life, ctx, event, choice) {
  if (choice.check) {
    const bonus = (ctx.checkBonus[choice.check.stat] || 0) + trackBonus(ctx, event, choice)
    const value = (life.stats[choice.check.stat] ?? 0) + bonus
    return { value: clamp(0.5 + (value - choice.check.dc) * 0.07, 0.05, 0.95), bonus }
  }
  if (typeof choice.chance === 'number') {
    const luck = ctx.perks.has('luck') ? 0.1 : 0
    return { value: clamp(choice.chance + luck, 0.02, 0.95), bonus: luck ? 1 : 0 }
  }
  return { value: 1, bonus: 0 }
}
const pendingId = life => life.pending?.split('@')[0]

// The pending dilemma with every visible option and its exact success rate.
export function pendingChoice(life, talents) {
  if (!life.pending) return null
  const event = eventById.get(pendingId(life))
  const ctx = rules(talents)
  return {
    key: life.pending, id: event.id, age: life.age, text: render(life, event.text), major: Boolean(event.major), mood: event.mood || 'normal',
    options: visibleChoices(life, event).map(({ choice, index }) => {
      const odds = probability(life, ctx, event, choice)
      return {
        id: String(index), label: render(life, choice.label),
        kind: choice.check ? 'check' : typeof choice.chance === 'number' ? 'chance' : 'safe',
        stat: choice.check?.stat || null, probability: odds.value, bonus: odds.bonus
      }
    })
  }
}

export function choose(life, talents, key, choiceId) {
  if (!life.pending || life.pending !== key) throw new Error('当前没有这个抉择')
  const event = eventById.get(pendingId(life))
  const option = visibleChoices(life, event).find(({ index }) => String(index) === String(choiceId))
  if (!option) throw new Error('这个选项不可用')
  const ctx = rules(talents)
  const entry = resolve(life, ctx, event, option, key, false)
  life.choices[key] = {
    id: String(option.index), eventId: event.id, label: entry.label, age: life.age, success: entry.success, risky: entry.risky,
    probability: entry.probability, stat: entry.stat, major: Boolean(event.major), situation: render(life, event.text), text: entry.text,
    scene: event.scene || '', deltas: entry.deltas, gained: entry.gained, lost: entry.lost, notes: entry.notes
  }
  life.pending = null
  life.lastChoice = life.age
  return endYear(life, ctx, entry)
}
// Rolls one option and logs its outcome; auto marks a dilemma the character settled without asking.
function resolve(life, ctx, event, option, key, auto) {
  const { choice } = option
  const risky = Boolean(choice.check) || typeof choice.chance === 'number'
  const chance = probability(life, ctx, event, choice).value
  const success = risky ? roll(life, 101 + option.index + (hash(key) % 997)) < chance : true
  const outcome = risky ? (success ? choice.success : choice.fail) : choice.result
  const entry = newEntry(life, 'outcome', {
    id: event.id, label: render(life, choice.label), risky, success, probability: chance, auto,
    stat: choice.check?.stat || null, mood: risky ? (success ? 'lucky' : 'crisis') : 'normal', major: Boolean(event.major)
  })
  apply(life, ctx, outcome || { text: '你做出了选择，命运假装没看见。' }, entry)
  life.logs.push(entry)
  life.counts.choices += 1
  if (risky) life.counts[success ? 'wins' : 'fails'] += 1
  return entry
}

export function toCheckpoint(life, talents) {
  let guard = 0
  while (!life.pending && !life.result && guard++ < 2200) stepYear(life, talents)
  return life.pending || (life.result ? 'final' : null)
}

function score(life, ending) {
  const statPart = STAT_KEYS.reduce((sum, key) => sum + clamp(life.peak[key] ?? 0, 0, 25), 0) * 0.42
  const agePart = Math.min(life.age, 100) * 0.3 + clamp((life.age - 100) / 40, 0, 8)
  const ranks = Object.values(life.best)
  const trackPart = (ranks.length ? Math.max(...ranks) * 4.5 : 0) + ranks.filter(rank => rank >= 3).length * 1.5
  const linePart = Object.values(life.lines).reduce((sum, rank) => sum + rank, 0) * 2.5
  const familyPart = (life.love === 'married' ? 3 : 0) + Math.min(3, life.kids.length) + Math.min(2, life.partners * 0.5)
  const bonus = { ascend: 14, isekai: 10, system: 6, cthulhu: 6, meta: 12, century: 5 }[ending] || 0
  return Math.round(statPart + agePart + trackPart + linePart + familyPart + Math.min(10, life.highlights * 0.4) + bonus)
}
function outcome(life, ending) {
  const value = score(life, ending)
  const rank = value >= 92 ? 'SSR' : value >= 74 ? 'SR' : value >= 55 ? 'R' : 'N'
  return { ending, endingName: ENDINGS[ending], score: value, rank, age: life.age, title: title(life, ending) }
}
function title(life, ending) {
  if (SPECIAL_ENDINGS.has(ending)) return ENDINGS[ending]
  const lines = Object.entries(life.lines).sort((a, b) => b[1] - a[1])
  if (lines.length && lines[0][0] !== 'rebirth') return `${LINES[lines[0][0]].name}·${LINES[lines[0][0]].ranks[lines[0][1] - 1]}`
  const best = Object.entries(life.best).sort((a, b) => b[1] - a[1])[0]
  if (best) return TRACKS[best[0]].ranks[best[1] - 1]
  return life.age >= 99 ? '百岁闲人' : '自由人'
}

export const trackLabel = life => life.track ? `${TRACKS[life.track].name}·${TRACKS[life.track].ranks[life.rank - 1]}` :
  life.age < 7 ? '幼崽' : life.age < 18 ? '学生' : life.age >= 60 ? '退休老人' : '无业游民'
export const lineLabels = life => Object.entries(life.lines).map(([id, rank]) => `${LINES[id].name}·${LINES[id].ranks[rank - 1]}`)
export const loveLabel = life => life.partner ? `${LOVE[life.love]}·${life.partner}` : LOVE[life.love]

// level spreads every table onto the same 0–6 scale so the verdict colours line up across rows.
function grade(list, value) {
  const found = list.findIndex(item => value <= item.max)
  const index = found < 0 ? list.length - 1 : found
  return { ...list[index], level: Math.round(index * 6 / Math.max(1, list.length - 1)) }
}
// The original simulator's seven-line verdict: five peaks, age and total.
export function lifeSummary(life) {
  if (!life.result) return []
  return [
    ...STAT_KEYS.map(key => ({ key, label: LIFE_STATS[key], value: life.peak[key] ?? 0, ...grade(summary[key], life.peak[key] ?? 0) })),
    { key: 'age', label: '享年', value: life.age, ...grade(summary.age, life.age) },
    { key: 'total', label: '总评', value: life.result.score, ...grade(summary.total, life.result.score) }
  ].map(row => ({ ...row, text: named(row.text, life.name) }))
}

const asList = value => Array.isArray(value) ? value : [value]
function satisfied(cond, life, talents, lives) {
  const rarities = talents.map(talent => talent.rarity)
  const checks = {
    ending: value => asList(value).includes(life.ending),
    ageMin: value => life.age >= value, ageMax: value => life.age <= value,
    peakMin: value => Object.entries(value).every(([key, min]) => (life.peak[key] ?? 0) >= min),
    peakMax: value => Object.entries(value).every(([key, max]) => (life.peak[key] ?? 0) <= max),
    finalMin: value => Object.entries(value).every(([key, min]) => (life.stats[key] ?? 0) >= min),
    finalMax: value => Object.entries(value).every(([key, max]) => (life.stats[key] ?? 0) <= max),
    track: value => Object.entries(value).every(([id, rank]) => (life.best[id] || 0) >= rank),
    anyTrack: value => Object.values(life.best).some(rank => rank >= value),
    tracks: value => Object.keys(life.best).length >= value,
    line: value => Object.entries(value).every(([id, rank]) => (life.lines[id] || 0) >= rank),
    lines: value => Object.keys(life.lines).length >= value,
    tags: value => value.every(tag => life.tags.includes(tag)),
    love: value => asList(value).includes(life.love),
    partners: value => life.partners >= value, kids: value => life.kids.length >= value,
    rank: value => asList(value).includes(life.result?.rank), scoreMin: value => (life.result?.score || 0) >= value,
    choices: value => life.counts.choices >= value, wins: value => life.counts.wins >= value, fails: value => life.counts.fails >= value,
    talentRarity: value => rarities.includes(value), talents: value => value.some(id => life.talentIds.includes(id)),
    reborn: value => life.reborn === value, lives: value => lives >= value
  }
  return Object.entries(cond || {}).every(([key, value]) => checks[key] ? checks[key](value) : false)
}
export function evaluateAchievements(life, talents, lives = 1) {
  return achievements.filter(item => satisfied(item.cond, life, talents, lives)).map(item => item.id)
}
// Conditions that can only grow during a life; these unlock the moment they hold instead of waiting for the ending.
const GROWING = new Set(['ageMin', 'peakMin', 'track', 'anyTrack', 'tracks', 'line', 'lines', 'tags', 'love', 'partners', 'kids',
  'choices', 'wins', 'fails', 'talentRarity', 'talents', 'reborn', 'lives'])
function unlock(life, ctx, entry, final) {
  if (!life.unlocked) return
  const fresh = achievements.filter(item => !life.unlocked.includes(item.id) &&
    (final || Object.keys(item.cond || {}).every(key => GROWING.has(key))) && satisfied(item.cond, life, ctx.talents, life.lifeNo || 1))
  if (!fresh.length) return
  life.unlocked.push(...fresh.map(item => item.id))
  entry.achievements = [...(entry.achievements || []), ...fresh.map(item => item.id)]
}
export function achievementPoints(ids = []) {
  const unlocked = new Set(ids)
  return achievements.reduce((sum, item) => sum + (unlocked.has(item.id) ? TIERS[item.tier]?.points || 0 : 0), 0)
}
// Achievement points slowly widen the next draw: a few more opening points and better odds for gold talents.
export function metaBonus(ids = []) {
  return bonusesForPoints(achievementPoints(ids))
}
export function bonusesForPoints(points) {
  return { points, opening: Math.min(4, Math.floor(points / 15)), legendary: Math.min(1, points / 80) }
}
export const seenEventIds = life => [...new Set(life.logs.map(entry => entry.id).filter(Boolean))]
