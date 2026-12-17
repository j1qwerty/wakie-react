import React, { useCallback, useRef, useState } from 'react';

// Clipboard helper with a fallback for contexts where the async Clipboard API is
// unavailable (insecure origin, older browsers, permission denied).
export function copyToClipboard(text) {
  const value = String(text ?? '');
  if (!value) return Promise.resolve(false);
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(value).then(() => true).catch(() => legacyCopy(value));
  }
  return Promise.resolve(legacyCopy(value));
}

function legacyCopy(value) {
  try {
    const ta = document.createElement('textarea');
    ta.value = value;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (err) {
    console.error('Copy failed:', err);
    return false;
  }
}

const CopyIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);

const CheckIcon = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
  </svg>
);

/**
 * One-click copy button with inline "Copied!" feedback.
 *
 * size: 'xs' (icon only, compact) | 'sm' (icon + optional label)
 */
export function CopyButton({
  value,
  title = 'Copy',
  label,
  copiedLabel = 'Copied!',
  size = 'xs',
  className = '',
  stopPropagation = true,
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  const handleCopy = useCallback(async (e) => {
    if (stopPropagation) e.stopPropagation();
    e.preventDefault();
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1600);
    }
  }, [value, stopPropagation]);

  React.useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const base = size === 'sm'
    ? 'inline-flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium transition-colors cursor-pointer'
    : 'inline-flex items-center justify-center p-1 rounded transition-colors cursor-pointer';

  const tone = copied
    ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-50'
    : 'bg-gray-50 border-gray-200 text-gray-500 hover:text-gray-800 hover:bg-gray-100';

  return (
    <button
      type="button"
      onClick={handleCopy}
      title={copied ? copiedLabel : title}
      aria-label={copied ? copiedLabel : title}
      className={`${base} ${tone} ${className}`}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      {size === 'sm' && <span>{copied ? copiedLabel : label}</span>}
    </button>
  );
}

export default CopyButton;
