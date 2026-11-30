import { Question } from "./data";

interface Props {
  question: Question;
  selected?: string;
  onSelect: (value: string) => void;
}

export function QuizQuestion({ question, selected, onSelect }: Props) {
  return (
    <div className="animate-fade-in">
      <h3 className="font-display text-2xl md:text-4xl font-light italic text-foreground mb-8 md:mb-12 leading-snug">
        {question.text}
      </h3>
      <div className="flex flex-col gap-3">
        {question.options.map((opt) => {
          const isActive = selected === opt;
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onSelect(opt)}
              className={`group text-left px-5 py-4 md:px-6 md:py-5 rounded border transition-all duration-200 font-body text-sm md:text-base ${
                isActive
                  ? "border-primary bg-primary/10 text-foreground"
                  : "border-border bg-card/40 text-foreground/85 hover:border-primary/60 hover:bg-card"
              }`}
            >
              <span className="flex items-center gap-3">
                <span
                  className={`w-2 h-2 rounded-full transition-colors ${
                    isActive ? "bg-primary" : "bg-border group-hover:bg-primary/60"
                  }`}
                />
                {opt}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
