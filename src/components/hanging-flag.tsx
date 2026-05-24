"use client"

import { useEffect, useState } from "react"

export default function HangingFlag() {
  const [flagCount, setFlagCount] = useState(30)
  const [randomColors, setRandomColors] = useState<string[]>([])

  // 5 distinct colors palette
  const FLAG_COLORS = [
    "#E63946", // Red
    "#457B9D", // Blue
    "#2A9D8F", // Teal
    "#E9C46A", // Yellow
    "#F4A261", // Orange
  ]

  useEffect(() => {
    const updateFlagCount = () => {
      const width = window.innerWidth
      let count = 30
      if (width < 640) {
        count = 9 // Small screens - fewer flags, more gap
      } else if (width < 1024) {
        count = 16 // Medium screens - moderate gap
      } else {
        count = 30 // Large screens - original count
      }
      setFlagCount(count)

      // Generate random colors whenever count changes or on init
      const colors = Array.from({ length: count }, () =>
        FLAG_COLORS[Math.floor(Math.random() * FLAG_COLORS.length)]
      )
      setRandomColors(colors)
    }

    updateFlagCount()
    window.addEventListener("resize", updateFlagCount)
    return () => window.removeEventListener("resize", updateFlagCount)
  }, [])

  const flags = Array.from({ length: flagCount }, (_, i) => i)

  return (
    <section
      className="absolute w-full h-auto flex flex-col items-center justify-start overflow-hidden"
    >
      {/* Decorative Banner Container */}
      <div className="relative w-full flex justify-center">
        <div
          className="relative w-full"
          style={{
            animation: `ropeWave 3s ease-in-out infinite`,
          }}
        >
          {/* Rope line */}
          <div
            className="absolute top-0 w-full h-px shadow-sm rounded-full"
            style={{
              backgroundColor: "#D4C4B0",
            }}
          />

          {/* Flags Container - anchored to rope */}
          <div className="relative w-full h-20 md:h-24 flex items-start justify-center pointer-events-auto">
            {flags.map((index) => {
              const rotations = [-8, -4, 0, 4, 8, 12, -6, 2, 10, -2, 6, -10]
              const rotation = rotations[index % rotations.length]
              // Default to first color if randomColors not yet populated (though useEffect runs fast)
              const flagColor = randomColors[index] || FLAG_COLORS[0]

              return (
                <div
                  key={index}
                  className="absolute transition-transform duration-300 hover:scale-110"
                  style={{
                    left: `${(index / (flagCount - 1)) * 100}%`,
                    transform: `translateX(-50%)`,
                  }}
                >
                  {/* Triangle Flag - positioned at rope level with no gap */}
                  <div
                    style={{
                      width: 0,
                      height: 0,
                      borderLeft: "23px solid transparent",
                      borderRight: "23px solid transparent",
                      borderTop: `40px solid ${flagColor}`,
                      filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.15))",
                    }}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* CSS for rope wave animation */}
      <style>{`
        @keyframes ropeWave {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(8px);
          }
        }
      `}</style>
    </section>
  )
}
