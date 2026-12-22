import { filterCode, hasCode, notifyCode } from '../mods/codeBus.js';
import { applyImagePrompt, applyImageLoras, imageContext } from '../mods/codeBindings.js';
import { randomUUID } from 'node:crypto';
/**
 * 图像生成 Skill
 *
 * 流程:
 *   1. 接收 {"prompt":"..."} 中的中文画面描述
 *   2. 按条件注入参数（画师串/质量提示词/画面描述/宽/高/lora）
 *   3. 提交 ComfyUI → 轮询 → 下载 base64
 *   4. 兜底: 本地 output/bot/ 文件夹
 *
 * Lora 加载方式:
 *   带自动映射槽的 Anima 模板按文件插入独立映射节点，其余模板使用 LoraLoaderModelOnly。
 *   链路: UNETLoader → Lora1 → Lora2 → ... → KSampler
 */

import fs from 'fs';
import { saveGameOutput } from '../games/gameMedia.js';
import path from 'path';
import { fileURLToPath } from 'url';
import { submitWorkflow, apiToGui, guiToApi, waitForComfyStartup } from './comfyClient.js';
import { getWorkflowPromptFields, randomizeWorkflowSeeds } from './imageWorkflowMetadata.js';
import { loraTriggerEntries, markLoraWorkflow, recomposeLoraWorkflow } from './imageLoraProvenance.js';
import { animaLoaderNode, remapInputs, remapSlot } from './animaRemap.js';
import { collectSharedLoraTriggers } from './characterLoraPrompt.js';
import { config, getNovelaiApiKey } from '../config.js';
import { matchesGlobalLoraScene } from '../utils/globalLora.js';
import { generateNovelaiImage } from './novelaiClient.js';
import {
  captureComfyHealth, isImageProviderUnavailable, normalizeImageProvider,
  reportComfyConnectionFailure, reportComfyConnectionSuccess, unavailableImageResult,
} from './imageServiceHealth.js';
import { acquireSlot, releaseSlot } from './llmConcurrency.js';
import { prepareImagePrompt } from './imagePromptPreparer.js';

const _limitEnabled = () => config.features.serializeBackgroundLLM;
import { ACTIVE_WORKFLOW, PRO_WORKFLOW, checkWorkflowHealth, resolveCustomWorkflowPath } from './workflowTemplates.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKFLOW_DIR = path.join(__dirname, '..', '..', '..', 'workflow');
const BASE_WORKFLOW_PATH = path.join(WORKFLOW_DIR, ACTIVE_WORKFLOW);
const PRO_WORKFLOW_PATH = path.join(WORKFLOW_DIR, PRO_WORKFLOW);

let lastUsedWorkflowMode = (config.workflow?.mode === 'base') ? 'base' : 'turbo';

export function pathToMode(wfPath) {
  const name = path.basename(wfPath);
  if (name === PRO_WORKFLOW) return 'base';
  if (name === ACTIVE_WORKFLOW) return 'turbo';
  // 自定义工作流：以文件名本身作为标识，供 image_tasks.workflow_template 记录、HiresFix 继承
  return name;
}

export function getLastWorkflowMode() {
  return lastUsedWorkflowMode;
}

/** Freeze the configurable inputs for a multi-image batch without changing global settings. */
export function captureImageGenerationConfig(scene, workflowScene = null) {
  return {
    customWorkflow: path.basename(resolveWorkflowPath(workflowScene)),
    globalLoraSnapshot: structuredClone(filterGlobalLoras(config.comfyui.globalLora || [], scene)),
    qualityPrompt: config.comfyui.qualityPrompt || '',
    negativePrompt: config.comfyui.negativePrompt || '',
  };
}

export { checkWorkflowHealth };

/**
 * 根据全局模式和场景选择工作流文件
 * @param {'chat'|'group'|'portrait'|'moments'|'events'|'schedule'|'mailbox'|'sticker'} [scene]
 * @returns {string} 工作流文件路径
 */
function resolveWorkflowPath(scene) {
  const mode = config.workflow?.mode || 'turbo';
  if (mode === 'turbo') return BASE_WORKFLOW_PATH;
  if (mode === 'base') return PRO_WORKFLOW_PATH;

  // custom: 全局自定义工作流；文件缺失时回退 turbo，保证生图不中断
  if (mode === 'custom') {
    const custom = resolveCustomWorkflowPath(config.workflow?.customTemplate);
    if (custom) return custom;
    console.warn(`[imageSkill] Custom workflow "${config.workflow?.customTemplate || ''}" not found, falling back to turbo`);
    return BASE_WORKFLOW_PATH;
  }

  // hybrid: 根据场景选择
  if (mode === 'hybrid' && scene) {
    const scenePref = config.workflow.scene?.[scene] || 'turbo';
    return scenePref === 'base' ? PRO_WORKFLOW_PATH : BASE_WORKFLOW_PATH;
  }
  // hybrid + 无 scene: 沿用上一次实际使用的模式
  return lastUsedWorkflowMode === 'base' ? PRO_WORKFLOW_PATH : BASE_WORKFLOW_PATH;
}

