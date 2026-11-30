import { createFileRoute, Link } from "@tanstack/react-router";
import energyImg from "../assets/energy.jpg";
import consultingImg from "../assets/consulting.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tshilamba Corp — Exploring Opportunities in the DRC" },
      { name: "description", content: "Innovative initiatives and advisory services responding to opportunities and challenges across the DRC." },
      { property: "og:title", content: "Tshilamba Corp" },
      { property: "og:description", content: "Exploring Opportunities. Developing Solutions. Creating Impact." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const areas = [
  { to: "/energy", img: energyImg, title: "Clean Energy Initiative", text: "Community-based renewable power that fuels local enterprise and economic opportunity.", alt: "Technicians maintaining a village solar mini-grid" },
  { to: "/consulting", img: consultingImg, title: "Consulting: Tech & Health", text: "Advisory services helping organizations navigate technology and health challenges in the DRC.", alt: "Consultants reviewing health data together" },
] as const;

function Index() {
  return (
    <>
      <section className="bg-forest text-forest-foreground">
        <div className="page-shell py-12 sm:py-20">
          <h1 className="text-4xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
            Exploring Opportunities.<br />
            Developing Solutions.<br />
            <span className="text-gold">Creating Impact.</span>
          </h1>
          <p className="mt-8 max-w-3xl text-lg opacity-85">
            We are an emerging company focused on developing innovative initiatives & providing advisory services that respond to opportunities & challenges across the DRC.
          </p>
        </div>
      </section>

      <section className="page-shell section-space grid gap-6 md:gap-10 md:grid-cols-[1fr_2fr]">
        <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">Our Vision</p>
        <p className="max-w-4xl font-display text-3xl leading-snug text-primary sm:text-4xl">
          We are developing a community-based renewable energy model designed to bring sustainable power, local enterprise and economic opportunities to underserved communities in the DRC.
        </p>
      </section>

      <section className="bg-secondary">
        <div className="page-shell section-space">
          <h2 className="text-4xl font-bold text-primary">Our Areas of Work</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {areas.map((a) => (
              <article key={a.to} className="overflow-hidden rounded-lg bg-card shadow-sm">
                <img src={a.img} alt={a.alt} width={1024} height={1024} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-primary">{a.title}</h3>
                  <p className="mt-2 text-muted-foreground">{a.text}</p>
                  <Link to={a.to} className="mt-4 inline-block font-semibold text-primary underline decoration-gold decoration-2 underline-offset-4">
                    Learn more →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell section-space text-center">
        <h2 className="text-4xl font-bold text-primary">Interested in working with us?</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">Whether you're a partner, investor or community, we'd love to hear from you.</p>
        <Link to="/contact" className="mt-8 inline-block rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-primary/90">
          Get in touch
        </Link>
      </section>
    </>
  );
}
