import fs from 'node:fs/promises';
import { createReadStream, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { photoStudioDimensions } from './photoStudioWorkflow.js';
import { PRO_WORKFLOW, resolveCustomWorkflowPath } from './workflowTemplates.js';
import { selectAnimaModel, usesDefaultAnimaModel } from './animaModels.js';
import { apiToGui } from './comfyClient.js';
import { isPhotoStudioRig } from '../shared/photoStudioRig.js';
import { isLoopbackUrl } from './imageServiceHealth.js';

export const POSE_3D_ID = 'pose-3d';
export const POSE_3D_MODEL = 'anima_3dpose_6200.safetensors';
export const POSE_3D_DIRECTORY = fileURLToPath(new URL('../../data/photo-studio-pose3d/', import.meta.url));
const modelUrl = `https://huggingface.co/toyxyz/Anima_ControlNet-LLLite/blob/main/${POSE_3D_MODEL}`;
const modelDirectory = 'ComfyUI/models/model_patches/';
const modelBytes = 51_133_576;
const modelSha256 = '97542346a658d23ca65368b568aa9aaf2486ccda8942612983aaffdc986cd495';
export const pose3DCapabilityResult = (error = null, needsPatch = false) => ({
  available: !error, error, ...(needsPatch && { modelUrl, modelDirectory }),
});
const maxPngBytes = 4 * 1024 * 1024;
const pngHeader = 'data:image/png;base64,';
const pngSignature = Buffer.from('89504e470d0a1a0a', 'hex');
const poseIds = new Set(['relaxed', 'wave', 'seated', 'arms-up', 'step']);
const viewIds = new Set(['front', 'three-quarter', 'side', 'back', 'high', 'low', 'custom']);
const jointNames = ['leftWrist', 'rightWrist', 'leftAnkle', 'rightAnkle'];

const bad = (message, status = 400) => Object.assign(new Error(message), { status });
const inRange = (value, min, max) => Number.isFinite(value) && value >= min && value <= max;
const tuple = (value, length, min, max) => Array.isArray(value) && value.length === length
  && Array.from(value).every(component => inRange(component, min, max));
const exactKeys = (value, keys) => value && typeof value === 'object' && !Array.isArray(value)
  && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));

// Version 1 keeps the original preset poles. Version 2 also saves the user's rig.
function validateState(state) {
  const keys = ['version', 'poseId', 'viewId', 'camera', 'joints', 'head'];
  if (state?.version === 2) keys.push('rig');
  if (!exactKeys(state, keys) || ![1, 2].includes(state.version)
    || !poseIds.has(state.poseId) || !viewIds.has(state.viewId)) throw bad('3D 姿势状态或预设无效');
  if (state.version === 2 && !isPhotoStudioRig(state.rig)) throw bad('3D 骨盆、上身或膝肘角度无效');
  const { camera, joints, head } = state;
  if (!exactKeys(camera, ['position', 'target', 'zoom']) || !tuple(camera.position, 3, -12, 12)
    || !tuple(camera.target, 3, -5, 5) || !inRange(camera.zoom, 0.45, 4)) throw bad('3D 相机参数无效');
  const offset = camera.position.map((value, index) => value - camera.target[index]);
  const distance = Math.hypot(...offset);
  const elevation = Math.asin(offset[1] / distance);
  if (!inRange(distance, 0.4, 8) || Math.hypot(camera.target[0], camera.target[1] - 0.92, camera.target[2]) > 3.000001
    || !inRange(elevation, -68 * Math.PI / 180 - 1e-6, 80 * Math.PI / 180 + 1e-6)) throw bad('3D 相机超出可用范围');
  if (!tuple(head, 2, -1.25, 1.25) || Math.abs(head[1]) > 0.76 || !exactKeys(joints, jointNames)
    || jointNames.some(key => !tuple(joints[key], 3, -3, 3) || joints[key][1] < (key.endsWith('Ankle') ? 0.08 : 0))) {
    throw bad('3D 关节或头部参数无效');
  }
  return structuredClone(state);
}

