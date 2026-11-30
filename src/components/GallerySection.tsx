import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import BeforeAfterSlider from "./BeforeAfterSlider";
import AutoplayVideo from "./AutoplayVideo";
import PrimaryCTA from "./PrimaryCTA";
import { loadGallery, type GalleryItem } from "@/data/gallery";

export default function GallerySection() {
  const [items, setItems] = useState<GalleryItem[]>([]);

  useEffect(() => {
    setItems(loadGallery());
  }, []);

  return (
    <section id="galeria" className="py-24 md:py-32 bg-card">
      <div className="container">
        <div className="text-center mb-16">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">
            Portfolio
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light italic">
            Antes & Depois
          </h2>
          <p className="font-body text-sm text-muted-foreground mt-4 max-w-xl mx-auto">
            Poucos trabalhos. Bons trabalhos. Arraste o slider e veja a transformação.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto">
          {items.slice(0, 9).map((item) => (
            <div
              key={item.id}
              className={`relative aspect-[3/4] group ${
                item.featured ? "md:col-span-2 md:row-span-2 md:aspect-[4/5]" : ""
              }`}
            >
              {item.featured && (
                <span className="absolute top-3 right-3 z-10 flex items-center gap-1 px-2 py-1 text-[10px] tracking-[0.2em] uppercase bg-primary/90 text-primary-foreground rounded font-body">
                  <Star className="w-3 h-3" /> Destaque
                </span>
              )}
              {item.type === "before-after" ? (
                <BeforeAfterSlider before={item.before} after={item.after} alt={item.caption} />
              ) : (
                <AutoplayVideo src={item.src} poster={item.poster} />
              )}
              {item.caption && (
                <p className="mt-2 font-body text-xs tracking-wider uppercase text-muted-foreground">
                  {item.caption}
                </p>
              )}
            </div>
          ))}
        </div>

        <p className="mt-10 text-center font-body text-[11px] text-muted-foreground/70 italic max-w-2xl mx-auto">
          Imagens e vídeos provisórios. A galeria será preenchida com trabalhos reais
          da Juju assim que os arquivos forem entregues.
        </p>

        <div className="mt-12 text-center">
          <PrimaryCTA size="lg">Quero meu horário com a Juju</PrimaryCTA>
        </div>
      </div>
    </section>
  );
}
