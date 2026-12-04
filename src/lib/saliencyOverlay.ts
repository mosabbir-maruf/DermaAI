/**
 * Computes an illustrative Grad-CAM-style visual-contrast heatmap and basic
 * visual-lesion prominence directly from an image in the browser using an
 * offscreen canvas.
 *
 * This is a lightweight center-surround color/contrast saliency map — NOT neural
 * network Grad-CAM or model inference.
 */

const GRID_SIZE = 72;

const COLOR_STOPS: [number, number, number][] = [
  [59, 31, 122], // #3b1f7a
  [47, 111, 176], // #2f6fb0
  [63, 174, 140], // #3fae8c
  [230, 214, 74], // #e6d64a
  [224, 90, 43], // #e05a2b
  [179, 18, 27], // #b3121b
];

export interface SpecimenAnalysis {
  overlayUrl: string | null;
  hasVisibleLesion: boolean;
}

function blur1d(
  src: Float32Array,
  dst: Float32Array,
  w: number,
  h: number,
  radius: number,
  horizontal: boolean,
) {
  const diameter = radius * 2 + 1;
  if (horizontal) {
    for (let y = 0; y < h; y++) {
      const row = y * w;
      let sum = 0;
      for (let k = -radius; k <= radius; k++) {
        sum += src[row + Math.min(w - 1, Math.max(0, k))];
      }
      for (let x = 0; x < w; x++) {
        dst[row + x] = sum / diameter;
        sum += src[row + Math.min(w - 1, x + radius + 1)] - src[row + Math.max(0, x - radius)];
      }
    }
  } else {
    for (let x = 0; x < w; x++) {
      let sum = 0;
      for (let k = -radius; k <= radius; k++) {
        sum += src[Math.min(h - 1, Math.max(0, k)) * w + x];
      }
      for (let y = 0; y < h; y++) {
        dst[y * w + x] = sum / diameter;
        sum += src[Math.min(h - 1, y + radius + 1) * w + x] - src[Math.max(0, y - radius) * w + x];
      }
    }
  }
}

function blur2dInto(
  src: Float32Array,
  dst: Float32Array,
  tmp: Float32Array,
  w: number,
  h: number,
  radius: number,
) {
  blur1d(src, tmp, w, h, radius, true);
  blur1d(tmp, dst, w, h, radius, false);
}