export function validatePose3DInput(input) {
  if (input.secondCharacterId != null && input.secondCharacterId !== '') throw bad('3D 摄影棚仅支持单人拍摄');
  const pose = input.pose3d;
  if (!pose || typeof pose !== 'object' || Array.isArray(pose)) throw bad('缺少有效的 3D 拍摄参数');
  const { state, controlImage, posePrompt, strength, width, height } = pose;
  try { photoStudioDimensions(width, height); }
  catch (error) { throw bad(error.message); }
  if ((input.width != null && input.width !== width) || (input.height != null && input.height !== height)) {
    throw bad('3D 控制图尺寸必须与拍摄尺寸一致');
  }
  if (typeof posePrompt !== 'string' || !posePrompt.trim() || posePrompt.length > 1000 || /[\x00-\x1f\x7f\u2028\u2029]/u.test(posePrompt)) {
    throw bad('3D 姿势提示词必须为 1–1000 字的单行文本');
  }
  if (strength !== 1) throw bad('当前 3D 姿势控制强度须为 1');
  if (typeof controlImage !== 'string' || !controlImage.startsWith(pngHeader)) throw bad('请提交 PNG 格式的 3D 控制图');
  if (controlImage.length - pngHeader.length > Math.ceil(maxPngBytes / 3) * 4) throw bad('3D 控制图最多 4 MiB', 413);
  return { state: validateState(state), controlImage, posePrompt: posePrompt.trim(), strength, width, height };
}

function checkPngChunks(bytes) {
  for (let offset = pngSignature.length; offset + 12 <= bytes.length;) {
    const length = bytes.readUInt32BE(offset);
    const type = bytes.toString('ascii', offset + 4, offset + 8);
    offset += length + 12;
    if (offset > bytes.length || ['acTL', 'fcTL', 'fdAT'].includes(type)) break;
    if (type === 'IEND') {
      if (length === 0 && offset === bytes.length) return;
      break;
    }
  }
  throw bad('3D 控制图必须是完整的单帧 PNG');
}

export async function normalizePose3DControl({ controlImage, width, height }) {
  const encoded = controlImage.slice(pngHeader.length);
  const bytes = Buffer.from(encoded, 'base64');
  if (bytes.length > maxPngBytes) throw bad('3D 控制图最多 4 MiB', 413);
  if (!bytes.subarray(0, pngSignature.length).equals(pngSignature) || bytes.toString('base64') !== encoded) {
    throw bad('3D 控制图的 PNG 或 Base64 数据无效');
  }
  checkPngChunks(bytes);
  const image = sharp(bytes, { failOn: 'warning', limitInputPixels: width * height });
  let metadata;
  try { metadata = await image.metadata(); }
  catch { throw bad('无法读取 3D 控制图，或图片超出拍摄尺寸'); }
  if (metadata.format !== 'png' || metadata.width !== width || metadata.height !== height || (metadata.pages ?? 1) !== 1) {
    throw bad('3D 控制图必须为与拍摄尺寸一致的单帧 PNG');
  }
  let png;
  try { png = await image.toColourspace('srgb').flatten({ background: '#000000' }).png().toBuffer(); }
  catch { throw bad('无法完整解码 3D 控制图'); }
  if (png.length > maxPngBytes) throw bad('规范化后的 3D 控制图最多 4 MiB', 413);
  return png;
}

export async function storePose3DControl(directory, png) {
  const filename = `linshe-pose3d-${createHash('sha256').update(png).digest('hex')}.png`;
  const target = path.join(directory, filename);
  try { await fs.access(target); return filename; }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
  await fs.mkdir(directory, { recursive: true });
  const temporary = path.join(directory, `${randomUUID()}.tmp`);
  try {
    await fs.writeFile(temporary, png, { flag: 'wx', mode: 0o600 });
    await fs.rename(temporary, target);
  } finally {
    await fs.rm(temporary, { force: true });
  }
  return filename;
}

export async function readPose3DControl(directory, filename) {
  if (!/^linshe-pose3d-[a-f0-9]{64}\.png$/.test(filename)) throw bad('3D 控制图记录无效', 500);
  try { return await fs.readFile(path.join(directory, filename)); }
  catch (error) {
    if (error.code !== 'ENOENT') throw error;
    throw bad('这次拍摄的 3D 控制图已找不到', 404);
  }
}

