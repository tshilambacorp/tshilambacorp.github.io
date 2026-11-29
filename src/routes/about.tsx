import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Placeholder } from "../components/site-chrome";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Tshilamba Corp" },
      { name: "description", content: "Our background, mission and the team behind Tshilamba Corp." },
      { property: "og:title", content: "About — Tshilamba Corp" },
      { property: "og:description", content: "Our background, mission and the team behind Tshilamba Corp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="About Us" title="Rooted in the DRC. Focused on impact." intro="Our background, mission and the team behind Tshilamba Corp." />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-2">
        <Placeholder title="Background" text="The story of how Tshilamba Corp began." />
        <Placeholder title="Mission" text="What we exist to do, and for whom." />
        <div className="md:col-span-2"><Placeholder title="Team" text="Team members, roles and bios will appear here." /></div>
      </section>
    </>
  );
}
