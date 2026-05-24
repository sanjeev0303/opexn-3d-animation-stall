'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  PerspectiveCamera,
  AdaptiveDpr,
  AdaptiveEvents,
  Preload,
  Text,
  useCursor,
} from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { Suspense, useState, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useRouter } from 'next/navigation';
import { VariantStall } from '@/components/examination-hall/VariantStall';
import { VariantPavilion } from '@/components/examination-hall/VariantPavilion';
import { LightingSetup } from '@/components/examination-hall/LightingSetup';
import { useExhibitionStore } from '@/store/useExhibitionStore';
import { SeminarHallElements } from '@/components/examination-hall/SeminarHallElements';

// ── FPS Walking Camera Controller ─────────────────────────────────────────────
// Scroll  = walk forward / backward (like a game)
// Drag    = look left / right / up / down
// No zoom: camera stays locked at eye-height (y = 1.6)
const EYE_HEIGHT = 1.9;
const WALK_SPEED = 4;    // units per scroll tick (10% of original)
const LOOK_SENSITIVITY = 0.003;

function FPSController() {
  const { camera, gl } = useThree();
  const setCameraPosition = useExhibitionStore((s) => s.setCameraPosition);
  const frameCount = useRef(0);

  const yawRef   = useRef(Math.PI);  // start looking into the hall
  const pitchRef = useRef(0);
  const velRef   = useRef(0);        // forward velocity (scroll inertia)
  const fwdRef   = useRef(new THREE.Vector3());
  const isDragging = useRef(false);
  const lastMouse  = useRef({ x: 0, y: 0 });

  // Keep initial pitch/yaw synced with starting camera direction
  useEffect(() => {
    // Snap camera to eye height immediately
    camera.position.y = EYE_HEIGHT;
    camera.updateProjectionMatrix();

    const canvas = gl.domElement;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      // deltaY > 0 == scroll down == walk forward (into the scene)
      velRef.current += e.deltaY * 0.05 * WALK_SPEED;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      isDragging.current = true;
      lastMouse.current = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging.current) return;
      const dx = e.clientX - lastMouse.current.x;
      const dy = e.clientY - lastMouse.current.y;
      lastMouse.current = { x: e.clientX, y: e.clientY };
      yawRef.current   -= dx * LOOK_SENSITIVITY;
      pitchRef.current -= dy * LOOK_SENSITIVITY;
      // Clamp pitch so visitor can't look upside down
      pitchRef.current = THREE.MathUtils.clamp(pitchRef.current, -Math.PI / 3, Math.PI / 3);
    };

    const onPointerUp = () => { isDragging.current = false; };

    canvas.addEventListener('wheel', onWheel, { passive: false });
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    return () => {
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
    };
  }, [camera, gl]);

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 0.05);

    // Apply yaw + pitch as camera quaternion (FPS style)
    const qYaw   = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yawRef.current);
    const qPitch  = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), pitchRef.current);
    camera.quaternion.copy(qYaw).multiply(qPitch);

    // Walk forward along the camera's horizontal look direction
    fwdRef.current.set(0, 0, -1).applyQuaternion(qYaw); // horizontal only
    const step = velRef.current * dt;
    camera.position.addScaledVector(fwdRef.current, step);

    // Lock eye height
    camera.position.y = EYE_HEIGHT;

    // Friction / inertia — smoothly decelerate like footsteps stopping
    velRef.current *= Math.pow(0.88, 60 * dt); // frame-rate independent
    if (Math.abs(velRef.current) < 0.01) velRef.current = 0;

    // Push to store every 6th frame (cheap, avoids Zustand thrash)
    frameCount.current++;
    if (frameCount.current % 6 === 0) {
      setCameraPosition([camera.position.x, camera.position.y, camera.position.z]);
    }
  });

  return null;
}

