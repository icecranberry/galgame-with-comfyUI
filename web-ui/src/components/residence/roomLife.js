import { residencePresence } from '../../../../agent-core/src/shared/residencePresence.js'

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
  const activity = state === 'awake' && !item?.woken ? String(item.activity ?? '').replace(/\s+/g, '') : ''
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
    const item = id === 'user' ? { activity: room.userHome ? '在家' : '外出' } : row?.roomId === room.id ? row : null
    const state = id === 'user' ? (room.userHome ? 'awake' : 'away') : residencePresence(item)
    const character = characters.get(id)
    if (used.size === rackCapacity) used.clear()
    let color = id === 'user' ? 0 : (id - 1) % colors.length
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
