'use client';

import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// --- CONFIGURATION ---

// Speeds are now in units/second (delta-corrected)
const NPC_SPEED_WALK   = 2.1;   // Main pathway walking
const NPC_SPEED_STROLL = 1.2;   // Carpet strolling
const NPC_SPEED_SLOW   = 0.9;   // Approaching / entering structure
const COLLISION_RADIUS = 0.5;
const DECISION_INTERVAL_MIN = 8;
const DECISION_INTERVAL_MAX = 15;
const STALL_WAIT_MIN = 4;
const STALL_WAIT_MAX = 7;

// Smoothing constants
const TURN_SPEED       = 7.0;   // Rad/s – clamped, no overshoot
const ACCEL_RATE       = 10.0;  // How fast velocity ramps up (units/s²)
const DECEL_RADIUS     = 1.8;   // Start slowing down this many units from target
const SEPARATION_FORCE = 0.8;   // Collision-avoidance strength

// --- TYPES ---

type NPCState =
  | 'DECIDING'          // Thinking what to do next
  | 'WALK_PATHWAY'      // Fast walking on main paths
  | 'WALK_CARPET'       // Slow strolling on blue areas
  | 'NAVIGATE_TO_ENTRY' // Going to a specific stall/pavilion front
  | 'ALIGN_TO_ENTER'    // Pausing and rotating to face door
  | 'ENTER_STRUCTURE'   // Walking inside
  | 'BROWSING'          // Inside: idling, looking around
  | 'ALIGN_TO_EXIT'     // Turning to leave
  | 'EXIT_STRUCTURE'    // Walking out
  | 'IDLE_PATHWAY';     // Standing still on path

interface Destination {
  id: string;
  type: 'stall' | 'pavilion';
  position: THREE.Vector3;    // Center of structure
  entryPoint: THREE.Vector3;  // The "Entry Zone" center
  innerPoint: THREE.Vector3;  // Approximate safe spot inside
  orientation: number;        // Rotation Y to face IN
  width: number;
  depth: number;
  capacity: number;
}

interface NPCProps {
  initialPosition: [number, number, number];
  color?: string;
  bounds?: { x: number; z: number };
}

// --- GLOBAL STATE ---

// Map<id, agent> — O(1) lookup instead of Array.find() which was O(n) per NPC per frame
type Agent = { id: number; position: THREE.Vector3; velocity: THREE.Vector3 };
const globalAgents = new Map<number, Agent>();
let agentIdCounter = 0;

// Occupancy tracker for stalls/pavilions to prevent overcrowding
const occupancy: Record<string, number> = {};

// --- MOCK NAV MESH DATA ---
const DESTINATIONS: Destination[] = [];

const setupDestinations = () => {
    if (DESTINATIONS.length > 0) return;

    // Helper to add stall
    const addStall = (x: number, z: number, i: number) => {
        const id = `stall-${i}`;

        let forward = new THREE.Vector3(0, 0, 1);

        // Simplified Logic: Face the nearest pathway
        if (Math.abs(z) > Math.abs(x)) {
             if (z < 0) forward.set(0,0,1); else forward.set(0,0,-1);
        } else {
             if (x < 0) forward.set(1,0,0); else forward.set(-1,0,0);
        }

        const center = new THREE.Vector3(x, 0, z);
        const entry = center.clone().add(forward.clone().multiplyScalar(2.5)); // 2.5m in front
        const inside = center.clone().add(forward.clone().multiplyScalar(-0.5)); // Slightly back from center

        DESTINATIONS.push({
            id,
            type: 'stall',
            position: center,
            entryPoint: entry,
            innerPoint: inside,
            orientation: Math.atan2(-forward.x, -forward.z),
            width: 3,
            depth: 3,
            capacity: 2
        });
        occupancy[id] = 0;
    };

    // Stalls generation based on previous grid logic
    const coords = [-50, -40, -20, -10, 10, 20, 40, 50];
    let idx = 0;
    for (const x of coords) {
        for (const z of coords) {
             if (Math.abs(x) <= 20 && Math.abs(z) <= 20) continue; // Skip center
             addStall(x, z, idx++);
        }
    }
    // Extra stalls
    let extraX = 60;
    while(idx < 50) {
        addStall(extraX, -50, idx++);
        extraX += 10;
    }

    // Pavilions
    const pavLocs = [
        { x: -15, z: -15 }, { x: 15, z: -15 },
        { x: -15, z: 15 }, { x: 15, z: 15 }
    ];
    pavLocs.forEach((p, i) => {
        const id = `pavilion-${i}`;

        const entryDir = new THREE.Vector3(Math.sign(p.x), 0, Math.sign(p.z)).normalize().negate();

        const entry = new THREE.Vector3(p.x, 0, p.z).add(entryDir.clone().multiplyScalar(-5)); // Outside
        const inside = new THREE.Vector3(p.x, 0, p.z);

        DESTINATIONS.push({
           id,
           type: 'pavilion',
           position: inside,
           entryPoint: entry,
           innerPoint: inside,
           orientation: Math.atan2(-entryDir.x, -entryDir.z),
           width: 6,
           depth: 6,
           capacity: 6
        });
        occupancy[id] = 0;
    });
};

