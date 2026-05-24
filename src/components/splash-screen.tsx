"use client";

import { useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function SplashScreen() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null); // Shared container for Logo + Line + Text
  const driverRef = useRef<HTMLDivElement>(null); // The 'O'
  const lettersRef = useRef<HTMLDivElement>(null); // Container for PEXN
  const lineRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
      });

      // --- INITIAL STATES ---

      // 'O' starts centered in the container (which is centered on screen)
      // Visual center of "OPEXN" is roughly the 'E'.
      // If container is 5em wide, center is 2.5em.
      // O needs to start at 2.5em (center) and move to 0 (left).

      gsap.set(driverRef.current, {
        scale: 0.3,
        left: "50%", // Start at center of container
        xPercent: -50,
        top: "0%",
        rotation: 0,
      });

      // Letters Start Invisible
      gsap.set(".passenger", {
        opacity: 0,
        scale: 0.5,
        y: 20,
      });

      // Line starts scaleX 0
      gsap.set(lineRef.current, {
        scaleX: 0,
        transformOrigin: "left center",
      });

      // Text invisible
      gsap.set(textRef.current, {
        opacity: 0,
        y: -40,
      });

      // --- ANIMATION SEQUENCE ---

      // 1. 'O' Enlarge to 3x and Rotate
      tl.to(driverRef.current, {
        scale: 3,
        rotation: 360 * 2,
        duration: 1.5,
        ease: "power1.out",
      });

      // 2. 'O' moves to left (Start of "OPEXN")
      tl.to(driverRef.current, {
        left: "0%", // Move to left edge of container
        xPercent: 0,
        scale: 1,
        rotation: "+=360",
        duration: 1,
        ease: "power1.inOut",
      });

      // 3. Chain Reaction Reveal: P from O, E from P, X from E, N from X
      const passengerElements = gsap.utils.toArray<HTMLElement>(".passenger");

      // Target positions: each letter is 1em wide, with 0.5rem gap between them
      const offsets = [
        "calc(1em + 0.5rem)",    // P
        "calc(2em + 1rem)",       // E
        "calc(3em + 1.5rem)",     // X
        "calc(4em + 2rem)"        // N
      ];

      passengerElements.forEach((el, i) => {
        const finalX = offsets[i];
        const targets = passengerElements.slice(i);

        // Individual fade-in
        tl.to(
          el,
          {
            opacity: 1,
            duration: 0.3,
          },
          i === 0 ? "-=0.5" : ">-0.3"
        );

        tl.to(
          targets,
          {
            left: finalX, // Animate 'left' directly since we use absolute positioning
            scale: 1,
            y: 0,
            duration: 0.9,
            ease: "power1.out",
          },
          "<"
        );
      });

      // 4. Line expansion
      tl.to(
        lineRef.current,
        {
          scaleX: 1,
          duration: 1.5,
          ease: "power2.out",
        },
        "-=0.2"
      );

      // 5. Text Reveal
      tl.to(
        textRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          ease: "power2.out",
        },
        "-=0.5"
      );

      // 6. Pause
      tl.to({}, { duration: 0.2 });

      // 7. Zoom out / Transition
      tl.to(containerRef.current, {
        scale: 1000,
        opacity: 0,
        duration: 1.5,
        ease: "power4.in",
        onComplete: () => {
             if (containerRef.current) containerRef.current.style.display = 'none';
             router.push("/exhibition");
        }
      });
    },
    { scope: containerRef }
  );

  const passengers = [
    { char: "P", img: "/letter/P.png" },
    { char: "E", img: "/letter/E.png" },
    { char: "X", img: "/letter/X.png" },
    { char: "N", img: "/letter/N.png" },
  ];

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black overflow-hidden font-sans select-none"
    >
      <div className="relative w-full h-full text-[60px] md:text-[80px] lg:text-[100px] flex items-center justify-center">

        {/* SHARED CONTENT CONTAINER - Centered on screen */}
        {/* Width = 5 letters (1em each) + 4 gaps (0.5rem each) = 5em + 2rem */}
        <div
            ref={contentRef}
            className="relative h-[1em]"
            style={{ width: "calc(5em + 2rem)" }}
        >
            {/* O - The Driver */}
            <div
            ref={driverRef}
            className="absolute w-[1em] h-[1em] z-20"
            // Initial position set by GSAP (center of this container)
            >
            <div className="relative w-full h-full">
                <Image
                src="/letter/O.png"
                alt="O"
                fill
                className="object-contain"
                priority
                />
            </div>
            </div>

            {/* Passengers (PEXN) */}
            <div ref={lettersRef} className="absolute inset-0 z-10">
            {passengers.map((item, i) => {
                // Initial positions (will be animated)
                // They start near O (which starts at center, then moves left).
                // Actually GSAP handles the reveal.
                return (
                <div
                    key={i}
                    className="passenger absolute top-0 w-[1em] h-[1em]"
                    style={{
                    left: "0.5em", // Start somewhat left, will animate to correct spot
                    zIndex: 10 - i,
                    opacity: 0,
                    }}
                >
                    <Image
                    src={item.img}
                    alt={item.char}
                    fill
                    className="object-contain"
                    priority
                    />
                </div>
                );
            })}
            </div>

            {/* Line & Text */}
            <div className="absolute left-0 bottom-0 w-full h-[1em] z-0 pointer-events-none">
                {/* The Line */}
                <div
                    ref={lineRef}
                    className="absolute bottom-[-0.2em] left-[-0.5em] h-1 md:h-1.5 bg-linear-to-r from-cyan-400 to-blue-600 rounded-full w-[120%] origin-left"
                    style={{ transform: "scaleX(0)" }}
                />

                {/* Virtual Exhibition Text */}
                <div
                    ref={textRef}
                    className="absolute top-[1.2em] left-0 w-full text-center pointer-events-auto"
                >
                    <h2 className="text-[0.32em] font-light tracking-[0.2em] text-transparent bg-clip-text bg-linear-to-r from-cyan-200 via-white to-cyan-200 uppercase font-(family-name:--font-outfit) whitespace-nowrap">
                    Virtual Exhibition
                    </h2>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
