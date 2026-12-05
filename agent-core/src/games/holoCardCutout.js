import { fork } from 'node:child_process';
import { cardModelPath } from './holoCardModel.js';

let worker;
let idleTimer;
let queue = Promise.resolve();

function stop(child) {
  if (worker === child) worker = undefined;
  child.kill();
}

async function processSubject(data, signal) {
  signal?.throwIfAborted();
  clearTimeout(idleTimer);
  if (!worker) {
    const model = await cardModelPath(signal);
    signal?.throwIfAborted();
    worker = fork(new URL('./holoCardCutoutWorker.js', import.meta.url), [model], {
      execArgv: [],
      windowsHide: true,
      serialization: 'advanced',
      stdio: ['ignore', 'inherit', 'inherit', 'ipc'],
    });
    const child = worker;
    child.once('exit', () => {
      if (worker === child) worker = undefined;
    });
  }
  const child = worker;
  child.ref();
  child.channel?.ref();
  try {
    return await new Promise((resolve, reject) => {
      let settled = false;
      function done(error, output) {
        if (settled) return;
        settled = true;
        child.off('message', message);
        child.off('exit', exit);
        child.off('error', failed);
        signal?.removeEventListener('abort', abort);
        if (error) reject(error);
        else resolve(output);
      }
      function message(result) {
        done(result.error ? Error(result.error) : null, result.output);
      }
      function exit(code) {
        done(Error('闪卡抠图进程已退出：' + code));
      }
      function failed(error) {
        if (!settled) {
          stop(child);
          done(error);
        }
      }
      function abort() {
        failed(signal.reason);
      }
      child.once('message', message);
      child.once('exit', exit);
      child.once('error', failed);
      signal?.addEventListener('abort', abort, { once: true });
      child.send(data, error => {
        if (error) failed(error);
      });
    });
  } finally {
    if (worker === child) {
      // Keep IS-Net warm for queued cards, release the GPU after the forge goes idle.
      idleTimer = setTimeout(() => stop(child), 60000);
      idleTimer.unref();
      child.unref();
      child.channel?.unref();
    }
  }
}

export function prepareHoloCardSubject(data, signal) {
  const next = queue.then(() => processSubject(data, signal));
  queue = next.catch(() => {});
  return next;
}
