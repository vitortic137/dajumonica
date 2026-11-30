import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import clientCurls from "@/assets/client-curls.webp";
import clientRed from "@/assets/client-red.webp";
import clientSmooth from "@/assets/client-smooth.webp";
import PrimaryCTA from "./PrimaryCTA";

// Configure entre 3 e 5 depoimentos. Substitua pelos reais quando recebidos.
const testimonials = [
  {
    name: "Renata M.",
    text: "Fui pra um corte simples e saí com uma versão de mim que eu nem sabia que existia. A Juju leu meu rosto, minha rotina, meu estilo — e entregou exatamente o que eu precisava, sem eu saber nomear. Isso não é corte. É direção.",
    image: clientCurls,
  },
  {
    name: "Camila F.",
    text: "Já fui em vários salões bons. Nenhum chegou perto do que a Juju faz. Ela não pergunta o que você quer — ela entende o que você precisa. Saí do salão com a sensação de que finalmente estava parecendo comigo.",
    image: clientSmooth,
  },
  {
    name: "Priscila A.",
    text: "Levei anos tentando entender meu cabelo. Depois de um atendimento com a Juju, em 20 minutos eu soube mais sobre o meu cabelo do que em toda a minha vida. A Juju explica, orienta, educa. É outra experiência.",
    image: clientRed,
  },
].slice(0, 5); // máximo 5

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const t = testimonials[current];

  return (
    <section id="depoimentos" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">
            Experiências
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light italic">
            Quem já viveu
          </h2>
        </div>

        <div className="max-w-3xl mx-auto relative">
          <div className="flex flex-col items-center text-center px-8 md:px-16">
            <Quote className="w-8 h-8 text-primary/30 mb-6" />

            <p
              key={current}
              className="font-body text-base md:text-lg text-foreground/80 leading-relaxed mb-8 animate-fade-up min-h-[80px]"
            >
              "{t.text}"
            </p>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-border">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span className="font-body text-sm tracking-wider uppercase text-muted-foreground">
                {t.name}
              </span>
          </div>

            <div className="mt-8">
              <PrimaryCTA size="lg" source="testimonials">Quero viver essa experiência</PrimaryCTA>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-10">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="Depoimento anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i === current ? "bg-primary" : "bg-border"
                  }`}
                  aria-label={`Depoimento ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
              aria-label="Próximo depoimento"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
