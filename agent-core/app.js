import { godCommitGuard } from './src/services/godSays/commitGuard.js';
import './src/envCheck.js'; // 必须最先执行：Node ABI 预检，防 better-sqlite3 加载崩溃
import './src/logCapture.js'; // 尽早安装 console 捕获到内存环形缓冲（幂等）
import express from 'express';
import cors from 'cors';
import path from 'path';
import { readFileSync, statSync } from 'fs';
import { fileURLToPath } from 'url';
import net from 'node:net';
import { createHash } from 'node:crypto';
import { config } from './src/config.js';
import { ensureComfyObjectInfo, initWorkflowModeDetection } from './src/services/comfyClient.js';
import { restoreBackgroundTasks } from './src/services/imageEditTasks.js';
import { getDb, closeDb } from './src/db/index.js';
import { getSetting } from './src/db/settings.js';
import { githubTransport } from './src/services/githubTransport.js';
import { errorHandler } from './src/middleware/errorHandler.js';
import { asyncHandler, wrapRouterAsync } from './src/middleware/asyncHandler.js';
import { imageAvifFallback } from './src/middleware/imageAvifFallback.js';
import { healthCheck as vectorHealth } from './src/services/vectorClient.js';
import chatRoutes from './src/routes/chat.js';
import godSaysRoutes from './src/routes/godSays.js';
import gameRoutes, { initGames, mountGameAssets, closeGames } from './src/games/gameRoutes.js';
import { createModManager } from './src/mods/manager.js';
import { createModRouter } from './src/mods/routes.js';
import githubUpdateRoutes from './src/routes/githubUpdates.js';
import logRoutes from './src/routes/logs.js';
import { startGodSays, stopGodSays } from './src/services/godSays/runtime.js';
import ttsRoutes from './src/routes/tts.js';
import memoryRoutes from './src/routes/memory.js';
import imagesRoutes from './src/routes/images.js';
import photoStudioRoutes, { photoStudioQueue } from './src/routes/photoStudio.js';
import charactersRoutes from './src/routes/characters.js';
import emojiRoutes from './src/routes/emoji.js';
import configRoutes from './src/routes/config.js';
import lorebookRoutes from './src/routes/lorebooks.js';
import presetRoutes from './src/routes/presets.js';
import momentsRoutes from './src/routes/moments.js';
import relationshipsRoutes from './src/routes/relationships.js';
import userRelationshipsRoutes from './src/routes/userRelationships.js';
import portraitsRoutes from './src/routes/portraits.js';
import notificationsRoutes from './src/routes/notifications.js';
import eventsRoutes from './src/routes/events.js';
import streamRoutes from './src/routes/stream.js';
import expressionStandingRoutes from './src/routes/expressionStandings.js';
import scheduleRoutes from './src/routes/schedule.js';
import cohabitationRoutes from './src/routes/cohabitation.js';
import borrowedCameraRoutes, { startBorrowedCameraScheduler } from './src/routes/borrowedCamera.js';
import meetupRoutes, { startMeetupScheduler } from './src/routes/meetups.js';
import keepsakeRoutes from './src/routes/keepsakes.js';
import workflowsRoutes from './src/routes/workflows.js';
import mailboxRoutes from './src/routes/mailbox.js';
import groupsRoutes from './src/routes/groups.js';
import libraryRoutes from './src/routes/library.js';
import itemsRoutes from './src/routes/items.js';
import newspaperRoutes from './src/routes/newspaper.js';
// ⚠ 2026-10-08 合并 v3.7.0：上游新增 diary 路由、本地新增 media 路由 —— 都保留。
import diaryRoutes from './src/routes/diary.js';
import mediaRoutes from './src/routes/media.js';
import townRoutes from './src/routes/town.js';
import characterReactionsRoutes from './src/routes/characterReactions.js';
import maibotBridgeRoutes from './src/maibot-bridge/router.js';
import { autoRestoreMissing } from './src/services/workflowTemplates.js';
import { startMomentScheduler } from './src/services/momentScheduler.js';
import { startSpecialMomentScheduler } from './src/services/scheduleSpecialMoment.js';
import { startProactiveChatScheduler } from './src/services/proactiveChatScheduler.js';
import { startEventScheduler } from './src/services/eventScheduler.js';
import { startDisturbScheduler } from './src/services/disturbModeScheduler.js';
import { startReplyQueueScheduler } from './src/services/replyQueueScheduler.js';
import { startLifeScheduler } from './src/services/lifeTrajectories/scheduler.js';
import { initialize as initScheduleManager } from './src/services/scheduleManager.js';
import { startScheduler as startImageCompressor } from './src/services/imageCompressor.js';
import { isLoopbackUrl, startImageServiceHealth } from './src/services/imageServiceHealth.js';
import { photoStudioPose3DCapability } from './src/services/photoStudioPose3D.js';
import { startBackgroundRemovalModelSetup } from './src/services/backgroundRemoval.js';
import { startMailboxScheduler } from './src/services/mailboxScheduler.js';
import { startWeatherScheduler } from './src/services/weatherService.js';
import { startGroupIdleScheduler } from './src/services/groupIdleScheduler.js';
import { startKnowledgeSyncScheduler } from './src/services/imagePromptKnowledge.js';
import { startItemScheduler } from './src/services/itemScheduler.js';
import { applyFromConfig } from './src/services/llmConcurrency.js';
import { startTownScheduler, stopTownScheduler } from './src/services/town/townService.js';
import { startTownNpcStockScheduler, stopTownNpcStockScheduler } from './src/services/town/townNpcStockScheduler.js';
import { restoreInitJob } from './src/services/town/townInitService.js';
import { refresh as refreshCharSearch } from './src/services/characterSearch.js';
import { ensureDefaultMemoryIndexes, stopMemoryIndexWorker } from './src/services/memory/memoryRepository.js';
import { startConsolidationScheduler, stopConsolidationScheduler } from './src/services/memory/consolidationScheduler.js';

