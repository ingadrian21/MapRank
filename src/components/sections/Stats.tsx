import { Reveal } from "../Reveal";
import { Search, MapPin, Eye, TrendingUp, Users, Star } from "lucide-react";
import statsImg from "@/assets/stats-dashboard.jpg";

const stats = [
  { icon: Search, value: "72%", bar: 72, label: "Personas en Santander usan Google Maps para buscar negocios" },
  { icon: MapPin, value: "46%", bar: 46, label: "De búsquedas en Google tienen intención local" },
  { icon: Eye, value: "87%", bar: 87, label: "Consumidores revisan Google antes de visitar un negocio" },
  { icon: TrendingUp, value: "2.3x", bar: 90, label: "Más visibilidad para perfiles completos vs incompletos" },
  { icon: Users, value: "15", bar: 60, label: "Clientes potenciales perdidos al día por no estar optimizado" },
  { icon: Star, value: "80%", bar: 80, label: "Negocios optimizados atraen más clientes nuevos" },
];

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald">Datos reales</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand sm:text-4xl">
              Los números no mienten
            </h2>
            <p className="mt-3 text-muted-foreground">
              Tu presencia en Google Maps decide si te eligen a ti o a la competencia.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-6 rounded-[2.5rem] bg-emerald/15 blur-2xl" />
              <img
                src={statsImg}
                alt="Panel de métricas de crecimiento"
                width={1280}
                height={960}
                loading="lazy"
                className="relative w-full rounded-3xl shadow-soft ring-1 ring-emerald/20"
              />
              <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white px-4 py-3 shadow-soft ring-1 ring-border">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/15">
                    <TrendingUp className="h-5 w-5 text-emerald" />
                  </div>
                  <div>
                    <p className="text-lg font-extrabold text-brand">+184%</p>
                    <p className="text-[10px] text-muted-foreground">Crecimiento promedio</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 70}>
                <div className="group h-full rounded-2xl border border-border bg-white p-5 shadow-card transition hover:-translate-y-1 hover:border-emerald/40 hover:shadow-soft">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand transition group-hover:bg-emerald group-hover:text-white">
                      <s.icon className="h-5 w-5" />
                    </div>
                    <div className="text-3xl font-extrabold text-gradient-brand">{s.value}</div>
                  </div>
                  <p className="mt-3 text-sm leading-snug text-foreground/75">{s.label}</p>
                  <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-brand-soft">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand to-emerald transition-all duration-700"
                      style={{ width: `${s.bar}%` }}
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
