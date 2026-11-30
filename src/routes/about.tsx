import { createFileRoute } from "@tanstack/react-router";
import { Linkedin } from "lucide-react";
import { PageHero } from "../components/site-chrome";
import {
  advisors,
  backgroundParagraphs,
  founders,
  missionStatement,
} from "../content/about";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Tshilamba Corp" },
      {
        name: "description",
        content:
          "Tshilamba means bridge in Tshiluba. Our background, our mission to eradicate poverty in Congo, and the team and advisors behind Tshilamba Corp.",
      },
      { property: "og:title", content: "About — Tshilamba Corp" },
      {
        property: "og:description",
        content:
          "Our background, our mission to eradicate poverty in Congo, and the team and advisors behind Tshilamba Corp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Page,
});

function initials(name: string) {
  return name
    .split(/[\s-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.slice(0, 1).toUpperCase())
    .join("");
}

function ProfileLink({ url, label }: { url: string; label: string }) {
  if (!url) return null;
  const isLinkedIn = url.includes("linkedin.com");
  const text = isLinkedIn ? "LinkedIn" : "Website";
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`${label} ${text.toLowerCase()}`}
      className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline decoration-gold decoration-2 underline-offset-4"
    >
      <Linkedin className="h-4 w-4" aria-hidden />
      {text}
    </a>
  );
}

function Page() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Tshilamba means bridge in Tshiluba."
        intro="A mother-daughter project rooted in the DRC, working for systemic change and the development of Congo."
      />

      <section className="page-shell section-space grid gap-6 md:gap-10 md:grid-cols-[1fr_2fr]">
        <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
          Background
        </p>
        <div className="space-y-6">
          {backgroundParagraphs.map((paragraph) => (
            <p key={paragraph} className="max-w-4xl text-lg leading-relaxed text-foreground/90">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="bg-forest text-forest-foreground">
        <div className="page-shell section-space grid gap-6 md:gap-10 md:grid-cols-[1fr_2fr]">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">
            Mission
          </p>
          <p className="max-w-4xl font-display text-3xl leading-snug sm:text-4xl">
            {missionStatement}
          </p>
        </div>
      </section>

      <section className="page-shell section-space">
        <h2 className="text-4xl font-bold text-primary">Team</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {founders.map((person) => (
            <article
              key={person.name}
              className="overflow-hidden rounded-lg border border-border bg-card shadow-sm"
            >
              <div className="flex aspect-[5/3] items-center justify-center bg-forest">
                <span
                  aria-hidden
                  className="font-display text-7xl font-bold text-gold"
                >
                  {initials(person.name)}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-semibold text-primary">
                  {person.name}
                </h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-primary/70">
                  {person.role}
                </p>
                <p className="mt-4 text-muted-foreground">{person.bio}</p>
                <div className="mt-5">
                  <ProfileLink url={person.url} label={person.name} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-secondary">
        <div className="page-shell section-space">
          <h2 className="text-4xl font-bold text-primary">Advisors</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {advisors.map((advisor) => (
              <li
                key={advisor.name}
                className="flex items-center justify-between gap-4 rounded-lg border border-border bg-card px-5 py-4"
              >
                <div>
                  <p className="font-semibold text-primary">{advisor.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {advisor.affiliation}
                  </p>
                </div>
                <ProfileLink url={advisor.url} label={advisor.name} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
