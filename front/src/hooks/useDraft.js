import { useCallback, useEffect, useRef, useState } from 'react';

const PREFIX = 'wakeup:draft:';

function storageKey(key) {
  return `${PREFIX}${key}`;
}

export function readDraft(key) {
  try {
    return window.localStorage.getItem(storageKey(key));
  } catch (err) {
    return null;
  }
}

export function writeDraft(key, value) {
  try {
    if (value && String(value).trim()) {
      window.localStorage.setItem(storageKey(key), String(value));
    } else {
      window.localStorage.removeItem(storageKey(key));
    }
  } catch (err) {
    console.error('Failed to write draft:', err);
  }
}

export function clearDraft(key) {
  try {
    window.localStorage.removeItem(storageKey(key));
  } catch (err) {
    /* ignore */
  }
}

/**
 * Auto-saving draft text backed by localStorage.
 *
 * Restores the saved text on mount (so unfinished posts/comments survive tab
 * switches, reloads, or going offline), persists on every change, and exposes
 * `clear` for after the content is successfully submitted.
 *
 * Returns: [value, setValue, { clear, isRestored, savedAt }]
 */
export function useDraft(key) {
  const [value, setValue] = useState(() => readDraft(key) || '');
  const [isRestored, setIsRestored] = useState(() => Boolean(readDraft(key)));
  const [savedAt, setSavedAt] = useState(null);
  const timerRef = useRef(null);

  // Persist (debounced so typing doesn't hammer localStorage on every keystroke).
  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      writeDraft(key, value);
      if (value.trim()) setSavedAt(Date.now());
    }, 400);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [key, value]);

  // If the draft key changes (e.g. switching to another topic's comment box),
  // reload from storage instead of carrying the previous text over.
  const prevKeyRef = useRef(key);
  useEffect(() => {
    if (prevKeyRef.current !== key) {
      prevKeyRef.current = key;
      setValue(readDraft(key) || '');
      setIsRestored(Boolean(readDraft(key)));
      setSavedAt(null);
    }
  }, [key]);

  const clear = useCallback(() => {
    clearDraft(key);
    setValue('');
    setIsRestored(false);
    setSavedAt(null);
  }, [key]);

  return [value, setValue, { clear, isRestored, savedAt }];
}

export default useDraft;
