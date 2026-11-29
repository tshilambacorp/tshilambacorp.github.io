import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Placeholder } from "../components/site-chrome";

export const Route = createFileRoute("/consulting")({
  head: () => ({
    meta: [
      { title: "Consulting — Tshilamba Corp" },
      { name: "description", content: "Advisory services in technology and health for organizations working across the DRC." },
      { property: "og:title", content: "Consulting — Tshilamba Corp" },
      { property: "og:description", content: "Advisory services in technology and health for organizations working across the DRC." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Consulting" title="Tech & health advisory for the DRC." intro="Advisory services in technology and health for organizations working across the DRC." />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-2">
        <Placeholder title="Technology" text="Digital strategy, systems and tools adapted to local realities." />
        <Placeholder title="Health" text="Advisory support for health programs, data and delivery." />
        <Placeholder title="How we work" text="Our approach to engagements, from discovery to delivery." />
        <Placeholder title="Selected work" text="Case studies and engagements will be featured here." />
      </section>
    </>
  );
}
