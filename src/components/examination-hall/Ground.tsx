'use client';

import { Box } from '@react-three/drei';

export function Ground() {
  return (
    <group>
      {/* Main Floor — compact blue exhibition carpet (120 × 120) */}
      <Box
        args={[120, 0.5, 120]}
        position={[0, -0.25, 0]}
        receiveShadow
        castShadow={false}
      >
        <meshStandardMaterial
          color="#143D8D"
          roughness={0.75}
          metalness={0}
        />
      </Box>

      {/* Walking pathways — two perpendicular cross-lanes at ±20 */}
      {[-20, 20].map((pos) => (
        <group key={`carpet-${pos}`}>
          {/* Horizontal lane */}
          <Box args={[110, 0.02, 6]} position={[0, 0.01, pos]} receiveShadow>
            <meshStandardMaterial color="#D62828" roughness={0.8} metalness={0.1} />
          </Box>
          <Box args={[110, 0.015, 6.2]} position={[0, 0.005, pos]} receiveShadow>
            <meshStandardMaterial color="#9b1c1c" roughness={0.9} metalness={0.1} />
          </Box>
          {/* Vertical lane */}
          <Box args={[6, 0.02, 110]} position={[pos, 0.01, 0]} receiveShadow>
            <meshStandardMaterial color="#D62828" roughness={0.8} metalness={0.1} />
          </Box>
          <Box args={[6.2, 0.015, 110]} position={[pos, 0.005, 0]} receiveShadow>
            <meshStandardMaterial color="#9b1c1c" roughness={0.9} metalness={0.1} />
          </Box>
        </group>
      ))}
    </group>
  );
}
