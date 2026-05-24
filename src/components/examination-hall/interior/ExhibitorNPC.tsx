'use client';

import { Box, Cylinder, Text, Html, Sphere } from '@react-three/drei';
import { useState, useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function ExhibitorNPC({ position = [0, 0, 0] }: { position?: [number, number, number] }) {
  const [showBubble, setShowBubble] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const bodyRef = useRef<THREE.Group>(null);

  // Random time offset so multiple NPCs don't breathe in perfect sync
  const timeOffset = useRef(Math.random() * 100).current;

  useEffect(() => {
    const timer = setTimeout(() => setShowBubble(true), 2000);
    const hideTimer = setTimeout(() => setShowBubble(false), 8000);
    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  useFrame(({ clock, invalidate }) => {
    if (!bodyRef.current) return;

    // Breathing animation (time-based — already frame-rate independent)
    const t = clock.elapsedTime;
    const breathing = Math.sin(t * 1.5 + timeOffset) * 0.01;
    bodyRef.current.scale.y = 1 + breathing;
    bodyRef.current.scale.x = 1 + breathing * 0.5;
    bodyRef.current.scale.z = 1 + breathing * 0.5;

    // Subtle weight sway
    const sway = Math.sin(t * 0.5 + timeOffset) * 0.02;
    if (groupRef.current) groupRef.current.rotation.z = sway;

    // Keep requesting frames so the breathing loop continues.
    // With frameloop="demand" this is required — without it the NPC freezes
    // once AnimatedEntrance stops calling invalidate.
    invalidate();
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Exhibitor Stance: Slightly turned toward visitor */}
      <group rotation={[0, -Math.PI / 8, 0]}>

        {/* Legs (Dark Trousers) */}
        <group position={[0, 0.45, 0]}>
          {/* Left Leg */}
          <Cylinder args={[0.08, 0.07, 0.9]} position={[-0.12, 0, 0]} castShadow>
            <meshStandardMaterial color="#1e293b" roughness={0.9} />
          </Cylinder>
          {/* Right Leg */}
          <Cylinder args={[0.08, 0.07, 0.9]} position={[0.12, 0, 0]} castShadow>
            <meshStandardMaterial color="#1e293b" roughness={0.9} />
          </Cylinder>
          {/* Shoes */}
          <Box args={[0.1, 0.05, 0.2]} position={[-0.12, -0.45, 0.05]} castShadow>
            <meshStandardMaterial color="#0f172a" roughness={0.3} />
          </Box>
          <Box args={[0.1, 0.05, 0.2]} position={[0.12, -0.45, 0.05]} castShadow>
            <meshStandardMaterial color="#0f172a" roughness={0.3} />
          </Box>
        </group>

        {/* Upper Body (Breathing Animated Group) */}
        <group ref={bodyRef} position={[0, 0.9, 0]}>
          {/* Torso (Suit Jacket) */}
          <Box args={[0.45, 0.65, 0.25]} position={[0, 0.325, 0]} castShadow>
            <meshStandardMaterial color="#0f172a" roughness={0.8} />
          </Box>

          {/* Inner Shirt & Tie */}
          <Box args={[0.15, 0.4, 0.02]} position={[0, 0.35, 0.13]} castShadow>
            <meshStandardMaterial color="#f8fafc" roughness={0.9} /> {/* White shirt */}
          </Box>
          <Box args={[0.04, 0.35, 0.03]} position={[0, 0.32, 0.135]} castShadow>
            <meshStandardMaterial color="#b91c1c" roughness={0.7} /> {/* Red tie */}
          </Box>

          {/* Arms (Resting on imaginary desk / crossed loosely) */}
          {/* Left Arm */}
          <group position={[-0.28, 0.55, 0]} rotation={[0, 0, 0.1]}>
            <Cylinder args={[0.06, 0.05, 0.6]} position={[0, -0.25, 0.1]} rotation={[0.4, 0, 0]} castShadow>
               <meshStandardMaterial color="#0f172a" roughness={0.8} />
            </Cylinder>
            {/* Hand */}
            <Sphere args={[0.05]} position={[0, -0.5, 0.25]} castShadow>
              <meshStandardMaterial color="#fcd34d" roughness={0.4} />
            </Sphere>
          </group>

          {/* Right Arm */}
          <group position={[0.28, 0.55, 0]} rotation={[0, 0, -0.1]}>
            <Cylinder args={[0.06, 0.05, 0.6]} position={[0, -0.25, 0.1]} rotation={[0.4, 0, 0]} castShadow>
               <meshStandardMaterial color="#0f172a" roughness={0.8} />
            </Cylinder>
            {/* Hand */}
            <Sphere args={[0.05]} position={[0, -0.5, 0.25]} castShadow>
              <meshStandardMaterial color="#fcd34d" roughness={0.4} />
            </Sphere>
          </group>

          {/* Neck */}
          <Cylinder args={[0.05, 0.06, 0.1]} position={[0, 0.68, 0]} castShadow>
            <meshStandardMaterial color="#fcd34d" roughness={0.4} />
          </Cylinder>

          {/* Head */}
          <group position={[0, 0.85, 0]}>
            <Box args={[0.22, 0.26, 0.22]} position={[0, 0, 0]} castShadow>
              <meshStandardMaterial color="#fcd34d" roughness={0.4} /> {/* Skin tone */}
            </Box>
            {/* Hair */}
            <Box args={[0.24, 0.08, 0.24]} position={[0, 0.15, -0.01]} castShadow>
              <meshStandardMaterial color="#1e293b" roughness={0.9} />
            </Box>
            <Box args={[0.24, 0.15, 0.08]} position={[0, 0.05, -0.09]} castShadow>
              <meshStandardMaterial color="#1e293b" roughness={0.9} />
            </Box>
          </group>
        </group>
      </group>

      {/* Speech Bubble */}
      {showBubble && (
        <Html position={[0.5, 2.1, 0]} center zIndexRange={[100, 0]}>
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="relative bg-white text-slate-900 px-4 py-2 rounded-2xl shadow-xl border-2 border-slate-900 font-medium text-sm whitespace-nowrap">
              Welcome to our premium booth!
              {/* Tail */}
              <div className="absolute -bottom-2 left-4 w-4 h-4 bg-white border-b-2 border-r-2 border-slate-900 transform rotate-45" />
            </div>
          </div>
        </Html>
      )}
    </group>
  );
}
