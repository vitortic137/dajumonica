import heroDesktop from "@/assets/hero-desktop-final.webp";
import PrimaryCTA from "./PrimaryCTA";
import { SALON_LOCATION_SHORT } from "@/config/contact";

export default function HeroSection() {
  return (
    <section id="inicio" className="relative flex min-h-[calc(100svh-1.5rem)] items-center overflow-hidden bg-[radial-gradient(ellipse_at_center,_#171219_0%,_#0c0b0d_56%,_#000000_100%)] pb-20 md:min-h-[max(820px,100svh)] md:items-end md:bg-background md:pb-32">
      <picture className="absolute inset-0 hidden md:block">
        <source media="(min-width: 768px)" srcSet={heroDesktop} />
        <img
          src={heroDesktop}
          alt="Juju Henriquez usando trench coat bege em um retrato editorial da DAJU hair design"
          className="h-full w-full object-contain object-[72%_center] md:object-[left_top]"
          decoding="async"
        />
      </picture>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080707]/80 to-transparent md:h-32" />

      <div className="container relative z-10 w-full">
        <div className="mx-auto w-[92%] max-w-2xl text-center md:ml-auto md:w-[48%] md:text-right">
          <p className="mb-4 whitespace-nowrap font-body text-[10px] uppercase tracking-[0.14em] text-accent drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)] animate-fade-up md:text-xs md:tracking-[0.3em]">
            {SALON_LOCATION_SHORT}
          </p>
          <h1 className="mb-4 font-display text-4xl font-light leading-[0.95] animate-fade-up md:text-[clamp(3.75rem,5.5vw,5.5rem)]" style={{ animationDelay: "0.1s" }}>
            Desperte sua<br />
            <span className="text-gradient italic">melhor versão</span>
          </h1>
          <p className="mx-auto mb-8 max-w-md font-body md:ml-auto text-sm leading-relaxed text-foreground/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)] animate-fade-up md:text-base" style={{ animationDelay: "0.15s" }}>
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
