"use client";

import { motion, type Easing } from "motion/react";
import Image from "next/image";

interface BeachFlagBannerProps {
  title?: string;
  logos?: string[];
  mirrored?: boolean;
}

export default function BeachFlagBanner({
  title = "SPONSORS",
  logos = [],
  mirrored = false,
}: BeachFlagBannerProps) {
  // Waving animation for the flag
  const waveAnimation = {
    animate: {
      d: [
        // Original shape - rectangle
        "M 8 12 L 140 12 L 140 700 L 8 700 L 8 12 Z",
        // Wave out
        "M 8 12 L 145 15 L 142 705 L 8 700 L 8 12 Z",
        // Wave in
        "M 8 12 L 135 10 L 138 695 L 8 700 L 8 12 Z",
        // Back to original
        "M 8 12 L 140 12 L 140 700 L 8 700 L 8 12 Z",
      ],
    },
    transition: {
      d: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut" as Easing,
      },
    },
  };

  // Text container wave animation
  const textWaveAnimation = {
    animate: {
      x: [0, 4, -2, 0],
      skewX: [0, 1, -0.5, 0],
    },
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut" as Easing,
    },
  };

  return (
    <div className="flex items-start gap-0 relative mt-[7vh] -ml-[2.2vh]">
      {/* Pole and Base */}
      <div
        className="relative flex flex-col items-center"
        style={{ zIndex: 10 }}
      >
        {/* Golden Glowing Orb */}
        <div
          className="absolute -top-[2vh] w-[2.5vh] h-[2.5vh] rounded-full z-20"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, #FFFACD, #FFD700, #DAA520)",
            boxShadow:
              "0 0 15px 5px rgba(255, 215, 0, 0.5), inset 0 2px 4px rgba(255, 255, 255, 0.9)",
          }}
        />

        {/* Full-height pole extending from base to top of flag */}
        <div
          className="w-[1.1vh] rounded-t-full"
          style={{
            height: "90vh",
            background:
              "linear-gradient(90deg, #9CA3AF 0%, #6B7280 20%, #4B5563 50%, #374151 80%, #1F2937 100%)",
            boxShadow:
              "inset -1px 0 3px rgba(255,255,255,0.15), inset 2px 0 3px rgba(0,0,0,0.4), 3px 4px 12px rgba(0,0,0,0.3)",
          }}
        />

        {/* Pole connector ring */}
        <div
          className="w-[2.2vh] h-[1.1vh] rounded-sm"
          style={{
            background: "linear-gradient(180deg, #4B5563 0%, #1F2937 100%)",
            boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
          }}
        />

        {/* 3D Base with perspective */}
        <div
          className="relative"
          style={{
            transform: "perspective(800px) rotateX(12deg)",
            marginTop: "0.2vh",
          }}
        >
          <div
            className="w-[14vh] h-[2.2vh] rounded-sm"
            style={{
              background:
                "linear-gradient(180deg, #4B5563 0%, #374151 30%, #1F2937 70%, #111827 100%)",
            }}
          />
        </div>

        {/* Ground shadow */}
        <div
          className="w-[19vh] h-[1.8vh] mt-[0.5vh]"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at center, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.15) 50%, transparent 75%)",
            transform: "scaleY(0.4)",
          }}
        />
      </div>

      {/* Flag Container - Positioned to the right of the pole */}
      <div
        className="absolute w-[25vh] flex items-start justify-center"
        style={{
          height: "80vh",
          left: "7vh",
          top: "-0.7vh",
        }}
      >
        {/* SVG for the rectangular flag with enhanced 3D effect */}
        <svg
          viewBox="0 0 190 720"
          className="absolute inset-0 w-full h-full"
          style={{ filter: "drop-shadow(8px 12px 20px rgba(0,0,0,0.28))" }}
        >
          <defs>
            <radialGradient
              id={`verticalShading-${mirrored ? 'right' : 'left'}`}
              cx="50%"
              cy="50%"
              r="75%"
            >
              <stop
                offset="0%"
                style={{ stopColor: "#4ECDC4", stopOpacity: 1 }}
              />
              <stop
                offset="40%"
                style={{ stopColor: "#45B7AF", stopOpacity: 1 }}
              />
              <stop
                offset="100%"
                style={{ stopColor: "#297A73", stopOpacity: 1 }}
              />
            </radialGradient>
          </defs>

          {/* Base flag layer */}
          <motion.path
            d="M 8 12 L 140 12 L 140 700 L 8 700 L 8 12 Z"
            fill={`url(#verticalShading-${mirrored ? 'right' : 'left'})`}
            stroke="#256D66"
            strokeWidth="1"
            animate={waveAnimation.animate}
            transition={waveAnimation.transition}
          />
        </svg>

        {/* Content Container */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ clipPath: "polygon(5% 2%, 95% 2%, 95% 98%, 5% 98%)" }}
          animate={textWaveAnimation.animate}
          transition={textWaveAnimation.transition}
        >
          <div
            className="flex flex-col gap-[1vh] items-center justify-start"
            style={{
              transform: `translateX(-2.3vh)${mirrored ? " scaleX(-1)" : ""}`, // Moved inward (left)
            }}
          >
            {/* Title */}
            <span
              className="block text-white font-black"
              style={{
                fontSize: "2vh",
                fontWeight: "900",
                letterSpacing: "2px",
                textShadow: `
                  2px 3px 5px rgba(0,0,0,0.35),
                  0 0 25px rgba(0,0,0,0.15),
                  1px 1px 0 rgba(0,0,0,0.12)
                `,
                fontFamily:
                  "'Inter', 'Helvetica Neue', system-ui, -apple-system, sans-serif",
              }}
            >
              {title}
            </span>

            {/* Separator line */}
            <div
              className="w-[9vh] h-0.5 mb-[1vh]"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)",
              }}
            />

            {/* Items list (Logos) */}
            {logos.map((logo, idx) => (
              <div
                key={idx}
                className="relative flex items-center justify-center mb-[0.8vh]"
                style={{
                  width: "9vh",
                  height: "6.7vh",
                }}
              >
                <Image
                  src={logo}
                  alt="Logo"
                  fill
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
