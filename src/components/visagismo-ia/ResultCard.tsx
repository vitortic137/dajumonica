import { Scissors, Palette, Clock, Package, Star, Eye, Sparkles, AlertTriangle } from 'lucide-react';
import { VisagismoResult } from './types';

interface Props {
  result: VisagismoResult;
}

export function ResultCard({ result }: Props) {
  const r = result as any;
  const corte = r?.cortes_recomendados?.[0];
  const evitar = r?.cortes_a_evitar ?? [];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Section icon={<Eye className="w-5 h-5 text-[#B87E5F]" />} title="Formato do rosto">
          <p className="font-sans text-[#2C2826] font-medium mb-2">{r?.formato_rosto}</p>
          <ul className="space-y-1">
            {(r?.caracteristicas_principais ?? []).map((c: string, i: number) => (
              <li key={i} className="font-sans text-sm text-[#6B6663]">→ {c}</li>
            ))}
          </ul>
        </Section>

        <Section icon={<Sparkles className="w-5 h-5 text-[#B87E5F]" />} title="Cabelo atual">
          <p className="font-sans text-sm text-[#2C2826]">
            <span className="text-[#6B6663]">Textura:</span> {r?.cabelo_atual?.textura_observada}
          </p>
          <p className="font-sans text-sm text-[#2C2826]">
            <span className="text-[#6B6663]">Densidade:</span> {r?.cabelo_atual?.densidade_estimada}
          </p>
          <p className="font-sans text-sm text-[#2C2826]">
            <span className="text-[#6B6663]">Estado:</span> {r?.cabelo_atual?.estado_geral}
          </p>
        </Section>

        <Section icon={<Scissors className="w-5 h-5 text-[#B87E5F]" />} title="Corte recomendado">
          <p className="font-sans text-[#2C2826] font-medium mb-2">{corte?.nome}</p>
          <p className="font-sans text-sm text-[#6B6663] italic mb-3">{corte?.por_que_combina}</p>
          <div className="space-y-1 text-sm">
            <p className="font-sans text-[#2C2826]">
              <span className="text-[#6B6663]">Manutenção:</span> {corte?.manutencao}
            </p>
            {corte?.frequencia_retoque_meses != null && (
              <p className="font-sans text-[#2C2826]">
                <span className="text-[#6B6663]">Retoque a cada:</span> {corte?.frequencia_retoque_meses} {corte?.frequencia_retoque_meses === 1 ? 'mês' : 'meses'}
              </p>
            )}
            {corte?.rotina_diaria_minutos != null && (
              <p className="font-sans text-[#2C2826]">
                <span className="text-[#6B6663]">Rotina diária:</span> ~{corte?.rotina_diaria_minutos} min
              </p>
            )}
          </div>
        </Section>

        <Section icon={<AlertTriangle className="w-5 h-5 text-[#B87E5F]" />} title="Cortes a evitar">
          {evitar.length === 0 ? (
            <p className="font-sans text-sm text-[#6B6663]">—</p>
          ) : (
            <ul className="space-y-2">
              {evitar.map((item: any, i: number) => (
                <li key={i} className="font-sans text-sm">
                  <p className="text-[#2C2826] font-medium">{item?.nome}</p>
                  <p className="text-[#6B6663] italic">{item?.por_que_evitar}</p>
                </li>
              ))}
            </ul>
          )}
        </Section>

        <Section icon={<Clock className="w-5 h-5 text-[#B87E5F]" />} title="Rotina sugerida">
          <ul className="space-y-1">
            {(r?.rotina_sugerida ?? []).map((item: string, i: number) => (
              <li key={i} className="font-sans text-sm text-[#6B6663]">→ {item}</li>
            ))}
          </ul>
        </Section>

        <Section icon={<Package className="w-5 h-5 text-[#B87E5F]" />} title="Produtos indicados">
          <ul className="flex flex-wrap gap-2">
            {(r?.produtos_indicados_categoria ?? []).map((item: string, i: number) => (
              <li
                key={i}
                className="font-sans text-xs text-[#2C2826] bg-[#FAF7F2] border border-[#E8D5C9] rounded-full px-3 py-1"
              >
                {item}
              </li>
            ))}
          </ul>
        </Section>

        <div className="md:col-span-2">
          <Section icon={<Star className="w-5 h-5 text-[#7FA89E]" />} title="Observação da Juju">
            <p className="font-sans text-sm text-[#6B6663]">{r?.observacao_final}</p>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white border border-[#E8D5C9] rounded-2xl p-5 h-full">
      <div className="flex items-center gap-2 mb-3">
        {icon}
        <h3 className="font-serif text-lg text-[#2C2826]">{title}</h3>
      </div>
      {children}
    </div>
  );
}
