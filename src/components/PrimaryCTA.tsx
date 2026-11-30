import { cn } from "@/lib/utils";
import { WHATSAPP_MESSAGES, getWhatsAppUrlWithMessage } from "@/config/contact";

export type CtaSource = keyof typeof WHATSAPP_MESSAGES;

interface PrimaryCTAProps {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "lg" | "xl";
  style?: React.CSSProperties;
  /** Seção de origem — define a mensagem pré-preenchida do WhatsApp. */
  source?: CtaSource;
}

/**
 * CTA principal do site. Sempre abre o WhatsApp em nova aba,
 * com mensagem contextual por seção e fallback garantido em contact.ts.
 */
export default function PrimaryCTA({
  children,
  className,
  size = "default",
  style,
  source = "contact",
}: PrimaryCTAProps) {
  const sizeClasses =
    size === "xl"
      ? "px-10 py-5 text-sm"
      : size === "lg"
      ? "px-8 py-4 text-xs"
      : "px-6 py-3 text-xs";

  const message = WHATSAPP_MESSAGES[source];
  const href = getWhatsAppUrlWithMessage(message);

  return (
    <button
      type="button"
      onClick={() => window.open(href, "_blank", "noopener,noreferrer")}
      style={style}
      className={cn(
        "inline-flex items-center justify-center bg-primary text-primary-foreground font-body tracking-[0.2em] uppercase rounded glow-shadow hover:opacity-90 hover:scale-[1.02] transition-all font-semibold cursor-pointer",
        sizeClasses,
        className
      )}
    >
      {children}
    </button>
  );
}
