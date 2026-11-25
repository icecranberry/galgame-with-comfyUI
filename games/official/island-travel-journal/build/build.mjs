import { build } from 'esbuild';
import { parse, compileScript, compileStyle } from '@vue/compiler-sfc';
import { readFile, writeFile, readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { tiles } from '../server/rules.mjs';

const here = fileURLToPath(new URL('.', import.meta.url));
const web = path.resolve(here, '../web');
await mkdir(web, { recursive: true });
// Ship a classic IIFE with precompiled Vue templates: the host iframe has neither
// module fetches, workers, a CDN, nor runtime template evaluation.
const styles = [];
await build({ absWorkingDir: here, entryPoints: ['../server/rules.mjs'], outfile: '../server/index.mjs',
  bundle: true, platform: 'node', mainFields: ['module', 'main'], format: 'esm', target: 'node22', minify: true, legalComments: 'none' });
const result = await build({
  absWorkingDir: here, entryPoints: ['main.js'], bundle: true, format: 'iife', target: 'es2022',
  outfile: path.join(web, 'journal.js'), write: false, minify: true, legalComments: 'inline', metafile: true,
  define: { 'process.env.NODE_ENV': '"production"', __VUE_OPTIONS_API__: 'true', __VUE_PROD_DEVTOOLS__: 'false', __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false' },
  plugins: [{ name: 'island-journal', setup(api) {
    api.onResolve({ filter: /^virtual:island-board$/ }, () => ({ path: 'board', namespace: 'island' }));
    api.onLoad({ filter: /.*/, namespace: 'island' }, () => ({ contents: 'export default ' + JSON.stringify(tiles) }));
    api.onResolve({ filter: /\.css$/ }, async args => {
      styles.push(await readFile(path.resolve(args.resolveDir, args.path), 'utf8'));
      return { path: args.path, namespace: 'style' };
    });
    api.onLoad({ filter: /.*/, namespace: 'style' }, () => ({ contents: '' }));
    api.onLoad({ filter: /\.vue$/ }, async ({path: filename}) => {
      const { descriptor, errors } = parse(await readFile(filename, 'utf8'), { filename });
      if(errors.length) throw errors[0];
      const id = 'island-journal';
      for(const style of descriptor.styles) {
        const source = style.src ? await readFile(path.resolve(here,style.src),'utf8') : style.content;
        const css = compileStyle({source,filename,id,scoped:style.scoped});
        if(css.errors.length)throw css.errors[0];
        styles.push(css.code);
      }
      const script = compileScript(descriptor, { id, inlineTemplate: true, templateOptions: { compilerOptions: { hoistStatic:true } } });
      return { contents:script.content, resolveDir:here };
    });
  }}],
});
// The bundled GLSL and third-party notices contain indentation on empty lines.
await writeFile(path.join(web,'journal.js'), result.outputFiles[0].text.replace(/[ \t]+$/gm,''));
await writeFile(path.join(web,'journal.css'), styles.join('\n'));
const names = new Set(['cannon-es']);
for(const file of Object.keys(result.metafile.inputs)){
  const parts=file.split('node_modules/').at(-1).split('/');
  if(file.includes('node_modules/'))names.add(parts[0][0]==='@'?parts.slice(0,2).join('/'):parts[0]);
}
const notices=[];
for(const name of [...names].sort()){
  const folder=path.join(here,'node_modules',name);
  const meta=JSON.parse(await readFile(path.join(folder,'package.json'),'utf8'));
  const license=(await readdir(folder)).find(f=>/^licen[sc]e(?:\.(?:md|txt))?$/i.test(f));
  notices.push(`${name} ${meta.version}\n${license ? await readFile(path.join(folder,license),'utf8') : meta.license || ''}`);
}
await writeFile(path.join(web,'licenses.txt'),notices.join('\n\n').replace(/[ \t]+$/gm,'').trimEnd()+'\n');
