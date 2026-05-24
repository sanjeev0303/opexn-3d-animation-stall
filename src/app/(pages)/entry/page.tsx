"use client";

import React, { useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, Text, useCursor, PerspectiveCamera, OrbitControls, MeshReflectorMaterial, useTexture, useVideoTexture } from "@react-three/drei";
import * as THREE from "three";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

function Receptionist({ clickedEnter, onGreeted }: { clickedEnter: boolean; onGreeted: () => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftHandRef = useRef<THREE.Mesh>(null);
  const rightHandRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    setTimeout(() => {
      onGreeted();
    }, 2000);
  }, [onGreeted]);

  useFrame((state) => {
    if (groupRef.current && !clickedEnter) {
      groupRef.current.position.y = 0.5 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
    if (headRef.current && !clickedEnter) {
      headRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.2;
      headRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
    if (rightHandRef.current && leftHandRef.current && !clickedEnter) {
      rightHandRef.current.position.y = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.05;
      leftHandRef.current.position.y = 1 + Math.cos(state.clock.elapsedTime * 3.5) * 0.05;
    }
  });

  return (
    <group ref={groupRef} position={[-2.5, 0.5, 9]}>
      {/* Hovering Guide Base Ring / Shadow projector */}
      <mesh position={[0, -0.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.3, 0.02, 16, 32]} />
        <meshBasicMaterial color="#38bdf8" />
      </mesh>

      {/* Head Assembly */}
      <group ref={headRef} position={[0, 1.7, 0]}>
        {/* Main Helm/Skull */}
        <mesh>
          <sphereGeometry args={[0.35, 32, 32]} />
          <meshPhysicalMaterial color="#ffffff" metalness={0.6} roughness={0.1} clearcoat={1} />
        </mesh>
        {/* Face Visor (Glossy Black screen) */}
        <mesh position={[0, 0, 0.12]}>
          <sphereGeometry args={[0.3, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2.5]} />
          <meshPhysicalMaterial color="#0f172a" metalness={0.9} roughness={0.0} clearcoat={1} />
        </mesh>
        {/* Glowing Eye/Scanner bar */}
        <mesh position={[0, 0.1, 0.4]}>
          <planeGeometry args={[0.3, 0.05]} />
          <meshBasicMaterial color="#0ea5e9" />
        </mesh>
      </group>

      {/* Sleek Tapered Floating Body */}
      <mesh position={[0, 0.8, 0]}>
        {/* Tapered from wide shoulders down to a point */}
        <cylinderGeometry args={[0.35, 0.05, 1.4, 32]} />
        <meshPhysicalMaterial color="#e2e8f0" metalness={0.8} roughness={0.2} clearcoat={1} />
      </mesh>

      {/* Torso Glowing Accent Ring */}
      <mesh position={[0, 1.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.36, 0.02, 16, 32]} />
        <meshBasicMaterial color="#f97316" />
      </mesh>

      {/* Detached Floating Hands */}
      <mesh ref={rightHandRef} position={[0.5, 1, 0.2]} rotation={[0, 0, Math.PI / 8]}>
        <capsuleGeometry args={[0.08, 0.3, 4, 16]} />
        <meshPhysicalMaterial color="#ffffff" metalness={0.5} roughness={0.1} clearcoat={1} />
      </mesh>
      <mesh ref={leftHandRef} position={[-0.5, 1, 0.2]} rotation={[0, 0, -Math.PI / 8]}>
        <capsuleGeometry args={[0.08, 0.3, 4, 16]} />
        <meshPhysicalMaterial color="#ffffff" metalness={0.5} roughness={0.1} clearcoat={1} />
      </mesh>

      {/* Holographic Glowing Clipboard/Tablet being held */}
      <mesh position={[0, 0.9, 0.4]} rotation={[-Math.PI / 6, 0, 0]}>
        <boxGeometry args={[0.6, 0.4, 0.02]} />
        <meshPhysicalMaterial color="#0ea5e9" transmission={0.9} opacity={0.7} transparent roughness={0.1} />
      </mesh>

      {/* Cyber/Holo bubble greeting */}
      {!clickedEnter && (
        <Html position={[1.5, 2.8, 0]} center>
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="p-4 bg-slate-900/80 backdrop-blur-md text-white border border-cyan-500/50 rounded-2xl shadow-[0_0_20px_rgba(14,165,233,0.5)] w-64 text-center text-sm md:text-base font-bold relative"
          >
            Namaste! Welcome to the modern OPEXN virtual exhibition.
            <div className="absolute -bottom-2 left-6 w-4 h-4 bg-slate-900/80 border-b border-r border-cyan-500/50 transform rotate-45"></div>
          </motion.div>
        </Html>
      )}
    </group>
  );
}

function MainGate() {
  return (
    <group position={[0, 0, 5]}>
      {/* Outer Dark Metal Pillars */}
      <mesh position={[-4.5, 2.5, 0]}>
        <boxGeometry args={[1.2, 5, 1.2]} />
        <meshPhysicalMaterial color="#1e293b" metalness={0.9} roughness={0.1} clearcoat={1} />
      </mesh>
      <mesh position={[4.5, 2.5, 0]}>
        <boxGeometry args={[1.2, 5, 1.2]} />
        <meshPhysicalMaterial color="#1e293b" metalness={0.9} roughness={0.1} clearcoat={1} />
      </mesh>

      {/* Top Cross Beam */}
      <mesh position={[0, 5.5, 0]}>
        <boxGeometry args={[10.2, 1, 1.2]} />
        <meshPhysicalMaterial color="#1e293b" metalness={0.9} roughness={0.1} clearcoat={1} />
      </mesh>

      {/* Inner Bright Neon Glowing Tracks */}
      <mesh position={[-3.8, 2.5, 0.1]}>
        <boxGeometry args={[0.2, 5, 1.05]} />
        <meshBasicMaterial color="#f97316" />
      </mesh>
      <mesh position={[3.8, 2.5, 0.1]}>
        <boxGeometry args={[0.2, 5, 1.05]} />
        <meshBasicMaterial color="#f97316" />
      </mesh>
      <mesh position={[0, 4.9, 0.1]}>
        <boxGeometry args={[7.8, 0.2, 1.05]} />
        <meshBasicMaterial color="#f97316" />
      </mesh>

      {/* Modern Holographic/Glass Side Panels */}
      <mesh position={[-5.8, 2.5, 0]}>
        <planeGeometry args={[1.4, 4.5]} />
        <meshPhysicalMaterial color="#38bdf8" transmission={0.9} opacity={0.4} transparent roughness={0} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[5.8, 2.5, 0]}>
        <planeGeometry args={[1.4, 4.5]} />
        <meshPhysicalMaterial color="#38bdf8" transmission={0.9} opacity={0.4} transparent roughness={0} side={THREE.DoubleSide} />
      </mesh>

      {/* Elevated 3D Entrance Sign Block */}
      <group position={[0, 5.5, 0.7]}>
        {/* Sign back panel */}
        <mesh>
          <boxGeometry args={[5, 1.4, 0.2]} />
          <meshPhysicalMaterial color="#020617" metalness={0.8} roughness={0.2} clearcoat={1} />
        </mesh>
        {/* High-contrast thick text */}
        <Text position={[0, 0.1, 0.11]} fontSize={0.5} color="#ffffff" fontWeight="bold" letterSpacing={0.1}>
          MAIN ENTRANCE
        </Text>
        {/* Modern glowing subtitle context */}
        <Text position={[0, -0.35, 0.11]} fontSize={0.15} color="#38bdf8" letterSpacing={0.2} fontWeight="bold">
          VIP & DELEGATE ACCESS
        </Text>
      </group>
    </group>
  );
}

