'use client';

import { Box, Cylinder, Text } from '@react-three/drei';
import { useState } from 'react';

export function ProductDisplay({ position = [0, 0, 0], count = 4 }: { position?: [number, number, number], count?: number }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (count === 0) {
    return (
      <group position={position}>
        <Box args={[1.5, 2, 0.1]} position={[0, 1, 0]} castShadow>
          <meshStandardMaterial color="#334155" />
        </Box>
        <Text position={[0, 1, 0.06]} fontSize={0.15} color="white">
          Products Coming Soon
        </Text>
      </group>
    );
  }

  if (count <= 2) {
    // Cylindrical Podium
    return (
      <group position={position}>
        <Cylinder args={[0.4, 0.4, 1.2]} position={[0, 0.6, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#e2e8f0" metalness={0.5} roughness={0.2} />
        </Cylinder>
        {/* Product Mock */}
        <Box
          args={[0.3, 0.3, 0.3]}
          position={[0, 1.35, 0]}
          castShadow
          scale={hoveredIdx === 0 ? 1.05 : 1}
          onPointerOver={() => setHoveredIdx(0)}
          onPointerOut={() => setHoveredIdx(null)}
        >
          <meshStandardMaterial color="#3b82f6" emissive={hoveredIdx === 0 ? "#3b82f6" : "#000000"} emissiveIntensity={0.2} />
        </Box>
        {/* Spotlight */}
        <spotLight position={[0, 3, 0]} angle={0.3} penumbra={0.5} intensity={2} castShadow />
      </group>
    );
  }

  // Vertical Shelf (3+ products)
  return (
    <group position={position}>
      {/* Shelf Frame */}
      <Box args={[1.2, 2.4, 0.4]} position={[0, 1.2, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#1e293b" />
      </Box>

      {/* Shelves & Products */}
      {[0.6, 1.2, 1.8].map((y, i) => (
        <group key={i} position={[0, y, 0.1]}>
          {/* Shelf Board */}
          <Box args={[1.1, 0.05, 0.3]} position={[0, 0, 0]} receiveShadow>
            <meshStandardMaterial color="#e2e8f0" />
          </Box>
          {/* Product */}
          <Box
            args={[0.2, 0.2, 0.2]}
            position={[0, 0.15, 0]}
            castShadow
            scale={hoveredIdx === i ? 1.05 : 1}
            onPointerOver={(e) => { e.stopPropagation(); setHoveredIdx(i); document.body.style.cursor = 'pointer'; }}
            onPointerOut={(e) => { e.stopPropagation(); setHoveredIdx(null); document.body.style.cursor = 'auto'; }}
          >
            <meshStandardMaterial color="#10b981" emissive={hoveredIdx === i ? "#10b981" : "#000000"} emissiveIntensity={0.2} />
          </Box>
          {/* Mini Spotlight */}
          <pointLight position={[0, 0.4, 0.1]} intensity={0.5} distance={1} />
        </group>
      ))}
    </group>
  );
}
