export type ArchetypeKey =
  | "classica"
  | "urbana"
  | "natural"
  | "reservada"
  | "curiosa";

export interface Question {
  id: number;
  text: string;
  options: string[];
}

export const questions: Question[] = [
  {
    id: 1,
    text: "Hoje, quando você olha para seu cabelo, qual sensação aparece primeiro?",
    options: [
      "Falta personalidade",
      "Parece sempre igual",
      "Dá trabalho demais",
      "Não conversa comigo hoje",
      "Gosto dele, mas sinto que falta algo",
    ],
  },
  {
    id: 2,
    text: "Seu cabelo hoje representa quem você sente que é?",
    options: ["Completamente", "Em partes", "Não muito", "Não representa mais quem sou"],
  },
  {
    id: 3,
    text: "O que mais te incomoda hoje?",
    options: [
      "Corte sem movimento",
      "Excesso de manutenção",
      "Cor sem vida",
      "Sensação de visual parado",
      "Dificuldade de me reconhecer",
    ],
  },
  {
    id: 4,
    text: "Qual imagem você gostaria de transmitir?",
    options: [
      "Elegância natural",
      "Presença marcante",
      "Leveza e autenticidade",
      "Sofisticação urbana",
      "Personalidade forte",
    ],
  },
  {
    id: 5,
    text: "O que mais importa para você em um corte?",
    options: [
      "Praticidade",
      "Movimento natural",
      "Identidade visual",
      "Sofisticação",
      "Modernidade sem exageros",
    ],
  },
  {
    id: 6,
    text: "Sua estética se aproxima mais de:",
    options: [
      "Clássica",
      "Natural sofisticada",
      "Urbana contemporânea",
      "Artística autoral",
      "Ainda estou descobrindo",
    ],
  },
  {
    id: 7,
    text: "Se fosse possível alinhar mais sua imagem com quem você é hoje, você faria?",
    options: ["Sim", "Talvez", "Nunca pensei nisso"],
  },
  {
    id: 8,
    text: "Você acredita que cabelo influencia presença e percepção?",
    options: ["Muito", "Um pouco", "Nunca pensei nisso"],
  },
  {
    id: 9,
    text: "Você gostaria de uma leitura mais profunda da sua imagem?",
    options: ["Sim", "Talvez", "Quero entender melhor"],
  },
  {
    id: 10,
    text: "O que você procura hoje?",
    options: ["Apenas corte", "Corte + direcionamento visual", "Transformação completa"],
  },
];

export interface Archetype {
  key: ArchetypeKey;
  name: string;
  paragraphs: string[];
}

export const archetypes: Record<ArchetypeKey, Archetype> = {
  classica: {
    key: "classica",
    name: "A Clássica em Evolução",
    paragraphs: [
      "Existe em você uma elegância que pede menos esforço, não menos presença.",
      "Você não busca mudança radical. Busca refinamento. A naturalidade de quem já se conhece, mas quer uma releitura mais alinhada com o agora.",
      "Seu resultado revela um perfil de estética clássica — com espaço para uma construção visual mais contemporânea, onde tradição e leveza convivem.",
      "Não é sobre reinventar. É sobre revelar com mais clareza quem você já é.",
    ],
  },
  urbana: {
    key: "urbana",
    name: "A Urbana Autoral",
    paragraphs: [
      "Existe em você uma identidade que pede espaço — não simetria.",
      "Você não está atrás de um corte que funcione. Está atrás de um corte que diga algo. Que tenha autoria, intenção, presença.",
      "Seu resultado revela um perfil de estética contemporânea, com forte tendência à expressão visual autoral — onde personalidade vence convenção.",
      "Não é sobre seguir tendências. É sobre criar a sua verdade.",
    ],
  },
  natural: {
    key: "natural",
    name: "A Natural Reveladora",
    paragraphs: [
      "Existe em você uma busca silenciosa por autenticidade.",
      "Você não quer parecer outra pessoa. Quer parecer mais você — a versão que finalmente pôde respirar.",
      "Seu resultado revela um perfil de estética natural sofisticada, com espaço para mais movimento, mais leveza, mais verdade no espelho.",
      "Não é sobre transformação. É sobre permissão.",
    ],
  },
  reservada: {
    key: "reservada",
    name: "A Reservada em Transformação",
    paragraphs: [
      "Existe em você uma inquietação que ainda não tem nome.",
      "Algo no espelho não está conversando com quem você se tornou. E você sente isso antes de saber explicar.",
      "Seu resultado revela um momento de virada — onde a imagem precisa acompanhar uma versão sua que já mudou por dentro.",
      "Não é falta de estilo. É falta de direção.",
    ],
  },
  curiosa: {
    key: "curiosa",
    name: "A Curiosa Exploradora",
    paragraphs: [
      "Existe em você uma abertura — e isso já é raro.",
      "Você não chegou aqui com uma resposta pronta. Chegou com uma pergunta. E quem se permite perguntar costuma encontrar mais do que procurava.",
      "Seu resultado revela um perfil em descoberta, com espaço para experimentar com técnica, intuição e intenção.",
      "Não é sobre acertar de primeira. É sobre começar a investigar.",
    ],
  },
};

export function determineArchetype(answers: Record<number, string>): ArchetypeKey {
  // Step 1: override Reservada em Transformação
  if (
    answers[1] === "Não conversa comigo hoje" ||
    answers[2] === "Não representa mais quem sou" ||
    answers[3] === "Dificuldade de me reconhecer"
  ) {
    return "reservada";
  }

  // Step 2: override Curiosa Exploradora
  if (answers[6] === "Ainda estou descobrindo") {
    return "curiosa";
  }

  // Step 3: mapping by P6
  switch (answers[6]) {
    case "Clássica":
      return "classica";
    case "Natural sofisticada":
      return "natural";
    case "Urbana contemporânea":
    case "Artística autoral":
      return "urbana";
    default:
      return "natural";
  }
}
