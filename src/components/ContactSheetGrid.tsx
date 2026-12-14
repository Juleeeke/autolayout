import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowsOutSimple, Star } from '@phosphor-icons/react';
import { ArtworkItem, AutoLayoutState, PhotoSaliencyMap } from '../types/autolayout';
import { generateLayout } from '../engine/layoutEngine';
import { PosterSurface } from './PosterCanvas';

interface ContactSheetGridProps {
  variants: AutoLayoutState[];
  columns: 2 | 3;
  artworks: ArtworkItem[];
  saliencyMap: PhotoSaliencyMap | null;
  onPromoteVariant: (variant: AutoLayoutState) => void;
  onPinVariant: (variant: AutoLayoutState) => void;
}

export const ContactSheetGrid: React.FC<ContactSheetGridProps> = ({
  variants,
  columns,
  artworks,
  saliencyMap,
  onPromoteVariant,
  onPinVariant,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [boxSize, setBoxSize] = useState({ w: 860, h: 700 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      setBoxSize({
        w: Math.max(320, el.clientWidth - 40),
        h: Math.max(320, el.clientHeight - 40),
      });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const computed = useMemo(() => {
    return variants.map((v) => {
      const imgUrl =
        v.customImageUrl ?? artworks.find((a) => a.id === v.activeArtworkId)?.dataUrl ?? null;
      const layout = generateLayout(v, saliencyMap);
      return { state: v, layout, imgUrl };
    });
  }, [artworks, saliencyMap, variants]);

  const gap = 16;
  const rows = columns;
  const maxCellW = (boxSize.w - gap * (columns - 1)) / columns;
  const maxCellH = (boxSize.h - gap * (rows - 1)) / rows - 26;

  return (
    <div ref={containerRef} className="contact-sheet-viewport">
      <div
        className="contact-sheet-grid"
        style={{
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          gap,
        }}
      >
        {computed.map((item, idx) => {
          const scale = Math.min(
            maxCellW / item.layout.width,
            Math.max(120, maxCellH) / item.layout.height,
            0.52
          );
          return (
            <motion.div
              key={`${item.state.seed}-${idx}`}
              className="contact-card"
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 26,
                delay: idx * 0.04,
              }}
              onClick={() => onPromoteVariant(item.state)}
              title="Click to open in Single Artboard"
            >
              <div className="contact-card-preview">
                <PosterSurface
                  state={item.state}
                  layout={item.layout}
                  imageUrl={item.imgUrl}
                  scale={scale}
                  idPrefix={`cs-${idx}`}
                />
              </div>
              <div className="contact-card-bar">
                <span className="contact-seed">
                  #{String(idx + 1).padStart(2, '0')} · {item.state.seed}
                </span>
                <div className="contact-card-actions">
                  <button
                    type="button"
                    className="cc-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onPinVariant(item.state);
                    }}
                    title="Keep to Inspiration Board"
                  >
                    <Star size={12} weight="regular" />
                  </button>
                  <button
                    type="button"
                    className="cc-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onPromoteVariant(item.state);
                    }}
                    title="Open in Single Artboard"
                  >
                    <ArrowsOutSimple size={12} weight="regular" />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
