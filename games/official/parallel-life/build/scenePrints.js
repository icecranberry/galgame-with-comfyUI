import contactSheet from '../web/assets/ui/choice-scenes.webp?inline'

// Cells are numbered from the top left of the four-by-four location sheet.
const trackCell = {
  academia: 8, showbiz: 1, sport: 10, startup: 5, office: 6, civil: 11, slacker: 13,
  cuisine: 4, mystic: 12, maker: 14,
  xian: 12, system: 0, magical: 3, cthulhu: 12, isekai: 2, rebirth: 9, parallel: 9, meta: 6, love: 15
}
export function scenePrintStyle(frame) {
  if (!frame?.choiceId) return null
  const cell = trackCell[frame.track] ?? 15
  return {
    backgroundImage: 'url(' + contactSheet + ')',
    backgroundSize: '400% 400%',
    backgroundPosition: (cell % 4) * 100 / 3 + '% ' + Math.floor(cell / 4) * 100 / 3 + '%'
  }
}