function sampleColorStop(t: number): [number, number, number] {
  const clamped = Math.min(1, Math.max(0, t));
  const scaled = clamped * (COLOR_STOPS.length - 1);
  const idx = Math.min(COLOR_STOPS.length - 2, Math.floor(scaled));
  const frac = scaled - idx;
  const a = COLOR_STOPS[idx];
  const b = COLOR_STOPS[idx + 1];
  return [
    Math.round(a[0] + (b[0] - a[0]) * frac),
    Math.round(a[1] + (b[1] - a[1]) * frac),
    Math.round(a[2] + (b[2] - a[2]) * frac),
  ];
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img.naturalWidth > 0 && img.naturalHeight > 0 ? img : null);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function analyzeSpecimenImage(imageUrl: string): Promise<SpecimenAnalysis> {
  const img = await loadImage(imageUrl);
  if (!img) return { overlayUrl: null, hasVisibleLesion: true };

  const n = GRID_SIZE;
  const canvas = document.createElement("canvas");
  canvas.width = n;
  canvas.height = n;
  const ctx = canvas.getContext("2d");
  if (!ctx) return { overlayUrl: null, hasVisibleLesion: true };

  // Match the square object-cover crop used by the specimen thumbnail.
  const side = Math.min(img.naturalWidth, img.naturalHeight);
  const sx = (img.naturalWidth - side) / 2;
  const sy = (img.naturalHeight - side) / 2;
  ctx.drawImage(img, sx, sy, side, side, 0, 0, n, n);

  let pixels: Uint8ClampedArray;
  try {
    pixels = ctx.getImageData(0, 0, n, n).data;
  } catch {
    return { overlayUrl: null, hasVisibleLesion: true };
  }

  const total = n * n;
  const rArr = new Float32Array(total);
  const gArr = new Float32Array(total);
  const bArr = new Float32Array(total);
  const lArr = new Float32Array(total);
  const redArr = new Float32Array(total);
  const raw = new Float32Array(total);

  // Reusable scratch buffers for separable blurs.
  const tmp = new Float32Array(total);
  const locBuf = new Float32Array(total);
  const surBuf = new Float32Array(total);
  const dcSq = new Float32Array(total);

  for (let i = 0; i < total; i++) {
    const r = pixels[i * 4] / 255;
    const g = pixels[i * 4 + 1] / 255;
    const b = pixels[i * 4 + 2] / 255;
    rArr[i] = r;
    gArr[i] = g;
    bArr[i] = b;
    lArr[i] = 0.299 * r + 0.587 * g + 0.114 * b;
    redArr[i] = Math.max(0, r - 0.5 * (g + b));
  }

  for (const ch of [rArr, gArr, bArr]) {
    blur2dInto(ch, locBuf, tmp, n, n, 2);
    blur2dInto(ch, surBuf, tmp, n, n, 11);
    for (let i = 0; i < total; i++) {
      const diff = locBuf[i] - surBuf[i];
      dcSq[i] += diff * diff;
    }
  }

  blur2dInto(redArr, locBuf, tmp, n, n, 2);
  blur2dInto(redArr, surBuf, tmp, n, n, 11);
  let maxRedExcess = 0;
  for (let i = 0; i < total; i++) {
    const redDelta = Math.max(0, locBuf[i] - surBuf[i]);
    if (redDelta > maxRedExcess) maxRedExcess = redDelta;
    raw[i] = redDelta * 1.5 + locBuf[i] * 0.35;
  }

  blur2dInto(lArr, locBuf, tmp, n, n, 2);
  blur2dInto(lArr, surBuf, tmp, n, n, 11);

  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const i = y * n + x;
      const r = rArr[i];
      const g = gArr[i];
      const b = bArr[i];
      const chroma = Math.max(r, g, b) - Math.min(r, g, b);
      const dark = Math.max(0, surBuf[i] - locBuf[i]);
      const bgMask = lArr[i] > 0.84 && chroma < 0.09 ? 0.2 : 1;
      const edgeDist = Math.min(x, y, n - 1 - x, n - 1 - y);
      const edgeMask = edgeDist < 4 ? 0.4 + 0.15 * edgeDist : 1;
      raw[i] = (Math.sqrt(dcSq[i]) * 1.35 + dark * 0.8 + raw[i]) * bgMask * edgeMask;
    }
  }

  blur2dInto(raw, locBuf, tmp, n, n, 3);
  blur2dInto(locBuf, surBuf, tmp, n, n, 3);

  let minVal = Infinity;
  let maxVal = -Infinity;
  for (let i = 0; i < total; i++) {
    if (surBuf[i] < minVal) minVal = surBuf[i];
    if (surBuf[i] > maxVal) maxVal = surBuf[i];
  }

  const spread = maxVal - minVal;
  const hasVisibleLesion = maxVal >= 0.065 || spread >= 0.045 || maxRedExcess >= 0.05;
  if (spread < 1e-4) return { overlayUrl: null, hasVisibleLesion };

  const intensityScale = maxVal < 0.12 ? Math.max(0.35, maxVal / 0.12) : 1;
  const threshold = minVal + spread * 0.16;
  const denom = Math.max(1e-5, maxVal - threshold);

  const outData = ctx.createImageData(n, n);
  for (let i = 0; i < total; i++) {
    const norm = Math.min(1, Math.max(0, (surBuf[i] - threshold) / denom));
    const t = Math.pow(norm, 1.15) * intensityScale;
    const [r, g, b] = sampleColorStop(t);
    const alpha = t < 0.08 ? t * 1.5 : 0.14 + t * 0.62;
    outData.data[i * 4] = r;
    outData.data[i * 4 + 1] = g;
    outData.data[i * 4 + 2] = b;
    outData.data[i * 4 + 3] = Math.round(255 * alpha);
  }
  ctx.putImageData(outData, 0, 0);

  return { overlayUrl: canvas.toDataURL("image/png"), hasVisibleLesion };
}
