"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { CinematicWordReveal } from "@/components/scroll-motion";
import { AuraMetricCard, AestheticTag } from "@/components/aura-cards";
import { useAura } from "@/context/aura-context";

// ─────────────────────────────────────────────
// Real AI-Generated Moodboard Card
// ─────────────────────────────────────────────
function MoodboardCard({ tag, index, vibePalette, auraScore }: { tag: string; index: number; vibePalette: string[]; auraScore: number }) {
  const [loaded, setLoaded] = useState(false);
  const color1 = vibePalette[2] || "#8b5cf6";
  const color2 = vibePalette[4] || "#ec4899";
  
  // Format tag for the AI prompt
  const promptText = encodeURIComponent(
    `cinematic aesthetic Gen Z photography of ${tag}, color palette of ${color1} and ${color2}, grainy film texture, editorial fashion, flash photography, atmospheric, dark theme`
  );
  
  // Stable seed so the images remain persistent for this specific result
  const imageUrl = `https://image.pollinations.ai/prompt/${promptText}?width=500&height=700&nologo=true&seed=${index + auraScore + 73}`;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
      className="break-inside-avoid relative group rounded-3xl overflow-hidden border border-white/5 bg-white/[0.02] backdrop-blur-md min-h-[220px] flex items-center justify-center mb-4 transition-all duration-300 hover:border-white/10"
    >
      {/* Premium Frosted Pulse Skeleton Loader */}
      {!loaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-white/0 to-white/[0.02] animate-pulse flex items-center justify-center">
          <div 
            className="w-16 h-16 rounded-full blur-2xl opacity-20 animate-ping transition-colors duration-1000"
            style={{ backgroundColor: color1 }}
          />
        </div>
      )}
      
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img 
        src={imageUrl} 
        alt={tag} 
        onLoad={() => setLoaded(true)}
        className={`w-full h-auto object-cover transition-all duration-700 ${
          loaded ? "opacity-80 group-hover:opacity-100 scale-100 group-hover:scale-[1.02]" : "opacity-0 scale-95"
        }`}
      />
      
      {/* Interactive Hover Text Reveal */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
        <span className="text-xs font-mono text-white tracking-widest uppercase">{tag}</span>
      </div>
    </motion.div>
  );
}

