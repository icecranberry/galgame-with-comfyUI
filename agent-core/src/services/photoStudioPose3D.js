import fs from 'node:fs/promises';
import { createReadStream, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { photoStudioDimensions } from './photoStudioWorkflow.js';
import { PRO_WORKFLOW, resolveCustomWorkflowPath } from './workflowTemplates.js';
import { selectAnimaModel, usesDefaultAnimaModel } from './animaModels.js';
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

const baseNodeTypes = new Set([
  'Reroute', 'CLIPTextEncode', 'StringConcatenate', 'PrimitiveInt', 'VAEDecode', 'KSampler',
  'PreviewImage', 'SaveImage', 'PrimitiveString', 'EmptyLatentImage', 'VAELoader', 'CLIPLoader', 'UNETLoader',
]);

function findOne(workflow, type) {
  const nodes = workflow.nodes.filter(node => node.type === type);
  if (nodes.length !== 1) throw new Error(`Base 工作流需要一个 ${type} 节点`);
  return nodes[0];
}

function modelLink(workflow) {
  const sampler = findOne(workflow, 'KSampler');
  const slot = sampler.inputs.findIndex(input => input.name === 'model' && input.type === 'MODEL');
  const link = workflow.links.find(value => value[3] === sampler.id && value[4] === slot && value[5] === 'MODEL');
  const source = link && workflow.nodes.find(node => node.id === link[1]);
  if (!source?.outputs?.[link[2]]?.links?.includes(link[0]) || sampler.inputs[slot].link !== link[0]) {
    throw new Error('Base 工作流的采样模型连线无效');
  }
  return { sampler, slot, link, source };
}

function baseModels(workflow) {
  if (!Array.isArray(workflow.nodes) || !Array.isArray(workflow.links)
    || workflow.nodes.some(node => !baseNodeTypes.has(node.type) || (node.mode ?? 0) !== 0)) {
    throw new Error('Base 工作流必须使用拍摄所需的原生节点');
  }
  const models = Object.fromEntries(['UNETLoader', 'CLIPLoader', 'VAELoader'].map(type => {
    const name = findOne(workflow, type).widgets_values?.[0];
    if (typeof name !== 'string' || !name.endsWith('.safetensors')) throw new Error(`Base 工作流的 ${type} 模型无效`);
    return [type, name];
  }));
  if (!selectAnimaModel('base', [models.UNETLoader]) || modelLink(workflow).source.type !== 'UNETLoader'
    || !['图片的宽', '图片的长'].every(title => workflow.nodes.some(node => node.type === 'PrimitiveInt' && node.title === title))) {
    throw new Error('Base 工作流必须使用 Anima Base 1.0 BF16 或 Bedovyy INT8 和标准画幅节点');
  }
  return models;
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
  if (!filename) {
    poseCheck = null;
    return pose3DCapabilityResult(`缺少 Base 工作流 ${PRO_WORKFLOW}`);
  }
  if (poseCheck?.base === base) {
    if (poseCheck.pending) return poseCheck.pending;
    if (!refresh && [...poseCheck.files].every(([file, stamp]) => fileStamp(file) === stamp)) return poseCheck.result;
  }
  const check = { base, files: new Map([[filename, fileStamp(filename)]]) };
  poseCheck = check;
  check.pending = inspectPose3D(check, filename).catch(() => {
    // ComfyUI can still be starting when agent-core boots. Never cache a connection error.
    if (poseCheck === check) poseCheck = null;
    return pose3DCapabilityResult('无法读取 ComfyUI 节点与模型，请检查连接');
  });
  check.result = await check.pending;
  check.pending = null;
  return check.result;
}

async function verifyLocalPatch({ base, files }, signal) {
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
    const file = path.join(folder, POSE_3D_MODEL);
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
      return pose3DCapabilityResult(`${POSE_3D_MODEL} 完整性校验失败，请重新下载`, true);
    }
    return;
  }
}

