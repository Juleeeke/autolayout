import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, LinkSimple } from '@phosphor-icons/react';
import { AutoLayoutState, ViewMode } from '../types/autolayout';
import { UI_ACCENT_DOTS } from '../data/presets';
import { LivePulseDot } from './MotionPrimitives';

interface MenuBarProps {
  state: AutoLayoutState;
  showRulers: boolean;
  onToggleRulers: () => void;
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
  onToggleRulers,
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
      label: 'File',
      items: [
        { label: 'New ala Draw', shortcut: 'Space', action: onDraw },
        { divider: true },
        { label: 'Place Image / Artwork...', shortcut: 'I', action: onOpenImageModal },
        { label: 'Import Local Font (.ttf/.otf)...', action: onTriggerLocalFont },
        { divider: true },
        { label: 'Export PNG (2× Hi-Res)', shortcut: 'E', action: onExportPng },
        { label: 'Export Vector SVG', action: onExportSvg },
        { label: 'Campaign Kit (Multi-Ratio)...', action: onOpenKit },
      ],
    },
    {
      key: 'edit',
      label: 'Edit',
      items: [
        { label: 'Undo Draw', shortcut: '⌘Z', action: onUndo },
        { label: 'Redo Draw', shortcut: '⇧⌘Z', action: onRedo },
        { divider: true },
        { label: 'Keep to Inspiration Board', shortcut: 'K', action: onKeepCurrent },
        { label: 'Copy Shareable Seed URL', action: onShareLink },
        { divider: true },
        { label: 'Reset Manual Text Edits', action: onResetTextOverrides },
      ],
    },
    {
      key: 'layout',
      label: 'Layout',
      items: [
        {
          label: 'Orthogonal Swiss Grid',
          checked: state.gridMode === 'orthogonal',
          action: () => onPatchState({ gridMode: 'orthogonal' }),
        },
        {
          label: 'Non-orthogonal Asymmetric',
          checked: state.gridMode === 'non-orthogonal',
          action: () => onPatchState({ gridMode: 'non-orthogonal' }),
        },
        {
          label: 'Math Curve Construction',
          checked: state.gridMode === 'math-curve',
          action: () => onPatchState({ gridMode: 'math-curve' }),
        },
        { divider: true },
        {
          label: 'Random Slice Bands',
          shortcut: 'C',
          checked: state.randomSlice,
          action: () => onPatchState({ randomSlice: !state.randomSlice }),
        },
        {
          label: 'Experiment Mode',
          shortcut: 'X',
          checked: state.experimentMode,
          action: () => onPatchState({ experimentMode: !state.experimentMode }),
        },
        {
          label: 'Smart Photo Guard',
          shortcut: 'P',
          checked: state.smartPhotoGuard,
          action: () => onPatchState({ smartPhotoGuard: !state.smartPhotoGuard }),
        },
      ],
    },
    {
      key: 'type',
      label: 'Type',
      items: [
        { label: 'Shake Fonts & Rhythm', shortcut: 'S', action: onShakeFonts },
        { divider: true },
        {
          label: 'Horizontal Writing (横排)',
          checked: state.writingDirection === 'horizontal',
          action: () => onPatchState({ writingDirection: 'horizontal' }),
        },
        {
          label: 'Vertical CJK Writing (竖排)',
          checked: state.writingDirection === 'vertical',
          action: () => onPatchState({ writingDirection: 'vertical' }),
        },
        { divider: true },
        {
          label: 'Unlock Direct Canvas Editing',
          shortcut: 'V',
          checked: state.unlockText,
          action: () => onPatchState({ unlockText: !state.unlockText, viewMode: 'single' }),
        },
      ],
    },
    {
      key: 'view',
      label: 'View',
      items: [
        {
          label: 'Single Artboard (1×)',
          shortcut: '1',
          checked: state.viewMode === 'single',
          action: () => onSwitchViewMode('single'),
        },
        {
          label: '4-Up Contact Sheet (4×)',
          shortcut: '2',
          checked: state.viewMode === 'grid-4',
          action: () => onSwitchViewMode('grid-4'),
        },
        {
          label: '9-Up Contact Sheet (9×)',
          shortcut: '3',
          checked: state.viewMode === 'grid-9',
          action: () => onSwitchViewMode('grid-9'),
        },
        { divider: true },
        {
          label: 'Show Pixel Rulers',
          shortcut: 'R',
          checked: showRulers,
          action: onToggleRulers,
        },
        {
          label: 'Zoom In (+10%)',
          action: () => onPatchState({ zoom: Math.min(160, state.zoom + 10) }),
        },
        {
          label: 'Zoom Out (-10%)',
          action: () => onPatchState({ zoom: Math.max(40, state.zoom - 10) }),
        },
        {
          label: 'Fit Artboard (88%)',
          action: () => onPatchState({ zoom: 88 }),
        },
        { divider: true },
        {
          label: state.uiTheme === 'dark' ? 'Switch to Light Workspace' : 'Switch to Dark Workspace',
          action: () => onPatchState({ uiTheme: state.uiTheme === 'dark' ? 'light' : 'dark' }),
        },
      ],
    },
  ];

  return (
    <div ref={barRef} className="suite-menubar">
      <div className="menubar-left">
        <button
          type="button"
          className="ala-app-tile"
          onClick={onDraw}
          title="ala — Click to roll a fresh layout (Space)"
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

        <div className="doc-tab-strip">
          <div className="doc-tab active">
            <LivePulseDot />
            <span>
              ala-{state.seed}.ala · {state.zoom}% · {state.aspectRatio}
              {state.writingDirection === 'vertical' ? ' · 竖排' : ''}
            </span>
          </div>
        </div>
      </div>

      <div className="menubar-right">
        <div className="accent-dots" title="Calibrated Studio Accent">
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
        <button type="button" className="menubar-mini-btn" onClick={onShareLink} title="Copy Seed URL">
          <LinkSimple size={12} weight="regular" />
          <span>Share</span>
        </button>
      </div>
    </div>
  );
};
