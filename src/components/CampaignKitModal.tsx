import React, { useMemo, useState } from 'react';
import { DownloadSimple, Stack, X } from '@phosphor-icons/react';
import { AspectRatioKey, AutoLayoutState, PhotoSaliencyMap } from '../types/autolayout';
import { generateLayout } from '../engine/layoutEngine';
import { exportPosterPng } from '../utils/exporter';
import { PosterSurface } from './PosterCanvas';

interface CampaignKitModalProps {
  open: boolean;
  state: AutoLayoutState;
  imageUrl: string | null;
  saliencyMap: PhotoSaliencyMap | null;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

const KIT_FORMATS: Array<{ ratio: AspectRatioKey; title: string; subtitle: string }> = [
  { ratio: '3:4', title: '3:4 主视觉海报', subtitle: '小红书 / 展览海报' },
  { ratio: '9:16', title: '9:16 竖屏全画幅', subtitle: '手机海报 / 朋友圈 / 短视频封面' },
  { ratio: '1:1', title: '1:1 社媒方图', subtitle: 'Instagram / 专辑 / 品牌图' },
  { ratio: '16:9', title: '16:9 横版头图', subtitle: '公众号 / B站 / PPT 封面' },
];

export const CampaignKitModal: React.FC<CampaignKitModalProps> = ({
  open,
  state,
  imageUrl,
  saliencyMap,
  onClose,
  onNotify,
}) => {
  const [exportingAll, setExportingAll] = useState(false);

  const items = useMemo(() => {
    if (!open) return [];
    return KIT_FORMATS.map((fmt) => {
      const derivedState: AutoLayoutState = { ...state, aspectRatio: fmt.ratio, textOverrides: {} };
      const layout = generateLayout(derivedState, saliencyMap);
      return { ...fmt, state: derivedState, layout };
    });
  }, [open, saliencyMap, state]);

  if (!open) return null;

  const handleExportOne = async (idx: number) => {
    const it = items[idx];
    if (!it) return;
    await exportPosterPng(it.state, it.layout, imageUrl, 2);
    onNotify(`Exported ala ${it.ratio} PNG (2×)`);
  };

  const handleExportAll = async () => {
    setExportingAll(true);
    for (const it of items) {
      await exportPosterPng(it.state, it.layout, imageUrl, 2);
      await new Promise((r) => setTimeout(r, 240));
    }
    setExportingAll(false);
    onNotify('Exported all 4 ala Campaign Kit formats (2× PNG)');
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="kit-modal liquid-glass" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <Stack size={16} weight="regular" />
            <span>Campaign Kit · 一键多尺寸自适应延展 (Seed #{state.seed})</span>
          </div>
          <button type="button" className="modal-close" onClick={onClose}>
            <X size={14} weight="regular" />
          </button>
        </div>

        <div className="kit-grid">
          {items.map((it, idx) => {
            const scale = Math.min(240 / it.layout.width, 200 / it.layout.height);
            return (
              <div key={it.ratio} className="kit-card">
                <div className="kit-preview-box">
                  <PosterSurface
                    state={it.state}
                    layout={it.layout}
                    imageUrl={imageUrl}
                    scale={scale}
                    idPrefix={`kit-${it.ratio}`}
                  />
                </div>
                <div className="kit-card-footer">
                  <div>
                    <div className="kit-title">{it.title}</div>
                    <div className="kit-sub">{it.subtitle}</div>
                  </div>
                  <button
                    type="button"
                    className="kit-dl-btn"
                    onClick={() => handleExportOne(idx)}
                  >
                    <DownloadSimple size={12} weight="regular" />
                    <span>PNG</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="kit-bottom-bar">
          <span className="kit-hint">自动保持相同 Seed、配色、字体与网格 DNA，适配多平台比例</span>
          <button
            type="button"
            className="modal-upload-btn"
            style={{ flex: 'none', padding: '0 18px' }}
            disabled={exportingAll}
            onClick={handleExportAll}
          >
            <DownloadSimple size={14} weight="bold" />
            <span>{exportingAll ? 'Exporting 4 files...' : 'Batch Export All 4 PNGs (2×)'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