const PROMPT_PLACEHOLDER = '请输入画面描述';

// 按节点 title 注入参数（而非硬编码节点 ID）
export const NODE_TITLES = {
  artist: '画师串',
  quality: '质量提示词',
  negative: '负面提示词',
  width:  '图片的宽',
  height: '图片的长',
  prompt: '画面描述',
  loraTrigger: 'lora触发词',
};

/** 顺着 KSampler negative 输入找到源头 CLIPTextEncode 节点（跳过 Reroute），用于无 title 的工作流兜底 */
export function findNegativeEncodeNode(wf) {
  const sampler = wf.nodes.find(n => n.type === 'KSampler' || n.type === 'KSamplerAdvanced');
  if (!sampler) return null;
  const negInp = (sampler.inputs || []).find(i => i.name === 'negative');
  let linkId = negInp?.link;
  for (let hop = 0; linkId != null && hop < 10; hop++) {
    const link = (wf.links || []).find(l => l[0] === linkId);
    if (!link) return null;
    const src = wf.nodes.find(n => n.id === link[1]);
    if (!src) return null;
    if (src.type === 'Reroute') { linkId = src.inputs?.[0]?.link; continue; }
    return src.type === 'CLIPTextEncode' ? src : null;
  }
  return null;
}

async function submitNovelaiImage(promptText, { onProgress, width, height, negativePrompt, normalizeCountTags, signal } = {}) {
  const novelaiArtist = String(config.comfyui.novelaiArtist || '').trim();
  const qualityPrompt = String(config.comfyui.novelaiQualityPrompt || '').trim();
  const text = String(promptText || '').trim();
  const finalPrompt = [qualityPrompt, novelaiArtist, normalizeCountTags ? finalizeCountTags(text) : text]
    .filter(Boolean)
    .join(', ');
  if (!finalPrompt) throw new Error('画面描述为空');
  onProgress?.({ stage: 'submitting' });
  onProgress?.({ phase: 'submitted' });
  onProgress?.({ phase: 'started' });
  const settings = config.comfyui;
  const payload = await generateNovelaiImage(finalPrompt, {
    apiFormat: settings.novelaiApiFormat, url: settings.novelaiUrl,
    apiKey: getNovelaiApiKey(), proxyUrl: settings.novelaiProxyUrl,
    model: settings.novelaiModel, width: width ?? settings.novelaiWidth, height: height ?? settings.novelaiHeight,
    steps: settings.novelaiSteps, sampler: settings.novelaiSampler,
    noiseSchedule: settings.novelaiNoiseSchedule, scale: settings.novelaiGuidance,
    negativePrompt: negativePrompt ?? settings.novelaiNegativePrompt ?? '',
    signal,
  });
  const { images } = payload;
  onProgress?.({ phase: 'executed' });
  onProgress?.({ phase: 'done', imageCount: images.length, progress: 1 });
  return {
    success: true,
    images,
    source: 'novelai',
    promptId: payload.created || `novelai_${Date.now()}`,
    wfMode: 'novelai',
  };
}

/**
 * 按场景过滤全局 LoRA。
 * scenes 缺失或为 null 时匹配所有场景；currentScene 为空时不按场景过滤。
 * @param {Array} loras - config.comfyui.globalLora
 * @param {string} [currentScene]
 * @returns {Array} 已归一化 path 的生效 LoRA
 */
export function filterGlobalLoras(loras, currentScene) {
  return (loras || [])
    .map(l => ({ ...l, path: normalizeLoraValue(l.path) }))
    .filter(l => {
      if (!l.path || typeof l.path !== 'string') return false;
      if (l.enabled === false) return false;
      return matchesGlobalLoraScene(l, currentScene);
    });
}

/**
 * 构建注入参数后的 workflow 副本
 *
 * @param {string}   promptText  - 优化后的画面描述
 * @param {object}   [overrides]
 * @param {string}   [overrides.artist]
 * @param {number}   [overrides.width]
 * @param {number}   [overrides.height]
 * @param {Array}    [overrides.loras]  - [{path, weight, triggerWord}]
 * @param {string}   [overrides.customWorkflow] - 自定义工作流文件名（单人时替代基础工作流）
 * @param {string}   [overrides.scene] - 全局 LoRA 的场景过滤；未指定 workflowScene 时也用于选择工作流
 * @param {string|null} [overrides.workflowScene] - hybrid 模式下单独用于选择工作流；
 *        显式传 null 表示不按场景选择（沿用上次模式），与 scene 解耦
 */
