import React from 'react';
import {
  ArrowsDownUp,
  Cursor,
  GridFour,
  Image,
  Moon,
  Ruler,
  Scissors,
  ShieldCheck,
  Shuffle,
  Sparkle,
  Sun,
  TextT,
} from '@phosphor-icons/react';
import { AutoLayoutState, GridMode, ResolvedPalette } from '../types/autolayout';

export type RightPanelTab = 'presets' | 'layers' | 'type' | 'color';

interface LeftToolDockProps {
  state: AutoLayoutState;
  palette: ResolvedPalette;
  showRulers: boolean;
  activeTab: RightPanelTab;
  onSetActiveTab: (tab: RightPanelTab) => void;
  onPatchState: (patch: Partial<AutoLayoutState>) => void;
  onShakeFonts: () => void;
  onOpenImageModal: () => void;
  onToggleRulers: () => void;
}

const GRID_CYCLE: GridMode[] = ['orthogonal', 'non-orthogonal', 'math-curve'];

export const LeftToolDock: React.FC<LeftToolDockProps> = ({
  state,
  palette,
  showRulers,
  activeTab,
  onSetActiveTab,
  onPatchState,
  onShakeFonts,
  onOpenImageModal,
  onToggleRulers,
}) => {
  const cycleGridMode = () => {
    const idx = GRID_CYCLE.indexOf(state.gridMode);
    const next = GRID_CYCLE[(idx + 1) % GRID_CYCLE.length];
    onPatchState({ gridMode: next });
    onSetActiveTab('layers');
  };

  return (
    <aside className="left-tool-dock" aria-label="Creative Tool Dock">
      <div className="tool-group">
        <button
          type="button"
          className={`dock-tool ${state.unlockText ? 'active' : ''}`}
          onClick={() => onPatchState({ unlockText: !state.unlockText, viewMode: 'single' })}
          title="Select & Move Tool (V) — Unlock direct canvas editing"
        >
          <Cursor size={16} weight="regular" />
          <span className="tool-key">V</span>
        </button>

        <button
          type="button"
          className={`dock-tool ${activeTab === 'type' ? 'active' : ''}`}
          onClick={() => {
            onSetActiveTab('type');
            onPatchState({ unlockText: true, viewMode: 'single' });
          }}
          title="Type Tool (T) — Edit typography & rhythm"
        >
          <TextT size={16} weight="regular" />
          <span className="tool-key">T</span>
        </button>

        <button
          type="button"
          className={`dock-tool ${state.writingDirection === 'vertical' ? 'active' : ''}`}
          onClick={() =>
            onPatchState({
              writingDirection: state.writingDirection === 'vertical' ? 'horizontal' : 'vertical',
            })
          }
          title="Vertical CJK Type Toggle (横排 / 竖排)"
        >
          <ArrowsDownUp size={16} weight="regular" />
        </button>
      </div>

      <div className="dock-sep" />

      <div className="tool-group">
        <button
          type="button"
          className={`dock-tool ${activeTab === 'layers' ? 'active' : ''}`}
          onClick={cycleGridMode}
          title={`Grid Structure Tool (G) — Current: ${state.gridMode}`}
        >
          <GridFour size={16} weight="regular" />
          <span className="tool-key">G</span>
        </button>

        <button
          type="button"
          className={`dock-tool ${state.randomSlice ? 'active' : ''}`}
          onClick={() =>
            onPatchState({
              randomSlice: !state.randomSlice,
              layers: !state.randomSlice ? { ...state.layers, image: true } : state.layers,
            })
          }
          title="Slice Knife Tool (C) — Toggle Random Slice Bands"
        >
          <Scissors size={16} weight="regular" />
          <span className="tool-key">C</span>
        </button>

        <button
          type="button"
          className={`dock-tool ${state.layers.image ? 'has-dot' : ''}`}
          onClick={onOpenImageModal}
          title="Image Frame Tool (I) — Artwork gallery & local photo upload"
        >
          <Image size={16} weight="regular" />
          <span className="tool-key">I</span>
        </button>
      </div>

      <div className="dock-sep" />

      <div className="tool-group">
        <button
          type="button"
          className="dock-tool"
          onClick={onShakeFonts}
          title="Shake Typography Tool (S) — Shuffle fonts & rhythm"
        >
          <Shuffle size={16} weight="regular" />
          <span className="tool-key">S</span>
        </button>

        <button
          type="button"
          className={`dock-tool ${state.experimentMode ? 'active' : ''}`}
          onClick={() => onPatchState({ experimentMode: !state.experimentMode })}
          title="Experiment Chaos Mode (X)"
        >
          <Sparkle size={16} weight="regular" />
          <span className="tool-key">X</span>
        </button>

        <button
          type="button"
          className={`dock-tool ${state.smartPhotoGuard ? 'active' : ''}`}
          onClick={() => onPatchState({ smartPhotoGuard: !state.smartPhotoGuard })}
          title="Smart Photo Guard (P) — Auto quiet-zone readability"
        >
          <ShieldCheck size={16} weight="regular" />
          <span className="tool-key">P</span>
        </button>

        <button
          type="button"
          className={`dock-tool ${showRulers ? 'active' : ''}`}
          onClick={onToggleRulers}
          title="Toggle Pixel Rulers (R)"
        >
          <Ruler size={16} weight="regular" />
          <span className="tool-key">R</span>
        </button>
      </div>

      <div className="dock-bottom">
        <button
          type="button"
          className="ps-color-chips"
          onClick={() => onSetActiveTab('color')}
          title={`Foreground Ink (${palette.ink}) / Background Base (${palette.base}) — Open Color Panel`}
        >
          <span className="chip-bg" style={{ backgroundColor: palette.base }} />
          <span className="chip-fg" style={{ backgroundColor: palette.ink }} />
        </button>

        <button
          type="button"
          className="dock-tool compact"
          onClick={() =>
            onPatchState({ uiTheme: state.uiTheme === 'dark' ? 'light' : 'dark' })
          }
          title="Toggle Dark / Light Workspace"
        >
          {state.uiTheme === 'dark' ? (
            <Moon size={15} weight="regular" />
          ) : (
            <Sun size={15} weight="regular" />
          )}
        </button>
      </div>
    </aside>
  );
};
