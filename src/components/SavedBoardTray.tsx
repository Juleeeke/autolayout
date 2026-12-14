import React from 'react';
import { GitMerge, Minus, Plus, Star, Trash } from '@phosphor-icons/react';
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
      <div className="status-left">
        <div className="status-zoom">
          <button
            type="button"
            className="sz-btn"
            onClick={() => onZoomChange(Math.max(40, zoom - 10))}
            title="Zoom out"
          >
            <Minus size={11} weight="regular" />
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
            <Plus size={11} weight="regular" />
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

      <div className="status-right">
        <button
          type="button"
          className="keep-current-btn"
          onClick={onKeepCurrent}
          title="Keep current card to Inspiration Board (K)"
        >
          <Star size={12} weight="fill" />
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
                    <GitMerge size={11} weight="regular" />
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
                    <Trash size={10} weight="regular" />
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
