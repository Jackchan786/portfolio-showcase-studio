export function Testimonial() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-28 text-center">
      <div className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Kind words</div>
      <blockquote className="mt-6 font-display text-3xl md:text-5xl leading-tight">
        "Nova has the rare ability to make complex systems feel like
        <span className="text-gradient-sunset"> a Sunday morning</span>.
        Our retention jumped 38% the quarter we shipped her redesign."
      </blockquote>
      <div className="mt-8 inline-flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-gradient-sunset" />
        <div className="text-left text-sm">
          <div className="font-medium">Maya Okafor</div>
          <div className="text-muted-foreground">Head of Product · Lumen</div>
        </div>
      </div>
    </section>
  );
}