function buildWorkflow(promptText, overrides = {}) {
  // 用 undefined 区分"没传"与"显式不按场景选工作流"：后者传 null
  const workflowScene = overrides.workflowScene !== undefined ? overrides.workflowScene : overrides.scene;
  const forceBase = overrides.workflowOverrideMode === 'base';
  let wfPath = forceBase ? PRO_WORKFLOW_PATH : resolveWorkflowPath(workflowScene);
  // 全局 LoRA 前置 + 角色 LoRA，按 path 去重（全局优先），关闭的 LoRA 跳过
  const globalLoras = (overrides.globalLoraSnapshot ?? filterGlobalLoras(config.comfyui.globalLora || [], overrides.scene))
    .filter(l => l.enabled !== false);
  const providedLoras = (overrides.loras || [])
    .map(l => ({ ...l, path: normalizeLoraValue(l.path) }))
    .filter(l => l.path && typeof l.path === 'string' && l.enabled !== false);
  const seen = new Set();
  const loras = [...globalLoras, ...providedLoras].filter(l => {
    if (seen.has(l.path)) return false;
    seen.add(l.path);
    return true;
  });
  const hasLoras = loras.length > 0;

  if (!forceBase && overrides.customWorkflow) {
    const customPath = path.join(WORKFLOW_DIR, overrides.customWorkflow);
    if (fs.existsSync(customPath)) {
      wfPath = customPath;
      console.log(`[imageSkill] Using custom workflow: ${overrides.customWorkflow}`);
    } else {
      console.warn(`[imageSkill] Custom workflow not found: ${overrides.customWorkflow}, using base workflow`);
    }
  }

  if (!fs.existsSync(wfPath)) {
    throw new Error(`Workflow not found: ${wfPath}`);
  }

  const workflow = JSON.parse(fs.readFileSync(wfPath, 'utf8'));
  let wf = apiToGui(workflow);
  if (!Array.isArray(wf.nodes)) {
    throw new Error(`Workflow "${path.basename(wfPath)}" is invalid: missing "nodes" array and could not be parsed as an API-format workflow. Please use ComfyUI's regular "Save" (not "Export (API)") to export the workflow.`);
  }
  wf = JSON.parse(JSON.stringify(wf));

  const defaults = {
    [NODE_TITLES.artist]: overrides.artist ?? config.comfyui.artist,
    [NODE_TITLES.width]:  overrides.width  ?? config.comfyui.width,
    [NODE_TITLES.height]: overrides.height ?? config.comfyui.height,
  };
  // 质量提示词：非空才覆盖工作流节点里的默认值，留空不注入
  const qualityValue = overrides.qualityPrompt ?? config.comfyui.qualityPrompt;
  const qualityPrompt = typeof qualityValue === 'string' ? qualityValue.trim() : '';
  if (qualityPrompt) defaults[NODE_TITLES.quality] = qualityPrompt;
  // 负面提示词：非空才覆盖工作流节点里的默认值，留空不注入
  const negativeValue = overrides.negativePrompt ?? config.comfyui.negativePrompt;
  const negativePrompt = typeof negativeValue === 'string' ? negativeValue.trim() : '';
  if (negativePrompt) defaults[NODE_TITLES.negative] = negativePrompt;

  for (const node of wf.nodes || []) {
    if (!Array.isArray(node.widgets_values)) continue;

    // KSampler seed 随机化
    if (node.type === 'KSampler' && node.widgets_values.length > 1 && node.widgets_values[1] === 'randomize') {
      node.widgets_values[0] = Math.floor(Math.random() * Number.MAX_SAFE_INTEGER);
    }

    // lora触发词节点：注入所有 lora 的 triggerWord 拼接
    if (node.title === NODE_TITLES.loraTrigger && hasLoras) {
      const entries = overrides.sharedCharacterTriggers?.length
        ? loraTriggerEntries(loras.map(lora => ({ ...lora, source: globalLoras.includes(lora) ? 'global' : 'character' })), overrides.sharedCharacterTriggers)
        : loras;
      const triggerWords = entries.map(l => l.triggerWord || '').filter(Boolean).join(', ');
      if (triggerWords) {
        node.widgets_values[0] = triggerWords;
      }
      continue;
    }

    // 画面描述节点：替换占位符，无占位符则写入第一个 widget
    if (node.title === NODE_TITLES.prompt) {
      const idx = node.widgets_values.findIndex(
        v => typeof v === 'string' && v.includes(PROMPT_PLACEHOLDER)
      );
      if (idx >= 0) {
        node.widgets_values[idx] = promptText;
      } else if (node.widgets_values.length > 0) {
        node.widgets_values[0] = promptText;
      }
      continue;
    }

    // 画师串 / 宽 / 高 / 质量提示词 / 负面提示词：替换第一个 widget
    const val = defaults[node.title];
    if (val !== undefined && node.widgets_values.length > 0) {
      node.widgets_values[0] = val;
    }
  }

  // 负面提示词兜底：存量工作流文件的负面 CLIPTextEncode 节点没有「负面提示词」title，
  // 顺着 KSampler negative 输入找到它并注入
  if (negativePrompt && !wf.nodes.some(n => n.title === NODE_TITLES.negative)) {
    const negNode = findNegativeEncodeNode(wf);
    if (negNode && Array.isArray(negNode.widgets_values) && negNode.widgets_values.length > 0) {
      negNode.widgets_values[0] = negativePrompt;
    }
  }

  const loraIds = hasLoras ? injectLoraNodes(wf, loras) : [];
  // 无有效模型链/触发词入口的自定义模板继续保留原行为，不声明可分类重生。
  if (!hasLoras || loraIds.length === loras.length) {
    markLoraWorkflow(wf, {
      globals: globalLoras, characters: providedLoras, scene: overrides.scene, loraIds,
      sharedCharacterTriggers: overrides.sharedCharacterTriggers,
    });
  }

  const wfMode = pathToMode(wfPath);
  console.log(`[imageSkill] Workflow built: ${path.basename(wfPath)} (${wfMode})${hasLoras ? ` (${loras.length} lora(s))` : ''}`);
  if (!forceBase) lastUsedWorkflowMode = wfMode;
  return { wf, wfPath, wfMode };
}

