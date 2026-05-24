'use client';

import { Box, RoundedBox, Cylinder, Text } from '@react-three/drei';
import { ExhibitorNPC } from './ExhibitorNPC';
import { ProductDisplay } from './ProductDisplay';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

export function StallInterior() {
  const stallName = "Premium Brand";
  const productCount = 4; // Simulated dynamic count
  const podiumRef = useRef<THREE.Group>(null);

  useFrame(({ invalidate }, delta) => {
    if (podiumRef.current && productCount <= 2) {
      // Frame-rate independent rotation; invalidate keeps the loop alive
      podiumRef.current.rotation.y += Math.min(delta, 0.05) * 0.3;
      invalidate();
    }
  });

  return (
    <group>
      {/* Floor - Blue Carpet */}
      <Box args={[6.2, 0.1, 6.2]} position={[0, -0.05, 0]} receiveShadow>
        <meshStandardMaterial color="#1e3a8a" roughness={0.9} />
      </Box>

      {/* Main Structure - Aluminum Modular Frame */}
      {/* Back Pillars */}
      <Box args={[0.15, 3, 0.15]} position={[-3, 1.5, -3]} castShadow>
        <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.2} />
      </Box>
      <Box args={[0.15, 3, 0.15]} position={[3, 1.5, -3]} castShadow>
        <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.2} />
      </Box>
      {/* Front Pillars */}
      <Box args={[0.15, 3, 0.15]} position={[-3, 1.5, 3]} castShadow>
        <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.2} />
      </Box>
      <Box args={[0.15, 3, 0.15]} position={[3, 1.5, 3]} castShadow>
        <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.2} />
      </Box>

      {/* Top Beams with Integrated Light Strip */}
      <group position={[0, 3.05, 0]}>
        <Box args={[6.15, 0.15, 0.15]} position={[0, 0, -3]} castShadow>
          <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.2} />
        </Box>
        <Box args={[6.15, 0.15, 0.15]} position={[0, 0, 3]} castShadow>
          <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.2} />
        </Box>
        <Box args={[0.15, 0.15, 6.15]} position={[-3, 0, 0]} castShadow>
          <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.2} />
        </Box>
        <Box args={[0.15, 0.15, 6.15]} position={[3, 0, 0]} castShadow>
          <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.2} />
        </Box>

        {/* Inner Light Strips */}
        <Box args={[5.85, 0.02, 0.05]} position={[0, -0.07, -2.85]}>
          <meshStandardMaterial color="#ffedd5" emissive="#ffedd5" emissiveIntensity={2} />
        </Box>
        <Box args={[5.85, 0.02, 0.05]} position={[0, -0.07, 2.85]}>
          <meshStandardMaterial color="#ffedd5" emissive="#ffedd5" emissiveIntensity={2} />
        </Box>
      </group>

      {/* Matte White Laminated Wall Panels with Soft Edges */}
      <RoundedBox args={[5.8, 3, 0.08]} position={[0, 1.5, -2.9]} radius={0.02} smoothness={4} receiveShadow castShadow>
        <meshStandardMaterial color="#fafafa" roughness={0.8} />
      </RoundedBox>
      <RoundedBox args={[0.08, 3, 5.8]} position={[-2.9, 1.5, 0]} radius={0.02} smoothness={4} receiveShadow castShadow>
        <meshStandardMaterial color="#fafafa" roughness={0.8} />
      </RoundedBox>

      {/* Top Front Fascia Board (Stall Name) */}
      <group position={[0, 2.8, 3]}>
        <Box args={[2.8, 0.45, 0.1]} position={[0, 0, 0.05]} castShadow>
          <meshStandardMaterial color="#0f172a" roughness={0.4} /> {/* Navy / Black */}
        </Box>
        <Text position={[0, 0, 0.12]} fontSize={0.2} color="#ffffff" anchorX="center" anchorY="middle">
          {stallName}
        </Text>
        {/* <pointLight position={[0, 0, 0.4]} intensity={0.5} color="#ffffff" distance={2} /> */}
      </group>

      {/* Back Wall Branding Area */}
      <group position={[0, 1.6, -2.85]}>
        <RoundedBox args={[3.5, 1.8, 0.05]} radius={0.02} smoothness={4} castShadow>
          <meshStandardMaterial color="#0f172a" roughness={0.3} />
        </RoundedBox>
        <Text position={[0, 0.2, 0.05]} fontSize={0.4} color="#ffffff" anchorX="center" anchorY="middle">
          BRAND LOGO
        </Text>
        <Box args={[3.6, 1.9, 0.02]} position={[0, 0, -0.02]}>
          <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={1.5} />
        </Box>
      </group>

      {/* Premium Reception Desk - Full Cylinder for 3D completeness */}
      <group position={[-0.8, 0, 1.8]} rotation={[0, -Math.PI / 4, 0]}>
        {/* Metallic Base/Kickplate */}
        <mesh position={[0, 0.025, 0]}>
          <cylinderGeometry args={[0.8, 0.8, 0.05, 32]} />
          <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Main Body - Glossy White */}
        <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.75, 0.75, 0.9, 32]} />
          <meshStandardMaterial color="#ffffff" roughness={0.05} metalness={0.1} />
        </mesh>

        {/* Feature Accent Band */}
        <mesh position={[0, 0.5, 0]} castShadow>
          <cylinderGeometry args={[0.76, 0.76, 0.4, 32]} />
          <meshStandardMaterial color="#0f172a" roughness={0.4} />
        </mesh>

        {/* Premium Top Counter */}
        <mesh position={[0, 1.0, 0]} castShadow>
          <cylinderGeometry args={[0.85, 0.85, 0.08, 32]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.02} metalness={0.2} />
        </mesh>

        {/* LED Accent Glow */}
        <mesh position={[0, 0.95, 0]}>
          <cylinderGeometry args={[0.77, 0.77, 0.02, 32]} />
          <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={2} />
        </mesh>

        {/* <Text position={[0, 0.6, 0.77]} fontSize={0.12} color="#ffffff" anchorX="center" anchorY="middle">
          RECEPTION
        </Text> */}
      </group>

      {/* Exhibitor */}
      <ExhibitorNPC position={[-1.5, 0, 1]} />

      {/* Product Display Logic */}
      {productCount > 3 ? (
        // Glass shelf unit with metal frame
        <group position={[2, 0, 0]}>
          {/* Metal Frame */}
          <Box args={[0.05, 2, 0.05]} position={[-0.6, 1, -0.4]} castShadow><meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} /></Box>
          <Box args={[0.05, 2, 0.05]} position={[0.6, 1, -0.4]} castShadow><meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} /></Box>
          <Box args={[0.05, 2, 0.05]} position={[-0.6, 1, 0.4]} castShadow><meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} /></Box>
          <Box args={[0.05, 2, 0.05]} position={[0.6, 1, 0.4]} castShadow><meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} /></Box>

          {/* Glass Shelves — meshStandardMaterial instead of meshPhysicalMaterial
              (transmission): physical transmission triggers a deferred render
              pass; standard transparent does not. spotLights lose castShadow
              (each shadow-casting light = one extra full render pass). */}
          {[0.5, 1.0, 1.5].map((y, i) => (
            <group key={`shelf-${i}`}>
              <Box args={[1.25, 0.02, 0.85]} position={[0, y, 0]} castShadow>
                <meshStandardMaterial color="#dbeafe" transparent opacity={0.35} roughness={0.05} metalness={0.1} />
              </Box>
              <spotLight position={[0, y + 0.45, 0]} angle={0.5} penumbra={1} intensity={2} color="#ffedd5" castShadow={false} />
            </group>
          ))}
          <ProductDisplay position={[0, 0, 0]} count={productCount} />
        </group>
      ) : (
        // Premium Cylindrical Podium
        <group ref={podiumRef} position={[2, 0, 1]}>
          <Cylinder args={[0.4, 0.5, 1]} position={[0, 0.5, 0]} castShadow receiveShadow>
            <meshStandardMaterial color="#0f172a" roughness={0.1} /> {/* Glossy Black */}
          </Cylinder>
          <spotLight position={[0, 3, 0]} angle={0.3} penumbra={1} intensity={2.5} color="#ffedd5" castShadow={false} target-position={[0, 1, 0]} />
          <ProductDisplay position={[0, 0, 0]} count={productCount} />
        </group>
      )}

      {/* Warm Lighting — castShadow removed from spotLights: each shadow-
          casting light requires a full extra shadow render pass. The directional
          light in InteriorCanvas already provides scene shadows. */}
      <spotLight position={[0, 3, -1]} angle={Math.PI / 3} penumbra={0.8} intensity={1} color="#ffedd5" castShadow={false} />
      <spotLight position={[-2, 3, 1]} angle={Math.PI / 4} penumbra={0.5} intensity={0.8} color="#ffedd5" castShadow={false} />
      <spotLight position={[2, 3, 1]} angle={Math.PI / 4} penumbra={0.5} intensity={0.8} color="#ffedd5" castShadow={false} />
    </group>
  );
}
