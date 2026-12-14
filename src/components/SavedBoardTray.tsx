import React from 'react';
import {
  CaretLeft,
  CaretRight,
  GitMerge,
  Plus,
  Star,
  Trash,
} from '@phosphor-icons/react';
import { SavedCard } from '../types/autolayout';
import { resolvePalette } from '../utils/color';

interface SavedBoardTrayProps {
  cards: SavedCard[];
  zoom: number;
  width: number;
  height: number;
  seed: number;
  photoGuardActive: boolean;
  canUndo: boolean;
  canRedo: boolean;
  historyIndex: number;
  historyLength: number;
  onUndo: () => void;
  onRedo: () => void;
  onDraw: () => void;
  onKeepCurrent: () => void;
  onRestoreCard: (card: SavedCard) => void;
  onRemixCard: (card: SavedCard) => void;
  onDeleteCard: (id: string) => void;
}

/**
 * Authentic CorelDRAW Bottom Page Tab Bar (`< 1 的 1 > + [页 1] [收藏页...]`)
 */
export const SavedBoardTray: React.FC<SavedBoardTrayProps> = ({
  cards,
  zoom,
  width,
  height,
  seed,
  photoGuardActive,
  canUndo,
  canRedo,
  historyIndex,
  historyLength,
  onUndo,
  onRedo,
  onDraw,
  onKeepCurrent,
  onRestoreCard,
  onRemixCard,
  onDeleteCard,
}) => {
  return (
    <footer className="cdr-pagebar">
      {/* Left: CDR Page Stepper & Page Tabs */}
      <div className="cdr-page-nav">
        <button
          type="button"
          className="cdr-nav-btn"
          disabled={!canUndo}
          onClick={onUndo}
          title="上一张抽卡 (⌘Z)"
        >
          <CaretLeft size={11} weight="bold" />
        </button>
        <span className="cdr-page-counter">
          {historyIndex + 1} 的 {historyLength}
        </span>
        <button
          type="button"
          className="cdr-nav-btn"
          disabled={!canRedo}
          onClick={onRedo}
          title="下一张抽卡 (⇧⌘Z)"
        >
          <CaretRight size={11} weight="bold" />
        </button>

        <button
          type="button"
          className="cdr-nav-btn add-page"
          onClick={onDraw}
          title="新建一页 ala. 抽卡 (Space)"
        >
          <Plus size={11} weight="bold" />
        </button>

        {/* Active Page Tab */}
        <div className="cdr-page-tab active">
          <span>页 {historyIndex + 1}</span>
        </div>

        {/* Keep button to bookmark current page */}
        <button
          type="button"
          className="cdr-keep-tab"
          onClick={onKeepCurrent}
          title="收藏当前页 (K)"
        >
          <Star size={11} weight="fill" />
          <span>收藏页</span>
        </button>

        {/* Pinned Saved Pages Strip */}
        <div className="cdr-saved-tabs">
          {cards.map((card, idx) => {
            const pal = resolvePalette(
              card.snapshot.toneId,
              card.snapshot.customToneHex,
              card.snapshot.colorMode
            );
            return (
              <div
                key={card.id}
                className="cdr-page-tab saved"
                onClick={() => onRestoreCard(card)}
                title={`恢复 ${card.label} (#${card.snapshot.seed})`}
              >
                <span
                  className="cdr-tab-dot"
                  style={{ backgroundColor: pal.base, borderColor: pal.ink }}
                />
                <span>
                  藏 {idx + 1} · {card.label}
                </span>
                <button
                  type="button"
                  className="saved-mini-btn remix"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemixCard(card);
                  }}
                  title="杂交 Remix：采用此页骨架 + 当前配色与字体"
                >
                  <GitMerge size={10} weight="regular" />
                </button>
                <button
                  type="button"
                  className="saved-mini-btn del"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteCard(card.id);
                  }}
                  title="移除收藏页"
                >
                  <Trash size={9} weight="regular" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right: Clean Telemetry */}
      <div className="cdr-page-telemetry">
        <span className="status-mono">
          {width}×{height}px
        </span>
        <span className="status-sep" />
        <span className="status-mono">{zoom}%</span>
        <span className="status-sep" />
        <span className="status-mono">#{seed}</span>
        {photoGuardActive && (
          <>
            <span className="status-sep" />
            <span className="status-badge">GUARD</span>
          </>
        )}
      </div>
    </footer>
  );
};
