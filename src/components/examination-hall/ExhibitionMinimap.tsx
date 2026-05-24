'use client';

import { useExhibitionStore } from '@/store/useExhibitionStore';

// World zone layout — must match ExhibitionCanvas ZONES
const MAP_ZONES = [
  { id: 'hall-1',       label: 'Hall 1',       color: '#f59e0b', row: 0, col: 0 },
  { id: 'hall-2',       label: 'Hall 2',       color: '#ec4899', row: 0, col: 1 },
  { id: 'hall-3',       label: 'Hall 3',       color: '#10b981', row: 0, col: 2 },
  { id: 'seminar-hall', label: 'Seminar',      color: '#8b5cf6', row: 1, col: 0 },
  { id: 'buyer-seller', label: 'Buyer-Seller', color: '#3b82f6', row: 1, col: 1 },
  { id: 'fun-zone',     label: 'Fun Zone',     color: '#ef4444', row: 1, col: 2 },
];

// World origin offsets matching ExhibitionCanvas ZONES centers
// Row 0: z≈0  (halfs: -130, 0, 130)
// Row 1: z≈130 (halfs: -130, 0, 130)
const WORLD = {
  minX: -130 - 60,  // leftmost edge of hall-1
  maxX: 130 + 60,   // rightmost edge of hall-3
  minZ: 0 - 60,     // top edge of row 0
  maxZ: 130 + 60,   // bottom edge of row 1
};

const MAP_W = 200; // minimap pixel width
const MAP_H = 140; // minimap pixel height

function worldToMap(wx: number, wz: number): { x: number; y: number } {
  const px = ((wx - WORLD.minX) / (WORLD.maxX - WORLD.minX)) * MAP_W;
  const py = ((wz - WORLD.minZ) / (WORLD.maxZ - WORLD.minZ)) * MAP_H;
  return { x: Math.max(0, Math.min(MAP_W, px)), y: Math.max(0, Math.min(MAP_H, py)) };
}

export function ExhibitionMinimap() {
  const [px, , pz] = useExhibitionStore((s) => s.cameraPosition);
  const dot = worldToMap(px, pz);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 24,
        right: 24,
        width: MAP_W,
        height: MAP_H + 28, // extra for title bar
        background: 'rgba(10,12,20,0.88)',
        border: '1.5px solid rgba(255,255,255,0.12)',
        borderRadius: 10,
        backdropFilter: 'blur(8px)',
        boxShadow: '0 4px 32px rgba(0,0,0,0.6)',
        fontFamily: 'sans-serif',
        zIndex: 50,
        overflow: 'hidden',
        pointerEvents: 'none',
        userSelect: 'none',
      }}
    >
      {/* Title bar */}
      <div style={{
        height: 22,
        display: 'flex',
        alignItems: 'center',
        paddingLeft: 10,
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: 1.2,
        color: 'rgba(255,255,255,0.55)',
        textTransform: 'uppercase',
      }}>
        ⬛ Exhibition Map
      </div>

      {/* Map area */}
      <div style={{ position: 'relative', width: MAP_W, height: MAP_H }}>
        {/* Zone cells */}
        {MAP_ZONES.map((z) => {
          const cellW = MAP_W / 3;
          const cellH = MAP_H / 2;
          return (
            <div
              key={z.id}
              title={z.label}
              style={{
                position: 'absolute',
                left: z.col * cellW,
                top: z.row * cellH,
                width: cellW,
                height: cellH,
                boxSizing: 'border-box',
                border: `1px solid ${z.color}44`,
                background: `${z.color}18`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span style={{
                fontSize: 8,
                fontWeight: 600,
                color: z.color,
                opacity: 0.85,
                textAlign: 'center',
                letterSpacing: 0.3,
              }}>
                {z.label}
              </span>
            </div>
          );
        })}

        {/* Player dot */}
        <div
          style={{
            position: 'absolute',
            left: dot.x - 5,
            top: dot.y - 5,
            width: 10,
            height: 10,
            borderRadius: '50%',
            background: '#ffffff',
            boxShadow: '0 0 0 2px #000, 0 0 8px 2px rgba(255,255,255,0.9)',
            zIndex: 10,
          }}
        />
      </div>
    </div>
  );
}