// ── Common stall/pavilion layout (mirrors the individual halls) ───────────────
const RELATIVE_PAVILIONS = [
  { suffix: 'P1', relPos: [-24, 0, -26] as [number, number, number], length: 8, width: 8 },
  { suffix: 'P2', relPos: [24, 0, -26]  as [number, number, number], length: 8, width: 8 },
  { suffix: 'P3', relPos: [0, 0, 0]     as [number, number, number], length: 12, width: 12 },
  { suffix: 'P4', relPos: [-24, 0, 26]  as [number, number, number], length: 8, width: 8 },
  { suffix: 'P5', relPos: [24, 0, 26]   as [number, number, number], length: 8, width: 8 },
];

const RELATIVE_STALLS: { suffix: string; relPos: [number, number, number] }[] = [
  { suffix: 'S1',  relPos: [-42, 0, 36] },
  { suffix: 'S2',  relPos: [-42, 0, 18] },
  { suffix: 'S3',  relPos: [-42, 0, 0]  },
  { suffix: 'S4',  relPos: [-42, 0, -18]},
  { suffix: 'S5',  relPos: [-42, 0, -36]},
  { suffix: 'S6',  relPos: [42, 0, 36]  },
  { suffix: 'S7',  relPos: [42, 0, 18]  },
  { suffix: 'S8',  relPos: [42, 0, 0]   },
  { suffix: 'S9',  relPos: [42, 0, -18] },
  { suffix: 'S10', relPos: [42, 0, -36] },
  { suffix: 'S11', relPos: [0, 0, 32]   },
  { suffix: 'S12', relPos: [0, 0, -32]  },
  { suffix: 'S13', relPos: [-24, 0, 0]  },
  { suffix: 'S14', relPos: [24, 0, 0]   },
  { suffix: 'S15', relPos: [0, 0, 48]   },
];

// ── Hall zones: position = center of the zone in world space ──────────────────
// Each zone is 120 × 120 units wide so stalls (max ±42, ±48) fit comfortably.
const ZONE_SIZE = 120; // half = 60

// Zone variant: each zone gets its own stall + pavilion design (1-5)
const ZONES = [
  { id: 'hall-1',       label: 'Hall 1',       path: '/hall-1',          color: '#f59e0b', center: [-130, 0, 0]   as [number, number, number], stallV: 1 as 1|2|3|4|5, pavV: 1 as 1|2|3|4|5 },
  { id: 'hall-2',       label: 'Hall 2',       path: '/hall-2',          color: '#ec4899', center: [0, 0, 0]      as [number, number, number], stallV: 2 as 1|2|3|4|5, pavV: 2 as 1|2|3|4|5 },
  { id: 'hall-3',       label: 'Hall 3',       path: '/hall-3',          color: '#10b981', center: [130, 0, 0]    as [number, number, number], stallV: 3 as 1|2|3|4|5, pavV: 3 as 1|2|3|4|5 },
  { id: 'seminar-hall', label: 'Seminar Hall', path: '/seminar-hall',    color: '#8b5cf6', center: [-130, 0, 130] as [number, number, number], stallV: 4 as 1|2|3|4|5, pavV: 4 as 1|2|3|4|5 },
  { id: 'buyer-seller', label: 'Buyer-Seller', path: '/buyer-seller-zone', color: '#3b82f6', center: [0, 0, 130] as [number, number, number], stallV: 5 as 1|2|3|4|5, pavV: 5 as 1|2|3|4|5 },
  { id: 'fun-zone',     label: 'Fun Zone',     path: '/fun-zone',        color: '#ef4444', center: [130, 0, 130]  as [number, number, number], stallV: 4 as 1|2|3|4|5, pavV: 4 as 1|2|3|4|5 },
];

// ── Boundary wall + nav button ─────────────────────────────────────────────────
const WALL_H = 18;
const WALL_T = 1.5;
const HALF   = ZONE_SIZE / 2;

