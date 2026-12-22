import fs from 'fs';
import path from 'path';
import { setTimeout as sleep } from 'node:timers/promises';
import WebSocket from 'ws';
import { config, autoDetectWorkflowMode } from '../config.js';
import { withImageGpu } from './speechGpu.js';
import { prepareImageGpu } from './gemmaGpu.js';
import { isApiWorkflow, attachPngWorkflow } from './imageWorkflowMetadata.js';
import { ANIMA_REMAP } from './animaRemap.js';
import { selectAnimaModel, usesDefaultAnimaModel } from './animaModels.js';
import { COMFY_INVALID_RESPONSE, comfyConnectionMessage, comfyHttpMessage, isLoopbackUrl } from './imageServiceHealth.js';

const getBase = () => config.comfyui.url.replace(/\/+$/, '');
const EXECUTION_TIMEOUT_MS = 60 * 60 * 1000; // 1 小时，WebSocket 与轮询兜底共用

// ── 节点定义缓存（从 ComfyUI /object_info 获取，~2.8MB，常驻内存）──

let objectInfoCache = null;   // 完整响应，含 input/output/meta 等，供未来扩展使用
let widgetSlotMap = null;     // Map<nodeType, [{name, slot}]>  所有 widget 输入的位置
let pollingTimer = null;
let objectInfoRequest = null;
let defaultModels = null;
let detectWorkflowMode = false;

function unetFiles(info) {
  return info?.UNETLoader?.input?.required?.unet_name?.[0];
}

// /object_info 的首次响应和数据库初始化可能以任意顺序完成。
export function initWorkflowModeDetection() {
  detectWorkflowMode = true;
  // 远程服务就绪之前，不用本机启动器目录推断它的工作流。
  if (objectInfoCache || isLoopbackUrl(getBase())) autoDetectWorkflowMode(unetFiles(objectInfoCache));
}

/**
 * 从 ComfyUI 获取所有已注册节点的完整 input schema。
 * 用于解析紧凑格式 workflow（如 aki-v2）中省略的 widget 输入。
 */
async function fetchObjectInfo(base) {
  return fetchComfy(`${base}/object_info`, { signal: AbortSignal.timeout(10_000) });
}

/** 判断 object_info 中的类型是否为连接类型（非 widget）*/
function isConnectionType(typeInfo) {
  if (!Array.isArray(typeInfo) || typeInfo.length === 0) return false;
  // ["MODEL"] — 单元素字符串 → 连接类型
  // ["FLOAT", {...}] — 字符串+配置 → widget
  // [["opt1","opt2"]] — 嵌套数组 → COMBO widget
  return typeInfo.length === 1 && typeof typeInfo[0] === 'string';
}

/** 从 object_info 构建每个节点类型的 widget 插槽列表 */
function buildWidgetSlotMap(objectInfo) {
  const map = new Map();
  for (const [nodeType, info] of Object.entries(objectInfo)) {
    const inputDef = info.input || {};
    const required = inputDef.required || {};
    const optional = inputDef.optional || {};

    const slots = [];
    let slotIdx = 0;

    for (const entries of [required, optional]) {
      // 兼容数组格式 [[name, typeInfo], ...] 和对象格式 {name: typeInfo, ...}
      const list = Array.isArray(entries)
        ? entries
        : Object.entries(entries);
      for (const [name, typeInfo] of list) {
        if (!isConnectionType(typeInfo)) {
          slots.push({ name, slot: slotIdx });
        }
        slotIdx++;
      }
    }

    if (slots.length > 0) {
      map.set(nodeType, slots);
    }
  }
  return map;
}

// 首次上线复用启动探测。断线重连后强制刷新一次，成功前保留同一地址的可用缓存。
export function ensureComfyObjectInfo({ refresh = false } = {}) {
  if (objectInfoRequest || (objectInfoCache && !refresh)) return;
  clearTimeout(pollingTimer);
  const base = getBase();
  const request = fetchObjectInfo(base).then(info => {
    // URL / TLS 重置后，即使地址相同也不使用上一轮的响应。
    if (objectInfoRequest !== request) return;
    const files = unetFiles(info);
    if (!Array.isArray(files)) throw new Error('UNETLoader 模型列表尚未就绪');
    widgetSlotMap = buildWidgetSlotMap(info);
    objectInfoCache = info;
    defaultModels = {
      url: base,
      base: selectAnimaModel('base', files),
      turbo: selectAnimaModel('turbo', files),
    };
    if (detectWorkflowMode) autoDetectWorkflowMode(files);
    console.log(`[comfyClient] 已缓存 ${Object.keys(info).length} 种节点，Base: ${defaultModels.base || '沿用模板'}，Turbo: ${defaultModels.turbo || '沿用模板'}`);
  }).catch(err => {
    if (objectInfoRequest !== request) return;
    console.log(`[comfyClient] ${err.message} 30 秒后自动重试读取节点定义。`);
    pollingTimer = setTimeout(ensureComfyObjectInfo, 30_000, { refresh });
    pollingTimer.unref();
  }).finally(() => {
    if (objectInfoRequest === request) objectInfoRequest = null;
  });
  objectInfoRequest = request;
}