// 预检和实际拍摄都从采样器反查。只在采样器前插入控制，不重建用户的模型链。
function inspectWorkflow(workflow, dimensions) {
  if (!Array.isArray(workflow?.nodes) || !Array.isArray(workflow.links)) throw new Error('无法识别工作流格式');
  const { nodes, links } = workflow;
  const samplers = nodes.filter(node => node.type === 'KSampler' && !node.mode);
  if (samplers.length !== 1) throw new Error('需要能唯一确定一个启用的 KSampler');
  const [sampler] = samplers;
  const byId = new Map(nodes.map(node => [node.id, node]));
  const byLink = new Map(links.map(link => [link[0], link]));
  const upstream = (node, slot) => {
    const link = byLink.get(node.inputs?.[slot]?.link);
    if (link?.[3] !== node.id || link[4] !== slot) throw new Error(`${node.type} 的输入连线无效`);
    const source = byId.get(link[1]);
    if (!source || source.mode) throw new Error(`${node.type} 的上游节点缺失或已停用`);
    return { source, link };
  };
  const slot = sampler.inputs.findIndex(input => input.name === 'model');
  const { source, link } = upstream(sampler, slot);
  if (!['MODEL', '*'].includes(link[5]) || !source.outputs?.[link[2]]?.links?.includes(link[0])) {
    throw new Error('KSampler 的模型连线无效');
  }
  function trace(node, type, name) {
    const seen = new Set();
    while (true) {
      if (seen.has(node)) throw new Error(`${type} 连线存在循环`);
      seen.add(node);
      if (type === 'INT' && node.type !== 'Reroute') return node;
      const inputs = node.inputs ?? [];
      const slots = inputs.flatMap((input, index) =>
        input.link != null && (node.type === 'Reroute' || input.type === type || input.name === name) ? [index] : []);
      if (!slots.length) return node;
      if (slots.length > 1) throw new Error(`无法确定 ${node.type} 的 ${type} 输入`);
      node = upstream(node, slots[0]).source;
    }
  }
  const unet = trace(source, 'MODEL', 'model');
  if (unet.type !== 'UNETLoader') throw new Error('请将采样模型连接到加载 Anima Base 的 UNETLoader');
  const model = unet.widgets_values?.[0];
  if (!model || typeof model !== 'string') throw new Error('UNETLoader 未指定底模');
  if (selectAnimaModel('turbo', [model])) throw new Error(`3D 拍摄需要 Anima Base，当前选择了 Turbo（${model}）`);

  // 普通生图已按标题注入。这里依据实际连线兼容改名、转接点和直接填写宽高的空潜空间节点。
  const latentSlot = sampler.inputs.findIndex(input => input.name === 'latent_image');
  const latent = trace(upstream(sampler, latentSlot).source, 'LATENT', 'latent');
  const targets = ['width', 'height'].map((axis, index) => {
    const inputs = latent.inputs ?? [];
    const i = inputs.findIndex(input => input.name === axis);
    if (inputs[i]?.link != null) {
      const value = trace(upstream(latent, i).source, 'INT', 'value');
      if (value.type === 'PrimitiveInt' && value.widgets_values?.length) return [value, 0];
    } else {
      const widget = inputs[i]?.widget ? inputs.slice(0, i).filter(input => input.widget).length
        : ['EmptyLatentImage', 'EmptySD3LatentImage'].includes(latent.type) ? index : -1;
      if (widget >= 0 && Number.isFinite(latent.widgets_values?.[widget])) return [latent, widget];
    }
    const titled = nodes.filter(node => node.type === 'PrimitiveInt' && !node.mode &&
      node.title === ['图片的宽', '图片的长'][index] && node.widgets_values?.length);
    if (titled.length === 1) return [titled[0], 0];
    throw new Error(`无法设置画幅的${index ? '高度' : '宽度'}，请使用独立的整数节点或在空潜空间节点填写宽高`);
  });
  if (targets[0][0] === targets[1][0] && targets[0][1] === targets[1][1]) throw new Error('请为画幅宽高分别设置输入');
  if (dimensions) targets.forEach(([node, i], index) => { node.widgets_values[i] = index ? dimensions.height : dimensions.width; });
  return { sampler, slot, link, source, unet };
}

// Keep a single check for the configured server. Both the startup check and
// every batch/shot share its promise. Only rehash when the local files change.
let poseCheck;

function fileStamp(file) {
  try {
    const stat = statSync(file, { throwIfNoEntry: false });
    return stat?.isFile() ? `${stat.size}:${stat.mtimeMs}:${stat.ctimeMs}` : null;
  } catch {
    return null;
  }
}

export async function photoStudioPose3DCapability(base, { refresh = false } = {}) {
  base = String(base || '').replace(/\/+$/, '');
  const filename = resolveCustomWorkflowPath(PRO_WORKFLOW);
  if (poseCheck?.base === base && poseCheck.filename === filename) {
    if (poseCheck.pending) return poseCheck.pending;
    if (!refresh && [...poseCheck.files].every(([file, stamp]) => fileStamp(file) === stamp)) return poseCheck.result;
  }
  const check = { base, filename, files: new Map(filename ? [[filename, fileStamp(filename)]] : []) };
  poseCheck = check;
  check.pending = inspectPose3D(check, filename).catch(() => {
    // ComfyUI can still be starting when agent-core boots. Never cache a connection error.
    if (poseCheck === check) poseCheck = null;
    return pose3DCapabilityResult('无法读取 ComfyUI 节点与模型，请检查连接');
  });
  check.result = await check.pending;
  check.pending = null;
  if (check.retry && poseCheck === check) poseCheck = null;
  return check.result;
}

