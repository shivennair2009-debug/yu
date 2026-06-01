// ─────────────────────────────────────────────
// Aura AI — Shared TypeScript Types
// ─────────────────────────────────────────────

/** All data collected during onboarding */
export interface OnboardingData {
  name: string;
  quote: string;
  interests: string[];
  timePreference: "late-night" | "morning" | "";
  socialEnergy: "introvert" | "extrovert" | "";
  emotionalStyle: string;
  aestheticPreference: string;
  spotifyArtists: string;
  personality: string[];
  imageAssets: string[]; // base64 data-urls
}

/** Personality metric with score 0-100 */
export interface AuraMetric {
  label: string;
  value: number;
  color: string;
}

/** Complete AI-generated Aura analysis */
export interface AuraAnalysisResult {
  name: string;
  avatarUrl: string;
  auraScore: number;
  auraTitle: string;          // e.g. "The Midnight Architect"
  auraSummary: string;        // cinematic AI-written paragraph
  metrics: AuraMetric[];
  aestheticTags: string[];
  vibePalette: string[];      // 5 hex colors
  soundtrackTitle: string;
  soundtrackTags: string[];
  soundtrackMood: string;     // e.g. "Late-night synthwave meets ethereal ambient"
  movieCharacterType: string;
  hiddenTraits: string[];
  socialVibe: string;
  mainCharacterEnergy: number;
}

/** API request body */
export interface AuraAPIRequest {
  onboarding: OnboardingData;
}

/** API response body */
export interface AuraAPIResponse {
  success: boolean;
  result?: AuraAnalysisResult;
  error?: string;
}

/** Personality tag options for onboarding selection */
export const PERSONALITY_OPTIONS = [
  "Minimalist",
  "Bold",
  "Ethereal",
  "Analytical",
  "Dreamy",
  "Fierce",
  "Calm",
  "Chaotic",
  "Nostalgic",
  "Futuristic",
  "Romantic",
  "Reserved",
  "Expressive",
  "Mysterious",
] as const;

/** Interest tag presets for quick selection */
export const INTEREST_PRESETS = [
  "Design",
  "AI",
  "Music",
  "Cinema",
  "Fashion",
  "Photography",
  "Code",
  "Art",
  "Writing",
  "Gaming",
  "Architecture",
  "Philosophy",
  "Nature",
  "Tech",
  "Dance",
  "Poetry",
] as const;

export interface UserProfile {
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
  auraTitle: string;
  auraScore: number;
  aestheticTags: string[];
  vibePalette: string[];
  soundtrackTitle: string;
  soundtrackMood: string;
  mainCharacterEnergy: number;
  movieCharacterType: string;
  socialVibe: string;
  metrics: AuraMetric[];
  followersCount: number;
  followingCount: number;
  isFollowing?: boolean;
  playingGame?: string;
  anonymousMessages?: { id: string; content: string; date: string }[];
}

export interface FeedPost {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  content: string;
  postType: "vibe_update" | "aura_share" | "moodboard_share";
  palette?: string[];
  imageUrl?: string;
  tags?: string[];
  timestamp: string;
  reactions: {
    glow: number;
    heart: number;
    echo: number;
  };
  hasReacted?: {
    glow?: boolean;
    heart?: boolean;
    echo?: boolean;
  };
}

