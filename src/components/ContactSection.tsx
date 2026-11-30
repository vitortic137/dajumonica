import { MapPin, Instagram, MessageCircle } from "lucide-react";
import logo from "@/assets/logo-daju.webp";
import PrimaryCTA from "./PrimaryCTA";
import { WHATSAPP_MESSAGES, INSTAGRAM_DAJU, SALON_ADDRESS, getWhatsAppUrlWithMessage } from "@/config/contact";

export default function ContactSection() {
  return (
    <section id="contato" className="py-24 md:py-32 bg-card">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">
            Contato
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light italic mb-6">
            Vamos conversar?
          </h2>
          <p className="font-body text-sm text-muted-foreground mb-10 max-w-md mx-auto leading-relaxed">
            Agende seu horário pelo WhatsApp e venha viver a experiência DAJU.
          </p>

          <PrimaryCTA size="xl" source="contact" className="mb-6">
            Quero meu horário com a Juju
          </PrimaryCTA>

          <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-8 text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="font-body text-sm">{SALON_ADDRESS}</span>
            </div>
            <a
              href={INSTAGRAM_DAJU}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Instagram className="w-4 h-4" />
              <span className="font-body text-sm">@dajuhairdesign</span>
            </a>
            <a
              href={getWhatsAppUrlWithMessage(WHATSAPP_MESSAGES.contact)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span className="font-body text-sm">WhatsApp</span>
            </a>
          </div>

          <p className="mt-6 font-body text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
            Atendendo Vila Velha e Grande Vitória — Espírito Santo
          </p>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-border flex flex-col items-center gap-4">
          <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4">
            <img src={logo} alt="DAJU hair design" className="h-[60px] w-[60px] opacity-90 object-contain" loading="lazy" decoding="async" />
            <p className="font-body text-xs text-muted-foreground">
              © {new Date().getFullYear()} DAJU hair design. Todos os direitos reservados.
            </p>
          </div>
          <p
            className="font-body text-[11px] mt-4 text-center"
            style={{ color: "#6B635C", letterSpacing: "0.1em", fontWeight: 300 }}
          >
            Site desenvolvido por{" "}
            <a
              href="https://www.mpgestaoeinovacao.com.br"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontWeight: 500, color: "inherit" }}
              className="hover:underline"
            >
              MP Gestão &amp; Inovação
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
