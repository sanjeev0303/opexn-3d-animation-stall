'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import {
  PerspectiveCamera,
  OrbitControls,
  AdaptiveDpr,
  AdaptiveEvents,
  Preload,
  Text,
  useVideoTexture,
  useTexture,
  Environment,
  RoundedBox,
  MeshReflectorMaterial,
  Grid,
} from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { Suspense, useRef, useMemo } from 'react';
import * as THREE from 'three';

// ── Background Video Screen (Maximized Dubai Scale) ──
function CenterVideoScreen() {
  let content;
  try {
    const texture = useVideoTexture("/videos/inaguration_2.mp4", {
      start: true,
      autoplay: true,
      muted: true,
      loop: true,
    });
    content = <meshBasicMaterial map={texture} toneMapped={false} />;
  } catch (e) {
    content = <meshStandardMaterial color="#000" metalness={0.9} roughness={0.1} />;
  }

  // Absolute maximum size to dominate the back wall
  return (
    <group position={[0, 53, -70]}>
      {/* Outer Glow Frame (Premium Gold) */}
      <mesh position={[0, 0, -1]}>
        <boxGeometry args={[204, 94, 2]} />
        <meshStandardMaterial color="#b45309" metalness={0.8} roughness={0.2} toneMapped={false} emissive="#d97706" emissiveIntensity={0.5} />
      </mesh>
      {/* Black Bezel */}
      <mesh>
        <boxGeometry args={[202, 92, 2]} />
        <meshStandardMaterial color="#020617" roughness={0.1} metalness={0.9} />
      </mesh>
      {/* Screen Surface */}
      <mesh position={[0, 0, 1.1]}>
        <planeGeometry args={[200, 90]} />
        <Suspense fallback={<meshBasicMaterial color="#020617" />}>
          {content}
        </Suspense>
      </mesh>
    </group>
  );
}

// ── Premium Acoustic Background Wall ──
function BackgroundWall() {
  return (
    <group position={[0, 45, -75]}>
      {/* Main Back Wall Base */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[450, 150, 2]} />
        <meshStandardMaterial color="#0f172a" roughness={0.9} />
      </mesh>

      {/* Decorative Vertical Acoustic Slats */}
      {Array.from({ length: 40 }).map((_, i) => (
        <mesh key={`slat-left-${i}`} position={[-215 + i * 5, 0, 1]}>
          <boxGeometry args={[1.5, 140, 2]} />
          <meshStandardMaterial color="#334155" roughness={0.7} metalness={0.2} />
        </mesh>
      ))}
      {Array.from({ length: 40 }).map((_, i) => (
        <mesh key={`slat-right-${i}`} position={[215 - i * 5, 0, 1]}>
          <boxGeometry args={[1.5, 140, 2]} />
          <meshStandardMaterial color="#334155" roughness={0.7} metalness={0.2} />
        </mesh>
      ))}

      {/* Ambient Neon Wall Washers (Top & Bottom) */}
      <mesh position={[0, 70, 0.5]}>
        <boxGeometry args={[450, 1, 4]} />
        <meshBasicMaterial color="#eab308" toneMapped={false} />
      </mesh>
      <mesh position={[0, -70, 0.5]}>
        <boxGeometry args={[450, 1, 4]} />
        <meshBasicMaterial color="#eab308" toneMapped={false} />
      </mesh>

      {/* Side Wall Angles to enclose the room slightly */}
      <mesh position={[-200, 0, 60]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[150, 150, 2]} />
        <meshStandardMaterial color="#020617" roughness={0.8} />
      </mesh>
      <mesh position={[200, 0, 60]} rotation={[0, -Math.PI / 4, 0]}>
        <boxGeometry args={[150, 150, 2]} />
        <meshStandardMaterial color="#020617" roughness={0.8} />
      </mesh>

      {/* Dramatic Uplighting on the Wall */}
      <spotLight position={[-150, -60, 10]} angle={0.6} penumbra={0.5} intensity={4} color="#eab308" distance={200} />
      <spotLight position={[-75, -60, 10]} angle={0.6} penumbra={0.5} intensity={4} color="#eab308" distance={200} />
      <spotLight position={[75, -60, 10]} angle={0.6} penumbra={0.5} intensity={4} color="#eab308" distance={200} />
      <spotLight position={[150, -60, 10]} angle={0.6} penumbra={0.5} intensity={4} color="#eab308" distance={200} />
    </group>
  );
}

