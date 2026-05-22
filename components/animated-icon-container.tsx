"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type IconVariant = "accent" | "cyan" | "white";

interface AnimatedIconContainerProps {
  children: ReactNode;
  variant?: IconVariant;
  className?: string;
}

const variantStyles: Record<IconVariant, {
  bg: string;
  border: string;
  text: string;
  glow: string;
}> = {
  accent: {
    bg: "bg-accent/10",
    border: "border-accent/20",
    text: "text-accent",
    glow: "rgba(214, 195, 161, 0.4)",
  },
  cyan: {
    bg: "bg-cyan-200/10",
    border: "border-cyan-200/20",
    text: "text-cyan-200",
    glow: "rgba(165, 243, 252, 0.4)",
  },
  white: {
    bg: "bg-white/5",
    border: "border-white/10",
    text: "text-foreground",
    glow: "rgba(255, 255, 255, 0.2)",
  },
};

export function AnimatedIconContainer({
  children,
  variant = "accent",
  className = "",
}: AnimatedIconContainerProps) {
  const styles = variantStyles[variant];

  return (
    <div className={`relative group/icon inline-block ${className}`}>
      {/* Background breathing aura glow */}
      <div 
        className="absolute inset-0 rounded-xl filter blur-[8px] opacity-45 group-hover/icon:opacity-80 group-hover/icon:scale-125 transition-all duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${styles.glow} 0%, transparent 70%)`
        }}
      />

      {/* Main container */}
      <motion.div
        whileHover={{ 
          scale: 1.08, 
          rotate: [0, -6, 6, 0],
        }}
        transition={{ 
          type: "spring", 
          stiffness: 400, 
          damping: 14,
          rotate: {
            duration: 0.45,
            ease: "easeInOut"
          }
        }}
        className={`relative z-10 h-11 w-11 rounded-xl flex items-center justify-center border backdrop-blur-md transition-all duration-300 ${styles.bg} ${styles.border} ${styles.text} group-hover/icon:border-transparent group-hover/icon:shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]`}
      >
        {children}
      </motion.div>
    </div>
  );
}
