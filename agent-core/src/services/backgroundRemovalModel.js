import { createHash, randomUUID } from 'node:crypto';
import { createReadStream, createWriteStream } from 'node:fs';
import { mkdir, rename, rm, stat } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pipeline } from 'node:stream/promises';
import { Transform } from 'node:stream';

// Official SkyTNT/anime-seg IS-Net weights, Apache-2.0. Shared by all automatic cutouts.
const sha256 = 'f15622d853e8260172812b657053460e20806f04b9e05147d49af7bed31a6e99';
const bytes = 176069933;
const revision = '493cb60893f47441b26ec4fb9a306bce9e342982';
const cache = process.env.LOCALAPPDATA || process.env.XDG_CACHE_HOME || path.join(homedir(), '.cache');
const packagedModel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../resources/anime-seg/models/isnetis.onnx');
const cachedModel = path.join(cache, 'anime-segmentation', 'models', 'isnetis.onnx');

const verified = new Set();

async function verifiedModel(file, signal) {
  const meta = await stat(file);
  const key = `${file}:${meta.size}:${meta.mtimeMs}:${meta.ctimeMs}`;
  if (verified.has(key)) return file;
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(file, { signal })) hash.update(chunk);
  if (meta.size !== bytes || hash.digest('hex') !== sha256) return null;
  verified.add(key);
  return file;
}

export async function backgroundRemovalModelPath(signal, { download = false, destination = cachedModel } = {}) {
  signal?.throwIfAborted();
  for (const file of [packagedModel, cachedModel]) {
    try {
      const found = await verifiedModel(file, signal);
      if (found) return found;
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
  // Normal generation never waits for a model download; retain the legacy matte immediately.
  if (!download) return null;
  await mkdir(path.dirname(destination), { recursive: true });
  const temp = destination + '.' + randomUUID() + '.download';
  let lastError;
  for (const host of ['hf-mirror.com', 'huggingface.co']) {
    signal?.throwIfAborted();
    try {
      const url = 'https://' + host + '/skytnt/anime-seg/resolve/' + revision + '/isnetis.onnx';
      const timeout = AbortSignal.timeout(95000);
      const response = await fetch(url, { signal: signal ? AbortSignal.any([signal, timeout]) : timeout });
      if (!response.ok) throw Error('HTTP ' + response.status);
      const digest = createHash('sha256');
      let size = 0;
      const verify = new Transform({
        transform(chunk, _, callback) {
          size += chunk.length;
          if (size > bytes) return callback(Error('模型文件超出预期大小'));
          digest.update(chunk);
          callback(null, chunk);
        },
      });
      await pipeline(response.body, verify, createWriteStream(temp, { flags: 'wx' }));
      if (size !== bytes || digest.digest('hex') !== sha256) throw Error('模型校验失败');
      await rename(temp, destination);
      return destination;
    } catch (error) {
      lastError = error;
    } finally {
      await rm(temp, { force: true });
    }
  }
  throw Error('无法下载抠图模型：' + lastError.message);
}
