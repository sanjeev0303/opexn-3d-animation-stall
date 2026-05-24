'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrthographicCamera, OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { Suspense, useEffect } from 'react';
import * as THREE from 'three';
import { Ground } from '@/components/examination-hall/Ground';
import { Pavilion } from '@/components/examination-hall/Pavilion';
import { Stall } from '@/components/examination-hall/Stall';
import { SpecialZone } from '@/components/examination-hall/SpecialZone';
import { BrandingManager } from '@/components/examination-hall/BrandingManager';
import { NPC } from '@/components/examination-hall/NPC';
import { LightingSetup } from '@/components/examination-hall/LightingSetup';
import { useExhibitionStore } from '@/store/useExhibitionStore';

function CameraController() {
  const { camera, controls } = useThree();
  const { selectedBuildingPos } = useExhibitionStore();

  useFrame(() => {
    if (controls && (controls as any).target) {
      const target = (controls as any).target;

      if (selectedBuildingPos) {
        // Smoothly pan to selected building
        const targetPos = new THREE.Vector3(...selectedBuildingPos);
        target.lerp(targetPos, 0.05);

        // Smoothly zoom in and tilt down slightly for cinematic effect
        if (camera instanceof THREE.OrthographicCamera) {
          camera.zoom = THREE.MathUtils.lerp(camera.zoom, 60, 0.09);
          camera.position.y = THREE.MathUtils.lerp(camera.position.y, 10, 0.05); // Tilt down
          camera.updateProjectionMatrix();
        }
      } else {
        // Smoothly zoom out to default
        if (camera instanceof THREE.OrthographicCamera) {
          camera.zoom = THREE.MathUtils.lerp(camera.zoom, 40, 0.05);
          camera.updateProjectionMatrix();
        }
      }

      // The ground is now 500x500.
      // We limit the target so the camera doesn't pan too far off the edge of the actual exhibition area.
      const minPan = new THREE.Vector3(-60, 0, -60);
      const maxPan = new THREE.Vector3(60, 0, 60);

      const clampedTarget = target.clone().clamp(minPan, maxPan);

      if (!target.equals(clampedTarget)) {
        const diff = target.clone().sub(clampedTarget);
        target.copy(clampedTarget);
        camera.position.sub(diff);
      }
    }
  });
  return null;
}

export default function TycoonScene() {
  const { cameraPosition } = useExhibitionStore();

  return (
    <Canvas shadows="soft" gl={{ precision: 'highp', logarithmicDepthBuffer: false, antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.1 }}>
      <Suspense fallback={null}>
        {/* Isometric Camera Setup */}
        <OrthographicCamera
            makeDefault
            position={cameraPosition}
            zoom={40}
            near={0.1}
            far={100}
        />

        {/* Controls - restricted to maintain isometric feel */}
        <OrbitControls
          makeDefault
          enableRotate={false}
          enableZoom={false}
          enablePan={true}
          enableDamping={true}
          dampingFactor={0.05}
          mouseButtons={{
            LEFT: THREE.MOUSE.PAN,
            MIDDLE: THREE.MOUSE.DOLLY,
            RIGHT: THREE.MOUSE.ROTATE
          }}
          touches={{
            ONE: THREE.TOUCH.PAN,
            TWO: THREE.TOUCH.DOLLY_PAN
          }}
          target={[0, 0, 0]}
        />

        <CameraController />

        {/* Lighting */}
        <LightingSetup />
        {/* Postprocessing for LED Bloom */}
        <EffectComposer enableNormalPass={false}>
          <Bloom luminanceThreshold={1.2} mipmapBlur intensity={0.4} />
        </EffectComposer>
        {/* Environment */}
        <Ground />
        {/* ContactShadows removed to prevent artifacts */}

        {/* New Branding System */}
        <BrandingManager hallSize="large" />

        {/* Special Zones */}
        <SpecialZone id="buyer-zone-1" name="Buyer Zone" position={[0, 0, -50]} type="buyer" color="#00B3A4" />
        <SpecialZone id="investment" name="Investment" position={[50, 0, -25]} type="investment" color="#C9A227" />
        <SpecialZone id="panels" name="Panels" position={[-50, 0, 10]} type="panels" color="#1F3C88" />
        <SpecialZone id="buyer-zone-2" name="Buyer Zone" position={[50, 0, 40]} type="buyer" color="#00B3A4" />
        <SpecialZone id="pitching" name="Pitching" position={[0, 0, 60]} type="pitching" color="#B11226" />

        {/* 4 Center Pavilions */}
        {[
          { pos: [-15, 0, -15], color: '#00B3A4' },
          { pos: [15, 0, -15], color: '#1F3C88' },
          { pos: [-15, 0, 15], color: '#C9A227' },
          { pos: [15, 0, 15], color: '#B11226' },
        ].map((pavilion, i) => (
          <Pavilion
            key={`pavilion-${i}`}
            id={`pavilion-${i}`}
            name={`Pavilion ${i + 1}`}
            position={pavilion.pos as [number, number, number]}
            color={pavilion.color}
          />
        ))}

        {/* 50 Stalls around the center */}
        {(() => {
          const positions: [number, number, number][] = [];
          // Adjusted coordinates to avoid the red carpets at -30, 0, and 30
          const coords = [-50, -40, -20, -10, 10, 20, 40, 50];

          for (const x of coords) {
            for (const z of coords) {
              // Skip the center area where pavilions are
              if (Math.abs(x) <= 20 && Math.abs(z) <= 20) continue;

              if (positions.length < 50) {
                positions.push([x, 0, z]);
              }
            }
          }

          // If we still need more stalls, add some at the edges
          let extraOffset = 60;
          while (positions.length < 50) {
            positions.push([extraOffset, 0, -50]);
            extraOffset += 10;
          }

          const colors = ['#00B3A4', '#1F3C88', '#C9A227', '#B11226'];
          return positions.map((pos, i) => {
            // Skip positions that overlap with Special Zones
            // Panel zone is at [-50, 0, 10]
            if (pos[0] === -50 && pos[2] === 10) return null;
            // Buyer Zone 2 is at [50, 0, 40]
            if (pos[0] === 50 && pos[2] === 40) return null;

            let type: 'standard' | 'premium' | 'featured' = 'standard';
            if (i % 8 === 0) {
              type = 'featured';
            } else if (i % 3 === 0) {
              type = 'premium';
            }

            return (
              <Stall
                key={`stall-${i}`}
                id={`stall-${i}`}
                name={`Stall ${i + 1}`}
                position={pos}
                type={type}
                color={colors[i % colors.length]}
              />
            );
          });
        })()}

        {/* NPCs */}
        {Array.from({ length: 100 }).map((_, i) => {
          const isHorizontal = Math.random() > 0.5;
          const carpetPos = [-30, 0, 30][Math.floor(Math.random() * 3)];
          const randomAlong = (Math.random() - 0.5) * 120;
          const randomAcross = carpetPos + (Math.random() - 0.5) * 4;

          const x = isHorizontal ? randomAlong : randomAcross;
          const z = isHorizontal ? randomAcross : randomAlong;

          const npcColors = ['#0f172a', '#1e293b', '#334155', '#475569', '#00B3A4', '#1F3C88', '#C9A227', '#B11226'];

          return (
            <NPC
              key={i}
              initialPosition={[x, 0, z]}
              bounds={{ x: 120, z: 120 }}
              color={npcColors[Math.floor(Math.random() * npcColors.length)]}
            />
          );
        })}
      </Suspense>
    </Canvas>
  );
}
