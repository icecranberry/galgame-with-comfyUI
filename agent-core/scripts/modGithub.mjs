/** Only the explicit publish command invokes gh. This file is never imported
 * into the application's HTTP routes. No checkout, hooks, or staging area. */
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { MOD_LIMIT, MAX_MODS } from '../src/mods/schema.js';
import { codeFileLimits, MAX_EXTENSIONS } from '../src/mods/codeSpec.js';
import { COLLECTION_LIMIT } from '../src/mods/collection.js';
import { TOPIC, INDEX, INDEX_LIMIT, ARCHIVE, REPO_ZIP_LIMIT, nativePackage,
  prepareRelease, unpackRelease, verifyRelease } from '../src/mods/githubPackage.js';
import { createGithubWorkshop } from '../src/mods/githubWorkshop.js';
import { rememberPublication } from '../src/mods/development.js';

function read(file, limit) {
  const stat = fs.lstatSync(file);
  if (!stat.isFile() || stat.size < 1 || stat.size > limit) throw Error('文件为空、过大或不是普通文件：' + file);
  return fs.readFileSync(file);
}

async function singleDirectory(dir) {
  const has = key => fs.existsSync(path.join(dir, key));
  const name = ['mod.json', 'extension.json'].find(has);
  if (!name || has(INDEX)) throw Error('请选择含 mod.json 或 extension.json 的单包目录');
  const load = key => read(path.join(dir, key), key === 'mod.json' ? MOD_LIMIT : codeFileLimits[key]);
  return nativePackage(name, load(name), has, load);
}

async function prepare(destination, paths, options) {
  if (!paths.length || paths.length > MAX_MODS + MAX_EXTENSIONS) throw Error('请指定要发布的 Mod 文件或单包目录');
  const inputs = [];
  let remaining = COLLECTION_LIMIT;
  for (const file of paths) {
    const bytes = fs.lstatSync(file).isDirectory() ? await singleDirectory(file) : read(file, remaining);
    if ((remaining -= bytes.length) < 0) throw Error('发布输入合计不得超过 12 MiB');
    inputs.push(bytes);
  }
  const { files, listing } = await prepareRelease(inputs, options);
  await verifyRelease(files[INDEX], files[ARCHIVE]);
  // Refuse an existing directory, even if it looks empty.
  fs.mkdirSync(destination);
  for (const key of [INDEX, ARCHIVE]) fs.writeFileSync(path.join(destination, key), files[key], { flag: 'wx' });
  return { directory: destination, topic: TOPIC, files: Object.keys(files), listing };
}

async function review(file, publish) {
  let files;
  if (fs.lstatSync(file).isDirectory()) {
    if (!fs.existsSync(path.join(file, INDEX))) {
      if (publish) throw Error('请先用 github prepare 生成发布目录，或直接传入「导出与备份 → GitHub 文件」生成的 ZIP');
      const result = await prepareRelease([await singleDirectory(file)]);
      return { topic: TOPIC, native: true, packages: result.listing.packages };
    }
    files = { [INDEX]: read(path.join(file, INDEX), INDEX_LIMIT), [ARCHIVE]: read(path.join(file, ARCHIVE), COLLECTION_LIMIT) };
  } else files = await unpackRelease(read(file, REPO_ZIP_LIMIT));
  const listing = await verifyRelease(files[INDEX], files[ARCHIVE]);
  if (!publish) return { topic: TOPIC, files: [INDEX, ARCHIVE], listing };
  // Rebuild both files. Never forward unrelated JSON fields or ZIP metadata
  // from an author-supplied archive to a public repository.
  const ready = await prepareRelease([files[ARCHIVE]], listing);
  if (ready.listing.sha256 !== listing.sha256) throw Error('分享包与标准发布格式不同，请重新生成发布目录并确认');
  return ready;
}

export async function githubCommand(args) {
  const [action, ...rest] = args;
  const { positionals, values } = parseArgs({ args: rest, allowPositionals: true,
    options: action === 'prepare' ? { name: { type: 'string' }, description: { type: 'string' }, nsfw: { type: 'boolean' } }
      : action === 'publish' ? { confirm: { type: 'string' } }
      : action === 'inspect' ? { link: { type: 'boolean' } } : {} });
  const [first, second] = positionals;
  if (action === 'prepare' && first) return prepare(first, positionals.slice(1), values);
  if (action === 'check' && positionals.length === 1) return review(first, false);
  if (action === 'publish' && positionals.length === 2) {
    const release = await review(second, true);
    const { publishRelease } = await import('./modGithubPublish.mjs');
    const result = await publishRelease(first, release, values.confirm);
    if (result.commit) {
      try { result.linked = await rememberPublication(result, release.listing.packages); }
      catch { result.warning = '发布已完成，本机记录未保存。请用 github inspect 加 --link 重试'; }
    }
    return result;
  }
  if (action === 'inspect' && positionals.length === 1) {
    const { source, listing, bytes } = await createGithubWorkshop().download(first);
    if (values.link) {
      const verified = await prepareRelease([bytes]);
      const linked = await rememberPublication(source, verified.listing.packages);
      if (!linked.length) throw Error('仓库已核对，未找到内容一致的本地开发包。请检查 mods/local 中的文件和构建结果');
      return { source, listing, verified: true, linked };
    }
    return { source, listing, verified: true };
  }
  if (action === 'discover' && positionals.length < 2) return createGithubWorkshop().discover(Number(first ?? 1));
  throw Error('请用 mod.mjs help 查看 github prepare、check、publish、inspect 或 discover 的用法');
}
