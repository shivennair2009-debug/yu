"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { useAura } from "@/context/aura-context";

interface Channel {
  id: string;
  name: string;
  description: string;
  aesthetic_theme: string;
}

interface Message {
  id: string;
  content: string;
  current_track: string | null;
  created_at: string;
  profiles: {
    username: string;
    display_name: string;
    avatar_url: string;
  };
}

export default function MessagesPage() {
  const { shareId } = useAura(); // Logged in user
  const [channels, setChannels] = useState<Channel[]>([]);
  const [activeChannel, setActiveChannel] = useState<Channel | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Fake currently playing track for the mock
  const [currentTrack, setCurrentTrack] = useState<string>("Loading...");

  useEffect(() => {
    // Fetch channels
    async function fetchChannels() {
      const { data } = await supabase.from('channels').select('*');
      if (data) {
        setChannels(data);
        if (data.length > 0) setActiveChannel(data[0]);
      }
    }
    fetchChannels();
    
    // Get user's active track
    async function fetchMyProfile() {
      if (!shareId) return;
      const { data } = await supabase.from('profiles').select('soundtrack_title').eq('username', shareId).single();
      if (data) setCurrentTrack(data.soundtrack_title || "Nothing playing");
    }
    fetchMyProfile();
  }, [shareId]);

  useEffect(() => {
    if (!activeChannel) return;

    // Fetch existing messages
    async function fetchMessages() {
      const { data } = await supabase
        .from('messages')
        .select(`
          id, content, current_track, created_at,
          profiles (username, display_name, avatar_url)
        `)
        .eq('channel_id', activeChannel!.id)
        .order('created_at', { ascending: true });
        
      if (data) setMessages(data as any);
    }
    fetchMessages();

    // Subscribe to realtime messages
    const channelSub = supabase
      .channel(`room_${activeChannel.id}`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: `channel_id=eq.${activeChannel.id}` }, payload => {
        // Fetch full profile for new message
        supabase.from('profiles').select('username, display_name, avatar_url').eq('id', payload.new.user_id).single().then(({ data }) => {
          if (data) {
            setMessages(prev => [...prev, {
              ...payload.new,
              profiles: data
            } as Message]);
          }
        });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channelSub);
    };
  }, [activeChannel]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeChannel || !shareId) return;

    // Get user internal ID
    const { data: profile } = await supabase.from('profiles').select('id').eq('username', shareId).single();
    if (!profile) return;

    const content = newMessage;
    setNewMessage("");

    await supabase.from('messages').insert({
      channel_id: activeChannel.id,
      user_id: profile.id,
      content,
      current_track: currentTrack
    });
  };

  return (
    <main className="h-screen bg-[#080808] text-white overflow-hidden flex pt-20 pb-4 px-4 gap-4">
      
      {/* Channels Sidebar (Discord Style) */}
      <aside className="w-64 shrink-0 bg-white/[0.02] border border-white/5 rounded-2xl flex flex-col h-full overflow-hidden">
        <div className="p-4 border-b border-white/5 bg-black/20 backdrop-blur-md">
          <h2 className="text-xs font-mono uppercase tracking-widest text-white/50">Aesthetic Nodes</h2>
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {channels.map(channel => (
            <button
              key={channel.id}
              onClick={() => setActiveChannel(channel)}
              className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-center gap-3 ${
                activeChannel?.id === channel.id 
                  ? "bg-white/10 text-white font-medium" 
                  : "text-white/50 hover:bg-white/5 hover:text-white/80"
              }`}
            >
              <span className="text-lg opacity-40">#</span>
              <span className="truncate text-sm">{channel.name}</span>
            </button>
          ))}
        </div>
        
        {/* User Status Bar */}
        <div className="p-4 bg-black/40 border-t border-white/5 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 animate-pulse" />
          <div className="overflow-hidden">
            <p className="text-xs font-bold truncate">@{shareId || "guest"}</p>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#1DB954]" />
              <p className="text-[9px] font-mono tracking-widest text-[#1DB954] truncate">{currentTrack}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <section className="flex-1 bg-white/[0.02] border border-white/5 rounded-2xl flex flex-col h-full relative overflow-hidden">
        {/* Chat Header */}
        <header className="h-16 border-b border-white/5 flex items-center px-6 bg-black/20 backdrop-blur-md shrink-0 absolute top-0 w-full z-10">
          <div className="flex items-center gap-3">
            <span className="text-2xl opacity-40">#</span>
            <div>
              <h2 className="font-bold">{activeChannel?.name || "Loading..."}</h2>
              <p className="text-xs text-white/50 font-mono">{activeChannel?.description}</p>
            </div>
          </div>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto pt-20 p-6 space-y-6">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-white/30 space-y-4">
              <span className="text-4xl">✧</span>
              <p className="font-mono text-sm tracking-widest uppercase">The start of something new</p>
            </div>
          ) : (
            messages.map((msg, i) => {
              const showAvatar = i === 0 || messages[i-1].profiles.username !== msg.profiles.username;
              
              return (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={msg.id} 
                  className={`flex gap-4 ${!showAvatar ? "mt-1" : "mt-6"}`}
                >
                  <div className="w-10 shrink-0 flex justify-center">
                    {showAvatar && (
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-white/5 border border-white/10 shrink-0">
                        {msg.profiles.avatar_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={msg.profiles.avatar_url} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20" />
                        )}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1">
                    {showAvatar && (
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-sm">{msg.profiles.display_name}</span>
                        <span className="text-xs text-white/40">@{msg.profiles.username}</span>
                        {msg.current_track && (
                          <span className="text-[10px] bg-[#1DB954]/10 text-[#1DB954] px-2 py-0.5 rounded-full flex items-center gap-1 font-mono ml-2">
                            <span className="w-1 h-1 bg-[#1DB954] rounded-full animate-ping" />
                            {msg.current_track}
                          </span>
                        )}
                      </div>
                    )}
                    <p className="text-white/90 text-[15px] leading-relaxed">{msg.content}</p>
                  </div>
                </motion.div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-black/20 shrink-0">
          <form onSubmit={handleSendMessage} className="relative">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder={`Message #${activeChannel?.name || "..."}`}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-4 pr-12 focus:outline-none focus:border-white/30 transition-colors text-sm"
            />
            <button 
              type="submit"
              disabled={!newMessage.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors disabled:opacity-50 disabled:hover:bg-white/10"
            >
              ↑
            </button>
          </form>
        </div>
      </section>
      
    </main>
  );
}