// 首张图可能赶上启动或重连探测。只等正在进行的请求，不等下一轮重试，也不另发请求。
export async function waitForComfyStartup(signal) {
  if (!objectInfoRequest) return;
  if (!signal) return objectInfoRequest;
  // 探测本身有 10 秒超时。取消一张图只结束它自己的等待。
  signal.throwIfAborted();
  await new Promise(resolve => {
    signal.addEventListener('abort', resolve, { once: true });
    objectInfoRequest.then(() => {
      signal.removeEventListener('abort', resolve);
      resolve();
    });
  });
  signal.throwIfAborted();
}

// 模块加载时启动轮询
ensureComfyObjectInfo();

// ── 紧凑格式硬编码兜底（object_info 不可用时的最后防线）──

const NODE_WIDGET_FALLBACK = {
  PrimitiveInt:    [{ name: 'value', slot: 0 }],
  PrimitiveString: [{ name: 'value', slot: 0 }],
  PrimitiveFloat:  [{ name: 'value', slot: 0 }],
  LoraLoader: [
    { name: 'lora_name', slot: 2 },
    { name: 'strength_model', slot: 3 },
    { name: 'strength_clip', slot: 4 },
  ],
  LoraLoaderModelOnly: [
    { name: 'lora_name', slot: 1 },
    { name: 'strength_model', slot: 2 },
  ],
  'Lora Loader (LoraManager)': [
    { name: 'lora_name', slot: 1 },
    { name: 'lora_config', slot: 2 },
  ],
};

// ── 节点输出定义兜底（ComfyUI object_info 不可用时的最后防线）──
const OUTPUT_DEFS_FALLBACK = {
  'CheckpointLoaderSimple':     [{ name: 'MODEL' }, { name: 'CLIP' }, { name: 'VAE' }],
  'UNETLoader':                 [{ name: 'MODEL' }],
  'CLIPLoader':                 [{ name: 'CLIP' }],
  'DualCLIPLoader':             [{ name: 'CLIP' }],
  'VAELoader':                  [{ name: 'VAE' }],
  'VAEDecode':                  [{ name: 'IMAGE' }],
  'VAEEncode':                  [{ name: 'LATENT' }],
  'VAEEncodeForInpaint':        [{ name: 'LATENT' }],
  'KSampler':                   [{ name: 'LATENT' }],
  'UltimateSDUpscaleNoUpscale': [{ name: 'IMAGE' }],
  'KSamplerAdvanced':           [{ name: 'LATENT' }],
  'EmptyLatentImage':           [{ name: 'LATENT' }],
  'CLIPTextEncode':             [{ name: 'CONDITIONING' }],
  'PreviewImage':               [],
  'SaveImage':                  [],
  'PrimitiveString':            [{ name: 'STRING' }],
  'PrimitiveInt':               [{ name: 'INT' }],
  'PrimitiveFloat':             [{ name: 'FLOAT' }],
  'StringConcatenate':          [{ name: 'STRING' }],
  'LoraLoaderModelOnly':        [{ name: 'MODEL' }],
  [ANIMA_REMAP]:                [{ name: 'model', type: 'MODEL' }, { name: 'clip', type: 'CLIP' },
                                 { name: 'text', type: 'STRING' }, { name: 'remap_info', type: 'STRING' }],
  'LoraLoader':                 [{ name: 'MODEL' }, { name: 'CLIP' }],
  'CLIPSetLastLayer':           [{ name: 'CLIP' }],
  'ModelSamplingDiscrete':      [{ name: 'MODEL' }],
  'ModelSamplingSD3':           [{ name: 'MODEL' }],
  'FreeU':                      [{ name: 'MODEL' }],
  'FreeU_V2':                   [{ name: 'MODEL' }],
  'ImageScaleBy':               [{ name: 'IMAGE' }],
  'ImageUpscaleWithModel':      [{ name: 'IMAGE' }],
  'UpscaleModelLoader':         [{ name: 'UPSCALE_MODEL' }],
  'LoadImage':                  [{ name: 'IMAGE' }, { name: 'MASK' }],
  'InpaintModelConditioning':   [{ name: 'positive' }, { name: 'negative' }, { name: 'latent' }],
};

function getOutputDefs(classType) {
  // 优先从 ComfyUI /object_info 缓存动态获取（支持自定义节点）
  if (objectInfoCache?.[classType] && Array.isArray(objectInfoCache[classType].output_name)) {
    const info = objectInfoCache[classType];
    return info.output_name.map((name, i) => ({
      name,
      type: (Array.isArray(info.output) ? info.output[i] : '*') || '*',
      slot_index: i,
    }));
  }
  // 兜底：硬编码常见节点
  const fallback = OUTPUT_DEFS_FALLBACK[classType];
  if (fallback) {
    return fallback.map((def, i) => ({ type: '*', ...def, slot_index: def.slot_index ?? i }));
  }
  console.log(`[comfyClient] apiToGui: unknown node type "${classType}", inferring no outputs`);
  return [];
}

/**
 * 将 ComfyUI API 格式工作流（通过 Export (API) 导出）转换为 GUI 格式
 * 使得后续 guiToApi → buildWorkflow 流程无须改动
 */
