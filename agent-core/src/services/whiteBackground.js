// Legacy local white-background matte, also used to decontaminate model edges.
import sharp from 'sharp';

// 生成的白底图可能偏灰。仅在多数边缘采样一致时采用实测底色。
function whiteBackdrop(px, width, height, tolerance) {
  const samples = [];
  for (let i = 0; i < 32; i++) {
    const x = Math.floor((i + 0.5) * width / 32);
    const y = Math.floor((i + 0.5) * height / 32);
    samples.push(x * 4, ((height - 1) * width + x) * 4, y * width * 4, (y * width + width - 1) * 4);
  }
  const color = [0, 1, 2].map(c => samples.map(o => px[o + c]).sort((a, b) => a - b)[samples.length / 2]);
  const low = Math.min(...color);
  if (low < 215 || Math.max(...color) - low > 20) return null;
  const matching = samples.filter(o => color.every((v, c) => Math.abs(px[o + c] - v) <= tolerance));
  return matching.length >= samples.length * 0.6 ? color : null;
}

/**
 * 从四边连通的近白区域抠背景。像素素材采用二值透明度，插画可选择柔化轮廓。
 * @param {Buffer} buffer - PNG/JPEG 等 sharp 可解码格式
 * @param {number} [tolerance=28] - 亮度容差（0~128）：RGB 各通道 ≥ 255-tolerance 视为「近白」
 * @param {boolean} [softEdges=false] - 对插画的边界像素估算覆盖率、去除白色底衬
 * @param {boolean} [sampleBackdrop=false] - 从四边采样实际底色
 * @param {object} [options] - requireUniformBackdrop 为真时，未识别到白底就交给其他算法
 * @returns {Promise<Buffer|null>} RGBA PNG，要求白底但未识别到时返回 null
 */
export async function removeWhiteBackground(buffer, tolerance = 28, softEdges = false, sampleBackdrop = false, { requireUniformBackdrop = false } = {}) {
  tolerance = Math.max(0, Math.min(128, Math.round(tolerance)));
  const { data, info } = await sharp(buffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;
  const px = data;

  const sampled = (sampleBackdrop || requireUniformBackdrop) && whiteBackdrop(px, width, height, tolerance);
  if (requireUniformBackdrop && !sampled) return null;
  const matte = sampled || [255, 255, 255];
  const [r, g, b] = matte;
  const contrast = o => Math.max(Math.abs(px[o] - r), Math.abs(px[o + 1] - g), Math.abs(px[o + 2] - b));

  // 近白掩码：RGB 三通道都够亮（不检查 alpha——半透明近白像素同样可作背景候选）
  const isWhiteish = new Uint8Array(width * height);
  for (let i = 0; i < width * height; i++) {
    const o = i * 4;
    if (contrast(o) <= tolerance) {
      isWhiteish[i] = 1;
    }
  }

  // 从四边泛洪：只有与图像边缘连通的近白区才是背景
  const isBackground = new Uint8Array(width * height);
  const stack = [];
  const push = (x, y) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const i = y * width + x;
    if (isWhiteish[i] && !isBackground[i]) {
      isBackground[i] = 1;
      stack.push(x, y);
    }
  };
  for (let x = 0; x < width; x++) { push(x, 0); push(x, height - 1); }
  for (let y = 0; y < height; y++) { push(0, y); push(width - 1, y); }
  while (stack.length > 0) {
    const y = stack.pop();
    const x = stack.pop();
    push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1);
  }

  for (let i = 0; i < isBackground.length; i++) px[i * 4 + 3] = isBackground[i] ? 0 : 255;
  if (softEdges) {
    // 只处理与已确认背景相邻的一圈，封闭的白色衣饰和高光保持原样。
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      const i = y * width + x;
      if (isBackground[i]) continue;
      let outside = 0;
      const value = contrast(i * 4);
      let interior = value;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
        const neighbor = ny * width + nx;
        if (isBackground[neighbor]) outside += (dx === 0 || dy === 0) ? 2 : 1;
        else interior = Math.max(interior, contrast(neighbor * 4));
      }
      if (outside) {
        const coverage = Math.min(1 - outside / 16, value / Math.max(1, interior));
        px[i * 4 + 3] = Math.round(255 * coverage);
      }
    }
    // 去底色：原色 = alpha × 前景色 + (1 − alpha) × 底色。
    for (let offset = 0; offset < px.length; offset += 4) {
      const alpha = px[offset + 3] / 255;
      if (alpha === 0 || alpha === 1) continue;
      for (let c = 0; c < 3; c++) {
        const value = matte[c] + (px[offset + c] - matte[c]) / alpha;
        px[offset + c] = Math.max(0, Math.min(255, Math.round(value)));
      }
    }
  }

  return sharp(px, { raw: { width, height, channels: 4 } })
    .png()
    .toBuffer();
}

