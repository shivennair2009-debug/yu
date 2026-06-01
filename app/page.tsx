"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAura } from "@/context/aura-context";
import { getFeedPosts, getDiscoveryProfiles } from "@/lib/supabase";
import type { FeedPost, UserProfile } from "@/lib/types";
import { PostCard } from "@/components/post-card";

export default function FeedPage() {
  const router = useRouter();
  const { shareId } = useAura();
  
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [profiles, setProfiles] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // If not logged in, boot to the welcome screen
    if (typeof window !== "undefined" && !shareId) {
      router.push("/welcome");
      return;
    }

    async function loadData() {
      const [fetchedPosts, fetchedProfiles] = await Promise.all([
        getFeedPosts(),
        getDiscoveryProfiles()
      ]);
      setPosts(fetchedPosts);
      setProfiles(fetchedProfiles);
      setLoading(false);
    }
    
    if (shareId) {
      loadData();
    }
  }, [shareId, router]);

  if (!shareId) return null; // Avoid flash before redirect

  return (
    <main className="min-h-screen bg-[#080808] text-white pt-24 pb-32">
      
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 flex gap-8">
        
        {/* CENTER COLUMN: Feed & Spotify Story Ring */}
        <div className="flex-1 max-w-2xl mx-auto flex flex-col gap-8">
          
          {/* Spotify Story Ring */}
          <section>
            <h2 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4 px-2">Currently Listening</h2>
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide px-2">
              {profiles.map((profile, i) => (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  key={profile.username} 
                  className="flex flex-col items-center gap-2 w-20 shrink-0 cursor-pointer group"
                >
                  <div className="relative w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-[#1DB954] to-blue-500">
                    <div className="w-full h-full rounded-full border-2 border-black overflow-hidden bg-black relative">
                      {profile.avatarUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={profile.avatarUrl} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full bg-white/10" />
                      )}
                      
                      {/* Spotify Icon Badge */}
                      <div className="absolute bottom-0 right-0 w-4 h-4 bg-black rounded-full flex items-center justify-center">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#1DB954]" />
                      </div>
                    </div>
                  </div>
                  <div className="text-center w-full">
                    <p className="text-[10px] font-bold truncate">{profile.displayName}</p>
                    <p className="text-[8px] font-mono text-[#1DB954] truncate">{profile.soundtrackTitle || "Offline"}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Feed Posts */}
          <section className="space-y-8">
            <h2 className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4 px-2">The Grid</h2>
            
            {loading ? (
              <div className="space-y-6">
                {[1,2,3].map(i => <div key={i} className="w-full h-96 rounded-3xl bg-white/5 animate-pulse" />)}
              </div>
            ) : (
              posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))
            )}
          </section>

        </div>

        {/* RIGHT COLUMN: Active Members (Discord Style) */}
        <aside className="hidden lg:block w-72 shrink-0 h-[calc(100vh-120px)] sticky top-24">
          <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-6 h-full flex flex-col">
            <h3 className="text-xs font-mono uppercase tracking-widest text-white/50 mb-6">Active Nodes — {profiles.length}</h3>
            
            <div className="flex-1 overflow-y-auto space-y-4">
              {profiles.map(profile => (
                <div key={profile.username} className="flex items-center gap-3 group cursor-pointer hover:bg-white/5 p-2 -mx-2 rounded-xl transition-colors">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-black border border-white/10">
                      {profile.avatarUrl && <img src={profile.avatarUrl} alt="" className="w-full h-full object-cover" />}
                    </div>
                    {/* Online status indicator */}
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-black rounded-full flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_#22d3ee]" />
                    </div>
                  </div>
                  
                  <div className="flex-1 overflow-hidden">
                    <p className="text-sm font-bold truncate group-hover:text-cyan-400 transition-colors">{profile.displayName}</p>
                    <p className="text-[10px] font-mono text-white/40 truncate">{profile.auraTitle}</p>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-xs font-bold" style={{ color: profile.vibePalette?.[2] || '#fff' }}>{profile.auraScore}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
        
      </div>
    </main>
  );
}
