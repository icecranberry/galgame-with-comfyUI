import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import Handlebars from 'handlebars';
import { getDb } from '../db/index.js';
import { getSetting, setSetting } from '../db/settings.js';
import { createGameManager } from './gameManager.js';
import { createGameImporter } from './gameImporter.js';
import { installTabletopPackage, packageFile, tabletopLimits } from './tabletopPackages.js';
import { exportWorld, importWorld, mediaExtensions } from './tabletopArchives.js';
import { githubTransport, normalizeGithubProxy } from '../services/githubTransport.js';
import { MEDIA_DIR, inside, removeManaged, regularFile, validId, bad } from './gamePaths.js';

const devBootId = process.env.LINSHE_GAME_DEV === '1' ? randomUUID() : null;
let manager, importer;
export function initGames() {
  if (!manager) {
    manager = createGameManager(getDb());
    importer = createGameImporter(manager, { fetchImpl: githubTransport.fetch, settings: {
      get: () => { try { return JSON.parse(getSetting('games_github') || '{}'); } catch { return {}; } },
      set: value => setSetting('games_github', JSON.stringify(value)),
    } });
    for (const error of manager.scan()) console.warn('[games]', error);
  }
  return manager;
}
export async function closeGames() { if (manager) await manager.close(); }
export function createGameRoutes({ getManager = initGames, getImporter = () => importer, github = githubTransport } = {}) {
let manager, importerInstance;
const run = fn => (req, res, next) => { Promise.resolve().then(() => { manager = getManager(); importerInstance = getImporter(); return fn(req, res, next); }).catch(next); };
const router = express.Router();
router.get('/', run((_req, res) => res.json(manager.repo.list().map(manager.publicGame))));
router.get('/community/discover', run(async (req, res) => res.json(await importerInstance.discover(req.query.refresh === '1'))));
router.get('/settings', run(async (_req, res) => res.json({
  ...importerInstance.publicSettings(),
  ...await github.resolveSettings(),
})));
router.put('/settings', run(async (req, res) => {
  const input = req.body || {};
  const proxyUrl = input.proxyUrl === undefined ? undefined : normalizeGithubProxy(input.proxyUrl);
  const settings = importerInstance.saveSettings(input);
  if (proxyUrl !== undefined) github.setProxy(proxyUrl);
  res.json({ ...settings, ...await github.resolveSettings() });
}));
router.post('/import/github', run(async (req, res) => res.status(201).json(await importerInstance.installGitHub(req.body?.url, req.body?.replace === true))));
router.post('/import/zip', express.raw({ type: ['application/zip', 'application/octet-stream', 'application/x-zip-compressed'], limit: '50mb' }), run(async (req, res) => {
  let password;
  try { password = decodeURIComponent(req.get('X-Game-Zip-Password') || ''); }
  catch { throw bad('ZIP 密码格式无效'); }
  res.status(201).json(await importerInstance.installZip(req.body, { replace: req.query.replace === '1', password }));
}));
router.post('/trpg-simulator/tabletop/install', express.raw({ type: 'application/zip', limit: tabletopLimits.zipLimit }), run(async (req, res) => {
  const game = manager.get('trpg-simulator');
  if (game.source !== 'official') throw bad('桌面扩展仅适用于官方跑团模拟器', 403);
  res.status(201).json(await installTabletopPackage(game, req.body, files => importWorld(game, manager.repo, files)));
}));
router.get('/trpg-simulator/tabletop/:sessionId/archive', run(async (req, res) => {
  const game = manager.get('trpg-simulator');
  if (game.source !== 'official') throw bad('桌面仅适用于官方跑团模拟器', 403);
  const row = manager.repo.session(game.id, validId(req.params.sessionId));
  if (row?.state?.version !== 'tabletop-v1') throw bad('请选择独立桌面世界', 404);
  const progress = req.query.progress === '1';
  const buffer = await exportWorld(row, { progress });
  res.set('Cache-Control', 'no-store').attachment((progress ? 'keeper-' : 'world-') + row.sessionId + '.zip').send(buffer);
}));
const mediaRoute = '/trpg-simulator/tabletop/:sessionId/assets';
function worldMedia(req) {
  const id = validId(req.params.sessionId);
  const game = manager.get('trpg-simulator');
  if (game.source !== 'official' || !manager.repo.session(game.id, id)) throw bad('桌面不存在', 404);
  const root = inside(MEDIA_DIR, game.id + '/' + id + '/assets');
  return { root, prefix: '/game-media/' + game.id + '/' + id + '/assets/' };
}
router.get(mediaRoute, run((req, res) => {
  const { root, prefix } = worldMedia(req);
  const files = fs.existsSync(root) ? fs.readdirSync(root, { withFileTypes: true })
    .filter(entry => entry.isFile() && mediaExtensions.has(path.extname(entry.name).slice(1)))
    .map(entry => prefix + encodeURIComponent(entry.name)) : [];
  res.json({ files, dirs: [], target: prefix });
}));
router.post(mediaRoute, express.raw({ type: 'application/octet-stream', limit: '32mb' }), run((req, res) => {
  const { root, prefix } = worldMedia(req);
  const name = String(req.query.name || '');
  const extension = path.extname(name).slice(1).toLowerCase();
  if (!mediaExtensions.has(extension) || !Buffer.isBuffer(req.body) || !req.body.length) throw bad('请选择图片、音频或视频文件');
  const label = path.parse(name).name.replace(/[^\p{L}\p{N}_-]+/gu, '-').slice(0, 60);
  const filename = randomUUID() + '-' + label + '.' + extension;
  fs.mkdirSync(root, { recursive: true });
  fs.writeFileSync(inside(root, filename), req.body, { flag: 'wx' });
  res.status(201).json({ path: prefix + encodeURIComponent(filename) });
}));
router.get('/:gameId/events', run((req, res) => {
  const id = req.params.gameId;
  const devPreview = req.query.dev === '1' && devBootId;
  if (devPreview) validId(id);
  else manager.get(id);
  res.set({ 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
  res.flushHeaders(); res.write(':connected\n\n');
  if (devPreview) res.write(`retry: 750\nevent: game-host-ready\ndata: ${devBootId}\n\n`);
  const unsubscribe = manager.subscribe(id, event => res.write(`data: ${JSON.stringify(event)}\n\n`));
  const timer = setInterval(() => res.write(':keepalive\n\n'), 25000); timer.unref();
  res.once('close', () => { clearInterval(timer); unsubscribe(); });
}));
router.get('/:gameId', run((req, res) => {
  const game = manager.publicGame(manager.get(req.params.gameId, { disabled: true }));
  res.json(req.query.dev === '1' ? { ...game, devBootId } : game);
}));
router.patch('/:gameId', run(async (req, res) => {
  if (typeof req.body?.enabled !== 'boolean') throw bad('enabled 必须为布尔值');
  res.json(await manager.enable(req.params.gameId, req.body.enabled));
}));
router.post('/:gameId/update', run(async (req, res) => res.json(await importerInstance.updateGitHub(req.params.gameId))));
router.delete('/:gameId', run(async (req, res) => { await manager.uninstall(req.params.gameId, req.query.clearData === '1'); res.json({ ok: true }); }));
router.post('/:gameId/sdk/bridge', run(async (req, res) => res.json(await manager.context(req.params.gameId).bridgeTools.call(req.body?.toolName, req.body?.args))));
router.post('/:gameId/sdk/llm', run(async (req, res) => res.json({ content: await manager.context(req.params.gameId).llm.chat(req.body?.messages, req.body?.options) })));
router.post('/:gameId/sdk/image', run(async (req, res) => res.json(await manager.context(req.params.gameId).imageService.generate(req.body))));
function savePermission(id) {
  const game = manager.get(id);
  if (!game.manifest.permissions.includes('save:rw')) throw bad('游戏没有声明存档权限', 403);
  return game;
}
router.get('/:gameId/sessions', run((req, res) => { savePermission(req.params.gameId); res.json(manager.repo.sessions(req.params.gameId)); }));
router.get('/:gameId/sessions/:sessionId', run((req, res) => {
  const game = savePermission(req.params.gameId);
  if (game.source === 'official' && game.id === 'trpg-simulator') throw bad('请通过跑团状态接口读取卷宗', 403);
  if (game.source === 'official' && game.id === 'parallel-life') throw bad('请从游戏内读取人生进度', 403);
  if (game.source === 'official' && game.id === 'velvet-monopoly') throw bad('请通过棋局接口读取本桌进度', 403);
  if (game.source === 'official' && game.id === 'holo-card-arena') throw bad('请通过卡牌册读取已公开的收藏', 403);
  const session = manager.repo.session(game.id, req.params.sessionId);
  if (!session) throw bad('存档不存在', 404);
  res.json(session);
}));
const save = run((req, res) => {
  const game = savePermission(req.params.gameId);
  if (game.source === 'official' && game.id === 'trpg-simulator') throw bad('跑团存档由规则引擎保存，请从游戏内操作', 403);
  if (game.source === 'official' && game.id === 'parallel-life') throw bad('人生进度由游戏自动保存', 403);
  if (game.source === 'official' && game.id === 'velvet-monopoly') throw bad('请从游戏内保存棋局', 403);
  if (game.source === 'official' && game.id === 'holo-card-arena') throw bad('闪卡、奖券和对决进度由游戏自动保存', 403);
  res.json(manager.repo.write(game.id, req.params.sessionId || req.body?.sessionId, req.body?.title, req.body?.state, req.body?.revision));
});
router.post('/:gameId/sessions', save);
router.post('/:gameId/sessions/:sessionId', save);
router.delete('/:gameId/sessions/:sessionId', run(async (req, res) => {
  const game = savePermission(req.params.gameId);
  if (game.source === 'official' && game.id === 'holo-card-arena' && req.params.sessionId === 'holo-card-arena-collection') {
    // Stop the forge before removing its save and cached prints.
    await manager.unload(game.id);
  }
  manager.repo.deleteSession(req.params.gameId, req.params.sessionId);
  removeManaged(inside(MEDIA_DIR, req.params.gameId), req.params.sessionId);
  res.json({ ok: true });
}));
router.use('/:gameId/ext', run(async (req, res, next) => {
  manager.get(req.params.gameId);
  const { router: extension } = await manager.load(req.params.gameId);
  extension(req, res, next);
}));
router.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  const status = error.status || 500;
  if (status >= 500) console.error(`[games] ${req.method} ${req.path}:`, error.message);
  // Provider errors can echo credentials; preserve the host's 5xx boundary.
  res.status(status).json({ error: status < 500 ? error.message : error.gameMessage || '游戏服务执行失败，请查看邻舍运行日志后重试', code: error.gameCode });
});
return router;
}
export default createGameRoutes();