function ModernPavilion({ position, rotation = [0, 0, 0], title, onClick }: { position: [number, number, number]; rotation?: [number, number, number]; title: string; onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  const scale = hovered ? 1.05 : 1;

  return (
    <group position={position} rotation={rotation} onClick={onClick} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      <mesh scale={[scale, scale, scale]} position={[0, 1.5, 0]}>
        <boxGeometry args={[4.5, 3, 4.5]} />
        <meshPhysicalMaterial color={hovered ? "#475569" : "#1e293b"} metalness={0.9} roughness={0.1} clearcoat={1} />
      </mesh>
      {/* Glass front */}
      <mesh scale={[scale, scale, scale]} position={[0, 1.5, 2.26]}>
        <planeGeometry args={[4, 2.5]} />
        <meshPhysicalMaterial color="#bae6fd" transmission={0.9} opacity={0.3} transparent roughness={0} />
      </mesh>
      <Text position={[0, 3.5, 0]} fontSize={0.5} color="white" fontWeight="bold" anchorY="bottom">
        {title}
      </Text>
      {/* Sleek light strip at the bottom */}
      <mesh position={[0, 0.05, 2.3]}>
        <boxGeometry args={[4.5, 0.1, 0.1]} />
        <meshBasicMaterial color="#f97316" />
      </mesh>
    </group>
  );
}

function RealisticCarpet() {
  // Use useMemo to prevent recreating the textures on every frame/render
  const { colorMap, bumpMap } = React.useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const context = canvas.getContext("2d");

    // Using a second canvas to create a heathered, plush fabric color texture
    const colorCanvas = document.createElement("canvas");
    colorCanvas.width = 512;
    colorCanvas.height = 512;
    const colorContext = colorCanvas.getContext("2d");

    if (context && colorContext) {
      for (let x = 0; x < 512; x++) {
        for (let y = 0; y < 512; y++) {
          // Grayscale bump map
          const bumpVal = Math.floor(Math.random() * 255);
          context.fillStyle = `rgb(${bumpVal},${bumpVal},${bumpVal})`;
          context.fillRect(x, y, 1, 1);

          // Color map: base crimson/burnt orange with random fibers
          let r = 180 + Math.random() * 30 - 15;
          let g = 50 + Math.random() * 20 - 10;
          let b = 15;

          // Random darker/lighter threads simulating plush fibers
          if (Math.random() > 0.85) { r -= 40; g -= 15; }
          if (Math.random() > 0.95) { r += 40; g += 20; b += 10; }

          colorContext.fillStyle = `rgb(${Math.floor(r)},${Math.floor(g)},${Math.floor(b)})`;
          colorContext.fillRect(x, y, 1, 1);
        }
      }
    }
    const bt = new THREE.CanvasTexture(canvas);
    bt.wrapS = THREE.RepeatWrapping;
    bt.wrapT = THREE.RepeatWrapping;
    bt.repeat.set(8, 80); // higher repeat for finer grain

    const ct = new THREE.CanvasTexture(colorCanvas);
    ct.wrapS = THREE.RepeatWrapping;
    ct.wrapT = THREE.RepeatWrapping;
    ct.repeat.set(8, 80);

    return { bumpMap: bt, colorMap: ct };
  }, []);

  return (
    <group position={[0, 0, 8]}>
      {/* Main Base Carpet */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[3.2, 30]} />
        <meshPhysicalMaterial
          map={colorMap}
          roughness={1}
          metalness={0.0}
          bumpMap={bumpMap}
          bumpScale={0.02}
        />
      </mesh>

      {/* Top fluffy plush Carpet Layer for depth */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]} receiveShadow>
        <planeGeometry args={[2.8, 30]} />
        <meshPhysicalMaterial
          map={colorMap}
          roughness={1.0}
          metalness={0.0}
          bumpMap={bumpMap}
          bumpScale={0.05}
          // Sheen simulates the fuzzy edges and soft light catch of fabric
          sheen={1}
          sheenColor="#ffedd5"
          sheenRoughness={0.8}
        />
      </mesh>

      {/* Elegant Golden/Brass Trim Borders */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-1.5, 0.02, 0]} receiveShadow>
        <planeGeometry args={[0.08, 30]} />
        <meshPhysicalMaterial
          color="#d97706"
          roughness={0.4}
          metalness={0.8}
          clearcoat={0.3}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[1.5, 0.02, 0]} receiveShadow>
        <planeGeometry args={[0.08, 30]} />
        <meshPhysicalMaterial
          color="#d97706"
          roughness={0.4}
          metalness={0.8}
          clearcoat={0.3}
        />
      </mesh>
    </group>
  );
}

