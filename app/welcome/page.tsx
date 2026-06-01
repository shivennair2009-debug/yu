"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function EntryPage() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="flex flex-col relative min-h-screen w-full bg-[#070909] text-white overflow-hidden font-sans selection:bg-white/20">
      
      {/* Cinematic Background Glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] right-[-10%] w-[70vw] h-[70vw] rounded-full bg-[radial-gradient(circle,rgba(40,55,60,0.4)_0%,rgba(0,0,0,0)_60%)] blur-[80px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[radial-gradient(circle,rgba(20,30,30,0.4)_0%,rgba(0,0,0,0)_70%)] blur-[100px]" />
        
        {/* Subtle noise overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02] mix-blend-screen"
          style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')" }}
        />
      </div>

      {/* Navigation Bar */}
      <nav className="relative z-50 w-full px-6 py-6 sm:px-12 flex items-center justify-between">
        <div className="text-xl font-bold tracking-tight">yu.</div>
        
        <div className="hidden md:flex items-center gap-8 text-[13px] font-medium text-white/50">
          <span className="text-white cursor-pointer transition-colors">Aura Systems</span>
          <span className="hover:text-white cursor-pointer transition-colors">Network</span>
          <span className="hover:text-white cursor-pointer transition-colors">Vibe Match</span>
          <span className="hover:text-white cursor-pointer transition-colors">Premium</span>
        </div>
        
        <Link href="/onboarding" className="w-12 h-6 bg-[#e6e2db] rounded-full hover:scale-105 transition-transform shadow-[0_0_15px_rgba(230,226,219,0.3)]" />
      </nav>

      {/* Main Content Split */}
      <div className="flex-1 w-full max-w-[1400px] mx-auto px-6 sm:px-12 grid grid-cols-1 lg:grid-cols-2 items-center relative z-10">
        
        {/* Left Column: Typography */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col justify-center pt-12 pb-24 lg:py-0"
        >
          <p className="text-[#a58d6e] text-[10px] font-bold tracking-[0.2em] uppercase mb-12">
            Aura Systems • V2.0
          </p>
          
          <h1 className="text-[140px] sm:text-[180px] font-display font-bold leading-[0.8] tracking-tighter mb-8 text-[#f4f2ee]">
            yu
          </h1>
          
          <h2 className="text-[32px] sm:text-[44px] font-medium leading-[1.15] tracking-tight text-[#e6e2db] mb-8">
            The Aesthetic Network.<br />
            Find your vibe.
          </h2>
          
          <p className="text-[17px] leading-relaxed text-[#8a9196] max-w-[420px] font-medium">
            A cinematic social space designed for the modern aesthetic. Share your world, match auras, and build a beautiful feed.
          </p>
          
          {/* Mobile-only CTA */}
          <Link href="/onboarding" className="mt-12 lg:hidden w-fit px-8 py-3 rounded-full bg-white text-black font-semibold tracking-wide">
            Join the Network
          </Link>
        </motion.div>

        {/* Right Column: Liquid Glass Cards */}
        <div className="hidden lg:flex relative w-full h-[600px] items-center justify-center">
          
          {/* Main Large Card */}
          <motion.div 
            initial={{ opacity: 0, x: 40, filter: "blur(10px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute right-12 w-[480px] bg-gradient-to-br from-white/[0.07] to-transparent backdrop-blur-[40px] border border-white/[0.12] rounded-[32px] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.5)] overflow-hidden"
          >
            {/* Inner top highlight */}
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            
            <p className="text-[#a58d6e] text-[10px] font-bold tracking-[0.15em] uppercase mb-3">
              Live Aura Scan
            </p>
            
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-3xl font-medium text-[#f4f2ee]">Ethereal Cyberpunk</h3>
              <div className="w-12 h-12 rounded-full border border-[#8a9196]/30 flex items-center justify-center bg-black/20">
                <div className="w-3 h-3 rounded-full bg-[#60a5fa] shadow-[0_0_15px_#60a5fa]" />
              </div>
            </div>
            
            <p className="text-[13px] text-[#8a9196] mb-10 font-medium">
              High social energy, intense aesthetic match.
            </p>
            
            <div className="space-y-6">
              {[
                { label: "Aura Score", value: 94 },
                { label: "Social Vibe", value: 87 }
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="flex justify-between text-[11px] font-bold tracking-wider text-[#8a9196] uppercase mb-3">
                    <span>{stat.label}</span>
                    <span>{stat.value}</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${stat.value}%` }}
                      transition={{ duration: 1.5, delay: 1, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-[#4d6a74] to-[#60a5fa] rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Small Floating Chart Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30, rotate: -15 }}
            animate={{ opacity: 1, y: 0, rotate: -6 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-24 left-12 w-[220px] h-[160px] bg-gradient-to-br from-white/[0.05] to-black/20 backdrop-blur-[50px] border border-white/10 rounded-[24px] p-6 shadow-2xl flex items-end justify-between gap-3"
          >
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="w-full h-[40%] bg-[#4d6a74]/40 rounded-t-sm" />
            <div className="w-full h-[80%] bg-[#60a5fa]/60 rounded-t-sm" />
            <div className="w-full h-[60%] bg-[#a58d6e]/50 rounded-t-sm" />
            <div className="w-full h-[30%] bg-white/20 rounded-t-sm" />
          </motion.div>

          {/* Small Floating Text Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20, rotate: 10 }}
            animate={{ opacity: 1, y: 0, rotate: 4 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-16 right-[-20px] w-[300px] bg-gradient-to-br from-[#121618]/90 to-[#0a0c0d]/90 backdrop-blur-[60px] border border-white/[0.08] rounded-[24px] p-6 shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
          >
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-[15px] font-medium text-[#e6e2db]">Match Auras.</h4>
              <div className="w-1.5 h-1.5 rounded-full bg-[#8a9196] mt-1" />
            </div>
            <p className="text-[12px] text-[#8a9196]">
              Connect with high-vibe individuals in your network.
            </p>
          </motion.div>

        </div>
      </div>

      {/* Footer Area */}
      <div className="relative z-50 w-full px-6 sm:px-12 py-8 flex justify-between items-end mt-auto">
        <p className="text-[11px] text-[#4d5358] max-w-[380px] font-medium leading-relaxed hidden sm:block">
          Discover a network tuned to your specific wavelength. Connect on a different frequency.
        </p>
        
        <Link 
          href="/onboarding" 
          className="text-[10px] text-[#8a9196] font-bold tracking-[0.2em] uppercase hover:text-white transition-colors"
        >
          Scroll to enter network
        </Link>
      </div>

    </main>
  );
}
