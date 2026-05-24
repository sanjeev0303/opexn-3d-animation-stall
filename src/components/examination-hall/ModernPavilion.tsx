'use client';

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
}

export function ModernPavilion({ id, name, position, length = 8, width = 8 }: PavilionProps) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const { setSelectedBuilding } = useExhibitionStore();
  const [, startTransition] = useTransition();

  useFrame((_state, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.y += delta * 0.5;
      ringRef.current.rotation.x = Math.sin(_state.clock.elapsedTime * 2) * 0.1;
    }

    if (!groupRef.current) return;
    const target = hovered ? 0.05 : 0;
    if (Math.abs(groupRef.current.position.y - target) < 0.0001) return;
    const dt = Math.min(delta, 0.05);
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      target,
      1 - Math.exp(-10 * dt)
    );
  });

  const handleClick = (e: any) => {
    e.stopPropagation();
    startTransition(() => {
      setSelectedBuilding(id, position);
    });
  };

  return (
    <group position={position}>
      <FloatingBadge text={name} position={[0, 13, 0]} color="#0ea5e9" scale={1.5} />

      <group ref={groupRef} scale={[1.5, 1.5, 1.5]}>
        {/* Invisible Raycast Hitbox (Massively boosts FPS/INP by avoiding complex mesh raycasts) */}
        <mesh
          position={[0, 2.5, 0]}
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
          <boxGeometry args={[width, 5, length]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>

        {/* Foundation Base (Matte) */}
        <RoundedBox args={[width, 0.2, length]} radius={0.1} position={[0, 0.1, 0]} receiveShadow castShadow>
          <meshStandardMaterial color="#020617" roughness={1.0} metalness={0.1} />
        </RoundedBox>

        {/* Glowing Base Perimeter */}
        <Box args={[width + 0.1, 0.05, length + 0.1]} position={[0, 0.05, 0]}>
           <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={2} />
        </Box>

        {/* Inner Exhibition Floor (Matte) */}
        <Box args={[width - 0.4, 0.02, length - 0.4]} position={[0, 0.21, 0]} receiveShadow>
          <meshStandardMaterial color="#f8fafc" roughness={0.9} metalness={0.0} />
        </Box>

        {/* Dynamic Holographic Core */}
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5} position={[0, 2.5, 0]}>
           <mesh ref={ringRef} castShadow>
             <torusGeometry args={[1.5, 0.05, 16, 48]} />
             <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={3} />
           </mesh>
           <mesh>
             <sphereGeometry args={[1, 16, 16]} />
             <meshStandardMaterial
               color="#e0f2fe"
               transparent
               opacity={0.3}
               roughness={0.1}
               metalness={0.8}
             />
           </mesh>
        </Float>

        {/* Elegant Curved Canopy */}
        <group position={[0, 5, 0]}>
          <Cylinder args={[width * 0.55, width * 0.5, 0.2, 32]} castShadow receiveShadow>
             <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.8} />
          </Cylinder>
          <Cylinder args={[width * 0.52, width * 0.52, 0.25, 32]} position={[0, -0.05, 0]}>
             <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={2} />
          </Cylinder>
        </group>

        {/* Sleek Pillars */}
        {[-width/2 + 0.5, width/2 - 0.5].map((x, i) => (
          [-length/2 + 0.5, length/2 - 0.5].map((z, j) => (
             <group key={`${i}-${j}`} position={[x, 2.6, z]}>
               <Cylinder args={[0.1, 0.15, 5, 32]} castShadow>
                 <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.1} />
               </Cylinder>
               <Cylinder args={[0.12, 0.12, 5.01, 32]}>
                 <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.5} transparent opacity={0.3} />
               </Cylinder>
             </group>
          ))
        ))}

        {/* Premium Glass Walls (Optimized proxy glass instead of MeshTransmissionMaterial) */}
        <Box args={[width * 0.6, 2.5, 0.1]} position={[0, 1.45, -length/2 + 1]} castShadow>
          <meshStandardMaterial color="#e0f2fe" transparent opacity={0.15} roughness={0.05} metalness={0.9} />
        </Box>
        <Box args={[width * 0.6, 2.5, 0.1]} position={[0, 1.45, length/2 - 1]} castShadow>
          <meshStandardMaterial color="#e0f2fe" transparent opacity={0.15} roughness={0.05} metalness={0.9} />
        </Box>

        {/* Grand Informational Displays */}
        <Box args={[2.5, 1.5, 0.2]} position={[-width/2 + 1, 1.8, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
          <meshStandardMaterial color="#020617" />
        </Box>
        <Box args={[2.4, 1.4, 0.22]} position={[-width/2 + 1, 1.8, 0]} rotation={[0, Math.PI / 2, 0]}>
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.2} />
        </Box>

        <Box args={[2.5, 1.5, 0.2]} position={[width/2 - 1, 1.8, 0]} rotation={[0, -Math.PI / 2, 0]} castShadow>
          <meshStandardMaterial color="#020617" />
        </Box>
        <Box args={[2.4, 1.4, 0.22]} position={[width/2 - 1, 1.8, 0]} rotation={[0, -Math.PI / 2, 0]}>
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.2} />
        </Box>

        {/* Interactive Terminals */}
        {[-1.5, 1.5].map((x) => (
          <group key={`terminal-${x}`} position={[x, 0.2, length/2 - 1.5]}>
             <Box args={[0.5, 1, 0.4]} position={[0, 0.5, 0]} castShadow receiveShadow>
               <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.2} />
             </Box>
             <Box args={[0.6, 0.05, 0.5]} position={[0, 1, 0]} rotation={[0.2, 0, 0]}>
               <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={1} />
             </Box>
          </group>
        ))}

        {/* Dynamic Lighting Accents */}
        <pointLight position={[0, 4.5, 0]} color="#e0f2fe" intensity={2} distance={8} />

        {/* NPCs to give it life */}
        <StaticNPC position={[-1, 0.2, 0]} rotation={[0, Math.PI / 3, 0]} color="#0ea5e9" scale={0.6} />
        <StaticNPC position={[1, 0.2, 1]} rotation={[0, -Math.PI / 4, 0]} color="#1e293b" scale={0.6} />
        <StaticNPC position={[0, 0.2, 2.5]} rotation={[0, Math.PI, 0]} color="#f8fafc" scale={0.6} />
      </group>
    </group>
  );
}
