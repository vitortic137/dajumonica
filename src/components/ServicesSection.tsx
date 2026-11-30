import { Scissors, Palette, Wind, Eye, Home, GraduationCap } from "lucide-react";
import PrimaryCTA from "./PrimaryCTA";

const WHATSAPP_BASE = (import.meta.env.VITE_WHATSAPP_URL as string) || "https://wa.me/5527996317759";
const educacaoLink = `${WHATSAPP_BASE.split("?")[0]}?text=${encodeURIComponent(
  'Oi Juju! Vim pelo botão "Saber Mais" da seção Educação & Direção Criativa no site. Gostaria de saber mais sobre essa mentoria.'
)}`;

const services = [
  {
    id: "servico-visagismo",
    icon: Eye,
    title: "Visagismo",
    description:
      "Leitura técnica do rosto, da textura e do estilo de vida — base de qualquer corte autoral. Sem visagismo, é só um corte. Com visagismo, é um corte feito pra você.",
  },
  {
    id: "servico-corte-autoral",
    icon: Scissors,
    title: "Corte Autoral",
    highlight: "corte de baixa manutenção",
    description:
      "Corte autoral, pensado pra crescer bonito. Aqui o foco é o corte de baixa manutenção: você sai do salão linda e fica linda por meses, não por semanas. Menos retoque, mais liberdade.",
  },
  {
    id: "servico-design-cor",
    icon: Palette,
    title: "Design de Cor",
    description:
      "Coloração natural, pensada pra durar. Cor que não te enche o saco — sem retoque toda hora, sem aquela linha denunciando o crescimento. Na maioria dos casos, sem pote colorante. Cor prazerosa, duradoura, que cresce junto com você.",
  },
  {
    id: "servico-modelagem-cachos",
    icon: Wind,
    title: "Modelagem de Cachos",
    description:
      "Cada cacho lido individualmente. Corte que respeita o seu cabelo, não que briga com ele.",
  },
  {
    id: "servico-educacao",
    icon: GraduationCap,
    title: "Educação & Direção Criativa",
    description:
      "Uma abordagem mais artística e estratégica para corte, cor, textura e construção de imagem. Para profissionais que querem aprofundar técnica, autoria e leitura visual.",
    cta: { label: "Saber mais", href: educacaoLink },
  },
];

export default function ServicesSection() {
  return (
    <section id="servicos" className="py-24 md:py-32">
      <div className="container">
        <div className="text-center mb-16">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">
            Serviços
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light italic">
            O que fazemos
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {services.map((service) => (
            <div
              key={service.title}
              id={service.id}
              style={{ scrollMarginTop: "120px" }}
              className="group p-8 bg-card border border-border rounded-lg hover:border-primary/40 transition-all duration-300 hover:glow-shadow"
            >
              <service.icon className="w-6 h-6 text-primary mb-5" />
              <h3 className="font-display text-2xl font-medium mb-3 group-hover:text-gradient transition-colors">
                {service.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {service.highlight ? (
                  <>
                    {service.description.split(service.highlight).map((part, i, arr) => (
                      <span key={i}>
                        {part}
                        {i < arr.length - 1 && (
                          <strong className="text-primary font-semibold">
                            {service.highlight}
                          </strong>
                        )}
                      </span>
                    ))}
                  </>
                ) : (
                  service.description
                )}
              </p>
              {(service as any).cta && (
                <a
                  href={(service as any).cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center font-body text-xs tracking-[0.25em] uppercase text-primary border-b border-primary/40 hover:border-primary hover:text-accent transition-colors pb-1"
                >
                  {(service as any).cta.label}
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Revenda — bloco destaque */}
        <div className="mt-10 max-w-5xl mx-auto">
          <div
            id="servico-produtos"
            style={{ scrollMarginTop: "120px" }}
            className="relative p-10 md:p-14 rounded-lg border border-primary/30 bg-gradient-to-br from-card to-background overflow-hidden glow-shadow"
          >
            <div className="flex items-start gap-5 mb-6">
              <Home className="w-7 h-7 text-primary flex-shrink-0 mt-1" />
              <h3 className="font-display text-3xl md:text-4xl font-light italic">
                Tudo que uso, você leva pra casa
              </h3>
            </div>
            <div className="space-y-4 font-body text-sm md:text-base text-foreground/80 leading-relaxed max-w-3xl">
              <p>
                Aqui, eu não amarro ninguém a tratamento de salão. Trabalho com uma
                linha enxuta de produtos fitoterapêuticos — o que uso no seu
                atendimento está disponível pra você levar e cuidar do seu cabelo
                em casa, do seu jeito.
              </p>
              <p className="text-primary italic font-display text-lg md:text-xl">
                Porque o meu objetivo não é que você volte toda semana. É que você
                fique bonita todo dia.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <PrimaryCTA size="lg">Quero meu horário com a Juju</PrimaryCTA>
        </div>
      </div>
    </section>
  );
}
