/** Local preview only. No app.js, .env, saved data or scheduled work.
 * GitHub reads are opt-in via the workshop or a repository check. */
import fs from 'node:fs';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import express from 'express';
import { createModManager } from '../src/mods/manager.js';
import { createToolHost } from '../src/mods/toolHost.js';
import { createCodeHost } from '../src/mods/codeHost.js';
import { readProfile } from '../src/mods/codeSpec.js';
import { chatModBlock } from '../src/mods/prompts.js';
import { applyActivity, applyImagePrompt, applyImageLoras, applyOutfits, imageContext, sceneTime, noteUsage, runSyncModel } from '../src/mods/codeBindings.js';
import { notifyCode } from '../src/mods/codeBus.js';
import { createModRouter } from '../src/mods/routes.js';
import { addClient, removeClient } from '../src/services/unifiedStreamBus.js';

async function serveWorkshop(app, root, assets) {
  if (fs.existsSync(path.join(assets, 'index.html'))) {
    app.use(express.static(assets, { etag: false, dotfiles: 'deny' }));
    return;
  }
  const builder = pathToFileURL(path.join(root, 'web-ui/scripts/build-mod-ui.mjs'));
  if (!fs.existsSync(builder)) throw Error('试装台资源不完整，请重新解压工具箱');
  const { buildWorkshop } = await import(builder.href);
  for (const [name, bytes] of await buildWorkshop()) {
    app.get('/' + name, (_req, res) => res.type(path.extname(name)).send(bytes));
    if (name === 'index.html') app.get('/', (_req, res) => res.type('html').send(bytes));
  }
}

