import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const MiB = 1024 * 1024;
const decoder = new TextDecoder('utf-8', { fatal: true });
const environment = { ...process.env, GIT_NO_LAZY_FETCH: '1', GIT_TERMINAL_PROMPT: '0' };
for (const key of Object.keys(environment)) {
  if (/^GIT_(?:DIR|WORK_TREE|INDEX_FILE|OBJECT_DIRECTORY|COMMON_DIR|ALTERNATE_OBJECT_DIRECTORIES|CONFIG.*)$/i.test(key)) delete environment[key];
}

export function git(cwd, args, input = undefined, limit = 8 * MiB) {
  const proc = spawnSync('git', ['--no-optional-locks', '--no-replace-objects',
    '-c', 'core.fsmonitor=false', '-c', 'core.hooksPath=', ...args],
  { cwd, input, shell: false, windowsHide: true, timeout: 30000, env: environment, maxBuffer: limit });
  if (proc.error || proc.status !== 0) throw Error('Git 读取失败。请检查本机提交、对象是否齐全和文件大小。操作为 ' + args[0]);
  return proc.stdout;
}

// A Git ref is a set of immutable blobs. Do not check it out, invoke filters,
// look up untracked files, fetch a missing object or run a candidate build.
export function sourceTree(root, ref) {
  if (git(root, ['rev-parse', '--show-prefix']).toString().trim()) throw Error('请指定 Git 项目根目录');
  const commit = git(root, ['rev-parse', '--verify', '--end-of-options', ref + '^{commit}']).toString().trim();
  if (!/^[a-f0-9]{40,64}$/.test(commit)) throw Error('提交无法解析');
  const files = new Map();
  const names = new Map();
  const listing = decoder.decode(git(root, ['ls-tree', '-r', '-l', '-z', '--full-tree', commit]));
  for (const row of listing.split('\0')) {
    if (!row) continue;
    const index = row.indexOf('\t');
    const file = row.slice(index + 1);
    const [mode, type, hash, length] = row.slice(0, index).trim().split(/\s+/);
    const name = file.toLowerCase().normalize('NFC');
    if (names.has(name)) throw Error('宿主路径大小写冲突 ' + file);
    names.set(name, file);
    files.set(file, { hash, length: Number(length), regular: type === 'blob' && /^100(?:644|755)$/.test(mode) });
  }
  function read(file) {
    const meta = files.get(file);
    if (!meta) {
      if (names.has(file.toLowerCase().normalize('NFC'))) throw Error('请核对路径大小写 ' + file);
      return null;
    }
    if (!meta.regular || meta.length > 4 * MiB) throw Error('不支持链接或大文件 ' + file);
    return decoder.decode(git(root, ['cat-file', 'blob', meta.hash])).replace(/\r\n?/g, '\n');
  }
  function unmerged() {
    return git(root, ['ls-files', '--unmerged', '-z']).length > 0;
  }
  function blobs(selection, consume) {
    let batch = [], total = 0;
    function flush() {
      if (!batch.length) return;
      const input = batch.map(file => files.get(file).hash).join('\n') + '\n';
      const body = git(root, ['cat-file', '--batch'], input, total + MiB);
      let at = 0;
      for (const file of batch) {
        const { hash, length } = files.get(file);
        const end = body.indexOf(10, at);
        if (end < at || body.toString('ascii', at, end) !== hash + ' blob ' + length) throw Error('对象与目录不匹配 ' + file);
        const start = end + 1;
        at = start + length + 1;
        if (body[at - 1] !== 10) throw Error('不完整的文件 ' + file);
        consume(file, body.subarray(start, start + length));
      }
      batch = [];
      total = 0;
    }
    for (const file of selection) {
      const meta = files.get(file);
      if (!meta?.regular || meta.length > 64 * MiB) throw Error('源码快照包含链接或大文件 ' + file);
      if (total + meta.length > 16 * MiB || batch.length >= 500) flush();
      batch.push(file);
      total += meta.length;
    }
    flush();
  }
  return { commit, files, names, read, blobs, unmerged };
}

export function mergeText(local, base, incoming) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'linshe-merge-'));
  const files = ['current', 'base', 'incoming'].map(name => path.join(dir, name));
  try {
    for (const [i, data] of [local, base, incoming].entries()) fs.writeFileSync(files[i], data, { flag: 'wx', mode: 0o600 });
    const proc = spawnSync('git', ['-c', 'core.hooksPath=', 'merge-file', '-p', '--diff3',
      '-L', 'current', '-L', 'base', '-L', 'incoming', '--', ...files],
      { cwd: dir, env: { ...environment, GIT_CEILING_DIRECTORIES: path.dirname(dir) }, windowsHide: true, shell: false,
        timeout: 15000, maxBuffer: 12 * MiB });
    if (proc.error || proc.status == null || proc.status > 127 || proc.status < 0) throw Error('三方合并失败。请确认本机安装了 Git');
    const text = decoder.decode(proc.stdout).replace(/\r\n?/g, '\n');
    if (!proc.status) return { text };
    const lines = [];
    let number = 0;
    for (const line of text.split('\n')) {
      number++;
      if (line === '<<<<<<< current') lines.push(number);
    }
    return { conflicts: proc.status, text, lines };
  } finally {
    for (const file of files) if (fs.existsSync(file)) fs.unlinkSync(file);
    fs.rmdirSync(dir);
  }
}

