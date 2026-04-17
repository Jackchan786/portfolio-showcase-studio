const items = ["Product Design", "Brand Systems", "Design Engineering", "Motion", "Research", "Prototyping", "Design Ops"];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div className="border-y border-border/60 bg-cream py-6 overflow-hidden">
      <div className="marquee flex gap-12 whitespace-nowrap font-display text-3xl md:text-5xl">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12">
            <span className="text-foreground/90">{t}</span>
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
