'use client';

/**
 * Five architecturally-distinct pavilion designs for exhibition halls.
 * Inspired by real exhibition pavilion styles: open-ring tech, circular
 * luxury, industrial iron-frame, nature-inspired biophilic, crystal tower.
 *
 * Use <VariantPavilion variant={1..5} ... />
 */

import { useState, useRef, useTransition } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, RoundedBox, Cylinder, Text, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useExhibitionStore } from '@/store/useExhibitionStore';
import { FloatingBadge } from './FloatingBadge';
import { StaticNPC } from './StaticNPC';

interface PavilionProps {
  id: string;
  name: string;
  position: [number, number, number];
  length?: number;
  width?: number;
  variant?: 1 | 2 | 3 | 4 | 5;
}

function usePavilionLogic(id: string, position: [number, number, number]) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const { setSelectedBuilding } = useExhibitionStore();
  const [, startTransition] = useTransition();

  useFrame((_s, dt) => {
    if (!groupRef.current) return;
    const t = Math.min(dt, 0.05);
    const target = hovered ? 0.05 : 0;
    if (Math.abs(groupRef.current.position.y - target) < 0.0001) return;
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, target, 1 - Math.exp(-10 * t));
  });

  const handlers = {
    onPointerOver: (e: any) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; },
    onPointerOut:  (e: any) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'auto'; },
    onClick:       (e: any) => { e.stopPropagation(); startTransition(() => setSelectedBuilding(id, position)); },
  };

  return { hovered, groupRef, handlers };
}

// ─────────────────────────────────────────────────────────────────────────────
// Variant 1 — Holographic Tech Ring (futuristic / STEM brands)
// Floating neon ring core, gleaming white open pavilion, cyan glow accents
// ─────────────────────────────────────────────────────────────────────────────
function PavV1({ id, name, position, length = 8, width = 8 }: PavilionProps) {
  const { groupRef, handlers } = usePavilionLogic(id, position);
  const ringRef = useRef<THREE.Mesh>(null);
  useFrame((_s, dt) => { if (ringRef.current) { ringRef.current.rotation.y += dt * 0.5; } });
  return (
    <group position={position}>
      <FloatingBadge text={name} position={[0, 13, 0]} color="#0ea5e9" scale={1.5} />
      <group ref={groupRef} scale={[1.5, 1.5, 1.5]}>
        <mesh position={[0, 2.5, 0]} {...handlers}>
          <boxGeometry args={[width, 5, length]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        {/* White circular base */}
        <Cylinder args={[width * 0.52, width * 0.52, 0.2, 48]} position={[0, 0.1, 0]} receiveShadow castShadow>
          <meshStandardMaterial color="#f8fafc" roughness={0.85} />
        </Cylinder>
        <Cylinder args={[width * 0.53, width * 0.53, 0.06, 48]} position={[0, 0.0, 0]}>
          <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={2} />
        </Cylinder>
        {/* Inner floor */}
        <Cylinder args={[width * 0.48, width * 0.48, 0.02, 48]} position={[0, 0.22, 0]}>
          <meshStandardMaterial color="#e0f2fe" roughness={0.9} />
        </Cylinder>
        {/* Floating holographic ring */}
        <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.5} position={[0, 2.5, 0]}>
          <mesh ref={ringRef} castShadow>
            <torusGeometry args={[1.5, 0.05, 16, 48]} />
            <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={3} />
          </mesh>
          <mesh>
            <sphereGeometry args={[1, 16, 16]} />
            <meshStandardMaterial color="#e0f2fe" transparent opacity={0.25} roughness={0.1} metalness={0.9} />
          </mesh>
        </Float>
        {/* Slim chrome pillars */}
        {([0, Math.PI / 2, Math.PI, Math.PI * 1.5]).map((angle, i) => {
          const x = Math.sin(angle) * (width * 0.44);
          const z = Math.cos(angle) * (width * 0.44);
          return (
            <group key={i} position={[x, 2.6, z]}>
              <Cylinder args={[0.08, 0.1, 5, 16]} castShadow>
                <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.1} />
              </Cylinder>
            </group>
          );
        })}
        {/* Circular canopy */}
        <Cylinder args={[width * 0.52, width * 0.48, 0.18, 48]} position={[0, 5.1, 0]} castShadow>
          <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.8} />
        </Cylinder>
        <Cylinder args={[width * 0.49, width * 0.49, 0.2, 48]} position={[0, 5.0, 0]}>
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={2} />
        </Cylinder>
        <pointLight position={[0, 4.5, 0]} color="#e0f2fe" intensity={2} distance={8 * 1.5} />
        <StaticNPC position={[-1, 0.2, 0]} rotation={[0, Math.PI / 3, 0]} color="#0ea5e9" scale={0.6} />
        <StaticNPC position={[1, 0.2, 1]} rotation={[0, -Math.PI / 4, 0]} color="#1e293b" scale={0.6} />
      </group>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Variant 2 — Circular Luxury (Dubai premium gold / marble)
