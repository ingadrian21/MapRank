import { Reveal } from "../Reveal";
import { ClipboardList, Wrench, Camera, Rocket } from "lucide-react";

const steps = [
  { icon: ClipboardList, title: "Diagnóstico", desc: "Reviso tu perfil actual y detecto qué te está costando clientes." },
  { icon: Wrench, title: "Optimización", desc: "Corrijo categorías, ubicación, descripción y SEO local." },
  { icon: Camera, title: "Contenido pro", desc: "Fotos, recorrido virtual 360° y estrategia de reseñas." },
  { icon: Rocket, title: "Despegue", desc: "Tu negocio sube en el ranking local y empieza a recibir más contactos." },
];

export function Process() {
  return (
    <section className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald">Proceso</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand sm:text-4xl">
              Cómo trabajamos juntos
            </h2>
            <p className="mt-3 text-muted-foreground">
              Cuatro pasos simples. Resultados que se notan en pocas semanas.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-emerald/40 to-transparent lg:block" />
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 120}>
              <div className="relative text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand text-emerald shadow-soft ring-8 ring-background">
                  <s.icon className="h-6 w-6" />
                </div>
                <div className="mt-2 text-xs font-bold text-emerald">PASO {i + 1}</div>
                <h3 className="mt-1 text-lg font-bold text-brand">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
