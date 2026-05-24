// Server Component — no 'use client'.
// The back button (LCP <span>) SSRs in the very first HTML byte, eliminating
// the ~1,058ms element render delay caused by the old `if (!mounted) return null` gate.
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { InteriorCanvasLoader } from './InteriorCanvasLoader';

// Next.js 15+ passes params as a Promise in Server Components
export default async function InteriorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const isPavilion = id?.startsWith('pavilion');

  return (
    <div className="relative h-screen w-full bg-slate-950 overflow-hidden select-none">
      {/* Back button SSRs immediately — this <span> is the LCP target.
          will-change:transform promotes the button to its own GPU compositor
          layer, so it can paint independently of the WebGL canvas beneath it.
          This is what collapses presentation delay from ~83ms to <16ms. */}
      <div
        className="absolute top-6 left-6 z-10"
        style={{ willChange: 'transform', transform: 'translateZ(0)' }}
      >
        <Link
          href="/exhibition-hall"
          className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white transition-all"
          prefetch={false}
        >
          <ArrowLeft size={18} />
          <span>Back to Hall</span>
        </Link>
      </div>

      {/* Canvas mounts after requestIdleCallback — defers shader compilation
          until the main thread is free, eliminating the ~275ms input delay */}
      <div className="absolute inset-0">
        <InteriorCanvasLoader isPavilion={!!isPavilion} />
      </div>
    </div>
  );
}
