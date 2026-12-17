/** For trusted authors only. Compile editable Vue / JS sources into a flat ZIP
 * that an operator can review without a build tool or npm install. */
import './mod-release.mjs';
import { build as bundleServer } from 'esbuild';
import { build as bundleClient } from 'vite';
import vue from '@vitejs/plugin-vue';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { inspectCodeFiles, readCodeZip } from '../../agent-core/src/mods/codeSpec.js';

const { zipSync } = createRequire(new URL('../../agent-core/app.js', import.meta.url))('fflate');
export async function buildCode(dir) {
  const root = fs.realpathSync(dir);
  const files = { 'extension.json': fs.readFileSync(path.join(root, 'extension.json')) };
  const exists = name => fs.existsSync(path.join(root, name));
  if (exists('LICENSE')) files.LICENSE = fs.readFileSync(path.join(root, 'LICENSE'));
  if (exists('server.mjs')) {
    const result = await bundleServer({
      absWorkingDir: root, entryPoints: ['server.mjs'], bundle: true, platform: 'node',
      target: 'node22', format: 'esm', charset: 'utf8', legalComments: 'inline', write: false,
    });
    files['server.mjs'] = Buffer.from(result.outputFiles[0].contents);
  }
  if (exists('client.mjs')) {
    const globals = { vue: 'Vue', '@linshe/ui': 'LinsheUI', '@linshe/host': 'Host' };
    const built = await bundleClient({
      root, plugins: [vue()], configFile: false, publicDir: false, envFile: false, logLevel: 'error',
      build: { target: 'es2022', write: false, minify: false, cssMinify: false,
        lib: { entry: path.join(root, 'client.mjs'), name: 'ExtensionEntry', formats: ['iife'], fileName: 'extension' },
        rollupOptions: { external: Object.keys(globals), output: { globals, inlineDynamicImports: true } } },
    });
    for (const item of [built].flat().flatMap(result => result.output)) {
      if (item.type === 'chunk' && item.isEntry && !files['client.mjs']) {
        const source = 'export function activate(Host) {\nconst { vue: Vue, ui: LinsheUI } = Host;\n'
          + item.code + '\nreturn ExtensionEntry.activate(Host);\n}\n';
        files['client.mjs'] = Buffer.from(source);
      } else if (item.type === 'asset' && item.fileName.endsWith('.css') && !files['style.css']) {
        files['style.css'] = Buffer.from(item.source);
      } else throw Error('只支持单入口与内联资源，请检查 ' + item.fileName);
    }
  }
  if (exists('style.css')) {
    files['style.css'] = Buffer.concat([files['style.css'] ?? Buffer.alloc(0), Buffer.from('\n'), fs.readFileSync(path.join(root, 'style.css'))]);
  }
  const pack = inspectCodeFiles(files);
  const bytes = zipSync(files, { mtime: new Date(2020, 0, 1) });
  const verified = await readCodeZip(bytes);
  if (pack.sha256 !== verified.sha256) throw Error('打包内容校验失败');
  return { bytes, pack };
}

if (process.argv[1] && fs.existsSync(process.argv[1]) && fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url))) {
  const [dir, target] = process.argv.slice(2);
  if (!dir || !target?.endsWith('.zip') || process.argv.length !== 4) {
    throw Error('用法：node web-ui/scripts/build-mod-code.mjs <可信源码目录> <新文件.zip>');
  }
  const { bytes, pack } = await buildCode(dir);
  fs.writeFileSync(target, bytes, { flag: 'wx' });
  console.log(JSON.stringify({ id: pack.manifest.id, version: pack.manifest.version, sha256: pack.sha256,
    files: Object.keys(pack.files), file: path.resolve(target) }));
}
