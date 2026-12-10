import { removeImageBackground } from '../services/backgroundRemoval.js';

export function prepareHoloCardSubject(data, signal) {
  return removeImageBackground(data, { signal, character: true, tolerance: 10, softEdges: true, sampleBackdrop: true });
}
