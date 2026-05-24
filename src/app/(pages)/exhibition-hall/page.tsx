import { UIOverlay } from '@/components/examination-hall/UIOverlay';
import { CanvasLoader } from './CanvasLoader';
import { ExhibitionMinimap } from '@/components/examination-hall/ExhibitionMinimap';

// Server Component — no 'use client' so Next.js emits minimal HTML immediately.
// UIOverlay SSRs in the very first HTML byte (good for LCP).
// CanvasLoader is a Client Component that owns the ssr:false dynamic import
// (Next.js only allows ssr:false inside a Client Component boundary).
export default function TycoonExhibition() {
  return (
    <div className="relative h-screen w-full bg-sky-100 overflow-hidden select-none">
      {/* Renders server-side — span.font-bold is the LCP element */}
      <UIOverlay />

      <div className="absolute inset-0 animate-[fadeIn_0.5s_ease-out]">
        <CanvasLoader />
      </div>

      {/* Game-style minimap — bottom-right HUD */}
      <ExhibitionMinimap />
    </div>
  );
}
