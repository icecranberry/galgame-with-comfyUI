import fs from 'node:fs';
import { githubTransport } from '../services/githubTransport.js';
import { withGithubRepository } from '../services/githubGit.js';
import { GAME_ENTRY_LIMIT, GAME_FILE_LIMIT, GAME_CONTENT_LIMIT, bad, inside } from './gamePaths.js';

const githubError = message => Object.assign(bad(message, 502), { gameMessage: message });

function readEntries(buffer) {
  const raw = new TextDecoder('utf-8', { fatal: true }).decode(buffer).split('\0');
  if (raw.pop() !== '' || !raw.length || raw.length > GAME_ENTRY_LIMIT) throw bad('GitHub 游戏仓库为空、条目过多或目录损坏');
  const seen = new Set();
  let total = 0;
  return raw.map(record => {
    const match = /^100(?:644|755) blob ([a-f0-9]{40,64}) +([0-9]+)\t([\s\S]+)$/.exec(record);
    if (!match) throw bad('GitHub 游戏仓库只能包含普通文件，符号链接和子模块须改为随包文件');
    const [, oid, bytes, name] = match;
    const size = Number(bytes);
    inside('/game', name);
    const key = name.toLowerCase();
    if (/(?:^|\/)\.git(?:\/|$)/.test(key) || seen.has(key)) throw bad('GitHub 游戏仓库包含重名文件或无效路径');
    if (size > GAME_FILE_LIMIT || (total += size) > GAME_CONTENT_LIMIT) throw bad('GitHub 游戏仓库文件大小超过限制');
    seen.add(key);
    return { oid, size, name };
  });
}

export async function loadGitHubGameFiles(repoUrl, stage, { run, resolveProxy = githubTransport.resolveSettings } = {}) {
  fs.mkdirSync(stage, { recursive: true });
  try {
    return await withGithubRepository(repoUrl, { parent: stage, storeLimit: 2 * GAME_CONTENT_LIMIT, run, resolveProxy }, async git => {
      // Read tracked blobs verbatim. The bare repository stays in staging and the
      // install does not run checkout filters or populate submodules.
      const entries = readEntries(await git(['ls-tree', '-r', '-l', '-z', 'HEAD']));
      if (!entries.some(entry => entry.name === 'game.json')) throw bad('GitHub 游戏仓库根目录必须包含 game.json');
      const output = await git(['cat-file', '--batch'], {
        input: entries.map(entry => entry.oid).join('\n') + '\n',
        maxBuffer: GAME_CONTENT_LIMIT + 128 * entries.length,
      });
      const files = Object.create(null);
      let offset = 0;
      for (const { oid, name, size } of entries) {
        const headerEnd = output.indexOf(10, offset);
        const contentEnd = headerEnd + 1 + size;
        if (headerEnd < 0 || output.toString('ascii', offset, headerEnd) !== `${oid} blob ${size}` || output[contentEnd] !== 10) {
          throw bad('GitHub 游戏仓库中的对象与目录不一致');
        }
        files[name] = output.subarray(headerEnd + 1, contentEnd);
        offset = contentEnd + 1;
      }
      return files;
    });
  } catch (error) {
    if (error.status) throw error;
    if (error.code === 'ENOENT') throw githubError('未找到 Git，请使用邻舍整合包或安装 Git 后重试');
    if (error.killed) throw githubError('GitHub 仓库拉取超时，请检查工坊连接设置后重试');
    throw githubError('GitHub 仓库拉取失败，请确认仓库公开且默认分支可访问，并检查工坊连接设置');
  }
}
