'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  PerspectiveCamera,
  OrbitControls,
  AdaptiveDpr,
  AdaptiveEvents,
  Preload,
} from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { Suspense, useEffect, useState } from 'react';
import * as THREE from 'three';
import { CleanGround } from '@/components/examination-hall/CleanGround';
import { ModernPavilion } from '@/components/examination-hall/ModernPavilion';
import { ModernStall } from '@/components/examination-hall/ModernStall';
import { NPC } from '@/components/examination-hall/NPC';
import { LightingSetup } from '@/components/examination-hall/LightingSetup';
import { useExhibitionStore } from '@/store/useExhibitionStore';

// Smooth exponential decay lerp — frame-rate independent.
// k controls responsiveness (higher = snappier). Usage: expLerp(from, to, k, dt)
const expLerp = (from: number, to: number, k: number, dt: number) =>
  THREE.MathUtils.lerp(from, to, 1 - Math.exp(-k * dt));

// ─── Pre-allocated module-level temporaries ────────────────────────────────
// Never allocate inside useFrame — every `new THREE.Vector3()` there triggers
// GC and causes frame-time spikes on low-end devices.
const _tmpTarget  = new THREE.Vector3();
// Pan limits: pavilion back face z=-55.4, stall outer face x/z=55.225 → ±58
const _PAN_MIN    = new THREE.Vector3(-80, -Infinity, -80);
const _PAN_MAX    = new THREE.Vector3( 80,  Infinity,  80);
// ───────────────────────────────────────────────────────────────────────────

function CameraController() {
  const { camera, controls } = useThree();
  const { selectedBuildingPos } = useExhibitionStore();

  useFrame((_state, delta) => {
    const dt = Math.min(delta, 0.05);
    const ctrl = controls as any;
    if (!ctrl?.target) return;

    const target: THREE.Vector3 = ctrl.target;

    // ── Pan target lerp ──────────────────────────────────────────────────
    if (selectedBuildingPos) {
      _tmpTarget.set(selectedBuildingPos[0], selectedBuildingPos[1], selectedBuildingPos[2]);
      // k=7 → ~95% there in ~0.43 s – snappy but never jarring
      target.lerp(_tmpTarget, 1 - Math.exp(-7 * dt));
    }

    // ── Zoom lerp (Perspective FPV approach) ──────────────────────
    if (camera instanceof THREE.PerspectiveCamera) {
      if (selectedBuildingPos) {
        const dist = camera.position.distanceTo(target);
        const desiredDist = 18; // get close to the stall
        if (Math.abs(dist - desiredDist) > 0.5) {
          const dir = camera.position.clone().sub(target).normalize();
          // Ensure we stay slightly above ground level
          dir.y = Math.max(dir.y, 0.1);
          const targetCamPos = target.clone().add(dir.multiplyScalar(desiredDist));
          camera.position.lerp(targetCamPos, 1 - Math.exp(-5 * dt));
        }
      }
    }

    // ── Soft-spring pan boundary ─────────────────────────────────────────
    // Instead of a hard clamp (which stops dead and feels jarring), we apply
    // a strong exponential pull-back that lets the user overshoot slightly
    // then spring back — much more natural.
    const ox = target.x - THREE.MathUtils.clamp(target.x, _PAN_MIN.x, _PAN_MAX.x);
    const oz = target.z - THREE.MathUtils.clamp(target.z, _PAN_MIN.z, _PAN_MAX.z);
    if (Math.abs(ox) > 0.001 || Math.abs(oz) > 0.001) {
      const pull = 1 - Math.exp(-18 * dt); // fast spring return
      target.x          -= ox * pull;
      target.z          -= oz * pull;
      camera.position.x -= ox * pull;
      camera.position.z -= oz * pull;
    }
  });
  return null;
}

