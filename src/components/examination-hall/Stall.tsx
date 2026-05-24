'use client';

import { useState, useRef, useTransition } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Text } from '@react-three/drei';
import * as THREE from 'three';
import { useExhibitionStore } from '@/store/useExhibitionStore';
import { StaticNPC } from './StaticNPC';

interface StallProps {
  id: string;
  name: string;
  position: [number, number, number];
  type?: 'standard' | 'premium' | 'featured';
  color?: string; // Kept for backwards compatibility but unused
  rotation?: [number, number, number];
}

const getStallTheme = (type: 'standard' | 'premium' | 'featured') => {
  switch (type) {
    case 'premium':
      return {
        roofAccent: '#0F766E', // Emerald Teal
        frame: '#C0C0C0', // Metallic Silver
        backPanel: '#FAFAF5', // Soft warm white
        ledGlow: '#0F766E',
        baseTrim: '#0F766E',
        desk: '#FFFFFF'
      };
    case 'featured':
      return {
        roofAccent: '#D4AF37', // Gold
        frame: '#1F2937', // Dark Charcoal
        backPanel: '#FDFDFD', // Off-white
        ledGlow: '#D4AF37',
        baseTrim: '#D4AF37',
        desk: '#1F2937'
      };
    case 'standard':
    default:
      return {
        roofAccent: '#1E3A8A', // Deep Royal Blue
        frame: '#E5E7EB', // Matte White/Light Grey
        backPanel: '#F3F4F6', // Soft Grey
        ledGlow: '#1E3A8A',
        baseTrim: '#1E3A8A',
        desk: '#FFFFFF'
      };
  }
};

