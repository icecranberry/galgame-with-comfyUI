import contactSheet from '../web/assets/ui/choice-scenes.webp?inline'

// Cells are numbered from the top left of the four-by-four location sheet.
const trackCell = {
  field: 2, craft: 14, kitchen: 4, stage: 1, care: 11, market: 5, archive: 8, veil: 12,
  bonds: 15, journey: 3
}
const closeups = {
  'childhood-mudbank': 13, 'childhood-quiet-desk': 8, 'childhood-names': 9, 'childhood-crystal': 0,
  'school-weather': 0, 'school-ferry': 13, 'school-sound': 0, 'school-clinic': 7,
  'school-print': 9, 'school-oral': 0, 'school-resonator': 0, 'school-relay': 10,
  'youth-estuary': 13, 'youth-quartet': 3, 'youth-classroom': 8, 'youth-cut-room': 6,
  'youth-moon-post': 3, 'youth-ward': 7, 'youth-debt-stall': 4,
  'debut-forecast': 13, 'debut-night-line': 3, 'debut-subtitles': 6, 'debut-shared-tools': 14,
  'debut-negatives': 9, 'debut-double': 6, 'prime-wetland': 13, 'prime-supper': 11,
  'prime-charter': 7, 'prime-counterpart': 15, 'prime-mobile-therapy': 7, 'prime-lease': 11,
  'midlife-floodgate': 13, 'midlife-council': 11, 'midlife-lens': 0,
  'twilight-respite': 15, 'twilight-memoirs': 15, 'twilight-box-vigil': 15,
  'retirement-star-count': 12, 'retirement-letters': 15, 'retirement-home-museum': 15,
  'ascension-aurora-conductor': 12, 'ascension-time-clinic': 7,
  'ascension-bridge-deed': 12, 'ascension-long-cut': 6,
  'school-bench': 10, 'youth-distance': 3, 'youth-one-way': 13, 'debut-hometown': 15,
  'prime-care-leave': 7, 'prime-meet-again': 11, 'midlife-far-care': 7,
  'retirement-address-book': 9, 'ascension-nomad': 12
}

export function scenePrintStyle(frame) {
  if (!frame?.choiceId) return null
  const cell = closeups[frame.choiceId] ?? trackCell[frame.track] ?? 15
  return {
    backgroundImage: 'url(' + contactSheet + ')',
    backgroundSize: '400% 400%',
    backgroundPosition: (cell % 4) * 100 / 3 + '% ' + Math.floor(cell / 4) * 100 / 3 + '%'
  }
}
