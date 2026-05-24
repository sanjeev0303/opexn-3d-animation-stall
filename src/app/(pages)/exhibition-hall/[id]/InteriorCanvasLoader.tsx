'use client';

import { useEffect, useState } from 'react';
import { InteriorCanvas } from './InteriorCanvas';

// Defers Three.js mount until the browser has a free idle window.
// WebGL shader compilation is synchronous main-thread work — if the canvas
// mounts eagerly it fires a 100–300ms long task right when the page becomes
// interactive, causing every pointer event that lands during that window to
// see a ~275ms input delay.  Waiting for requestIdleCallback ensures the page
// is fully interactive before any WebGL work starts.
export function InteriorCanvasLoader({ isPavilion }: { isPavilion: boolean }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window.requestIdleCallback === 'function') {
      // Fires when main thread has no urgent work; timeout=400ms as safety net
      const id = window.requestIdleCallback(() => setReady(true), { timeout: 400 });
      return () => window.cancelIdleCallback(id);
    } else {
      // Safari <18 fallback
      const id = setTimeout(() => setReady(true), 200);
      return () => clearTimeout(id);
    }
  }, []);

  if (!ready) return null;
  return <InteriorCanvas isPavilion={isPavilion} />;
}
