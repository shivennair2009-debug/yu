"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { FeedPost } from "@/lib/types";
import { reactToPost } from "@/lib/supabase";

export function PostCard({ post }: { post: FeedPost }) {
  const [reactions, setReactions] = useState(post.reactions);
  const [hasReacted, setHasReacted] = useState<{ glow?: boolean; heart?: boolean; echo?: boolean }>(post.hasReacted || {});

  const handleReact = async (type: "glow" | "heart" | "echo") => {
    // Optimistic update
    const isActive = hasReacted[type];
    setHasReacted(prev => ({ ...prev, [type]: !isActive }));
    setReactions(prev => ({ ...prev, [type]: prev[type] + (isActive ? -1 : 1) }));
    
    await reactToPost(post.id, type);
  };

  return (
    <motion.article 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white/[0.02] border border-white/5 rounded-[2.5rem] p-6 sm:p-8 flex flex-col gap-6"
    >
      {/* Header (Author) */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-white/10">
            {post.avatarUrl && <img src={post.avatarUrl} alt="" className="w-full h-full object-cover" />}
          </div>
          <div>
            <h3 className="font-bold">{post.displayName}</h3>
            <p className="text-xs font-mono text-white/50">@{post.username} • {new Date(post.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
          </div>
        </div>
        <div className="px-3 py-1 bg-white/5 rounded-full border border-white/10 text-[10px] font-mono tracking-widest uppercase">
          {post.postType.replace('_', ' ')}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-4">
        {post.content && <p className="text-lg leading-relaxed">{post.content}</p>}
        
        {post.imageUrl && (
          <div className="w-full aspect-[4/5] sm:aspect-video rounded-3xl overflow-hidden border border-white/10 bg-black">
            <img src={post.imageUrl} alt="" className="w-full h-full object-cover" />
          </div>
        )}

        {/* Vibe Palette */}
        {post.palette && post.palette.length > 0 && (
          <div className="flex gap-2 h-12 w-full rounded-2xl overflow-hidden">
            {post.palette.map((color, idx) => (
              <div key={idx} className="flex-1" style={{ backgroundColor: color }} />
            ))}
          </div>
        )}
      </div>

      {/* Tags & Engagement */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/5">
        <div className="flex flex-wrap gap-2">
          {post.tags?.map(tag => (
            <span key={tag} className="text-[10px] font-mono uppercase tracking-widest text-white/40">#{tag}</span>
          ))}
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={() => handleReact("heart")}
            className={`flex items-center gap-2 text-xs font-mono font-bold transition-colors ${hasReacted.heart ? "text-pink-500" : "text-white/40 hover:text-white"}`}
          >
            <span>♡</span> {reactions.heart}
          </button>
          <button 
            onClick={() => handleReact("glow")}
            className={`flex items-center gap-2 text-xs font-mono font-bold transition-colors ${hasReacted.glow ? "text-cyan-400" : "text-white/40 hover:text-white"}`}
          >
            <span>✧</span> {reactions.glow}
          </button>
          <button 
            onClick={() => handleReact("echo")}
            className={`flex items-center gap-2 text-xs font-mono font-bold transition-colors ${hasReacted.echo ? "text-purple-400" : "text-white/40 hover:text-white"}`}
          >
            <span>⟳</span> {reactions.echo}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
