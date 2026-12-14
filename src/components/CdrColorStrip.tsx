import React from 'react';
import { Prohibit } from '@phosphor-icons/react';
import { AutoLayoutState } from '../types/autolayout';
import { TONE_SWATCHES } from '../utils/color';

interface CdrColorStripProps {
  state: AutoLayoutState;
  onPatchState: (patch: Partial<AutoLayoutState>) => void;
}

/**
 * Signature CorelDRAW Far-Right Vertical Color Swatch Dock.
 * Click any swatch to immediately apply Tone color; top crossed square toggles Base paper layer.
 */
export const CdrColorStrip: React.FC<CdrColorStripProps> = ({ state, onPatchState }) => {
  return (
    <aside className="cdr-color-dock" aria-label="CorelDRAW Color Swatch Dock">
      {/* Classic CDR "No Fill / Transparent Base" crossed square at top */}
      <button
        type="button"
        className={`cdr-dock-sq no-fill ${!state.layers.base ? 'active' : ''}`}
        onClick={() =>
          onPatchState({ layers: { ...state.layers, base: !state.layers.base } })
        }
        title="无底色 / 切换纸面底色图层 (Toggle Base)"
      >
        <Prohibit size={11} weight="regular" />
      </button>

      <div className="cdr-dock-sep" />

      {/* 14 Curated Gallery Tone Swatches */}
      {TONE_SWATCHES.map((sw) => {
        const isActive = state.layers.base && !state.customToneHex && state.toneId === sw.id;
        return (
          <button
            key={sw.id}
            type="button"
            className={`cdr-dock-sq ${isActive ? 'active' : ''}`}
            style={{ backgroundColor: sw.base }}
            onClick={() =>
              onPatchState({
                toneId: sw.id,
                customToneHex: null,
                layers: { ...state.layers, base: true },
              })
            }
            title={`${sw.name} (${sw.base})`}
          />
        );
      })}

      <div className="cdr-dock-sep" />

      {/* 5 Live Extracted Photo Colors */}
      {state.extractedColors.map((hex, i) => {
        const isActive = state.layers.base && state.customToneHex === hex;
        return (
          <button
            key={`${hex}-${i}`}
            type="button"
            className={`cdr-dock-sq ${isActive ? 'active' : ''}`}
            style={{ backgroundColor: hex }}
            onClick={() =>
              onPatchState({
                customToneHex: hex,
                layers: { ...state.layers, base: true },
              })
            }
            title={`图像提取色 ${hex}`}
          />
        );
      })}

      <div className="cdr-dock-sep" />

      {/* Custom Color Picker Square */}
      <label className="cdr-dock-sq custom-picker" title="自定义底色">
        <input
          type="color"
          value={state.customToneHex ?? '#1B73E8'}
          onChange={(e) =>
            onPatchState({
              customToneHex: e.target.value,
              layers: { ...state.layers, base: true },
            })
          }
        />
      </label>
    </aside>
  );
};
