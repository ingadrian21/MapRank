import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Stats } from "@/components/sections/Stats";
import { About } from "@/components/sections/About";
import { Benefits } from "@/components/sections/Benefits";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { MapBanner } from "@/components/sections/MapBanner";
import { Process } from "@/components/sections/Process";
import { Plans } from "@/components/sections/Plans";
import { Gemini } from "@/components/sections/Gemini";
import { Testimonials } from "@/components/sections/Testimonials";
import { WhyMapRank } from "@/components/sections/WhyMapRank";
import { FAQ } from "@/components/sections/FAQ";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "MapRank · Visibilidad local en Google Maps · Bucaramanga" },
      {
        name: "description",
        content:
          "Optimizo tu perfil de Google Maps con SEO local, fotos profesionales y reseñas estratégicas. Resultados reales para negocios en Bucaramanga.",
      },
      { property: "og:title", content: "MapRank · Más clientes desde Google Maps" },
      {
        property: "og:description",
        content:
          "SEO local, recorridos virtuales 360° y estrategia de reseñas para negocios en Bucaramanga, Santander.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <TrustStrip />
      <BeforeAfter />
      <Stats />
      <Gemini />
      <Benefits />
      <Process />
      <MapBanner />
      <About />
      <WhyMapRank />
      <Testimonials />
      <FAQ />
      <Plans />
      <Footer />
      <WhatsAppFab />
    </main>
  );
}
