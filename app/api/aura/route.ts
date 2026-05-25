import { NextResponse } from "next/server";
import OpenAI from "openai";
import type { AuraAPIRequest, AuraAPIResponse, AuraAnalysisResult, AuraMetric } from "@/lib/types";

// ─────────────────────────────────────────────
// OpenAI Client
// ─────────────────────────────────────────────

const HAS_API_KEY = Boolean(process.env.OPENAI_API_KEY);

const openai = HAS_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

// ─────────────────────────────────────────────
// POST /api/aura
// ─────────────────────────────────────────────

export async function POST(request: Request) {
  try {
    const body: AuraAPIRequest = await request.json();
    const { onboarding } = body;

    if (!onboarding || !onboarding.name) {
      return NextResponse.json<AuraAPIResponse>(
        { success: false, error: "Missing onboarding data" },
        { status: 400 }
      );
    }

    let result: AuraAnalysisResult;

    if (HAS_API_KEY) {
      result = await generateWithOpenAI(onboarding);
    } else {
      // Intelligent local fallback when no API key is configured
      result = generateLocally(onboarding);
    }

    return NextResponse.json<AuraAPIResponse>({ success: true, result });
  } catch (error) {
    console.error("[/api/aura] Error:", error);
    return NextResponse.json<AuraAPIResponse>(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}

// ─────────────────────────────────────────────
// OpenAI Generation
// ─────────────────────────────────────────────

async function generateWithOpenAI(
  data: AuraAPIRequest["onboarding"]
): Promise<AuraAnalysisResult> {
  if (!openai) {
    throw new Error("OpenAI client is not initialized.");
  }
  
  const prompt = `You are Aura, an AI identity analyst that creates cinematic, emotionally intelligent personality profiles for Gen Z users. You write like a poet who studied psychology and design.

Analyze this person and generate their Aura profile:

Name: ${data.name}
Favorite Quote: "${data.quote}"
Interests: ${data.interests.join(", ")}
Intent/Vision: ${data.intent}
Music Taste: ${data.spotifyArtists}
Personality Traits: ${data.personality.join(", ")}

Generate a JSON response with this exact structure:
{
  "auraTitle": "A cinematic 2-4 word archetype title like 'The Midnight Architect' or 'The Velvet Storm'",
  "auraScore": <number 80-99>,
  "auraSummary": "A 2-3 sentence poetic, emotionally rich personality summary. Make it feel like a film narration. Reference their specific interests and quote. Don't be generic.",
  "metrics": [
    { "label": "Emotional Energy", "value": <60-99>, "color": "#06b6d4" },
    { "label": "Ambition", "value": <60-99>, "color": "#8b5cf6" },
    { "label": "Creativity", "value": <60-99>, "color": "#ec4899" },
    { "label": "Confidence", "value": <60-99>, "color": "#3b82f6" },
    { "label": "Individuality", "value": <60-99>, "color": "#10b981" },
    { "label": "Social Presence", "value": <50-99>, "color": "#f59e0b" },
    { "label": "Nostalgia", "value": <50-99>, "color": "#f472b6" }
  ],
  "aestheticTags": ["5 aesthetic/vibe tags based on their personality, like 'Cyber-Noir', 'Main Character Energy', 'Ethereal Minimalist'"],
  "vibePalette": ["5 hex colors that represent their personality visually, from darkest to brightest"],
  "soundtrackTitle": "A poetic name for their personal soundtrack vibe",
  "soundtrackTags": ["3 music mood tags"],
  "soundtrackMood": "A one-sentence description of their sonic identity",
  "movieCharacterType": "A cinematic movie character trope, e.g., 'The brooding hacker who saves the world' or 'The enigmatic art dealer'",
  "hiddenTraits": ["3 secret personality traits that aren't immediately obvious, but deeply accurate"],
  "socialVibe": "A vivid description of how their presence feels in a crowded room",
  "mainCharacterEnergy": <number 0-100>
}

IMPORTANT: Return ONLY valid JSON. No markdown, no code blocks, no explanation.`;

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.85,
    max_tokens: 1000,
  });

  const raw = completion.choices[0]?.message?.content?.trim() || "";

  // Strip markdown code fences if present
  const cleaned = raw.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();

  const parsed = JSON.parse(cleaned);

  return {
    name: data.name,
    avatarUrl: data.imageAssets?.[0] || "",
    auraScore: clamp(parsed.auraScore, 0, 100),
    auraTitle: parsed.auraTitle || "The Unknown Entity",
    auraSummary: parsed.auraSummary || "",
    metrics: (parsed.metrics || []).map((m: AuraMetric) => ({
      label: m.label,
      value: clamp(m.value, 0, 100),
      color: m.color,
    })),
    aestheticTags: parsed.aestheticTags || [],
    vibePalette: parsed.vibePalette || ["#0a0a0a", "#1e1b4b", "#06b6d4", "#8b5cf6", "#ec4899"],
    soundtrackTitle: parsed.soundtrackTitle || "",
    soundtrackTags: parsed.soundtrackTags || [],
    soundtrackMood: parsed.soundtrackMood || "",
    movieCharacterType: parsed.movieCharacterType || "The elusive protagonist",
    hiddenTraits: parsed.hiddenTraits || ["Deeply observant", "Silently ambitious", "Aesthetic perfectionist"],
    socialVibe: parsed.socialVibe || "Quietly magnetic, drawing people in without saying a word.",
    mainCharacterEnergy: clamp(parsed.mainCharacterEnergy ?? 85, 0, 100),
  };
}

// ─────────────────────────────────────────────
// Local Fallback (no API key)
// ─────────────────────────────────────────────

