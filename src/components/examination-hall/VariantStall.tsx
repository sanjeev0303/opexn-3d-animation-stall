'use client';

/**
 * Five architecturally-distinct stall designs for exhibition halls.
 * Inspired by real exhibition booth aesthetics: corporate flat-top, rounded blue,
 * angular red/brand, open-frame timber, dark minimalist glass.
 *
 * All share the same prop interface as ModernStall for drop-in compatibility.
 * Use <VariantStall variant={1..5} ... />
 */

import { useState, useRef, useTransition } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Text, RoundedBox, Cylinder } from '@react-three/drei';
import * as THREE from 'three';
import { useExhibitionStore } from '@/store/useExhibitionStore';
import { StaticNPC } from './StaticNPC';

interface StallProps {
  id: string;
  name: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  variant?: 1 | 2 | 3 | 4 | 5;
}

function useStallLogic(id: string, position: [number, number, number]) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const { setSelectedBuilding } = useExhibitionStore();
  const [, startTransition] = useTransition();

  useFrame((_s, dt) => {
    if (!groupRef.current) return;
    const t = Math.min(dt, 0.05);
    const target = hovered ? 0.3 : 0;
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, target, 1 - Math.exp(-12 * t));
  });

  const handlers = {
    onPointerOver: (e: any) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; },
    onPointerOut:  (e: any) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'auto'; },
    onClick:       (e: any) => { e.stopPropagation(); startTransition(() => setSelectedBuilding(id, position)); },
  };

  return { hovered, groupRef, handlers };
}

// ─────────────────────────────────────────────────────────────────────────────
// Variant 1 — Corporate Flat-Top (Kirloskar style)
// White fascade, black top canopy, large back banner, product podium
// ─────────────────────────────────────────────────────────────────────────────
function StallV1({ id, name, position, rotation = [0, 0, 0] }: StallProps) {
  const { groupRef, handlers } = useStallLogic(id, position);
  return (
    <group position={position} rotation={rotation}>
      <group ref={groupRef} scale={[1.5, 1.5, 1.5]}>
        {/* Hitbox */}
        <mesh position={[0, 1.75, 0]} {...handlers}>
          <boxGeometry args={[4.4, 3.5, 4.4]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        {/* Base platform */}
        <RoundedBox args={[4.4, 0.12, 4.4]} radius={0.05} position={[0, 0.06, 0]} receiveShadow>
          <meshStandardMaterial color="#e2e8f0" roughness={0.9} />
        </RoundedBox>
        {/* Wide white back wall */}
        <Box args={[4.2, 3.5, 0.18]} position={[0, 1.87, -2.0]} castShadow>
          <meshStandardMaterial color="#f8fafc" roughness={0.15} />
        </Box>
        {/* Company banner on back wall */}
        <Box args={[3.6, 2.2, 0.04]} position={[0, 1.8, -1.9]}>
          <meshStandardMaterial color="#1e3a5f" />
        </Box>
        <Text position={[0, 2.4, -1.88]} fontSize={0.28} color="#ffffff" fontWeight="bold" anchorX="center">{name}</Text>
        <Text position={[0, 1.5, -1.88]} fontSize={0.18} color="#93c5fd" anchorX="center">{"Exhibition Stand"}</Text>
        {/* Side display boards */}
        <Box args={[0.08, 2.2, 1.4]} position={[-2.1, 1.4, -1.3]} castShadow>
          <meshStandardMaterial color="#1e293b" />
        </Box>
        <Box args={[0.04, 2.0, 1.2]} position={[-2.07, 1.4, -1.3]}>
          <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.6} />
        </Box>
        <Box args={[0.08, 2.2, 1.4]} position={[2.1, 1.4, -1.3]} castShadow>
          <meshStandardMaterial color="#1e293b" />
        </Box>
        <Box args={[0.04, 2.0, 1.2]} position={[2.07, 1.4, -1.3]}>
          <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.6} />
        </Box>
        {/* Wide black flat canopy */}
        <Box args={[4.5, 0.25, 3.6]} position={[0, 3.5, -0.4]} castShadow>
          <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.4} />
        </Box>
        {/* Fascia name plate */}
        <group position={[0, 3.5, 1.2]}>
          <Box args={[3.4, 0.55, 0.12]}>
            <meshStandardMaterial color="#0f172a" />
          </Box>
          <Text position={[0, 0, 0.08]} fontSize={0.24} color="#f8fafc" fontWeight="bold" anchorX="center">{name}</Text>
        </group>
        {/* Product podium */}
        <Cylinder args={[0.45, 0.55, 0.9, 16]} position={[0, 0.52, 0.6]} castShadow>
          <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.2} />
        </Cylinder>
        <Cylinder args={[0.4, 0.4, 0.08, 16]} position={[0, 0.98, 0.6]}>
          <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={1.2} />
        </Cylinder>
        {/* Staff */}
        <StaticNPC position={[-1.1, 0, 1.0]} rotation={[0, 0.4, 0]} color="#1e3a5f" scale={0.55} />
        {/* Floor carpet */}
        <Box args={[3.8, 0.02, 3.8]} position={[0, 0.13, 0]}>
          <meshStandardMaterial color="#1e40af" roughness={1} />
        </Box>
      </group>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Variant 2 — Blue Rounded Corner (Cavinare style)
