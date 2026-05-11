import { Reveal } from "../Reveal";
import { MapRankLogo } from "../MapRankLogo";

export function Footer() {
  return (
    <footer id="contacto" className="bg-brand-gradient relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <Reveal>
          <h2 className="text-4xl font-extrabold tracking-tight text-brand-foreground sm:text-5xl">
            ¿Empezamos hoy?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-brand-foreground/80 sm:text-lg">
            Reviso tu negocio y te digo qué mejorar, sin costo.
          </p>
          <a
            href="https://wa.me/573213834482"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-emerald px-8 py-4 text-base font-bold text-emerald-foreground shadow-soft transition hover:scale-[1.03] hover:opacity-95"
          >
            <svg viewBox="0 0 32 32" className="h-6 w-6" fill="currentColor" aria-hidden="true">
              <path d="M19.11 17.27c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.17c-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37s-1.04 1.02-1.04 2.49 1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35zM16.02 5.33C10.13 5.33 5.34 10.12 5.34 16c0 1.88.5 3.71 1.43 5.32L5.33 26.67l5.49-1.43a10.66 10.66 0 0 0 5.2 1.34h.01c5.88 0 10.67-4.79 10.67-10.67 0-2.85-1.11-5.53-3.13-7.55a10.6 10.6 0 0 0-7.55-3.13z" />
            </svg>
            Escríbeme ahora
          </a>
        </Reveal>

        <div className="mt-16 flex flex-col items-center gap-3 border-t border-white/15 pt-8 text-brand-foreground/70 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2">
            <MapRankLogo className="h-7 w-7" />
            <span className="font-bold text-brand-foreground">MapRank</span>
          </div>
          <p className="text-xs">© 2026 MapRank • Adrián Sanjuan • Bucaramanga, Santander</p>
        </div>
      </div>

      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald/20 blur-3xl" />
    </footer>
  );
}
