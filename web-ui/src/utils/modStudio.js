import { PHOTO_ASPECT_RATIOS, clampPhotoDimension, resizePhoto } from './photoStudioDimensions.js'

// A filter cannot supply sizes outside the same grid as the studio sliders.
export function validStudioFrame(frame) {
  if (!frame || typeof frame !== 'object') return false
  const { width, height, aspectRatio } = frame
  if (width !== clampPhotoDimension(width) || height !== clampPhotoDimension(height)) return false
  if (aspectRatio === 'custom') return true
  return PHOTO_ASPECT_RATIOS.includes(aspectRatio) && ['width', 'height', 'average'].some(anchor => {
    const size = resizePhoto({ width, height, ratio: aspectRatio, anchor })
    return size.width === width && size.height === height
  })
}

// Bind the action to the slot and actor that were on screen when the
// extension received its context. Use the same payload as the tag picker.
export function studioContext(read, apply, changeFrame) {
  const initial = read()
  const slot = initial.duo && initial.slot === 'second' ? 'second' : 'first'
  const subject = value => value === 'user' ? 'user' : Number(value)
  const actor = state => subject(slot === 'second' ? state.secondCharacterId : state.characterId)
  const id = actor(initial)
  const frame = initial.frame && { ...initial.frame }
  return {
    characterId: subject(initial.characterId),
    secondCharacterId: initial.duo ? subject(initial.secondCharacterId) : null,
    duo: !!initial.duo, slot, actorId: id, hasCustomOutfit: !!initial.outfit,
    frame: frame && { ...frame },
    applyFrame(next) {
      const current = read()
      if (typeof changeFrame !== 'function' || !frame || !current.frame || !validStudioFrame(next) ||
          current.characterId !== initial.characterId || current.secondCharacterId !== initial.secondCharacterId ||
          current.duo !== initial.duo || current.slot !== initial.slot ||
          ['width', 'height', 'aspectRatio'].some(k => current.frame[k] !== frame[k])) return false
      return changeFrame({ width: next.width, height: next.height, aspectRatio: next.aspectRatio }) !== false
    },
    applyOutfit(outfit) {
      const current = read()
      if ((id !== 'user' && (!Number.isSafeInteger(id) || id <= 0)) || actor(current) !== id ||
          current.duo !== initial.duo || current.slot !== initial.slot || current.outfit !== initial.outfit) return false
      if (outfit === null) {
        apply({ slot, outfit: null })
        return true
      }
      const text = typeof outfit?.customPrompt === 'string' ? outfit.customPrompt.trim() : ''
      if (!text || text.length > 4000 || /```|\p{Script=Han}/u.test(text)) return false
      apply({ slot, outfit: { tags: [], brief: text.slice(0, 2000), customPrompt: text } })
      return true
    },
  }
}
