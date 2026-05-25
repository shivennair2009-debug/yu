"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { useEffect } from "react";

export function BackgroundElements() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Calculate normalized mouse coordinates (-0.5 to 0.5)
      mouseX.set((e.clientX / window.innerWidth) - 0.5);
      mouseY.set((e.clientY / window.innerHeight) - 0.5);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Springy dampening for smooth mouse response
  const springConfig = { stiffness: 25, damping: 20 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  const { scrollYProgress } = useScroll();

  // Scroll offsets for vertical parallax (different speeds/directions)
  const scrollY1 = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const scrollY2 = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const scrollY3 = useTransform(scrollYProgress, [0, 1], [0, -80]);

  // Mouse displacement translations
  const mouseX1 = useTransform(mouseXSpring, (x) => x * 70);
  const mouseY1 = useTransform(mouseYSpring, (y) => y * 70);

  const mouseX2 = useTransform(mouseXSpring, (x) => x * -50);
  const mouseY2 = useTransform(mouseYSpring, (y) => y * -50);

  const mouseX3 = useTransform(mouseXSpring, (x) => x * 40);
  const mouseY3 = useTransform(mouseYSpring, (y) => y * 40);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Background Accent Grid */}
      <div 
        className="absolute inset-0 opacity-[0.015] bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:120px_120px]" 
      />

      {/* Layer 1: Ambient Accent Orb (Top Left) */}
      <motion.div
        style={{
          x: mouseX1,
          y: useTransform(scrollY1, (y) => y + 20),
        }}
        className="absolute top-[8%] left-[2%] w-[50vw] h-[50vw] rounded-full bg-[radial-gradient(circle,rgba(214,195,161,0.09)_0%,transparent_70%)] filter blur-[70px]"
      />

      {/* Layer 2: Ambient Cyan Orb (Bottom Right) */}
      <motion.div
        style={{
          x: mouseX2,
          y: useTransform(scrollY2, (y) => y - 60),
        }}
        className="absolute bottom-[10%] right-[2%] w-[55vw] h-[55vw] rounded-full bg-[radial-gradient(circle,rgba(61,161,178,0.08)_0%,transparent_70%)] filter blur-[90px]"
      />

      {/* Layer 3: Glass Accent Pill (Floating Center-Right) */}
      <motion.div
        style={{
          x: mouseX3,
          y: scrollY3,
          rotate: 35,
        }}
        className="absolute top-[35%] right-[10%] w-[260px] h-[520px] rounded-[130px] border border-white/[0.035] bg-white/[0.008] shadow-[inset_0_1px_24px_rgba(255,255,255,0.015)] backdrop-blur-[4px] opacity-40 hidden md:block"
        animate={{
          y: [0, 20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      {/* Layer 4: Glass Accent Small Pill (Floating Mid-Left) */}
      <motion.div
        style={{
          x: mouseX1,
          y: scrollY1,
          rotate: -20,
        }}
        className="absolute top-[60%] left-[8%] w-[180px] h-[360px] rounded-[90px] border border-white/[0.025] bg-white/[0.005] shadow-[inset_0_1px_18px_rgba(255,255,255,0.01)] backdrop-blur-[3px] opacity-30 hidden md:block"
        animate={{
          y: [0, -25, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
