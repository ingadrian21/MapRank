import { Check } from "lucide-react";
import { Reveal } from "../Reveal";

type Plan = {
  name: string;
  tag: string;
  oldPrice?: string;
  price: string;
  period: string;
  features: string[];
  highlight?: boolean;
};

const plans: Plan[] = [
  {
    name: "Plan Básico",
    tag: "Google Maps Activo",
    oldPrice: "$70.000",
    price: "$50.000",
    period: "COP · pago único",
    features: [
      "Crear o reclamar perfil",
      "Corregir ubicación",
      "Categoría correcta",
      "Fotos profesionales",
      "Recorrido virtual 360°",
      "SEO local aplicado",
      "Descripción optimizada",
      "Taller de reseñas",
    ],
  },
  {
    name: "Plan Premium",
    tag: "Google + Página Web",
    oldPrice: "$150.000",
    price: "$100.000",
    period: "COP · pago único",
    highlight: true,
    features: [
      "Todo lo del Plan Básico",
      "Landing page profesional",
      "Botón de WhatsApp",
      "SEO en la página web",
      "Enlace a redes sociales",
      "Publicación online",
      "Asesoría de marketing",
    ],
  },
  {
    name: "Plan Activo",
    tag: "Mantenimiento Mensual",
    price: "$25.000",
    period: "COP / mes",
    features: [
      "Revisión mensual del perfil",
      "Ajustes y actualizaciones",
      "Estrategia de reseñas",
      "Gestión de métricas",
    ],
  },
];

export function Plans() {
  return (
    <section id="planes" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald">Planes</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand sm:text-4xl">
              Elige el plan que impulsa tu negocio
            </h2>
            <p className="mt-3 text-muted-foreground">Precios justos, resultados medibles y atención directa.</p>
             <p className="mt-3 text-muted-foreground">*Precios con descuento hasta el 15 de Mayo de 2026*.</p>
          </div>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <div
                className={`relative flex h-full flex-col rounded-2xl border p-8 transition ${
                  p.highlight
                    ? "border-emerald bg-brand text-brand-foreground shadow-soft lg:scale-105"
                    : "border-border bg-card shadow-card hover:-translate-y-1 hover:border-emerald/40 hover:shadow-soft"
                }`}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-emerald px-4 py-1 text-xs font-bold uppercase tracking-wider text-emerald-foreground shadow-soft">
                    Más Pedido
                  </span>
                )}
                <div>
                  <h3 className={`text-xl font-extrabold ${p.highlight ? "text-brand-foreground" : "text-brand"}`}>
                    {p.name}
                  </h3>
                  <p className={`mt-1 text-sm ${p.highlight ? "text-brand-foreground/70" : "text-muted-foreground"}`}>
                    {p.tag}
                  </p>

                  <div className="mt-6 flex items-baseline gap-2">
                    {p.oldPrice && (
                      <span className={`text-lg line-through ${p.highlight ? "text-brand-foreground/50" : "text-muted-foreground/70"}`}>
                        {p.oldPrice}
                      </span>
                    )}
                    <span className={`text-4xl font-extrabold ${p.highlight ? "text-emerald" : "text-brand"}`}>
                      {p.price}
                    </span>
                  </div>
                  <p className={`mt-1 text-xs ${p.highlight ? "text-brand-foreground/60" : "text-muted-foreground"}`}>
                    {p.period}
                  </p>
                </div>

                <ul className="mt-7 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${p.highlight ? "text-emerald" : "text-emerald"}`}
                        strokeWidth={3}
                      />
                      <span className={p.highlight ? "text-brand-foreground/90" : "text-foreground/80"}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="https://wa.me/573213834482"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ${
                    p.highlight
                      ? "bg-emerald text-emerald-foreground hover:opacity-90"
                      : "bg-brand text-brand-foreground hover:opacity-90"
                  }`}
                >
                  Quiero este plan
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