function GridGlassWallMaterial({ repeatX = 4, repeatY = 2 }: { repeatX?: number; repeatY?: number }) {
  const { colorMap, transmissionMap } = React.useMemo(() => {
    const canvasC = document.createElement("canvas");
    canvasC.width = 512;
    canvasC.height = 512;
    const ctxC = canvasC.getContext("2d");

    const canvasT = document.createElement("canvas");
    canvasT.width = 512;
    canvasT.height = 512;
    const ctxT = canvasT.getContext("2d");

    if (ctxC && ctxT) {
      // Glass base color (slight bluish-white tint)
      ctxC.fillStyle = "#f8fafc";
      ctxC.fillRect(0, 0, 512, 512);

      // Transmission base (white = full transmission for glass)
      ctxT.fillStyle = "#ffffff";
      ctxT.fillRect(0, 0, 512, 512);

      // Grid frames
      ctxC.strokeStyle = "#0f172a"; // dark metal frame color
      ctxC.lineWidth = 14;
      ctxT.strokeStyle = "#000000"; // black = 0 transmission for frame
      ctxT.lineWidth = 14;

      const rows = 8;
      const cols = 8; // Square grid pattern
      const rowH = 512 / rows;
      const colW = 512 / cols;

      for (let i = 0; i <= rows; i++) {
        const y = i * rowH;
        ctxC.beginPath(); ctxC.moveTo(0, y); ctxC.lineTo(512, y); ctxC.stroke();
        ctxT.beginPath(); ctxT.moveTo(0, y); ctxT.lineTo(512, y); ctxT.stroke();
      }
      for (let j = 0; j <= cols; j++) {
        const x = j * colW;
        ctxC.beginPath(); ctxC.moveTo(x, 0); ctxC.lineTo(x, 512); ctxC.stroke();
        ctxT.beginPath(); ctxT.moveTo(x, 0); ctxT.lineTo(x, 512); ctxT.stroke();
      }
    }
    const colorTex = new THREE.CanvasTexture(canvasC);
    colorTex.wrapS = THREE.RepeatWrapping;
    colorTex.wrapT = THREE.RepeatWrapping;
    colorTex.repeat.set(repeatX, repeatY);

    const transTex = new THREE.CanvasTexture(canvasT);
    transTex.wrapS = THREE.RepeatWrapping;
    transTex.wrapT = THREE.RepeatWrapping;
    transTex.repeat.set(repeatX, repeatY);

    return { colorMap: colorTex, transmissionMap: transTex };
  }, [repeatX, repeatY]);

  return (
    <meshPhysicalMaterial
      map={colorMap}
      transmissionMap={transmissionMap}
      transmission={1.0}
      roughness={0.1}
      metalness={0.5}
      thickness={1}
      clearcoat={1}
    />
  );
}