const app = express();

// 静态资源锚定 agent-core/，不随启动 cwd 漂移（从别处启动时曾静默落到空目录）
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_DIR = path.join(__dirname, 'data');
// 仓库根目录：发布包里 agent-core 与 VERSION 同级（VERSION 由 `npm run tag` 写入）
const ROOT_DIR = path.join(__dirname, '..');

// 中间件
app.use(cors());
// 刻意不使用 compression 中间件（v3.4.0 加过，已整体移除）。两条理由，改回来之前先读：
//   1) 正确性：它的默认 filter 认为 text/event-stream 可压缩（compressible 返回 true），
//      会把 SSE 接进 zlib/brotli 变换流，事件被缓冲在压缩缓冲里下不去。
//      gzip/deflate 是「响应头能发、body 0 字节」，br 更狠「连响应头都发不出去」；
//      浏览器必带 Accept-Encoding，服务端必选中一种编码 ⇒ 实时推送 100% 静默失效
//      （瞄一眼图片、流式回复、主动消息、群聊/朋友圈事件全挂，且不报错）。
//      用户侧可复现的现场（真实 agent-core，curl 带浏览器同款 Accept-Encoding）：
//        br+gzip → http=000，5 秒内 0 字节，连响应头都收不到
//        gzip    → 200 且响应头到达，body 只有 gzip 头部字节，事件全被扣在压缩缓冲里
//        不发    → event: connected 立即到达
//      移除本中间件后：三种 Accept-Encoding 全部无 Content-Encoding，
//        event: connected 在 +25ms 到达、:keepalive 在 +30037ms 独立到达（增量推送恢复）。
//      对用户的实际表现：私聊撞前端 30s 安全超时并提示"请求超时，请重试"，
//        群聊无超时则一直等到整轮结束才一次性刷出；消息其实都已落库，刷新就能看到全部
//        —— 于是被误判成"连接不畅"，而生成早已照常计费。
//   2) 收益：本项目以本机/局域网为主，瓶颈已从带宽转到 CPU。实测 gzip level 6 压
//      11.67MB JSON 需 263ms、只压到 4.02MB，平衡点 ≈29 MB/s(233Mbps)；
//      而 WiFi5/6 有效吞吐 50~150 MB/s 远高于它 ⇒ 压了反而更慢（12MB 接口 117ms → 303ms）。
// 若将来确需压缩（如公网/蜂窝访问），必须显式排除 text/event-stream，并建议降档
// （另需 import zlib from 'node:zlib'）：
//   compression({ level: 1, brotli: { params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 1 } } })
//   （gzip 263→134ms、brotli 194→58ms，平衡点抬到 ≈134 MB/s）
app.use('/api/games/trpg-simulator/ext/tabletop/world', express.json({ limit: '32mb' }));
app.use('/api/mods/transfer', express.json({ limit: '17mb' }));
app.use(express.json({ limit: '10mb' }));
app.use('/api/photo-studio', godCommitGuard, wrapRouterAsync(photoStudioRoutes));

