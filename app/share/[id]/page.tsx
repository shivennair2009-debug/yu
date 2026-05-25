"use client";

import { useEffect, useState, use } from "react";
import { getAuraResult } from "@/lib/supabase";
import type { AuraAnalysisResult } from "@/lib/types";
import { motion } from "framer-motion";
import Link from "next/link";
import { CinematicWordReveal } from "@/components/scroll-motion";

export default function SharePage({ params }: { params: Promise<{ id: string }> }) {
  const unwrappedParams = use(params);
  const [result, setResult] = useState<AuraAnalysisResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchResult() {
      const data = await getAuraResult(unwrappedParams.id);
      setResult(data);
      setLoading(false);
    }
    fetchResult();
  }, [unwrappedParams.id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <p className="text-white/50 font-mono text-sm tracking-widest animate-pulse">
          Decrypting Aura Identity...
        </p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-6 bg-black p-6 text-center">
        <h1 className="text-2xl font-display text-white">Signal Lost</h1>
        <p className="text-foreground-muted font-mono text-sm">
          This Aura profile could not be found or has expired.
        </p>
        <Link 
          href="/"
          className="px-6 py-3 rounded-full bg-white/10 text-white font-mono text-xs uppercase tracking-widest hover:bg-white/20 transition-colors"
        >
          Scan Your Aura
        </Link>
      </div>
    );
  }

  // Determine the gradient background based on their vibe palette
  const color1 = result.vibePalette[0] || "#0a0a0a";
  const color2 = result.vibePalette[2] || "#8b5cf6";
  const color3 = result.vibePalette[4] || "#ec4899";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-12 relative overflow-hidden">
      
      {/* Background ambient lighting */}
      <div 
        className="absolute inset-0 opacity-30 blur-[150px] -z-10 mix-blend-screen"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${color2}, transparent 60%)`
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-lg aspect-[3/4] rounded-[2rem] overflow-hidden p-8 flex flex-col justify-between border border-white/10 shadow-2xl"
      >
        {/* Card Background gradient */}
        <div 
          className="absolute inset-0 opacity-80 -z-10 transition-colors duration-1000"
          style={{
            background: `linear-gradient(135deg, ${color1} 0%, ${color2} 50%, ${color3} 100%)`
          }}
        />
        
        {/* Glass overlay */}
        <div className="absolute inset-0 backdrop-blur-3xl bg-black/40 -z-10" />

        {/* Card Header */}
        <div className="flex justify-between items-start z-10">
          <div className="space-y-1">
            <h4 className="text-xs font-mono tracking-widest uppercase text-white/70">
              Aura Identity
            </h4>
            <div className="text-sm font-sans text-white/90 font-medium">
              {result.name}
            </div>
          </div>
          <div className="text-right space-y-1">
            <h4 className="text-xs font-mono tracking-widest uppercase text-white/70">
              Score
            </h4>
            <div className="text-2xl font-light tracking-tighter text-white">
              {result.auraScore}
            </div>
          </div>
        </div>

        {/* Card Center (Title & Vibe) */}
        <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 z-10">
          <div className="space-y-2">
            <CinematicWordReveal 
              text={result.auraTitle} 
              className="text-4xl md:text-5xl font-display font-medium text-white leading-tight"
              delay={0.3}
            />
          </div>
          
          <div className="px-6 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <p className="text-sm font-mono text-white/80 tracking-wide">
              {result.movieCharacterType}
            </p>
          </div>
        </div>

        {/* Card Footer (Tags & Branding) */}
        <div className="space-y-6 z-10">
          <div className="flex flex-wrap gap-2 justify-center">
            {result.aestheticTags.slice(0, 3).map((tag, i) => (
              <span key={tag + i} className="text-[10px] font-mono tracking-widest uppercase px-3 py-1.5 rounded-full border border-white/20 bg-black/20 text-white/90">
                {tag}
              </span>
            ))}
          </div>
          
          <div className="flex justify-between items-end border-t border-white/10 pt-4">
            <div className="text-[10px] font-mono tracking-widest text-white/50 uppercase">
              Vibe Signature
            </div>
            <div className="text-xs font-sans font-medium text-white/70 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              AURA
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-12 text-center space-y-6"
      >
        <Link 
          href="/"
          className="px-8 py-4 rounded-full bg-white text-black font-semibold tracking-wide hover:scale-105 transition-transform inline-block"
        >
          Discover Your Aura
        </Link>
      </motion.div>
    </div>
  );
}
