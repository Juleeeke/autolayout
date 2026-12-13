import { AutoLayoutState, GeneratedLayout, LayoutDecor } from '../types/autolayout';
import { applyCaseMode } from '../engine/layoutEngine';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  posX = 0.5,
  posY = 0.5
) {
  const imgRatio = img.width / img.height;
  const boxRatio = dw / dh;
  let sx = 0;
  let sy = 0;
  let sw = img.width;
  let sh = img.height;

  if (imgRatio > boxRatio) {
    sw = img.height * boxRatio;
    sx = (img.width - sw) * posX;
  } else {
    sh = img.width / boxRatio;
    sy = (img.height - sh) * posY;
  }
  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

function drawDecorCanvas(ctx: CanvasRenderingContext2D, d: LayoutDecor) {
  ctx.save();
  ctx.globalAlpha = d.opacity;
  ctx.strokeStyle = d.color;
  ctx.fillStyle = d.color;

  if (d.kind === 'swiss-square') {
    const s = d.size;
    const u = s / 3;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(d.x, d.y, s, s);
    ctx.strokeRect(d.x + u, d.y + u, u, u);
    ctx.beginPath();
    ctx.moveTo(d.x + u, d.y);
    ctx.lineTo(d.x + u, d.y + s);
    ctx.moveTo(d.x + u * 2, d.y);
    ctx.lineTo(d.x + u * 2, d.y + s);
    ctx.moveTo(d.x, d.y + u);
    ctx.lineTo(d.x + s, d.y + u);
    ctx.moveTo(d.x, d.y + u * 2);
    ctx.lineTo(d.x + s, d.y + u * 2);
    ctx.stroke();
  } else if (d.kind === 'bracket-mark') {
    const s = d.size;
    const arm = s * 0.34;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(d.x + arm, d.y);
    ctx.lineTo(d.x, d.y);
    ctx.lineTo(d.x, d.y + s);
    ctx.lineTo(d.x + arm, d.y + s);
    ctx.moveTo(d.x + s - arm, d.y);
    ctx.lineTo(d.x + s, d.y);
    ctx.lineTo(d.x + s, d.y + s);
    ctx.lineTo(d.x + s - arm, d.y + s);
    ctx.moveTo(d.x + s * 0.3, d.y + s * 0.5);
    ctx.lineTo(d.x + s * 0.7, d.y + s * 0.5);
    ctx.moveTo(d.x + s * 0.5, d.y + s * 0.28);
    ctx.lineTo(d.x + s * 0.5, d.y + s * 0.72);
    ctx.stroke();
  } else if (d.kind === 'clover') {
    const r = d.size * 0.26;
    const cx = d.x + d.size * 0.5;
    const cy = d.y + d.size * 0.5;
    const pts = [
      [cx, cy - r * 0.85],
      [cx, cy + r * 0.85],
      [cx - r * 0.85, cy],
      [cx + r * 0.85, cy],
    ];
    for (const [px, py] of pts) {
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (d.kind === 'fan') {
    const r = d.size * 0.62;
    const cx = d.x + d.size * 0.5;
    const cy = d.y + d.size * 0.75;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, -Math.PI * 0.84, -Math.PI * 0.16);
    ctx.closePath();
    ctx.fill();
  } else if (d.kind === 'seal-zh') {
    const r = d.size * 0.48;
    const cx = d.x + r;
    const cy = d.y + r;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.font = `700 ${Math.round(r * 0.96)}px "Noto Serif SC", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(d.label || '格', cx, cy + 1);
  } else if (d.kind === 'signature') {
    ctx.font = `italic 400 ${Math.round(d.size * 0.66)}px "Alex Brush", "Cormorant Garamond", cursive`;
    ctx.textAlign = d.x > 420 ? 'right' : 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(d.label || 'AutoLayout Studio', d.x, d.y + d.size * 0.7);
  } else {
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `400 7.5px "IBM Plex Mono", monospace`;
    ctx.fillText('STRUCTURE MEETS CHANCE', d.x, d.y + 10);
    ctx.font = `400 18px "Bebas Neue", "Oswald", sans-serif`;
    ctx.fillText(d.label || 'AUTOLAYOUT', d.x, d.y + 28);
    ctx.font = `400 7.5px "IBM Plex Mono", monospace`;
    ctx.fillText('Edition · 1.0', d.x, d.y + 39);
  }
  ctx.restore();
}

function wrapTextLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const paragraphs = text.split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    if (!para) {
      lines.push('');
      continue;
    }
    const hasSpaces = /\s/.test(para);
    const tokens = hasSpaces ? para.split(/(\s+)/) : Array.from(para);
    let current = '';

    for (const token of tokens) {
      const candidate = current + token;
      if (ctx.measureText(candidate).width > maxWidth && current.trim().length > 0) {
        lines.push(current.trimEnd());
        current = token.trimStart();
      } else {
        current = candidate;
      }
    }
    if (current.length > 0) lines.push(current.trimEnd());
  }
  return lines;
}

function drawVerticalColumn(
  ctx: CanvasRenderingContext2D,
  text: string,
  colX: number,
  startY: number,
  fontSize: number,
  stepY: number
) {
  const chars = Array.from(text.replace(/\n/g, ''));
  let y = startY;
  for (const ch of chars) {
    ctx.fillText(ch, colX, y);
    y += stepY;
  }
}

export async function exportPosterPng(
  state: AutoLayoutState,
  layout: GeneratedLayout,
  imageUrl: string | null,
  scale = 2
): Promise<void> {
  if (document.fonts) {
    await document.fonts.ready;
  }

  const canvas = document.createElement('canvas');
  canvas.width = layout.width * scale;
  canvas.height = layout.height * scale;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.scale(scale, scale);
  ctx.filter = `contrast(${state.canvasTune.contrast}%) saturate(${state.canvasTune.saturation}%) brightness(${state.canvasTune.brightness}%)`;

  if (state.layers.base) {
    ctx.fillStyle = layout.palette.base;
    ctx.fillRect(0, 0, layout.width, layout.height);
  }

  if (state.layers.image && imageUrl) {
    try {
      const img = await loadImage(imageUrl);
      if (state.randomSlice) {
        for (const sl of layout.imageSlices) {
          ctx.save();
          ctx.globalAlpha = sl.opacity;
          if (sl.grayscale) {
            ctx.filter = `${ctx.filter} grayscale(92%)`;
          }
          ctx.beginPath();
          ctx.rect(sl.destRect.x, sl.destRect.y, sl.destRect.w, sl.destRect.h);
          ctx.clip();
          drawCoverImage(
            ctx,
            img,
            sl.destRect.x,
            sl.destRect.y,
            sl.destRect.w,
            sl.destRect.h,
            sl.cropX,
            sl.cropY
          );
          ctx.restore();
        }
      } else if (layout.imageFrame) {
        const f = layout.imageFrame;
        ctx.save();
        ctx.beginPath();
        ctx.rect(f.x, f.y, f.w, f.h);
        ctx.clip();
        drawCoverImage(ctx, img, f.x, f.y, f.w, f.h);
        ctx.restore();
      }
    } catch {
      // ignore
    }
  }

  if (state.layers.zones) {
    for (const z of layout.zones) {
      ctx.save();
      ctx.globalAlpha = z.opacity;
      ctx.fillStyle = z.fill;
      if (z.rotation) {
        ctx.translate(z.rect.x + z.rect.w / 2, z.rect.y + z.rect.h / 2);
        ctx.rotate((z.rotation * Math.PI) / 180);
        ctx.fillRect(-z.rect.w / 2, -z.rect.h / 2, z.rect.w, z.rect.h);
      } else {
        ctx.fillRect(z.rect.x, z.rect.y, z.rect.w, z.rect.h);
      }
      ctx.restore();
    }
  }

  const forceLightInkOverPhotoBand =
    state.layers.image &&
    !state.randomSlice &&
    !layout.imageFramedInset &&
    layout.imageFrame?.w === layout.width;

  const primaryInk = forceLightInkOverPhotoBand && !layout.palette.isDark ? '#EFF2EA' : layout.palette.ink;
  const secondaryInk =
    forceLightInkOverPhotoBand && !layout.palette.isDark ? 'rgba(239,242,234,0.72)' : layout.palette.mutedInk;
  const dashColor = state.colorMode === 'experiment' ? layout.palette.accent : primaryInk;

  if (state.layers.graphics && layout.watermark) {
    const wm = layout.watermark;
    ctx.save();
    ctx.translate(wm.x, wm.y);
    ctx.rotate((wm.rotation * Math.PI) / 180);
    ctx.globalAlpha = wm.opacity;
    ctx.fillStyle = primaryInk;
    ctx.font = `${wm.italic ? 'italic' : 'normal'} 700 ${wm.fontSize}px ${wm.fontFamily}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(wm.text, 0, 0);
    ctx.restore();
  }

  if (state.layers.grid) {
    for (const gp of layout.gridPatches) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(gp.rect.x, gp.rect.y, gp.rect.w, gp.rect.h);
      ctx.clip();
      ctx.globalAlpha = gp.opacity;
      ctx.fillStyle = layout.palette.lineColor;
      ctx.strokeStyle = layout.palette.lineColor;
      ctx.lineWidth = 0.75;
      const sp = gp.spacing;
      if (gp.kind === 'dots') {
        for (let x = gp.rect.x; x < gp.rect.x + gp.rect.w; x += sp) {
          for (let y = gp.rect.y; y < gp.rect.y + gp.rect.h; y += sp) {
            ctx.beginPath();
            ctx.arc(x + sp / 2, y + sp / 2, 1.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (gp.kind === 'crosshatch') {
        ctx.beginPath();
        for (let x = gp.rect.x - gp.rect.h; x < gp.rect.x + gp.rect.w + gp.rect.h; x += sp) {
          ctx.moveTo(x, gp.rect.y);
          ctx.lineTo(x + gp.rect.h, gp.rect.y + gp.rect.h);
          ctx.moveTo(x + gp.rect.h, gp.rect.y);
          ctx.lineTo(x, gp.rect.y + gp.rect.h);
        }
        ctx.stroke();
      } else {
        ctx.beginPath();
        for (let x = gp.rect.x; x <= gp.rect.x + gp.rect.w; x += sp) {
          ctx.moveTo(x, gp.rect.y);
          ctx.lineTo(x, gp.rect.y + gp.rect.h);
        }
        for (let y = gp.rect.y; y <= gp.rect.y + gp.rect.h; y += sp) {
          ctx.moveTo(gp.rect.x, y);
          ctx.lineTo(gp.rect.x + gp.rect.w, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  if (state.layers.lines) {
    for (const ln of layout.lines) {
      ctx.save();
      ctx.strokeStyle = layout.palette.lineColor;
      ctx.globalAlpha = ln.opacity;
      ctx.lineWidth = ln.width;
      if (ln.dashed) ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(ln.x1, ln.y1);
      ctx.lineTo(ln.x2, ln.y2);
      ctx.stroke();
      ctx.restore();
    }
    for (const cv of layout.curves) {
      ctx.save();
      ctx.strokeStyle = layout.palette.lineColor;
      ctx.globalAlpha = cv.opacity;
      ctx.lineWidth = cv.width;
      if (cv.dashed) ctx.setLineDash([5, 5]);
      ctx.stroke(new Path2D(cv.d));
      ctx.restore();
    }
  }

  if (state.layers.nodes) {
    for (const nd of layout.nodes) {
      ctx.save();
      ctx.strokeStyle = layout.palette.lineColor;
      ctx.fillStyle = layout.palette.lineColor;
      ctx.globalAlpha = nd.opacity;
      ctx.lineWidth = 0.9;
      if (nd.kind === 'cross') {
        const h = nd.size * 0.55;
        ctx.beginPath();
        ctx.moveTo(nd.x - h, nd.y);
        ctx.lineTo(nd.x + h, nd.y);
        ctx.moveTo(nd.x, nd.y - h);
        ctx.lineTo(nd.x, nd.y + h);
        ctx.stroke();
      } else if (nd.kind === 'ring') {
        ctx.beginPath();
        ctx.arc(nd.x, nd.y, nd.size * 0.55, 0, Math.PI * 2);
        ctx.stroke();
      } else if (nd.kind === 'tick-h') {
        ctx.beginPath();
        ctx.moveTo(nd.x - nd.size, nd.y);
        ctx.lineTo(nd.x + nd.size, nd.y);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(nd.x, nd.y, Math.max(1.5, nd.size * 0.34), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  if (state.layers.decor) {
    for (const d of layout.decors) {
      drawDecorCanvas(ctx, d);
    }
  }

  const minDim = Math.min(layout.width, layout.height);
  const displayCfg = state.fontRoles.display;
  const supportCfg = state.fontRoles.support;
  const metaCfg = state.fontRoles.meta;

  for (const block of layout.titleBlocks) {
    if (block.kind === 'large' && !state.layers.title) continue;
    if (block.kind === 'small' && !state.layers.small) continue;

    const ov = state.textOverrides[block.id] ?? {};
    const left = block.x + ((ov.xOffset ?? 0) / 100) * layout.width;
    const top = block.y + ((ov.yOffset ?? 0) / 100) * layout.height;
    const widthPx =
      ov.widthOverride !== undefined ? (ov.widthOverride / 100) * layout.width : block.maxWidth;

    const isLarge = block.kind === 'large';
    const baseHeadlinePx =
      minDim *
      (isLarge ? 0.088 : 0.044) *
      (isLarge ? state.titleOverallSize : state.smallTextSize) *
      block.fontScale *
      displayCfg.sizeScale;
    const supportPx =
      minDim * (isLarge ? 0.022 : 0.0155) * state.smallTextSize * supportCfg.sizeScale;
    const metaPx = Math.max(9, minDim * 0.0135 * state.smallTextSize * metaCfg.sizeScale);

    const eyebrowText = ov.eyebrow ?? applyCaseMode(block.eyebrow, metaCfg.caseMode);
    const headlineText = ov.headline ?? applyCaseMode(block.headline, displayCfg.caseMode);
    const supportText = ov.support ?? applyCaseMode(block.support, supportCfg.caseMode);

    const blockInk = block.inkOverride ?? primaryInk;
    const blockSubInk = block.inkOverride ? block.inkOverride : secondaryInk;

    ctx.save();

    if (block.vertical) {
      // Vertical CJK right-to-left column rendering
      const lines = headlineText.split('\n');
      let colX = left + widthPx * 0.72;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = blockInk;
      ctx.font = `${displayCfg.italic ? 'italic' : 'normal'} ${displayCfg.weight} ${baseHeadlinePx}px ${displayCfg.fontFamily}`;
      for (const ln of lines) {
        drawVerticalColumn(ctx, ln, colX, top, baseHeadlinePx, baseHeadlinePx * 1.16);
        colX -= baseHeadlinePx * 1.25;
      }
      if (supportText) {
        ctx.fillStyle = blockSubInk;
        ctx.font = `${supportCfg.italic ? 'italic' : 'normal'} ${supportCfg.weight} ${supportPx}px ${supportCfg.fontFamily}`;
        drawVerticalColumn(ctx, supportText, colX - 8, top + 12, supportPx, supportPx * 1.3);
      }
      ctx.restore();
      continue;
    }

    const anchorX =
      block.align === 'center' ? left + widthPx / 2 : block.align === 'right' ? left + widthPx : left;
    let cursorY = top;

    if (block.scrimColor) {
      ctx.save();
      ctx.globalAlpha = block.scrimOpacity ?? 0.4;
      ctx.fillStyle = block.scrimColor;
      ctx.fillRect(left - 8, top - 8, widthPx + 16, baseHeadlinePx * 3.2 + 56);
      ctx.restore();
    }

    const drawDash = () => {
      const w = isLarge ? 42 : 24;
      const dx =
        block.align === 'center' ? anchorX - w / 2 : block.align === 'right' ? anchorX - w : anchorX;
      cursorY += state.rhythm.dashGap * 0.45;
      ctx.fillStyle = block.inkOverride ?? dashColor;
      ctx.fillRect(dx, cursorY, w, state.rhythm.dashThickness);
      cursorY += state.rhythm.dashThickness + state.rhythm.dashGap * 0.45;
    };

    ctx.textAlign = block.align;
    ctx.textBaseline = 'top';

    if (block.showDash && block.dashPosition === 'top') drawDash();

    if (eyebrowText) {
      ctx.fillStyle = blockSubInk;
      ctx.font = `${metaCfg.italic ? 'italic' : 'normal'} ${metaCfg.weight} ${metaPx}px ${metaCfg.fontFamily}`;
      ctx.fillText(eyebrowText, anchorX, cursorY, widthPx);
      cursorY += metaPx * metaCfg.lineHeight + Math.max(4, state.rhythm.supportAfterGap * 0.45);
    }

    ctx.fillStyle = blockInk;
    ctx.font = `${displayCfg.italic ? 'italic' : 'normal'} ${displayCfg.weight} ${baseHeadlinePx}px ${displayCfg.fontFamily}`;
    const hLines = wrapTextLines(ctx, headlineText, widthPx);
    for (const hl of hLines) {
      ctx.fillText(hl, anchorX, cursorY);
      cursorY += baseHeadlinePx * displayCfg.lineHeight;
    }
    cursorY += state.rhythm.mainTitleAfterGap;

    if (block.showDash && block.dashPosition === 'middle') drawDash();

    if (supportText) {
      ctx.fillStyle = blockSubInk;
      ctx.font = `${supportCfg.italic ? 'italic' : 'normal'} ${supportCfg.weight} ${supportPx}px ${supportCfg.fontFamily}`;
      const sLines = wrapTextLines(ctx, supportText, widthPx);
      for (const sl of sLines) {
        ctx.fillText(sl, anchorX, cursorY);
        cursorY += supportPx * supportCfg.lineHeight;
      }
      cursorY += state.rhythm.supportAfterGap * 0.35;
    }

    if (block.showDash && block.dashPosition === 'bottom') drawDash();
    ctx.restore();
  }

  if (state.layers.small) {
    for (const pb of layout.poetryBlocks) {
      ctx.save();
      ctx.globalAlpha = pb.opacity;
      ctx.fillStyle = secondaryInk;
      ctx.font = `400 ${pb.fontSize}px ${metaCfg.fontFamily}`;
      ctx.textAlign = pb.align;
      ctx.textBaseline = 'top';
      const ax =
        pb.align === 'center' ? pb.x + pb.maxWidth / 2 : pb.align === 'right' ? pb.x + pb.maxWidth : pb.x;
      let py = pb.y;
      for (const line of pb.lines) {
        ctx.fillText(line, ax, py, pb.maxWidth);
        py += pb.fontSize * 1.55;
      }
      ctx.restore();
    }
  }

  const link = document.createElement('a');
  link.download = `AutoLayout-${state.aspectRatio.replace(':', 'x')}-${state.seed}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function exportPosterSvg(
  state: AutoLayoutState,
  layout: GeneratedLayout,
  imageUrl: string | null
): void {
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  const parts: string[] = [];
  parts.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${layout.width}" height="${layout.height}" viewBox="0 0 ${layout.width} ${layout.height}">`
  );

  if (state.layers.base) {
    parts.push(`<rect width="100%" height="100%" fill="${layout.palette.base}" />`);
  }

  if (state.layers.image && imageUrl && !state.randomSlice && layout.imageFrame) {
    const f = layout.imageFrame;
    parts.push(
      `<image href="${imageUrl}" x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" preserveAspectRatio="xMidYMid slice" />`
    );
  }

  if (state.layers.zones) {
    for (const z of layout.zones) {
      parts.push(
        `<rect x="${z.rect.x}" y="${z.rect.y}" width="${z.rect.w}" height="${z.rect.h}" fill="${z.fill}" opacity="${z.opacity}" />`
      );
    }
  }

  if (state.layers.lines) {
    for (const ln of layout.lines) {
      parts.push(
        `<line x1="${ln.x1}" y1="${ln.y1}" x2="${ln.x2}" y2="${ln.y2}" stroke="${layout.palette.lineColor}" stroke-width="${ln.width}" opacity="${ln.opacity}" ${
          ln.dashed ? 'stroke-dasharray="4 4"' : ''
        } />`
      );
    }
    for (const cv of layout.curves) {
      parts.push(
        `<path d="${cv.d}" fill="none" stroke="${layout.palette.lineColor}" stroke-width="${cv.width}" opacity="${cv.opacity}" ${
          cv.dashed ? 'stroke-dasharray="5 5"' : ''
        } />`
      );
    }
  }

  const minDim = Math.min(layout.width, layout.height);
  const displayCfg = state.fontRoles.display;
  const supportCfg = state.fontRoles.support;

  for (const block of layout.titleBlocks) {
    if (block.kind === 'large' && !state.layers.title) continue;
    if (block.kind === 'small' && !state.layers.small) continue;
    const ov = state.textOverrides[block.id] ?? {};
    const left = block.x + ((ov.xOffset ?? 0) / 100) * layout.width;
    const top = block.y + ((ov.yOffset ?? 0) / 100) * layout.height;
    const widthPx =
      ov.widthOverride !== undefined ? (ov.widthOverride / 100) * layout.width : block.maxWidth;
    const isLarge = block.kind === 'large';
    const fontSize =
      minDim *
      (isLarge ? 0.088 : 0.044) *
      (isLarge ? state.titleOverallSize : state.smallTextSize) *
      block.fontScale *
      displayCfg.sizeScale;

    const anchor = block.align === 'center' ? 'middle' : block.align === 'right' ? 'end' : 'start';
    const ax =
      block.align === 'center' ? left + widthPx / 2 : block.align === 'right' ? left + widthPx : left;
    const headlineText = ov.headline ?? applyCaseMode(block.headline, displayCfg.caseMode);
    const supportText = ov.support ?? applyCaseMode(block.support, supportCfg.caseMode);
    const wmAttr = block.vertical ? ' writing-mode="tb"' : '';

    let cy = top + fontSize;
    for (const line of headlineText.split('\n')) {
      parts.push(
        `<text x="${ax}" y="${cy}" text-anchor="${anchor}"${wmAttr} fill="${
          block.inkOverride ?? layout.palette.ink
        }" font-family='${esc(displayCfg.fontFamily)}' font-weight="${displayCfg.weight}" font-size="${fontSize}">${esc(
          line
        )}</text>`
      );
      cy += fontSize * displayCfg.lineHeight;
    }
    if (supportText) {
      const sSize = minDim * (isLarge ? 0.022 : 0.0155) * state.smallTextSize * supportCfg.sizeScale;
      parts.push(
        `<text x="${ax}" y="${cy + state.rhythm.mainTitleAfterGap}" text-anchor="${anchor}" fill="${
          layout.palette.mutedInk
        }" font-family='${esc(supportCfg.fontFamily)}' font-weight="${supportCfg.weight}" font-size="${sSize}">${esc(
          supportText
        )}</text>`
      );
    }
  }

  parts.push('</svg>');
  const blob = new Blob([parts.join('\n')], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = `AutoLayout-${state.aspectRatio.replace(':', 'x')}-${state.seed}.svg`;
  link.href = url;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
