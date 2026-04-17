import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-4">
        <div className="flex items-center justify-between rounded-full border border-border/60 bg-background/70 backdrop-blur-xl px-4 sm:px-6 py-2.5 shadow-soft">
          <Link to="/" className="flex items-center gap-2 font-display text-lg">
            <span className="inline-block h-3 w-3 rounded-full bg-gradient-sunset" />
            <span className="font-semibold tracking-tight">studio<span className="text-accent">.</span>nova</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1 text-sm">
            <Link to="/work" className="px-3 py-1.5 rounded-full hover:bg-muted transition" activeProps={{ className: "px-3 py-1.5 rounded-full bg-muted" }}>Work</Link>
            <Link to="/about" className="px-3 py-1.5 rounded-full hover:bg-muted transition" activeProps={{ className: "px-3 py-1.5 rounded-full bg-muted" }}>About</Link>
            <Link to="/contact" className="px-3 py-1.5 rounded-full hover:bg-muted transition" activeProps={{ className: "px-3 py-1.5 rounded-full bg-muted" }}>Contact</Link>
          </nav>
          <Link to="/contact" className="text-sm font-medium rounded-full bg-foreground text-background px-4 py-2 hover:opacity-90 transition">
            Let's talk
          </Link>
        </div>
      </div>
    </header>
  );
}
