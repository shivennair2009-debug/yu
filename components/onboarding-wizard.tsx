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
  const [spotifyConnected, setSpotifyConnected] = useState(false);
  const [spotifyConnecting, setSpotifyConnecting] = useState(false);
  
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
                  <CinematicWordReveal text="Who are you?" />
                </h1>
                <p className="text-lg text-foreground-muted">Let's begin scanning your identity.</p>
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
                  <CinematicWordReveal text="Digital Soul." />
                </h1>
                <p className="text-lg text-foreground-muted">Tune your biological and social preferences (Optional).</p>
              </div>
              
              <div className="space-y-6">
                {/* Chrono-Type Preference */}
                <div className="space-y-3">
                  <label className="text-xs font-mono text-foreground-muted uppercase tracking-widest block">Chrono-Type</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => updateField("timePreference", formData.timePreference === "morning" ? "" : "morning")}
                      className={`flex flex-col items-center justify-center p-6 rounded-2xl border text-center transition-all duration-300 backdrop-blur-md cursor-pointer ${
                        formData.timePreference === "morning"
                          ? "bg-amber-500/10 border-amber-400 text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.15)]"
                          : "bg-black/20 border-white/5 text-foreground-muted hover:border-white/25 hover:bg-white/5"
                      }`}
                    >
                      <span className="text-2xl mb-2">☀️</span>
                      <span className="text-sm font-bold">Morning Person</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateField("timePreference", formData.timePreference === "late-night" ? "" : "late-night")}
                      className={`flex flex-col items-center justify-center p-6 rounded-2xl border text-center transition-all duration-300 backdrop-blur-md cursor-pointer ${
                        formData.timePreference === "late-night"
                          ? "bg-indigo-500/10 border-indigo-400 text-indigo-300 shadow-[0_0_20px_rgba(99,102,241,0.15)]"
                          : "bg-black/20 border-white/5 text-foreground-muted hover:border-white/25 hover:bg-white/5"
                      }`}
                    >
                      <span className="text-2xl mb-2">🌙</span>
                      <span className="text-sm font-bold">Late Night</span>
                    </button>
                  </div>
                </div>

                {/* Social Energy */}
                <div className="space-y-3">
                  <label className="text-xs font-mono text-foreground-muted uppercase tracking-widest block">Social Energy</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => updateField("socialEnergy", formData.socialEnergy === "introvert" ? "" : "introvert")}
                      className={`flex flex-col items-center justify-center p-6 rounded-2xl border text-center transition-all duration-300 backdrop-blur-md cursor-pointer ${
                        formData.socialEnergy === "introvert"
                          ? "bg-cyan-500/10 border-cyan-400 text-cyan-300 shadow-[0_0_20px_rgba(6,182,212,0.15)]"
                          : "bg-black/20 border-white/5 text-foreground-muted hover:border-white/25 hover:bg-white/5"
                      }`}
                    >
                      <span className="text-2xl mb-2">🎧</span>
                      <span className="text-sm font-bold">Introvert</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateField("socialEnergy", formData.socialEnergy === "extrovert" ? "" : "extrovert")}
                      className={`flex flex-col items-center justify-center p-6 rounded-2xl border text-center transition-all duration-300 backdrop-blur-md cursor-pointer ${
                        formData.socialEnergy === "extrovert"
                          ? "bg-purple-500/10 border-purple-400 text-purple-300 shadow-[0_0_20px_rgba(139,92,246,0.15)]"
                          : "bg-black/20 border-white/5 text-foreground-muted hover:border-white/25 hover:bg-white/5"
                      }`}
                    >
                      <span className="text-2xl mb-2">🗣️</span>
                      <span className="text-sm font-bold">Extrovert</span>
                    </button>
                  </div>
                </div>

                {/* Emotional Style & Aesthetic Preference */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <PremiumInput 
                    label="Emotional Style" 
                    placeholder="e.g. Quietly passionate, Reserved..." 
                    value={formData.emotionalStyle}
                    onChange={(e) => updateField("emotionalStyle", e.target.value)}
                  />
                  <PremiumInput 
                    label="Aesthetic Preference" 
                    placeholder="e.g. Cyberpunk, Minimalist, Y2K..." 
                    value={formData.aestheticPreference}
                    onChange={(e) => updateField("aestheticPreference", e.target.value)}
                  />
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
                  <CinematicWordReveal text="Sync your frequency." />
                </h1>
                <p className="text-lg text-foreground-muted">Connect Spotify to broadcast your sonic identity to the network.</p>
              </div>

              {!spotifyConnected ? (
                <div className="p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md flex flex-col items-center justify-center space-y-6 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#1DB954]/20 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-8 h-8 fill-[#1DB954]" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.02.6-1.14 4.32-1.38 9.72-.6 13.44 1.62.42.24.54.84.301 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.721 1.62.539.3.719 1.02.419 1.56-.299.42-1.02.599-1.559.3z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">Spotify Integration</h3>
                    <p className="text-white/50 text-sm">Display your favorite tracks and current vibe.</p>
                  </div>
                  <button 
                    onClick={() => {
                      setSpotifyConnecting(true);
                      setTimeout(() => {
                        setSpotifyConnecting(false);
                        setSpotifyConnected(true);
                        updateField("spotifyArtists", "The Weeknd - Starboy");
                      }, 1500);
                    }}
                    disabled={spotifyConnecting}
                    className="px-8 py-3 rounded-full bg-[#1DB954] text-black font-bold tracking-wide hover:scale-105 transition-all disabled:opacity-50 disabled:scale-100 flex items-center gap-2"
                  >
                    {spotifyConnecting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        Connecting...
                      </>
                    ) : "Connect with Spotify"}
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="p-4 rounded-xl border border-[#1DB954]/30 bg-[#1DB954]/10 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#1DB954] flex items-center justify-center shrink-0">
                      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-black" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.02.6-1.14 4.32-1.38 9.72-.6 13.44 1.62.42.24.54.84.301 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.721 1.62.539.3.719 1.02.419 1.56-.299.42-1.02.599-1.559.3z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-sm">Spotify Connected</h3>
                      <p className="text-white/50 text-xs">Identity synched successfully.</p>
                    </div>
                  </div>
                  <PremiumInput 
                    label="Current Anthem (Auto-synced)" 
                    placeholder="e.g. The Weeknd, Synthwave..." 
                    value={formData.spotifyArtists}
                    onChange={(e) => updateField("spotifyArtists", e.target.value)}
                  />
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <button 
                  onClick={prevStep}
                  className="px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-foreground font-bold hover:bg-white/10 transition-colors duration-300"
                >
                  Back
                </button>
                <button 
                  onClick={nextStep}
                  disabled={!isStepValid(4) && !spotifyConnected}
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
                  <CinematicWordReveal text="Digital Moodboard." />
                </h1>
                <p className="text-lg text-foreground-muted">Upload 3–5 aesthetic images, selfies, or visual inspirations.</p>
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
