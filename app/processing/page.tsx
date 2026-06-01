"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAura } from "@/context/aura-context";

export default function ProcessingPage() {
  const router = useRouter();
  const { isSubmitting, hasResult } = useAura();
  const [isFinishing, setIsFinishing] = useState(false);

  useEffect(() => {
    // Wait for component to mount
    const timer = setTimeout(() => {
      router.push("/wrapped");
    }, 4000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="flex-1 flex flex-col items-center justify-center min-h-[80vh] relative z-10 w-full overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        
        {/* Apple Intelligence / Siri-style mesh glow */}
        <div className="relative w-64 h-64 sm:w-96 sm:h-96 flex items-center justify-center mb-16">
          <motion.div 
            className="absolute inset-0 rounded-full blur-[60px] sm:blur-[80px]"
            animate={{ 
              background: [
                "radial-gradient(circle at 50% 50%, rgba(139,92,246,0.8), rgba(236,72,153,0.4), transparent 70%)",
                "radial-gradient(circle at 60% 40%, rgba(56,189,248,0.8), rgba(139,92,246,0.4), transparent 70%)",
                "radial-gradient(circle at 40% 60%, rgba(236,72,153,0.8), rgba(56,189,248,0.4), transparent 70%)",
                "radial-gradient(circle at 50% 50%, rgba(139,92,246,0.8), rgba(236,72,153,0.4), transparent 70%)"
              ],
              scale: isFinishing ? [1, 1.2, 0] : [1, 1.1, 0.9, 1],
              rotate: [0, 90, 180, 360]
            }}
            transition={{ 
              duration: isFinishing ? 1 : 8, 
              repeat: isFinishing ? 0 : Infinity,
              ease: isFinishing ? "easeInOut" : "linear"
            }}
          />
          <motion.div 
            className="absolute inset-8 rounded-full blur-[30px] mix-blend-screen"
            animate={{ 
              background: [
                "radial-gradient(circle at 30% 70%, rgba(255,255,255,0.8), transparent 60%)",
                "radial-gradient(circle at 70% 30%, rgba(255,255,255,0.8), transparent 60%)",
                "radial-gradient(circle at 30% 70%, rgba(255,255,255,0.8), transparent 60%)"
              ],
              rotate: [360, 180, 0]
            }}
            transition={{ 
              duration: isFinishing ? 1 : 6, 
              repeat: isFinishing ? 0 : Infinity,
              ease: "linear"
            }}
          />
        </div>

        {/* Minimal Typography */}
        <motion.div 
          className="text-center space-y-4"
          animate={{ opacity: isFinishing ? 0 : 1, y: isFinishing ? -20 : 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="h-6 overflow-hidden relative">
            <motion.div
              animate={{ y: ["0%", "-33.33%", "-66.66%"] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col gap-6"
            >
              <h2 className="text-sm font-mono tracking-[0.3em] uppercase text-white/70 h-6 flex items-center justify-center">Analyzing fragments</h2>
              <h2 className="text-sm font-mono tracking-[0.3em] uppercase text-white/70 h-6 flex items-center justify-center">Mapping social traits</h2>
              <h2 className="text-sm font-mono tracking-[0.3em] uppercase text-white/70 h-6 flex items-center justify-center">Synthesizing identity</h2>
            </motion.div>
          </div>
          
          <div className="w-48 h-[1px] bg-white/10 mx-auto rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-white/60"
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>

      </div>
    </main>
  );
}
