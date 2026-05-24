'use client';

import { Text, Billboard, RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

interface FloatingBadgeProps {
  text: string;
  position: [number, number, number];
  color?: string;
  scale?: number;
}

export function FloatingBadge({ text, position, color = '#3b82f6', scale = 1 }: FloatingBadgeProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Smooth floating animation
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.15;
    }
  });

  const width = Math.max(text.length * 0.2 + 0.6, 2);

  return (
    <Billboard position={position} ref={groupRef}>
      <group scale={scale}>
        {/* Glow Effect */}
        <mesh position={[0, 0, -0.05]}>
          <planeGeometry args={[width + 0.4, 1.4]} />
          <meshBasicMaterial color={color} transparent opacity={0.2} />
        </mesh>

        {/* Main Panel */}
        <RoundedBox args={[width, 1, 0.05]} radius={0.1} position={[0, 0, 0]}>
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
        </RoundedBox>

        {/* Accent Top Bar */}
        <mesh position={[0, 0.45, 0.03]}>
           <boxGeometry args={[width, 0.1, 0.05]} />
           <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.8} />
        </mesh>

        {/* Text Label */}
        <Text
          position={[0, -0.05, 0.06]}
          fontSize={0.4}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
        >
          {text.toUpperCase()}
        </Text>

        {/* Connection Line to Building */}
        <mesh position={[0, -2, 0]}>
           <cylinderGeometry args={[0.02, 0.02, 3]} />
           <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} transparent opacity={0.8} />
        </mesh>
        <mesh position={[0, -3.5, 0]}>
           <sphereGeometry args={[0.1]} />
           <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.5} />
        </mesh>
      </group>
    </Billboard>
  );
}
