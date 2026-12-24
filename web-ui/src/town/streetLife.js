// 街头、相谈和入口用同一份服务端快照。只把确实发生的事说出来，打开地图不推进事件。
const HOUR = 3600000
const needs = {
  satiety: ['肚子饿了', '刚才肚子叫得好响……想先找点吃的。'],
  energy: ['有点困了', '眼皮都快合上了，真想找个地方打个盹。'],
  social: ['想找人说说话', '你来了！我正想找个人聊两句。'],
  fun: ['想找点乐子', '今天有点闷。你有没有碰上什么好玩的事？'],
  comfort: ['想歇歇脚', '站得有点累了，咱们找个舒服的地方坐坐吧。'],
  security: ['有些不安', '心里有点不踏实。能陪我待一会儿吗？'],
}
const changes = {
  career: '工作有了新变化', household: '家里的新变化', home_upgrade: '家里添了新东西',
  shop: '店里的消息', succession: '店铺交接', family: '家里的近况',
  wish: '心愿有了下文', mentoring: '师徒间的消息', invitation: '赴约之后',
}
const personal = new Set(['home_upgrade', 'household', 'family'])
const urgent = (kind, text, line, eventId) => ({ kind, text, line, eventId, priority: 5 })
const fresh = (now, at, hours) => now >= at && now - at < hours * HOUR

function changeFor(person, life, record) {
  const { career, household, wish, business, memory } = life
  const actor = record.actorId === person.actorId
  switch (record.kind) {
    case 'household':
      if (household) return { kind: 'home', text: '和' + household.peer + '同住了', line:
        '我和' + household.peer + '搬到' + household.home + '了。我们约好了，' + household.time + '一起' + household.action + '。' }
      break
    case 'home_upgrade':
      if (household?.family?.level) return { kind: 'home', text: household.family.project + '完工了', line:
        '我和' + household.peer + '总算把' + household.family.project + '收拾好了。下次来坐坐吧！' }
      break
    case 'career':
    case 'succession':
      if (actor && career) return { kind: 'work', text: '现在是' + career.title, line:
        '你听说了吗？我现在在' + career.workplace + '做' + career.title + '了。' +
        (career.next ? '接下来还想跟人多学学' + career.skill + '。' : '以后也想带带新人。') }
      break
    case 'shop':
      if (actor && career && business && career.venueKey === record.venueKey) return { kind: business.status === 'closed' || business.status === 'strained' ? 'low' : 'work',
        text: business.label, line: career.workplace + '最近' + business.label + '。' + (business.reason ? business.reason + '。' : '') }
      break
    case 'wish':
      if (actor && wish?.memory) return { kind: 'wish', text: wish.memory.success ? '心愿实现了！' : '换个心愿试试', line:
        (wish.memory.success ? '我一直想「' + wish.memory.name + '」，终于做到了！' : '「' + wish.memory.name + '」的事，我打算先缓一缓。') +
        '接下来想「' + wish.name + '」。' }
      break
    case 'invitation':
      if (actor && memory && !memory.heard && memory.at === record.at) return { kind: 'bond', text: '还记得那次约定', line: memory.greeting }
      break
  }
}