type NavButtonProps = {
  position: [number, number, number];
  label: string;
  color: string;
  onClick: () => void;
};
function NavButton({ position, label, color, onClick }: NavButtonProps) {
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);
  return (
    <group
      position={position}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); }}
      onPointerOut={(e) => { e.stopPropagation(); setHovered(false); }}
    >
      <mesh>
        <boxGeometry args={[22, 6, 1.2]} />
        <meshStandardMaterial
          color={hovered ? '#ffffff' : color}
          emissive={hovered ? color : '#000'}
          emissiveIntensity={hovered ? 0.8 : 0.3}
        />
      </mesh>
      <Text
        position={[0, 0, 0.8]}
        fontSize={2.4}
        color={hovered ? color : 'white'}
        fontWeight="bold"
        anchorX="center"
        anchorY="middle"
      >
        {`→ ${label}`}
      </Text>
    </group>
  );
}

type ZoneBoundaryProps = {
  center: [number, number, number];
  color: string;
  label: string;
  neighbors: { label: string; color: string; path: string; side: 'N' | 'S' | 'E' | 'W' }[];
  onNavigate: (path: string) => void;
};

function ZoneBoundary({ center, color, label, neighbors, onNavigate }: ZoneBoundaryProps) {
  const [cx, , cz] = center;
  const wallMat = { color, transparent: true, opacity: 0.55, roughness: 0.25 };

  // Wall mid heights
  const wy = WALL_H / 2;

  return (
    <group position={[cx, 0, cz]}>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]} receiveShadow>
        <planeGeometry args={[ZONE_SIZE, ZONE_SIZE]} />
        <meshStandardMaterial color="#1a202c" roughness={0.9} />
      </mesh>

      {/* Zone label on floor */}
      <Text
        position={[0, 0.1, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={10}
        color={color}
        fontWeight="bold"
        anchorX="center"
        anchorY="middle"
        fillOpacity={0.12}
        strokeOpacity={0.25}
        strokeWidth={0.04}
      >
        {label}
      </Text>

      {/* North wall */}
      {!neighbors.find(n => n.side === 'N') ? (
        <mesh position={[0, wy, -HALF]} castShadow receiveShadow>
          <boxGeometry args={[ZONE_SIZE, WALL_H, WALL_T]} />
          <meshStandardMaterial {...wallMat} />
        </mesh>
      ) : (
        <>
          {/* Split: two wall segments with a gap in the middle for the button */}
          <mesh position={[-ZONE_SIZE / 4, wy, -HALF]} castShadow receiveShadow>
            <boxGeometry args={[ZONE_SIZE / 2 - 14, WALL_H, WALL_T]} />
            <meshStandardMaterial {...wallMat} />
          </mesh>
          <mesh position={[ZONE_SIZE / 4, wy, -HALF]} castShadow receiveShadow>
            <boxGeometry args={[ZONE_SIZE / 2 - 14, WALL_H, WALL_T]} />
            <meshStandardMaterial {...wallMat} />
          </mesh>
          {neighbors.filter(n => n.side === 'N').map(nb => (
            <NavButton
              key={nb.label}
              position={[0, WALL_H / 2, -HALF]}
              label={nb.label}
              color={nb.color}
              onClick={() => onNavigate(nb.path)}
            />
          ))}
        </>
      )}

      {/* South wall */}
      {!neighbors.find(n => n.side === 'S') ? (
        <mesh position={[0, wy, HALF]} castShadow receiveShadow>
          <boxGeometry args={[ZONE_SIZE, WALL_H, WALL_T]} />
          <meshStandardMaterial {...wallMat} />
        </mesh>
      ) : (
        <>
          <mesh position={[-ZONE_SIZE / 4, wy, HALF]} castShadow receiveShadow>
            <boxGeometry args={[ZONE_SIZE / 2 - 14, WALL_H, WALL_T]} />
            <meshStandardMaterial {...wallMat} />
          </mesh>
          <mesh position={[ZONE_SIZE / 4, wy, HALF]} castShadow receiveShadow>
            <boxGeometry args={[ZONE_SIZE / 2 - 14, WALL_H, WALL_T]} />
            <meshStandardMaterial {...wallMat} />
          </mesh>
          {neighbors.filter(n => n.side === 'S').map(nb => (
            <NavButton
              key={nb.label}
              position={[0, WALL_H / 2, HALF]}
              label={nb.label}
              color={nb.color}
              onClick={() => onNavigate(nb.path)}
            />
          ))}
        </>
      )}

      {/* West wall */}
      {!neighbors.find(n => n.side === 'W') ? (
        <mesh position={[-HALF, wy, 0]} castShadow receiveShadow>
          <boxGeometry args={[WALL_T, WALL_H, ZONE_SIZE]} />
          <meshStandardMaterial {...wallMat} />
        </mesh>
      ) : (
        <>
          <mesh position={[-HALF, wy, -ZONE_SIZE / 4]} castShadow receiveShadow>
            <boxGeometry args={[WALL_T, WALL_H, ZONE_SIZE / 2 - 14]} />
            <meshStandardMaterial {...wallMat} />
          </mesh>
          <mesh position={[-HALF, wy, ZONE_SIZE / 4]} castShadow receiveShadow>
            <boxGeometry args={[WALL_T, WALL_H, ZONE_SIZE / 2 - 14]} />
            <meshStandardMaterial {...wallMat} />
          </mesh>
          {neighbors.filter(n => n.side === 'W').map(nb => (
            <NavButton
              key={nb.label}
              position={[-HALF, WALL_H / 2, 0]}
              label={nb.label}
              color={nb.color}
              onClick={() => onNavigate(nb.path)}
            />
          ))}
        </>
      )}

      {/* East wall */}
      {!neighbors.find(n => n.side === 'E') ? (
        <mesh position={[HALF, wy, 0]} castShadow receiveShadow>
          <boxGeometry args={[WALL_T, WALL_H, ZONE_SIZE]} />
          <meshStandardMaterial {...wallMat} />
        </mesh>
      ) : (
        <>
          <mesh position={[HALF, wy, -ZONE_SIZE / 4]} castShadow receiveShadow>
            <boxGeometry args={[WALL_T, WALL_H, ZONE_SIZE / 2 - 14]} />
            <meshStandardMaterial {...wallMat} />
          </mesh>
          <mesh position={[HALF, wy, ZONE_SIZE / 4]} castShadow receiveShadow>
            <boxGeometry args={[WALL_T, WALL_H, ZONE_SIZE / 2 - 14]} />
            <meshStandardMaterial {...wallMat} />
          </mesh>
          {neighbors.filter(n => n.side === 'E').map(nb => (
            <NavButton
              key={nb.label}
              position={[HALF, WALL_H / 2, 0]}
              label={nb.label}
              color={nb.color}
              onClick={() => onNavigate(nb.path)}
            />
          ))}
        </>
      )}
    </group>
  );
}

