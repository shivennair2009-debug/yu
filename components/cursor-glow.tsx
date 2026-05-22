"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

export function CursorGlow() {
  const shouldReduceMotion = useReducedMotion();
  const pointerX = useMotionValue(-240);
  const pointerY = useMotionValue(-240);
  const x = useSpring(pointerX, { stiffness: 120, damping: 26, mass: 0.4 });
  const y = useSpring(pointerY, { stiffness: 120, damping: 26, mass: 0.4 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || !window.matchMedia("(pointer: fine)").matches) {
      return;
    }

    function handlePointerMove(event: PointerEvent) {
      pointerX.set(event.clientX - 152);
      pointerY.set(event.clientY - 152);
      setIsVisible(true);
    }

    function handlePointerLeave() {
      setIsVisible(false);
    }

    window.addEventListener("pointermove", handlePointerMove);
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [pointerX, pointerY, shouldReduceMotion]);

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="cursor-glow"
      style={{ x, y }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.24, ease: "easeOut" }}
    />
  );
}
