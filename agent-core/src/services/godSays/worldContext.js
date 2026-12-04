import { getDb } from '../../db/index.js';
import { worldEventContext } from './worldEvents.js';

export function getGodWorldContext(characterIds = null, { prose = false } = {}) {
  return worldEventContext(getDb(), characterIds, new Date(), { activeOnly: true, prose });
}