// ── Actual layout elements for a hall zone (offset by center) ─────────────────
function HallElements({
  prefix, center, stallV = 1, pavV = 1
}: {
  prefix: string;
  center: [number, number, number];
  stallV?: 1|2|3|4|5;
  pavV?: 1|2|3|4|5;
}) {
  const [cx, cy, cz] = center;
  return (
    <group position={[cx, cy, cz]}>
      {RELATIVE_PAVILIONS.map(p => (
        <VariantPavilion
          key={`${prefix}-${p.suffix}`}
          id={`${prefix}-${p.suffix}`}
          name={`${prefix} ${p.suffix}`}
          position={p.relPos}
          length={p.length}
          width={p.width}
          variant={pavV}
        />
      ))}
      {RELATIVE_STALLS.map(s => (
        <VariantStall
          key={`${prefix}-${s.suffix}`}
          id={`${prefix}-${s.suffix}`}
          name={`${prefix} ${s.suffix}`}
          position={s.relPos}
          variant={stallV}
        />
      ))}
    </group>
  );
}

// ── Neighbour graph ────────────────────────────────────────────────────────────
// Row 0: hall-1 (-130,0), hall-2 (0,0), hall-3 (130,0)
// Row 1: seminar (-130,130), buyer (0,130), fun-zone (130,130)
//   E/W neighbours share a wall; N/S neighbours share a wall.
function getNeighbors(id: string) {
  type Nb = { label: string; color: string; path: string; side: 'N' | 'S' | 'E' | 'W' };
  const nb: Nb[] = [];
  const zoneMap = Object.fromEntries(ZONES.map(z => [z.id, z]));

  const adj: Record<string, Partial<Record<'N'|'S'|'E'|'W', string>>> = {
    'hall-1':       { E: 'hall-2',       S: 'seminar-hall' },
    'hall-2':       { W: 'hall-1',  E: 'hall-3',  S: 'buyer-seller' },
    'hall-3':       { W: 'hall-2',       S: 'fun-zone' },
    'seminar-hall': { N: 'hall-1',  E: 'buyer-seller' },
    'buyer-seller': { N: 'hall-2',  W: 'seminar-hall', E: 'fun-zone' },
    'fun-zone':     { N: 'hall-3',  W: 'buyer-seller' },
  };

  const sides = adj[id] ?? {};
  for (const [side, nid] of Object.entries(sides) as [string, string][]) {
    const z = zoneMap[nid];
    if (z) nb.push({ label: z.label, color: z.color, path: z.path, side: side as 'N'|'S'|'E'|'W' });
  }
  return nb;
}

