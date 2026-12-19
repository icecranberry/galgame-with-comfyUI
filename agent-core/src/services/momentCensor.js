import { createHash } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { MOMENT_CENSOR_MODEL as spec } from '../shared/momentCensorModel.js';

// DeepGHS anime_censor_detection, revision 0cf62fd, v1.0_s. Local opt-in only.
// No model in resources, no network fallback, no client-supplied filesystem paths.
const cache = process.env.LOCALAPPDATA || process.env.XDG_CACHE_HOME || path.join(homedir(), '.cache');
const modelPath = path.join(cache, spec.relativePath);
const size = 640;
// The pinned model's class channels are nipple_f, penis, pussy, in that order.
const parts = ['nipple', 'penis', 'vulva'];
let model;

export class CensorModelError extends Error {}

export async function censorAvailable() {
  return (await stat(modelPath).catch(() => null))?.size === spec.bytes;
}

async function loadModel() {
  if (!await censorAvailable()) throw new CensorModelError('未找到本机打码模型，仍可手动框选。');
  const bytes = await readFile(modelPath);
  if (createHash('sha256').update(bytes).digest('hex') !== spec.sha256) {
    throw new CensorModelError('打码模型校验失败，请重新配置模型。');
  }
  const ort = await import('onnxruntime-node');
  const session = await ort.InferenceSession.create(bytes, { intraOpNumThreads: 2 });
  return { session, Tensor: ort.Tensor };
}

// Input is the already letterboxed 640×640 preview, never the full original.
export async function detectMomentRegions(image) {
  if (typeof image !== 'string' || image.length > 2_000_000 || !image.startsWith('data:image/jpeg;base64,')) {
    throw new Error('无效的检测图片');
  }
  const { data, info } = await sharp(Buffer.from(image.slice(23), 'base64'), { limitInputPixels: size * size })
    .removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true });
  if (info.width !== size || info.height !== size || info.channels !== 3) throw new Error('检测图片尺寸错误');
  model ??= loadModel().catch(error => { model = null; throw error; });
  const { session, Tensor } = await model;
  const plane = size * size;
  const pixels = new Float32Array(3 * plane);
  for (let i = 0; i < plane; i++) {
    pixels[i] = data[i * 3] / 255;
    pixels[i + plane] = data[i * 3 + 1] / 255;
    pixels[i + 2 * plane] = data[i * 3 + 2] / 255;
  }
  const { output0 } = await session.run({ images: new Tensor('float32', pixels, [1, 3, size, size]) });
  const [batch, channels, count] = output0.dims;
  if (batch !== 1 || channels !== 4 + parts.length || !count) throw new Error('打码模型输出异常');
  const raw = output0.data;
  const candidates = [];
  for (let i = 0; i < count; i++) {
    let best = 0;
    for (let c = 1; c < parts.length; c++) {
      if (raw[(4 + c) * count + i] > raw[(4 + best) * count + i]) best = c;
    }
    const score = raw[(4 + best) * count + i];
    if (score < 0.238) continue;
    const w = raw[2 * count + i], h = raw[3 * count + i];
    candidates.push({ x: raw[i] - w / 2, y: raw[count + i] - h / 2, w, h, score, part: parts[best] });
  }
  const regions = [];
  for (const box of candidates.sort((a, b) => b.score - a.score)) {
    const duplicate = regions.some(b => {
      if (b.part !== box.part) return false;
      const w = Math.max(0, Math.min(b.x + b.w, box.x + box.w) - Math.max(b.x, box.x));
      const h = Math.max(0, Math.min(b.y + b.h, box.y + box.h) - Math.max(b.y, box.y));
      return w * h > 0.6 * (b.w * b.h + box.w * box.h - w * h);
    });
    if (!duplicate) regions.push(box);
  }
  return regions;
}
