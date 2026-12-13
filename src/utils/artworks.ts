import { ArtworkItem } from '../types/autolayout';
import { SeededRNG } from './prng';

function addFilmGrain(ctx: CanvasRenderingContext2D, w: number, h: number, intensity = 14) {
  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;
  const rng = new SeededRNG(4242);
  for (let i = 0; i < d.length; i += 4) {
    const n = (rng.next() - 0.5) * intensity;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
  }
  ctx.putImageData(imgData, 0, 0);
}

/** 1. Classical Eave & Courtyard Bridge (inspired by LotGO warm ochre / monochrome showcase) */
function renderPavilionArtwork(): string {
  const w = 900;
  const h = 1100;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  // Dusk blue-grey sky
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.72);
  sky.addColorStop(0, '#5F7189');
  sky.addColorStop(0.55, '#788AA1');
  sky.addColorStop(1, '#B9A690');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Warm sunlit stone courtyard wall on right/center
  const wallGrad = ctx.createLinearGradient(w * 0.25, 0, w * 0.85, h * 0.8);
  wallGrad.addColorStop(0, '#BC7E4A');
  wallGrad.addColorStop(0.5, '#A26438');
  wallGrad.addColorStop(1, '#61412F');
  ctx.fillStyle = wallGrad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w * 0.56, 0);
  ctx.lineTo(w * 0.44, h * 0.55);
  ctx.lineTo(w * 0.52, h * 0.72);
  ctx.lineTo(0, h * 0.72);
  ctx.closePath();
  ctx.fill();

  // Deep shadow architectural recess on left
  ctx.fillStyle = '#3A2F2A';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w * 0.34, 0);
  ctx.lineTo(w * 0.41, h * 0.68);
  ctx.lineTo(0, h * 0.68);
  ctx.closePath();
  ctx.fill();

  // Traditional curved Chinese roof eave silhouette (top-center)
  ctx.fillStyle = '#4B4B4D';
  ctx.beginPath();
  ctx.moveTo(w * 0.12, h * 0.26);
  ctx.quadraticCurveTo(w * 0.46, h * 0.34, w * 0.79, h * 0.22);
  ctx.lineTo(w * 0.76, h * 0.28);
  ctx.quadraticCurveTo(w * 0.44, h * 0.39, w * 0.14, h * 0.32);
  ctx.closePath();
  ctx.fill();

  // Roof ridge tiles
  ctx.strokeStyle = 'rgba(235, 224, 206, 0.42)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 18; i++) {
    const t = i / 17;
    const x = w * (0.18 + t * 0.56);
    const y = h * (0.28 + Math.sin(t * Math.PI) * 0.045);
    ctx.beginPath();
    ctx.moveTo(x, y - 24);
    ctx.lineTo(x + 8, y + 6);
    ctx.stroke();
  }

  // Sunlit plaza ground
  const ground = ctx.createLinearGradient(0, h * 0.7, w, h);
  ground.addColorStop(0, '#C7B8A1');
  ground.addColorStop(0.55, '#E4D8C1');
  ground.addColorStop(1, '#B39B7E');
  ctx.fillStyle = ground;
  ctx.fillRect(0, h * 0.72, w, h * 0.28);

  // Diagonal dramatic shadow across plaza
  ctx.fillStyle = 'rgba(42, 46, 56, 0.78)';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.72);
  ctx.lineTo(w * 0.54, h * 0.72);
  ctx.lineTo(w * 0.36, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Stone balustrade railing across mid-lower horizon
  ctx.fillStyle = '#C9B99F';
  ctx.fillRect(0, h * 0.65, w, h * 0.08);
  ctx.fillStyle = '#8F7F6B';
  for (let x = 18; x < w; x += 36) {
    ctx.fillRect(x, h * 0.665, 16, h * 0.05);
  }
  ctx.fillStyle = '#E6DAC4';
  ctx.fillRect(0, h * 0.646, w, 6);

  // Lone minimalist silhouette walking in sunlight
  ctx.fillStyle = '#24201E';
  ctx.beginPath();
  ctx.ellipse(w * 0.56, h * 0.695, 7, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(w * 0.56 - 9, h * 0.705);
  ctx.lineTo(w * 0.56 + 9, h * 0.705);
  ctx.lineTo(w * 0.56 + 13, h * 0.775);
  ctx.lineTo(w * 0.56 - 11, h * 0.775);
  ctx.closePath();
  ctx.fill();

  addFilmGrain(ctx, w, h, 14);
  return c.toDataURL('image/jpeg', 0.9);
}

/** 2. Sunlit Botanical Canopy (inspired by LotGO green foliage poster) */
function renderCanopyArtwork(): string {
  const w = 1000;
  const h = 800;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  const rng = new SeededRNG(8812);

  // Sky peaking through deep canopy
  const bg = ctx.createRadialGradient(w * 0.28, h * 0.75, 40, w * 0.5, h * 0.5, w * 0.85);
  bg.addColorStop(0, '#72B9C4');
  bg.addColorStop(0.35, '#2A5949');
  bg.addColorStop(0.75, '#0F2217');
  bg.addColorStop(1, '#07110B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Dark sculptural tree trunk silhouette
  ctx.fillStyle = '#08120B';
  ctx.beginPath();
  ctx.moveTo(w * 0.42, h);
  ctx.quadraticCurveTo(w * 0.46, h * 0.58, w * 0.36, h * 0.2);
  ctx.lineTo(w * 0.55, h * 0.2);
  ctx.quadraticCurveTo(w * 0.62, h * 0.55, w * 0.68, h);
  ctx.closePath();
  ctx.fill();

  // Layered wind-swept needle / willow foliage strokes
  const greens = ['#0C1C10', '#1A381D', '#2D5927', '#4B7B34', '#7EA345', '#B9CE6D', '#DDE49C'];
  for (let layer = 0; layer < 5; layer++) {
    const count = 260 + layer * 90;
    for (let i = 0; i < count; i++) {
      const x = rng.range(-40, w + 40);
      const y = rng.range(-40, h + 40);
      const len = rng.range(24, 95) * (1 - layer * 0.08);
      const angle = rng.range(-0.35, 0.52) + (x / w) * 0.25;
      const colorIdx = Math.min(
        greens.length - 1,
        Math.max(0, layer + (rng.chance(0.35) ? 2 : 0))
      );
      ctx.strokeStyle = greens[colorIdx];
      ctx.globalAlpha = rng.range(0.32, 0.88);
      ctx.lineWidth = rng.range(1.2, 4.2);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(
        x + Math.cos(angle) * len * 0.5,
        y + Math.sin(angle) * len * 0.5 - 8,
        x + Math.cos(angle) * len,
        y + Math.sin(angle) * len
      );
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;

  // Dappled light glow
  const glow = ctx.createRadialGradient(w * 0.24, h * 0.68, 10, w * 0.24, h * 0.68, 280);
  glow.addColorStop(0, 'rgba(182, 232, 235, 0.34)');
  glow.addColorStop(1, 'rgba(182, 232, 235, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  addFilmGrain(ctx, w, h, 11);
  return c.toDataURL('image/jpeg', 0.9);
}

/** 3. Ethereal Mist & Light Flare (inspired by LotGO lavender Quiet Geometry poster) */
function renderMistArtwork(): string {
  const w = 900;
  const h = 1150;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  const rng = new SeededRNG(3031);

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#EAE9E4');
  bg.addColorStop(0.42, '#C8C8D4');
  bg.addColorStop(0.75, '#4A5173');
  bg.addColorStop(1, '#1B2036');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Soft architectural / sculptural silhouette shadow on left
  const shadow = ctx.createRadialGradient(w * 0.15, h * 0.52, 30, w * 0.22, h * 0.56, w * 0.42);
  shadow.addColorStop(0, 'rgba(42, 40, 44, 0.72)');
  shadow.addColorStop(0.6, 'rgba(72, 70, 78, 0.25)');
  shadow.addColorStop(1, 'rgba(72, 70, 78, 0)');
  ctx.fillStyle = shadow;
  ctx.fillRect(0, 0, w, h);

  // Prismatic ethereal nebula bloom top-right
  const bloom = ctx.createRadialGradient(w * 0.78, h * 0.22, 18, w * 0.74, h * 0.28, w * 0.52);
  bloom.addColorStop(0, 'rgba(255, 252, 240, 0.96)');
  bloom.addColorStop(0.25, 'rgba(182, 198, 248, 0.65)');
  bloom.addColorStop(0.6, 'rgba(76, 88, 152, 0.45)');
  bloom.addColorStop(1, 'rgba(22, 26, 48, 0)');
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, w, h);

  // Delicate luminous bokeh sparkles
  for (let i = 0; i < 45; i++) {
    const x = rng.range(w * 0.48, w * 0.98);
    const y = rng.range(h * 0.05, h * 0.85);
    const r = rng.range(2, 18);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(255, 246, 224, 0.8)');
    g.addColorStop(1, 'rgba(255, 246, 224, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  addFilmGrain(ctx, w, h, 16);
  return c.toDataURL('image/jpeg', 0.9);
}

/** 4. Brutalist Concrete & Sunlight Beam */
function renderMonolithArtwork(): string {
  const w = 900;
  const h = 1100;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#2B2E33');
  bg.addColorStop(0.5, '#1D2024');
  bg.addColorStop(1, '#101215');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Sharp architectural sunlit concrete slab
  const slab = ctx.createLinearGradient(w * 0.1, h * 0.1, w * 0.85, h * 0.78);
  slab.addColorStop(0, '#E3DDD0');
  slab.addColorStop(0.55, '#B5ADA0');
  slab.addColorStop(1, '#6C6862');
  ctx.fillStyle = slab;
  ctx.beginPath();
  ctx.moveTo(w * 0.16, h * 0.08);
  ctx.lineTo(w * 0.88, h * 0.24);
  ctx.lineTo(w * 0.74, h * 0.88);
  ctx.lineTo(w * 0.08, h * 0.74);
  ctx.closePath();
  ctx.fill();

  // Deep shadow cut
  ctx.fillStyle = 'rgba(18, 20, 24, 0.85)';
  ctx.beginPath();
  ctx.moveTo(w * 0.42, 0);
  ctx.lineTo(w, 0);
  ctx.lineTo(w, h * 0.64);
  ctx.lineTo(w * 0.56, h * 0.52);
  ctx.closePath();
  ctx.fill();

  // Subtle architectural expansion joints
  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 1.5;
  for (let y = 120; y < h; y += 160) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y + 60);
    ctx.stroke();
  }

  addFilmGrain(ctx, w, h, 18);
  return c.toDataURL('image/jpeg', 0.9);
}

/** 5. Oriental Ink Mountain Mist */
function renderInkMountainArtwork(): string {
  const w = 960;
  const h = 960;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  const paper = ctx.createLinearGradient(0, 0, 0, h);
  paper.addColorStop(0, '#DDD9CE');
  paper.addColorStop(0.6, '#C8C4B8');
  paper.addColorStop(1, '#9E9B92');
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, w, h);

  const layers = [
    { yBase: 0.44, amp: 120, color: 'rgba(68, 76, 82, 0.34)', freq: 0.0042, phase: 0.4 },
    { yBase: 0.56, amp: 145, color: 'rgba(46, 54, 60, 0.56)', freq: 0.0055, phase: 2.1 },
    { yBase: 0.7, amp: 115, color: 'rgba(24, 30, 34, 0.84)', freq: 0.0068, phase: 4.3 },
  ];

  for (const l of layers) {
    ctx.fillStyle = l.color;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 6) {
      const y =
        h * l.yBase -
        Math.sin(x * l.freq + l.phase) * l.amp -
        Math.cos(x * l.freq * 2.1 + l.phase) * (l.amp * 0.35);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Soft mist band between peaks
    const mist = ctx.createLinearGradient(0, h * l.yBase - 30, 0, h * l.yBase + 110);
    mist.addColorStop(0, 'rgba(222, 218, 208, 0.5)');
    mist.addColorStop(1, 'rgba(222, 218, 208, 0)');
    ctx.fillStyle = mist;
    ctx.fillRect(0, h * l.yBase - 30, w, 140);
  }

  // Vermilion sun dot
  ctx.fillStyle = 'rgba(178, 56, 36, 0.78)';
  ctx.beginPath();
  ctx.arc(w * 0.72, h * 0.24, 34, 0, Math.PI * 2);
  ctx.fill();

  addFilmGrain(ctx, w, h, 15);
  return c.toDataURL('image/jpeg', 0.9);
}

/** 6. Terracotta Desert Dune Light */
function renderDuneArtwork(): string {
  const w = 960;
  const h = 960;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.6);
  sky.addColorStop(0, '#445066');
  sky.addColorStop(0.65, '#8F7A70');
  sky.addColorStop(1, '#D1A07A');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Back dune
  ctx.fillStyle = '#B8724B';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.56);
  ctx.bezierCurveTo(w * 0.3, h * 0.36, w * 0.68, h * 0.64, w, h * 0.44);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Front shadow ridge
  ctx.fillStyle = '#733D26';
  ctx.beginPath();
  ctx.moveTo(0, h * 0.68);
  ctx.bezierCurveTo(w * 0.35, h * 0.52, w * 0.55, h * 0.78, w, h * 0.62);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Sunlit crest
  const crest = ctx.createLinearGradient(0, h * 0.52, w, h * 0.85);
  crest.addColorStop(0, '#D99E6A');
  crest.addColorStop(1, '#9E5A35');
  ctx.fillStyle = crest;
  ctx.beginPath();
  ctx.moveTo(0, h * 0.68);
  ctx.bezierCurveTo(w * 0.35, h * 0.52, w * 0.48, h * 0.72, w * 0.58, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  addFilmGrain(ctx, w, h, 15);
  return c.toDataURL('image/jpeg', 0.9);
}

let cachedArtworks: ArtworkItem[] | null = null;

export function getBuiltInArtworks(): ArtworkItem[] {
  if (cachedArtworks) return cachedArtworks;
  cachedArtworks = [
    {
      id: 'pavilion',
      name: 'Courtyard Eave · 檐下光影',
      category: 'Architecture',
      dataUrl: renderPavilionArtwork(),
      palette: ['#BA8556', '#5F7189', '#3A2F2A', '#E4D8C1', '#9F5E38'],
    },
    {
      id: 'canopy',
      name: 'Botanical Canopy · 密林风声',
      category: 'Nature',
      dataUrl: renderCanopyArtwork(),
      palette: ['#2D5927', '#0F2217', '#7EA345', '#72B9C4', '#DDE49C'],
    },
    {
      id: 'mist',
      name: 'Ethereal Mist · 雾与微光',
      category: 'Atmosphere',
      dataUrl: renderMistArtwork(),
      palette: ['#BDBED9', '#4A5173', '#1B2036', '#EAE9E4', '#7C85AE'],
    },
    {
      id: 'monolith',
      name: 'Concrete Shadow · 建筑切面',
      category: 'Brutalist',
      dataUrl: renderMonolithArtwork(),
      palette: ['#22252C', '#B5ADA0', '#E3DDD0', '#6C6862', '#101215'],
    },
    {
      id: 'inkmountain',
      name: 'Ink Mountains · 水墨远山',
      category: 'Oriental',
      dataUrl: renderInkMountainArtwork(),
      palette: ['#DDD9CE', '#2E363C', '#687076', '#B23824', '#181E22'],
    },
    {
      id: 'dune',
      name: 'Terracotta Dune · 沙丘暮色',
      category: 'Landscape',
      dataUrl: renderDuneArtwork(),
      palette: ['#AD6946', '#733D26', '#D99E6A', '#445066', '#D1A07A'],
    },
  ];
  return cachedArtworks;
}
