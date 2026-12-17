import { build } from 'vite';
import { Buffer } from 'node:buffer';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath } from 'node:url';

// Keep the portable preview independent of the main site, assets, and dev proxy.
export async function buildWorkshop(onModule) {
  const result = await build({
    root: fileURLToPath(new URL('../mod-workshop/', import.meta.url)),
    plugins: [vue()], configFile: false, envFile: false, publicDir: false, logLevel: 'error',
    build: { write: false, target: 'es2022', modulePreload: { polyfill: false } },
  });
  for (const chunk of result.output) {
    if (onModule && chunk.type === 'chunk') chunk.moduleIds.forEach(onModule);
  }
  return new Map(result.output.map(file => [file.fileName, Buffer.from(file.type === 'chunk' ? file.code : file.source)]));
}
