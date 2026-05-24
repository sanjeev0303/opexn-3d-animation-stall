'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import {
  PerspectiveCamera,
  AdaptiveDpr,
  AdaptiveEvents,
} from '@react-three/drei';
import { Suspense, useRef } from 'react';
import { StallInterior } from '@/components/examination-hall/interior/StallInterior';
import { PavilionInterior } from '@/components/examination-hall/interior/PavilionInterior';
import * as THREE from 'three';

// ─── AnimatedEntrance ────────────────────────────────────────────────────────
// With frameloop="demand" the Canvas only renders when a frame is explicitly
// requested via invalidate(). While the entrance animation is running we call
// invalidate() each frame to keep drawing; once position.z reaches ~0 we stop
// calling it — the GPU goes completely idle and the next browser paint (e.g.
// a button hover/click) happens in <1 frame (~8–16 ms) → near-zero INP.
function AnimatedEntrance({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ invalidate }, delta) => {
    if (!groupRef.current) return;
    const z = groupRef.current.position.z;

    // Animation complete — do NOT invalidate so no more frames are queued
    if (Math.abs(z) < 0.003) {
      groupRef.current.position.z = 0;
      return;
    }

    const dt = Math.min(delta, 0.05);
    groupRef.current.position.z = THREE.MathUtils.lerp(
      z,
      0,
      1 - Math.exp(-10 * dt)
    );

    // Request the next frame — keeps the animation running
    invalidate();
  });

  return (
    <group ref={groupRef} position={[0, 0, -8]}>
      {children}
    </group>
  );
}

// ─── Cheap floor shadow ───────────────────────────────────────────────────────
// ContactShadows renders the entire scene a second time into an FBO from above.
// A simple blurred gradient circle costs exactly one draw call and zero extra
// render passes — imperceptible difference at this camera distance.
function FakeShadow() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
      <circleGeometry args={[4.5, 40]} />
      <meshBasicMaterial
        color="#000000"
        transparent
        opacity={0.18}
        depthWrite={false}
      />
    </mesh>
  );
}

interface Props {
  isPavilion: boolean;
}

export function InteriorCanvas({ isPavilion }: Props) {
  return (
    // frameloop="demand" is the single biggest INP win:
    // Three.js only calls requestAnimationFrame when invalidate() is explicitly
    // invoked. After the ~1s entrance animation the render loop is completely
    // idle, freeing the GPU/main thread for immediate browser paint responses.
    <Canvas
      frameloop="demand"
      shadows="basic"
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        precision: 'mediump',
        powerPreference: 'high-performance',
        outputColorSpace: THREE.SRGBColorSpace,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
        alpha: false,
        stencil: false,
      }}
    >
      {/* Lower DPR while rendering is active; restore when idle */}
      <AdaptiveDpr pixelated />
      {/* Suspend pointer events during heavy frames to avoid input contention */}
      <AdaptiveEvents />

      <Suspense fallback={null}>
        <PerspectiveCamera
          makeDefault
          position={isPavilion ? [0, 2.5, 10.5] : [0, 1.8, 6]}
          fov={isPavilion ? 55 : 50}
        />

        {/* Lighting — Environment preset removed: loading+decoding the city
            HDRI is a synchronous long task (~50-100ms) that blocks pointer
            events. The three manual lights below are visually equivalent and
            compile instantly. */}
        <ambientLight intensity={0.55} color="#e0e8ff" />
        <directionalLight
          position={[5, 8, 5]}
          intensity={1.6}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0001}
        />
        <directionalLight position={[-4, 6, -4]} intensity={0.4} color="#bbf7d0" />
        <pointLight position={[0, 4, 0]} intensity={0.3} color="#fff8e7" />

        {/* OrbitControls removed — all axes were disabled; keeping it only adds
            event listener overhead which contributes to input delay */}

        <AnimatedEntrance>
          {isPavilion ? <PavilionInterior /> : <StallInterior />}
          <FakeShadow />
        </AnimatedEntrance>
      </Suspense>
    </Canvas>
  );
}
