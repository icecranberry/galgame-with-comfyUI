export const isTeamMode = mode => mode === 'relay'
export const lowStar = card => card.rarity === 'N' || card.rarity === 'R'
export const highStar = card => card.rarity === 'SSR' || card.rarity === 'UR'
export const maxStamina = rarity => ({ UR: 3, SSR: 4, SR: 5 })[rarity] || 6
const lineageNames = { daily: '日常的逆袭', festival: '盛典余韵', armored: '火力压制', awakened: '乖离领域' }

// Count eligible slots before applying thresholds so preparation and combat agree.
export function teamBondProgress(cards) {
  const rows = []
  function add(id, name, members, level = members.length, required = 2, detail = '') {
    if (level) rows.push({ id, name, members: members.map(c => c.id), level, required, detail, active: level >= required })
  }
  for (const [id, name] of Object.entries(lineageNames)) add(id, name, cards.filter(c => c.lineage === id))
  if (cards.length <= 3) {
    const classes = new Set(cards.map(c => c.classId))
    add('balanced', '三色均衡', cards, classes.size, 3)
    let specialists = []
    for (const id of classes) {
      const members = cards.filter(c => c.classId === id)
      if (members.length > specialists.length) specialists = members
    }
    add('specialist', '同阶特化', specialists, specialists.length, 3, specialists[0]?.classId)
    const low = Math.min(2, cards.filter(lowStar).length), high = Number(cards.some(highStar))
    add('ace', '王牌带奇兵', cards, low + high, 3, `N/R ${low}/2 · SSR/UR ${high}/1`)
  }
  for (const id of new Set(cards.map(c => c.characterId))) {
    const members = cards.filter(c => c.characterId === id)
    add('parallel', '平行自我', members, new Set(members.map(c => c.formPrefix)).size, 2, members[0].characterName)
  }
  const partners = new Set()
  let partnerLevel = 0
  let partnerTag = ''
  for (const tag of new Set(cards.flatMap(c => c.characterTraits || []))) {
    const members = cards.filter(c => c.characterTraits?.includes(tag))
    const level = new Set(members.map(c => c.characterId)).size
    if (level > partnerLevel) { partnerLevel = level; partnerTag = tag }
    if (level >= 2) for (const member of members) partners.add(member)
  }
  add('partners', '默契搭档', [...partners], partnerLevel, 2, partnerTag)
  return rows
}

// Members identify the cards eligible to assist one another. Each bond pays once.
export function teamBonds(cards) {
  const bonds = teamBondProgress(cards).filter(row => row.active)
    .map(({ id, name, level, members }) => ({ id, name, level, members }))
  const burst = bonds.find(b => b.level === 3 && (b.id in lineageNames || b.id === 'parallel'))
  return { bonds, bonusPercent: Math.min(3, bonds.length) * 15, burst: burst?.id || null }
}

export function meetsTrendLineup(trend, mode, cards, bondCount) {
  if (cards.length !== (isTeamMode(mode) ? 3 : 1)) return false
  switch (trend) {
    case 'festival': return cards.some(card => card.lineage === 'festival')
    case 'upset': return cards.some(card => card.rarity === 'N')
    case 'light': return cards.every(card => ['N', 'R', 'SR'].includes(card.rarity))
    case 'bonds': return isTeamMode(mode) && (bondCount ?? teamBonds(cards).bonds.length) >= 2
    default: return false
  }
}
