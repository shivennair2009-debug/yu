"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { LiquidGlassCard } from "@/components/liquid-glass-card";
import { ScrollFadeSection, ScrollReveal, CinematicWordReveal } from "@/components/scroll-motion";
import { Section, Container } from "@/components/layout-wrappers";
import { ProcessingOrb } from "@/components/processing-orb";
import { AuraMetricCard, AestheticTag } from "@/components/aura-cards";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <main className="flex flex-1 flex-col overflow-x-hidden bg-[#080808]">
      {/* 1. HERO SECTION */}
      <ScrollFadeSection className="relative flex min-h-[100svh] items-center justify-center overflow-hidden pt-20">
        {/* Animated Background Gradients */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-cyan-600/20 blur-[120px]" 
          />
          <motion.div 
            animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-[20%] -right-[10%] w-[60vw] h-[60vw] rounded-full bg-purple-600/20 blur-[150px]" 
          />
        </div>

        <Container className="relative z-10 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-foreground-muted backdrop-blur-md"
          >
            <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
            Aura OS 1.0 is live
          </motion.div>

          <h1 className="max-w-5xl text-5xl font-extrabold tracking-tight text-foreground sm:text-7xl md:text-8xl lg:text-9xl mb-8 leading-[1.1]">
            <CinematicWordReveal text="If Apple created an" />
            <br />
            <span className="bg-gradient-to-r from-cyan-300 via-white to-purple-400 bg-clip-text text-transparent">
              <CinematicWordReveal text="AI identity OS." delay={0.4} />
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-foreground-muted sm:text-xl mb-12">
            <CinematicWordReveal text="Discover your digital aesthetic. Map your personality." delay={0.6} />
            <br />
            <CinematicWordReveal text="A cinematic space to understand who you are online." delay={0.8} />
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
          >
            <Link href="/onboarding" className="group relative inline-flex items-center justify-center overflow-hidden rounded-full p-0.5 font-medium">
              <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-600 opacity-70 blur-md transition-opacity duration-300 group-hover:opacity-100" />
              <span className="relative inline-flex items-center gap-2 rounded-full bg-black px-8 py-4 text-white transition-all duration-300 group-hover:bg-black/80 group-hover:px-10 group-active:scale-95">
                Initialize Aura
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>
          </motion.div>
        </Container>
      </ScrollFadeSection>

      {/* 2. FEATURES SECTION */}
      <Section id="features" className="relative z-10 py-32" space="lg">
        <Container size="wide">
          <div className="mb-20 text-center">
            <ScrollReveal>
              <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
                Intelligence, <span className="text-foreground-muted">visualized.</span>
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <ScrollReveal delay={0.1}>
              <LiquidGlassCard padding="lg" className="h-full flex flex-col justify-between">
                <div>
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-400 ring-1 ring-cyan-500/20">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" /></svg>
                  </div>
                  <h3 className="mb-3 text-2xl font-bold text-foreground">Vibe Engine</h3>
                  <p className="text-sm text-foreground-muted leading-relaxed">
                    Connect your Spotify. Our AI synthesizes your listening habits into a multi-dimensional aesthetic profile.
                  </p>
                </div>
              </LiquidGlassCard>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <LiquidGlassCard padding="lg" className="h-full flex flex-col justify-between">
                <div>
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400 ring-1 ring-purple-500/20">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <h3 className="mb-3 text-2xl font-bold text-foreground">Personality Mapping</h3>
                  <p className="text-sm text-foreground-muted leading-relaxed">
                    Cinematic breakdowns of your traits. Soft glass metrics revealing the core of how you process the world.
                  </p>
                </div>
              </LiquidGlassCard>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <LiquidGlassCard padding="lg" className="h-full flex flex-col justify-between">
                <div>
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-foreground ring-1 ring-white/20">
                    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                  </div>
                  <h3 className="mb-3 text-2xl font-bold text-foreground">Aesthetic Signatures</h3>
                  <p className="text-sm text-foreground-muted leading-relaxed">
                    Upload moodboards. Our vision models extract exact color palettes, textures, and spatial energy from your curation.
                  </p>
                </div>
              </LiquidGlassCard>
            </ScrollReveal>
          </div>
        </Container>
      </Section>

      {/* 3. INTERACTIVE PREVIEW / HOW AURA WORKS */}
      <Section id="preview" className="relative z-10 py-32 bg-black/50 border-y border-white/5" space="lg">
        <Container size="wide">
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            <div>
              <ScrollReveal>
                <h2 className="text-3xl font-bold tracking-tight sm:text-5xl mb-6 text-foreground">
                  Liquid state processing.
                </h2>
                <p className="text-lg text-foreground-muted mb-8 leading-relaxed max-w-lg">
                  Watch as disparate fragments of your digital footprint—images, sounds, words—are synthesized in real-time into a singular, cohesive aura.
                </p>
              </ScrollReveal>
              
              <ScrollReveal delay={0.2} className="flex flex-wrap gap-3 mb-10">
                <AestheticTag label="Ethereal Grunge" delay={0.3} />
                <AestheticTag label="Digital Brutalism" delay={0.4} />
                <AestheticTag label="Neo-Tokyo" delay={0.5} />
                <AestheticTag label="Soft Minimalism" delay={0.6} />
              </ScrollReveal>
            </div>

            <div className="relative">
              <ScrollReveal delay={0.3}>
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-purple-500/10 blur-[100px] rounded-full" />
                <div className="relative z-10 grid gap-6">
                  {/* Processing orb takes center stage in this layout */}
                  <div className="flex justify-center mb-8">
                    <ProcessingOrb />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <AuraMetricCard title="Clarity" value={92} color="#06b6d4" delay={0.4} />
                    <AuraMetricCard title="Depth" value={84} color="#8b5cf6" delay={0.5} />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* 4. FINAL CTA */}
      <Section id="cta" className="relative z-10 py-40 overflow-hidden" space="lg">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-cyan-900/20 via-[#080808] to-[#080808]" />
        
        <Container className="relative z-10 flex flex-col items-center text-center">
          <ScrollReveal>
            <h2 className="text-5xl font-extrabold tracking-tight sm:text-7xl mb-6">
              Ready to meet <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">yourself?</span>
            </h2>
          </ScrollReveal>
          
          <ScrollReveal delay={0.1}>
            <p className="text-xl text-foreground-muted max-w-2xl mb-12">
              Step into the aura chamber. The interface is waiting.
            </p>
          </ScrollReveal>
          
          <ScrollReveal delay={0.2}>
            <Link href="/onboarding" className="group relative inline-flex items-center justify-center overflow-hidden rounded-full p-0.5 font-medium">
              <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-400 opacity-70 blur-md transition-opacity duration-300 group-hover:opacity-100" />
              <span className="relative inline-flex items-center gap-2 rounded-full bg-[#0a0a0a] px-10 py-5 text-lg text-white transition-all duration-300 group-hover:bg-[#0a0a0a]/80 group-active:scale-95">
                Begin Analysis
                <svg className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </span>
            </Link>
          </ScrollReveal>
        </Container>
      </Section>
    </main>
  );
}
