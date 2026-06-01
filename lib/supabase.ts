import { createClient } from "@supabase/supabase-js";
import type { AuraAnalysisResult, UserProfile, FeedPost } from "./types";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

// ─────────────────────────────────────────────
// Aura Core
// ─────────────────────────────────────────────

export async function saveAuraResult(result: AuraAnalysisResult): Promise<string> {
  const safeName = result.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const randomSuffix = Math.random().toString(36).substring(2, 6);
  const shareId = `${safeName}-${randomSuffix}`;

  // 1. Insert Profile
  const { data: profile, error } = await supabase
    .from('profiles')
    .insert({
      username: shareId,
      display_name: result.name || "Unknown",
      avatar_url: result.avatarUrl,
      bio: result.auraSummary.split(".")[0] + ".",
      aura_score: result.auraScore,
      aura_title: result.auraTitle,
      aesthetic_tags: result.aestheticTags,
      vibe_palette: result.vibePalette,
      soundtrack_title: result.soundtrackTitle,
      soundtrack_mood: result.soundtrackMood,
      main_character_energy: result.mainCharacterEnergy,
      movie_character_type: result.movieCharacterType,
      social_vibe: result.socialVibe,
      followers_count: Math.floor(Math.random() * 100),
      following_count: Math.floor(Math.random() * 50)
    })
    .select('id')
    .single();

  if (error || !profile) {
    console.error("Error saving profile:", error);
    return shareId;
  }

  // 2. Insert Metrics
  if (result.metrics && result.metrics.length > 0) {
    const metricsToInsert = result.metrics.map(m => ({
      profile_id: profile.id,
      label: m.label,
      value: m.value,
      color: m.color
    }));
    await supabase.from('metrics').insert(metricsToInsert);
  }

  return shareId;
}

export async function getAuraResult(id: string): Promise<AuraAnalysisResult | null> {
  // In v2, an Aura Result is just a mapped UserProfile 
  // with extended metrics. For backward compatibility:
  const profile = await getUserProfile(id);
  if (!profile) return null;

  return {
    name: profile.displayName,
    avatarUrl: profile.avatarUrl,
    auraScore: profile.auraScore,
    auraTitle: profile.auraTitle,
    auraSummary: profile.bio,
    metrics: profile.metrics,
    aestheticTags: profile.aestheticTags,
    vibePalette: profile.vibePalette,
    soundtrackTitle: profile.soundtrackTitle,
    soundtrackTags: [],
    soundtrackMood: profile.soundtrackMood,
    movieCharacterType: profile.movieCharacterType,
    hiddenTraits: [],
    socialVibe: profile.socialVibe,
    mainCharacterEnergy: profile.mainCharacterEnergy
  };
}

// ─────────────────────────────────────────────
// Social Core
// ─────────────────────────────────────────────

export async function getFeedPosts(): Promise<FeedPost[]> {
  const { data, error } = await supabase
    .from('posts')
    .select(`
      id, content, image_url, post_type, palette, tags, 
      glow_reactions, heart_reactions, echo_reactions, created_at,
      profiles (username, display_name, avatar_url)
    `)
    .order('created_at', { ascending: false });

  if (error || !data) return [];

  return data.map((row: any) => ({
    id: row.id,
    username: row.profiles?.username || 'unknown',
    displayName: row.profiles?.display_name || 'Unknown',
    avatarUrl: row.profiles?.avatar_url || '',
    content: row.content || '',
    postType: row.post_type,
    palette: row.palette || [],
    imageUrl: row.image_url,
    tags: row.tags || [],
    timestamp: row.created_at,
    reactions: {
      glow: row.glow_reactions || 0,
      heart: row.heart_reactions || 0,
      echo: row.echo_reactions || 0
    }
  }));
}

export async function createPost(post: Omit<FeedPost, "id" | "timestamp" | "reactions">): Promise<FeedPost | null> {
  // We need the internal UUID of the user to create a post
  const { data: profile } = await supabase
    .from('profiles')
    .select('id')
    .eq('username', post.username)
    .single();

  if (!profile) return null;

  const { data, error } = await supabase
    .from('posts')
    .insert({
      user_id: profile.id,
      content: post.content,
      image_url: post.imageUrl,
      post_type: post.postType,
      palette: post.palette || [],
      tags: post.tags || []
    })
    .select()
    .single();

  if (error) return null;

  return {
    ...post,
    id: data.id,
    timestamp: data.created_at,
    reactions: { glow: 0, heart: 0, echo: 0 }
  };
}

export async function reactToPost(postId: string, reactionType: "glow" | "heart" | "echo"): Promise<boolean> {
  // Quick and dirty reaction incrementer
  const column = `${reactionType}_reactions`;
  
  // First get current value
  const { data } = await supabase.from('posts').select(column).eq('id', postId).single();
  if (!data) return false;
  const currentVal = (data as any)[column] || 0;
  
  const { error } = await supabase
    .from('posts')
    .update({ [column]: currentVal + 1 })
    .eq('id', postId);

  return !error;
}

export async function getUserProfile(username: string): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from('profiles')
    .select(`
      *,
      metrics (label, value, color)
    `)
    .eq('username', username)
    .single();

  if (error || !data) return null;

  return {
    username: data.username,
    displayName: data.display_name,
    avatarUrl: data.avatar_url,
    bio: data.bio,
    auraTitle: data.aura_title,
    auraScore: data.aura_score,
    aestheticTags: data.aesthetic_tags || [],
    vibePalette: data.vibe_palette || [],
    soundtrackTitle: data.soundtrack_title,
    soundtrackMood: data.soundtrack_mood,
    mainCharacterEnergy: data.main_character_energy,
    movieCharacterType: data.movie_character_type,
    socialVibe: data.social_vibe,
    followersCount: data.followers_count || 0,
    followingCount: data.following_count || 0,
    metrics: data.metrics || [],
    playingGame: Math.random() > 0.5 ? "Valorant" : undefined,
    anonymousMessages: [
      { id: "1", content: "your aesthetic is literally insane wtf", date: "2h ago" },
      { id: "2", content: "drop the spotify playlist pls", date: "5h ago" },
      { id: "3", content: "Main character energy for real", date: "1d ago" }
    ]
  };
}

export async function getDiscoveryProfiles(): Promise<UserProfile[]> {
  const { data, error } = await supabase
    .from('profiles')
    .select(`*, metrics (label, value, color)`);

  if (error || !data) return [];

  return data.map((d: any) => ({
    username: d.username,
    displayName: d.display_name,
    avatarUrl: d.avatar_url,
    bio: d.bio,
    auraTitle: d.aura_title,
    auraScore: d.aura_score,
    aestheticTags: d.aesthetic_tags || [],
    vibePalette: d.vibe_palette || [],
    soundtrackTitle: d.soundtrack_title,
    soundtrackMood: d.soundtrack_mood,
    mainCharacterEnergy: d.main_character_energy,
    movieCharacterType: d.movie_character_type,
    socialVibe: d.social_vibe,
    followersCount: d.followers_count || 0,
    followingCount: d.following_count || 0,
    metrics: d.metrics || []
  }));
}

export async function toggleFollow(username: string): Promise<boolean> {
  // Without real auth, we just mock the optimistic toggle response
  // A real implementation would insert/delete into the 'follows' table
  return true; 
}
