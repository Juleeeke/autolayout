import React, { useEffect, useRef, useState } from 'react';
import {
  AutoLayoutState,
  CustomTextOverride,
  GeneratedLayout,
  LayoutDecor,
  LayoutTitleBlock,
} from '../types/autolayout';
import { applyCaseMode } from '../engine/layoutEngine';

function DecorMark({ decor }: { decor: LayoutDecor }) {
  const { x, y, size, color, opacity, kind, label } = decor;

  if (kind === 'swiss-square') {
    const s = size;
    const u = s / 3;
    return (
      <g transform={`translate(${x}, ${y})`} opacity={opacity} stroke={color} fill="none" strokeWidth={1.6}>
        <rect x={0} y={0} width={s} height={s} />
        <rect x={u} y={u} width={u} height={u} />
        <line x1={u} y1={0} x2={u} y2={s} />
        <line x1={u * 2} y1={0} x2={u * 2} y2={s} />
        <line x1={0} y1={u} x2={s} y2={u} />
        <line x1={0} y1={u * 2} x2={s} y2={u * 2} />
      </g>
    );
  }

  if (kind === 'bracket-mark') {
    const s = size;
    const arm = s * 0.34;
    return (
      <g transform={`translate(${x}, ${y})`} opacity={opacity} stroke={color} fill="none" strokeWidth={2.4}>
        <path d={`M ${arm} 0 L 0 0 L 0 ${s} L ${arm} ${s}`} />
        <path d={`M ${s - arm} 0 L ${s} 0 L ${s} ${s} L ${s - arm} ${s}`} />
        <line x1={s * 0.3} y1={s * 0.5} x2={s * 0.7} y2={s * 0.5} />
        <line x1={s * 0.5} y1={s * 0.28} x2={s * 0.5} y2={s * 0.72} />
      </g>
    );
  }

  if (kind === 'clover') {
    const r = size * 0.26;
    const c = size * 0.5;
    return (
      <g transform={`translate(${x}, ${y})`} opacity={opacity} fill={color}>
        <circle cx={c} cy={c - r * 0.85} r={r} />
        <circle cx={c} cy={c + r * 0.85} r={r} />
        <circle cx={c - r * 0.85} cy={c} r={r} />
        <circle cx={c + r * 0.85} cy={c} r={r} />
      </g>
    );
  }

  if (kind === 'fan') {
    const r = size * 0.62;
    return (
      <g transform={`translate(${x + size * 0.5}, ${y + size * 0.75})`} opacity={opacity} fill={color}>
        <path d={`M 0 0 L ${-r * 0.88} ${-r * 0.46} A ${r} ${r} 0 0 1 ${r * 0.88} ${-r * 0.46} Z`} />
      </g>
    );
  }

  if (kind === 'seal-zh') {
    const r = size * 0.48;
    return (
      <g transform={`translate(${x + r}, ${y + r})`} opacity={opacity}>
        <circle cx={0} cy={0} r={r} fill="none" stroke={color} strokeWidth={1.6} />
        <circle cx={0} cy={0} r={r * 0.82} fill="none" stroke={color} strokeWidth={0.8} strokeDasharray="3 2" />
        <text
          x={0}
          y={r * 0.3}
          textAnchor="middle"
          fill={color}
          fontSize={r * 0.96}
          fontFamily='"Noto Serif SC", serif'
          fontWeight={700}
        >
          {label || '格'}
        </text>
      </g>
    );
  }

  if (kind === 'signature') {
    const isRightHalf = x > 420;
    return (
      <g transform={`translate(${x}, ${y + size * 0.7})`} opacity={opacity}>
        <text
          x={0}
          y={0}
          textAnchor={isRightHalf ? 'end' : 'start'}
          fill={color}
          fontSize={size * 0.66}
          fontFamily='"Alex Brush", "Cormorant Garamond", cursive'
          fontStyle="italic"
        >
          {label || 'ala studio'}
        </text>
      </g>
    );
  }

  return (
    <g transform={`translate(${x}, ${y})`} opacity={opacity} fill={color}>
      <text x={0} y={10} fontSize={7.5} fontFamily='"IBM Plex Mono", monospace' letterSpacing={1.4} opacity={0.7}>
        STRUCTURE MEETS CHANCE
      </text>
      <text x={0} y={28} fontSize={18} fontFamily='"Bebas Neue", "Oswald", sans-serif' letterSpacing={1.8}>
        {label || 'ALA STUDIO'}
      </text>
      <text x={0} y={39} fontSize={7.5} fontFamily='"IBM Plex Mono", monospace' letterSpacing={1} opacity={0.68}>
        Edition · 1.0
      </text>
    </g>
  );
}

