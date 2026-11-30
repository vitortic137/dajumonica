import jujuPortrait from "@/assets/juju-portrait.png";
import PrimaryCTA from "./PrimaryCTA";

export default function AboutSection() {
  return (
    <section id="sobre" className="py-24 md:py-32">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center max-w-6xl mx-auto">
          {/* Image */}
          <div className="relative">
            <div className="overflow-hidden rounded-lg">
              <img
                src={jujuPortrait}
                alt="Juju Henriquez - DAJU hair design"
                className="w-full h-auto object-cover aspect-[3/4]"
                loading="lazy"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">
              Sobre
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light italic mb-6">
              Juju Henriquez
            </h2>
            <div className="space-y-4 font-body text-sm md:text-base text-muted-foreground leading-relaxed">
              <p className="text-foreground font-medium">
                Sou Juju Henriquez. Não cabeleireira — Hair Designer.
              </p>
              <p>
                Vinte anos lendo presença. Em duas décadas, transformei centenas
                de cabeças, mas o trabalho real sempre foi outro: alinhar imagem
                e identidade. Mostrar à pessoa o que valoriza, o que apaga, como
                se apresentar com segurança ao mundo. Corte, cor, textura —
                instrumentos. O que entrego é direção.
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
              <PrimaryCTA size="lg">Quero meu horário com a Juju</PrimaryCTA>
            </div>
          </div>
        </div>

        {/* Espaço reservado para futura pílula do curso para profissionais.
            Ative removendo a classe `hidden` ou via CSS `.curso-coming-soon { display: block }`. */}
        <div
          className="curso-coming-soon hidden mt-16 max-w-3xl mx-auto p-6 rounded-lg border border-primary/30 text-center"
          aria-hidden="true"
          data-placeholder="curso-profissionais"
        >
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-2">
            Em breve
          </p>
          <p className="font-display text-xl italic">
            Curso para profissionais — em desenvolvimento
          </p>
        </div>
      </div>
    </section>
  );
}
