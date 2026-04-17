import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Nova Bell" },
      { name: "description", content: "Independent UI/UX designer based in Lisbon. Previously Linear & Figma. Six years of practice." },
      { property: "og:title", content: "About — Nova Bell" },
      { property: "og:description", content: "Six years of designing things people actually enjoy using." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="pt-32 pb-12">
      <section className="mx-auto max-w-4xl px-6">
        <div className="text-sm uppercase tracking-[0.2em] text-muted-foreground">About</div>
        <h1 className="font-display text-6xl md:text-8xl mt-3 leading-[0.9]">
          Hi, I'm <em className="not-italic text-gradient-sunset">Nova</em>.
        </h1>
        <div className="mt-10 grid md:grid-cols-5 gap-10">
          <div className="md:col-span-3 space-y-5 text-lg text-foreground/85 leading-relaxed">
            <p>
              I'm a UI/UX designer based in Lisbon. I help product teams find the warmest, simplest
              version of an idea — usually somewhere between a wireframe and a watercolor.
            </p>
            <p>
              I spent four years at Linear and Figma working on collaboration tooling, then went
              independent in 2024 to focus on a smaller number of projects, more deeply.
            </p>
            <p>
              Outside of work I make playlists no one asked for, take very long walks, and tend
              to a balcony of underperforming tomatoes.
            </p>
          </div>
          <aside className="md:col-span-2 space-y-6">
            <div className="rounded-3xl bg-gradient-mesh p-6 border border-border/50">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Currently</div>
              <ul className="mt-3 space-y-2 text-sm">
                <li>📍 Lisbon, Portugal</li>
                <li>🎨 1 spot open · June '26</li>
                <li>📚 Reading <em>Bird by Bird</em></li>
                <li>🎧 New Caribou album</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-border/60 p-6">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">Selected clients</div>
              <ul className="mt-3 space-y-1.5 text-sm">
                <li>Lumen · Foliage · Sonder</li>
                <li>Kettle · Tide Pool · Marlow</li>
                <li>The New School · Studio 7</li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 mt-24">
        <h2 className="font-display text-4xl mb-8">Experience</h2>
        <ul className="divide-y divide-border">
          {[
            ["2024 — now", "Independent · Studio Nova", "Lisbon"],
            ["2022 — 2024", "Senior Product Designer · Linear", "Remote"],
            ["2020 — 2022", "Product Designer · Figma", "San Francisco"],
            ["2019 — 2020", "Designer · Various", "London"],
          ].map(([when, what, where]) => (
            <li key={what} className="grid grid-cols-12 gap-4 py-5">
              <div className="col-span-4 text-muted-foreground text-sm">{when}</div>
              <div className="col-span-5 font-medium">{what}</div>
              <div className="col-span-3 text-right text-muted-foreground text-sm">{where}</div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
