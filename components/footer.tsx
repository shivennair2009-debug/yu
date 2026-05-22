import Link from "next/link";

const socialLinks = [
  {
    name: "Twitter",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
        <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
      </svg>
    )
  },
  {
    name: "GitHub",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
      </svg>
    )
  },
  {
    name: "Dribbble",
    href: "#",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
        <circle cx="12" cy="12" r="10"/>
        <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"/>
      </svg>
    )
  }
];

export function Footer() {
  return (
    <footer className="layout-shell relative z-10 mt-auto border-t border-white/10 bg-black/20 pb-8 pt-16 backdrop-blur-md sm:pt-24 sm:pb-12">
      <div className="layout-container-wide grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        
        <div className="flex flex-col gap-4">
          <Link
            href="/"
            className="text-3xl font-extrabold tracking-tighter text-foreground hover:text-accent transition-colors"
          >
            yu
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-foreground-muted">
            Make the interface disappear. Keep the feeling. A cinematic workspace for your ideas.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Explore</h3>
          <nav className="flex flex-col gap-3">
            <Link href="#aura" className="text-sm font-medium text-foreground-muted hover:text-accent transition-colors">Aura</Link>
            <Link href="#interface" className="text-sm font-medium text-foreground-muted hover:text-accent transition-colors">Interface</Link>
            <Link href="#motion" className="text-sm font-medium text-foreground-muted hover:text-accent transition-colors">Motion</Link>
          </nav>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Connect</h3>
          <nav className="flex flex-row gap-4 sm:flex-col sm:gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="group flex items-center gap-3 text-sm font-medium text-foreground-muted transition-colors hover:text-accent"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent/30 group-hover:bg-accent/10 group-hover:shadow-[0_0_12px_rgba(214,195,161,0.2)]">
                  {link.icon}
                </span>
                <span className="hidden sm:inline-block transition-transform duration-300 group-hover:translate-x-1">{link.name}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Newsletter</h3>
          <p className="text-sm leading-relaxed text-foreground-muted">
            Get early access to our cinematic components.
          </p>
          <form className="relative flex w-full max-w-sm items-center mt-2">
            <input
              type="email"
              placeholder="Your email address"
              className="w-full rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-foreground-muted/50 focus:border-accent/50 focus:bg-white/10"
              required
            />
            <button
              type="submit"
              className="absolute right-1 inline-flex h-8 items-center justify-center rounded-full bg-foreground px-4 text-xs font-bold text-background transition-colors hover:bg-accent"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="layout-container-wide mt-16 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:mt-24">
        <p className="text-xs font-medium text-foreground-muted">
          &copy; {new Date().getFullYear()} Yu Design. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link href="#" className="text-xs font-medium text-foreground-muted hover:text-foreground transition-colors">Privacy Policy</Link>
          <Link href="#" className="text-xs font-medium text-foreground-muted hover:text-foreground transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