// 同一次相聚只呈现给仍停留在原地的两个人。按等距投影的前后选已有朝向，走动后交还移动系统。
const exchanges = {
  share: ['day', '聊得正起劲', '还有呢？', '刚刚和{peer}聊了一会儿，一转眼就过去这么久了。'],
  quiet: ['bond', '一起静坐', '这样也很好', '和{peer}坐一会儿，谁都不用说话，也挺自在。'],
  teach: ['work', '琢磨刚才那招', '有点心得了', '刚和{peer}交流了几招，我得趁没忘再练练。'],
  contest: ['work', '再比一场？', '下回再来！', '刚和{peer}切磋过一场，还真有点意犹未尽。'],
  repair: ['bond', '总算说开了', '心里轻松了些', '刚和{peer}聊了聊，心里没那么别扭了。'],
}
function showExchanges(snapshot, residents, moments) {
  const now = snapshot.serverTime
  for (const record of snapshot.localLife.records || []) {
    const scene = exchanges[record.kind]
    if (!scene || !fresh(now, record.at, 1 / 6)) continue
    const a = residents.get(record.actorId), b = residents.get(record.peerId)
    if (!a || !b || a === b || a.locationId == null || a.locationId !== b.locationId) continue
    const venue = snapshot.locations?.find(l => l.id === a.locationId && l.key === record.venueKey)
    if (!venue || Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y)) > 2) continue
    const pair = [a, b]
    if (pair.some(person => {
      const moment = moments.get(person.agentKey)
      return person.path?.length || person.sleeping || person.encounterId || person.life.lowNeed || moment?.peer ||
        moment?.priority >= 4 || moment?.kind === 'low' ||
        Math.max(Math.abs(person.x - venue.x), Math.abs(person.y - venue.y)) > venue.radius
    })) continue
    pair.forEach((person, index) => {
      const peer = pair[1 - index]
      const dy = peer.x + peer.y - person.x - person.y
      moments.set(person.agentKey, { kind: scene[0], text: scene[index + 1], priority: 3, peer: peer.agentKey,
        line: scene[3].replace('{peer}', () => peer.displayName), facing: dy === 0 ? null : dy > 0 ? 'down' : 'up' })
    })
  }
}

function thought(person, { now, hidden, letter, change }) {
  const life = person.life
  const { appointment, conditions, lowNeed, feeling, ties, household, career, wish, memory } = life
  if (appointment?.until > now) {
    const { ready, delayed, name } = appointment
    const line = delayed ? '咱们的约定我记着呢。' + delayed + '，得晚一点了。'
      : ready ? '我到' + name + '啦，就在这里等你。' : '说好了在' + name + '碰面，我一有空就过去。'
    return urgent('meet', delayed ? '得晚一点了' : ready ? '在等你呢' : '和你有约', line, appointment.eventId)
  }
  if (letter) return urgent('letter', letter.title, letter.line, letter.eventId)
  const low = conditions?.filter(c => c.low && c.place).sort((a, b) => a.value - b.value)[0]
  if (low) return { kind: 'low', priority: 4, text: low.name + '不足', line:
    '我的' + low.name + '快跟不上了。' + (low.wait ? '得等到' + low.wait + '才能去' : '想去') + low.place + low.label + '。' }
  const recent = change && changeFor(person, life, change)
  if (recent) return { ...recent, priority: 4, source: change.source }
  if (!hidden && household?.tension) return { kind: 'low', priority: 3, text: '家里有点别扭',
    line: '最近和' + household.peer + '闹了点别扭，想找个机会坐下来好好谈谈。' }
  const need = needs[lowNeed]
  if (need) return { kind: 'low', priority: 3, text: need[0], line: need[1] }
  const tie = ties?.find(t => t.topic && (t.jealousy > 0 || fresh(now, t.lastMet, 6)))
  if (tie) return { kind: tie.jealousy ? 'low' : 'bond', priority: 3, text: tie.jealousy ? '有点失落' :
    tie.note === 'repair' ? '和' + tie.name + '和好了' : tie.rivalry >= 10 ? '想再比一场' : '想起了' + tie.name, line: tie.topic }
  if (memory?.greeting && fresh(now, memory.at, 12)) return { kind: 'bond', priority: 2, text: '想和你说两句', line: memory.greeting }
  if (life.aim) return { kind: 'work', priority: 2, text: '想学做' + life.aim.title,
    line: '我想去' + life.aim.workplace + '学做' + life.aim.title + '，不知道谁愿意教我呢？' }
  if (career && life.business?.status === 'closed') return { kind: 'low', priority: 2, text: '惦记着店里的事',
    line: career.workplace + '歇业了。我还在想，往后该怎么办。' }
  if (wish && !(hidden && wish.kind === 'home') && (life.reason?.startsWith('心愿') || !life.label || wish.progress)) {
    const step = wish.progress && wish.progress < wish.target && wish.unit === '天' ? '已经坚持了' + wish.progress + '天。' : ''
    return { kind: 'wish', priority: 2, text: wish.name, line: '最近我有个心愿，想「' + wish.name + '」。' + step +
      (wish.kind === 'mastery' && career?.next ? '要是能再练练' + career.skill + '就好了。' : '') }
  }
  if (life.reason && life.destination && life.label && !(hidden && life.destination === household?.home)) {
    return { kind: 'day', priority: 1, text: life.label, line: '有空的话，去' + life.destination + '一起' + life.label + '吧。' }
  }
  if (feeling) return { kind: feeling.value < -0.1 ? 'low' : 'day', priority: 1, text: feeling.label,
    line: feeling.value < -0.1 ? '今天有点提不起劲。陪我说说话吧。' : '见到你真好。你今天过得怎么样？' }
}

