import { Reveal } from "../Reveal";
import { HelpCircle } from "lucide-react";

const faqs = [
  {
    q: "¿En cuánto tiempo veré resultados?",
    a: "Las primeras mejoras de visibilidad suelen notarse entre 2 y 4 semanas tras la optimización. El crecimiento sostenido depende del plan y las reseñas que recibas.",
  },
  {
    q: "¿Sirve si mi negocio es muy pequeño o nuevo?",
    a: "Sí. De hecho los negocios pequeños son los que más ganan apareciendo en Google Maps. Trabajo con emprendedores, locales de barrio y profesionales independientes.",
  },
  {
    q: "¿Qué pasa si ya tengo perfil pero no aparezco?",
    a: "Lo audito, identifico errores (categoría, ubicación, fotos, SEO) y aplico correcciones. La mayoría de perfiles 'invisibles' se recuperan con esta intervención.",
  },
  {
    q: "¿Necesito firmar contrato o permanencia?",
    a: "No. Los planes Básico y Premium son pago único. El plan Activo mensual lo puedes cancelar cuando quieras.",
  },
  {
    q: "¿Atiendes solo en Bucaramanga?",
    a: "Trabajo principalmente en Bucaramanga, Floridablanca, Girón y Piedecuesta. Para otras ciudades, escríbeme y lo conversamos.",
  },
];

export function FAQ() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald">Preguntas frecuentes</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand sm:text-4xl">
              Lo que más me preguntan
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 80}>
              <details className="group rounded-2xl border border-border bg-card p-5 shadow-card transition hover:border-emerald/40">
                <summary className="flex cursor-pointer list-none items-start gap-4">
                  <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald" />
                  <span className="flex-1 font-semibold text-brand">{f.q}</span>
                  <span className="ml-2 text-emerald transition group-open:rotate-45 text-2xl leading-none">+</span>
                </summary>
                <p className="mt-3 pl-9 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
