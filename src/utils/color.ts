import { ColorMode, ResolvedPalette, ToneSwatch } from '../types/autolayout';

/**
 * Curated gallery-grade Tone swatches directly inspired by LotGO v1.1
 */
export const TONE_SWATCHES: ToneSwatch[] = [
  {
    id: 'paper-white',
    name: 'Swiss Paper',
    base: '#EFEFE9',
    ink: '#17191C',
    mutedInk: '#5B6066',
    accent: '#2D6A5B',
    zoneLight: '#FFFFFF',
    zoneDark: '#E0E0D6',
    isDark: false,
  },
  {
    id: 'warm-ivory',
    name: 'Warm Ivory',
    base: '#E6E1D6',
    ink: '#211E1A',
    mutedInk: '#6B6459',
    accent: '#A84226',
    zoneLight: '#F2EEE4',
    zoneDark: '#D6CFC1',
    isDark: false,
  },
  {
    id: 'obsidian',
    name: 'Noir Obsidian',
    base: '#0D0E11',
    ink: '#F0EDE6',
    mutedInk: '#8C8F96',
    accent: '#E05334',
    zoneLight: '#1E2026',
    zoneDark: '#16181D',
    isDark: true,
  },
  {
    id: 'charcoal-ink',
    name: 'Charcoal Ink',
    base: '#22252C',
    ink: '#ECEAE2',
    mutedInk: '#9CA1AB',
    accent: '#D8CDB8',
    zoneLight: '#353A44',
    zoneDark: '#191C22',
    isDark: true,
  },
  {
    id: 'plum-slate',
    name: 'Plum Slate',
    base: '#403E53',
    ink: '#ECE8DF',
    mutedInk: '#B6B1C4',
    accent: '#D9C7A8',
    zoneLight: '#524F69',
    zoneDark: '#333144',
    isDark: true,
  },
  {
    id: 'dusty-lavender',
    name: 'Dusty Lavender',
    base: '#BDBED9',
    ink: '#22263C',
    mutedInk: '#565A75',
    accent: '#3B4268',
    zoneLight: '#CFCFE6',
    zoneDark: '#AAAAC7',
    isDark: false,
  },
  {
    id: 'forest-moss',
    name: 'Forest Moss',
    base: '#334E32',
    ink: '#D4DBB6',
    mutedInk: '#9EB194',
    accent: '#C4D48A',
    zoneLight: '#436241',
    zoneDark: '#263D25',
    isDark: true,
  },
  {
    id: 'olive-sage',
    name: 'Olive Sage',
    base: '#6D7A5E',
    ink: '#F4F1E6',
    mutedInk: '#CBD1BF',
    accent: '#E3D5A8',
    zoneLight: '#7E8C6E',
    zoneDark: '#5A664D',
    isDark: true,
  },
  {
    id: 'cyan-mist',
    name: 'Cyan Mist',
    base: '#4FC1C4',
    ink: '#132D30',
    mutedInk: '#255257',
    accent: '#0E2426',
    zoneLight: '#68CFD2',
    zoneDark: '#3EB0B3',
    isDark: false,
  },
  {
    id: 'petrol-slate',
    name: 'Petrol Slate',
    base: '#284552',
    ink: '#E7EDF0',
    mutedInk: '#9CB4BF',
    accent: '#6BD4C8',
    zoneLight: '#365A6A',
    zoneDark: '#1E3540',
    isDark: true,
  },
  {
    id: 'terracotta-red',
    name: 'Terracotta Red',
    base: '#9F2B16',
    ink: '#F2E7DC',
    mutedInk: '#DCADA0',
    accent: '#F5D5B8',
    zoneLight: '#B43A23',
    zoneDark: '#87210E',
    isDark: true,
  },
  {
    id: 'burnt-sienna',
    name: 'Burnt Sienna',
    base: '#AD6946',
    ink: '#F4EDE4',
    mutedInk: '#E2C9B9',
    accent: '#F8DFC8',
    zoneLight: '#BC7957',
    zoneDark: '#965737',
    isDark: true,
  },
  {
    id: 'warm-ochre',
    name: 'Warm Ochre',
    base: '#BA8556',
    ink: '#1F1812',
    mutedInk: '#54402F',
    accent: '#2B2016',
    zoneLight: '#C99667',
    zoneDark: '#A57245',
    isDark: false,
  },
  {
    id: 'cobalt-ink',
    name: 'Cobalt Ink',
    base: '#1F345C',
    ink: '#EDF0F5',
    mutedInk: '#A3B4D1',
    accent: '#E6B87A',
    zoneLight: '#2C4678',
    zoneDark: '#162747',
    isDark: true,
  },
];

export function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

export function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function mixHex(hexA: string, hexB: string, weightB: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  const w = Math.max(0, Math.min(1, weightB));
  return rgbToHex(r1 * (1 - w) + r2 * w, g1 * (1 - w) + g2 * w, b1 * (1 - w) + b2 * w);
}