// 路线只描述玩家的位置。握手、记忆与奖惩仍由双方实到后的服务端结算确认。
function appointmentNote(person, at, player, moving) {
  const end = player?.path?.at(-1) || player
  const point = at.center || at
  const near = end && Math.max(Math.abs(end.x - point.x), Math.abs(end.y - point.y)) <= (point.radius ?? 0)
  const working = person.action?.type === 'work_shift' && person.action.phase === 'running'
  const waiting = person.sleeping ? '还在休息' : at.approaching ? '正在赶来' : working ? '还在当班' : '有空会赶来'
  const line = at.delayed || (near && !at.ready ? waiting : at.label)
  const title = at.delayed ? '稍后再约' : near ? moving ? '你在赴约路上' : at.ready ? '你们都到了' : '你已到达'
    : at.ready ? '正在等你' : '和你有约'
  return { person, key: 'meet:' + at.eventId, eventId: at.eventId, title, text: at.name + ' · ' + line,
    task: at.delayed || near ? 'story' : 'meet', until: at.until, rank: at.delayed || near ? 1 : at.ready ? 4 : 3 }
}

// 同一居民可能同时在等人、刚搬完家、又有愿望。只选一件，约定和来信优先。
export function streetLife(snapshot, moving) {
  const moments = new Map(), notices = []
  const local = snapshot?.localLife
  if (!local) return { moments, notices }
  const now = snapshot.serverTime
  const residents = new Map(snapshot.agents.filter(a => a.life && a.actorId).map(a => [a.actorId, a]))
  const letters = new Map((local.invitations || []).filter(l => l.until > now).map(l => [l.actorId, l]))
  const milestones = (local.milestones || []).filter(r => changes[r.kind] && fresh(now, r.at, 24) &&
    (r.kind !== 'invitation' || r.eventId) &&
    !(local.privateLife && (personal.has(r.kind) || r.kind === 'wish' || r.kind === 'invitation')))
  for (const [id, person] of residents) {
    const letter = letters.get(id)
    const change = milestones.find(r => r.actorId === id || (personal.has(r.kind) && r.peerId === id))
    const moment = thought(person, { now, hidden: local.privateLife, letter, change })
    if (moment) moments.set(person.agentKey, moment)
    const at = person.life.appointment
    if (at?.until > now) notices.push(appointmentNote(person, at, snapshot.player, moving))
    else if (letter) notices.push({ person, key: letter.eventId, eventId: letter.eventId,
      title: letter.title, text: letter.label + ' · ' + letter.place, task: 'letter', until: letter.until, rank: 2 })
  }
  showExchanges(snapshot, residents, moments)
  // 刚赴完约，可以直接回看那条奇遇的结局。普通动态留给下一次，不和结局抢位置。
  const result = milestones.find(r => r.eventId && fresh(now, r.at, 1) && residents.has(r.actorId))
  if (result && !notices.some(n => n.person.actorId === result.actorId)) {
    const person = residents.get(result.actorId)
    const memory = person.life.memory
    const text = memory?.at === result.at && !memory.heard && memory.text ? memory.text : result.text
    notices.push({ person, eventId: result.eventId, key: result.source,
      title: changes.invitation, text, task: 'result', rank: 2.5, until: result.at + HOUR })
  }
  notices.sort((a, b) => b.rank - a.rank || a.until - b.until)
  if (result) return { moments, notices }
  // 同一时间只留一条生活近况。其他大事仍可在居民身边或「人生」里发现。
  for (const change of milestones) {
    const person = residents.get(change.actorId)
    if (change.eventId || !person || notices.some(n => n.person === person || n.person.actorId === change.peerId)) continue
    notices.push({ person, key: change.source, title: changes[change.kind], text: change.text, task: 'look' })
    break
  }
  return { moments, notices }
}
