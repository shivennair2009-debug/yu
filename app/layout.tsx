import type { Metadata } from "next";
import { Cormorant_Garamond, IBM_Plex_Mono, Manrope } from "next/font/google";
import { CursorGlow } from "@/components/cursor-glow";
import { FloatingNavbar } from "@/components/floating-navbar";
import { IntroLoader } from "@/components/intro-loader";
import { PageTransition } from "./page-transition";
import { Footer } from "@/components/footer";
import { BackgroundElements } from "@/components/background-elements";
import { AuraProvider } from "@/context/aura-context";
import { Toaster } from "sonner";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sansFont = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const monoFont = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "yu",
  description: "A dark-mode-only Next.js experience with premium typography.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuraProvider>
          <div className="app-background" aria-hidden="true">
            <div className="app-background__liquid" />
            <div className="app-background__glass" />
          </div>
          <BackgroundElements />
          <IntroLoader />
          <CursorGlow />
          <FloatingNavbar />
          <PageTransition>{children}</PageTransition>
          <Footer />
          <Toaster theme="dark" />
        </AuraProvider>
      </body>
    </html>
  );
}
