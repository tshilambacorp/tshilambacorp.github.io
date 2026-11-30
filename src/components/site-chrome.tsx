import { Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";

const nav = [
  { to: "/energy", label: "Energy" },
  { to: "/consulting", label: "Consulting" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  return (
    <header className="sticky top-0 z-40 border-b border-forest-foreground/10 bg-forest text-forest-foreground" onKeyDown={(event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <div className="page-shell grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3 md:flex md:justify-between md:py-4">
        <Link to="/" onClick={() => setMenuOpen(false)} className="min-w-0 truncate font-display text-xl font-bold">
          Tshilamba <span className="text-gold">Corp</span>
        </Link>
        <Button ref={menuButton} variant="ghost" size="icon" className="h-11 w-11 shrink-0 text-forest-foreground hover:bg-forest-foreground/10 hover:text-forest-foreground md:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} title={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X aria-hidden /> : <Menu aria-hidden />}
        </Button>
        <nav id="site-navigation" aria-label="Main navigation" className={`${menuOpen ? "grid" : "hidden"} absolute inset-x-0 top-full gap-1 rounded-b-2xl border border-t-0 border-border bg-card px-4 py-3 text-center text-sm font-medium text-forest shadow-xl shadow-forest/15 md:static md:flex md:gap-5 md:rounded-none md:border-0 md:bg-transparent md:px-0 md:py-0 md:text-forest-foreground md:shadow-none`}>
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center justify-center rounded-lg opacity-80 hover:bg-secondary hover:opacity-100 md:min-h-0 md:rounded-none md:bg-transparent md:px-0 md:hover:bg-transparent" activeProps={{ className: "bg-secondary font-semibold opacity-100 md:bg-transparent md:text-gold md:font-medium" }}>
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
      <div className="page-shell flex flex-col gap-2 py-10 text-sm sm:flex-row sm:justify-between">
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
      <div className="page-shell py-12 sm:py-20">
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
