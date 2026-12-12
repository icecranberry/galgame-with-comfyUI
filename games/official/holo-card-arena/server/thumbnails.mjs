import { createHash } from 'node:crypto'
import { useThumbnailCanvas } from './thumbnailCanvas.mjs'
import { cardPrintAssetRevision } from '../printCache.mjs'

const fields = ['id', 'name', 'characterName', 'formPrefix', 'rarity', 'seriesId', 'seriesNumber', 'number', 'classId',
  'skillName', 'skillEffect', 'atk', 'hp', 'breaks', 'isFoil',
  'artUrl', 'cutoutUrl', 'sceneSubjectUrl', 'fallbackPortrait', 'artLayout', 'seriesArt', 'seriesAccent', 'revealInk']

export function thumbnailSignature(card) {
  return createHash('sha256').update(JSON.stringify([thumbnailPrintRevision,
    cardPrintAssetRevision(card, thumbnailAssetVersions), ...fields.map(key => card[key] ?? null)])).digest('hex')
}

export async function renderThumbnail(card, canvas) {
  useThumbnailCanvas(canvas)
  const { createPrints } = await import('../scene/print.js')
  const prints = createPrints({ loadImage: canvas.loadImage })
  try {
    const sheet = prints.sheet('flat-front', { ...card, previewUrl: undefined }, 320, undefined, undefined, { thumbnail: true })
    await sheet.ready()
    return await sheet.canvas.encode('webp', 82)
  } finally { prints.dispose() }
}
