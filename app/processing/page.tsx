"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ProcessingOrb } from "@/components/processing-orb";
import { useAura } from "@/context/aura-context";

const MESSAGES = [
  "Analyzing emotional patterns...",
  "Detecting aesthetic signatures...",
  "Building personality spectrum...",
  "Generating cinematic identity...",
  "Mapping social aura...",
  "Constructing mood profile...",
  "Finalizing analysis..."
];

export default function ProcessingPage() {
  const router = useRouter();
  const { isSubmitting, hasResult } = useAura();
  const [messageIndex, setMessageIndex] = useState(0);
  const [isFinishing, setIsFinishing] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => {
        if (prev === MESSAGES.length - 1) {
          return prev;
        }
        return prev + 1;
      });
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // If we've finished submitting and have a result, wrap up the sequence
    if (!isSubmitting && hasResult && !isFinishing) {
      setIsFinishing(true);
      // Wait 1 second for final animation to finish before pushing
      const timeout = setTimeout(() => {
        router.push("/aura");
      }, 1000);

      return () => clearTimeout(timeout);
    }
    
    // Fallback: If someone visits directly without submitting, push them after a short delay
    if (!isSubmitting && !hasResult) {
      const timeout = setTimeout(() => {
        router.push("/aura");
      }, 4000);
      return () => clearTimeout(timeout);
    }
  }, [isSubmitting, hasResult, isFinishing, router]);

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black selection:bg-cyan-500/30">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,1)_80%)] z-10" />
      
      {/* Immersive blur lighting */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none z-0"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-violet-500/10 rounded-full blur-[80px] pointer-events-none z-0"
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Particles */}
      {mounted && (
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {[...Array(25)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400/40 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, Math.random() * -100 - 50],
                opacity: [0, Math.random() * 0.5 + 0.2, 0],
                scale: [1, Math.random() * 2 + 1, 1],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                ease: "linear",
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      )}
      
      <div className="relative z-20 flex flex-col items-center justify-center space-y-12 w-full px-6">
        <ProcessingOrb />

        <div className="h-8 flex items-center justify-center w-full relative">
          <AnimatePresence mode="wait">
            <motion.p
              key={messageIndex}
              initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="absolute text-foreground-muted font-mono text-sm sm:text-base tracking-widest uppercase text-center"
            >
              {MESSAGES[Math.min(messageIndex, MESSAGES.length - 1)]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Progress bar container */}
        <div className="w-full max-w-xs mt-4 relative">
          <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden relative">
            <motion.div
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-500 to-purple-500"
              initial={{ width: "0%" }}
              animate={{ 
                width: isFinishing 
                  ? "100%" 
                  : `${Math.min(((messageIndex + 1) / MESSAGES.length) * 100, 95)}%` 
              }}
              transition={{ duration: isFinishing ? 0.5 : 1.2, ease: "easeInOut" }}
            />
          </div>
          {/* Subtle glow under progress bar */}
          <motion.div 
            className="absolute top-0 left-0 h-1 bg-cyan-500/50 blur-[4px] rounded-full"
            initial={{ width: "0%" }}
            animate={{ 
              width: isFinishing 
                ? "100%" 
                : `${Math.min(((messageIndex + 1) / MESSAGES.length) * 100, 95)}%` 
            }}
            transition={{ duration: isFinishing ? 0.5 : 1.2, ease: "easeInOut" }}
          />
        </div>
      </div>
    </main>
  );
}