export function apiToGui(api) {
  if (!api || typeof api !== 'object') return api;
  if (Array.isArray(api.nodes)) return api; // 已经是 GUI 格式

  const keys = Object.keys(api).filter(k => !isNaN(Number(k)));
  if (keys.length === 0) return api;

  const nodes = [];
  const links = [];
  let maxNodeId = 0;
  let linkIdCounter = 1;
  const linkBySource = {}; // "srcId_srcSlot" → [linkIds]

  const entries = keys.map(k => ({ id: Number(k), ...api[k] }));

  for (const { id, class_type, inputs, _meta } of entries) {
    maxNodeId = Math.max(maxNodeId, id);
    const title = _meta?.title || class_type;

    const guiInputs = [];
    const widgetsValues = [];
    const inputKeys = Object.keys(inputs || {});

    for (const name of inputKeys) {
      const value = inputs[name];
      if (value === undefined) continue;

      if (Array.isArray(value) && value.length === 2 && typeof value[0] !== 'object') {
        // 连接类型: [srcNodeId, srcSlot]
        const lid = linkIdCounter++;
        guiInputs.push({ name, type: '*', link: lid });
        links.push([lid, Number(value[0]), Number(value[1]), id, guiInputs.length - 1, '*']);

        const srcKey = `${value[0]}_${value[1]}`;
        if (!linkBySource[srcKey]) linkBySource[srcKey] = [];
        linkBySource[srcKey].push(lid);
      } else {
        // Widget 值
        guiInputs.push({ name, type: 'STRING', widget: { name } });

        if (['KSampler', 'UltimateSDUpscaleNoUpscale'].includes(class_type) && name === 'seed') {
          // KSampler seed 在 GUI 中占两个 slot：[seed, controlMode]
          widgetsValues.push(value);
          widgetsValues.push('fixed');
        } else if (class_type === 'OpenAICompatibleLoader' && name === 'seed') {
          widgetsValues.push(value);
          widgetsValues.push('fixed');
        } else {
          widgetsValues.push(value !== undefined ? value : '');
        }
      }
    }

    const outputs = getOutputDefs(class_type).map(def => ({
      ...def,
      links: [],
    }));

    nodes.push({
      id,
      type: class_type,
      title,
      inputs: guiInputs,
      outputs,
      widgets_values: widgetsValues,
      pos: [0, 0],
      flags: {},
      order: 0,
      mode: 0,
    });
  }

  // 回填每个节点 output 上的 links
  for (const node of nodes) {
    for (const output of node.outputs) {
      const srcKey = `${node.id}_${output.slot_index}`;
      const lids = linkBySource[srcKey];
      if (lids && lids.length > 0) output.links = lids;
    }
  }

  return {
    last_node_id: maxNodeId,
    last_link_id: linkIdCounter - 1,
    nodes,
    links,
  };
}

export function guiToApi(workflow) {
  if (!Array.isArray(workflow.nodes)) {
    throw new Error('Invalid workflow: missing or malformed "nodes" array. Please check your workflow JSON file.');
  }
  const nodeIds = new Set(workflow.nodes.map(n => String(n.id)));
  const rerouteIds = new Set(workflow.nodes.filter(n => n.type === 'Reroute').map(n => String(n.id)));

  // 索引 links: targetNode_targetSlot → link
  const linkByTarget = new Map();
  for (const link of workflow.links || []) {
    if (!nodeIds.has(String(link[3]))) continue; // 幽灵链接跳过
    const key = `${link[3]}_${link[4]}`;
    linkByTarget.set(key, link);
  }

  // 递归解析 Reroute 链: sourceNode → Reroute → ... → final
  function resolveReroute(srcId, srcSlot, visited = new Set()) {
    if (rerouteIds.has(String(srcId)) && !visited.has(String(srcId))) {
      visited.add(String(srcId));
      const upLink = linkByTarget.get(`${srcId}_0`);
      if (upLink) {
        return resolveReroute(String(upLink[1]), upLink[2], visited);
      }
    }
    return [String(srcId), srcSlot];
  }

  const api = {};
  for (const node of workflow.nodes || []) {
    if (node.type === 'Reroute') continue;

    const apiNode = { inputs: {}, class_type: node.type, _meta: { title: getTitle(node) } };
    const wvs = node.widgets_values || [];
    let wvIdx = 0;

    for (let i = 0; i < (node.inputs || []).length; i++) {
      const inp = node.inputs[i];
      const hasLink = linkByTarget.has(`${node.id}_${i}`);

      if (hasLink) {
        const link = linkByTarget.get(`${node.id}_${i}`);
        const resolved = resolveReroute(String(link[1]), link[2]);
        apiNode.inputs[inp.name] = resolved;

        if (inp.widget) {
          wvIdx++;
          if (['KSampler', 'UltimateSDUpscaleNoUpscale', 'OpenAICompatibleLoader'].includes(node.type) && inp.name === 'seed') {
            wvIdx++;
          }
        }
      } else if (inp.widget) {
        if (['KSampler', 'UltimateSDUpscaleNoUpscale'].includes(node.type) && inp.name === 'seed') {
          apiNode.inputs[inp.name] = wvs[wvIdx];
          wvIdx += 2;
        } else if (node.type === 'OpenAICompatibleLoader' && inp.name === 'seed') {
          apiNode.inputs[inp.name] = wvs[wvIdx];
          wvIdx += 2;
        } else {
          apiNode.inputs[inp.name] = wvs[wvIdx] ?? '';
          wvIdx++;
        }
      }
    }

    // 孤儿 widget 补全：紧凑格式（如 aki-v2）下 widget-only inputs 从 inputs 数组省略
    // 优先用 ComfyUI /object_info 的节点定义，不可用时回退到硬编码 NODE_WIDGET_FALLBACK
    if (wvIdx < wvs.length) {
      // 优先：object_info 推导的 widget 插槽
      const objSlots = widgetSlotMap?.get(node.type);
      if (objSlots) {
        // consumedCount 个 widget 已被主循环消费，剩余从 objSlots[consumedCount] 开始
        let consumedCount = 0;
        // 计算主循环实际消费了多少个 widget（从 inputs 中匹配的 widget 数）
        for (const inp of (node.inputs || [])) {
          if (inp.widget) consumedCount++;
        }
        // consumedCount 与 wvIdx 应该一致，但以防万一用 consumedCount
        const remainingSlots = objSlots.slice(wvIdx)
          .filter(s => !(s.name in apiNode.inputs));
        for (let j = 0; j < remainingSlots.length && wvIdx + j < wvs.length; j++) {
          apiNode.inputs[remainingSlots[j].name] = wvs[wvIdx + j] ?? '';
        }
        if (remainingSlots.length > 0) {
          console.log(`[comfyClient] ${node.type}(id=${node.id}) object_info fallback:`,
            remainingSlots.map((s, j) => `${s.name}=${JSON.stringify(wvs[wvIdx + j])}`).join(', '));
        }
      } else {
        // 兜底：硬编码 NODE_WIDGET_FALLBACK
        const fallbackDefs = NODE_WIDGET_FALLBACK[node.type];
        if (fallbackDefs) {
          const missingSlots = fallbackDefs.filter(f => !(f.name in apiNode.inputs));
          for (let j = 0; j < missingSlots.length && wvIdx + j < wvs.length; j++) {
            apiNode.inputs[missingSlots[j].name] = wvs[wvIdx + j] ?? '';
          }
          console.log(`[comfyClient] ${node.type}(id=${node.id}) hardcoded fallback:`,
            missingSlots.map((f, j) => `${f.name}=${JSON.stringify(wvs[wvIdx + j])}`).join(', '));
        }
      }
    }

    api[String(node.id)] = apiNode;
  }

  return api;
}

