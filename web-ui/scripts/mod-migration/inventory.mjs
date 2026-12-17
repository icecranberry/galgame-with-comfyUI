import { parseArgs } from 'node:util';
import { assess } from './assess.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { hash, newTarget } from './sourcePackage.mjs';
import { excludedModule, isSourcePath, portablePath, sourceAreas, sourceTree } from './sourceTree.mjs';
import { inside, paths, readKnown, realDir } from './inputs.mjs';

// These are review queues, not claims that a feature can be auto-ported.
// Never inspect chat history, SQLite, env, build output or binary resources.
const groups = [
  ['内容目录', '先用 migrate --split，剩余字段单列', file => Object.values(paths).includes(file)],
  ['依赖和构建', '只对照依赖版本、锁文件和构建脚本，先审查再安装', /\/(?:package(?:-lock)?\.json|vite\.config\.js|build\.mjs|requirements\.txt)$/],
  ['其他进程或客户端', '单独部署、编译和回滚，检查协议与主程序版本，排除签名文件', /^(?:vector-service|tts-service|launcher|android-shell)\//],
  ['存储与备份', '自建表或源码补丁。先写升级、降级和恢复演练', /(?:\/db\/|backup|restore|schema|\.sql$)/i],
  ['服装与外观', 'character、studio、outfit.active、image.prompt', /outfit|wardrobe|costume|appearance|clothing|persona/i],
  ['程序时间和日程', 'schedule.activity。日期计算、唤醒和跨日写库另作源码适配', /clock|schedule|sleep|timeControl|programTime|timeLight/i],
  ['生图与相册', 'studio、image.prompt、image.workflow、image.done', /image|photo|comfy|lora|workflow|standing|gallery|pose|novelai/i],
  ['模型和运行状态', 'settings、llm.request、llm.reply、llm.done、llm.error。传输和重试另审', /\/llm\/|health|diagnostic|model|relay|gateway/i],
  ['互动与角色卡', 'character、chat.private、chat.group、chat.prompt、chat.saved、标准存储', /touch|reaction|character|gesture|action|interact|statistic/i],
  ['对话与记忆', 'chat.prompt、chat.saved、llm.request、stream。跨会话读取须单独核对隐私', /chat|context|memory|recall|repetit|group|message|lorebook|conversation|history/i],
  ['界面', '先用 Vue 挂载点或自建页面，大幅替换原组件再用源码包', /^web-ui\//],
  ['其他服务', '查看调用方、数据流和副作用，优先封装成后端扩展', /./],
];

// A skipped, unreadable file (or parent directory) is never a deletion.
function index() {
  const rows = new Map(), skipped = new Set(), names = new Map();
  function put(file, hash) {
    rows.set(file, hash);
    names.set(file.toLowerCase(), file);
  }
  function uncertain(file) {
    const lower = file.toLowerCase();
    if (names.has(lower) && names.get(lower) !== file) return true;
    const parts = lower.split('/');
    while (parts.length) {
      if (skipped.has(parts.join('/'))) return true;
      parts.pop();
    }
    return false;
  }
  return { rows, put, skipped, uncertain, skip: file => skipped.add(file.toLowerCase()) };
}

function disk(root) {
  const data = index();
  let remaining = 192 * 1024 * 1024, count = 0;
  function visit(file) {
    if (excludedModule(file) || !portablePath(file) || /(?:^|\/)(?:node_modules|dist|coverage|__pycache__|venv|__tests__)(?:\/|$)/.test(file)
        || (file.includes('/assets/') && !sourceAreas.includes(file))) return;
    const name = path.join(root, file);
    const info = fs.lstatSync(name, { throwIfNoEntry: false });
    if (!info) return;
    if (++count > 30000) throw Error('源码文件数量超过清点上限');
    if (info.isSymbolicLink() || !inside(root, fs.realpathSync(name))) { data.skip(file); return; }
    if (info.isDirectory()) {
      if (/^(?:vector-service|tts-service)\//.test(file) && file !== 'tts-service/comfy_guard') return;
      if (file.endsWith('/assets')) return;
      if (file.split('/').length > 16) { data.skip(file); return; }
      for (const child of fs.readdirSync(name)) visit(file + '/' + child);
    } else if (info.isFile() && isSourcePath(file)) {
      if (info.size > remaining || info.size > 4 * 1024 * 1024) { data.skip(file); return; }
      remaining -= info.size;
      try { data.put(file, hash(readKnown(root, file))); } catch { data.skip(file); }
    }
  }
  for (const area of sourceAreas) {
    let parent = root, valid = true;
    for (const segment of area.split('/').slice(0, -1)) {
      parent = path.join(parent, segment);
      const info = fs.lstatSync(parent, { throwIfNoEntry: false });
      if (!info?.isDirectory() || info.isSymbolicLink() || !inside(root, fs.realpathSync(parent))) {
        valid = false;
        if (info) data.skip(area);
        break;
      }
    }
    if (valid) visit(area);
  }
  return data;
}

function tracked(tree, compareHashes) {
  const data = index(), { rows } = data;
  let remaining = 192 * 1024 * 1024;
  for (const [file, meta] of tree.files) {
    if (!meta.regular && sourceAreas.some(area => file === area || file.startsWith(area + '/'))) {
      if (!excludedModule(file)) data.skip(file);
      continue;
    }
    if (!isSourcePath(file) || (file.includes('/assets/') && !sourceAreas.includes(file))) continue;
    if (meta.length > 4 * 1024 * 1024 || (!compareHashes && (!Number.isFinite(meta.length) || meta.length > remaining))) {
      data.skip(file);
      continue;
    }
    if (!compareHashes) remaining -= meta.length;
    data.put(file, meta.hash);
  }
  if (!compareHashes) {
    const decoder = new TextDecoder('utf-8', { fatal: true });
    tree.blobs([...rows.keys()], (file, bytes) => {
      try { rows.set(file, hash(decoder.decode(bytes).replace(/\r\n?/g, '\n'))); }
      catch { rows.delete(file); data.skip(file); }
    });
  }
  return data;
}

export function inventory(args) {
  const { values: v } = parseArgs({ args, options: {
    'try-merge': { type: 'boolean' },
    ...Object.fromEntries(['base-ref', 'base-dir', 'source', 'modified-ref', 'host', 'ref', 'host-dir', 'out']
      .map(key => [key, { type: 'string' }])),
  } });
  if (!v.source || !!v['base-dir'] === !!v['base-ref'] || v['modified-ref'] && !v['base-ref']) {
    throw Error('请提供改版目录和一个已核实的原版基线。--modified-ref 需要 --base-ref');
  }
  const source = realDir(v.source), base = v['base-dir'] && realDir(v['base-dir']);
  if ((v.host && v['host-dir']) || (v.ref && !v.host)) throw Error('请选择 --host [--ref 提交] 或 --host-dir');
  const target = (v.host || v['host-dir']) && realDir(v.host || v['host-dir']);
  if (v['try-merge'] && !target) throw Error('--try-merge 需要指定 --host 或 --host-dir');
  if (base && (inside(source, base) || inside(base, source))) throw Error('原版和改版目录应独立');
  const original = base ? null : sourceTree(source, v['base-ref']);
  const modified = v['modified-ref'] && sourceTree(source, v['modified-ref']);
  const host = v.host && sourceTree(target, v.ref ?? 'HEAD');
  // All Git revisions of the same object format can be compared offline even
  // in a partial clone. Mixed inputs are hashed after UTF-8 / LF normalization.
  const byBlob = !!modified && (!target || host?.commit.length === original.commit.length);
  const a = original ? tracked(original, byBlob) : disk(base);
  const b = modified ? tracked(modified, byBlob) : disk(source);
  const c = host ? tracked(host, byBlob) : target && disk(target);
  if (!a.rows.size || !b.rows.size || (c && !c.rows.size)) throw Error('缺少可读源码。请核对目录，不要把编译版当成原版或全部删除');
  const comparison = c && { host: host?.commit ?? 'directory', present: 0, direct: 0, review: 0, unknown: 0 };
  const all = new Set([...a.rows.keys(), ...b.rows.keys()]);
  const sets = new Map();
  let changed = 0;
  for (const file of [...all].sort()) {
    if (a.rows.get(file) === b.rows.get(file)) continue;
    const [name, hint] = groups.find(([, , match]) => typeof match === 'function' ? match(file) : match.test(file));
    if (!sets.has(name)) sets.set(name, { name, hint, files: [] });
    const kind = a.uncertain(file) || b.uncertain(file) ? 'unknown'
      : !a.rows.has(file) ? 'add' : !b.rows.has(file) ? 'delete' : 'edit';
    const row = { file, kind };
    if (c) {
      row.target = kind === 'unknown' || c.uncertain(file) ? 'unknown'
        : c.rows.get(file) === b.rows.get(file) ? 'present'
        : c.rows.get(file) === a.rows.get(file) ? 'direct' : 'review';
      comparison[row.target]++;
    }
    sets.get(name).files.push(row);
    changed++;
  }
  if (v['try-merge']) {
    comparison.merge = assess([...sets.values()].flatMap(group => group.files),
      { tree: original, root: base, rows: a.rows }, { tree: modified, root: source, rows: b.rows },
      { tree: host, root: target, rows: c.rows });
  }
  const report = {
    original: original?.commit ?? 'directory', modified: modified?.commit ?? 'working-tree',
    compared: all.size, changed, skipped: a.skipped.size + b.skipped.size + (c?.skipped.size ?? 0),
    comparison, groups: [...sets.values()],
    notice: '按文件名初分组，仅清点支持的源码路径。未比对存档、环境、二进制资源、已安装的依赖、构建结果及小镇和游戏。工作区模式读取最终文件，另核对暂存差异和未跟踪文件。不要自动发布或打包整个分组。',
  };
  if (!v.out) return report;
  const out = newTarget(v.out, [source, base, target], '.json');
  fs.writeFileSync(out, JSON.stringify(report, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
  return { ...report, groups: report.groups.map(({ name, files }) => ({ name, count: files.length })) };
}