async function inspectPose3D(check, filename) {
  let models;
  try { models = baseModels(JSON.parse(readFileSync(filename, 'utf8'))); }
  catch (error) { return pose3DCapabilityResult(`Base 工作流无法用于 3D 拍摄：${error.message}`); }

  const types = ['AnimaLLLiteApply', 'ModelPatchLoader', 'UNETLoader', 'CLIPLoader', 'VAELoader'];
  const signal = AbortSignal.timeout(5000);
  const entries = await Promise.all(types.map(async type => {
    const response = await fetch(`${check.base}/object_info/${type}`, { signal });
    if (response.status === 404) return [type, null];
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return [type, (await response.json())[type]];
  }));
  const info = Object.fromEntries(entries);

  const native = node => node?.python_module === 'comfy_extras.nodes_model_patch';
  const offers = (node, input, value) => node?.input?.required?.[input]?.[0]?.includes?.(value) === true;
  const apply = info.AnimaLLLiteApply;
  const loader = info.ModelPatchLoader;
  const sockets = { model: 'MODEL', model_patch: 'MODEL_PATCH', image: 'IMAGE', strength: 'FLOAT', start_percent: 'FLOAT', end_percent: 'FLOAT' };
  if (!native(apply) || !native(loader) || apply.output?.[0] !== 'MODEL' || loader.output?.[0] !== 'MODEL_PATCH'
    || !Object.entries(sockets).every(([key, type]) => apply.input?.required?.[key]?.[0] === type)
    || !Array.isArray(loader.input?.required?.name?.[0])) {
    return pose3DCapabilityResult('请更新 ComfyUI 核心，直到原生 AnimaLLLiteApply 和 ModelPatchLoader 可用');
  }
  if (!offers(loader, 'name', POSE_3D_MODEL)) {
    return pose3DCapabilityResult(`未找到 ${POSE_3D_MODEL}`, true);
  }
  const inputs = { UNETLoader: 'unet_name', CLIPLoader: 'clip_name', VAELoader: 'vae_name' };
  if (usesDefaultAnimaModel('base', models.UNETLoader)) {
    models.UNETLoader = selectAnimaModel('base', info.UNETLoader?.input?.required?.unet_name?.[0]) ?? models.UNETLoader;
  }
  const missing = Object.entries(models).filter(([type, name]) => !offers(info[type], inputs[type], name)).map(([, name]) => name);
  if (missing.length) return pose3DCapabilityResult(`ComfyUI 缺少 Base 工作流模型：${missing.join('、')}`);
  return (await verifyLocalPatch(check, signal)) ?? pose3DCapabilityResult();
}

export function applyPose3DWorkflow(workflow, { image, strength }) {
  const { sampler, slot, link, source } = modelLink(workflow);
  const unet = findOne(workflow, 'UNETLoader').widgets_values?.[0];
  if (!selectAnimaModel('base', [unet])) throw new Error('3D 拍摄需要 Anima Base UNET');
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
  const [x, y] = sampler.pos;
  const loadImage = node('LoadImage', [widget('image', 'COMBO')], 'IMAGE', [image], x - 820, y + 650);
  loadImage.outputs.push({ name: 'MASK', type: 'MASK', links: [] });
  const loadPatch = node('ModelPatchLoader', [widget('name', 'COMBO')], 'MODEL_PATCH', [POSE_3D_MODEL], x - 820, y + 400);
  const apply = node('AnimaLLLiteApply', [socket('model', 'MODEL'), socket('model_patch', 'MODEL_PATCH'), socket('image', 'IMAGE'),
    widget('strength', 'FLOAT'), widget('start_percent', 'FLOAT'), widget('end_percent', 'FLOAT')],
  'MODEL', [strength, 0, 1], x - 410, y + 400);

  const connect = (from, outputIndex, to, inputIndex) => {
    const output = from.outputs[outputIndex];
    const id = ++linkId;
    output.links.push(id);
    to.inputs[inputIndex].link = id;
    workflow.links.push([id, from.id, outputIndex, to.id, inputIndex, output.type]);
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
  if (generation) {
    generation.modelTargets = generation.modelTargets.map(([id, name]) =>
      id === String(sampler.id) && name === 'model' ? [String(apply.id), 'model'] : [id, name]);
  }
  return workflow;
}
