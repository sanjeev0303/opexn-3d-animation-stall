"use client"

import { Canvas, useThree } from "@react-three/fiber"
import { Cylinder, Environment } from "@react-three/drei"
import { useState, useEffect, useMemo, Suspense } from "react"
import * as THREE from "three"

// Create texture once, outside component to prevent recreation
let metalTexture: THREE.CanvasTexture | null = null

function createMetalTexture(): THREE.CanvasTexture {
  if (metalTexture) return metalTexture

  const canvas = document.createElement("canvas")
  canvas.width = 512
  canvas.height = 512
  const ctx = canvas.getContext("2d")!

  // Metallic Gradient Background
  const gradient = ctx.createLinearGradient(0, 0, 512, 0)
  gradient.addColorStop(0, "#4a4a4a")
  gradient.addColorStop(0.2, "#cfcfcf")
  gradient.addColorStop(0.5, "#909090")
  gradient.addColorStop(0.8, "#505050")
  gradient.addColorStop(1, "#4a4a4a")
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 512, 512)

  // Brushed Metal Texture
  ctx.globalCompositeOperation = "overlay"
  ctx.fillStyle = "rgba(0,0,0,0.15)"
  for (let i = 0; i < 3000; i++) {
    ctx.fillRect(Math.random() * 512, Math.random() * 512, Math.random() * 2 + 0.5, Math.random() * 100 + 50)
  }
  ctx.fillStyle = "rgba(255,255,255,0.1)"
  for (let i = 0; i < 3000; i++) {
    ctx.fillRect(Math.random() * 512, Math.random() * 512, Math.random() * 2 + 0.5, Math.random() * 100 + 50)
  }

  metalTexture = new THREE.CanvasTexture(canvas)
  metalTexture.wrapS = THREE.RepeatWrapping
  metalTexture.wrapT = THREE.RepeatWrapping
  metalTexture.repeat.set(1, 4)
  return metalTexture
}

function Pole({ side }: { side: "left" | "right" }) {
  const { viewport, size } = useThree()

  // Calculate position from screen edge
  const remInPx = 16
  const offsetPx = 2 * remInPx // 2rem offset from edge (center of pole)
  const pxToWorld = viewport.width / size.width
  const offsetWorld = offsetPx * pxToWorld

  // Calculate pole radius to match 2rem (32px) width
  const poleWidthPx = 2 * remInPx // 2rem = 32px
  const poleRadius = (poleWidthPx / 2) * pxToWorld // Radius = half of width

  const xPos = side === "left"
    ? -viewport.width / 2 + offsetWorld
    : viewport.width / 2 - offsetWorld

  // Shift pole up by 1rem from bottom
  const pxToWorldY = viewport.height / size.height
  const yOffsetPx = 1 * remInPx // 1rem = 16px
  const yOffset = yOffsetPx * pxToWorldY

  const texture = useMemo(() => createMetalTexture(), [])

  return (
    <group position={[xPos, yOffset, 0]}>
      <Cylinder args={[poleRadius, poleRadius, 10, 64]} castShadow receiveShadow>
        <meshStandardMaterial
          map={texture}
          color="#d4d4d4"
          roughness={0.25}
          metalness={0.85}
          envMapIntensity={2.0}
          side={THREE.DoubleSide}
        />
      </Cylinder>
      <group position={[0, -1.05, 0]}>
        <Cylinder args={[poleRadius * 1.3, poleRadius * 1.5, 0.12, 64]} position={[0, 0.06, 0]}>
          <meshStandardMaterial color="#666666" metalness={0.9} roughness={0.3} />
        </Cylinder>
        <Cylinder args={[poleRadius * 1.6, poleRadius * 1.6, 0.04, 64]}>
          <meshStandardMaterial color="#444444" metalness={0.8} roughness={0.5} />
        </Cylinder>
      </group>
    </group>
  )
}

function Scene() {
  return (
    <>
      <ambientLight intensity={1.5} color="#ffffff" />
      <pointLight position={[2, 0, 5]} intensity={1.0} color="#ffffff" />
      <pointLight position={[-2, 0, 5]} intensity={1.0} color="#ffffff" />
      <directionalLight position={[0, 10, 5]} intensity={2.0} color="#ffffff" />
      <Pole side="left" />
      <Pole side="right" />
      <Environment preset="city" />
    </>
  )
}

// Single Canvas for BOTH poles - prevents WebGL context exhaustion
export default function ThreeDPole() {
  // Defer mounting Canvas until after hydration to avoid HMR context issues
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    // Small delay to ensure DOM is fully ready
    const timer = setTimeout(() => setIsMounted(true), 100)
    return () => clearTimeout(timer)
  }, [])

  if (!isMounted) {
    return null // Don't render Canvas during SSR or initial mount
  }

  return (
    <Canvas
      camera={{ position: [0, 0, 2.5], fov: 45 }}
      frameloop="demand"
      events={undefined}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 30,
        pointerEvents: "none",
      }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
        preserveDrawingBuffer: false,
        failIfMajorPerformanceCaveat: false, // Don't fail on weak GPUs
      }}
      onCreated={({ gl, invalidate }) => {
        const canvas = gl.domElement
        canvas.addEventListener('webglcontextlost', (e) => {
          e.preventDefault()
          console.warn('WebGL context lost - will attempt restore')
        })
        canvas.addEventListener('webglcontextrestored', () => {
          console.log('WebGL context restored')
          invalidate()
        })
      }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  )
}
