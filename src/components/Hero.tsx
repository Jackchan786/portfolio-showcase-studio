const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_171521_25968ba2-b594-4b32-aab7-f6b69398a6fa.mp4";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src={VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/10 to-background/90" />
      <div className="absolute -top-24 -left-24 h-96 w-96 bg-gradient-warm blob opacity-60 mix-blend-multiply" />
      <div className="absolute -bottom-24 -right-24 h-[28rem] w-[28rem] bg-gradient-sunset blob opacity-50 mix-blend-multiply" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-40 pb-24 min-h-[100svh] flex flex-col justify-between">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-background/70 backdrop-blur px-3 py-1 text-xs font-medium text-foreground/80 border border-border/50">
            <span className="h-1.5 w-1.5 rounded-full bg-mint animate-pulse" />
            Available for new projects · Summer '26
          </div>
          <h1 className="mt-6 font-display text-[15vw] sm:text-[12vw] md:text-[9vw] leading-[0.9] tracking-tight">
            Design that <em className="not-italic text-gradient-sunset">feels</em>
            <br />like sunshine.
          </h1>
          <p className="mt-6 max-w-xl text-base sm:text-lg text-foreground/80">
            I'm <span className="font-semibold">Nova</span> — an independent UI/UX designer
            shaping warm, intuitive products for startups and culture-makers.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap items-end justify-between gap-6">
          <div className="flex gap-3">
            <a href="/work" className="rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium hover:scale-[1.02] active:scale-[0.98] transition">
              See selected work →
            </a>
            <a href="/contact" className="rounded-full border border-foreground/30 bg-background/60 backdrop-blur px-6 py-3 text-sm font-medium hover:bg-background transition">
              Start a project
            </a>
          </div>
          <div className="text-xs text-foreground/70 max-w-[14rem] leading-relaxed">
            ↓ Scroll · Recent work, kind words, and a peek at the process.
          </div>
        </div>
      </div>
    </section>
  );
}
