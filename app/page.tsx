import type { CSSProperties } from "react";
import { LiquidGlassCard } from "@/components/liquid-glass-card";
import { ScrollFadeSection, ScrollReveal, ScrollParallax, CinematicWordReveal, CinematicCharacterReveal } from "@/components/scroll-motion";
import { Section, Container } from "@/components/layout-wrappers";
import { AnimatedIconContainer } from "@/components/animated-icon-container";
import { HowItWorks } from "@/components/how-it-works";
import { SectionDivider } from "@/components/section-divider";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <ScrollFadeSection className="cinematic-hero layout-shell relative flex min-h-[100svh] overflow-hidden py-5 sm:py-8">
        <div className="cinematic-hero__lens" aria-hidden="true" />
        <div className="layout-container-wide hero-frame relative z-10 grid min-h-[calc(100svh-2.5rem)] w-full grid-rows-[1fr_auto]">
          <div className="hero-copy flex max-w-7xl flex-col justify-center py-16 sm:py-20">
            <p className="mb-6 text-xs font-bold uppercase text-accent sm:mb-8">
              <CinematicWordReveal text="Built for the work you feel" />
            </p>
            <h1 className="max-w-6xl text-6xl font-extrabold leading-[0.86] text-foreground sm:text-8xl lg:text-9xl xl:text-[10rem]">
              <CinematicCharacterReveal text="yu" delay={0.3} />
            </h1>
            <p className="mt-7 max-w-3xl text-2xl font-semibold leading-tight text-foreground sm:mt-8 sm:text-4xl lg:text-5xl">
              Make the interface disappear.
              <br />
              Keep the feeling.
            </p>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-foreground-muted sm:text-xl">
              A cinematic, liquid-glass workspace for ideas that need room to
              breathe before they become real.
            </p>
          </div>

          <div id="aura" className="hero-glass-stack" aria-label="Interface preview">
            <div className="hero-glass-card hero-glass-card--primary aura-card">
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase text-accent">
                    Aura Analysis
                  </p>
                  <p className="mt-3 text-3xl font-bold leading-none text-foreground">
                    Calm fire
                  </p>
                  <p className="mt-2 text-xs leading-5 text-foreground-muted">
                    Soft focus, high intent, low noise.
                  </p>
                </div>
                <div className="aura-orb" aria-hidden="true">
                  <span />
                </div>
              </div>

              <div className="mt-8 grid gap-3">
                <div className="aura-meter">
                  <span>Clarity</span>
                  <strong>94</strong>
                  <i style={{ "--meter": "94%" } as CSSProperties} />
                </div>
                <div className="aura-meter">
                  <span>Warmth</span>
                  <strong>81</strong>
                  <i style={{ "--meter": "81%" } as CSSProperties} />
                </div>
                <div className="aura-meter">
                  <span>Charge</span>
                  <strong>67</strong>
                  <i style={{ "--meter": "67%" } as CSSProperties} />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-mono text-xs uppercase text-foreground-muted">
                  Reading stable
                </span>
                <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_18px_rgba(214,195,161,0.9)]" />
              </div>
            </div>

            <ScrollParallax offset={40} className="hero-glass-card hero-glass-card--secondary">
              <p className="text-xs font-semibold uppercase text-foreground-muted">
                Ambient build
              </p>
              <div className="mt-5 flex items-end gap-2">
                <span className="h-10 w-3 rounded-full bg-accent/70" />
                <span className="h-16 w-3 rounded-full bg-cyan-200/45" />
                <span className="h-7 w-3 rounded-full bg-foreground/35" />
                <span className="h-20 w-3 rounded-full bg-accent/45" />
              </div>
            </ScrollParallax>

            <ScrollParallax offset={-30} className="hero-glass-card hero-glass-card--tertiary">
              <p className="text-sm font-semibold text-foreground">
                Silence the surface.
              </p>
              <p className="mt-2 text-xs leading-5 text-foreground-muted">
                Let the important thing come forward.
              </p>
            </ScrollParallax>
          </div>

          <div className="hero-footer grid gap-4 border-t border-white/10 pt-5 text-sm text-foreground-muted sm:grid-cols-[1fr_auto] sm:items-end">
            <p className="max-w-xl">
              Dark, quiet, and deliberately spacious. Every surface is tuned to
              feel clear without feeling cold.
            </p>
            <span className="font-mono text-xs uppercase text-accent">
              Scroll to enter
            </span>
          </div>
        </div>
      </ScrollFadeSection>

      <section className="cinematic-transition layout-shell" aria-label="Section transition">
        <div className="layout-container-wide">
          <ScrollReveal>
            <div className="transition-panel">
              <span className="transition-panel__line" />
              <p>From atmosphere into interface.</p>
              <span className="transition-panel__line" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Section id="interface" className="content-section pb-12" space="none">
        <Container size="wide" className="grid gap-4 md:grid-cols-3">
          <ScrollReveal>
            <LiquidGlassCard padding="sm" variant="quiet">
              <p className="text-sm font-semibold text-foreground">Clarity</p>
              <p className="mt-3 text-sm leading-6 text-foreground-muted">
                Glass, blur, and contrast working together instead of competing.
              </p>
            </LiquidGlassCard>
          </ScrollReveal>
          <ScrollReveal delay={0.1} id="motion">
            <LiquidGlassCard padding="sm" variant="quiet">
              <p className="text-sm font-semibold text-foreground">Motion</p>
              <p className="mt-3 text-sm leading-6 text-foreground-muted">
                Soft transitions that make the app feel alive, not noisy.
              </p>
            </LiquidGlassCard>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <LiquidGlassCard padding="sm" variant="quiet">
              <p className="text-sm font-semibold text-foreground">Presence</p>
              <p className="mt-3 text-sm leading-6 text-foreground-muted">
                Massive type, low light, and just enough glow to pull you in.
              </p>
            </LiquidGlassCard>
          </ScrollReveal>
        </Container>
      </Section>

      <SectionDivider variant="glow" className="px-8 md:px-16" />

      <Section id="process" className="content-section py-24" space="lg">
        <Container size="wide">
          <div className="mb-16 text-center md:text-left">
            <ScrollReveal>
              <p className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
                How it works
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl max-w-3xl">
                <CinematicWordReveal text="The flow of execution." />
              </h2>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={0.2}>
            <HowItWorks />
          </ScrollReveal>
        </Container>
      </Section>

      <SectionDivider variant="scan" className="my-2" />

      <Section id="features" className="content-section py-20" space="lg">
        <Container size="wide">
          <div className="mb-16 text-center md:text-left">
            <ScrollReveal>
              <p className="text-xs font-bold uppercase tracking-widest text-accent mb-3">
                Premium Features
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl max-w-3xl">
                <CinematicWordReveal text="Crafted for creators who seek depth." />
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="mt-4 text-lg text-foreground-muted max-w-2xl">
                A suite of immersive tools that dissolve the UI barrier, letting your creative focus take center stage.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1: Aura Space (Span 2) */}
            <ScrollReveal className="md:col-span-2">
              <LiquidGlassCard variant="card" padding="lg" className="h-full flex flex-col justify-between group">
                <div>
                  <AnimatedIconContainer variant="accent" className="mb-6">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                    </svg>
                  </AnimatedIconContainer>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Aura Space</h3>
                  <p className="text-foreground-muted leading-relaxed max-w-xl">
                    An ambient environment that continuously tracks your time of day and workspace tone, subtly shifting gradients and backdrops to preserve your mental state.
                  </p>
                </div>
                <div className="mt-8 flex gap-2 overflow-hidden h-12 items-end">
                  <span className="w-8 h-4 rounded-full bg-accent/30 animate-pulse" />
                  <span className="w-12 h-6 rounded-full bg-accent/50 animate-pulse delay-75" />
                  <span className="w-16 h-8 rounded-full bg-cyan-200/30 animate-pulse delay-150" />
                  <span className="w-20 h-10 rounded-full bg-accent/20 animate-pulse delay-300" />
                </div>
              </LiquidGlassCard>
            </ScrollReveal>

            {/* Feature 2: Liquid Physics */}
            <ScrollReveal>
              <LiquidGlassCard variant="card" padding="lg" className="h-full flex flex-col justify-between group">
                <div>
                  <AnimatedIconContainer variant="cyan" className="mb-6">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                  </AnimatedIconContainer>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Liquid Physics</h3>
                  <p className="text-foreground-muted leading-relaxed">
                    UI panels that don't just snap, but bend and morph around your cursor. Fully dynamic fluid dynamics for custom card layouts.
                  </p>
                </div>
                <div className="mt-8 border-t border-white/5 pt-4">
                  <span className="text-xs font-mono text-cyan-200/70">60FPS FLUID PHYSICS</span>
                </div>
              </LiquidGlassCard>
            </ScrollReveal>

            {/* Feature 3: Zero Distraction */}
            <ScrollReveal>
              <LiquidGlassCard variant="card" padding="lg" className="h-full flex flex-col justify-between group">
                <div>
                  <AnimatedIconContainer variant="white" className="mb-6">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  </AnimatedIconContainer>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Zero Distraction</h3>
                  <p className="text-foreground-muted leading-relaxed">
                    Silence notifications, hide peripheral containers, and enter a deep state of concentration where only what you're typing remains visible on soft glass.
                  </p>
                </div>
                <div className="mt-8 border-t border-white/5 pt-4">
                  <span className="text-xs font-mono text-foreground-muted">ZEN FOCUS MODULE ACTIVE</span>
                </div>
              </LiquidGlassCard>
            </ScrollReveal>

            {/* Feature 4: Cinematic Presets (Span 2) */}
            <ScrollReveal className="md:col-span-2">
              <LiquidGlassCard variant="card" padding="lg" className="h-full flex flex-col justify-between group">
                <div>
                  <AnimatedIconContainer variant="accent" className="mb-6">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </AnimatedIconContainer>
                  <h3 className="text-2xl font-bold text-foreground mb-3">Cinematic Shading</h3>
                  <p className="text-foreground-muted leading-relaxed max-w-xl">
                    Apply high-end rendering parameters to your canvas. Adjust film grain, lens dispersion, chromatic aberration, and dynamic lighting presets on the fly.
                  </p>
                </div>
                <div className="mt-8 flex gap-4">
                  <span className="text-xs font-semibold px-2 py-1 rounded bg-white/5 border border-white/10 text-foreground-muted hover:text-foreground hover:bg-white/10 transition-colors cursor-pointer">GRAIN: 12%</span>
                  <span className="text-xs font-semibold px-2 py-1 rounded bg-white/5 border border-white/10 text-foreground-muted hover:text-foreground hover:bg-white/10 transition-colors cursor-pointer">DISPERSION: TRUE</span>
                  <span className="text-xs font-semibold px-2 py-1 rounded bg-white/5 border border-white/10 text-accent/80 hover:text-accent hover:bg-accent/10 transition-colors cursor-pointer">LUT: D-CINE</span>
                </div>
              </LiquidGlassCard>
            </ScrollReveal>
          </div>
        </Container>
      </Section>
    </main>
  );
}
