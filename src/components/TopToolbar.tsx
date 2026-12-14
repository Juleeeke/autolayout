import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Export,
  GridFour,
  GridNine,
  LockSimple,
  LockSimpleOpen,
  Square,
  Stack,
} from '@phosphor-icons/react';
import { AspectRatioKey, AutoLayoutState, GridMode, ViewMode } from '../types/autolayout';

interface TopToolbarProps {
  state: AutoLayoutState;
  onPatchState: (patch: Partial<AutoLayoutState>) => void;
  onSwitchViewMode: (mode: ViewMode) => void;
  onOpenKit: () => void;
  onExportPng: () => void;
}

const RATIOS: AspectRatioKey[] = ['3:4', '9:16', '1:1', '4:3', '16:9', '21:9'];
const SPRING = { type: 'spring' as const, stiffness: 420, damping: 32 };

export const TopToolbar: React.FC<TopToolbarProps> = ({
  state,
  onPatchState,
  onSwitchViewMode,
  onOpenKit,
  onExportPng,
}) => {
  const [showCustomRatio, setShowCustomRatio] = useState(false);

  return (
    <header className="control-strip">
      <div className="toolbar-left">
        {/* View Mode with Framer Motion shared layoutId */}
        <div className="view-mode-group" title="Artboard View Mode">
          {(
            [
              { id: 'single', label: '1×', Icon: Square, tip: 'Single Artboard (1)' },
              { id: 'grid-4', label: '4×', Icon: GridFour, tip: '4-Up Contact Sheet (2)' },
              { id: 'grid-9', label: '9×', Icon: GridNine, tip: '9-Up Contact Sheet (3)' },
            ] as const
          ).map(({ id, label, Icon, tip }) => {
            const active = state.viewMode === id;
            return (
              <button
                key={id}
                type="button"
                className={`vm-btn ${active ? 'active' : ''}`}
                onClick={() => onSwitchViewMode(id)}
                title={tip}
              >
                {active && (
                  <motion.span
                    layoutId="vm-active-pill"
                    className="motion-pill-bg"
                    transition={SPRING}
                  />
                )}
                <Icon size={12} weight="regular" className="rel-z" />
                <span className="rel-z">{label}</span>
              </button>
            );
          })}
        </div>

        <span className="tb-divider" />

        {/* Artboard Ratio Selector */}
        <div className="ratio-group">
          <span className="strip-label">Artboard</span>
          {RATIOS.map((r) => (
            <button
              key={r}
              type="button"
              className={`ratio-pill ${state.aspectRatio === r ? 'active' : ''}`}
              onClick={() => {
                onPatchState({ aspectRatio: r });
                setShowCustomRatio(false);
              }}
            >
              {r}
            </button>
          ))}
          <div className="custom-ratio-anchor">
            <button
              type="button"
              className={`ratio-pill plus ${state.aspectRatio === 'custom' ? 'active' : ''}`}
              onClick={() => setShowCustomRatio((v) => !v)}
              title="Custom artboard ratio"
            >
              +
            </button>
            {showCustomRatio && (
              <div className="custom-ratio-popover liquid-glass">
                <div className="popover-title">Custom Ratio</div>
                <div className="popover-row">
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={state.customRatio.w}
                    onChange={(e) =>
                      onPatchState({
                        aspectRatio: 'custom',
                        customRatio: {
                          ...state.customRatio,
                          w: Math.max(1, Number(e.target.value) || 1),
                        },
                      })
                    }
                  />
                  <span>:</span>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={state.customRatio.h}
                    onChange={(e) =>
                      onPatchState({
                        aspectRatio: 'custom',
                        customRatio: {
                          ...state.customRatio,
                          h: Math.max(1, Number(e.target.value) || 1),
                        },
                      })
                    }
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        <span className="tb-divider" />

        {/* Grid Mode with shared layoutId */}
        <div className="strip-seg-group">
          <span className="strip-label">Grid</span>
          {(
            [
              { id: 'orthogonal', label: 'Ortho' },
              { id: 'non-orthogonal', label: 'Non-O' },
              { id: 'math-curve', label: 'Curve' },
            ] as Array<{ id: GridMode; label: string }>
          ).map((g) => {
            const active = state.gridMode === g.id;
            return (
              <button
                key={g.id}
                type="button"
                className={`strip-pill ${active ? 'active' : ''}`}
                onClick={() => onPatchState({ gridMode: g.id })}
              >
                {active && (
                  <motion.span
                    layoutId="grid-mode-pill"
                    className="motion-pill-bg"
                    transition={SPRING}
                  />
                )}
                <span className="rel-z">{g.label}</span>
              </button>
            );
          })}
        </div>

        <span className="tb-divider" />

        {/* Writing Direction with shared layoutId */}
        <div className="strip-seg-group">
          {(
            [
              { id: 'horizontal', label: '横排' },
              { id: 'vertical', label: '竖排' },
            ] as const
          ).map((d) => {
            const active = state.writingDirection === d.id;
            return (
              <button
                key={d.id}
                type="button"
                className={`strip-pill ${active ? 'active' : ''}`}
                onClick={() => onPatchState({ writingDirection: d.id })}
              >
                {active && (
                  <motion.span
                    layoutId="dir-mode-pill"
                    className="motion-pill-bg"
                    transition={SPRING}
                  />
                )}
                <span className="rel-z">{d.label}</span>
              </button>
            );
          })}
        </div>

        <span className="tb-divider" />

        {/* Direct Text Edit */}
        <button
          type="button"
          className={`unlock-btn ${state.unlockText ? 'active' : ''}`}
          onClick={() => onPatchState({ unlockText: !state.unlockText, viewMode: 'single' })}
          title="Unlock direct text editing & dragging (V)"
        >
          {state.unlockText ? (
            <LockSimpleOpen size={12} weight="regular" />
          ) : (
            <LockSimple size={12} weight="regular" />
          )}
          <span>{state.unlockText ? 'Unlocked' : 'Unlock text'}</span>
        </button>
      </div>

      <div className="toolbar-right">
        <button
          type="button"
          className="theme-btn"
          onClick={onOpenKit}
          title="Campaign Kit: multi-ratio batch export"
        >
          <Stack size={12} weight="regular" />
          <span>Kit</span>
        </button>

        <button
          type="button"
          className="tb-export-btn"
          onClick={onExportPng}
          title="Export high-res 2x PNG (E)"
        >
          <Export size={12} weight="bold" />
          <span>Export</span>
        </button>
      </div>
    </header>
  );
};
