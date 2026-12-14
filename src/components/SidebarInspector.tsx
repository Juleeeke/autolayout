import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  FileCode2,
  Image as ImageIcon,
  Layers,
  Lock,
  Palette,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Trash2,
  Type,
  Unlock,
  Upload,
} from 'lucide-react';
import {
  AlignMode,
  AutoLayoutState,
  CaseMode,
  ColorMode,
  CustomFontEntry,
  FontRole,
  FontRoleSettings,
  GeneLocks,
  GridMode,
  LayerVisibility,
  StylePreset,
  TextLibraryKey,
} from '../types/autolayout';
import { EN_FONTS, ZH_FONTS } from '../data/presets';
import { TONE_SWATCHES } from '../utils/color';
import { RightPanelTab } from './LeftToolDock';

interface SidebarInspectorProps {
  state: AutoLayoutState;
  activeTab: RightPanelTab;
  onSetActiveTab: (tab: RightPanelTab) => void;
  presets: StylePreset[];
  customFonts: CustomFontEntry[];
  canUndo: boolean;
  canRedo: boolean;
  historyIndex: number;
  historyLength: number;
  onDraw: () => void;
  onShakeFonts: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onSelectPreset: (preset: StylePreset) => void;
  onSavePreset: () => void;
  onUpdatePreset: () => void;
  onDeleteCustomPreset: (id: string) => void;
  onPatchState: (patch: Partial<AutoLayoutState>) => void;
  onPatchFontRole: (role: FontRole, patch: Partial<FontRoleSettings>) => void;
  onTriggerLocalFont: () => void;
  onOpenImageModal: () => void;
  onExportSvg: () => void;
  onResetTextOverrides: () => void;
}

/** True top-to-bottom z-index Photoshop/Illustrator Layer Stack */
const LAYER_STACK_ROWS: Array<{
  key: keyof LayerVisibility;
  name: string;
  zh: string;
  glyph: string;
}> = [
  { key: 'title', name: 'Title Groups', zh: '主标题层', glyph: 'T' },
  { key: 'small', name: 'Small & Poetry', zh: '副标与微文案', glyph: 't' },
  { key: 'dash', name: 'Accent Dash', zh: '分割线装饰', glyph: '—' },
  { key: 'decor', name: 'Corner Decors', zh: '印章与署名', glyph: '✦' },
  { key: 'graphics', name: 'Watermark', zh: '大字水印', glyph: 'W' },
  { key: 'nodes', name: 'Grid Nodes', zh: '网格十字锚点', glyph: '+' },
  { key: 'lines', name: 'Axis & Curves', zh: '轴线与曲线', glyph: '╱' },
  { key: 'grid', name: 'Pattern Grid', zh: '点阵与斜网', glyph: '⊞' },
  { key: 'zones', name: 'Tinted Zones', zh: '色块与磨砂层', glyph: '◩' },
  { key: 'image', name: 'Image / Slice', zh: '图像与切片层', glyph: '▣' },
  { key: 'base', name: 'Paper Base', zh: '纸面底色', glyph: '■' },
];

const GENE_LOCK_ITEMS: Array<{ key: keyof GeneLocks; label: string; tip: string }> = [
  { key: 'structure', label: '骨架', tip: 'Lock grid structure & geometry' },
  { key: 'tone', label: '配色', tip: 'Lock palette & tone' },
  { key: 'typography', label: '字体', tip: 'Lock fonts & rhythm' },
  { key: 'image', label: '图片', tip: 'Lock image & framing' },
  { key: 'copy', label: '文案', tip: 'Lock copy & poetry' },
];

