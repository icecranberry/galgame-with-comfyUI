import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { withGithubRepository } from '../services/githubGit.js';
import { digest, MOD_LIMIT, modError, validateMod } from './schema.js';
import { codeFileLimits, validateExtensionHeader } from './codeSpec.js';
import { COLLECTION_LIMIT } from './collection.js';
import { createGithubReadme } from './githubReadme.js';
import { TOPIC, INDEX, INDEX_LIMIT, ARCHIVE, githubRepo, nativePackage, readJSON, validateListing, verifyRelease } from './githubPackage.js';

const apiRoot = 'https://api.github.com';
const rawRoot = 'https://raw.githubusercontent.com';
const topic = 'topic:' + TOPIC + ' is:public';
const pageSize = 30;
const ttl = 20 * 60_000;
const snapshotTtl = 10 * 60_000;
// Some Windows installations block Git writes under %TEMP%. The CLI and
// standalone kit can stage beside their scripts without touching user data.
const defaultStage = process.platform === 'win32' ? fileURLToPath(new URL('../../', import.meta.url)) : undefined;
const sha = value => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);
const failed = message => Object.assign(modError(message, 502), { workshop: true });
const changed = () => modError('仓库在浏览后有变化，请刷新工坊再预览', 409);
const packageLimit = { [INDEX]: INDEX_LIMIT, [ARCHIVE]: COLLECTION_LIMIT, 'mod.json': MOD_LIMIT, ...codeFileLimits };
const roots = [INDEX, 'mod.json', 'extension.json'];

function checkedRepo(row) {
  if (row?.private !== false || !Number.isSafeInteger(row.id) || row.id < 1 || row.disabled ||
      typeof row.default_branch !== 'string' || !row.default_branch || row.default_branch.length > 255 ||
      row.default_branch.split('/').some(s => !s || s === '.' || s === '..')) {
    throw modError('仅支持公开且有默认分支的 GitHub 仓库');
  }
  const repo = githubRepo(row.full_name);
  return { repo, repoId: row.id, branch: row.default_branch, updatedAt: row.updated_at, stars: row.stargazers_count || 0,
    sensitive: Array.isArray(row.topics) && row.topics.includes('nsfw') };
}

function describe(meta, name, bytes) {
  const value = readJSON(bytes);
  let listing;
  if (name === INDEX) listing = validateListing(value);
  else {
    const code = name === 'extension.json';
    const m = code ? validateExtensionHeader(value) : validateMod(value);
    listing = { name: m.name, description: m.description ?? '',
      packages: [{ type: code ? 'code' : 'content', id: m.id, version: m.version, sha256: code ? null : digest(m) }] };
  }
  const { repo, repoId, branch, updatedAt, stars } = meta;
  const nsfw = !!(meta.sensitive || listing.nsfw);
  // This fingerprint only detects a stale listing. Trust is decided locally.
  const fingerprint = digest({ repoId, name, listing, nsfw });
  return { repo, repoId, branch, updatedAt, stars, name: listing.name, description: listing.description,
    nsfw, packages: listing.packages, fingerprint };
}

// Git does not carry the permanent GitHub repository ID or topics. Read the
// public page's own structured data, never infer identity from a URL or README.
function publicHead(bytes) {
  const match = /<script\b[^>]*\bdata-target="react-app\.embeddedData"[^>]*>([\s\S]*?)<\/script>/i.exec(bytes.toString('utf8'));
  let data;
  try { data = JSON.parse(match?.[1]).payload; } catch { /* reject unknown page formats below */ }
  const repo = data?.codeViewLayoutRoute?.repo;
  const ref = data?.codeViewRepoRoute?.refInfo;
  const topics = data?.sidebarAbout?.topics;
  if (repo?.isEmpty) throw modError('仓库尚无提交，请先推送发布文件');
  if (repo?.public !== true || repo.private !== false || !repo.ownerLogin || !repo.name ||
      ref?.refType !== 'branch' || ref.name !== repo.defaultBranch || !sha(ref.currentOid) ||
      !Array.isArray(topics) || topics.some(topic => typeof topic?.name !== 'string')) {
    throw failed('无法从 GitHub 仓库主页确认公开状态、主题或默认分支，请稍后重试');
  }
  const meta = checkedRepo({ id: repo.id, full_name: repo.ownerLogin + '/' + repo.name, private: repo.private,
    disabled: repo.isDisabled || repo.disabled, default_branch: repo.defaultBranch, topics: topics.map(t => t.name) });
  return { meta, commit: ref.currentOid };
}

