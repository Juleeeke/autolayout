import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowsDownUp,
  BezierCurve,
  CompassTool,
  Export,
  GridFour,
  GridNine,
  Info,
  LockSimple,
  LockSimpleOpen,
  Rectangle,
  Ruler,
  Scissors,
  ShieldCheck,
  Shuffle,
  Sparkle,
  Square,
  Stack,
  SquaresFour,
} from '@phosphor-icons/react';
import { AspectRatioKey, AutoLayoutState, GeneLocks, ViewMode } from '../types/autolayout';
import { getCanvasDimensions } from '../engine/layoutEngine';

interface TopToolbarProps {
  state: AutoLayoutState;
  showRulers: boolean;
  inspectorOpen: boolean;
  canUndo: boolean;
  canRedo: boolean;
  onDraw: () => void;
  onShakeFonts: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onPatchState: (patch: Partial<AutoLayoutState>) => void;
  onSwitchViewMode: (mode: ViewMode) => void;
  onToggleRulers: () => void;
  onToggleInspector: () => void;
  onOpenKit: () => void;
  onExportPng: () => void;
}

const GENE_LOCK_ITEMS: Array<{ key: keyof GeneLocks; label: string }> = [
  { key: 'structure', label: '骨架' },
  { key: 'tone', label: '配色' },
  { key: 'typography', label: '字体' },
  { key: 'image', label: '图片' },
  { key: 'copy', label: '文案' },
];

const ORIENTATION_FLIP: Partial<Record<AspectRatioKey, AspectRatioKey>> = {
  '3:4': '4:3',
  '4:3': '3:4',
  '9:16': '16:9',
  '16:9': '9:16',
};

