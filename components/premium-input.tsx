"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { InputHTMLAttributes, useState } from "react";
import { CinematicCharacterReveal } from "./scroll-motion";

interface PremiumInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function PremiumInput({ label, className = "", ...props }: PremiumInputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div className={`relative w-full flex flex-col gap-2 ${className}`}>
      <label className="text-xs font-bold uppercase tracking-widest text-accent ml-1">
        <CinematicCharacterReveal text={label} delay={0.1} />
      </label>
      
      <div 
        className="relative group rounded-xl overflow-hidden"
        onMouseMove={handleMouseMove}
      >
        {/* Glow effect on hover/focus */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: useMotionTemplate`radial-gradient(150px circle at ${mouseX}px ${mouseY}px, rgba(214, 195, 161, 0.15), transparent 80%)`,
          }}
        />
        
        {/* Focused glow */}
        <div 
          className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-500 ${isFocused ? 'opacity-100' : 'opacity-0'}`}
          style={{
            background: 'radial-gradient(ellipse at center, rgba(214, 195, 161, 0.08), transparent 70%)',
          }}
        />

        {/* Inner shadow/border mask */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            padding: "1px",
            background: useMotionTemplate`radial-gradient(120px circle at ${mouseX}px ${mouseY}px, rgba(214, 195, 161, 0.4), transparent 70%)`,
            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />

        {/* Focus border ring */}
        <div 
          className={`pointer-events-none absolute inset-0 z-10 rounded-xl border border-accent/40 transition-opacity duration-300 ${isFocused ? 'opacity-100' : 'opacity-0'}`}
        />

        <input
          {...props}
          onFocus={(e) => {
            setIsFocused(true);
            props.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            props.onBlur?.(e);
          }}
          className={`relative z-20 w-full bg-black/20 border border-white/10 rounded-xl px-5 py-4 text-foreground placeholder:text-foreground-muted/50 focus:outline-none focus:border-transparent transition-colors duration-300 backdrop-blur-md font-mono ${className || ''}`}
        />
      </div>
    </div>
  );
}