/**
 * 在工作流中动态插入模型 LoRA 节点，返回按加载顺序排列的托管节点 ID。
 * 链路: UNETLoader → Lora1 → Lora2 → ... → 原始下游节点
 * 自动适配：无论 UNETLoader 直连 KSampler 还是中间有用户插入的节点，都正确链入。
 * （放大细化 imageRefine.js 复用同一注入逻辑）
 */
export function injectLoraNodes(wf, loras, inheritRemap = false) {
  const unetNode = wf.nodes.find(n => n.type === 'UNETLoader');
  const samplerNode = wf.nodes.find(n => n.type === 'KSampler' || n.type === 'UltimateSDUpscaleNoUpscale');

  if (!unetNode || !samplerNode) {
    console.warn('[imageSkill] Cannot inject lora nodes: UNETLoader or KSampler not found in workflow');
    return [];
  }

  // 首项复用模板的空槽，后续项串联。全局 LoRA 放前面，换角色也能复用全局缓存。
  const slot = remapSlot(wf);
  if (slot && !wf.links.some(l => l[1] === unetNode.id && l[3] === slot.id && l[4] === 0)) {
    throw new Error('Anima 自动映射槽需要直接连接 UNETLoader');
  }
  const useRemap = !!slot || inheritRemap;
  const first = slot ? 1 : 0;
  const loraNodeIds = [];
  if (slot && loras.length) {
    slot.widgets_values = Object.values(remapInputs(loras[0]));
    loraNodeIds.push(slot.id);
  }
  if (loras.length <= first) return loraNodeIds;
  const upstream = slot || unetNode;
  const modelOutput = slot ? slot.outputs[0] : unetNode.outputs.find(o => o.name === 'MODEL');
  const oldLinkId = modelOutput?.links?.[0];

  if (!oldLinkId) {
    console.warn('[imageSkill] Cannot inject lora nodes: no MODEL link from UNETLoader');
    return [];
  }

  // 从 links 中定位完整的 link 条目，获取原始下游节点
  const oldLink = wf.links.find(l => l[0] === oldLinkId);
  const downstreamNodeId = oldLink ? oldLink[3] : null;
  const downstreamNode = downstreamNodeId ? wf.nodes.find(n => n.id === downstreamNodeId) : null;

  if (!downstreamNode) {
    console.warn('[imageSkill] Cannot inject lora nodes: downstream node not found for link #' + oldLinkId);
    return [];
  }

  const isDirectToSampler = downstreamNodeId === samplerNode.id;
  if (!isDirectToSampler) {
    console.log(`[imageSkill] UNETLoader MODEL has intermediate nodes before ${downstreamNode.type}#${downstreamNodeId}, lora chain will be inserted before them`);
  }

  // 删除 UNETLoader → 下游节点的旧 link
  wf.links = wf.links.filter(l => l[0] !== oldLinkId);

  // 清除下游节点的 model 输入 link
  const downstreamModelInput = downstreamNode.inputs.find(inp => inp.name === 'model');
  if (downstreamModelInput) downstreamModelInput.link = null;

  // 生成新 ID（确保不冲突）
  let maxNodeId = Math.max(wf.last_node_id || 0, ...(wf.nodes || []).map(n => n.id));
  let maxLinkId = Math.max(wf.last_link_id || 0, ...(wf.links || []).map(l => l[0]));

  const outputLinkIds = [];

  for (let i = first; i < loras.length; i++) {
    const lora = loras[i];
    const nodeId = ++maxNodeId;
    loraNodeIds.push(nodeId);

    const inputLinkId = ++maxLinkId;
    const outputLinkId = ++maxLinkId;
    outputLinkIds.push(outputLinkId);

    const loraNode = useRemap ? animaLoaderNode(nodeId, lora, inputLinkId, outputLinkId, i) : {
      id: nodeId,
      type: 'LoraLoaderModelOnly',
      pos: [-2680 + (i * 360), -960],
      size: [280, 100],
      flags: {},
      order: 14 + i,
      mode: 0,
      inputs: [
        { localized_name: '模型', name: 'model', type: 'MODEL', link: inputLinkId },
        { localized_name: 'LoRA名称', name: 'lora_name', type: 'COMBO', widget: { name: 'lora_name' }, link: null },
        { localized_name: '模型强度', name: 'strength_model', type: 'FLOAT', widget: { name: 'strength_model' }, link: null },
      ],
      outputs: [
        { localized_name: '模型', name: 'MODEL', type: 'MODEL', links: [outputLinkId] },
      ],
      title: `lora${i + 1}`,
      properties: {
        cnr_id: 'comfy-core',
        ver: '0.24.0',
        'Node name for S&R': 'LoraLoaderModelOnly',
      },
      widgets_values: [lora.path, lora.weight ?? 0.6],
    };

    wf.nodes.push(loraNode);

    // 上游来源：UNETLoader(第一个lora) 或 上一个 lora 节点
    const sourceNodeId = i === first ? upstream.id : loraNodeIds[i - 1];
    wf.links.push([inputLinkId, sourceNodeId, 0, nodeId, 0, 'MODEL']);
    // GUI socket 元数据必须与 links 一致，否则导出回 ComfyUI 后 LoRA 链会显示断线。
    if (i === first) {
      modelOutput.links = modelOutput.links.map(id => id === oldLinkId ? inputLinkId : id);
    } else {
      wf.nodes.find(n => n.id === sourceNodeId).outputs[0].links = [inputLinkId];
    }
  }

  // 最后一个 lora → 原始下游节点（保留用户中间链路）
  const finalLinkId = outputLinkIds[outputLinkIds.length - 1];
  const finalLoraNodeId = loraNodeIds[loras.length - 1];
  const targetSlot = downstreamNode.inputs.findIndex(inp => inp.name === 'model');

  if (targetSlot >= 0) {
    downstreamNode.inputs[targetSlot].link = finalLinkId;
  }
  wf.links.push([finalLinkId, finalLoraNodeId, 0, downstreamNode.id, targetSlot >= 0 ? targetSlot : 0, 'MODEL']);

  // 更新 workflow 元数据
  wf.last_node_id = maxNodeId;
  wf.last_link_id = maxLinkId;
  return loraNodeIds;
}

