import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Nova Bell" },
      { name: "description", content: "Start a project, say hello, or ask a question. Booking from June '26." },
      { property: "og:title", content: "Contact — Nova Bell" },
      { property: "og:description", content: "Start a project or just say hello." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="pt-32 pb-12">
      <section className="mx-auto max-w-5xl px-6">
        <div className="text-sm uppercase tracking-[0.2em] text-muted-foreground">Contact</div>
        <h1 className="font-display text-6xl md:text-8xl mt-3 leading-[0.9]">
          Say <em className="not-italic text-gradient-sunset">hello</em>.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-foreground/80">
          Tell me a little about your project — timeline, vibe, current state. I reply within two working days.
        </p>

        <div className="mt-12 grid md:grid-cols-5 gap-10">
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="md:col-span-3 space-y-5 rounded-3xl bg-card border border-border/60 p-8 shadow-soft"
          >
            <Field label="Your name">
              <input required type="text" className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring" />
            </Field>
            <Field label="Email">
              <input required type="email" className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring" />
            </Field>
            <Field label="Project / company">
              <input type="text" className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring" />
            </Field>
            <Field label="Tell me about it">
              <textarea required rows={5} className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring resize-none" />
            </Field>
            <button type="submit" className="w-full rounded-full bg-foreground text-background px-6 py-3.5 font-medium hover:opacity-90 transition">
              {sent ? "Thank you — I'll be in touch ✨" : "Send →"}
            </button>
          </form>

          <aside className="md:col-span-2 space-y-5">
            <Card title="Email">
              <a className="hover:text-accent" href="mailto:hello@studionova.design">hello@studionova.design</a>
            </Card>
            <Card title="Studio">
              R. das Flores 12<br/>1200-194 Lisbon, PT
            </Card>
            <Card title="Hours">
              Mon — Thu · 9:30—18:00 WET<br/>Fridays for deep work
            </Card>
            <Card title="Elsewhere">
              <div className="flex gap-3">
                <a href="#" className="hover:text-accent">Dribbble</a>·
                <a href="#" className="hover:text-accent">Read.cv</a>·
                <a href="#" className="hover:text-accent">LinkedIn</a>
              </div>
            </Card>
          </aside>
        </div>
      </section>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-foreground/80">{label}</span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-background/80 backdrop-blur p-5">
      <div className="text-xs uppercase tracking-widest text-muted-foreground">{title}</div>
      <div className="mt-2 text-foreground/90">{children}</div>
    </div>
  );
}
