import { modError, digest } from './schema.js';
import { codeParts } from './codeSpec.js';
import { collectionBytes, contentBytes, extensionBytes, inputsFromBase64, parseImports } from './collection.js';

function chosen(rows, ids) {
  if (!Array.isArray(ids) || new Set(ids).size !== ids.length) throw modError('请选择导出的 Mod');
  const selected = rows.filter(row => ids.includes(row.manifest.id));
  if (selected.length !== ids.length) throw modError('所选内容已变化，请重新选择', 409);
  return selected;
}

export function exportSelection(manager, host, request) {
  if (manager.view().startupError || manager.view().revision !== request?.revision
    || host.view().revision !== request?.codeRevision) throw modError('组合已变化，请刷新后再导出', 409);
  const personal = request.personal === true;
  const content = chosen(manager.snapshot(), request.content);
  if (!Array.isArray(request.code)) throw modError('请选择导出的扩展');
  const code = host.snapshot(request.code, personal);
  // A single distributable uses the original package format for compatibility.
  if (request.single === true && !personal && content.length + code.length === 1) {
    return content.length ? contentBytes(content[0].manifest) : extensionBytes(code[0].pack);
  }
  return collectionBytes({ content, code, personal });
}

// Remote bytes and their provenance are supplied only by the host after
// verification. A local ZIP or editable request field cannot set a source.
function remoteConflict(manager, remote, type, prior) {
  if (!remote || !prior) return;
  if (prior.localSource) return '正在使用本地开发文件，市场版本不会覆盖本地改动';
  const origin = manager.origins.get(type, prior);
  if (!origin) return '本机已有同 ID 的本地包，请先核对并备份，移除后再切换到工坊版';
  if (origin.repoId !== remote.source.repoId) return '同 ID 的已安装包来自 ' + origin.repo + '，不能跨仓库替换';
}

export async function describeImports(manager, host, request, remote) {
  const group = await parseImports(remote ? [remote.bytes] : inputsFromBase64(request?.files));
  const before = manager.view(), current = host.view();
  const row = (type, manifest, sha256, enabled, previous, settings) => ({
    type, id: manifest.id, name: manifest.name, version: manifest.version, author: manifest.author, description: manifest.description,
    dependencies: manifest.dependencies ?? {}, sha256, enabled,
    settings: Object.keys(settings ?? {}), hasLore: !!manifest.contributes?.['lorebook.entries']?.length,
    previous: previous?.version, previouslyEnabled: previous?.enabled,
    conflict: remoteConflict(manager, remote, type, previous),
    change: !previous ? 'add' : previous.sha256 === sha256 ? 'same' : 'replace',
  });
  return { personal: group.personal, collection: !!group.collection, revision: before.revision, codeRevision: current.revision, entries: [
    ...group.content.map(({ manifest, enabled }) => row('content', manifest, digest(manifest), enabled,
      before.mods.find(m => m.id === manifest.id))),
    ...group.code.map(({ pack, enabled, settings }) => ({
      ...row('code', pack.manifest, pack.sha256, enabled, current.entries.find(m => m.id === pack.manifest.id), settings),
      ...codeParts(pack),
    })),
  ] };
}

