import { PhotoSaliencyMap } from '../types/autolayout';

const saliencyCache = new Map<string, PhotoSaliencyMap>();

/**
 * Analyzes an image into a 6x6 visual clutter (edge gradient variance) & luminance grid
 * so AutoLayout can place typography in the quietest photographic region with crisp readability.
 */
export function analyzePhotoSaliency(src: string): Promise<PhotoSaliencyMap> {
  const cached = saliencyCache.get(src);
  if (cached) return Promise.resolve(cached);

  return new Promise((resolve) => {
    const fallback: PhotoSaliencyMap = {
      cols: 6,
      rows: 6,
      busyness: new Array(36).fill(0.35),
      luminance: new Array(36).fill(0.45),
      quietestCol: 1,
      quietestRow: 1,
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = 72;
        const h = 72;
        const cols = 6;
        const rows = 6;
        const cellW = w / cols;
        const cellH = h / rows;

        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d');
        if (!ctx) {
          resolve(fallback);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const data = ctx.getImageData(0, 0, w, h).data;

        const lumPx = new Float32Array(w * h);
        for (let i = 0; i < w * h; i++) {
          const r = data[i * 4] / 255;
          const g = data[i * 4 + 1] / 255;
          const b = data[i * 4 + 2] / 255;
          lumPx[i] = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        }

        const busyness: number[] = [];
        const luminance: number[] = [];
        let bestScore = Infinity;
        let quietestCol = 1;
        let quietestRow = 1;

        for (let r = 0; r < rows; r++) {
          for (let cIdx = 0; cIdx < cols; cIdx++) {
            let sumLum = 0;
            let sumEdge = 0;
            let count = 0;

            const y0 = Math.floor(r * cellH);
            const y1 = Math.floor((r + 1) * cellH);
            const x0 = Math.floor(cIdx * cellW);
            const x1 = Math.floor((cIdx + 1) * cellW);

            for (let y = y0; y < y1; y++) {
              for (let x = x0; x < x1; x++) {
                const idx = y * w + x;
                const l = lumPx[idx];
                sumLum += l;
                const gx = x + 1 < w ? Math.abs(lumPx[idx + 1] - l) : 0;
                const gy = y + 1 < h ? Math.abs(lumPx[idx + w] - l) : 0;
                sumEdge += gx + gy;
                count++;
              }
            }

            const avgLum = count > 0 ? sumLum / count : 0.5;
            const avgEdge = count > 0 ? Math.min(1, (sumEdge / count) * 4.2) : 0.4;
            busyness.push(avgEdge);
            luminance.push(avgLum);

            // Slight preference away from extreme bottom/right corners for hero placement
            const edgePenalty = r === 0 || r === rows - 1 ? 0.06 : 0;
            const score = avgEdge + edgePenalty;
            if (score < bestScore) {
              bestScore = score;
              quietestCol = cIdx;
              quietestRow = r;
            }
          }
        }

        const result: PhotoSaliencyMap = {
          cols,
          rows,
          busyness,
          luminance,
          quietestCol,
          quietestRow,
        };
        saliencyCache.set(src, result);
        resolve(result);
      } catch {
        resolve(fallback);
      }
    };
    img.onerror = () => resolve(fallback);
    img.src = src;
  });
}

export function sampleRegionSaliency(
  map: PhotoSaliencyMap,
  normX: number,
  normY: number,
  normW: number,
  normH: number
): { busyness: number; luminance: number } {
  const c0 = Math.max(0, Math.min(map.cols - 1, Math.floor(normX * map.cols)));
  const c1 = Math.max(c0, Math.min(map.cols - 1, Math.floor((normX + normW) * map.cols)));
  const r0 = Math.max(0, Math.min(map.rows - 1, Math.floor(normY * map.rows)));
  const r1 = Math.max(r0, Math.min(map.rows - 1, Math.floor((normY + normH) * map.rows)));

  let bSum = 0;
  let lSum = 0;
  let n = 0;
  for (let r = r0; r <= r1; r++) {
    for (let c = c0; c <= c1; c++) {
      const idx = r * map.cols + c;
      bSum += map.busyness[idx] ?? 0.35;
      lSum += map.luminance[idx] ?? 0.45;
      n++;
    }
  }
  return {
    busyness: n > 0 ? bSum / n : 0.35,
    luminance: n > 0 ? lSum / n : 0.45,
  };
}