interface PosterSurfaceProps {
  state: AutoLayoutState;
  layout: GeneratedLayout;
  imageUrl: string | null;
  scale: number;
  interactive?: boolean;
  selectedBlockId?: string | null;
  onSelectBlock?: (id: string | null) => void;
  onUpdateTextOverride?: (blockId: string, patch: Partial<CustomTextOverride>) => void;
  idPrefix?: string;
}

export const PosterSurface: React.FC<PosterSurfaceProps> = ({
  state,
  layout,
  imageUrl,
  scale,
  interactive = false,
  selectedBlockId = null,
  onSelectBlock,
  onUpdateTextOverride,
  idPrefix = 'main',
}) => {
  const handleDragStart = (
    e: React.MouseEvent,
    block: LayoutTitleBlock,
    mode: 'move' | 'resize-e' | 'resize-w'
  ) => {
    if (!interactive || !state.unlockText || !onUpdateTextOverride) return;
    e.stopPropagation();
    e.preventDefault();
    onSelectBlock?.(block.id);

    const startX = e.clientX;
    const startY = e.clientY;
    const currentOverride = state.textOverrides[block.id] ?? {};
    const initXOff = currentOverride.xOffset ?? 0;
    const initYOff = currentOverride.yOffset ?? 0;
    const initW = currentOverride.widthOverride ?? (block.maxWidth / layout.width) * 100;

    const onMove = (ev: MouseEvent) => {
      const dxPx = (ev.clientX - startX) / scale;
      const dyPx = (ev.clientY - startY) / scale;
      if (mode === 'move') {
        onUpdateTextOverride(block.id, {
          xOffset: initXOff + (dxPx / layout.width) * 100,
          yOffset: initYOff + (dyPx / layout.height) * 100,
        });
      } else if (mode === 'resize-e') {
        const nextW = Math.max(16, Math.min(92, initW + (dxPx / layout.width) * 100));
        onUpdateTextOverride(block.id, { widthOverride: nextW });
      } else if (mode === 'resize-w') {
        const deltaPct = (dxPx / layout.width) * 100;
        const nextW = Math.max(16, Math.min(92, initW - deltaPct));
        onUpdateTextOverride(block.id, {
          widthOverride: nextW,
          xOffset: initXOff + deltaPct,
        });
      }
    };

    const onUp = () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const tuneFilter = `contrast(${state.canvasTune.contrast}%) saturate(${state.canvasTune.saturation}%) brightness(${state.canvasTune.brightness}%)`;
  const minDim = Math.min(layout.width, layout.height);

  const forceLightInkOverPhotoBand =
    state.layers.image &&
    !state.randomSlice &&
    !layout.imageFramedInset &&
    layout.imageFrame?.w === layout.width;

  const primaryInk = forceLightInkOverPhotoBand && !layout.palette.isDark ? '#EFF2EA' : layout.palette.ink;
  const secondaryInk =
    forceLightInkOverPhotoBand && !layout.palette.isDark ? 'rgba(239,242,234,0.72)' : layout.palette.mutedInk;
  const dashColor = state.colorMode === 'experiment' ? layout.palette.accent : primaryInk;

  return (
    <div
      className="poster-scale-wrapper"
      style={{
        width: layout.width * scale,
        height: layout.height * scale,
      }}
    >
      <div
        className="poster-surface"
        style={{
          width: layout.width,
          height: layout.height,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          backgroundColor: state.layers.base ? layout.palette.base : 'transparent',
          filter: tuneFilter,
        }}
      >
        {!state.layers.base && <div className="poster-transparent-grid" />}

        {state.layers.image && imageUrl && !state.randomSlice && layout.imageFrame && (
          <div
            className="poster-layer-image"
            style={{
              left: layout.imageFrame.x,
              top: layout.imageFrame.y,
              width: layout.imageFrame.w,
              height: layout.imageFrame.h,
            }}
          >
            <img src={imageUrl} alt="Poster artwork" draggable={false} />
          </div>
        )}

        {state.layers.image &&
          imageUrl &&
          state.randomSlice &&
          layout.imageSlices.map((sl) => (
            <div
              key={sl.id}
              className="poster-layer-image poster-image-slice"
              style={{
                left: sl.destRect.x,
                top: sl.destRect.y,
                width: sl.destRect.w,
                height: sl.destRect.h,
                opacity: sl.opacity,
                filter: sl.grayscale ? 'grayscale(92%) contrast(1.06)' : undefined,
              }}
            >
              <img
                src={imageUrl}
                alt="Sliced artwork"
                draggable={false}
                style={{
                  objectPosition: `${Math.round(sl.cropX * 100)}% ${Math.round(sl.cropY * 100)}%`,
                }}
              />
            </div>
          ))}

        {state.layers.zones &&
          layout.zones.map((z) => (
            <div
              key={z.id}
              className="poster-layer-zone"
              style={{
                left: z.rect.x,
                top: z.rect.y,
                width: z.rect.w,
                height: z.rect.h,
                backgroundColor: z.fill,
                opacity: z.opacity,
                backdropFilter: z.blur ? 'blur(5px)' : undefined,
                transform: z.rotation ? `rotate(${z.rotation}deg)` : undefined,
              }}
            />
          ))}

        {state.layers.graphics && layout.watermark && (
          <div
            className="poster-layer-watermark"
            style={{
              left: layout.watermark.x,
              top: layout.watermark.y,
              fontSize: layout.watermark.fontSize,
              fontFamily: layout.watermark.fontFamily,
              fontStyle: layout.watermark.italic ? 'italic' : 'normal',
              color: primaryInk,
              opacity: layout.watermark.opacity,
              transform: `translate(-50%, -50%) rotate(${layout.watermark.rotation}deg)`,
            }}
          >
            {layout.watermark.text}
          </div>
        )}

        <svg
          className="poster-layer-svg"
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          width={layout.width}
          height={layout.height}
        >
          <defs>
            {layout.gridPatches.map((gp) => {
              const sp = gp.spacing;
              const patId = `pat-${idPrefix}-${gp.id}`;
              if (gp.kind === 'dots') {
                return (
                  <pattern key={patId} id={patId} width={sp} height={sp} patternUnits="userSpaceOnUse">
                    <circle cx={sp / 2} cy={sp / 2} r={1.2} fill={layout.palette.lineColor} />
                  </pattern>
                );
              }
              if (gp.kind === 'crosshatch') {
                return (
                  <pattern key={patId} id={patId} width={sp} height={sp} patternUnits="userSpaceOnUse">
                    <path
                      d={`M 0 ${sp} L ${sp} 0 M 0 0 L ${sp} ${sp}`}
                      stroke={layout.palette.lineColor}
                      strokeWidth={0.75}
                      fill="none"
                    />
                  </pattern>
                );
              }
              return (
                <pattern key={patId} id={patId} width={sp} height={sp} patternUnits="userSpaceOnUse">
                  <path
                    d={`M ${sp} 0 L 0 0 0 ${sp}`}
                    stroke={layout.palette.lineColor}
                    strokeWidth={0.65}
                    fill="none"
                  />
                </pattern>
              );
            })}
          </defs>

          {state.layers.grid &&
            layout.gridPatches.map((gp) => (
              <rect
                key={gp.id}
                x={gp.rect.x}
                y={gp.rect.y}
                width={gp.rect.w}
                height={gp.rect.h}
                fill={`url(#pat-${idPrefix}-${gp.id})`}
                opacity={gp.opacity}
              />
            ))}

          {state.layers.lines &&
            layout.lines.map((ln) => (
              <line
                key={ln.id}
                x1={ln.x1}
                y1={ln.y1}
                x2={ln.x2}
                y2={ln.y2}
                stroke={layout.palette.lineColor}
                strokeWidth={ln.width}
                strokeDasharray={ln.dashed ? '4 4' : undefined}
                opacity={ln.opacity}
              />
            ))}

          {state.layers.lines &&
            layout.curves.map((cv) => (
              <path
                key={cv.id}
                d={cv.d}
                fill="none"
                stroke={layout.palette.lineColor}
                strokeWidth={cv.width}
                strokeDasharray={cv.dashed ? '5 5' : undefined}
                opacity={cv.opacity}
              />
            ))}

          {state.layers.nodes &&
            layout.nodes.map((nd) => {
              if (nd.kind === 'cross') {
                const h = nd.size * 0.55;
                return (
                  <g key={nd.id} stroke={layout.palette.lineColor} strokeWidth={0.9} opacity={nd.opacity}>
                    <line x1={nd.x - h} y1={nd.y} x2={nd.x + h} y2={nd.y} />
                    <line x1={nd.x} y1={nd.y - h} x2={nd.x} y2={nd.y + h} />
                  </g>
                );
              }
              if (nd.kind === 'ring') {
                return (
                  <circle
                    key={nd.id}
                    cx={nd.x}
                    cy={nd.y}
                    r={nd.size * 0.55}
                    fill="none"
                    stroke={layout.palette.lineColor}
                    strokeWidth={0.9}
                    opacity={nd.opacity}
                  />
                );
              }
              if (nd.kind === 'tick-h') {
                return (
                  <line
                    key={nd.id}
                    x1={nd.x - nd.size}
                    y1={nd.y}
                    x2={nd.x + nd.size}
                    y2={nd.y}
                    stroke={layout.palette.lineColor}
                    strokeWidth={1}
                    opacity={nd.opacity}
                  />
                );
              }
              return (
                <circle
                  key={nd.id}
                  cx={nd.x}
                  cy={nd.y}
                  r={Math.max(1.5, nd.size * 0.34)}
                  fill={layout.palette.lineColor}
                  opacity={nd.opacity}
                />
              );
            })}

          {state.layers.decor && layout.decors.map((d) => <DecorMark key={d.id} decor={d} />)}
        </svg>

        {/* Layer: Title Groups (Horizontal + Native Vertical CJK + Photo Saliency Scrim) */}
        {layout.titleBlocks.map((block) => {
          if (block.kind === 'large' && !state.layers.title) return null;
          if (block.kind === 'small' && !state.layers.small) return null;

          const ov = state.textOverrides[block.id] ?? {};
          const left = block.x + ((ov.xOffset ?? 0) / 100) * layout.width;
          const top = block.y + ((ov.yOffset ?? 0) / 100) * layout.height;
          const widthPx =
            ov.widthOverride !== undefined ? (ov.widthOverride / 100) * layout.width : block.maxWidth;

          const displayCfg = state.fontRoles.display;
          const supportCfg = state.fontRoles.support;
          const metaCfg = state.fontRoles.meta;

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

          const isSelected = interactive && state.unlockText && selectedBlockId === block.id;
          const blockInk = block.inkOverride ?? primaryInk;
          const blockSubInk = block.inkOverride ? `${block.inkOverride}B8` : secondaryInk;
          const isVert = Boolean(block.vertical);

          const alignItems =
            block.align === 'center' ? 'center' : block.align === 'right' ? 'flex-end' : 'flex-start';

          const renderDash = () => (
            <div
              className="poster-dash-rule"
              style={{
                width: isVert ? state.rhythm.dashThickness : isLarge ? 42 : 24,
                height: isVert ? (isLarge ? 42 : 24) : state.rhythm.dashThickness,
                backgroundColor: block.inkOverride ?? dashColor,
                marginTop: isVert ? 0 : state.rhythm.dashGap * 0.45,
                marginBottom: isVert ? 0 : state.rhythm.dashGap * 0.45,
                marginLeft: isVert ? state.rhythm.dashGap * 0.5 : 0,
                marginRight: isVert ? state.rhythm.dashGap * 0.5 : 0,
              }}
            />
          );

          return (
            <div
              key={block.id}
              className={`poster-title-block ${isVert ? 'vertical-cjk' : ''} ${
                interactive && state.unlockText ? 'unlocked' : ''
              } ${isSelected ? 'selected' : ''}`}
              style={{
                left,
                top,
                width: isVert ? 'auto' : widthPx,
                maxHeight: isVert ? layout.height * 0.72 : undefined,
                textAlign: isVert ? 'left' : block.align,
                alignItems: isVert ? 'flex-start' : alignItems,
                color: blockInk,
                backgroundColor: block.scrimColor
                  ? `${block.scrimColor}${Math.round((block.scrimOpacity ?? 0.4) * 255)
                      .toString(16)
                      .padStart(2, '0')}`
                  : undefined,
                backdropFilter: block.scrimColor ? 'blur(4px)' : undefined,
                borderRadius: block.scrimColor ? 4 : undefined,
                padding: block.scrimColor ? '10px 14px' : undefined,
              }}
              onClick={(e) => {
                if (!interactive || !state.unlockText) return;
                e.stopPropagation();
                onSelectBlock?.(block.id);
              }}
              onMouseDown={(e) => {
                if (!interactive || !state.unlockText) return;
                const target = e.target as HTMLElement;
                if (target.isContentEditable) return;
                handleDragStart(e, block, 'move');
              }}
            >
              {isSelected && (
                <>
                  <div
                    className="bbox-drag-bar"
                    onMouseDown={(e) => handleDragStart(e, block, 'move')}
                    title="Drag to move"
                  />
                  <span className="bbox-handle nw" />
                  <span className="bbox-handle n" />
                  <span className="bbox-handle ne" />
                  <span
                    className="bbox-handle e"
                    onMouseDown={(e) => handleDragStart(e, block, 'resize-e')}
                  />
                  <span className="bbox-handle se" />
                  <span className="bbox-handle s" />
                  <span className="bbox-handle sw" />
                  <span
                    className="bbox-handle w"
                    onMouseDown={(e) => handleDragStart(e, block, 'resize-w')}
                  />
                </>
              )}

              {block.showDash && block.dashPosition === 'top' && renderDash()}

              {eyebrowText && (
                <div
                  className="poster-eyebrow"
                  contentEditable={interactive && state.unlockText}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    onUpdateTextOverride?.(block.id, { eyebrow: e.currentTarget.innerText })
                  }
                  style={{
                    fontFamily: metaCfg.fontFamily,
                    fontWeight: metaCfg.weight,
                    fontStyle: metaCfg.italic ? 'italic' : 'normal',
                    fontSize: metaPx,
                    letterSpacing: `${metaCfg.letterSpacing + 0.08}em`,
                    lineHeight: metaCfg.lineHeight,
                    color: blockSubInk,
                    marginBottom: isVert ? 0 : Math.max(4, state.rhythm.supportAfterGap * 0.45),
                  }}
                >
                  {eyebrowText}
                </div>
              )}

              <div
                className="poster-headline"
                contentEditable={interactive && state.unlockText}
                suppressContentEditableWarning
                onBlur={(e) =>
                  onUpdateTextOverride?.(block.id, { headline: e.currentTarget.innerText })
                }
                style={{
                  fontFamily: displayCfg.fontFamily,
                  fontWeight: displayCfg.weight,
                  fontStyle: displayCfg.italic ? 'italic' : 'normal',
                  fontSize: baseHeadlinePx,
                  letterSpacing: `${displayCfg.letterSpacing + (isVert ? 0.08 : 0)}em`,
                  lineHeight: isVert ? Math.max(1.2, displayCfg.lineHeight) : displayCfg.lineHeight,
                  marginBottom: isVert ? 0 : state.rhythm.mainTitleAfterGap,
                }}
              >
                {headlineText}
              </div>

              {block.showDash && block.dashPosition === 'middle' && renderDash()}

              {supportText && (
                <div
                  className="poster-support"
                  contentEditable={interactive && state.unlockText}
                  suppressContentEditableWarning
                  onBlur={(e) =>
                    onUpdateTextOverride?.(block.id, { support: e.currentTarget.innerText })
                  }
                  style={{
                    fontFamily: supportCfg.fontFamily,
                    fontWeight: supportCfg.weight,
                    fontStyle: supportCfg.italic ? 'italic' : 'normal',
                    fontSize: supportPx,
                    letterSpacing: `${supportCfg.letterSpacing + 0.03}em`,
                    lineHeight: supportCfg.lineHeight,
                    color: blockSubInk,
                    marginBottom: isVert ? 0 : state.rhythm.supportAfterGap * 0.35,
                  }}
                >
                  {supportText}
                </div>
              )}

              {block.showDash && block.dashPosition === 'bottom' && renderDash()}
            </div>
          );
        })}

        {state.layers.small &&
          layout.poetryBlocks.map((pb) => (
            <div
              key={pb.id}
              className={`poster-poetry-block ${pb.vertical ? 'vertical-cjk' : ''}`}
              style={{
                left: pb.x,
                top: pb.y,
                width: pb.vertical ? 'auto' : pb.maxWidth,
                textAlign: pb.vertical ? 'left' : pb.align,
                fontFamily: state.fontRoles.meta.fontFamily,
                fontSize: pb.fontSize,
                lineHeight: 1.55,
                letterSpacing: '0.03em',
                color: secondaryInk,
                opacity: pb.opacity,
              }}
            >
              {pb.lines.map((line, idx) => (
                <div key={idx}>{line}</div>
              ))}
            </div>
          ))}
      </div>
    </div>
  );
};

