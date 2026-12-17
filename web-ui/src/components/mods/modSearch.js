import { ref, computed } from 'vue'

export function useModSearch(rows) {
  const search = ref('')
  const matched = computed(() => {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean)
    if (!terms.length) return rows.value
    return rows.value.filter(row => {
      const text = [row.id, row.name, row.author, row.description, row.type === 'content' ? '内容包' : '代码扩展']
        .join(' ').toLowerCase()
      return terms.every(term => text.includes(term))
    })
  })
  return { search, matched }
}