// Only assemble from committed app sources, never from a player's installation.
function distributed(file, extra) {
  // Include another service only if the current stack edits it. Never pull
  // signing stores, local.properties, .env files or a bundled Python runtime.
  if (extra.has(file.split('/')[0])) return isSourcePath(file)
    || /^launcher\/assets\/[^/]+\.(?:ttf|ico|jpg|png)$/.test(file);
  return /^(?:agent-core\/(?:src\/|resources\/|scripts\/|assets\/|(?:app\.js|dev-nodemon\.mjs|package(?:-lock)?\.json)$)|web-ui\/(?:src\/|mod-workshop\/|public\/|scripts\/|(?:build\.mjs|index\.html|vite\.config\.js|package(?:-lock)?\.json)$)|mods\/|docs\/|games\/official\/|scripts\/|(?:README(?:_EN)?\.md|AGENTS\.md|VERSION|package(?:-lock)?\.json)$)/.test(file)
    && !/(?:^|\/)(?:\.|node_modules\/|logs?\/|__pycache__\/)|\.(?:db|sqlite3?|key|pem|pfx|log|bak)$/i.test(file);
}

// Shared with inventory and the legacy static extractor. GalgameDialogue.vue
// is the immersive chat view and intentionally remains in scope.
export function excludedModule(file) {
  return /(?:^|\/)(?:town|games?|trpg)|(?:Town|Game|Trpg|TRPG)(?:[A-Z./]|$)|\/Gamepad/.test(file);
}

export const sourceAreas = [
  'agent-core/src', 'agent-core/resources', 'agent-core/app.js', 'agent-core/package.json', 'agent-core/package-lock.json',
  'web-ui/src', 'web-ui/index.html', 'web-ui/vite.config.js', 'web-ui/build.mjs', 'web-ui/package.json', 'web-ui/package-lock.json',
  'vector-service', 'tts-service', 'launcher/launcher', 'launcher/main.py', 'launcher/assets/vector_worker.py',
  'launcher/requirements.txt', 'launcher/build_launcher.py', 'android-shell/app/src/main',
];

export function isSourcePath(file) {
  if (!portablePath(file) || excludedModule(file)) return false;
  // These names denote program modules in installations with split chat and
  // backup services. Never open up a whole backup or private directory.
  if (file === 'agent-core/src/routes/chat/private.js'
      || /^web-ui\/src\/components\/chat\/private\/PrivateChat[A-Z][A-Za-z0-9]*\.vue$/.test(file)
      || /^agent-core\/src\/services\/backup\/(?:databaseValidation|restoreFiles|secretScrubber)\.js$/.test(file)) return true;
  if (/(?:^|\/)(?:secrets?|credentials?|logs?|backups?|private|__pycache__|venv|dist|coverage|__tests__)(?:[./]|$)/i.test(file)) return false;
  return sourceAreas.includes(file) && file.includes('.')
    || /^(?:(?:agent-core|web-ui)\/src|agent-core\/resources)\/.+\.(?:vue|[cm]?js|jsx|tsx?|css|scss|html|json|sql|svg|ya?ml)$/.test(file)
    || /^(?:vector-service|tts-service)\/(?:[^/]+\.py|requirements\.txt|comfy_guard\/__init__\.py)$/.test(file)
    || /^launcher\/launcher\/.+\.py$/.test(file)
    || /^android-shell\/app\/src\/main\/.+\.(?:kt|java|xml)$/.test(file);
}

export function portablePath(file) {
  return typeof file === 'string' && file.length > 0 && file.length <= 320 && file === file.normalize('NFC') &&
    file.split('/').every(part => part && !/^\s|^\.|[. ]$|[\\:\x00-\x1f?*"<>|]|^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(part)
      && !['__proto__', 'prototype', 'constructor', 'node_modules'].includes(part.toLowerCase()));
}

export function assembleArchive(tree, changes, report, target, zipSync) {
  const inputs = Object.create(null), names = new Set();
  const extra = new Set([...changes.keys()].map(file => file.split('/')[0])
    .filter(dir => ['launcher', 'vector-service', 'tts-service', 'android-shell'].includes(dir)));
  const originals = [...tree.files.keys()].filter(file => distributed(file, extra) && !changes.has(file));
  const selected = [...originals, ...[...changes].filter(([, value]) => value !== null).map(([file]) => file)];
  for (const file of selected) {
    if (!distributed(file, extra) || !portablePath(file) || names.has(file.toLowerCase())) throw Error('不支持的源码路径 ' + file);
    names.add(file.toLowerCase());
  }
  for (const file of names) {
    const parts = file.split('/');
    while (parts.length > 1) { parts.pop(); if (names.has(parts.join('/'))) throw Error('文件和目录重名 ' + file); }
  }
  for (const key of ['agent-core/app.js', 'agent-core/package.json', 'web-ui/src/main.js', 'web-ui/package.json']) {
    if (!names.has(key)) throw Error('缺少主程序文件 ' + key);
  }
  if (selected.length > 25000 || originals.reduce((n, file) => n + tree.files.get(file).length, 0) > 384 * MiB) {
    throw Error('宿主源码规模超过离线组装上限');
  }
  tree.blobs(originals, (file, data) => { inputs[file] = data; });
  for (const [file, value] of changes) if (value !== null) inputs[file] = Buffer.from(value);
  inputs['SOURCE-MODS.lock.json'] = Buffer.from(JSON.stringify(report, null, 2) + '\n');
  const bytes = zipSync(inputs, { level: 1, mtime: new Date(2020, 0, 1) });
  fs.writeFileSync(target, bytes, { flag: 'wx', mode: 0o600 });
  return Object.keys(inputs).length;
}
