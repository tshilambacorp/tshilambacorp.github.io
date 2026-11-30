import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "../components/site-chrome";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Tshilamba Corp" },
      { name: "description", content: "General inquiries and partnership requests for Tshilamba Corp." },
      { property: "og:title", content: "Contact — Tshilamba Corp" },
      { property: "og:description", content: "General inquiries and partnership requests." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const field = "mt-1 w-full rounded-md border border-input bg-card px-3 py-2 focus:outline-hidden focus:ring-2 focus:ring-ring";

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's build something together." intro="Reach out for general inquiries or to explore a partnership." />
      <section className="mx-auto grid max-w-6xl items-stretch gap-8 px-6 py-20 md:grid-cols-[1fr_1.5fr] lg:gap-12">
        <div className="flex flex-col gap-8 rounded-lg bg-secondary/60 p-8 md:h-full md:justify-between">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-semibold text-primary">General inquiries</h2>
              <p className="mt-2 text-muted-foreground">Questions about our work, initiatives or services.</p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-primary">Partnerships</h2>
              <p className="mt-2 text-muted-foreground">Funders, operators and organizations interested in collaborating.</p>
            </div>
          </div>
          <p className="border-t border-primary/15 pt-6 text-sm text-muted-foreground">Email: hello@example.com (placeholder)</p>
        </div>
        {sent ? (
          <div className="flex items-center justify-center rounded-lg bg-secondary p-8 text-center text-primary">Thank you — we'll be in touch soon.</div>
        ) : (
          <form className="space-y-4 rounded-lg bg-card p-8 shadow-sm" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <label className="block text-sm font-medium">Inquiry type
              <select className={field}><option>General inquiry</option><option>Partnership</option></select>
            </label>
            <label className="block text-sm font-medium">Name<input required className={field} /></label>
            <label className="block text-sm font-medium">Email<input required type="email" className={field} /></label>
            <label className="block text-sm font-medium">Message<textarea required rows={5} className={field} /></label>
            <button className="rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90">Send message</button>
          </form>
        )}
      </section>
    </>
  );
}
