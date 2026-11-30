import { Archetype } from "./data";
import { RotateCcw } from "lucide-react";

interface Props {
  archetype: Archetype;
  onRestart: () => void;
}

function buildWhatsappURL(archetypeName: string, mode: "corte" | "experiencia") {
  const base = (import.meta.env.VITE_WHATSAPP_URL as string) || "https://wa.me/5527996317759";
  // Strip any existing query string and append our own text
  const cleanBase = base.split("?")[0];
  const subject =
    mode === "corte"
      ? "Gostaria de conversar sobre o Corte Autoral."
      : "Gostaria de saber mais sobre a Experiência Completa.";
  const text = `Oi Juju! Acabei de fazer o quiz no site e meu perfil foi ${archetypeName}. ${subject}`;
  return `${cleanBase}?text=${encodeURIComponent(text)}`;
}

export function QuizResult({ archetype, onRestart }: Props) {
  return (
    <div className="animate-fade-in max-w-2xl mx-auto text-center">
      <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4">
        Sua leitura
      </p>
      <h3 className="font-display text-3xl md:text-5xl font-light italic text-foreground mb-10">
        {archetype.name}
      </h3>

      <div className="flex flex-col gap-5 text-left md:text-center mb-12">
        {archetype.paragraphs.map((p, i) => (
          <p
            key={i}
            className={`font-body leading-relaxed ${
              i === archetype.paragraphs.length - 1
                ? "text-accent italic font-display text-xl md:text-2xl"
                : "text-foreground/85 text-sm md:text-base"
            }`}
          >
            {p}
          </p>
        ))}
      </div>

      <div className="flex items-center justify-center gap-3 mb-6">
        <span className="h-px w-12 bg-primary/40" />
        <span className="font-display italic text-foreground/80 text-lg">
          Quer continuar essa conversa com a Juju?
        </span>
        <span className="h-px w-12 bg-primary/40" />
      </div>

      <div className="flex flex-col md:flex-row gap-3 md:gap-4 items-stretch justify-center">
        <a
          href={buildWhatsappURL(archetype.name, "corte")}
          target="_blank"
          rel="noopener noreferrer"
          className="hover-neon inline-flex items-center justify-center px-6 py-4 bg-primary text-primary-foreground font-body text-xs md:text-sm tracking-[0.2em] uppercase rounded glow-shadow transition-all"
        >
          Vamos conversar sobre o Corte Autoral
        </a>
        <a
          href={buildWhatsappURL(archetype.name, "experiencia")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-6 py-4 border border-primary text-primary font-body text-xs md:text-sm tracking-[0.2em] uppercase rounded hover:bg-primary hover:text-primary-foreground transition-all"
        >
          Quero a Experiência Completa
        </a>
      </div>

      <button
        type="button"
        onClick={onRestart}
        className="mt-8 inline-flex items-center gap-2 font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors"
      >
        <RotateCcw className="w-3 h-3" />
        Refazer o quiz
      </button>
    </div>
  );
}
