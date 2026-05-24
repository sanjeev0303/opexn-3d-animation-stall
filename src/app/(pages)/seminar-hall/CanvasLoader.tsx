'use client';

import dynamic from 'next/dynamic';

const SeminarCanvas = dynamic(() => import('./SeminarCanvas'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center bg-zinc-900">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-emerald-500 border-t-transparent" />
    </div>
  ),
});

export function CanvasLoader() {
  return <SeminarCanvas />;
}
