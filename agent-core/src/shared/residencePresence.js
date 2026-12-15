// Place names are free text. Anchor the match to this member's *published*
// address, never to an arbitrary mention of the word "宿舍" in the description.
const compact = (value) => String(value ?? '').replace(/\s+/g, '')
const indoor =
  /^(?:内|里|室内|房间|房内|卧室|寝室|书房|客厅|床上|床边|床铺|书桌前?|桌前|窗边|窗前|阳台|沙发上?|休息区|起居室|盥洗室|浴室|卫生间|洗手间|更衣室)?$/
const privatePlace = /盥洗|浴室|卫生间|洗手间|更衣|洗浴|淋浴|沐浴|洗澡|换衣/

export function residencePresence(item) {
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
