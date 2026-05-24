'use client';

import { useExhibitionStore } from '@/store/useExhibitionStore';
import { useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

export function TransitionManager() {
  const { selectedBuilding, transitioning, setTransitioning } = useExhibitionStore();
  const router = useRouter();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (selectedBuilding) {
      // If we are already transitioning for this building, do nothing.
      // Or rather, we want to ensure the timeout runs exactly once per selection.

      console.log('Starting transition sequence for:', selectedBuilding);
      setTransitioning(true);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      // Wait for the camera zoom animation to finish (approx 1000ms)
      timeoutRef.current = setTimeout(() => {
        console.log('Executing navigation to:', `/exhibition-hall/${selectedBuilding}`);
        // Ensure router is available
        if (router) {
          router.push(`/exhibition-hall/${selectedBuilding}`);
        } else {
            console.error("Router is not available!");
        }
      }, 1000);

      // Cleanup on unmount or if selectedBuilding changes to null
      return () => {
        if (timeoutRef.current) {
             // We generally DON'T want to clear the timeout if the component re-renders,
             // but we DO if the component unmounts or if selectedBuilding changes.
             // However, React runs cleanup before running effect again.
             clearTimeout(timeoutRef.current);
        }
      };
    }
  }, [selectedBuilding, router, setTransitioning]);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-50 bg-black transition-opacity duration-1000 ease-in-out opacity-0`} // Keep opacity-0 to remove black screen but keep component logic
      style={{ display: 'none' }} // Or completely hide it visually
    />
  );
}
