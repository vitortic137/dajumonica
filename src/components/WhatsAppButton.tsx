import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <button
      type="button"
      onClick={() => window.open(import.meta.env.VITE_WHATSAPP_URL, "_blank")}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[hsl(142,70%,45%)] text-[hsl(0,0%,100%)] shadow-lg hover:scale-110 transition-transform"
      aria-label="WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </button>
  );
}
