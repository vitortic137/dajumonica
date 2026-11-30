import heroImage from "@/assets/hero-desktop-preferred.webp";
import PrimaryCTA from "./PrimaryCTA";
import { SALON_LOCATION_SHORT } from "@/config/contact";

export default function HeroSection() {
  return (
    <section id="inicio" className="relative flex min-h-screen items-end overflow-hidden bg-background pb-10 md:pb-32">
      <img
        src={heroImage}
        alt="Juju Henriquez usando trench coat bege em um retrato editorial da DAJU hair design, com fundo escuro"
        className="absolute inset-0 h-full w-full object-cover object-[28%_center] md:object-center"
        decoding="async"
      />

      <div className="container relative z-10 w-full">
        <div className="max-w-2xl md:ml-auto md:w-[48%] md:text-right">
          <p className="mb-4 whitespace-nowrap font-body text-[10px] uppercase tracking-[0.14em] text-accent drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)] animate-fade-up md:text-xs md:tracking-[0.3em]">
            {SALON_LOCATION_SHORT}
          </p>
          <h1 className="mb-4 font-display text-5xl font-light leading-[0.95] animate-fade-up md:text-7xl lg:text-8xl" style={{ animationDelay: "0.1s" }}>
            Desperte sua<br />
            <span className="text-gradient italic">melhor versão</span>
          </h1>
          <p className="mb-8 max-w-md font-body text-sm leading-relaxed text-foreground/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)] animate-fade-up md:ml-auto md:text-right md:text-base" style={{ animationDelay: "0.15s" }}>
            Cortes autorais de baixa manutenção pensados para revelar a sua beleza
            natural — com movimento, leveza e presença todos os dias.
          </p>
          <PrimaryCTA
            size="xl"
            source="hero"
            className="shadow-[0_0_40px_hsl(var(--primary)/0.5)] animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            Agendar horário
          </PrimaryCTA>
        </div>
      </div>
    </section>
  );
}
