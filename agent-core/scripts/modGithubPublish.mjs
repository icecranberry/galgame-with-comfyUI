/** Author-only GitHub publishing via the GitHub CLI. A dry run performs
 * reads only. One conditional commit adds both public files together. */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { digest } from '../src/mods/schema.js';
import { COLLECTION_LIMIT } from '../src/mods/collection.js';
import { githubRepo, INDEX, INDEX_LIMIT, ARCHIVE, TOPIC, verifyRelease } from '../src/mods/githubPackage.js';

const message = '发布邻舍 Mod';
const mutation = `mutation PublishMod($input: CreateCommitOnBranchInput!) {
  createCommitOnBranch(input: $input) { commit { oid } }
}`;
const oid = id => typeof id === 'string' && /^[0-9a-f]{40}$/.test(id);
const blobId = bytes => createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
const keys = [INDEX, ARCHIVE];

function gh(method, endpoint, data) {
  const args = ['api', '--hostname', 'github.com', '--method', method, endpoint];
  if (data) args.push('--input', '-');
  try {
    const response = execFileSync('gh', args, { encoding: 'utf8', windowsHide: true, timeout: 90000,
      maxBuffer: 20 * 1024 * 1024, input: data ? JSON.stringify(data) : undefined, stdio: 'pipe',
      env: { ...process.env, GH_PROMPT_DISABLED: '1', GH_NO_UPDATE_NOTIFIER: '1', GH_DEBUG: '' } });
    return JSON.parse(response);
  } catch (err) {
    if (err.code === 'ENOENT') throw Error('请安装 GitHub CLI 并用 gh auth login 登录 github.com');
    throw Error('GitHub 请求未完成，请检查 gh 登录、仓库权限、默认分支保护和网络。重新预览以确认远端状态');
  }
}

function checkTarget(meta, repo) {
  if (meta?.private !== false || meta.visibility !== 'public' || meta.archived || meta.disabled ||
      meta.full_name?.toLowerCase() !== repo.toLowerCase() || !Number.isSafeInteger(meta.id) || meta.id < 1) {
    throw Error('只可发布到指定的、可写的公开 GitHub 仓库');
  }
  if (!meta.default_branch || meta.size === 0 && !meta.pushed_at) throw Error('请先初始化默认分支，例如创建 README');
  if (meta.permissions?.push === false) throw Error('当前 gh 账号没有推送权限');
}
function topics(row) {
  if (!Array.isArray(row?.names) || row.names.some(name => typeof name !== 'string')) throw Error('无法核对已有主题');
  if (!row.names.includes(TOPIC) && row.names.length >= 20) throw Error('已有 20 个主题，请先手动留出一个位置');
  return [...row.names].sort();
}

// Do not overwrite a random pre-existing mod.zip. Verify that the two paths
// already form a recognizable workshop release or are both entirely new.
async function changes(api, base, tip, files) {
  const tree = api('GET', base + '/git/commits/' + tip)?.tree?.sha;
  if (!oid(tree)) throw Error('找不到默认分支的文件树');
  const root = api('GET', base + '/git/trees/' + tree);
  if (root?.sha !== tree || root.truncated || !Array.isArray(root.tree)) throw Error('无法核对仓库根目录');
  const map = new Map(root.tree.map(row => [row.path, row]));
  if (!keys.some(key => map.has(key))) {
    if (map.has('mod.json') || map.has('extension.json')) throw Error('该仓库已直接发布单包，请沿用原格式或另选仓库');
    return keys;
  }
  const changed = [], previous = {};
  for (const name of keys) {
    const row = map.get(name);
    if (row?.type !== 'blob' || !oid(row.sha) || row.mode !== '100644' || !Number.isInteger(row.size) ||
        row.size < 1 || row.size > (name === INDEX ? INDEX_LIMIT : COLLECTION_LIMIT)) {
      throw Error('已有同名文件不是完整发布包，已停止以免覆盖。请检查仓库内的 ' + name);
    }
    if (row.sha === blobId(files[name])) { previous[name] = files[name]; continue; }
    const blob = api('GET', base + '/git/blobs/' + row.sha);
    if (blob.encoding !== 'base64' || typeof blob.content !== 'string') throw Error('无法读取已有文件 ' + name);
    const data = Buffer.from(blob.content, 'base64');
    if (blobId(data) !== row.sha || data.length !== row.size) throw Error('无法核对已有文件 ' + name);
    previous[name] = data;
    changed.push(name);
  }
  await verifyRelease(previous[INDEX], previous[ARCHIVE]);
  return changed;
}

