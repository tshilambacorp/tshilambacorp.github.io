import { Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";

const nav = [
  { to: "/about", label: "About" },
  { to: "/energy", label: "Energy" },
  { to: "/consulting", label: "Consulting" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header className="sticky top-0 z-40 border-b border-forest-foreground/10 bg-forest text-forest-foreground" 
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}>
    <div className="page-shell flex flex-wrap items-center justify-between gap-3 py-3">
      <Link to="/" onClick={() => setMenuOpen(false)} className="block">
        <img
          src="/tshilamba-wordmark-header.svg"
          alt="Tshilamba Corp"
          className="block h-8 w-auto sm:h-10"
        />
      </Link>
      <Button ref={menuButton} variant="ghost" size="icon" className="h-11 w-11 shrink-0 text-forest-foreground hover:bg-forest-foreground/10 hover:text-forest-foreground md:hidden" aria-label={menuOpen ? "Close menu" : "Open menu"} title={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen((open) => !open)}>
        {menuOpen ? <X aria-hidden /> : <Menu aria-hidden />}
      </Button>
      <nav id="site-navigation" aria-label="Main navigation" 
      className={`${menuOpen ? "grid" : "hidden"} absolute inset-x-0 top-full gap-1 border-b border border-t-0 border-border bg-card px-4 py-3 text-center text-sm font-medium text-forest shadow-xl shadow-forest/15 md:static md:flex md:gap-5 md:border-0 md:bg-transparent md:px-0 md:py-0 md:text-forest-foreground md:shadow-none`}>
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
        <div className="page-shell grid gap-4 py-8 text-sm sm:grid-cols-[1fr_auto_1fr] sm:items-end">        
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