function InaugurationVideo() {
  const texture = useVideoTexture("/videos/inaguration_2.mp4", {
    start: true,
    autoplay: true,
    muted: true,
    loop: true,
  });

  return <meshBasicMaterial map={texture} toneMapped={false} />;
}

function ExhibitionArea({ formSubmitted }: { formSubmitted: boolean }) {
  const router = useRouter();

  return (
    <group position={[0, 0, -8]}>
      {/* Floor - Solid Blue tone with no shadows */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 10]}>
        <planeGeometry args={[100, 100]} />
        <meshBasicMaterial color="#1e3a8a" />
      </mesh>

      <RealisticCarpet />

      {/* Main Inauguration Video screen background wall - Grid Glass wall */}
      <group position={[0, 4, -4.5]}>

        {/* Solid Dark Blue Background Wall placed far behind the glass grid */}
        <mesh position={[0, 0, -2]}>
          <planeGeometry args={[100, 40]} />
          <meshBasicMaterial color="#0f172a" />
        </mesh>

        {/* Main Glass Wall Structure covering the entire background spanning width */}
        <mesh>
          <boxGeometry args={[100, 40, 1]} />
          <GridGlassWallMaterial repeatX={25} repeatY={10} />
        </mesh>

        {/* Actual Video screen panel */}
        <group position={[0, 1.5, 0.51]}>
          <mesh>
            <boxGeometry args={[10.2, 5.8, 0.2]} />
            <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[0, 0, 0.11]}>
            <planeGeometry args={[9.8, 5.4]} />
            <Suspense fallback={<meshBasicMaterial color="#000" />}>
              <InaugurationVideo />
            </Suspense>
          </mesh>
        </group>
      </group>

      {/* Left Halls */}
      <ModernPavilion position={[-4.5, 0, -1.0]} rotation={[0, Math.PI / 12, 0]} title="Hall 1" onClick={() => router.push("/hall-1")} />
      <ModernPavilion position={[-5.2, 0, 3.0]} rotation={[0, Math.PI / 8, 0]} title="Hall 2" onClick={() => router.push("/hall-2")} />
      <ModernPavilion position={[-5.9, 0, 7.0]} rotation={[0, Math.PI / 6, 0]} title="Hall 3" onClick={() => router.push("/hall-3")} />

      {/* Right Zones */}
      <ModernPavilion position={[4.5, 0, -1.0]} rotation={[0, -Math.PI / 12, 0]} title="Fun Zone" onClick={() => router.push("/fun-zone")} />
      <ModernPavilion position={[5.2, 0, 3.0]} rotation={[0, -Math.PI / 8, 0]} title="Buyer-Seller Zone" onClick={() => router.push("/buyer-seller-zone")} />
      <ModernPavilion position={[5.9, 0, 7.0]} rotation={[0, -Math.PI / 6, 0]} title="Seminar Hall" onClick={() => router.push("/exhibition-hall/seminar")} />
    </group>
  );
}

