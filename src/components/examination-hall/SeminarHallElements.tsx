'use client';

/**
 * Shared seminar‑hall scene elements, extracted so they can be embedded
 * inside /exhibition-hall without duplicating the seminar-hall route.
 *
 * Usage:
 *   <SeminarHallElements offset={[x, y, z]} scale={0.35} />
 */

import { Text, useVideoTexture, useTexture, MeshReflectorMaterial, RoundedBox } from '@react-three/drei';
import React, { Suspense, useMemo } from 'react';
import * as THREE from 'three';

// ── Video Screen ──────────────────────────────────────────────────────────────
function CenterVideoScreen({ scale = 1 }: { scale?: number }) {
  let content;
  try {
    const texture = useVideoTexture('/videos/inaguration_2.mp4', {
      start: true, autoplay: true, muted: true, loop: true,
    });
    content = <meshBasicMaterial map={texture} toneMapped={false} />;
  } catch {
    content = <meshStandardMaterial color="#000" metalness={0.9} roughness={0.1} />;
  }

  return (
    <group position={[0, 53 * scale, -70 * scale]} scale={scale}>
      <mesh position={[0, 0, -1]}>
        <boxGeometry args={[204, 94, 2]} />
        <meshStandardMaterial color="#b45309" metalness={0.8} roughness={0.2} emissive="#d97706" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0, 0, 1.1]}>
        <planeGeometry args={[200, 90]} />
        <Suspense fallback={<meshBasicMaterial color="#020617" />}>
          {content}
        </Suspense>
      </mesh>
    </group>
  );
}

// ── Background Wall ───────────────────────────────────────────────────────────
function BackgroundWall({ scale = 1 }: { scale?: number }) {
  return (
    <group position={[0, 45 * scale, -75 * scale]} scale={scale}>
      <mesh>
        <boxGeometry args={[220, 120, 2]} />
        <meshStandardMaterial color="#0f172a" roughness={0.9} />
      </mesh>
      {Array.from({ length: 20 }).map((_, i) => (
        <mesh key={i} position={[-100 + i * 10, 0, 1]}>
          <boxGeometry args={[1.5, 110, 2]} />
          <meshStandardMaterial color="#334155" roughness={0.7} metalness={0.2} />
        </mesh>
      ))}
      {/* Neon top edge */}
      <mesh position={[0, 60, 0.5]}>
        <boxGeometry args={[220, 1, 4]} />
        <meshBasicMaterial color="#eab308" toneMapped={false} />
      </mesh>
    </group>
  );
}

