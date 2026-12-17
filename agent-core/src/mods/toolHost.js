import { modError } from './schema.js';
import { inspectTool, checkToolResult } from './toolSpec.js';
import { invokeTool } from './toolProcess.js';
import { broadcast } from '../services/unifiedStreamBus.js';

const stale = () => modError('工具或清单已变化，请刷新', 409);
const changed = () => broadcast('mods_tools_changed', {});

// Only a startup switch can register a tool. Nothing received from HTTP,
// mod.json, a shared profile or a saved database can authorize executable code.
export function createToolHost(db, manager, approvals) {
  if (!approvals.length || manager.view().safeMode || manager.view().startupError) return null;
  if (approvals.length > 4) throw Error('每次启动最多允许四个开发工具');
  const tools = new Map();
  for (const approval of approvals) {
    const match = /^([a-f0-9]{64})@(.+)$/.exec(approval);
    if (!match) throw Error('请使用 inspect-tool 核对清单、代码和摘要');
    const tool = inspectTool(match[2]);
    if (tool.sha256 !== match[1]) throw Error('开发工具内容已变化，请重新审阅代码和权限');
    const id = tool.manifest.id;
    if (tools.has(id)) throw Error('工具标识重复 ' + id);
    tools.set(id, { ...tool, enabled: false, job: null, error: null });
  }
  db.exec(`CREATE TABLE IF NOT EXISTS mod_tool_storage (
    tool_id TEXT NOT NULL, sha256 TEXT NOT NULL, data TEXT NOT NULL,
    PRIMARY KEY(tool_id, sha256)
  )`);
  const read = db.prepare('SELECT data FROM mod_tool_storage WHERE tool_id=? AND sha256=?');
  const clear = db.prepare('DELETE FROM mod_tool_storage WHERE tool_id=? AND sha256=?');
  const write = db.prepare(`INSERT OR REPLACE INTO mod_tool_storage(tool_id,sha256,data)
    SELECT ?,?,? WHERE EXISTS (SELECT 1 FROM mod_loadout WHERE id=1 AND revision=?)`);
  const list = () => Array.from(tools.values(), ({ manifest, sha256, enabled, job, error }) => ({
    ...manifest, sha256, enabled, busy: !!job, error,
    hasStorage: manifest.permissions.includes('storage') && !!read.get(manifest.id, sha256),
  }));
  function cancel(tool) {
    tool.job?.abort();
    tool.job = null;
  }
  function stop(tool) {
    tool.enabled = false;
    cancel(tool);
  }
  function stopAll() {
    for (const tool of tools.values()) stop(tool);
    changed();
  }
  async function run(tool, state, payload) {
    if (tool.job) throw modError('工具正在工作，请稍后再试', 409);
    const job = new AbortController();
    tool.job = job;
    changed();
    try {
      const { id, permissions } = tool.manifest;
      const context = { apiVersion: 1, toolId: id, ...payload };
      if (permissions.includes('storage')) context.storage = JSON.parse(read.get(id, tool.sha256)?.data ?? '{}');
      const raw = await invokeTool(tool.source, context, job.signal);
      if (tool.job !== job || !tool.enabled) throw stale();
      const latest = manager.view();
      if (latest.revision !== state.revision || latest.startupError || latest.safeMode) throw stale();
      const { message, storage, draft } = checkToolResult(tool.manifest, context, raw);
      // There are no live storage bindings. Commit at most once, after the
      // child has closed and every part of its result passed validation.
      if (storage && !write.run(id, tool.sha256, JSON.stringify(storage), state.revision).changes) throw stale();
      return { message, draft };
    } catch (err) {
      if (tool.job !== job || err.status === 409) throw stale();
      tool.enabled = false;
      tool.error = err.status === 400 ? err.message : '工具调用失败';
      throw modError(tool.error);
    } finally {
      if (tool.job === job) {
        tool.job = null;
        changed();
      }
    }
  }
  async function command(request) {
    const tool = tools.get(request?.id);
    if (!tool || request.sha256 !== tool.sha256) throw stale();
    const { action } = request;
    if (action === 'stop') {
      stop(tool);
      changed();
      return {};
    }
    const state = manager.view();
    if (request.revision !== state.revision || state.startupError || state.safeMode) throw stale();
    if (action === 'enable') {
      tool.error = null;
      tool.enabled = true;
    } else if (action === 'clear' && !tool.enabled) {
      clear.run(tool.manifest.id, tool.sha256);
    } else if (action === 'call' && tool.enabled) {
      const cmd = tool.manifest.commands.find(c => c.id === request.command);
      const text = request.text ?? '';
      if (!cmd || typeof text !== 'string' || text.length > 256 || (text && !cmd.prompt)) throw modError('命令或输入无效');
      return run(tool, state, { kind: 'command', command: cmd.id, text });
    } else throw modError('请检查开发工具的启用状态');
    changed();
    return {};
  }
  function afterApply(state, action) {
    if (action === 'disableAll' || action === 'reset') return stopAll();
    for (const tool of tools.values()) {
      if (!tool.enabled) continue;
      // A newer committed loadout supersedes any pending call. Events are
      // advisory and never hold up the host's commit or run on preview.
      cancel(tool);
      if (tool.manifest.permissions.includes('loadout.changed')) {
        void run(tool, state, { kind: 'loadout.changed', activeCount: state.order.length,
          conflictCount: state.conflicts.length }).catch(() => {});
      }
    }
    changed();
  }
  return { list, command, afterApply, stopAll };
}
