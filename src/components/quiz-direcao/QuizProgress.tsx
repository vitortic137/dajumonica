interface Props {
  current: number;
  total: number;
}

export function QuizProgress({ current, total }: Props) {
  const pct = (current / total) * 100;
  return (
    <div className="w-full">
      <div className="flex justify-between font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-2">
        <span>
          Pergunta {current} de {total}
        </span>
        <span>{Math.round(pct)}%</span>
      </div>
      <div className="h-[2px] w-full bg-border rounded-full overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
