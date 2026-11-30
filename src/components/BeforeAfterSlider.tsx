import { useRef, useState } from "react";

interface Props {
  before: string;
  after: string;
  alt?: string;
}

export default function BeforeAfterSlider({ before, after, alt = "" }: Props) {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = (clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const p = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, p)));
  };

  return (
    <div
      ref={ref}
      className="relative h-full w-full cursor-ew-resize select-none overflow-hidden rounded-lg touch-none"
      onMouseDown={(e) => {
        dragging.current = true;
        move(e.clientX);
      }}
      onMouseMove={(e) => dragging.current && move(e.clientX)}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onTouchStart={(e) => move(e.touches[0].clientX)}
      onTouchMove={(e) => move(e.touches[0].clientX)}
    >
      <img src={after} alt={`Depois ${alt}`} className="absolute inset-0 h-full w-full object-cover object-center" loading="lazy" />
      <img
        src={before}
        alt={`Antes ${alt}`}
        className="absolute inset-0 h-full w-full object-cover object-center"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        loading="lazy"
      />

      <span className="absolute left-3 top-3 rounded bg-background/80 px-2 py-1 font-body text-[10px] uppercase tracking-[0.2em] backdrop-blur-sm">
        Antes
      </span>
      <span className="absolute right-3 top-3 rounded bg-primary/90 px-2 py-1 font-body text-[10px] uppercase tracking-[0.2em] text-primary-foreground">
        Depois
      </span>

      <div
        className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-primary"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground glow-shadow">
          ⇆
        </div>
      </div>
    </div>
  );
}
