"use client";

import { useEffect, useState, use } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getUserProfile, toggleFollow, getFeedPosts } from "@/lib/supabase";
import { useAura } from "@/context/aura-context";
import type { UserProfile, FeedPost } from "@/lib/types";
import { AuraMetricCard } from "@/components/aura-cards";
import { PostCard } from "@/components/post-card";

export default function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const unwrappedParams = use(params);
  const { shareId } = useAura(); // Get logged-in user id
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [userPosts, setUserPosts] = useState<FeedPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"posts" | "moodboard" | "metrics">("posts");

  const isMe = shareId === unwrappedParams.username;

  useEffect(() => {
    async function fetchData() {
      const [profileData, allPosts] = await Promise.all([
        getUserProfile(unwrappedParams.username),
        getFeedPosts()
      ]);
      setProfile(profileData);
      // Filter posts for this user
      if (profileData) {
        setUserPosts(allPosts.filter(p => p.username === profileData.username));
      }
      setLoading(false);
    }
    fetchData();
  }, [unwrappedParams.username]);

  const handleFollowToggle = async () => {
    if (!profile) return;
    const isNowFollowing = await toggleFollow(profile.username);
    // Optimistic update
    setProfile(prev => prev ? { 
      ...prev, 
      isFollowing: isNowFollowing,
      followersCount: isNowFollowing ? prev.followersCount + 1 : prev.followersCount - 1
    } : null);
  };

  if (loading) {
    return <div className="min-h-screen bg-[#080808] flex items-center justify-center text-white/50 animate-pulse font-mono text-sm tracking-widest">Loading Dashboard...</div>;
  }

  if (!profile) {
    return <div className="min-h-screen bg-[#080808] flex items-center justify-center text-white font-mono">Profile not found.</div>;
  }

  const c1 = profile.vibePalette[0] || "#0a0a0a";
  const c2 = profile.vibePalette[2] || "#8b5cf6";
  const c3 = profile.vibePalette[4] || "#ec4899";

  return (
    <main className="min-h-screen bg-[#080808] text-white overflow-x-hidden pb-32">
      
      {/* Header Canvas */}
      <div className="relative h-64 sm:h-80 w-full overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <motion.div 
          className="absolute inset-0 blur-[80px] opacity-70"
          animate={{ background: [`linear-gradient(45deg, ${c1}, ${c2})`, `linear-gradient(45deg, ${c2}, ${c3})`, `linear-gradient(45deg, ${c1}, ${c2})`] }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#080808] to-transparent z-20" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-8 relative z-30 -mt-20 sm:-mt-28">
        
        {/* Profile Header Dashboard Card */}
        <div className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-6 sm:p-10 mb-8 flex flex-col sm:flex-row items-center sm:items-start gap-8 backdrop-blur-xl shadow-2xl">
          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full border-4 border-[#080808] overflow-hidden bg-black shrink-0 relative group">
            {profile.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={profile.avatarUrl} alt={profile.displayName} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-cyan-400/20 to-purple-600/20" />
            )}
            <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/10 pointer-events-none" />
          </div>
          
          <div className="flex-1 text-center sm:text-left space-y-4 w-full">
            <div>
              <h1 className="text-3xl sm:text-4xl font-display font-medium">{profile.displayName}</h1>
              <p className="text-sm font-mono tracking-widest text-white/50 uppercase mt-1">@{profile.username}</p>
            </div>
            
            <p className="text-white/80 max-w-lg mx-auto sm:mx-0">{profile.bio}</p>
            
            {/* Spotify Activity Status */}
            {profile.soundtrackTitle && (
              <div className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-black/40 backdrop-blur-md border border-[#1DB954]/20 shadow-[0_0_20px_rgba(29,185,84,0.1)]">
                <div className="relative flex items-center justify-center w-6 h-6">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#1DB954] opacity-20 animate-ping" />
                  <span className="w-3 h-3 rounded-full bg-[#1DB954]" />
                </div>
                <div className="text-left flex flex-col justify-center">
                  <p className="text-[9px] leading-tight font-mono uppercase tracking-widest text-[#1DB954] mb-0.5 font-bold">Listening to Spotify</p>
                  <p className="text-sm font-medium text-white truncate max-w-[200px] leading-tight">{profile.soundtrackTitle}</p>
                </div>
              </div>
            )}
            
            <div className="flex items-center justify-center sm:justify-start gap-6 pt-2">
              <div className="text-center sm:text-left">
                <span className="font-bold text-xl">{userPosts.length}</span> <span className="text-white/50 text-xs uppercase tracking-wider block sm:inline">Posts</span>
              </div>
              <div className="text-center sm:text-left">
                <span className="font-bold text-xl">{profile.followersCount}</span> <span className="text-white/50 text-xs uppercase tracking-wider block sm:inline">Followers</span>
              </div>
              <div className="text-center sm:text-left">
                <span className="font-bold text-xl">{profile.followingCount}</span> <span className="text-white/50 text-xs uppercase tracking-wider block sm:inline">Following</span>
              </div>
              
              {!isMe && (
                <button 
                  onClick={handleFollowToggle}
                  className={`ml-auto px-8 py-3 rounded-full text-sm font-bold transition-all ${
                    profile.isFollowing 
                      ? "bg-white/10 text-white hover:bg-white/20 border border-white/10" 
                      : "bg-white text-black hover:scale-105"
                  }`}
                >
                  {profile.isFollowing ? "Following" : "Follow"}
                </button>
              )}
              {isMe && (
                <button className="ml-auto px-6 py-2 rounded-full text-sm font-bold bg-white/10 text-white hover:bg-white/20 border border-white/10 transition-colors">
                  Edit Profile
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Dashboard Stat Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 flex flex-col justify-between">
            <p className="text-[10px] font-mono tracking-widest uppercase text-white/50 mb-4">Aura Identification</p>
            <div>
              <h3 className="text-xl font-medium mb-2">{profile.auraTitle}</h3>
              <div className="text-5xl font-display" style={{ color: c2 }}>{profile.auraScore}</div>
            </div>
          </div>
          
          <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 flex flex-col justify-between">
            <p className="text-[10px] font-mono tracking-widest uppercase text-white/50 mb-4">Social Vibe</p>
            <div>
              <h3 className="text-lg font-medium mb-1">{profile.movieCharacterType}</h3>
              <p className="text-sm text-white/60">{profile.socialVibe}</p>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white/[0.02] border border-white/5 flex flex-col justify-between">
             <p className="text-[10px] font-mono tracking-widest uppercase text-white/50 mb-4">Vibe Palette</p>
             <div className="flex gap-2 h-16 w-full rounded-2xl overflow-hidden">
                {profile.vibePalette.map((color, idx) => (
                  <div key={idx} className="flex-1" style={{ backgroundColor: color }} />
                ))}
              </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-center sm:justify-start gap-8 border-b border-white/10 mb-8">
          <button 
            onClick={() => setActiveTab("posts")}
            className={`pb-4 text-sm tracking-widest font-mono uppercase transition-colors relative ${activeTab === "posts" ? "text-white" : "text-white/40 hover:text-white/70"}`}
          >
            Posts
            {activeTab === "posts" && <motion.div layoutId="tabLine" className="absolute bottom-[-1px] left-0 right-0 h-px bg-white" />}
          </button>
          <button 
            onClick={() => setActiveTab("moodboard")}
            className={`pb-4 text-sm tracking-widest font-mono uppercase transition-colors relative ${activeTab === "moodboard" ? "text-white" : "text-white/40 hover:text-white/70"}`}
          >
            Moodboard
            {activeTab === "moodboard" && <motion.div layoutId="tabLine" className="absolute bottom-[-1px] left-0 right-0 h-px bg-white" />}
          </button>
          <button 
            onClick={() => setActiveTab("metrics")}
            className={`pb-4 text-sm tracking-widest font-mono uppercase transition-colors relative ${activeTab === "metrics" ? "text-white" : "text-white/40 hover:text-white/70"}`}
          >
            Aura Metrics
            {activeTab === "metrics" && <motion.div layoutId="tabLine" className="absolute bottom-[-1px] left-0 right-0 h-px bg-white" />}
          </button>
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          
          {activeTab === "posts" && (
            <motion.div 
              key="posts"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="space-y-6 max-w-2xl mx-auto"
            >
              {userPosts.length === 0 ? (
                <div className="text-center py-20 text-white/30 font-mono text-sm tracking-widest uppercase">
                  No posts yet.
                </div>
              ) : (
                userPosts.map(post => (
                  <PostCard key={post.id} post={post} />
                ))
              )}
            </motion.div>
          )}

          {activeTab === "moodboard" && (
            <motion.div 
              key="moodboard"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="columns-2 md:columns-3 gap-4"
            >
              {profile.aestheticTags.map((tag, i) => {
                const promptText = encodeURIComponent(`cinematic aesthetic Gen Z photography of ${tag}, color palette of ${c1} and ${c2}, atmospheric, dark theme`);
                const imageUrl = `https://image.pollinations.ai/prompt/${promptText}?width=400&height=500&nologo=true&seed=${profile.auraScore + i}`;
                return (
                  <div key={tag} className="break-inside-avoid relative group rounded-2xl overflow-hidden mb-4 bg-white/5 min-h-[200px]">
                    <img src={imageUrl} alt={tag} className="w-full h-auto object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <span className="text-xs font-mono uppercase tracking-widest">{tag}</span>
                    </div>
                  </div>
                )
              })}
            </motion.div>
          )}

          {activeTab === "metrics" && (
            <motion.div 
              key="metrics"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {profile.metrics.map((metric, i) => (
                  <AuraMetricCard key={metric.label} title={metric.label} value={metric.value} color={metric.color} delay={i * 0.1} />
                ))}
              </div>
              
              <div className="mt-8 p-8 rounded-3xl bg-white/[0.02] border border-white/5 space-y-4">
                <h3 className="text-xs font-mono tracking-widest text-white/50 uppercase">Main Character Energy</h3>
                <div className="flex items-end gap-4">
                  <span className="text-5xl font-extrabold">{profile.mainCharacterEnergy}</span>
                  <span className="text-lg text-white/50 mb-1">%</span>
                </div>
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mt-2">
                  <motion.div 
                    initial={{ width: 0 }} whileInView={{ width: `${profile.mainCharacterEnergy}%` }} transition={{ duration: 1 }}
                    className="h-full bg-gradient-to-r from-cyan-400 to-purple-500"
                  />
                </div>
                <p className="text-white/60 pt-4 leading-relaxed">
                  "{profile.movieCharacterType}" — {profile.socialVibe}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </main>
  );
}
