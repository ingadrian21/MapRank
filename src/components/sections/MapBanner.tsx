import { Reveal } from "../Reveal";
import mapImg from "@/assets/map-bucaramanga.jpg";
import { TrendingUp, Users, MapPin } from "lucide-react";

export function MapBanner() {
  return (
    <section className="relative overflow-hidden bg-brand py-20 sm:py-28">
      <img
        src={mapImg}
        alt="Vista aérea de Bucaramanga con pines de Google Maps"
        width={1280}
        height={896}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand via-brand/80 to-brand/60" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald">
              <MapPin className="h-3.5 w-3.5" /> Cobertura
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
              Cada pin es un negocio que <span className="text-emerald">sí aparece</span> en Google.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/75">
              Bucaramanga, Floridablanca, Girón y Piedecuesta. Llevo perfiles del puesto 20 al top 3
              local en pocas semanas, con técnicas reales de SEO y contenido optimizado para la
              forma en que tus clientes buscan hoy.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/10 p-5 backdrop-blur ring-1 ring-white/15">
                <TrendingUp className="h-7 w-7 text-emerald" />
                <p className="mt-3 text-3xl font-extrabold text-white">+184%</p>
                <p className="text-xs text-white/70">Visitas al perfil promedio</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-5 backdrop-blur ring-1 ring-white/15">
                <Users className="h-7 w-7 text-emerald" />
                <p className="mt-3 text-3xl font-extrabold text-white">+92%</p>
                <p className="text-xs text-white/70">Llamadas y mensajes</p>
              </div>
              <div className="col-span-2 rounded-2xl bg-white/10 p-5 backdrop-blur ring-1 ring-white/15">
                <p className="text-sm font-semibold text-white">Negocios atendidos en zonas como:</p>
                <p className="mt-2 text-xs text-white/70">
                  Cabecera · Cañaveral · Real de Minas · Centro · La Floresta · Provenza · San Francisco
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
