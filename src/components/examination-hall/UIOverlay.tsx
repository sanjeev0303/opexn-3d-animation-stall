'use client';

import { useExhibitionStore } from '@/store/useExhibitionStore';
import { Map, MessageCircle, Plane, Settings, X, RefreshCw } from 'lucide-react';

export function UIOverlay() {
  const { selectedBuilding, setSelectedBuilding, isOnline, toggleOnline, resetView } = useExhibitionStore();

  return (
    <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {/* Top UI */}
      <div className="pointer-events-auto absolute left-0 right-0 top-0 flex items-center justify-between p-4">
        {/* Decorative Flags (CSS based) */}
        <div className="flex gap-2"/>
        <div className="flex items-center gap-4">
          <button
            onClick={toggleOnline}
            className="flex items-center gap-2 rounded-full bg-white/95 px-5 py-2.5 shadow-lg transition-transform hover:scale-105 border border-slate-100"
          >
            <div className={`h-3 w-3 rounded-full ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`} />
            <span className="font-bold text-slate-800">{isOnline ? 'Online' : 'Offline'}</span>
          </button>

          <button
            onClick={resetView}
            className="flex items-center justify-center rounded-full bg-white/95 p-3 shadow-lg transition-transform hover:scale-105 border border-slate-100"
            title="Reset View"
          >
            <RefreshCw className="h-5 w-5 text-slate-800" />
          </button>
        </div>
      </div>

      {/* Quick Action UI (Bottom Right) */}
      {/* <div className="pointer-events-auto absolute bottom-8 right-8 flex flex-col gap-4">
        {[
          { icon: Map, label: 'Map' },
          { icon: MessageCircle, label: 'Chat' },
          { icon: Plane, label: 'Helicopter' },
          { icon: Settings, label: 'Settings' },
        ].map(({ icon: Icon, label }) => (
          <button
            key={label}
            className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg backdrop-blur-sm transition-all hover:scale-110 hover:bg-slate-50 border border-slate-100"
            title={label}
          >
            <Icon className="h-5 w-5 text-slate-700 group-hover:text-blue-600" />
          </button>
        ))}
      </div> */}

      {/* Modal Overlay for Selected Building */}
      {/* Removed popup to allow direct cinematic transition */}
    </div>
  );
}
