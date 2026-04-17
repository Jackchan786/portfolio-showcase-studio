import { Link } from "@tanstack/react-router";

export function CtaBlock() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-24">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-foreground text-background p-10 md:p-20">
        <div className="absolute -top-20 -right-20 h-80 w-80 bg-gradient-sunset blob opacity-70" />
        <div className="absolute -bottom-24 -left-10 h-72 w-72 bg-gradient-warm blob opacity-50" />
        <div className="relative">
          <div className="text-sm uppercase tracking-[0.2em] text-background/70">Next steps</div>
          <h2 className="font-display text-5xl md:text-7xl mt-4 max-w-3xl leading-[0.95]">
            Got something warm and ambitious cooking?
          </h2>
          <p className="mt-5 text-background/80 max-w-lg">
            One project at a time, booking from June '26. Coffees, cold pitches and "is this even a good idea?" all welcome.
          </p>
          <Link to="/contact" className="inline-flex mt-8 rounded-full bg-background text-foreground px-7 py-3.5 font-medium hover:scale-[1.02] transition">
            Start a conversation →
          </Link>
        </div>
      </div>
    </section>
  );
}
