"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
  xOffset: number;
  yOffset: number;
}

export function AmbientParticles() {
  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setMounted(true);
    
    const colors = [
      "rgba(6, 182, 212, 0.6)", // cyan
      "rgba(139, 92, 246, 0.6)", // violet
      "rgba(255, 255, 255, 0.4)", // white
    ];

    const newParticles: Particle[] = Array.from({ length: 45 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // 0-100vw
      y: Math.random() * 100, // 0-100vh
      size: Math.random() * 3 + 1, // 1px to 4px
      color: colors[Math.floor(Math.random() * colors.length)],
      duration: Math.random() * 25 + 20, // 20 to 45 seconds
      delay: Math.random() * -20, // Negative delay to pre-warm animation
      xOffset: (Math.random() - 0.5) * 150, // Drift horizontally
      yOffset: -(Math.random() * 300 + 200), // Drift upwards
    }));
    
    setParticles(newParticles);
  }, []);

  if (!mounted) return null;

  return (
    <div 
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden mix-blend-screen" 
      aria-hidden="true"
    >
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full blur-[2px]"
          style={{
            left: `${p.x}vw`,
            top: `${p.y}vh`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          }}
          animate={{
            y: [0, p.yOffset],
            x: [0, p.xOffset],
            opacity: [0, 0.8, 0],
            scale: [0.8, 1.2, 0.8],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}
