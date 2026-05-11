import { Reveal } from "../Reveal";
import { Star, MapPin, Camera, Phone, Check, X } from "lucide-react";

export function BeforeAfter() {
  return (
    <section className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald">Antes / Después</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand sm:text-4xl">
              La diferencia que ven tus futuros clientes
            </h2>
            <p className="mt-3 text-muted-foreground">
              Un perfil olvidado pierde ventas todos los días. Uno optimizado las atrae.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* BEFORE */}
          <Reveal>
            <div className="relative rounded-3xl border border-border bg-white p-6 shadow-card">
              <span className="absolute -top-3 left-6 rounded-full bg-foreground/80 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Antes
              </span>
              <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                <div className="relative h-40 bg-muted">
                  <img
                    src="https://img.freepik.com/foto-gratis/fondo-minimo-abstracto-suelo_23-2149207754.jpg"
                    alt="Perfil de Google Maps descuidado"
                    loading="lazy"
                    className="h-full w-full object-cover grayscale opacity-40"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Camera className="h-10 w-10 text-muted-foreground/40" strokeWidth={1.5} />
                  </div>
                </div>
                <div className="p-5">
                  <div className="h-4 w-2/3 rounded bg-muted-foreground/20" />
                  <div className="mt-2 flex items-center gap-1">
                    {[0,1,2].map(i => <Star key={i} className="h-3 w-3 fill-muted-foreground/30 text-muted-foreground/30" strokeWidth={0} />)}
                    {[0,1].map(i => <Star key={i} className="h-3 w-3 text-muted-foreground/30" />)}
                    <span className="ml-1 text-xs text-muted-foreground/60">(2)</span>
                  </div>
                  <div className="mt-3 space-y-2">
                    <div className="h-3 w-full rounded bg-muted-foreground/15" />
                    <div className="h-3 w-4/5 rounded bg-muted-foreground/15" />
                  </div>
                </div>
              </div>
              <ul className="mt-5 space-y-2 text-sm">
                {["Sin fotos profesionales", "Categoría incorrecta", "Pocas reseñas", "Invisible en búsquedas"].map(t => (
                  <li key={t} className="flex items-center gap-2 text-muted-foreground">
                    <X className="h-4 w-4 text-destructive" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* AFTER */}
          <Reveal delay={150}>
            <div className="relative rounded-3xl border-2 border-emerald bg-white p-6 shadow-soft">
              <span className="absolute -top-3 left-6 rounded-full bg-emerald px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-foreground">
                Después
              </span>
              <div className="overflow-hidden rounded-2xl border border-border">
                <div className="grid h-40 grid-cols-3 gap-1">
                  <img
                    src="https://ipmark.com/wp-content/uploads/Elixir--800x445.jpg"
                    alt="Local optimizado interior"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80&w=400"
                    alt="Local optimizado servicio"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&q=80&w=400"
                    alt="Local optimizado detalle"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="font-bold text-brand">Tu Negocio</div>
                    <span className="rounded-full bg-emerald/15 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald">
                      Abierto
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-1">
                    {[0,1,2,3,4].map(i => <Star key={i} className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" strokeWidth={0} />)}
                    <span className="ml-1 text-xs font-semibold text-foreground">5.0 (148)</span>
                  </div>
                  <div className="mt-3 space-y-2 text-xs text-muted-foreground">
                    <p className="flex items-center gap-2"><MapPin className="h-3 w-3 text-emerald" /> Cabecera, Bucaramanga</p>
                    <p className="flex items-center gap-2"><Phone className="h-3 w-3 text-emerald" /> Toca para llamar</p>
                  </div>
                </div>
              </div>
              <ul className="mt-5 space-y-2 text-sm">
                {["Fotos profesionales 360°", "Categoría exacta y SEO", "Reseñas constantes 5★", "Top 3 búsqueda local"].map(t => (
                  <li key={t} className="flex items-center gap-2 text-foreground/80">
                    <Check className="h-4 w-4 text-emerald" strokeWidth={3} /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
