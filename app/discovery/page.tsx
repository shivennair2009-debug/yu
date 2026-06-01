"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { getDiscoveryProfiles, getUserProfile } from "@/lib/supabase";
import { useAura } from "@/context/aura-context";
import type { UserProfile } from "@/lib/types";

// Helper function to calculate a vibe match percentage
function calculateVibeMatch(myProfile: UserProfile | null, other: UserProfile): number {
  if (!myProfile || myProfile.username === other.username) return 100;

  let score = 50; // Base score
  
  // 1. Aesthetic Overlap
  const sharedTags = myProfile.aestheticTags.filter(tag => other.aestheticTags.includes(tag));
  score += sharedTags.length * 15;

  // 2. Music/Mood Overlap (simple keyword match on mood)
  const myMoodWords = myProfile.soundtrackMood.toLowerCase().split(' ');
  const otherMoodWords = other.soundtrackMood.toLowerCase().split(' ');
  const sharedMood = myMoodWords.filter(w => w.length > 3 && otherMoodWords.includes(w));
  if (sharedMood.length > 0) score += 20;

  // 3. Main character energy proximity (closer energy = higher match)
  const energyDiff = Math.abs(myProfile.mainCharacterEnergy - other.mainCharacterEnergy);
  if (energyDiff < 10) score += 15;
  else if (energyDiff < 20) score += 10;
  
  // Cap at 99
  return Math.min(99, score);
}

export default function DiscoveryPage() {
  const { shareId } = useAura();
  const [profiles, setProfiles] = useState<(UserProfile & { matchScore?: number })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProfiles() {
      const allProfiles = await getDiscoveryProfiles();
      
      let myProfile: UserProfile | null = null;
      if (shareId) {
        myProfile = await getUserProfile(shareId);
      }

      // Calculate matches and filter out self
      const processed = allProfiles
        .filter(p => p.username !== shareId)
        .map(p => ({
          ...p,
          matchScore: calculateVibeMatch(myProfile, p)
        }))
        .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0)); // Sort by highest match

      setProfiles(processed);
      setLoading(false);
    }
    fetchProfiles();
  }, [shareId]);

  return (
    <main className="min-h-screen bg-[#080808] text-white pt-24 pb-32">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="text-4xl sm:text-5xl font-display font-medium mb-4">Vibe Match</h1>
          <p className="text-sm font-mono text-white/50 tracking-widest uppercase">
            Algorithmic aesthetic compatibility.
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="aspect-[3/4] rounded-3xl bg-white/5 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {profiles.map((profile, i) => {
              const c1 = profile.vibePalette[0] || "#0a0a0a";
              const c2 = profile.vibePalette[2] || "#8b5cf6";
              
              return (
                <Link key={profile.username} href={`/profile/${profile.username}`}>
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.8 }}
                    className="group relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 hover:border-white/30 transition-colors shadow-2xl flex flex-col justify-end p-8 cursor-pointer bg-black"
                  >
                    {/* Background gradient & Avatar */}
                    <div 
                      className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity duration-700"
                      style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
                    />
                    
                    {profile.avatarUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={profile.avatarUrl} alt={profile.displayName} className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-40 group-hover:opacity-60 transition-opacity duration-700 group-hover:scale-105" />
                    ) : null}

                    {/* Match Score Badge (Spotify inspired) */}
                    <div className="absolute top-6 right-6 px-4 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10 shadow-2xl flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#1DB954] animate-pulse" />
                      <span className="font-mono text-sm font-bold">{profile.matchScore}% Match</span>
                    </div>

                    {/* Gradient Fade for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

                    <div className="relative z-10 space-y-4">
                      <div>
                        <p className="text-[10px] font-mono tracking-widest uppercase text-white/60 mb-1">
                          {profile.auraTitle}
                        </p>
                        <h2 className="text-3xl font-display font-medium">{profile.displayName}</h2>
                        
                        {/* Currently Listening */}
                        <div className="mt-3 flex items-center gap-2 text-xs font-mono text-[#1DB954]">
                           <span className="opacity-80">Listening to</span>
                           <span className="font-bold truncate max-w-[150px]">{profile.soundtrackTitle}</span>
                        </div>
                      </div>
                      
                      <div className="h-px bg-white/20 w-full" />
                      
                      <div className="flex justify-between items-end">
                        <div className="space-y-2">
                          <p className="text-xs font-mono text-white/50 uppercase">Aura Score</p>
                          <p className="text-3xl font-light" style={{ color: c2 }}>{profile.auraScore}</p>
                        </div>
                        
                        <div className="flex gap-2">
                          {profile.aestheticTags.slice(0, 2).map(tag => (
                            <span key={tag} className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-mono tracking-widest uppercase border border-white/5 truncate max-w-[100px]">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        )}

      </div>
    </main>
  );
}
