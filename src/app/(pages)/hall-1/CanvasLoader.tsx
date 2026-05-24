'use client';

// This thin Client Component is the only place that uses `ssr: false`.
// Next.js requires dynamic({ ssr: false }) to live inside a Client Component boundary.
// page.tsx remains a Server Component so UIOverlay SSRs immediately (good for LCP).
import dynamic from 'next/dynamic';

const ExhibitionCanvas = dynamic(() => import('./ExhibitionCanvas'), {
  ssr: false,
  // Minimal fallback: colour + spinner only — NO text that could inflate LCP.
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center bg-sky-100">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-sky-300 border-t-transparent" />
    </div>
  ),
});

export function CanvasLoader() {
  return <ExhibitionCanvas />;
}