export const SidebarInspector: React.FC<SidebarInspectorProps> = ({
  state,
  activeTab,
  onSetActiveTab,
  presets,
  customFonts,
  canUndo,
  canRedo,
  historyIndex,
  historyLength,
  onDraw,
  onShakeFonts,
  onUndo,
  onRedo,
  onSelectPreset,
  onSavePreset,
  onUpdatePreset,
  onDeleteCustomPreset,
  onPatchState,
  onPatchFontRole,
  onTriggerLocalFont,
  onOpenImageModal,
  onExportSvg,
  onResetTextOverrides,
}) => {
  const [presetsExpanded, setPresetsExpanded] = useState(false);
  const [isDrawingPulse, setIsDrawingPulse] = useState(false);

  const filteredPresets = presets.filter((p) => p.lang === state.presetLang);
  const visiblePresets = presetsExpanded ? filteredPresets : filteredPresets.slice(0, 20);
  const activePreset = presets.find((p) => p.id === state.activePresetId);

  const activeRoleSettings = state.fontRoles[state.activeFontRole];
  const baseFontOptions = state.fontEditLang === 'zh' ? ZH_FONTS : EN_FONTS;

  const triggerDraw = () => {
    setIsDrawingPulse(true);
    onDraw();
    setTimeout(() => setIsDrawingPulse(false), 180);
  };

  const toggleLayer = (key: keyof LayerVisibility) => {
    onPatchState({
      layers: { ...state.layers, [key]: !state.layers[key] },
    });
  };

  const toggleGeneLock = (key: keyof GeneLocks) => {
    onPatchState({
      geneLocks: { ...state.geneLocks, [key]: !state.geneLocks[key] },
    });
  };

  return (
    <aside className="right-panel-bay">
      {/* Pinned Top Action Dock: ala! Hero Trigger + Gene Locks */}
      <div className="panel-bay-hero">
        <div className="ala-trigger-row">
          <button
            type="button"
            className={`ala-draw-btn ${isDrawingPulse ? 'pulsing' : ''}`}
            onClick={triggerDraw}
            title="ala! — Roll a new composition respecting active Gene Locks (Space)"
          >
            <span className="ala-wordmark">
              ala<span className="ala-dot">.</span>
            </span>
            <span className="ala-tag">DRAW · SPACE</span>
          </button>

          <div className="hero-hist-col">
            <button
              type="button"
              className="hist-btn"
              disabled={!canUndo}
              onClick={onUndo}
              title={`Undo (${historyIndex + 1}/${historyLength})`}
            >
              <ArrowLeft size={12} />
            </button>
            <button
              type="button"
              className="hist-btn"
              disabled={!canRedo}
              onClick={onRedo}
              title="Redo"
            >
              <ArrowRight size={12} />
            </button>
          </div>
        </div>

        {/* 5-Gene Lock Bar */}
        <div className="gene-lock-bar">
          {GENE_LOCK_ITEMS.map((g) => {
            const locked = state.geneLocks[g.key];
            return (
              <button
                key={g.key}
                type="button"
                className={`gene-pill ${locked ? 'locked' : ''}`}
                onClick={() => toggleGeneLock(g.key)}
                title={g.tip}
              >
                {locked ? <Lock size={9} /> : <Unlock size={9} />}
                <span>{g.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* PS/AI/CDR Docked Studio Tab Strip */}
      <div className="panel-tabs-bar" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'presets'}
          className={`panel-tab ${activeTab === 'presets' ? 'active' : ''}`}
          onClick={() => onSetActiveTab('presets')}
        >
          <SlidersHorizontal size={11} />
          <span>Presets</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'layers'}
          className={`panel-tab ${activeTab === 'layers' ? 'active' : ''}`}
          onClick={() => onSetActiveTab('layers')}
        >
          <Layers size={11} />
          <span>Layers</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'type'}
          className={`panel-tab ${activeTab === 'type' ? 'active' : ''}`}
          onClick={() => onSetActiveTab('type')}
        >
          <Type size={11} />
          <span>Type</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'color'}
          className={`panel-tab ${activeTab === 'color' ? 'active' : ''}`}
          onClick={() => onSetActiveTab('color')}
        >
          <Palette size={11} />
          <span>Color</span>
        </button>
      </div>

      {/* Scrollable Active Tab Body */}
      <div className="panel-bay-scroll">
        {/* ================= TAB 1: PRESETS ================= */}
        {activeTab === 'presets' && (
          <>
            <section className="studio-section">
              <div className="section-head">
                <span className="section-title">Style Presets · 风格预设</span>
                <div className="preset-actions">
                  <button type="button" className="mini-action-btn" onClick={onSavePreset}>
                    Save as
                  </button>
                  <button
                    type="button"
                    className="mini-action-btn"
                    onClick={onUpdatePreset}
                    disabled={!activePreset?.isCustom}
                  >
                    Update
                  </button>
                </div>
              </div>

              <div className="lang-tabs">
                <button
                  type="button"
                  className={`lang-tab ${state.presetLang === 'zh' ? 'active' : ''}`}
                  onClick={() =>
                    onPatchState({ presetLang: 'zh', textLibrary: 'minimal-zh', fontEditLang: 'zh' })
                  }
                >
                  <span className="lang-tab-main">中文混合</span>
                  <span className="lang-tab-sub">32 Presets</span>
                </button>
                <button
                  type="button"
                  className={`lang-tab ${state.presetLang === 'en' ? 'active' : ''}`}
                  onClick={() =>
                    onPatchState({ presetLang: 'en', textLibrary: 'modern-en', fontEditLang: 'en' })
                  }
                >
                  <span className="lang-tab-main">English</span>
                  <span className="lang-tab-sub">40 Presets</span>
                </button>
              </div>

              <div className="preset-grid">
                {visiblePresets.map((preset) => {
                  const isActive = preset.id === state.activePresetId;
                  return (
                    <div key={preset.id} className="preset-chip-wrap">
                      <button
                        type="button"
                        className={`preset-chip ${isActive ? 'active' : ''}`}
                        onClick={() => onSelectPreset(preset)}
                        title={preset.name}
                      >
                        {preset.name}
                      </button>
                      {preset.isCustom && (
                        <button
                          type="button"
                          className="preset-del-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteCustomPreset(preset.id);
                          }}
                          title="Delete custom preset"
                        >
                          <Trash2 size={9} />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {filteredPresets.length > 20 && (
                <button
                  type="button"
                  className="expand-toggle"
                  onClick={() => setPresetsExpanded((v) => !v)}
                >
                  {presetsExpanded ? (
                    <>
                      <ChevronUp size={11} /> Collapse
                    </>
                  ) : (
                    <>
                      <ChevronDown size={11} /> + Expand ({filteredPresets.length})
                    </>
                  )}
                </button>
              )}
            </section>

            {/* Quick Generative Modifiers */}
            <section className="studio-section">
              <div className="section-head">
                <span className="section-title">Engine Modes · 生成模式</span>
              </div>
              <div className="mode-checks-stack">
                <label className="check-item">
                  <input
                    type="checkbox"
                    checked={state.experimentMode}
                    onChange={(e) => onPatchState({ experimentMode: e.target.checked })}
                  />
                  <span>Experiment mode（大胆斜轴与高反差实验）</span>
                </label>
                <label className="check-item">
                  <input
                    type="checkbox"
                    checked={state.randomSlice}
                    onChange={(e) =>
                      onPatchState({
                        randomSlice: e.target.checked,
                        layers: e.target.checked ? { ...state.layers, image: true } : state.layers,
                      })
                    }
                  />
                  <span>Random slice（建筑感图像条带切片）</span>
                </label>
                <label className="check-item">
                  <input
                    type="checkbox"
                    checked={state.smartPhotoGuard}
                    onChange={(e) => onPatchState({ smartPhotoGuard: e.target.checked })}
                  />
                  <span>Photo guard（自动避让画面高纹理区域）</span>
                </label>
              </div>
            </section>

            {/* Quick Actions */}
            <section className="studio-section">
              <div className="section-head">
                <span className="section-title">Quick Studio Actions</span>
              </div>
              <div className="quick-actions-grid">
                <button type="button" className="util-btn" onClick={onShakeFonts}>
                  <Shuffle size={12} />
                  <span>Shake Fonts</span>
                </button>
                <button type="button" className="util-btn" onClick={onOpenImageModal}>
                  <ImageIcon size={12} />
                  <span>Artwork / Photo</span>
                </button>
                <button type="button" className="util-btn" onClick={onExportSvg}>
                  <FileCode2 size={12} />
                  <span>Export SVG</span>
                </button>
                <button type="button" className="util-btn" onClick={onResetTextOverrides}>
                  <RotateCcw size={12} />
                  <span>Reset Edits</span>
                </button>
              </div>
            </section>
          </>
        )}

        {/* ================= TAB 2: PS-STYLE LAYERS + GRID + TUNE ================= */}
        {activeTab === 'layers' && (
          <>
            <section className="studio-section">
              <div className="section-head">
                <span className="section-title">Layers · 图层栈</span>
                <span className="card-readout">
                  {Object.values(state.layers).filter(Boolean).length}/11 ON
                </span>
              </div>

              <div className="ps-layer-list">
                {LAYER_STACK_ROWS.map((row) => {
                  const visible = state.layers[row.key];
                  return (
                    <div
                      key={row.key}
                      className={`ps-layer-row ${visible ? 'visible' : 'hidden'}`}
                      onClick={() => toggleLayer(row.key)}
                    >
                      <button
                        type="button"
                        className="ps-eye-btn"
                        aria-label={`Toggle ${row.name}`}
                      >
                        {visible ? <Eye size={12} /> : <EyeOff size={12} />}
                      </button>
                      <span className="ps-layer-thumb">{row.glyph}</span>
                      <span className="ps-layer-name">
                        <strong>{row.name}</strong>
                        <small>{row.zh}</small>
                      </span>
                      <span className={`ps-layer-dot ${visible ? 'on' : ''}`} />
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="studio-section">
              <div className="section-head">
                <span className="section-title">Grid &amp; Structure · 网格系统</span>
                <span className="card-readout">Intensity {state.gridIntensity.toFixed(1)}</span>
              </div>

              <div className="slider-row single">
                <input
                  type="range"
                  min={0.2}
                  max={2.0}
                  step={0.1}
                  value={state.gridIntensity}
                  onChange={(e) => onPatchState({ gridIntensity: Number(e.target.value) })}
                />
              </div>

              <div className="segmented-3">
                {(
                  [
                    { id: 'orthogonal', label: 'Orthogonal' },
                    { id: 'non-orthogonal', label: 'Non-orthogonal' },
                    { id: 'math-curve', label: 'Math curve' },
                  ] as Array<{ id: GridMode; label: string }>
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`seg-btn ${state.gridMode === m.id ? 'active' : ''}`}
                    onClick={() => onPatchState({ gridMode: m.id })}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="select-row" style={{ marginTop: 4 }}>
                <span className="sl-label">Columns</span>
                <div className="mini-pill-group">
                  {[0, 3, 4, 6, 8].map((col) => (
                    <button
                      key={col}
                      type="button"
                      className={`mini-pill ${state.masterColumns === col ? 'active' : ''}`}
                      onClick={() => onPatchState({ masterColumns: col })}
                    >
                      {col === 0 ? 'Auto' : col}
                    </button>
                  ))}
                </div>
              </div>

              <div className="select-row">
                <span className="sl-label">Margin</span>
                <div className="mini-pill-group">
                  {(['tight', 'balanced', 'generous'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      className={`mini-pill ${state.masterMargin === m ? 'active' : ''}`}
                      onClick={() => onPatchState({ masterMargin: m })}
                    >
                      {m === 'tight' ? 'Tight' : m === 'balanced' ? 'Balanced' : 'Wide'}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            <section className="studio-section">
              <div className="section-head">
                <span className="section-title">Canvas Tune · 画面调色</span>
                <button
                  type="button"
                  className="card-reset"
                  onClick={() =>
                    onPatchState({ canvasTune: { contrast: 100, saturation: 100, brightness: 100 } })
                  }
                >
                  Reset
                </button>
              </div>

              <div className="slider-row">
                <span className="sl-label">Contrast</span>
                <input
                  type="range"
                  min={50}
                  max={180}
                  value={state.canvasTune.contrast}
                  onChange={(e) =>
                    onPatchState({
                      canvasTune: { ...state.canvasTune, contrast: Number(e.target.value) },
                    })
                  }
                />
                <span className="sl-val">{state.canvasTune.contrast}%</span>
              </div>

              <div className="slider-row">
                <span className="sl-label">Saturation</span>
                <input
                  type="range"
                  min={0}
                  max={180}
                  value={state.canvasTune.saturation}
                  onChange={(e) =>
                    onPatchState({
                      canvasTune: { ...state.canvasTune, saturation: Number(e.target.value) },
                    })
                  }
                />
                <span className="sl-val">{state.canvasTune.saturation}%</span>
              </div>

              <div className="slider-row">
                <span className="sl-label">Brightness</span>
                <input
                  type="range"
                  min={55}
                  max={150}
                  value={state.canvasTune.brightness}
                  onChange={(e) =>
                    onPatchState({
                      canvasTune: { ...state.canvasTune, brightness: Number(e.target.value) },
                    })
                  }
                />
                <span className="sl-val">{state.canvasTune.brightness}%</span>
              </div>
            </section>
          </>
        )}

        {/* ================= TAB 3: AI/PS CHARACTER & PARAGRAPH (TYPE) ================= */}
        {activeTab === 'type' && (
          <>
            <section className="studio-section">
              <div className="section-head">
                <span className="section-title">Character · 字符与字体</span>
                <button
                  type="button"
                  className="card-reset"
                  onClick={onTriggerLocalFont}
                  title="Import local .ttf / .otf / .woff2 font"
                >
                  <Upload size={10} style={{ marginRight: 3 }} />
                  导入字体
                </button>
              </div>

              <button type="button" className="shake-btn" onClick={onShakeFonts}>
                <Shuffle size={12} />
                <span>Shake Fonts &amp; Rhythm (S)</span>
              </button>

              <div className="select-row" style={{ marginTop: 4 }}>
                <span className="sl-label">Text library</span>
                <select
                  value={state.textLibrary}
                  onChange={(e) => onPatchState({ textLibrary: e.target.value as TextLibraryKey })}
                >
                  <option value="modern-en">现代English</option>
                  <option value="minimal-zh">极简中文</option>
                  <option value="poetic-bi">双语诗学 Bilingual</option>
                  <option value="swiss-grid">瑞士网格 Swiss</option>
                  <option value="custom">自定义文案 Custom</option>
                </select>
              </div>

              {state.textLibrary === 'custom' && (
                <textarea
                  className="custom-copy-textarea"
                  rows={3}
                  placeholder="第1行: 主标题&#10;第2行: 主标题第二行&#10;第3行: 辅助文案&#10;第4+行: 诗意微文案"
                  value={state.customCopyLines}
                  onChange={(e) => onPatchState({ customCopyLines: e.target.value })}
                />
              )}

              <div className="role-tabs">
                {(
                  [
                    { id: 'display', label: 'Display 主标' },
                    { id: 'support', label: 'Support 辅助' },
                    { id: 'meta', label: 'Meta 标注' },
                  ] as Array<{ id: FontRole; label: string }>
                ).map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className={`role-tab ${state.activeFontRole === r.id ? 'active' : ''}`}
                    onClick={() => onPatchState({ activeFontRole: r.id })}
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              <div className="sub-lang-tabs">
                <button
                  type="button"
                  className={`sub-lang-btn ${state.fontEditLang === 'zh' ? 'active' : ''}`}
                  onClick={() => onPatchState({ fontEditLang: 'zh' })}
                >
                  中文字体
                </button>
                <button
                  type="button"
                  className={`sub-lang-btn ${state.fontEditLang === 'en' ? 'active' : ''}`}
                  onClick={() => onPatchState({ fontEditLang: 'en' })}
                >
                  English Fonts
                </button>
              </div>

              <div className="select-row">
                <span className="sl-label">Font</span>
                <select
                  value={activeRoleSettings.fontFamily}
                  onChange={(e) =>
                    onPatchFontRole(state.activeFontRole, { fontFamily: e.target.value })
                  }
                >
                  {customFonts.length > 0 && (
                    <optgroup label="Imported Local Fonts">
                      {customFonts.map((cf) => (
                        <option key={cf.id} value={cf.family}>
                          {cf.label}
                        </option>
                      ))}
                    </optgroup>
                  )}
                  <optgroup label={state.fontEditLang === 'zh' ? 'Chinese Fonts' : 'Editorial Fonts'}>
                    {baseFontOptions.map((f) => (
                      <option key={f.label} value={f.family}>
                        {f.label}
                      </option>
                    ))}
                  </optgroup>
                  {!baseFontOptions.some((f) => f.family === activeRoleSettings.fontFamily) &&
                    !customFonts.some((f) => f.family === activeRoleSettings.fontFamily) && (
                      <option value={activeRoleSettings.fontFamily}>Current Preset Font</option>
                    )}
                </select>
              </div>

              <div className="select-row dual">
                <span className="sl-label">Weight</span>
                <select
                  value={activeRoleSettings.weight}
                  onChange={(e) =>
                    onPatchFontRole(state.activeFontRole, { weight: Number(e.target.value) })
                  }
                >
                  {[200, 300, 400, 500, 600, 700, 800, 900].map((w) => (
                    <option key={w} value={w}>
                      {w}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  className={`italic-pill ${activeRoleSettings.italic ? 'active' : ''}`}
                  onClick={() =>
                    onPatchFontRole(state.activeFontRole, { italic: !activeRoleSettings.italic })
                  }
                >
                  <em>Italic</em>
                </button>
              </div>

              <div className="select-row">
                <span className="sl-label">Case</span>
                <select
                  value={activeRoleSettings.caseMode}
                  onChange={(e) =>
                    onPatchFontRole(state.activeFontRole, { caseMode: e.target.value as CaseMode })
                  }
                >
                  <option value="as-is">As-is 原样</option>
                  <option value="upper">UPPERCASE</option>
                  <option value="lower">lowercase</option>
                  <option value="title">Title Case</option>
                </select>
              </div>

              <div className="slider-row">
                <span className="sl-label">Size scale</span>
                <input
                  type="range"
                  min={0.6}
                  max={1.6}
                  step={0.05}
                  value={activeRoleSettings.sizeScale}
                  onChange={(e) =>
                    onPatchFontRole(state.activeFontRole, { sizeScale: Number(e.target.value) })
                  }
                />
                <span className="sl-val">{Math.round(activeRoleSettings.sizeScale * 100)}%</span>
              </div>

              <div className="slider-row">
                <span className="sl-label">Tracking</span>
                <input
                  type="range"
                  min={-0.06}
                  max={0.3}
                  step={0.01}
                  value={activeRoleSettings.letterSpacing}
                  onChange={(e) =>
                    onPatchFontRole(state.activeFontRole, { letterSpacing: Number(e.target.value) })
                  }
                />
                <span className="sl-val">{activeRoleSettings.letterSpacing.toFixed(2)}em</span>
              </div>

              <div className="slider-row">
                <span className="sl-label">Leading</span>
                <input
                  type="range"
                  min={0.85}
                  max={1.7}
                  step={0.05}
                  value={activeRoleSettings.lineHeight}
                  onChange={(e) =>
                    onPatchFontRole(state.activeFontRole, { lineHeight: Number(e.target.value) })
                  }
                />
                <span className="sl-val">{activeRoleSettings.lineHeight.toFixed(2)}x</span>
              </div>

              <div className="slider-row">
                <span className="sl-label">Wrap width</span>
                <input
                  type="range"
                  min={0.4}
                  max={1.0}
                  step={0.05}
                  value={activeRoleSettings.wrapWidth}
                  onChange={(e) =>
                    onPatchFontRole(state.activeFontRole, { wrapWidth: Number(e.target.value) })
                  }
                />
                <span className="sl-val">{Math.round(activeRoleSettings.wrapWidth * 100)}%</span>
              </div>
            </section>

            {/* Paragraph & Title Group Rhythm */}
            <section className="studio-section">
              <div className="section-head">
                <span className="section-title">Paragraph &amp; Groups · 段落组</span>
                <span className="card-readout">
                  {state.largeGroupCount + state.smallGroupCount} 组
                </span>
              </div>

              <div className="segmented-2">
                <button
                  type="button"
                  className={`seg-btn ${state.writingDirection === 'horizontal' ? 'active' : ''}`}
                  onClick={() => onPatchState({ writingDirection: 'horizontal' })}
                >
                  横排 Horizontal
                </button>
                <button
                  type="button"
                  className={`seg-btn ${state.writingDirection === 'vertical' ? 'active' : ''}`}
                  onClick={() => onPatchState({ writingDirection: 'vertical' })}
                >
                  竖排 Vertical
                </button>
              </div>

              <div className="slider-row">
                <span className="sl-label">Title size</span>
                <input
                  type="range"
                  min={0.6}
                  max={1.6}
                  step={0.05}
                  value={state.titleOverallSize}
                  onChange={(e) => onPatchState({ titleOverallSize: Number(e.target.value) })}
                />
                <button
                  type="button"
                  className={`lock-size-pill ${state.lockTitleSize ? 'active' : ''}`}
                  onClick={() => onPatchState({ lockTitleSize: !state.lockTitleSize })}
                >
                  固定Size
                </button>
              </div>

              <div className="slider-row">
                <span className="sl-label">Small size</span>
                <input
                  type="range"
                  min={0.6}
                  max={1.5}
                  step={0.05}
                  value={state.smallTextSize}
                  onChange={(e) => onPatchState({ smallTextSize: Number(e.target.value) })}
                />
                <span className="sl-val">{Math.round(state.smallTextSize * 100)}%</span>
              </div>

              <div className="slider-row">
                <span className="sl-label">Large groups</span>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={1}
                  value={state.largeGroupCount}
                  onChange={(e) => onPatchState({ largeGroupCount: Number(e.target.value) })}
                />
                <span className="sl-val">{state.largeGroupCount}</span>
              </div>

              <div className="slider-row">
                <span className="sl-label">Small groups</span>
                <input
                  type="range"
                  min={0}
                  max={4}
                  step={1}
                  value={state.smallGroupCount}
                  onChange={(e) => onPatchState({ smallGroupCount: Number(e.target.value) })}
                />
                <span className="sl-val">{state.smallGroupCount}</span>
              </div>

              <div className="slider-row">
                <span className="sl-label">Poetry count</span>
                <input
                  type="range"
                  min={0}
                  max={4}
                  step={1}
                  value={state.poetryCount}
                  onChange={(e) => onPatchState({ poetryCount: Number(e.target.value) })}
                />
                <span className="sl-val">{state.poetryCount}</span>
              </div>

              <div className="segmented-3">
                {(
                  [
                    { id: 'auto', label: 'Auto' },
                    { id: 'center', label: 'Center' },
                    { id: 'random', label: 'Random' },
                  ] as Array<{ id: AlignMode; label: string }>
                ).map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    className={`seg-btn ${state.alignMode === a.id ? 'active' : ''}`}
                    onClick={() => onPatchState({ alignMode: a.id })}
                  >
                    {a.label}
                  </button>
                ))}
              </div>

              <div className="rhythm-heading">RHYTHM &amp; DASH · 节奏控制</div>

              <div className="slider-row">
                <span className="sl-label">Title gap</span>
                <input
                  type="range"
                  min={0}
                  max={48}
                  step={2}
                  value={state.rhythm.mainTitleAfterGap}
                  onChange={(e) =>
                    onPatchState({
                      rhythm: { ...state.rhythm, mainTitleAfterGap: Number(e.target.value) },
                    })
                  }
                />
                <span className="sl-val">{state.rhythm.mainTitleAfterGap}</span>
              </div>

              <div className="slider-row">
                <span className="sl-label">DASH粗细</span>
                <input
                  type="range"
                  min={1}
                  max={8}
                  step={0.5}
                  value={state.rhythm.dashThickness}
                  onChange={(e) =>
                    onPatchState({
                      rhythm: { ...state.rhythm, dashThickness: Number(e.target.value) },
                    })
                  }
                />
                <span className="sl-val">{state.rhythm.dashThickness}px</span>
              </div>

              <div className="slider-row">
                <span className="sl-label">DASH间隔</span>
                <input
                  type="range"
                  min={4}
                  max={28}
                  step={2}
                  value={state.rhythm.dashGap}
                  onChange={(e) =>
                    onPatchState({
                      rhythm: { ...state.rhythm, dashGap: Number(e.target.value) },
                    })
                  }
                />
                <span className="sl-val">{state.rhythm.dashGap}</span>
              </div>
            </section>
          </>
        )}

        {/* ================= TAB 4: AI/CDR COLOR SWATCHES & HARMONY ================= */}
        {activeTab === 'color' && (
          <>
            <section className="studio-section">
              <div className="section-head">
                <span className="section-title">Swatches · 画廊色板</span>
              </div>

              <div className="cdr-swatch-grid">
                {TONE_SWATCHES.map((sw) => {
                  const active = !state.customToneHex && state.toneId === sw.id;
                  return (
                    <button
                      key={sw.id}
                      type="button"
                      className={`cdr-swatch ${active ? 'active' : ''}`}
                      onClick={() => onPatchState({ toneId: sw.id, customToneHex: null })}
                      title={sw.name}
                    >
                      <span className="cdr-swatch-chip" style={{ backgroundColor: sw.base }}>
                        <i style={{ backgroundColor: sw.ink }} />
                      </span>
                      <span className="cdr-swatch-name">{sw.name}</span>
                    </button>
                  );
                })}
              </div>

              <label className="custom-color-bar">
                <span>Custom Base Color · 自定义底色</span>
                <input
                  type="color"
                  value={state.customToneHex ?? '#3CE09B'}
                  onChange={(e) => onPatchState({ customToneHex: e.target.value })}
                />
              </label>
            </section>

            <section className="studio-section">
              <div className="section-head">
                <span className="section-title">Extracted Palette · 图像提色</span>
                <button type="button" className="card-reset" onClick={onOpenImageModal}>
                  Change Photo
                </button>
              </div>

              <div className="extracted-bar">
                {state.extractedColors.map((hex, i) => (
                  <button
                    key={`${hex}-${i}`}
                    type="button"
                    className={`extracted-chip ${state.customToneHex === hex ? 'active' : ''}`}
                    style={{ backgroundColor: hex }}
                    onClick={() => onPatchState({ customToneHex: hex })}
                    title={`Apply extracted ${hex}`}
                  >
                    <span>{hex}</span>
                  </button>
                ))}
              </div>
            </section>

            <section className="studio-section">
              <div className="section-head">
                <span className="section-title">Color Harmony · 配色法则</span>
              </div>
              <div className="segmented-3">
                {(
                  [
                    { id: 'standard', label: 'Standard' },
                    { id: 'experiment', label: 'Experiment' },
                    { id: 'single', label: 'Single' },
                  ] as Array<{ id: ColorMode; label: string }>
                ).map((cm) => (
                  <button
                    key={cm.id}
                    type="button"
                    className={`seg-btn ${state.colorMode === cm.id ? 'active' : ''}`}
                    onClick={() => onPatchState({ colorMode: cm.id })}
                  >
                    {cm.label}
                  </button>
                ))}
              </div>
            </section>
          </>
        )}
      </div>
    </aside>
  );
};