// NPC data — paths now at ±20 inside the 120-unit carpet
const npcColors = ['#0f172a', '#1e293b', '#334155', '#475569', '#00B3A4', '#1F3C88', '#C9A227', '#B11226'];
const TOTAL_NPCS = 20; // halved — smaller world means fewer needed
const NPC_POSITIONS: [number, number, number][] = Array.from({ length: TOTAL_NPCS }, () => {
  const isHorizontal = Math.random() > 0.5;
  const carpetPos = [-20, 20][Math.floor(Math.random() * 2)]; // paths at ±20
  const randomAlong = (Math.random() - 0.5) * 90;
  const randomAcross = carpetPos + (Math.random() - 0.5) * 4;
  return [
    isHorizontal ? randomAlong : randomAcross,
    0,
    isHorizontal ? randomAcross : randomAlong,
  ];
});
const NPC_COLORS: string[] = Array.from({ length: TOTAL_NPCS }, () =>
  npcColors[Math.floor(Math.random() * npcColors.length)]
);

// ─── Layout ───────────────────────────────────────────────────────────────────
const HALL_PREFIX = "H3";

const PAVILION_DATA = [
  { id: 'pavilion-1', name: `Pavilion ${HALL_PREFIX}/P1`, pos: [-24, 0, -26], length: 8, width: 8 },
  { id: 'pavilion-2', name: `Pavilion ${HALL_PREFIX}/P2`, pos: [24, 0, -26], length: 8, width: 8 },
  { id: 'pavilion-3', name: `Pavilion ${HALL_PREFIX}/P3`, pos: [0, 0, 0], length: 12, width: 12 },
  { id: 'pavilion-4', name: `Pavilion ${HALL_PREFIX}/P4`, pos: [-24, 0, 26], length: 8, width: 8 },
  { id: 'pavilion-5', name: `Pavilion ${HALL_PREFIX}/P5`, pos: [24, 0, 26], length: 8, width: 8 },
];

const STALL_DATA: { id: string; name: string; pos: [number, number, number] }[] = [
  // Left column
  { id: 'stall-1', name: `Stall ${HALL_PREFIX}/S1`, pos: [-42, 0, 36] },
  { id: 'stall-2', name: `Stall ${HALL_PREFIX}/S2`, pos: [-42, 0, 18] },
  { id: 'stall-3', name: `Stall ${HALL_PREFIX}/S3`, pos: [-42, 0, 0] },
  { id: 'stall-4', name: `Stall ${HALL_PREFIX}/S4`, pos: [-42, 0, -18] },
  { id: 'stall-5', name: `Stall ${HALL_PREFIX}/S5`, pos: [-42, 0, -36] },

  // Right column
  { id: 'stall-6', name: `Stall ${HALL_PREFIX}/S6`, pos: [42, 0, 36] },
  { id: 'stall-7', name: `Stall ${HALL_PREFIX}/S7`, pos: [42, 0, 18] },
  { id: 'stall-8', name: `Stall ${HALL_PREFIX}/S8`, pos: [42, 0, 0] },
  { id: 'stall-9', name: `Stall ${HALL_PREFIX}/S9`, pos: [42, 0, -18] },
  { id: 'stall-10', name: `Stall ${HALL_PREFIX}/S10`, pos: [42, 0, -36] },

  // Center column
  { id: 'stall-11', name: `Stall ${HALL_PREFIX}/S11`, pos: [0, 0, 32] },
  { id: 'stall-12', name: `Stall ${HALL_PREFIX}/S12`, pos: [0, 0, -32] },

  // Mid points between pavilions
  { id: 'stall-13', name: `Stall ${HALL_PREFIX}/S13`, pos: [-24, 0, 0] },
  { id: 'stall-14', name: `Stall ${HALL_PREFIX}/S14`, pos: [24, 0, 0] },

  // Extra stall to make 15
  { id: 'stall-15', name: `Stall ${HALL_PREFIX}/S15`, pos: [0, 0, 48] },
];