async function verifyLocalPatch({ base, files }, signal, model) {
  // The launcher may point at a different installation. Only use the running
  // loopback server's model folders, in ComfyUI search order, for read-only checks.
  if (!isLoopbackUrl(base)) return;
  let folders;
  try {
    const response = await fetch(`${base}/experiment/models`, { signal, redirect: 'error' });
    if (!response.ok) return;
    folders = (await response.json()).find(item => item.name === 'model_patches')?.folders;
  } catch { return; } // Older cores may only expose the loader's model list.
  if (!Array.isArray(folders)) return;
  for (const folder of folders) {
    if (typeof folder !== 'string' || !path.isAbsolute(folder) || /^[\\/]{2}/.test(folder)
      || path.basename(folder) !== 'model_patches') continue;
    const file = path.join(folder, model);
    const stamp = fileStamp(file);
    files.set(file, stamp);
    if (!stamp) continue; // Container paths may not exist on the host.
    const hash = createHash('sha256');
    let size = 0;
    for await (const chunk of createReadStream(file, { signal })) {
      size += chunk.length;
      if (size > modelBytes) break;
      hash.update(chunk);
    }
    if (size !== modelBytes || hash.digest('hex') !== modelSha256) {
      return `${model} 完整性校验失败，请重新下载`;
    }
    return;
  }
}

async function readComfy(check, route, signal) {
  try {
    const response = await fetch(check.base + route, { signal, redirect: 'error' });
    if (response.status === 404) return null;
    if (response.ok) return await response.json();
  } catch { /* 单个接口失败时保留其他检查结果，下一次请求重试。 */ }
  check.retry = true;
}

// 模型清单不依赖 Base 工作流或控制节点。旧核心缺少加载节点时尝试通用模型目录接口。
async function inspectPatch(check, loader, signal) {
  let names = loader?.input?.required?.name?.[0];
  if (!Array.isArray(names)) names = await readComfy(check, '/models/model_patches', signal);
  if (!Array.isArray(names)) {
    check.retry = true;
    return { error: '无法读取 ComfyUI 姿势模型清单，请检查连接或更新核心' };
  }
  const model = names.includes(POSE_3D_MODEL) ? POSE_3D_MODEL : names.find(name => {
    if (typeof name !== 'string') return false;
    const parts = name.split(/[\\/]/);
    return parts.pop() === POSE_3D_MODEL && parts.every(part => part && !['.', '..'].includes(part) && !part.includes(':'));
  });
  if (!model) return { error: `未找到 ${POSE_3D_MODEL}`, needsPatch: true };
  try {
    const error = await verifyLocalPatch(check, signal, model);
    return error ? { error, needsPatch: true } : { model };
  } catch {
    check.retry = true;
    return { error: '无法校验本地姿势模型，请检查文件读取权限后重试' };
  }
}

async function inspectPose3D(check, filename) {
  const signal = AbortSignal.timeout(5000);
  const types = ['AnimaLLLiteApply', 'ModelPatchLoader', 'UNETLoader', 'CLIPLoader', 'VAELoader'];
  const info = {};
  const requests = types.map(async type => {
    const data = await readComfy(check, `/object_info/${type}`, signal);
    info[type] = data === undefined ? undefined : data?.[type] ?? null;
    if (type === 'ModelPatchLoader') info.patch = await inspectPatch(check, info[type], signal);
  });
  const errors = [];
  let workflow, unet;
  if (!filename) errors.push(`缺少 Base 工作流 ${PRO_WORKFLOW}`);
  else {
    try {
      workflow = apiToGui(JSON.parse(readFileSync(filename, 'utf8')));
      ({ unet } = inspectWorkflow(workflow));
    } catch (error) {
      errors.push(`Base 工作流无法用于 3D 拍摄：${error.message}`);
    }
  }

  await Promise.all(requests);
  const { patch } = info;
  if (patch.error) errors.unshift(patch.error);
  const native = node => node?.python_module === 'comfy_extras.nodes_model_patch';
  const apply = info.AnimaLLLiteApply;
  const loader = info.ModelPatchLoader;
  const sockets = { model: 'MODEL', model_patch: 'MODEL_PATCH', image: 'IMAGE', strength: 'FLOAT', start_percent: 'FLOAT', end_percent: 'FLOAT' };
  if (apply === undefined || loader === undefined) {
    errors.push('无法读取 ComfyUI 姿势控制节点，请检查连接');
  } else if (!native(apply) || !native(loader) || apply.output?.[0] !== 'MODEL' || loader.output?.[0] !== 'MODEL_PATCH'
    || !Object.entries(sockets).every(([key, type]) => apply.input?.required?.[key]?.[0] === type)
    || !Array.isArray(loader.input?.required?.name?.[0])) {
    errors.push('请更新 ComfyUI 核心，直到原生 AnimaLLLiteApply 和 ModelPatchLoader 可用');
  }

  if (unet) {
    const missing = new Set();
    const inputs = { UNETLoader: 'unet_name', CLIPLoader: 'clip_name', VAELoader: 'vae_name' };
    for (const node of workflow.nodes) {
      if (node.mode || !Object.hasOwn(inputs, node.type)) continue;
      if (node.type === 'UNETLoader' ? node !== unet : !node.outputs?.some(output => output.links?.length)) continue;
      const name = node.widgets_values?.[0];
      const names = info[node.type]?.input?.required?.[inputs[node.type]]?.[0];
      if (!Array.isArray(names)) {
        errors.push(`无法读取 ComfyUI 的 ${node.type} 模型清单`);
        continue;
      }
      if (node === unet && usesDefaultAnimaModel('base', name) && selectAnimaModel('base', names)
        && workflow.nodes.filter(item => item.type === 'UNETLoader').length === 1) continue;
      if (name && !names.includes(name)) missing.add(name);
    }
    if (missing.size) errors.push(`ComfyUI 缺少 Base 工作流模型：${[...missing].join('、')}`);
  }
  return {
    ...pose3DCapabilityResult(errors.join('。') || null, patch.needsPatch),
    ...(patch.model && { model: patch.model }),
  };
}