async function readPackage(git, meta, commit) {
  const tip = (await git(['rev-parse', '--verify', 'HEAD^{commit}'])).toString().trim();
  if (tip !== commit) throw changed();
  // Literal root-level names only. No checkout, filters, submodules or scripts.
  const tree = await git(['ls-tree', '-l', '-z', commit, '--', ...Object.keys(packageLimit)]);
  const records = tree.toString('utf8').split('\0');
  if (records.pop() !== '') throw modError('无法读取完整的仓库根目录');
  const entries = new Map();
  for (const record of records) {
    const item = /^(\d+) (\w+) ([a-f0-9]{40}) +(\d+|-)\t(.+)$/.exec(record);
    if (!item || !Object.hasOwn(packageLimit, item[5]) || entries.has(item[5])) throw modError('仓库根目录无效');
    const [, mode, type, oid, size, file] = item;
    entries.set(file, { mode, type, oid, size: Number(size) });
  }
  const name = roots.find(k => entries.has(k));
  if (!name) throw modError('默认分支根目录需要 linshe-mod.json、mod.json 或 extension.json');
  async function blob(file) {
    const entry = entries.get(file);
    if (entry?.type !== 'blob' || !['100644', '100755'].includes(entry.mode) ||
        !Number.isSafeInteger(entry.size) || entry.size < 1 || entry.size > packageLimit[file]) {
      throw modError(file + ' 缺失、不是普通文件或大小超出限制');
    }
    const bytes = await git(['cat-file', 'blob', entry.oid], { maxBuffer: packageLimit[file] });
    const id = createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
    if (bytes.length !== entry.size || id !== entry.oid) throw modError(file + ' 与 GitHub 提交不符，请刷新重试');
    return bytes;
  }
  const index = await blob(name);
  const listing = describe(meta, name, index);
  let bytes;
  if (name === INDEX) {
    bytes = await blob(ARCHIVE);
    await verifyRelease(index, bytes);
  } else bytes = await nativePackage(name, index, file => entries.has(file), blob);
  return { source: { repo: meta.repo, repoId: meta.repoId, commit }, listing, bytes };
}

