'use client';

import { useMemo } from 'react';
import { BrandingElement, BrandingType } from './BrandingElement';

interface BrandingManagerProps {
  hallSize?: 'small' | 'large';
}

const SPONSOR_LOGOS = [
  '/logos/sponsors/amazon.png',
  '/logos/sponsors/apple.png',
  '/logos/sponsors/google.png',
  '/logos/sponsors/ibm.png',
  '/logos/sponsors/meta.png',
  '/logos/sponsors/microsoft.png',
  '/logos/sponsors/netflix.png',
  '/logos/sponsors/sales_force.png',
  '/logos/sponsors/spotify.png',
];

const PARTNER_LOGOS = [
  '/logos/partners/hp.png',
  '/logos/partners/linkedin.png',
  '/logos/partners/nvidia.png',
  '/logos/partners/samsung.png',
  '/logos/partners/slack.png',
  '/logos/partners/twitter.png',
  '/logos/partners/x.png',
];

const SPONSOR_TYPES: BrandingType[] = ['lightbox', 'banner-truss', 'banner-hanging', 'flag-wave'];
const PARTNER_TYPES: BrandingType[] = ['flag-vertical', 'banner-rollup', 'flag-vertical'];

const BRAND_COLORS = [
  '#ffffff', // White
  '#1e3a8a', // Navy Blue
  '#b91c1c', // Deep Red
  '#047857', // Emerald Green
  '#c2410c', // Orange
  '#334155', // Slate
];

export function BrandingManager({ hallSize = 'large' }: BrandingManagerProps) {

  const brandingElements = useMemo(() => {
    const elements: any[] = []; // Use 'any' or proper type if imported

    // Init occupied with known Special Zones and Pavilions
    // Special Zones:
    const occupiedPositions: [number, number, number][] = [
       [0, 0, -50], [50, 0, -25], [-50, 0, 10], [50, 0, 40], [0, 0, 60]
    ];
    const minDistance = 2; // Minimum distance between flags

    // Helper to check distance
    const isTooClose = (pos: [number, number, number]) => {
      // Check against self & special zones
      for (const existing of occupiedPositions) {
        const dx = existing[0] - pos[0];
        const dz = existing[2] - pos[2];
        // 5m clearance from Special Zones
        if (Math.sqrt(dx * dx + dz * dz) < 5) return true;
      }

      // Check against current elements
      for (const el of elements) {
         const dx = el.position[0] - pos[0];
         const dz = el.position[2] - pos[2];
         if (Math.sqrt(dx * dx + dz * dz) < minDistance) return true;
      }

      // Check against known structures (Pavilions, Stalls, Zones)
      // Pavilions center at +/-15
      if (Math.abs(pos[0]) < 25 && Math.abs(pos[2]) < 25) return true;

      return false;
    };

    // 1. PRIME SPONSOR LOCATIONS (Intersections of main paths)
    // Paths are at x = -30, 0, 30 and z = -30, 0, 30
    const primeIntersections: [number, number][] = [
      [-30, -30], [-30, 30], [30, -30], [30, 30], // Corners of inner ring
      [0, -45], [0, 45], [-45, 0], [45, 0], // Outer limits axes
    ];

    primeIntersections.forEach((coord, i) => {
      if (elements.length >= (hallSize === 'large' ? 40 : 15)) return;

      const type = SPONSOR_TYPES[i % SPONSOR_TYPES.length];
      const logo = SPONSOR_LOGOS[i % SPONSOR_LOGOS.length];

      // Add slight offset so it's not Dead Center of the path
      const offsetX = (Math.random() - 0.5) * 4;
      const offsetZ = (Math.random() - 0.5) * 4;

      const pos: [number, number, number] = [coord[0] + offsetX, 0, coord[1] + offsetZ];

      if (!isTooClose(pos)) {
        // occupiedPositions.push(pos); // No longer needed as we check 'elements' directly now
        elements.push({
          id: `sponsor-prime-${i}`,
          type,
          position: pos,
          // Face the camera (45 degrees) with slight variation
          rotation: [0, Math.PI / 4 + (Math.random() - 0.5) * 0.2, 0],
          logoUrl: logo,
          color: BRAND_COLORS[i % BRAND_COLORS.length],
          scale: 1.1 + (Math.random() - 0.5) * 0.2, // 0.9 - 1.2
        });
      }
    });

    // 2. PARTNER LOCATIONS (Along secondary paths)
    const secondaryLocs: [number, number][] = [];

    // Generate points along the red carpet lines, but offset
    const pathLines = [-30, 30]; // 0 is usually clear for walking

    // Along X axis paths
    pathLines.forEach(z => {
      for (let x = -60; x <= 60; x += 10) {
        if (Math.random() > 0.6) { // 40% chance
           secondaryLocs.push([x, z + (Math.random() > 0.5 ? 3 : -3)]); // 3m offset from path center
        }
      }
    });

    // Along Z axis paths
    pathLines.forEach(x => {
      for (let z = -60; z <= 60; z += 10) {
        if (Math.random() > 0.6) {
           secondaryLocs.push([x + (Math.random() > 0.5 ? 3 : -3), z]);
        }
      }
    });

    secondaryLocs.forEach((coord, i) => {
      if (elements.length >= (hallSize === 'large' ? 40 : 15)) return;

      const pos: [number, number, number] = [coord[0], 0, coord[1]];
      if (isTooClose(pos)) return;

      const type = PARTNER_TYPES[i % PARTNER_TYPES.length];
      const logo = PARTNER_LOGOS[i % PARTNER_LOGOS.length];

      // occupiedPositions.push(pos);
      elements.push({
        id: `partner-sec-${i}`,
        type,
        position: pos,
        // Face the camera (45 degrees) with slight variation
        rotation: [0, Math.PI / 4 + (Math.random() - 0.5) * 0.2, 0],
        logoUrl: logo,
        color: BRAND_COLORS[(i + 3) % BRAND_COLORS.length],
        scale: 0.9 + (Math.random() - 0.5) * 0.2,
      });
    });

    return elements;
  }, [hallSize]);

  return (
    <>
      {brandingElements.map((el) => (
        <BrandingElement
          key={el.id}
          type={el.type}
          position={el.position}
          rotation={el.rotation}
          logoUrl={el.logoUrl}
          color={el.color}
          scale={el.scale}
        />
      ))}
    </>
  );
}
