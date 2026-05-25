"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { useState } from "react";

interface AuraCardProps {
  title: string;
  value: number; // 0 to 100
  color: string;
  delay?: number;
}

export function AuraMetricCard({ title, value, color, delay = 0 }: AuraCardProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group rounded-2xl border border-white/5 bg-white/5 backdrop-blur-xl p-6 overflow-hidden cursor-default transition-all duration-500 hover:border-white/20 hover:bg-white/10"
    >
      {/* Dynamic hover glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: useMotionTemplate`radial-gradient(200px circle at ${mouseX}px ${mouseY}px, ${color}20, transparent 80%)`,
        }}
      />

      <div className="relative z-10 flex flex-col h-full justify-between gap-4">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-foreground-muted tracking-wide uppercase">{title}</span>
          <span className="text-xl font-bold font-mono" style={{ color }}>{value}%</span>
        </div>

        {/* Animated Meter */}
        <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden relative">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: `${value}%` }}
            transition={{ duration: 1.5, delay: delay + 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 left-0 h-full rounded-full"
            style={{ backgroundColor: color, boxShadow: `0 0 10px ${color}80` }}
          />
        </div>
      </div>
    </motion.div>
  );
}

interface AestheticTagProps {
  label: string;
  delay?: number;
}

export function AestheticTag({ label, delay = 0 }: AestheticTagProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      whileHover={{ scale: 1.05 }}
      className="px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-sm font-medium text-foreground-muted hover:text-foreground hover:bg-white/10 hover:border-white/30 transition-all cursor-default"
    >
      {label}
    </motion.div>
  );
}