interface PosterCanvasProps {
  state: AutoLayoutState;
  layout: GeneratedLayout;
  imageUrl: string | null;
  showRulers: boolean;
  selectedBlockId: string | null;
  onSelectBlock: (id: string | null) => void;
  onUpdateTextOverride: (blockId: string, patch: Partial<CustomTextOverride>) => void;
  onDropImageFile: (file: File) => void;
}

export const PosterCanvas: React.FC<PosterCanvasProps> = ({
  state,
  layout,
  imageUrl,
  showRulers,
  selectedBlockId,
  onSelectBlock,
  onUpdateTextOverride,
  onDropImageFile,
}) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [stageSize, setStageSize] = useState({ w: 860, h: 740 });
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const update = () => {
      setStageSize({
        w: Math.max(260, el.clientWidth - 76),
        h: Math.max(260, el.clientHeight - 86),
      });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const fitScale = Math.min(stageSize.w / layout.width, stageSize.h / layout.height, 1);
  const displayScale = fitScale * (state.zoom / 100);

  const rulerTicksH = Array.from({ length: 24 }, (_, i) => i * 100);
  const rulerTicksV = Array.from({ length: 18 }, (_, i) => i * 100);

  return (
    <div
      ref={viewportRef}
      className={`poster-stage-viewport ${showRulers ? 'with-rulers' : ''} ${
        isDraggingOver ? 'drag-active' : ''
      }`}
      onClick={() => onSelectBlock(null)}
      onMouseMove={(e) => {
        if (!showRulers || !viewportRef.current) return;
        const rect = viewportRef.current.getBoundingClientRect();
        setCursorPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
      onMouseLeave={() => setCursorPos(null)}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDraggingOver(true);
      }}
      onDragLeave={() => setIsDraggingOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDraggingOver(false);
        const file = e.dataTransfer.files?.[0];
        if (file && file.type.startsWith('image/')) {
          onDropImageFile(file);
        }
      }}
    >
      {/* PS/AI/CDR Pixel Rulers */}
      {showRulers && (
        <>
          <div className="ruler-corner">px</div>
          <div className="ruler-h">
            {rulerTicksH.map((t) => (
              <div key={t} className="ruler-tick-h" style={{ left: t }}>
                <span>{t}</span>
              </div>
            ))}
            {cursorPos && (
              <div className="ruler-marker-h" style={{ left: Math.max(0, cursorPos.x - 18) }} />
            )}
          </div>
          <div className="ruler-v">
            {rulerTicksV.map((t) => (
              <div key={t} className="ruler-tick-v" style={{ top: t }}>
                <span>{t}</span>
              </div>
            ))}
            {cursorPos && (
              <div className="ruler-marker-v" style={{ top: Math.max(0, cursorPos.y - 18) }} />
            )}
          </div>
        </>
      )}

      <div className="artboard-assembly">
        <div className="artboard-label">
          <span>Artboard 01</span>
          <span className="artboard-dim">
            {layout.width} × {layout.height} px · {state.aspectRatio}
          </span>
        </div>
        <PosterSurface
          state={state}
          layout={layout}
          imageUrl={imageUrl}
          scale={displayScale}
          interactive
          selectedBlockId={selectedBlockId}
          onSelectBlock={onSelectBlock}
          onUpdateTextOverride={onUpdateTextOverride}
          idPrefix="stage"
        />
      </div>

      {isDraggingOver && (
        <div className="drop-overlay">
          <span>松开鼠标导入图片 · 自动提取配色并启用智能避让 · Drop Image</span>
        </div>
      )}
    </div>
  );
};
