"use client";

import { motion, useReducedMotion, useMotionValue, useMotionTemplate } from "framer-motion";
import type { HTMLMotionProps, Transition } from "framer-motion";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { useState } from "react";

type GlassVariant = "panel" | "card" | "quiet";
type GlassPadding = "sm" | "md" | "lg";

type LiquidGlassCardProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  padding?: GlassPadding;
  variant?: GlassVariant;
};

type LiquidGlassPanelProps = HTMLMotionProps<"main"> & {
  children: ReactNode;
  padding?: GlassPadding;
};

const variantClasses: Record<GlassVariant, string> = {
  panel: "rounded-[2rem] [--glass-shadow:rgba(0,0,0,0.46)] [--glass-tint:rgba(18,18,18,0.5)]",
  card: "rounded-2xl [--glass-shadow:rgba(0,0,0,0.34)] [--glass-tint:rgba(18,18,18,0.42)]",
  quiet: "rounded-xl [--glass-shadow:rgba(0,0,0,0.24)] [--glass-tint:rgba(255,255,255,0.035)]",
};

const paddingClasses: Record<GlassPadding, string> = {
  sm: "p-5 sm:p-6",
  md: "p-6 sm:p-8",
  lg: "px-8 py-12 sm:px-12 sm:py-16",
};

const glassTransition: Transition = {
  duration: 0.4,
  ease: [0.22, 1, 0.36, 1],
};

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function useGlassMotion() {
  const shouldReduceMotion = useReducedMotion();

  return {
    initial: shouldReduceMotion ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    whileHover: shouldReduceMotion ? undefined : { y: -4, scale: 1.015 },
    transition: glassTransition,
  };
}

export function LiquidGlassCard({
  children,
  className,
  padding = "md",
  variant = "card",
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
  ...props
}: LiquidGlassCardProps) {
  const motionProps = useGlassMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
    if (onMouseMove) onMouseMove(e);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(true);
    if (onMouseEnter) onMouseEnter(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    setIsHovered(false);
    if (onMouseLeave) onMouseLeave(e);
  };

  return (
    <motion.div
      {...motionProps}
      {...props}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "liquid-glass-card border group/card",
        variantClasses[variant],
        paddingClasses[padding],
        className,
      )}
    >
      {/* Background Spotlight glows */}
      {/* Background Spotlight glows */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300"
        style={{
          background: useMotionTemplate`radial-gradient(250px circle at ${mouseX}px ${mouseY}px, rgba(214, 195, 161, 0.08), transparent 80%)`,
        }}
      />
      <motion.div
        className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500"
        style={{
          background: useMotionTemplate`radial-gradient(120px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.04), transparent 80%)`,
        }}
      />
      {/* Edge border glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 group-hover/card:opacity-100 transition-opacity duration-300"
        style={{
          padding: "1px",
          background: useMotionTemplate`radial-gradient(180px circle at ${mouseX}px ${mouseY}px, rgba(214, 195, 161, 0.35), transparent 70%)`,
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      {children}
    </motion.div>
  );
}

export function LiquidGlassPanel({
  children,
  className,
  padding = "lg",
  ...props
}: LiquidGlassPanelProps) {
  const motionProps = useGlassMotion();

  return (
    <motion.main
      {...motionProps}
      {...props}
      className={cn(
        "liquid-glass-card border",
        variantClasses.panel,
        paddingClasses[padding],
        className,
      )}
    >
      {children}
    </motion.main>
  );
}

export function LiquidGlassCardHeader({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return <div className={cn("stack-gap-sm", className)} {...props} />;
}

export function LiquidGlassCardFooter({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        "mt-auto flex flex-col gap-4 pt-8 text-base font-semibold sm:flex-row",
        className,
      )}
      {...props}
    />
  );
}
