import { Reveal } from "../Reveal";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Sebastian E.",
    business: "Chachan Sports · Giron",
    text: "En tres semanas pasé de no aparecer a tener llamadas casi todos los días. Tener un Perfil en Maps fue lo que más me ayudó.",
    initial: "CS",
  },
  {
    name: "Rolando N.",
    business: "R7 Sports · Giron",
    text: "Adrián me explicó todo con paciencia, sin tecnicismos. Ahora aparezco en el top cuando buscan 'Uniformes deportivos' y eso me cambió el negocio.",
    initial: "R7N",
  },
  {
    name: "Emily C.",
    business: "Sala de Belleza · Provenza",
    text: "Vale cada peso. La página web quedó hermosa y el perfil de Google lo ve mucha mas gente. Lo recomiendo sin pensarlo.",
    initial: "EC",
  },
];

export function Testimonials() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald">Clientes</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand sm:text-4xl">
              Negocios que ya lo viven
            </h2>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 100}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
                <Quote className="h-8 w-8 text-emerald/30" />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80">"{r.text}"</p>
                <div className="mt-5 flex items-center gap-1">
                  {[0,1,2,3,4].map(i => <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" strokeWidth={0} />)}
                </div>
                <div className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-lg font-bold text-emerald">
                    {r.initial}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-brand">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.business}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