/**
 * 最终阀门：统计 prompt 中所有 "数字+单词" 样式标签，汇总后拼到最前面
 */
function finalizeCountTags(prompt) {
  const tagRe = /\b(\d+)\s*([a-z]{3,})s?\b/gi;
  const counts = new Map();

  let m;
  while ((m = tagRe.exec(prompt)) !== null) {
    const num = parseInt(m[1], 10) || 1;
    const word = m[2].toLowerCase();
    const stem = word.endsWith('s') && word.length > 3 ? word.slice(0, -1) : word;
    counts.set(stem, (counts.get(stem) || 0) + num);
  }

  if (counts.size === 0) return prompt;

  const parts = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([stem, count]) => count === 1 ? `1${stem}` : `${count}${stem}s`);

  let cleaned = prompt.replace(/\b\d+\s*[a-z]{3,}s?\b\s*,?\s*/gi, '');
  cleaned = cleaned.replace(/^,\s*/, '').replace(/,\s*$/, '').trim();

  return parts.join(', ') + (cleaned ? ', ' + cleaned : '');
}

// ComfyUI 提交最大重试次数
const MAX_SUBMIT_RETRIES = 2;

/**
 * 提交 ComfyUI 生图（含 workflow 构建、重试循环）
 *
 * @param {string}   rawPrompt               - 画面描述
 * @param {object}   [opts]
 * @param {Array}    [opts.loras]              - [{path, weight, triggerWord}]
 * @param {string}   [opts.customWorkflow]       - 自定义工作流文件名（单人兼容）
 * @param {string}   [opts.scene]                - 全局 LoRA 的场景过滤；默认也用于工作流选择
 * @param {string}   [opts.workflowScene]        - hybrid 模式下单独用于工作流选择
 * @param {string}   [opts.artist]
 * @param {number}   [opts.width]
 * @param {number}   [opts.height]
 * @param {function} [opts.onProgress]
 * @param {number}   [opts.submitRetries=2]
 * @returns {Promise<{success, images, source, promptId}>}
 */
