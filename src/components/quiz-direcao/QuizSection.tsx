import { useEffect, useState } from "react";
import { ChevronLeft } from "lucide-react";
import { QuizProgress } from "./QuizProgress";
import { QuizQuestion } from "./QuizQuestion";
import { QuizResult } from "./QuizResult";
import { archetypes, determineArchetype, questions } from "./data";

type Stage = "intro" | "questions" | "result";

export default function QuizSection() {
  const [stage, setStage] = useState<Stage>("intro");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const total = questions.length;
  const currentQuestion = questions[step];

  // Sempre inicia na tela introdutória — estado in-memory, reset a cada montagem
  useEffect(() => {
    setStage("intro");
    setStep(0);
    setAnswers({});
  }, []);

  const handleSelect = (value: string) => {
    const newAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(newAnswers);

    if (step < total - 1) {
      setTimeout(() => setStep(step + 1), 220);
    } else {
      setTimeout(() => setStage("result"), 220);
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
    setStage("intro");
  };

  const startQuiz = () => {
    setAnswers({});
    setStep(0);
    setStage("questions");
  };

  const archetypeKey = stage === "result" ? determineArchetype(answers) : null;

  return (
    <section id="sua-direcao" className="py-20 md:py-28 bg-card relative overflow-hidden">
      {/* Lunar decorative circle */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full border border-primary/10 pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[28rem] h-[28rem] rounded-full border border-accent/10 pointer-events-none" />

      <div className="container relative">
        <div className="text-center mb-12">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3">
            Sua Direção
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light italic text-foreground">
            Descubra sua direção.
          </h2>
          <p className="font-body text-sm md:text-base text-muted-foreground mt-3">
            Uma leitura da sua imagem, do seu momento. Em menos de 2 minutos.
          </p>
        </div>

        <div className="max-w-2xl mx-auto bg-background/60 border border-border rounded-lg p-6 md:p-12 min-h-[420px]">
          {stage === "intro" && (
            <div className="text-center animate-fade-in flex flex-col items-center">
              <p className="font-body text-base md:text-lg text-foreground/85 leading-relaxed max-w-xl">
                Não é sobre seguir tendências. É sobre criar a sua verdade. Responda 10
                perguntas e descubra a leitura que a Juju faria do seu momento atual.
              </p>
              <button
                type="button"
                onClick={startQuiz}
                className="hover-neon mt-10 inline-flex items-center justify-center px-10 py-4 bg-primary text-primary-foreground font-body text-xs tracking-[0.3em] uppercase rounded glow-shadow transition-all"
              >
                Começar
              </button>
            </div>
          )}

          {stage === "questions" && (
            <div>
              <QuizProgress current={step + 1} total={total} />
              <div className="mt-8">
                <QuizQuestion
                  key={currentQuestion.id}
                  question={currentQuestion}
                  selected={answers[currentQuestion.id]}
                  onSelect={handleSelect}
                />
              </div>
              {step > 0 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="mt-8 inline-flex items-center gap-2 font-body text-xs tracking-widest uppercase text-muted-foreground hover:text-primary transition-colors"
                >
                  <ChevronLeft className="w-3 h-3" />
                  Voltar
                </button>
              )}
            </div>
          )}

          {stage === "result" && archetypeKey && (
            <QuizResult archetype={archetypes[archetypeKey]} onRestart={restart} />
          )}
        </div>
      </div>
    </section>
  );
}
