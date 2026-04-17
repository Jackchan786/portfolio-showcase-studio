export function AboutTeaser() {
  return (
    <section className="bg-gradient-mesh">
      <div className="mx-auto max-w-7xl px-6 py-28 grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-7">
          <div className="text-sm uppercase tracking-[0.2em] text-muted-foreground">About</div>
          <h2 className="font-display text-5xl md:text-7xl mt-3 leading-[0.95]">
            Six years of designing things people <em className="text-gradient-sunset not-italic">actually</em> enjoy using.
          </h2>
          <p className="mt-6 text-lg text-foreground/80 max-w-xl">
            Previously at Linear and Figma, I now partner with a small handful of teams each year —
            from seed-stage startups to cultural institutions — on product strategy, interface
            design and design systems.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            {["Figma", "Framer", "SwiftUI", "React", "Rive"].map((t) => (
              <span key={t} className="rounded-full border border-border bg-background/70 backdrop-blur px-4 py-1.5">{t}</span>
            ))}
          </div>
        </div>
        <div className="md:col-span-5 grid grid-cols-2 gap-4">
          <Stat n="42" l="Projects shipped" />
          <Stat n="6yr" l="Studio practice" />
          <Stat n="11" l="Awwwards & FWA" />
          <Stat n="100%" l="Repeat clients" />
        </div>
      </div>
    </section>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div className="rounded-2xl bg-background/80 backdrop-blur border border-border/60 p-6 shadow-soft">
      <div className="font-display text-5xl tracking-tight">{n}</div>
      <div className="text-sm text-muted-foreground mt-1">{l}</div>
    </div>
  );
}
