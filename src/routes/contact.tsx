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
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);

    data.set(
      "_subject",
      `Tshilamba Corp: ${data.get("inquiry_type")} from ${data.get("name")}`
    );
    try {
      const res = await fetch("https://formspree.io/f/mqpqvaea", {
        method: "POST",
        body: data,
        headers: {Accept: "application/json"},
      });
      if (!res.ok) throw new Error("Request failed");
      setSent(true);
      form.reset();
    } catch {
      setError("Something went wrong. Please try again in a moment.");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <PageHero eyebrow="Contact" title="Let's build something together." intro="Reach out for general inquiries or to explore a partnership." />
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1fr_1.5fr]">
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-semibold text-primary">General inquiries</h2>
            <p className="mt-2 text-muted-foreground">Questions about our work, initiatives or services.</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-primary">Partnerships</h2>
            <p className="mt-2 text-muted-foreground">Funders, operators and organizations interested in collaborating.</p>
          </div>
          <p className="text-sm text-muted-foreground">Email sent to info@tshilambacorp.com</p>
        </div>
        {sent ? (
          <div className="flex items-center justify-center rounded-lg bg-secondary p-8 text-center text-primary">Thank you! We'll be in touch soon.</div>
        ) : (
          <form className="space-y-4 rounded-lg bg-card p-8 shadow-sm" onSubmit={handleSubmit}>
            <label className="block text-sm font-medium">Inquiry type
              <select name="inquiry_type" className={field}>
                <option>General inquiry</option>
                <option>Partnership</option>
              </select>
            </label>
            <label className="block text-sm font-medium">Name<input name="name" required className={field} /></label>
            <label className="block text-sm font-medium">Email<input name="email" required type="email" className={field} /></label>
            <label className="block text-sm font-medium">Message<textarea name="message" required rows={5} className={field} /></label>
            
            {/* spam trap: real visitors never see or fill this */}
            <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />

            {error && <p role="alert" className="text-sm text-red-600">{error}</p>}

            <button 
              disabled={sending}
              className="rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60">
                {sending ? "Sending..." : "Send message"} 
            </button>
          </form>
        )}
      </section>
    </>
  );
}