// 静态文件（Vue 前端，构建后）
// 带内容哈希的资源（/assets/*，含字体）可长缓存；index.html 保持可即时更新
app.use(express.static(PUBLIC_DIR, {
  setHeaders(res, filePath) {
    if (filePath.includes(`${path.sep}assets${path.sep}`)) {
      res.setHeader('Cache-Control', 'public, max-age=2592000'); // 30d
    }
  },
}));

// 图片编辑任务暂存预览（重新生成 / HiresFix 细化确认前）
app.use('/images/.pending', express.static(path.join(DATA_DIR, 'images', '.pending'), { dotfiles: 'allow', index: false, maxAge: '5m' }));

// 图片存储目录（AVIF 自适应：请求 .png 时若同名 .avif 存在则返回 AVIF）
// 图片可在原路径被覆盖：允许缓存内容，但复用前必须校验，避免前端切页/刷新丢失版本参数后显示旧图。
// 放在 AVIF 回退之前，使 sendFile 和 static 共用策略；保留 ETag / Last-Modified，未变化时返回 304。
app.use('/images', (_req, res, next) => {
  res.setHeader('Cache-Control', 'no-cache');
  next();
});
app.use('/images', imageAvifFallback(path.join(DATA_DIR, 'images')));
app.use('/images', express.static(path.join(DATA_DIR, 'images')));
app.use('/avatars', express.static(path.join(DATA_DIR, 'avatars'), { maxAge: '30d' }));

// 小镇像素素材（独立于 data/images，不进图库/压缩扫描；不带强缓存，素材重生成后刷新即生效）
app.use('/town-assets', express.static('data/town/assets'));

