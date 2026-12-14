import React from 'react';
import { GitMerge, Minus, Plus, Star, Trash2 } from 'lucide-react';
import { SavedCard } from '../types/autolayout';
import { resolvePalette } from '../utils/color';

interface SavedBoardTrayProps {
  cards: SavedCard[];
  zoom: number;
  width: number;
  height: number;
  seed: number;
  photoGuardActive: boolean;
  onZoomChange: (nextZoom: number) => void;
  onKeepCurrent: () => void;
  onRestoreCard: (card: SavedCard) => void;
  onRemixCard: (card: SavedCard) => void;
  onDeleteCard: (id: string) => void;
}

export const SavedBoardTray: React.FC<SavedBoardTrayProps> = ({
  cards,
  zoom,
  width,
  height,
  seed,
  photoGuardActive,
  onZoomChange,
  onKeepCurrent,
  onRestoreCard,
  onRemixCard,
  onDeleteCard,
}) => {
  return (
    <footer className="suite-statusbar">
      {/* Left PS/AI/CDR Status Telemetry: Zoom, Document Size, Seed */}
      <div className="status-left">
        <div className="status-zoom">
          <button
            type="button"
            className="sz-btn"
            onClick={() => onZoomChange(Math.max(40, zoom - 10))}
            title="Zoom out"
          >
            <Minus size={10} />
          </button>
          <button
            type="button"
            className="sz-val"
            onClick={() => onZoomChange(88)}
            title="Reset zoom to fit (88%)"
          >
            {zoom}%
          </button>
          <button
            type="button"
            className="sz-btn"
            onClick={() => onZoomChange(Math.min(160, zoom + 10))}
            title="Zoom in"
          >
            <Plus size={10} />
          </button>
        </div>

        <span className="status-sep" />
        <span className="status-mono">
          {width} × {height} px
        </span>
        <span className="status-sep" />
        <span className="status-mono">#{seed}</span>
        {photoGuardActive && (
          <>
            <span className="status-sep" />
            <span className="status-badge">GUARD</span>
          </>
        )}
      </div>

      {/* Right Keep & Remix Inspiration Dock */}
      <div className="status-right">
        <button
          type="button"
          className="keep-current-btn"
          onClick={onKeepCurrent}
          title="Keep current card to Inspiration Board (K)"
        >
          <Star size={11} />
          <span>Keep</span>
        </button>

        <div className="saved-cards-strip">
          {cards.length === 0 ? (
            <span className="saved-empty-hint">
              Space: ala抽卡 · S: 换字 · 1/2/3: 多宫格 · K: 收藏与杂交
            </span>
          ) : (
            cards.map((card) => {
              const pal = resolvePalette(
                card.snapshot.toneId,
                card.snapshot.customToneHex,
                card.snapshot.colorMode
              );
              return (
                <div
                  key={card.id}
                  className="saved-pill"
                  onClick={() => onRestoreCard(card)}
                  title={`Restore Seed #${card.snapshot.seed}`}
                >
                  <span
                    className="saved-swatch"
                    style={{ backgroundColor: pal.base, borderColor: pal.ink }}
                  >
                    <span style={{ backgroundColor: pal.ink }} />
                  </span>
                  <span className="saved-meta">
                    <strong>{card.label}</strong>
                    <small>
                      {card.snapshot.aspectRatio} · #{card.snapshot.seed.toString().slice(-4)}
                    </small>
                  </span>
                  <button
                    type="button"
                    className="saved-mini-btn remix"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemixCard(card);
                    }}
                    title="杂交 Remix：采用此卡骨架 + 当前配色与字体"
                  >
                    <GitMerge size={10} />
                  </button>
                  <button
                    type="button"
                    className="saved-mini-btn del"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteCard(card.id);
                    }}
                    title="Remove"
                  >
                    <Trash2 size={9} />
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </footer>
  );
};
