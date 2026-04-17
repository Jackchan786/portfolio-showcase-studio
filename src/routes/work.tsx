import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — Nova Bell" },
      { name: "description", content: "A selection of recent UI/UX projects: banking, CMS, brand and e-commerce work." },
      { property: "og:title", content: "Work — Nova Bell" },
      { property: "og:description", content: "Selected projects from 2024–2026." },
    ],
  }),
  component: Work,
});

const projects = [
  { title: "Lumen Banking", year: "2026", tag: "Product · iOS", desc: "Rethinking everyday banking with calm, focused flows. +38% retention.", gradient: "linear-gradient(135deg, oklch(0.86 0.14 25), oklch(0.78 0.12 310))", emoji: "🌅" },
  { title: "Foliage CMS", year: "2025", tag: "Web App", desc: "A headless CMS for editorial teams who care about typography.", gradient: "linear-gradient(135deg, oklch(0.88 0.09 165), oklch(0.82 0.16 60))", emoji: "🌿" },
  { title: "Sonder Records", year: "2025", tag: "Brand + Web", desc: "Identity and storefront for an indie record label out of Lisbon.", gradient: "linear-gradient(135deg, oklch(0.78 0.12 310), oklch(0.86 0.09 20))", emoji: "🎧" },
  { title: "Kettle Coffee", year: "2024", tag: "E-commerce", desc: "Subscription coffee with playful packaging and a cozy checkout.", gradient: "linear-gradient(135deg, oklch(0.82 0.16 60), oklch(0.86 0.14 25))", emoji: "☕" },
  { title: "Tide Pool", year: "2024", tag: "Mobile App", desc: "A meditation app inspired by the rhythm of coastal tides.", gradient: "linear-gradient(135deg, oklch(0.82 0.1 220), oklch(0.88 0.09 165))", emoji: "🌊" },
  { title: "Marlow Studio", year: "2023", tag: "Portfolio", desc: "A photographer's portfolio with full-bleed cinematic galleries.", gradient: "linear-gradient(135deg, oklch(0.4 0.05 30), oklch(0.74 0.17 28))", emoji: "📷" },
];

function Work() {
  return (
    <div className="pt-32 pb-12">
      <header className="mx-auto max-w-7xl px-6 mb-16">
        <div className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Archive · 2023 — 2026</div>
        <h1 className="font-display text-6xl md:text-8xl mt-3 leading-[0.9]">
          Things I've<br/><em className="not-italic text-gradient-sunset">made lately.</em>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-foreground/80">
          A rotating shelf of products, brands and experiments. Reach out for full case studies under NDA.
        </p>
      </header>

      <div className="mx-auto max-w-7xl px-6 grid gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <article key={p.title} className="group rounded-3xl overflow-hidden shadow-soft hover:shadow-pop transition">
            <div className="aspect-[5/3] relative" style={{ background: p.gradient }}>
              <div className="absolute inset-0 flex items-center justify-center text-8xl float-slow">{p.emoji}</div>
              <span className="absolute top-4 left-4 rounded-full bg-background/80 backdrop-blur px-3 py-1 text-xs font-medium">{p.tag}</span>
              <span className="absolute top-4 right-4 text-background/90 text-xs font-medium">{p.year}</span>
            </div>
            <div className="p-6 bg-card">
              <div className="font-display text-3xl">{p.title}</div>
              <p className="text-muted-foreground mt-2">{p.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
