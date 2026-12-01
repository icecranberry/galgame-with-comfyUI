import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { config } from '../config.js';
import { apiToGui } from '../services/comfyClient.js';
import { startEditTask } from '../services/imageEditTasks.js';
import { getImageDir } from '../services/imagePaths.js';
import { prepareImagePrompt } from '../services/imagePromptPreparer.js';
import { getHiresImagePrompts, refineImage } from '../services/imageRefine.js';
import { generateImageRaw, NODE_TITLES } from '../services/imageSkill.js';
import { encodeImageWithWorkflow, readImageWorkflow } from '../services/imageWorkflowMetadata.js';
import { initGames } from './gameRoutes.js';
import { bad, MEDIA_DIR, regularFile } from './gamePaths.js';
import { recordedParallelLifeFrame } from './parallelLifeHost.js';

const TRPG_ID = 'trpg-simulator';
const PARALLEL_LIFE_ID = 'parallel-life';

async function prepareSavedPicture(manager, sessionId, state, job) {
  const log = state.publicLog.find(entry => entry.id === job.logId);
  const style = state.scenario.meta.stylePrompt;
  if (log?.description) {
    const { imageService } = manager.context(TRPG_ID);
    return imageService.prepareTrpgScene({ sessionId, description: log.description, characters: job.characters,
      playerName: state.player.name, speakerName: log.kind === 'dialogue' ? log.speaker : undefined,
      style, background: job.kind === 'scene' });
  }
  const scene = state.scenario.scenes.find(entry => entry.id === job.sceneId);
  if (!scene) throw bad('找不到这张跑团图片的场景', 404);
  return {
    prompt: [style, scene.imagePrompt || scene.publicDesc, job.mood,
      'wide environment establishing shot, no people, no text'].filter(Boolean).join(', '),
    options: { artist: config.comfyui.artist, width: 1024, height: 576, alreadyPrepared: true, disableRAG: true,
      scene: 'game', workflowScene: 'events', promptScene: 'events' },
  };
}

function resolveTrpgPicture(manager, url, legacy, album) {
  if (manager.repo.game(TRPG_ID)?.source !== 'official') return null;
  const sessionId = legacy?.[1] || manager.repo.db.prepare(`
    SELECT session_id FROM game_sessions
    WHERE game_id = ? AND EXISTS (
      SELECT 1 FROM json_each(state_json, '$.imageJobs')
      WHERE json_extract(value, '$.url') = ?
    ) LIMIT 1
  `).get(TRPG_ID, url)?.session_id;
  if (!sessionId) return null;

  const getPicture = () => {
    manager.get(TRPG_ID);
    const state = manager.repo.session(TRPG_ID, sessionId)?.state;
    const job = state?.imageJobs?.find(entry => entry.url === url && entry.status === 'done');
    if (!job || (job.logId && !state.publicLog.slice(0, state.presented).some(log => log.id === job.logId))) {
      throw bad('这张跑团图片已不可编辑', 404);
    }
    return { state, job };
  };
  const { state, job } = getPicture();
  const dir = legacy ? MEDIA_DIR : getImageDir('game');
  const name = legacy ? `${TRPG_ID}/${sessionId}/${legacy[2]}` : album[1];
  return { ...pictureFile(dir, name, getPicture, Boolean(album)), gameId: TRPG_ID,
    prepare: () => prepareSavedPicture(manager, sessionId, state, job) };
}

function resolveParallelLifePicture(manager, url, name) {
  if (manager.repo.game(PARALLEL_LIFE_ID)?.source !== 'official') return null;
  const match = manager.repo.db.prepare(`
    SELECT session_id, frame.key AS stage FROM game_sessions, json_each(state_json, '$.media') AS frame
    WHERE game_id = ? AND json_extract(frame.value, '$.url') = ? AND json_extract(frame.value, '$.status') = 'ready'
    LIMIT 1
  `).get(PARALLEL_LIFE_ID, url);
  if (!match) return null;

  const { session_id: sessionId, stage } = match;
  const getPicture = () => {
    manager.get(PARALLEL_LIFE_ID);
    const state = manager.repo.session(PARALLEL_LIFE_ID, sessionId)?.state;
    const frame = recordedParallelLifeFrame(state, stage);
    if (frame?.status !== 'ready' || frame.url !== url) throw bad('这张人生剧照已不可编辑', 404);
    return frame;
  };
  const frame = getPicture();
  return { ...pictureFile(getImageDir('game'), name, getPicture, true), gameId: PARALLEL_LIFE_ID,
    sourcePrompt: frame.prompt, prepare: () => manager.context(PARALLEL_LIFE_ID).imageService.prepareParallelLifePicture({ sessionId, stage }) };
}

