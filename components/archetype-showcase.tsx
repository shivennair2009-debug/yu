"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LiquidGlassCard } from "./liquid-glass-card";
import { AuraMetricCard, AestheticTag } from "./aura-cards";

interface Archetype {
  name: string;
  score: number;
  title: string;
  vibe: string;
  colors: string[];
  soundtrack: string;
  soundtrackMood: string;
  mce: number;
  tags: string[];
  emoji: string;
}

const archetypes: Archetype[] = [
  {
    name: "The Midnight Architect",
    score: 96,
    title: "Midnight Architect",
    vibe: "Radiates deep, quiet late-night focus, analytical brilliance, and high-contrast digital structure.",
    colors: ["#030712", "#0f172a", "#1e1b4b", "#06b6d4", "#8b5cf6"],
    soundtrack: "Rainfall on Glass & Distant Piano",
    soundtrackMood: "Soft ambient textures layered over silence, like watching rain through a frosted office glass.",
    mce: 91,
    tags: ["Cyber-Noir", "Digital Native", "Analytical", "Ethereal", "Deep Focus"],
    emoji: "🌙",
  },
  {
    name: "The Digital Romantic",
    score: 94,
    title: "Digital Romantic",
    vibe: "A warm blend of retro-analogue nostalgia and modern minimalist design, searching for poetry in code.",
    colors: ["#1c1917", "#44403c", "#7e22ce", "#ec4899", "#fca5a5"],
    soundtrack: "Late Night Synthwave & Warm Acoustic Solitude",
    soundtrackMood: "A nostalgic blend of midnight synthwave chords and dreamlike acoustic layers.",
    mce: 87,
    tags: ["Analog Soul", "Romantic", "Nostalgic", "Minimalist", "Dreamy"],
    emoji: "🎀",
  },
  {
    name: "The Neon Drifter",
    score: 91,
    title: "Neon Drifter",
    vibe: "Radiates high-contrast urban energy, fast-paced creative spikes, and bold, unapologetic visual statements.",
    colors: ["#0c0015", "#3b0764", "#ef4444", "#f43f5e", "#facc15"],
    soundtrack: "Industrial Pulse & Hyperpop Voltage",
    soundtrackMood: "Relentless synthesizer pulses, neon soundscapes, and high-frequency digital noise.",
    mce: 97,
    tags: ["Bold", "Chaotic", "Futuristic", "Fierce", "Neo-Tokyo"],
    emoji: "⚡",
  }
];

export function ArchetypeShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = archetypes[activeIndex];

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
        {/* Left Selector Options */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-2 pl-2">Select Archetype</h4>
          {archetypes.map((arch, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className="text-left w-full focus:outline-none transition-all cursor-pointer group"
              >
                <div 
                  className={`p-6 rounded-2xl border transition-all duration-500 ${
                    isActive 
                      ? "border-white/20 bg-white/5 shadow-[0_10px_35px_rgba(255,255,255,0.03)]" 
                      : "border-white/5 bg-black/10 hover:border-white/10 hover:bg-white/[0.01]"
                  }`}
                >
                  <div className="flex gap-4 items-center">
                    <span className="text-3xl">{arch.emoji}</span>
                    <div className="flex-1">
                      <h3 
                        className={`text-xl font-bold transition-colors duration-300 ${
                          isActive ? "text-white" : "text-foreground-muted group-hover:text-foreground"
                        }`}
                      >
                        {arch.name}
                      </h3>
                      <p className="mt-1 text-xs text-foreground-muted font-mono">
                        AURA SCORE: {arch.score}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Animated Preview */}
        <div className="lg:col-span-3 min-h-[460px] w-full relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full"
            >
              <LiquidGlassCard variant="panel" padding="lg" className="relative overflow-hidden w-full h-full flex flex-col justify-between border border-white/10 shadow-2xl p-8 rounded-3xl min-h-[460px]">
                
                {/* Glowing Background Glows matching the archetype's colors */}
                <div 
                  className="absolute -top-12 -right-12 w-64 h-64 blur-[80px] rounded-full mix-blend-screen opacity-30 transition-colors duration-1000"
                  style={{ backgroundColor: current.colors[3] }}
                />
                <div 
                  className="absolute -bottom-12 -left-12 w-64 h-64 blur-[80px] rounded-full mix-blend-screen opacity-20 transition-colors duration-1000"
                  style={{ backgroundColor: current.colors[2] }}
                />

                {/* Identity header */}
                <div className="flex justify-between items-start z-10">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-white/50">YU PROFILE</span>
                    <h3 className="text-2xl font-bold text-white tracking-tight">{current.name}</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-white/50 block">AURA SCORE</span>
                    <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">{current.score}</span>
                  </div>
                </div>

                {/* Personality Vibe description */}
                <div className="my-6 z-10">
                  <p className="text-lg text-foreground-muted font-light leading-relaxed">
                    "{current.vibe}"
                  </p>
                </div>

                {/* Grid stats */}
                <div className="grid grid-cols-2 gap-4 z-10 my-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-md">
                    <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest block mb-1">Main Character Energy</span>
                    <span className="text-2xl font-extrabold text-white">{current.mce}%</span>
                    <div className="h-1 w-full bg-white/10 rounded-full mt-2 overflow-hidden">
                      <div className="h-full bg-cyan-400" style={{ width: `${current.mce}%` }} />
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-md">
                    <span className="text-[9px] font-mono text-purple-400 uppercase tracking-widest block mb-1">Soundtrack</span>
                    <span className="text-sm font-semibold text-white truncate block">{current.soundtrack}</span>
                    <span className="text-[10px] text-foreground-muted truncate block mt-1">{current.soundtrackMood}</span>
                  </div>
                </div>

                {/* Footer tags and palette */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-t border-white/5 pt-4 gap-4 z-10">
                  <div className="flex flex-wrap gap-1.5">
                    {current.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="text-[9px] font-mono tracking-wider uppercase px-2.5 py-1 rounded-full border border-white/10 bg-black/30 text-white/80">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Vibe Palette Display */}
                  <div className="flex gap-1.5 h-6 rounded-md overflow-hidden border border-white/10 bg-black/40 p-0.5 shrink-0">
                    {current.colors.map((color, i) => (
                      <div 
                        key={color + i}
                        className="w-4 h-full rounded-sm"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>

              </LiquidGlassCard>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
