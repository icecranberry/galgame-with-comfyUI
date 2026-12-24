const byName = new Intl.Collator('zh-CN-u-co-pinyin', { sensitivity: 'base', numeric: true })
// 拼音排序中，ICU 用 U+FDD0 加大写字母标记每组汉字的起点。
// 只给汉字找分组，英文名直接用首字母，让两种名字共用 A–Z 顺序。
const pinyinInitials = [...'ABCDEFGHJKLMNOPQRSTWXYZ'].reverse()
const order = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ#'

function initial(name) {
  const [first = ''] = name
  if (/\p{Script=Han}/u.test(first)) {
    return pinyinInitials.find(letter => byName.compare(first, '\uFDD0' + letter) >= 0) || '#'
  }
  return first.normalize('NFKD').toUpperCase().match(/^[A-Z]/)?.[0] || '#'
}

export function sortCharactersByName(characters) {
  const rows = characters.map(character => {
    const name = character.display_name?.trim() || character.name?.trim() || ''
    return { character, name, rank: order.indexOf(initial(name)) }
  })
  rows.sort((a, b) => a.rank - b.rank || byName.compare(a.name, b.name) ||
    byName.compare(String(a.character.id), String(b.character.id)))
  return rows.map(row => row.character)
}
