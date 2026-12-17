/** Standalone author tools. Only explicit GitHub operations contact GitHub. */
import fs from 'node:fs';
import path from 'node:path';
import { parseArgs } from 'node:util';
import { zipSync } from 'fflate';
import { readModPackage } from '../src/mods/packages.js';
import { resolveMods } from '../src/mods/resolver.js';
import { digest, modSchema, baseBackgrounds, baseClothing, themeColors, MOD_LIMIT } from '../src/mods/schema.js';
import { previewMods } from '../src/mods/preview.js';

const help = `用法（在项目根目录执行）
  node agent-core/scripts/mod.mjs points [接口名或功能关键词 ...]   查询开发指南中的注入点、限制和源码位置
  node agent-core/scripts/mod.mjs check <目录 | JSON | ZIP> ...
  node agent-core/scripts/mod.mjs probe <包> ... [--text "咖啡馆借伞"] [--channel private|group] [--hour 21]
  node agent-core/scripts/mod.mjs pack <目录 | JSON> <新文件.zip>
  node agent-core/scripts/mod.mjs github prepare <新目录> <单包目录 | JSON | ZIP> ... [--name 名称] [--description 简介] [--nsfw]
  node agent-core/scripts/mod.mjs github check <仓库目录 | GitHub 发布 ZIP>
  node agent-core/scripts/mod.mjs github publish <owner/repo> <发布目录 | GitHub 发布 ZIP> [--confirm 预览摘要]
    先仅预览。用 gh 登录后，对已初始化的公开仓库确认发布两个文件并添加 linshe-mod 主题
  node agent-core/scripts/mod.mjs github inspect <owner/repo> [--link]
  node agent-core/scripts/mod.mjs github discover [页码]
  node agent-core/scripts/mod.mjs collection pack <新文件.zip> [--code-off] <内容 JSON / ZIP 或扩展 ZIP> ...
  node agent-core/scripts/mod.mjs collection inspect <组合 ZIP>
  node agent-core/scripts/mod.mjs collection split <组合 ZIP> <新目录>
  node agent-core/scripts/mod.mjs collection personalize <分享组合 ZIP> <迁移设置.json | -> <新私人 ZIP>
  node agent-core/scripts/mod.mjs schema [新文件.json]
  node agent-core/scripts/mod.mjs targets [新文件.json]
  node agent-core/scripts/mod.mjs sandbox [--mod-tool=<摘要>@<已审阅的本机目录>] [--mod-code=<摘要>@<本机扩展>] [--mod-profile=<摘要>@<本机清单>]
  node agent-core/scripts/mod.mjs inspect-code <代码扩展目录或 ZIP>
  node agent-core/scripts/mod.mjs pack-code <代码扩展目录> <新文件.zip>
  node agent-core/scripts/mod.mjs profile-code <新文件.json> <审阅后的摘要>@<本机扩展> ...
    代码扩展与主程序权限相同。只在本机审查后登记。inspect-code、pack-code 和 profile-code 不运行扩展
  node agent-core/scripts/mod.mjs source inventory --source <改版根目录> (--base-ref <原版提交> [--modified-ref <改版提交>] | --base-dir <原版目录>) [--host <目标仓库> [--ref HEAD] | --host-dir <目标目录>] [--try-merge] [--out <私人报告.json>]
  node agent-core/scripts/mod.mjs source capture --source <改版根目录> (--base-ref <原版提交> [--modified-ref <改版提交>] | --base-dir <原版目录>) --id <local.id> --name <名字> (--file <路径> ... | --files <路径数组.json>) [--confirm-delete <待删路径>] --out <新文件.json>
  node agent-core/scripts/mod.mjs source inspect <源码包.json>
  node agent-core/scripts/mod.mjs source compose (--host <宿主Git根目录> [--ref HEAD] | --host-dir <试算目录>) [--review <私人复核.zip> | --out <新源码.zip> --expect <试算摘要>] <源码包.json> ...
  node agent-core/scripts/mod.mjs inspect-tool <本机开发工具目录>
  node agent-core/scripts/mod.mjs migrate --source <改版根目录> (--base-ref <同仓库的原版提交> [--modified-ref <改版提交>] | --base-dir <同版本干净目录>) --id <local.my-mod> --name <名字> --out <新目录> [--version 1.0.0]
    可加 --split 按功能拆包。--base-dir 可加 --scan-source 核对其余常见源码文件
check 把所有参数作为同一套启用清单，前置包也要一起传入。pack 只打包清单，不会拷贝旁边的文件。`;

