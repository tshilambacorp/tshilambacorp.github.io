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
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3">
      <Link to="/" className="block">
        <img
          src="/tshilamba-wordmark-header.svg"
          alt="Tshilamba Corp"
          className="block h-8 w-auto sm:h-10"
        />
      </Link>
      <nav className="flex flex-wrap gap-5 text-sm font-medium sm:mt-2">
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
        <div className="mx-auto grid max-w-6xl gap-4 px-6 py-8 text-sm sm:grid-cols-[1fr_auto_1fr] sm:items-end">        
        <img
          src="/tshilamba-wordmark-footer.svg"
          alt="Tshilamba Corp"
          className="h-10 w-auto"
        />
        <p className="sm:pb-0.5 sm:text-center">
          Exploring opportunities across the Democratic Republic of Congo.
        </p>
        <p className="sm:pb-0.5 sm:text-right">
          © {new Date().getFullYear()} Tshilamba Corp
        </p>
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
