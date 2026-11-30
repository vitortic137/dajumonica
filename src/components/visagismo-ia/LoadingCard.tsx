import { useEffect, useState } from 'react';

const messages = [
  'A Juju está lendo teu rosto...',
  'Analisando formato e estrutura...',
  'Pensando no corte ideal pra você...',
  'Quase lá — preparando a análise completa...',
];

export function LoadingCard() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % messages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bg-white border border-[#E8D5C9] rounded-2xl p-10 max-w-2xl mx-auto text-center">
      <div className="w-10 h-10 border-2 border-[#E8D5C9] border-t-[#B87E5F] rounded-full animate-spin mx-auto mb-6" />
      <p className="font-sans text-[#2C2826]">{messages[index]}</p>
    </div>
  );
}
