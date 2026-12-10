// Shared hybrid matte. All alpha values are in [0,255]; RGB stays on the existing
// decontaminated print. The model can remove pixels but cannot fill transparent holes.
const clamp = value => Math.max(0, Math.min(1, value));
const median3 = (a, b, c) => a + b + c - Math.min(a, b, c) - Math.max(a, b, c);

function paperColor(rgb, width, height) {
  const channels = [[], [], []];
  function sample(p) {
    for (let c = 0; c < 3; c++) channels[c].push(rgb[3 * p + c]);
  }
  for (let x = 0; x < width; x++) {
    sample(x);
    sample((height - 1) * width + x);
  }
  for (let y = 0; y < height; y++) {
    sample(y * width);
    sample(y * width + width - 1);
  }
  return channels.map(values => {
    values.sort((a, b) => a - b);
    const mid = values.length / 2;
    return (values[mid - 1] + values[mid]) / 2;
  });
}

// Shadows and detached ornaments can occupy a little of an otherwise flat studio backdrop.
// Check confidently empty pixels across the image as well as the colour at its perimeter.
export function uniformWhitePaper(rgb, model, width, height) {
  const paper = paperColor(rgb, width, height);
  const darkest = Math.min(...paper);
  if (darkest < 220 || Math.max(...paper) - darkest > 16) return null;

  const step = Math.max(1, Math.floor(Math.min(width, height) / 80));
  let sampled = 0, background = 0, matching = 0;
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const p = y * width + x;
      sampled++;
      if (model[p] > 16) continue;
      background++;
      if (paper.every((value, c) => Math.abs(rgb[3 * p + c] - value) <= 12)) matching++;
    }
  }
  return background >= sampled * 0.03 && matching >= background * 0.85 ? paper : null;
}

// Consume an 8-connected mask. Reuse one queue for the pixels in each island.
function components(mask, width, height, visit) {
  const queue = new Int32Array(mask.length);
  for (let seed = 0; seed < mask.length; seed++) {
    if (!mask[seed]) continue;
    mask[seed] = 0;
    queue[0] = seed;
    let size = 1,
      left = width,
      right = 0,
      bottom = 0;
    for (let head = 0; head < size; head++) {
      const p = queue[head],
        x = p % width,
        y = Math.floor(p / width);
      left = Math.min(left, x);
      right = Math.max(right, x);
      bottom = Math.max(bottom, y);
      for (let row = Math.max(0, y - 1); row <= Math.min(height - 1, y + 1); row++) {
        for (let col = Math.max(0, x - 1); col <= Math.min(width - 1, x + 1); col++) {
          const next = row * width + col;
          if (mask[next]) {
            mask[next] = 0;
            queue[size++] = next;
          }
        }
      }
    }
    visit(queue.subarray(0, size), left, right, bottom);
  }
}

function filterAxis(src, width, height, horizontal, weights) {
  const out = new Float32Array(src.length);
  const radius = weights ? (weights.length - 1) / 2 : 2;
  const stride = horizontal ? 1 : width;
  const extent = horizontal ? width : height;
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const p = y * width + x,
        pos = horizontal ? x : y;
      let value = 0;
      for (let k = -radius; k <= radius; k++) {
        const q = p + (Math.min(extent - 1, Math.max(0, pos + k)) - pos) * stride;
        value = weights ? value + src[q] * weights[k + radius] : Math.max(value, src[q]);
      }
      out[p] = value;
    }
  return out;
}

function neighborhood(src, width, height, weights) {
  return filterAxis(filterAxis(src, width, height, true, weights), width, height, false, weights);
}

