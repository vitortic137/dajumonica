import heroDesktop from "@/assets/hero-desktop.png";
import heroMobile from "@/assets/hero-mobile.png";
import PrimaryCTA from "./PrimaryCTA";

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
        />
      </picture>

      {/* Content */}
      <div className="relative container">
        <div className="max-w-2xl md:ml-auto md:text-right">
          <p className="font-body text-[9px] md:text-xs tracking-[0.12em] md:tracking-[0.3em] uppercase text-primary mb-4 animate-fade-up whitespace-nowrap">
            Itapuã · Vila Velha · Espírito Santo
          </p>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-light leading-[0.95] mb-6 animate-fade-up" style={{ animationDelay: "0.1s" }}>
            Sensível<span className="text-gradient">&</span><br />
            <span className="italic">Rebelde</span>
          </h1>
          <PrimaryCTA
            size="xl"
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