export function buildPaletteFromHex(hex: string, colorMode: ColorMode): ResolvedPalette {
  const lum = relativeLuminance(hex);
  const isDark = lum < 0.34;
  const ink = isDark ? mixHex('#F5F2EA', hex, 0.08) : mixHex('#14171A', hex, 0.14);
  const mutedInk = isDark ? mixHex(ink, hex, 0.42) : mixHex(ink, hex, 0.45);
  const zoneLight = isDark ? mixHex(hex, '#FFFFFF', 0.11) : mixHex(hex, '#FFFFFF', 0.32);
  const zoneDark = isDark ? mixHex(hex, '#000000', 0.22) : mixHex(hex, '#000000', 0.09);

  let accent = ink;
  if (colorMode === 'experiment') {
    const [r, g, b] = hexToRgb(hex);
    // Punchy editorial complementary accent
    accent = isDark
      ? rgbToHex(Math.min(255, 255 - r * 0.35 + 45), Math.min(255, 195 - g * 0.25), Math.min(255, 140 + (255 - b) * 0.25))
      : rgbToHex(Math.max(20, 210 - r * 0.45), Math.max(25, 85 - g * 0.2), Math.max(20, 60 + (255 - b) * 0.2));
  } else if (colorMode === 'single') {
    accent = mixHex(ink, hex, 0.18);
  } else {
    accent = isDark ? mixHex(ink, '#E8C99B', 0.28) : mixHex(ink, '#355A52', 0.22);
  }

  return {
    base: hex,
    ink,
    mutedInk,
    accent,
    zoneLight,
    zoneDark,
    lineColor: isDark ? mixHex('#FFFFFF', hex, 0.35) : mixHex('#000000', hex, 0.38),
    isDark,
  };
}

export function resolvePalette(
  toneId: string,
  customToneHex: string | null,
  colorMode: ColorMode
): ResolvedPalette {
  if (customToneHex) {
    return buildPaletteFromHex(customToneHex, colorMode);
  }
  const swatch = TONE_SWATCHES.find((t) => t.id === toneId) ?? TONE_SWATCHES[0];
  if (colorMode === 'single') {
    return {
      base: swatch.base,
      ink: swatch.ink,
      mutedInk: swatch.mutedInk,
      accent: mixHex(swatch.ink, swatch.base, 0.16),
      zoneLight: swatch.zoneLight,
      zoneDark: swatch.zoneDark,
      lineColor: swatch.isDark ? mixHex('#FFFFFF', swatch.base, 0.35) : mixHex('#000000', swatch.base, 0.35),
      isDark: swatch.isDark,
    };
  }
  if (colorMode === 'experiment') {
    return {
      base: swatch.base,
      ink: swatch.accent,
      mutedInk: swatch.ink,
      accent: swatch.isDark ? '#E85A34' : '#C83B22',
      zoneLight: swatch.zoneLight,
      zoneDark: swatch.zoneDark,
      lineColor: swatch.accent,
      isDark: swatch.isDark,
    };
  }
  return {
    base: swatch.base,
    ink: swatch.ink,
    mutedInk: swatch.mutedInk,
    accent: swatch.accent,
    zoneLight: swatch.zoneLight,
    zoneDark: swatch.zoneDark,
    lineColor: swatch.isDark ? mixHex('#FFFFFF', swatch.base, 0.35) : mixHex('#000000', swatch.base, 0.38),
    isDark: swatch.isDark,
  };
}

/**
 * Extracts 5 distinct harmonious colors from a Data URL / image using grid sampling + clustering
 */
export function extractColorsFromImage(src: string): Promise<string[]> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const size = 48;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(['#2A3038', '#6B7660', '#B88458', '#9F3420', '#D8D4C9']);
          return;
        }
        ctx.drawImage(img, 0, 0, size, size);
        const data = ctx.getImageData(0, 0, size, size).data;

        // Quantize into 16x16x16 color buckets
        const buckets = new Map<string, { r: number; g: number; b: number; count: number }>();
        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];
          if (a < 128) continue;
          const qr = r >> 4;
          const qg = g >> 4;
          const qb = b >> 4;
          const key = `${qr},${qg},${qb}`;
          const prev = buckets.get(key);
          if (prev) {
            prev.r += r;
            prev.g += g;
            prev.b += b;
            prev.count += 1;
          } else {
            buckets.set(key, { r, g, b, count: 1 });
          }
        }

        const sorted = Array.from(buckets.values())
          .map((c) => ({
            r: c.r / c.count,
            g: c.g / c.count,
            b: c.b / c.count,
            count: c.count,
          }))
          .sort((a, b) => b.count - a.count);

        const picked: { r: number; g: number; b: number }[] = [];
        for (const candidate of sorted) {
          if (picked.length >= 5) break;
          const tooClose = picked.some(
            (p) => Math.hypot(p.r - candidate.r, p.g - candidate.g, p.b - candidate.b) < 42
          );
          if (!tooClose) picked.push(candidate);
        }

        while (picked.length < 5 && sorted.length > picked.length) {
          picked.push(sorted[picked.length]);
        }

        resolve(picked.map((p) => rgbToHex(p.r, p.g, p.b)));
      } catch {
        resolve(['#2A3038', '#6B7660', '#B88458', '#9F3420', '#D8D4C9']);
      }
    };
    img.onerror = () => resolve(['#2A3038', '#6B7660', '#B88458', '#9F3420', '#D8D4C9']);
    img.src = src;
  });
}
