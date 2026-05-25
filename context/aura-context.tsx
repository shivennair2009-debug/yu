"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { saveAuraResult } from "@/lib/supabase";
import type { OnboardingData, AuraAnalysisResult, AuraAPIResponse } from "@/lib/types";

// ─────────────────────────────────────────────
// Context Shape
// ─────────────────────────────────────────────

interface AuraContextType {
  // Onboarding form state
  formData: OnboardingData;
  updateField: <K extends keyof OnboardingData>(field: K, value: OnboardingData[K]) => void;
  resetForm: () => void;

  // Step validation
  isStepValid: (step: number) => boolean;

  // Image handling
  addImage: (dataUrl: string) => void;
  removeImage: (index: number) => void;

  // Submission
  isSubmitting: boolean;
  submitError: string | null;
  submitOnboarding: () => Promise<boolean>;

  // Results
  result: AuraAnalysisResult | null;
  hasResult: boolean;
  shareId: string | null;
}

// ─────────────────────────────────────────────
// Defaults
// ─────────────────────────────────────────────

const DEFAULT_FORM: OnboardingData = {
  name: "",
  quote: "",
  interests: [],
  intent: "",
  spotifyArtists: "",
  personality: [],
  imageAssets: [],
};

const SESSION_FORM_KEY = "aura_onboarding_form";
const SESSION_RESULT_KEY = "aura_onboarding_result";
const SESSION_SHARE_ID_KEY = "aura_share_id";

// ─────────────────────────────────────────────
// Context
// ─────────────────────────────────────────────

const AuraContext = createContext<AuraContextType | undefined>(undefined);

export function AuraProvider({ children }: { children: React.ReactNode }) {
  const [formData, setFormData] = useState<OnboardingData>(DEFAULT_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<AuraAnalysisResult | null>(null);
  const [shareId, setShareId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from sessionStorage on mount
  useEffect(() => {
    try {
      const savedForm = sessionStorage.getItem(SESSION_FORM_KEY);
      if (savedForm) setFormData(JSON.parse(savedForm));

      const savedResult = sessionStorage.getItem(SESSION_RESULT_KEY);
      if (savedResult) setResult(JSON.parse(savedResult));

      const savedShareId = sessionStorage.getItem(SESSION_SHARE_ID_KEY);
      if (savedShareId) setShareId(savedShareId);
    } catch {
      // silently ignore parse errors
    }
    setHydrated(true);
  }, []);

  // Persist form data to sessionStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem(SESSION_FORM_KEY, JSON.stringify(formData));
    } catch {
      // storage full — ignore
    }
  }, [formData, hydrated]);

  // Persist result to sessionStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      if (result) {
        sessionStorage.setItem(SESSION_RESULT_KEY, JSON.stringify(result));
      } else {
        sessionStorage.removeItem(SESSION_RESULT_KEY);
      }
    } catch {
      // ignore
    }
  }, [result, hydrated]);

  // Persist shareId to sessionStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      if (shareId) {
        sessionStorage.setItem(SESSION_SHARE_ID_KEY, shareId);
      } else {
        sessionStorage.removeItem(SESSION_SHARE_ID_KEY);
      }
    } catch {
      // ignore
    }
  }, [shareId, hydrated]);

  // ── Field update ──
  const updateField = useCallback(<K extends keyof OnboardingData>(
    field: K,
    value: OnboardingData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }, []);

  // ── Image helpers ──
  const addImage = useCallback((dataUrl: string) => {
    setFormData((prev) => ({
      ...prev,
      imageAssets: [...prev.imageAssets, dataUrl].slice(0, 4), // max 4 images
    }));
  }, []);

  const removeImage = useCallback((index: number) => {
    setFormData((prev) => ({
      ...prev,
      imageAssets: prev.imageAssets.filter((_, i) => i !== index),
    }));
  }, []);

  // ── Reset ──
  const resetForm = useCallback(() => {
    setFormData(DEFAULT_FORM);
    setResult(null);
    setShareId(null);
    sessionStorage.removeItem(SESSION_FORM_KEY);
    sessionStorage.removeItem(SESSION_RESULT_KEY);
    sessionStorage.removeItem(SESSION_SHARE_ID_KEY);
  }, []);

  const isStepValid = useCallback((step: number): boolean => {
    switch (step) {
      case 1: return formData.name.trim().length > 0;
      case 2: return formData.quote.trim().length > 0 && formData.interests.length > 0;
      case 3: return formData.intent.trim().length > 0;
      case 4: return formData.spotifyArtists.trim().length > 0;
      case 5: return formData.personality.length >= 2;
      case 6: return true; // image upload is optional
      default: return false;
    }
  }, [formData]);

  // ── Submit to API ──
  const submitOnboarding = useCallback(async (): Promise<boolean> => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/aura", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ onboarding: formData }),
      });

      const data: AuraAPIResponse = await res.json();

      if (!data.success || !data.result) {
        throw new Error(data.error || "Analysis failed");
      }

      setResult(data.result);
      
      // Save result to get shareId
      try {
        const id = await saveAuraResult(data.result);
        setShareId(id);
      } catch (e) {
        console.error("Failed to save aura result", e);
      }
      
      return true;
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      setSubmitError(msg);
      console.error("[Aura] Submit error:", msg);

      // Generate fallback result so the cinematic flow still works
      const fallbackResult = generateFallback(formData);
      setResult(fallbackResult);
      
      try {
        const id = await saveAuraResult(fallbackResult);
        setShareId(id);
      } catch (e) {
        console.error("Failed to save fallback aura result", e);
      }
      
      return true;
    } finally {
      setIsSubmitting(false);
    }
  }, [formData]);

  return (
    <AuraContext.Provider
      value={{
        formData,
        updateField,
        resetForm,
        isStepValid,
        addImage,
        removeImage,
        isSubmitting,
        submitError,
        submitOnboarding,
        result,
        hasResult: result !== null,
        shareId,
      }}
    >
      {children}
    </AuraContext.Provider>
  );
}