export function Stall({ id, name, position, type = 'standard', rotation = [0, -Math.PI / 4, 0] }: StallProps) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const { setSelectedBuilding } = useExhibitionStore();
  const [, startTransition] = useTransition();

  const theme = getStallTheme(type);
  const isPremium = type === 'premium' || type === 'featured';

  useFrame((_state, delta) => {
    // Only run animation math when there's something to animate
    if (!groupRef.current || (!hovered && Math.abs(groupRef.current.position.y) < 0.001)) return;
    const targetY = hovered ? 0.15 : 0;
    const dt = Math.min(delta, 0.05);
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      targetY,
      1 - Math.exp(-12 * dt) // delta-corrected, ~95% in 0.25s
    );
  });

  const handleClick = (e: any) => {
    e.stopPropagation();
    // Non-urgent update — lets browser paint the click response before reconciling
    startTransition(() => {
      setSelectedBuilding(id, position);
    });
  };

  return (
    <group position={position} rotation={rotation}>
      <group
        ref={groupRef}
        scale={[1.5, 1.5, 1.5]}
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
        {/* Outer Base Platform (3-5cm elevation) */}
        <Box args={[4.3, 0.05, 4.3]} position={[0, 0.025, 0]} receiveShadow castShadow>
          <meshStandardMaterial color={theme.baseTrim} roughness={0.3} />
        </Box>
        <Box args={[4.2, 0.05, 4.2]} position={[0, 0.075, 0]} receiveShadow>
          <meshStandardMaterial color="#ffffff" roughness={0.1} />
        </Box>

        {/* Structural Frames (Aluminum) */}
        {/* Back Left Pillar */}
        <Box args={[0.1, 3.0, 0.1]} position={[-2.05, 1.5, -2.05]} castShadow receiveShadow>
          <meshStandardMaterial color={theme.frame} metalness={0.7} roughness={0.2} />
        </Box>
        {/* Back Right Pillar */}
        <Box args={[0.1, 3.0, 0.1]} position={[2.05, 1.5, -2.05]} castShadow receiveShadow>
          <meshStandardMaterial color={theme.frame} metalness={0.7} roughness={0.2} />
        </Box>
        {/* Front Left Pillar */}
        <Box args={[0.1, 3.0, 0.1]} position={[-2.05, 1.5, 2.05]} castShadow receiveShadow>
          <meshStandardMaterial color={theme.frame} metalness={0.7} roughness={0.2} />
        </Box>
        {isPremium && (
          <Box args={[0.1, 3.0, 0.1]} position={[2.05, 1.5, 2.05]} castShadow receiveShadow>
            <meshStandardMaterial color={theme.frame} metalness={0.7} roughness={0.2} />
          </Box>
        )}

        {/* Back Branding Wall (Full width, matte printed surface) */}
        <Box args={[4.0, 2.8, 0.1]} position={[0, 1.5, -2.0]} castShadow receiveShadow>
          <meshStandardMaterial color={theme.backPanel} roughness={0.6} />
        </Box>
        {/* Back Wall Glow/Border */}
        <Box args={[3.8, 2.6, 0.02]} position={[0, 1.5, -1.94]} receiveShadow>
          <meshStandardMaterial color="#ffffff" emissive={theme.ledGlow} emissiveIntensity={0.5} />
        </Box>

        {/* Big Large Logo/Brand Representation on Back Wall */}
        <Box args={[2.0, 0.8, 0.05]} position={[0, 1.8, -1.92]} castShadow>
          <meshStandardMaterial color={theme.roofAccent} roughness={0.4} />
        </Box>
        <Box args={[1.9, 0.7, 0.02]} position={[0, 1.8, -1.89]} castShadow>
          <meshStandardMaterial color="#ffffff" roughness={0.8} />
        </Box>

        {/* Left Side Wall (Half Wall for openness) */}
        <Box args={[0.1, 2.8, 2.0]} position={[-2.0, 1.5, -1.0]} castShadow receiveShadow>
          <meshStandardMaterial color={theme.backPanel} roughness={0.6} />
        </Box>

        {/* Wall wash replaced with emissive surfaces — no per-stall point lights (performance) */}

        {/* Ceiling / Canopy */}
        {/* Main Roof Structure with slight bevel / inset */}
        <Box args={[4.4, 0.2, 4.4]} position={[0, 3.1, 0]} castShadow receiveShadow>
          <meshStandardMaterial color={theme.frame} roughness={0.3} metalness={0.4} />
        </Box>
        {/* Roof Accent Trim (e.g. Blue/Teal/Gold) */}
        <Box args={[4.2, 0.25, 4.2]} position={[0, 3.1, 0]} castShadow>
          <meshStandardMaterial color={theme.roofAccent} metalness={0.3} roughness={0.4} />
        </Box>

        {/* Under Roof Details & Glow */}
        <Box args={[4.0, 0.02, 4.0]} position={[0, 2.99, 0]} receiveShadow>
           <meshStandardMaterial color="#ffffff" roughness={0.8} />
        </Box>
        <Box args={[3.8, 0.05, 3.8]} position={[0, 2.96, 0]}>
           <meshStandardMaterial color="#ffffff" emissive={theme.ledGlow} emissiveIntensity={0.6} />
        </Box>

        {/* Integrated Fascia Board for Name */}
        <group position={[0, 3.1, 2.15]}>
          <Box args={[2.4, 0.5, 0.1]} castShadow>
            <meshStandardMaterial color="#0A192F" roughness={0.4} /> {/* Deep Navy Background */}
          </Box>
          <Text
            position={[0, 0, 0.06]}
            fontSize={0.2}
            color="#FFFFFF"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.01}
            outlineColor="#000000"
          >
            {name}
          </Text>
          {/* LED Strip under name */}
          <Box args={[2.4, 0.02, 0.11]} position={[0, -0.26, 0.01]}>
             <meshStandardMaterial color="#ffffff" emissive={theme.ledGlow} emissiveIntensity={1.0} />
          </Box>
        </group>

        {/* Modern Front Reception Counter */}
        <group position={[1.0, 0.1, 1.0]}>
          <Box args={[1.5, 0.8, 0.6]} position={[0, 0.4, 0]} castShadow receiveShadow>
             <meshStandardMaterial color={theme.desk} roughness={0.2} />
          </Box>
          {/* Desk Trim */}
          <Box args={[1.55, 0.05, 0.65]} position={[0, 0.8, 0]} castShadow receiveShadow>
             <meshStandardMaterial color={theme.roofAccent} roughness={0.3} />
          </Box>
          {isPremium && (
            <Box args={[1.52, 0.02, 0.62]} position={[0, 0.05, 0]}>
              <meshStandardMaterial color="#ffffff" emissive={theme.ledGlow} emissiveIntensity={0.8} />
            </Box>
          )}
          {/* Laptop */}
          <group position={[-0.3, 0.84, 0]}>
             <Box args={[0.2, 0.02, 0.15]} castShadow>
               <meshStandardMaterial color="#334155" />
             </Box>
             <Box args={[0.2, 0.15, 0.02]} position={[0, 0.08, -0.07]} rotation={[-0.2, 0, 0]} castShadow>
               <meshStandardMaterial color="#0f172a" />
             </Box>
          </group>
        </group>

        {/* Display Screens / Back Wall Elements */}
        {/* Left Screen */}
        <group position={[-1.0, 1.6, -1.9]}>
          <Box args={[1.2, 0.7, 0.05]} castShadow>
            <meshStandardMaterial color="#1e293b" />
          </Box>
          <Box args={[1.15, 0.65, 0.02]} position={[0, 0, 0.03]} castShadow>
            <meshStandardMaterial color="#ffffff" emissive="#38bdf8" emissiveIntensity={0.4} />
          </Box>
        </group>

        {/* Standing Tables for Meeting */}
        <group position={[-1.0, 0.1, 0.5]}>
          <mesh position={[0, 0.02, 0]} receiveShadow castShadow>
            <cylinderGeometry args={[0.25, 0.3, 0.04, 32]} />
            <meshStandardMaterial color={theme.frame} metalness={0.6} />
          </mesh>
          <mesh position={[0, 0.45, 0]} castShadow>
            <cylinderGeometry args={[0.04, 0.04, 0.9, 16]} />
            <meshStandardMaterial color={theme.frame} metalness={0.8} />
          </mesh>
          <mesh position={[0, 0.92, 0]} receiveShadow castShadow>
            <cylinderGeometry args={[0.4, 0.4, 0.05, 32]} />
            <meshStandardMaterial color="#ffffff" roughness={0.1} />
          </mesh>

          <group position={[-0.6, 0, 0]}>
            <mesh position={[0, 0.02, 0]} receiveShadow castShadow>
              <cylinderGeometry args={[0.2, 0.25, 0.04, 32]} />
              <meshStandardMaterial color={theme.frame} metalness={0.6} />
            </mesh>
            <mesh position={[0, 0.35, 0]} castShadow>
              <cylinderGeometry args={[0.03, 0.03, 0.7, 16]} />
              <meshStandardMaterial color={theme.frame} metalness={0.8} />
            </mesh>
            <mesh position={[0, 0.72, 0]} receiveShadow castShadow>
              <cylinderGeometry args={[0.2, 0.2, 0.06, 32]} />
              <meshStandardMaterial color="#ffffff" roughness={0.2} />
            </mesh>
          </group>
          <group position={[0.6, 0, 0]} rotation={[0, Math.PI, 0]}>
            <mesh position={[0, 0.02, 0]} receiveShadow castShadow>
              <cylinderGeometry args={[0.2, 0.25, 0.04, 32]} />
              <meshStandardMaterial color={theme.frame} metalness={0.6} />
            </mesh>
            <mesh position={[0, 0.35, 0]} castShadow>
              <cylinderGeometry args={[0.03, 0.03, 0.7, 16]} />
              <meshStandardMaterial color={theme.frame} metalness={0.8} />
            </mesh>
            <mesh position={[0, 0.72, 0]} receiveShadow castShadow>
              <cylinderGeometry args={[0.2, 0.2, 0.06, 32]} />
              <meshStandardMaterial color="#ffffff" roughness={0.2} />
            </mesh>
          </group>
        </group>

        {/* Ceiling Lights (Recessed Spots) */}
        <mesh position={[-1.2, 2.98, -1.2]} rotation={[Math.PI/2, 0, 0]}><circleGeometry args={[0.12, 32]} /><meshBasicMaterial color="#ffffff" /></mesh>
        <mesh position={[-1.2, 2.98, 0]} rotation={[Math.PI/2, 0, 0]}><circleGeometry args={[0.12, 32]} /><meshBasicMaterial color="#ffffff" /></mesh>
        <mesh position={[-1.2, 2.98, 1.2]} rotation={[Math.PI/2, 0, 0]}><circleGeometry args={[0.12, 32]} /><meshBasicMaterial color="#ffffff" /></mesh>

        <mesh position={[0, 2.98, -1.2]} rotation={[Math.PI/2, 0, 0]}><circleGeometry args={[0.12, 32]} /><meshBasicMaterial color="#ffffff" /></mesh>
        <mesh position={[0, 2.98, 0]} rotation={[Math.PI/2, 0, 0]}><circleGeometry args={[0.12, 32]} /><meshBasicMaterial color="#ffffff" /></mesh>
        <mesh position={[0, 2.98, 1.2]} rotation={[Math.PI/2, 0, 0]}><circleGeometry args={[0.12, 32]} /><meshBasicMaterial color="#ffffff" /></mesh>

        <mesh position={[1.2, 2.98, -1.2]} rotation={[Math.PI/2, 0, 0]}><circleGeometry args={[0.12, 32]} /><meshBasicMaterial color="#ffffff" /></mesh>
        <mesh position={[1.2, 2.98, 0]} rotation={[Math.PI/2, 0, 0]}><circleGeometry args={[0.12, 32]} /><meshBasicMaterial color="#ffffff" /></mesh>
        <mesh position={[1.2, 2.98, 1.2]} rotation={[Math.PI/2, 0, 0]}><circleGeometry args={[0.12, 32]} /><meshBasicMaterial color="#ffffff" /></mesh>

        {/* Potted Plant */}
        <group position={[1.6, 0.1, -1.5]}>
          <mesh position={[0, 0.25, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.12, 0.5, 32]} />
            <meshStandardMaterial color={theme.frame} roughness={0.1} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0.8, 0]} castShadow>
            <sphereGeometry args={[0.3, 16, 16]} />
            <meshStandardMaterial color="#22c55e" roughness={0.8} />
          </mesh>
          <mesh position={[0, 1.2, 0]} scale={[0.8, 1, 0.8]} castShadow>
            <sphereGeometry args={[0.25, 16, 16]} />
            <meshStandardMaterial color="#16a34a" roughness={0.8} />
          </mesh>
        </group>

        {/* NPCs */}
        <StaticNPC position={[0.2, 0, 0.8]} rotation={[0, -0.4, 0]} color="#1e293b" scale={0.55} />
        <StaticNPC position={[-1.2, 0, 0.5]} rotation={[0, Math.PI / 3, 0]} color="#475569" scale={0.55} />

      </group>
    </group>
  );
}
