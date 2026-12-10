// Compatibility entry for tools that explicitly install the shared model.
import { backgroundRemovalModelPath } from '../services/backgroundRemovalModel.js';

export function cardModelPath(signal) {
  return backgroundRemovalModelPath(signal, { download: true });
}