// API 路由（wrapRouterAsync：给所有 async 处理器加 rejection 兜底，防请求挂起）
app.use('/api', godCommitGuard);
app.use('/api', wrapRouterAsync(expressionStandingRoutes));
app.use('/api', wrapRouterAsync(chatRoutes));           // /api/characters/:id/chat, /api/characters/:id/messages
app.use('/api/god-says', wrapRouterAsync(godSaysRoutes));
app.use('/api/games', gameRoutes);
app.use('/api/mods', createModRouter(() => mods, () => modTools, () => modCode, {
  fetchImpl: githubTransport.fetch,
  resolveProxy: githubTransport.resolveSettings,
  stagingRoot: DATA_DIR,
  settings() {
    try { return JSON.parse(getSetting('games_github') || '{}') || {}; }
    catch { return {}; }
  },
}));
app.use('/api/github', githubUpdateRoutes);
mountGameAssets(app);
app.use('/api/logs', wrapRouterAsync(logRoutes));
app.use('/api/tts', wrapRouterAsync(ttsRoutes));
app.use('/api/memory', wrapRouterAsync(memoryRoutes));
app.use('/api/images', wrapRouterAsync(imagesRoutes));
app.use('/api/characters/emoji', wrapRouterAsync(emojiRoutes));  // 表情包管理（必须早于 /api/characters 挂载）
app.use('/api/characters', wrapRouterAsync(charactersRoutes));  // /api/characters CRUD
app.use('/api/config', wrapRouterAsync(configRoutes));
app.use('/api/config', wrapRouterAsync(lorebookRoutes));
app.use('/api/presets', wrapRouterAsync(presetRoutes));
app.use('/api/moments', wrapRouterAsync(momentsRoutes));
app.use('/api/relationships', wrapRouterAsync(relationshipsRoutes));
app.use('/api/user-relationships', wrapRouterAsync(userRelationshipsRoutes));
app.use('/api/portraits', wrapRouterAsync(portraitsRoutes));
app.use('/api/notifications', wrapRouterAsync(notificationsRoutes));
app.use('/api/events', wrapRouterAsync(eventsRoutes));
app.use('/api/stream', wrapRouterAsync(streamRoutes));
app.use('/api/schedule', wrapRouterAsync(scheduleRoutes));
app.use('/api/cohabitation', wrapRouterAsync(cohabitationRoutes));
app.use('/api/borrowed-camera', wrapRouterAsync(borrowedCameraRoutes));
app.use('/api/meetups', wrapRouterAsync(meetupRoutes));
app.use('/api/keepsakes', wrapRouterAsync(keepsakeRoutes));
app.use('/api/workflows', wrapRouterAsync(workflowsRoutes));
app.use('/api/mailbox', wrapRouterAsync(mailboxRoutes));
app.use('/api/groups', wrapRouterAsync(groupsRoutes));
app.use('/api/library', wrapRouterAsync(libraryRoutes));   // /api/library/event-types, /api/library/topics
app.use('/api/items', wrapRouterAsync(itemsRoutes));
app.use('/api/newspaper', wrapRouterAsync(newspaperRoutes));   // /api/newspaper/today 《小镇早知道》
// ⚠ 2026-10-08 合并 v3.7.0：上游挂载 diaries、本地挂载 media —— 都保留。
app.use('/api/diaries', wrapRouterAsync(diaryRoutes));         // /api/diaries/:id 角色日记（后台生成 + SSE）
app.use('/api/media', wrapRouterAsync(mediaRoutes));           // 媒体内容页（传媒/板块/帖子/刷新）
app.use('/api/town', wrapRouterAsync(townRoutes));
// 角色操作反馈：/api/character-reactions/instant 低概率即时反应（额度 + 幂等在后端）
app.use('/api/character-reactions', wrapRouterAsync(characterReactionsRoutes));

app.use('/api/maibot', wrapRouterAsync(maibotBridgeRoutes));

// 应用自身版本号（仓库根目录 VERSION，不带 v 前缀）
// 前端「有更新噢」拿它当本地版本去比 GitHub 上的 tag —— 这一步只读本地文件、不碰网络，
// 远端版本由 /api/github 读取，和工坊共用 GitHub 代理。
app.get('/api/version', (req, res) => {
  let version = '';
  try {
    // 每次现读：文件只有几个字节，省得更新之后内存里的旧值跟实际装的对不上
    version = readFileSync(path.join(ROOT_DIR, 'VERSION'), 'utf-8').trim();
  } catch {
    // VERSION 缺失（非标准部署）时返回空串，前端据此跳过更新提示
  }
  res.json({ version });
});

// 健康检查
app.get('/api/health', asyncHandler(async (req, res) => {
  const vectorOk = await vectorHealth();
  res.json({
    status: 'ok',
    vector_service: vectorOk ? 'ok' : 'down',
    timestamp: new Date().toISOString(),
  });
}));

// 错误处理
app.use(errorHandler);

// ── 启动 ──
console.log('============================================');
console.log('  邻舍.EXE - 旮旯给木就是这样的！');
console.log('============================================');

// 端口可以降级，不能再仅靠端口判定单实例。锁随进程退出自动释放，避免同一库重复跑调度器。
if (process.platform === 'win32' || process.platform === 'linux') {
  const db = path.resolve(config.dbPath);
  const id = createHash('sha256').update(process.platform === 'win32' ? db.toLowerCase() : db).digest('hex');
  const lock = net.createServer(socket => socket.destroy());
  const name = process.platform === 'win32' ? `\\\\.\\pipe\\linshe-${id}` : `\0linshe-${id}`;
  await new Promise(resolve => {
    lock.once('error', err => {
      console.error('[agent-core] 无法独占当前数据库，请检查是否已启动同一实例。', err.message);
      process.exit(1);
    });
    lock.listen(name, resolve);
  });
  lock.unref();
}

