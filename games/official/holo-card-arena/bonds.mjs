export const isTeamMode = mode => mode === 'relay' || mode === 'cup'
export const lowStar = card => card.rarity === 'N' || card.rarity === 'R'
export const highStar = card => card.rarity === 'SSR' || card.rarity === 'UR'
export const maxStamina = rarity => ({ UR: 3, SSR: 4, SR: 5 })[rarity] || 6
const lineageNames = { daily: '日常的逆袭', festival: '盛典余韵', armored: '火力压制', awakened: '乖离领域' }

// Members identify the cards eligible to assist one another. Each bond pays once.
export function teamBonds(cards) {
  const bonds = []
  function add(id, name, members, level = members.length) {
    if (level >= 2) bonds.push({ id, name, level, members: members.map(c => c.id) })
  }
  for (const [id, name] of Object.entries(lineageNames)) add(id, name, cards.filter(c => c.lineage === id))
  if (cards.length === 3) {
    const classes = new Set(cards.map(c => c.classId))
    if (classes.size === 3) add('balanced', '三色均衡', cards)
    if (classes.size === 1 && cards[0].classId !== 'ex') add('specialist', '同阶特化', cards)
    if (cards.filter(lowStar).length === 2 && cards.some(highStar)) add('ace', '王牌带奇兵', cards)
  }
  for (const id of new Set(cards.map(c => c.characterId))) {
    const members = cards.filter(c => c.characterId === id)
    add('parallel', '平行自我', members, new Set(members.map(c => c.formPrefix)).size)
  }
  const partners = new Set()
  let partnerLevel = 0
  for (const tag of new Set(cards.flatMap(c => c.characterTraits || []))) {
    const members = cards.filter(c => c.characterTraits?.includes(tag))
    const level = new Set(members.map(c => c.characterId)).size
    if (level < 2) continue
    partnerLevel = Math.max(partnerLevel, level)
    for (const member of members) partners.add(member)
  }
  add('partners', '默契搭档', [...partners], partnerLevel)
  const burst = bonds.find(b => b.level === 3 && (b.id in lineageNames || b.id === 'parallel'))
  return { bonds, bonusPercent: Math.min(3, bonds.length) * 15, burst: burst?.id || null }
}
