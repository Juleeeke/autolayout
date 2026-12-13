import React, { useState } from 'react';
import {
  Download,
  Grid2x2,
  Grid3x3,
  Layers,
  Link2,
  Lock,
  Minus,
  Moon,
  Plus,
  Square,
  Sun,
  Unlock,
} from 'lucide-react';
import { AspectRatioKey, AutoLayoutState, ViewMode } from '../types/autolayout';
import { UI_ACCENT_DOTS } from '../data/presets';

interface TopToolbarProps {
  state: AutoLayoutState;
  onPatchState: (patch: Partial<AutoLayoutState>) => void;
  onSwitchViewMode: (mode: ViewMode) => void;
  onOpenKit: () => void;
  onShareLink: () => void;
  onExportPng: () => void;
}

const RATIOS: AspectRatioKey[] = ['3:4', '9:16', '1:1', '4:3', '16:9', '21:9'];

export const TopToolbar: React.FC<TopToolbarProps> = ({
  state,
  onPatchState,
  onSwitchViewMode,
  onOpenKit,
  onShareLink,
  onExportPng,
}) => {
  const [showCustomRatio, setShowCustomRatio] = useState(false);

  const stepZoom = (delta: number) => {
    const next = Math.max(40, Math.min(160, state.zoom + delta));
    onPatchState({ zoom: next });
  };

  return (
    <header className="top-toolbar">
      <div className="toolbar-left">
        {/* View Mode: Single / 4-Up / 9-Up Contact Sheet */}
        <div className="view-mode-group" title="Single / 4-Up / 9-Up Contact Sheet">
          <button
            type="button"
            className={`vm-btn ${state.viewMode === 'single' ? 'active' : ''}`}
            onClick={() => onSwitchViewMode('single')}
            title="Single Canvas (1)"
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

        {/* Zoom Controls */}
        <div className="zoom-group">
          <button type="button" className="tb-icon-btn" onClick={() => stepZoom(-10)} title="Zoom out">
            <Minus size={12} />
          </button>
          <button
            type="button"
            className="zoom-readout"
            onClick={() => onPatchState({ zoom: 88 })}
            title="Reset zoom"
          >
            {state.zoom}%
          </button>
          <button type="button" className="tb-icon-btn" onClick={() => stepZoom(10)} title="Zoom in">
            <Plus size={12} />
          </button>
        </div>

        <span className="tb-divider" />

        {/* Canvas Aspect Ratio Selector */}
        <div className="ratio-group">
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
              title="Custom aspect ratio"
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

        {/* Unlock Text Direct Editing Toggle */}
        <button
          type="button"
          className={`unlock-btn ${state.unlockText ? 'active' : ''}`}
          onClick={() => onPatchState({ unlockText: !state.unlockText, viewMode: 'single' })}
          title="Unlock direct text editing & drag positioning on canvas"
        >
          {state.unlockText ? <Unlock size={12} /> : <Lock size={12} />}
          <span>{state.unlockText ? 'Unlocked' : 'Unlock text'}</span>
        </button>
      </div>

      <div className="toolbar-right">
        <button
          type="button"
          className="theme-btn"
          onClick={() =>
            onPatchState({ uiTheme: state.uiTheme === 'dark' ? 'light' : 'dark' })
          }
          title="Toggle studio theme"
        >
          {state.uiTheme === 'dark' ? <Moon size={12} /> : <Sun size={12} />}
        </button>

        <div className="accent-dots">
          {UI_ACCENT_DOTS.map((dot) => (
            <button
              key={dot.id}
              type="button"
              className={`accent-dot ${state.uiAccent === dot.hex ? 'active' : ''}`}
              style={{ backgroundColor: dot.hex }}
              onClick={() => onPatchState({ uiAccent: dot.hex })}
              title={dot.label}
            />
          ))}
        </div>

        <button
          type="button"
          className="theme-btn"
          onClick={onShareLink}
          title="Copy shareable Seed URL"
        >
          <Link2 size={12} />
          <span>Share</span>
        </button>

        <button
          type="button"
          className="theme-btn"
          onClick={onOpenKit}
          title="Campaign Kit: adaptive multi-ratio export"
        >
          <Layers size={12} />
          <span>Kit</span>
        </button>

        <button
          type="button"
          className="tb-export-btn"
          onClick={onExportPng}
          title="Export high-res 2x PNG (E)"
        >
          <Download size={12} />
          <span>Export</span>
        </button>
      </div>
    </header>
  );
};