function getTitle(node) {
  const map = {
    VAELoader: 'VAE加载', UNETLoader: 'UNet加载', CLIPLoader: 'CLIP加载',
    CLIPTextEncode: 'CLIP文本编码', KSampler: 'K采样器', VAEDecode: 'VAE解码',
    SaveImage: '保存图像', PreviewImage: '预览图像', EmptyLatentImage: '空Latent',
    INTConstant: 'INT常数', JoinStringMulti: '合并字符串', JjkText: '文本',
  };
  return node.title || map[node.type] || node.type;
}

// ── 公开 API ──

/**
 * 解析 ComfyUI 400 错误中的 value_not_in_list 信息，生成用户友好提示
 * 例如模型缺失 → 建议切换工作流模式或补全模型文件
 */
function formatComfyUIError(errText, status) {
  try {
    const data = JSON.parse(errText);
    if (!data.node_errors) return data.error?.message || comfyHttpMessage(status);

    const missingModels = [];
    const nodeIssues = [];

    for (const [nodeId, nodeError] of Object.entries(data.node_errors)) {
      const classType = nodeError.class_type || `node#${nodeId}`;
      for (const e of nodeError.errors || []) {
        if (e.type === 'value_not_in_list') {
          const inputName = e.extra_info?.input_name || '';
          const received = e.extra_info?.received_value || '';
          const available = e.extra_info?.input_config?.flat(Infinity).filter(v => typeof v === 'string') || [];

          if (inputName.toLowerCase().includes('unet') || classType.includes('UNET')) {
            missingModels.push({ nodeId, classType, inputName, received, available });
          } else {
            nodeIssues.push({ nodeId, classType, inputName, received, available });
          }
        } else {
          const detail = e.details || e.message;
          nodeIssues.push({ nodeId, classType, detail });
        }
      }
    }

    const lines = [];

    if (missingModels.length > 0) {
      const m = missingModels[0];
      lines.push(`当前工作流需要的模型 "${m.received}" 不存在`);
      lines.push('');
      lines.push('建议:');
      lines.push('  1. 前往网页的系统参数页的画师串 & 分辨率右下角切换工作流模式（turbo → base 或其他）');
      lines.push('  2. 将缺失的模型放入当前 ComfyUI 模型目录下的 diffusion_models 文件夹，使用 Desktop 时也可放入共享模型目录的同名文件夹。');
    }

    if (nodeIssues.length > 0) {
      for (const issue of nodeIssues) {
        if (issue.received !== undefined) {
          lines.push(`[${issue.classType}] ${issue.inputName}: "${issue.received}" 不在列表中`);
        } else {
          lines.push(`[${issue.classType}] ${issue.detail}`);
        }
      }
    }

    if (lines.length > 0) {
      const summary = lines.join('\n');
      return `ComfyUI 工作流验证失败:\n${summary}`;
    }
  } catch {
    // 代理可能返回 HTML 错误页，不将页面源码显示给用户。
  }
  return comfyHttpMessage(status);
}