async function submitWithRetry(rawPrompt, {
  artist, width, height, onProgress, onPreview, submitRetries = MAX_SUBMIT_RETRIES,
  loras, characterLoraActors, customWorkflow, scene, workflowScene, globalLoraSnapshot, qualityPrompt, negativePrompt,
  workflowOverrideMode, transformWorkflow, comfyBase,
  sourceWorkflow,
  imageProvider = config.comfyui.imageProvider,
  comfyHealth,
  outputScope, modContext, modNegative,
  normalizeCountTags = true,
  normalizeComfyCountTags = normalizeCountTags,
  signal,
} = {}) {
  signal?.throwIfAborted();
  if (!sourceWorkflow && imageProvider === 'novelai') {
    // NovelAI receives the same prepared scene description and artist tags as ComfyUI,
    // but does not use either character or global LoRA data.
    const gameDimensions = scene === 'game' || outputScope === 'game';
    return submitNovelaiImage(rawPrompt, { artist, onProgress, normalizeCountTags, signal, ...(gameDimensions ? { width, height, negativePrompt } : { negativePrompt: modNegative }) });
  }

  // 1. 汇总数量标签。需要保留原料原文的自然语言提示词会显式跳过此步。
  const finalPrompt = sourceWorkflow || !normalizeComfyCountTags ? rawPrompt : finalizeCountTags(rawPrompt);
  const sharedCharacterTriggers = !sourceWorkflow && characterLoraActors?.length > 1
    ? collectSharedLoraTriggers(finalPrompt, loras || [], characterLoraActors, normalizeLoraValue)
    : undefined;

  // 2. 构建 workflow
  // 首次连接可能把仅安装 Base 的新环境切到 Base，须在选择模板前等探测结果。
  if (!sourceWorkflow) await waitForComfyStartup(signal);
  const recomposed = sourceWorkflow ? recomposeLoraWorkflow(
    sourceWorkflow.prompt || guiToApi(sourceWorkflow.workflow), sourceWorkflow.generation,
    globalLoraSnapshot ?? filterGlobalLoras(config.comfyui.globalLora || [], sourceWorkflow.generation?.scene),
  ) : null;
  let { wf, wfMode } = sourceWorkflow ? {
    wf: randomizeWorkflowSeeds(recomposed.prompt),
    wfMode: 'original',
  } : buildWorkflow(finalPrompt, {
    artist, width, height, loras, sharedCharacterTriggers,
    customWorkflow, scene, workflowScene, globalLoraSnapshot, qualityPrompt, negativePrompt,
    workflowOverrideMode,
  });
  if (!sourceWorkflow && transformWorkflow) {
    const generation = wf.extra?.linsheGeneration;
    wf = (await transformWorkflow(wf)) ?? wf;
    if (generation && !wf.extra?.linsheGeneration) {
      wf.extra = { ...wf.extra, linsheGeneration: generation };
    }
  }
  if (modContext && !sourceWorkflow) {
    wf = filterCode('image.workflow', wf, modContext,
      result => result && Array.isArray(result.nodes) && result.nodes.length > 0 && Array.isArray(result.links));
  }
  if (onProgress) onProgress({ stage: 'submitting' });

  // 3. 提交 ComfyUI，带重试循环
  let lastResult = null;

  for (let attempt = 0; attempt <= submitRetries; attempt++) {
    signal?.throwIfAborted();
    if (attempt > 0) {
      console.log(`[imageSkill] ComfyUI submit retry ${attempt}/${submitRetries} — re-randomizing seed`);
      if (sourceWorkflow) wf = randomizeWorkflowSeeds(wf);
      for (const node of wf.nodes || []) {
        if (node.type === 'KSampler' && node.widgets_values.length > 1 && node.widgets_values[1] === 'randomize') {
          node.widgets_values[0] = Math.floor(Math.random() * Number.MAX_SAFE_INTEGER);
        }
      }
      if (onProgress) onProgress({ stage: 'retrying', attempt, maxRetries: submitRetries });
    }

    try {
      const result = await submitWorkflow(wf, (p) => {
        if (onProgress) onProgress({ stage: 'generating', ...p });
      }, recomposed?.generation, {
        signal, onPreview, base: comfyBase, wfMode, scene,
        onApiPrompt: attempt === 0 ? logFinalPrompt : undefined,
      });
      reportComfyConnectionSuccess(comfyHealth);
      if (result.images.length > 0) {
        console.log(`\n🎨 [imageSkill] 图片生成完成: ${result.images.length} 张 (workflow: ${wfMode}, promptId: ${result.promptId})`);
        return { success: true, images: result.images, source: 'api', promptId: result.promptId, wfMode };
      }
      lastResult = result;
    } catch (err) {
      signal?.throwIfAborted();
      if (err?.name === 'AbortError') throw err;
      console.error(`[imageSkill] ComfyUI attempt ${attempt + 1} failed:`, err.message);
      if (reportComfyConnectionFailure(comfyHealth, err)) return { ...unavailableImageResult(comfyHealth?.detail), wfMode };
      lastResult = { success: false, images: [], source: null, error: err.message };
    }

    if (attempt < submitRetries) {
      const waitMs = 2000 + attempt * 1000;
      console.log(`[imageSkill] Waiting ${waitMs}ms before retry...`);
      await new Promise(r => setTimeout(r, waitMs));
    }
  }

  console.log('[imageSkill] All ComfyUI submit attempts exhausted, generation failed');
  return { success: false, images: [], source: null, error: lastResult?.error || 'ComfyUI 没有返回图片，请检查工作流的输出节点。', wfMode };
}

