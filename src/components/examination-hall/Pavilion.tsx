'use client';

import { useState, useRef, useTransition } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useExhibitionStore } from '@/store/useExhibitionStore';
import { FloatingBadge } from './FloatingBadge';
import { StaticNPC } from './StaticNPC';

interface PavilionProps {
  id: string;
  name: string;
  position: [number, number, number];
  color?: string;
}

export function Pavilion({ id, name, position, color = '#6366f1' }: PavilionProps) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const { setSelectedBuilding, setCameraPosition } = useExhibitionStore();
  const [, startTransition] = useTransition();

  useFrame((_state, delta) => {
    // Skip the lerp entirely when nothing is animating
    if (!groupRef.current) return;
    const target = hovered ? 0.026 : 0;
    if (Math.abs(groupRef.current.rotation.y - target) < 0.0001) return;
    const dt = Math.min(delta, 0.05);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      target,
      1 - Math.exp(-10 * dt)
    );
  });

  const handleClick = (e: any) => {
    e.stopPropagation();
    // startTransition marks the state update as non-urgent so the browser can
    // respond to the pointer event (paint) before running React reconciliation → lowers INP
    startTransition(() => {
      setSelectedBuilding(id, position);
    });
  };

  return (
    <group position={position}>
      <FloatingBadge text={name} position={[0, 10, 0]} color={color} />

      <group
        ref={groupRef}
        scale={[1.8, 1.8, 1.8]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
        onClick={handleClick}
      >
        {/* Hover Glow Outline */}
        {hovered && (
          <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[6.4, 6.4]} />
            <meshBasicMaterial color={color} transparent opacity={0.2} />
          </mesh>
        )}

        {/* Booth Floor Platform */}
        <Box args={[6, 0.05, 6]} position={[0, 0.025, 0]} receiveShadow castShadow>
          <meshStandardMaterial color="#ffffff" roughness={0.2} metalness={0.1} />
        </Box>
        {/* Booth Carpet */}
        <Box args={[5.8, 0.02, 5.8]} position={[0, 0.06, 0]} receiveShadow>
          <meshStandardMaterial color="#1e293b" roughness={0.9} metalness={0.1} />
        </Box>

        {/* Back Wall - Branding Area - Width reduced to fit between pillars */}
        <Box args={[5.65, 3.5, 0.1]} position={[0, 1.8, -2.9]} receiveShadow castShadow>
          <meshStandardMaterial color="#ffffff" roughness={0.9} />
        </Box>

        {/* Side Glass Panels — meshStandardMaterial (transparent) is ~10× cheaper than
            meshPhysicalMaterial (transmission), which triggers a separate render pass */}
        <Box args={[0.05, 3.5, 1.9]} position={[-2.9, 1.8, -1.85]} castShadow>
          <meshStandardMaterial color="#dbeafe" transparent opacity={0.35} roughness={0.05} metalness={0.1} />
        </Box>
        <Box args={[0.05, 3.5, 1.9]} position={[2.9, 1.8, -1.85]} castShadow>
          <meshStandardMaterial color="#dbeafe" transparent opacity={0.35} roughness={0.05} metalness={0.1} />
        </Box>

        {/* Overhead Truss Structure (Verticals) - Shortened to support horizontal beams */}
        <Box args={[0.15, 4.35, 0.15]} position={[-2.9, 2.175, -2.9]} castShadow>
          <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.3} />
        </Box>
        <Box args={[0.15, 4.35, 0.15]} position={[2.9, 2.175, -2.9]} castShadow>
          <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.3} />
        </Box>
        <Box args={[0.15, 4.35, 0.15]} position={[-2.9, 2.175, 2.9]} castShadow>
          <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.3} />
        </Box>
        <Box args={[0.15, 4.35, 0.15]} position={[2.9, 2.175, 2.9]} castShadow>
          <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.3} />
        </Box>

        {/* Overhead Truss Structure (Horizontal Beams) - Shortened slightly to prevent corner overlap */}
        <Box args={[5.8, 0.15, 0.15]} position={[0, 4.425, -2.9]} castShadow>
           <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.3} />
        </Box>
        <Box args={[5.8, 0.15, 0.15]} position={[0, 4.425, 2.9]} castShadow>
           <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.3} />
        </Box>
        <Box args={[0.15, 0.15, 5.95]} position={[-2.9, 4.425, 0]} castShadow>
           <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.3} />
        </Box>
        <Box args={[0.15, 0.15, 5.95]} position={[2.9, 4.425, 0]} castShadow>
           <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.3} />
        </Box>

        {/* Hanging Circular Overhead Branding Ring */}
        <group position={[0, 4.2, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[1.75, 1.75, 0.8, 32, 1, true]} />
            <meshStandardMaterial color="#ffffff" side={THREE.DoubleSide} roughness={0.8} />
          </mesh>
          {/* LED Branding on Ring - Increased separation to prevent z-fighting */}
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[1.78, 1.78, 0.6, 32, 1, true]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.8} side={THREE.DoubleSide} />
          </mesh>
        </group>

        {/* Spotlighting Rig */}
        {[-2, 0, 2].map((x, i) => (
          <group key={`spot-front-${i}`} position={[x, 4.3, 2.9]} rotation={[0.5, 0, 0]}>
            <Box args={[0.15, 0.2, 0.15]} castShadow>
              <meshStandardMaterial color="#1e293b" />
            </Box>
            <Box args={[0.1, 0.02, 0.1]} position={[0, -0.1, 0]} castShadow>
              <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1.5} />
            </Box>
          </group>
        ))}

        {/* Branded Reception Desk */}
        <group position={[1.5, 0, 1.5]} rotation={[0, -Math.PI / 4, 0]}>
            <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
              <cylinderGeometry args={[1.2, 1.2, 0.9, 32, 1, false, 0, Math.PI]} />
              <meshStandardMaterial color="#ffffff" roughness={0.6} />
            </mesh>
            <mesh position={[0, 0.925, 0]} castShadow>
              <cylinderGeometry args={[1.25, 1.25, 0.05, 32, 1, false, 0, Math.PI]} />
              <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
            </mesh>
            {/* LED Strip on Counter */}
            <mesh position={[0, 0.85, 0]} castShadow>
              <cylinderGeometry args={[1.21, 1.21, 0.05, 32, 1, false, 0, Math.PI]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.8} />
            </mesh>
        </group>

        {/* Large LED Screen Wall */}
        <Box args={[3, 2.5, 0.1]} position={[0, 1.8, -2.8]} castShadow>
            <meshStandardMaterial color="#000000" roughness={0.1} />
        </Box>
        <Box args={[2.9, 2.4, 0.05]} position={[0, 1.8, -2.725]} castShadow>
            <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.8} />
        </Box>

        {/* Lounge Seating Area */}
        <group position={[-1.5, 0, 0]}>
          {/* Coffee Table */}
          <Box args={[1, 0.4, 1]} position={[0, 0.2, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#ffffff" roughness={0.2} metalness={0.1} />
          </Box>
          {/* Sofa 1 */}
          <Box args={[1.8, 0.6, 0.6]} position={[0, 0.3, -0.8]} castShadow receiveShadow>
            <meshStandardMaterial color="#64748b" roughness={0.8} />
          </Box>
          {/* Sofa 2 */}
          <Box args={[1.8, 0.6, 0.6]} position={[0, 0.3, 0.8]} castShadow receiveShadow>
            <meshStandardMaterial color="#64748b" roughness={0.8} />
          </Box>
        </group>

        {/* NPCs */}
        {/* Receptionist (Beside the counter) */}
        <StaticNPC position={[0.2, 0, 1.5]} rotation={[0, 0, 0]} color="#0f172a" />
        {/* Visitor at reception */}
        <StaticNPC position={[0.8, 0, 2.5]} rotation={[0, Math.PI * 0.75, 0]} color="#334155" />
        {/* Visitors in Lounge */}
        <StaticNPC position={[-1.5, 0, -0.5]} rotation={[0, 0, 0]} color="#1e293b" />
        <StaticNPC position={[-1.5, 0, 0.5]} rotation={[0, Math.PI, 0]} color="#475569" />

      </group>
    </group>
  );
}