// ── Lists of Individual Logos ──
const SPONSOR_LOGOS = [
  "/logos/sponsors/amazon.png",
  "/logos/sponsors/apple.png",
  "/logos/sponsors/google.png",
  "/logos/sponsors/ibm.png",
  "/logos/sponsors/meta.png",
  "/logos/sponsors/microsoft.png",
  "/logos/sponsors/netflix.png",
  "/logos/sponsors/sales_force.png",
  "/logos/sponsors/spotify.png"
];

const PARTNER_LOGOS = [
  "/logos/partners/hash.png",
  "/logos/partners/hp.png",
  "/logos/partners/linkedin.png",
  "/logos/partners/nvidia.png",
  "/logos/partners/samsung.png",
  "/logos/partners/slack.png",
  "/logos/partners/twitter.png",
  "/logos/partners/x.png"
];

// ── Left and Right Sponsor/Partner Hanging Cloth Flags (Actual Logos) ──
function HangingFlag({ position, title, texturePaths }: { position: [number, number, number]; title: string; texturePaths: string[] }) {
  // Load the actual sponsor/partner logo grids as an array natively supporting Suspense
  const logoTextures = useTexture(texturePaths);

  logoTextures.forEach(t => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.minFilter = THREE.LinearFilter;
  });

  return (
    <group position={position}>
      {/* Ceiling Mount / Rigging */}
      <mesh position={[0, 95, 0]}>
        <cylinderGeometry args={[1, 1, 10]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 90, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 10]} />
        <meshStandardMaterial color="#94a3b8" metalness={1} roughness={0} />
      </mesh>

      {/* Flag Support Rod */}
      <mesh position={[0, 85, 0]} rotation={[0, 0, Math.PI/2]}>
        <cylinderGeometry args={[0.6, 0.6, 26]} />
        <meshStandardMaterial color="#eab308" metalness={0.8} roughness={0.2} /> {/* Gold rod */}
      </mesh>

      {/* The Hanging Cloth (Fixed orientation, perfect visibility, taller to fit everything) */}
      <group position={[0, 85, 0]}>
        {/* Cloth Mesh */}
        <mesh position={[0, -55, 0]}>
          <planeGeometry args={[22, 110]} />
          {/* Dimmed background material to ensure it's not too bright and logos pop */}
          <meshBasicMaterial color="#0f172a" side={THREE.DoubleSide} />
        </mesh>

        {/* Top Title Overlay */}
        <group position={[0, -8, 0.2]}>
          <mesh>
            <planeGeometry args={[20, 5]} />
            <meshBasicMaterial color="#0f172a" opacity={0.8} transparent />
          </mesh>
          <Text position={[0, 0, 0.1]} fontSize={3} color="#eab308" fontWeight="bold" letterSpacing={0.2}>
            {title}
          </Text>
        </group>

        {/* Render each distinct logo vertically stacked perfectly */}
        {logoTextures.map((tex, idx) => {
          const startY = -20;
          const endY = -105;
          const spacing = (startY - endY) / Math.max(1, logoTextures.length - 1);
          const yPos = startY - idx * spacing;

          let w = 16;
          let h = 16;
          if (tex.image) {
            const img = tex.image as any;
            const aspect = img.width / img.height;
            h = 16 / aspect;
            if (h > 9) {
              h = 9;
              w = 9 * aspect;
            }
          }

          return (
            <mesh key={idx} position={[0, yPos, 0.1]}>
              <planeGeometry args={[w, h]} />
              <meshBasicMaterial map={tex} transparent />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

// ── Modern Sleek Stage (Dubai Premium Style) ──
function Stage() {
  return (
    <group position={[0, 0, -40]}>
      {/* Main Luxury Platform */}
      <mesh position={[0, 2, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <cylinderGeometry args={[120, 120, 4, 128, 1, false, 0, Math.PI]} />
        <meshStandardMaterial color="#020617" metalness={0.9} roughness={0.05} />
      </mesh>

      {/* Glossy Reflective Floor Area on Stage */}
      <mesh position={[0, 4.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[118, 128, 0, Math.PI]} />
        <MeshReflectorMaterial
          blur={[300, 100]}
          resolution={1024}
          mixBlur={1}
          mixStrength={50}
          roughness={0.2}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#0f172a"
          metalness={0.5}
          mirror={1}
        />
      </mesh>

      {/* Stage Gold Neon Edge */}
      <mesh position={[0, 4, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <cylinderGeometry args={[120.2, 120.2, 0.3, 128, 1, false, 0, Math.PI]} />
        <meshBasicMaterial color="#eab308" toneMapped={false} /> {/* Gold neon */}
      </mesh>

    </group>
  );
}

// ── Sitting NPC ──
function SeatedNPC({ seed }: { seed: number }) {
  // Randomize colors slightly based on seed
  const shirtColors = ["#1e293b", "#334155", "#0f172a", "#1e1b4b", "#450a0a", "#14532d", "#082f49"];
  const color = shirtColors[seed % shirtColors.length];

  return (
    <group position={[0, 4.5, -0.5]}>
      {/* Torso */}
      <mesh position={[0, 2, 0]} castShadow>
        <capsuleGeometry args={[1.5, 2.5, 4, 8]} />
        <meshStandardMaterial color={color} roughness={0.8} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 5, 0]} castShadow>
        <sphereGeometry args={[1.2, 16, 16]} />
        <meshStandardMaterial color="#fca5a5" roughness={0.4} /> {/* Abstract skin tone */}
      </mesh>
    </group>
  );
}

// ── Highly Detailed Chair Component ──
function Chair({ position, rotation, hasNPC, npcSeed }: { position: [number, number, number], rotation: [number, number, number], hasNPC: boolean, npcSeed: number }) {
  return (
    <group position={position} rotation={rotation}>
      {/* Base Cylinder */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <cylinderGeometry args={[0.5, 1.5, 3, 16]} />
        <meshStandardMaterial color="#1e293b" metalness={0.8} />
      </mesh>
      {/* Seat Cushion */}
      <mesh position={[0, 3.2, 0]} castShadow>
        <boxGeometry args={[4.5, 0.8, 5]} />
        <meshStandardMaterial color="#0f172a" roughness={0.7} /> {/* Sleek dark grey/blue fabric */}
      </mesh>
      {/* Backrest Cushion */}
      <mesh position={[0, 5.5, -2.2]} rotation={[0.1, 0, 0]} castShadow>
        <boxGeometry args={[4.5, 4.5, 0.8]} />
        <meshStandardMaterial color="#0f172a" roughness={0.7} />
      </mesh>

      {/* Mount an NPC if configured */}
      {hasNPC && <SeatedNPC seed={npcSeed} />}
    </group>
  );
}

// ── Auditorium Audience Seating (Stepped) ──
function AuditoriumSeating() {
  const { chairs, steps } = useMemo(() => {
    const chairElements = [];
    const stepElements = [];

    const rows = 10;
    const startRadius = 60; // Distance from center
    const rowSpacing = 9;
    const stepHeight = 3;

    let totalSeats = 0;

    for (let r = 0; r < rows; r++) {
      const radius = startRadius + r * rowSpacing;
      const arcAngle = Math.PI / 1.4; // Spread angle of the audience
      const arcStart = -arcAngle / 2;
      const elevation = r * stepHeight;

      const cols = 18 + Math.floor(r * 2);
      const angleStep = arcAngle / (cols - 1);

      // Add Step Geometry for this row
      stepElements.push(
        <group key={`step-${r}`} position={[0, elevation, 0]}>
           {/* Tread */}
          <mesh position={[0, 0, 0]} receiveShadow>
             <ringGeometry args={[radius - rowSpacing/2, radius + rowSpacing/2, 64, 1, Math.PI/2 - arcAngle/2, arcAngle]} />
             <meshStandardMaterial color="#0f172a" roughness={0.9} side={THREE.DoubleSide}/>
          </mesh>
          {/* Riser (Vertical part) */}
          {r > 0 && (
            <mesh position={[0, -stepHeight/2, 0]} receiveShadow>
               <cylinderGeometry args={[radius - rowSpacing/2, radius - rowSpacing/2, stepHeight, 64, 1, true, Math.PI/2 - arcAngle/2, arcAngle]} />
               <meshStandardMaterial color="#020617" roughness={0.8}/>
            </mesh>
          )}
          {/* Glowing front edge */}
          <mesh position={[0, 0.1, 0]}>
             <cylinderGeometry args={[radius - rowSpacing/2, radius - rowSpacing/2, 0.2, 64, 1, true, Math.PI/2 - arcAngle/2, arcAngle]} />
             <meshBasicMaterial color="#0369a1" toneMapped={false} />
          </mesh>
        </group>
      );

      // Add Chairs for this row
      for (let c = 0; c < cols; c++) {
        // Skip middle aisle and side aisles
        if (cols % 2 === 0 && (c === cols/2 - 1 || c === cols/2)) continue;
        if (cols % 2 !== 0 && c === Math.floor(cols/2)) continue;
        if (c < 2 || c > cols - 3) continue; // Leave small side aisles

        const currentAngle = arcStart + c * angleStep;

        // Convert polar to cartesian
        const x = Math.sin(currentAngle) * radius;
        const z = Math.cos(currentAngle) * radius;

        // Rotate chairs towards origin (stage center)
        const rotationY = currentAngle + Math.PI;

        totalSeats++;
        // 70% chance a seat is occupied
        const hasNPC = (Math.sin(totalSeats * 13.57) > -0.4);

        chairElements.push(
          <Chair
            key={`chair-${r}-${c}`}
            position={[x, elevation, z]}
            rotation={[0, rotationY, 0]}
            hasNPC={hasNPC}
            npcSeed={totalSeats}
          />
        );
      }
    }

    return { chairs: chairElements, steps: stepElements };
  }, []);

  return (
    <group position={[0, 0, -20]}>
      {/* Rotate ring geometry so it faces correctly */}
      <group rotation={[-Math.PI/2, 0, Math.PI]}>
        {steps}
      </group>
      {chairs}
    </group>
  );
}

export default function SeminarCanvas() {
  return (
    <Canvas
      shadows="soft"
      dpr={[1, 1.5]}
      camera={{ position: [0, 60, 160], fov: 45 }}
      gl={{
        precision: 'mediump',
        powerPreference: 'high-performance',
        antialias: true,
        outputColorSpace: THREE.SRGBColorSpace,
        toneMapping: THREE.ACESFilmicToneMapping,
      }}
    >
      <AdaptiveDpr pixelated />
      <AdaptiveEvents />

      <Suspense fallback={null}>
        {/* Environment map for realistic reflections */}
        <Environment preset="night" environmentIntensity={0.5} blur={0.8} />

        {/* Locked Camera Controls for an epic, massive scale view */}
        <OrbitControls
          makeDefault
          enableZoom={false}
          enablePan={false}
          enableRotate={true}
          minAzimuthAngle={-0.15}
          maxAzimuthAngle={0.15}
          minPolarAngle={Math.PI / 2.5}
          maxPolarAngle={Math.PI / 2 - 0.05}
          enableDamping={true}
          dampingFactor={0.05}
          target={[0, 40, -50]}
        />

        {/* Ambient and Stage Lighting */}
        <ambientLight intensity={0.3} />

        {/* Main Stage Spotlight (White/Blue tint) */}
        <spotLight
          position={[0, 150, 50]}
          angle={Math.PI / 4}
          penumbra={0.5}
          intensity={8}
          distance={350}
          color="#e0f2fe"
          castShadow
          shadow-mapSize={[2048, 2048]}
        />

        {/* Post Processing */}
        <EffectComposer enableNormalPass={false}>
          <Bloom luminanceThreshold={0.5} mipmapBlur intensity={1.5} radius={0.8} />
        </EffectComposer>

        {/* Premium Base Architecture Floor (Matches Background Wall) */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, -0.1, 0]}>
          <planeGeometry args={[600, 600]} />
          <MeshReflectorMaterial
            blur={[400, 100]}
            resolution={1024}
            mixBlur={1}
            mixStrength={50}
            roughness={0.15}
            depthScale={1}
            minDepthThreshold={0.4}
            maxDepthThreshold={1.4}
            color="#0f172a"
            metalness={0.4}
            mirror={0.8}
          />
        </mesh>

        {/* Decorative Dubai-style Architectural Floor Grid */}
        <Grid
          position={[0, -0.05, 0]}
          args={[600, 600]}
          cellSize={10}
          cellThickness={0.5}
          cellColor="#334155"
          sectionSize={50}
          sectionThickness={1.5}
          sectionColor="#eab308"
          fadeDistance={300}
          infiniteGrid
        />

        {/* Scene Components */}
        <BackgroundWall />
        <Stage />
        <CenterVideoScreen />

        {/* Massive Hanging Flags placed wide beside the gigantic screen, shifted slightly upwards to accommodate extra height */}
        <HangingFlag title="SPONSORS" texturePaths={SPONSOR_LOGOS} position={[-125, 30, -55]} />
        <HangingFlag title="PARTNERS" texturePaths={PARTNER_LOGOS} position={[125, 30, -55]} />

        <AuditoriumSeating />

        <Preload all />
      </Suspense>
    </Canvas>
  );
}
