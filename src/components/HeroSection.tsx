import jujuPortrait from "@/assets/juju-portrait-new.webp";
import jujuPortraitMobile from "@/assets/juju-portrait-new-mobile.webp";
import PrimaryCTA from "./PrimaryCTA";
import { SALON_LOCATION_SHORT } from "@/config/contact";

export default function HeroSection() {
  return (
    <section id="inicio" className="relative flex min-h-screen items-end overflow-hidden bg-background pb-10 md:pb-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_38%,hsl(var(--primary)/0.12),transparent_34%),linear-gradient(90deg,hsl(var(--background)/0.05)_0%,hsl(var(--background)/0.76)_52%,hsl(var(--background))_78%)]" />

      <picture className="absolute inset-y-0 left-0 w-full md:w-[70%]">
        <source media="(min-width: 768px)" srcSet={jujuPortrait} />
        <img
          src={jujuPortraitMobile}
          alt="Juju Henriquez em pé, usando blazer cinza e calça, em um retrato editorial da DAJU hair design"
          className="h-full w-full object-contain object-left md:object-left"
          decoding="async"
        />
      </picture>

      <div className="absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-background via-background/70 to-transparent md:hidden" />
      <div className="absolute inset-y-0 left-[16%] top-[14%] h-48 w-48 rounded-full bg-[radial-gradient(circle,hsl(var(--neon)/0.62)_0%,hsl(var(--neon)/0.22)_42%,transparent_72%)] mix-blend-screen blur-xl md:left-[19%] md:top-[15%] md:h-56 md:w-56" aria-hidden="true" />
      <div className="absolute inset-y-0 left-0 hidden w-[68%] bg-gradient-to-r from-transparent via-transparent to-background md:block" aria-hidden="true" />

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
