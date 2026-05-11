import { GraduationCap, MapPinned, BadgeDollarSign, BarChart3, MessagesSquare, Award } from "lucide-react";
import { Reveal } from "../Reveal";

const reasons = [
  { icon: GraduationCap, title: "Formación técnica real", desc: "Tecnólogo en Desarrollo de Sistemas (UTS)." },
  { icon: MapPinned, title: "Investigación de campo", desc: "Estudio directo del comportamiento local en Santander." },
  { icon: BadgeDollarSign, title: "Precios justos", desc: "Pensados para negocios pequeños y medianos." },
  { icon: BarChart3, title: "Resultados medibles", desc: "Métricas claras de visitas, búsquedas y contactos." },
  { icon: MessagesSquare, title: "Atención directa", desc: "Sin intermediarios. Hablas conmigo siempre." },
  { icon: Award, title: "Certificado en SEO IA", desc: "BIG school · BIGSEO · 2026." },
];

export function WhyMapRank() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald">Por qué MapRank</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand sm:text-4xl">
              Una sola persona, enfocada en tu negocio
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 70}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-card transition hover:-translate-y-1 hover:border-emerald/40">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald/10 text-emerald">
                  <r.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-brand">{r.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{r.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Certification card */}
        <Reveal delay={200}>
          <div className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-3xl border border-emerald/30 bg-brand-soft p-8 sm:p-10">
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-brand text-emerald shadow-soft">
                <Award className="h-10 w-10" strokeWidth={1.8} />
              </div>
              <div className="flex-1">
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand">
                  Certificación 2026
                </span>
                <h3 className="mt-3 text-xl font-extrabold text-brand sm:text-2xl">
                  SEO para IA y Google · BIG school
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                  <strong>BIGSEO</strong> · 6 horas de formación · 04/05/2026 — “Tráfico cualificado,
                  visibilidad y negocio en la era de la inteligencia artificial”.
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Romuald Fons · Javi Martínez · Carlos Ortega — Directores del Máster de SEO.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
