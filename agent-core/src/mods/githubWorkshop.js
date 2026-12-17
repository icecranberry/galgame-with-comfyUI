import { createHash } from 'node:crypto';
import { digest, MOD_LIMIT, modError, validateMod } from './schema.js';
import { codeFileLimits, validateExtensionHeader } from './codeSpec.js';
import { COLLECTION_LIMIT } from './collection.js';
import { TOPIC, INDEX, INDEX_LIMIT, ARCHIVE, githubRepo, nativePackage, readJSON, validateListing, verifyRelease } from './githubPackage.js';

const apiRoot = 'https://api.github.com';
const rawRoot = 'https://raw.githubusercontent.com';
const topic = 'topic:' + TOPIC + ' is:public';
const pageSize = 30;
const ttl = 20 * 60_000;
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

export function createGithubWorkshop({ fetchImpl = fetch, settings = () => ({}), now = Date.now } = {}) {
  const cache = new Map(), pending = new Map();
  async function request(url, limit, { api = false, optional = false, signal } = {}) {
    const headers = { 'User-Agent': 'Linshe-Mods', Accept: api ? 'application/vnd.github+json' : '*/*' };
    const { token, mirrorPrefix } = settings();
    if (api && new URL(url).origin === apiRoot && token) headers.Authorization = 'Bearer ' + token;
    if (!api && mirrorPrefix) {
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

  // Resolve the public repository and exact tree again on a user action. Only
  // fetch known package files. Mirror bytes must agree with GitHub's blob IDs.
  async function download(input, expected = {}, signal) {
    const repo = githubRepo(input);
    const base = '/repos/' + repo;
    const meta = checkedRepo(await api(base, signal));
    if (meta.repo.toLowerCase() !== repo.toLowerCase() ||
        (expected.repoId != null && expected.repoId !== meta.repoId)) throw changed();
    const tip = (await api(base + '/commits?per_page=1&sha=' + encodeURIComponent(meta.branch), signal))[0];
    const commit = tip?.sha, tree = tip?.commit?.tree?.sha;
    if (!sha(commit) || !sha(tree)) throw failed('无法确认默认分支的提交');
    const root = await api(base + '/git/trees/' + tree, signal);
    if (root?.sha !== tree || root.truncated || !Array.isArray(root.tree)) throw modError('无法读取完整的仓库根目录');
    const entries = new Map(root.tree.map(entry => [entry.path, entry]));
    const name = roots.find(k => entries.has(k));
    if (!name) throw modError('默认分支根目录需要 linshe-mod.json、mod.json 或 extension.json');
    async function blob(file) {
      const entry = entries.get(file);
      if (entry?.type !== 'blob' || !['100644', '100755'].includes(entry.mode) || !sha(entry.sha) ||
          !Number.isSafeInteger(entry.size) || entry.size < 1 || entry.size > packageLimit[file]) {
        throw modError(file + ' 缺失、不是普通文件或大小超出限制');
      }
      const bytes = await raw(meta.repo, commit, file, { signal });
      const id = createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
      if (bytes.length !== entry.size || id !== entry.sha) throw modError(file + ' 与 GitHub 提交不符，请刷新或检查镜像');
      return bytes;
    }
    const index = await blob(name);
    const listing = describe(meta, name, index);
    if (expected.fingerprint && expected.fingerprint !== listing.fingerprint) throw changed();
    let bytes;
    if (name === INDEX) {
      bytes = await blob(ARCHIVE);
      await verifyRelease(index, bytes);
    } else bytes = await nativePackage(name, index, file => entries.has(file), blob);
    const source = { repo: meta.repo, repoId: meta.repoId, commit };
    return { source, listing, bytes };
  }
  return { discover, download };
}