function escapeLiteralParentheses(text) {
  const openings = [];
  const weightedParentheses = new Set();
  let lastColon = -1;
  const weight = /^\s*[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?\s*$/i;

  // 按未转义的括号配对。外层显式权重内仍可有需要转义的括号。
  for (const { 0: token, index } of text.matchAll(/(?<!\\)[()]|:/g)) {
    if (token === '(') {
      openings.push(index);
    } else if (token === ':') {
      lastColon = index;
    } else {
      const opening = openings.pop();
      if (opening !== undefined && lastColon > opening + 1 && weight.test(text.slice(lastColon + 1, index))) {
        weightedParentheses.add(opening);
        weightedParentheses.add(index);
      }
    }
  }

  return text.replace(/(?<!\\)[()]/g, (token, index) => weightedParentheses.has(index) ? token : `\\${token}`);
}

function escapeSceneParentheses(workflow) {
  if (!Array.isArray(workflow.nodes)) return workflow;
  const nodes = workflow.nodes.map(node => {
    if (node.title !== '画面描述' || !Array.isArray(node.widgets_values)) return node;
    const widgets = node.widgets_values.map(value => typeof value === 'string' ? escapeLiteralParentheses(value) : value);
    return { ...node, widgets_values: widgets };
  });
  return { ...workflow, nodes };
}

// 提交路径仅读取当前服务最近一次连接时选定的模型。
function resolveDefaultUnet(workflow, mode, base) {
  const selected = defaultModels?.url === base ? defaultModels[mode] : null;
  if (!selected) return workflow;
  const loaders = workflow.nodes.filter(node => node.type === 'UNETLoader');
  const [loader] = loaders;
  const current = loader?.widgets_values?.[0];
  if (loaders.length !== 1 || selected === current || !usesDefaultAnimaModel(mode, current)) return workflow;
  // 只替换本次提交的节点，保证 API 请求与图片内的工作流快照一致。
  const updated = { ...loader, widgets_values: [selected, ...loader.widgets_values.slice(1)] };
  return { ...workflow, nodes: workflow.nodes.map(node => node === loader ? updated : node) };
}

export async function submitWorkflow(guiWorkflow, onProgress, generation = guiWorkflow.extra?.linsheGeneration, { signal, onPreview, onApiPrompt, base = getBase(), wfMode, scene } = {}) {
  signal?.throwIfAborted();
  const isSavedApiPrompt = isApiWorkflow(guiWorkflow);
  let workflow = isSavedApiPrompt ? guiWorkflow : escapeSceneParentheses(guiWorkflow);
  if (!isSavedApiPrompt && (wfMode === 'base' || wfMode === 'turbo')) {
    workflow = resolveDefaultUnet(workflow, wfMode, base);
  }
  const apiPrompt = isSavedApiPrompt ? workflow : guiToApi(workflow);
  onApiPrompt?.(apiPrompt);
  const result = await withImageGpu(async () => {
    await prepareImageGpu(base, scene ?? generation?.scene, signal);
    return submitWorkflowWithGpu(workflow, onProgress, generation, apiPrompt, signal, onPreview, base);
  });
  signal?.throwIfAborted();
  const snapshot = {
    prompt: apiPrompt,
    ...(Array.isArray(workflow.nodes) ? { workflow } : {}),
    ...(generation ? { generation } : {}),
  };
  for (const image of result.images || []) {
    const match = image.base64?.match(/^(data:image\/png;base64,)([\s\S]+)$/);
    if (match) image.base64 = match[1] + attachPngWorkflow(Buffer.from(match[2], 'base64'), snapshot).toString('base64');
  }
  return result;
}

// 保留底层异常供排查，用户只看到可操作的提示。提交的 400 由工作流校验单独解析。
async function fetchComfy(url, options, { workflow = false, image = false } = {}) {
  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      const message = workflow && response.status === 400
        ? formatComfyUIError(await response.text(), response.status)
        : image && response.status === 404
          ? 'ComfyUI 找不到生成的图片（HTTP 404）。请检查输出文件是否还在。'
          : comfyHttpMessage(response.status);
      throw Object.assign(new Error(message), { status: response.status });
    }
    if (response.headers?.get('content-type')?.includes('text/html')) throw new Error(COMFY_INVALID_RESPONSE);
    return image ? await response.arrayBuffer() : await response.json();
  } catch (error) {
    if (error instanceof SyntaxError) throw new Error(COMFY_INVALID_RESPONSE, { cause: error });
    if (error.status) throw error;
    const message = comfyConnectionMessage(error, url);
    if (!message) throw error;
    throw Object.assign(new Error(message, { cause: error }), { comfyTransport: true });
  }
}

async function cancelComfyPrompt(base, promptId) {
  if (!promptId) return;
  const signal = AbortSignal.timeout(5000);
  try {
    const response = await fetch(`${base}/api/jobs/${encodeURIComponent(promptId)}/cancel`, { method: 'POST', signal });
    if (response.ok) return;
    if (![404, 405].includes(response.status)) throw new Error(`HTTP ${response.status}`);
    // Older servers can safely dequeue by ID. Their interrupt endpoint may stop an unrelated job.
    const queue = await fetch(`${base}/api/queue`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ delete: [promptId] }), signal,
    });
    if (!queue.ok) throw new Error(`HTTP ${queue.status}`);
  } catch (error) {
    console.warn('[comfyClient] Could not cancel prompt', promptId, error.name);
  }
}

