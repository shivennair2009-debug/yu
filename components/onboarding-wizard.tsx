"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { PremiumInput } from "./premium-input";
import { DragDropZone } from "./drag-drop-zone";
import { CinematicWordReveal } from "./scroll-motion";
import { useAura } from "@/context/aura-context";
import { INTEREST_PRESETS, PERSONALITY_OPTIONS } from "@/lib/types";

export function OnboardingWizard() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [customInterest, setCustomInterest] = useState("");
  
  const { 
    formData, 
    updateField, 
    isStepValid, 
    addImage, 
    submitOnboarding, 
    isSubmitting 
  } = useAura();

  const nextStep = () => setStep((s) => Math.min(s + 1, 6));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleAddCustomInterest = () => {
    const trimmed = customInterest.trim();
    if (trimmed && !formData.interests.includes(trimmed)) {
      updateField("interests", [...formData.interests, trimmed]);
      setCustomInterest("");
    }
  };

  const handleInterestKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddCustomInterest();
    }
  };

  const toggleInterest = (interest: string) => {
    if (formData.interests.includes(interest)) {
      updateField("interests", formData.interests.filter((i) => i !== interest));
    } else {
      updateField("interests", [...formData.interests, interest]);
    }
  };

  const togglePersonality = (trait: string) => {
    if (formData.personality.includes(trait)) {
      updateField("personality", formData.personality.filter((p) => p !== trait));
    } else {
      updateField("personality", [...formData.personality, trait]);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Wizard Header */}
      <div className="mb-12 flex items-center justify-between">
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5, 6].map((s) => (
            <div 
              key={s} 
              className={`h-1 rounded-full transition-all duration-500 ${step >= s ? 'w-8 bg-accent' : 'w-4 bg-white/10'}`} 
            />
          ))}
        </div>
        <p className="text-xs font-mono tracking-widest text-foreground-muted uppercase">
          Step 0{step} / 06
        </p>
      </div>

      {/* Steps Content */}
      <div className="relative min-h-[450px]">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-8"
            >
              <div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4">
                  <CinematicWordReveal text="Who is creating?" />
                </h1>
                <p className="text-lg text-foreground-muted">Let's start with your identity.</p>
              </div>
              <PremiumInput 
                label="Your Name / Alias" 
                placeholder="Enter your name..." 
                value={formData.name}
                onChange={(e) => updateField("name", e.target.value)}
                autoFocus
              />
              <button 
                onClick={nextStep}
                disabled={!isStepValid(1)}
                className="w-full py-4 rounded-xl bg-foreground text-background font-bold text-lg hover:bg-accent hover:text-background transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-8"
            >
              <div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4">
                  <CinematicWordReveal text="What drives you?" />
                </h1>
                <p className="text-lg text-foreground-muted">Define your inspiration and core interests.</p>
              </div>
              
              <div className="space-y-6">
                <PremiumInput 
                  label="Favorite Quote" 
                  placeholder="e.g. 'Stay hungry, stay foolish.'" 
                  value={formData.quote}
                  onChange={(e) => updateField("quote", e.target.value)}
                  autoFocus
                />
                
                <div className="space-y-3">
                  <PremiumInput 
                    label="Core Interests" 
                    placeholder="Type a custom interest and press Enter..." 
                    value={customInterest}
                    onChange={(e) => setCustomInterest(e.target.value)}
                    onKeyDown={handleInterestKeyDown}
                  />
                  <div className="flex flex-wrap gap-2 mt-4">
                    {INTEREST_PRESETS.map((interest) => {
                      const isSelected = formData.interests.includes(interest);
                      return (
                        <button
                          key={interest}
                          onClick={() => toggleInterest(interest)}
                          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 border ${isSelected ? 'bg-accent border-accent text-background' : 'bg-transparent border-white/10 text-foreground hover:border-white/30'}`}
                        >
                          {interest}
                        </button>
                      );
                    })}
                    {formData.interests.filter(i => !INTEREST_PRESETS.includes(i as any)).map((interest) => (
                      <button
                        key={interest}
                        onClick={() => toggleInterest(interest)}
                        className="px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 bg-accent border border-accent text-background"
                      >
                        {interest} <span className="ml-1 text-background/70 hover:text-background">✕</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={prevStep}
                  className="px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-foreground font-bold hover:bg-white/10 transition-colors duration-300"
                >
                  Back
                </button>
                <button 
                  onClick={nextStep}
                  disabled={!isStepValid(2)}
                  className="flex-1 py-4 rounded-xl bg-foreground text-background font-bold text-lg hover:bg-accent hover:text-background transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-8"
            >
              <div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4">
                  <CinematicWordReveal text="What are we building?" />
                </h1>
                <p className="text-lg text-foreground-muted">Define the intent of this workspace.</p>
              </div>
              <PremiumInput 
                label="Project Intent" 
                placeholder="e.g. A dark-mode portfolio for my photography..." 
                value={formData.intent}
                onChange={(e) => updateField("intent", e.target.value)}
                autoFocus
              />
              <div className="flex gap-4">
                <button 
                  onClick={prevStep}
                  className="px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-foreground font-bold hover:bg-white/10 transition-colors duration-300"
                >
                  Back
                </button>
                <button 
                  onClick={nextStep}
                  disabled={!isStepValid(3)}
                  className="flex-1 py-4 rounded-xl bg-foreground text-background font-bold text-lg hover:bg-accent hover:text-background transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-8"
            >
              <div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4">
                  <CinematicWordReveal text="Set the mood." />
                </h1>
                <p className="text-lg text-foreground-muted">Name a Spotify artist or genre that fuels your workflow.</p>
              </div>
              <PremiumInput 
                label="Soundtrack" 
                placeholder="e.g. The Weeknd, Synthwave, Hans Zimmer..." 
                value={formData.spotifyArtists}
                onChange={(e) => updateField("spotifyArtists", e.target.value)}
                autoFocus
              />
              <div className="flex gap-4">
                <button 
                  onClick={prevStep}
                  className="px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-foreground font-bold hover:bg-white/10 transition-colors duration-300"
                >
                  Back
                </button>
                <button 
                  onClick={nextStep}
                  disabled={!isStepValid(4)}
                  className="flex-1 py-4 rounded-xl bg-foreground text-background font-bold text-lg hover:bg-accent hover:text-background transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div
              key="step-5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-8"
            >
              <div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4">
                  <CinematicWordReveal text="Your Aura." />
                </h1>
                <p className="text-lg text-foreground-muted">Select your core personality traits (minimum 2).</p>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {PERSONALITY_OPTIONS.map((trait) => {
                  const isSelected = formData.personality.includes(trait);
                  return (
                    <button
                      key={trait}
                      onClick={() => togglePersonality(trait)}
                      className={`px-5 py-3 rounded-xl text-sm font-bold transition-all duration-300 border ${isSelected ? 'bg-accent border-accent text-background shadow-[0_0_20px_rgba(214,195,161,0.3)]' : 'bg-black/20 border-white/10 text-foreground hover:border-white/30 hover:bg-white/5 backdrop-blur-md'}`}
                    >
                      {trait}
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  onClick={prevStep}
                  className="px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-foreground font-bold hover:bg-white/10 transition-colors duration-300"
                >
                  Back
                </button>
                <button 
                  onClick={nextStep}
                  disabled={!isStepValid(5)}
                  className="flex-1 py-4 rounded-xl bg-foreground text-background font-bold text-lg hover:bg-accent hover:text-background transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                </button>
              </div>
            </motion.div>
          )}

          {step === 6 && (
            <motion.div
              key="step-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-8"
            >
              <div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground mb-4">
                  <CinematicWordReveal text="Absorb initial assets." />
                </h1>
                <p className="text-lg text-foreground-muted">Provide any starting materials or inspiration.</p>
              </div>
              
              <DragDropZone 
                onFileSelect={(file) => {
                  const reader = new FileReader();
                  reader.onload = async (e) => {
                    const base64 = e.target?.result as string;
                    if (base64) {
                      addImage(base64);
                    }
                    const success = await submitOnboarding();
                    if (success) {
                      router.push("/processing");
                    }
                  };
                  reader.readAsDataURL(file);
                }} 
                accept="image/*"
              />

              <div className="flex gap-4">
                <button 
                  onClick={prevStep}
                  disabled={isSubmitting}
                  className="px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-foreground font-bold hover:bg-white/10 transition-colors duration-300 disabled:opacity-50"
                >
                  Back
                </button>
                <button 
                  onClick={async () => {
                    const success = await submitOnboarding();
                    if (success) router.push("/processing");
                  }}
                  disabled={isSubmitting}
                  className="flex-1 py-4 rounded-xl border border-white/10 bg-transparent text-foreground-muted font-bold hover:text-foreground hover:bg-white/5 transition-colors duration-300 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-foreground-muted/30 border-t-foreground rounded-full animate-spin" />
                      Analyzing...
                    </>
                  ) : "Skip & Synthesize"}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
