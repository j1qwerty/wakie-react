import { useCallback, useEffect, useState } from 'react';

const PREFIX = 'wakeup:filter_presets:';

function readPresets(pageKey) {
  try {
    const raw = window.localStorage.getItem(PREFIX + pageKey);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch (err) {
    return [];
  }
}

/**
 * Saved filter presets (#36): persist named filter combinations per page in
 * localStorage so they can be re-applied with one click.
 *
 * Returns: { presets, savePreset, removePreset, applyPreset }
 *   filters objects are plain JSON (booleans, strings, numbers).
 */
export function useFilterPresets(pageKey) {
  const [presets, setPresets] = useState(() => readPresets(pageKey));

  useEffect(() => {
    setPresets(readPresets(pageKey));
  }, [pageKey]);

  const savePreset = useCallback((name, filters) => {
    const cleanName = String(name || '').trim();
    if (!cleanName) return null;
    const list = readPresets(pageKey);
    const preset = {
      id: `p_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      name: cleanName,
      filters,
      created_at: new Date().toISOString(),
    };
    // Replace an existing preset with the same name (case-insensitive).
    const next = [...list.filter((p) => p.name.toLowerCase() !== cleanName.toLowerCase()), preset];
    window.localStorage.setItem(PREFIX + pageKey, JSON.stringify(next));
    setPresets(next);
    return preset;
  }, [pageKey]);

  const removePreset = useCallback((id) => {
    const next = readPresets(pageKey).filter((p) => p.id !== id);
    window.localStorage.setItem(PREFIX + pageKey, JSON.stringify(next));
    setPresets(next);
  }, [pageKey]);

  const applyPreset = useCallback((preset, apply) => {
    if (preset?.filters && typeof apply === 'function') apply(preset.filters);
  }, []);

  return { presets, savePreset, removePreset, applyPreset };
}

export default useFilterPresets;
