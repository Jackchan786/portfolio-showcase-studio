type Project = {
  title: string;
  client: string;
  year: string;
  tag: string;
  gradient: string;
  emoji: string;
  span?: string;
};

const projects: Project[] = [
  { title: "Lumen Banking", client: "Lumen", year: "2026", tag: "Product · iOS", gradient: "linear-gradient(135deg, oklch(0.86 0.14 25), oklch(0.78 0.12 310))", emoji: "🌅", span: "md:col-span-2" },
  { title: "Foliage CMS", client: "Foliage", year: "2025", tag: "Web App", gradient: "linear-gradient(135deg, oklch(0.88 0.09 165), oklch(0.82 0.16 60))", emoji: "🌿" },
  { title: "Sonder Records", client: "Sonder", year: "2025", tag: "Brand + Web", gradient: "linear-gradient(135deg, oklch(0.78 0.12 310), oklch(0.86 0.09 20))", emoji: "🎧" },
  { title: "Kettle Coffee", client: "Kettle", year: "2024", tag: "E-commerce", gradient: "linear-gradient(135deg, oklch(0.82 0.16 60), oklch(0.86 0.14 25))", emoji: "☕", span: "md:col-span-2" },
];

export function WorkGrid() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <div className="flex items-end justify-between mb-10">
        <div>
          <div className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Selected work</div>
          <h2 className="font-display text-5xl md:text-6xl mt-2">Recent obsessions.</h2>
        </div>
        <a href="/work" className="hidden sm:inline text-sm font-medium underline underline-offset-4 hover:text-accent">View archive →</a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {projects.map((p) => (
          <a key={p.title} href="/work" className={`group relative overflow-hidden rounded-3xl shadow-soft hover:shadow-pop transition-all duration-500 ${p.span ?? ""}`}>
            <div className="aspect-[4/3] relative" style={{ background: p.gradient }}>
              <div className="absolute inset-0 flex items-center justify-center text-7xl float-slow">{p.emoji}</div>
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="rounded-full bg-background/70 backdrop-blur px-3 py-1 text-xs font-medium">{p.tag}</span>
                <span className="text-background/90 text-xs font-medium">{p.year}</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/40 to-transparent">
                <div className="font-display text-2xl text-background">{p.title}</div>
                <div className="text-background/80 text-sm">{p.client}</div>
              </div>
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
