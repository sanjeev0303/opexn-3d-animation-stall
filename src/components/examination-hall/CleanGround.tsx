'use client';

import { Box, RoundedBox } from '@react-three/drei';

export function CleanGround() {
  return (
    <group>
      {/* Clean Modern Floor — sleek dark glossy or elegant grey */}
      <Box
        args={[160, 0.5, 160]}
        position={[0, -0.25, 0]}
        receiveShadow
        castShadow={false}
      >
        <meshStandardMaterial
          color="#1e1e24"
          roughness={1}
          metalness={0}
        />
      </Box>

      {/* Modern Grid/Tile lines or subtle path indicators instead of red carpet */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[160, 160]} />
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.03}
          wireframe
        />
      </mesh>
    </group>
  );
}
