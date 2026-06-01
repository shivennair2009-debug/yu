"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAura } from "@/context/aura-context";
import { CinematicWordReveal } from "@/components/scroll-motion";

const AUTO_ADVANCE_MS = 6000;

export default function WrappedInsightsPage() {
  const router = useRouter();
  const { result, hasResult } = useAura();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mounted, setMounted] = useState(false);

  const totalSlides = 6;

  useEffect(() => {
    setMounted(true);
    if (mounted && !hasResult) {
      router.push("/onboarding");
    }
  }, [hasResult, mounted, router]);

  useEffect(() => {
    if (!mounted || !hasResult) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => {
        if (prev >= totalSlides - 1) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, AUTO_ADVANCE_MS);
    
    return () => clearInterval(timer);
  }, [mounted, hasResult, currentSlide]);

  if (!mounted || !hasResult || !result) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 2, repeat: Infinity }} className="w-8 h-8 rounded-full bg-cyan-500 blur-md" />
      </div>
    );
  }

  const handleNext = () => {
    if (currentSlide < totalSlides - 1) setCurrentSlide(curr => curr + 1);
  };
  
  const handlePrev = () => {
    if (currentSlide > 0) setCurrentSlide(curr => curr - 1);
  };

  const handleFinish = () => {
    router.push("/profile/me"); // or /aura
  };

  const color1 = result.vibePalette[0] || "#0a0a0a";
  const color2 = result.vibePalette[2] || "#8b5cf6";
  const color3 = result.vibePalette[4] || "#ec4899";

  return (
    <main className="fixed inset-0 bg-black text-white overflow-hidden z-50 flex flex-col">
      {/* Background Ambience based on vibe palette */}
      <div className="absolute inset-0 pointer-events-none -z-10">
        <motion.div 
          className="absolute inset-0 opacity-40 blur-[120px] mix-blend-screen"
          animate={{ background: `radial-gradient(circle at 50% 50%, ${color1}, ${color3}, transparent 80%)` }}
          transition={{ duration: 2 }}
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>
      </div>

      {/* Progress Bars */}
      <div className="absolute top-4 left-4 right-4 z-20 flex gap-1.5 h-1">
        {Array.from({ length: totalSlides }).map((_, i) => (
          <div key={i} className="flex-1 bg-white/20 rounded-full overflow-hidden backdrop-blur-md">
            <motion.div 
              className="h-full bg-white"
              initial={{ width: i < currentSlide ? "100%" : "0%" }}
              animate={{ 
                width: i < currentSlide ? "100%" : i === currentSlide ? "100%" : "0%" 
              }}
              transition={{ 
                duration: i === currentSlide ? AUTO_ADVANCE_MS / 1000 : 0.3, 
                ease: i === currentSlide ? "linear" : "easeOut"
              }}
            />
          </div>
        ))}
      </div>

      {/* Tap Zones */}
      <div className="absolute inset-0 z-10 flex">
        <div className="w-1/3 h-full cursor-pointer" onClick={handlePrev} />
        <div className="w-2/3 h-full cursor-pointer" onClick={handleNext} />
      </div>

      {/* Close button */}
      <button 
        onClick={handleFinish}
        className="absolute top-8 right-6 z-30 w-8 h-8 flex items-center justify-center bg-black/40 backdrop-blur-md rounded-full border border-white/10 hover:bg-white/20 transition-colors"
      >
        ✕
      </button>

      {/* Content Area */}
      <div className="flex-1 relative pointer-events-none flex flex-col justify-center px-8 sm:px-16">
        <AnimatePresence mode="wait">
          
          {/* SLIDE 0: Intro */}
          {currentSlide === 0 && (
            <motion.div 
              key="slide0"
              initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-4"
            >
              <h2 className="text-xs font-mono tracking-[0.3em] uppercase text-white/50 mb-8">Signal Acquired</h2>
              <h1 className="text-4xl sm:text-6xl font-display font-medium leading-tight">
                <CinematicWordReveal text={`Welcome to the nexus, ${result.name}.`} />
              </h1>
              <p className="text-lg text-white/60 max-w-lg mx-auto">
                <CinematicWordReveal text="We analyzed your fragments. Your aesthetic identity is ready." delay={1} />
              </p>
            </motion.div>
          )}

          {/* SLIDE 1: Aura Score & Avatar */}
          {currentSlide === 1 && (
            <motion.div 
              key="slide1"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center text-center space-y-8"
            >
              <h2 className="text-xs font-mono tracking-widest text-white/50 uppercase">Your Aura Output</h2>
              
              <div className="relative w-48 h-48 rounded-full overflow-hidden border border-white/20 shadow-[0_0_80px_rgba(255,255,255,0.1)]">
                {result.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={result.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-cyan-400/20 to-purple-600/20" />
                )}
                <div className="absolute inset-0 bg-black/20 mix-blend-overlay" />
              </div>

              <div>
                <motion.h1 
                  initial={{ scale: 0.8 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.5 }}
                  className="text-7xl sm:text-9xl font-extrabold tracking-tighter"
                  style={{ color: color2 }}
                >
                  {result.auraScore}
                </motion.h1>
                <p className="text-xl sm:text-2xl mt-4 font-light text-white/80">
                  Top 5% Resonance
                </p>
              </div>
            </motion.div>
          )}

          {/* SLIDE 2: Archetype & Tags */}
          {currentSlide === 2 && (
            <motion.div 
              key="slide2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.8 }}
              className="space-y-8 text-left"
            >
              <h2 className="text-xs font-mono tracking-[0.2em] uppercase" style={{ color: color3 }}>
                Primary Archetype
              </h2>
              <h1 className="text-5xl sm:text-7xl font-display font-medium leading-[1.1] max-w-xl">
                You are <br/><span className="font-extrabold italic">{result.auraTitle}.</span>
              </h1>
              
              <div className="pt-8">
                <p className="text-sm font-mono text-white/50 uppercase mb-4 tracking-widest">Aesthetic Signatures</p>
                <div className="flex flex-col gap-3">
                  {result.aestheticTags.map((tag, i) => (
                    <motion.div 
                      key={tag}
                      initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + (i * 0.2) }}
                      className="text-2xl sm:text-4xl font-light"
                    >
                      {tag}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* SLIDE 3: Traits & Movie Character */}
          {currentSlide === 3 && (
            <motion.div 
              key="slide3"
              initial={{ opacity: 0, filter: "blur(20px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(20px)" }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-12"
            >
              <div className="space-y-4">
                <h2 className="text-xs font-mono tracking-widest text-white/50 uppercase">Cinematic Persona</h2>
                <h1 className="text-3xl sm:text-5xl font-display font-medium mx-auto max-w-2xl leading-snug">
                  "{result.movieCharacterType}"
                </h1>
              </div>

              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
                  <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest mb-2">Main Character Energy</p>
                  <p className="text-4xl font-light">{result.mainCharacterEnergy}%</p>
                </div>
                <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
                  <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest mb-2">Social Vibe</p>
                  <p className="text-lg font-light leading-tight">{result.socialVibe}</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* SLIDE 4: Soundtrack */}
          {currentSlide === 4 && (
            <motion.div 
              key="slide4"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center justify-center text-center space-y-8 h-full"
            >
              {/* Visual Equalizer mock */}
              <div className="flex items-end justify-center gap-1.5 h-32 mb-8">
                {[...Array(12)].map((_, i) => (
                  <motion.div 
                    key={i}
                    className="w-2 rounded-t-full bg-white/80"
                    animate={{ height: [10, Math.random() * 80 + 20, 10] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.1 }}
                  />
                ))}
              </div>

              <h2 className="text-xs font-mono tracking-[0.2em] uppercase text-cyan-400">Sonic Identity</h2>
              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight max-w-2xl">
                {result.soundtrackTitle}
              </h1>
              <p className="text-lg text-white/60 max-w-md mx-auto leading-relaxed">
                {result.soundtrackMood}
              </p>
            </motion.div>
          )}

          {/* SLIDE 5: Final CTA */}
          {currentSlide === 5 && (
            <motion.div 
              key="slide5"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center text-center space-y-12"
            >
              <div className="w-full max-w-sm aspect-[4/5] rounded-[2rem] border border-white/20 bg-gradient-to-br from-black/80 to-black/40 backdrop-blur-2xl p-8 flex flex-col justify-between shadow-[0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden relative">
                <div className="absolute inset-0 opacity-30" style={{ background: `linear-gradient(135deg, ${color1}, ${color2})`}} />
                
                <div className="relative z-10 text-left space-y-2">
                  <p className="text-[10px] font-mono tracking-widest uppercase text-white/50">Yu Identity</p>
                  <h2 className="text-3xl font-bold leading-tight">{result.auraTitle}</h2>
                  <p className="text-sm text-white/70">{result.name}</p>
                </div>

                <div className="relative z-10 text-left space-y-4">
                  <div className="h-px bg-white/10 w-full" />
                  <div>
                    <p className="text-[10px] font-mono tracking-widest uppercase text-white/50 mb-1">Aura Score</p>
                    <p className="text-4xl font-light">{result.auraScore}</p>
                  </div>
                </div>
              </div>

              <button 
                onClick={handleFinish}
                className="pointer-events-auto px-10 py-5 rounded-full bg-white text-black font-bold tracking-wider hover:scale-105 transition-transform"
              >
                Enter Your Profile
              </button>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </main>
  );
}