export function applyPose3DWorkflow(workflow, { image, strength, model = POSE_3D_MODEL, width, height }) {
  const dimensions = width != null && height != null ? photoStudioDimensions(width, height) : null;
  const { sampler, slot, link, source } = inspectWorkflow(workflow, dimensions);
  let nodeId = Math.max(workflow.last_node_id || 0, ...workflow.nodes.map(node => node.id));
  let linkId = Math.max(workflow.last_link_id || 0, ...workflow.links.map(value => value[0]));
  const node = (type, inputs, output, widgets_values, x, y) => {
    const result = {
      id: ++nodeId, type, inputs, outputs: [{ name: output, type: output, links: [] }], widgets_values,
      pos: [x, y], size: [340, 220], flags: {}, mode: 0, order: sampler.order,
      properties: { 'Node name for S&R': type },
    };
    workflow.nodes.push(result);
    return result;
  };
  const widget = (name, type) => ({ name, type, widget: { name }, link: null });
  const socket = (name, type) => ({ name, type, link: null });
  const [x, y] = Array.isArray(sampler.pos) ? sampler.pos : [0, 0];
  const loadImage = node('LoadImage', [widget('image', 'COMBO')], 'IMAGE', [image], x - 820, y + 650);
  loadImage.outputs.push({ name: 'MASK', type: 'MASK', links: [] });
  const loadPatch = node('ModelPatchLoader', [widget('name', 'COMBO')], 'MODEL_PATCH', [model], x - 820, y + 400);
  const apply = node('AnimaLLLiteApply', [socket('model', 'MODEL'), socket('model_patch', 'MODEL_PATCH'), socket('image', 'IMAGE'),
    widget('strength', 'FLOAT'), widget('start_percent', 'FLOAT'), widget('end_percent', 'FLOAT')],
  'MODEL', [strength, 0, 1], x - 410, y + 400);

  const connect = (from, outputIndex, to, inputIndex) => {
    const output = from.outputs[outputIndex];
    const id = ++linkId;
    output.links.push(id);
    to.inputs[inputIndex].link = id;
    workflow.links.push([id, from.id, outputIndex, to.id, inputIndex, to.inputs[inputIndex].type]);
  };
  source.outputs[link[2]].links = source.outputs[link[2]].links.filter(id => id !== link[0]);
  workflow.links = workflow.links.filter(value => value !== link);
  connect(source, link[2], apply, 0);
  connect(loadPatch, 0, apply, 1);
  connect(loadImage, 0, apply, 2);
  connect(apply, 0, sampler, slot);
  workflow.last_node_id = nodeId;
  workflow.last_link_id = linkId;

  // Saved-image LoRA recomposition must reconnect upstream of the pose patch.
  const generation = workflow.extra?.linsheGeneration;
  if (Array.isArray(generation?.modelTargets)) {
    generation.modelTargets = generation.modelTargets.map(([id, name]) =>
      id === String(sampler.id) && name === 'model' ? [String(apply.id), 'model'] : [id, name]);
  }
  return workflow;
}