// White marble octagonal base, gold trim, crystal obelisk centerpiece, VIP feel
// ─────────────────────────────────────────────────────────────────────────────
function PavV2({ id, name, position, length = 8, width = 8 }: PavilionProps) {
  const { groupRef, handlers } = usePavilionLogic(id, position);
  return (
    <group position={position}>
      <FloatingBadge text={name} position={[0, 13, 0]} color="#ca8a04" scale={1.5} />
      <group ref={groupRef} scale={[1.5, 1.5, 1.5]}>
        <mesh position={[0, 2.5, 0]} {...handlers}>
          <boxGeometry args={[width, 5, length]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        {/* Octagonal marble base */}
        <Cylinder args={[width * 0.52, width * 0.52, 0.3, 8]} position={[0, 0.15, 0]} receiveShadow castShadow>
          <meshStandardMaterial color="#f8fafc" roughness={0.05} metalness={0.0} />
        </Cylinder>
        {/* Gold perimeter ring */}
        <Cylinder args={[width * 0.54, width * 0.54, 0.08, 8]} position={[0, 0.0, 0]}>
          <meshStandardMaterial color="#ca8a04" emissive="#ca8a04" emissiveIntensity={1.5} />
        </Cylinder>
        {/* Crystal tower centerpiece */}
        <group position={[0, 0, 0]}>
          <mesh position={[0, 2.5, 0]} castShadow>
            <coneGeometry args={[0.8, 5, 6]} />
            <meshStandardMaterial color="#e0f2fe" transparent opacity={0.7} roughness={0.0} metalness={0.9} />
          </mesh>
          <mesh position={[0, 0.5, 0]} castShadow>
            <cylinderGeometry args={[0.8, 0.8, 1, 6]} />
            <meshStandardMaterial color="#ca8a04" metalness={0.9} roughness={0.1} />
          </mesh>
        </group>
        {/* Gold octagonal pillars */}
        {Array.from({ length: 8 }, (_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          const x = Math.sin(angle) * (width * 0.44);
          const z = Math.cos(angle) * (width * 0.44);
          return (
            <Cylinder key={i} args={[0.12, 0.12, 5.2, 8]} position={[x, 2.75, z]} castShadow>
              <meshStandardMaterial color="#ca8a04" metalness={0.9} roughness={0.1} />
            </Cylinder>
          );
        })}
        {/* Octagonal canopy */}
        <Cylinder args={[width * 0.52, width * 0.46, 0.3, 8]} position={[0, 5.35, 0]} castShadow>
          <meshStandardMaterial color="#0c0a09" roughness={0.15} metalness={0.8} />
        </Cylinder>
        <Cylinder args={[width * 0.49, width * 0.49, 0.08, 8]} position={[0, 5.2, 0]}>
          <meshStandardMaterial color="#ca8a04" emissive="#ca8a04" emissiveIntensity={2} />
        </Cylinder>
        <Text position={[0, 5.55, 0]} rotation={[0, 0, 0]} fontSize={0.45} color="#ca8a04" fontWeight="bold" anchorX="center">{name}</Text>
        <pointLight position={[0, 4, 0]} color="#fcd34d" intensity={2.5} distance={10 * 1.5} />
        <StaticNPC position={[-1.5, 0.3, 1.5]} rotation={[0, Math.PI / 4, 0]} color="#ca8a04" scale={0.6} />
        <StaticNPC position={[1.5, 0.3, -1.5]} rotation={[0, -Math.PI / 4, 0]} color="#0c0a09" scale={0.6} />
        <StaticNPC position={[0, 0.3, 2.5]} rotation={[0, Math.PI, 0]} color="#f8fafc" scale={0.6} />
      </group>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Variant 3 — Industrial Iron Frame (dark steel / raw industrial)
// Raw steel beams, exposed iron lattice, gritty dark flooring, warm spotlights
// ─────────────────────────────────────────────────────────────────────────────
function PavV3({ id, name, position, length = 8, width = 8 }: PavilionProps) {
  const { groupRef, handlers } = usePavilionLogic(id, position);
  const steel = '#475569';
  const rust = '#b45309';
  return (
    <group position={position}>
      <FloatingBadge text={name} position={[0, 13, 0]} color="#b45309" scale={1.5} />
      <group ref={groupRef} scale={[1.5, 1.5, 1.5]}>
        <mesh position={[0, 2.5, 0]} {...handlers}>
          <boxGeometry args={[width, 5, length]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        {/* Dark concrete base */}
        <RoundedBox args={[width, 0.22, length]} radius={0.06} position={[0, 0.11, 0]} receiveShadow castShadow>
          <meshStandardMaterial color="#1c1917" roughness={1.0} metalness={0} />
        </RoundedBox>
        {/* Steel floor grating pattern */}
        <Box args={[width - 0.2, 0.02, length - 0.2]} position={[0, 0.22, 0]}>
          <meshStandardMaterial color={steel} roughness={0.6} metalness={0.8} />
        </Box>
        {/* Corner I-beam pillars */}
        {([-width / 2 + 0.3, width / 2 - 0.3] as number[]).flatMap((x, xi) =>
          ([-length / 2 + 0.3, length / 2 - 0.3] as number[]).map((z, zi) => (
            <group key={`${xi}-${zi}`} position={[x, 2.6, z]}>
              <Box args={[0.3, 5.2, 0.08]} castShadow><meshStandardMaterial color={steel} metalness={0.9} roughness={0.3} /></Box>
              <Box args={[0.08, 5.2, 0.3]} castShadow><meshStandardMaterial color={steel} metalness={0.9} roughness={0.3} /></Box>
            </group>
          ))
        )}
        {/* Cross-bracing diagonals */}
        {[-1, 1].map((side, i) => (
          <Box key={i} args={[0.06, 0.06, width * 0.7 * 1.4]} position={[0, 4.0, 0]}
            rotation={[0, side * Math.PI / 4, Math.PI * 0.12]} castShadow>
            <meshStandardMaterial color={steel} metalness={0.9} roughness={0.3} />
          </Box>
        ))}
        {/* Top lattice beams */}
        <Box args={[width, 0.15, 0.12]} position={[0, 5.2, 0]} castShadow>
          <meshStandardMaterial color={steel} metalness={0.9} roughness={0.3} />
        </Box>
        <Box args={[0.12, 0.15, length]} position={[0, 5.2, 0]} castShadow>
          <meshStandardMaterial color={steel} metalness={0.9} roughness={0.3} />
        </Box>
        {/* Industrial spotlight cluster at top */}
        {([-1, 0, 1]).map((x, i) => (
          <group key={i} position={[x * 1.8, 5.0, 0]}>
            <Cylinder args={[0.2, 0.28, 0.4, 8]} castShadow>
              <meshStandardMaterial color="#374151" metalness={0.8} roughness={0.3} />
            </Cylinder>
            <pointLight position={[0, -0.4, 0]} color="#fde68a" intensity={2} distance={6} />
          </group>
        ))}
        {/* Rust orange accent — product display case center */}
        <Box args={[1.2, 1.8, 1.2]} position={[0, 1.1, 0]} castShadow>
          <meshStandardMaterial color={rust} roughness={0.5} metalness={0.3} />
        </Box>
        <Box args={[1.0, 0.04, 1.0]} position={[0, 2.0, 0]}>
          <meshStandardMaterial color="#fde68a" emissive="#fde68a" emissiveIntensity={1.5} />
        </Box>
        <Text position={[0, 5.45, 0]} fontSize={0.45} color={rust} fontWeight="bold" anchorX="center">{name}</Text>
        <StaticNPC position={[-1.5, 0.2, 1.5]} rotation={[0, Math.PI / 4, 0]} color={steel} scale={0.6} />
        <StaticNPC position={[1.5, 0.2, -1.5]} rotation={[0, -Math.PI / 4, 0]} color={rust} scale={0.6} />
      </group>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Variant 4 — Biophilic / Nature Canopy (green / eco brand)
// Living green canopy roof, natural timber posts, planters everywhere, warm
// ─────────────────────────────────────────────────────────────────────────────
function PavV4({ id, name, position, length = 8, width = 8 }: PavilionProps) {
  const { groupRef, handlers } = usePavilionLogic(id, position);
  const wood = '#8b6343';
  const green = '#15803d';
  return (
    <group position={position}>
      <FloatingBadge text={name} position={[0, 13, 0]} color="#16a34a" scale={1.5} />
      <group ref={groupRef} scale={[1.5, 1.5, 1.5]}>
        <mesh position={[0, 2.5, 0]} {...handlers}>
          <boxGeometry args={[width, 5, length]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        {/* Sandstone base */}
        <RoundedBox args={[width, 0.2, length]} radius={0.1} position={[0, 0.1, 0]} receiveShadow>
          <meshStandardMaterial color="#e7c99e" roughness={0.95} />
        </RoundedBox>
        {/* Warm timber floor */}
        <Box args={[width - 0.3, 0.02, length - 0.3]} position={[0, 0.22, 0]}>
          <meshStandardMaterial color={wood} roughness={0.85} />
        </Box>
        {/* Timber tree-like columns */}
        {([0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]).map((angle, i) => {
          const r = width * 0.39;
          const x = Math.sin(angle) * r;
          const z = Math.cos(angle) * r;
          return (
            <group key={i} position={[x, 2.6, z]}>
              <Cylinder args={[0.2, 0.25, 5.2, 8]} castShadow>
                <meshStandardMaterial color={wood} roughness={0.8} />
              </Cylinder>
            </group>
          );
        })}
        {/* Green canopy dome / cloud */}
        <mesh position={[0, 5.5, 0]} castShadow>
          <sphereGeometry args={[width * 0.5, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={green} roughness={1} side={THREE.BackSide} />
        </mesh>
        <mesh position={[0, 5.5, 0]} castShadow>
          <sphereGeometry args={[width * 0.5, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#16a34a" roughness={1} />
        </mesh>
        {/* Hanging planters at column tops */}
        {([0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]).map((angle, i) => {
          const r = width * 0.39;
          return (
            <group key={i} position={[Math.sin(angle) * r, 5.1, Math.cos(angle) * r]}>
              <Cylinder args={[0.3, 0.2, 0.4, 8]}><meshStandardMaterial color="#854d0e" roughness={0.9} /></Cylinder>
              <mesh position={[0, 0.35, 0]} castShadow>
                <sphereGeometry args={[0.35, 8, 8]} />
                <meshStandardMaterial color="#16a34a" roughness={1} />
              </mesh>
            </group>
          );
        })}
        {/* Central display table */}
        <Cylinder args={[0.8, 1.0, 0.85, 12]} position={[0, 0.52, 0]} castShadow>
          <meshStandardMaterial color={wood} roughness={0.7} />
        </Cylinder>
        <Cylinder args={[0.78, 0.78, 0.04, 12]} position={[0, 0.97, 0]}>
          <meshStandardMaterial color="#84cc16" emissive="#84cc16" emissiveIntensity={0.8} />
        </Cylinder>
        {/* Floor planters around perimeter */}
        {([0, Math.PI / 2, Math.PI, Math.PI * 1.5]).map((a, i) => {
          const r = width * 0.38;
          return (
            <group key={i} position={[Math.sin(a) * r, 0.22, Math.cos(a) * r]}>
              <Cylinder args={[0.35, 0.25, 0.6, 10]}><meshStandardMaterial color="#854d0e" roughness={0.9} /></Cylinder>
              <mesh position={[0, 0.6, 0]}><sphereGeometry args={[0.4, 8, 8]} /><meshStandardMaterial color={green} roughness={1} /></mesh>
            </group>
          );
        })}
        <Text position={[0, 6.2, 0]} fontSize={0.4} color="#14532d" fontWeight="bold" anchorX="center">{name}</Text>
        <pointLight position={[0, 4, 0]} color="#bef264" intensity={1.5} distance={8 * 1.5} />
        <StaticNPC position={[-1.5, 0.2, 1.5]} rotation={[0, Math.PI / 4, 0]} color={green} scale={0.6} />
        <StaticNPC position={[1, 0.2, -1]} rotation={[0, -Math.PI / 3, 0]} color={wood} scale={0.6} />
      </group>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Variant 5 — Crystal Beacon Tower (tech / startup / innovation)
// Tall prismatic obelisk, transparent acrylic walls, neon purple interior glow
// ─────────────────────────────────────────────────────────────────────────────
function PavV5({ id, name, position, length = 8, width = 8 }: PavilionProps) {
  const { groupRef, handlers } = usePavilionLogic(id, position);
  const beaconRef = useRef<THREE.Mesh>(null);
  useFrame((_s, dt) => { if (beaconRef.current) beaconRef.current.rotation.y += dt * 0.8; });
  return (
    <group position={position}>
      <FloatingBadge text={name} position={[0, 13, 0]} color="#a855f7" scale={1.5} />
      <group ref={groupRef} scale={[1.5, 1.5, 1.5]}>
        <mesh position={[0, 2.5, 0]} {...handlers}>
          <boxGeometry args={[width, 5, length]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        {/* Dark hexagonal platform */}
        <Cylinder args={[width * 0.52, width * 0.52, 0.25, 6]} position={[0, 0.12, 0]} receiveShadow castShadow>
          <meshStandardMaterial color="#0a0a0f" roughness={0.05} metalness={0.8} />
        </Cylinder>
        {/* Purple neon ring on base */}
        <Cylinder args={[width * 0.54, width * 0.54, 0.06, 6]} position={[0, 0.0, 0]}>
          <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={3} />
        </Cylinder>
        {/* Transparent acrylic hex walls */}
        {Array.from({ length: 6 }, (_, i) => {
          const angle = (i / 6) * Math.PI * 2 + Math.PI / 6;
          const r = width * 0.48;
          const x = Math.sin(angle) * r;
          const z = Math.cos(angle) * r;
          return (
            <Box key={i} args={[width * 0.56 * Math.sin(Math.PI / 6), 3.5, 0.06]}
              position={[x, 1.85, z]} rotation={[0, -angle, 0]} castShadow>
              <meshStandardMaterial color="#c4b5fd" transparent opacity={0.15} roughness={0.0} metalness={0.9} />
            </Box>
          );
        })}
        {/* Crystal beacon obelisk */}
        <group position={[0, 0, 0]}>
          <mesh ref={beaconRef} position={[0, 3.5, 0]} castShadow>
            <coneGeometry args={[0.6, 7, 6]} />
            <meshStandardMaterial color="#c4b5fd" transparent opacity={0.6} roughness={0.0} metalness={0.8} />
          </mesh>
          <Cylinder args={[0.6, 0.6, 1.0, 6]} position={[0, 0.5, 0]} castShadow>
            <meshStandardMaterial color="#7c3aed" metalness={0.8} roughness={0.1} />
          </Cylinder>
        </group>
        {/* Display panels on alternate faces */}
        {[0, 2, 4].map((i) => {
          const angle = (i / 6) * Math.PI * 2 + Math.PI / 6;
          const r = width * 0.4;
          const x = Math.sin(angle) * r;
          const z = Math.cos(angle) * r;
          return (
            <group key={i} position={[x, 1.8, z]} rotation={[0, -angle, 0]}>
              <Box args={[1.2, 1.6, 0.06]} castShadow><meshStandardMaterial color="#0a0a0f" /></Box>
              <Box args={[1.1, 1.5, 0.04]}>
                <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={0.8} />
              </Box>
            </group>
          );
        })}
        {/* Canopy ring */}
        <Cylinder args={[width * 0.52, width * 0.48, 0.2, 6]} position={[0, 5.2, 0]} castShadow>
          <meshStandardMaterial color="#0a0a0f" roughness={0.1} metalness={0.9} />
        </Cylinder>
        <Cylinder args={[width * 0.5, width * 0.5, 0.1, 6]} position={[0, 5.1, 0]}>
          <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={2} />
        </Cylinder>
        <Text position={[0, 5.5, 0]} fontSize={0.4} color="#c4b5fd" fontWeight="bold" anchorX="center">{name}</Text>
        <pointLight position={[0, 3.5, 0]} color="#c4b5fd" intensity={3} distance={10 * 1.5} />
        <StaticNPC position={[-1.5, 0.2, 1.5]} rotation={[0, Math.PI / 4, 0]} color="#7c3aed" scale={0.6} />
        <StaticNPC position={[1.5, 0.2, -1.5]} rotation={[0, -Math.PI / 4, 0]} color="#0a0a0f" scale={0.6} />
        <StaticNPC position={[0, 0.2, 2.5]} rotation={[0, Math.PI, 0]} color="#c4b5fd" scale={0.6} />
      </group>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Dispatcher
// ─────────────────────────────────────────────────────────────────────────────
export function VariantPavilion({ variant = 1, ...props }: PavilionProps) {
  switch (variant) {
    case 1: return <PavV1 {...props} />;
    case 2: return <PavV2 {...props} />;
    case 3: return <PavV3 {...props} />;
    case 4: return <PavV4 {...props} />;
    case 5: return <PavV5 {...props} />;
    default: return <PavV1 {...props} />;
  }
}
