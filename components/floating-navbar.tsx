"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useAura } from "@/context/aura-context";

const navItems = [
  { href: "/", label: "Feed" },
  { href: "/discovery", label: "Discovery" },
  { href: "/messages", label: "Messages" },
];

export function FloatingNavbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const { hasResult, shareId } = useAura();
  
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  if (pathname === '/welcome' || pathname === '/onboarding') {
    return null;
  }

  return (
    <>
      <header className="layout-shell pointer-events-none fixed inset-x-0 top-3 z-30 sm:top-4">
        <nav
          className="pointer-events-auto relative mx-auto grid w-full max-w-[var(--container-wide-max)] grid-cols-[auto_1fr] items-center gap-2 rounded-full border border-white/15 bg-black/35 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_18px_60px_rgba(0,0,0,0.28)] backdrop-blur-2xl before:pointer-events-none before:absolute before:inset-px before:rounded-full before:bg-[radial-gradient(ellipse_at_top,rgba(214,195,161,0.12),transparent_54%)] before:opacity-70 sm:grid-cols-[auto_1fr_auto] sm:gap-4"
          aria-label="Primary navigation"
        >
          <Link
            href={hasResult ? "/" : "/welcome"}
            className="relative z-10 inline-flex h-9 min-w-11 items-center justify-center rounded-full text-base font-extrabold text-foreground"
            onClick={() => setIsOpen(false)}
          >
            yu
          </Link>
          
          <div className="relative z-10 hidden justify-center gap-1 sm:flex">
            {navItems.map((item) => (
              <a
                className="inline-flex min-h-9 items-center justify-center rounded-full px-4 text-xs font-bold text-foreground-muted transition-colors hover:bg-white/[0.055] hover:text-foreground"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </a>
            ))}
            {hasResult && (
              <a
                className="inline-flex min-h-9 items-center justify-center rounded-full px-4 text-xs font-bold text-foreground-muted transition-colors hover:bg-white/[0.055] hover:text-foreground"
                href={`/profile/${shareId || 'me'}`}
              >
                Profile
              </a>
            )}
          </div>

          <div className="relative z-10 flex justify-end gap-2 sm:justify-start">
            {hasResult ? (
              <Link
                href={`/profile/${shareId || 'me'}`}
                className="hidden sm:inline-flex relative z-10 min-h-9 items-center justify-center rounded-full bg-white/10 px-4 text-xs font-bold text-white transition-colors hover:bg-white/20 border border-white/10"
              >
                Dashboard
              </Link>
            ) : (
              <Link
                href="/onboarding"
                className="hidden sm:inline-flex relative z-10 min-h-9 items-center justify-center rounded-full bg-foreground px-4 text-xs font-bold text-background transition-transform transition-colors hover:-translate-y-px hover:bg-accent"
              >
                Enter
              </Link>
            )}
            
            <button
              className="sm:hidden relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-foreground transition-colors hover:bg-white/20"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle mobile menu"
            >
              <div className="relative w-4 h-4 flex flex-col justify-center items-center">
                <span className={`absolute h-[1.5px] w-4 bg-current transition-all duration-300 ${isOpen ? "rotate-45" : "-translate-y-1"}`} />
                <span className={`absolute h-[1.5px] bg-current transition-all duration-300 ${isOpen ? "w-0 opacity-0" : "w-4"}`} />
                <span className={`absolute h-[1.5px] w-4 bg-current transition-all duration-300 ${isOpen ? "-rotate-45" : "translate-y-1"}`} />
              </div>
            </button>
          </div>
          {/* Scroll Progress Line */}
          <motion.div 
            className="absolute bottom-0 left-6 right-6 h-[1.5px] bg-accent origin-[0%] rounded-full opacity-60 z-10" 
            style={{ scaleX }} 
          />
        </nav>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, scale: 0.95, filter: "blur(10px)" }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-x-4 top-20 z-20 sm:hidden rounded-2xl border border-white/10 bg-black/60 p-2 backdrop-blur-xl shadow-2xl"
          >
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center rounded-xl px-4 py-3 text-sm font-semibold text-foreground-muted transition-colors hover:bg-white/5 hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
              {hasResult && (
                <Link
                  href={`/profile/${shareId || 'me'}`}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center rounded-xl px-4 py-3 text-sm font-semibold text-foreground-muted transition-colors hover:bg-white/5 hover:text-foreground"
                >
                  Profile
                </Link>
              )}
              <div className="my-1 h-px bg-white/10" />
              {hasResult ? (
                <Link
                  href={`/profile/${shareId || 'me'}`}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center rounded-xl bg-white/10 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-white/20 border border-white/10"
                >
                  Dashboard
                </Link>
              ) : (
                <Link
                  href="/onboarding"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center rounded-xl bg-foreground px-4 py-3 text-sm font-bold text-background transition-colors hover:bg-accent"
                >
                  Enter
                </Link>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
