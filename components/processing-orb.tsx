"use client";

import { motion } from "framer-motion";

export function ProcessingOrb() {
  return (
    <div className="relative w-full max-w-sm aspect-square mx-auto flex items-center justify-center">
      {/* Ambient background glow */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
          rotate: [0, 90, 180, 270, 360],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute inset-0 rounded-full bg-cyan-500/20 blur-[100px]"
      />
      
      {/* Outer spinning ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute inset-4 rounded-full border border-cyan-500/20 border-t-cyan-400/80"
      />
      
      {/* Inner opposing ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="absolute inset-8 rounded-full border border-purple-500/20 border-b-purple-400/80"
      />

      {/* The Core Orb */}
      <motion.div
        animate={{
          scale: [0.95, 1.05, 0.95],
          boxShadow: [
            "0 0 40px rgba(6, 182, 212, 0.4)",
            "0 0 80px rgba(6, 182, 212, 0.8), 0 0 40px rgba(168, 85, 247, 0.5)",
            "0 0 40px rgba(6, 182, 212, 0.4)"
          ]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="relative z-10 w-32 h-32 rounded-full bg-gradient-to-br from-cyan-300 via-cyan-600 to-purple-900 shadow-[inset_0_-10px_20px_rgba(0,0,0,0.5)] overflow-hidden"
      >
        {/* Core highlight reflection */}
        <div className="absolute top-2 left-4 w-12 h-6 bg-white/40 rounded-full blur-[2px] transform -rotate-45" />
        
        {/* Core liquid swirl */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[-50%] bg-[conic-gradient(from_90deg,transparent,rgba(255,255,255,0.3),transparent)] blur-xl"
        />
      </motion.div>
    </div>
  );
}
