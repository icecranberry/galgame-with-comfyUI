import sharp from 'sharp';
import * as ort from 'onnxruntime-node';
import { removeWhiteBackground } from './whiteBackground.js';
import { hybridAlpha, uniformWhitePaper } from './backgroundRemovalMatte.js';

let session;

async function modelSession() {
  if (session) return session;
  const file = process.argv[2];
  const backends = ort
    .listSupportedBackends()
    .filter(b => b.bundled)
    .map(b => b.name);
  const gpu = backends.includes('dml') ? 'dml' : backends.includes('cuda') ? 'cuda' : null;
  if (gpu) {
    try {
      session = await ort.InferenceSession.create(file, {
        executionProviders: [gpu, 'cpu'],
        executionMode: 'sequential',
        enableMemPattern: false,
      });
      return session;
    } catch (error) {
      console.warn('[backgroundRemoval] GPU 抠图不可用，改用 CPU：', error.message);
    }
  }
  session = await ort.InferenceSession.create(file, { executionProviders: ['cpu'], intraOpNumThreads: 4 });
  return session;
}

// OpenCV INTER_LINEAR pixel-center convention used by the original IS-Net inference.
function axis(source, target) {
  return Array.from({ length: target }, (_, i) => {
    const pos = Math.max(0, Math.min(source - 1, ((i + 0.5) * source) / target - 0.5));
    const first = Math.floor(pos);
    return [first, Math.min(source - 1, first + 1), pos - first];
  });
}
function interpolate(buffer, a, b, c, d, fx, fy) {
  return (buffer[a] * (1 - fx) + buffer[b] * fx) * (1 - fy) + (buffer[c] * (1 - fx) + buffer[d] * fx) * fy;
}
async function subjectMask(rgb, width, height) {
  const net = await modelSession();
  const side = 1024,
    scale = side / Math.max(width, height);
  const w = Math.max(1, Math.min(side, Math.floor(width * scale))),
    h = Math.max(1, Math.min(side, Math.floor(height * scale)));
  const dx = Math.floor((side - w) / 2),
    dy = Math.floor((side - h) / 2);
  const channels = new Float32Array(3 * side * side);
  const xs = axis(width, w),
    ys = axis(height, h);
  for (let y = 0; y < h; y++) {
    const [top, bottom, fy] = ys[y];
    for (let x = 0; x < w; x++) {
      const [left, right, fx] = xs[x];
      const p = (dy + y) * side + dx + x;
      for (let k = 0; k < 3; k++) {
        channels[k * side * side + p] =
          interpolate(
            rgb,
            3 * (top * width + left) + k,
            3 * (top * width + right) + k,
            3 * (bottom * width + left) + k,
            3 * (bottom * width + right) + k,
            fx,
            fy,
          ) / 255;
      }
    }
  }
  const input = new ort.Tensor('float32', channels, [1, 3, side, side]);
  let prediction;
  const mask = Buffer.alloc(width * height);
  try {
    const outputs = await net.run({ [net.inputNames[0]]: input });
    prediction = outputs[net.outputNames[0]];
    const values = prediction.data;
    const cols = axis(w, width),
      rows = axis(h, height);
    for (let y = 0; y < height; y++) {
      const [a, b, fy] = rows[y];
      const top = (dy + a) * side + dx,
        bottom = (dy + b) * side + dx;
      for (let x = 0; x < width; x++) {
        const [l, r, fx] = cols[x];
        mask[y * width + x] = Math.round(
          255 * Math.max(0, Math.min(1, interpolate(values, top + l, top + r, bottom + l, bottom + r, fx, fy))),
        );
      }
    }
  } finally {
    input.dispose();
    prediction?.dispose();
  }
  return mask;
}

async function prepareSubject({ buffer: data, character }) {
  const { width, height } = await sharp(data, { limitInputPixels: 67108864 }).metadata();
  if (!width || !height) throw Error('图片格式无效');
  // Full precision for normal forge sizes. Bound scratch memory for large resident standings.
  const scale = Math.min(1, 1536 / Math.max(width, height));
  const w = Math.max(1, Math.round(width * scale)),
    h = Math.max(1, Math.round(height * scale));
  const rgb = await sharp(data)
    .resize(w, h, { fit: 'fill' })
    .flatten({ background: '#fff' })
    .toColourspace('srgb')
    .raw()
    .toBuffer();
  const model = await subjectMask(rgb, w, h);
  const paper = uniformWhitePaper(rgb, model, w, h);
  let alpha = model;
  let foreground = sharp(data);
  if (paper) {
    // Only a confirmed flat backdrop uses colour decontamination. This primitive never calls the model.
    const output = await removeWhiteBackground(data, 10, true, true);
    const base = await sharp(output).resize(w, h, { fit: 'fill' }).extractChannel('alpha').raw().toBuffer();
    alpha = hybridAlpha(rgb, base, model, w, h, paper, { character });
    foreground = sharp(output);
  }
  if (w !== width || h !== height) {
    alpha = await sharp(alpha, { raw: { width: w, height: h, channels: 1 } })
      .resize(width, height, { fit: 'fill', kernel: 'linear' })
      .greyscale()
      .raw()
      .toBuffer();
  }
  const rgba = await foreground.toColourspace('srgb').ensureAlpha().raw().toBuffer();
  let visible = false,
    transparent = false;
  for (let p = 0; p < width * height; p++) {
    const a = Math.min(rgba[4 * p + 3], alpha[p]);
    rgba[4 * p + 3] = a;
    if (a > 8) visible = true;
    if (a < 8) transparent = true;
  }
  if (!visible || !transparent) {
    throw Object.assign(new Error('模型未生成可用的透明轮廓'), { code: 'UNUSABLE_SUBJECT_MASK' });
  }
  return sharp(rgba, { raw: { width, height, channels: 4 } })
    .png()
    .toBuffer();
}

process.on('disconnect', () => process.exit(0));
process.on('message', async data => {
  try {
    process.send({ output: await prepareSubject(data) });
  } catch (error) {
    process.send({ error: error.message, code: error.code });
  }
});