function output(data, filename) {
  const json = JSON.stringify(data, null, 2);
  if (!filename) console.log(json);
  else fs.writeFileSync(filename, json + '\n', { flag: 'wx' });
}
async function read(input) {
  const file = fs.statSync(input).isDirectory() ? path.resolve(input, 'mod.json') : input;
  const info = fs.lstatSync(file);
  if (!info.isFile() || info.size > MOD_LIMIT + 4096) throw Error(`请选择普通文件（清单不超过 256 KiB）：${file}`);
  try { return await readModPackage(fs.readFileSync(file)); }
  catch (err) { throw Error(`${file}：${err.message}`); }
}

const [cmd, ...args] = process.argv.slice(2);
try {
  if (cmd === 'sandbox') {
    const { runSandbox } = await import('./modSandbox.mjs');
    await runSandbox(args);
  } else if (cmd === 'github') {
    const { githubCommand } = await import('./modGithub.mjs');
    output(await githubCommand(args));
  } else if (cmd === 'points') {
    const { guidePoints } = await import('./modPoints.mjs');
    output(guidePoints(args));
  } else if (cmd === 'collection') {
    const { collectionBytes, parseImports, personalCollection, contentBytes, extensionBytes, COLLECTION_LIMIT } = await import('../src/mods/collection.js');
    const { loadOrder } = await import('../src/mods/resolver.js');
    const [operation, file, ...rest] = args;
    if (!file || !['pack', 'inspect', 'split', 'personalize'].includes(operation)
      || (operation === 'personalize' && rest.length !== 2)
      || (operation === 'inspect' && rest.length) || (operation === 'split' && rest.length !== 1)) throw Error('请检查 collection 的操作与路径');
    const codeOff = operation === 'pack' && rest[0] === '--code-off';
    if (codeOff) rest.shift();
    let total = 0;
    const inputs = (operation === 'pack' ? rest : [file]).map(name => {
      const stat = fs.lstatSync(name);
      if (!stat.isFile() || (total += stat.size) > COLLECTION_LIMIT) throw Error('请选择合计不超过 12 MiB 的普通文件');
      return fs.readFileSync(name);
    });
    let group = await parseImports(inputs);
    if (codeOff) for (const item of group.code) item.enabled = false;
    if (operation === 'personalize') {
      const [input, destination] = rest;
      const limit = 6 * 1024 * 1024;
      if (!destination.toLowerCase().endsWith('.zip')) throw Error('请使用新的私人 ZIP 文件名');
      if (input !== '-' && !fs.lstatSync(input).isFile()) throw Error('需要普通迁移设置文件');
      const chunks = [];
      let size = 0;
      for await (const chunk of input === '-' ? process.stdin : fs.createReadStream(input)) {
        if ((size += chunk.length) > limit) throw Error('迁移清单超过 6 MiB，请分批处理');
        chunks.push(chunk);
      }
      let document;
      try { document = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks))); }
      catch { throw Error('请提供 UTF-8 格式的迁移清单 JSON'); }
      group = personalCollection(group, document);
      const bytes = collectionBytes(group);
      await parseImports([bytes]);
      fs.writeFileSync(destination, bytes, { flag: 'wx', mode: 0o600 });
    }
    const compiled = resolveMods(group.content);
    const codePlan = loadOrder(group.code.map(({ pack, enabled }) => ({ manifest: pack.manifest, enabled })));
    const summary = {
      personal: group.personal, content: compiled.summary.mods.map(row => ({ id: row.id, name: row.name, enabled: row.enabled, sha256: row.sha256 })),
      code: group.code.map(({ pack, enabled, settings }) => ({ id: pack.manifest.id, name: pack.manifest.name, enabled,
        sha256: pack.sha256, backupKeys: pack.manifest.backupKeys ?? [], backupMaps: pack.manifest.backupMaps ?? [],
        settings: Object.keys(settings ?? {}) })),
      order: compiled.summary.order, codeOrder: codePlan.order,
      blocked: [...compiled.summary.mods.filter(row => row.blocked).map(row => [row.id, row.blocked]), ...codePlan.blocked],
      conflicts: compiled.summary.conflicts.map(item => item.target + '/' + item.field),
    };
    if (operation === 'pack') {
      if (group.personal) throw Error('请先在管理页确认要分享的内容，不直接重打私人备份');
      if (!file.toLowerCase().endsWith('.zip')) throw Error('请使用新的 ZIP 文件名');
      const bytes = collectionBytes(group);
      await parseImports([bytes]);
      fs.writeFileSync(file, bytes, { flag: 'wx' });
    } else if (operation === 'split') {
      const dir = rest[0];
      fs.mkdirSync(dir);
      // Never derive filesystem names from untrusted archive paths or labels.
      const write = (type, i, bytes) => fs.writeFileSync(path.join(dir, type + '-' + (i + 1) + '.zip'), bytes, { flag: 'wx' });
      group.content.forEach(({ manifest }, i) => write('content', i, contentBytes(manifest)));
      group.code.forEach(({ pack }, i) => write('extension', i, extensionBytes(pack)));
      output(summary, path.join(dir, 'INDEX.json'));
    }
    output(summary);
    if (summary.blocked.length) process.exitCode = 2;
  } else if (cmd === 'source') {
    const { sourceCommand } = await import('../../web-ui/scripts/mod-migration/compose.mjs');
    const result = sourceCommand(args, zipSync);
    output(result);
    if (result.status === 'conflict') process.exitCode = 2;
  } else if (cmd === 'profile-code' && args.length >= 2) {
    const { saveCodeProfile, codeWarning } = await import('../src/mods/codeSpec.js');
    output({ warning: codeWarning, startup: '--mod-profile=' + await saveCodeProfile(args[0], args.slice(1)) });
  } else if ((cmd === 'inspect-code' && args.length === 1) || (cmd === 'pack-code' && args.length === 2)) {
    const { inspectCode, packCode, codeWarning } = await import('../src/mods/codeSpec.js');
    const { manifest, files, sha256 } = cmd === 'inspect-code' ? await inspectCode(args[0]) : await packCode(...args);
    output({ manifest, files: Object.keys(files), sha256, warning: codeWarning });
  } else if (cmd === 'inspect-tool' && args.length === 1) {
    const { inspectTool } = await import('../src/mods/toolSpec.js');
    const { manifest, sha256 } = inspectTool(args[0]);
    output({ manifest, sha256, review: '请独立审查 tool.json 和 index.js。摘要只用于确认内容一致。' });
  } else if (cmd === 'migrate') {
    const { migrate } = await import('../../web-ui/scripts/mod-migration/migrate.mjs');
    process.exitCode = migrate(args);
  } else if ((cmd === 'check' || cmd === 'probe') && args.length) {
    const { values, positionals } = parseArgs({ args, allowPositionals: true, options: cmd === 'check' ? {} : {
      text: { type: 'string' }, channel: { type: 'string' }, hour: { type: 'string' },
    } });
    if (!positionals.length) throw Error('请提供要检查的 Mod 目录或文件');
    const items = [];
    for (const file of positionals) items.push({ enabled: true, manifest: await read(file) });
    const compiled = resolveMods(items);
    const { summary } = compiled;
    if (cmd === 'probe') {
      const input = { ...values };
      if (input.hour != null) input.hour = /^\d+$/.test(input.hour) ? Number(input.hour) : NaN;
      output({ order: summary.order, blocked: summary.mods.filter(row => row.blocked),
        ...previewMods(compiled, input) });
    } else output(summary);
    if (summary.mods.some(mod => mod.blocked)) process.exitCode = 2;
  } else if (cmd === 'pack' && args.length === 2 && args[1].toLowerCase().endsWith('.zip')) {
    const manifest = await read(args[0]);
    const bytes = Buffer.from(JSON.stringify(manifest));
    const archive = Buffer.from(zipSync({ 'mod.json': bytes }, { mtime: new Date(2020, 0, 1) }));
    const verified = await readModPackage(archive);
    if (digest(verified) !== digest(manifest)) throw Error('打包后内容不一致');
    fs.writeFileSync(args[1], archive, { flag: 'wx' });
    output({ file: args[1], id: manifest.id, version: manifest.version, sha256: digest(manifest) });
  } else if (cmd === 'schema' && args.length <= 1) {
    output(modSchema, args[0]);
  } else if (cmd === 'targets' && args.length <= 1) {
    output({ themeColors, categories: baseClothing.categories.map(item => item.value),
      studioCategories: baseBackgrounds.categories.map(item => item.value),
      backgrounds: baseBackgrounds.entries.map(item => item.id),
      clothing: baseClothing.entries.map(item => item.tag) }, args[0]);
  } else {
    console.log(help);
    if (!['help', '-h', '--help'].includes(cmd)) process.exitCode = 1;
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
