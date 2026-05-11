import { Sparkles, Bot, EyeOff, MessageSquare, Search, MapPin } from "lucide-react";
import { Reveal } from "../Reveal";
import geminiImg from "@/assets/gemini-ai.jpg";

export function Gemini() {
  return (
    <section className="relative overflow-hidden bg-brand py-20 sm:py-28">
      <div className="pointer-events-none absolute -top-20 -left-20 h-80 w-80 rounded-full bg-emerald/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-emerald/10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald ring-1 ring-emerald/30">
              <Sparkles className="h-3.5 w-3.5" /> IA · Google Gemini
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
              La inteligencia artificial ya decide{" "}
              <span className="text-emerald">qué negocios mostrar</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              Gemini está integrado en Google y Maps. Cuando alguien pregunta
              "¿dónde como cerca?" la IA responde con los perfiles más completos.
              Si el tuyo no lo está, simplemente no existe.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="absolute -inset-6 rounded-[2.5rem] bg-emerald/20 blur-2xl" />
              <img
                src={geminiImg}
                alt="Inteligencia artificial Gemini conectada con Google Maps"
                width={1280}
                height={1024}
                loading="lazy"
                className="relative w-full rounded-3xl shadow-soft ring-1 ring-white/10"
              />
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="space-y-5">
              <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald text-emerald-foreground">
                    <MessageSquare className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">El usuario pregunta</h3>
                    <p className="mt-1 text-sm text-white/70">
                      "Recomiéndame un restaurante familiar abierto ahora cerca de Cabecera".
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white/5 p-5 ring-1 ring-white/10 backdrop-blur">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald text-emerald-foreground">
                    <Bot className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">Gemini analiza</h3>
                    <p className="mt-1 text-sm text-white/70">
                      Lee horarios, fotos, reseñas, descripción y categorías. Solo recomienda
                      perfiles bien optimizados.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-emerald/15 p-5 ring-1 ring-emerald/40 backdrop-blur">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand">
                    <Search className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">Resultado</h3>
                    <p className="mt-1 text-sm text-white/85">
                      <strong className="text-emerald">Tu negocio aparece</strong> entre los 3
                      recomendados — o queda invisible si tu perfil no está listo.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 text-xs ring-1 ring-white/10">
                  <Sparkles className="h-4 w-4 text-emerald" />
                  <span className="font-semibold text-white">IA recomienda perfiles 100% optimizados</span>
                </div>
                <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 text-xs ring-1 ring-white/10">
                  <EyeOff className="h-4 w-4 text-emerald" />
                  <span className="font-semibold text-white">Ignora perfiles vacíos o desactualizados</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 text-xs text-white/60">
                <MapPin className="h-3.5 w-3.5 text-emerald" />
                Aplicado a búsquedas locales en Bucaramanga y área metropolitana.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
