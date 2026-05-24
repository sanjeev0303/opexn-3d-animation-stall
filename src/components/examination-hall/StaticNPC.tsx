'use client';

import { useRef } from 'react';
import * as THREE from 'three';

interface StaticNPCProps {
  position: [number, number, number];
  rotation?: [number, number, number];
  color?: string;
  scale?: number;
}

export function StaticNPC({ position, rotation = [0, 0, 0], color = '#1e293b', scale = 0.6 }: StaticNPCProps) {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
      <group position={[0, 0.9, 0]}>
        {/* Head */}
        <mesh position={[0, 1.6, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.22, 16, 16]} />
          <meshStandardMaterial color="#fcd5ce" roughness={0.6} />
        </mesh>

        {/* Torso (Suit Jacket) */}
        <mesh position={[0, 0.9, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.55, 0.9, 0.3]} />
          <meshStandardMaterial color={color} roughness={0.9} />
        </mesh>

        {/* Shirt & Tie Detail */}
        <mesh position={[0, 1.1, 0.16]} receiveShadow>
          <planeGeometry args={[0.15, 0.4]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, 1.05, 0.161]} receiveShadow>
          <planeGeometry args={[0.04, 0.3]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>

        {/* ID Badge */}
        <mesh position={[0.15, 1.1, 0.16]} receiveShadow>
          <planeGeometry args={[0.08, 0.12]} />
          <meshStandardMaterial color="#e2e8f0" />
        </mesh>
        <mesh position={[0.15, 1.13, 0.161]} receiveShadow>
          <planeGeometry args={[0.06, 0.04]} />
          <meshStandardMaterial color="#3b82f6" />
        </mesh>

        {/* Legs */}
        <group position={[0, 0, 0]}>
           <mesh position={[-0.15, 0, 0]} castShadow receiveShadow>
             <cylinderGeometry args={[0.1, 0.08, 0.9, 8]} />
             <meshStandardMaterial color="#0f172a" roughness={0.9} />
           </mesh>
           <mesh position={[0.15, 0, 0]} castShadow receiveShadow>
             <cylinderGeometry args={[0.1, 0.08, 0.9, 8]} />
             <meshStandardMaterial color="#0f172a" roughness={0.9} />
           </mesh>
        </group>

        {/* Arms */}
        <mesh position={[-0.32, 0.8, 0]} rotation={[0, 0, 0.1]} castShadow receiveShadow>
             <cylinderGeometry args={[0.08, 0.07, 0.8, 8]} />
             <meshStandardMaterial color={color} roughness={0.9} />
        </mesh>
        <mesh position={[0.32, 0.8, 0]} rotation={[0, 0, -0.1]} castShadow receiveShadow>
             <cylinderGeometry args={[0.08, 0.07, 0.8, 8]} />
             <meshStandardMaterial color={color} roughness={0.9} />
        </mesh>
      </group>
    </group>
  );
}
