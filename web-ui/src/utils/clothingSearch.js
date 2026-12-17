const normalize = text => text.toLowerCase().replaceAll('_', ' ').trim()

// Both catalog pickers resolve an alias to the real tag. Aliases are display
// metadata and must never be submitted to the backend as another tag.
export function searchClothes(entries, query, { rank = false } = {}) {
  const term = normalize(query)
  if (!term) return entries
  const exact = [], nearby = [], rest = []
  for (const entry of entries) {
    const names = [entry.tag, entry.label, ...(entry.aliases || [])].map(normalize)
    if (rank && names.includes(term)) exact.push(entry)
    else if (names.join(' ').includes(term)) (rank ? nearby : rest).push(entry)
    else if (normalize(entry.description || '').includes(term)) rest.push(entry)
  }
  return rank ? exact.concat(nearby, rest) : rest
}
