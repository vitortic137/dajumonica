import { MessageCircle } from "lucide-react";
import { getWhatsAppUrlWithMessage, WHATSAPP_MESSAGES } from "@/config/contact";

export default function WhatsAppButton() {
  return (
    <button
      type="button"
      onClick={() =>
        window.open(getWhatsAppUrlWithMessage(WHATSAPP_MESSAGES.contact), "_blank", "noopener,noreferrer")
      }
      className="fixed bottom-20 right-5 md:bottom-6 md:right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground border border-accent/40 shadow-[0_0_24px_hsl(var(--primary)/0.35)] hover:scale-110 transition-transform"
      aria-label="Agendar pelo WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </button>
  );
}
