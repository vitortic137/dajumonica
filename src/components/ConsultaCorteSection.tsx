import { useState } from 'react';
import { UploadCard } from './visagismo-ia/UploadCard';
import { LoadingCard } from './visagismo-ia/LoadingCard';
import { ResultCard } from './visagismo-ia/ResultCard';
import { CTAFinal } from './visagismo-ia/CTAFinal';
import { VisagismoInput, VisagismoResult } from './visagismo-ia/types';

const SUPABASE_FUNCTION_URL = 'https://gubkkoleswvxuqlbuzkl.supabase.co/functions/v1/visagismo-ia';

export function ConsultaCorteSection() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VisagismoResult | null>(null);
  const [error, setError] = useState('');

  const handleSubmit = async (data: VisagismoInput) => {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const anonKey =
        (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ||
        (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined) ||
        '';
      const response = await fetch(SUPABASE_FUNCTION_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${anonKey}`,
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) throw new Error('Erro na análise. Tenta de novo.');

      const json = await response.json();
      if (!json?.cortes_recomendados?.length) {
        throw new Error('A análise não retornou um resultado completo. Tenta de novo.');
      }
      setResult(json);
    } catch (err: any) {
      setError(err.message || 'Algo deu errado. Tenta de novo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="consulta-corte" className="bg-[#FAF5F0] py-20 px-4">
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h2 className="font-serif text-3xl md:text-4xl text-[#2C2826] mb-4">
          Vamos começar antes de você chegar aqui?
        </h2>
        <p className="font-sans text-[#5C534D] mb-3">
          Foto + 3 perguntas = primeira leitura do teu rosto e do teu cabelo. Análise inicial pra
          gente já ter por onde começar quando você sentar na minha cadeira.
        </p>
        <p className="font-sans text-xs text-[#5C534D] italic">
          Ferramenta gratuita. Análise inicial baseada em IA — o diagnóstico final é feito pela Juju
          no atendimento.
        </p>
      </div>

      {loading && <LoadingCard />}

      {!loading && !result && <UploadCard onSubmit={handleSubmit} loading={loading} />}

      {error && !loading && (
        <div className="max-w-2xl mx-auto mt-6 bg-white border border-[#E8D5C9] rounded-2xl p-6 text-center">
          <p className="font-sans text-[#2C2826] mb-3">{error}</p>
          <button
            onClick={() => setError('')}
            className="text-[#B87E5F] font-sans text-sm underline"
          >
            Tentar de novo
          </button>
        </div>
      )}

      {result && !loading && (
        <div>
          <ResultCard result={result} />
          <CTAFinal />
        </div>
      )}
    </section>
  );
}
