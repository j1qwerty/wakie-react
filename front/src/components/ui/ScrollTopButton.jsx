import React, { useEffect, useState } from 'react';

/**
 * Floating "scroll to top" button for long feeds and lists.
 * Appears once the window is scrolled past `threshold` px, fades out near the top.
 *
 * label: optional text next to the arrow (e.g. "New topics").
 */
export function ScrollTopButton({ threshold = 420, label, badge }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > threshold);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      title="Scroll back to top"
      aria-label="Scroll back to top"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-1.5 px-3 py-2 rounded-full shadow-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors cursor-pointer"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
      </svg>
      {label && <span>{label}</span>}
      {badge ? (
        <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-white text-blue-700 text-[10px] font-bold">
          {badge}
        </span>
      ) : null}
    </button>
  );
}

/**
 * Floating "jump to latest" button for chat pages — appears when the newest
 * message (targetRef) has scrolled far below the viewport, so you can jump
 * straight back down after paging through history.
 */
export function JumpToLatestButton({ targetRef, label = 'Latest' }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = null;
    const check = () => {
      raf = null;
      const el = targetRef?.current;
      if (!el) {
        setVisible(false);
        return;
      }
      const rect = el.getBoundingClientRect();
      // Show when the end-of-messages anchor is well below the visible viewport.
      setVisible(rect.top > window.innerHeight + 240);
    };
    const onScroll = () => {
      if (raf === null) raf = requestAnimationFrame(check);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    check();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf !== null) cancelAnimationFrame(raf);
    };
  }, [targetRef]);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => targetRef?.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })}
      title="Jump to the latest messages"
      aria-label="Jump to the latest messages"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-1.5 px-3 py-2 rounded-full shadow-lg bg-gray-800 text-white text-xs font-semibold hover:bg-gray-900 transition-colors cursor-pointer"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
      </svg>
      <span>{label}</span>
    </button>
  );
}

export default ScrollTopButton;
