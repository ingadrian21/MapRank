import { Reveal } from "../Reveal";
import heroPhone from "@/assets/hero-phone.png";
import { Star, MapPin } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="bg-hero-gradient relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr]">
        {/* LEFT */}
        <div className="text-center lg:text-left">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-white/70 px-4 py-1.5 text-xs font-semibold text-brand backdrop-blur">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald" />
              Visibilidad local en Bucaramanga
            </span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-brand sm:text-5xl md:text-6xl">
              Haz que más clientes encuentren tu negocio en{" "}
              <span className="text-gradient-brand">Google</span>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mx-auto mt-6 max-w-xl text-base text-muted-foreground sm:text-lg lg:mx-0">
              Optimizo tu perfil de Google Maps con SEO local, fotos profesionales y reseñas
              estratégicas. Resultados reales para negocios en Bucaramanga y área metropolitana.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <a
                href="#planes"
                className="inline-flex w-full items-center justify-center rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-brand-foreground shadow-soft transition hover:translate-y-[-2px] hover:opacity-95 sm:w-auto"
              >
                Ver Planes
              </a>
              <a
                href="#beneficios"
                className="inline-flex w-full items-center justify-center rounded-full border border-brand/20 bg-white px-7 py-3.5 text-sm font-semibold text-brand transition hover:border-brand/40 hover:bg-brand-soft sm:w-auto"
              >
                ¿Cómo funciona?
              </a>
            </div>
          </Reveal>
          <Reveal delay={480}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground lg:justify-start">
              <div className="flex items-center gap-1.5">
                <div className="flex">
                  {[0,1,2,3,4].map(i => <Star key={i} className="h-4 w-4 fill-emerald text-emerald" strokeWidth={0} />)}
                </div>
                <span className="font-semibold text-brand">Resultados verificados</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-emerald" />
                <span>Bucaramanga · Floridablanca · Girón · Piedecuesta</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* RIGHT — Phone */}
        <Reveal delay={300}>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-0 -z-10 translate-y-10 rounded-[3rem] bg-emerald/30 blur-3xl" />
            {/* Floating cards */}
            <div className="absolute -left-2 top-12 z-10 hidden rounded-2xl bg-white p-3 shadow-soft ring-1 ring-border sm:block">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald/15">
                  <MapPin className="h-4 w-4 text-emerald" />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-brand">+184% visitas</p>
                  <p className="text-[10px] text-muted-foreground">vs. mes anterior</p>
                </div>
              </div>
            </div>
            <div className="absolute -right-2 bottom-16 z-10 hidden rounded-2xl bg-white p-3 shadow-soft ring-1 ring-border sm:block">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[0,1,2,3,4].map(i => <Star key={i} className="h-3 w-3 fill-emerald text-emerald" strokeWidth={0} />)}
                </div>
                <p className="text-[11px] font-bold text-brand">5.0</p>
              </div>
              <p className="mt-0.5 text-[10px] text-muted-foreground">Reseñas reales</p>
            </div>

            <img
              src={heroPhone}
              alt="Perfil de Google Maps optimizado en smartphone"
              width={1024}
              height={1024}
              className="relative z-0 mx-auto w-full drop-shadow-2xl"
            />
          </div>
        </Reveal>
      </div>

      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-emerald/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-brand/10 blur-3xl" />
    </section>
  );
}
