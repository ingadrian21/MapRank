import { GraduationCap, Award, MapPin } from "lucide-react";
import { Reveal } from "../Reveal";
import portrait from "@/assets/adrian-portrait.jpeg";

export function About() {
  return (
    <section id="sobre-mi" className="bg-background py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-emerald/20 bg-brand-soft p-8 sm:p-12">
            <div className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
              <div className="mx-auto md:mx-0">
                <div className="relative">
                  <div className="absolute -inset-3 rounded-full bg-gradient-to-br from-emerald/40 to-brand/20 blur-xl" />
                  <img
                    src={portrait}
                    alt="Adrián Sanjuan, fundador de MapRank"
                    width={768}
                    height={768}
                    loading="lazy"
                    className="relative h-44 w-44 rounded-full object-cover shadow-soft ring-4 ring-white sm:h-52 sm:w-52"
                  />
                  <div className="absolute -bottom-2 -right-2 flex h-12 w-12 items-center justify-center rounded-full bg-emerald text-white shadow-soft ring-4 ring-brand-soft">
                    <MapPin className="h-5 w-5" />
                  </div>
                </div>
              </div>
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand">
                  <GraduationCap className="h-3.5 w-3.5" /> Quién soy
                </span>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-brand sm:text-4xl">
                  Adrián Sanjuan
                </h2>
                <p className="mt-1 text-sm font-medium text-emerald">
                  Especialista en visibilidad digital local
                </p>
                <p className="mt-4 text-base leading-relaxed text-foreground/80">
                  Soy <strong>Adrián Sanjuan</strong>, Tecnólogo en Desarrollo de Sistemas de las
                  Unidades Tecnológicas de Santander. Investigué cómo las personas buscan negocios
                  locales desde el celular y cómo Google decide cuál mostrar primero. Detecté que la
                  mayoría de negocios pierden clientes por perfiles incompletos, mal categorizados o
                  sin fotos. Hoy convierto ese problema en oportunidad para tu negocio.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["SEO Local", "Google Maps", "Desarrollo Web", "Certificado BIGSEO"].map((t) => (
                    <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-brand shadow-card">
                      <Award className="h-3.5 w-3.5 text-emerald" /> {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
