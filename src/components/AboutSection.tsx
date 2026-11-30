import jujuPortrait from "@/assets/juju-portrait.webp";
import PrimaryCTA from "./PrimaryCTA";

export default function AboutSection() {
  return (
    <section id="sobre" className="py-24 md:py-32">
      <div className="container">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16 max-w-6xl mx-auto">
          {/* Image */}
          <div className="relative">
            <div className="overflow-hidden rounded-lg">
              <img
                src={jujuPortrait}
                alt="Juju Henriquez - DAJU hair design"
                className="w-full h-auto object-cover aspect-[3/4]"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">
              Sobre
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-light italic mb-5">
              Juju Henriquez
            </h2>
            <div className="space-y-4 font-body text-sm md:text-base text-muted-foreground leading-relaxed">
              <p className="text-foreground font-medium">
                Eu não sou cabeleireira. Sou Hair Designer.
              </p>
              <p>
                Há vinte anos eu leio presença. Nesse tempo, transformei centenas
                de cabeças — mas o meu trabalho real sempre foi outro: alinhar
                imagem e identidade. Eu te mostro o que te valoriza, o que te
                apaga, como você se apresenta ao mundo com segurança. Corte, cor,
                textura — pra mim, são instrumentos. O que eu entrego é direção.
              </p>
            </div>

            <div className="mt-8 flex gap-6">
              <a
                href="https://instagram.com/dajuhairdesign"
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-xs tracking-widest uppercase text-foreground/60 hover:text-primary transition-colors border-b border-foreground/20 hover:border-primary pb-1"
              >
                @dajuhairdesign
              </a>
            </div>

            <div className="mt-10">
              <PrimaryCTA size="lg" source="about">Quero meu horário com a Juju</PrimaryCTA>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
