import { config, getLlmProfiles } from '../config.js';
import { requestProactive } from '../services/proactiveChatScheduler.js';
import { createReader, positiveId } from './readApi.js';
import { modelService } from './modelApi.js';
import { changeReview } from './reviewChanges.js';
import { digest, modError } from './schema.js';

const defaults = { profileId: '', dailyLimit: 0, contextTokens: 512, proactive: false };
function integer(n, max) {
  if (!Number.isInteger(n) || n < 0 || n > max) throw modError('额度不在允许范围内');
  return n;
}

// Keep management methods on the host. Only the per-activation facade is
// passed to the extension. This is a contract for trusted code, not isolation.
export function createModServices(db) {
  const model = modelService(db);
  const review = changeReview(db);
  db.exec('CREATE TABLE IF NOT EXISTS mod_host_settings(id TEXT PRIMARY KEY, sha256 TEXT NOT NULL, settings TEXT NOT NULL)');
  const read = db.prepare('SELECT settings FROM mod_host_settings WHERE id=? AND sha256=?');
  const save = db.prepare('INSERT OR REPLACE INTO mod_host_settings VALUES(?,?,?)');
  const activeSettings = new WeakMap();
  function settings(pack) {
    if (activeSettings.has(pack)) return activeSettings.get(pack);
    const row = read.get(pack.manifest.id, pack.sha256);
    const value = row ? JSON.parse(row.settings) : { ...defaults };
    activeSettings.set(pack, value);
    return value;
  }
  function bind(pack, signal) {
    const id = pack.manifest.id;
    settings(pack);
    signal.addEventListener('abort', () => review.cancel(signal), { once: true });
    const current = () => settings(pack);
    return {
      allowance(kind) {
        if ((kind === 'memory' || kind === 'emotion') && !config.features[kind]) return 0;
        return current().contextTokens;
      },
      api: {
        read: createReader(db, signal),
        llm: model.bind(id, current, signal),
        actions: {
          propose: input => review.propose(pack, signal, input),
          status(ticket) { signal.throwIfAborted(); return review.status(id, ticket); },
          async requestProactive(characterId) {
            signal.throwIfAborted();
            const allowed = () => !signal.aborted && current().proactive && !config.features.disturbMode;
            return requestProactive(positiveId(characterId), allowed);
          },
        },
      },
    };
  }
  function manage(pack, command) {
    const id = pack.manifest.id;
    const profiles = getLlmProfiles().map(({ id, name }) => ({ id, name }));
    if (command?.action === 'settings') {
      if (digest(settings(pack)) !== command.version) throw modError('设置已变更，请刷新', 409);
      const { dailyLimit, profileId, contextTokens, proactive } = command.settings ?? {};
      if (profileId !== '' && !profiles.some(p => p.id === profileId)) throw modError('请选择已有模型配置');
      if (typeof proactive !== 'boolean') throw modError('请确认主动聊天开关');
      const next = { profileId, dailyLimit: integer(dailyLimit, 1000), contextTokens: integer(contextTokens, 1024), proactive };
      save.run(id, pack.sha256, JSON.stringify(next));
      activeSettings.set(pack, next);
    } else if (command) review.decide(pack, command);
    const value = settings(pack);
    return { profiles, settings: { ...value }, version: digest(value), sha256: pack.sha256,
      used: model.used(id), ...review.list(pack) };
  }
  return { bind, manage };
}