// Contact shadows can look like a continuation of the shoe even to IS-Net.
// Follow each dark, confidently segmented sole, in both columns and rows.
// Only trim relatively light, low-chroma ground immediately around that sole.
function cleanSole(alpha, neutral, pixels, width, height, left, right, bottom) {
  if (pixels.length < width * height * 0.002 || right - left + 1 < width * 0.045 || bottom + 1 < height * 0.9)
    return;
  const bandTop = Math.max(0, bottom - Math.floor(0.046 * height));
  const sideTop = Math.max(0, bottom - Math.floor(0.032 * height));
  const sole = new Int32Array(right - left + 1).fill(-1);
  const rowLeft = new Int32Array(bottom - sideTop + 1).fill(width);
  const rowRight = new Int32Array(rowLeft.length).fill(-1);
  for (const p of pixels) {
    const x = p % width,
      y = Math.floor(p / width);
    if (y >= bandTop) sole[x - left] = Math.max(sole[x - left], y);
    if (y >= sideTop) {
      rowLeft[y - sideTop] = Math.min(rowLeft[y - sideTop], x);
      rowRight[y - sideTop] = Math.max(rowRight[y - sideTop], x);
    }
  }
  const first = sole.findIndex(v => v >= 0),
    last = sole.findLastIndex(v => v >= 0);
  let previous = first;
  for (let i = first + 1; i <= last; i++) {
    if (sole[i] < 0) continue;
    for (let j = previous + 1; j < i; j++) {
      sole[j] = Math.round(sole[previous] + ((sole[i] - sole[previous]) * (j - previous)) / (i - previous));
    }
    previous = i;
  }
  function smooth(row, i) {
    return median3(row[Math.max(0, i - 1)], row[i], row[Math.min(row.length - 1, i + 1)]);
  }
  for (
    let x = Math.max(0, Math.floor(left + first - width * 0.09));
    x <= Math.min(width - 1, left + last + width * 0.09);
    x++
  ) {
    const distance = Math.max(left + first - x, x - left - last, 0);
    const i = Math.min(last, Math.max(first, x - left));
    const line = i === first || i === last ? sole[i] : smooth(sole, i);
    const contact = line - Math.min(distance * 2.8, 0.025 * height) + 0.55;
    for (let y = Math.max(0, Math.ceil(contact)); y < height; y++) {
      const p = y * width + x;
      if (neutral[p]) alpha[p] *= 1 - clamp((y - contact) / 1.45);
    }
  }
  for (let r = 0; r < rowLeft.length; r++) {
    if (rowRight[r] < 0) continue;
    const lo = smooth(rowLeft, r),
      hi = smooth(rowRight, r);
    for (let x = Math.max(0, Math.floor(lo - width * 0.09)); x <= Math.min(width - 1, hi + width * 0.09); x++) {
      const side = Math.max(lo - x, x - hi);
      const p = (sideTop + r) * width + x;
      if (side > 0 && neutral[p]) alpha[p] *= 1 - clamp((side - 0.7) / 1.5);
    }
  }
}

export function hybridAlpha(rgb, base, model, width, height, paper = uniformWhitePaper(rgb, model, width, height), { character = true } = {}) {
  if (!paper) return model;
  const size = width * height,
    alpha = new Float32Array(size);
  const islands = new Uint8Array(size),
    darkBoot = new Uint8Array(size),
    neutral = new Uint8Array(size);
  const colored = new Float32Array(size),
    contrast = new Float32Array(size);
  const mean = (paper[0] + paper[1] + paper[2]) / 3 || 1;
  for (let p = 0; p < size; p++) {
    const r = rgb[3 * p],
      g = rgb[3 * p + 1],
      b = rgb[3 * p + 2];
    const lum = (r + g + b) / 3,
      y = Math.floor(p / width);
    const dr = r - (paper[0] * lum) / mean,
      dg = g - (paper[1] * lum) / mean,
      db = b - (paper[2] * lum) / mean;
    alpha[p] = Math.min(base[p], model[p]);
    islands[p] = base[p] > 0;
    colored[p] = Math.max(dr, dg, db) - Math.min(dr, dg, db) > 28 && base[p] > 0.35 * 255 && y < 0.88 * height;
    contrast[p] = Math.max(Math.abs(r - paper[0]), Math.abs(g - paper[1]), Math.abs(b - paper[2]));
    darkBoot[p] = lum < 76 && model[p] > 0.5 * 255 && y > 0.81 * height;
    neutral[p] = Math.max(r, g, b) - Math.min(r, g, b) < 48 && lum > 72;
  }
  components(islands, width, height, (pixels, _left, _right, bottom) => {
    if (pixels.length < 0.035 * size && bottom + 1 < 0.9 * height) {
      for (const p of pixels) alpha[p] = base[p];
    }
  });
  const gaussian = Array.from({ length: 7 }, (_, i) => Math.exp(-((i - 3) ** 2) / (2 * 0.7 ** 2)));
  const sum = gaussian.reduce((a, b) => a + b, 0);
  const support = neighborhood(
    neighborhood(colored, width, height),
    width,
    height,
    gaussian.map(v => v / sum),
  );
  const peak = neighborhood(contrast, width, height);
  for (let p = 0; p < size; p++) {
    const ink = clamp((contrast[p] - 7) / Math.max(16, peak[p] * 0.62 - 7));
    alpha[p] = Math.max(alpha[p], base[p] * ink * support[p]);
  }
  // Shoe/contact-shadow heuristics apply only to figures, never to building foundations or props.
  if (character) {
    components(darkBoot, width, height, (pixels, left, right, bottom) => {
      cleanSole(alpha, neutral, pixels, width, height, left, right, bottom);
    });
  }
  return Buffer.from(alpha.map(Math.round));
}
