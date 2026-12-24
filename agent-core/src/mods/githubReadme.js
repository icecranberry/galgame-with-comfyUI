import { githubRepo } from './githubPackage.js';
import { modError } from './schema.js';

const imageTypes = new Map(Object.entries({
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif',
  webp: 'image/webp', avif: 'image/avif', svg: 'image/svg+xml', bmp: 'image/bmp', ico: 'image/x-icon',
}));

function encodedPath(value, limit) {
  if (typeof value !== 'string' || value.length > limit || /[\\\x00-\x1f\x7f]/.test(value) ||
      value.split('/').some(part => !part || part === '.' || part === '..')) {
    throw modError('仓库分支或图片路径无效');
  }
  return value.split('/').map(encodeURIComponent).join('/');
}

// Display-only data. Do not use the README or its cache to identify or verify a package.
export function createGithubReadme(request, now) {
  const cache = new Map(), pending = new Map();
  let size = 0;
  function remember(key, entry) {
    size -= cache.get(key)?.bytes?.length ?? 0;
    cache.delete(key);
    cache.set(key, entry);
    size += entry.bytes?.length ?? 0;
    while (cache.size > 128 || size > 32 * 1024 * 1024) {
      const oldest = cache.keys().next().value;
      size -= cache.get(oldest).bytes?.length ?? 0;
      cache.delete(oldest);
    }
  }

  return async function readme({ repo, branch, v = '', file }, image = false) {
    const name = githubRepo(repo), ref = encodedPath(branch, 255);
    const path = image ? encodedPath(file, 2048) : 'README.md';
    const type = image && imageTypes.get(/\.([a-z]+)$/i.exec(path)?.[1].toLowerCase());
    if (image && !type) throw modError('不支持的仓库图片类型');
    if (typeof v !== 'string' || v.length > 160) throw modError('仓库版本标记无效');
    const key = JSON.stringify([name, ref, path, v]);
    const previous = cache.get(key);
    if (previous && previous.until > now()) {
      remember(key, previous);
      return { ...previous, maxAge: Math.floor((previous.until - now()) / 1000) };
    }
    if (pending.has(key)) return pending.get(key);
    const load = request(name + '/' + ref + '/' + path, image ? 8 * 1024 * 1024 : 512 * 1024, { optional: true })
      .then(bytes => {
        const maxAge = !bytes ? 300 : image ? 21600 : 1800;
        const entry = { bytes, type, until: now() + maxAge * 1000 };
        remember(key, entry);
        return { ...entry, maxAge };
      }).catch(error => {
        if (previous?.bytes && error.status >= 500) return { ...previous, stale: true, maxAge: 0 };
        throw error;
      }).finally(() => pending.delete(key));
    pending.set(key, load);
    return load;
  };
}