export function createGithubWorkshop({ fetchImpl = fetch, settings = () => ({}), resolveProxy, stagingRoot = defaultStage, now = Date.now } = {}) {
  const cache = new Map(), pending = new Map();
  async function request(url, limit, { api = false, optional = false, signal } = {}) {
    const headers = { 'User-Agent': 'Linshe-Mods', Accept: api ? 'application/vnd.github+json' : '*/*' };
    const { token, mirrorPrefix } = settings();
    if (api && new URL(url).origin === apiRoot && token) headers.Authorization = 'Bearer ' + token;
    if (mirrorPrefix && url.startsWith(rawRoot + '/')) {
      const mirror = URL.parse(mirrorPrefix);
      if (!mirror || mirror.protocol !== 'https:' || mirror.username || mirror.password || mirror.search || mirror.hash) {
        throw modError('请检查 GitHub Raw 镜像设置');
      }
      url = mirror.href.replace(/\/$/, '') + '/' + url;
    }
    try {
      const timeout = AbortSignal.timeout(api ? 20000 : 15000);
      const response = await fetchImpl(url, { headers, signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
        redirect: 'error', credentials: 'omit' });
      if (!response.ok || Number(response.headers.get('content-length')) > limit) {
        await response.body?.cancel();
        if (optional && response.status === 404) return null;
        if (response.status === 403 || response.status === 429) throw failed('GitHub 请求受限，请稍后重试或检查连接设置');
        if (response.status === 404) throw modError('未找到公开仓库或必要文件，请检查仓库地址和默认分支', 404);
        if (response.status === 409) throw modError('仓库尚无提交，请先推送发布文件');
        if (!response.ok) throw failed('GitHub 请求失败（' + response.status + '）');
        throw modError('仓库文件超过大小限制');
      }
      const chunks = [];
      let length = 0;
      for await (const chunk of response.body) {
        length += chunk.length;
        if (length > limit) throw modError('仓库文件超过大小限制');
        chunks.push(chunk);
      }
      return Buffer.concat(chunks);
    } catch (error) {
      if (error.status) throw error;
      throw failed('无法连接 GitHub，请检查网络或工坊连接设置');
    }
  }
  const api = async (path, signal) => readJSON(await request(apiRoot + path, 2 * 1024 * 1024, { api: true, signal }));
  const raw = (repo, ref, name, options) => request(rawRoot + '/' + repo + '/' + ref + '/' + name, packageLimit[name], options);

  async function scan(page) {
    const query = new URLSearchParams({ q: topic, sort: 'updated', order: 'desc', per_page: String(pageSize), page: String(page) });
    const search = await api('/search/repositories?' + query);
    if (!Array.isArray(search?.items)) throw failed('GitHub 未返回有效的仓库列表');
    const candidates = search.items.slice(0, pageSize), found = [];
    const deadline = AbortSignal.timeout(45000);
    let index = 0, unreadable = 0, skipped = 0;
    await Promise.all(Array.from({ length: Math.min(4, candidates.length) }, async () => {
      while (index < candidates.length) {
        const i = index++;
        try {
          const meta = checkedRepo(candidates[i]);
          const ref = meta.branch.split('/').map(encodeURIComponent).join('/');
          for (const name of roots) {
            const bytes = await raw(meta.repo, ref, name, { optional: true, signal: deadline });
            if (!bytes) continue;
            found[i] = describe(meta, name, bytes);
            break;
          }
          if (!found[i]) skipped++;
        } catch (error) {
          if (error.status >= 500 || deadline.aborted) unreadable++;
          else skipped++;
        }
      }
    }));
    if (unreadable && unreadable === candidates.length) throw failed('暂时无法读取工坊清单，请检查网络或 Raw 镜像设置');
    const items = found.filter(Boolean);
    return { items, page, hasNext: page * pageSize < Math.min(1000, search.total_count || 0),
      incomplete: !!search.incomplete_results, unreadable, skipped, fetchedAt: now() };
  }
  function discover(page = 1, refresh = false) {
    if (!Number.isInteger(page) || page < 1 || page > Math.ceil(1000 / pageSize)) throw modError('工坊页码无效');
    if (pending.has(page)) return pending.get(page);
    const previous = cache.get(page);
    if (previous && !refresh && now() - previous.fetchedAt < ttl) return { ...previous, cached: true };
    const load = scan(page).then(result => {
      if (!result.unreadable) cache.set(page, result);
      return result;
    }).catch(error => {
      if (previous) return { ...previous, cached: true, stale: true, warning: error.message };
      throw error;
    }).finally(() => pending.delete(page));
    pending.set(page, load);
    return load;
  }

  // Recheck the public identity and HEAD at each opening. Only identical,
  // previously verified snapshots can avoid another clone. Never cache a plan.
  const snapshots = new Map(), downloads = new Map();
  function forget(key) {
    clearTimeout(snapshots.get(key)?.timer);
    snapshots.delete(key);
  }
  async function inspect(repo, repoId, signal) {
    const url = 'https://github.com/' + repo;
    const { meta, commit } = publicHead(await request(url, 4 * 1024 * 1024, { signal }));
    if (meta.repo.toLowerCase() !== repo.toLowerCase() || (repoId != null && repoId !== meta.repoId)) throw changed();
    const key = JSON.stringify([meta.repo, meta.repoId, meta.branch, meta.sensitive, commit]);
    const previous = snapshots.get(key);
    if (previous && previous.until > now()) return previous.remote;
    let remote;
    try {
      remote = await withGithubRepository(url, { parent: stagingRoot, resolveProxy, signal, storeLimit: 4 * COLLECTION_LIMIT },
        git => readPackage(git, meta, commit));
    } catch (error) {
      if (error.status || signal.aborted) throw error;
      if (error.code === 'ENOENT') throw failed('未找到 Git，请使用邻舍整合包或安装 Git 后重试');
      if (error.killed) throw failed('GitHub 仓库拉取超时，请检查工坊连接设置');
      throw failed('Git 拉取或读取仓库失败，请检查默认分支和工坊连接设置');
    }
    signal.throwIfAborted();
    if (snapshots.has(key)) forget(key);
    if (snapshots.size >= 3) forget(snapshots.keys().next().value);
    const timer = setTimeout(forget, snapshotTtl, key).unref();
    snapshots.set(key, { remote, until: now() + snapshotTtl, timer });
    return remote;
  }

  async function download(input, expected = {}, signal) {
    signal?.throwIfAborted();
    const repo = githubRepo(input), { repoId } = expected;
    if (repoId != null && (!Number.isSafeInteger(repoId) || repoId < 1)) throw changed();
    const key = repo.toLowerCase() + ':' + (repoId ?? '');
    let task = downloads.get(key);
    if (!task) {
      const controller = new AbortController();
      task = { controller, readers: 0, result: inspect(repo, repoId, controller.signal) };
      downloads.set(key, task);
    }
    // Closing one preview must not cancel a different reader of the same repo.
    task.readers++;
    const release = () => {
      if (--task.readers === 0) {
        downloads.delete(key);
        task.controller.abort();
      }
    };
    signal?.addEventListener('abort', release, { once: true });
    try {
      const remote = await task.result;
      signal?.throwIfAborted();
      if (expected.fingerprint && expected.fingerprint !== remote.listing.fingerprint) throw changed();
      return remote;
    } finally {
      signal?.removeEventListener('abort', release);
      if (!signal?.aborted) release();
    }
  }
  const readme = createGithubReadme((path, limit, options) => request(rawRoot + '/' + path, limit, options), now);
  return { discover, download, readme };
}
