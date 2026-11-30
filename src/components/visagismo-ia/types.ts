export interface VisagismoInput {
  image_base64: string;
  hair_type: 'liso' | 'ondulado' | 'cacheado' | 'crespo';
  length: 'curto' | 'medio' | 'longo';
  time_per_day: '5min' | '15min' | '30min+';
}

export interface VisagismoResult {
  formato_rosto: string;
  caracteristicas_observadas: string;
  corte_recomendado: {
    nome: string;
    tecnica: string;
    por_que_funciona: string;
  };
  cor_sugerida: {
    tom: string;
    tecnica: string;
    manutencao: string;
  };
  rotina_diaria_sugerida: string[];
  produtos_recomendados: string[];
  observacao_final: string;
}
