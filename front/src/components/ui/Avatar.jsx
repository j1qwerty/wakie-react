import React, { useState } from 'react';
import { ImageModal } from './ImageModal';
import { resolveWakieImageUrl } from '../../services/api';

export function Avatar({ src, name, size = 'md', className = '', previewable = true, subtitle = '' }) {
  const [showPreview, setShowPreview] = useState(false);
  const rawSrc = src && typeof src === 'object' ? (src.url || src.avatar_url || '') : src;
  const resolvedSrc = rawSrc ? resolveWakieImageUrl(String(rawSrc)).replace('/660.', '/304.') : '';

  const sizes = {
    xs: 'w-6 h-6 text-[11px]',
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg',
  };
  const sizeClass = sizes[size] || sizes.md;

  const getInitials = (label) => {
    if (!label) return '?';
    return label
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getColorFromName = (label) => {
    if (!label) return 'bg-gray-500';
    const colors = [
      'bg-red-500',
      'bg-orange-500',
      'bg-yellow-500',
      'bg-green-500',
      'bg-teal-500',
      'bg-blue-500',
      'bg-indigo-500',
      'bg-purple-500',
      'bg-pink-500',
    ];
    const index = label.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[index % colors.length];
  };

  if (resolvedSrc) {
    return (
      <>
        <img
          src={resolvedSrc}
          alt={name || 'Avatar'}
          onClick={previewable ? (e) => {
            e.preventDefault();
            e.stopPropagation();
            setShowPreview(true);
          } : undefined}
          title={previewable ? 'Click to zoom & download' : undefined}
          className={`${sizeClass} rounded-full object-cover shrink-0 ${previewable ? 'cursor-zoom-in hover:ring-2 hover:ring-blue-400 transition-all' : ''} ${className}`}
        />
        {previewable && (
          <ImageModal
            isOpen={showPreview}
            onClose={() => setShowPreview(false)}
            src={rawSrc}
            title={name || 'Avatar'}
            subtitle={subtitle}
          />
        )}
      </>
    );
  }

  return (
    <div
      className={`${sizeClass} ${getColorFromName(name)} rounded-full flex items-center justify-center text-white font-medium shrink-0 ${className}`}
    >
      {getInitials(name)}
    </div>
  );
}

export default Avatar;
