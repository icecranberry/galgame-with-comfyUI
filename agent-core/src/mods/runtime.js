import { resolveMods } from './resolver.js';

// Host services read one compiled snapshot. Do not query SQLite on simulation ticks.
// Publishing after a successful commit leaves existing callers on their original snapshot.
let current = resolveMods([]);
export const activeMods = () => current;
export function publishMods(snapshot) { current = snapshot; }
