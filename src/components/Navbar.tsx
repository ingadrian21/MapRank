import { useEffect, useState } from "react";
import { MapRankLogo } from "./MapRankLogo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "glass-nav border-b border-border/60 py-2" : "bg-transparent py-4"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2">
          <MapRankLogo className="h-9 w-9" />
          <span className="text-lg font-extrabold tracking-tight text-brand">
            Map<span className="text-emerald">Rank</span>
          </span>
        </a>
        <div className="hidden items-center gap-7 text-sm font-medium text-foreground/70 md:flex">
          <a href="#beneficios" className="transition hover:text-brand">Beneficios</a>
          <a href="#planes" className="transition hover:text-brand">Planes</a>
          <a href="#sobre-mi" className="transition hover:text-brand">Sobre mí</a>
        </div>
        <a
          href="https://wa.me/573213834482"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-brand-foreground shadow-soft transition hover:opacity-90"
        >
          Contactar
        </a>
      </nav>
    </header>
  );
}