setupDestinations();

// --- COMPONENT ---

export function NPC({ initialPosition, color = '#ef4444', bounds = { x: 20, z: 20 } }: NPCProps) {
  const groupRef = useRef<THREE.Group>(null);
  const bodyRef  = useRef<THREE.Group>(null);

  // Limb refs for walk animation
  const legLRef  = useRef<THREE.Mesh>(null);
  const legRRef  = useRef<THREE.Mesh>(null);
  const armLRef  = useRef<THREE.Mesh>(null);
  const armRRef  = useRef<THREE.Mesh>(null);
  const headRef  = useRef<THREE.Mesh>(null);

  // Unique ID
  const agentId = useMemo(() => agentIdCounter++, []);

  // Logic State
  const state = useRef<NPCState>('WALK_PATHWAY');
  const targetPos = useRef(new THREE.Vector3(...initialPosition));
  const currentDest = useRef<Destination | null>(null);

  // Smooth velocity – lerped each frame toward desiredVelocity
  const currentVelocity = useRef(new THREE.Vector3());

  // Collision throttle — only re-compute separation every 3rd frame and cache
  const frameCount = useRef(0);
  const cachedSeparation = useRef(new THREE.Vector3());

  // Timers
  const timer = useRef(0);
  const nextDecisionTime = useRef(Math.random() * 5); // Stagger

  // Cleanup
  useEffect(() => {
    const agent: Agent = { id: agentId, position: new THREE.Vector3(...initialPosition), velocity: new THREE.Vector3() };
    globalAgents.set(agentId, agent);

    return () => {
      globalAgents.delete(agentId);
    };
  }, [agentId, initialPosition]);

  // --- BEHAVIOR METHODS ---

  const getRandomPathwayPoint = (currentPos: THREE.Vector3) => {
    // Return a point on the "Red Pathways" (aisles)
    const isHorizontal = Math.random() > 0.5;
    const aisles = [-30, 0, 30];
    const pickedAisle = aisles[Math.floor(Math.random() * aisles.length)];
    const range = (Math.random() - 0.5) * 100; // -50 to 50

    if (isHorizontal) {
       return new THREE.Vector3(range, 0, pickedAisle + (Math.random() - 0.5) * 4);
    } else {
       return new THREE.Vector3(pickedAisle + (Math.random() - 0.5) * 4, 0, range);
    }
  };

  const getCarpetPoint = (currentPos: THREE.Vector3) => {
    // Blue carpet areas
    const angle = Math.random() * Math.PI * 2;
    const dist = 5 + Math.random() * 10;
    return new THREE.Vector3(
        currentPos.x + Math.cos(angle) * dist,
        0,
        currentPos.z + Math.sin(angle) * dist
    );
  };

  const decideNextAction = (currentPos: THREE.Vector3) => {
    const r = Math.random();

    // 40% Continue Walking (Pathway)
    if (r < 0.40) {
        state.current = 'WALK_PATHWAY';
        targetPos.current.copy(getRandomPathwayPoint(currentPos));
        return;
    }

    // 25% Visit Stall
    if (r < 0.65) {
        const candidates = DESTINATIONS.filter(d =>
            d.type === 'stall' &&
            occupancy[d.id] < d.capacity &&
            d.position.distanceTo(currentPos) < 40
        );

        if (candidates.length > 0) {
            const dest = candidates[Math.floor(Math.random() * candidates.length)];
            currentDest.current = dest;
            state.current = 'NAVIGATE_TO_ENTRY';
            targetPos.current.copy(dest.entryPoint);
        } else {
            state.current = 'WALK_PATHWAY';
            targetPos.current.copy(getRandomPathwayPoint(currentPos));
        }
        return;
    }

    // 15% Visit Pavilion
    if (r < 0.80) {
        const candidates = DESTINATIONS.filter(d =>
            d.type === 'pavilion' &&
            occupancy[d.id] < d.capacity
        );
         if (candidates.length > 0) {
            const dest = candidates[Math.floor(Math.random() * candidates.length)];
            currentDest.current = dest;
            state.current = 'NAVIGATE_TO_ENTRY';
            targetPos.current.copy(dest.entryPoint);
        } else {
             state.current = 'WALK_PATHWAY';
             targetPos.current.copy(getRandomPathwayPoint(currentPos));
        }
        return;
    }

    // 15% Wander Carpet
    if (r < 0.95) {
        state.current = 'WALK_CARPET';
        targetPos.current.copy(getCarpetPoint(currentPos));
        return;
    }

    // 5% Idle
    state.current = 'IDLE_PATHWAY';
    timer.current = 0;
  };

  useFrame((r3fState, delta) => {
    if (!groupRef.current || !bodyRef.current) return;

    // Clamp delta so a lag spike never causes a teleport
    const dt = Math.min(delta, 0.05);
    const now = r3fState.clock.getElapsedTime();
    const currentPos = groupRef.current.position;

    // --- UPDATE GLOBAL REGISTRY (O(1) Map lookup) ---
    const myAgent = globalAgents.get(agentId);
    if (myAgent) {
      myAgent.position.copy(currentPos);
      myAgent.velocity.copy(currentVelocity.current);
    }

    // --- STATE MACHINE ---

    if (
      (state.current === 'WALK_PATHWAY' ||
        state.current === 'WALK_CARPET' ||
        state.current === 'IDLE_PATHWAY') &&
      now > nextDecisionTime.current
    ) {
      decideNextAction(currentPos);
      nextDecisionTime.current =
        now +
        DECISION_INTERVAL_MIN +
        Math.random() * (DECISION_INTERVAL_MAX - DECISION_INTERVAL_MIN);
    }

    // Desired velocity computed by each state (units / second, Y = 0)
    let desiredSpeed   = 0;
    let desiredDir     = new THREE.Vector3(); // unit vector
    let arrivalFactor  = 1; // 0-1 scale applied near target

    switch (state.current) {
      case 'WALK_PATHWAY': {
        desiredSpeed = NPC_SPEED_WALK;
        const toTarget = new THREE.Vector3().subVectors(targetPos.current, currentPos);
        toTarget.y = 0;
        const dist = toTarget.length();
        if (dist < 0.5) {
          targetPos.current.copy(getRandomPathwayPoint(currentPos));
        } else {
          desiredDir.copy(toTarget).normalize();
          arrivalFactor = dist < DECEL_RADIUS ? dist / DECEL_RADIUS : 1;
        }
        break;
      }

      case 'WALK_CARPET': {
        desiredSpeed = NPC_SPEED_STROLL;
        const toTarget = new THREE.Vector3().subVectors(targetPos.current, currentPos);
        toTarget.y = 0;
        const dist = toTarget.length();
        if (dist < 0.5) {
          targetPos.current.copy(getCarpetPoint(currentPos));
        } else {
          desiredDir.copy(toTarget).normalize();
          arrivalFactor = dist < DECEL_RADIUS ? dist / DECEL_RADIUS : 1;
        }
        break;
      }

      case 'IDLE_PATHWAY': {
        desiredSpeed = 0;
        timer.current += dt;
        if (timer.current > 3) {
          decideNextAction(currentPos);
        }
        break;
      }

      case 'NAVIGATE_TO_ENTRY': {
        desiredSpeed = NPC_SPEED_SLOW;
        const toTarget = new THREE.Vector3().subVectors(targetPos.current, currentPos);
        toTarget.y = 0;
        const dist = toTarget.length();
        if (dist < 0.2) {
          state.current = 'ALIGN_TO_ENTER';
          timer.current = 0;
        } else {
          desiredDir.copy(toTarget).normalize();
          arrivalFactor = dist < DECEL_RADIUS ? dist / DECEL_RADIUS : 1;
        }
        break;
      }

      case 'ALIGN_TO_ENTER': {
        desiredSpeed = 0;
        timer.current += dt;
        if (timer.current > 0.5) {
          if (
            currentDest.current &&
            occupancy[currentDest.current.id] < currentDest.current.capacity
          ) {
            occupancy[currentDest.current.id]++;
            state.current = 'ENTER_STRUCTURE';
            if (currentDest.current.type === 'pavilion') {
              const offset = new THREE.Vector3(
                (Math.random() - 0.5) * 3,
                0,
                (Math.random() - 0.5) * 3
              );
              targetPos.current.copy(currentDest.current.innerPoint).add(offset);
            } else {
              targetPos.current.copy(currentDest.current.innerPoint);
            }
          } else {
            currentDest.current = null;
            decideNextAction(currentPos);
          }
        }
        break;
      }

      case 'ENTER_STRUCTURE': {
        desiredSpeed = NPC_SPEED_SLOW;
        const toTarget = new THREE.Vector3().subVectors(targetPos.current, currentPos);
        toTarget.y = 0;
        const dist = toTarget.length();
        if (dist < 0.2) {
          state.current = 'BROWSING';
          timer.current = 0;
          nextDecisionTime.current =
            now + STALL_WAIT_MIN + Math.random() * (STALL_WAIT_MAX - STALL_WAIT_MIN);
        } else {
          desiredDir.copy(toTarget).normalize();
          arrivalFactor = dist < DECEL_RADIUS ? dist / DECEL_RADIUS : 1;
        }
        break;
      }

      case 'BROWSING': {
        desiredSpeed = 0;
        if (now > nextDecisionTime.current) {
          state.current = 'ALIGN_TO_EXIT';
          timer.current = 0;
        }
        break;
      }

      case 'ALIGN_TO_EXIT': {
        desiredSpeed = 0;
        timer.current += dt;
        if (timer.current > 0.5) {
          state.current = 'EXIT_STRUCTURE';
          if (currentDest.current) {
            occupancy[currentDest.current.id] = Math.max(
              0,
              occupancy[currentDest.current.id] - 1
            );
            targetPos.current.copy(currentDest.current.entryPoint);
          }
        }
        break;
      }

      case 'EXIT_STRUCTURE': {
        desiredSpeed = NPC_SPEED_SLOW;
        const toTarget = new THREE.Vector3().subVectors(targetPos.current, currentPos);
        toTarget.y = 0;
        const dist = toTarget.length();
        if (dist < 0.2) {
          currentDest.current = null;
          decideNextAction(currentPos);
        } else {
          desiredDir.copy(toTarget).normalize();
          arrivalFactor = dist < DECEL_RADIUS ? dist / DECEL_RADIUS : 1;
        }
        break;
      }
    }

    // --- COLLISION AVOIDANCE (SEPARATION) ---
    // Re-compute every 3rd frame only; reuse cached vector on skipped frames.
    // At 60 fps this runs at 20 fps — imperceptible for separation forces but
    // cuts per-frame cost from O(n) to O(1) on 2 out of every 3 frames.
    frameCount.current++;
    if (desiredSpeed > 0) {
      if (frameCount.current % 3 === 0 &&
        ['WALK_PATHWAY', 'WALK_CARPET', 'NAVIGATE_TO_ENTRY', 'EXIT_STRUCTURE'].includes(
          state.current
        )
      ) {
        // Full O(n) sweep — but only every 3rd frame
        const separation = new THREE.Vector3();
        let count = 0;
        for (const other of globalAgents.values()) {
          if (other.id === agentId) continue;
          const diff = new THREE.Vector3().subVectors(currentPos, other.position);
          diff.y = 0;
          const dist = diff.length();
          if (dist < COLLISION_RADIUS * 2 && dist > 0.001) {
            separation.add(diff.normalize().multiplyScalar(1 / dist));
            count++;
          }
        }
        if (count > 0) {
          cachedSeparation.current
            .copy(separation)
            .divideScalar(count)
            .multiplyScalar(SEPARATION_FORCE);
        } else {
          cachedSeparation.current.set(0, 0, 0);
        }
      }

      // Apply cached (or freshly computed) separation every frame
      if (cachedSeparation.current.lengthSq() > 0) {
        desiredDir.add(cachedSeparation.current);
        if (desiredDir.lengthSq() > 0) desiredDir.normalize();
      }
    }

    // --- VELOCITY SMOOTHING (ACCELERATION / DECELERATION) ---
    const targetVel = desiredDir
      .clone()
      .multiplyScalar(desiredSpeed * Math.max(arrivalFactor, 0.1));

    // Lerp current velocity toward desired – creates smooth start/stop
    currentVelocity.current.lerp(targetVel, Math.min(ACCEL_RATE * dt, 1));

    // Zero out tiny residuals to avoid drift
    if (currentVelocity.current.lengthSq() < 0.0001) {
      currentVelocity.current.set(0, 0, 0);
    }

    // --- APPLY MOVEMENT (delta-corrected) ---
    currentPos.addScaledVector(currentVelocity.current, dt);

    // --- ROTATION (smooth, clamped so it never overshoots) ---
    const movingSpeed = currentVelocity.current.length();

    if (movingSpeed > 0.05) {
      // Face the direction of travel
      const targetAngle = Math.atan2(
        currentVelocity.current.x,
        currentVelocity.current.z
      );
      let rotDiff = targetAngle - groupRef.current.rotation.y;
      // Wrap to [-π, π]
      while (rotDiff >  Math.PI) rotDiff -= Math.PI * 2;
      while (rotDiff < -Math.PI) rotDiff += Math.PI * 2;

      // Clamp the step to avoid overshoot
      const maxStep = TURN_SPEED * dt;
      groupRef.current.rotation.y +=
        Math.sign(rotDiff) * Math.min(Math.abs(rotDiff), maxStep);
    } else {
      // Stationary facing logic
      if (
        (state.current === 'ALIGN_TO_ENTER' || state.current === 'BROWSING') &&
        currentDest.current
      ) {
        const lookAt = currentDest.current.innerPoint;
        const targetAngle = Math.atan2(
          lookAt.x - currentPos.x,
          lookAt.z - currentPos.z
        );
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          targetAngle,
          dt * 4
        );
      } else if (state.current === 'ALIGN_TO_EXIT' && currentDest.current) {
        const lookAt = currentDest.current.entryPoint;
        const targetAngle = Math.atan2(
          lookAt.x - currentPos.x,
          lookAt.z - currentPos.z
        );
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          targetAngle,
          dt * 4
        );
      }
    }

    // --- WALK ANIMATION ---
    const walkCycle = movingSpeed / NPC_SPEED_WALK; // 0 at still, 1 at full walk
    // Frequency scales with speed so footfalls match pace
    const freq = 8 + walkCycle * 4;
    const t = now * freq;

    if (walkCycle > 0.02 && bodyRef.current) {
      // Body bob – subtle vertical bounce synced to steps
      const bounce = Math.abs(Math.sin(t)) * 0.06 * walkCycle;
      const sway   = Math.sin(t * 0.5) * 0.025 * walkCycle;
      bodyRef.current.position.y = THREE.MathUtils.lerp(
        bodyRef.current.position.y,
        0.9 + bounce,
        dt * 12
      );
      bodyRef.current.rotation.z = THREE.MathUtils.lerp(
        bodyRef.current.rotation.z,
        sway,
        dt * 12
      );

      // Leg swing – alternating rotation on X axis
      const legSwing = Math.sin(t) * 0.55 * walkCycle;
      if (legLRef.current) legLRef.current.rotation.x = legSwing;
      if (legRRef.current) legRRef.current.rotation.x = -legSwing;

      // Arm swing – counter to legs
      const armSwing = Math.sin(t) * 0.4 * walkCycle;
      if (armLRef.current) armLRef.current.rotation.x = -armSwing;
      if (armRRef.current) armRRef.current.rotation.x =  armSwing;

      // Head subtle nod
      if (headRef.current) {
        headRef.current.rotation.x = Math.sin(t * 0.5) * 0.03 * walkCycle;
      }
    } else if (bodyRef.current) {
      // Idle – breathing / tiny look-around
      const breath = Math.sin(now * 1.8) * 0.008;
      bodyRef.current.position.y = THREE.MathUtils.lerp(
        bodyRef.current.position.y,
        0.9 + breath,
        dt * 6
      );
      bodyRef.current.rotation.z = THREE.MathUtils.lerp(
        bodyRef.current.rotation.z,
        Math.sin(now * 0.7) * 0.008,
        dt * 4
      );
      // Return limbs to neutral with gentle easing
      if (legLRef.current)
        legLRef.current.rotation.x = THREE.MathUtils.lerp(legLRef.current.rotation.x, 0, dt * 5);
      if (legRRef.current)
        legRRef.current.rotation.x = THREE.MathUtils.lerp(legRRef.current.rotation.x, 0, dt * 5);
      if (armLRef.current)
        armLRef.current.rotation.x = THREE.MathUtils.lerp(armLRef.current.rotation.x, 0, dt * 5);
      if (armRRef.current)
        armRRef.current.rotation.x = THREE.MathUtils.lerp(armRRef.current.rotation.x, 0, dt * 5);
      if (headRef.current) {
        headRef.current.rotation.x = THREE.MathUtils.lerp(
          headRef.current.rotation.x,
          Math.sin(now * 0.5) * 0.02,
          dt * 3
        );
      }
    }
  });

  return (
    <group ref={groupRef} position={initialPosition} scale={0.6}>
      <group ref={bodyRef} position={[0, 0.9, 0]}>
        {/* Head */}
        <mesh ref={headRef} position={[0, 1.6, 0]} castShadow receiveShadow={false}>
          <sphereGeometry args={[0.22, 16, 16]} />
          <meshStandardMaterial color="#fcd5ce" roughness={0.6} />
        </mesh>

        {/* Torso (Suit Jacket) */}
        <mesh position={[0, 0.9, 0]} castShadow receiveShadow={false}>
          <boxGeometry args={[0.55, 0.9, 0.3]} />
          <meshStandardMaterial color={color} roughness={0.9} />
        </mesh>

        {/* Shirt & Tie Detail */}
        <mesh position={[0, 1.1, 0.16]} receiveShadow={false}>
          <planeGeometry args={[0.15, 0.4]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, 1.05, 0.161]} receiveShadow={false}>
          <planeGeometry args={[0.04, 0.3]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>

        {/* ID Badge - Corporate Look */}
        <mesh position={[0.15, 1.1, 0.16]} receiveShadow={false}>
          <planeGeometry args={[0.08, 0.12]} />
          <meshStandardMaterial color="#e2e8f0" />
        </mesh>
        <mesh position={[0.15, 1.13, 0.161]} receiveShadow={false}>
          <planeGeometry args={[0.06, 0.04]} />
          <meshStandardMaterial color="#3b82f6" />
        </mesh>

        {/* Legs – pivot from hip (top of cylinder offset down) */}
        <group position={[0, 0, 0]}>
          {/* Left leg pivot at hip */}
          <group position={[-0.15, 0.45, 0]}>
            <mesh ref={legLRef} position={[0, -0.45, 0]} castShadow receiveShadow={false}>
              <cylinderGeometry args={[0.1, 0.08, 0.9, 8]} />
              <meshStandardMaterial color="#0f172a" roughness={0.9} />
            </mesh>
          </group>
          {/* Right leg pivot at hip */}
          <group position={[0.15, 0.45, 0]}>
            <mesh ref={legRRef} position={[0, -0.45, 0]} castShadow receiveShadow={false}>
              <cylinderGeometry args={[0.1, 0.08, 0.9, 8]} />
              <meshStandardMaterial color="#0f172a" roughness={0.9} />
            </mesh>
          </group>
        </group>

        {/* Arms – pivot from shoulder */}
        {/* Left arm */}
        <group position={[-0.32, 1.2, 0]}>
          <mesh ref={armLRef} position={[0, -0.4, 0]} rotation={[0, 0, 0.15]} castShadow receiveShadow={false}>
            <cylinderGeometry args={[0.08, 0.07, 0.8, 8]} />
            <meshStandardMaterial color={color} roughness={0.9} />
          </mesh>
        </group>
        {/* Right arm */}
        <group position={[0.32, 1.2, 0]}>
          <mesh ref={armRRef} position={[0, -0.4, 0]} rotation={[0, 0, -0.15]} castShadow receiveShadow={false}>
            <cylinderGeometry args={[0.08, 0.07, 0.8, 8]} />
            <meshStandardMaterial color={color} roughness={0.9} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