export const TopToolbar: React.FC<TopToolbarProps> = ({
  state,
  showRulers,
  inspectorOpen,
  canUndo,
  canRedo,
  onDraw,
  onShakeFonts,
  onUndo,
  onRedo,
  onPatchState,
  onSwitchViewMode,
  onToggleRulers,
  onToggleInspector,
  onOpenKit,
  onExportPng,
}) => {
  const dims = getCanvasDimensions(state.aspectRatio, state.customRatio);
  const isPortrait = dims.height >= dims.width;

  const toggleGene = (key: keyof GeneLocks) => {
    onPatchState({
      geneLocks: { ...state.geneLocks, [key]: !state.geneLocks[key] },
    });
  };

  const setOrientation = (portrait: boolean) => {
    if (portrait === isPortrait) return;
    const flipped = ORIENTATION_FLIP[state.aspectRatio];
    if (flipped) {
      onPatchState({ aspectRatio: flipped });
    } else if (state.aspectRatio === 'custom') {
      onPatchState({
        customRatio: { w: state.customRatio.h, h: state.customRatio.w },
      });
    } else if (state.aspectRatio === '21:9' && portrait) {
      onPatchState({ aspectRatio: '9:16' });
    }
  };

  return (
    <header className="cdr-header-stack">
      {/* Row 1: CorelDRAW macOS Standard Icon-Above-Caption Toolbar */}
      <div className="cdr-standard-bar">
        <div className="cdr-bar-group">
          <div className="cdr-zoom-widget">
            <select
              className="cdr-select compact"
              value={state.zoom}
              onChange={(e) => onPatchState({ zoom: Number(e.target.value) })}
              title="缩放比例"
            >
              {[50, 65, 75, 88, 100, 120, 140].map((z) => (
                <option key={z} value={z}>
                  {z}%
                </option>
              ))}
            </select>
            <span className="cdr-subcap">缩放</span>
          </div>

          <div className="cdr-zoom-widget">
            <select
              className="cdr-select compact"
              value={state.viewMode}
              onChange={(e) => onSwitchViewMode(e.target.value as ViewMode)}
              title="查看模式"
            >
              <option value="single">单页 1×</option>
              <option value="grid-4">四宫格 4×</option>
              <option value="grid-9">九宫格 9×</option>
            </select>
            <span className="cdr-subcap">查看模式</span>
          </div>
        </div>

        <span className="cdr-bar-sep" />

        {/* Core ala Action Group */}
        <div className="cdr-bar-group">
          <button
            type="button"
            className="cdr-ala-action"
            onClick={onDraw}
            title="ala. 抽卡生成新版式 (Space)"
          >
            <strong>ala.</strong>
            <span>抽卡 Space</span>
          </button>

          <button type="button" className="cdr-icon-cap" onClick={onShakeFonts} title="一键换字与节奏 (S)">
            <Shuffle size={16} weight="regular" />
            <span>换字</span>
          </button>

          <button
            type="button"
            className={`cdr-icon-cap ${state.unlockText ? 'active' : ''}`}
            onClick={() => onPatchState({ unlockText: !state.unlockText, viewMode: 'single' })}
            title="解锁画布直接编辑文字 (V)"
          >
            {state.unlockText ? (
              <LockSimpleOpen size={16} weight="regular" />
            ) : (
              <LockSimple size={16} weight="regular" />
            )}
            <span>{state.unlockText ? '已解锁' : '解锁字'}</span>
          </button>

          <button
            type="button"
            className={`cdr-icon-cap ${state.writingDirection === 'vertical' ? 'active' : ''}`}
            onClick={() =>
              onPatchState({
                writingDirection: state.writingDirection === 'vertical' ? 'horizontal' : 'vertical',
              })
            }
            title="切换横排 / 竖排中文"
          >
            <ArrowsDownUp size={16} weight="regular" />
            <span>{state.writingDirection === 'vertical' ? '竖排中' : '竖排'}</span>
          </button>
        </div>

        <span className="cdr-bar-sep" />

        {/* Grid Geometry Group */}
        <div className="cdr-bar-group">
          <button
            type="button"
            className={`cdr-icon-cap ${state.gridMode === 'orthogonal' ? 'active' : ''}`}
            onClick={() => onPatchState({ gridMode: 'orthogonal' })}
            title="正交瑞士网格"
          >
            <SquaresFour size={16} weight="regular" />
            <span>正交</span>
          </button>

          <button
            type="button"
            className={`cdr-icon-cap ${state.gridMode === 'non-orthogonal' ? 'active' : ''}`}
            onClick={() => onPatchState({ gridMode: 'non-orthogonal' })}
            title="非正交斜轴网格"
          >
            <CompassTool size={16} weight="regular" />
            <span>非正交</span>
          </button>

          <button
            type="button"
            className={`cdr-icon-cap ${state.gridMode === 'math-curve' ? 'active' : ''}`}
            onClick={() => onPatchState({ gridMode: 'math-curve' })}
            title="数学曲线网格"
          >
            <BezierCurve size={16} weight="regular" />
            <span>数学曲线</span>
          </button>
        </div>

        <span className="cdr-bar-sep" />

        {/* Modifiers Group */}
        <div className="cdr-bar-group">
          <button
            type="button"
            className={`cdr-icon-cap ${state.randomSlice ? 'active' : ''}`}
            onClick={() =>
              onPatchState({
                randomSlice: !state.randomSlice,
                layers: !state.randomSlice ? { ...state.layers, image: true } : state.layers,
              })
            }
            title="随机切片 (C)"
          >
            <Scissors size={16} weight="regular" />
            <span>切片</span>
          </button>

          <button
            type="button"
            className={`cdr-icon-cap ${state.experimentMode ? 'active' : ''}`}
            onClick={() => onPatchState({ experimentMode: !state.experimentMode })}
            title="实验模式 (X)"
          >
            <Sparkle size={16} weight="regular" />
            <span>实验</span>
          </button>

          <button
            type="button"
            className={`cdr-icon-cap ${state.smartPhotoGuard ? 'active' : ''}`}
            onClick={() => onPatchState({ smartPhotoGuard: !state.smartPhotoGuard })}
            title="照片视觉避让 (P)"
          >
            <ShieldCheck size={16} weight="regular" />
            <span>避让</span>
          </button>

          <button
            type="button"
            className={`cdr-icon-cap ${showRulers ? 'active' : ''}`}
            onClick={onToggleRulers}
            title="显示/隐藏标尺 (R)"
          >
            <Ruler size={16} weight="regular" />
            <span>标尺</span>
          </button>
        </div>

        {/* Far Right: Kit, Export, and CDR's Iconic Blue (i) 检查器 Toggle */}
        <div className="cdr-bar-group right-push">
          <button type="button" className="cdr-icon-cap" onClick={onOpenKit} title="多尺寸延展套件">
            <Stack size={16} weight="regular" />
            <span>多尺寸</span>
          </button>

          <button type="button" className="cdr-icon-cap primary" onClick={onExportPng} title="导出 2× 高清 PNG (E)">
            <Export size={16} weight="regular" />
            <span>导出</span>
          </button>

          <span className="cdr-bar-sep" />

          <button
            type="button"
            className={`cdr-icon-cap inspector-toggle ${inspectorOpen ? 'active' : ''}`}
            onClick={onToggleInspector}
            title="展开/收起右侧检查器"
          >
            <Info size={16} weight={inspectorOpen ? 'fill' : 'regular'} />
            <span>检查器</span>
          </button>
        </div>
      </div>

      {/* Row 2: CorelDRAW Property Bar (Page Format, W×H, Orientation, Gene Locks, Undo/Redo) */}
      <div className="cdr-property-bar">
        <div className="cdr-prop-left">
          {/* Page Size Select with macOS Blue Cap */}
          <select
            className="cdr-select page-select"
            value={state.aspectRatio}
            onChange={(e) => onPatchState({ aspectRatio: e.target.value as AspectRatioKey })}
            title="画板比例"
          >
            <option value="3:4">3:4 海报 (900×1200)</option>
            <option value="9:16">9:16 竖屏 (720×1280)</option>
            <option value="1:1">1:1 方图 (1000×1000)</option>
            <option value="4:3">4:3 展板 (1120×840)</option>
            <option value="16:9">16:9 横幅 (1280×720)</option>
            <option value="21:9">21:9 电影 (1400×600)</option>
            <option value="custom">自定义比例</option>
          </select>

          {/* Numeric Dimensions Readout (CDR W/H boxes) */}
          <div className="cdr-dim-pair">
            <span className="cdr-dim-box">
              <em>W</em> {dims.width}
            </span>
            <span className="cdr-dim-box">
              <em>H</em> {dims.height}
            </span>
            <span className="cdr-unit">px</span>
          </div>

          {/* Portrait / Landscape Quick Orientation Buttons (CDR Signature) */}
          <div className="cdr-orient-group">
            <button
              type="button"
              className={`cdr-mini-sq ${isPortrait ? 'active' : ''}`}
              onClick={() => setOrientation(true)}
              title="纵向画板"
            >
              <Rectangle size={12} weight="regular" style={{ transform: 'rotate(90deg)' }} />
            </button>
            <button
              type="button"
              className={`cdr-mini-sq ${!isPortrait ? 'active' : ''}`}
              onClick={() => setOrientation(false)}
              title="横向画板"
            >
              <Rectangle size={12} weight="regular" />
            </button>
          </div>

          <span className="cdr-prop-sep" />

          {/* Quick View Mode Mini Switches */}
          <div className="cdr-orient-group">
            <button
              type="button"
              className={`cdr-mini-sq ${state.viewMode === 'single' ? 'active' : ''}`}
              onClick={() => onSwitchViewMode('single')}
              title="单页 1× (1)"
            >
              <Square size={11} weight="regular" />
            </button>
            <button
              type="button"
              className={`cdr-mini-sq ${state.viewMode === 'grid-4' ? 'active' : ''}`}
              onClick={() => onSwitchViewMode('grid-4')}
              title="四宫格 4× (2)"
            >
              <GridFour size={11} weight="regular" />
            </button>
            <button
              type="button"
              className={`cdr-mini-sq ${state.viewMode === 'grid-9' ? 'active' : ''}`}
              onClick={() => onSwitchViewMode('grid-9')}
              title="九宫格 9× (3)"
            >
              <GridNine size={11} weight="regular" />
            </button>
          </div>

          <span className="cdr-prop-sep" />

          {/* Inline Gene Locks directly on Property Bar */}
          <div className="cdr-prop-locks">
            <span className="cdr-prop-label">基因锁:</span>
            {GENE_LOCK_ITEMS.map((g) => {
              const locked = state.geneLocks[g.key];
              return (
                <button
                  key={g.key}
                  type="button"
                  className={`cdr-lock-chip ${locked ? 'locked' : ''}`}
                  onClick={() => toggleGene(g.key)}
                >
                  {locked ? (
                    <LockSimple size={9} weight="fill" />
                  ) : (
                    <LockSimpleOpen size={9} weight="regular" />
                  )}
                  <span>{g.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="cdr-prop-right">
          <button
            type="button"
            className="cdr-mini-sq"
            disabled={!canUndo}
            onClick={onUndo}
            title="撤销 (⌘Z)"
          >
            <ArrowLeft size={12} weight="regular" />
          </button>
          <button
            type="button"
            className="cdr-mini-sq"
            disabled={!canRedo}
            onClick={onRedo}
            title="重做 (⇧⌘Z)"
          >
            <ArrowRight size={12} weight="regular" />
          </button>
        </div>
      </div>
    </header>
  );
};
