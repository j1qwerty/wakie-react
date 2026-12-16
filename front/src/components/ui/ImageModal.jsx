import React, { useEffect, useState } from 'react';
import { getDownloadImageUrl, resolveWakieImageUrl } from '../../services/api';

function toHighResUrl(url) {
  const resolved = resolveWakieImageUrl(url);
  if (!resolved) return '';
  if (resolved.includes('wizdom-attachments.s3.amazonaws.com') || resolved.includes('static.wak.ie/gifts')) {
    return resolved;
  }
  return resolved.replace(/\/(80|304)(\.[a-z0-9]+)(\?.*)?$/i, '/660$2$3');
}

export function ImageModal({ isOpen, onClose, src, title = 'Image Preview', subtitle = '' }) {
  const [activeSrc, setActiveSrc] = useState('');
  const [downloading, setDownloading] = useState(false);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (isOpen && src) {
      setActiveSrc(toHighResUrl(src));
      setZoom(1);
    }
  }, [isOpen, src]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !src) return null;

  const displayUrl = activeSrc || src;

  const handleDownload = async (e) => {
    e.stopPropagation();
    setDownloading(true);
    try {
      const downloadHref = getDownloadImageUrl(displayUrl, title || 'wakie_image');
      const link = document.createElement('a');
      link.href = downloadHref;
      link.download = '';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setTimeout(() => setDownloading(false), 600);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={(e) => {
        e.stopPropagation();
        onClose?.();
      }}
    >
      <div
        className="relative bg-gray-900 text-white rounded-xl shadow-2xl max-w-4xl w-full overflow-hidden border border-gray-700"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800 gap-3">
          <div className="min-w-0">
            <h3 className="font-semibold text-sm sm:text-base truncate">{title}</h3>
            {subtitle && <p className="text-xs text-gray-400 truncate">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex items-center rounded-lg bg-gray-800 border border-gray-700 overflow-hidden text-xs">
              <button
                type="button"
                onClick={() => setZoom(z => Math.max(0.5, Number((z - 0.5).toFixed(2))))}
                disabled={zoom <= 0.5}
                className="px-2.5 py-1.5 text-gray-200 hover:bg-gray-700 disabled:opacity-40"
                title="Zoom out"
                aria-label="Zoom out"
              >
                -
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                className="px-2 py-1.5 text-gray-300 hover:bg-gray-700 border-x border-gray-700 min-w-[3.2rem] text-center"
                title="Reset zoom"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                onClick={() => setZoom(z => Math.min(4, Number((z + 0.5).toFixed(2))))}
                disabled={zoom >= 4}
                className="px-2.5 py-1.5 text-gray-200 hover:bg-gray-700 disabled:opacity-40"
                title="Zoom in"
                aria-label="Zoom in"
              >
                +
              </button>
            </div>
            <button
              type="button"
              onClick={handleDownload}
              disabled={downloading}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 text-white text-xs sm:text-sm font-medium rounded-lg transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              {downloading ? 'Downloading...' : 'Download'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors"
              aria-label="Close image preview"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center bg-black/60 p-4 min-h-[280px] max-h-[80vh] overflow-auto">
          <img
            src={displayUrl}
            alt={title}
            onClick={() => setZoom(z => (z > 1 ? 1 : 2))}
            onError={() => {
              if (activeSrc !== src) setActiveSrc(src);
            }}
            style={zoom !== 1 ? { transform: `scale(${zoom})`, transformOrigin: 'center center' } : undefined}
            title={zoom > 1 ? 'Click to reset zoom' : 'Click to zoom 2x'}
            className={`max-w-full max-h-[74vh] object-contain rounded-lg select-none transition-transform duration-150 ${
              zoom > 1 ? 'cursor-zoom-out' : 'cursor-zoom-in'
            }`}
          />
        </div>
      </div>
    </div>
  );
}

export default ImageModal;
