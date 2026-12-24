import { Router } from 'express';
import { githubTransport } from '../services/githubTransport.js';
import { UPDATE_INTERVAL_MS } from '../shared/updateInterval.js';

const REPO = 'https://api.github.com/repos/icecranberry/galgame-with-comfyUI';

export function createGithubUpdateRoutes(transport = githubTransport) {
  const router = Router();
  // All windows share one upstream probe. A tag object is immutable by SHA.
  let refs;
  const annotations = new Map();
  async function read(path) {
    try {
      const response = await transport.fetch(`${REPO}/git/${path}`, {
        headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'Linshe-Updates' },
        redirect: 'error',
        signal: AbortSignal.timeout(14_000),
      });
      if (!response.ok) {
        await response.body?.cancel();
        if (response.status === 403 || response.status === 429) {
          return { status: 429, data: { error: 'GitHub 接口限流了，请稍后再刷新' } };
        }
        return { status: 502, data: { error: `GitHub 接口返回 ${response.status}` } };
      }
      return { status: 200, data: await response.json() };
    } catch {
      return { status: 502, data: { error: '连不上 GitHub，请检查网络或工坊连接设置' } };
    }
  }
  router.get('/tags', async (_req, res) => {
    if (!refs || Date.now() >= refs.until) {
      refs = { until: Date.now() + UPDATE_INTERVAL_MS, result: read('refs/tags') };
    }
    const { status, data } = await refs.result;
    res.status(status).json(data);
  });
  router.get('/tags/:sha', async (req, res) => {
    const { sha } = req.params;
    if (!/^[a-f0-9]{40}$/i.test(sha)) return res.status(400).json({ error: '无效的 GitHub tag SHA' });
    if (!annotations.has(sha)) {
      if (annotations.size >= 60) annotations.delete(annotations.keys().next().value);
      annotations.set(sha, read(`tags/${sha}`));
    }
    const { status, data } = await annotations.get(sha);
    if (status !== 200) annotations.delete(sha);
    res.status(status).json(data);
  });
  return router;
}

export default createGithubUpdateRoutes();