// 初始化数据库
restoreBackgroundTasks(getDb());
const mods = createModManager(getDb());
const { startupError: modError } = mods.view();
if (modError) console.warn('[mods]', modError);
let modTools, modCode;
const approvals = process.argv.slice(2).filter(arg => arg.startsWith('--mod-tool=')).map(arg => arg.slice(11));
if (approvals.length && !modError && !mods.view().safeMode) {
  try {
    const { createToolHost } = await import('./src/mods/toolHost.js');
    modTools = createToolHost(getDb(), mods, approvals);
  } catch (err) {
    console.warn('[mods] 开发工具未加载', err.message);
  }
}
const codeTickets = process.argv.slice(2).filter(arg => arg.startsWith('--mod-code=')).map(arg => arg.slice(11));
const localProfile = process.argv.slice(2).find(arg => arg.startsWith('--mod-profile='))?.slice(14)
  || process.env.LINSHE_MOD_PROFILE;
if (!modError && !mods.view().safeMode) {
  try {
    const { createCodeHost } = await import('./src/mods/codeHost.js');
    const { createModServices } = await import('./src/mods/hostServices.js');
    const { readProfile } = await import('./src/mods/codeSpec.js');
    const { getCurrentActivity, getSceneActivity } = await import('./src/services/scheduleManager.js');
    const { getWorldSetting, isWorldSettingHidden } = await import('./src/db/worldRepository.js');
    if (localProfile) {
      try { codeTickets.push(...readProfile(localProfile)); }
      catch (err) { console.warn('[mods] 忽略已损坏或过期的启动清单', err.message); }
    }
    modCode = await createCodeHost(getDb(), codeTickets, {
      sandbox: false, libraryDir: path.join(__dirname, '.mod-library'), getActivity: getCurrentActivity, getSceneActivity,
      worldText: getWorldSetting, worldHidden: isWorldSettingHidden,
      featureEnabled: key => ['memory', 'schedule'].includes(key) && config.features[key] !== false,
      // Explicitly trusted extensions can reuse the same services as the app.
      async service(name) {
        if (typeof name !== 'string' || !/^[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*$/.test(name)) throw Error('无效的服务名');
        return import('./src/services/' + name + '.js');
      },
    }, createModServices(getDb()));
  } catch (err) { console.warn('[mods] 代码扩展未加载', err.message); }
}
initGames();
photoStudioQueue.start();
console.log('[db] 哼，区区一把锁。旧日卷宗，尽数向吾敞开！（SQLite 已初始化）');

// 启动自动压缩：清理任务删除大量行后，SQLite 只把页还回内部空闲列表，文件对操作系统的
// 占用不变。空闲页占比超阈值时在监听端口前做一次 VACUUM（阻塞启动数秒到数分钟，一次性
// 成本），把磁盘空间真正归还；刚清理过的库空闲占比为 0 会直接跳过。失败（如磁盘不足）
// 仅告警，不阻断启动。DB_AUTO_VACUUM=0 可关闭。
compactDatabaseIfFragmented();
trimImageTaskHistory();

/**
 * 生图任务历史瘦身：老任务的提示词文本（prompt_original/prompt_refined/workflow_template，
 * 每行合计约 1.5KB）对最近查询没有意义，但行本身被相册与聊天图片归因引用，不能删——
 * 因此只清空重文本字段，保留 id/status/output_paths/created_at（图片文件与引用都不动）。
 */
function trimImageTaskHistory() {
  try {
    if (process.env.IMAGE_TASK_TEXT_RETENTION_DAYS === '0') return;
    const db = getDb();
    const days = Math.max(1, parseInt(process.env.IMAGE_TASK_TEXT_RETENTION_DAYS ?? '30', 10) || 30);
    const cutoff = new Date(Date.now() - days * 86400_000).toISOString().slice(0, 19).replace('T', ' ');
    const trimmed = db.prepare(`UPDATE image_tasks SET prompt_original = '', prompt_refined = NULL, workflow_template = NULL
      WHERE created_at < ? AND status IN ('done','failed')
        AND (prompt_original != '' OR prompt_refined IS NOT NULL OR workflow_template IS NOT NULL)`).run(cutoff).changes;
    if (trimmed > 0) console.log(`[db] 生图任务历史瘦身：清空 ${trimmed} 行（>${days} 天）的提示词文本，行与图片保留`);
  } catch (err) {
    console.warn('[db] 生图任务历史瘦身跳过（不影响启动）:', err?.message || err);
  }
}

function compactDatabaseIfFragmented() {
  try {
    if (process.env.DB_AUTO_VACUUM === '0') return;
    const db = getDb();
    const pages = db.pragma('page_count', { simple: true });
    const free = db.pragma('freelist_count', { simple: true });
    const ratio = pages > 0 ? free / pages : 0;
    const sizeBefore = statSync(config.dbPath).size;
    if (ratio < 0.25 || sizeBefore < 100 * 1024 * 1024) return;
    console.log(`[db] 空闲页占比 ${(ratio * 100).toFixed(0)}%（文件 ${(sizeBefore / 1073741824).toFixed(2)} GB）→ VACUUM 压缩中，大库可能需要几分钟…`);
    const t0 = Date.now();
    db.exec('VACUUM');
    const sizeAfter = statSync(config.dbPath).size;
    console.log(`[db] VACUUM 完成（${Math.round((Date.now() - t0) / 1000)}s）：${(sizeBefore / 1073741824).toFixed(2)} GB → ${(sizeAfter / 1073741824).toFixed(2)} GB`);
  } catch (err) {
    console.warn('[db] 自动压缩跳过（不影响启动）:', err?.message || err);
  }
}

// ═══════════════════════════════════════════════════════════
// ★ 单实例守卫 —— 必须放在**任何调度器启动之前**
//
// 为什么需要：Node 在 Windows 上默认给监听套接字带 SO_REUSEADDR，**多个进程可以「同时绑定」
// 同一个端口且不报 EADDRINUSE**（app.listen 因此不会进 error 分支，进程也不会退出）。
// 后果是：启动器每次重启若没清干净上一个 node 子进程，旧进程就会变成一个
// 「绑着端口却收不到请求」的哑进程 —— 但它启动时挂上的所有调度器（朋友圈发帖 / 日程特殊
// 朋友圈 / 主动对话 / 奇遇 / 立绘…）照常在后台跑，反复写库并持续向 ComfyUI 派单。
//
// 实测（2026-10-04）：积压到 9 个 app.js 实例，其中 5 个同一时刻启动 → 每 5 分钟在同一秒
// 插入 5 条朋友圈、每条 1~3 张配图，ComfyUI 被长期占满，用户手动生图（火花立绘）根本排不上队；
// 而且用户把「朋友圈发帖频率」调成 0（关闭）也无效 —— 那些旧实例的 config 是启动时的内存快照，
// 设置页改的是 DB + 当前进程内存，旧实例永远学不到新值。
//
// 守卫方式：listen 之前先探一次端口，有人应答就说明已有实例在服务，本进程直接退出。
// 之所以要探两次间隔 1.5s：启动器「先杀旧进程再拉起」时旧进程可能还没释放端口，
// 单次探测会误判、把新实例也挡掉，导致服务彻底起不来。
// ═══════════════════════════════════════════════════════════
async function portIsServing(port) {
  return new Promise((resolve) => {
    const sock = net.connect({ port, host: '127.0.0.1' });
    const done = (v) => { try { sock.destroy(); } catch { /* 忽略 */ } resolve(v); };
    sock.setTimeout(1200);
    sock.once('connect', () => done(true));
    sock.once('timeout', () => done(false));
    sock.once('error', () => done(false));
  });
}

if (await portIsServing(config.port)) {
  await new Promise(r => setTimeout(r, 1500));
  if (await portIsServing(config.port)) {
    console.error('============================================');
    console.error(`[agent-core] 端口 ${config.port} 已有实例在服务 —— 本进程退出。`);
    console.error('  目的是避免重复实例各自跑调度器：会重复发朋友圈 / 跑日程 / 向 ComfyUI 重复派单。');
    console.error('  若你确认想重启服务，请先在启动器里「停止」，等端口释放后再「启动」。');
    console.error('============================================');
    process.exit(0);
  }
}

// 检查并准备自动抠图模型，不阻塞 API 启动；缺失时立即后台下载。
startBackgroundRemovalModelSetup();

// 等数据库配置加载后再使用 ComfyUI 的模型清单，兼容服务稍晚启动的情况。
initWorkflowModeDetection();

// 初始化角色名称注册表（交叉引用检索）
refreshCharSearch();

// 初始化后台 LLM 并发限制（云端 API 用户自动跳过，零开销）
applyFromConfig(config);

// 启动时自动补全缺失的工作流文件（已有文件不会被覆盖）
autoRestoreMissing();

// 本地姿势模型在工作流恢复后后台检查一次。远程服务留到用户进入照相馆时再连接。
if (config.comfyui.imageProvider === 'comfyui' && isLoopbackUrl(config.comfyui.url)) {
  void photoStudioPose3DCapability(config.comfyui.url)
    .then(result => console.info('[photoStudio] 3D 姿势模型检查', result.available ? '通过' : result.error))
    .catch(error => console.warn('[photoStudio] 3D 模型检查失败', error.message));
}

// 启动朋友圈定时调度器
startMomentScheduler();

// 启动特殊日程朋友圈队列（启动时先检查所有角色的日程：过时的直接跳过，到点的立即发送）
startSpecialMomentScheduler();
startMeetupScheduler();
startBorrowedCameraScheduler();

// 主动聊天频率为 0 时，调度器不排期。
startProactiveChatScheduler();

// 启动奇遇事件调度器（由 config.features.events 控制开关，scheduler 内部自行判断）
startEventScheduler();

// 启动防打扰模式调度器（由 config.features.disturbMode 控制开关，scheduler 内部自行判断）
startDisturbScheduler();

// 启动回复队列调度器（日程刷新 + 延迟回复处理）
startReplyQueueScheduler();
startLifeScheduler();

// 初始化日程管理器（恢复睡眠状态）
initScheduleManager();

// 启动图片压缩调度器（定时 + 立即压缩功能）
startImageCompressor();

// 启动信箱调度器（每 60 秒扫描待回信的信件）
startMailboxScheduler();

// 启动天气调度器（每日 08:00 后更新小时级天气缓存）
startWeatherScheduler();

// 启动群聊后台调度器（预算制闲聊 + 角色自发建群，由 config.features.groupChat 控制）
startGroupIdleScheduler();
startGodSays();

// 启动图片知识库同步调度器（用户安静时才执行同步，不阻塞生图）
startKnowledgeSyncScheduler();

// 启动记忆整理 daemon（记忆的"睡眠期"：空闲触发，内部自带开关与预算判断）
startConsolidationScheduler();

// 启动道具系统调度器（每 10 分钟清理到期效果、恢复变身、标记卡死的生成中道具）
startItemScheduler();

// 启动小镇调度器（世界页：瓦片地图 + 轻量居民生态，由 config.features.town 控制）
restoreInitJob();  // 恢复未完成的初始化向导（断点续跑）
startTownScheduler();
startTownNpcStockScheduler(); // 货架：后台 3 天换货 + 预生成图标
startImageServiceHealth(ensureComfyObjectInfo);

// 先启动 HTTP 服务，向量检查异步进行
const server = app.listen(config.port, () => {
  console.log(`[agent-core] 界门已裂，吾之领域于此展开！（主控已开始监听） http://localhost:${config.port}`);
});
// 试绑后仍可能有其他进程抢先监听。失败时不能让调度器留在后台。
server.once('error', error => {
  console.error(`[agent-core] 监听端口 ${config.port} 失败`, error.message);
  process.exit(1);
});
// 缩短 keep-alive 空闲超时，避免 Vite 代理在进程重启后复用到已死连接
server.keepAliveTimeout = 5000;

// 异步检查向量服务（不阻塞启动）
(async () => {
  console.log('[vector] 界门彼端的回声啊，若听见吾的声音，便报上暗号。（正在探测向量服务）', config.vectorService.url);
  let retries = 0;
  while (true) {
    const ok = await vectorHealth();
    if (ok) {
      console.log('[vector] 认得你了！沉眠的万千回忆，奉旧约归来吧！（向量服务已连接）');
      setImmediate(() => ensureDefaultMemoryIndexes().catch(error => console.warn('[memory] 默认记忆索引初始化失败｜', error.message)));
      break;
    }
    retries++;
    if (retries === 6) {
      console.warn('[vector] 向量服务无法连接，向量搜索和记忆提取已降级，每 30 秒重试一次');
    }
    await new Promise(r => setTimeout(r, retries < 6 ? 3000 : 30000));
  }
})();

// 周期性 WAL checkpoint：每 5 分钟将 WAL 日志写入主 DB 文件，
// 缩短异常退出时的"脏窗口"，降低 WAL 损坏概率
const WAL_CHECKPOINT_INTERVAL = 5 * 60 * 1000;
const walCheckpointTimer = setInterval(() => {
  try {
    const db = getDb();
    const r = db.pragma('wal_checkpoint(PASSIVE)');
    if (r[0]?.log > 0 || r[0]?.checkpointed > 0) {
      console.log(`[db] periodic WAL checkpoint: ${r[0].checkpointed} pages checkpointed, ${r[0].log} remaining`);
    }
  } catch (_) { /* silent — 定期维护不应阻塞主流程 */ }
}, WAL_CHECKPOINT_INTERVAL);
// 不阻塞 process.exit()：WAL checkpoint 不是必须完成的关键操作
walCheckpointTimer.unref();

// 全局未捕获异常，防止进程崩溃
process.on('unhandledRejection', (reason) => {
  console.error('[agent-core] unhandled rejection:', reason?.message || reason);
});
process.on('uncaughtException', (err) => {
  console.error('[agent-core] uncaught exception:', err.message);
});

// 优雅退出（幂等 — 防止 shutdown 端点 + 信号双重触发）
let shuttingDown = false;
const shutdown = async () => {
  if (shuttingDown) return;
  shuttingDown = true;
  // Plugin cleanup must not delay the existing hard shutdown deadline.
  setTimeout(() => process.exit(1), 5000).unref();
  photoStudioQueue.dispose();
  modTools?.stopAll();
  modCode?.stopAll();
  console.log('\n[agent-core] 主控进入休眠，正在关闭…');
  stopMemoryIndexWorker();
  stopConsolidationScheduler();
  stopGodSays();
  await closeGames().catch(error => console.warn('[games] unload:', error.message));
  stopTownScheduler();
  stopTownNpcStockScheduler();

  // 1. WAL checkpoint：确保所有未落盘事务写入主 DB
  try {
    const db = getDb();
    const r = db.pragma('wal_checkpoint(TRUNCATE)');
    console.log(`[db] 档案已封卷，退出前写回 ${r[0]?.checkpointed || 0} 页 WAL`);
  } catch (e) {
    console.warn('[db] WAL 检查点写入失败｜', e.message);
  }

  // 2. 先关 HTTP 服务（拒绝新连接），再清理资源
  server.close(() => {
    closeDb();
    process.exit(0);
  });
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
// Windows: 关闭控制台窗口 → CTRL_CLOSE_EVENT（若 Node 未映射为 SIGBREAK 则直接被杀，
// 周期性 WAL checkpoint 已把脏窗口缩到 ≤5 分钟，最坏情况损失 < 5 分钟的写入）
process.on('SIGBREAK', shutdown);

// 供 dev.mjs 在 taskkill 前触发优雅退出（仅限本机调用，防局域网内其他设备远程关停）
const isLoopbackRequest = (req) => {
  const addr = req.socket?.remoteAddress || '';
  return addr === '::1' || addr === '127.0.0.1' || addr === '::ffff:127.0.0.1';
};
app.post('/api/shutdown', (req, res) => {
  if (!isLoopbackRequest(req)) {
    return res.status(403).json({ error: 'shutdown 仅允许本机调用' });
  }
  res.json({ ok: true });
  shutdown();
});
