import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { modError } from './schema.js';

const resolve = file => fileURLToPath(new URL(file, import.meta.url));
const runner = resolve('./toolRunner.mjs');
const read = [runner, resolve('../../node_modules/@jitl'), resolve('../../node_modules/quickjs-emscripten-core')];
const failed = () => modError('工具执行失败，请检查同步入口、运行环境和输出大小');
const timeout = () => modError('工具运行超时，已停用');

export function invokeTool(source, context, signal) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [
      '--max-old-space-size=64', '--permission', ...read.map(file => '--allow-fs-read=' + file), runner,
    ], {
      shell: false, windowsHide: true, stdio: ['pipe', 'pipe', 'ignore'],
      env: process.platform === 'win32' ? { SystemRoot: process.env.SystemRoot } : {},
    });
    const chunks = [];
    let size = 0, done = false;
    const finish = (error, result) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      signal.removeEventListener('abort', cancel);
      if (error) {
        if (child.exitCode == null && !child.killed) child.kill('SIGKILL');
        reject(error);
      } else resolve(result);
    };
    const cancel = () => finish(modError('本次运行已取消，结果已丢弃', 409));
    const timer = setTimeout(() => finish(timeout()), 2500);
    signal.addEventListener('abort', cancel, { once: true });
    child.once('error', () => finish(failed()));
    child.stdin.on('error', () => finish(failed()));
    child.stdout.on('error', () => finish(failed()));
    child.stdout.on('data', bytes => {
      if (done) return;
      size += bytes.length;
      if (size > 65536) return finish(failed());
      chunks.push(bytes);
    });
    child.once('close', code => {
      if (done) return;
      if (code !== 0) return finish(code === 2 ? timeout() : failed());
      try { finish(null, JSON.parse(Buffer.concat(chunks))); }
      catch { finish(failed()); }
    });
    if (signal.aborted) return cancel();
    child.stdin.end(JSON.stringify({ source, context }));
  });
}
