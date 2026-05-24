'use client';

import { useGLTF } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

interface SplineModelProps {
  url: string;
  position?: [number, number, number];
  scale?: number;
  rotation?: [number, number, number];
}

/**
 * Example component for loading Spline exports (GLTF/GLB)
 * Usage: <SplineModel url="/assets/tree.glb" position={[0, 0, 0]} scale={1} />
 */
export function SplineModel({ url, position = [0, 0, 0], scale = 1, rotation = [0, 0, 0] }: SplineModelProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Load the GLTF model
  // Note: In a real app, you'd want to preload this or handle loading states
  const { scene } = useGLTF(url);

  // Clone the scene if you plan to use multiple instances of the same model
  const clonedScene = scene.clone();

  // Ensure all meshes in the loaded model cast and receive shadows
  clonedScene.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = true;
      child.receiveShadow = true;

      // Optional: Tweak materials if needed
      // if (child.material instanceof THREE.MeshStandardMaterial) {
      //   child.material.roughness = 0.8;
      // }
    }
  });

  return (
    <group ref={groupRef} position={position} scale={scale} rotation={rotation}>
      <primitive object={clonedScene} />
    </group>
  );
}

// Preload example (uncomment and use actual URL in production)
// useGLTF.preload('/assets/tree.glb');