function generateLocally(
  data: AuraAPIRequest["onboarding"]
): AuraAnalysisResult {
  const name = data.name || "Creator";
  const interests = data.interests || [];
  const personality = data.personality || [];
  const quote = data.quote || "Create without limits";
  const intent = data.intent || "building something meaningful";

  // Deterministic hash for stable scores
  const seed = name + quote + interests.join("") + personality.join("");
  const h = (suffix: string, min: number, max: number) => {
    let hash = 0;
    const s = seed + suffix;
    for (let i = 0; i < s.length; i++) hash = s.charCodeAt(i) + ((hash << 5) - hash);
    return min + Math.abs(hash % (max - min));
  };

  // Title selection based on personality mix
  const titleMap: Record<string, string> = {
    "Minimalist": "The Silent Engineer",
    "Bold": "The Kinetic Force",
    "Ethereal": "The Lucid Dreamer",
    "Analytical": "The Midnight Architect",
    "Dreamy": "The Velvet Observer",
    "Fierce": "The Neon Insurgent",
    "Calm": "The Ambient Sage",
    "Chaotic": "The Beautiful Disruption",
    "Nostalgic": "The Analog Soul",
    "Futuristic": "The Quantum Drifter",
    "Romantic": "The Moonlit Poet",
    "Reserved": "The Hidden Frequency",
    "Expressive": "The Chromatic Storm",
    "Mysterious": "The Phantom Signal",
  };

  const auraTitle = titleMap[personality[0]] || "The Unknown Entity";

  // Palette selection
  const paletteMap: Record<string, string[]> = {
    "Minimalist": ["#09090b", "#18181b", "#3f3f46", "#71717a", "#a1a1aa"],
    "Bold":       ["#1c0024", "#4c0070", "#7c2d9e", "#c026d3", "#f472b6"],
    "Ethereal":   ["#020617", "#1e1b4b", "#4338ca", "#818cf8", "#c7d2fe"],
    "Calm":       ["#042f2e", "#0d3b45", "#115e59", "#2dd4bf", "#99f6e4"],
    "Fierce":     ["#1a0000", "#450a0a", "#991b1b", "#ef4444", "#fca5a5"],
    "Chaotic":    ["#0c0015", "#3b0764", "#7e22ce", "#f43f5e", "#facc15"],
    "Nostalgic":  ["#1c1917", "#44403c", "#78716c", "#d6c3a1", "#f5f1e8"],
    "Futuristic": ["#000814", "#001d3d", "#003566", "#00b4d8", "#90e0ef"],
  };

  const vibePalette = paletteMap[personality[0]] || ["#0a0a0a", "#1e1b4b", "#06b6d4", "#8b5cf6", "#ec4899"];

  const primaryInterest = interests[0] || "creative expression";
  const secondaryTrait = personality[1] || "insightful";

  const auraSummary = `Your aura is a study in contrasts — ${personality[0]?.toLowerCase() || "original"} on the surface, ${secondaryTrait.toLowerCase()} at the core. Anchored by the belief that "${quote}", you channel your energy into ${intent}. There's a gravitational quality to the way you move through ${primaryInterest} — not loud, but impossible to ignore.`;

  return {
    name,
    avatarUrl: data.imageAssets?.[0] || "",
    auraScore: h("score", 82, 98),
    auraTitle,
    auraSummary,
    metrics: [
      { label: "Emotional Energy", value: h("emo", 65, 98), color: "#06b6d4" },
      { label: "Ambition", value: h("amb", 70, 99), color: "#8b5cf6" },
      { label: "Creativity", value: h("cre", 72, 99), color: "#ec4899" },
      { label: "Confidence", value: h("con", 58, 95), color: "#3b82f6" },
      { label: "Individuality", value: h("ind", 68, 98), color: "#10b981" },
      { label: "Social Presence", value: h("soc", 50, 92), color: "#f59e0b" },
      { label: "Nostalgia", value: h("nos", 52, 94), color: "#f472b6" },
    ],
    aestheticTags: [
      ...personality.slice(0, 3),
      "Main Character Energy",
      interests.includes("Code") || interests.includes("Tech") ? "Digital Native" : "Analog Soul",
    ].slice(0, 5),
    vibePalette,
    soundtrackTitle: personality.includes("Calm") || personality.includes("Ethereal")
      ? "Rainfall on Glass & Distant Piano"
      : personality.includes("Bold") || personality.includes("Fierce")
        ? "Industrial Pulse & Hyperpop Voltage"
        : "Late Night Synthwave meets Ethereal Ambient",
    soundtrackTags: [
      personality.includes("Calm") ? "Ambient" : "Cinematic",
      personality.includes("Bold") ? "High Energy" : "Deep Focus",
      "Atmospheric",
    ],
    soundtrackMood: personality.includes("Calm")
      ? "Soft textures layered over silence, like watching rain through frosted glass"
      : personality.includes("Bold")
        ? "Relentless pulse, neon edges, the sound of forward motion"
        : "A blend of midnight synthwave and dreamlike ambient textures that pull you inward",
    movieCharacterType: personality.includes("Mysterious") 
      ? "The enigmatic stranger sitting at the back of the neon-lit diner"
      : personality.includes("Bold")
        ? "The charismatic rebel who writes their own rules"
        : "The thoughtful wanderer observing the chaos of the city",
    hiddenTraits: [
      "Overthinks midnight conversations",
      "Noticeably affected by aesthetic lighting",
      "Secretly curates playlists for people they've just met"
    ],
    socialVibe: "A quiet intensity that shifts the gravity of the room when they enter.",
    mainCharacterEnergy: h("mce", 75, 100),
  };
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}
