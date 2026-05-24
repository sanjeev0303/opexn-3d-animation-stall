'use client';

import { useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, RoundedBox, Cylinder, Cone, Text, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useExhibitionStore } from '@/store/useExhibitionStore';
import { FloatingBadge } from './FloatingBadge';
import { StaticNPC } from './StaticNPC';

interface SpecialZoneProps {
  id: string;
  name: string;
  position: [number, number, number];
  color?: string;
  type: 'buyer' | 'investment' | 'panels' | 'pitching';
}

export function SpecialZone({ id, name, position, color = '#10b981', type }: SpecialZoneProps) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const { setSelectedBuilding, setCameraPosition } = useExhibitionStore();

  useFrame(() => {
    if (groupRef.current) {
      const targetScale = hovered ? 1.05 : 1;
      groupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  const handleClick = (e: any) => {
    e.stopPropagation();
    setSelectedBuilding(id);
    // Removed camera focus call to keep view static
  };

  return (
    <group position={position}>
      {type !== 'panels' && (
        <FloatingBadge text={name} position={[0, 6.5, 0]} color={color} scale={1.2} />
      )}

      <group
        ref={groupRef}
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
        {/* Modern Base Platform - Clean White Carpet */}
        <Box args={[6.5, 0.05, 6.5]} position={[0, 0.025, 0]} receiveShadow castShadow>
           <meshStandardMaterial color="#ffffff" roughness={0.8} metalness={0.1} />
        </Box>

        {/* Main Structure based on type */}
        {type === 'buyer' && (
          <group position={[0, 0.05, 0]}>
            {/* Circular Networking Lounge */}
            <Cylinder args={[2.5, 2.5, 0.05, 32]} position={[0, 0.025, 0]} receiveShadow castShadow>
                <meshStandardMaterial color="#f1f5f9" roughness={0.8} metalness={0.1} />
            </Cylinder>
            {/* Warm Accent Lighting Edge */}
            <Cylinder args={[2.55, 2.55, 0.02, 32]} position={[0, 0.04, 0]} castShadow>
                <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.8} />
            </Cylinder>

            {/* Glass Partitions */}
            <group rotation={[0, Math.PI / 4, 0]}>
                <Cylinder args={[2.5, 2.5, 2, 32, 1, true, 0, Math.PI]} position={[0, 1, 0]} castShadow>
                    <meshPhysicalMaterial color="#ffffff" transmission={0.85} opacity={1} transparent roughness={0.1} side={THREE.DoubleSide} />
                </Cylinder>
            </group>

            {/* High Tables */}
            <Cylinder args={[0.4, 0.4, 1.1, 16]} position={[1.2, 0.55, 1.2]} castShadow receiveShadow>
                 <meshStandardMaterial color="#ffffff" roughness={0.6} metalness={0.1} />
            </Cylinder>
            <Cylinder args={[0.4, 0.4, 1.1, 16]} position={[-1.2, 0.55, 1.2]} castShadow receiveShadow>
                 <meshStandardMaterial color="#ffffff" roughness={0.6} metalness={0.1} />
            </Cylinder>
            <Cylinder args={[0.4, 0.4, 1.1, 16]} position={[0, 0.55, -1.2]} castShadow receiveShadow>
                 <meshStandardMaterial color="#ffffff" roughness={0.6} metalness={0.1} />
            </Cylinder>

            {/* Stools */}
            {[
              [1.2, 1.6], [1.6, 1.2],
              [-1.2, 1.6], [-1.6, 1.2],
              [-0.4, -1.2], [0.4, -1.2]
            ].map((pos, i) => (
              <Cylinder key={`stool-${i}`} args={[0.2, 0.2, 0.8, 16]} position={[pos[0], 0.4, pos[1]]} castShadow receiveShadow>
                 <meshStandardMaterial color="#1e293b" roughness={0.6} />
              </Cylinder>
            ))}

            {/* NPCs Networking */}
            <StaticNPC position={[1.2, 0, 0.8]} rotation={[0, Math.PI, 0]} color="#0f172a" />
            <StaticNPC position={[1.2, 0, 1.8]} rotation={[0, 0, 0]} color="#334155" />
            <StaticNPC position={[-1.2, 0, 0.8]} rotation={[0, Math.PI, 0]} color="#1e293b" />
            <StaticNPC position={[0, 0, -0.8]} rotation={[0, Math.PI, 0]} color="#475569" />
          </group>
        )}

        {type === 'investment' && (
          <group position={[0, 0.05, 0]}>
            {/* Modern Glass Office */}
            <Box args={[4.9, 2.9, 4.9]} position={[0, 1.5, 0]} castShadow>
               <meshPhysicalMaterial
                  color="#ffffff"
                  transmission={0.85}
                  opacity={1}
                  transparent
                  roughness={0.1}
                  metalness={0.1}
                  thickness={0.5}
               />
            </Box>
            {/* Frame */}
            <Box args={[5.1, 0.25, 5.1]} position={[0, 0.125, 0]} castShadow>
               <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.85} />
            </Box>
            <Box args={[5.1, 0.25, 5.1]} position={[0, 2.95, 0]} castShadow>
               <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.85} />
            </Box>
            {/* Corner Columns */}
            <Box args={[0.2, 3, 0.2]} position={[2.5, 1.5, 2.5]} castShadow><meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.85} /></Box>
            <Box args={[0.2, 3, 0.2]} position={[-2.5, 1.5, 2.5]} castShadow><meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.85} /></Box>
            <Box args={[0.2, 3, 0.2]} position={[2.5, 1.5, -2.5]} castShadow><meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.85} /></Box>
            <Box args={[0.2, 3, 0.2]} position={[-2.5, 1.5, -2.5]} castShadow><meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.85} /></Box>

            {/* Interior Desk */}
            <Box args={[2, 0.8, 1]} position={[0, 0.4, -1]} castShadow receiveShadow>
               <meshStandardMaterial color="#f8fafc" roughness={0.6} metalness={0.1} />
            </Box>
            {/* Desk Accent */}
            <Box args={[1.8, 0.05, 1.05]} position={[0, 0.8, -1]} castShadow>
               <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.8} />
            </Box>

            {/* NPCs in Office */}
            <StaticNPC position={[0, 0, -1.8]} rotation={[0, 0, 0]} color="#0f172a" />
            <StaticNPC position={[0, 0, -0.2]} rotation={[0, Math.PI, 0]} color="#334155" />
          </group>
        )}

        {type === 'panels' && (
          <group position={[0, 0.05, 0]}>
             {/* Enhanced Stage Platform */}
             <group position={[0, 0.2, -1]}>
               <RoundedBox args={[4.2, 0.4, 3.2]} radius={0.1} smoothness={4} castShadow receiveShadow>
                  <meshStandardMaterial color="#f8fafc" roughness={0.2} metalness={0.1} />
               </RoundedBox>
               {/* Glowing Perimeter */}
               <mesh position={[0, 0.19, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[1.5, 2, 32]} />
                  <meshBasicMaterial color={color} transparent opacity={0.1} />
               </mesh>
               <Box args={[4.25, 0.05, 3.25]} position={[0, 0.1, 0]} castShadow>
                   <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
               </Box>
             </group>

             {/* Main Screen/Backdrop */}
             <group position={[0, 1.8, -2.4]}>
               {/* Screen Frame */}
               <RoundedBox args={[4.2, 2.6, 0.2]} radius={0.1} smoothness={4} castShadow>
                  <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.8} />
               </RoundedBox>
               {/* Screen Content - Glowing Blue */}
               <mesh position={[0, 0, 0.11]}>
                  <planeGeometry args={[4, 2.4]} />
                  <meshBasicMaterial color="#0ea5e9" toneMapped={false} />
               </mesh>
               {/* Panel Title Text */}
               <Text
                 position={[0, 0.2, 0.12]}
                 fontSize={0.4}
                 color="#ffffff"
                 anchorX="center"
                 anchorY="middle"
               >
                 PANEL SESSION
               </Text>
               <Text
                 position={[0, -0.3, 0.12]}
                 fontSize={0.15}
                 color="#e0f2fe"
                 anchorX="center"
                 anchorY="middle"
               >
                 Future of Digital Commerce
               </Text>

               {/* Live Indicator */}
               <Float speed={2} rotationIntensity={0} floatIntensity={0.2} floatingRange={[-0.05, 0.05]}>
                 <group position={[1.5, 0.9, 0.12]}>
                    <mesh position={[0, 0, 0]}>
                       <circleGeometry args={[0.08, 32]} />
                       <meshBasicMaterial color="#ef4444" toneMapped={false} />
                    </mesh>
                    <Text position={[-0.15, 0, 0]} fontSize={0.15} color="#ffffff" anchorX="right" anchorY="middle">
                       LIVE
                    </Text>
                 </group>
               </Float>
             </group>

             {/* Panelist Seating - Modern Armchairs instead of cubes */}
             {[-1.2, -0.4, 0.4, 1.2].map((x, i) => (
               <group key={`panel-chair-${i}`} position={[x, 0.6, -1.2]}>
                  {/* Seat Base */}
                  <RoundedBox args={[0.5, 0.4, 0.5]} radius={0.1} position={[0, 0, 0]} castShadow receiveShadow>
                     <meshStandardMaterial color="#334155" roughness={0.7} />
                  </RoundedBox>
                  {/* Backrest */}
                  <RoundedBox args={[0.5, 0.5, 0.1]} radius={0.05} position={[0, 0.25, -0.2]} castShadow>
                     <meshStandardMaterial color="#334155" roughness={0.7} />
                  </RoundedBox>
                  {/* Cushion Accent */}
                  <Box args={[0.4, 0.05, 0.4]} position={[0, 0.21, 0]}>
                     <meshStandardMaterial color={color} />
                  </Box>
               </group>
             ))}

             {/* Modern Glass Coffee Table */}
             <group position={[0, 0.7, -0.6]}>
                <Box args={[2.5, 0.05, 0.6]} castShadow>
                   <meshPhysicalMaterial
                      color="#ffffff"
                      transmission={0.6}
                      opacity={0.8}
                      transparent
                      roughness={0.2}
                      metalness={0.1}
                      thickness={0.5}
                   />
                </Box>
                {/* Legs */}
                <Cylinder args={[0.03, 0.03, 0.4]} position={[-1.1, -0.2, 0.2]}><meshStandardMaterial color="#94a3b8" metalness={0.8} /></Cylinder>
                <Cylinder args={[0.03, 0.03, 0.4]} position={[1.1, -0.2, 0.2]}><meshStandardMaterial color="#94a3b8" metalness={0.8} /></Cylinder>
                <Cylinder args={[0.03, 0.03, 0.4]} position={[-1.1, -0.2, -0.2]}><meshStandardMaterial color="#94a3b8" metalness={0.8} /></Cylinder>
                <Cylinder args={[0.03, 0.03, 0.4]} position={[1.1, -0.2, -0.2]}><meshStandardMaterial color="#94a3b8" metalness={0.8} /></Cylinder>
             </group>

             {/* Decorative Plants */}
             <group position={[-2.4, 0.5, -2]}>
                <Cylinder args={[0.3, 0.2, 0.6, 16]} position={[0, 0, 0]} castShadow receiveShadow>
                   <meshStandardMaterial color="#f1f5f9" />
                </Cylinder>
                <Cone args={[0.4, 1.2, 8]} position={[0, 0.8, 0]} castShadow>
                   <meshStandardMaterial color="#16a34a" roughness={0.8} />
                </Cone>
             </group>
             <group position={[2.4, 0.5, -2]}>
                <Cylinder args={[0.3, 0.2, 0.6, 16]} position={[0, 0, 0]} castShadow receiveShadow>
                   <meshStandardMaterial color="#f1f5f9" />
                </Cylinder>
                <Cone args={[0.4, 1.2, 8]} position={[0, 0.8, 0]} castShadow>
                   <meshStandardMaterial color="#16a34a" roughness={0.8} />
                </Cone>
             </group>

             {/* Audience Seating - Curved Rows */}
             {[-1.8, 0, 1.8].map((x) => (
                 <group key={`audience-cluster-${x}`}>
                    {[0.8, 1.8].map((z, rowIdx) => (
                         <group key={`chair-${x}-${z}`} position={[x * (1 + rowIdx * 0.2), 0, z]}>
                            {/* Chair Body */}
                            <RoundedBox args={[0.5, 0.1, 0.5]} radius={0.05} position={[0, 0.3, 0]} castShadow>
                              <meshStandardMaterial color="#475569" />
                            </RoundedBox>
                            <Box args={[0.5, 0.5, 0.05]} position={[0, 0.5, 0.22]} rotation={[-0.2, 0, 0]} castShadow>
                              <meshStandardMaterial color="#475569" />
                            </Box>
                            {/* Legs */}
                            <Cylinder args={[0.03, 0.03, 0.3]} position={[-0.2, 0.15, -0.2]}><meshStandardMaterial color="#1e293b" /></Cylinder>
                            <Cylinder args={[0.03, 0.03, 0.3]} position={[0.2, 0.15, -0.2]}><meshStandardMaterial color="#1e293b" /></Cylinder>
                            <Cylinder args={[0.03, 0.03, 0.3]} position={[-0.2, 0.15, 0.2]}><meshStandardMaterial color="#1e293b" /></Cylinder>
                            <Cylinder args={[0.03, 0.03, 0.3]} position={[0.2, 0.15, 0.2]}><meshStandardMaterial color="#1e293b" /></Cylinder>
                         </group>
                    ))}
                 </group>
             ))}

             {/* NPCs placed correctly */}
             <StaticNPC position={[-0.4, 0.4, -1.2]} rotation={[0, 0, 0]} color="#0f172a" />
             <StaticNPC position={[0.4, 0.4, -1.2]} rotation={[0, 0, 0]} color="#1e293b" />
             <StaticNPC position={[-1.2, 0.4, -1.2]} rotation={[0, 0, 0]} color="#334155" />

             {/* Audience NPCs */}
             <StaticNPC position={[-1.8, 0, 0.8]} rotation={[0, Math.PI, 0]} color="#475569" />
             <StaticNPC position={[0, 0, 1.8]} rotation={[0, Math.PI, 0]} color="#0f172a" />
             <StaticNPC position={[1.8, 0, 0.8]} rotation={[0, Math.PI, 0]} color="#334155" />
          </group>
        )}

        {type === 'pitching' && (
           <group position={[0, 0.05, 0]}>
              {/* Circular stage platform (diameter 4m) */}
              <Cylinder args={[2, 2, 0.5, 64]} position={[0, 0.25, -1]} castShadow receiveShadow>
                 <meshStandardMaterial color="#ffffff" roughness={0.2} metalness={0.1} />
              </Cylinder>
              <Cylinder args={[2.05, 2.05, 0.05, 64]} position={[0, 0.48, -1]} castShadow>
                 <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.8} />
              </Cylinder>

              {/* Podium Stand */}
              <Box args={[0.6, 1.1, 0.5]} position={[1.2, 1.05, -0.5]} castShadow>
                  <meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.1} />
              </Box>
              <Box args={[0.65, 0.05, 0.55]} position={[1.2, 1.6, -0.5]}>
                  <meshStandardMaterial color={color} />
              </Box>

              {/* LED backdrop screen (4m wide) */}
              <Box args={[4, 2.5, 0.1]} position={[0, 1.75, -2.4]} castShadow>
                  <meshStandardMaterial color="#000000" />
              </Box>
              <Box args={[3.9, 2.4, 0.15]} position={[0, 1.75, -2.4]} castShadow>
                  <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.8} />
              </Box>

              {/* Side Branding Panel */}
              <Box args={[0.1, 2.5, 1]} position={[-2, 1.75, -1.9]} castShadow>
                  <meshStandardMaterial color={color} roughness={0.8} metalness={0.1} />
              </Box>

              {/* 12 Audience Chairs */}
              {[-1.5, -0.5, 0.5, 1.5].map((x) => (
                 <group key={`pitch-row-${x}`}>
                    {[0.5, 1.2, 1.9].map((z) => (
                         <Box key={`pitch-chair-${x}-${z}`} args={[0.4, 0.4, 0.4]} position={[x, 0.2, z]} castShadow receiveShadow>
                            <meshStandardMaterial color="#64748b" roughness={0.8} metalness={0.1} />
                         </Box>
                    ))}
                 </group>
             ))}

              {/* Pitcher & Audience */}
              <StaticNPC position={[1.2, 0.5, -0.1]} rotation={[0, 0, 0]} color="#0f172a" />
              <StaticNPC position={[-1.5, 0, 1.2]} rotation={[0, Math.PI, 0]} color="#334155" />
              <StaticNPC position={[0.5, 0, 1.9]} rotation={[0, Math.PI, 0]} color="#475569" />
           </group>
        )}

      </group>
    </group>
  );
}
