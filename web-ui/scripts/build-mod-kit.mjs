/** Build an offline CLI for users with an old installation. No private files,
 * database, model, Node executable, or dependencies from their own app required. */
import './mod-release.mjs';
import { build } from 'esbuild';
import { Buffer } from 'node:buffer';
import process from 'node:process';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildWorkshop } from './build-mod-ui.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const cli = 'agent-core/scripts/mod.mjs';
const { zipSync } = createRequire(path.join(root, cli))('fflate');
const destination = process.argv[2];
if (!destination?.endsWith('.zip') || process.argv.length !== 3) {
  throw Error('用法：npm --prefix web-ui run build:mod-kit -- <新文件的绝对路径.zip>');
}
const zipPath = path.resolve(destination);
if (fs.existsSync(zipPath)) throw Error('输出已存在，请选择新路径');

const files = Object.create(null);
const add = (name, data) => { files[name] = Buffer.from(data); };
const copy = name => add(name, fs.readFileSync(path.join(root, name)));
const bundled = await build({
  absWorkingDir: root, entryPoints: [cli], bundle: true, platform: 'node', format: 'esm',
  write: false, target: 'node22', legalComments: 'inline', metafile: true, charset: 'utf8',
  banner: { js: "import { createRequire as __createNodeRequire } from 'node:module'; const require = __createNodeRequire(import.meta.url);" },
});
add(cli, "import './lib/mod.mjs';\n");
add('agent-core/scripts/lib/mod.mjs', bundled.outputFiles[0].contents);
// A separate, single-file runner is also used in the portable kit. The CLI
// never imports QuickJS while checking, migrating or installing content.
const runner = await build({
  absWorkingDir: root, entryPoints: ['agent-core/src/mods/toolRunner.mjs'], bundle: true,
  platform: 'node', format: 'esm', target: 'node22', write: false, metafile: true, legalComments: 'inline',
});
add('agent-core/scripts/lib/toolRunner.mjs', runner.outputFiles[0].contents);
const modules = [...Object.keys(bundled.metafile.inputs), ...Object.keys(runner.metafile.inputs)];
const workshop = await buildWorkshop(id => {
  if (path.isAbsolute(id)) modules.push(path.relative(root, id));
});
for (const [name, bytes] of workshop) add('agent-core/scripts/lib/workshop/' + name, bytes);
copy('agent-core/resources/clothing-library.json');
copy('agent-core/resources/photo-studio-backgrounds.json');
copy('web-ui/src/styles/tokens.css');
for (const name of ['docs/mods.md', 'docs/mod-transfer.md', 'docs/local-changes-to-mod.md', 'docs/mod-tools.md',
  'docs/mod-host.md', 'docs/mod-extensions.md', 'docs/mod-development.md', 'mods/sdk/extensions.d.ts', 'mods/sdk/index.d.ts']) copy(name);
const run = args => execFileSync(process.execPath, [cli, ...args], { cwd: root, windowsHide: true, maxBuffer: 4 * 1024 * 1024 });
add('schema.json', run(['schema']));
add('targets.json', run(['targets']));
const points = run(['points']);
for (const item of JSON.parse(points).points) {
  for (const source of item.source) {
    if (!/^(agent-core|web-ui)\/[\w./-]+$/.test(source) || source.includes('..') ||
        !fs.existsSync(path.join(root, source))) throw Error('开发指南中的源码路径无效 ' + source);
  }
}
add('points.json', points);
const date = new Date(2020, 0, 1);
const licenses = new Set();
for (const file of modules.sort()) {
  const parts = file.replaceAll('\\', '/').split('/');
  const index = parts.lastIndexOf('node_modules') + 1;
  if (!index) continue;
  const module = parts.slice(0, index + (parts[index].startsWith('@') ? 2 : 1)).join('/');
  if (licenses.has(module)) continue;
  // Vite can resolve a mapped Windows drive to a different volume, leaving an absolute module path.
  const dir = path.resolve(root, module);
  const info = JSON.parse(fs.readFileSync(path.join(dir, 'package.json')));
  const license = fs.readdirSync(dir).find(entry => /^(?:licen[cs]e|copying)(?:\.txt|\.md)?$/i.test(entry));
  const body = license ? fs.readFileSync(path.join(dir, license)) : info.name === 'cookie-signature'
    ? fs.readFileSync(path.join(dir, 'Readme.md'), 'utf8').match(/## License[\s\S]*Copyright[\s\S]*/i)?.[0] : null;
  if (!body) throw Error('缺少许可文件 ' + module);
  const key = info.name.replace('/', '_') + '-' + info.version;
  add('licenses/' + key + '.txt', body);
  licenses.add(module);
}
add('START-EMPTY.cmd', [
  '@echo off', 'setlocal', 'pushd "%~dp0" || exit /b 1',
  'node.exe agent-core\\scripts\\mod.mjs sandbox',
  'if errorlevel 1 (', '  echo Install Node.js 22.16 or later in the 22.x series, then try again.', '  pause', ')',
  'popd', 'endlocal', '',
].join('\r\n'));
add('README.md', [
  '# 邻舍.EXE 离线 Mod 工具箱 · API 1',
  '',
  '先完整解压，再安装 Node.js 22.16 或更新的 22.x。从 GitHub 安装或更新 Mod、源码三方合并和提交对照还需本机 Git。无需安装 npm 依赖。',
  '工具箱可以独立试装。正式使用需要带有「设置 → Mod 管理」的新版宿主。本工具箱不会升级旧客户端。不要把外层 ZIP 当作 Mod 安装。',
  '',
  '1. 双击 START-EMPTY.cmd 打开空白试装台。拖入自己的 Mod，或点「导入 Mod」选择文件。',
  '2. 打开终端打印的本机地址。确认安装即允许所选版本在启用时运行，请先核对代码与来源。后端程序能读写本机文件和密钥。',
  '3. Ctrl+C 退出。试装台使用内存数据库，退出前请导出需要保留的 ZIP。详见[导入、导出与换机](docs/mod-transfer.md)。',
  '4. 本机试装可以离线使用。进入「市场」或检查仓库时会连接 GitHub。在「更多操作 → 发布 Mod」复制 AI 提示词，或按[GitHub 发布步骤](docs/mod-development.md#发布到-github)手动导出仓库文件并上传。命令行提交另需 GitHub CLI。',
  '',
  '自己开发请从 [MOD 开发指南](docs/mod-development.md) 开始。将本地 Mod 放入工具箱根目录的 mods/local/，在「已安装」启用后可直接改文件并刷新调试。可以导出 ZIP 分享，也能从详情复制发布提示词。可按接口名或关键词搜索 points.json，也可使用下方 points 命令。请把[本地修改转 Mod 指南](docs/local-changes-to-mod.md)交给自己的 Agent。另有[内容手册](docs/mods.md)、[全栈扩展手册](docs/mod-extensions.md)和[开发工具](docs/mod-tools.md)。',
  '非 Windows 平台也可以从解压后的根目录运行。',
  '',
  '```powershell',
  'node agent-core/scripts/mod.mjs help',
  'node agent-core/scripts/mod.mjs points studio',
  'node agent-core/scripts/mod.mjs sandbox',
  '```',
  '',
  '邻舍.EXE 项目按 MIT 许可发布。打包依赖的许可文本见 licenses 目录。',
  '',
].join('\n'));
fs.writeFileSync(zipPath, zipSync(files, { mtime: date, level: 6 }), { flag: 'wx' });
console.log('已生成', zipPath, Object.keys(files).length, '项');
