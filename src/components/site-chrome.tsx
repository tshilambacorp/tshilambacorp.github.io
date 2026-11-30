import { Link } from "@tanstack/react-router";

const nav = [
  { to: "/about", label: "About" },
  { to: "/energy", label: "Energy" },
  { to: "/consulting", label: "Consulting" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-forest-foreground/10 bg-forest text-forest-foreground">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <Link to="/" className="font-display text-xl font-bold tracking-tight">
          Tshilamba <span className="text-gold">Corp</span>
        </Link>
        <nav className="flex flex-wrap gap-5 text-sm font-medium">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="opacity-80 hover:opacity-100" activeProps={{ className: "text-gold opacity-100" }}>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-forest text-forest-foreground/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-10 text-sm sm:flex-row sm:justify-between">
        <p className="font-display text-base text-forest-foreground">Tshilamba Corp</p>
        <p>Exploring opportunities across the Democratic Republic of Congo.</p>
        <p>© {new Date().getFullYear()} Tshilamba Corp</p>
      </div>
    </footer>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="bg-forest text-forest-foreground">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-gold">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg opacity-85">{intro}</p>
      </div>
    </section>
  );
}

export function Placeholder({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-lg border border-dashed border-border bg-card p-6">
      <h3 className="text-xl font-semibold text-primary">{title}</h3>
      <p className="mt-2 text-muted-foreground">{text}</p>
    </div>
  );
}
