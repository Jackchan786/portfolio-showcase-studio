export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 mt-24">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-8 md:grid-cols-3 items-end">
        <div>
          <div className="font-display text-3xl tracking-tight">studio<span className="text-accent">.</span>nova</div>
          <p className="text-muted-foreground text-sm mt-2 max-w-sm">
            Independent UI/UX designer crafting calm, joyful interfaces for ambitious teams.
          </p>
        </div>
        <div className="text-sm text-muted-foreground">
          <div className="font-medium text-foreground mb-2">Elsewhere</div>
          <ul className="space-y-1">
            <li><a href="#" className="hover:text-foreground transition">Dribbble</a></li>
            <li><a href="#" className="hover:text-foreground transition">Read.cv</a></li>
            <li><a href="#" className="hover:text-foreground transition">LinkedIn</a></li>
          </ul>
        </div>
        <div className="text-sm text-muted-foreground md:text-right">
          © {new Date().getFullYear()} Nova Bell. Made with care.
        </div>
      </div>
    </footer>
  );
}