export function useAura() {
  const ctx = useContext(AuraContext);
  if (!ctx) throw new Error("useAura must be used within <AuraProvider>");
  return ctx;
}

// ─────────────────────────────────────────────
// Fallback generator (offline safety net)
// ─────────────────────────────────────────────

function generateFallback(data: OnboardingData): AuraAnalysisResult {
  const seed = data.name + data.quote + data.interests.join("");
  const hash = (s: string, min: number, max: number) => {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = s.charCodeAt(i) + ((h << 5) - h);
    return min + Math.abs(h % (max - min));
  };

  return {
    name: data.name || "Creator",
    avatarUrl: data.imageAssets[0] || "",
    auraScore: hash(seed, 82, 98),
    auraTitle: "The Midnight Architect",
    auraSummary: `Your aura pulses with the rhythm of quiet ambition. Drawn to ${data.interests[0] || "creation"} and anchored by "${data.quote || "Stay curious"}", you carry a presence that is both magnetic and understated. The world doesn't always hear you — but it always feels you.`,
    metrics: [
      { label: "Emotional Energy", value: hash(seed + "e", 65, 98), color: "#06b6d4" },
      { label: "Ambition", value: hash(seed + "a", 70, 99), color: "#8b5cf6" },
      { label: "Creativity", value: hash(seed + "c", 75, 99), color: "#ec4899" },
      { label: "Confidence", value: hash(seed + "co", 60, 95), color: "#3b82f6" },
      { label: "Individuality", value: hash(seed + "i", 70, 98), color: "#10b981" },
      { label: "Social Presence", value: hash(seed + "s", 50, 90), color: "#f59e0b" },
      { label: "Nostalgia", value: hash(seed + "n", 55, 92), color: "#f472b6" },
    ],
    aestheticTags: [...data.personality.slice(0, 3), "Main Character Energy", "Late Night Code"],
    vibePalette: ["#0a0a0a", "#1e1b4b", "#06b6d4", "#8b5cf6", "#ec4899"],
    soundtrackTitle: "Late Night Synthwave meets Ethereal Ambient",
    soundtrackTags: ["Atmospheric", "Deep Focus", "Cinematic"],
    soundtrackMood: "A blend of midnight synthwave and dreamlike ambient textures",
    movieCharacterType: "The Enigmatic Protagonist",
    hiddenTraits: ["Observant", "Unpredictable", "Introspective"],
    socialVibe: "Magnetic but aloof",
    mainCharacterEnergy: hash(seed + "mce", 85, 99),
  };
}
