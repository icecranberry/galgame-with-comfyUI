import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const execute = promisify(execFile);
const GIT_TIMEOUT = 60_000;
const GIT_CONNECTION_ERROR = /failed to connect|could not connect|could not resolve (?:host|proxy)|connection timed out|connection was reset|connect tunnel failed|proxy connect aborted|empty reply from server|operation too slow/i;
const portableRoot = fileURLToPath(new URL('../../../runtime/git/', import.meta.url));

async function runGit(args, { cwd, input, signal, maxBuffer = 4 * 1024 * 1024 } = {}) {
  const executable = ['cmd', 'bin'].map(dir => path.join(portableRoot, dir, 'git.exe'))
    .find(file => fs.existsSync(file)) || 'git';
  const env = Object.fromEntries(Object.entries(process.env)
    .filter(([key]) => !/^(?:git_|(?:http|https|all|no)_proxy$)/i.test(key)));
  Object.assign(env, {
    GIT_CONFIG_NOSYSTEM: '1',
    // Git for Windows rejects the native NUL path as a config file name.
    GIT_CONFIG_GLOBAL: path.join(cwd, '.github-import-global'),
    GIT_TERMINAL_PROMPT: '0',
  });
  const command = execute(executable, args, { cwd, env, signal, maxBuffer, timeout: GIT_TIMEOUT, encoding: 'buffer', windowsHide: true });
  command.child.stdin?.on('error', () => {});
  command.child.stdin?.end(input);
  return (await command).stdout;
}

async function shallowClone(run, url, repository, proxyUrl, storeLimit, signal) {
  const controller = new AbortController();
  const ca = path.join(portableRoot, 'mingw64', 'etc', 'ssl', 'certs', 'ca-bundle.crt');
  const args = ['-c', 'protocol.allow=never', '-c', 'protocol.https.allow=always', '-c', `http.proxy=${proxyUrl}`,
    '-c', 'http.followRedirects=false', '-c', 'fetch.fsckObjects=true', '-c', 'fetch.unpackLimit=1', ...(fs.existsSync(ca) ? ['-c', `http.sslCAInfo=${ca}`] : []),
    'clone', '--bare', '--depth', '1', '--single-branch', '--no-tags', '--template=', '--', url, path.basename(repository)];
  const checkStore = () => {
    const packs = path.join(repository, 'objects', 'pack');
    try {
      const bytes = fs.readdirSync(packs).reduce((total, pack) => total + (fs.statSync(path.join(packs, pack), { throwIfNoEntry: false })?.size || 0), 0);
      if (bytes > storeLimit) controller.abort();
    } catch (error) {
      // Git creates and renames its temporary pack files while downloading.
      if (error.code !== 'ENOENT') controller.abort();
    }
  };
  const interval = setInterval(checkStore, 250);
  try {
    await run(args, { cwd: path.dirname(repository), signal: signal ? AbortSignal.any([signal, controller.signal]) : controller.signal });
    checkStore();
  } catch (error) {
    if (!controller.signal.aborted) throw error;
  } finally {
    clearInterval(interval);
  }
  if (controller.signal.aborted) throw Object.assign(new Error('GitHub 仓库拉取数据超过大小限制或无法写入'), { status: 400 });
}

// Both workshops read an anonymous bare snapshot. Never check out files or
// pass repository credentials, hooks or user Git configuration to the child.
export async function withGithubRepository(repoUrl, { parent = tmpdir(), storeLimit, resolveProxy, signal, run = runGit }, read) {
  const { proxyUrl, proxyMode } = resolveProxy ? await resolveProxy() : { proxyUrl: '' };
  const root = path.resolve(parent);
  async function attempt(proxy) {
    signal?.throwIfAborted();
    const dir = fs.mkdtempSync(path.join(root, 'linshe-git-'));
    const repository = path.join(dir, 'repository');
    try {
      await shallowClone(run, repoUrl + '.git', repository, proxy, storeLimit, signal);
      return await read((args, options) => run(args, { ...options, cwd: repository, signal }));
    } finally {
      if (path.dirname(dir) === root) fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 });
    }
  }
  try {
    return await attempt(proxyUrl);
  } catch (error) {
    if (signal?.aborted || proxyMode !== 'auto' || !proxyUrl ||
        !(error.killed || GIT_CONNECTION_ERROR.test(String(error.stderr)))) throw error;
    return attempt('');
  }
}
