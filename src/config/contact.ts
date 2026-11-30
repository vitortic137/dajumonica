// Configuração central de contato. Defina VITE_WHATSAPP_URL no .env com a URL completa do WhatsApp.
// Ex.: VITE_WHATSAPP_URL=https://wa.me/5527999999999?text=Ol%C3%A1
export const WHATSAPP_LINK =
  (import.meta.env.VITE_WHATSAPP_URL as string | undefined) || "https://wa.me/";

export const INSTAGRAM_DAJU = "https://instagram.com/dajuhairdesign";
export const INSTAGRAM_JUJU = "https://instagram.com/jujuhenriquez";

// Endereço — placeholder. Atualizar quando a cliente fornecer o endereço completo.
export const SALON_ADDRESS = "Rua Porto Alegre, 254 — Loja 05, Itapuã · Vila Velha · ES";

/**
 * Modo do CTA principal:
 *  - "whatsapp": abre o WhatsApp em nova aba.
 *  - "scroll": rola suavemente até #contato.
 */
export type CtaMode = "whatsapp" | "scroll";
export const PRIMARY_CTA_MODE: CtaMode =
  ((import.meta.env.VITE_PRIMARY_CTA_MODE as CtaMode | undefined) || "whatsapp");

export function smoothScrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function handlePrimaryCta(e: React.MouseEvent) {
  if (PRIMARY_CTA_MODE === "scroll") {
    e.preventDefault();
    smoothScrollTo("contato");
  }
  // se whatsapp, deixa o <a href> abrir normalmente em nova aba
}
