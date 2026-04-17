import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "../components/Hero";
import { Marquee } from "../components/Marquee";
import { WorkGrid } from "../components/WorkGrid";
import { AboutTeaser } from "../components/AboutTeaser";
import { Testimonial } from "../components/Testimonial";
import { CtaBlock } from "../components/CtaBlock";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nova Bell — Independent UI/UX Designer" },
      { name: "description", content: "Warm, joyful product design for startups and culture-makers. Selected work, kind words and a peek at the process." },
      { property: "og:title", content: "Nova Bell — Independent UI/UX Designer" },
      { property: "og:description", content: "Warm, joyful product design for startups and culture-makers." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Marquee />
      <WorkGrid />
      <AboutTeaser />
      <Testimonial />
      <CtaBlock />
    </>
  );
}
