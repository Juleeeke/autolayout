import React from 'react';
import { GitMerge, Star, Trash2 } from 'lucide-react';
import { SavedCard } from '../types/autolayout';
import { resolvePalette } from '../utils/color';

interface SavedBoardTrayProps {
  cards: SavedCard[];
  onKeepCurrent: () => void;
  onRestoreCard: (card: SavedCard) => void;
  onRemixCard: (card: SavedCard) => void;
  onDeleteCard: (id: string) => void;
}

export const SavedBoardTray: React.FC<SavedBoardTrayProps> = ({
  cards,
  onKeepCurrent,
  onRestoreCard,
  onRemixCard,
  onDeleteCard,
}) => {
  return (
    <div className="saved-tray">
      <button
        type="button"
        className="keep-current-btn"
        onClick={onKeepCurrent}
        title="Pin current layout to inspiration board (K)"
      >
        <Star size={12} />
        <span>Keep</span>
      </button>

      <div className="saved-cards-strip">
        {cards.length === 0 ? (
          <span className="saved-empty-hint">
            灵感板暂无收藏 · 点击 Keep 收藏满意版式，支持一键回溯或「杂交」融合配色与骨架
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
                  <small>{card.snapshot.aspectRatio} · #{card.snapshot.seed.toString().slice(-4)}</small>
                </span>
                <button
                  type="button"
                  className="saved-mini-btn remix"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemixCard(card);
                  }}
                  title="杂交 Remix：采用此卡的网格骨架 + 当前配色与字体"
                >
                  <GitMerge size={11} />
                </button>
                <button
                  type="button"
                  className="saved-mini-btn del"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteCard(card.id);
                  }}
                  title="Remove from board"
                >
                  <Trash2 size={10} />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