export async function planTransfer(manager, host, request, remote) {
  const group = await parseImports(remote ? [remote.bytes] : inputsFromBase64(request?.files));
  if (request.selection) {
    const ids = request.selection;
    if (!Array.isArray(ids) || !ids.length) throw modError('请选择要导入的包');
    group.content = group.content.filter(item => ids.includes('content:' + item.manifest.id));
    group.code = group.code.filter(item => ids.includes('code:' + item.pack.manifest.id));
    if (group.content.length + group.code.length !== ids.length) throw modError('所选包已变化');
  }
  if (request.installOnly === true) {
    for (const row of [...group.content, ...group.code]) row.enabled = false;
  }
  const restore = group.personal && request.restore === true;
  const options = { revision: request.revision, codeRevision: request.codeRevision, restore,
    restoreWorld: group.personal && (request.restoreWorld === undefined ? restore : request.restoreWorld === true),
    settingsMode: restore ? request.settingsMode ?? 'keep' : 'keep',
    updateOnly: request.updateOnly === true, suspendOthers: request.suspendOthers === true,
    localSource: request.local?.source };
  const before = manager.view(), current = host.view();
  if (remote) {
    if (group.personal) throw modError('私人备份不能从工坊安装');
    for (const [type, packages, installed] of [['content', group.content, before.mods], ['code', group.code, current.entries]]) {
      for (const item of packages) {
        const id = (item.manifest ?? item.pack.manifest).id;
        const conflict = remoteConflict(manager, remote, type, installed.find(row => row.id === id));
        if (conflict) throw modError(id + ' · ' + conflict, 409);
      }
    }
  }
  if (options.updateOnly) {
    if (group.personal || options.suspendOthers || request.installOnly) throw modError('仅更新不能同时恢复备份或重设开关');
    const resume = request.resume ?? [];
    if (!Array.isArray(resume) || resume.some(id => !group.code.some(r => r.pack.manifest.id === id))) {
      throw modError('请重新选择要更新的扩展');
    }
    for (const row of group.content) {
      const previous = before.mods.find(m => m.id === row.manifest.id);
      if (!previous || previous.sha256 === digest(row.manifest)) throw modError('仅更新时请选择本机已安装且内容有变化的包');
      row.enabled = previous.enabled;
      row.pins = undefined;
    }
    for (const row of group.code) {
      const previous = current.entries.find(m => m.id === row.pack.manifest.id);
      if (!previous || previous.sha256 === row.pack.sha256) throw modError('仅更新时请选择本机已安装且内容有变化的扩展');
      // Restore the previous switch after an update paused a running extension.
      row.enabled = previous.enabled || resume.includes(previous.id);
    }
  }
  const content = manager.planContent(group.content, { ...options, restore: options.restoreWorld });
  const code = host.planImport(group.code, options);
  const rows = [];
  function describe(type, manifest, sha256, enabled, prior, parts) {
    rows.push({ type, id: manifest.id, name: manifest.name, description: manifest.description, version: manifest.version,
      ...parts, sha256, enabled, previous: prior?.version, change: !prior ? 'add' : prior.sha256 === sha256 ? 'same' : 'replace' });
  }
  for (const { manifest, enabled } of group.content) {
    describe('content', manifest, digest(manifest), enabled, before.mods.find(m => m.id === manifest.id));
  }
  for (const { pack, enabled } of group.code) {
    const prior = current.entries.find(m => m.id === pack.manifest.id);
    const unchanged = prior?.sha256 === pack.sha256 && (!options.localSource || prior.localSource === options.localSource);
    describe('code', pack.manifest, pack.sha256, unchanged ? prior.enabled : enabled, prior, codeParts(pack));
  }
  const summary = {
    rows, personal: group.personal, restore, restoreWorld: options.restoreWorld, updateOnly: options.updateOnly,
    contentChanged: content.changed, codeChanged: code.changed,
    conflicts: content.summary.conflicts.map(({ target, field }) => target + '/' + field),
    paused: before.order.filter(id => !content.summary.order.includes(id)),
    stops: code.stops, dependents: code.dependents,
    blocked: [...content.summary.mods.filter(m => m.blocked).map(m => [m.id, m.blocked]), ...code.blocked],
    settings: code.settings, preferences: code.preferences, order: content.summary.order, codeOrder: code.order,
  };
  const inputs = remote ? { source: remote.source, fingerprint: remote.listing.fingerprint } : request.files.map(digest);
  const expect = digest({ options, summary, preferences: code.before, inputs });
  return {
    preview: { ...summary, expect },
    async apply() {
      if (request.expect !== expect) throw modError('预览已过期，请重新核对组合', 409);
      // Older clients promise an inert import. Require the updated install
      // action, bound by expect to these exact files, options and revisions.
      if (code.changed.length && request.allowCode !== true) throw modError('请刷新页面并在安装时确认运行代码扩展', 409);
      if (!content.changed && !code.changed.length && !code.settings.length) throw modError('本机已拥有相同版本和组合');
      // The library, loadout and repository records share one SQLite savepoint.
      await code.commit(remote ? { ...content, write() {
        content.write();
        manager.origins.record(rows, remote.source);
      } } : content);
      return { content: manager.view(), code: host.view() };
    },
  };
}