async function submitWorkflowWithGpu(guiWorkflow, onProgress, generation, apiPrompt, signal, onPreview, base = getBase()) {
  signal?.throwIfAborted();
  const clientId = `agent-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  // 原图重生直接提交保存的 API 图，避免 API→GUI→API 丢失自定义节点参数。

  const body = {
    client_id: clientId,
    prompt: apiPrompt,
    extra_data: {
      ...(onPreview && { preview_method: 'auto' }),
      extra_pnginfo: { ...(Array.isArray(guiWorkflow.nodes) ? { workflow: guiWorkflow } : {}), ...(generation ? { linshe_generation: generation } : {}) },
    },
  };

  // Once submitted, keep the response long enough to obtain the job ID for cancellation.
  const data = await fetchComfy(`${base}/api/prompt`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }, { workflow: true });

  if (data.error) {
    const msg = typeof data.error === 'string' ? data.error : JSON.stringify(data.error);
    throw new Error(msg);
  }

  const promptId = data.prompt_id;
  try {
    signal?.throwIfAborted();
    onProgress?.({ phase: 'submitted', promptId });
    // 优先走 WebSocket 实时进度，失败则回退到轮询
    try {
      return await wsProgressAndDownload(clientId, promptId, onProgress, { base, signal, onPreview });
    } catch (err) {
      signal?.throwIfAborted();
      if (err?.name === 'AbortError') throw err;
      console.warn(`[comfyClient] WebSocket failed (${err.message}), falling back to polling`);
      return await pollAndDownload(promptId, onProgress, { base, signal });
    }
  } catch (err) {
    if (signal && (signal.aborted || err?.name !== 'AbortError')) await cancelComfyPrompt(base, promptId);
    throw err;
  }
}

// ── WebSocket 实时进度 + 结果监听 ──

function comfyInterrupted() {
  return new DOMException('ComfyUI 已中断图像生成', 'AbortError');
}

function assertHistoryNotInterrupted(status) {
  if (status?.messages?.some(([kind]) => kind === 'execution_interrupted')) throw comfyInterrupted();
}

function previewDataUrl(frame, promptId, ownSampler) {
  if (!Buffer.isBuffer(frame) || frame.length < 12 || frame.length > 512 * 1024) return null;
  const kind = frame.readUInt32BE(0);
  let offset = 8;
  let mime;
  if (kind === 1 && ownSampler) {
    const format = frame.readUInt32BE(4);
    mime = format === 1 ? 'image/jpeg' : format === 2 ? 'image/png' : null;
  } else if (kind === 4) {
    const size = frame.readUInt32BE(4);
    if (size > 8192 || size + 12 > frame.length) return null;
    offset += size;
    const metadata = JSON.parse(frame.toString('utf8', 8, offset));
    if (metadata.prompt_id !== promptId) return null;
    mime = metadata.image_type;
  }
  const jpeg = mime === 'image/jpeg' && frame.readUInt16BE(offset) === 0xffd8;
  const png = mime === 'image/png' && frame.readUInt32BE(offset) === 0x89504e47;
  return jpeg || png ? `data:${mime};base64,${frame.toString('base64', offset)}` : null;
}

export function wsProgressAndDownload(clientId, promptId, onProgress, { base = getBase(), signal, onPreview } = {}) {
  signal?.throwIfAborted();
  const wsUrl = `${base.replace(/^http/, 'ws')}/ws?clientId=${encodeURIComponent(clientId)}`;
  const wsOpts = config.comfyui.tlsVerify !== false ? {} : { rejectUnauthorized: false };
  const ws = new WebSocket(wsUrl, wsOpts);

  return new Promise((resolve, reject) => {
    const timeoutMs = EXECUTION_TIMEOUT_MS;
    let settled = false;
    let done = false;
    let started = false;
    let ownSampler = false;
    let lastPreview = 0;
    let lastActivity = Date.now();

    function settle(result) {
      if (settled) return;
      settled = true;
      clearTimeout(timeout);
      clearInterval(heartbeat);
      signal?.removeEventListener('abort', abort);
      if (ws.readyState === WebSocket.OPEN || ws.readyState === WebSocket.CONNECTING) {
        ws.close();
      }
      if (Object.hasOwn(result, 'error')) reject(result.error instanceof Error ? result.error : new Error(String(result.error)));
      else resolve(result.value);
    }

    const timeout = setTimeout(() => {
      settle({ error: `ComfyUI execution timeout (${timeoutMs / 1000}s) for prompt ${promptId}` });
    }, timeoutMs);

    // 活动心跳检测：120s 无任何消息 → 认为 WS 通道断开，触发上层重试
    //     大图采样可能长时间不发 progress，放宽到 120s 避免误判
    const heartbeat = setInterval(() => {
      if (Date.now() - lastActivity > 120_000 && !done) {
        settle({ error: `ComfyUI progress stalled (${Math.round((Date.now() - lastActivity) / 1000)}s no update)` });
      }
    }, 10_000);
    const abort = () => settle({ error: signal.reason });
    signal?.addEventListener('abort', abort, { once: true });

    // ── 收到 node:null → 立即结算（不等 WebSocket close）──
    async function onExecutionComplete() {
      if (settled || done) return;
      done = true;
      // 通知调用方 ComfyUI 执行完毕（此时还没下载图片）
      if (onProgress) {
        onProgress({ phase: 'executed', promptId });
      }
      // 等 100ms 让 ComfyUI 更新 history（downloadImagesFromHistory 自带重试兜底慢写盘）
      try {
        await sleep(100, undefined, { signal });
        const images = await downloadImagesFromHistory(promptId, 3, { base, signal });
        if (settled) return;
        if (onProgress) {
          onProgress({ phase: 'done', promptId, imageCount: images.length, progress: 1 });
        }
        settle({ value: { images, promptId } });
      } catch (err) {
        settle({ error: err });
      }
    }

    ws.on('open', () => {
      // 连接成功即可，无需日志；进度通过 message 事件转发给调用方
    });

    ws.on('message', (raw, isBinary) => {
      try {
        if (isBinary) {
          if (!onPreview || settled || done || Date.now() - lastPreview < 250) return;
          const preview = previewDataUrl(raw, promptId, ownSampler);
          if (preview) {
            lastActivity = lastPreview = Date.now();
            onPreview(preview);
          }
          return;
        }
        const msg = JSON.parse(raw.toString());
        if (msg.data?.prompt_id && ['executing', 'progress'].includes(msg.type)) ownSampler = msg.data.prompt_id === promptId;
        // ComfyUI can broadcast execution events to more than one client. Never
        // attribute another prompt's progress, completion or error to this job.
        if (settled || (msg.data?.prompt_id && msg.data.prompt_id !== promptId)) return;
        lastActivity = Date.now();
        if (done) return;

        if (msg.type === 'progress') {
          const { value, max } = msg.data;
          const pct = max > 0 ? value / max : 0;
          if (onProgress) {
            onProgress({
              phase: 'sampling',
              progress: pct,
              step: value,
              totalSteps: max,
              promptId,
            });
          }
          // progress sent to frontend via onProgress callback, no console spam needed
        } else if (msg.type === 'executing') {
          const node = msg.data?.node;
          if (node != null) {
            if (!started) {
              started = true;
              // 首次收到 executing → ComfyUI 开始处理本 prompt，用于计时细分
              if (onProgress) onProgress({ phase: 'started', promptId });
            }
            if (onProgress) onProgress({ phase: 'executing', node, promptId });
          } else if (!done) {
            // node === null → 全部执行完毕，立即结算
            onExecutionComplete();
          }
        } else if (msg.type === 'execution_success') {
          void onExecutionComplete();
        } else if (msg.type === 'execution_interrupted' && msg.data?.prompt_id === promptId) {
          settle({ error: comfyInterrupted() });
        } else if (msg.type === 'execution_error') {
          const errMsg = msg.data?.exception_message || msg.data?.traceback || 'Unknown execution error';
          settle({ error: `ComfyUI execution error: ${errMsg}` });
        }
      } catch {
        // 忽略未知消息格式
      }
    });

    ws.on('close', () => {
      if (!settled && !done) {
        // WebSocket 在收到完成信号前异常关闭 → 走兜底
        console.warn(`[comfyClient] WS closed before completion, checking history as fallback`);
        (async () => {
          try {
            const images = await downloadImagesFromHistory(promptId, 5, { base, signal });
            if (settled || done) return;
            if (images.length > 0) {
              if (onProgress) onProgress({ phase: 'done', promptId, imageCount: images.length, progress: 1 });
              settle({ value: { images, promptId } });
            } else {
              settle({ error: 'WebSocket closed before execution — no images in history' });
            }
          } catch (err) {
            settle({ error: err });
          }
        })();
      }
      // done=true → onExecutionComplete 已在处理中，close 无事可做
    });

    ws.on('error', (err) => {
      if (!settled && !done) {
        settle({ error: `WebSocket error: ${err.message}` });
      }
    });
  });
}

// ── 从 history 下载生成的图片（含重试，处理 ComfyUI 写盘延迟）──

async function downloadOutputs(outputs, base, signal) {
  const images = [];
  let downloadError;
  for (const output of Object.values(outputs || {})) {
    for (const img of output.images || []) {
      try {
        const base64 = await downloadImageAsBase64(img.filename, img.subfolder || '', img.type || 'output', { base, signal });
        images.push({ base64, filename: img.filename });
      } catch (err) {
        signal?.throwIfAborted();
        downloadError = err;
        console.error('[comfyClient] 下载图片失败', img.filename, err.message);
      }
    }
  }
  // 部分成功时继续交付可用图片。全部失败时，保留下载阶段的具体原因。
  if (!images.length && downloadError) throw downloadError;
  return images;
}

async function downloadImagesFromHistory(promptId, retries = 3, { base = getBase(), signal } = {}) {
  let lastErr;
  for (let attempt = 0; attempt < retries; attempt++) {
    try {
      const data = await fetchComfy(`${base}/history/${promptId}`, { signal });

      if (data[promptId]) {
        const entry = data[promptId];
        assertHistoryNotInterrupted(entry.status);
        const images = await downloadOutputs(entry.outputs, base, signal);
        if (images.length) return images;
        // outputs 存在但没有 image 数据——可能是 ComfyUI 还在写盘
        lastErr = new Error('History entry exists but no images ready');
      } else {
        lastErr = new Error(`No history entry for ${promptId}`);
      }
    } catch (err) {
      signal?.throwIfAborted();
      if (err?.name === 'AbortError') throw err;
      lastErr = err;
    }

    if (attempt < retries - 1) {
      const waitMs = 1000 * (attempt + 1);
      console.log(`[comfyClient] History retry ${attempt + 1}/${retries} in ${waitMs}ms...`);
      await sleep(waitMs, undefined, { signal });
    }
  }

  throw lastErr || new Error(`Failed to download images for ${promptId}`);
}

// ── 轮询兜底（WebSocket 不可用时）──

// Reattach a persisted game-art job after a process restart before submitting another workflow.
export async function resumeComfyWorkflow(promptId, onProgress, { signal } = {}) {
  if (!/^[a-f0-9-]{36}$/i.test(promptId)) return null;
  const base = getBase();
  const getJson = route => fetchComfy(base + route, { signal });
  // Read the queue first: a job can move from there to history, never the other way around.
  const queue = await getJson('/queue');
  const queued = [...(queue.queue_running || []), ...(queue.queue_pending || [])].some(item => item[1] === promptId);
  if (!queued) {
    const entry = (await getJson('/history/' + promptId))[promptId];
    assertHistoryNotInterrupted(entry?.status);
    if (!entry || entry.status?.status_str === 'error') return null;
  }
  return pollAndDownload(promptId, onProgress, { base, signal });
}

async function pollAndDownload(promptId, onProgress, { base, signal }) {
  console.warn('[comfyClient] Using polling fallback — progress will be rough');
  const maxRetries = EXECUTION_TIMEOUT_MS / 1000, interval = 1000;

  for (let i = 0; i < maxRetries; i++) {
    const data = await fetchComfy(`${base}/history/${promptId}`, { signal });

    if (data[promptId]) {
      const entry = data[promptId];
      const status = entry.status || {};
      assertHistoryNotInterrupted(status);
      if (status.status_str === 'error') {
        const detail = status.messages?.find(([kind]) => kind === 'execution_error')?.[1];
        throw new Error(`ComfyUI execution error: ${detail?.exception_message || 'unknown error'}`);
      }

      if (status.completed === false) {
        if (onProgress && i % 10 === 0) {
          // 轮询模式：用时间估算进度（粗糙）
          onProgress({ phase: 'sampling', progress: Math.min(0.95, i / maxRetries), estimated: true, step: i, max: maxRetries, promptId });
        }
        await sleep(interval, undefined, { signal });
        continue;
      }

      const images = await downloadOutputs(entry.outputs, base, signal);

      if (onProgress) {
        onProgress({ phase: 'done', promptId, imageCount: images.length, progress: 1 });
      }
      return { images, promptId };
    }

    if (onProgress && i % 5 === 0) {
      onProgress({ phase: 'waiting', step: i, max: maxRetries, promptId });
    }
    await sleep(interval, undefined, { signal });
  }

  throw new Error('等待 ComfyUI 返回图片超时。请先查看任务队列，确认是否仍在生成。');
}

export async function downloadImageAsBase64(filename, subfolder = '', type = 'output', { base = getBase(), signal } = {}) {
  const params = new URLSearchParams({ filename, type });
  if (subfolder) params.set('subfolder', subfolder);
  const url = `${base}/view?${params}`;
  const buffer = Buffer.from(await fetchComfy(url, { signal }, { image: true }));
  const ext = path.extname(filename).slice(1) || 'png';
  return `data:image/${ext};base64,${buffer.toString('base64')}`;
}

/**
 * 上传图片到 ComfyUI input 目录（供 LoadImage 节点引用）
 * @returns {Promise<string>} ComfyUI 实际保存的文件名
 */
export async function uploadImage(buffer, filename, { base = getBase(), signal, overwrite = true, contentType } = {}) {
  const form = new FormData();
  form.append('image', new Blob([buffer], { type: contentType }), filename);
  form.append('type', 'input');
  form.append('overwrite', String(overwrite));
  const data = await fetchComfy(`${base}/upload/image`, { method: 'POST', body: form, signal });
  if (!overwrite && (data.type !== 'input' || data.subfolder !== '' || typeof data.name !== 'string'
    || !/^[a-zA-Z0-9][a-zA-Z0-9_. ()-]{0,180}\.png$/.test(data.name))) {
    throw new Error('ComfyUI 上传图片返回了无效的文件名或目录');
  }
  return data.name || filename;
}

export function findLatestImageInFolder(folderPath, subfolder = 'bot') {
  const dir = path.join(folderPath, subfolder);
  if (!fs.existsSync(dir)) return null;
  const files = fs.readdirSync(dir)
    .filter(f => /\.(png|jpg|jpeg|webp)$/i.test(f))
    .map(f => ({ name: f, path: path.join(dir, f), mtime: fs.statSync(path.join(dir, f)).mtime }))
    .sort((a, b) => b.mtime - a.mtime);
  return files.length > 0 ? files[0] : null;
}


/**
 * 重启 ComfyUI 客户端连接（URL/TLS 变更后调用）。
 * 清除缓存和轮询定时器，立即以新地址重新拉取 object_info。
 */
export function restartComfyClient() {
  objectInfoRequest = null;
  objectInfoCache = null;
  defaultModels = null;
  widgetSlotMap = null;
  ensureComfyObjectInfo();
}