// 从提交图读取转义后的画面描述。原图重生可能只有正向编码节点。
function logFinalPrompt(apiPrompt) {
  const scene = Object.values(apiPrompt).find(node => node._meta?.title === NODE_TITLES.prompt);
  const text = scene?.inputs.value ?? scene?.inputs.text ?? getWorkflowPromptFields(apiPrompt).positive?.text;
  if (typeof text === 'string') console.log(`[imageSkill] Final prompt: ${text}`);
}

// ── 优先级队列 ──
let activeTaskCount = 0;
let lowQueue = [];           // { rawPrompt, opts, resolve, reject }
let processingLow = false;
let lastHighTime = 0;
const QUIET = 180_000;        // 高优任务后 180s 内不派发低优

function imageProviderForRequest(opts) {
  return opts.sourceWorkflow ? 'comfyui' : normalizeImageProvider(opts.imageProvider ?? config.comfyui.imageProvider);
}

export function getImageQueueStatus() {
  return {
    active: activeTaskCount, queued: lowQueue.length,
    oldestWaitMs: lowQueue.length ? Math.max(0, Date.now() - lowQueue[0].queuedAt) : 0,
  };
}

function imageTrace(opts, provider) {
  const context = hasCode() ? imageContext(opts, provider) : null;
  return context ? { ...context, requestId: randomUUID() } : null;
}

function unavailableWithTrace(context) {
  if (context) notifyCode('image.done', { ...context, success: false, reason: 'unavailable', durationMs: 0, imageCount: 0 });
  return unavailableImageResult();
}

async function _execute(rawPrompt, opts) {
  const { signal } = opts;
  signal?.throwIfAborted();
  const provider = imageProviderForRequest(opts);
  const context = imageTrace(opts, provider);
  const started = Date.now();
  if (isImageProviderUnavailable(provider)) return unavailableWithTrace(context);
  const submissionOptions = {
    ...opts,
    imageProvider: provider,
    comfyHealth: provider === 'comfyui' ? captureComfyHealth() : null,
  };
  activeTaskCount++;
  let slotAcquired = false;
  try {
    // 原图重生完全跳过提示词加工与当前角色/全局配置，仍共用并发槽与提交重试。
    if (opts.sourceWorkflow) {
      if (_limitEnabled()) {
        await acquireSlot(signal);
        slotAcquired = true;
      }
      if (isImageProviderUnavailable(provider)) return unavailableImageResult();
      return await saveGameOutput(await submitWithRetry('', submissionOptions), opts);
    }
    const preparation = await prepareImagePrompt(rawPrompt, {
      ragQuery: opts.ragQuery,
      disableRAG: opts.disableRAG === true,
      scene: opts.promptScene || opts.scene || 'chat',
      alreadyPrepared: opts.alreadyPrepared === true,
      skipOptimization: opts.skipOptimization === true,
      ragTimeoutMs: opts.ragTimeoutMs,
    });
    let promptRefined = preparation.promptRefined;
    if (context) {
      const negative = provider === 'novelai' ? config.comfyui.novelaiNegativePrompt || ''
        : opts.negativePrompt ?? config.comfyui.negativePrompt ?? '';
      const edited = applyImagePrompt(promptRefined, negative, context);
      promptRefined = edited.prompt;
      submissionOptions.modContext = context;
      submissionOptions.loras = applyImageLoras(opts.loras, context);
      if (edited.negative !== negative) {
        if (provider === 'novelai') submissionOptions.modNegative = edited.negative;
        else submissionOptions.negativePrompt = edited.negative;
      }
      // This snapshot describes prepared inputs, before workflow transforms.
      // Pass a narrow field list rather than spreading internal provider options.
      const comfy = provider === 'comfyui';
      notifyCode('image.prepared', {
        ...context, promptOriginal: preparation.promptOriginal, promptRefined,
        negativePrompt: edited.negative, artist: opts.artist ?? config.comfyui.artist ?? '',
        ...(comfy ? {
          width: opts.width ?? config.comfyui.width, height: opts.height ?? config.comfyui.height,
          customWorkflow: !!opts.customWorkflow, qualityPrompt: opts.qualityPrompt ?? config.comfyui.qualityPrompt ?? '',
          characterLoras: (submissionOptions.loras || []).map(({ path, weight, triggerWord, enabled }) => ({ path, weight, triggerWord, enabled })),
        } : {}),
      });
    }
    opts.onPromptPrepared?.(promptRefined);
    if (_limitEnabled()) {
      await acquireSlot(signal);
      slotAcquired = true;
    }
    signal?.throwIfAborted();
    if (isImageProviderUnavailable(provider)) return unavailableWithTrace(context);
    const result = await saveGameOutput(await submitWithRetry(promptRefined, submissionOptions), opts);
    if (context) notifyCode('image.done', { ...context, success: result.success, promptRefined,
      workflowMode: result.wfMode, durationMs: Date.now() - started, imageCount: result.images?.length || 0 });
    return {
      ...result,
      promptOriginal: preparation.promptOriginal,
      promptRagQuery: preparation.ragQuery,
      promptRefined,
      promptKnowledgeIds: preparation.retrieval.knowledgeIds,
      promptKnowledgeVersion: preparation.retrieval.knowledgeVersion,
      promptRetrievalMode: preparation.retrieval.mode,
      promptOptimizationStatus: preparation.status,
    };
  } catch (error) {
    if (context) notifyCode('image.done', { ...context, success: false, durationMs: Date.now() - started,
      reason: signal?.aborted || error?.name === 'AbortError' ? 'cancelled' : 'error', imageCount: 0 });
    throw error;
  } finally {
    activeTaskCount--;
    if (activeTaskCount === 0) processLowQueue();
    if (slotAcquired) releaseSlot();
  }
}

