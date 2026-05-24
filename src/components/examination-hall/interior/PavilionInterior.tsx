'use client';

import { Box, RoundedBox, Cylinder, Text } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { ExhibitorNPC } from './ExhibitorNPC';
import { ProductDisplay } from './ProductDisplay';
import * as THREE from 'three';

export function PavilionInterior() {
  const pavilionName = "GLOBAL PAVILION";
  const ringRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.y += delta * 0.2; // Slow continuous rotation
    }
  });

  return (
    <group>
      {/* Elevated Floor Platform 10cm */}
      <Box args={[10.2, 0.1, 10.2]} position={[0, -0.05, 0]} receiveShadow castShadow>
        <meshStandardMaterial color="#ffffff" roughness={0.2} metalness={0.1} />
      </Box>
      {/* Floor - Premium Dark Carpet */}
      <Box args={[10, 0.02, 10]} position={[0, 0.01, 0]} receiveShadow>
        <meshStandardMaterial color="#0f172a" roughness={0.8} />
      </Box>
      {/* LED Edge Glow on Floor Perimeter */}
      <Box args={[10.3, 0.02, 10.3]} position={[0, -0.05, 0]}>
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={2} />
      </Box>

      {/* Visible Metal Truss Frame */}
      {/* Pillars */}
      {[-4.8, 4.8].map(x =>
        [-4.8, 4.8].map(z => (
          <group key={`pillar-${x}-${z}`} position={[x, 2.5, z]}>
            <Box args={[0.2, 5, 0.2]} castShadow>
              <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
            </Box>
          </group>
        ))
      )}

      {/* Top Truss Beams */}
      <group position={[0, 4.9, 0]}>
        <Box args={[9.8, 0.2, 0.2]} position={[0, 0, -4.8]} castShadow>
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
        </Box>
        <Box args={[9.8, 0.2, 0.2]} position={[0, 0, 4.8]} castShadow>
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
        </Box>
        <Box args={[0.2, 0.2, 9.8]} position={[-4.8, 0, 0]} castShadow>
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
        </Box>
        <Box args={[0.2, 0.2, 9.8]} position={[4.8, 0, 0]} castShadow>
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
        </Box>
      </group>

      {/* Transparent Glass Panels (Sides) */}
      <Box args={[0.05, 4.8, 9.6]} position={[-4.8, 2.4, 0]} castShadow>
        <meshPhysicalMaterial color="#ffffff" transmission={0.9} opacity={1} transparent roughness={0.1} />
      </Box>
      <Box args={[0.05, 4.8, 9.6]} position={[4.8, 2.4, 0]} castShadow>
        <meshPhysicalMaterial color="#ffffff" transmission={0.9} opacity={1} transparent roughness={0.1} />
      </Box>

      {/* Back Feature Wall */}
      <RoundedBox args={[9.6, 4.8, 0.4]} position={[0, 2.4, -4.6]} radius={0.05} smoothness={4} receiveShadow castShadow>
        <meshStandardMaterial color="#f8fafc" roughness={0.6} />
      </RoundedBox>

      {/* Large LED Display Panel on Back Wall */}
      <Box args={[7, 3, 0.1]} position={[0, 2.5, -4.38]}>
        <meshStandardMaterial color="#000000" roughness={0.1} />
      </Box>
      <Box args={[6.8, 2.8, 0.05]} position={[0, 2.5, -4.35]}>
        <meshStandardMaterial color="#1e40af" emissive="#1e40af" emissiveIntensity={1.5} />
      </Box>

      {/* Cylindrical Top Structure (360 Wrapping Name) */}
      <group position={[0, 5.2, 0]} ref={ringRef}>
        <Cylinder args={[3, 3, 1, 64, 1, true]} castShadow>
          <meshStandardMaterial color="#0f172a" side={THREE.DoubleSide} roughness={0.4} />
        </Cylinder>
        {/* LED Under-glow ring */}
        <Cylinder args={[2.95, 2.95, 0.1, 64, 1, true]} position={[0, -0.45, 0]}>
          <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={2} side={THREE.DoubleSide} />
        </Cylinder>
        {/* Metallic rim finish */}
        <Cylinder args={[3.05, 3.05, 0.05, 64, 1, true]} position={[0, 0.45, 0]}>
           <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.1} side={THREE.DoubleSide} />
        </Cylinder>

        {/* 360 Text Wrapping - Using troika-three-text curved geometry capabilities via curveRadius */}
        {Array.from({ length: 6 }).map((_, i) => {
          // 6 instances instead of 8 prevents overlapping based on string length
          const angle = (i / 6) * Math.PI * 2;
          // Step 1: Match radius exactly + 0.001 to avoid z-fighting
          const radius = 3.001;
          const x = Math.sin(angle) * radius;
          const z = Math.cos(angle) * radius;
          return (
            <Text
              key={`text-${i}`}
              position={[x, 0, z]}
              // Step 2 & 4: Correct angular positioning tangent to cylinder surface
              rotation={[0, angle, 0]}
              fontSize={0.4}
              color="#ffffff"
              anchorX="center"
              anchorY="middle"
              // Ensure the text only renders on the exterior normal (fixes seeing text on the inner wall)
              material-side={THREE.FrontSide}
              // @ts-ignore - troika property for perfect cylindrical bending (Step 5 premium method)
              curveRadius={-3.001}
            >
              {pavilionName}
            </Text>
          );
        })}
      </group>

      {/* Premium Curved Reception Desk (Front Center) */}
      <group position={[0, 0, 2.5]} rotation={[0, 0, 0]}>
        <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2, 2, 1, 64, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#ffffff" roughness={0.1} />
        </mesh>
        <mesh position={[0, 1.025, 0]} castShadow>
          <cylinderGeometry args={[2.1, 2.1, 0.05, 64, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.5} roughness={0.2} />
        </mesh>
        {/* Desk Under-glow */}
        <mesh position={[0, 0.95, 0]}>
          <cylinderGeometry args={[2.05, 2.05, 0.05, 64, 1, false, 0, Math.PI]} />
          <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={1.5} />
        </mesh>
      </group>

      {/* Exhibitor */}
      <ExhibitorNPC position={[0, 0, 1.5]} />

      {/* Lounge Seating (Left Side) */}
      <group position={[-2.5, 0, -1]}>
        {/* Round Coffee Table */}
        <Cylinder args={[0.8, 0.8, 0.5]} position={[0, 0.25, 1]} castShadow receiveShadow>
          <meshStandardMaterial color="#ffffff" roughness={0.1} />
        </Cylinder>
        <Cylinder args={[0.7, 0.7, 0.05]} position={[0, 0.525, 1]}>
          <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.2} />
        </Cylinder>

        {/* Chair 1 */}
        <RoundedBox args={[1.2, 0.8, 1]} position={[0, 0.4, -0.5]} radius={0.1} smoothness={4} castShadow receiveShadow>
          <meshStandardMaterial color="#475569" roughness={0.8} />
        </RoundedBox>
        {/* Chair 2 */}
        <RoundedBox args={[1.2, 0.8, 1]} position={[0, 0.4, 2.5]} radius={0.1} smoothness={4} rotation={[0, Math.PI, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#475569" roughness={0.8} />
        </RoundedBox>
      </group>

      {/* Product Display (Right Side) */}
      <group position={[2.5, 0, -1]}>
         {/* Premium cylindrical podiums */}
         <Cylinder args={[0.5, 0.6, 1.2]} position={[-1, 0.6, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.2} />
         </Cylinder>
         <Cylinder args={[0.5, 0.6, 1.5]} position={[1, 0.75, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.2} />
         </Cylinder>
         <ProductDisplay position={[-1, 1.2, 0]} count={1} />
         <ProductDisplay position={[1, 1.5, 0]} count={1} />
      </group>

      {/* Lighting System */}
      {/* Hanging overhead spotlight grid */}
      <group position={[0, 4.5, 0]}>
        {[-3, 0, 3].map((x) =>
          [-3, 0, 3].map((z) => (
            <group key={`light-${x}-${z}`} position={[x, 0, z]}>
              <Box args={[0.2, 0.2, 0.2]} castShadow>
                <meshStandardMaterial color="#1e293b" />
              </Box>
              <spotLight position={[0, -0.1, 0]} angle={Math.PI / 4} penumbra={0.5} intensity={1.5} color="#ffffff" castShadow target-position={[x, 0, z]} />
            </group>
          ))
        )}
      </group>
      {/* Ambient Side Lighting */}
      <pointLight position={[-4, 2, 0]} intensity={0.5} color="#bfdbfe" />
      <pointLight position={[4, 2, 0]} intensity={0.5} color="#bfdbfe" />
    </group>
  );
}
