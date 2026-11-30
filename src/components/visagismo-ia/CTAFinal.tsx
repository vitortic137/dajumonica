import { MessageCircle } from 'lucide-react';

export function CTAFinal() {
  const whatsappUrl = import.meta.env.VITE_WHATSAPP_URL || 'https://wa.me/5527996317759';

  return (
    <div className="max-w-2xl mx-auto mt-10 text-center">
      <p className="font-serif text-2xl text-[#2C2826] mb-2">
        Essa foi a leitura inicial. O diagnóstico completo é feito na cadeira.
      </p>
      <p className="font-sans text-sm text-[#5C534D] mb-6">
        A Juju vai olhar de perto, entender teu histórico e montar o melhor plano pra você.
      </p>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 bg-[#B87E5F] hover:bg-[#a06e50] text-white font-sans font-medium px-6 py-3 rounded-xl transition-colors"
      >
        <MessageCircle className="w-4 h-4" />
        Quero meu horário com a Juju
      </a>
    </div>
  );
}