function processLowQueue() {
  if (processingLow || lowQueue.length === 0) return;
  if (activeTaskCount > 0) return;

  const remaining = QUIET - (Date.now() - lastHighTime);
  if (remaining > 0) {
    setTimeout(processLowQueue, remaining + 100);
    return;
  }

  processingLow = true;
  const { rawPrompt, opts, resolve, reject } = lowQueue.shift();
  _execute(rawPrompt, opts).then(resolve, reject).finally(() => {
    processingLow = false;
    if (lowQueue.length > 0) processLowQueue();
  });
}

export function isUserQuiet(quietMs = QUIET) {
  return Date.now() - lastHighTime >= quietMs;
}

export function isImageQueueIdle() {
  return activeTaskCount === 0 && lowQueue.length === 0 && !processingLow;
}

export async function generateImage(rawPrompt, opts = {}) {
  const provider = imageProviderForRequest(opts);
  if (isImageProviderUnavailable(provider)) return unavailableWithTrace(imageTrace(opts, provider));
  if (opts.priority === 'low') {
    return new Promise((resolve, reject) => {
      lowQueue.push({ rawPrompt, opts, resolve, reject, queuedAt: Date.now() });
      processLowQueue();
    });
  }
  lastHighTime = Date.now();
  return _execute(rawPrompt, opts);
}

export async function generateImageRaw(rawPrompt, opts = {}) {
  return generateImage(rawPrompt, opts);
}
function getComfyLorasRoot() {
  try {
    const projectRoot = path.resolve(__dirname, '..', '..', '..');
    const launcherConfigPath = path.resolve(projectRoot, '..', 'launcher_config.json');
    const launcherConfig = JSON.parse(fs.readFileSync(launcherConfigPath, 'utf8'));
    if (!launcherConfig.comfyui_exe) return null;
    const rootDir = path.dirname(launcherConfig.comfyui_exe);
    const lorasRoot = path.join(rootDir, 'ComfyUI', 'models', 'loras');
    return fs.existsSync(lorasRoot) ? lorasRoot : null;
  } catch {
    return null;
  }
}

// 兼容历史数据：ComfyUI 只接受模型根目录相对名，不接受本机绝对路径。
function normalizeLoraValue(value) {
  const raw = String(value || '').trim();
  if (!raw || !path.isAbsolute(raw)) return raw;

  const lorasRoot = getComfyLorasRoot();
  if (lorasRoot) {
    const rel = path.relative(lorasRoot, raw);
    if (!rel.startsWith('..') && !path.isAbsolute(rel)) return rel;
  }

  const marker = /[\\/]models[\\/]loras[\\/]/i.exec(raw);
  return marker ? raw.slice(marker.index + marker[0].length) : raw;
}
