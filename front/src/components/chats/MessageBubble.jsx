import React, { useState } from 'react';
import { Avatar, ImageModal } from '../ui';
import { resolveWakieImageUrl } from '../../services/api';

export function MessageBubble({ message, isOwn, showAvatar = true, avatarUrl = '', otherName = 'User' }) {
  const [previewImage, setPreviewImage] = useState(null);

  const formatTimestamp = (dateStr, createdTs) => {
    const raw = dateStr || (createdTs ? Number(createdTs) * 1000 : null);
    if (!raw) return '';
    const date = new Date(raw);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleString([], {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const attachments = (Array.isArray(message.attachments) ? message.attachments : [])
    .map(att => (typeof att === 'string' ? { url: att, type: 'image' } : att))
    .map(att => (att && att.url ? { ...att, url: resolveWakieImageUrl(att.url) } : null))
    .filter(att => att && att.url);

  const rawText = typeof message.text === 'string' ? message.text : '';
  const displayText = attachments.length > 0 && rawText.trim() === '[Attachment]' ? '' : rawText;

  return (
    <>
      <div className={`flex gap-3 ${isOwn ? 'flex-row-reverse' : ''}`}>
        {showAvatar && !isOwn && (
          <Avatar src={avatarUrl} name={otherName || 'User'} size="sm" />
        )}
        {!showAvatar && !isOwn && <div className="w-8" />}

        <div className={`max-w-[70%] flex flex-col ${isOwn ? 'items-end' : 'items-start'}`}>
          <div
            className={`px-3.5 py-2 rounded-lg space-y-2 ${
              isOwn
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 text-gray-800'
            }`}
          >
            {attachments.length > 0 && (
              <div className={`grid gap-2 ${attachments.length === 1 ? 'grid-cols-1' : 'grid-cols-2'}`}>
                {attachments.map((att, idx) => (
                  <button
                    key={`${att.url}-${idx}`}
                    type="button"
                    onClick={() =>
                      setPreviewImage({
                        src: att.url,
                        title: att.caption || `${isOwn ? 'You' : otherName || 'Chat'} — Attachment`,
                        subtitle: formatTimestamp(message.created_at, message.created_ts),
                      })
                    }
                    className="group relative overflow-hidden rounded-lg border border-black/10 bg-black/5 text-left focus:outline-none focus:ring-2 focus:ring-blue-400"
                    title="Click to zoom & download"
                  >
                    <img
                      src={att.url}
                      alt={att.caption || `Attachment ${idx + 1}`}
                      loading="lazy"
                      className="max-h-64 w-auto max-w-full object-cover rounded-lg group-hover:scale-[1.02] transition-transform"
                    />
                    <span className="absolute bottom-1.5 right-1.5 bg-black/65 text-white text-[11px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      Zoom / Download
                    </span>
                    {att.caption && (
                      <div className={`px-2 py-1 text-xs ${isOwn ? 'text-blue-50' : 'text-gray-600'}`}>
                        {att.caption}
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}

            {displayText && (
              <p className="text-sm whitespace-pre-wrap break-words">{displayText}</p>
            )}
          </div>
          <p className={`text-xs text-gray-500 mt-1 ${isOwn ? 'text-right' : ''}`}>
            {formatTimestamp(message.created_at, message.created_ts)}
          </p>
        </div>
      </div>

      <ImageModal
        isOpen={Boolean(previewImage)}
        onClose={() => setPreviewImage(null)}
        src={previewImage?.src}
        title={previewImage?.title}
        subtitle={previewImage?.subtitle}
      />
    </>
  );
}

export default MessageBubble;
