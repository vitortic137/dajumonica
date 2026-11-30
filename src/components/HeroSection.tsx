import heroDesktop from "@/assets/hero-desktop.webp";
import heroMobile from "@/assets/hero-mobile.webp";
import PrimaryCTA from "./PrimaryCTA";
import { SALON_LOCATION_SHORT } from "@/config/contact";

export default function HeroSection() {
  return (
    <section id="inicio" className="relative h-screen min-h-screen flex items-end pb-10 md:pb-32 overflow-hidden">
      {/* Background Image — responsive */}
      <picture className="absolute inset-0">
        <source media="(min-width: 768px)" srcSet={heroDesktop} />
        <img
          src={heroMobile}
          alt="Juju cortando o cabelo de uma cliente — DAJU hair design"
          className="w-full h-full object-cover object-center md:object-[left_center]"
          decoding="async"
        />
      </picture>

      {/* Content */}
      <div className="relative container">
        <div className="max-w-2xl md:ml-auto md:text-right">
          <p className="font-body text-[10px] md:text-xs tracking-[0.14em] md:tracking-[0.3em] uppercase text-accent mb-4 animate-fade-up whitespace-nowrap drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
            {SALON_LOCATION_SHORT}
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-light leading-[0.95] mb-4 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Desperte sua<br />
            <span className="text-gradient italic">melhor versão</span>
          </h1>
          <p className="font-body text-sm md:text-base text-foreground/90 leading-relaxed mb-8 animate-fade-up max-w-md md:ml-auto md:text-right drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]" style={{ animationDelay: "0.15s" }}>
            Cortes autorais de baixa manutenção pensados para revelar a sua beleza
            natural — com movimento, leveza e presença todos os dias.
          </p>
          <PrimaryCTA
            size="xl"
            source="hero"
            className="animate-fade-up shadow-[0_0_40px_hsl(var(--primary)/0.5)]"
            style={{ animationDelay: "0.2s" }}
          >
            Agendar horário
          </PrimaryCTA>
        </div>
      </div>
    </section>
  );
}
