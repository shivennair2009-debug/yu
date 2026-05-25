"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionTemplate, useMotionValue } from "framer-motion";
import { CinematicWordReveal } from "./scroll-motion";

interface DragDropZoneProps {
  onFileSelect: (file: File) => void;
  className?: string;
  accept?: string;
}

export function DragDropZone({ onFileSelect, className = "", accept }: DragDropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  useEffect(() => {
    if (selectedFile && selectedFile.type.startsWith("image/")) {
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
      return () => URL.revokeObjectURL(url);
    }
    setPreviewUrl(null);
  }, [selectedFile]);
  
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      onFileSelect(file);
    }
  }, [onFileSelect]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setSelectedFile(file);
      onFileSelect(file);
    }
  };

  return (
    <div 
      className={`relative w-full group rounded-2xl cursor-pointer ${className}`}
      onMouseMove={handleMouseMove}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      <input 
        type="file" 
        ref={inputRef} 
        onChange={handleFileChange} 
        accept={accept}
        className="hidden" 
      />

      {/* Base background */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-md rounded-2xl transition-colors duration-300" />
      
      {/* Hover/Drag interactive glow */}
      <motion.div
        className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 ${isDragging ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
        style={{
          background: useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, rgba(61, 161, 178, 0.15), transparent 80%)`,
        }}
      />

      {/* Inner dash border */}
      <div className={`absolute inset-0 rounded-2xl border-2 border-dashed transition-colors duration-300 ${isDragging ? 'border-cyan-400/50' : 'border-white/10 group-hover:border-cyan-400/20'}`} />

      {/* Edge border glow masked */}
      <motion.div
        className={`pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300 ${isDragging ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
        style={{
          padding: "2px",
          background: useMotionTemplate`radial-gradient(200px circle at ${mouseX}px ${mouseY}px, rgba(61, 161, 178, 0.5), transparent 70%)`,
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />

      {/* Content Container */}
      <div className="relative z-20 flex flex-col items-center justify-center min-h-[320px] p-8 text-center">
        <AnimatePresence mode="wait">
          {selectedFile ? (
            <motion.div
              key="selected"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              className="flex flex-col items-center gap-6 w-full max-w-sm"
            >
              {/* Floating Upload Card */}
              <div 
                className="w-full relative rounded-2xl border border-white/10 bg-black/40 backdrop-blur-xl p-4 overflow-hidden flex flex-col gap-4 text-left shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
                style={{
                  willChange: "transform",
                  animation: "card-float-primary 8s ease-in-out infinite alternate"
                }}
              >
                {/* Background shimmer */}
                <motion.div 
                  initial={{ x: "-100%" }}
                  animate={{ x: "200%" }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 z-0 pointer-events-none"
                />

                {previewUrl && (
                  <div className="relative w-full h-40 rounded-xl overflow-hidden bg-black/50 border border-white/5 z-10 shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}

                <div className="flex items-center gap-4 z-10">
                  <div className="w-12 h-12 rounded-xl bg-cyan-900/30 border border-cyan-400/30 flex items-center justify-center shrink-0">
                    <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-foreground font-medium text-sm truncate">{selectedFile.name}</p>
                    <p className="text-foreground-muted text-xs mt-1 font-mono">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                </div>
              </div>

              {/* Upload Progress Section */}
              <div className="w-full space-y-2">
                <div className="flex justify-between text-[10px] font-mono font-bold uppercase tracking-widest text-accent">
                  <span>Absorbing Data</span>
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 2 }}
                  >
                    100%
                  </motion.span>
                </div>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <motion.div 
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full bg-gradient-to-r from-cyan-500 to-accent"
                  />
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center"
            >
              <motion.div 
                animate={{ 
                  y: isDragging ? -10 : 0,
                  scale: isDragging ? 1.1 : 1
                }}
                className={`w-20 h-20 mb-6 rounded-full border flex items-center justify-center transition-colors duration-300 ${isDragging ? 'bg-cyan-900/20 border-cyan-400/30 text-cyan-400 shadow-[0_0_30px_rgba(61,161,178,0.2)]' : 'bg-white/5 border-white/10 text-foreground-muted shadow-xl'}`}
              >
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </motion.div>
              <p className="text-xl font-bold text-foreground">
                <CinematicWordReveal text={isDragging ? "Drop to absorb" : "Drag & Drop assets"} delay={0} />
              </p>
              <p className="text-sm text-foreground-muted mt-3">
                or click to browse local files
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
