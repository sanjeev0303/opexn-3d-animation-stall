'use client';

import { Environment } from '@react-three/drei';

export function LightingSetup() {
  return (
    <>
      {/* HDRI Indoor Expo Hall */}
      <Environment preset="studio" environmentIntensity={0.4} />

      {/* Ambient Fill */}
      <ambientLight intensity={0.4} color="#ffffff" />

      {/* Directional Key Light: Sharp Shadows */}
      <directionalLight
        position={[20, 30, 20]} // Higher angle for shorter shadows
        intensity={1.2}
        color="#ffffff"
        castShadow
        // 1024 halves shadow VRAM (4 MB → 1 MB) — imperceptible at isometric scale
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-70}
        shadow-camera-right={70}
        shadow-camera-top={70}
        shadow-camera-bottom={-70}
        shadow-camera-near={0.1}
        shadow-camera-far={100}
        shadow-bias={-0.0008} // Specific fix for zig-zag lines
        shadow-normalBias={0.02} // Acne removal
        shadow-radius={2} // Soft edges
      />

      {/* Fill Light: Slight cool tint */}
      <directionalLight
        position={[-20, 15, -20]}
        intensity={0.5}
        color="#e0f2fe"
        castShadow={false}
      />
    </>
  );
}