export function mountGameAssets(app, getManager = initGames) {
  const resolveAsset = createRequire(import.meta.url).resolve;
  const run = fn => (req, res, next) => Promise.resolve().then(() => fn(req, res, getManager())).catch(next);
  app.get('/docs/linshe_community_game_guide.md', (_req, res) => {
    res.type('text/plain; charset=utf-8').sendFile(fileURLToPath(new URL('../../../docs/linshe_community_game_guide.md', import.meta.url)));
  });
  app.get('/game-sdk.js', (_req, res) => res.type('application/javascript').sendFile(fileURLToPath(new URL('./linshe-game-sdk.js', import.meta.url))));
  app.get('/game-assets/:gameId/*', run((req, res, manager) => {
    const game = manager.get(req.params.gameId);
    const relative = req.params[0];
    // Serve front-end files only. Never expose server sources or scenario secrets.
    const webRoot = path.posix.dirname(game.manifest.entry);
    if ((webRoot !== '.' && !relative.startsWith(`${webRoot}/`)) || /(?:^|\/)(?:game\.json|server|scenarios|\.[^/]+|node_modules)(?:\/|$)/i.test(relative)) throw bad('游戏资源不可访问', 403);
    const trpg = game.source === 'official' && game.id === 'trpg-simulator';
    const tabletop = trpg && relative.startsWith('web/tabletop/');
    if (tabletop && relative === 'web/tabletop/jquery.js') return res.sendFile(resolveAsset('jquery/dist/jquery.min.js'));
    if (tabletop && relative === 'web/tabletop/pixi.js') {
      return res.sendFile(path.resolve(path.dirname(resolveAsset('pixi.js-legacy')), '../dist/pixi-legacy.min.js'));
    }
    if (tabletop && relative === 'web/tabletop/handlebars.js') return res.sendFile(resolveAsset('handlebars/dist/handlebars.runtime.min.js'));
    const packageAsset = tabletop && /^web\/tabletop\/(modules|systems)\//.test(relative);
    const file = packageAsset ? packageFile(game, relative.slice('web/tabletop/'.length)) : regularFile(game.install_path, relative);
    // Older parallel-life bundles load their embedded fortune font through a data URL.
    const connect = game.source === 'official' && game.id === 'parallel-life' ? 'data:' : "'none'";
    const frames = trpg && relative === game.manifest.entry ? "'self'" : "'none'";
    res.setHeader('Content-Security-Policy', `sandbox allow-scripts; default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self' blob:; connect-src ${connect}; frame-src ${frames}; worker-src 'none'; form-action 'none'; base-uri 'none'`);
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Cache-Control', 'no-cache');
    if (packageAsset && /\.css$/i.test(relative)) {
      // Root-relative package URLs are relative to the tabletop, not the host site.
      const css = fs.readFileSync(file, 'utf8').replace(/(url\(\s*["']?)\/(?=(?:systems|modules)\/)/gi,
        '$1/game-assets/trpg-simulator/web/tabletop/');
      return res.type('css').send(css);
    }
    if (tabletop && req.query.template === '1' && /^web\/tabletop\/(systems|modules)\/.+\.(hbs|html)$/.test(relative)) {
      if (fs.statSync(file).size > 512 * 1024) throw bad('模板过大');
      const key = JSON.stringify(relative.slice('web/tabletop/'.length));
      const compiled = Handlebars.precompile(fs.readFileSync(file, 'utf8'));
      return res.type('application/javascript').send(`Handlebars.registerPartial(${key}, Handlebars.template(${compiled}));`);
    }
    if (path.extname(file) === '.html') {
      if (tabletop) return res.type('html').sendFile(file);
      const gameHead = `<style>
        * { -webkit-user-select: inherit !important; user-select: inherit !important; }
        :root, [contenteditable="false" i] {
          -webkit-touch-callout: none;
          -webkit-user-select: none !important;
          user-select: none !important;
        }
        :is(input, textarea, [contenteditable=""], [contenteditable="true" i], [contenteditable="plaintext-only" i]) {
          -webkit-touch-callout: default;
          -webkit-user-select: text !important;
          user-select: text !important;
        }
      </style><script src="/game-sdk.js"></script>`;
      const html = fs.readFileSync(file, 'utf8');
      res.type('html').send(/<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, match => match + gameHead) : gameHead + html);
    } else res.sendFile(file);
  }));
  app.get('/game-media/trpg-simulator/:sessionId/assets/:filename', run((req, res, manager) => {
    const id = validId(req.params.sessionId);
    const filename = req.params.filename;
    if (path.basename(filename) !== filename || !/^[a-f0-9-]{36}-[\p{L}\p{N}_-]*\.\w+$/u.test(filename) ||
        !mediaExtensions.has(path.extname(filename).slice(1)) || !manager.repo.session('trpg-simulator', id)) throw bad('无效素材', 404);
    res.setHeader('Content-Security-Policy', "sandbox; default-src 'none'");
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.sendFile(regularFile(MEDIA_DIR, 'trpg-simulator/' + id + '/assets/' + filename));
  }));
  // Existing saves can still point to files created before album storage.
  app.get('/game-media/:gameId/:sessionId/:filename', run((req, res, manager) => {
    manager.get(req.params.gameId);
    if (!manager.repo.session(req.params.gameId, req.params.sessionId)) throw bad('存档不存在', 404);
    if (!/^[\w-]+\.png$/.test(req.params.filename)) throw bad('无效的图片名称');
    res.sendFile(regularFile(MEDIA_DIR, `${req.params.gameId}/${req.params.sessionId}/${req.params.filename}`));
  }));
}