export async function publishRelease(input, { files, listing }, confirm, api = gh) {
  const repo = githubRepo(input), base = '/repos/' + repo;
  const account = api('GET', '/user');
  if (!account?.login || !Number.isSafeInteger(account.id)) throw Error('请先用 gh auth login 登录 github.com');
  const meta = api('GET', base);
  checkTarget(meta, repo);
  const branch = meta.default_branch;
  const refPath = base + '/git/ref/heads/' + branch.split('/').map(encodeURIComponent).join('/');
  let ref;
  try { ref = api('GET', refPath); }
  catch { throw Error('无法读取默认分支，请确认仓库已用 README 等文件初始化，且 gh 可访问'); }
  const head = ref?.object?.sha;
  if (!oid(head) || !ref.node_id || ref.ref !== 'refs/heads/' + branch) throw Error('默认分支无效');
  const paths = await changes(api, base, head, files);
  const current = topics(api('GET', base + '/topics'));
  const addTopic = !current.includes(TOPIC);
  const plan = { publisher: account.login, publisherId: account.id, repo: meta.full_name, repoId: meta.id, branch, head, refId: ref.node_id,
    paths, files: keys.map(name => ({ name, size: files[name].length, blob: blobId(files[name]) })),
    topics: current, addTopic: addTopic ? TOPIC : null, listing };
  if (!paths.length && !addTopic) return { ...plan, status: '已是相同发布，无需操作' };
  const expect = digest(plan);
  if (confirm === undefined) return { ...plan, status: '仅预览，未写入 GitHub', confirm: expect,
    next: '确认账号、仓库、文件和主题后，在原命令末尾追加 --confirm ' + expect };
  if (confirm !== expect) throw Error('发布包、仓库或主题已变化，请去掉 --confirm 重新预览');

  let commit = head;
  if (paths.length) {
    const additions = paths.map(path => ({ path, contents: files[path].toString('base64') }));
    const variables = { input: { branch: { id: ref.node_id }, expectedHeadOid: head,
      message: { headline: message }, fileChanges: { additions } } };
    const result = api('POST', 'graphql', { query: mutation, variables });
    commit = result?.data?.createCommitOnBranch?.commit?.oid;
    if (!oid(commit) || result.errors?.length) throw Error('发布提交未确认，请重新预览以核对远端状态');
  }
  if (addTopic) {
    try {
      const latest = api('GET', base);
      checkTarget(latest, repo);
      if (latest.id !== meta.id || latest.default_branch !== branch || api('GET', refPath)?.object?.sha !== commit) {
        throw Error('仓库有变化');
      }
      const names = topics(api('GET', base + '/topics'));
      if (!names.includes(TOPIC)) {
        if (digest(names) !== digest(current)) throw Error('主题有变化');
        const updated = topics(api('PUT', base + '/topics', { names: [...names, TOPIC] }));
        if (![...names, TOPIC].every(name => updated.includes(name))) throw Error('主题未保存');
      }
    } catch {
      throw Error('文件已在提交 ' + commit + '，主题尚未确认。请重新预览或在仓库 About 中手动添加 ' + TOPIC);
    }
  }
  return { status: '已发布，等待 GitHub 收录', repo, repoId: meta.id, commit, topic: TOPIC, url: 'https://github.com/' + repo };
}
