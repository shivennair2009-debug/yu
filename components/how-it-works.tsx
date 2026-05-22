"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LiquidGlassCard } from "./liquid-glass-card";
import { ScrollReveal } from "./scroll-motion";

interface Step {
  number: string;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: "01",
    title: "Absorb",
    description: "Provide raw text, assets, or concepts. The layout automatically shapes itself around your core idea."
  },
  {
    number: "02",
    title: "Refine",
    description: "Apply cinematic shading, tune lighting parameters, and adjust contrast curves in real time."
  },
  {
    number: "03",
    title: "Deliver",
    description: "Instantly retrieve highly optimized React + Tailwind code complete with all aesthetic design tokens."
  }
];

export function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
        {/* Left Side: Step Selectors */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {steps.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={idx}
                onMouseEnter={() => setActiveStep(idx)}
                onClick={() => setActiveStep(idx)}
                className="text-left w-full focus:outline-none transition-all group"
              >
                <div 
                  className={`p-6 rounded-2xl border transition-all duration-300 ${
                    isActive 
                      ? "border-accent bg-accent/[0.03] shadow-[0_10px_30px_rgba(214,195,161,0.04)]" 
                      : "border-white/5 bg-transparent hover:border-white/10 hover:bg-white/[0.01]"
                  }`}
                >
                  <div className="flex gap-4 items-start">
                    <span 
                      className={`font-mono text-lg font-bold transition-colors duration-300 ${
                        isActive ? "text-accent" : "text-foreground-muted"
                      }`}
                    >
                      {step.number}
                    </span>
                    <div>
                      <h3 
                        className={`text-xl font-bold transition-colors duration-300 ${
                          isActive ? "text-foreground" : "text-foreground-muted group-hover:text-foreground"
                        }`}
                      >
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm text-foreground-muted leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Side: Interactive Preview Panel */}
        <div className="lg:col-span-3 h-[380px] w-full relative">
          <LiquidGlassCard variant="panel" padding="sm" className="w-full h-full overflow-hidden flex flex-col !p-0 border border-white/10">
            {/* Top glass bar */}
            <div className="w-full h-10 border-b border-white/5 bg-white/[0.02] flex items-center px-4 gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
              <span className="ml-4 text-[10px] font-mono text-foreground-muted uppercase tracking-wider">
                yu_workspace_preview.env
              </span>
            </div>

            {/* Canvas Container */}
            <div className="flex-1 w-full relative bg-black/40 overflow-hidden flex items-center justify-center p-6">
              <AnimatePresence mode="wait">
                {activeStep === 0 && (
                  <motion.div
                    key="step-0"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="w-full h-full flex flex-col justify-center items-center relative"
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(214,195,161,0.06),transparent_60%)]" />
                    
                    {/* Floating asset objects */}
                    <div className="flex gap-4 relative z-10">
                      {[
                        { label: "Idea", delay: 0 },
                        { label: "Content", delay: 0.1 },
                        { label: "Design", delay: 0.2 }
                      ].map((item, i) => (
                        <motion.div
                          key={i}
                          animate={{
                            y: [0, -12, 0],
                          }}
                          transition={{
                            duration: 4,
                            repeat: Infinity,
                            delay: item.delay,
                            ease: "easeInOut"
                          }}
                          className="px-4 py-3 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md shadow-xl text-center min-w-[75px]"
                        >
                          <span className="text-[9px] font-mono uppercase tracking-widest text-accent font-semibold block mb-1">DATA</span>
                          <span className="text-xs font-bold text-foreground">{item.label}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Target Container */}
                    <motion.div 
                      animate={{ scale: [1, 1.02, 1] }}
                      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                      className="mt-8 px-8 py-2 rounded-full border border-accent/30 bg-accent/5 backdrop-blur-sm text-[10px] font-mono tracking-wider uppercase text-accent"
                    >
                      Liquid Absorber Active
                    </motion.div>
                  </motion.div>
                )}

                {activeStep === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="w-full h-full flex flex-col justify-center relative p-4"
                  >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(61,161,178,0.08),transparent_60%)]" />

                    {/* Adjustable Slider Visualizers */}
                    <div className="space-y-4 relative z-10 max-w-xs mx-auto w-full">
                      {[
                        { label: "Chroma Shift", val: "76%", color: "bg-cyan-200" },
                        { label: "Glow Radius", val: "92%", color: "bg-accent" },
                        { label: "Shading Contrast", val: "48%", color: "bg-white" }
                      ].map((slider, i) => (
                        <div key={i} className="space-y-1.5">
                          <div className="flex justify-between text-[10px] font-mono text-foreground-muted">
                            <span>{slider.label}</span>
                            <span>{slider.val}</span>
                          </div>
                          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: slider.val }}
                              transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                              className={`h-full ${slider.color}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeStep === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="w-full h-full flex flex-col justify-center p-4 relative font-mono text-[10px] text-foreground-muted"
                  >
                    {/* Simulated Code Lines */}
                    <div className="space-y-1.5 bg-black/35 rounded-xl border border-white/5 p-4 max-w-md mx-auto w-full text-[10px]">
                      <div className="flex justify-between border-b border-white/5 pb-2 mb-2 text-[8px] text-foreground-muted">
                        <span>components/ui-card.tsx</span>
                        <span className="text-accent font-semibold">Copied to Clipboard</span>
                      </div>
                      <div className="text-cyan-200/80">{"import { motion } from 'framer-motion';" }</div>
                      <div>
                        <span className="text-accent">{"export const "}</span>
                        <span className="text-foreground">GlassCard</span>
                        <span className="text-accent">{" = () => {"}</span>
                      </div>
                      <div className="pl-4">
                        <span className="text-accent">{"return ("}</span>
                      </div>
                      <div className="pl-8 text-foreground/70">
                        {"<motion.div whileHover={{ scale: 1.02 }} ...>"}
                      </div>
                      <div className="pl-4">{"  );"}</div>
                      <div>{"};"}</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </LiquidGlassCard>
        </div>
      </div>
    </div>
  );
}
