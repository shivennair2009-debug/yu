"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function IntroLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Cinematic intro duration
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2400); 
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050505] backdrop-blur-3xl"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(20px)", scale: 1.05 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative flex flex-col items-center justify-center">
            <motion.div
              className="absolute w-40 h-40 rounded-full bg-accent mix-blend-screen filter blur-[50px] opacity-20"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ 
                scale: [1, 1.2, 1.1],
                opacity: [0.3, 0.6, 0.4]
              }}
              transition={{
                duration: 2.4,
                ease: "easeInOut"
              }}
            />
            
            <motion.h1
              className="relative z-10 text-5xl font-extrabold tracking-tighter text-foreground sm:text-6xl"
              initial={{ opacity: 0, y: 15, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.3, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              yu
            </motion.h1>
            
            <motion.div
              className="relative z-10 mt-8 h-[1px] bg-white/10 overflow-hidden w-32"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 128, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1.5, ease: "easeInOut" }}
            >
              <motion.div
                className="absolute left-0 top-0 h-full bg-accent shadow-[0_0_10px_rgba(214,195,161,0.8)]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.8, duration: 1.4, ease: "circInOut" }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
