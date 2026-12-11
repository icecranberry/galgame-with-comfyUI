// Dynamic artwork carries its own version in the URL. Bundled artwork gets a
// per-file content hash so changing one class/series does not expire every card.
export function cardPrintAssetRevision(card, versions = {}) {
  if (card.mystery) return []
  const urls = [card.artUrl, card.cutoutUrl, card.sceneSubjectUrl, card.fallbackPortrait]
  if (['SSR', 'UR'].includes(card.rarity)) {
    const series = Math.max(1, Number(card.seriesId) || 1)
    urls.push(card.seriesArt || `./assets/series-${(series - 1) % 4 + 1}.webp`)
  }
  if (['N', 'R'].includes(card.rarity)) urls.push(`./assets/street/${card.classId}.png`)
  return [...new Set(urls.filter(Boolean))].map(url => versions[url.split(/[?#]/)[0]] ?? null)
}
