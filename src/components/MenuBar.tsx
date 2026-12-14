import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, LinkSimple, Moon, Sun } from '@phosphor-icons/react';
import { AutoLayoutState, ViewMode } from '../types/autolayout';
import { UI_ACCENT_DOTS } from '../data/presets';
import { LivePulseDot } from './MotionPrimitives';

interface MenuBarProps {
  state: AutoLayoutState;
  showRulers: boolean;
  inspectorOpen: boolean;
  onToggleRulers: () => void;
  onToggleInspector: () => void;
  onDraw: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onShakeFonts: () => void;
  onKeepCurrent: () => void;
  onResetTextOverrides: () => void;
  onOpenImageModal: () => void;
  onOpenKit: () => void;
  onTriggerLocalFont: () => void;
  onExportPng: () => void;
  onExportSvg: () => void;
  onShareLink: () => void;
  onSwitchViewMode: (m: ViewMode) => void;
  onPatchState: (patch: Partial<AutoLayoutState>) => void;
}

type MenuKey = 'file' | 'edit' | 'layout' | 'type' | 'view';

export const MenuBar: React.FC<MenuBarProps> = ({
  state,
  showRulers,
  inspectorOpen,
  onToggleRulers,
  onToggleInspector,
  onDraw,
  onUndo,
  onRedo,
  onShakeFonts,
  onKeepCurrent,
  onResetTextOverrides,
  onOpenImageModal,
  onOpenKit,
  onTriggerLocalFont,
  onExportPng,
  onExportSvg,
  onShareLink,
  onSwitchViewMode,
  onPatchState,
}) => {
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('mousedown', onDocClick);
    return () => window.removeEventListener('mousedown', onDocClick);
  }, []);

  const run = (fn: () => void) => {
    fn();
    setOpenMenu(null);
  };

  const menus: Array<{
    key: MenuKey;
    label: string;
    items: Array<
      | { divider: true }
      | { label: string; shortcut?: string; checked?: boolean; action: () => void }
    >;
  }> = [
    {
      key: 'file',
      label: '文件',
      items: [
        { label: '新建 ala 抽卡', shortcut: 'Space', action: onDraw },
        { divider: true },
        { label: '置入图片 / 艺术底图...', shortcut: 'I', action: onOpenImageModal },
        { label: '导入本地字体 (.ttf/.otf)...', action: onTriggerLocalFont },
        { divider: true },
        { label: '导出 2× 高清 PNG', shortcut: 'E', action: onExportPng },
        { label: '导出矢量 SVG', action: onExportSvg },
        { label: '多尺寸延展套件 (Kit)...', action: onOpenKit },
      ],
    },
    {
      key: 'edit',
      label: '编辑',
      items: [
        { label: '撤销抽卡', shortcut: '⌘Z', action: onUndo },
        { label: '重做抽卡', shortcut: '⇧⌘Z', action: onRedo },
        { divider: true },
        { label: '收藏当前页到页面栏', shortcut: 'K', action: onKeepCurrent },
        { label: '复制分享 Seed 链接', action: onShareLink },
        { divider: true },
        { label: '重置画布手动文案微调', action: onResetTextOverrides },
      ],
    },
    {
      key: 'layout',
      label: '版式',
      items: [
        {
          label: '正交瑞士网格 (Orthogonal)',
          checked: state.gridMode === 'orthogonal',
          action: () => onPatchState({ gridMode: 'orthogonal' }),
        },
        {
          label: '非正交斜轴 (Non-orthogonal)',
          checked: state.gridMode === 'non-orthogonal',
          action: () => onPatchState({ gridMode: 'non-orthogonal' }),
        },
        {
          label: '数学曲线构成 (Math curve)',
          checked: state.gridMode === 'math-curve',
          action: () => onPatchState({ gridMode: 'math-curve' }),
        },
        { divider: true },
        {
          label: '图像条带切片 (Random slice)',
          shortcut: 'C',
          checked: state.randomSlice,
          action: () => onPatchState({ randomSlice: !state.randomSlice }),
        },
        {
          label: '实验张力模式 (Experiment)',
          shortcut: 'X',
          checked: state.experimentMode,
          action: () => onPatchState({ experimentMode: !state.experimentMode }),
        },
        {
          label: '照片视觉避让 (Photo guard)',
          shortcut: 'P',
          checked: state.smartPhotoGuard,
          action: () => onPatchState({ smartPhotoGuard: !state.smartPhotoGuard }),
        },
      ],
    },
    {
      key: 'type',
      label: '文字',
      items: [
        { label: '一键换字与节奏 (Shake)', shortcut: 'S', action: onShakeFonts },
        { divider: true },
        {
          label: '横排排版 (Horizontal)',
          checked: state.writingDirection === 'horizontal',
          action: () => onPatchState({ writingDirection: 'horizontal' }),
        },
        {
          label: '竖排中文排版 (Vertical)',
          checked: state.writingDirection === 'vertical',
          action: () => onPatchState({ writingDirection: 'vertical' }),
        },
        { divider: true },
        {
          label: '解锁画布直接改字',
          shortcut: 'V',
          checked: state.unlockText,
          action: () => onPatchState({ unlockText: !state.unlockText, viewMode: 'single' }),
        },
      ],
    },
    {
      key: 'view',
      label: '视图',
      items: [
        {
          label: '单页画板 (1×)',
          shortcut: '1',
          checked: state.viewMode === 'single',
          action: () => onSwitchViewMode('single'),
        },
        {
          label: '四宫格印样 (4×)',
          shortcut: '2',
          checked: state.viewMode === 'grid-4',
          action: () => onSwitchViewMode('grid-4'),
        },
        {
          label: '九宫格印样 (9×)',
          shortcut: '3',
          checked: state.viewMode === 'grid-9',
          action: () => onSwitchViewMode('grid-9'),
        },
        { divider: true },
        {
          label: '显示右侧检查器面板',
          checked: inspectorOpen,
          action: onToggleInspector,
        },
        {
          label: '显示像素标尺',
          shortcut: 'R',
          checked: showRulers,
          action: onToggleRulers,
        },
        { divider: true },
        {
          label: state.uiTheme === 'light' ? '切换到暗色暗房模式' : '切换到 CDR 亮白纸面模式',
          action: () => onPatchState({ uiTheme: state.uiTheme === 'light' ? 'dark' : 'light' }),
        },
      ],
    },
  ];

  return (
    <div ref={barRef} className="cdr-titlebar">
      <div className="menubar-left">
        <button
          type="button"
          className="ala-app-tile"
          onClick={onDraw}
          title="ala — 点击快速抽卡 (Space)"
        >
          ala
        </button>

        <nav className="menu-triggers">
          {menus.map((m) => (
            <div key={m.key} className="menu-item-wrap">
              <button
                type="button"
                className={`menu-trigger ${openMenu === m.key ? 'open' : ''}`}
                onClick={() => setOpenMenu((cur) => (cur === m.key ? null : m.key))}
                onMouseEnter={() => {
                  if (openMenu) setOpenMenu(m.key);
                }}
              >
                {m.label}
              </button>
              <AnimatePresence>
                {openMenu === m.key && (
                  <motion.div
                    className="menu-dropdown liquid-glass"
                    initial={{ opacity: 0, y: -4, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  >
                    {m.items.map((it, idx) =>
                      'divider' in it ? (
                        <div key={idx} className="menu-sep" />
                      ) : (
                        <button
                          key={it.label}
                          type="button"
                          className="menu-action"
                          onClick={() => run(it.action)}
                        >
                          <span className="menu-check">
                            {it.checked ? <Check size={11} weight="bold" /> : null}
                          </span>
                          <span className="menu-action-label">{it.label}</span>
                          {it.shortcut && <span className="menu-shortcut">{it.shortcut}</span>}
                        </button>
                      )
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>
      </div>

      {/* Centered macOS CorelDRAW Document Title */}
      <div className="cdr-doc-title">
        <LivePulseDot />
        <span className="cdr-doc-name">
          ala_{state.seed}.ala
        </span>
        <span className="cdr-doc-meta">
          ({state.aspectRatio}
          {state.writingDirection === 'vertical' ? ' · 竖排' : ''})
        </span>
      </div>

      <div className="menubar-right">
        <div className="accent-dots" title="工作区主题强调色">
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
          className="menubar-mini-btn"
          onClick={() =>
            onPatchState({ uiTheme: state.uiTheme === 'light' ? 'dark' : 'light' })
          }
          title="切换亮白 / 暗色模式"
        >
          {state.uiTheme === 'light' ? (
            <Moon size={12} weight="regular" />
          ) : (
            <Sun size={12} weight="regular" />
          )}
        </button>

        <button type="button" className="menubar-mini-btn" onClick={onShareLink} title="复制 Seed 分享链接">
          <LinkSimple size={12} weight="regular" />
          <span>分享</span>
        </button>
      </div>
    </div>
  );
};
