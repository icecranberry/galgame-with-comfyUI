import { normalizeVertexRegion, parseServiceAccount } from './vertex-client.js';

// OpenAI-compatible local servers may intentionally have an empty key. Keep it distinct from a missing field.
export function canRestoreStoredLlmProfile(profile) {
  if (!profile) return false;
  if (profile.connectionType === 'magpie') return true;
  if (!profile.model?.trim()) return false;
  try {
    if (profile.connectionType === 'vertexai') {
      normalizeVertexRegion(profile.vertexRegion || 'global');
      parseServiceAccount(profile.vertexServiceAccount);
      return true;
    }
    return (!profile.connectionType || profile.connectionType === 'openai') && typeof profile.apiKey === 'string'
      && ['https:', 'http:'].includes(new URL(profile.baseURL).protocol);
  } catch { return false; }
}

// Preserve unknown fields from older versions when repairing partially readable settings.
export function parseStoredLlmProfiles(raw) {
  if (raw == null) return { profiles: [], damaged: false };
  let value;
  try { value = JSON.parse(raw); }
  catch { return { profiles: [], damaged: true }; }
  let damaged = !Array.isArray(value);
  const recovered = Array.isArray(value?.profiles) ? value.profiles : [value];
  const rows = damaged ? recovered : value;
  const profiles = [];
  const ids = new Set();
  for (const row of rows) {
    if (typeof row?.id !== 'string' || !row.id.trim() || ids.has(row.id)) {
      damaged = true;
      continue;
    }
    ids.add(row.id);
    const profile = { ...row };
    for (const key of ['name', 'apiKey', 'baseURL', 'model', 'connectionType', 'vertexRegion', 'thinkingMode', 'createdAt']) {
      if (Object.hasOwn(profile, key) && typeof profile[key] !== 'string') {
        delete profile[key];
        damaged = true;
      }
    }
    if (!profile.name?.trim()) {
      profile.name = profile.id;
      damaged = true;
    }
    if (Object.hasOwn(profile, 'vertexServiceAccount') && typeof profile.vertexServiceAccount !== 'string') {
      const account = profile.vertexServiceAccount;
      profile.vertexServiceAccount = account && typeof account === 'object' && !Array.isArray(account) ? JSON.stringify(account) : '';
      damaged = true;
    }
    for (const key of ['headers', 'extraBody']) {
      if (Object.hasOwn(profile, key) && (!profile[key] || typeof profile[key] !== 'object' || Array.isArray(profile[key]))) {
        delete profile[key];
        damaged = true;
      }
    }
    if (Object.hasOwn(profile, 'backgroundConcurrency') && !['number', 'string'].includes(typeof profile.backgroundConcurrency)) {
      delete profile.backgroundConcurrency;
      damaged = true;
    }
    profiles.push(profile);
  }
  return { profiles, damaged };
}
