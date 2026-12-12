// Place names are free text. Anchor the match to this member's *published*
// address, never to an arbitrary mention of the word "宿舍" in the description.
const compact = (value) => String(value ?? '').replace(/\s+/g, '')
const indoor =
  /^(?:内|里|室内|房间|房内|卧室|寝室|书房|客厅|床上|床边|床铺|书桌前?|桌前|窗边|窗前|阳台|沙发上?|休息区|起居室|盥洗室|浴室|卫生间|洗手间|更衣室)?$/
const privatePlace = /盥洗|浴室|卫生间|洗手间|更衣|洗浴|淋浴|沐浴|洗澡|换衣/

function presence(item) {
  if (!item) return 'unknown'
  if (item.homeId !== item.roomId) return 'pending'
  if (item.scheduledSleep && item.sleepAtHome === false) return 'away'
  const location = compact(item.location)
  const home = compact(item.homeName)
  if (!location || /^(未知|不详|未定|待定|未知地点|无|不明|室内|其他|—)$/.test(location)) return 'unknown'
  const suffix = home && location.startsWith(home) ? location.slice(home.length).replace(/^[·/，,的-]+/, '') : null
  const here =
    (suffix !== null && indoor.test(suffix)) ||
    /^(?:自己|自己的|个人|本人|我的)?(?:家里|家中|家|卧室|宿舍|寝室|房间内|公寓卧室|宿舍内|寝室内)$/.test(location)
  if (!here) return 'away'
  if (item.scheduledSleep) return item.woken ? 'awake' : 'sleep'
  if (privatePlace.test(location + item.activity)) return 'private'
  return 'awake'
}

// Matching key fobs and slippers use character IDs so a new time slot or a
// changed nickname cannot swap a person's belongings with their roommate's.
const colors = ['#ce5141', '#21877c', '#5366ae', '#be6a97', '#b9751c', '#7e58a6', '#4f8651', '#388abc', '#975443']
export const rackCapacity = 5
export function rackMembers(people, selected) {
  const index = Math.max(
    0,
    people.findIndex((p) => p.id === selected),
  )
  const start = Math.floor(index / rackCapacity) * rackCapacity
  return people.slice(start, start + rackCapacity)
}

function activityCues(state, item) {
  const inside = ['awake', 'sleep', 'private'].includes(state)
  const activity = state === 'awake' && !item?.woken ? compact(item?.activity) : ''
  const reading = /看书|读书|阅读|笔记|复习|学习|写作|作业|备考|研读|文档|写日记|读小说|读报/.test(activity)
  const tea =
    /泡茶|沏茶|煮茶|品茶|喝茶|饮茶|红茶|绿茶|花茶|热茶|热可可|热牛奶|下午茶|冲咖啡|煮咖啡|喝咖啡|热咖啡|手冲/.test(
      activity,
    ) && !/冰|冷萃|奶茶店|咖啡店|咖啡馆/.test(activity)
  const music = /听歌|听音乐|耳机|听唱片|听播客/.test(activity)
  const notes = []
  if (reading) notes.push('书桌上摊着书')
  if (tea) notes.push('桌上热饮冒着气')
  if (music) notes.push('沙发上放着耳机')
  if (state === 'sleep') notes.push('夜灯亮着 · 拖鞋在床边')
  if (state === 'away') notes.push('拖鞋留在玄关')
  if (inside && !notes.length) notes.push('钥匙已挂好')
  return { inside, reading, tea, music, trace: notes.join(' · ') }
}

const labels = {
  awake: '在房间',
  sleep: '睡眠中',
  private: '室内休整',
  away: '在别处',
  unknown: '位置未明',
  pending: '待生效',
}
export function roomLife(room, activities, characters) {
  const used = new Set()
  const people = room.memberIds.map((id) => {
    const row = activities.get(id)
    const item = row?.roomId === room.id ? row : null
    const state = presence(item)
    const character = characters.get(id)
    if (used.size === rackCapacity) used.clear()
    let color = (id - 1) % colors.length
    while (used.has(color)) color = (color + 1) % colors.length
    used.add(color)
    return {
      ...item,
      id,
      state,
      color: colors[color],
      ...activityCues(state, item),
      name: character?.display_name || '角色',
      avatar: character?.avatar_path,
      label: item?.woken && state === 'awake' ? '临时醒来' : labels[state],
    }
  })
  const awake = people.filter((person) => person.state === 'awake')
  const sleepers = people.filter((person) => person.state === 'sleep')
  const resting = people.filter((person) => person.state === 'private').length
  const present = awake.length + sleepers.length + resting
  const uncertain = people.some((person) => person.state === 'unknown' || person.state === 'pending')
  const light = awake.length ? 'on' : sleepers.length || resting ? 'dim' : 'off'
  let summary = !people.length ? '空房间' : uncertain ? '位置待确认' : '全员在外'
  if (present) summary = present === sleepers.length ? present + ' 人睡眠中' : present + ' 人在房间'
  return { people, awake, sleepers, present, light, summary }
}
