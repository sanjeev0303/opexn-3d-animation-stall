'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { useRef, useMemo, useEffect } from 'react';
import { Box, Cylinder, Plane, useTexture, Text } from '@react-three/drei';
import * as THREE from 'three';

export type BrandingType =
  | 'flag-vertical'
  | 'banner-hanging'
  | 'banner-truss'
  | 'flag-wave'
  | 'banner-rollup'
  | 'lightbox';

interface BrandingElementProps {
  type: BrandingType;
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  logoUrl?: string; // Optional, defaults to a placeholder
  color?: string; // Optional, defaults to white
  sway?: boolean;
}

export function BrandingElement({
  type,
  position,
  rotation = [0, 0, 0],
  scale = 1,
  logoUrl,
  color = '#ffffff',
  sway = true
}: BrandingElementProps) {
  const meshRef = useRef<THREE.Group>(null);
  const { gl } = useThree();

  // Load texture if provided, fallback internally handled by material color
  const texture = useTexture(logoUrl || '/logos/opexn_logo.png');

  useEffect(() => {
    if (texture) {
      texture.anisotropy = gl.capabilities.getMaxAnisotropy();
      texture.minFilter = THREE.LinearMipMapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.needsUpdate = true;
    }
  }, [texture, gl]);

  // Extract company name from URL for display text
  const companyName = useMemo(() => {
     if (!logoUrl) return "OPEXN";
     const parts = logoUrl.split('/');
     const filename = parts[parts.length - 1];
     return filename.replace(/\.(png|jpg|jpeg|svg)/, '').replace(/[-_]/g, ' ').toUpperCase();
  }, [logoUrl]);

  // Memoize materials to avoid re-creation
  const fabricMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: color,
    map: texture,
    roughness: 0.65,
    metalness: 0,
    side: THREE.DoubleSide,
  }), [color, texture]);

  const metalMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#e2e8f0', // Brushed aluminum look
    roughness: 0.2,
    metalness: 0.8,
  }), []);

  const lightboxMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#ffffff',
    map: texture,
    emissive: new THREE.Color(0xffffff), // Always white emissive to preserve logo colors
    emissiveMap: texture,
    emissiveIntensity: 1.5,
    toneMapped: false,
    transparent: true,
    opacity: 0.95
  }), [texture]);

  useFrame((state) => {
    if (sway && meshRef.current) {
      if (type === 'flag-vertical' || type === 'flag-wave') {
         // Subtle sway animation
         meshRef.current.rotation.z = rotation[2] + Math.sin(state.clock.elapsedTime * 1.5 + position[0]) * 0.05;
         meshRef.current.rotation.x = rotation[0] + Math.cos(state.clock.elapsedTime * 1 + position[2]) * 0.02;
      }
    }
  });

  return (
    <group position={position} rotation={rotation as any} scale={scale} ref={meshRef}>
      {/* Soft Shadow */}
      {type !== 'banner-hanging' && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
          <circleGeometry args={[0.8 * scale, 32]} />
          <meshBasicMaterial color="#000000" transparent opacity={0.15} />
        </mesh>
      )}

      {/* Flag - Vertical (Increased Size: 1.2m x 3.5m) */}
      {type === 'flag-vertical' && (
        <group>
          {/* Base */}
          <Cylinder args={[0.25, 0.3, 0.05, 32]} position={[0, 0.025, 0]} material={metalMaterial} receiveShadow />
          {/* Pole */}
          <Cylinder args={[0.04, 0.04, 3.8, 16]} position={[0, 1.9, 0]} material={metalMaterial} castShadow />
          {/* Flag */}
          <mesh position={[0.7, 2.4, 0]} rotation={[0, 0, 0]} castShadow receiveShadow material={fabricMaterial}>
             <planeGeometry args={[1.2, 3.5, 10, 10]} />
          </mesh>
          {/* Company Name Header */}
          <group position={[0.7, 3.8, 0.02]} rotation={[0, 0, 0]}>
             <Text fontSize={0.25} color="#1a1a1a" anchorX="center" anchorY="top" maxWidth={1.1}>
                {companyName}
             </Text>
          </group>
        </group>
      )}

      {/* Flag - Wave (Curved) */}
      {type === 'flag-wave' && (
        <group>
          {/* Base */}
          <Box args={[0.5, 0.05, 0.5]} position={[0, 0.025, 0]} material={metalMaterial} receiveShadow />
          {/* Curved Pole Structure */}
          <CurvePole material={metalMaterial} height={3.5} />
          {/* Curved Fabric */}
          <mesh position={[0.5, 2.0, 0]} rotation={[0, 0, -0.1]} castShadow receiveShadow material={fabricMaterial}>
            <planeGeometry args={[1.0, 3.2, 10, 10]} />
          </mesh>
           <group position={[0.5, 3.3, 0.05]} rotation={[0, 0, -0.1]}>
             <Text fontSize={0.25} color="#1a1a1a" anchorX="center" anchorY="top" maxWidth={0.9}>
                {companyName}
             </Text>
          </group>
        </group>
      )}

      {/* Banner - Hanging (Increased Size: 5-7m x 1.8m) */}
      {type === 'banner-hanging' && (
        <group position={[0, -2, 0]}> {/* Adjusted so position dictates the top anchor */}
           {/* Top Bar */}
           <Cylinder args={[0.06, 0.06, 5.2, 16]} rotation={[0, 0, Math.PI / 2]} position={[0, 2, 0]} material={metalMaterial} />
           {/* Hanging Cables */}
           <Cylinder args={[0.005, 0.005, 3]} position={[-2.4, 3.5, 0]} material={metalMaterial} />
           <Cylinder args={[0.005, 0.005, 3]} position={[2.4, 3.5, 0]} material={metalMaterial} />
           {/* Banner */}
           <mesh position={[0, 1.1, 0]} castShadow receiveShadow material={fabricMaterial}>
              <planeGeometry args={[5, 1.8]} />
           </mesh>
            {/* Large Company Name */}
           <group position={[0, 2.5, 0]}>
             <Text fontSize={0.6} color="#ffffff" anchorX="center" anchorY="bottom" outlineWidth={0.02} outlineColor="#000000">
                {companyName}
             </Text>
           </group>
        </group>
      )}

      {/* Banner - Rollup (Increased Size: 1m x 2.2m) */}
      {type === 'banner-rollup' && (
        <group>
           {/* Base Unit */}
           <Box args={[1.1, 0.1, 0.3]} position={[0, 0.05, 0]} material={metalMaterial} castShadow receiveShadow />
           {/* Pole (Back) */}
           <Cylinder args={[0.025, 0.025, 2.3, 8]} position={[0, 1.2, -0.05]} material={metalMaterial} />
           {/* Banner */}
           <mesh position={[0, 1.2, 0]} castShadow receiveShadow material={fabricMaterial}>
              <planeGeometry args={[1.0, 2.2]} />
           </mesh>
           <group position={[0, 2.1, 0.01]}>
             <Text fontSize={0.15} color="#1a1a1a" anchorX="center" anchorY="top" maxWidth={0.9}>
                {companyName}
             </Text>
           </group>
        </group>
      )}

      {/* Banner - Truss Mounted (Large Billboard: 2.8m x 4m) */}
      {type === 'banner-truss' && (
        <group>
           {/* Simple Truss Frame representation */}
           <Box args={[4.2, 3.0, 0.2]} position={[0, 2.5, 0]} material={metalMaterial} castShadow />
           {/* Banner Inside */}
           <mesh position={[0, 2.5, 0.11]} castShadow receiveShadow material={fabricMaterial}>
               <planeGeometry args={[4, 2.8]} />
           </mesh>
            {/* Legs */}
           <Cylinder args={[0.1, 0.1, 4]} position={[-2.0, 2, 0]} material={metalMaterial} />
           <Cylinder args={[0.1, 0.1, 4]} position={[2.0, 2, 0]} material={metalMaterial} />

           <group position={[0, 3.6, 0.12]}>
             <Text fontSize={0.4} color="#1a1a1a" anchorX="center" anchorY="top" maxWidth={3.5}>
                {companyName}
             </Text>
           </group>
        </group>
      )}

      {/* Lightbox Panel (Increased Size) */}
      {type === 'lightbox' && (
         <group>
            {/* Base */}
            <Box args={[1.4, 0.1, 0.5]} position={[0, 0.05, 0]} material={metalMaterial} />
            {/* Panel Frame */}
            <Box args={[1.3, 2.9, 0.15]} position={[0, 1.5, 0]} material={metalMaterial} castShadow />
            {/* Glowing Face */}
            <mesh position={[0, 1.5, 0.08]} material={lightboxMaterial}>
               <planeGeometry args={[1.2, 2.8]} />
            </mesh>
            <mesh position={[0, 1.5, -0.08]} rotation={[0, Math.PI, 0]} material={lightboxMaterial}>
               <planeGeometry args={[1.2, 2.8]} />
            </mesh>
             <group position={[0, 2.6, 0.09]}>
             <Text fontSize={0.2} color="#1a1a1a" anchorX="center" anchorY="top" maxWidth={1.1}>
                {companyName}
             </Text>
           </group>
         </group>
      )}
    </group>
  );
}

// Helper for curved pole
function CurvePole({ material, height = 2.5 }: { material: THREE.Material, height?: number }) {
  // Simple approximation using multiple cylinders or a tube if we had a path
  // Using a rotated cylinder for simplicity in this low-poly ish style
  return (
    <group>
      <Cylinder args={[0.025, 0.025, height]} position={[-0.2, height / 2, 0]} rotation={[0, 0, -0.1]} material={material} />
      <Cylinder args={[0.025, 0.025, 1.0]} position={[0.1, height, 0]} rotation={[0, 0, -1.2]} material={material} />
    </group>
  );
}
