import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Placeholder } from "../components/site-chrome";

export const Route = createFileRoute("/energy")({
  head: () => ({
    meta: [
      { title: "Clean Energy — Tshilamba Corp" },
      { name: "description", content: "Our community-based renewable energy initiative bringing sustainable power and local enterprise to underserved DRC communities." },
      { property: "og:title", content: "Clean Energy — Tshilamba Corp" },
      { property: "og:description", content: "Our community-based renewable energy initiative bringing sustainable power and local enterprise to underserved DRC communities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <>
      <PageHero eyebrow="Clean Energy Initiative" title="Power for communities, built with communities." intro="Our community-based renewable energy initiative bringing sustainable power and local enterprise to underserved DRC communities." />
      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-2">
        <Placeholder title="The model" text="How our community-based renewable energy model works." />
        <Placeholder title="Local enterprise" text="The businesses and jobs that sustainable power makes possible." />
        <Placeholder title="Pilot communities" text="Where the initiative is starting and why." />
        <Placeholder title="Partner with us" text="How funders, operators and communities can get involved." />
      </section>
    </>
  );
}
