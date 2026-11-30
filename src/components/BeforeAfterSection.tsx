import resultado1 from "@/assets/resultado-1.png";
import resultado2 from "@/assets/resultado-2.png";
import resultado3 from "@/assets/resultado-3.png";

const pairs = [
  { src: resultado1, alt: "Antes e depois: cabelo loiro longo transformado em chanel curto" },
  { src: resultado2, alt: "Antes e depois: cabelo moreno longo transformado em chanel assimétrico" },
  { src: resultado3, alt: "Antes e depois: cabelo escuro liso com franja e movimento" },
];

export default function BeforeAfterSection() {
  return (
    <section id="antes-depois" className="py-20 md:py-28 bg-background">
      <div className="container">
        <div className="text-center mb-14">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">
            Resultados
          </p>
          <p className="font-body text-sm text-muted-foreground max-w-xl mx-auto">
            O que muda quando a forma encontra a pessoa.
          </p>
        </div>

        <div className="mx-auto flex flex-col gap-12" style={{ maxWidth: 880 }}>
          {pairs.map((p, i) => (
            <div key={i} className="relative overflow-hidden rounded">
              <img src={p.src} alt={p.alt} className="w-full h-auto block" loading="lazy" />
              <span
                className="absolute top-3 left-3 px-2 py-1 text-[10px] tracking-[0.25em] uppercase bg-background/70 backdrop-blur-sm rounded font-body"
                style={{ color: "#B0A398" }}
              >
                Antes
              </span>
              <span
                className="absolute top-3 right-3 px-2 py-1 text-[10px] tracking-[0.25em] uppercase bg-background/70 backdrop-blur-sm rounded font-body"
                style={{ color: "#B89A5D" }}
              >
                Depois
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