function pictureFile(dir, name, getPicture, allowAvifTwin) {
  if (allowAvifTwin && name.endsWith('.png') && !fs.existsSync(path.join(dir, name))) name = name.replace(/\.png$/, '.avif');
  if (!fs.existsSync(path.join(dir, name))) throw bad('原图文件不存在', 404);
  const targetPath = regularFile(dir, name);
  const original = fs.statSync(targetPath);
  const validateTarget = () => {
    getPicture();
    const current = fs.statSync(targetPath, { throwIfNoEntry: false });
    if (!current || current.ino !== original.ino || current.mtimeMs !== original.mtimeMs || current.size !== original.size) {
      throw bad('原图已更新，请重新提交图片任务', 409);
    }
  };
  return { targetPath, original, validateTarget };
}

export function resolveGamePictureEditTarget(url) {
  const legacy = /^\/game-media\/trpg-simulator\/([\w-]+)\/([\w-]+\.png)$/.exec(url);
  const album = /^\/images\/game\/([\w-]+\.(?:png|avif))$/.exec(url);
  if (!legacy && !album) return null;
  const manager = initGames();
  return resolveTrpgPicture(manager, url, legacy, album) || (album && resolveParallelLifePicture(manager, url, album[1]));
}

export function startGamePictureEdit(action, url, { target, sourceWorkflow, restart } = {}) {
  const picture = target || resolveGamePictureEditTarget(url);
  if (!picture) return null;
  const { gameId, targetPath, validateTarget, prepare } = picture;
  const format = path.extname(targetPath).slice(1);

  return startEditTask({
    action, url, targetPath, validateTarget, restart, meta: { gameId },
    async run({ stageBase, onProgress }) {
      const source = fs.readFileSync(targetPath);
      const workflow = await readImageWorkflow(source);
      const stage = `${stageBase}.${format}`;
      let result;
      let metadata;
      if (action === 'regenerate') {
        const snapshot = sourceWorkflow || workflow;
        const { prompt, options } = snapshot ? { prompt: '', options: { sourceWorkflow: snapshot } }
          : await prepare();
        const generated = await generateImageRaw(prompt, { ...options, onProgress,
          ...(sourceWorkflow ? { globalLoraSnapshot: sourceWorkflow.generation?.globals } : {}) });
        if (!generated.success || !generated.images?.length) throw new Error(generated.error || '图片生成失败');
        result = generated.images[0];
      } else {
        const graph = workflow?.prompt ? apiToGui(workflow.prompt) : workflow?.workflow;
        const sourceText = title => graph?.nodes?.find(node => node.title === title)?.widgets_values?.[0];
        let promptText = getHiresImagePrompts(workflow).positive || sourceText(NODE_TITLES.prompt);
        let loras = workflow?.generation?.characters;
        let artist = sourceText(NODE_TITLES.artist);
        if (!promptText) {
          const { prompt, options } = await prepare();
          ({ promptRefined: promptText } = await prepareImagePrompt(prompt, { ...options, scene: options.promptScene }));
          loras ??= options.loras;
          artist ??= options.artist;
        }
        result = await refineImage({ buffer: source, ext: `.${format}`, output: 'buffer',
          promptText, loras, artist: artist ?? (gameId === TRPG_ID ? config.comfyui.eventArtist : config.comfyui.artist), sourceWorkflow: workflow,
          scene: 'game', workflowScene: 'events', onProgress });
        // 下次重新生成仍从原始生图工作流出发。
        metadata = source;
      }
      const dataUri = typeof result === 'string' ? result : result.base64;
      const pixels = Buffer.from(dataUri.replace(/^data:image\/[^;]+;base64,/, ''), 'base64');
      const output = await encodeImageWithWorkflow(sharp(pixels).toFormat(format), metadata ?? pixels, format);
      await fs.promises.writeFile(stage, output);
      return { filename: path.basename(stage) };
    },
  });
}
