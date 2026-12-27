import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { broadcast } from '../services/unifiedStreamBus.js';
import { activeMods } from './runtime.js';
import { digest, modError, modSchema, MOD_LIMIT } from './schema.js';
import { readModPackage } from './packages.js';
import { fileLimit, planCodeProfile, readCodeZip } from './codeSpec.js';
import { previewMods } from './preview.js';
import { describeImports, exportSelection, planTransfer } from './transfer.js';
import { createGithubWorkshop } from './githubWorkshop.js';
import { prepareRelease, releaseZip } from './githubPackage.js';
import { listLocalMods, localZip, readLocalMod, refreshLocalMods } from './development.js';

const local = value => ['::1', '127.0.0.1', '::ffff:127.0.0.1'].includes(value);
function canManage(req) {
  // Express also serves LAN clients. Vite preserves Host for this route and
  // appends the original peer. Never allow a remote peer via a local proxy.
  const host = req.get('host') ?? '';
  const origin = req.get('origin');
  if (!local(req.socket.remoteAddress) || !/^(?:localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i.test(host)) return false;
  if (req.get('forwarded') || req.get('x-forwarded-for')?.split(',').some(ip => !local(ip.trim()))) return false;
  if (origin && origin !== `http://${host}` && origin !== `https://${host}`) return false;
  if (req.get('sec-fetch-site') && !['same-origin', 'none'].includes(req.get('sec-fetch-site'))) return false;
  return req.method === 'GET' || (req.is('application/json') && req.get('x-linshe-mod') === '1');
}

export function createModRouter(getManager, getTools = () => null, getCode = () => null, githubOptions = {}) {
  const router = Router();
  const workshop = createGithubWorkshop(githubOptions);
  // Keep a few reviewed snapshots in memory. Preview and apply must not
  // follow a moving branch, download again or accept bytes from the browser.
  const tickets = new Map();
  function discard(key) {
    clearTimeout(tickets.get(key)?.timer);
    tickets.delete(key);
  }
  function stage(remote) {
    if (tickets.size >= 3) discard(tickets.keys().next().value);
    const ticket = randomUUID();
    const timer = setTimeout(() => discard(ticket), 10 * 60_000);
    timer.unref();
    tickets.set(ticket, { remote, timer });
    return ticket;
  }
  router.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });
  function codeView() {
    const state = getCode()?.view();
    if (state) for (const row of state.entries) row.origin = getManager().origins.get('code', row);
    return state;
  }
  router.get('/active', (req, res) => {
    const { theme, summary } = activeMods();
    const local = canManage(req);
    const code = local ? codeView() : undefined;
    const hasLocal = local && (summary.mods.some(row => row.localSource) || code?.entries.some(row => row.localSource));
    res.json({ theme, count: summary.order.length, canManage: local, code, hasLocal });
  });
  router.use((req, res, next) => {
    if (!canManage(req)) return res.status(403).json({ error: '请在运行邻舍的电脑上使用 localhost 或 127.0.0.1 管理 Mod' });
    next();
  });
  router.get('/guide', (_req, res) => {
    res.type('text/plain; charset=utf-8').sendFile(fileURLToPath(new URL('../../../docs/mod-development.md', import.meta.url)));
  });
  const view = state => ({ ...state, hasTools: !!getTools(),
    origins: getManager().origins.view(state.mods, getCode()?.view().entries ?? []) });
  function code() {
    const host = getCode();
    if (!host) throw modError('本次启动未登记代码扩展', 403);
    return host;
  }
  router.get('/code', (_req, res) => res.json(codeView() ?? { entries: [], refused: [], order: [] }));
  router.get('/code/layouts', (_req, res) => res.json(code().layouts()));
  router.get('/code/services/:id', (req, res) => res.json(code().manage(req.params.id)));
  router.post('/code/services/:id', (req, res) => res.json(code().manage(req.params.id, req.body)));
  router.get('/code/review/:id', (req, res) => res.json(code().inspect(req.params.id)));
  router.post('/github/discover', async (req, res, next) => {
    try { res.json(await workshop.discover(req.body?.page, req.body?.refresh === true)); }
    catch (err) { next(err); }
  });
  router.get('/github/readme', async (req, res, next) => {
    try {
      const { bytes, stale, maxAge } = await workshop.readme(req.query);
      if (maxAge) res.set('Cache-Control', 'private, max-age=' + maxAge);
      res.json({ markdown: bytes?.toString('utf8') ?? '', stale: !!stale });
    } catch (err) { next(err); }
  });
  router.get('/github/readme-image', async (req, res, next) => {
    try {
      const { bytes, type, maxAge } = await workshop.readme(req.query, true);
      if (maxAge) res.set('Cache-Control', 'private, max-age=' + maxAge);
      if (!bytes) return res.sendStatus(404);
      res.set('X-Content-Type-Options', 'nosniff');
      res.set('Content-Security-Policy', "sandbox; default-src 'none'; style-src 'unsafe-inline'");
      res.type(type).send(bytes);
    } catch (err) { next(err); }
  });
  router.post('/github/inspect', async (req, res, next) => {
    const reading = new AbortController();
    const cancel = () => reading.abort();
    res.once('close', cancel);
    try {
      const host = code();
      const remote = await workshop.download(req.body?.repo, req.body, reading.signal);
      const catalog = await describeImports(getManager(), host, null, remote);
      if (reading.signal.aborted) return;
      const { source, listing } = remote;
      res.json({ ...catalog, ticket: stage(remote), source, name: listing.name, nsfw: listing.nsfw });
    } catch (err) { if (!reading.signal.aborted) next(err); }
    finally { res.off('close', cancel); }
  });
  router.post('/github/discard', (req, res) => {
    discard(req.body?.ticket);
    res.json({ ok: true });
  });
  router.post('/github/export', async (req, res, next) => {
    try {
      if (req.body?.personal) throw modError('私人备份不能发布到 GitHub');
      const zip = exportSelection(getManager(), code(), { ...req.body, personal: false, single: true });
      const release = await prepareRelease([zip], req.body);
      res.type('application/zip').attachment('linshe-github.zip').send(releaseZip(release));
    } catch (err) { next(err); }
  });
  router.post('/transfer/export', (req, res) => {
    const data = exportSelection(getManager(), code(), req.body);
    res.type('application/zip').attachment('linshe-mods.zip').send(data);
  });
  let refreshing;
  router.post('/local/refresh', async (_req, res, next) => {
    try {
      refreshing ??= refreshLocalMods(getManager(), getCode()).then(result => {
        if (result.changed) {
          const state = getManager().view();
          getTools()?.afterApply(state, 'installMany');
          broadcast('mods_changed', { revision: state.revision, code: true });
        }
        return result;
      }).finally(() => { refreshing = null; });
      const result = await refreshing;
      res.json({ ...view(getManager().view()), ...result, codeRevision: getCode()?.view().revision });
    } catch (err) { next(err); }
  });
  router.post('/local/export', async (req, res, next) => {
    try {
      const zip = await localZip(req.body.local);
      res.type('application/zip').attachment('mod.zip').send(zip);
    } catch (err) { next(err); }
  });
  router.post('/local/inspect', async (req, res, next) => {
    try {
      const { manifest, files } = await readLocalMod(req.body.local);
      res.json({ manifest, sources: files && Object.entries(files).map(([name, bytes]) => ({
        name, text: bytes.toString('utf8'),
      })) });
    } catch (err) { next(err); }
  });
  router.post('/transfer/:operation', async (req, res, next) => {
    try {
      let input = req.body;
      if (input?.local) {
        if (input.ticket !== undefined || input.files) throw modError('请只选择一个 Mod 来源');
        const zip = await localZip(input.local);
        input = { ...input, files: [zip.toString('base64')] };
      }
      if (req.params.operation === 'inspect') return res.json(await describeImports(getManager(), code(), input));
      const ticket = input?.ticket;
      const remote = tickets.get(ticket)?.remote;
      if (ticket !== undefined && (!remote || input.files)) throw modError('请从仓库重新读取待安装的版本', 409);
      const plan = await planTransfer(getManager(), code(), input, remote);
      if (req.params.operation === 'preview') return res.json(plan.preview);
      if (req.params.operation !== 'apply') throw modError('没有此操作', 404);
      const result = await plan.apply();
      if (remote) discard(ticket);
      getTools()?.afterApply(result.content, 'installMany');
      broadcast('mods_changed', { revision: result.content.revision, code: true });
      res.json({ ...result, content: view(result.content) });
    } catch (err) { next(err); }
  });
  // Read-only previews work even with no extension host. No file path input,
  // disk writes, activation, or mutation of the current approved set.
  router.post('/code/inspect', async (req, res, next) => {
    try {
      const base64 = req.body?.base64;
      if (typeof base64 !== 'string' || base64.length > fileLimit * 1.34 || !/^[a-zA-Z0-9+/]+=*$/.test(base64)) {
        throw modError('请选择 2.5 MB 内的代码扩展 ZIP');
      }
      const { manifest, sha256, files } = await readCodeZip(Buffer.from(base64, 'base64'));
      const sources = Object.entries(files).map(([name, bytes]) => ({ name, size: bytes.length, text: bytes.toString('utf8') }));
      res.json({ manifest, sha256, sources });
    } catch (err) { next(err.status === 400 ? err : modError('无法读取代码扩展，请检查 ZIP 和 UTF-8 编码')); }
  });
  router.post('/code/plan', (req, res) => res.json(planCodeProfile(req.body?.packs)));
  router.post('/code/simulate', async (req, res, next) => {
    try {
      const simulate = code().simulate;
      if (!simulate) throw modError('只在离线试装台提供模拟角色', 404);
      res.json(await simulate(req.body));
    } catch (err) { next(err); }
  });
  router.post('/code', async (req, res, next) => {
    try {
      const data = await code().edit(req.body);
      if (!['previewLayout', 'saveLayout', 'removeLayout'].includes(req.body.action)) {
        broadcast('mods_changed', { revision: getManager().view().revision, code: true });
      }
      res.json(data);
    } catch (err) { next(err); }
  });
  router.get('/code/:id/:token/:asset', (req, res) => {
    const { id, token, asset } = req.params;
    const { pack } = code().current(id, token);
    if (!['client.mjs', 'style.css'].includes(asset) || !pack.files[asset]) throw modError('找不到扩展资源', 404);
    res.set('Cross-Origin-Resource-Policy', 'same-origin');
    res.set('X-Content-Type-Options', 'nosniff');
    res.type(asset === 'client.mjs' ? 'text/javascript' : 'text/css').send(pack.files[asset]);
  });
  router.post('/code/:id/:token/rpc', async (req, res, next) => {
    try {
      const { instance } = code().current(req.params.id, req.params.token);
      const data = await instance.invoke(req.body?.method, req.body?.params);
      res.json({ data });
    } catch (err) { next(err); }
  });
  router.get('/', async (_req, res, next) => {
    try {
      const development = await listLocalMods();
      res.json({ ...view(getManager().view()), development });
    } catch (err) { next(err); }
  });
  router.get('/tools', (_req, res) => res.json(getTools()?.list() ?? []));
  router.post('/tools', async (req, res, next) => {
    try {
      const host = getTools();
      if (!host) throw modError('未启用本机开发工具', 403);
      res.json(await host.command(req.body));
    } catch (err) { next(err); }
  });
  router.get('/schema', (_req, res) => res.json(modSchema));
  router.get('/manifest/:id', (req, res) => {
    const manifest = getManager().manifest(req.params.id);
    if (!manifest) return res.status(404).json({ error: '找不到此 Mod' });
    res.json(manifest);
  });
  router.post('/inspect', async (req, res, next) => {
    try {
      const data = req.body?.base64;
      if (typeof data !== 'string' || data.length > (MOD_LIMIT + 4096) * 1.34 || !/^[a-zA-Z0-9+/]+=*$/.test(data)) {
        throw modError('文件无效或过大');
      }
      const manifest = await readModPackage(Buffer.from(data, 'base64'));
      res.json({ manifest, sha256: digest(manifest) });
    } catch (err) { next(err); }
  });
  router.post('/preview', (req, res) => res.json(getManager().preview(req.body)));
  router.post('/probe', (req, res) => {
    const state = getManager().view();
    if (req.body?.revision !== state.revision) throw modError('Mod 清单已变化，请刷新后再试', 409);
    if (req.body.worldId != null && !state.worlds.some(row => row.id === req.body.worldId)) throw modError('找不到所选世界观');
    res.json(previewMods(activeMods(), req.body));
  });
  router.post('/apply', (req, res) => {
    const state = getManager().apply(req.body);
    getTools()?.afterApply(state, req.body.action);
    broadcast('mods_changed', { revision: state.revision });
    res.json(view(state));
  });
  router.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    if ((err.status >= 400 && err.status < 500) || err.workshop) return res.status(err.status).json({ error: err.message });
    console.error('[mods]', err);
    res.status(500).json({ error: 'Mod 操作未完成，请刷新查看当前配置' });
  });
  return router;
}
