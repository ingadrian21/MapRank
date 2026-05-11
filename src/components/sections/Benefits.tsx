import { MapPin, Camera, Search, MessageCircle, View, TrendingUp, type LucideIcon } from "lucide-react";
import { Reveal } from "../Reveal";
import searchImg from "@/assets/searching-phone.jpg";

const benefits: { icon: LucideIcon; title: string; desc: string; accent?: boolean }[] = [
  { icon: MapPin, title: "Google Maps", desc: "Creo, recupero o corrijo tu perfil para que te encuentren fácilmente." },
  { icon: Camera, title: "Imagen Profesional", desc: "Fotos, horarios y descripción que generan confianza inmediata." },
  { icon: Search, title: "SEO Local", desc: "Tu negocio aparece primero cuando buscan lo que vendes en tu zona." },
  { icon: MessageCircle, title: "Más Contactos", desc: "Facilito que te escriban por WhatsApp o te llamen con un toque." },
  { icon: View, title: "Recorrido 360°", desc: "Fotos inmersivas que permiten visitar tu local desde el celular." },
  { icon: TrendingUp, title: "Más Ventas", desc: "Más visibilidad + más confianza = más oportunidades reales de venta.", accent: true },
];

export function Benefits() {
  return (
    <section id="beneficios" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald">Beneficios</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand sm:text-4xl">
              Todo lo que tu negocio necesita para destacar
            </h2>
            <p className="mt-3 text-muted-foreground">
              Estrategia, técnica y diseño aplicados a un solo objetivo: que te encuentren primero.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          {/* Image side */}
          <Reveal>
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-3xl shadow-soft">
              <img
                src={searchImg}
                alt="Cliente buscando un negocio local en Google Maps desde el celular"
                width={1280}
                height={960}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand via-brand/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-foreground">
                  <MapPin className="h-3 w-3" /> En tiempo real
                </span>
                <p className="mt-3 text-lg font-extrabold leading-snug text-white">
                  Así te buscan tus clientes hoy.
                </p>
                <p className="mt-1 text-sm text-white/80">
                  Asegurémonos de que tu negocio sea el primero que ven.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Cards */}
          <div className="grid gap-5 sm:grid-cols-2">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 70}>
                <div
                  className={`group h-full rounded-2xl border p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft ${
                    b.accent
                      ? "border-emerald/40 bg-brand text-brand-foreground"
                      : "border-border bg-card hover:border-emerald/40"
                  }`}
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition ${
                      b.accent
                        ? "bg-emerald text-emerald-foreground"
                        : "bg-brand-soft text-brand group-hover:bg-emerald group-hover:text-white"
                    }`}
                  >
                    <b.icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <h3 className={`mt-4 text-lg font-bold ${b.accent ? "text-brand-foreground" : "text-brand"}`}>
                    {b.title}
                  </h3>
                  <p className={`mt-1.5 text-sm leading-relaxed ${b.accent ? "text-brand-foreground/80" : "text-muted-foreground"}`}>
                    {b.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
