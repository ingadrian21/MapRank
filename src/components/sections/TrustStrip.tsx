import { Search, MapPin, Star, Award, Globe } from "lucide-react";

export function TrustStrip() {
  const items = [
    { icon: Search, label: "SEO Local" },
    { icon: MapPin, label: "Google Maps" },
    { icon: Star, label: "Reseñas 5★" },
    { icon: Globe, label: "Recorrido 360°" },
    { icon: Award, label: "Certificado BIGSEO" },
  ];
  return (
    <section className="border-y border-border bg-white py-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-80">
          {items.map((it) => (
            <div key={it.label} className="flex items-center gap-2 text-sm font-semibold text-brand/70">
              <it.icon className="h-4 w-4 text-emerald" />
              {it.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
