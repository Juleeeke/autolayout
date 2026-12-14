import React, { useState } from 'react';
import {
  Download,
  Grid2x2,
  Grid3x3,
  Layers,
  Lock,
  Square,
  Unlock,
} from 'lucide-react';
import { AspectRatioKey, AutoLayoutState, GridMode, ViewMode } from '../types/autolayout';

interface TopToolbarProps {
  state: AutoLayoutState;
  onPatchState: (patch: Partial<AutoLayoutState>) => void;
  onSwitchViewMode: (mode: ViewMode) => void;
  onOpenKit: () => void;
  onExportPng: () => void;
}

const RATIOS: AspectRatioKey[] = ['3:4', '9:16', '1:1', '4:3', '16:9', '21:9'];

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
        {/* View Mode: 1x / 4x / 9x */}
        <div className="view-mode-group" title="Artboard View Mode">
          <button
            type="button"
            className={`vm-btn ${state.viewMode === 'single' ? 'active' : ''}`}
            onClick={() => onSwitchViewMode('single')}
            title="Single Artboard (1)"
          >
            <Square size={11} />
            <span>1×</span>
          </button>
          <button
            type="button"
            className={`vm-btn ${state.viewMode === 'grid-4' ? 'active' : ''}`}
            onClick={() => onSwitchViewMode('grid-4')}
            title="4-Up Contact Sheet (2)"
          >
            <Grid2x2 size={11} />
            <span>4×</span>
          </button>
          <button
            type="button"
            className={`vm-btn ${state.viewMode === 'grid-9' ? 'active' : ''}`}
            onClick={() => onSwitchViewMode('grid-9')}
            title="9-Up Contact Sheet (3)"
          >
            <Grid3x3 size={11} />
            <span>9×</span>
          </button>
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
              <div className="custom-ratio-popover">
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

        {/* Quick Grid Structure Property Bar */}
        <div className="strip-seg-group">
          <span className="strip-label">Grid</span>
          {(
            [
              { id: 'orthogonal', label: 'Ortho' },
              { id: 'non-orthogonal', label: 'Non-O' },
              { id: 'math-curve', label: 'Curve' },
            ] as Array<{ id: GridMode; label: string }>
          ).map((g) => (
            <button
              key={g.id}
              type="button"
              className={`strip-pill ${state.gridMode === g.id ? 'active' : ''}`}
              onClick={() => onPatchState({ gridMode: g.id })}
            >
              {g.label}
            </button>
          ))}
        </div>

        <span className="tb-divider" />

        {/* Quick Writing Direction */}
        <div className="strip-seg-group">
          <button
            type="button"
            className={`strip-pill ${state.writingDirection === 'horizontal' ? 'active' : ''}`}
            onClick={() => onPatchState({ writingDirection: 'horizontal' })}
          >
            横排
          </button>
          <button
            type="button"
            className={`strip-pill ${state.writingDirection === 'vertical' ? 'active' : ''}`}
            onClick={() => onPatchState({ writingDirection: 'vertical' })}
          >
            竖排
          </button>
        </div>

        <span className="tb-divider" />

        {/* Direct Text Edit */}
        <button
          type="button"
          className={`unlock-btn ${state.unlockText ? 'active' : ''}`}
          onClick={() => onPatchState({ unlockText: !state.unlockText, viewMode: 'single' })}
          title="Unlock direct text editing & dragging (V)"
        >
          {state.unlockText ? <Unlock size={11} /> : <Lock size={11} />}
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
          <Layers size={11} />
          <span>Kit</span>
        </button>

        <button
          type="button"
          className="tb-export-btn"
          onClick={onExportPng}
          title="Export high-res 2x PNG (E)"
        >
          <Download size={11} />
          <span>Export</span>
        </button>
      </div>
    </header>
  );
};
