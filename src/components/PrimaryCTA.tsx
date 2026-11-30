import { cn } from "@/lib/utils";

interface PrimaryCTAProps {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "lg" | "xl";
  style?: React.CSSProperties;
}

/**
 * CTA principal do site. Sempre abre o WhatsApp em nova aba
 * usando a URL definida em VITE_WHATSAPP_URL.
 */
export default function PrimaryCTA({
  children,
  className,
  size = "default",
  style,
}: PrimaryCTAProps) {
  const sizeClasses =
    size === "xl"
      ? "px-10 py-5 text-sm"
      : size === "lg"
      ? "px-8 py-4 text-xs"
      : "px-6 py-3 text-xs";

  return (
    <button
      type="button"
      onClick={() => window.open(import.meta.env.VITE_WHATSAPP_URL, "_blank")}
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