// Progressive NPC loading — spreads the initial mesh-creation spike across frames
function ProgressiveNPCs() {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    // Add 4 NPCs per animation frame so the main thread never blocks
    let count = 0;
    let rafId: number;
    const tick = () => {
      count = Math.min(count + 4, TOTAL_NPCS);
      setVisibleCount(count);
      if (count < TOTAL_NPCS) rafId = requestAnimationFrame(tick);
    };
    // Start after first paint
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <>
      {NPC_POSITIONS.slice(0, visibleCount).map((pos, i) => (
          <NPC
            key={i}
            initialPosition={pos}
            bounds={{ x: 80, z: 80 }}
            color={NPC_COLORS[i]}
          />
        ))}
    </>
  );
}

export default function ExhibitionCanvas() {
  const { cameraPosition, setTransitioning, setSelectedBuilding } = useExhibitionStore();

  useEffect(() => {
    setTransitioning(false);
    setSelectedBuilding(null, null);
  }, [setTransitioning, setSelectedBuilding]);

  return (
    <Canvas
      // Basic shadows — "soft" uses expensive PCSShadowMap; "basic" is 10× cheaper
      shadows="basic"
      // Limit device pixel ratio: 1 on retina is fine; above 1.5 gives no visible benefit
      dpr={[1, 1.5]}
      gl={{
        // mediump is enough for this scene; significantly faster on mobile/integrated GPUs
        precision: 'mediump',
        // Hint to the browser/driver to prefer a discrete GPU when available
        powerPreference: 'high-performance',
        logarithmicDepthBuffer: false,
        antialias: true,
        // Explicit output color space — avoids an implicit conversion pass
        outputColorSpace: THREE.SRGBColorSpace,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.1,
        // Avoid allocating unused alpha + stencil buffers (saves VRAM)
        alpha: false,
        stencil: false,
      }}
    >
      {/* Auto-lower DPR while the user is panning; restore when still */}
      <AdaptiveDpr pixelated />
      {/* Pause pointer events during performance stress to keep GPU free */}
      <AdaptiveEvents />

      <Suspense fallback={null}>
        <PerspectiveCamera
          makeDefault
          position={[0, 1.6, 60]}
          fov={60}
          near={0.1}
          far={1000}
        />

        <OrbitControls
          makeDefault
          enableRotate={true}
          enableZoom={true}
          minDistance={2}
          maxDistance={120}
          zoomToCursor={true}
          enablePan={true}
          enableDamping={true}
          dampingFactor={0.05}
          maxPolarAngle={Math.PI / 2 - 0.05} // Prevent going below ground
          screenSpacePanning={false}
          mouseButtons={{
            LEFT: THREE.MOUSE.ROTATE,
            MIDDLE: THREE.MOUSE.DOLLY,
            RIGHT: THREE.MOUSE.PAN,
          }}
          touches={{
            ONE: THREE.TOUCH.ROTATE,
            TWO: THREE.TOUCH.DOLLY_PAN,
          }}
          target={[0, 1.5, 0]}
          panSpeed={1.0}
        />

        <CameraController />

        <LightingSetup />

        <EffectComposer enableNormalPass={false}>
          <Bloom luminanceThreshold={1.2} mipmapBlur intensity={0.4} />
        </EffectComposer>

        <CleanGround />

        {PAVILION_DATA.map((pavilion) => (
          <ModernPavilion
            key={pavilion.id}
            id={pavilion.id}
            name={pavilion.name}
            position={pavilion.pos as [number, number, number]}
            length={pavilion.length}
            width={pavilion.width}
          />
        ))}

        {STALL_DATA.map((s) => (
          <ModernStall
            key={s.id}
            id={s.id}
            name={s.name}
            position={s.pos}
          />
        ))}

        {/* NPCs trickle in progressively — avoids one-frame geometry spike */}
        <ProgressiveNPCs />

        {/* Warm up shader cache after scene loads */}
        <Preload all />
      </Suspense>
    </Canvas>
  );
}
