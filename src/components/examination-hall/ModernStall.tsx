'use client';

import { useState, useRef, useTransition } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Text, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useExhibitionStore } from '@/store/useExhibitionStore';
import { StaticNPC } from './StaticNPC';

interface StallProps {
  id: string;
  name: string;
  position: [number, number, number];
  rotation?: [number, number, number];
}

export function ModernStall({ id, name, position, rotation = [0, 0, 0] }: StallProps) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const { setSelectedBuilding } = useExhibitionStore();
  const [, startTransition] = useTransition();

  useFrame((_state, delta) => {
    if (!groupRef.current || (!hovered && Math.abs(groupRef.current.position.y) < 0.001)) return;
    const targetY = hovered ? 0.3 : 0;
    const dt = Math.min(delta, 0.05);
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      1 - Math.exp(-12 * dt)
    );
  });

  const handleClick = (e: any) => {
    e.stopPropagation();
    startTransition(() => {
      setSelectedBuilding(id, position);
    });
  };

  return (
    <group position={position} rotation={rotation}>
      <group ref={groupRef} scale={[1.5, 1.5, 1.5]}>
        {/* Invisible Raycast Hitbox (Massively boosts FPS/INP) */}
        <mesh
          position={[0, 1.75, 0]}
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
          <boxGeometry args={[4.4, 3.5, 4.4]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>

        {/* Base Platform - Sleek Dark with Glowing Edge (Matte) */}
        <RoundedBox args={[4.4, 0.1, 4.4]} radius={0.05} position={[0, 0.05, 0]} receiveShadow castShadow>
          <meshStandardMaterial color="#0b0f19" roughness={1.0} metalness={0.1} />
        </RoundedBox>
        <Box args={[4.45, 0.02, 4.45]} position={[0, 0.05, 0]}>
          <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={2} />
        </Box>

        {/* Floor (Matte) */}
        <Box args={[4.2, 0.02, 4.2]} position={[0, 0.11, 0]} receiveShadow>
          <meshStandardMaterial color="#1e293b" roughness={0.9} metalness={0.1} />
        </Box>

        {/* Back Wall - Modern Curved/Sleek */}
        <RoundedBox args={[4.0, 3.2, 0.2]} radius={0.1} position={[0, 1.7, -1.9]} castShadow receiveShadow>
          <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.1} />
        </RoundedBox>

        {/* LED Screen on Back Wall */}
        <Box args={[3.2, 1.8, 0.05]} position={[0, 1.8, -1.78]} castShadow>
          <meshStandardMaterial color="#020617" roughness={0.2} />
        </Box>
        <Box args={[3.1, 1.7, 0.02]} position={[0, 1.8, -1.75]}>
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.2} />
        </Box>

        {/* Side Glass Panels */}
        <Box args={[0.05, 3.0, 2.5]} position={[-1.9, 1.6, -0.6]} castShadow>
          <meshStandardMaterial color="#e0f2fe" transparent opacity={0.2} roughness={0.05} metalness={0.9} />
        </Box>
        <Box args={[0.1, 3.1, 0.1]} position={[-1.9, 1.65, 0.65]} castShadow>
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
        </Box>

        <Box args={[0.05, 3.0, 2.5]} position={[1.9, 1.6, -0.6]} castShadow>
          <meshStandardMaterial color="#e0f2fe" transparent opacity={0.2} roughness={0.05} metalness={0.9} />
        </Box>
        <Box args={[0.1, 3.1, 0.1]} position={[1.9, 1.65, 0.65]} castShadow>
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
        </Box>

        {/* Floating Canopy Roof */}
        <RoundedBox args={[4.2, 0.15, 3.0]} radius={0.05} position={[0, 3.3, -0.5]} castShadow receiveShadow>
          <meshStandardMaterial color="#0b0f19" roughness={0.3} metalness={0.6} />
        </RoundedBox>
        {/* Glow under roof */}
        <Box args={[4.0, 0.05, 2.8]} position={[0, 3.2, -0.5]}>
          <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1.5} />
        </Box>

        {/* Fascia Board / Name */}
        <group position={[0, 3.3, 1.05]}>
          <RoundedBox args={[2.8, 0.5, 0.1]} radius={0.05} castShadow>
            <meshStandardMaterial color="#0284c7" />
          </RoundedBox>
          <Text
            position={[0, 0, 0.06]}
            fontSize={0.25}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            {name}
          </Text>
        </group>

        {/* Modern Minimalist Desk */}
        <group position={[0, 0.1, 1.2]}>
          {/* Base */}
          <RoundedBox args={[2.0, 0.9, 0.6]} radius={0.1} position={[0, 0.45, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#f8fafc" roughness={0.2} />
          </RoundedBox>
          {/* Accent Strip */}
          <Box args={[2.02, 0.05, 0.62]} position={[0, 0.7, 0]}>
            <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={1.5} />
          </Box>
          {/* Laptop */}
          <group position={[-0.5, 0.91, 0]}>
             <Box args={[0.25, 0.02, 0.18]} castShadow>
               <meshStandardMaterial color="#334155" />
             </Box>
             <Box args={[0.25, 0.18, 0.02]} position={[0, 0.09, -0.09]} rotation={[-0.2, 0, 0]} castShadow>
               <meshStandardMaterial color="#0f172a" />
             </Box>
          </group>
        </group>

        {/* NPCs */}
        <StaticNPC position={[0, 0, 0.3]} rotation={[0, 0, 0]} color="#0ea5e9" scale={0.58} />
      </group>
    </group>
  );
}
