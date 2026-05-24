'use client';

import { Text, Billboard, RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

interface FloatingLabelProps {
  text: string;
  position: [number, number, number];
  color?: string;
}

export function FloatingLabel({ text, position, color = '#ffffff' }: FloatingLabelProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Subtle floating animation
      groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <Billboard position={position} ref={groupRef}>
      <RoundedBox args={[text.length * 0.3 + 0.5, 0.8, 0.1]} radius={0.2} smoothness={4} position={[0, 0, -0.06]}>
        <meshStandardMaterial color="#1e293b" opacity={0.8} transparent />
      </RoundedBox>
      <Text
        fontSize={0.4}
        color={color}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.02}
        outlineColor="#000000"
      >
        {text}
      </Text>
    </Billboard>
  );
}
