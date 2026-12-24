import sharp from 'sharp';
import { generateImageRaw } from '../services/imageSkill.js';
import { prepareStandingImage } from '../services/expressionStandingAssets.js';
import { frameStandingPrompt } from '../services/expressionStandingPipeline.js';
import { captureStandingImageConfig } from '../services/expressionStandingService.js';
import { saveGameOutput } from './gameMedia.js';
import { bad } from './gamePaths.js';

async function renderStandingAsset({
  gameId,
  sessionId,
  character,
  prompt,
  negativeExtras = [],
  forceComfyUI = true,
  priority,
  softEdges = false,
  sessionExists,
  sourceWorkflow,
}) {
  const generation = sourceWorkflow ? null : captureStandingImageConfig(character, 'game');
  const baseNegatives = [
    'background scenery, furniture, character reference sheet, collage, multiple views, comic panel border, duplicate figure, multiple heads, extra people, extra hands, disconnected limbs, face paint, runny nose, snot, text, signature, watermark, character redesign',
    ...negativeExtras,
  ].filter(Boolean);
  // Velvet already frames its paragraph with the identity first, like scene standings.
  const text = gameId === 'velvet-monopoly' ? prompt : frameStandingPrompt(prompt);
  const result = await generateImageRaw(sourceWorkflow ? '' : text, sourceWorkflow ? {
    sourceWorkflow, globalLoraSnapshot: sourceWorkflow.generation?.globals,
  } : {
    ...generation,
    priority,
    ...(forceComfyUI ? { imageProvider: 'comfyui' } : {}),
    scene: 'game',
    workflowScene: null,
    promptScene: 'avatar',
    alreadyPrepared: true,
    disableRAG: true,
    normalizeComfyCountTags: false,
    negativePrompt: [generation.negativePrompt, ...baseNegatives].filter(Boolean).join(', '),
  });
  if (!result.success || !result.images?.[0]) throw bad(result.error || '临时立绘生成失败', 502);
  const image = result.images[0];
  const png = Buffer.from((typeof image === 'string' ? image : image.base64).replace(/^data:image\/[^;]+;base64,/, ''), 'base64');
  const { output, bounds } = await prepareStandingImage(png, true, { softEdges });
  if (!bounds || (await sharp(output).stats()).isOpaque) {
    throw bad('临时立绘没有可用的透明轮廓', 502);
  }
  return saveGameOutput(
    { success: true, images: [output.toString('base64')] },
    { outputScope: 'game', gameId, sessionId },
    { sessionExists, workflowSource: png },
  );
}

export async function renderTavernStanding({ gameId, sessionId, character, prompt, tier, sessionExists, sourceWorkflow }) {
  return renderStandingAsset({
    gameId,
    sessionId,
    character,
    prompt,
    negativeExtras: [
      'costume change',
      (tier === 'heavy' || tier === 'blackout') && 'open eyes, one eye open, visible irises, winking, eye contact',
    ],
    forceComfyUI: true,
    sessionExists,
    sourceWorkflow,
  });
}

export async function renderVelvetStanding({ gameId, sessionId, character, prompt, sessionExists }) {
  return renderStandingAsset({
    gameId,
    sessionId,
    character,
    prompt,
    negativeExtras: ['sitting, seated, kneeling, squatting, crouching, reclining, lying down, floating'],
    forceComfyUI: false,
    priority: 'low',
    softEdges: true,
    sessionExists,
  });
}
