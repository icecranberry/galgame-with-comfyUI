const registry = new Map()
export function configureSeries(series = []) {
  registry.clear()
  for (const item of series) registry.set(Number(item.id), item)
}
export function seriesInfo(id) {
  return registry.get(Number(id)) || { id, name: ['日常与微光', '华彩礼装', '异界武装', '乖离与秘藏'][(id - 1) % 4],
    accent: ['#f5b800', '#e6324b', '#2b66ff', '#e62e8a'][(id - 1) % 4],
    coverUrl: `./assets/street/series-${(id - 1) % 4 + 1}.png` }
}