export default function AuraDashboard() {
  const router = useRouter();
  const { result, hasResult, shareId } = useAura();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (mounted && !hasResult) {
      router.push("/onboarding");
    }
  }, [hasResult, mounted, router]);

  const handleShare = () => {
    if (!result || !shareId) {
      toast.error("Share link not ready yet");
      return;
    }
    const url = `${window.location.origin}/share/${shareId}`;
    navigator.clipboard.writeText(url);
    toast.success("Yu profile link copied", {
      description: "Share your cinematic identity with the world.",
      className: "bg-black/80 border-white/10 text-white backdrop-blur-xl font-sans",
    });
  };

  if (!mounted || !hasResult || !result) {
    // Show a cinematic loading state
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <motion.div 
          animate={{ opacity: [0.3, 1, 0.3], scale: [0.9, 1, 0.9] }} 
          transition={{ duration: 2, repeat: Infinity }}
          className="w-16 h-16 rounded-full bg-cyan-900/40 blur-xl"
        />
      </div>
    );
  }

  return (
    <main className="relative min-h-screen bg-black text-foreground selection:bg-cyan-500/30 overflow-x-hidden pb-32">
      {/* Ambient Global Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-900/20 blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-900/20 blur-[120px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-12 pt-24 space-y-32">
        
        {/* 1. Hero Identity Section */}
        <section className="flex flex-col items-center text-center space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 p-[2px]"
          >
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden relative">
              {result.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={result.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.4),transparent)]" />
              )}
            </div>
          </motion.div>
          
          <div className="space-y-2">
            <h2 className="text-cyan-400 font-mono text-sm tracking-[0.2em] uppercase font-bold">
              <CinematicWordReveal text={result.auraTitle} delay={0.2} />
            </h2>
            <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight">
              <CinematicWordReveal text={`Aura Score: ${result.auraScore}`} delay={0.4} />
            </h1>
          </div>
        </section>

        {/* 2. Cinematic Summary */}
        <section className="max-w-2xl mx-auto text-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-xl sm:text-2xl text-foreground-muted leading-relaxed font-light"
          >
            "{result.auraSummary}"
          </motion.p>
        </section>

        {/* 3. Aura Breakdown Cards */}
        <section className="space-y-8">
          <h3 className="text-sm font-mono tracking-widest text-foreground-muted uppercase">Personality Spectrum</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {result.metrics.map((metric, i) => (
              <AuraMetricCard 
                key={metric.label} 
                title={metric.label} 
                value={metric.value} 
                color={metric.color} 
                delay={0.1 * (i + 1)} 
              />
            ))}
          </div>
        </section>

        {/* 4. Aesthetic Analysis & Color Palette */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h3 className="text-sm font-mono tracking-widest text-foreground-muted uppercase">Aesthetic Signatures</h3>
            <div className="flex flex-wrap gap-3">
              {result.aestheticTags.map((tag, i) => (
                <AestheticTag key={tag} label={tag} delay={0.1 * (i + 1)} />
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-sm font-mono tracking-widest text-foreground-muted uppercase">Vibe Palette</h3>
            <div className="flex h-24 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              {result.vibePalette.map((color, i) => (
                <motion.div 
                  key={color + i}
                  initial={{ width: 0 }} 
                  whileInView={{ width: `${100 / result.vibePalette.length}%` }} 
                  transition={{ duration: 1, delay: 0.1 * i }} 
                  className="h-full"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 5. Soundtrack Section */}
        <section className="relative rounded-3xl overflow-hidden border border-white/10 bg-black/40 backdrop-blur-2xl p-8 sm:p-12 text-center space-y-6">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 to-transparent pointer-events-none" />
          <h3 className="text-sm font-mono tracking-widest text-cyan-400 uppercase">Your Soundtrack</h3>
          <p className="text-2xl sm:text-3xl font-light">{result.soundtrackTitle}</p>
          <p className="text-foreground-muted max-w-xl mx-auto">{result.soundtrackMood}</p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            {result.soundtrackTags.map(tag => (
              <span key={tag} className="px-4 py-1.5 rounded-full bg-white/5 text-xs text-foreground-muted uppercase tracking-wider">
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* 6. Hidden Traits & Vibes */}
        <section className="space-y-8">
          <h3 className="text-sm font-mono tracking-widest text-foreground-muted uppercase">Deep Persona Analysis</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md space-y-4">
              <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Movie Character Archetype</h4>
              <p className="text-2xl font-light">{result.movieCharacterType}</p>
            </div>
            <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md space-y-4">
              <h4 className="text-xs font-mono text-purple-400 uppercase tracking-widest">Social Vibe</h4>
              <p className="text-2xl font-light">{result.socialVibe}</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md space-y-4">
              <h4 className="text-xs font-mono text-foreground-muted uppercase tracking-widest">Main Character Energy</h4>
              <div className="flex items-end gap-4">
                <span className="text-6xl font-extrabold">{result.mainCharacterEnergy}</span>
                <span className="text-lg text-foreground-muted mb-2">%</span>
              </div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${result.mainCharacterEnergy}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-cyan-400 to-purple-500"
                />
              </div>
            </div>
            
            <div className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md space-y-4">
              <h4 className="text-xs font-mono text-foreground-muted uppercase tracking-widest">Hidden Traits</h4>
              <div className="flex flex-wrap gap-3">
                {result.hiddenTraits.map((trait, i) => (
                  <span key={trait} className="px-4 py-2 rounded-xl bg-black/50 text-sm border border-white/5 text-foreground-muted">
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7. AI Moodboard */}
        <section className="space-y-8">
          <h3 className="text-sm font-mono tracking-widest text-foreground-muted uppercase">Aesthetic Moodboard</h3>
          <div className="columns-2 md:columns-3 gap-4">
            {result.aestheticTags.map((tag, i) => (
              <MoodboardCard 
                key={tag + i} 
                tag={tag} 
                index={i} 
                vibePalette={result.vibePalette} 
                auraScore={result.auraScore} 
              />
            ))}
          </div>
        </section>

        {/* 8. Shareable Identity Card */}
        <section className="flex flex-col items-center justify-center space-y-8 pt-12">
          <h3 className="text-sm font-mono tracking-widest text-foreground-muted uppercase">Export Identity</h3>
          
          <motion.div 
            whileHover={{ scale: 1.02, rotateY: 5, rotateX: 5 }}
            className="w-full max-w-sm aspect-[4/5] rounded-3xl p-[1px] bg-gradient-to-b from-white/20 to-white/0 cursor-pointer shadow-[0_30px_60px_rgba(0,0,0,0.6)] group"
          >
            <div className="w-full h-full rounded-[23px] bg-gradient-to-br from-[#111] to-[#000] p-8 flex flex-col justify-between relative overflow-hidden">
              <div 
                className="absolute top-0 right-0 w-64 h-64 blur-[80px] rounded-full mix-blend-screen opacity-50 group-hover:opacity-80 transition-opacity duration-500"
                style={{ backgroundColor: result.vibePalette[0] || "#06b6d4" }}
              />
              <div 
                className="absolute bottom-0 left-0 w-64 h-64 blur-[80px] rounded-full mix-blend-screen opacity-50 group-hover:opacity-80 transition-opacity duration-500"
                style={{ backgroundColor: result.vibePalette[1] || "#8b5cf6" }}
              />
              
              <div className="relative z-10">
                <p className="text-xs font-mono text-white/50 tracking-widest uppercase mb-2">Yu // {new Date().getFullYear()}</p>
                <h2 className="text-3xl font-bold text-white tracking-tight leading-tight">{result.auraTitle}</h2>
                <p className="text-sm text-white/60 mt-2">{result.name}</p>
              </div>

              <div className="relative z-10 space-y-4">
                <div className="h-px w-full bg-white/10" />
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs font-mono text-white/50 uppercase tracking-wider mb-1">Aura Score</p>
                    <p className="text-4xl font-light text-white">{result.auraScore}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-mono text-cyan-400 uppercase tracking-wider">Top 5%</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
          <button 
            onClick={handleShare}
            className="mt-8 px-8 py-4 rounded-full bg-white text-black font-semibold tracking-wide hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.3)]"
          >
            Share Your Aura
          </button>
        </section>

      </div>
    </main>
  );
}

