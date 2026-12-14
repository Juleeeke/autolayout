import React, { useRef } from 'react';
import { Image, UploadSimple, X } from '@phosphor-icons/react';
import { ArtworkItem } from '../types/autolayout';

interface ImagePickerModalProps {
  open: boolean;
  artworks: ArtworkItem[];
  activeArtworkId: string;
  customImageUrl: string | null;
  imageLayerOn: boolean;
  onClose: () => void;
  onSelectArtwork: (art: ArtworkItem) => void;
  onUploadFile: (file: File) => void;
  onToggleImageLayer: (enabled: boolean) => void;
}

export const ImagePickerModal: React.FC<ImagePickerModalProps> = ({
  open,
  artworks,
  activeArtworkId,
  customImageUrl,
  imageLayerOn,
  onClose,
  onSelectArtwork,
  onUploadFile,
  onToggleImageLayer,
}) => {
  const fileRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="image-modal liquid-glass" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <Image size={16} weight="regular" />
            <span>Image &amp; Palette Source · 图库与配色提取</span>
          </div>
          <button type="button" className="modal-close" onClick={onClose}>
            <X size={14} weight="regular" />
          </button>
        </div>

        <div className="modal-actions-bar">
          <button
            type="button"
            className="modal-upload-btn"
            onClick={() => fileRef.current?.click()}
          >
            <UploadSimple size={14} weight="bold" />
            <span>Upload Local Image / 上传本地图片</span>
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) {
                onUploadFile(f);
                onClose();
              }
            }}
          />
          <button
            type="button"
            className={`modal-toggle-btn ${imageLayerOn ? 'on' : ''}`}
            onClick={() => onToggleImageLayer(!imageLayerOn)}
          >
            {imageLayerOn ? 'Image Layer: ON' : 'Image Layer: OFF'}
          </button>
        </div>

        {customImageUrl && (
          <div className="custom-upload-banner">
            <img src={customImageUrl} alt="Uploaded custom" />
            <div className="custom-upload-info">
              <div className="custom-upload-name">Custom Uploaded Photo</div>
              <div className="custom-upload-sub">Colors automatically extracted to Color panel</div>
            </div>
          </div>
        )}

        <div className="artwork-grid">
          {artworks.map((art) => {
            const isActive = !customImageUrl && activeArtworkId === art.id && imageLayerOn;
            return (
              <button
                key={art.id}
                type="button"
                className={`artwork-card ${isActive ? 'active' : ''}`}
                onClick={() => {
                  onSelectArtwork(art);
                  onClose();
                }}
              >
                <div className="artwork-thumb">
                  <img src={art.dataUrl} alt={art.name} />
                </div>
                <div className="artwork-meta">
                  <span className="artwork-name">{art.name}</span>
                  <div className="artwork-dots">
                    {art.palette.slice(0, 4).map((hex, i) => (
                      <span key={i} style={{ backgroundColor: hex }} />
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