// ── Main ground ────────────────────────────────────────────────────────────────
function MasterGround() {
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
        <planeGeometry args={[2000, 2000]} />
        <meshStandardMaterial color="#111318" roughness={1} metalness={0} />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2000, 2000]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.025} wireframe />
      </mesh>
    </group>
  );
}

// ── Scene ─────────────────────────────────────────────────────────────────────
function ExhibitionPlot() {
  const router = useRouter();
  const navigate = (path: string) => router.push(path);

  return (
    <group>
      <MasterGround />

      {ZONES.map(zone => (
        <group key={zone.id}>
          {/* Actual hall stalls + pavilions, or seminar hall elements */}
          {zone.id === 'seminar-hall' ? (
            <SeminarHallElements offset={zone.center} />
          ) : (
            <HallElements
              prefix={zone.id === 'hall-1' ? 'H1' : zone.id === 'hall-2' ? 'H2' : zone.id === 'hall-3' ? 'H3' : zone.id.toUpperCase()}
              center={zone.center}
              stallV={zone.stallV}
              pavV={zone.pavV}
            />
          )}

          {/* Zone boundary walls with nav buttons on shared edges */}
          <ZoneBoundary
            center={zone.center}
            color={zone.color}
            label={zone.label}
            neighbors={getNeighbors(zone.id)}
            onNavigate={navigate}
          />
        </group>
      ))}
    </group>
  );
}

export default function ExhibitionCanvas() {
  return (
    <Canvas
      shadows="basic"
      dpr={[1, 1.5]}
      gl={{
        precision: 'mediump',
        powerPreference: 'high-performance',
        antialias: true,
        outputColorSpace: THREE.SRGBColorSpace,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
        alpha: false,
        stencil: false,
      }}
      style={{ width: '100%', height: '100vh' }}
    >
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />

      <Suspense fallback={null}>
        {/* Start in front of Hall 1, looking into it */}
        <PerspectiveCamera
          makeDefault
          position={[-130, 1.6, 75]}
          fov={70}
          near={0.1}
          far={2000}
        />

        <FPSController />

        <LightingSetup />

        <EffectComposer enableNormalPass={false}>
          <Bloom luminanceThreshold={1.2} mipmapBlur intensity={0.4} />
        </EffectComposer>

        <ExhibitionPlot />

        <Preload all />
      </Suspense>
    </Canvas>
  );
}
