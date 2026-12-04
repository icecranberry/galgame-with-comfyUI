import { canonicalFeatureId } from './featureCatalog.js';

// The released v4.8.0 call sites that passed requestClass: 'fast', including
// requests that inherited a captured route. Keep this independent of queue priority.
export const LEGACY_FAST_FEATURE_IDS = new Set([
  'private.reply', 'private.dream', 'private.murmur',
  'group.reply', 'group.lull',
  'schedule.peek',
  'character.recruit', 'character.recruitSearch', 'character.register', 'character.recruitVision',
  'events.branch', 'events.finish',
  'town.eventChoice', 'town.eventChoiceEnding',
  'god.peek',
]);

// These modules also contain tasks that ran on the slow connection.
export const LEGACY_FAST_MODULE_IDS = new Set(
  Array.from(LEGACY_FAST_FEATURE_IDS, canonicalFeatureId).filter(id => !id.includes('.'))
);
