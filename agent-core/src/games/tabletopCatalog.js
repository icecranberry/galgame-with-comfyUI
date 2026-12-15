import { createHash } from 'node:crypto';
import { githubTransport } from '../services/githubTransport.js';
import { bad } from './gamePaths.js';
import { installTabletopPackage, listPackages, tabletopLimits } from './tabletopPackages.js';

const releases = Object.freeze([
  {
    id: 'CoC7', kind: 'system', version: '9.2',
    download: 'https://github.com/Miskatonic-Investigative-Society/CoC7-FoundryVTT/releases/download/9.2/system.zip',
    sha256: 'ef91b6b72ea5ca2a5ab59f106b4440a5c63795d490a809840047d362d15673ae',
    license: 'Chaosium 内容限制在 Foundry 平台使用和分发，请确认已获相应用途授权。',
  },
  {
    id: 'dnd5e', kind: 'system', version: '6.1.2',
    download: 'https://github.com/foundryvtt/dnd5e/releases/download/release-6.1.2/dnd5e-release-6.1.2.zip',
    sha256: 'fd92fd8a4a74faf8ced20e0e419be056d8f73c96463a242c2db7ad1257ce8348',
    license: '约 104 MiB。部分美术素材仅授权在 Foundry 中使用，请确认已获相应用途授权。',
  },
  {
    id: 'cairn', kind: 'system', version: '0.28',
    download: 'https://github.com/yochaigal/Cairn-FoundryVTT/releases/download/0.28/system.zip',
    sha256: 'f2b200815674612743d94632a5f9523d418d392e06bfdffa648882ce68a8b94d',
  },
  {
    id: 'boilerplate', kind: 'system', version: '2.0.0',
    download: 'https://codeload.github.com/asacolips-projects/boilerplate/zip/9d9e02ad42b19747b34a5a3c7cd81816511c748d',
    sha256: 'a92914bde34768707aadca72a83890ca11de1e99ecd6e16efacc2c800c9c0c38',
  },
  {
    id: 'dice-calculator', kind: 'module', version: '4.0.7',
    download: 'https://github.com/mclemente/fvtt-dice-tray/releases/download/4.0.7/module.zip',
    sha256: 'ba1eea35954888a5f95839131947ba38021da577d1f0db34af710d8ba1992fa0',
  },
  {
    id: 'lib-wrapper', kind: 'module', version: '1.13.5.1',
    download: 'https://github.com/ruipin/fvtt-lib-wrapper/releases/download/v1.13.5.1/lib-wrapper-v1.13.5.1.zip',
    sha256: '8e61e7a08a7bbbbe298e52f0af9766bdd2cf4c4c05fbb12a1ccd58261c6819ce',
  },
  {
    id: 'socketlib', kind: 'module', version: 'v1.1.4',
    download: 'https://github.com/farling42/foundryvtt-socketlib/releases/download/v1.1.4/module.zip',
    sha256: '28c9cbf6714b730bb85f1f6eb959475cea788ebde9be39f8915edc04cec85378',
  },
]);

export const tabletopCatalog = releases.map(({ id, kind, version, license, download }) => ({
  id, kind, version, license, source: new URL(download).pathname.split('/').slice(1, 3).join('/'),
}));

// The game host only sends explicitly public errors to the player for 5xx responses.
function downloadError(message, status = 502) {
  return Object.assign(bad(message, status), { gameMessage: message });
}

async function readArchive(response) {
  if (!response.ok) {
    await response.body?.cancel();
    throw downloadError(`GitHub 下载失败（${response.status}），可稍后重试或手动导入 ZIP`);
  }
  const finalUrl = URL.parse(response.url);
  if (!finalUrl || finalUrl.protocol !== 'https:' ||
      !['github.com', 'codeload.github.com'].includes(finalUrl.hostname) &&
      !finalUrl.hostname.endsWith('.githubusercontent.com')) {
    await response.body?.cancel();
    throw downloadError('发布服务器的下载地址不受支持');
  }
  const advertisedLength = Number(response.headers.get('content-length'));
  if (advertisedLength > tabletopLimits.zipLimit) {
    await response.body?.cancel();
    throw bad('下载包超过 128 MiB 限制');
  }
  const chunks = [];
  let length = 0;
  for await (const chunk of response.body) {
    length += chunk.byteLength;
    if (length > tabletopLimits.zipLimit) throw bad('下载包超过 128 MiB 限制');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks, length);
}

async function downloadRelease(release, signal) {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await githubTransport.fetch(release.download, {
        headers: { 'User-Agent': 'LinShe tabletop package installer' }, signal,
      });
      return await readArchive(response);
    } catch (error) {
      if (error.status) throw error;
      if (signal.aborted) throw downloadError('下载超时，请检查网络或工坊代理后重试', 504);
      if (attempt >= 3) throw downloadError('连接 GitHub 失败，请检查网络或工坊代理，也可手动导入 ZIP');
    }
  }
}

const installing = new Set();
export async function installCuratedTabletopPackage(game, id, disconnect) {
  const release = releases.find(entry => entry.id === id);
  if (!release) throw bad('此社区包未列入安装清单', 404);
  if (installing.has(id)) throw bad('该扩展正在安装，请稍后刷新', 409);
  const current = listPackages(game).find(pkg => pkg.kind === release.kind && pkg.id === id);
  if (current?.error) throw bad(`同 ID 的扩展无法加载，请先检查已安装的文件。${current.error}`, 409);
  if (current) return { id, kind: current.kind, version: current.version };
  const signal = AbortSignal.any([disconnect, AbortSignal.timeout(240_000)]);
  installing.add(id);
  try {
    const archive = await downloadRelease(release, signal);
    signal.throwIfAborted();
    const digest = createHash('sha256').update(archive).digest('hex');
    if (digest !== release.sha256) throw downloadError('下载文件校验未通过，已取消安装');
    return await installTabletopPackage(game, archive, undefined, release);
  } finally {
    installing.delete(id);
  }
}