function CameraRig({ hasClickedEnter, formSubmitted }: { hasClickedEnter: boolean; formSubmitted: boolean }) {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const zoomOffset = useRef(0);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      // Scroll to zoom: scroll down (positive) = zoom out, scroll up (negative) = zoom in
      zoomOffset.current += e.deltaY * 0.005;
      // Clamp the zoom offset between -2 (zoomed in) and 1.6 (zoomed out) -> 1.6 is 20% of the previous max 8
      zoomOffset.current = THREE.MathUtils.clamp(zoomOffset.current, -2, 1.6);
    };

    window.addEventListener("wheel", handleWheel);
    return () => window.removeEventListener("wheel", handleWheel);
  }, []);

  useFrame((state, delta) => {
    if (!cameraRef.current) return;

    // Camera targets adjusted for 50% scene scale, pulled back slightly for less zoom
    let targetPos = new THREE.Vector3(0, 1.2, 7.5);
    let targetLook = new THREE.Vector3(-0.75, 0.75, 3.5);

    if (hasClickedEnter && !formSubmitted) {
      targetLook = new THREE.Vector3(-0.75, 0.75, 3.5);
    } else if (formSubmitted) {
      // Cinematic move through gate and onto the carpet looking at the video
      targetPos = new THREE.Vector3(0, 1.4, 1.9);
      targetLook = new THREE.Vector3(0, 2.2, -6.0); // Look up at raised video
    }

    // Apply the user's scroll zoom offset to the target Z position
    targetPos.z += zoomOffset.current;

    cameraRef.current.position.lerp(targetPos, delta * 1.5);
    const currentLook = new THREE.Vector3(0, 0, -1).applyQuaternion(cameraRef.current.quaternion);
    const desiredLook = targetLook.clone().sub(cameraRef.current.position).normalize();
    currentLook.lerp(desiredLook, delta * 2);
    const dummyTarget = cameraRef.current.position.clone().add(currentLook);
    cameraRef.current.lookAt(dummyTarget);
  });

  return <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 4.0, 15]} fov={60} />;
}

export default function EntryPage() {
  const [showGreeting, setShowGreeting] = useState(false);
  const [hasClickedEnter, setHasClickedEnter] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  return (
    <div className="w-full h-screen relative bg-slate-900 overflow-hidden">
      <Canvas shadows dpr={[1, 2]}>
        <CameraRig hasClickedEnter={hasClickedEnter} formSubmitted={formSubmitted} />

        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 20, 10]} intensity={1.5} castShadow />
        <pointLight position={[-10, 10, -10]} intensity={0.5} color="#38bdf8" />

        <group scale={0.5}>
          <Receptionist clickedEnter={hasClickedEnter} onGreeted={() => setShowGreeting(true)} />
          <MainGate />
          <ExhibitionArea formSubmitted={formSubmitted} />
        </group>
      </Canvas>

      <AnimatePresence>
        {showGreeting && !hasClickedEnter && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute bottom-16 left-1/2 -translate-x-1/2 z-10"
          >
            <button
              onClick={() => {
                setHasClickedEnter(true);
                setShowForm(true);
              }}
              className="bg-linear-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-10 py-4 rounded-full font-extrabold text-xl transition-all shadow-[0_0_20px_rgba(249,115,22,0.5)] transform hover:scale-105"
            >
              Enter Exhibition
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showForm && !formSubmitted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center backdrop-blur-xl bg-slate-900/60 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              className="bg-white/10 backdrop-blur-3xl border border-white/20 p-8 md:p-10 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.3)] w-full max-w-lg"
            >
              <h2 className="text-3xl font-black mb-8 text-white text-center tracking-tight">Visitor Registration</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setShowForm(false);
                  setFormSubmitted(true);
                }}
                className="space-y-5"
              >
                <div>
                  <label className="block text-sm font-semibold text-gray-200 mb-2">Full Name</label>
                  <input required type="text" className="w-full px-5 py-3 bg-white/5 border border-white/10 text-white rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all placeholder-gray-400" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-200 mb-2">Email Address</label>
                  <input required type="email" className="w-full px-5 py-3 bg-white/5 border border-white/10 text-white rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all placeholder-gray-400" placeholder="john@company.com" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-200 mb-2">Company / Organization</label>
                  <input required type="text" className="w-full px-5 py-3 bg-white/5 border border-white/10 text-white rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all placeholder-gray-400" placeholder="Acme Inc." />
                </div>
                <button
                  type="submit"
                  className="w-full bg-linear-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-4 rounded-xl mt-8 transition-transform transform hover:scale-[1.02] shadow-lg text-lg"
                >
                  Confirm & Enter Hall
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
