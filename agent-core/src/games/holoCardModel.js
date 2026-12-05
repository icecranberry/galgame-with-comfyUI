import { createHash, randomUUID } from 'node:crypto';
import { createReadStream, createWriteStream } from 'node:fs';
import { mkdir, rename, rm } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';
import { pipeline } from 'node:stream/promises';
import { Transform } from 'node:stream';

// Official SkyTNT/anime-seg IS-Net weights, Apache-2.0. Shared with offline card previews.
const sha256 = 'f15622d853e8260172812b657053460e20806f04b9e05147d49af7bed31a6e99';
const bytes = 176069933;
const revision = '493cb60893f47441b26ec4fb9a306bce9e342982';
const cache = process.env.LOCALAPPDATA || process.env.XDG_CACHE_HOME || path.join(homedir(), '.cache');
const model = path.join(cache, 'anime-segmentation', 'models', 'isnetis.onnx');

export async function cardModelPath(signal) {
  const hash = createHash('sha256');
  try {
    for await (const chunk of createReadStream(model, { signal })) hash.update(chunk);
    if (hash.digest('hex') === sha256) return model;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  await mkdir(path.dirname(model), { recursive: true });
  const temp = model + '.' + randomUUID() + '.download';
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
      await rename(temp, model);
      return model;
    } catch (error) {
      lastError = error;
    } finally {
      await rm(temp, { force: true });
    }
  }
  throw Error('无法下载闪卡抠图模型：' + lastError.message);
}
