// Configuração central de contato.
// O fallback explícito garante que nenhum CTA falhe, mesmo sem VITE_WHATSAPP_URL definida.
const WHATSAPP_FALLBACK = "https://wa.me/5527996317759";

export const WHATSAPP_NUMBER = "5527996317759";

/** Link base do WhatsApp (sem mensagem). Sempre retorna uma URL válida. */
export function getWhatsAppUrl(): string {
  const env = import.meta.env.VITE_WHATSAPP_URL as string | undefined;
  if (env && env.startsWith("https://wa.me/")) return env;
  return WHATSAPP_FALLBACK;
}

/** Link do WhatsApp com mensagem pré-preenchida contextual. */
export function getWhatsAppUrlWithMessage(message: string): string {
  const base = getWhatsAppUrl().split("?")[0];
  return `${base}?text=${encodeURIComponent(message)}`;
}

/** Mensagens contextuais por seção de origem. */
export const WHATSAPP_MESSAGES = {
  hero: "Oi Juju! Vim pelo site e quero agendar meu horário.",
  services: "Oi Juju! Vim pela seção de Serviços no site e quero agendar meu horário.",
  about: "Oi Juju! Vim pela seção Sobre no site e quero conhecer melhor o trabalho da DAJU.",
  results: "Oi Juju! Vi os resultados no site e quero uma transformação dessas pra mim.",
  testimonials: "Oi Juju! Vi as experiências no site e quero viver a experiência DAJU.",
  contact: "Oi Juju! Quero meu horário com a Juju.",
  education: 'Oi Juju! Vim pelo botão "Saber Mais" da seção Educação & Direção Criativa no site. Gostaria de saber mais sobre essa mentoria.',
} as const;

/** Mensagem do quiz — depende do arquétipo resultante. */
export function getQuizWhatsAppMessage(archetypeName: string, interest: "corte" | "experiencia"): string {
  const subject =
    interest === "corte"
      ? "Gostaria de conversar sobre o Corte Autoral."
      : "Gostaria de saber mais sobre a Experiência Completa.";
  return `Oi Juju! Acabei de fazer o quiz no site e meu perfil foi ${archetypeName}. ${subject}`;
}

export const INSTAGRAM_DAJU = "https://instagram.com/dajuhairdesign";
export const INSTAGRAM_JUJU = "https://instagram.com/jujuhenriquez";

// Endereço do salão — Itapuã, Vila Velha/ES.
export const SALON_ADDRESS = "Rua Porto Alegre, 254 — Loja 05, Itapuã · Vila Velha · ES";
export const SALON_LOCATION_SHORT = "Itapuã · Vila Velha/ES";
