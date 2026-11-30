import resultado1 from "@/assets/resultado-1.webp";
import resultado2 from "@/assets/resultado-2.webp";
import resultado3 from "@/assets/resultado-3.webp";
import BeforeAfterSlider from "./BeforeAfterSlider";
import PrimaryCTA from "./PrimaryCTA";

const pairs = [
  {
    before: resultado1,
    after: resultado2,
    alt: "Antes e depois: cabelo longo transformado em chanel com movimento",
    caption: "Corte autoral — movimento e leveza",
  },
  {
    before: resultado2,
    after: resultado3,
    alt: "Antes e depois: transição para chanel assimétrico com franja",
    caption: "Chanel assimétrico — baixa manutenção",
  },
  {
    before: resultado3,
    after: resultado1,
    alt: "Antes e depois: cabelo liso com franja e movimento autoral",
    caption: "Franja autoral — presença no dia a dia",
  },
];

export default function BeforeAfterSection() {
  return (
    <section id="antes-depois" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="text-center mb-14">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">
            Resultados
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light italic mb-4">
            Arraste e veja a transformação
          </h2>
          <p className="font-body text-sm text-muted-foreground max-w-xl mx-auto">
            É isso que muda quando a forma encontra a pessoa. Arraste o controle
            e compare o antes e o depois.
          </p>
        </div>

        <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-8" style={{ maxWidth: 1100 }}>
          {pairs.map((p, i) => (
            <div key={i} className="flex flex-col gap-3">
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                <BeforeAfterSlider before={p.before} after={p.after} alt={p.alt} />
              </div>
              <p className="font-body text-xs tracking-wider uppercase text-muted-foreground text-center">
                {p.caption}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <PrimaryCTA size="lg" source="results">Quero uma transformação dessas</PrimaryCTA>
        </div>
      </div>
    </section>
  );
}