export async function runSandbox(args) {
  const { values } = parseArgs({ args, options: {
    'mod-tool': { type: 'string', multiple: true },
    'mod-code': { type: 'string', multiple: true }, 'mod-profile': { type: 'string' },
  } });
  const { DatabaseSync } = await import('node:sqlite');
  const dir = path.dirname(fileURLToPath(import.meta.url));
  const root = path.resolve(dir, path.basename(dir) === 'lib' ? '../../..' : '../..');
  const db = new DatabaseSync(':memory:');
  db.exec(`CREATE TABLE world_settings(id INTEGER PRIMARY KEY, name TEXT, is_active INTEGER, sort_order INTEGER);
    INSERT INTO world_settings VALUES(1,'雨季',1,1),(2,'远方',0,2);`);
  const manager = createModManager(db);
  const tools = createToolHost(db, manager, values['mod-tool'] ?? []);
  let code;
  if (!manager.view().safeMode) {
    const tickets = [...values['mod-code'] ?? [], ...values['mod-profile'] ? readProfile(values['mod-profile']) : []];
    db.exec(`CREATE TABLE characters(id INTEGER PRIMARY KEY, name TEXT, display_name TEXT);
      INSERT INTO characters VALUES(1,'小满','小满'),(2,'阿澈','阿澈');
      ALTER TABLE characters ADD COLUMN base_prompt TEXT;
      UPDATE characters SET base_prompt = '## 你的外观
Mira (Rainy Season), short blue hair, green eyes, cotton jacket' WHERE id=1;
      UPDATE characters SET base_prompt = '## 你的外观
Alex (Rainy Season), brown hair, blue eyes, white shirt' WHERE id=2;
      CREATE TABLE raw_messages(id INTEGER PRIMARY KEY, conversation_id TEXT, role TEXT, content TEXT);
      INSERT INTO raw_messages(conversation_id, role, content) VALUES
        ('char_1','assistant','今天雨很大，我们在窗边听一首歌吧。'),
        ('char_1','assistant','今天雨很大，我们在窗边听一首歌吧。');`);
    const getSceneActivity = (id, scene) => {
      if (!(scene instanceof Date) || !Number.isFinite(scene.getTime())) throw Error('请传入场景时间');
      return applyActivity({
        activity: id === 1 ? '咖啡馆工作' : '回家休息', location: id === 1 ? '咖啡馆' : '家中',
        replyDelay: 0, tags: [],
      }, id, scene);
    };
    const getActivity = (id, wall = new Date()) => getSceneActivity(id, sceneTime(wall));
    db.exec(`CREATE TABLE group_chats(id INTEGER PRIMARY KEY, name TEXT, last_message_at TEXT);
      INSERT INTO group_chats(id,name) VALUES(1,'雨天同学会');
      CREATE TABLE group_members(group_id INTEGER, character_id INTEGER);
      INSERT INTO group_members VALUES(1,1),(1,2);
      CREATE TABLE messages(id INTEGER PRIMARY KEY, conversation_id TEXT, raw_id INTEGER,
        role TEXT, content TEXT, seq INTEGER, speaker_character_id INTEGER, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
      CREATE TABLE memory_fragments(id INTEGER PRIMARY KEY, conversation_id TEXT, memory_type TEXT, judgment TEXT,
        tags TEXT, status TEXT, importance INTEGER, created_at TEXT DEFAULT CURRENT_TIMESTAMP);
      INSERT INTO memory_fragments(conversation_id,memory_type,judgment,tags,status,importance) VALUES
        ('group_1','knowledge','大家约好雨后一起看彩虹。','[]','active',3),
        ('char_1','preference','小满偏爱靠窗的座位。','[]','active',4);`);
    code = await createCodeHost(db, tickets, { sandbox: true, getActivity, getSceneActivity, featureEnabled: () => true });
    if (code) code.simulate = async ({ characterId, channel, text, hour, duo, record, useClock, saveTurn } = {}) => {
      if (![1, 2].includes(characterId) || !['private', 'group'].includes(channel) ||
          !Number.isInteger(hour) || hour < 0 || hour > 23 || typeof text !== 'string' ||
          text.length > 500 || typeof duo !== 'boolean') throw Object.assign(Error('请检查演示参数'), { status: 400 });
      const now = sceneTime();
      if (useClock === true) hour = now.getHours();
      else now.setHours(hour, 0, 0, 0);
      const scene = imageContext({ modSubjects: { ids: duo ? [1, 2] : [characterId], solo: !duo, scene: 'studio' } }, 'comfyui');
      const context = { ...scene, requestId: randomUUID(), simulated: true, hour };
      const promptOriginal = duo ? 'two friends at a cafe' : 'solo, portrait at a cafe';
      const image = applyImagePrompt(promptOriginal, 'watermark', context);
      const loras = applyImageLoras([], context);
      const turn = { channel, text, hour, simulated: true, ...(channel === 'private'
        ? { characterId, conversationId: 'char_' + characterId }
        : { groupId: 1, conversationId: 'group_1', memberIds: [1, 2] }) };
      const addMessage = db.prepare('INSERT INTO raw_messages(conversation_id,role,content) VALUES(?,?,?)');
      if (saveTurn === true) turn.turnId = addMessage.run(turn.conversationId, 'user', text).lastInsertRowid;
      const prompt = chatModBlock(turn);
      if (saveTurn === true) {
        const group = channel === 'group';
        // The local reply exercises request / usage / reply hooks. There is no
        // model call or token bill. Real private and group replies stay low.
        const answer = await runSyncModel((messages, opts) => {
          noteUsage(opts, messages, null, 'sync', 'simulated');
          return group ? '[小满]: 阿澈，一起听雨吗？\n[阿澈]: 好呀。' : '那我们一起听雨吧。';
        }, [
          { role: 'system', content: '模拟角色在咖啡馆里等雨停。' },
          { role: 'system', content: '<rag_memories>昨天约好一起听雨。</rag_memories>' },
          ...(prompt ? [{ role: 'system', content: prompt }] : []),
          { role: 'user', content: text },
        ], { featureId: channel + '.reply', modContext: turn, label: '本机试装' });
        const stage = { ...turn, featureId: channel + '.reply', text: answer };
        notifyCode('chat.draft', stage);
        const rawId = addMessage.run(turn.conversationId, 'assistant', answer).lastInsertRowid;
        notifyCode('chat.final', { ...stage, rawId });
        notifyCode('chat.saved', { ...turn, rawId, text: answer, userMessage: text, userRawId: turn.turnId, modBlock: prompt,
          ...(group ? { partial: false, trigger: 'user', speakerLines: [
            { characterId: 1, text: '阿澈，一起听雨吗？' }, { characterId: 2, text: '好呀。' },
          ] } : {}) });
      }
      if (record === true) {
        notifyCode('image.prepared', { ...context, promptOriginal, promptRefined: image.prompt,
          negativePrompt: image.negative, characterLoras: loras });
        notifyCode('image.done', { ...context, success: true, workflowMode: '离线试装', durationMs: 0,
          imageCount: 0, promptRefined: image.prompt });
      }
      return {
        activity: getSceneActivity(characterId, now)?.activity, hour, image, loras,
        outfits: applyOutfits({ limited: [], exclusive: null }, characterId, hour),
        prompt,
      };
    };
  }
  const app = express();
  app.disable('x-powered-by');
  app.use((req, res, next) => {
    if (req.get('host') !== '127.0.0.1:' + req.socket.localPort) return res.sendStatus(403);
    res.set('Cache-Control', 'no-store');
    res.set('X-Content-Type-Options', 'nosniff');
    res.set('Content-Security-Policy', "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; object-src 'none'; base-uri 'none'");
    next();
  });
  app.use('/api/mods/transfer', express.json({ limit: '17mb' }));
  app.use('/api/mods', express.json({ limit: '5mb' }), createModRouter(() => manager, () => tools, () => code));
  app.get('/api/stream', (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' });
    res.write('event: connected\ndata: {}\n\n');
    addClient(res);
    req.once('close', () => removeClient(res));
  });
  await serveWorkshop(app, root, path.join(dir, 'workshop'));
  const server = app.listen(0, '127.0.0.1', () => {
    console.log(`试装台 http://127.0.0.1:${server.address().port}/${code?.view().entries.length ? '#/settings/mods?tab=code' : ''}`);
    console.log('仅使用内存数据库。退出前请导出要保留的 Mod。按 Ctrl+C 退出。');
  });
  const stop = () => {
    tools?.stopAll();
    code?.stopAll();
    server.closeAllConnections();
    server.close(() => db.close());
  };
  process.once('SIGINT', stop);
  process.once('SIGTERM', stop);
}
