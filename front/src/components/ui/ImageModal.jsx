import React, { useEffect, useState } from 'react';
import { getDownloadImageUrl } from '../../services/api';

function toHighResUrl(url) {
  if (!url || typeof url !== 'string') return '';
  return url
    .replace('{size}', '660')
    .replace(/\/(80|304)(\.[a-z0-9]+)(\?.*)?$/i, '/660$2$3');
}

export function ImageModal({ isOpen, onClose, src, title = 'Image Preview', subtitle = '' }) {
  const [activeSrc, setActiveSrc] = useState('');
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (isOpen && src) {
      setActiveSrc(toHighResUrl(src));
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

        <div className="flex items-center justify-center bg-black/60 p-4 min-h-[280px] max-h-[80vh]">
          <img
            src={displayUrl}
            alt={title}
            onError={() => {
              if (activeSrc !== src) setActiveSrc(src);
            }}
            className="max-w-full max-h-[74vh] object-contain rounded-lg select-none"
          />
        </div>
      </div>
    </div>
  );
}

export default ImageModal;
