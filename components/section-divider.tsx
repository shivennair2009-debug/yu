"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

type DividerVariant = "fade" | "glow" | "scan" | "cinematic";

interface SectionDividerProps {
  variant?: DividerVariant;
  className?: string;
}

export function SectionDivider({ variant = "glow", className = "" }: SectionDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scaleX = useTransform(scrollYProgress, [0.1, 0.5], [0, 1]);
  const opacity = useTransform(scrollYProgress, [0.0, 0.3, 0.7, 1.0], [0, 1, 1, 0]);

  if (variant === "fade") {
    return (
      <div ref={ref} className={`relative h-px w-full overflow-visible ${className}`}>
        <motion.div
          style={{ scaleX, opacity }}
          className="origin-left h-full w-full bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />
      </div>
    );
  }

  if (variant === "glow") {
    return (
      <div ref={ref} className={`relative h-px w-full overflow-visible ${className}`}>
        <motion.div
          style={{ scaleX, opacity }}
          className="origin-center h-full w-full bg-gradient-to-r from-transparent via-accent/50 to-transparent"
        />
        {/* Glowing halo */}
        <motion.div
          style={{ opacity }}
          className="absolute inset-x-0 -top-2 h-5 bg-gradient-to-r from-transparent via-accent/15 to-transparent blur-md pointer-events-none"
        />
      </div>
    );
  }

  if (variant === "scan") {
    return (
      <div ref={ref} className={`relative h-px w-full overflow-hidden ${className}`}>
        {/* Static faint base line */}
        <div className="absolute inset-0 bg-white/5" />
        {/* Scanning light sweep */}
        <motion.div
          style={{ opacity }}
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 1.5 }}
          className="absolute top-0 h-full w-1/3 bg-gradient-to-r from-transparent via-accent/60 to-transparent"
        />
      </div>
    );
  }

  // Cinematic: full-bleed reveal with label
  return (
    <div ref={ref} className={`relative flex items-center gap-6 ${className}`}>
      <motion.div
        style={{ scaleX, opacity }}
        className="flex-1 h-px origin-left bg-gradient-to-r from-transparent via-white/12 to-transparent"
      />
      <motion.span
        style={{ opacity }}
        className="shrink-0 text-[9px] font-mono font-bold uppercase tracking-[0.3em] text-foreground-muted/50"
      >
        ——
      </motion.span>
      <motion.div
        style={{ scaleX, opacity }}
        className="flex-1 h-px origin-right bg-gradient-to-l from-transparent via-white/12 to-transparent"
      />
    </div>
  );
}
