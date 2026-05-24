import { CanvasLoader } from './CanvasLoader';

export default function SeminarHallPage() {
  return (
    <div className="relative h-screen w-full bg-slate-900 overflow-hidden select-none">
      {/* Basic Title UI overlaid on the 3D Scene */}
      <div className="absolute top-0 left-0 w-full p-6 z-10 pointer-events-none bg-linear-to-b from-black/80 to-transparent">
        <h1 className="text-3xl font-black text-white tracking-widest text-center">SEMINAR HALL</h1>
      </div>

      <div className="absolute inset-0 animate-[fadeIn_0.5s_ease-out]">
        <CanvasLoader />
      </div>
    </div>
  );
}
