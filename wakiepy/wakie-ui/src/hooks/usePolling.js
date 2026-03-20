// hooks/usePolling.js – generic polling hook
import { useEffect, useRef, useCallback } from "react";

export function usePolling(fn, intervalMs = 2000, enabled = true) {
  const savedFn = useRef(fn);
  useEffect(() => { savedFn.current = fn; }, [fn]);

  useEffect(() => {
    if (!enabled) return;
    let id;
    const tick = async () => {
      try { await savedFn.current(); } catch (_) {}
      id = setTimeout(tick, intervalMs);
    };
    tick();
    return () => clearTimeout(id);
  }, [intervalMs, enabled]);
}
