"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import type { HTMLMotionProps, Transition } from "framer-motion";
import type { ReactNode } from "react";
import { useRef } from "react";

type ScrollMotionProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  delay?: number;
};

type ScrollFadeSectionProps = HTMLMotionProps<"section"> & {
  children: ReactNode;
};

const revealTransition: Transition = {
  duration: 0.7,
  ease: [0.22, 1, 0.36, 1],
};

export function ScrollReveal({
  children,
  delay = 0,
  ...props
}: ScrollMotionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 28, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.28, margin: "0px 0px -12% 0px" }}
      transition={{ ...revealTransition, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function ScrollFadeSection({
  children,
  style,
  ...props
}: ScrollFadeSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.08]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.975]);

  return (
    <motion.section
      ref={ref}
      style={shouldReduceMotion ? style : { ...style, opacity, y, scale }}
      {...props}
    >
      {children}
    </motion.section>
  );
}

type ScrollParallaxProps = HTMLMotionProps<"div"> & {
  children: ReactNode;
  offset?: number;
};

export function ScrollParallax({
  children,
  offset = 50,
  ...props
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <motion.div
      ref={ref}
      style={shouldReduceMotion ? undefined : { y }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface CinematicTextProps {
  text: string;
  className?: string;
  once?: boolean;
  delay?: number;
}

export function CinematicWordReveal({
  text,
  className = "",
  once = true,
  delay = 0,
}: CinematicTextProps) {
  const words = text.split(" ");
  const shouldReduceMotion = useReducedMotion();
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.08, 
        delayChildren: delay 
      },
    },
  };

  const childVariants = {
    hidden: {
      opacity: 0,
      y: 16,
      filter: "blur(4px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring" as const,
        damping: 18,
        stiffness: 110,
      },
    },
  };

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.2 }}
      className={`inline-flex flex-wrap ${className}`}
    >
      {words.map((word, index) => (
        <motion.span
          variants={childVariants}
          key={index}
          className="inline-block mr-[0.25em] whitespace-nowrap"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}

export function CinematicCharacterReveal({
  text,
  className = "",
  once = true,
  delay = 0,
}: CinematicTextProps) {
  const letters = Array.from(text);
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.04, 
        delayChildren: delay 
      },
    },
  };

  const childVariants = {
    hidden: {
      opacity: 0,
      y: "0.2em",
      filter: "blur(6px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        type: "spring" as const,
        damping: 20,
        stiffness: 140,
      },
    },
  };

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.2 }}
      className={`inline-block ${className}`}
    >
      {letters.map((char, index) => (
        <motion.span
          variants={childVariants}
          key={index}
          className="inline-block whitespace-pre"
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
}