// ── Stage ─────────────────────────────────────────────────────────────────────
function Stage({ scale = 1 }: { scale?: number }) {
  return (
    <group position={[0, 0, -40 * scale]} scale={scale}>
      <mesh position={[0, 2, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <cylinderGeometry args={[80, 80, 4, 64, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color="#020617" metalness={0.9} roughness={0.05} />
      </mesh>
      {/* Gold neon edge */}
      <mesh position={[0, 4, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <cylinderGeometry args={[80.2, 80.2, 0.3, 64, 1, false, 0, Math.PI]} />
        <meshBasicMaterial color="#eab308" toneMapped={false} />
      </mesh>
    </group>
  );
}

// ── Auditorium Seating ────────────────────────────────────────────────────────
function AuditoriumSeating({ scale = 1 }: { scale?: number }) {
  const chairs = useMemo(() => {
    const items: React.ReactElement[] = [];
    const rows = 6;
    const startRadius = 40;
    const rowSpacing = 7;
    const stepHeight = 2.5;
    let seat = 0;

    for (let r = 0; r < rows; r++) {
      const radius = startRadius + r * rowSpacing;
      const arcAngle = Math.PI / 1.4;
      const arcStart = -arcAngle / 2;
      const elevation = r * stepHeight;
      const cols = 12 + r * 2;
      const angleStep = arcAngle / (cols - 1);

      for (let c = 0; c < cols; c++) {
        if (c < 1 || c > cols - 2) continue;
        const angle = arcStart + c * angleStep;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius;
        const rotY = angle + Math.PI;
        seat++;
        const occupied = Math.sin(seat * 13.57) > -0.4;

        items.push(
          <group key={`ch-${r}-${c}`} position={[x, elevation, z]} rotation={[0, rotY, 0]}>
            {/* Seat */}
            <mesh position={[0, 2, 0]} castShadow>
              <boxGeometry args={[3, 0.5, 3.5]} />
              <meshStandardMaterial color="#0f172a" roughness={0.7} />
            </mesh>
            {/* Back */}
            <mesh position={[0, 3.5, -1.5]} castShadow>
              <boxGeometry args={[3, 3, 0.5]} />
              <meshStandardMaterial color="#0f172a" roughness={0.7} />
            </mesh>
            {/* NPC */}
            {occupied && (
              <group position={[0, 3.5, -0.3]}>
                <mesh position={[0, 2, 0]} castShadow>
                  <capsuleGeometry args={[0.9, 1.5, 4, 8]} />
                  <meshStandardMaterial color="#1e293b" />
                </mesh>
                <mesh position={[0, 4, 0]} castShadow>
                  <sphereGeometry args={[0.7, 12, 12]} />
                  <meshStandardMaterial color="#fca5a5" />
                </mesh>
              </group>
            )}
          </group>
        );
      }
    }
    return items;
  }, []);

  return (
    <group position={[0, 0, -20 * scale]} scale={scale}>
      {chairs}
    </group>
  );
}

// ── Hanging Flags (Sponsor + Partner) ─────────────────────────────────────────
const SPONSOR_LOGOS = [
  '/logos/sponsors/amazon.png', '/logos/sponsors/apple.png',
  '/logos/sponsors/google.png', '/logos/sponsors/microsoft.png',
];
const PARTNER_LOGOS = [
  '/logos/partners/hp.png', '/logos/partners/linkedin.png',
  '/logos/partners/nvidia.png', '/logos/partners/samsung.png',
];

function HangingFlag({ position, title, texturePaths, scale = 1 }: {
  position: [number, number, number]; title: string; texturePaths: string[]; scale?: number;
}) {
  const textures = useTexture(texturePaths);
  textures.forEach(t => { t.colorSpace = THREE.SRGBColorSpace; });

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 50, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 6]} />
        <meshStandardMaterial color="#94a3b8" metalness={1} roughness={0} />
      </mesh>
      <mesh position={[0, 47, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.4, 0.4, 16]} />
        <meshStandardMaterial color="#eab308" metalness={0.8} roughness={0.2} />
      </mesh>
      <group position={[0, 47, 0]}>
        <mesh position={[0, -30, 0]}>
          <planeGeometry args={[14, 60]} />
          <meshBasicMaterial color="#0f172a" side={THREE.DoubleSide} />
        </mesh>
        <Text position={[0, -4, 0.2]} fontSize={2} color="#eab308" fontWeight="bold">{title}</Text>
        {textures.map((tex, i) => (
          <mesh key={i} position={[0, -14 - i * 12, 0.1]}>
            <planeGeometry args={[10, 9]} />
            <meshBasicMaterial map={tex} transparent />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// ── Reflective Floor (for use inside ExhibitionCanvas zone) ───────────────────
function SeminarFloor({ size = 120 }: { size?: number }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]} receiveShadow>
      <planeGeometry args={[size, size]} />
      <MeshReflectorMaterial
        blur={[200, 50]}
        resolution={512}
        mixBlur={1}
        mixStrength={30}
        roughness={0.2}
        depthScale={1}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.4}
        color="#0f172a"
        metalness={0.4}
        mirror={0.6}
      />
    </mesh>
  );
}

// ── Main export: all seminar elements, scaled to fit inside a zone ────────────
export function SeminarHallElements({ offset = [0, 0, 0] as [number, number, number] }) {
  // Seminar hall in world coords was ~600 units wide; zone is 120 → scale ~0.2
  const S = 0.22;

  return (
    <group position={offset}>
      <SeminarFloor size={120} />
      <BackgroundWall scale={S} />
      <Stage scale={S} />
      <CenterVideoScreen scale={S} />
      <AuditoriumSeating scale={S} />
      <Suspense fallback={null}>
        <HangingFlag title="SPONSORS" texturePaths={SPONSOR_LOGOS} position={[-28, 0, -12]} scale={S} />
        <HangingFlag title="PARTNERS" texturePaths={PARTNER_LOGOS} position={[28, 0, -12]} scale={S} />
      </Suspense>
      {/* Dramatic spotlight for the seminar zone */}
      <spotLight position={[0, 50, 20]} angle={Math.PI / 4} intensity={6} color="#e0f2fe" castShadow distance={200} />
    </group>
  );
}