// Cyan/blue curved fascia, large product display screens, clean white interior
// ─────────────────────────────────────────────────────────────────────────────
function StallV2({ id, name, position, rotation = [0, 0, 0] }: StallProps) {
  const { groupRef, handlers } = useStallLogic(id, position);
  return (
    <group position={position} rotation={rotation}>
      <group ref={groupRef} scale={[1.5, 1.5, 1.5]}>
        <mesh position={[0, 1.75, 0]} {...handlers}>
          <boxGeometry args={[4.4, 3.5, 4.4]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        {/* Platform */}
        <Box args={[4.4, 0.1, 4.4]} position={[0, 0.05, 0]} receiveShadow>
          <meshStandardMaterial color="#f0f9ff" roughness={0.9} />
        </Box>
        {/* White back wall with cyan rounded top */}
        <Box args={[4.2, 3.0, 0.2]} position={[0, 1.6, -1.95]} castShadow>
          <meshStandardMaterial color="#ffffff" roughness={0.15} />
        </Box>
        <RoundedBox args={[4.3, 0.8, 0.22]} radius={0.35} position={[0, 3.15, -1.93]} castShadow>
          <meshStandardMaterial color="#0ea5e9" roughness={0.2} />
        </RoundedBox>
        <Text position={[0, 3.15, -1.82]} fontSize={0.3} color="#ffffff" fontWeight="bold" anchorX="center">{name}</Text>
        {/* 3 display screens */}
        {[-1.2, 0, 1.2].map((x, i) => (
          <group key={i} position={[x, 1.6, -1.83]}>
            <Box args={[1.0, 1.5, 0.04]}><meshStandardMaterial color="#0c1a2e" /></Box>
            <Box args={[0.95, 1.44, 0.02]} position={[0, 0, 0.03]}>
              <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={0.8} />
            </Box>
          </group>
        ))}
        {/* Cyan corner columns */}
        {([-2.0, 2.0] as number[]).map((x, i) => (
          <group key={i}>
            <RoundedBox args={[0.3, 3.4, 0.3]} radius={0.15} position={[x, 1.8, -2.0]} castShadow>
              <meshStandardMaterial color="#0ea5e9" roughness={0.2} />
            </RoundedBox>
          </group>
        ))}
        {/* Curved top canopy */}
        <RoundedBox args={[4.6, 0.2, 3.2]} radius={0.08} position={[0, 3.5, -0.45]} castShadow>
          <meshStandardMaterial color="#0ea5e9" roughness={0.25} metalness={0.3} />
        </RoundedBox>
        {/* Reception desk */}
        <RoundedBox args={[2.0, 0.95, 0.65]} radius={0.12} position={[0, 0.57, 0.8]} castShadow>
          <meshStandardMaterial color="#f8fafc" roughness={0.2} />
        </RoundedBox>
        <Box args={[2.02, 0.06, 0.67]} position={[0, 0.85, 0.8]}>
          <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={1.5} />
        </Box>
        <StaticNPC position={[0, 0, 0.2]} rotation={[0, 0, 0]} color="#0284c7" scale={0.56} />
        <Box args={[4.0, 0.02, 3.8]} position={[0, 0.11, 0]}><meshStandardMaterial color="#e0f2fe" roughness={1} /></Box>
      </group>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Variant 3 — Bold Angular Brand (USHA red style)
// Strong red/orange brand color, angular stepped fascia, large LED panels
// ─────────────────────────────────────────────────────────────────────────────
function StallV3({ id, name, position, rotation = [0, 0, 0] }: StallProps) {
  const { groupRef, handlers } = useStallLogic(id, position);
  return (
    <group position={position} rotation={rotation}>
      <group ref={groupRef} scale={[1.5, 1.5, 1.5]}>
        <mesh position={[0, 1.75, 0]} {...handlers}>
          <boxGeometry args={[4.4, 3.5, 4.4]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        {/* Red brand base */}
        <Box args={[4.4, 0.12, 4.4]} position={[0, 0.06, 0]} receiveShadow>
          <meshStandardMaterial color="#dc2626" roughness={0.9} />
        </Box>
        {/* White interior floor */}
        <Box args={[4.0, 0.02, 4.0]} position={[0, 0.13, 0]}>
          <meshStandardMaterial color="#f8fafc" roughness={0.9} />
        </Box>
        {/* Main back wall — white */}
        <Box args={[4.2, 3.2, 0.2]} position={[0, 1.7, -2.0]} castShadow>
          <meshStandardMaterial color="#f1f5f9" roughness={0.2} />
        </Box>
        {/* Red angular stepped top */}
        <Box args={[4.3, 0.5, 0.22]} position={[0, 3.3, -1.95]} castShadow>
          <meshStandardMaterial color="#dc2626" roughness={0.3} />
        </Box>
        <Box args={[2.8, 0.4, 0.23]} position={[0, 3.75, -1.94]} castShadow>
          <meshStandardMaterial color="#b91c1c" roughness={0.3} />
        </Box>
        {/* Big LED display screen on back */}
        <Box args={[2.8, 1.9, 0.05]} position={[0.5, 1.8, -1.88]} castShadow>
          <meshStandardMaterial color="#0c0c0c" />
        </Box>
        <Box args={[2.7, 1.8, 0.03]} position={[0.5, 1.8, -1.85]}>
          <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.5} />
        </Box>
        {/* Brand name box left side */}
        <Box args={[1.0, 1.8, 0.05]} position={[-1.5, 1.8, -1.88]} castShadow>
          <meshStandardMaterial color="#dc2626" />
        </Box>
        <Text position={[-1.5, 2.0, -1.84]} fontSize={0.22} color="#ffffff" fontWeight="bold" anchorX="center">{name}</Text>
        {/* Canopy — angular with red accent strip */}
        <Box args={[4.5, 0.2, 3.4]} position={[0, 3.55, -0.4]} castShadow>
          <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.5} />
        </Box>
        <Box args={[4.52, 0.06, 3.42]} position={[0, 3.44, -0.4]}>
          <meshStandardMaterial color="#dc2626" emissive="#dc2626" emissiveIntensity={1.2} />
        </Box>
        {/* Front fascia bold name */}
        <group position={[0, 3.55, 1.4]}>
          <Box args={[2.5, 0.5, 0.1]}><meshStandardMaterial color="#dc2626" /></Box>
          <Text position={[0, 0, 0.06]} fontSize={0.26} color="#ffffff" fontWeight="bold" anchorX="center">{name}</Text>
        </group>
        {/* Angular demo counter */}
        <Box args={[2.2, 0.9, 0.7]} position={[0, 0.56, 0.8]} castShadow>
          <meshStandardMaterial color="#1e293b" roughness={0.3} />
        </Box>
        <Box args={[2.22, 0.06, 0.72]} position={[0, 0.82, 0.8]}>
          <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={1.5} />
        </Box>
        <StaticNPC position={[-1.0, 0, 1.0]} rotation={[0, 0.3, 0]} color="#dc2626" scale={0.55} />
      </group>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Variant 4 — Open Timber Frame (Warm organic / Scandinavian)
// Warm wood tones, open frame structure, fabric banners, plant decor
// ─────────────────────────────────────────────────────────────────────────────
function StallV4({ id, name, position, rotation = [0, 0, 0] }: StallProps) {
  const { groupRef, handlers } = useStallLogic(id, position);
  const woodColor = '#8b6343';
  const warmBeige = '#fef3c7';
  return (
    <group position={position} rotation={rotation}>
      <group ref={groupRef} scale={[1.5, 1.5, 1.5]}>
        <mesh position={[0, 1.75, 0]} {...handlers}>
          <boxGeometry args={[4.4, 3.5, 4.4]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        {/* Warm timber floor */}
        <Box args={[4.4, 0.1, 4.4]} position={[0, 0.05, 0]} receiveShadow>
          <meshStandardMaterial color={woodColor} roughness={0.85} />
        </Box>
        {/* Timber frame corner uprights */}
        {([-2.0, 2.0] as number[]).flatMap((x, xi) =>
          ([-2.0, 2.0] as number[]).map((z, zi) => (
            <Box key={`${xi}-${zi}`} args={[0.22, 3.6, 0.22]} position={[x, 1.9, z]} castShadow>
              <meshStandardMaterial color={woodColor} roughness={0.8} />
            </Box>
          ))
        )}
        {/* Top horizontal beams */}
        <Box args={[4.44, 0.2, 0.22]} position={[0, 3.7, -2.0]} castShadow>
          <meshStandardMaterial color={woodColor} roughness={0.8} />
        </Box>
        <Box args={[4.44, 0.2, 0.22]} position={[0, 3.7, 2.0]} castShadow>
          <meshStandardMaterial color={woodColor} roughness={0.8} />
        </Box>
        <Box args={[0.22, 0.2, 4.44]} position={[-2.0, 3.7, 0]} castShadow>
          <meshStandardMaterial color={woodColor} roughness={0.8} />
        </Box>
        <Box args={[0.22, 0.2, 4.44]} position={[2.0, 3.7, 0]} castShadow>
          <meshStandardMaterial color={woodColor} roughness={0.8} />
        </Box>
        {/* Fabric back banner */}
        <Box args={[3.5, 3.0, 0.05]} position={[0, 1.7, -1.87]} castShadow>
          <meshStandardMaterial color={warmBeige} roughness={0.9} />
        </Box>
        <Text position={[0, 2.4, -1.85]} fontSize={0.28} color="#78350f" fontWeight="bold" anchorX="center">{name}</Text>
        <Text position={[0, 1.9, -1.85]} fontSize={0.18} color="#92400e" anchorX="center">{"Experience ZoneSession 2026"}</Text>
        {/* Side fabric panels */}
        <Box args={[0.05, 2.5, 1.5]} position={[-1.88, 1.5, -0.8]} castShadow>
          <meshStandardMaterial color="#d97706" roughness={0.9} />
        </Box>
        <Box args={[0.05, 2.5, 1.5]} position={[1.88, 1.5, -0.8]} castShadow>
          <meshStandardMaterial color="#d97706" roughness={0.9} />
        </Box>
        {/* Wooden reception desk */}
        <RoundedBox args={[2.0, 1.0, 0.7]} radius={0.1} position={[0, 0.57, 0.7]} castShadow>
          <meshStandardMaterial color={woodColor} roughness={0.7} />
        </RoundedBox>
        {/* Mini plant pots */}
        {([-1.4, 1.4] as number[]).map((x, i) => (
          <group key={i} position={[x, 0.12, 1.6]}>
            <Cylinder args={[0.25, 0.18, 0.45, 12]} position={[0, 0.22, 0]} castShadow>
              <meshStandardMaterial color="#854d0e" roughness={0.9} />
            </Cylinder>
            <mesh position={[0, 0.55, 0]} castShadow>
              <sphereGeometry args={[0.3, 8, 8]} />
              <meshStandardMaterial color="#16a34a" roughness={1} />
            </mesh>
          </group>
        ))}
        <StaticNPC position={[0, 0, 0.1]} rotation={[0, 0, 0]} color="#78350f" scale={0.56} />
      </group>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Variant 5 — Dark Minimalist Glass (luxury / Dubai tech style)
// Matte black structure, floor-to-ceiling glass, neon accent lines, gold trim
// ─────────────────────────────────────────────────────────────────────────────
function StallV5({ id, name, position, rotation = [0, 0, 0] }: StallProps) {
  const { groupRef, handlers } = useStallLogic(id, position);
  return (
    <group position={position} rotation={rotation}>
      <group ref={groupRef} scale={[1.5, 1.5, 1.5]}>
        <mesh position={[0, 1.75, 0]} {...handlers}>
          <boxGeometry args={[4.4, 3.5, 4.4]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        {/* Dark marble-look base */}
        <Box args={[4.4, 0.14, 4.4]} position={[0, 0.07, 0]} receiveShadow>
          <meshStandardMaterial color="#0c0a09" roughness={0.05} metalness={0.5} />
        </Box>
        {/* Gold perimeter edge */}
        <Box args={[4.45, 0.04, 4.45]} position={[0, 0.02, 0]}>
          <meshStandardMaterial color="#ca8a04" emissive="#ca8a04" emissiveIntensity={1.5} />
        </Box>
        {/* Black glass back wall */}
        <Box args={[4.2, 3.6, 0.15]} position={[0, 1.9, -2.0]} castShadow>
          <meshStandardMaterial color="#0c0a09" roughness={0.05} metalness={0.8} />
        </Box>
        {/* Gold vertical accent lines on back */}
        {[-1.2, 0, 1.2].map((x, i) => (
          <Box key={i} args={[0.04, 3.6, 0.06]} position={[x, 1.9, -1.93]}>
            <meshStandardMaterial color="#ca8a04" emissive="#ca8a04" emissiveIntensity={2} />
          </Box>
        ))}
        {/* Large LED display */}
        <Box args={[3.0, 2.0, 0.06]} position={[0, 1.8, -1.91]}>
          <meshStandardMaterial color="#020617" />
        </Box>
        <Box args={[2.9, 1.9, 0.04]} position={[0, 1.8, -1.88]}>
          <meshStandardMaterial color="#eab308" emissive="#eab308" emissiveIntensity={0.4} transparent opacity={0.9} />
        </Box>
        <Text position={[0, 2.1, -1.87]} fontSize={0.26} color="#ffffff" fontWeight="bold" anchorX="center">{name}</Text>
        {/* Floor-to-ceiling glass side panels */}
        <Box args={[0.06, 3.4, 2.8]} position={[-2.0, 1.8, -0.6]} castShadow>
          <meshStandardMaterial color="#e0f2fe" transparent opacity={0.12} roughness={0.01} metalness={0.95} />
        </Box>
        <Box args={[0.06, 3.4, 2.8]} position={[2.0, 1.8, -0.6]} castShadow>
          <meshStandardMaterial color="#e0f2fe" transparent opacity={0.12} roughness={0.01} metalness={0.95} />
        </Box>
        {/* Metallic canopy with gold edge */}
        <Box args={[4.4, 0.18, 3.2]} position={[0, 3.65, -0.45]} castShadow>
          <meshStandardMaterial color="#0c0a09" roughness={0.1} metalness={0.9} />
        </Box>
        <Box args={[4.42, 0.04, 3.22]} position={[0, 3.56, -0.45]}>
          <meshStandardMaterial color="#ca8a04" emissive="#ca8a04" emissiveIntensity={2} />
        </Box>
        {/* Gold fascia name */}
        <group position={[0, 3.65, 1.1]}>
          <Box args={[3.0, 0.5, 0.12]}>
            <meshStandardMaterial color="#0c0a09" metalness={0.8} />
          </Box>
          <Text position={[0, 0, 0.08]} fontSize={0.22} color="#ca8a04" fontWeight="bold" anchorX="center">{name}</Text>
        </group>
        {/* Sleek marble reception desk */}
        <RoundedBox args={[1.8, 1.0, 0.6]} radius={0.06} position={[0, 0.6, 0.8]} castShadow>
          <meshStandardMaterial color="#1c1917" roughness={0.05} metalness={0.6} />
        </RoundedBox>
        <Box args={[1.82, 0.04, 0.62]} position={[0, 0.96, 0.8]}>
          <meshStandardMaterial color="#ca8a04" emissive="#ca8a04" emissiveIntensity={1.5} />
        </Box>
        {/* Point light for drama */}
        <pointLight position={[0, 3.2, 0]} color="#fcd34d" intensity={1.5} distance={8} />
        <StaticNPC position={[0.8, 0, 0.3]} rotation={[0, -0.5, 0]} color="#0c0a09" scale={0.56} />
        <Box args={[3.8, 0.02, 3.6]} position={[0, 0.15, 0]}>
          <meshStandardMaterial color="#111827" roughness={0.05} metalness={0.7} />
        </Box>
      </group>
    </group>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Dispatcher — pick variant by number
// ─────────────────────────────────────────────────────────────────────────────
export function VariantStall({ variant = 1, ...props }: StallProps) {
  switch (variant) {
    case 1: return <StallV1 {...props} />;
    case 2: return <StallV2 {...props} />;
    case 3: return <StallV3 {...props} />;
    case 4: return <StallV4 {...props} />;
    case 5: return <StallV5 {...props} />;
    default: return <StallV1 {...props} />;
  }
}
